/*
 * Hadron Group — Supabase client + auth + sync bridge
 *
 * Exposes:
 *   window.HG_AUTH   — auth helpers (signIn, signUp, signOut, onChange, getSession)
 *   window.HG_DB     — typed CRUD helpers per table, with offline queue fallback
 *   window.HG_SUPA   — raw supabase-js client (escape hatch)
 *
 * Configuration:
 *   Edit SUPABASE_URL and SUPABASE_ANON_KEY below after creating your
 *   Supabase project. Both values are PUBLIC (anon key is safe to ship in
 *   the browser; row-level security in supabase-schema.sql guards the data).
 */

(function () {
  'use strict';

  // ── EDIT ME ─────────────────────────────────────────────
  // SUPABASE_ANON_KEY is the "Publishable key" in newer Supabase dashboards
  // (Project Settings → API Keys → Publishable key, sb_publishable_…). Both
  // values are public-facing; row-level security guards the data.
  const SUPABASE_URL      = 'https://flttrqcstzprtxcdvexx.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_7_PDTLJxHx7tXxDbDeI6ow_DnEvoJGC';
  // ────────────────────────────────────────────────────────

  const CONFIGURED = !SUPABASE_URL.includes('YOUR-PROJECT')
                  && !SUPABASE_ANON_KEY.includes('YOUR-');

  // supabase-js is served by the app itself (supabase-js-<version>.js, a blocking script tag before
  // this one), so it is normally there at once. Always defers the callback so listeners registered by
  // deferred scripts can attach before we fire hg:supa:ready. Missing after a short grace period
  // means a broken install or cache: auth-ui then shows "The app couldn't start".
  function waitForSdk(cb, attempts) {
    attempts = attempts || 0;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      return setTimeout(cb, 0);
    }
    if (attempts > 5) {
      console.error('[HG_SUPA] supabase-js did not load (supabase-js-*.js script tag / offline cache).');
      setTimeout(() => document.dispatchEvent(new CustomEvent('hg:supa:ready', { detail: { configured: false, sdk: false } })), 0);
      return;
    }
    setTimeout(() => waitForSdk(cb, attempts + 1), 100);
  }

  // ── Offline queue ───────────────────────────────────────
  // When the user is offline (or a write errors) ops go to localStorage and replay on next
  // reconnect / sign-in. Replays are BOUNDED: a transient failure retries up to MAX_ATTEMPTS,
  // a permanent one (RLS/constraint/4xx — e.g. a demoted user's owner-only write, or a
  // lost-response-after-commit whose row now exists and can't be re-UPDATEd by that role) is
  // moved to a dead-letter list instead of looping forever. Enqueue de-dupes per (table,id) so
  // the latest write for a record wins and the queue can't grow unbounded on repeated pulls.
  const QUEUE_KEY = 'hg_sync_queue_v1';
  const DEAD_KEY  = 'hg_sync_deadletter_v1';
  // Answers like "busy" or "server error" are tried again for a long time (about 200 tries); no connection never counts.
  const MAX_ATTEMPTS = 200;
  // Where the queue and the set-aside list are kept (v194): in IndexedDB, a database of their own ('hg_sync'), where a big queue
  // fits and a change writes only itself, not the whole queue again. This page works on its copy in memory (qs.mem), so whatever
  // reads the queue at once (HG_DB._pendingKeys, the sync chip) keeps working; the copy is written through a moment later, in one
  // go. Two tabs of the app tell each other what they wrote (BroadcastChannel), as they shared localStorage before. Without
  // IndexedDB or BroadcastChannel (private mode, an older browser) or when the database fails, both are kept in localStorage, as
  // before (qs.mode 'ls').
  const IDB_NAME = 'hg_sync', MARK_KEY = 'hg_sync_idb_v1', NEWER_KEY = 'hg_sync_newer_v1';
  const ASIDE_MAX = 300, MIRROR_MAX = 50, ASIDE_BODY = 200000, LOAD_MS = 4000;
  const qs = {
    mode: 'ls',
    loading: null,                       // a promise while the stored queue is read (at start)
    mem: [], aside: new Map(),           // the queue; the set-aside list, 'table:id' -> entry, oldest first
    early: null,                         // qids queued while the stored queue was read
    ord: new Map(),                      // qid -> its place in time, when that isn't its qid's own time (from localStorage)
    db: null, chan: null, inbox: [],
    owner: null, org: null,              // whose queue this page holds (hg-last-uid, hg-last-org when it was read)
    lsRaw: null, lsDone: false,          // the queue localStorage held, until the database holds it too
    stored: new Map(), asideStored: new Map(),   // what the database holds: qid -> attempts, key -> deadAt
    gone: new Set(), asideGone: new Map(),       // what left this page's copy (another tab's copy of it isn't taken back)
    writing: false, again: false, soon: false, retryTimer: 0, failing: 0, wroteOnce: false,
    wipe: false, markOn: false, track: false, cleared: false
  };
  // The queue when this phone's storage is full: kept in memory for as long as the app stays open (null = all is stored).
  let memQueue = null;
  function loadQueue()   {
    if (qs.mode === 'idb') return qs.mem.map(function (o) { return Object.assign({}, o); });   // (copies: a run counts its tries on its own)
    if (memQueue && !window.__hgSuppressQueuePersist) return memQueue.slice(); try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; }
  }
  // The queue to read, not to change (no copies)
  function peekQueue()   { return qs.mode === 'idb' ? qs.mem : loadQueue(); }
  // While signing out / switching user, a raced-out flush must NOT re-persist the queue after
  // hgClearTenantData wipes it — otherwise the departing user's ops would survive and replay into
  // the NEXT user's session (cross-tenant leak). auth-ui sets window.__hgSuppressQueuePersist before
  // wiping (the reload clears it); a running flush also stops sending at its next op.
  // True = stored on this phone. False = storage is full: the queue lives on in memory and the user is told (auth-ui).
  // Then the copy stored before is out of date (it may hold changes sent since, which the next start would send again over
  // newer data), so it goes, and its room may take the whole queue after all. If not, the small changes are kept on the
  // phone (storedPart: their qids), and a big one (a report with photos) only in memory; if not even those, none.
  const SMALL_OP = 60000;
  let storedPart = null;
  function saveQueue(q)  {
    if (window.__hgSuppressQueuePersist) return false;
    const all = q || [];
    if (qs.mode === 'idb') {
      if (!ownerOk()) return false;   // another tab signed out or switched account: nothing more is kept for this one (it starts again)
      setMem(all.slice());
      if (all.length) markSet();
      idbSoon();
      return !qs.failing;             // (false while the database refuses writes: storage full)
    }
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(all)); memQueue = null; storedPart = null; return true; }
    catch (e) {
      console.warn('[HG_SYNC] queue persist failed (storage full?)', e);
      memQueue = all.slice(); storedPart = new Set();
      try { localStorage.removeItem(QUEUE_KEY); } catch (_) {}
      try { localStorage.setItem(QUEUE_KEY, JSON.stringify(all)); memQueue = null; storedPart = null; return true; } catch (_) {}
      try {
        const small = all.filter(function (o) { try { return JSON.stringify(o).length <= SMALL_OP; } catch (_) { return false; } });
        if (small.length) { localStorage.setItem(QUEUE_KEY, JSON.stringify(small)); storedPart = new Set(small.map(function (o) { return o.qid; })); }
      } catch (_) { try { localStorage.removeItem(QUEUE_KEY); } catch (_) {} storedPart = new Set(); }
      return false;
    }
  }
  // The queue as it is now, when only memory holds all of it (storage full); null when the stored copy is the queue.
  // Sign-out and a user switch keep this one for the user, not the part on the phone.
  // In IndexedDB mode the stored copy isn't in localStorage: the queue is always this one (when there is any).
  function liveQueue() { if (qs.mode === 'idb') return qs.mem.length ? qs.mem.slice() : null; return memQueue ? memQueue.slice() : null; }
  function loadDead()    { try { return JSON.parse(localStorage.getItem(DEAD_KEY) || '[]'); } catch { return []; } }
  function saveDead(d)   {
    if (window.__hgSuppressQueuePersist) return;
    const last = (d || []).slice(-50);
    try { localStorage.setItem(DEAD_KEY, JSON.stringify(last)); }
    catch (_) {   // no room for what was in them: at least which ones, and why
      try { localStorage.setItem(DEAD_KEY, JSON.stringify(last.map(function (x) { const y = Object.assign({}, x); delete y.row; delete y.patch; return y; }))); } catch (_) {}
    }
  }
  function opId(op)      { return op.table + ':' + ((op.kind === 'delete' || op.kind === 'update') ? op.id : (op.row && op.row.id)); }
  // (In IndexedDB mode the queue keeps a copy of its own, as localStorage did: a row changed after it was queued doesn't change it.)
  function copyOp(op)    { try { return JSON.parse(JSON.stringify(op)); } catch (_) { return Object.assign({}, op); } }
  function enqueue(op)   {
    const key = opId(op);
    const q = peekQueue().filter(o => opId(o) !== key);   // a newer write for a record supersedes any pending op for it
    op.attempts = op.attempts || 0;
    op.fmt = 2;   // queued from v154 on (auth-ui doesn't report refused LIMS re-sends queued before it)
    // Unique per enqueue, so a running flush can tell ops added (or replaced) mid-run from the snapshot it is sending.
    op.qid = op.qid || newQid();
    if (qs.loading && qs.early) qs.early.add(op.qid);   // queued while the stored queue is read: joins it as the newest
    q.push(qs.mode === 'idb' ? copyOp(op) : op);
    latest.set(key, op.qid);
    noteNewer(key);
    const stored = saveQueue(q) || !!(storedPart && storedPart.has(op.qid));   // this change is on the phone, if not all of them
    try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}   // the top-bar sync chip counts it
    return stored;
  }
  // The newest write of each record made on this page, and the writes that are through: one that waited its turn is
  // left out when a newer one replaced it, or the queue has sent it already.
  const latest = new Map(), sentQids = new Set();
  function stillDue(op) { return !sentQids.has(op.qid) && latest.get(opId(op)) === op.qid; }
  function markSent(op) {
    if (op.qid) { sentQids.add(op.qid); if (sentQids.size > 500) sentQids.delete(sentQids.values().next().value); }
    noteNewer(opId(op));
  }
  function unqueue(op) {
    const q = peekQueue(), left = q.filter(o => o.qid !== op.qid);
    if (left.length !== q.length) { saveQueue(left); try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {} }
  }
  // One record's writes go to the server one after the other, whether sent at once or from the queue: two on their way
  // together could arrive in the wrong order, the older one last.
  const lanes = new Map();
  function inLane(key, fn) {
    const before = lanes.get(key) || Promise.resolve();
    const run = before.then(fn, fn);
    const tail = run.then(() => {}, () => {});
    lanes.set(key, tail);
    tail.then(() => { if (lanes.get(key) === tail) lanes.delete(key); });
    return run;
  }
  // Every send under way (a change sent at once, or the queue's), for sign-out to wait on before it sets the queue aside:
  // a change still uploading would otherwise be kept as unsent and sent again at the next sign-in, maybe over newer data.
  function settle() { return Promise.all(Array.from(lanes.values())).then(function () {}); }
  // A change the user made now: into the queue first (an app closed, or a connection that hangs, can't lose it), then
  // sent, then out of the queue. What fails stays there for the next flush. { data, sent }
  async function writeNow(sb, op) {
    const stored = enqueue(op);
    // (while the stored queue is read, at start, nothing is sent: the queue sends it, after those before it)
    if (!sb || !navigator.onLine || window.__hgOfflineSession || qs.loading) { if (!stored) sayUnsaved(); return { data: null, sent: false }; }
    return inLane(opId(op), async () => {
      if (!stillDue(op)) return { data: null, sent: sentQids.has(op.qid) };
      let error = null, data = null;
      try {
        const sent = await sendOp(sb, op, true);
        if (sent.timedOut) error = { message: 'timed out' };
        else { error = sent.res && sent.res.error; data = sent.res && sent.res.data; }
      } catch (e) { error = e; }
      if (error) {
        console.warn('[HG_DB]', op.table, op.kind + ' error — queued', error);
        if (!stored) sayUnsaved();
        if (String(error.code || '') === '23503') flushSoon();   // its parent is still on its way: the queue sends it after
        return { data: null, sent: false };
      }
      markSent(op); unqueue(op);
      return { data, sent: true };
    });
  }
  function sayUnsaved() { if (!window.__hgSuppressQueuePersist) { try { document.dispatchEvent(new CustomEvent('hg:sync:unsaved')); } catch (_) {} } }
  // Identity of one queued op: its qid, or table:id for ops queued before qids existed
  // (unique within a queue because enqueue de-dupes per record).
  function opTok(op)     { return op.qid ? 'q:' + op.qid : 'k:' + opId(op); }
  function queueLen()    { return peekQueue().length; }
  // Records with a change still waiting to be sent, as 'table:id'. A pull from the server must not
  // overwrite those local copies (the change would be lost): the queue sends them first.
  function pendingKeys() { return new Set(peekQueue().map(opId)); }
  // The set-aside list (H4): one entry per record ('table:id'), the newest refusal of it; kept with the queue, and in IndexedDB mode the
  // newest 50 in localStorage too (DEAD_KEY, as before: the service reports and RO enquiries read it there, and sign-out keeps it).
  function deadLetter(op, reason, code) {
    // What was in it is kept too (not the photos of a big report, which stays on this phone anyway), so it can be recovered.
    let body = null;
    try { body = op.kind === 'upsert' ? op.row : op.patch; if (JSON.stringify(body || null).length > (qs.mode === 'idb' ? ASIDE_BODY : 60000)) body = null; } catch (_) { body = null; }
    const e = { row: op.kind === 'upsert' ? (body || undefined) : undefined, patch: op.kind === 'update' ? (body || undefined) : undefined, kind: op.kind, table: op.table, id: (op.kind === 'delete' || op.kind === 'update') ? op.id : (op.row && op.row.id),
                attempts: op.attempts, reason: String(reason || '').slice(0, 300), code: String(code || ''), deadAt: new Date().toISOString() };
    e.key = asideKey(e);
    if (qs.mode === 'idb') {
      if (window.__hgSuppressQueuePersist || !ownerOk()) return;
      qs.asideGone.delete(e.key);
      asideAdd(qs.aside, e);
      markSet(); idbSoon(); mirrorDead(); asideChanged();
      return;
    }
    const d = loadDead().filter(function (x) { return !(x && typeof x === 'object' && asideKey(x) === e.key); });   // a newer refusal replaces the older
    d.push(e);
    saveDead(d);
    noteNewer(opId(op));
    asideChanged();
  }
  // Permanent = won't self-heal on retry: RLS/permission (42501, PGRST301), not-found (PGRST116),
  // any data-exception / integrity-constraint class (22xxx / 23xxx, incl. lettered codes like 22P02
  // / 23P01), or a 4xx other than timeout (408) / rate-limit (429). NOTE: supabase-js puts the HTTP
  // status on the RESPONSE envelope (res.status), not on res.error — flushQueue passes it in.
  // A sign-in that has run out (401) is not the change's fault: it waits for the next sign-in.
  function isPermanentError(err, status) {
    const code = String((err && err.code) || '');
    const s = Number(status || (err && (err.status || err.statusCode)) || 0);
    if (s === 401 || /^PGRST30[0-3]$/.test(code)) return false;
    // A record whose parent isn't on the server yet (23503: a sample before its customer, a result before its sample) is
    // tried again, not set aside: saving the parent again moves it behind its children in the queue, so it lands later
    // in the same run, and the next run sends the child (it waits up to the usual number of tries).
    if (code === '23503') return false;
    if (/^(42501|PGRST116|2[23][0-9A-Z]{3})$/.test(code)) return true;
    if (s >= 400 && s < 500 && s !== 408 && s !== 429) return true;
    return false;
  }

  // Single-flight: the online event, sign-in and sign-out can all ask for a flush at once; they share
  // one run instead of sending the same ops twice and racing each other's final save.
  let _flushRun = null, flushAgain = false;
  function flushQueue() {
    if (_flushRun) return _flushRun;
    _flushRun = _flushOnce().finally(() => { _flushRun = null; if (flushAgain) { flushAgain = false; flushSoon(); } });
    return _flushRun;
  }
  let flushTimer = 0;
  function flushSoon() { if (!flushTimer) flushTimer = setTimeout(() => { flushTimer = 0; flushQueue(); }, 500); }
  // A stalled request must not pin the single-flight run forever, so each op has a time limit. It
  // scales with the payload (a report with photos on a slow uplink needs minutes, ~100 kbps floor),
  // and a time-out is NOT a failed attempt: the op stays queued as it was, so a big upload is never
  // dead-lettered just for being slow (the run moves on past a big one, and stops if a small one
  // times out too).
  const OP_TIMEOUT_MS = 20000;
  function opTimeoutMs(op) {
    let n = 0;
    try { n = JSON.stringify(op.row || '').length; } catch (_) {}
    return Math.max(OP_TIMEOUT_MS, Math.round(n / 12.5));
  }
  async function sendOp(sb, op, wantRow) {
    const b = op.kind === 'upsert' ? (wantRow ? sb.from(op.table).upsert(op.row).select().maybeSingle() : sb.from(op.table).upsert(op.row))
            : op.kind === 'delete' ? sb.from(op.table).delete().eq('id', op.id)
            : op.kind === 'update' ? sb.from(op.table).update(op.patch).eq('id', op.id) : null;
    if (!b) return { res: { error: { message: 'unknown op kind' }, status: 400 }, timedOut: false };
    if (typeof b.abortSignal !== 'function' || typeof AbortController === 'undefined') return { res: await b, timedOut: false };
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), opTimeoutMs(op));
    try {
      const res = await b.abortSignal(ctrl.signal);
      return { res, timedOut: ctrl.signal.aborted };
    } catch (e) {
      if (ctrl.signal.aborted) return { res: null, timedOut: true };
      throw e;
    } finally { clearTimeout(t); }
  }
  // The queue may only be sent by the user it belongs to (hg-last-uid), in the organisation it was
  // made in (hg-last-org, checked against the loaded profile), and never while sign-out / a user or
  // org switch has frozen it (__hgSuppressQueuePersist) or a join has paused it (__hgQueuePaused).
  // Rows default to current_org() on the server, so sending under the wrong user or org would write
  // them into someone else's organisation.
  function queueOwner() { try { return localStorage.getItem('hg-last-uid'); } catch (_) { return null; } }
  function queueBlocked() { return !!(window.__hgSuppressQueuePersist || window.__hgQueuePaused); }
  async function mayFlushAs(sb, owner) {
    const s = (await sb.auth.getSession()).data.session;
    if (!s || !s.user || !owner || s.user.id !== owner || queueOwner() !== owner) return false;
    const p = window.HG_PROFILE;
    if (!p || p.id !== owner) return false;              // profile not loaded yet: refreshProfileCard flushes once it is
    let org = null;
    try { org = localStorage.getItem('hg-last-org'); } catch (_) {}
    // No organisation recorded (e.g. storage too full to record it) can't be compared: allow, as the
    // rows themselves carry organisation_id where it was known.
    return !org || org === (p.organisation_id || null);
  }
  async function _flushOnce() {
    if (!CONFIGURED) return;
    if (qs.loading) await qs.loading;   // the stored queue is read first (a change queued meanwhile is in it, the newest)
    const sb = window.HG_SUPA;
    if (!sb || queueBlocked()) return;
    const owner = queueOwner();
    if (!(await mayFlushAs(sb, owner))) return;
    const snapshot = loadQueue();
    if (!snapshot.length) return;
    const done = new Set();       // tokens sent or set aside
    const retry = new Map();      // token -> op with bumped attempts (transient failure, try again later)
    let deadened = 0, sentSome = false, waitsForParent = false;
    const deadItems = [];   // refused for good in this run: told to the user (auth-ui); lims-sync drops a lab result 0021 refused
    const opRowId = (op) => (op && op.row && op.row.id != null) ? String(op.row.id) : (op && op.id != null ? String(op.id) : '');
    // Persist progress after EVERY op, merged with the live queue. Ops enqueued while this run is
    // sending (new qids), or newer writes that replaced a snapshot op, are kept. The old single save at
    // the end dropped anything saved mid-flush, and left already-sent ops queued if the run was cut short
    // (e.g. sign-out's time limit), which could later replay stale data over newer edits.
    const persist = () => {
      const out = [];
      for (const o of peekQueue()) {
        const t = opTok(o);
        if (done.has(t)) continue;
        out.push(retry.has(t) ? retry.get(t) : o);
      }
      saveQueue(out);
      try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}   // the top-bar chip recounts
      return out.length;
    };
    for (const op of snapshot) {
      // Signing out / switching user froze the queue, or a join paused it: stop sending. Anything sent
      // after a freeze would stay in the frozen copy and replay later as a stale overwrite.
      if (queueBlocked()) break;
      // Another tab may have signed this user out or switched user since the run started.
      if (!(await mayFlushAs(sb, owner))) break;
      let error = null, status = 0;
      const t = opTok(op);
      try {
        // In the record's own lane, and left out if it was replaced or sent while it waited (see writeNow)
        const sent = await inLane(opId(op), () => (
          peekQueue().some(o => opTok(o) === t) && !queueBlocked() ? sendOp(sb, op) : { skip: true }));
        if (sent.skip) { if (queueBlocked()) break; continue; }
        if (sent.timedOut) {                               // too slow right now: op stays queued unchanged
          persist();
          if (opTimeoutMs(op) > OP_TIMEOUT_MS) continue;    // a big upload timed out: smaller ops behind it may still get through
          break;                                           // even a small op timed out: the link is down
        }
        const res = sent.res;
        error = res && res.error;                          // supabase-js returns {error} (no throw) on RLS/constraint
        status = (res && res.status) || 0;                 // HTTP status lives on the response envelope, not on error
      } catch (thrown) {
        error = thrown;                                    // network / transport failure → transient
      }
      if (!error) { markSent(op); done.add(t); sentSome = true; persist(); continue; }   // success → drop from the queue
      if (String(error.code || '') === '23503') waitsForParent = true;
      const http = Number(status || error.status || error.statusCode || 0);
      if (!isPermanentError(error, status) && (!http || http === 401)) { persist(); break; }   // no connection, or signed out: nothing is counted, all of it waits
      op.attempts = (op.attempts || 0) + 1;
      if (!isPermanentError(error, status) && op.attempts < MAX_ATTEMPTS) {
        retry.set(t, op);                                  // transient / unknown → retry, bounded
      } else {
        deadLetter(op, (error && (error.message || error.code)) || 'failed', error && error.code);   // permanent or exhausted → set aside
        // A change patch() folded into this write (an owner's removal) goes on its own now, in this run, unless a newer op
        // for the record is queued (that one supersedes, as always). Not reported as refused: what was asked for is sent.
        // (queued by v171, before op.patch: a service report write never carries deleted_at but for a removal folded in)
        const folded = (op.patch && typeof op.patch === 'object') ? op.patch
          : (op.table === 'service_reports' && op.row && op.row.deleted_at) ? { deleted_at: op.row.deleted_at } : null;
        const alone = (op.kind === 'upsert' && folded && op.row && op.row.id != null)
          ? { kind: 'update', table: op.table, id: op.row.id, patch: folded } : null;
        const refused = isPermanentError(error, status);   // refused for good; else it never got through (still said)
        if (alone && !peekQueue().some(o => opId(o) === opId(alone) && opTok(o) !== t)) {
          enqueue(alone);         // queued (kept if this run stops first) …
          snapshot.push(alone);   // … and sent after the ops already in this run
          if (!refused) {
            deadened++;
            deadItems.push({ table: op.table, kind: op.kind, status: Number(status) || 0, old: !op.fmt, code: String((error && error.code) || ''), reason: String((error && error.message) || '').slice(0, 200), id: opRowId(op) });
          }
        } else {
          deadened++;
          deadItems.push({ table: op.table, kind: op.kind, status: Number(status) || 0, old: !op.fmt, code: String((error && error.code) || ''), reason: String((error && error.message) || '').slice(0, 200), id: opRowId(op) });
        }
        done.add(t);
      }
      persist();
    }
    const remaining = persist();
    // A record waited for its parent and something got through (the parent, most likely): one more run soon sends it.
    if (waitsForParent && sentSome && remaining) flushAgain = true;
    if (deadened) console.warn('[HG_SYNC] ' + deadened + ' op(s) could not sync and were set aside (HG_DB.setAside())');
    document.dispatchEvent(new CustomEvent('hg:sync:flushed', { detail: { remaining, dead: setAsideCount(), deadNew: deadened, deadItems } }));
  }

  // ── The queue's own database (v194) ─────────────────────
  // Its copy belongs to one account and organisation (meta: owner, org) and counts only while localStorage says so (MARK_KEY, set
  // once it holds anything): auth-ui wipes that key with the rest of an account's data (sign-out, a user switch, a join), and a copy
  // without it, or of someone else, is wiped when it is read. Sign-out keeps the queue for the user from liveQueue(), as before.
  function lastOrg() { try { return localStorage.getItem('hg-last-org'); } catch (_) { return null; } }
  // A qid starts with the time it was made (8 figures, base 36). Made here, each one is later than the one before, so the order of
  // the stored copy (by that time) is the queue's.
  let lastQidT = 0;
  function qidAt(t) { const s = Math.max(0, Math.floor(t)).toString(36); return (s.length < 8 ? ('00000000' + s).slice(-8) : s) + Math.random().toString(36).slice(2, 8); }
  function newQid() { const t = Math.max(Date.now(), lastQidT + 1); lastQidT = t; return qidAt(t); }
  function qidTime(qid) { const n = parseInt(String(qid || '').slice(0, 8), 36); return isFinite(n) ? n : 0; }
  function ordOf(op) { const t = qs.ord.get(op.qid); return t != null ? t : qidTime(op.qid); }
  function seenT(t) { if (t > lastQidT) lastQidT = t; }
  function goneAdd(qid) { qs.gone.add(qid); if (qs.gone.size > 2000) qs.gone.delete(qs.gone.values().next().value); }
  function asideGoneAdd(k, at) { qs.asideGone.delete(k); qs.asideGone.set(k, at); if (qs.asideGone.size > 500) qs.asideGone.delete(qs.asideGone.keys().next().value); }
  function setMem(list) {
    const keep = new Set(list.map(function (o) { return o.qid; })), out = [];
    qs.mem.forEach(function (o) { if (!keep.has(o.qid)) { goneAdd(o.qid); out.push(o.qid); } });
    qs.mem = list;
    // What left the queue here (replaced by a newer change, sent, set aside) leaves the other tabs at once, not once it is written: a
    // run there must not send a change that a newer one has replaced (localStorage told them as soon as it was changed)
    if (out.length && qs.chan && qs.mode === 'idb' && !qs.loading) {
      try { qs.chan.postMessage({ o: qs.owner || null, qput: [], qbump: [], qdel: out, aput: [], adel: [] }); } catch (_) {}
    }
  }
  // Ops from localStorage (an install from before, a session without the database, a stash put back, a tab of an older version), in
  // their order: one no later than the one before it (the same millisecond) is placed just after it. [{ op, t }]
  function fromLs(list) {
    let prev = 0;
    const out = [];
    (Array.isArray(list) ? list : []).forEach(function (o) {
      if (!o || typeof o !== 'object') return;
      if (!o.qid) o = Object.assign({}, o, { qid: qidAt(prev + 1) });   // (queued before qids existed)
      let t = qidTime(o.qid);
      if (!(t > prev)) t = prev + 1;
      prev = t; seenT(t);
      out.push({ op: o, t: t });
    });
    return out;
  }
  function takeLs(pairs) { return pairs.map(function (x) { if (x.t !== qidTime(x.op.qid)) qs.ord.set(x.op.qid, x.t); return x.op; }); }
  // One op joining a list as enqueue and patch() would have put it there: the newest write of a record replaces the others, and a
  // change of some columns joins the write before it. (A joined op gets a qid of its own: one qid never stands for two contents.)
  function placeOp(list, op) {
    const k = opId(op);
    let last = null;
    for (let i = 0; i < list.length; i++) if (opId(list[i]) === k) last = list[i];
    let put = op;
    if (op.kind === 'update' && last && (last.kind === 'upsert' || last.kind === 'update')) {
      const qid = newQid();
      qs.ord.set(qid, ordOf(op));
      put = last.kind === 'upsert'
        ? Object.assign({}, last, { row: Object.assign({}, last.row, op.patch), patch: Object.assign({}, last.patch, op.patch), qid: qid, fmt: 2 })
        : Object.assign({}, op, { patch: Object.assign({}, last.patch, op.patch), qid: qid });
    }
    for (let i = list.length - 1; i >= 0; i--) if (opId(list[i]) === k) list.splice(i, 1);
    list.push(put);
    return list;
  }
  // The queue from the database ({ t, op }), from localStorage, and the changes made while they were read (the newest), as one.
  function mergeQueues(fromDb, fromLsOps, earlyOps) {
    const byQid = new Map();
    function add(o, t, src, i) {
      if (!o || typeof o !== 'object' || !o.qid) return;
      const had = byQid.get(o.qid);
      if (!had) byQid.set(o.qid, { op: o, t: t, src: src, i: i });
      else if ((o.attempts || 0) > (had.op.attempts || 0)) had.op = o;
    }
    fromDb.forEach(function (x, i) { add(x.op, Number(x.t) || qidTime(x.op && x.op.qid), 0, i); });
    fromLsOps.forEach(function (o, i) { add(o, ordOf(o), 1, i); });
    const all = Array.from(byQid.values()).sort(function (a, b) { return (a.t - b.t) || (a.src - b.src) || (a.i - b.i); });
    const out = [];
    let top = 0;
    all.forEach(function (x) { if (x.t !== qidTime(x.op.qid)) qs.ord.set(x.op.qid, x.t); seenT(x.t); if (x.t > top) top = x.t; placeOp(out, x.op); });
    // (the changes made meanwhile come after all of those, also when this phone's clock went back since)
    (earlyOps || []).forEach(function (o) { if (ordOf(o) <= top) { top++; qs.ord.set(o.qid, top); seenT(top); } else top = ordOf(o); placeOp(out, o); });
    return out;
  }
  function asideKey(e) { return e.key || (e.table + ':' + e.id); }
  // Into a set-aside list (key -> entry, oldest first): a newer refusal of a record replaces the older; a few hundred at most.
  function asideAdd(map, e) {
    if (!e || typeof e !== 'object' || !e.table || e.id == null) return false;
    const k = asideKey(e), had = map.get(k), a = String((had && had.deadAt) || ''), b = String(e.deadAt || '');
    if (had && (a > b || (a === b && (had.row || had.patch) && !(e.row || e.patch)))) return false;   // (the same one without what was in it: kept with it)
    map.delete(k);
    map.set(k, Object.assign({}, e, { key: k }));
    while (map.size > ASIDE_MAX) map.delete(map.keys().next().value);
    return true;
  }
  function asideFill(map, list) {
    (Array.isArray(list) ? list : []).filter(function (e) { return e && typeof e === 'object'; })
      .sort(function (a, b) { const x = String(a.deadAt || ''), y = String(b.deadAt || ''); return x < y ? -1 : x > y ? 1 : 0; })
      .forEach(function (e) { asideAdd(map, e); });
    return map;
  }
  // The set-aside list, oldest first, one per record (in localStorage mode an older version may have kept several)
  function asideList() { return Array.from((qs.mode === 'idb' ? qs.aside : asideFill(new Map(), loadDead())).values()); }
  function setAsideCount() { return qs.mode === 'idb' ? qs.aside.size : asideList().length; }
  // The newest entries in localStorage too (DEAD_KEY, as before; what was in a big one only in the database).
  function mirrorDead() {
    if (qs.mode !== 'idb' || window.__hgSuppressQueuePersist) return;
    const last = Array.from(qs.aside.values()).slice(-MIRROR_MAX);
    if (!last.length) { try { localStorage.removeItem(DEAD_KEY); } catch (_) {} return; }
    const bare = function (e) { const y = Object.assign({}, e); delete y.row; delete y.patch; return y; };
    const small = last.map(function (e) { let n = 0; try { n = JSON.stringify(e.row || e.patch || null).length; } catch (_) { n = Infinity; } return n <= 60000 ? e : bare(e); });
    try { localStorage.setItem(DEAD_KEY, JSON.stringify(small)); return; } catch (_) {}
    try { localStorage.setItem(DEAD_KEY, JSON.stringify(small.map(bare))); return; } catch (_) {}
    try { localStorage.removeItem(DEAD_KEY); } catch (_) {}
  }
  let asideTimer = 0;
  function asideChanged() {   // hg:sync:setaside, once for the changes made together
    if (asideTimer) return;
    asideTimer = setTimeout(function () {
      asideTimer = 0;
      try { document.dispatchEvent(new CustomEvent('hg:sync:setaside', { detail: { count: setAsideCount() } })); } catch (_) {}
    }, 0);
  }
  // This page's copy is the account's and organisation's it was read for. Another tab signing out or switching account or
  // organisation changes them: then this page keeps nothing more (auth-ui starts it again).
  function ownerOk() {
    const u = queueOwner(), g = lastOrg();
    // Signed in since this page started, with nothing queued: what it saw leave before was no account's, and is forgotten
    if (qs.owner === null && u && !qs.mem.length && !qs.aside.size) { qs.owner = u; qs.gone.clear(); qs.asideGone.clear(); }
    if (qs.org === null && g) qs.org = g;
    return u === qs.owner && (!qs.org || !g || g === qs.org);
  }
  function markSet() {
    if (qs.markOn || window.__hgSuppressQueuePersist) return;
    try { localStorage.setItem(MARK_KEY, '1'); qs.markOn = true; } catch (_) {}
  }
  // A session that couldn't use the database while it may hold changes (qs.track): when each record last changed here, so that the
  // database's older copies of them aren't sent over these later (they are left out when it is read again).
  function noteNewer(key) {
    if (!qs.track || qs.mode === 'idb' || window.__hgSuppressQueuePersist) return;
    try {
      const m = JSON.parse(localStorage.getItem(NEWER_KEY) || '{}') || {};
      delete m[key]; m[key] = Date.now();
      const ks = Object.keys(m);
      if (ks.length > 500) ks.slice(0, ks.length - 500).forEach(function (k) { delete m[k]; });
      localStorage.setItem(NEWER_KEY, JSON.stringify(m));
    } catch (_) {}
  }
  // Runs fn once the stored queue has been read (at once when it has, or when there is none to read)
  function afterQueueLoad(fn) {
    if (!qs.loading) return fn();
    qs.loading.then(function () { try { fn(); } catch (e) { console.error('[HG_SYNC]', e); } });
  }

  // Start: what localStorage holds now is read at once (so a change made meanwhile joins it), then the database.
  function qsStart() {
    // Another tab: a wipe of this account's data, a queue an older version left in localStorage, the set-aside list (from the start,
    // so that a wipe while the queue is read is seen)
    try { if (typeof window.addEventListener === 'function') window.addEventListener('storage', onStorage); } catch (_) {}
    let can = false;
    try { can = typeof indexedDB !== 'undefined' && !!indexedDB && typeof indexedDB.open === 'function' && typeof BroadcastChannel === 'function'; } catch (_) { can = false; }
    if (!can) return;
    try { qs.chan = new BroadcastChannel('hg_sync_v1'); } catch (_) { qs.chan = null; return; }
    qs.mode = 'idb';
    qs.owner = queueOwner(); qs.org = lastOrg();
    let raw = null, dead = null;
    try { raw = localStorage.getItem(QUEUE_KEY); dead = localStorage.getItem(DEAD_KEY); qs.markOn = !!localStorage.getItem(MARK_KEY); } catch (_) {}
    qs.lsRaw = raw;
    try { qs.mem = takeLs(fromLs(JSON.parse(raw || '[]'))); } catch (_) { qs.mem = []; }
    try { asideFill(qs.aside, JSON.parse(dead || '[]')); } catch (_) {}
    qs.early = new Set();
    qs.chan.onmessage = function (e) { onPeer(e && e.data); };
    qs.loading = new Promise(function (resolve) {
      openDb(function (db, got) {
        try { finishLoad(db, got); } catch (e) { console.error('[HG_SYNC] queue load', e); qs.loading = null; }
        resolve();
      });
    });
  }
  // (Safari 14 can leave the first open of a start unanswered until the list of databases has been read: there, that is read first.)
  function idbReady(cb) {
    let ua = '';
    try { ua = String(navigator.userAgent || ''); } catch (_) {}
    if (typeof indexedDB.databases !== 'function' || !/Safari\//.test(ua) || /Chrom(e|ium)\/|Android/.test(ua)) { cb(); return; }
    let done = false, iv = 0, n = 0;
    const go = function () { if (done) return; done = true; clearInterval(iv); cb(); };
    const ask = function () { if (++n > 40) { go(); return; } try { indexedDB.databases().then(go, go); } catch (_) { go(); } };   // (4 seconds at most)
    iv = setInterval(ask, 100);
    ask();
  }
  // The database opened and read (cb(db, { q, a, m })), or cb(null) when it can't be (an error, or no answer in LOAD_MS).
  function openDb(cb) {
    let done = false, timer = 0;
    const finish = function (db, got) {
      if (done) { if (db) { try { db.close(); } catch (_) {} } return; }
      done = true; clearTimeout(timer); cb(db, got);
    };
    timer = setTimeout(function () { finish(null); }, LOAD_MS);
    try { idbReady(function () { if (!done) openNow(finish); }); } catch (_) { finish(null); }
  }
  function openNow(finish) {
    let req;
    try { req = indexedDB.open(IDB_NAME, 1); } catch (_) { finish(null); return; }
    req.onupgradeneeded = function () {
      try { const db = req.result; ['queue', 'setaside', 'meta'].forEach(function (s) { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s); }); } catch (_) {}
    };
    req.onerror = function () { finish(null); };
    req.onsuccess = function () {
      const db = req.result;
      try {
        const tx = db.transaction(['queue', 'setaside', 'meta'], 'readonly'), got = {};
        const qStore = tx.objectStore('queue'), aStore = tx.objectStore('setaside');
        if (typeof qStore.getAll !== 'function') throw new Error('no getAll');
        const r1 = qStore.getAll(), r2 = aStore.getAll(), r3 = tx.objectStore('meta').get('m');
        r1.onsuccess = function () { got.q = r1.result; };
        r2.onsuccess = function () { got.a = r2.result; };
        r3.onsuccess = function () { got.m = r3.result; };
        tx.oncomplete = function () { finish(db, got); };
        tx.onabort = function () { try { db.close(); } catch (_) {} finish(null); };
      } catch (_) { try { db.close(); } catch (_) {} finish(null); }
    };
  }
  function finishLoad(db, got) {
    const early = qs.early || new Set();
    qs.early = null;
    const earlyOps = qs.mem.filter(function (o) { return early.has(o.qid); });
    if (!db || qs.cleared) {
      // Not read (no answer, an error), or another tab wiped this account's data meanwhile: localStorage, as before, for this session.
      // A database that may hold changes (MARK_KEY) keeps them for a later start; the changes made from now on are noted, so that
      // those older ones aren't sent over them then. The changes made meanwhile join the queue localStorage holds now.
      if (db) { try { db.close(); } catch (_) {} }
      let keep = earlyOps;
      if (!qs.cleared) {
        try { keep = takeLs(fromLs(JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'))).filter(function (o) { return !early.has(o.qid); }); } catch (_) { keep = []; }
        earlyOps.forEach(function (o) { placeOp(keep, o); });
      }
      qs.loading = null; qs.mode = 'ls'; qs.track = !qs.cleared && qs.markOn;
      qs.mem = []; qs.aside = new Map();
      if (qs.chan) { try { qs.chan.close(); } catch (_) {} qs.chan = null; }
      if (earlyOps.length) {
        earlyOps.forEach(function (o) { noteNewer(opId(o)); });
        if (!saveQueue(keep)) sayUnsaved();
      }
      try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}
      asideChanged();
      return;
    }
    qs.db = db;
    // Closed under this page (a newer version of the app upgrading it, the browser's data cleared): localStorage from now on, with the
    // whole queue, if it is still this account's (when the browser's data was cleared it isn't kept again).
    const lost = function () {
      if (qs.db !== db || qs.mode !== 'idb') return;
      try { db.close(); } catch (_) {}
      qs.db = null;
      if (!window.__hgSuppressQueuePersist && ownerOk()) toLs(); else toLsCleared();
    };
    try { db.onversionchange = lost; db.onclose = lost; } catch (_) {}
    let marked = qs.markOn;
    try { marked = !!localStorage.getItem(MARK_KEY); } catch (_) {}
    const meta = got && got.m ? got.m : null;
    const rowsQ = (got && Array.isArray(got.q) ? got.q : []).filter(function (x) { return x && x.op && typeof x.op === 'object' && x.op.qid; });
    const rowsA = (got && Array.isArray(got.a) ? got.a : []).filter(function (e) { return e && typeof e === 'object' && e.key; });
    // Someone else's copy, or one auth-ui has wiped the key of: it goes (the first write clears the database).
    const foreign = (rowsQ.length || rowsA.length) && (!meta || (meta.owner || null) !== (qs.owner || null)
      || (meta.org && qs.org && meta.org !== qs.org) || (!marked && meta.marked !== false));
    let keepQ = [], keepA = [];
    if (foreign) qs.wipe = true;
    else {
      rowsQ.forEach(function (x) { qs.stored.set(x.op.qid, x.op.attempts || 0); });
      rowsA.forEach(function (e) { qs.asideStored.set(e.key, e.deadAt); });
      // Changed since in a session without the database: the older copies here go (the next write takes them out).
      let newer = {};
      try { newer = JSON.parse(localStorage.getItem(NEWER_KEY) || '{}') || {}; } catch (_) {}
      keepQ = rowsQ.filter(function (x) { return !(newer[opId(x.op)] >= (Number(x.t) || qidTime(x.op.qid))); });
      keepA = rowsA.filter(function (e) { return !(newer['a:' + e.key] >= Date.parse(e.deadAt)); });
    }
    const fromLsOps = qs.mem.filter(function (o) { return !early.has(o.qid); });
    qs.mem = mergeQueues(keepQ, fromLsOps, earlyOps);
    // (what was replaced or left out isn't taken back from another tab. A copy wiped as someone else's isn't this page's to keep out:
    // the same changes can come back for their own account, from its saved data put back in another tab.)
    const inQ = new Set(qs.mem.map(function (o) { return o.qid; }));
    if (!foreign) rowsQ.forEach(function (x) { if (!inQ.has(x.op.qid)) goneAdd(x.op.qid); });
    fromLsOps.concat(earlyOps).forEach(function (o) { if (!inQ.has(o.qid)) goneAdd(o.qid); });
    const lsAside = Array.from(qs.aside.values());
    qs.aside = asideFill(new Map(), keepA.concat(lsAside));
    qs.loading = null;
    if (qs.mem.length || qs.aside.size) markSet();
    const inbox = qs.inbox; qs.inbox = [];
    inbox.forEach(onPeer);
    idbWrite();   // (the first write: what came from localStorage goes into the database, then out of localStorage)
    try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}
    asideChanged();
  }

  // ── Writing it through ──
  function idbSoon() {
    if (qs.mode !== 'idb' || qs.loading || qs.soon) return;
    qs.soon = true;
    Promise.resolve().then(function () { qs.soon = false; idbWrite(); });
  }
  // What the database is missing, and what it still holds that went: { put, del, aput, adel, wipe }, or null when it is up to date.
  function idbPlan() {
    const put = [], del = [], aput = [], adel = [], wipe = qs.wipe, inMem = new Set();
    qs.mem.forEach(function (o) {
      inMem.add(o.qid);
      const a = o.attempts || 0, s = qs.stored.get(o.qid);
      if (wipe || s !== a) put.push({ o: o, a: a, t: ordOf(o), fresh: wipe || s === undefined || s === -1 });
    });
    if (!wipe) qs.stored.forEach(function (_, qid) { if (!inMem.has(qid)) del.push(qid); });
    qs.aside.forEach(function (e, k) { if (wipe || qs.asideStored.get(k) !== e.deadAt) aput.push(e); });
    if (!wipe) qs.asideStored.forEach(function (d, k) { if (!qs.aside.has(k)) adel.push([k, d]); });
    if (!put.length && !del.length && !aput.length && !adel.length && !wipe && qs.wroteOnce) return null;
    return { put: put, del: del, aput: aput, adel: adel, wipe: wipe };
  }
  function putClone(store, v, key) {
    try { store.put(v, key); }
    catch (e) { if (e && e.name === 'DataCloneError') store.put(JSON.parse(JSON.stringify(v)), key); else throw e; }
  }
  // One transaction: all of it lands, or none of it (then done(false, error)).
  function runTx(plan, done) {
    let tx, ended = false;
    const end = function (ok, e) { if (!ended) { ended = true; done(ok, e); } };
    try { tx = qs.db.transaction(['queue', 'setaside', 'meta'], 'readwrite'); } catch (e) { end(false, e); return; }
    tx.oncomplete = function () { end(true); };
    tx.onabort = function () { end(false, tx.error); };
    try {
      const q = tx.objectStore('queue'), a = tx.objectStore('setaside');
      if (plan.wipe) { q.clear(); a.clear(); }
      plan.del.forEach(function (qid) { q.delete(qid); });
      plan.adel.forEach(function (d) { a.delete(d[0]); });
      plan.put.forEach(function (x) { putClone(q, { t: x.t, op: x.o }, x.o.qid); });
      plan.aput.forEach(function (e) { putClone(a, e, e.key); });
      tx.objectStore('meta').put({ owner: qs.owner || null, org: qs.org || lastOrg(), marked: qs.markOn, t: Date.now() }, 'm');
    } catch (e) { try { tx.abort(); } catch (_) {} end(false, e); }
  }
  function idbWrite() {
    if (qs.mode !== 'idb' || qs.loading || !qs.db) return;
    if (qs.writing) { qs.again = true; return; }
    if (qs.failing) return;   // (storage full: the retry writes it, part by part)
    if (window.__hgSuppressQueuePersist || !ownerOk()) {   // frozen (sign-out, a user switch): later, if this page goes on
      if (!qs.retryTimer) qs.retryTimer = setTimeout(function () { qs.retryTimer = 0; idbWrite(); }, 1000);
      return;
    }
    const plan = idbPlan();
    if (!plan) return;
    qs.writing = true;
    runTx(plan, function (ok, err) {
      qs.writing = false;
      if (qs.mode !== 'idb') return;
      if (ok) { qs.failing = 0; landed(plan); }
      else idbFailed(err);
      if (qs.again) { qs.again = false; idbSoon(); }
    });
  }
  // A write that landed: what the database holds now, told to the other tabs; the first one takes the copy out of localStorage.
  function landed(plan) {
    if (plan.wipe) { qs.stored.clear(); qs.asideStored.clear(); qs.wipe = false; }
    plan.del.forEach(function (qid) { qs.stored.delete(qid); });
    plan.put.forEach(function (x) { qs.stored.set(x.o.qid, x.a); });
    plan.adel.forEach(function (d) { qs.asideStored.delete(d[0]); });
    plan.aput.forEach(function (e) { qs.asideStored.set(e.key, e.deadAt); });
    qs.wroteOnce = true;
    post(plan);
    lsHandOver();
  }
  function post(plan) {
    if (!qs.chan) return;
    const m = { o: qs.owner || null, qput: [], qbump: [], qdel: plan.del.slice(), aput: plan.aput.slice(), adel: plan.adel.slice() };
    plan.put.forEach(function (x) { if (x.fresh) m.qput.push({ t: x.t, op: x.o }); else m.qbump.push([x.o.qid, x.a]); });
    if (!m.qput.length && !m.qbump.length && !m.qdel.length && !m.aput.length && !m.adel.length) return;
    try { qs.chan.postMessage(m); }
    catch (_) { try { qs.chan.postMessage(JSON.parse(JSON.stringify(m))); } catch (_) {} }
  }
  // The queue localStorage held goes once the database holds it. More put there meanwhile (a tab of an older version) is taken in first.
  function lsHandOver() {
    if (qs.lsDone || qs.mode !== 'idb' || window.__hgSuppressQueuePersist) return;
    let raw = null;
    try { raw = localStorage.getItem(QUEUE_KEY); } catch (_) { return; }
    if (raw != null && raw !== qs.lsRaw) { qs.lsRaw = raw; if (adoptLs(raw)) { idbSoon(); return; } }
    try { if (raw != null) localStorage.removeItem(QUEUE_KEY); localStorage.removeItem(NEWER_KEY); } catch (_) {}
    qs.lsRaw = null; qs.lsDone = true;
    mirrorDead();
  }
  // A queue another tab left in localStorage, taken into this one: what this page has seen leave (sent, set aside, replaced) isn't.
  function adoptLs(raw) {
    let list = [];
    try { list = JSON.parse(raw || '[]'); } catch (_) { return false; }
    const have = new Set(qs.mem.map(function (o) { return o.qid; }));
    const add = takeLs(fromLs(list).filter(function (x) { return !have.has(x.op.qid) && !qs.gone.has(x.op.qid) && !sentQids.has(x.op.qid); }));
    if (!add.length) return false;
    setMem(mergeQueues([], qs.mem.concat(add), []));
    markSet();
    try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}
    return true;
  }
  // A write that failed (storage full, most likely). The first one after the start: nothing of it is in the database, so localStorage
  // is used, as before. Later: the user is told (auth-ui), it stays in memory, and is tried again, part by part.
  function idbFailed(err) {
    console.warn('[HG_SYNC] queue write failed (storage full?)', err);
    if (!qs.wroteOnce) { toLs(); return; }
    qs.failing++;
    if (qs.failing === 1) sayUnsaved();
    idbRetry();
  }
  // Tried again after 2, 4, 8 … seconds, every 30 seconds at most (room may be made meanwhile: Free up space)
  function idbRetry() {
    if (!qs.retryTimer) qs.retryTimer = setTimeout(function () { qs.retryTimer = 0; idbSafe(); }, Math.min(30000, 1000 * Math.pow(2, qs.failing)));
  }
  // Part by part: first what leaves the database (it frees room, and a copy sent since must never stay there to be sent again), then
  // each change on its own, the small ones first; a set-aside entry without what was in it if it doesn't fit. If even taking out
  // fails, the database can't be written: localStorage, as before.
  function idbSafe() {
    if (qs.mode !== 'idb' || !qs.db) return;
    if (qs.writing || window.__hgSuppressQueuePersist || !ownerOk()) { qs.retryTimer = setTimeout(function () { qs.retryTimer = 0; idbSafe(); }, 1000); return; }
    const plan = idbPlan();
    if (!plan) { qs.failing = 0; return; }
    const steps = [{ put: [], del: plan.del, aput: [], adel: plan.adel, wipe: plan.wipe }];
    const size = function (x) { try { return JSON.stringify(x.o).length; } catch (_) { return Infinity; } };
    plan.put.slice().sort(function (x, y) { return size(x) - size(y); }).forEach(function (x) { steps.push({ put: [x], del: [], aput: [], adel: [], wipe: false }); });
    plan.aput.forEach(function (e) { steps.push({ put: [], del: [], aput: [e], adel: [], wipe: false }); });
    qs.writing = true;
    let failed = 0, i = 0;
    (function next() {
      if (qs.mode !== 'idb') { qs.writing = false; return; }
      if (i >= steps.length) {
        qs.writing = false;
        if (failed) {
          qs.failing++;   // (the user was told when it began; a change made meanwhile is told as it is made, writeNow)
          idbRetry();
        } else qs.failing = 0;
        if (qs.again) { qs.again = false; idbSoon(); }
        return;
      }
      const s = steps[i++], first = i === 1;
      runTx(s, function (ok) {
        if (ok) { landed(s); next(); return; }
        if (first) { qs.writing = false; toLs(); return; }
        const e = s.aput[0];
        if (e && (e.row || e.patch)) {
          const y = Object.assign({}, e); delete y.row; delete y.patch;
          qs.aside.set(e.key, y);   // (what was in it doesn't fit: which change, and why, is kept)
          steps.push({ put: [], del: [], aput: [y], adel: [], wipe: false });
        } else failed++;
        next();
      });
    })();
  }
  // The database can't be written: localStorage, as before, for the rest of this session, with all of the queue. What the database
  // still holds stays for a later start; the changes made from now on are noted, so that those older ones aren't sent over them.
  function toLs() {
    if (qs.mode !== 'idb') return;
    const q = qs.mem.slice(), d = Array.from(qs.aside.values());
    qs.mode = 'ls'; qs.track = true;
    qs.mem = []; qs.aside = new Map();
    if (qs.chan) { try { qs.chan.close(); } catch (_) {} qs.chan = null; }
    if (qs.db) { try { qs.db.close(); } catch (_) {} qs.db = null; }
    if (!saveQueue(q)) sayUnsaved();
    if (d.length) saveDead(d);
    try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}
    asideChanged();
  }
  // Another tab wiped this account's data (sign-out, a user switch, a join: MARK_KEY went with it). This page's copy goes too, as it
  // went from localStorage before, and from now on this page uses localStorage, as that tab left it.
  function toLsCleared() {
    qs.mode = 'ls'; qs.mem = []; qs.aside = new Map(); qs.stored.clear(); qs.asideStored.clear(); qs.markOn = false;
    memQueue = null; storedPart = null;
    if (qs.chan) { try { qs.chan.close(); } catch (_) {} qs.chan = null; }
    if (qs.db) { try { qs.db.close(); } catch (_) {} qs.db = null; }
    try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {}
    asideChanged();
  }
  // What another tab of the app wrote (each tab writes its own changes): this page's copy follows.
  function onPeer(m) {
    if (!m || typeof m !== 'object' || qs.mode !== 'idb') return;
    if (qs.loading) { qs.inbox.push(m); return; }
    if (window.__hgSuppressQueuePersist || !ownerOk() || (m.o || null) !== (qs.owner || null)) return;
    let qc = false, ac = false, check = false;
    (Array.isArray(m.qdel) ? m.qdel : []).forEach(function (qid) {
      for (let i = qs.mem.length - 1; i >= 0; i--) if (qs.mem[i].qid === qid) { qs.mem.splice(i, 1); qc = true; }
      goneAdd(qid);
      if (qs.stored.has(qid)) check = true;   // (qs.stored keeps it: had this page put it back meanwhile, its next write takes it out again)
    });
    (Array.isArray(m.qput) ? m.qput : []).forEach(function (x) {
      const o = x && x.op;
      if (!o || typeof o !== 'object' || !o.qid) return;
      if (qs.gone.has(o.qid) || sentQids.has(o.qid)) { qs.stored.set(o.qid, -1); check = true; return; }   // gone from here already: out again
      const t = Number(x.t) || qidTime(o.qid);
      if (t !== qidTime(o.qid)) qs.ord.set(o.qid, t);
      seenT(t);
      const i = qs.mem.findIndex(function (p) { return p.qid === o.qid; });
      if (i >= 0) { if ((o.attempts || 0) >= (qs.mem[i].attempts || 0)) qs.mem[i] = o; }
      else {
        let at = qs.mem.length;
        while (at > 0 && ordOf(qs.mem[at - 1]) > t) at--;
        qs.mem.splice(at, 0, o);
      }
      qs.stored.set(o.qid, o.attempts || 0);
      qc = true;
    });
    (Array.isArray(m.qbump) ? m.qbump : []).forEach(function (b) {
      if (!Array.isArray(b)) return;
      const n = Number(b[1]) || 0, o = qs.mem.find(function (p) { return p.qid === b[0]; });
      if (o && n > (o.attempts || 0)) o.attempts = n;
      if (qs.stored.has(b[0])) qs.stored.set(b[0], n);
    });
    (Array.isArray(m.aput) ? m.aput : []).forEach(function (e) {
      if (!e || typeof e !== 'object' || !e.key) return;
      const g = qs.asideGone.get(e.key);
      if (g && String(g) >= String(e.deadAt || '')) return;
      if (asideAdd(qs.aside, e)) { qs.asideStored.set(e.key, e.deadAt); ac = true; }
    });
    (Array.isArray(m.adel) ? m.adel : []).forEach(function (d) {
      if (!Array.isArray(d)) return;
      const cur = qs.aside.get(d[0]);
      if (cur && String(cur.deadAt || '') <= String(d[1] || '')) { qs.aside.delete(d[0]); ac = true; }
      asideGoneAdd(d[0], d[1]);
    });
    if ((m.qput && m.qput.length) || (m.aput && m.aput.length)) qs.markOn = true;   // (that tab set MARK_KEY)
    if (check) idbSoon();
    if (qc) { try { document.dispatchEvent(new CustomEvent('hg:sync:queued')); } catch (_) {} }
    if (ac) { mirrorDead(); asideChanged(); }
  }
  // localStorage changed in another tab: the wipe of this account's data (above), a queue an older version left there (taken in),
  // or, in localStorage mode, the set-aside list.
  function onStorage(e) {
    const k = e ? e.key : undefined;
    if (k !== null && k !== MARK_KEY && k !== QUEUE_KEY && k !== DEAD_KEY) return;
    if (qs.mode === 'idb') {
      let marked = true;
      try { marked = !!localStorage.getItem(MARK_KEY); } catch (_) {}
      if ((k === MARK_KEY || k === null) && !marked && qs.markOn) { if (qs.loading) qs.cleared = true; else toLsCleared(); return; }
      if (k === QUEUE_KEY && e.newValue && !qs.loading && !window.__hgSuppressQueuePersist && ownerOk()) {
        qs.lsDone = false;
        if (adoptLs(e.newValue)) { qs.lsRaw = e.newValue; idbSoon(); } else { qs.lsRaw = null; lsHandOver(); }
      }
      return;
    }
    if (k === DEAD_KEY || k === null) asideChanged();
  }

  // ── The set-aside list, for the "Changes not saved" screen (H4) ──
  // Newest first: { key, table, id, kind, at, code, message, row } (row: what was sent, when there was room for it).
  function setAside() {
    return Promise.resolve(qs.loading).then(function () {
      return asideList().reverse().map(function (e) {
        return { key: asideKey(e), table: e.table, id: e.id, kind: e.kind, at: e.deadAt || null, code: e.code || '', message: e.reason || '',
                 row: e.kind === 'update' ? (e.patch || null) : e.kind === 'upsert' ? (e.row || null) : null };
      });
    });
  }
  function asideRemove(key) {
    if (window.__hgSuppressQueuePersist) return false;
    if (qs.mode === 'idb') {
      const e = qs.aside.get(key);
      if (!e || !ownerOk()) return false;
      qs.aside.delete(key); asideGoneAdd(key, e.deadAt);
      idbSoon(); mirrorDead(); asideChanged();
      return true;
    }
    const d = loadDead(), left = d.filter(function (x) { return !(x && typeof x === 'object' && asideKey(x) === key); });
    if (left.length === d.length) return false;
    if (left.length) saveDead(left); else { try { localStorage.removeItem(DEAD_KEY); } catch (_) {} }
    noteNewer('a:' + key);
    asideChanged();
    return true;
  }
  // Lets it go: true when it was in the list.
  async function setAsideDiscard(key) {
    if (qs.loading) await qs.loading;
    return asideRemove(String(key));
  }
  // Puts it back in the queue and sends it: true once the server has it, false while it waits (offline) or when it was refused
  // again (then it is in the list again, as the newest). A newer write of the whole record (or its removal) already waiting goes
  // as it is; a change of some of its columns waiting goes with this one.
  async function setAsideRetry(key) {
    key = String(key);
    if (qs.loading) await qs.loading;
    const e = asideList().filter(function (x) { return asideKey(x) === key; }).pop();
    if (!e) return false;
    let op = e.kind === 'delete' ? { kind: 'delete', table: e.table, id: e.id }
      : e.kind === 'update' ? (e.patch ? { kind: 'update', table: e.table, id: e.id, patch: e.patch } : null)
      : (e.row ? { kind: 'upsert', table: e.table, row: e.row } : null);
    if (!op) return false;   // what was in it couldn't be kept (no room): it can only be let go
    const waiting = peekQueue().filter(function (o) { return opId(o) === key; }).pop();
    if (waiting && waiting.kind === 'update' && op.kind !== 'delete') {
      op = op.kind === 'upsert'
        ? { kind: 'upsert', table: op.table, row: Object.assign({}, op.row, waiting.patch), patch: Object.assign({}, waiting.patch) }
        : { kind: 'update', table: op.table, id: op.id, patch: Object.assign({}, op.patch, waiting.patch) };
    } else if (waiting) op = null;
    if (!asideRemove(key)) return false;
    if (op) enqueue(op);
    const queued = function () { return peekQueue().some(function (o) { return opId(o) === key; }); };
    await flushQueue();
    if (queued()) await flushQueue();   // (a run already under way when it was queued doesn't send it: the next one does)
    return !queued() && !asideList().some(function (x) { return asideKey(x) === key; });
  }

  qsStart();

  // ── Init ────────────────────────────────────────────────
  waitForSdk(function init() {
    if (!CONFIGURED) {
      console.warn('[HG_SUPA] Not configured yet — running in local-only mode. Edit SUPABASE_URL / SUPABASE_ANON_KEY in supabase-client.js.');
    }

    const client = CONFIGURED
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storage: window.localStorage,
            storageKey: 'hg-auth-v1'
          }
        })
      : null;

    window.HG_SUPA = client;

    // ── Auth helpers ────────────────────────────────────
    const HG_AUTH = {
      configured: CONFIGURED,
      get client() { return client; },

      async getSession() {
        if (!client) return null;
        const { data } = await client.auth.getSession();
        return data.session || null;
      },

      async getProfile() {
        if (!client) return null;
        const session = await this.getSession();
        if (!session) return null;
        // Given up after 20 s: on a connection that never answers (a Wi-Fi login page, the server down)
        // the app keeps retrying while the user isn't confirmed, and must not pile up hung requests.
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 20000) : 0;
        try {
          let q = client
            .from('profiles')
            .select('id, email, full_name, phone, organisation_id, role, language, preferences, created_at, organisations(name,slug,type,erp_tenant_id)')
            .eq('id', session.user.id);
          if (ctrl && typeof q.abortSignal === 'function') q = q.abortSignal(ctrl.signal);
          const { data, error } = await q.maybeSingle();
          if (error) { console.warn('[HG_AUTH] getProfile error', error); return null; }
          return data;
        } catch (e) {
          console.warn('[HG_AUTH] getProfile failed', e);
          return null;
        } finally { clearTimeout(timer); }
      },

      async signUpEmail(email, password, fullName) {
        if (!client) throw new Error('Cloud not configured.');
        const { data, error } = await client.auth.signUp({
          email, password,
          options: { data: { full_name: fullName || '' } }
        });
        if (error) throw error;
        return data;
      },

      async signInEmail(email, password) {
        if (!client) throw new Error('Cloud not configured.');
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
      },

      async signInGoogle() {
        if (!client) throw new Error('Cloud not configured.');
        const { error } = await client.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: location.origin + location.pathname }
        });
        if (error) throw error;
      },

      async sendPasswordReset(email) {
        if (!client) throw new Error('Cloud not configured.');
        const { error } = await client.auth.resetPasswordForEmail(email, {
          redirectTo: location.origin + location.pathname
        });
        if (error) throw error;
      },

      async signOut() {
        if (!client) return;
        await client.auth.signOut({ scope: 'local' });   // this phone only: the person's other phones stay signed in
      },

      // Set a new password for the signed-in user (after a reset link, or from Profile).
      async updatePassword(password) {
        if (!client) throw new Error('Cloud not configured.');
        const { error } = await client.auth.updateUser({ password });
        if (error) throw error;
      },

      // The user's own name / phone (RLS profiles_self_update: own row; role and organisation can't change).
      async updateMyProfile(fields) {
        if (!client) throw new Error('Cloud not configured.');
        const session = await this.getSession();
        if (!session) throw new Error('You are signed out. Sign in and try again.');
        const patch = {};
        ['full_name', 'phone'].forEach((k) => { if (fields && k in fields) patch[k] = fields[k]; });
        const { data, error } = await client.from('profiles').update(patch).eq('id', session.user.id)
          .select('full_name, phone').maybeSingle();
        if (error) throw error;
        if (!data) throw new Error('Your profile could not be updated.');
        return data;
      },

      // Patch a single key into profiles.preferences. The other keys are read from the server just before the write
      // (another phone may have changed them since this one loaded the profile), and this page's writes go one at a
      // time, so two keys saved close together (the home order, the pins) don't undo each other.
      setPreference(key, value) {
        const uid = (window.HG_PROFILE && window.HG_PROFILE.id) || null;   // whose preference it is, when asked
        const run = () => this._writePreference(key, value, uid);
        const p = (this._prefChain || Promise.resolve()).then(run, run);
        this._prefChain = p.catch(() => null);
        return p;
      },
      async _writePreference(key, value, uid) {
        if (!client) return null;
        const session = await this.getSession();
        if (!session) return null;
        if (uid && session.user.id !== uid) return null;   // waited behind another write, and someone else signed in since
        // Each request is given up after 15 s (a connection that never answers): the writes after it must not wait for ever.
        const limited = async (q) => {
          const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), 15000) : 0;
          try { return await ((ctrl && typeof q.abortSignal === 'function') ? q.abortSignal(ctrl.signal) : q); } finally { clearTimeout(timer); }
        };
        let current = (window.HG_PROFILE && window.HG_PROFILE.preferences) || {};
        try {
          const r = await limited(client.from('profiles').select('preferences').eq('id', session.user.id).maybeSingle());
          if (r && !r.error && r.data && r.data.preferences && typeof r.data.preferences === 'object') current = r.data.preferences;
        } catch (_) {}
        const next = Object.assign({}, current, { [key]: value });
        const { data, error } = await limited(client
          .from('profiles')
          .update({ preferences: next })
          .eq('id', session.user.id)
          .select('preferences')
          .maybeSingle());
        if (error) { console.warn('[HG_AUTH] setPreference error', error); return null; }
        if (window.HG_PROFILE) window.HG_PROFILE.preferences = data?.preferences || next;
        return data?.preferences || next;
      },

      onChange(handler) {
        if (!client) return () => {};
        const { data: { subscription } } = client.auth.onAuthStateChange((evt, session) => handler(session, evt));
        return () => subscription.unsubscribe();
      }
    };
    // (once the stored queue has been read: auth-ui starts on HG_AUTH, and the counts it shows are the whole queue's)
    afterQueueLoad(function () { window.HG_AUTH = HG_AUTH; });

    // ── DB helpers ──────────────────────────────────────
    function tableApi(table) {
      return {
        async list(filters) {
          if (!client) return [];
          let q = client.from(table).select('*');
          if (filters) Object.entries(filters).forEach(([k, v]) => { q = q.eq(k, v); });
          const { data, error } = await q;
          if (error) { console.warn('[HG_DB]', table, 'list error', error); return []; }
          return data || [];
        },
        // Every row in id order, page by page after the last id seen (a row added or removed meanwhile can't
        // shift a page), or null when a page fails: unlike list(), a caller can tell "the server has none"
        // from "couldn't ask". PAGE must not exceed the API's max rows per request (Supabase: 1000), since a
        // shorter page is taken as the last one. opts.since (an ISO time): only the rows changed since then (updated_at,
        // migration 0029: lims-sync's pulls after the first, H3).
        async listAll(filters, opts) {
          if (!client) return null;
          const PAGE = 1000, out = [], since = opts && opts.since;
          let after = null;
          for (;;) {
            let q = client.from(table).select('*');
            if (filters) Object.entries(filters).forEach(([k, v]) => { q = q.eq(k, v); });
            if (since) q = q.gte('updated_at', since);
            if (after !== null) q = q.gt('id', after);
            let res;
            try { res = await q.order('id', { ascending: true }).limit(PAGE); }
            catch (e) { console.warn('[HG_DB]', table, 'listAll failed', e); return null; }
            if (!res || res.error || !Array.isArray(res.data)) { console.warn('[HG_DB]', table, 'listAll error', res && res.error); return null; }
            for (const r of res.data) out.push(r);
            if (res.data.length < PAGE) return out;
            const next = res.data[res.data.length - 1].id;
            if (next == null || next === after) return null;   // no progress: never loop on a bad answer
            after = next;
          }
        },
        async get(id) {
          if (!client) return null;
          const { data, error } = await client.from(table).select('*').eq('id', id).maybeSingle();
          if (error) { console.warn('[HG_DB]', table, 'get error', error); return null; }
          return data;
        },
        // Every write goes into the queue first (writeNow), and stays there without trying the network when offline or while the signed-in user
        // isn't confirmed by the server yet (auth-ui __hgOfflineSession: offline, or the server isn't
        // answering). Trying first would wait on supabase-js's token refresh (~25 s of retries, or for
        // ever on a hung connection) before the write failed into the queue: an app closed meanwhile
        // lost the change. The queue only sends once the profile confirms the user and organisation.
        async upsert(row) {
          const r = await writeNow(client, { kind: 'upsert', table, row });
          return r.data || row;
        },
        // Changes only these columns of one row: an UPDATE, not an upsert, so it can't send (and overwrite) the rest of
        // the row (a soft delete of a submitted service report, migration 0020). A write of the record still queued takes
        // the change with it, instead of being replaced by it (the queue keeps only the newest op per record), and keeps it
        // apart as well (op.patch): if the server refuses that write for good, the change goes on its own (_flushOnce),
        // instead of with it (0020 refuses a change to a submitted report, not an owner's removal of it).
        async patch(id, fields) {
          const queued = peekQueue().find(o => o.kind === 'upsert' && o.table === table && o.row && o.row.id === id);
          if (queued) {
            enqueue(Object.assign({}, queued, { row: Object.assign({}, queued.row, fields), patch: Object.assign({}, queued.patch, fields), qid: null }));
            if (client && navigator.onLine && !window.__hgOfflineSession) flushSoon();
            return true;
          }
          // other columns of it still waiting to be changed go along (the queue keeps only the newest op per record)
          const waiting = peekQueue().find(o => o.kind === 'update' && o.table === table && o.id === id);
          const away = !client || !navigator.onLine || window.__hgOfflineSession || !!qs.loading;
          const r = await writeNow(client, { kind: 'update', table, id, patch: Object.assign({}, waiting && waiting.patch, fields) });
          return away ? true : r.sent;
        },
        async remove(id) {
          const away = !client || !navigator.onLine || window.__hgOfflineSession || !!qs.loading;
          const r = await writeNow(client, { kind: 'delete', table, id });
          return away ? true : r.sent;
        },
        // status(s, err), when given: told each time the channel joins ('SUBSCRIBED', again after a drop), drops ('CHANNEL_ERROR',
        // 'TIMED_OUT') or closes ('CLOSED'). lims-sync catches up with a pull after a drop (H7).
        subscribe(handler, status) {
          if (!client) return () => {};
          const channel = client
            .channel('rt:' + table)
            .on('postgres_changes', { event: '*', schema: 'public', table }, handler)
            .subscribe(typeof status === 'function' ? (s, err) => { try { status(s, err); } catch (_) {} } : undefined);
          return () => client.removeChannel(channel);
        }
      };
    }

    window.HG_DB = {
      organisations:      tableApi('organisations'),
      profiles:           tableApi('profiles'),
      customers:          tableApi('customers'),
      sites:              tableApi('sites'),
      equipment:          tableApi('equipment'),
      samples:            tableApi('samples'),
      sample_results:     tableApi('sample_results'),
      jobs:               tableApi('jobs'),
      audit_log:          tableApi('audit_log'),
      messages:           tableApi('messages'),
      push_subscriptions: tableApi('push_subscriptions'),
      lims_tests:           tableApi('lims_tests'),
      lims_test_profiles:   tableApi('lims_test_profiles'),
      lims_worksheets:      tableApi('lims_worksheets'),
      lims_instruments:     tableApi('lims_instruments'),
      lims_inventory:       tableApi('lims_inventory'),
      lims_documents:       tableApi('lims_documents'),
      lims_competencies:    tableApi('lims_competencies'),
      lims_personnel:       tableApi('lims_personnel'),
      lims_calibrations:    tableApi('lims_calibrations'),
      lims_ncs:             tableApi('lims_ncs'),
      lims_quotes:          tableApi('lims_quotes'),
      academy_progress:     tableApi('academy_progress'),
      service_reports:      tableApi('service_reports'),
      org_invites:          tableApi('org_invites'),
      incidents:            tableApi('incidents'),
      ro_enquiries:         tableApi('ro_enquiries'),   // Order an RO Plant (ro-enquiry.js, migration 0023)
      _queueLen: queueLen,
      _deadLen: setAsideCount,
      _pendingKeys: pendingKeys,
      _liveQueue: liveQueue,
      _liveSetAside: asideList,   // (all of the set-aside list, oldest first, as DEAD_KEY keeps it)
      _settle: settle,
      _flush: flushQueue,
      // Changes the server refused for good (H4), for the "Changes not saved" screen: setAside() → Promise of the list, newest
      // first; setAsideCount() → how many, at once; setAsideRetry(key) / setAsideDiscard(key) → Promise. Event hg:sync:setaside
      // ({ count }) on document whenever the list changes.
      setAside: setAside,
      setAsideCount: setAsideCount,
      setAsideRetry: setAsideRetry,
      setAsideDiscard: setAsideDiscard
    };

    // Auto-flush queue when we come back online or sign in
    window.addEventListener('online', flushQueue);
    // … and while it stays open: what couldn't be sent is tried again every minute, and when the app is opened again.
    setInterval(() => { if (document.visibilityState !== 'hidden' && navigator.onLine && queueLen()) flushQueue(); }, 60000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && navigator.onLine && queueLen()) flushQueue(); });
    HG_AUTH.onChange((session, event) => {
      // Signed in through a password-reset link: auth-ui asks for a new password once the profile has
      // loaded. Kept in sessionStorage, so it survives a start-up reload (e.g. a user switch).
      if (event === 'PASSWORD_RECOVERY' && session && session.user) {
        // Whose reset it is: only that user is asked (never the next person on this tab).
        try { sessionStorage.setItem('hg-pw-recovery', session.user.id); } catch (_) {}
        afterQueueLoad(() => document.dispatchEvent(new CustomEvent('hg:auth:recovery')));
      }
      // (after hg:supa:ready, as before: that waits for the stored queue)
      afterQueueLoad(() => {
        document.dispatchEvent(new CustomEvent('hg:auth:changed', { detail: { session, event } }));
        if (session) flushQueue();
      });
    });

    // Notify the app that the bridge is ready (once the stored queue has been read: at once without IndexedDB)
    afterQueueLoad(() => document.dispatchEvent(new CustomEvent('hg:supa:ready', { detail: { configured: CONFIGURED } })));
  });
})();
