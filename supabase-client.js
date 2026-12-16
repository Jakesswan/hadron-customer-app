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
  // The queue when this phone's storage is full: kept in memory for as long as the app stays open (null = all is stored).
  let memQueue = null;
  function loadQueue()   { if (memQueue && !window.__hgSuppressQueuePersist) return memQueue.slice(); try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; } }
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
  function liveQueue() { return memQueue ? memQueue.slice() : null; }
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
  function enqueue(op)   {
    const key = opId(op);
    const q = loadQueue().filter(o => opId(o) !== key);   // a newer write for a record supersedes any pending op for it
    op.attempts = op.attempts || 0;
    op.fmt = 2;   // queued from v154 on (auth-ui doesn't report refused LIMS re-sends queued before it)
    // Unique per enqueue, so a running flush can tell ops added (or replaced) mid-run from the snapshot it is sending.
    op.qid = op.qid || (Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
    q.push(op);
    latest.set(key, op.qid);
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
  }
  function unqueue(op) {
    const q = loadQueue(), left = q.filter(o => o.qid !== op.qid);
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
    if (!sb || !navigator.onLine || window.__hgOfflineSession) { if (!stored) sayUnsaved(); return { data: null, sent: false }; }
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
  function queueLen()    { return loadQueue().length; }
  // Records with a change still waiting to be sent, as 'table:id'. A pull from the server must not
  // overwrite those local copies (the change would be lost): the queue sends them first.
  function pendingKeys() { return new Set(loadQueue().map(opId)); }
  function deadLen()     { return loadDead().length; }
  function deadLetter(op, reason) {
    const d = loadDead();
    // What was in it is kept too (not the photos of a big report, which stays on this phone anyway), so it can be recovered.
    let body = null;
    try { body = op.kind === 'upsert' ? op.row : op.patch; if (JSON.stringify(body || null).length > 60000) body = null; } catch (_) { body = null; }
    d.push({ row: op.kind === 'upsert' ? (body || undefined) : undefined, patch: op.kind === 'update' ? (body || undefined) : undefined, kind: op.kind, table: op.table, id: (op.kind === 'delete' || op.kind === 'update') ? op.id : (op.row && op.row.id),
             attempts: op.attempts, reason: String(reason || '').slice(0, 300), deadAt: new Date().toISOString() });
    saveDead(d);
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
      for (const o of loadQueue()) {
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
          loadQueue().some(o => opTok(o) === t) && !queueBlocked() ? sendOp(sb, op) : { skip: true }));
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
        deadLetter(op, (error && (error.message || error.code)) || 'failed');   // permanent or exhausted → set aside
        // A change patch() folded into this write (an owner's removal) goes on its own now, in this run, unless a newer op
        // for the record is queued (that one supersedes, as always). Not reported as refused: what was asked for is sent.
        // (queued by v171, before op.patch: a service report write never carries deleted_at but for a removal folded in)
        const folded = (op.patch && typeof op.patch === 'object') ? op.patch
          : (op.table === 'service_reports' && op.row && op.row.deleted_at) ? { deleted_at: op.row.deleted_at } : null;
        const alone = (op.kind === 'upsert' && folded && op.row && op.row.id != null)
          ? { kind: 'update', table: op.table, id: op.row.id, patch: folded } : null;
        const refused = isPermanentError(error, status);   // refused for good; else it never got through (still said)
        if (alone && !loadQueue().some(o => opId(o) === opId(alone) && opTok(o) !== t)) {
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
    if (deadened) console.warn('[HG_SYNC] ' + deadened + ' op(s) could not sync and were set aside (localStorage.' + DEAD_KEY + ')');
    document.dispatchEvent(new CustomEvent('hg:sync:flushed', { detail: { remaining, dead: loadDead().length, deadNew: deadened, deadItems } }));
  }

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
    window.HG_AUTH = HG_AUTH;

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
        // shorter page is taken as the last one.
        async listAll(filters) {
          if (!client) return null;
          const PAGE = 1000, out = [];
          let after = null;
          for (;;) {
            let q = client.from(table).select('*');
            if (filters) Object.entries(filters).forEach(([k, v]) => { q = q.eq(k, v); });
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
          const queued = loadQueue().find(o => o.kind === 'upsert' && o.table === table && o.row && o.row.id === id);
          if (queued) {
            enqueue(Object.assign({}, queued, { row: Object.assign({}, queued.row, fields), patch: Object.assign({}, queued.patch, fields), qid: null }));
            if (client && navigator.onLine && !window.__hgOfflineSession) flushSoon();
            return true;
          }
          // other columns of it still waiting to be changed go along (the queue keeps only the newest op per record)
          const waiting = loadQueue().find(o => o.kind === 'update' && o.table === table && o.id === id);
          const away = !client || !navigator.onLine || window.__hgOfflineSession;
          const r = await writeNow(client, { kind: 'update', table, id, patch: Object.assign({}, waiting && waiting.patch, fields) });
          return away ? true : r.sent;
        },
        async remove(id) {
          const away = !client || !navigator.onLine || window.__hgOfflineSession;
          const r = await writeNow(client, { kind: 'delete', table, id });
          return away ? true : r.sent;
        },
        subscribe(handler) {
          if (!client) return () => {};
          const channel = client
            .channel('rt:' + table)
            .on('postgres_changes', { event: '*', schema: 'public', table }, handler)
            .subscribe();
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
      _deadLen: deadLen,
      _pendingKeys: pendingKeys,
      _liveQueue: liveQueue,
      _settle: settle,
      _flush: flushQueue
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
        document.dispatchEvent(new CustomEvent('hg:auth:recovery'));
      }
      document.dispatchEvent(new CustomEvent('hg:auth:changed', { detail: { session, event } }));
      if (session) flushQueue();
    });

    // Notify the app that the bridge is ready
    document.dispatchEvent(new CustomEvent('hg:supa:ready', { detail: { configured: CONFIGURED } }));
  });
})();
