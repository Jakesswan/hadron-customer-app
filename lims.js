
/* ============================================================
   HADRON LIMS — ISO/IEC 17025 flavoured laboratory module
   ============================================================ */
(function(){
  'use strict';

  /* ---------- Config ---------- */
  const DB_NAME = 'hadron_lims';
  const DB_VERSION = 1;
  const STORES = ['samples','tests','profiles','worksheets','results','instruments','calibrations','personnel','competencies','documents','inventory','clients','quotes','ncs','users','audit','settings'];

  /* ---------- State ---------- */
  const S = {
    view: 'hub',
    stack: [],
    params: {},
    currentUser: null,
    db: null
  };

  /* ---------- IndexedDB wrapper ---------- */
  // Cloud sync hook: when window.HG_LIMS_SYNC is wired, every put/del also
  // mirrors to Supabase. The hook is best-effort; failures are swallowed so
  // local IndexedDB stays the source of truth.
  function _hook(op, store, payload) {
    try {
      if (window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.onLocalChange === 'function') {
        window.HG_LIMS_SYNC.onLocalChange(op, store, payload);
      }
    } catch (e) { /* sync errors must never block local writes */ }
  }

  // One connection to the lab's database on this phone (H9). open() while it is open or opening gives that one (limsOpen, lims-sync
  // and the Data Manager all ask for it; each used to open another, and a connection left open kept "Clear local LIMS data" from
  // deleting the database, for good). Another tab deleting it or upgrading it (versionchange) has it closed here, as "Clear local
  // LIMS data" and signing out do before they delete it: a request after that fails at once, saying so, and the database opens again
  // with the LIMS (never by itself: a late write mustn't bring back a database that was cleared). Opening waits 15 seconds at most.
  const DB_CLOSED = 'The lab’s data on this phone is closed. Close the LIMS and open it again.';
  let dbOpening = null;
  const DB = {
    open() {
      if (S.db) return Promise.resolve(S.db);
      if (dbOpening) return dbOpening;
      const p = new Promise((res, rej) => {
        let done = false, timer = 0;
        const finish = (err, db) => { if (done) return; done = true; clearTimeout(timer); if (err) rej(err); else res(db); };
        timer = setTimeout(() => finish(new Error('The lab’s data on this phone didn’t open in time. If another tab of this app is open, close it, then open the LIMS again.')), 15000);
        let req;
        try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch (e) { finish(e); return; }
        req.onerror = () => finish(req.error || new Error('The lab’s data on this phone couldn’t be opened.'));
        req.onblocked = () => { try { toast('Another tab of this app has the lab’s data open. Close that tab to go on.', 'warn', 8000); } catch (_) {} };
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          STORES.forEach(s => {
            if (!db.objectStoreNames.contains(s)) {
              db.createObjectStore(s, { keyPath: 'id' });
            }
          });
        };
        req.onsuccess = () => {
          const db = req.result;
          if (done) { try { db.close(); } catch (_) {} return; }   // (too late: it timed out)
          db.onversionchange = () => { if (S.db === db) S.db = null; try { db.close(); } catch (_) {} };   // another tab deletes or upgrades it
          db.onclose = () => { if (S.db === db) S.db = null; };   // (the browser closed it: storage cleared)
          S.db = db; finish(null, db);
        };
      });
      dbOpening = p;
      const clear = () => { if (dbOpening === p) dbOpening = null; };
      p.then(clear, clear);
      return p;
    },
    close() { const db = S.db; S.db = null; if (db) { try { db.close(); } catch (_) {} } },
    // Delete the database on this phone, closed here first. Another tab still holding it is asked to let go (versionchange); one that
    // doesn't is reported (onBlocked), and the delete goes through once it closes. Waits ms at most: { ok: true }, { ok: false, error },
    // or, still waiting then, { ok: false, blocked, timeout, later }: later says whether it went through (ten minutes at most).
    drop(ms, onBlocked) {
      this.close();
      return new Promise((res) => {
        let done = false, blocked = false, timer = 0, settle = null;
        const later = new Promise((r) => { settle = r; });
        const finish = (out) => { if (done) return; done = true; clearTimeout(timer); res(out); };
        timer = setTimeout(() => { setTimeout(() => settle(false), 600000); finish({ ok: false, blocked, timeout: true, later }); }, ms || 8000);
        let del;
        try { del = indexedDB.deleteDatabase(DB_NAME); } catch (e) { settle(false); finish({ ok: false, error: e }); return; }
        del.onsuccess = () => { settle(true); finish({ ok: true }); };
        del.onerror = () => { settle(false); finish({ ok: false, error: del.error }); };
        del.onblocked = () => { blocked = true; try { if (onBlocked) onBlocked(); } catch (_) {} };
      });
    },
    tx(store, mode='readonly') { if (!S.db) throw new Error(DB_CLOSED); return S.db.transaction(store, mode).objectStore(store); },
    put(store, obj) {
      return new Promise((res, rej) => {
        const r = this.tx(store,'readwrite').put(obj);
        r.onsuccess = () => { _hook('put', store, obj); res(obj); };
        r.onerror = () => rej(r.error);
      });
    },
    // putLocal — used by sync layer to write incoming cloud changes WITHOUT
    // re-firing the sync hook (would create an echo loop).
    putLocal(store, obj) {
      return new Promise((res, rej) => {
        const r = this.tx(store,'readwrite').put(obj);
        r.onsuccess = () => res(obj); r.onerror = () => rej(r.error);
      });
    },
    get(store, id) {
      return new Promise((res, rej) => {
        const r = this.tx(store).get(id);
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      });
    },
    all(store) {
      return new Promise((res, rej) => {
        const r = this.tx(store).getAll();
        r.onsuccess = () => res(r.result || []); r.onerror = () => rej(r.error);
      });
    },
    del(store, id) {
      return new Promise((res, rej) => {
        const r = this.tx(store,'readwrite').delete(id);
        r.onsuccess = () => { _hook('del', store, id); res(); };
        r.onerror = () => rej(r.error);
      });
    },
    delLocal(store, id) {
      return new Promise((res, rej) => {
        const r = this.tx(store,'readwrite').delete(id);
        r.onsuccess = () => res(); r.onerror = () => rej(r.error);
      });
    },
    async audit(action, entity, entityId, before, after) {
      const entry = {
        id: 'aud-' + Date.now() + '-' + Math.random().toString(36).slice(2,7),
        ts: new Date().toISOString(),
        user: S.currentUser ? S.currentUser.name : 'System',
        action, entity, entityId,
        before: before || null,
        after: after || null
      };
      await this.put('audit', entry);
      cloudAudit(entry);
    }
  };

  // The lab's audit trail in the cloud (audit_log, migration 0024: insert only; who and when are stamped by the server, the
  // same entry sent twice is kept once). Best effort, after the entry on this phone: it never holds up or fails a lab action.
  const AUDIT_TABLES = { sample:'samples', result:'sample_results', client:'customers', test:'lims_tests', profile:'lims_test_profiles', worksheet:'lims_worksheets',
    instrument:'lims_instruments', inventory:'lims_inventory', document:'lims_documents', user:'lims_personnel' };
  // (a long text, a document's body, is cut: the trail says that it changed)
  const auditSlim = (v) => { try { return v == null ? null : JSON.parse(JSON.stringify(v, (k, x) => (typeof x === 'string' && x.length > 400) ? x.slice(0, 400) + '…' : x)); } catch (_) { return null; } };
  function cloudAudit(entry) {
    try {
      const api = window.HG_DB && window.HG_DB.audit_log;
      if (!api || !['admin','customer_admin','operator'].includes(limsAppRole())) return;
      const p = window.HG_PROFILE || {};
      let org = p.organisation_id, by = p.id;
      if (!org && window.__hgOfflineSession) { org = localStorage.getItem('hg-last-org'); by = localStorage.getItem('hg-last-uid'); }   // (queued, as lims-sync does)
      if (!org) return;
      Promise.resolve(api.upsert({
        id: entry.id, organisation_id: org, user_id: by || null,
        entity_table: AUDIT_TABLES[entry.entity] || String(entry.entity || 'lims'), entity_id: String(entry.entityId == null ? '' : entry.entityId),
        action: entry.action,
        payload: { at: entry.ts, by: entry.user, byId: S.currentUser ? S.currentUser.id : null, entity: entry.entity, before: auditSlim(entry.before), after: auditSlim(entry.after) }
      })).catch(() => {});
    } catch (_) {}
  }
  // The newest entries: the company's from the cloud when it answers, with this phone's own that aren't there (yet).
  async function auditRows(limit) {
    const when = (a) => Date.parse(a.ts) || 0, newest = (a, b) => when(b) - when(a);
    const local = (await DB.all('audit')).sort(newest).slice(0, limit);
    const sb = window.HG_SUPA, org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    let cloud = null;
    if (sb && org && navigator.onLine !== false && !window.__hgOfflineSession) {
      try {
        const res = await Promise.race([
          sb.from('audit_log').select('id, user_id, entity_table, entity_id, action, payload, created_at').eq('organisation_id', org).order('created_at', { ascending: false }).limit(limit),
          new Promise((r) => setTimeout(() => r(null), 4000))
        ]);
        if (res && !res.error && Array.isArray(res.data)) cloud = res.data;
      } catch (_) {}
    }
    if (!cloud) return { rows: local, cloud: false };
    const rows = cloud.map(auditFromServer);
    const have = new Set(rows.map((r) => String(r.id)));
    let waiting = new Set();
    try { waiting = window.HG_DB._pendingKeys ? window.HG_DB._pendingKeys() : waiting; } catch (_) {}
    local.forEach((a) => { if (!have.has(String(a.id))) rows.push(Object.assign({}, a, { unsent: waiting.has('audit_log:' + a.id) })); });
    return { rows: rows.sort(newest).slice(0, limit), cloud: true };
  }
  // An entry as the server keeps it (B2, B3): its time and who, the server's. The server writes its own entry for every change to the
  // lab's records (src server: what changed, field by field); the app's entries are notes beside them (src app).
  const ENTITY_OF = { samples:'sample', sample_results:'result', customers:'client', lims_tests:'test', lims_test_profiles:'profile', lims_worksheets:'worksheet',
    lims_instruments:'instrument', lims_inventory:'inventory', lims_documents:'document', lims_personnel:'user', lims_competencies:'competency', lims_calibrations:'calibration',
    lims_ncs:'nc', lims_quotes:'quote', lab_certificates:'certificate' };
  function teamName(uid) {
    if (!uid) return '';
    try { const org = window.HG_PROFILE && window.HG_PROFILE.organisation_id; const list = JSON.parse(localStorage.getItem('hg_lims_team:' + (org || '')) || '[]'); const m = list.find(x => x && x.id === uid); return (m && m.name) || ''; } catch (_) { return ''; }
  }
  function auditFromServer(c) {
    const p = (c.payload && typeof c.payload === 'object') ? c.payload : {};
    const server = p.src === 'server';
    return { id: c.id, ts: c.created_at || p.at, user: (server ? p.by : teamName(c.user_id) || p.by) || teamName(c.user_id) || '', action: c.action,
      entity: server ? (ENTITY_OF[c.entity_table] || c.entity_table) : (p.entity || ENTITY_OF[c.entity_table] || c.entity_table), entityId: c.entity_id,
      server, note: !server, before: p.before, after: p.after, change: server ? p : null };
  }
  // What changed, in a few words: a result's old and new value, a status, a reason.
  function auditDetail(a) {
    if (a.server && a.change) {
      const p = a.change, out = [], cols = (p.columns && typeof p.columns === 'object') ? p.columns : {}, pl = (p.payload && typeof p.payload === 'object') ? p.payload : {};
      const v = (x) => x == null || x === '' ? '—' : (typeof x === 'object' ? (x.cut ? '(long text)' : JSON.stringify(x)) : String(x));
      if (Array.isArray(cols.value_text)) out.push('value ' + v(cols.value_text[0]) + ' → ' + v(cols.value_text[1]));
      if (Array.isArray(p.status) && p.status[0] !== p.status[1]) out.push(statusWordEn(p.status[0]) + ' → ' + statusWordEn(p.status[1]));   // (the audit trail stays in English)
      if (p.coa_no) out.push('certificate ' + p.coa_no);
      const now = (k) => Array.isArray(pl[k]) ? pl[k][1] : (a.action === 'CREATE' ? pl[k] : null);
      const said = auditNotes({ competenceOverride: now('competenceOverride'), instrumentOverride: now('instrumentOverride'), holdExceeded: now('holdExceeded'), failNote: now('failNote') });
      if (said) out.push(said);
      const keys = (a.action === 'UPDATE' || a.action === 'STATUS') ? Object.keys(pl).filter(k => !/^(reviewed|authorised|reviewerName|authoriserName|custody|amended|amendedBy|amendments|changeReason|competenceOverride|instrumentOverride|holdExceeded|failNote)$/.test(k)) : [];
      if (keys.length) out.push('changed: ' + keys.slice(0, 6).join(', ') + (keys.length > 6 ? '…' : ''));
      if (p.reason) out.push(String(p.reason));
      return out.join(' · ');
    }
    const b = (a.before && typeof a.before === 'object') ? a.before : {}, n = (a.after && typeof a.after === 'object') ? a.after : {};
    const val = (o) => { const t = resText(o); return t ? t + (o.unit ? ' ' + o.unit : '') : ''; };   // (a choice result has no number: its text, D7)
    const out = [];
    if (a.entity === 'result' && (val(b) || val(n)) && val(b) !== val(n)) out.push((val(b) || 'new') + ' → ' + (val(n) || '—'));
    if (b.status && n.status && b.status !== n.status) out.push(b.status + ' → ' + n.status);
    if (n.reason) out.push(String(n.reason));
    const said = auditNotes(n);
    if (said) out.push(said);
    return out.join(' · ');
  }
  // What a result says beside its value, in a few words (B5, D5, C3, C6): signed without a current competency, measured on an
  // instrument that wasn't fit for use, recorded past its holding time, an acute-health failure and who was told.
  function auditNotes(o) {
    if (!o || typeof o !== 'object') return '';
    const out = [], c = o.competenceOverride, i = o.instrumentOverride, h = o.holdExceeded, f = o.failNote;
    if (c && typeof c === 'object' && c.reason) out.push((c.step === 'authorise' ? 'authorised' : c.step === 'review' ? 'reviewed' : 'signed') + ' without a current competency: ' + c.reason);
    if (i && typeof i === 'object' && i.reason) out.push('instrument ' + (INST_WORDS[i.state] || i.state || 'not fit for use') + ', used anyway: ' + i.reason);
    if (h && typeof h === 'object' && h.limit != null) out.push('past its ' + h.limit + '-hour holding time' + (h.hours != null ? ' (' + h.hours + ' h)' : ''));
    if (f && typeof f === 'object' && (f.comment || f.told)) out.push('acute-health failure' + (f.told ? ', told ' + f.told : '') + howSaid(f.how) + (f.comment ? ': ' + f.comment : ''));
    return out.join(' · ');
  }

  /* ---------- Utilities ---------- */
  const esc = (s) => (s==null?'':String(s)).replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  // A value inside a JS string in an inline handler (onclick="f('…')"): hex escapes, which HTML decoding leaves alone
  // (esc() is wrong there: the browser turns &#39; back into a quote before the JS runs).
  const escJs = (v) => String(v == null ? '' : v).replace(/[\\'"<>&\r\n\t]/g, (c) => '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0'));
  // A record's id as a JS literal in an inline handler: a record imported from Excel before v170 with a number as its ID
  // is kept under that NUMBER ('1001' finds nothing): the number stays a number.
  const jsId = (v) => (typeof v === 'number' && isFinite(v)) ? String(v) : "'" + escJs(v) + "'";
  const uid = (p) => p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,6);

  /* ---------- What a click does, without code in the page (J6), and the keyboard (J1) ---------- */
  // act('limsGo', 'sample', { id }) gives an element the attributes that call window.limsGo('sample', { id }) when it is clicked, or,
  // as the LIMS makes it focusable, when Enter or Space is pressed on it. The arguments are kept as JSON, so a quote in a name or a
  // number as an id comes through as it was (no escJs). EL among the arguments is the element itself. The innermost element that
  // acts does, once: a button in a row that opens a record does only its own thing, and a field, link or button in it is its own.
  // on('change', 'limsX', …) and on('input', …) call a function for a field (EL: the field); on('enter', …) when Enter is pressed in
  // it; on('submit', …) for a form. go(view, params) is act('limsGo', view, params): a link away from changes asks first (J5).
  const EL = { $el: 1 };
  const ACT_FN = /^lims[A-Z]\w*$/;
  const argsAttr = (args) => args.length ? ' data-lims-args="' + esc(JSON.stringify(args)) + '"' : '';
  const act = (fn, ...args) => ' data-lims="' + esc(fn) + '"' + argsAttr(args);
  const go = (view, params) => act('limsGo', view, params || {});
  const on = (what, fn, ...args) => ' data-lims-' + what + '="' + esc(fn) + '"' + argsAttr(args);
  function actRun(el, attr) {
    const fn = el.getAttribute(attr);
    if (!fn || !ACT_FN.test(fn) || typeof window[fn] !== 'function') { if (fn) console.warn('LIMS: nothing does ' + fn); return; }
    let args = [];
    const raw = el.getAttribute('data-lims-args');
    if (raw) { try { args = JSON.parse(raw); } catch (e) { console.error('LIMS: the arguments of ' + fn + ' could not be read', raw); return; } }
    if (!Array.isArray(args)) args = [args];
    args = args.map((a) => (a && typeof a === 'object' && !Array.isArray(a) && a.$el === 1 && Object.keys(a).length === 1) ? el : a);
    if (fn === 'limsGo' && attr === 'data-lims' && !leaveOk()) return;
    return window[fn].apply(el, args);
  }
  window.limsActRun = actRun;   // (for the tests: what a click on an element would do)
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || !ev.target || typeof ev.target.closest !== 'function') return;
      const t = ev.target.closest('[data-lims], a[href], button, input, select, textarea, label, summary');
      if (!t || !t.hasAttribute('data-lims')) return;
      if (t.tagName === 'A') ev.preventDefault();
      if (t.disabled || t.getAttribute('aria-disabled') === 'true') return;
      actRun(t, 'data-lims');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || ev.isComposing) return;
      const t = ev.target;
      if (!t || typeof t.getAttribute !== 'function') return;
      if (ev.key === 'Enter' && t.hasAttribute('data-lims-enter')) { ev.preventDefault(); actRun(t, 'data-lims-enter'); return; }
      if ((ev.key === 'Enter' || ev.key === ' ') && t.getAttribute('data-lims-kb') === '1') {
        ev.preventDefault();
        const it = (t.hasAttribute('data-lims') || t.hasAttribute('onclick')) ? t : t.querySelector('[data-lims], [onclick]');
        if (it) it.click();
      }
    });
    ['change', 'input'].forEach(function (type) {
      document.addEventListener(type, function (ev) {
        const t = ev.target;
        if (!t || typeof t.getAttribute !== 'function') return;
        if (type === 'input' && t.hasAttribute('data-lims-list')) listTyped(t);
        if (t.hasAttribute('data-lims-' + type)) actRun(t, 'data-lims-' + type);
      });
    });
    document.addEventListener('submit', function (ev) {
      const f = ev.target;
      if (f && typeof f.getAttribute === 'function' && f.hasAttribute('data-lims-submit')) { ev.preventDefault(); actRun(f, 'data-lims-submit'); }
    });
  }

  /* ---------- Search and paging for a list (H8) ---------- */
  // A list draws LIST_PAGE rows, and "Show more" adds as many again. What is typed in its search box keeps the rows with every word
  // in them (case and accents ignored). Both are kept per list while the LIMS is open, so Back to a list finds it as it was left.
  //   const found = listFind('tests', tests, t => [t.code, t.name, t.category].join(' ')), page = listPage('tests', found);
  //   … ${listSearch('tests', 'Search code, name or category')} … ${page.rows.map(row).join('') || listNone('tests', 6, 'No tests yet')} … ${page.more}
  const LIST_PAGE = 50;
  const lists = {};
  const listOf = (key) => lists[key] || (lists[key] = { q: '', n: LIST_PAGE });
  const fold = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const listQuery = (key) => String(listOf(key).q || '').trim();
  function listFind(key, rows, textOf) {
    const words = fold(listQuery(key)).split(/\s+/).filter(Boolean);
    if (!words.length) return rows;
    return rows.filter((r) => { const t = fold(textOf(r)); return words.every((w) => t.indexOf(w) >= 0); });
  }
  function listSearch(key, placeholder) {
    return '<input type="search" class="lims-search lims-listq" id="limsQ_' + esc(key) + '" data-lims-list="' + esc(key) + '" value="' + esc(listOf(key).q) +
      '" placeholder="' + esc(placeholder) + '" aria-label="' + esc(placeholder) + '" autocomplete="off" enterkeyhint="search">';
  }
  // The rows to draw now, and the line under the list when there are more
  function listPage(key, rows) {
    const st = listOf(key), shown = rows.slice(0, st.n), left = rows.length - shown.length;
    const more = left > 0 ? '<div class="lims-listmore"><span>' + esc(tt('lims.showing', 'Showing {n} of {all}').replace('{n}', shown.length).replace('{all}', rows.length)) +
      '</span><button class="lims-btn"' + act('limsListMore', key) + '>' + esc(tt('lims.showMore', 'Show {n} more').replace('{n}', Math.min(LIST_PAGE, left))) + '</button></div>' : '';
    return { rows: shown, more: more, all: rows.length };
  }
  // The line in an empty list: what the search didn't find, or what the list says when there is nothing in it
  function listNone(key, cols, emptyHtml) {
    const q = listQuery(key);
    const body = q ? esc(tt('lims.noMatch', 'Nothing matches “{q}”.').replace('{q}', () => q)) : emptyHtml;
    return cols ? '<tr><td colspan="' + cols + '" class="lims-empty">' + body + '</td></tr>' : '<div class="lims-empty">' + body + '</div>';
  }
  function listsClear() { Object.keys(lists).forEach((k) => { delete lists[k]; }); }
  window.limsListMore = function (key) { listOf(key).n += LIST_PAGE; const box = limsBox(); render(box ? box.scrollTop : 0); };
  // Typing in a list's search box: the list again after a pause, the box still in use (keepFocus: given back after the draw)
  let listTimer = 0, keepFocus = null;
  function listTyped(el) {
    const key = el.getAttribute('data-lims-list');
    if (!key) return;
    const st = listOf(key);
    st.q = el.value; st.n = LIST_PAGE;
    clearTimeout(listTimer);
    listTimer = setTimeout(function () {
      const box = limsBox();
      keepFocus = { id: el.id, pos: el.selectionStart };
      render(box ? box.scrollTop : 0);
    }, 220);
  }
  const nowISO = () => new Date().toISOString();
  const fmtDate = (iso) => { if(!iso) return '—'; const d=new Date(iso); return isNaN(d) ? '—' : d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }); };   // (the month in letters: 12/11 is read both ways)
  // A reagent's date imported from Excel before v170 can be the spreadsheet's serial day number (45567 = 2024-10-02):
  // read as that date (not 1/1/1970, not "Expired"; the form showed it empty and saved it empty).
  const dateOf = (v) => { const n = typeof v === 'number' ? v : (typeof v === 'string' && /^\d{5}(\.\d+)?$/.test(v) ? +v : NaN); return (isFinite(n) && n > 20000 && n < 2958466) ? new Date(Math.round((n - 25569) * 86400000)).toISOString().slice(0, 10) : v; };
  window.limsDateOf = dateOf;   // the QR Builder's reagent label (qr-app.js)
  // A text cut to n characters ends in "…" (J7: a long client name or description was cut without it)
  const cut = (v, n) => { const t = String(v == null ? '' : v); return t.length > n ? t.slice(0, Math.max(1, n - 1)).trimEnd() + '…' : t; };
  // The hub's clock, as the rest of the app writes dates (J7: it was in the browser's own format, e.g. 12/22/2026, 2:46:03 PM)
  const fmtClock = (d) => fmtDate(d.toISOString()) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const fmtDT = (iso) => { if(!iso) return '—'; const d=new Date(iso); return isNaN(d) ? '—' : fmtDate(iso) + ', ' + d.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' }); };
  // Calendar days from a to b (a due date "today" is 0 all day; it was a day early after 14:00). A date alone ("2026-12-25") is that
  // day here, not midnight in Greenwich.
  const dayNo = (v) => {
    if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) { const p = v.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]) / 86400000; }
    const d = v instanceof Date ? v : new Date(v);
    return isNaN(d) ? NaN : Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  };
  const daysBetween = (a,b) => dayNo(b) - dayNo(a);
  const daysFromNow = (iso) => daysBetween(new Date(), iso);
  // One date check for everything that falls due (F5): a calibration, a reagent's expiry, a competency's or a document's review.
  // state: 'missing' (no date, or one that can't be read: that isn't fine), 'overdue' (before today), 'soon' (today up to `soon`
  // days on, 14 when not given) or 'ok'; days: from today (negative when past), null when missing.
  function limsDue(v, soon) {
    const d = (v == null || v === '') ? NaN : daysBetween(new Date(), dateOf(v));
    if (!isFinite(d)) return { state: 'missing', days: null };
    return { state: d < 0 ? 'overdue' : d <= (soon == null ? 14 : soon) ? 'soon' : 'ok', days: d };
  }
  // An instrument's state from its own records (F1, F2, D5): retired or paused as set on it; failed while its latest calibration
  // is a failed one; otherwise its next due date, checked as limsDue does. The dates are its latest passed calibration's, or the
  // instrument's own when they are later (set on the form before v194) or it has no calibration record. usable: it may be used for
  // a result (due date ok or soon).
  function limsInstrumentState(i, cals) {
    const when = (c) => String(c.at || c.date || '');
    const mine = (cals || []).filter(c => c && i && String(c.instrumentId) === String(i.id)).sort((a, b) => when(b).localeCompare(when(a)));
    const last = mine[0] || null, lastPass = mine.find(c => c.result === 'pass') || null;
    const own = !lastPass || (i && i.lastCal && String(i.lastCal).slice(0, 10) > String(lastPass.date || '').slice(0, 10));
    const lastCal = own ? ((i && i.lastCal) || '') : (lastPass.date || ''), nextCal = own ? ((i && i.nextCal) || '') : (lastPass.next || '');
    const due = limsDue(nextCal), status = String((i && i.status) || 'active');
    const failed = !!last && last.result === 'fail' && when(last) >= String((own && i && i.lastCal) || '');
    const state = status === 'retired' ? 'retired' : status === 'paused' ? 'paused' : failed ? 'failed' : due.state;
    return { state, usable: state === 'ok' || state === 'soon', last, lastPass, lastCal, nextCal, days: due.days };
  }
  // A person's competence for a test (B5): ok when authorised and the review isn't overdue. state: 'authorised', 'lapsed'
  // (authorised, review overdue), 'witnessed', 'training' or 'none'; review: limsDue of the next review (30 days counts as soon).
  function limsCompetence(comps, userId, testId) {
    const all = (comps || []).filter(x => x && String(x.userId) === String(userId) && String(x.testId) === String(testId));
    const look = (c) => { const st = c ? String(c.status || 'none') : 'none', review = limsDue(c && c.nextReview, 30);
      return { record: c || null, state: st === 'authorised' && review.state === 'overdue' ? 'lapsed' : st, review, ok: st === 'authorised' && review.state !== 'overdue' }; };
    const seen = all.map(look);
    return seen.find(x => x.ok) || seen.find(x => x.state === 'lapsed') || seen[0] || look(null);
  }
  // This phone's own day and time, as a date and a datetime-local field take them (toISOString gives UTC: two hours early here)
  const pad2 = (n) => String(n).padStart(2, '0');
  const localDay = (d) => { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  const localDT = (d) => { d = d || new Date(); return localDay(d) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };

  function toast(msg, type='info', ms=3000) {
    const host = document.getElementById('limsToastHost');
    if (!host) return;
    const t = document.createElement('div');
    t.className = 'lims-toast ' + type;
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(10px)'; }, ms - 400);
    setTimeout(()=>t.remove(), ms);
  }

  function chip(text, cls) { return `<span class="lims-chip ${cls||'neutral'}">${esc(text)}</span>`; }
  // A status in words ("Waiting for review", not PENDING-REVIEW)
  const STATUS_WORDS = { received:'Received', 'in-progress':'In progress', 'under-review':'Under review', authorised:'Authorised', released:'Released',
    reported:'Reported', rejected:'Rejected', entered:'Entered', pending:'Entered', 'pending-review':'Waiting for review', reviewed:'Reviewed — to authorise',
    open:'Open', closed:'Closed', draft:'Draft', approved:'Approved', retired:'Retired', active:'Active', inactive:'Inactive', urgent:'Urgent', routine:'Routine' };
  // (statusWordEn for what is printed: a PDF stays in English; statusWord on the screen, in the app's language: J3)
  const statusWordEn = (st) => STATUS_WORDS[st] || (st ? String(st).charAt(0).toUpperCase() + String(st).slice(1).replace(/-/g, ' ') : '—');
  const statusWord = (st) => STATUS_WORDS[st] ? tt('lims.st.' + st, STATUS_WORDS[st]) : statusWordEn(st);
  // Text a PDF can print. Its fonts have the Western European letters only: anything else (CaCO₃, SO₄²⁻, ≈, →, Ł, ✓) turned the whole
  // line to rubbish. Subscript and superscript figures become plain ones, a few signs are spelt out, an accented letter loses its accent.
  const PDF_MAP = { '≤':'<=', '≥':'>=', '≈':'~', '→':'->', '←':'<-', '↑':'up', '↓':'down', '✓':'OK', '✔':'OK', '✗':'X', '✘':'X', '−':'-', 'μ':'µ',
    '⁺':'+', '⁻':'-', '⁰':'0', '⁴':'4', '⁵':'5', '⁶':'6', '⁷':'7', '⁸':'8', '⁹':'9', 'Ł':'L', 'ł':'l', 'Đ':'D', 'đ':'d', 'ı':'i', '\u00A0':' ', '\u2009':' ', '\u202F':' ', '\t':' ', '℃':'°C' };
  function pdfSafe(v) {
    return (v == null ? '' : String(v)).replace(/[^\n\x20-\x7E\xA0-\xFF\u2013\u2014\u2018\u2019\u201A\u201C\u201D\u201E\u2020\u2021\u2022\u2026\u2030\u20AC\u2122]/g, (c) => {
      if (PDF_MAP[c] != null) return PDF_MAP[c];
      const n = c.charCodeAt(0);
      if (n >= 0x2080 && n <= 0x2089) return String(n - 0x2080);
      const base = c.normalize('NFD').charAt(0);
      return /[\x20-\x7E\xA0-\xFF]/.test(base) ? base : '?';
    });
  }
  window.limsPdfSafe = pdfSafe;

  // ERP bridge: when this Tenant is linked to the ERP, Clients are mastered there
  // and are read-only in the App. Returns false for standalone Tenants, so their
  // experience is completely unchanged.
  function erpLinked() {
    try {
      return !!(window.HG_PROFILE && window.HG_PROFILE.organisations
                && window.HG_PROFILE.organisations.erp_tenant_id);
    } catch (_) { return false; }
  }

  // Lab identity for the LIMS header, test chips and every generated PDF. Only Hadron's own
  // laboratory is ISO/IEC 17025 accredited (SANAS T0492). Every other account is a separate lab: it
  // gets its own name and NEVER Hadron's accreditation or contact details. An unknown or not-yet-
  // loaded profile makes no claim (the safe direction). The claim needs Hadron's fixed organisation
  // id as well as type 'hadron': an org's admin can edit their own organisation row, but not its id.
  function limsLab() {
    const HADRON_ORG_ID = 'e955af0c-cbbf-4696-a2b9-5cde4f882892';   // Customer App DB, organisations "Hadron Group"
    let org = {}, orgId = '';
    try {
      org = (window.HG_PROFILE && window.HG_PROFILE.organisations) || {};
      orgId = (window.HG_PROFILE && window.HG_PROFILE.organisation_id) || '';
    } catch (_) {}
    if (org.type === 'hadron' && orgId === HADRON_ORG_ID) {
      return {
        name: 'Hadron Group', accredited: true,
        hubLine: 'Hadron Group · ISO/IEC 17025:2017 Laboratory · SANAS T0492',
        accLine: 'ISO/IEC 17025:2017 · SANAS Accredited · T0492',
        contact: 'hadrongrp.com · lab@hadrongrp.com · +27 82 375 9734',
        web: 'hadrongrp.com'
      };
    }
    const name = String(org.name || '').trim();   // may be '' (profile not loaded yet)
    return { name: name, accredited: false, hubLine: name ? name + ' · Laboratory' : 'Laboratory', accLine: '', contact: '', web: '' };
  }
  // The lab's name and web address for its stickers (I3: the QR Builder, qr-app.js): another lab's carry its own name, never Hadron's
  window.HG_LIMS_LAB = function () { const l = limsLab(); return { name: l.name, web: l.web }; };

  // Customer management (add/edit/delete) is owner-only, matching the "master manages, operators
  // do reports" model and the customers RLS (UPDATE/DELETE are admin/customer_admin only).
  // Operators/viewers see the client list read-only. Empty-role handling: in CLOUD mode the role
  // always resolves shortly after sign-in (and the desktop can briefly show before the profile
  // lands), so treat an unresolved role as NON-owner — matching the home-screen .owner-only gate
  // and closing that reveal-before-profile race; in local/dev mode (no cloud, profile never loads)
  // stay permissive so the sole local user isn't locked out.
  function limsAppRole() {
    return (window.HG_PROFILE && window.HG_PROFILE.role)
        || (document.body && document.body.dataset && document.body.dataset.role) || '';   // (an offline start: the last known role)
  }
  function limsCanManageClients() {
    try {
      const r = limsAppRole();
      if (r) return r === 'admin' || r === 'customer_admin';
      return !(window.HG_AUTH && window.HG_AUTH.configured);   // cloud + unresolved role → strict; local → permissive
    } catch (_) { return true; }
  }
  window.limsCanManageClients = limsCanManageClients;
  // A lab result's next steps are the owner's too, by the same rule and the server's (0010: an operator may add rows, not change
  // them; 0021): sending one for review, reviewing, authorising, changing a saved one, moving a sample on. This goes by the
  // account's app role, never by the LIMS user: every signed-in user is a LIMS "admin" (ensureCurrentUser), and signs as themselves.
  const limsCanSignOff = limsCanManageClients;
  // Adding a result: an owner or an operator, not a viewer (0010). Unresolved role: as above.
  function limsCanAddResult() {
    try {
      const r = limsAppRole();
      if (r) return r === 'admin' || r === 'customer_admin' || r === 'operator';
      return !(window.HG_AUTH && window.HG_AUTH.configured);
    } catch (_) { return true; }
  }

  // What the server would refuse (0010): changing or deleting is an owner's; adding an owner's or an operator's. True: stopped, and said why.
  function limsOwnerOnly(what) {
    if (limsCanSignOff()) return false;
    toast(limsAppRole() ? 'Only an owner can ' + what : LIMS_ROLE_LOADING, 'warn');
    return true;
  }
  function limsNoAdd() {
    if (limsCanAddResult()) return false;
    toast(limsAppRole() ? 'Your account can view the lab, not add to it' : LIMS_ROLE_LOADING, 'warn');
    return true;
  }
  const saveStopped = (existingId, what) => existingId ? limsOwnerOnly('change ' + what) : limsNoAdd();

  /* ---------- Results: values, limits, judging ---------- */
  // A limit as a number; none set (null, '' from an old import, text) = null.
  const limNum = (v) => { if (v == null || String(v).trim() === '') return null; const n = typeof v === 'number' ? v : Number(String(v).trim().replace(',', '.')); return isFinite(n) ? n : null; };
  // "6.5 – 8.5", "≤ 10", "≥ 0.2", "Not detected" (a maximum of 0: an organism), or "—" without a limit. A minimum of 0 is no limit (a
  // concentration or a count can't be below it): "0 – 10" is "≤ 10". pdf: the PDF's font has no ≤ and ≥.
  function specText(min, max, pdf) {
    min = limNum(min); max = limNum(max);
    if (min === 0) min = null;
    if (max === 0 && min == null) return 'Not detected';
    if (min != null && max != null) return min + ' – ' + max;
    if (max != null) return (pdf ? 'max ' : '≤ ') + max;
    if (min != null) return (pdf ? 'min ' : '≥ ') + min;
    return '—';
  }
  // Is there a limit to judge by? (a minimum of 0 alone is none)
  const hasLimit = (min, max) => { min = limNum(min); max = limNum(max); return (min != null && min !== 0) || max != null; };
  // A result as it is written: "0.004", "<0.001", ">2000", with the figures the analyst typed ("7.10" stays 7.10). The same text the
  // server keeps (lims-sync valueText): a certificate is checked against it.
  // A choice result (D7) has no number: its text is the choice ("Absent").
  const resText = (r) => {
    if (!r) return '';
    if (r.value == null || r.value === '') return isChoiceResult(r) ? r.text.trim() : '';
    const q = (r.qualifier === '<' || r.qualifier === '>' ? r.qualifier : '');
    const typed = typeof r.text === 'string' ? r.text.trim() : '';
    return q + (typed && isFinite(Number(typed)) && Number(typed) === Number(r.value) ? typed : String(r.value));
  };
  // What an analyst typed: "0.004", "0,004", "<0.001", ">2000" (or < or > chosen next to the field). { q, n } or { error }.
  function parseResult(text, q) {
    let t = String(text == null ? '' : text).trim();
    const m = /^(<|&lt;|>|&gt;)\s*/.exec(t);
    if (m) { q = (m[1] === '<' || m[1] === '&lt;') ? '<' : '>'; t = t.slice(m[0].length); }
    q = (q === '<' || q === '>') ? q : '';
    if (!t) return { error: 'Enter a value' };
    if (/^-?[1-9]\d{0,2},\d{3}$/.test(t)) return { error: 'Is ' + t + ' a thousand or a decimal? Write ' + t.replace(',', '') + ' or ' + t.replace(',', '.') };
    if (/^\d{1,3}( \d{3})+([.,]\d+)?$/.test(t)) t = t.replace(/ /g, '');
    t = t.replace(',', '.');
    const n = /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? Number(t) : NaN;
    if (!isFinite(n)) return { error: 'Enter a number, or < or > and a number (for example <0.001 or >2000)' };
    if (q === '<' && n <= 0) return { error: 'After < comes the reporting limit, above 0' };
    if (q === '>' && n < 0) return { error: 'After > comes the most the method can measure, 0 or more (for example >2000)' };
    return { q, n, text: t.replace(/^\+/, '') };
  }
  // Result type per test (D7): a number (as always), or one of the test's choices ("Absent", "Present"), each judged as it says:
  // pass true → ok, false → fail, null → not judged. A choice result is kept as value null, text the choice.
  const isChoiceTest = (t) => !!t && t.resultType === 'choice' && Array.isArray(t.choices) && t.choices.some(c => c && String(c.text == null ? '' : c.text).trim());
  const choicesOf = (t) => !isChoiceTest(t) ? [] : t.choices.filter(c => c && String(c.text == null ? '' : c.text).trim())
    .map(c => ({ text: String(c.text).trim(), pass: c.pass === true ? true : c.pass === false ? false : null }));
  const isChoiceResult = (r) => !!r && (r.value == null || r.value === '') && typeof r.text === 'string' && r.text.trim() !== '';
  const sameWord = (a, b) => String(a == null ? '' : a).trim().toLowerCase() === String(b == null ? '' : b).trim().toLowerCase();
  function judgeChoice(choices, text) {
    const c = (choices || []).find(x => x && sameWord(x.text, text));
    return !c ? 'none' : c.pass === true ? 'ok' : c.pass === false ? 'fail' : 'none';
  }
  // What was picked (or typed: "absent") as one of the choices, written as the choice is. { text } or { error }.
  function parseChoice(v, choices) {
    const c = (choices || []).find(x => x && sameWord(x.text, v));
    return c ? { text: c.text } : { error: 'Choose one of: ' + (choices || []).map(x => x.text).join(', ') };
  }
  const isMicro = (t) => !!t && (/microb/i.test(t.category || '') || /\b(cfu|pfu|mpn|oocysts|cysts)\b/i.test(t.unit || ''));
  // A test that starts at 0, a concentration or a count (its minimum is 0, or its working range starts at 0): a reading below 0 is
  // the instrument's zero, not a value to report.
  const startsAtZero = (t, snap) => (snap && snap.specMin === 0) || /^\s*0\s*[–—-]/.test(String((t && t.range) || ''));
  // ok / fail / none (not judged). Each limit counts on its own, and a minimum of 0 is no limit: a concentration or a count can't be
  // below it, so a reading a little under 0 (the instrument's zero) doesn't fail. "<x" passes when the reporting limit x is at or below
  // the maximum ("<1" organism for a maximum of 0); above it, it can't be judged. ">x" (more than the method can count) fails when x
  // is at or above the maximum, as the true value is above it; under the maximum it can't be judged. Without a maximum it passes a
  // minimum that x is at or above.
  function judge(q, n, min, max, micro) {
    if (min === 0) min = null;
    if ((min == null && max == null) || n == null) return 'none';
    if (q === '<') {
      if (min != null && min > 0 && n <= min) return 'fail';
      const maxOk = max == null || n <= max || (micro && max === 0 && n <= 1);
      return maxOk && (min == null || min <= 0) ? 'ok' : 'none';
    }
    if (q === '>') {
      if (max != null) return n >= max ? 'fail' : 'none';
      return n >= min ? 'ok' : 'none';
    }
    return (min != null && n < min) || (max != null && n > max) ? 'fail' : 'ok';
  }
  // Not SANS 241 determinands. SANS 241-1:2015 has E. coli (or faecal coliforms), total coliforms, the heterotrophic plate count,
  // Cryptosporidium, Giardia and somatic coliphages; the Food & Beverage panel's other organisms had a SANS 241 class until v192
  // (CATALOGUE_VERSION 4), and a result saved before then still carries it. Theirs is never a SANS 241 limit.
  const NOT_SANS241 = ['t-entero', 't-tpc22', 't-pseudo', 't-yeast', 't-clostp', 't-legion', 't-salm'];
  const sansOf = (testId, cls) => (cls && NOT_SANS241.indexOf(testId) < 0) ? cls : null;
  // What a result was tested and judged by is kept on it: a later change to the catalogue leaves it as it was. So is whether the
  // test was accredited (from v192). An older result has none of it: what is shown for it is the catalogue's now (not its limits
  // when the unit has changed since), and a certificate says so.
  const hasSnap = (r) => !!r && 'specMin' in r;
  const snapOf = (t) => Object.assign({ testCode: t.code || '', testName: t.name || t.code || '', method: t.method || '', methodVer: t.methodVer || '', unit: t.unit || '',
    specMin: limNum(t.specMin), specMax: limNum(t.specMax), sansClass: sansOf(t.id, t.sans241), micro: isMicro(t), accredited: !!t.accredited,
    lod: limNum(t.lod), loq: limNum(t.loq), mu: (t.mu == null ? '' : String(t.mu).trim()) }, isChoiceTest(t) ? { resultType: 'choice', choices: choicesOf(t) } : {});
  function resInfo(r, t) {
    // (the choices a result was judged by: its own, D7; else the test's now)
    const choices = r && Array.isArray(r.choices) ? r.choices : choicesOf(t);
    if (hasSnap(r)) return { code: r.testCode || r.testId, name: r.testName || r.testId, method: r.method || '', unit: r.unit || '', min: limNum(r.specMin), max: limNum(r.specMax), sans: sansOf(r.testId, r.sansClass), micro: !!r.micro,
      acc: 'accredited' in r ? !!r.accredited : null, lod: 'lod' in r ? limNum(r.lod) : (t ? limNum(t.lod) : null), loq: 'loq' in r ? limNum(r.loq) : (t ? limNum(t.loq) : null), mu: r.mu != null ? String(r.mu) : '', choices };
    const c = t ? snapOf(t) : {};
    const same = !r || !r.unit || !c.unit || r.unit === c.unit;
    return { code: c.testCode || (r && r.testId) || '', name: c.testName || (r && (r.testName || r.testId)) || '', method: c.method || (r && r.method) || '', unit: (r && r.unit) || c.unit || '',
      min: same && c.specMin != null ? c.specMin : null, max: same && c.specMax != null ? c.specMax : null, sans: same ? (c.sansClass || null) : null, micro: !!c.micro, acc: null,
      lod: same ? (c.lod == null ? null : c.lod) : null, loq: same ? (c.loq == null ? null : c.loq) : null, mu: '', choices };
  }
  // The limit as it is shown: a choice test's passing choices ("Absent"), else specText. (r: a choice result, or a choice test's new one)
  function specOf(i, choice, pdf) {
    if (choice) { const ok = (i.choices || []).filter(c => c.pass === true).map(c => c.text); return ok.length ? ok.join(' or ') : '—'; }
    return specText(i.min, i.max, pdf);
  }
  // Can it be judged at all? A choice result: when its choices say pass or fail. A number: when there is a limit.
  const judgeable = (r, i) => isChoiceResult(r) ? (i.choices || []).some(c => c.pass === true || c.pass === false) : hasLimit(i.min, i.max);
  // A result as it was judged when it was saved, never judged again by the catalogue as it is now (its limits may have changed since).
  // A result from before v189 kept no limits, and was given "ok" by a test with one limit or none too: that "ok" is a judgement only
  // where the test has both.
  function flagOf(r, t) {
    if (hasSnap(r)) return r.flag || 'none';
    if (r.flag === 'fail') return 'fail';
    return r.flag === 'ok' && t && limNum(t.specMin) != null && limNum(t.specMax) != null ? 'ok' : 'none';
  }
  function flagChip(r, t) {
    const f = flagOf(r, t), i = resInfo(r, t);
    if (f === 'fail') return chip('Out-of-spec', 'fail');
    if (f === 'ok') return chip('In spec', 'ok');
    return judgeable(r, i) ? chip('Not judged', 'warn') : '—';
  }
  // A result judged again from its value and the limits it was tested against (a certificate never takes a phone's stored verdict)
  function judgeAgain(r, t) {
    const i = resInfo(r, t), n = limNum(r && r.value);
    if (isChoiceResult(r)) return judgeChoice(i.choices, r.text);   // (D7)
    if (n == null) return 'none';
    return judge(r.qualifier === '<' || r.qualifier === '>' ? r.qualifier : '', n, i.min, i.max, i.micro);
  }
  // The result that stands for a sample's test: the latest authorised one, else the latest; a rejected one never.
  const resTime = (r) => Date.parse(r.authorised || r.entered || '') || 0;
  function currentResult(results, sampleId, testId) {
    const mine = results.filter(r => r.sampleId === sampleId && r.testId === testId && r.status !== 'rejected');
    const auth = mine.filter(r => r.status === 'authorised');
    return (auth.length ? auth : mine).sort((a, b) => resTime(b) - resTime(a))[0];
  }
  // The QC behind a result: that of the newest worksheet for its test with its sample on it. A QC check failed, or one not done
  // yet: the result isn't valid for a certificate (null: nothing in the way). A sample tested again goes on a new worksheet, whose QC
  // then counts.
  function qcProblem(r, worksheets) {
    const w = worksheetOf(r, worksheets);
    const qc = (w && Array.isArray(w.qc) ? w.qc : []).filter(q => q && typeof q === 'object' && !q.void);
    const failed = qc.filter(q => q.status === 'fail'), open = qc.filter(q => q.status !== 'pass' && q.status !== 'fail');
    const types = (list) => [...new Set(list.map(q => q.type || 'QC'))].join(', ');
    if (failed.length) return { failed: true, code: w.code || w.id, what: types(failed) };
    if (open.length) return { failed: false, code: w.code || w.id, what: types(open) };
    if (w && !qc.length) return { failed: false, code: w.code || w.id, what: 'no QC recorded' };
    return null;
  }
  // What a certificate would print, and what stands in its way: every requested test needs an authorised result, and its worksheet's
  // QC passed (worksheets: the lab's worksheets).
  function certCheck(s, results, testMap, worksheets) {
    const mine = results.filter(r => r.sampleId === s.id), asked = [...new Set(s.tests || [])];
    const rows = [], missing = [];
    const add = (r) => {
      const qc = qcProblem(r, worksheets);
      if (qc) { missing.push((resInfo(r, testMap[r.testId]).name || String(r.testId)) + ' (QC ' + (qc.failed ? 'failed' : 'not finished') + ' on worksheet ' + qc.code + ')'); return; }
      rows.push({ r, i: resInfo(r, testMap[r.testId]), flag: flagOf(r, testMap[r.testId]) });
    };
    asked.forEach(tid => {
      const r = currentResult(mine, s.id, tid);
      if (r && r.status === 'authorised') { add(r); return; }
      const any = r || mine.find(x => x.testId === tid);
      const why = !r ? (any ? 'rejected, enter it again' : 'no result yet') : ({ entered: 'not submitted for review', 'pending-review': 'waiting for review', reviewed: 'not authorised yet' }[r.status] || 'not authorised');
      missing.push(resInfo(any, testMap[tid]).name || String(tid)); missing[missing.length - 1] += ' (' + why + ')';
    });
    // an authorised result for a test that isn't on the request (any more) is printed too
    [...new Set(mine.filter(r => r.status === 'authorised' && asked.indexOf(r.testId) < 0).map(r => r.testId))].forEach(tid => add(currentResult(mine, s.id, tid)));
    if (!asked.length && !rows.length) missing.push('no tests requested');
    return { rows, missing };
  }
  // A time later than prev (an ISO time, or none): now, or a millisecond after prev when this phone's clock is behind it. The server
  // keeps a result or sample only from a copy at least as new as its own (0028: when it was entered, when it was reopened), so a
  // phone whose clock is slow mustn't stamp its change older than the copy it changed.
  const laterThan = (prev) => { const p = Date.parse(prev || ''); return new Date(Math.max(Date.now(), isFinite(p) ? p + 1 : 0)).toISOString(); };
  // The certificates a sample has had. One is given out each time it is released, and a sample reopened after that gets a new one
  // that replaces it (ISO/IEC 17025 7.8.8): numbered -R1, -R2… after the first, saying which certificate it replaces and why. Read
  // from the custody log, where every release and reopen is written in order (so a sample released before v192 counts too).
  function coaIssue(s) {
    const base = String(s.barcode || s.id) + '-COA', noOf = (rev) => rev ? base + '-R' + rev : base;
    let rev = 0, issued = null, replaces = null, reasons = [];
    (Array.isArray(s.custody) ? s.custody : []).forEach(c => {
      const ev = String((c && c.event) || '');
      if (ev === 'COA Released') issued = c;
      else if (/^Reopened: /.test(ev)) {
        if (issued) { replaces = { no: noOf(rev), at: issued.ts }; rev++; issued = null; reasons = []; }
        if (rev) reasons.push(ev.slice(10));
      }
    });
    return { no: noOf(rev), rev, replaces, reasons };
  }
  const missingText = (list) => list.slice(0, 6).join(', ') + (list.length > 6 ? ' and ' + (list.length - 6) + ' more' : '');
  // Holding time (C3): the hours from sampling to now (at: another time), against the test's holdHours. null: none set, or still within
  // it. { hours, limit } past it; { missing: true, limit } when the time of sampling isn't recorded.
  function holdCheck(s, t, at) {
    const limit = limNum(t && t.holdHours);
    if (limit == null || limit <= 0) return null;
    const from = Date.parse((s && s.sampledAt) || '');
    if (!isFinite(from)) return { missing: true, limit };
    const hours = ((at == null ? Date.now() : at) - from) / 3600000;
    return hours > limit ? { hours: Math.round(hours * 10) / 10, limit } : null;
  }
  const howSaid = (how) => { const h = String(how == null ? '' : how).trim().toLowerCase(); return !h ? '' : h === 'in person' ? ' in person' : ' by ' + h; };
  const hoursWord = (h) => { const n = h >= 10 ? Math.round(h) : Math.round(h * 10) / 10; return n + (n === 1 ? ' hour' : ' hours'); };
  // "pH: 6 hours since sampling, past its 2-hour holding time"
  const holdText = (name, h) => h.missing ? name + ': it has a ' + h.limit + '-hour holding time, but the time of sampling isn’t recorded'
    : name + ': ' + hoursWord(h.hours) + ' since sampling, past its ' + h.limit + '-hour holding time';
  // An instrument's calibration state in words (D5)
  const INST_WORDS = { ok: 'calibrated', soon: 'calibration due soon', overdue: 'calibration overdue', missing: 'no calibration date', failed: 'failed its last calibration', paused: 'paused', retired: 'retired' };
  function instStateText(st) {
    if (st.state === 'soon' && st.days != null) return st.days === 0 ? 'calibration due today' : 'calibration due in ' + st.days + ' day' + (st.days === 1 ? '' : 's');
    if (st.state === 'overdue' && st.days != null) return 'calibration overdue by ' + Math.abs(st.days) + ' day' + (Math.abs(st.days) === 1 ? '' : 's');
    return INST_WORDS[st.state] || st.state;
  }
  const instName = (i) => String((i && (i.name || i.id)) || '') + (i && i.serial ? ' (' + i.serial + ')' : '');
  // A failed result on an acute-health test (C6: SANS 241 class 'Acute health', as kept on the result or the test's)
  const isAcuteFail = (r, t) => !!r && resInfo(r, t).sans === 'Acute health' && (flagOf(r, t) === 'fail' || judgeAgain(r, t) === 'fail');

  function breadcrumb(path) {
    // path: array of {label, view, params}
    const items = path.map((p,i) => {
      if (i === path.length-1) return `<span class="current" aria-current="page">${esc(p.label)}</span>`;
      return `<a href="#"${go(p.view, p.params)}>${esc(p.label)}</a><span class="sep" aria-hidden="true">›</span>`;
    });
    return `<nav class="lims-breadcrumb" aria-label="${esc(tt('lims.where', 'Where you are'))}">${items.join('')}</nav>`;
  }

  /* ---------- Router ---------- */
  // Tiny localiser for chrome — falls back to English when t() unavailable
  const tt = (k, en) => { if (typeof window.t !== 'function') return en; const v = window.t(k); return (v && v !== k) ? v : en; };

  // Exposed for the cloud-sync layer (lims-sync.js).
  window.HG_LIMS_DB    = DB;
  window.HG_LIMS_STORES = STORES;

  // Is someone working in this view? A form, something here with focus, or a field that differs from how it was drawn. (Not the
  // heading the LIMS gave the focus to on arrival, J2: that isn't work, and the view would never show new data.)
  function limsInUse(root) {
    if (/-form$|-new$/.test(S.view)) return true;
    const a = document.activeElement;
    if (a && a !== root && root.contains(a) && !(typeof a.getAttribute === 'function' && a.getAttribute('tabindex') === '-1')) return true;
    return [...root.querySelectorAll('input, textarea, select')].some(function (c) {
      if (c.tagName === 'SELECT') { const d = [...c.options].findIndex(function (o) { return o.defaultSelected; }); return c.selectedIndex !== (d < 0 ? 0 : d); }
      if (c.type === 'checkbox' || c.type === 'radio') return c.checked !== c.defaultChecked;
      return c.value !== c.defaultValue;
    });
  }
  // Draw the open view again for new data (lims-sync: a pull, a realtime row, a refusal) or a new language: once for a burst of rows,
  // at the same place on the page, and never over someone's work (that view shows the new data when it is next drawn).
  let redrawTimer = 0, redrawing = false;
  window.limsRerender = function() {
    if (redrawTimer) return;
    redrawTimer = setTimeout(function () {
      redrawTimer = 0;
      if (redrawing) { window.limsRerender(); return; }   // (it may have read the data before this row: once more after it)
      const root = document.getElementById('limsShell'), win = document.getElementById('window-lims');
      if (!S.db || window.__hgTenantFrozen) return;   // signing out: the data is going
      if (!root || !root.children.length || !win || !win.classList.contains('active') || limsInUse(root)) return;
      redrawing = true;
      const done = function () { redrawing = false; };
      render(undefined, true).then(done, done);
    }, 250);
  };

  const limsBox = () => { const r = document.getElementById('limsShell'); return (r && r.parentElement) || r; };   // what scrolls
  let navigated = false;   // the next draw is another screen: the focus goes to its heading (J2)
  window.limsGo = function(view, params) {
    const box = limsBox();
    S.stack.push({ view: S.view, params: S.params, y: box ? box.scrollTop : 0 });
    S.view = view;
    S.params = params || {};
    navigated = true;
    render(0);
  };
  window.limsBack = function() {
    if (S.view === 'hub') {
      // Leave LIMS entirely (the lists' searches with it)
      listsClear();
      if (typeof closeWindow === 'function') closeWindow('lims');
      return;
    }
    navigated = true;
    if (S.stack.length) {
      const prev = S.stack.pop();
      S.view = prev.view;
      S.params = prev.params;
      render(prev.y || 0);
    } else {
      S.view = 'hub'; S.params = {}; render(0);
    }
  };
  // The window's ← (and a phone's Back, which presses it): with changes in this view that aren't saved, it asks first (J5). Cancel
  // in a form is limsBack itself, and leaves without asking.
  window.limsBackUser = function () { if (leaveOk()) window.limsBack(); };

  // Bump this when the test catalogue / profile bundles change so existing
  // devices pick up the new reference data without wiping their samples,
  // clients, results or audit trail.
  const CATALOGUE_VERSION = 5; // v3 = + Food & Beverage microbiology panel (faecal coliforms, enterococci, TPC 22°C, Pseudomonas, yeasts & moulds, C. perfringens, Legionella, Salmonella)
                               // v4 = of those, only faecal coliforms keep a SANS 241 class (the others aren't SANS 241 determinands: NOT_SANS241)
                               // v5 = SANS 241-1:2015 corrected: cyanide 200 µg/L, manganese (aesthetic) 100 µg/L; hardness, alkalinity, calcium,
                               //      magnesium and total THM have no SANS 241 limit; the four trihalomethanes each have theirs (migration 0029 too)

  /* ---------- SANS 241:2015 Drinking-Water Reference Catalogue ----------
     Specs are the SANS 241 health / aesthetic / operational maximum allowable
     limits. Where SANS lists chronic + acute, the chronic (lower) limit is
     used as specMax. Cited methods follow APHA Standard Methods (24th ed.),
     EPA 200.7 / 200.8 / 245.1, and SANS 5667 / 5221 / 5215 / 6222 / 9308 /
     ISO 10705-2 / EPA 1623.
     Module-scope so SEED.refreshCatalogue() can reuse without duplicating. */
  const _SANS241_TESTS = [
    // ── Microbiological ─────────────────────────────────────────────────
    { id:'t-ec',     code:'ECOLI',  name:'Escherichia coli',             method:'SANS 5221 / 9308-1',    methodVer:'v2.0', unit:'cfu/100mL',  lod:1,    loq:1,    range:'0–>2000',  tat:3, specMin:0, specMax:0,     category:'Microbiological', accredited:true,  sans241:'Acute health' },
    { id:'t-colif',  code:'TC',     name:'Total Coliforms',              method:'SANS 5221',             methodVer:'v2.0', unit:'cfu/100mL',  lod:1,    loq:1,    range:'0–>2000',  tat:3, specMin:0, specMax:10,    category:'Microbiological', accredited:true,  sans241:'Operational' },
    { id:'t-hpc',    code:'HPC',    name:'Heterotrophic Plate Count',    method:'SANS 5221 / 6222',      methodVer:'v1.8', unit:'cfu/mL',     lod:1,    loq:1,    range:'0–>10000', tat:3, specMin:0, specMax:1000,  category:'Microbiological', accredited:true,  sans241:'Operational' },
    { id:'t-crypto', code:'CRYPT',  name:'Cryptosporidium',              method:'SANS / EPA 1623',       methodVer:'v1.0', unit:'oocysts/10L',lod:1,    loq:1,    range:'0–>100',   tat:5, specMin:0, specMax:0,     category:'Microbiological', accredited:false, sans241:'Acute health' },
    { id:'t-giardia',code:'GIARD',  name:'Giardia',                      method:'SANS / EPA 1623',       methodVer:'v1.0', unit:'cysts/10L',  lod:1,    loq:1,    range:'0–>100',   tat:5, specMin:0, specMax:0,     category:'Microbiological', accredited:false, sans241:'Acute health' },
    { id:'t-somph',  code:'SOMPH',  name:'Somatic Coliphages',           method:'ISO 10705-2',           methodVer:'v1.0', unit:'pfu/10mL',   lod:1,    loq:1,    range:'0–>1000',  tat:3, specMin:0, specMax:1,     category:'Microbiological', accredited:false, sans241:'Operational' },
    // ── Food & Beverage microbiology (indicator organisms + plate/hygiene counts) ──
    { id:'t-fcolif', code:'FC',     name:'Faecal Coliforms (Thermotolerant)',      method:'SANS 5221 / APHA 9222-D', methodVer:'v2.0', unit:'cfu/100mL',  lod:1,    loq:1,    range:'0–>2000',        tat:3,  specMin:0, specMax:0,    category:'Microbiological', accredited:true,  sans241:'Acute health' },
    { id:'t-entero', code:'ENT',    name:'Intestinal Enterococci',                 method:'ISO 7899-2',            methodVer:'v1.0', unit:'cfu/100mL',  lod:1,    loq:1,    range:'0–>2000',        tat:3,  specMin:0, specMax:0,    category:'Microbiological', accredited:true,  sans241:'' },
    { id:'t-tpc22',  code:'TPC22',  name:'Total Plate Count (22 °C)',              method:'SANS 6222 / APHA 9215', methodVer:'v1.0', unit:'cfu/mL',     lod:1,    loq:1,    range:'0–>100000',      tat:3,  specMin:0, specMax:100,  category:'Microbiological', accredited:true,  sans241:'' },
    { id:'t-pseudo', code:'PSA',    name:'Pseudomonas aeruginosa',                 method:'ISO 16266',             methodVer:'v1.0', unit:'cfu/250mL',  lod:1,    loq:1,    range:'0–>1000',        tat:3,  specMin:0, specMax:0,    category:'Microbiological', accredited:false, sans241:'' },
    { id:'t-yeast',  code:'YM',     name:'Yeasts & Moulds',                        method:'ISO 21527',             methodVer:'v1.0', unit:'cfu/mL',     lod:1,    loq:1,    range:'0–>100000',      tat:5,  specMin:0, specMax:100,  category:'Microbiological', accredited:false, sans241:'' },
    { id:'t-clostp', code:'CLP',    name:'Clostridium perfringens (incl. spores)', method:'ISO 14189',             methodVer:'v1.0', unit:'cfu/100mL',  lod:1,    loq:1,    range:'0–>1000',        tat:3,  specMin:0, specMax:0,    category:'Microbiological', accredited:false, sans241:'' },
    { id:'t-legion', code:'LEG',    name:'Legionella spp.',                        method:'ISO 11731',             methodVer:'v1.0', unit:'cfu/L',      lod:10,   loq:10,   range:'0–>100000',      tat:10, specMin:0, specMax:100,  category:'Microbiological', accredited:false, sans241:'' },
    { id:'t-salm',   code:'SALM',   name:'Salmonella spp. (per 1 L)',              method:'ISO 19250',             methodVer:'v1.0', unit:'per 1L',     lod:1,    loq:1,    range:'Absent/Present', tat:5,  specMin:0, specMax:0,    category:'Microbiological', accredited:false, sans241:'' },

    // ── Physical / Aesthetic ────────────────────────────────────────────
    { id:'t-ph',     code:'PH',     name:'pH',                           method:'SANS 5667 / APHA 4500-H+', methodVer:'v3.0', unit:'pH units',   lod:0.1,  loq:0.1,  range:'0–14',     tat:1, specMin:5.0, specMax:9.7,   category:'Physico-chemical', accredited:true,  sans241:'Operational' },
    { id:'t-cond',   code:'EC',     name:'Electrical Conductivity',      method:'APHA 2510-B',           methodVer:'v2.1', unit:'mS/m',       lod:1,    loq:2,    range:'0–10000',  tat:1, specMin:0, specMax:170,   category:'Physico-chemical', accredited:true,  sans241:'Aesthetic' },
    { id:'t-tds',    code:'TDS',    name:'Total Dissolved Solids',       method:'APHA 2540-C',           methodVer:'v1.2', unit:'mg/L',       lod:5,    loq:10,   range:'0–50000',  tat:2, specMin:0, specMax:1200,  category:'Physico-chemical', accredited:true,  sans241:'Aesthetic' },
    { id:'t-turb',   code:'TURB',   name:'Turbidity',                    method:'APHA 2130-B',           methodVer:'v1.4', unit:'NTU',        lod:0.1,  loq:0.5,  range:'0–1000',   tat:1, specMin:0, specMax:1.0,   category:'Physico-chemical', accredited:true,  sans241:'Operational' },
    { id:'t-colour', code:'COL',    name:'Colour',                       method:'APHA 2120-C',           methodVer:'v1.0', unit:'mg/L Pt',    lod:1,    loq:5,    range:'0–500',    tat:1, specMin:0, specMax:15,    category:'Physico-chemical', accredited:true,  sans241:'Aesthetic' },
    { id:'t-taste',  code:'TASTE',  name:'Taste',                        method:'SANS 5215 (Sensory)',   methodVer:'v1.0', unit:'TON',        lod:1,    loq:1,    range:'0–10',     tat:1, specMin:0, specMax:1,     category:'Physico-chemical', accredited:false, sans241:'Aesthetic' },
    { id:'t-odour',  code:'ODOUR',  name:'Odour',                        method:'SANS 5215 (Sensory)',   methodVer:'v1.0', unit:'TON',        lod:1,    loq:1,    range:'0–10',     tat:1, specMin:0, specMax:1,     category:'Physico-chemical', accredited:false, sans241:'Aesthetic' },

    // ── Disinfectants & Disinfection By-Products ────────────────────────
    { id:'t-fcl',    code:'FCL',    name:'Free Chlorine',                method:'APHA 4500-Cl G',        methodVer:'v1.1', unit:'mg/L',       lod:0.02, loq:0.05, range:'0–5',      tat:1, specMin:0.2, specMax:5.0, category:'Disinfectant',     accredited:true,  sans241:'Operational' },
    { id:'t-mchla',  code:'MCHLA',  name:'Monochloramine',               method:'APHA 4500-Cl G',        methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–5',      tat:1, specMin:0, specMax:3.0,   category:'Disinfectant',     accredited:false, sans241:'Chronic health' },
    { id:'t-cl2',    code:'CLO2',   name:'Chlorine Dioxide (residual)',  method:'DPD-Glycine APHA 4500', methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–5',      tat:1, specMin:0.2, specMax:0.8, category:'Disinfectant',     accredited:false, sans241:'Operational' },
    { id:'t-thm',    code:'THM',    name:'Total Trihalomethanes',        method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:null,  category:'Disinfectant',     accredited:false, sans241:'' },
    { id:'t-tcm',    code:'CHCL3',  name:'Chloroform',                   method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:300,   category:'Disinfectant',     accredited:false, sans241:'Chronic health' },
    { id:'t-tbm',    code:'CHBR3',  name:'Bromoform',                    method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:100,   category:'Disinfectant',     accredited:false, sans241:'Chronic health' },
    { id:'t-dbcm',   code:'DBCM',   name:'Dibromochloromethane',         method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:100,   category:'Disinfectant',     accredited:false, sans241:'Chronic health' },
    { id:'t-bdcm',   code:'BDCM',   name:'Bromodichloromethane',         method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:60,    category:'Disinfectant',     accredited:false, sans241:'Chronic health' },

    // ── Macro-determinands (Inorganic chemistry) ────────────────────────
    { id:'t-no3',    code:'NO3',    name:'Nitrate (as N)',               method:'APHA 4500-NO3 B',       methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–100',    tat:2, specMin:0, specMax:11,    category:'Inorganic',        accredited:true,  sans241:'Acute health' },
    { id:'t-no2',    code:'NO2',    name:'Nitrite (as N)',               method:'APHA 4500-NO2 B',       methodVer:'v1.0', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–50',     tat:2, specMin:0, specMax:0.9,   category:'Inorganic',        accredited:true,  sans241:'Acute health' },
    { id:'t-nh4',    code:'NH4',    name:'Ammonia (as N)',               method:'APHA 4500-NH3',         methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–100',    tat:2, specMin:0, specMax:1.5,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-so4',    code:'SO4',    name:'Sulfate',                      method:'APHA 4500-SO4 E',       methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:5,    range:'0–2000',   tat:2, specMin:0, specMax:250,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-cl',     code:'CL',     name:'Chloride',                     method:'APHA 4500-Cl B',        methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:5,    range:'0–10000',  tat:1, specMin:0, specMax:300,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-f',      code:'F',      name:'Fluoride',                     method:'APHA 4500-F C',         methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–10',     tat:2, specMin:0, specMax:1.5,   category:'Inorganic',        accredited:true,  sans241:'Chronic health' },
    { id:'t-cn',     code:'CN',     name:'Cyanide (Total)',              method:'APHA 4500-CN E',        methodVer:'v1.0', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–5',      tat:3, specMin:0, specMax:0.2,   category:'Inorganic',        accredited:false, sans241:'Acute health' },
    { id:'t-hard',   code:'HARD',   name:'Total Hardness (as CaCO₃)',    method:'APHA 2340-C',           methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:2,    range:'0–1000',   tat:2, specMin:0, specMax:null,  category:'Inorganic',        accredited:true,  sans241:'' },
    { id:'t-alk',    code:'ALK',    name:'Total Alkalinity (as CaCO₃)',  method:'APHA 2320-B',           methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:2,    range:'0–1000',   tat:1, specMin:0, specMax:null,  category:'Inorganic',        accredited:true,  sans241:'' },

    // ── Trace Metals (ICP-OES / ICP-MS) ─────────────────────────────────
    { id:'t-al',     code:'AL',     name:'Aluminium',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.3,   category:'Metals',           accredited:true,  sans241:'Operational' },
    { id:'t-sb',     code:'SB',     name:'Antimony',                     method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.02,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-as',     code:'AS',     name:'Arsenic',                      method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.01,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-ba',     code:'BA',     name:'Barium',                       method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–10',     tat:5, specMin:0, specMax:0.7,   category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-b',      code:'B',      name:'Boron',                        method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–10',     tat:3, specMin:0, specMax:2.4,   category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-cd',     code:'CD',     name:'Cadmium',                      method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.0005,loq:0.001,range:'0–1',     tat:5, specMin:0, specMax:0.003, category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-ca',     code:'CA',     name:'Calcium',                      method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–500',    tat:3, specMin:0, specMax:null,  category:'Metals',           accredited:true,  sans241:'' },
    { id:'t-cr',     code:'CR',     name:'Chromium (Total)',             method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.05,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-cu',     code:'CU',     name:'Copper',                       method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:2.0,   category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-fe',     code:'FE',     name:'Iron (Total)',                 method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–50',     tat:3, specMin:0, specMax:0.3,   category:'Metals',           accredited:true,  sans241:'Aesthetic' },
    { id:'t-pb',     code:'PB',     name:'Lead',                         method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.01,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-mg',     code:'MG',     name:'Magnesium',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–500',    tat:3, specMin:0, specMax:null,  category:'Metals',           accredited:true,  sans241:'' },
    { id:'t-mn',     code:'MN',     name:'Manganese',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.1,   category:'Metals',           accredited:true,  sans241:'Aesthetic' },
    { id:'t-hg',     code:'HG',     name:'Mercury',                      method:'CVAA (EPA 245.1)',      methodVer:'v1.0', unit:'mg/L',       lod:0.0002,loq:0.001,range:'0–0.1',   tat:5, specMin:0, specMax:0.006, category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-ni',     code:'NI',     name:'Nickel',                       method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.07,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-na',     code:'NA',     name:'Sodium',                       method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–10000',  tat:3, specMin:0, specMax:200,   category:'Metals',           accredited:true,  sans241:'Aesthetic' },
    { id:'t-se',     code:'SE',     name:'Selenium',                     method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.04,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-u',      code:'U',      name:'Uranium',                      method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.0005,loq:0.001,range:'0–1',     tat:5, specMin:0, specMax:0.03,  category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-v',      code:'V',      name:'Vanadium',                     method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.2,   category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-zn',     code:'ZN',     name:'Zinc',                         method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:5,     category:'Metals',           accredited:true,  sans241:'Aesthetic' },

    // ── Organic determinands ────────────────────────────────────────────
    { id:'t-toc',    code:'TOC',    name:'Total Organic Carbon',         method:'APHA 5310-B',           methodVer:'v1.0', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–100',    tat:3, specMin:0, specMax:10,    category:'Organic',          accredited:false, sans241:'Chronic health' },
    { id:'t-phen',   code:'PHEN',   name:'Phenols (Total)',              method:'APHA 5530-D',           methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.01,  category:'Organic',          accredited:false, sans241:'Aesthetic' },
    { id:'t-mcyst',  code:'MCYST',  name:'Microcystin-LR (free)',        method:'ELISA / LC-MS',         methodVer:'v1.0', unit:'µg/L',       lod:0.05, loq:0.1,  range:'0–10',     tat:5, specMin:0, specMax:1,     category:'Organic',          accredited:false, sans241:'Acute health' }
  ];

  // Read-only SANS 241 catalog, shared with the Service Report test picker (and
  // anything else that needs the determinand list) without pulling in LIMS.
  window.HG_SANS241_TESTS = _SANS241_TESTS;

  const _SANS241_PROFILES = [
    { id:'p-sans241-acute',     name:'SANS 241 — Acute Health Suite',         tests:['t-ec','t-no3','t-no2','t-cn','t-mcyst'] },
    { id:'p-sans241-micro',     name:'SANS 241 — Microbiological',            tests:['t-ec','t-colif','t-hpc','t-somph'] },
    { id:'p-fb-micro',          name:'Food & Beverage — Microbiology',       tests:['t-ec','t-colif','t-fcolif','t-entero','t-hpc','t-tpc22','t-pseudo','t-yeast','t-clostp','t-legion','t-salm'] },
    { id:'p-sans241-physical',  name:'SANS 241 — Physical / Aesthetic',       tests:['t-ph','t-cond','t-tds','t-turb','t-colour','t-taste','t-odour'] },
    { id:'p-sans241-disinf',    name:'SANS 241 — Disinfectants / By-products',tests:['t-fcl','t-mchla','t-thm','t-tcm','t-tbm','t-dbcm','t-bdcm'] },
    { id:'p-sans241-macro',     name:'SANS 241 — Macro-determinands',         tests:['t-nh4','t-no3','t-no2','t-cl','t-so4','t-f','t-cn','t-hard','t-alk'] },
    { id:'p-sans241-metals',    name:'SANS 241 — Trace Metals (full)',        tests:['t-al','t-sb','t-as','t-ba','t-b','t-cd','t-ca','t-cr','t-cu','t-fe','t-pb','t-mg','t-mn','t-hg','t-ni','t-na','t-se','t-u','t-v','t-zn'] },
    { id:'p-sans241-organic',   name:'SANS 241 — Organic determinands',       tests:['t-toc','t-phen','t-mcyst'] },
    { id:'p-sans241-operational',name:'SANS 241 — Operational Monitoring',    tests:['t-ph','t-cond','t-turb','t-fcl','t-ec','t-colif'] },
    { id:'p-sans241-full',      name:'SANS 241 — FULL Compliance Suite',      tests:['t-ec','t-colif','t-hpc','t-somph','t-ph','t-cond','t-tds','t-turb','t-colour','t-fcl','t-mchla','t-thm','t-tcm','t-tbm','t-dbcm','t-bdcm','t-nh4','t-no3','t-no2','t-cl','t-so4','t-f','t-cn','t-hard','t-alk','t-al','t-sb','t-as','t-cd','t-cr','t-cu','t-fe','t-pb','t-mn','t-hg','t-ni','t-na','t-se','t-u','t-zn','t-toc'] },
    { id:'p-bore',              name:'Borehole Potability Screen',            tests:['t-ph','t-cond','t-tds','t-turb','t-ec','t-colif','t-no3','t-fe','t-mn','t-hard','t-na'] }
  ];

  /* ---------- Seed Data ---------- */
  const SEED = {
    async run() {
      // PRODUCTION: a fresh tenant starts EMPTY — no demo data is ever seeded.
      // (This previously seeded demo clients/samples/results/staff + the catalogue.)
      // The standard SANS 241 catalogue is now OPT-IN via the "Load standard tests"
      // button -> loadCatalogue(). For tenants that already loaded it, keep it current.
      const cv = await DB.get('settings','catalogueVersion');
      // An owner's (it changes tests that are on the server), and only from the server's copy (this session has pulled it), so an old
      // phone's copy never goes up over the lab's changes. Only what is still as it came changes: a lab's own edits stay.
      if (cv && (cv.value || 1) < CATALOGUE_VERSION && limsCanSignOff() && SEED.fresh()) {
        const from = cv.value || 1;
        if (from < 3) await SEED.refreshCatalogue();     // (adds what is missing only)
        if (from < 4) await SEED.dropWrongSansClasses();
        if (from < 5) await SEED.sans2015();
        await DB.put('settings', { id:'catalogueVersion', value:CATALOGUE_VERSION, ts: nowISO() });
        await DB.audit('CATALOGUE_REFRESH', 'system', 'tests+profiles', { from: from }, { to: CATALOGUE_VERSION });
      }
      await SEED.purgeLegacyDemo();
      await SEED.ensureCurrentUser();
    },

    // Opt-in: load the standard SANS 241 test catalogue + profiles (button-triggered). What the lab has already is left as it is.
    async loadCatalogue() {
      const added = await SEED.refreshCatalogue();
      await DB.put('settings', { id:'catalogueVersion', value:CATALOGUE_VERSION, ts: nowISO() });
      await DB.audit('CATALOGUE_LOAD', 'system', 'tests+profiles', null, { count: added });
      return added;
    },
    // The server's copy is on this phone: no cloud (a lab on this phone only), or this session's pull has run
    fresh() {
      if (!(window.HG_AUTH && window.HG_AUTH.configured) || !window.HG_PROFILE) return !(window.HG_AUTH && window.HG_AUTH.configured);
      return !!(window.HG_LIMS_SYNC && window.HG_LIMS_SYNC.state && window.HG_LIMS_SYNC.state.pulled);
    },

    // The LIMS "current user" is the signed-in app profile — never a demo user.
    // Registered as the sole local 'users' record so name/role lookups resolve.
    async ensureCurrentUser(again) {
      if (!again && S.currentUser && S.currentUser.id) return;
      const p = (typeof window !== 'undefined' && window.HG_PROFILE) ? window.HG_PROFILE : {};
      // No profile yet (an offline start, a slow one): the session's user id, and their record on this phone if they have one. A
      // result, a review or a certificate is signed by a person, not by "Me" with the id every such start shares.
      let lastUid = null; try { lastUid = localStorage.getItem('hg-last-uid'); } catch (_) {}
      const known = (!p.id && lastUid) ? await DB.get('users', lastUid) : null;
      const name = p.full_name || p.email || (known && known.name) || 'Me';
      const user = {
        id: p.id || lastUid || 'self',
        name: name,
        role: 'admin',                 // LIMS's own role (who signs); what the account may do goes by its app role (limsCanSignOff)
        email: p.email || '',
        active: true,
        signature: (name.match(/\b\w/g) || []).join('').slice(0, 3).toUpperCase()
      };
      S.currentUser = user;
      // On this phone only: lims-sync's start-up push uploads it if the server doesn't have it, and leaves it
      // alone if an admin deleted it (it was re-sent, or refused for an operator, every session).
      // (No profile and no record here: none is kept yet, or "Me" would go up as this person's name. The next start with a profile adds it.)
      try { const had = await DB.get('users', user.id); if (p.id ? (!had || had.name === 'Me') : (!had && !lastUid)) await DB.putLocal('users', user); } catch (_) {}
    },

    // One-time removal of the OLD demo dataset on devices seeded before go-live.
    // Deletes ONLY the known fixed demo IDs (this cascades to the cloud via the
    // sync delete hook); any real tenant data is left untouched. Runs once.
    async purgeLegacyDemo() {
      try {
        if (await DB.get('settings','demoPurged')) return;
        if (await DB.get('settings','seeded')) {
          const demo = {
            clients: ['c-muni','c-sasol','c-farm','c-mine'],
            samples: ['s-001','s-002','s-003','s-004','s-005'],
            results: ['r-001','r-002','r-003','r-004','r-005','r-006','r-007','r-008','r-009','r-010','r-011','r-012','r-013','r-014','r-015','r-016'],
            instruments: ['i-phm','i-ecm','i-turb','i-dpd','i-icp','i-inc35','i-inc22','i-aut','i-bal'],
            calibrations: ['cal-001','cal-002','cal-003'],
            inventory: ['inv-phbuf4','inv-phbuf7','inv-phbuf10','inv-ntuset','inv-dpd','inv-lac','inv-mfc','inv-mnstd','inv-festd'],
            documents: ['doc-sop-001','doc-sop-002','doc-sop-003','doc-sop-004','doc-qm-001','doc-pol-001','doc-wi-001'],
            competencies: ['cm-001','cm-002','cm-003','cm-004','cm-005','cm-006','cm-007','cm-008'],
            worksheets: ['ws-001','ws-002','ws-003'],
            ncs: ['nc-001','nc-002','nc-003'],
            quotes: ['q-001','q-002','q-003'],
            users: ['u-admin','u-mgr','u-rev','u-an1','u-an2','u-sam']
          };
          for (const store in demo) {
            for (const id of demo[store]) { try { await DB.del(store, id); } catch (_) {} }
          }
          if (S.currentUser && demo.users.indexOf(S.currentUser.id) > -1) S.currentUser = null;
        }
        await DB.put('settings', { id:'demoPurged', value:true, ts: nowISO() });
      } catch (_) {}
    },

    // Replace just the tests + profiles tables with the latest reference set
    // (defined in run() above). Called from run() when CATALOGUE_VERSION has
    // moved on past the value stored on this device.
    async refreshCatalogue() {
      // The standard tests and profiles this lab doesn't have yet. One it has is the lab's own now (its limits, method, accreditation):
      // never written over (it was, by every older phone of an owner, F9). Nothing is deleted either: a delete is a mark the whole
      // organisation sees (migration 0019).
      let added = 0;
      for (const t of SEED._tests()) if (!(await DB.get('tests', t.id))) { await DB.put('tests', Object.assign({}, t)); added++; }
      for (const p of SEED._profiles()) if (!(await DB.get('profiles', p.id))) { await DB.put('profiles', Object.assign({}, p, { tests: p.tests.slice() })); added++; }
      return added;
    },

    // v5 (SANS 241-1:2015, as migration 0029 does on the server): only a test or profile still as it came from the catalogue changes
    async sans2015() {
      const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      const fix = async (id, when, set) => { const t = await DB.get('tests', id); if (t && when(t)) { Object.assign(t, set); await DB.put('tests', t); } };
      await fix('t-cn', (t) => t.specMax === 0.07 && t.unit === 'mg/L', { specMax: 0.2 });
      await fix('t-mn', (t) => t.specMax === 0.4 && t.sans241 === 'Aesthetic' && t.unit === 'mg/L', { specMax: 0.1 });
      for (const [id, max] of [['t-hard', 500], ['t-alk', 500], ['t-ca', 150], ['t-mg', 70]]) await fix(id, (t) => t.specMax === max && t.sans241 === 'Operational', { specMax: null, sans241: '' });
      await fix('t-thm', (t) => t.specMax === 100 && t.sans241 === 'Chronic health', { specMax: null, sans241: '' });
      if (await DB.get('tests', 't-thm')) {
        for (const id of ['t-tcm', 't-tbm', 't-dbcm', 't-bdcm']) if (!(await DB.get('tests', id))) await DB.put('tests', Object.assign({}, _SANS241_TESTS.find((t) => t.id === id)));
      }
      const oldDisinf = ['t-fcl','t-mchla','t-thm'], thms = ['t-tcm','t-tbm','t-dbcm','t-bdcm'];
      const p1 = await DB.get('profiles', 'p-sans241-disinf');
      if (p1 && eq(p1.tests, oldDisinf)) { p1.tests = oldDisinf.concat(thms); await DB.put('profiles', p1); }
      const p2 = await DB.get('profiles', 'p-sans241-full'), full = _SANS241_PROFILES.find((p) => p.id === 'p-sans241-full').tests;
      if (p2 && eq(p2.tests, full.filter((id) => thms.indexOf(id) < 0))) { p2.tests = full.slice(); await DB.put('profiles', p2); }
    },

    // v4: the Food & Beverage organisms that aren't SANS 241 determinands lose the SANS 241 class v3 gave them
    async dropWrongSansClasses() {
      for (const id of NOT_SANS241) {
        const t = await DB.get('tests', id);
        if (t && t.sans241) { t.sans241 = ''; await DB.put('tests', t); }
      }
    },

    // Canonical reference arrays — kept in helper functions so refreshCatalogue
    // can reach them without re-entering the full seed flow.
    _tests() { return _SANS241_TESTS; },
    _profiles() { return _SANS241_PROFILES; }
  };

  /* ---------- Module config: tiles and meta ---------- */
  const MODULES = [
    { key:'dashboard',  label:'Dashboard',    icon:'📊', g:'linear-gradient(135deg, #3AAEDB 0%, #0078a3 100%)', sub:'KPIs & overview' },
    { key:'samples',    label:'Samples',      icon:'🧪', g:'linear-gradient(135deg, #4CAF50 0%, #2e7d32 100%)', sub:'Login & chain of custody' },
    { key:'tests',      label:'Tests',        icon:'🔬', g:'linear-gradient(135deg, #7a59d4 0%, #4527a0 100%)', sub:'Catalogue & methods' },
    { key:'profiles',   label:'Test Profiles',icon:'🧬', g:'linear-gradient(135deg, #b39ddb 0%, #6a1b9a 100%)', sub:'Named test bundles' },
    { key:'worksheets', label:'Worksheets',   icon:'📋', g:'linear-gradient(135deg, #ff8f00 0%, #e65100 100%)', sub:'Batches & QC inserts' },
    { key:'results',    label:'Results',      icon:'✅', g:'linear-gradient(135deg, #26a69a 0%, #00695c 100%)', sub:'Entry, review, authorise' },
    { key:'instruments',label:'Instruments',  icon:'⚙️', g:'linear-gradient(135deg, #5c6bc0 0%, #283593 100%)', sub:'Register & calibration' },
    { key:'inventory',  label:'Inventory',    icon:'📦', g:'linear-gradient(135deg, #8d6e63 0%, #4e342e 100%)', sub:'Reagents, lots, expiry' },
    { key:'qc',         label:'Quality Control',icon:'📈',g:'linear-gradient(135deg, #ec407a 0%, #ad1457 100%)', sub:'Control charts & PT' },
    { key:'personnel',  label:'Personnel',    icon:'👥', g:'linear-gradient(135deg, #42a5f5 0%, #1565c0 100%)', sub:'Competency matrix' },
    { key:'documents',  label:'Documents',    icon:'📚', g:'linear-gradient(135deg, #78909c 0%, #37474f 100%)', sub:'SOPs & QMS' },
    { key:'ncs',        label:'Nonconformances',icon:'⚠️',g:'linear-gradient(135deg, #f4511e 0%, #bf360c 100%)', sub:'Problems & corrective action' },
    { key:'reports',    label:'Reports & COA',icon:'📄', g:'linear-gradient(135deg, #ffa726 0%, #ef6c00 100%)', sub:'Generate & release' },
    // Clients (customer controls) moved to the Home-screen "Customers" app; ERP masters customers.
    { key:'admin',      label:'Admin',        icon:'🛠️', g:'linear-gradient(135deg, #ef5350 0%, #c62828 100%)', sub:'Users, audit, settings' }
  ];

  /* ---------- Renderer ---------- */
  // Wide tables scroll sideways in their own box on a phone: the window itself never scrolls sideways, so
  // their right-hand columns (e.g. Results → Submit) were out of reach. Every LIMS table drawn into the
  // shell, by render() or by a view redrawing part of itself, gets a .lims-table-wrap around it.
  function wrapTables(scope) {
    scope.querySelectorAll('table.lims-table').forEach(function (t) {
      if (!t.parentNode || (t.parentElement && t.parentElement.classList.contains('lims-table-wrap'))) return;
      const w = document.createElement('div');
      w.className = 'lims-table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
  }
  (function watchShell() {
    const shell = document.getElementById('limsShell');
    if (!shell || !window.MutationObserver) return;
    new MutationObserver(function () { afterDraw(shell); }).observe(shell, { childList: true, subtree: true });
  })();
  // After a view is drawn (J1, J2, J4): what can be clicked can be reached with Tab and used with Enter or Space (a row whose cells
  // open its record is one stop); a field takes its name from its label; a button that is only an icon gets a name; a table's cells
  // know their column's name, which the cards of a narrow window show (CSS: .lims-narrow).
  const ICON_NAMES = { '✏': 'Edit', '✎': 'Edit', '🗑': 'Remove', '✕': 'Remove', '×': 'Close', '🖨': 'Print', '⬇': 'Download', '➕': 'Add', '📄': 'Certificate', '📈': 'Chart' };
  const FOCUSABLE = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|OPTION|LABEL)$/;
  function limsA11y(scope) {
    if (!scope || typeof scope.querySelectorAll !== 'function') return;
    scope.querySelectorAll('[data-lims], [onclick]').forEach(function (el) {
      const tag = el.tagName;
      if (FOCUSABLE.test(tag) && (tag !== 'A' || el.hasAttribute('href'))) return;
      if (tag === 'TD' || tag === 'TH') {
        const tr = el.parentElement;
        if (tr && tr.tagName === 'TR' && !tr.hasAttribute('tabindex')) { tr.setAttribute('tabindex', '0'); tr.setAttribute('data-lims-kb', '1'); }
        return;
      }
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (tag !== 'TR' && !el.hasAttribute('role')) el.setAttribute('role', tag === 'A' ? 'link' : 'button');
      el.setAttribute('data-lims-kb', '1');
    });
    scope.querySelectorAll('.lims-field').forEach(function (f) {
      const lab = f.querySelector('label');
      if (!lab || lab.htmlFor || lab.querySelector('input, select, textarea')) return;
      const ctl = f.querySelectorAll('input:not([type=hidden]), select, textarea');
      if (ctl.length !== 1 || ctl[0].hasAttribute('aria-label') || ctl[0].hasAttribute('aria-labelledby')) return;
      if (ctl[0].id) lab.htmlFor = ctl[0].id;
      else ctl[0].setAttribute('aria-label', String(lab.textContent || '').replace(/\s*\*\s*$/, '').trim());
    });
    scope.querySelectorAll('button, [role=button], a[href]').forEach(function (b) {
      if (b.hasAttribute('aria-label') || b.hasAttribute('aria-labelledby')) return;
      const text = String(b.textContent || '').replace(/[\uFE0F\u200D\s]/g, '');
      if (/[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u0600-\u06FF]/.test(text)) return;
      const name = b.getAttribute('title') || ICON_NAMES[text];
      if (name) b.setAttribute('aria-label', name);
    });
    scope.querySelectorAll('table.lims-table').forEach(labelCells);
  }
  function labelCells(t) {
    const head = t.tHead && t.tHead.rows && t.tHead.rows[0];
    if (!head) return;
    const names = [];
    [...head.cells].forEach(function (th) { const n = String(th.textContent || '').trim(); for (let k = 0; k < (th.colSpan || 1); k++) names.push(n); });
    [...t.tBodies].forEach(function (tb) {
      [...tb.rows].forEach(function (tr) {
        let col = 0;
        [...tr.cells].forEach(function (td) {
          const span = td.colSpan || 1;
          if (span === 1 && names[col] && !td.hasAttribute('data-label')) td.setAttribute('data-label', names[col]);
          if (!td.children.length && !String(td.textContent || '').trim()) td.classList.add('lims-blank');
          col += span;
        });
      });
    });
  }
  const afterDraw = (scope) => { wrapTables(scope); limsA11y(scope); };
  // A narrow LIMS window (a phone): .lims-narrow on the shell, for the cards (J4)
  (function watchWidth() {
    const shell = typeof document !== 'undefined' && document.getElementById && document.getElementById('limsShell');
    if (!shell || !shell.classList || typeof shell.classList.toggle !== 'function') return;
    const set = function () { const w = shell.clientWidth; if (w) shell.classList.toggle('lims-narrow', w < 640); };
    if (typeof window.ResizeObserver === 'function') new window.ResizeObserver(set).observe(shell);
    else if (typeof window.addEventListener === 'function') window.addEventListener('resize', set);
    set();
  })();

  // What each field held when its view was drawn (J5). Something typed or picked and not saved: a field that differs from how the
  // page wrote it and from what it held when the view was drawn. A search box, and a field marked data-lims-free (a filter), don't count.
  const drawnVals = new WeakMap();
  const FIELD_SKIP = /^(hidden|button|submit|reset|file|search|image)$/i;
  const fieldsIn = (root) => (root && typeof root.querySelectorAll === 'function') ? [...root.querySelectorAll('input, select, textarea')]
    .filter((c) => !FIELD_SKIP.test(c.type || '') && !c.disabled && !c.readOnly && !c.hasAttribute('data-lims-free') && !c.hasAttribute('data-lims-list')) : [];
  const valOf = (c) => (c.type === 'checkbox' || c.type === 'radio') ? (c.checked ? '1' : '')
    : c.tagName === 'SELECT' ? [...c.options].filter((o) => o.selected).map((o) => o.value).join('\n') : String(c.value);
  const defOf = (c) => {
    if (c.type === 'checkbox' || c.type === 'radio') return c.defaultChecked ? '1' : '';
    if (c.tagName !== 'SELECT') return String(c.defaultValue);
    const o = [...c.options], d = o.filter((x) => x.defaultSelected);
    return (d.length ? d : (c.multiple ? [] : o.slice(0, 1))).map((x) => x.value).join('\n');
  };
  function takeFields(root) { fieldsIn(root).forEach((c) => { if (!drawnVals.has(c)) drawnVals.set(c, valOf(c)); }); }
  function limsUnsaved() {
    const shell = document.getElementById('limsShell');
    return fieldsIn(shell).some((c) => { const v = valOf(c); return v !== defOf(c) && (!drawnVals.has(c) || drawnVals.get(c) !== v); });
  }
  window.limsUnsaved = limsUnsaved;
  // Leaving a view with changes in it (Back, a link to another screen): true to go on, after asking
  function leaveOk() {
    if (!limsUnsaved()) return true;
    return confirm(tt('lims.leaveAsk', 'Leave without saving? What you typed or picked here isn’t saved.'));
  }
  // After a view is on the screen: its fields as drawn (J5); a new screen takes the focus to its heading (J2), and a list drawn again
  // while its search box was in use gives the box back (H8)
  function settle(shell, background) {
    takeFields(shell);
    if (background) return;
    if (keepFocus) {
      const k = keepFocus, el = document.getElementById(k.id);
      keepFocus = null; navigated = false;
      if (el && typeof el.focus === 'function') { try { el.focus({ preventScroll: true }); if (k.pos != null) el.setSelectionRange(k.pos, k.pos); } catch (_) {} }
      return;
    }
    if (!navigated) return;
    navigated = false;
    const h = typeof shell.querySelector === 'function' && shell.querySelector('.lims-title, h1, h2');
    if (h && typeof h.focus === 'function') { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (_) {} }
  }

  // One draw at a time: each reads the data and then writes the view, so a redraw for new data still reading mustn't land after, and
  // over, the view someone has just moved to.
  let drawing = Promise.resolve();
  function render(at, background) {
    const next = function () { return Promise.race([draw(at, background), new Promise(function (r) { setTimeout(r, 8000); })]); };
    drawing = drawing.then(next, next);
    return drawing;
  }
  // A view is built aside and put on the screen at the end. A background redraw goes up only if it changed something and nobody has
  // started working meanwhile; the rows may then have moved, so a sign-off tap in the next moment is held back (limsJustMoved).
  // painted: the view as drawn, before wrapTables and emoji.js touch the live copy.
  let movedAt = 0, painted = null, drawSeq = 0;
  function paint(shell, next, box, background) {
    const html = next.innerHTML;
    if (background && (html === painted || limsInUse(shell))) return;
    const y = box.scrollTop, lefts = [...shell.querySelectorAll('.lims-table-wrap')].map(function (w) { return w.scrollLeft; });
    shell.replaceChildren(...next.childNodes);
    painted = html;
    afterDraw(shell);
    if (!background) return;
    [...shell.querySelectorAll('.lims-table-wrap')].forEach(function (w, i) { if (lefts[i]) w.scrollLeft = lefts[i]; });
    box.scrollTop = y;
    movedAt = Date.now();
  }
  function limsJustMoved() {
    if (Date.now() - movedAt > 800) return false;
    toast('This list just changed. Check it and tap again.', 'warn');
    return true;
  }
  async function draw(at, background) {
    const shell = document.getElementById('limsShell');
    if (!shell) return;
    if (!S.db) { if (background) return; try { await DB.open(); } catch (_) {} }   // (closed for another tab, H9: opened again when asked)
    const box = shell.parentElement || shell;   // what scrolls: the window's content, not the shell
    const view = S.view;
    const direct = /-form$|-new$/.test(view);   // a form's code reaches its fields by id as it is drawn
    if (background && direct) return;   // (a form opened while this waited: never over it)
    const seq = ++drawSeq;
    const root = direct ? shell : document.createElement('div');
    const title = document.getElementById('limsWinTitle');
    const mod = MODULES.find(m => m.key === S.view);
    title.textContent = mod ? ('LIMS · ' + tt('lims.' + mod.key, mod.label)) : 'LIMS';

    try {
      switch (S.view) {
        case 'hub':         return await renderHub(root);
        case 'dashboard':   return await renderDashboard(root);
        case 'samples':     return await renderSamples(root);
        case 'sample':      return await renderSampleDetail(root);
        case 'sample-new':  return await renderSampleForm(root);
        case 'sample-form': return await renderSampleForm(root);
        case 'tests':           return await renderTests(root);
        case 'test':            return await renderTestDetail(root);
        case 'test-form':       return await renderTestForm(root);
        case 'profiles':        return await renderTestProfiles(root);
        case 'profile':         return await renderTestProfileDetail(root);
        case 'profile-form':    return await renderTestProfileForm(root);
        case 'worksheets':      return await renderWorksheets(root);
        case 'worksheet':       return await renderWorksheetDetail(root);
        case 'results':         return await renderResults(root);
        case 'instruments':     return await renderInstruments(root);
        case 'instrument':      return await renderInstrumentDetail(root);
        case 'instrument-form': return await renderInstrumentForm(root);
        case 'calibration-form': return await renderCalibrationForm(root);
        case 'inventory':       return await renderInventory(root);
        case 'inventory-form':  return await renderInventoryForm(root);
        case 'qc':              return await renderQC(root);
        case 'qc-chart':        return await renderQCChart(root);
        case 'ncs':             return await renderNcs(root);
        case 'nc':              return await renderNcDetail(root);
        case 'nc-form':         return await renderNcForm(root);
        case 'personnel':       return await renderPersonnel(root);
        case 'person':          return await renderPersonDetail(root);
        case 'documents':       return await renderDocuments(root);
        case 'document':        return await renderDocumentDetail(root);
        case 'document-form':   return await renderDocumentForm(root);
        case 'reports':         return await renderReports(root);
        case 'clients':         return await renderClients(root);
        case 'client':          return await renderClientDetail(root);
        case 'client-form':     return await renderClientForm(root);
        case 'person-form':     return await renderPersonForm(root);
        case 'admin':       return await renderAdmin(root);
        case 'setaside':    return await renderSetAside(root);
        default: S.view = 'hub'; return await draw(at, background);
      }
    } catch (err) {
      root.innerHTML = `<div class="lims-empty">❌ ${esc(err.message)}</div>`;
      console.error(err);
    } finally {
      if (direct) { painted = null; afterDraw(shell); }
      else if (view === S.view && seq === drawSeq) paint(shell, root, box, background);   // (moved on, or timed out and overtaken: the newer draw shows)
      if (!background && at != null) box.scrollTop = at;
      if (view === S.view && seq === drawSeq) settle(shell, background);
    }
  }

  /* ---------- HUB ---------- */
  async function renderHub(root) {
    const [samples, results, instruments, ncs, calibrations] = await Promise.all([DB.all('samples'), DB.all('results'), DB.all('instruments'), DB.all('ncs'), DB.all('calibrations')]);
    // What each tile counts is what its label says (I4): open samples; results waiting for review (the list it opens); instruments in
    // use whose calibration is overdue, failed, due within 14 days or has no date (retired and paused ones aren't in use); NCs not closed.
    const active = samples.filter(s => ['received','in-progress','under-review'].includes(s.status)).length;
    const pending = results.filter(r => r.status === 'pending-review').length;
    const overdueCals = instruments.filter(i => i && ['overdue','failed','soon','missing'].includes(limsInstrumentState(i, calibrations).state)).length;
    const openNCs = ncs.filter(n => n && n.status !== 'closed').length;
    const unsaved = setAsideCount();

    // (the greeting is the screen's heading, J2: an h2 that looks as the greeting did; the window's h2 rule is undone inline)
    root.innerHTML = `
      <div class="lims-hub-header">
        <div class="lims-hub-welcome">
          <h2 class="lims-hub-hello" style="margin:0;font-size:19px;color:inherit;">${esc(tt('lims.welcome','Welcome back'))}, ${esc((S.currentUser&&S.currentUser.name)||tt('lims.analyst','Analyst'))} 👋</h2>
          <div class="lims-hub-sub">${esc(limsLab().hubLine)}</div>
        </div>
        <div class="lims-hub-clock" id="limsClock">${fmtClock(new Date())}</div>
      </div>
      ${unsaved ? `<div class="lims-card" role="button" tabindex="0" style="border-left:4px solid var(--warn-ink,#9A6400);cursor:pointer;"${go('setaside')}><strong>${esc(unsaved === 1 ? tt('lims.unsavedOne', '1 change not saved.') : tt('lims.unsavedN', '{n} changes not saved.').replace('{n}', unsaved))}</strong> The server refused ${unsaved === 1 ? 'it' : 'them'}: ${unsaved === 1 ? 'it is' : 'they are'} kept on this phone only. Open the list to send ${unsaved === 1 ? 'it' : 'them'} again or let ${unsaved === 1 ? 'it' : 'them'} go.</div>` : ''}

      <div class="lims-kpis">
        <div class="lims-kpi"${go('samples', { filter: 'active' })}><div class="v">${active}</div><div class="l">${esc(tt('lims.activeSamples','Active samples'))}</div></div>
        <div class="lims-kpi"${go('results', { filter: 'pending-review' })}><div class="v">${pending}</div><div class="l">${esc(tt('lims.pendingReview','Pending review'))}</div></div>
        <div class="lims-kpi"${go('instruments', { filter: 'cal-due' })}><div class="v">${overdueCals}</div><div class="l">${esc(tt('lims.calOverdue','Cal overdue or due'))}</div></div>
        <div class="lims-kpi"${go('ncs')}><div class="v">${openNCs}</div><div class="l">${esc(tt('lims.openNCs','Open NCs / CAPAs'))}</div></div>
      </div>

      <div class="lims-apps">
        ${MODULES.map(m => `
          <div class="lims-app" style="--g:${m.g};--c:${m.g.split(',')[1].trim().split(' ')[0]}"${go(m.key)}>
            <div class="ribbon"></div>
            <div class="appicon">${m.icon}</div>
            <div class="appname">${esc(tt('lims.'+m.key, m.label))}</div>
            <div class="appsub">${esc(tt('lims.sub.' + m.key, m.sub))}</div>
          </div>
        `).join('')}
      </div>
    `;
    limsClockStart();
  }
  // The hub's clock (I4): it ticks while the LIMS window is open on the hub, and stops itself when the window is closed or another
  // view is on screen. Drawing the hub starts it again.
  function limsClockStart() {
    if (window._limsClockTimer) clearInterval(window._limsClockTimer);
    window._limsClockTimer = setInterval(function () {
      const el = document.getElementById('limsClock'), win = document.getElementById('window-lims');
      if (!win || !win.classList.contains('active') || S.view !== 'hub') { clearInterval(window._limsClockTimer); window._limsClockTimer = 0; return; }
      if (el) el.textContent = fmtClock(new Date());
    }, 1000);
  }

  /* ---------- DASHBOARD ---------- */
  // A name put into a translated text: as it is (a "$" in it is not a replacement pattern)
  const asIs = (v) => () => String(v == null ? '' : v);
  // "1 test", "2 tests" (J7: it said "1 tests" in places)
  const nTests = (n) => n === 1 ? tt('lims.oneTest', '1 test') : tt('lims.nTests', '{n} tests').replace('{n}', n);
  async function renderDashboard(root) {
    const [samples, results, instruments, inventory, ncs, tests] = await Promise.all([
      DB.all('samples'), DB.all('results'), DB.all('instruments'), DB.all('inventory'), DB.all('ncs'), DB.all('tests')
    ]);
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));

    const now = new Date(), calibrations = await DB.all('calibrations');
    const active = samples.filter(s => ['received','in-progress','under-review'].includes(s.status));
    const authorised = samples.filter(s => s.status === 'authorised' || s.status === 'released').length;
    const todayReceived = samples.filter(s => daysFromNow(s.received) === 0).length;
    const avgTat = (function(){
      const done = samples.filter(s => s.status === 'released' && s.custody);
      if (!done.length) return '—';
      const tats = done.map(s => {
        const rec = s.custody.find(c => c.event === 'Received at lab' || c.event === 'Received');
        const rel = s.custody.find(c => c.event === 'COA Released');
        if (!rec || !rel) return null;
        return daysBetween(rec.ts, rel.ts);
      }).filter(x => x !== null);
      return tats.length ? (tats.reduce((a,b)=>a+b,0)/tats.length).toFixed(1) + ' d' : '—';
    })();

    // Every count is what its label says (I4, F5): instruments by their calibration state (limsInstrumentState: a retired or paused one
    // isn't in use, a missing date is a warning), reagents by limsDue (no expiry date: a warning), NCs not closed, and out-of-spec the
    // results that stand (one changed or rejected since doesn't count, nor a rejected sample's).
    const inst = instruments.filter(Boolean).map(i => ({ i, st: limsInstrumentState(i, calibrations) }));
    const calOverdue = inst.filter(x => x.st.state === 'overdue' || x.st.state === 'failed');
    const calDue14 = inst.filter(x => x.st.state === 'soon' || x.st.state === 'missing');
    const inv = inventory.filter(Boolean).map(i => ({ i, due: limsDue(dateOf(i.expiry), 30) }));
    const invExpired = inv.filter(x => x.due.state === 'overdue');
    const invExpSoon = inv.filter(x => x.due.state === 'soon' || x.due.state === 'missing');
    const invLow = inventory.filter(i => i && limNum(i.qty) != null && limNum(i.min) != null && limNum(i.qty) < limNum(i.min));
    const ncsOpen = ncs.filter(n => n && n.status !== 'closed');
    const sampleById = Object.fromEntries(samples.map(s => [s.id, s]));
    const standing = {};
    results.forEach(r => { if (r && r.status !== 'rejected') { const k = r.sampleId + '\u0001' + r.testId; if (!standing[k]) standing[k] = currentResult(results, r.sampleId, r.testId); } });
    const failFlags = Object.keys(standing).map(k => standing[k]).filter(r => r && !(sampleById[r.sampleId] && sampleById[r.sampleId].status === 'rejected') && flagOf(r, testMap[r.testId]) === 'fail').length;
    const ncTitle = (n) => [n.no, n.title || [n.type, n.ref].filter(Boolean).join(' — ')].filter(Boolean).join(': ') || String(n.id);

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.dashboard', 'Dashboard'),view:'dashboard'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(tt('lims.dashboard', 'Dashboard'))}</h2></div>
      <div class="lims-kpis">
        <div class="lims-kpi"><div class="v">${active.length}</div><div class="l">${esc(tt('lims.activeSamples', 'Active samples'))}</div></div>
        <div class="lims-kpi"><div class="v">${todayReceived}</div><div class="l">${esc(tt('lims.receivedToday', 'Received today'))}</div></div>
        <div class="lims-kpi"><div class="v">${authorised}</div><div class="l">${esc(tt('lims.authorisedReleased', 'Authorised / Released'))}</div></div>
        <div class="lims-kpi"><div class="v">${avgTat}</div><div class="l">${esc(tt('lims.avgTat', 'Avg TAT (released)'))}</div></div>
        <div class="lims-kpi"><div class="v" style="color:#e53935;">${calOverdue.length}</div><div class="l">${esc(tt('lims.calOverdueFailed', 'Cal overdue or failed'))}</div></div>
        <div class="lims-kpi"><div class="v" style="color:var(--warn-ink,#9A6400);">${calDue14.length}</div><div class="l">${esc(tt('lims.calDueSoon', 'Cal due ≤14d or no date'))}</div></div>
        <div class="lims-kpi"><div class="v" style="color:#e53935;">${invExpired.length}</div><div class="l">${esc(tt('lims.reagentsExpired', 'Reagents expired'))}</div></div>
        <div class="lims-kpi"><div class="v" style="color:var(--warn-ink,#9A6400);">${invExpSoon.length}</div><div class="l">${esc(tt('lims.expireSoon', 'Expire ≤30d or no date'))}</div></div>
        <div class="lims-kpi"><div class="v">${invLow.length}</div><div class="l">${esc(tt('lims.lowStock', 'Low stock'))}</div></div>
        <div class="lims-kpi"><div class="v">${ncsOpen.length}</div><div class="l">${esc(tt('lims.openNCsShort', 'Open NCs'))}</div></div>
        <div class="lims-kpi"><div class="v">${failFlags}</div><div class="l">${esc(tt('lims.outOfSpec', 'Out-of-spec results'))}</div></div>
      </div>

      <div class="lims-dashgrid">
        <div class="lims-dashcard">
          <div class="lims-section-title">${esc(tt('lims.workflowBoard', 'Sample Workflow Board'))}</div>
          <div class="lims-kanban">
            ${['received','in-progress','under-review','authorised','released'].map(st => `
              <div class="lims-kcol">
                <div class="lims-kcol-head">${esc(statusWord(st))} <span>(${samples.filter(s=>s.status===st).length})</span></div>
                ${samples.filter(s=>s.status===st).slice(0,5).map(s => `
                  <div class="lims-kcard"${go('sample', { id: s.id })}>
                    <div class="kcard-title">${esc(s.barcode)}</div>
                    <div class="kcard-sub">${esc(s.description)}</div>
                    <div class="kcard-meta">${chip(statusWord(s.priority||'normal'),'neutral')} · ${esc(nTests((s.tests||[]).length))}</div>
                  </div>
                `).join('') || '<div class="kcard-empty">—</div>'}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lims-dashcard">
          <div class="lims-section-title">${esc(tt('lims.alerts', 'Alerts'))}</div>
          <ul class="lims-alerts">
            ${calOverdue.map(x => `<li class="alert-fail">⚠️ <strong>${x.st.state === 'failed' ? 'Failed its last calibration' : 'Cal overdue'}:</strong> ${esc(x.i.name)}${x.st.state === 'overdue' && x.st.days != null ? ' (by ' + Math.abs(x.st.days) + 'd)' : ''} <a href="#"${go('instrument', { id: x.i.id })}>open</a></li>`).join('')}
            ${calDue14.map(x => `<li class="alert-warn">🔔 <strong>${x.st.state === 'missing' ? 'No calibration date' : 'Cal due ' + x.st.days + 'd'}:</strong> ${esc(x.i.name)} <a href="#"${go('instrument', { id: x.i.id })}>open</a></li>`).join('')}
            ${invExpired.map(x => `<li class="alert-fail">🛑 <strong>Reagent expired:</strong> ${esc(x.i.name)} (lot ${esc(x.i.lot)}) <a href="#"${go('inventory')}>open</a></li>`).join('')}
            ${invExpSoon.map(x => `<li class="alert-warn">⏳ <strong>${x.due.state === 'missing' ? 'No expiry date' : 'Expiring in ' + x.due.days + 'd'}:</strong> ${esc(x.i.name)} (lot ${esc(x.i.lot)})</li>`).join('')}
            ${ncsOpen.map(n => `<li class="alert-warn">📌 <strong>${n.status === 'action' ? 'NC, action under way' : 'Open NC'}:</strong> ${esc(ncTitle(n))} <a href="#"${go('nc', { id: n.id })}>open</a></li>`).join('')}
            ${(calOverdue.length+calDue14.length+invExpired.length+invExpSoon.length+ncsOpen.length===0) ? '<li class="alert-ok">✅ ' + esc(tt('lims.allClear', 'All clear — no active alerts.')) + '</li>':''}
          </ul>
        </div>
      </div>
    `;
  }

  /* ---------- SAMPLES ---------- */
  async function renderSamples(root) {
    const samples = await DB.all('samples');
    const clients = await DB.all('clients');
    const clientMap = Object.fromEntries(clients.map(c=>[c.id,c.name]));
    const filter = S.params.filter;
    let list = samples.slice();
    if (filter === 'active') list = list.filter(s=>['received','in-progress','under-review'].includes(s.status));

    // The search (H8) is one for both views: the board's columns and the list show what it finds (barcode, client, description,
    // sampling point, matrix, status). A column of the board shows LIST_PAGE cards, then a link to the list, which pages.
    list = listFind('samples', list, s => [s.barcode, clientMap[s.clientId], s.description, s.point, s.location, s.matrix, statusWord(s.status), statusWordEn(s.status)].join(' '));
    const byStatus = (st) => list.filter(s => st === 'released' ? (s.status === 'released' || s.status === 'reported') : s.status === st);
    const view = S.params.view || 'kanban';
    const page = view === 'list' ? listPage('samples', list) : null;
    const toList = go('samples', { view: 'list', filter: filter || '' });

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.samples', 'Samples'),view:'samples'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(tt('lims.samples', 'Samples'))} <span class="lims-count">${list.length}</span></h2>
        ${listSearch('samples', tt('lims.searchSamples', 'Search barcode, client, description, point or status'))}
        <div style="flex:1"></div>
        <div class="lims-viewtoggle">
          <button class="lims-btn ${view==='kanban'?'primary':''}" aria-pressed="${view==='kanban'?'true':'false'}"${go('samples', { view: 'kanban', filter: filter || '' })}>⊞ ${esc(tt('lims.kanban', 'Kanban'))}</button>
          <button class="lims-btn ${view==='list'?'primary':''}" aria-pressed="${view==='list'?'true':'false'}"${toList}>☰ ${esc(tt('lims.list', 'List'))}</button>
        </div>
        ${limsCanAddResult() ? `<button class="lims-btn primary"${go('sample-new')}>+ ${esc(tt('lims.addSample', 'New sample'))}</button>` : ''}
      </div>

      ${view === 'kanban' ? `
        ${listQuery('samples') && !list.length ? listNone('samples', 0, '') : ''}
        <div class="lims-kanban">
          ${['received','in-progress','under-review','authorised','released','rejected'].map(st => `
            <div class="lims-kcol">
              <div class="lims-kcol-head">${esc(statusWord(st))} <span>(${byStatus(st).length})</span></div>
              ${byStatus(st).slice(0, LIST_PAGE).map(s => `
                <div class="lims-kcard"${go('sample', { id: s.id })}>
                  <div class="kcard-title">${esc(s.barcode)} ${s.priority==='urgent'?'🔥':(s.priority==='high'?'⚡':'')}</div>
                  <div class="kcard-sub">${esc(s.description)}</div>
                  <div class="kcard-meta"><span style="color:#6b7684;">${esc(cut(clientMap[s.clientId]||'—', 28))}</span></div>
                  <div class="kcard-meta">${esc(nTests((s.tests||[]).length))} · ${esc(tt('lims.receivedOn', 'Received {date}').replace('{date}', fmtDate(s.received)))}</div>
                </div>
              `).join('') || `<div class="kcard-empty">${esc(tt('lims.noSamples', 'No samples'))}</div>`}
              ${byStatus(st).length > LIST_PAGE ? `<a href="#" class="kcard-more" style="display:block;text-align:center;font-size:12px;padding:8px 0;"${toList}>${esc(tt('lims.moreUseList', '{n} more: use the list').replace('{n}', byStatus(st).length - LIST_PAGE))}</a>` : ''}
            </div>
          `).join('')}
        </div>
      ` : `
        <table class="lims-table">
          <thead><tr><th>${esc(tt('lims.barcode', 'Barcode'))}</th><th>${esc(tt('lims.client', 'Client'))}</th><th>${esc(tt('lims.description', 'Description'))}</th><th>${esc(tt('lims.matrix', 'Matrix'))}</th><th>${esc(tt('lims.received', 'Received'))}</th><th>${esc(tt('lims.tests', 'Tests'))}</th><th>${esc(tt('lims.priority', 'Priority'))}</th><th>${esc(tt('lims.status', 'Status'))}</th></tr></thead>
          <tbody>
            ${page.rows.map(s => `
              <tr${go('sample', { id: s.id })}>
                <td><strong>${esc(s.barcode)}</strong></td>
                <td>${esc(clientMap[s.clientId]||'—')}</td>
                <td>${esc(s.description)}</td>
                <td>${esc(s.matrix)}</td>
                <td>${fmtDate(s.received)}</td>
                <td>${(s.tests||[]).length}</td>
                <td>${chip(statusWord(s.priority||'normal'), s.priority==='urgent'?'fail':(s.priority==='high'?'warn':'neutral'))}</td>
                <td>${chip(statusWord(s.status), statusChipClass(s.status))}</td>
              </tr>
            `).join('') || listNone('samples', 8, esc(tt('lims.noSamples', 'No samples')))}
          </tbody>
        </table>
        ${page.more}
      `}
    `;
  }

  function statusChipClass(st) {
    return { received:'received','in-progress':'in-progress','under-review':'review',authorised:'authorised',released:'released',reported:'released',rejected:'fail',failed:'failed',expired:'expired',ok:'ok',warn:'warn' }[st] || 'neutral';
  }

  async function renderSampleDetail(root) {
    const s = await DB.get('samples', S.params.id);
    if (!s) { root.innerHTML = `<div class="lims-empty">Sample not found</div>`; return; }
    const clients = await DB.all('clients');
    const tests = await DB.all('tests');
    const results = (await DB.all('results')).filter(r=>r.sampleId===s.id);
    const users = await DB.all('users');
    const client = clients.find(c=>c.id===s.clientId);
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const owner = limsCanSignOff(), open = owner && !limsSampleClosed(s) && s.status !== 'rejected';
    const bctx = { owner, canAdd: limsCanAddResult(), me: S.currentUser ? S.currentUser.id : null };

    const testRows = s.tests.map(tid => {
      const t = testMap[tid];
      const r = currentResult(results, s.id, tid);
      const old = r || results.find(x=>x.testId===tid);   // only a rejected one
      const i = resInfo(old, t);
      const gone = !t ? ` <span style="color:var(--muted);font-size:12px;">(${esc(tt('lims.notInCatalogue', 'no longer in the catalogue'))})</span>${!old && limsCanSignOff() && !limsSampleClosed(s) ? ` <button class="lims-btn ghost"${act('limsSampleDropTest', s.id, tid)}>${esc(tt('lims.remove', 'Remove'))}</button>` : ''}` : '';
      const flagTxt = r ? flagChip(r, t) : chip(tt('lims.pending', 'Pending'),'neutral');
      const statusTxt = r ? chip(statusWord(r.status), r.status==='authorised'?'authorised':(r.status==='pending-review'||r.status==='reviewed'?'review':'in-progress')) : (old ? chip(tt('lims.rejectedEnterAgain', 'Rejected: enter again'),'fail') + (bctx.canAdd ? ` <button class="lims-btn ghost"${act('limsResultRaiseNc', old.id)}>${esc(tt('lims.raiseNc', 'Raise a nonconformance'))}</button>` : '') : chip(tt('lims.awaiting', 'Awaiting'),'neutral'));
      return `<tr>
        <td><strong>${esc(i.code)}</strong> ${esc(i.name)}${gone}</td>
        <td>${esc(resText(r)||'—')} ${esc(i.unit)}</td>
        <td>${esc((r ? isChoiceResult(r) : isChoiceTest(t)) ? specOf(i, true) : specText(i.min, i.max))}</td>
        <td>${flagTxt}</td>
        <td>${statusTxt}${notesHtml(r)}</td>
        <td>${r?esc(userMap[r.analyst]||''):''}</td>
      </tr>`;
    }).join('');
    const authorisedNow = s.tests.map(tid => currentResult(results, s.id, tid)).filter(r => r && r.status === 'authorised');
    const reopening = !!S.params.reopen && owner && limsSampleClosed(s);

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.samples', 'Samples'),view:'samples'},{label:s.barcode,view:'sample',params:{id:s.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(s.barcode)}</h2>
        <span class="lims-badge-row">${chip(statusWord(s.status),statusChipClass(s.status))} ${chip(statusWord(s.priority||'normal'), s.priority==='urgent'?'fail':'neutral')}</span>
        <div style="flex:1"></div>
        ${owner ? `<button class="lims-btn"${act('limsSampleAddCustody', s.id)}>+ ${esc(tt('lims.custodyEvent', 'Custody event'))}</button>
        ${open ? `<button class="lims-btn"${go('sample-form', { id: s.id })}>✎ ${esc(tt('lims.correct', 'Correct'))}</button>
        <button class="lims-btn"${act('limsSampleReject', s.id)}>✕ ${esc(tt('lims.rejectSample', 'Reject sample'))}</button>
        <button class="lims-btn"${act('limsSampleAdvance', s.id)}>⏩ ${esc(tt('lims.moveOn', 'Move on'))}</button>` : ''}
        ${limsSampleClosed(s) && !reopening ? `<button class="lims-btn"${go('sample', { id: s.id, reopen: 1 })}>↩ ${esc(tt('lims.reopen', 'Reopen'))}</button>` : ''}` : ''}
        ${certButtons(s, owner)}
      </div>
      ${reopening ? `<div class="lims-card" style="border:2px solid var(--warn-ink,#9A6400);">
        <div class="lims-section-title">${esc(tt('lims.reopenX', 'Reopen {x}').replace('{x}', asIs(s.barcode)))}</div>
        <p style="font-size:13px;color:var(--muted);margin:0 0 8px;">The sample goes back to "in progress"${s.coa && s.coa.no ? ', and certificate ' + esc(s.coa.no) + ' no longer stands: the next release issues an amended one' : ''}. Tick the results that need changing: they go back to "entered". The others stay authorised.</p>
        ${authorisedNow.map(r => { const i = resInfo(r, testMap[r.testId]); return `<label class="lims-check"><input type="checkbox" class="ro-res" value="${esc(r.id)}"> <strong>${esc(i.code)}</strong> ${esc(i.name)}: ${esc(resText(r))} ${esc(i.unit)}</label>`; }).join('') || `<p style="font-size:13px;">${esc(tt('lims.noAuthorisedResults', 'No authorised results.'))}</p>`}
        <div class="lims-field lims-field-wide" style="margin-top:8px;"><label>${esc(tt('lims.reason', 'Reason'))}</label><input id="ro_reason" maxlength="300" placeholder="e.g. The customer queried the iron result"></div>
        <div style="display:flex;gap:8px;margin-top:8px;"><button class="lims-btn primary"${act('limsSampleReopenDo', s.id)}>↩ ${esc(tt('lims.reopen', 'Reopen'))}</button><button class="lims-btn"${act('limsBack')}>${esc(tt('lims.cancel', 'Cancel'))}</button></div>
      </div>` : ''}
      ${s.status === 'rejected' ? `<div class="lims-card" style="border-left:4px solid #dc2626;"><strong>${esc(statusWord('rejected'))}</strong>${s.rejectReason ? ': ' + esc(s.rejectReason) : ''} <span style="color:var(--muted);font-size:12px;">${fmtDT(s.rejectedAt)}</span></div>` : ''}

      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.sampleDetails', 'Sample details'))}</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>${esc(tt('lims.client', 'Client'))}</label><div>${esc(client?client.name:'—')}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.description', 'Description'))}</label><div>${esc(s.description)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.matrix', 'Matrix'))}</label><div>${esc(s.matrix)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.sampledAt', 'Sampled at'))}</label><div>${fmtDT(s.sampledAt)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.sampledBy', 'Sampled by'))}</label><div>${esc(userMap[s.sampledBy]||s.sampledBy||'—')}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.receivedAtLab', 'Received at lab'))}</label><div>${fmtDT(s.received)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.tempOnReceipt', 'Temperature on receipt'))}</label><div>${s.temp!=null?esc(s.temp)+' °C':'—'}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.storage', 'Storage'))}</label><div>${esc(s.storage||'—')}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.assessedAgainst', 'Assessed against'))}</label><div>${esc(assessWord(s))}</div></div>
              <div class="lims-field lims-field-wide"><label>${esc(tt('lims.conditionOnReceipt', 'Condition on receipt'))}</label><div>${esc(receiptText(s) || 'Not recorded')}</div></div>
              <div class="lims-field lims-field-wide"><label>${esc(tt('lims.notes', 'Notes'))}</label><div>${esc(s.notes||'—')}</div></div>
            </div>
          </div>

          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.testsRequested', 'Tests requested ({n})').replace('{n}', s.tests.length))}</div>
            <table class="lims-table compact">
              <thead><tr><th>${esc(tt('lims.test', 'Test'))}</th><th>${esc(tt('lims.result', 'Result'))}</th><th>${esc(tt('lims.spec', 'Spec'))}</th><th>${esc(tt('lims.flag', 'Flag'))}</th><th>${esc(tt('lims.status', 'Status'))}</th><th>${esc(tt('lims.analyst', 'Analyst'))}</th></tr></thead>
              <tbody>${testRows || `<tr><td colspan="6">${esc(tt('lims.noTests', 'No tests'))}</td></tr>`}</tbody>
            </table>
            <div style="margin-top:10px;">
              ${batchBar(s, results, bctx)}
              <button class="lims-btn"${go('results', { sampleId: s.id })}>${esc(tt('lims.openResultEntry', 'Open result entry'))} →</button>
              ${open ? `<span style="display:inline-flex;gap:6px;margin-left:8px;flex-wrap:wrap;"><select id="f_addtest" aria-label="${esc(tt('lims.testToAdd', 'Test to add'))}" style="width:auto;max-width:240px;"><option value="">+ ${esc(tt('lims.addATest', 'Add a test…'))}</option>${tests.filter(t => !s.tests.includes(t.id) && t.retired !== true).sort((a, b) => String(a.code || '').localeCompare(String(b.code || ''))).map(t => `<option value="${esc(t.id)}">${esc(t.code)} ${esc(t.name)}</option>`).join('')}</select><button class="lims-btn"${act('limsSampleAddTest', s.id)}>${esc(tt('lims.add', 'Add'))}</button></span>` : ''}
            </div>
          </div>
          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.history', 'History'))}</div>
            <div id="limsHist" style="font-size:13px;color:var(--muted);">${esc(tt('lims.loading', 'Loading…'))}</div>
          </div>
        </div>

        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.chainOfCustody', 'Chain of custody'))}</div>
            <div class="lims-timeline">
              ${(s.custody||[]).map(c => `
                <div class="tl-event">
                  <div class="tl-dot"></div>
                  <div class="tl-body">
                    <div class="tl-title">${esc(c.event)}</div>
                    <div class="tl-meta">${fmtDT(c.ts)} · ${esc(userMap[c.by]||c.by||'—')}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.qrBarcode', 'QR / Barcode'))}</div>
            <div class="lims-sticker">
              <div class="sticker-barcode">${esc(s.barcode)}</div>
              <div class="sticker-qr-real">${realQR(s.id, 'sample', 140)}</div>
              <div class="sticker-client">${esc(client?client.name:'')}</div>
              <div class="sticker-desc">${esc(cut(s.description, 40))}</div>
              <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:4px;">
                <button class="lims-btn"${act('limsQrPrint', 'sample', s.id, s.barcode, s.description)}>🖨 ${esc(tt('lims.sticker', 'Sticker'))}</button>
                <button class="lims-btn ghost"${act('limsQrBuilder', 'sample', s.id)}>⬛ ${esc(tt('lims.qrBuilder', 'QR Builder'))}</button>
              </div>
              <div style="font-size:10px;color:#6b7684;margin-top:6px;word-break:break-all;">${esc(qrURL('sample', s.id))}</div>
            </div>
          </div>
        </div>
      </div>
    `;
    loadHistory([s.id].concat(results.map(r => r.id)));
  }

  // What the server recorded for a record and its parts (sample: its results too), newest first
  // (the page is built aside and put on the screen after: its History box is filled once it is there)
  function loadHistory(ids) {
    let n = 0;
    const tryLoad = () => {
      if (document.getElementById('limsHist')) { try { if (window.limsLoadHistory) window.limsLoadHistory(ids, 'limsHist'); } catch (_) {} }
      else if (++n < 50) setTimeout(tryLoad, 100);
    };
    setTimeout(tryLoad, 0);
  }
  // What a sample's results are held against (A6): drinking-water limits for drinking water and boreholes unless said otherwise,
  // else none (the results are reported, not judged)
  function assessOf(s) {
    if (s && (s.assess === 'limits' || s.assess === 'none')) return s.assess;
    return /drinking|ground|bore/i.test(String((s && s.matrix) || '')) ? 'limits' : 'none';
  }
  const assessWord = (s) => assessOf(s) === 'limits' ? 'Drinking-water limits (SANS 241)' : 'None: the results are reported only';
  // The condition on receipt, in words (C3)
  function receiptText(s) {
    const r = s && s.receipt;
    if (!r || typeof r !== 'object') return '';
    const yn = (v, yes, no) => v === 'yes' ? yes : v === 'no' ? no : '';
    let out = [yn(r.container, 'suitable container', 'unsuitable container'), yn(r.preserved, 'preserved as required', 'not preserved as required'),
      yn(r.sealed, 'seal intact', 'seal broken or missing')].filter(Boolean).join(', ');
    if (out) out = out.charAt(0).toUpperCase() + out.slice(1);
    if (r.deviation) out += (out ? '. ' : '') + 'Deviation: ' + r.deviation + (r.clientTold === 'yes' ? ' (customer told)' : r.clientTold === 'no' ? ' (customer not told)' : '');
    return out;
  }
  function certButtons(s, owner) {
    if (s.status === 'released' || s.status === 'reported') return `<button class="lims-btn primary"${act('limsCertReprint', s.id)}>📄 ${esc(tt('lims.certificate', 'Certificate'))}</button>`;
    if (s.status === 'rejected') return '';
    const preview = `<button class="lims-btn"${act('limsCertPreview', s.id)}>👁 ${esc(tt('lims.previewCertificate', 'Preview certificate'))}</button>`;
    return s.status === 'authorised' && owner ? preview + ` <button class="lims-btn primary"${act('limsCertIssue', s.id)}>📄 ${esc(tt('lims.issueRelease', 'Issue and release'))}</button>` : preview;
  }

  // Real QR via qr-app.js helpers (falls back to decorative stub if not loaded)
  function realQR(id, kind, size) {
    const sz = size || 140;
    if (typeof window.qrMakeSVG === 'function' && typeof window.qrBuildAssetURL === 'function') {
      const url = window.qrBuildAssetURL(kind, id);
      return window.qrMakeSVG(url, 'M', 2, '#111', '#fff', sz);
    }
    // Fallback: decorative
    return `<svg viewBox="0 0 80 80" width="${sz}" height="${sz}">${qrStub(id)}</svg>`;
  }

  function qrURL(kind, id) {
    if (typeof window.qrBuildAssetURL === 'function') return window.qrBuildAssetURL(kind, id);
    return `${location.origin}${location.pathname}#lims/${kind}/${id}`;
  }

  // Print a single sticker (70mm × 50mm) via a popup window
  window.limsQrPrint = function(kind, id, label, sublabel) {
    const url = qrURL(kind, id);
    const qrSVG = (typeof window.qrMakeSVG === 'function')
      ? window.qrMakeSVG(url, 'M', 2, '#111', '#fff', 280)
      : `<svg viewBox="0 0 80 80" width="280" height="280">${qrStub(id)}</svg>`;
    const w = window.open('', '_blank', 'width=420,height=340');
    if (!w) { toast('Pop-up blocked — please allow pop-ups to print', 'warn'); return; }
    // (escaped, not dropped: "<0.001" stays as it is; the lab's own name, never another lab's)
    const safeLabel = esc(label == null ? '' : label), safeSub = esc(sublabel == null ? '' : sublabel), labName = esc(limsLab().name || '');
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>QR Sticker</title>
<style>
  @page { size: 70mm 50mm; margin: 0; }
  body { margin:0; font-family: Arial, sans-serif; }
  .sticker { width:70mm; height:50mm; padding:3mm; box-sizing:border-box; display:grid; grid-template-columns: 38mm 1fr; gap:3mm; align-items:center; }
  .sticker .qr { width:38mm; height:38mm; }
  .sticker .qr svg { width:100%; height:100%; display:block; }
  .sticker .meta { font-size:9pt; }
  .sticker .meta .lbl { font-weight:700; font-size:11pt; margin-bottom:2mm; word-break:break-all; }
  .sticker .meta .sub { color:#333; font-size:8pt; line-height:1.2; max-height:16mm; overflow:hidden; }
  .sticker .meta .url { color:#666; font-size:6pt; margin-top:2mm; word-break:break-all; }
  .sticker .meta .lab { color:#1B77A0; font-size:7pt; letter-spacing:0.5px; margin-top:1mm; }
</style></head><body>
<div class="sticker">
  <div class="qr">${qrSVG}</div>
  <div class="meta">
    <div class="lbl">${safeLabel}</div>
    <div class="sub">${safeSub}</div>
    ${labName ? `<div class="lab">${labName}</div>` : ''}
    <div class="url">${esc(url)}</div>
  </div>
</div>
<script>window.onload = function(){ setTimeout(function(){ window.print(); }, 200); };<\/script>
</body></html>`);
    w.document.close();
  };

  // Open the QR Builder app pre-filled with this asset
  window.limsQrBuilder = function(kind, id) {
    if (typeof openWindow === 'function') openWindow('qr');
    setTimeout(() => { if (typeof window.qrOpen === 'function') window.qrOpen('lims-' + kind, id); }, 150);
  };

  // Simple decorative "QR" grid (fallback only)
  function qrStub(seed) {
    let h = 0; for (let i=0;i<seed.length;i++) h = (h*31 + seed.charCodeAt(i)) >>> 0;
    const rand = () => { h = (h*1103515245 + 12345) >>> 0; return h; };
    let out = '';
    for (let y=0;y<10;y++) for (let x=0;x<10;x++) {
      if (rand()%2===0) out += `<rect x="${x*8}" y="${y*8}" width="8" height="8" fill="#111"/>`;
    }
    // Finder squares
    out += '<rect x="0" y="0" width="24" height="24" fill="#111"/><rect x="4" y="4" width="16" height="16" fill="#fff"/><rect x="8" y="8" width="8" height="8" fill="#111"/>';
    out += '<rect x="56" y="0" width="24" height="24" fill="#111"/><rect x="60" y="4" width="16" height="16" fill="#fff"/><rect x="64" y="8" width="8" height="8" fill="#111"/>';
    out += '<rect x="0" y="56" width="24" height="24" fill="#111"/><rect x="4" y="60" width="16" height="16" fill="#fff"/><rect x="8" y="64" width="8" height="8" fill="#111"/>';
    return out;
  }

  window.limsSampleAddCustody = async function(id) {
    if (limsOwnerOnly('add a custody event')) return;
    const ev = prompt('Custody event (e.g., "Aliquoted", "Sub-sampled", "Transferred to Micro"):');
    if (!ev) return;
    const s = await DB.get('samples', id);
    s.custody = s.custody || [];
    s.custody.push({ ts: nowISO(), event: ev, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('CUSTODY_ADD', 'sample', id, null, { event: ev });
    toast('Custody event added');
    render();
  };

  // On to the next step: received → in progress → under review → authorised. Released is the certificate's (Issue and release).
  window.limsSampleAdvance = async function(id) {
    if (!limsCanSignOff()) { toast('Only an owner can move a sample on', 'warn'); return; }
    if (limsJustMoved()) return;
    const s = await DB.get('samples', id);
    if (!s) { toast('Sample not found', 'warn'); return; }
    const flow = ['received','in-progress','under-review','authorised'];
    const i = flow.indexOf(s.status);
    if (s.status === 'authorised') { toast('Authorised. Issue its certificate to release it (Issue and release).', 'info', 5000); return; }
    if (i < 0) { toast('This sample is ' + statusWordEn(s.status).toLowerCase() + ': it can’t be moved on', 'warn'); return; }
    const next = flow[i+1];
    if (next === 'authorised') {
      const results = await DB.all('results');
      const { missing } = certCheck(s, results, Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t])), await DB.all('worksheets'));
      if (missing.length) { toast('Not authorised yet. No authorised result for: ' + missingText(missing), 'warn', 9000); return; }
      if (!(await limsServerHas(s, results))) return;
    }
    const before = { status: s.status };
    s.status = next;
    const label = { 'in-progress':'Testing started', 'under-review':'Results submitted for review', 'authorised':'Authorised' }[s.status] || s.status;
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: label, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('STATUS_CHANGE','sample',id,before,{status:s.status});
    toast('Now ' + statusWordEn(s.status).toLowerCase());
    render();
  };
  // Is the server up to date with this sample and its results? (it checks them itself: a sample is authorised, and a certificate
  // issued, by what the server has). A lab on this phone only: yes.
  async function limsServerHas(s, results, quiet) {
    if (!(window.HG_AUTH && window.HG_AUTH.configured) || !window.HG_PROFILE) return !(window.HG_AUTH && window.HG_AUTH.configured) || (quiet ? false : (toast('Still checking your account…', 'warn'), false));
    if (navigator.onLine === false || window.__hgOfflineSession) { if (!quiet) toast('This needs a connection: the server checks the results itself.', 'warn', 6000); return false; }
    const keys = ['samples:' + s.id].concat((results || []).filter(r => r.sampleId === s.id).map(r => 'sample_results:' + r.id));
    const waiting = () => { try { const p = window.HG_DB._pendingKeys(); return keys.some(k => p.has(k)); } catch (_) { return false; } };
    if (waiting()) {
      try { if (window.HG_DB._flush) await Promise.race([window.HG_DB._flush(), new Promise(r => setTimeout(r, 8000))]); } catch (_) {}
      if (waiting()) { if (!quiet) toast('This phone still has changes to send for this sample. Wait until they’re sent, then try again.', 'warn', 7000); return false; }
    }
    return true;
  }
  // The sample follows its results (C5): in progress from the first result, under review once every test's result is submitted, and
  // back in progress when one isn't any more. extra: a result about to be saved. An owner's (the server takes a sample's change from
  // an owner only); never an authorised, released or rejected sample's.
  async function limsSampleFollow(sampleId, extra) {
    if (!limsCanSignOff()) return;
    const s = await DB.get('samples', sampleId);
    if (!s || limsSampleClosed(s) || s.status === 'rejected' || s.status === 'reported') return;
    let results = (await DB.all('results')).filter(r => r.sampleId === s.id);
    if (extra) results = results.filter(r => r.id !== extra.id).concat([extra]);
    const asked = [...new Set(s.tests || [])], cur = asked.map(tid => currentResult(results, s.id, tid));
    const submitted = (r) => !!r && ['pending-review','reviewed','authorised'].includes(r.status);
    const next = asked.length && cur.every(submitted) ? 'under-review' : results.length ? 'in-progress' : s.status;
    if (next === s.status) return;
    const event = next === 'under-review' ? 'All results submitted for review' : s.status === 'received' ? 'Testing started' : 'Back in progress: a result needs entering';
    s.status = next; s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event, by: S.currentUser.id });
    await DB.put('samples', s);
  }
  // A test added to a booked sample (C4)
  window.limsSampleAddTest = async function(id) {
    if (limsOwnerOnly('change a sample')) return;
    const pick = document.getElementById('f_addtest'), testId = pick && pick.value;
    if (!testId) { toast('Choose the test to add', 'warn'); return; }
    const s = await DB.get('samples', id), t = await DB.get('tests', testId);
    if (!s || !t || limsSampleClosed(s) || s.status === 'rejected' || (s.tests || []).includes(testId)) { render(); return; }
    if (t.retired === true) { toast((t.code || t.name) + ' is retired: it isn’t added to samples any more', 'warn'); return; }
    const before = { tests: (s.tests || []).slice() };
    s.tests = (s.tests || []).concat([testId]);
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: 'Test added: ' + (t.code || t.name), by: S.currentUser.id });
    if (s.status === 'under-review') s.status = 'in-progress';
    s.changeReason = 'Test added: ' + (t.code || t.name);
    await DB.put('samples', s);
    await DB.audit('UPDATE','sample',id,before,{tests:s.tests});
    toast((t.code || t.name) + ' added to the sample');
    render();
  };
  // A sample that can't be tested (unsuitable, leaking, too old): rejected with the reason (C4)
  window.limsSampleReject = async function(id) {
    if (limsOwnerOnly('reject a sample')) return;
    const s = await DB.get('samples', id);
    if (!s || limsSampleClosed(s) || s.status === 'rejected') { render(); return; }
    const reason = limsAskReason('Reject sample ' + (s.barcode || '') + '? It won’t be tested or reported. Reason (the customer may see it):');
    if (!reason) return;
    const before = { status: s.status };
    s.status = 'rejected'; s.rejectReason = reason; s.rejectedAt = nowISO(); s.rejectedBy = S.currentUser.id; s.changeReason = reason;
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: 'Rejected: ' + reason, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('REJECT','sample',id,before,{status:'rejected',reason});
    toast('Sample rejected');
    render();
  };

  // Something on an authorised or released sample is opened again: the sample goes back too, with who and why. `reopened` is a new
  // time: the server lets an authorised record go back only with one (0024), so a late write from another phone can't. Newer than
  // the one it had, whatever this phone's clock says (laterThan).
  async function limsMoveSampleBack(s, reason) {
    if (!limsSampleClosed(s)) return false;
    const before = { status: s.status };
    s.status = 'in-progress'; s.reopened = laterThan(s.reopened); s.reopenedBy = S.currentUser.id; s.reopenReason = reason;
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: 'Reopened: ' + reason, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('REOPEN','sample',s.id,before,{status:s.status, reason});
    return true;
  }
  function limsAskReason(question) {
    const v = prompt(question);
    if (v == null) return null;
    if (!v.trim()) { toast('Give a reason first', 'warn'); return null; }
    return v.trim().slice(0, 300);
  }
  window.limsSampleReopen = function(id) { limsGo('sample', { id, reopen: 1 }); };
  // Reopen (C4): the results ticked go back to "entered"; the others stay authorised. A certificate given out no longer stands.
  window.limsSampleReopenDo = async function(id) {
    if (limsOwnerOnly('reopen a sample')) return;
    if (limsJustMoved()) return;
    const s = await DB.get('samples', id);
    if (!limsSampleClosed(s)) { toast('This sample is still open', 'warn'); render(); return; }
    const reason = String((document.getElementById('ro_reason') || {}).value || '').trim().slice(0, 300);
    if (!reason) { toast('Give a reason first', 'warn'); return; }
    const ids = [...document.querySelectorAll('.ro-res:checked')].map(cb => cb.value);
    for (const rid of ids) {
      const r = await DB.get('results', rid);
      if (!r || r.status !== 'authorised') continue;
      const before = { status: r.status, authoriser: r.authoriser || null, authorised: r.authorised || null };
      clearSignOff(r);
      r.status = 'entered'; r.reopened = laterThan(r.reopened); r.reopenedBy = S.currentUser.id; r.reopenReason = reason;
      await DB.put('results', r);
      await DB.audit('REOPEN','result',rid,before,{status:'entered',reason});
    }
    await limsMoveSampleBack(s, reason);
    toast('Sample reopened' + (ids.length ? ': ' + ids.length + ' result' + (ids.length === 1 ? '' : 's') + ' to change' : ''));
    recDone('sample', { id: s.id });   // (J5: the page as it is now; Back doesn't bring the reopen card back)
  };
  // A requested test that was deleted from the catalogue before it had a result can't be done any more, and would hold the certificate up for good.
  window.limsSampleDropTest = async function(id, testId) {
    if (limsOwnerOnly('change a sample')) return;
    const s = await DB.get('samples', id);
    if (!s || limsSampleClosed(s) || (await DB.get('tests', testId)) || (await DB.all('results')).some(r => r.sampleId === id && r.testId === testId)) { render(); return; }
    if (!confirm('Remove this test from the sample? It is no longer in the catalogue and has no result.')) return;
    const before = { tests: s.tests };
    s.tests = s.tests.filter(t => t !== testId);
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: 'Test removed from the request: ' + testId, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('UPDATE','sample',id,before,{tests:s.tests});
    toast('Test removed from the sample');
    render();
  };

  window.limsSampleOpenResults = function(id) {
    limsGo('results', { sampleId: id });
  };

  // A new sample's number: the day, the time of day to a tenth of a second, and two random characters (none of I, L, O and U, which
  // read as 1, 0 and V). Two phones give the same number only when they book a sample in within the same tenth of a second and draw
  // the same two characters (1 in 1024). A random number up to 9999 could come out twice on a busy day, and the check on saving sees
  // only the samples on this phone.
  const SAMPLE_NO_CHARS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function newSampleNo(d) {
    d = d || new Date();
    let t = (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) * 10 + Math.floor(d.getMilliseconds() / 100), out = '';
    for (let i = 0; i < 4; i++) { out = SAMPLE_NO_CHARS[t % 32] + out; t = Math.floor(t / 32); }
    for (let i = 0; i < 2; i++) out += SAMPLE_NO_CHARS[Math.floor(Math.random() * 32)];
    return samplePrefix() + '-' + localDay(d).slice(2).replace(/-/g, '') + '-' + out;
  }
  // Three letters of the lab's name (I3: "HAD" was on every lab's stickers): Hadron's HAD; LAB when the name has fewer than three.
  // (Always three: a worksheet's code is cut from a sample number.)
  // Before the profile has loaded (an offline start), the letters this phone last used for this account, so Hadron's samples stay
  // HAD-… and another lab's keep its own.
  const PREFIX_KEY = 'hg-lims-prefix';
  function samplePrefix() {
    const p = window.HG_PROFILE || null, loaded = !!(p && p.organisation_id);
    let who = null; try { who = (p && p.id) || localStorage.getItem('hg-last-uid'); } catch (_) {}
    if (!loaded) {
      try { const k = JSON.parse(localStorage.getItem(PREFIX_KEY) || 'null'); if (k && who && k.uid === who && /^[A-Z]{3}$/.test(k.prefix || '')) return k.prefix; } catch (_) {}
    }
    const lab = limsLab();
    let out = 'LAB';
    if (lab.accredited) out = 'HAD';
    else { const letters = String(lab.name || '').normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase(); if (letters.length >= 3) out = letters.slice(0, 3); }
    if (loaded && who) { try { localStorage.setItem(PREFIX_KEY, JSON.stringify({ uid: who, prefix: out })); } catch (_) {} }
    return out;
  }

  async function renderSampleForm(root) {
    const editId = S.params.id || null;
    const v = editId ? await DB.get('samples', editId) : null;
    if (editId && (!v || limsSampleClosed(v) || v.status === 'rejected')) { root.innerHTML = `<div class="lims-empty">${v ? 'This sample is ' + esc(statusWordEn(v.status).toLowerCase()) + ': it can’t be corrected here.' : 'Sample not found'}</div>`; return; }
    const s = v || {};
    // (an archived client and a retired test aren't booked any more; a correction still shows the client the sample has)
    const clients = (await DB.all('clients')).filter(c => c.archived !== true || c.id === s.clientId).sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    const profiles = await DB.all('profiles');
    const tests = (await DB.all('tests')).filter(t => t.retired !== true);
    const groups = {};
    tests.slice().sort((a, b) => String(a.code || '').localeCompare(String(b.code || ''))).forEach(t => { const g = String(t.category || '').trim() || 'Other'; (groups[g] = groups[g] || []).push(t); });
    const groupNames = Object.keys(groups).sort((a, b) => a === 'Other' ? 1 : b === 'Other' ? -1 : a.localeCompare(b));
    const users = await DB.all('users');
    const rc = (s.receipt && typeof s.receipt === 'object') ? s.receipt : {};
    const sampler = s.sampledBy ? ((users.find(u => u.id === s.sampledBy) || {}).name || s.sampledBy) : '';
    const dt = (iso) => { const d = new Date(iso || ''); return isNaN(d) ? '' : localDT(d); };
    const sel = (cur, val) => cur === val ? ' selected' : '';
    const yn = (id, cur, na) => `<select id="${id}"><option value="">—</option><option value="yes"${sel(cur,'yes')}>${esc(tt('lims.yes', 'Yes'))}</option><option value="no"${sel(cur,'no')}>${esc(tt('lims.no', 'No'))}</option>${na ? `<option value="na"${sel(cur,'na')}>${esc(tt('lims.notApplicable', 'Not applicable'))}</option>` : ''}</select>`;
    const matrices = ['Drinking Water','Groundwater / borehole','Surface Water','Waste Water','Process Water','Soil','Other'];
    if (s.matrix && matrices.indexOf(s.matrix) < 0) matrices.unshift(s.matrix);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.samples', 'Samples'),view:'samples'},{label:editId ? s.barcode : tt('lims.new', 'New'),view:editId ? 'sample' : 'sample-new',params:editId ? {id:editId} : undefined}])}
      <div class="lims-toolbar"><h2 class="lims-title">${editId ? esc(tt('lims.correctSampleX', 'Correct sample {x}').replace('{x}', asIs(s.barcode))) : esc(tt('lims.loginNewSample', 'Login new sample'))}</h2></div>
      <form class="lims-form" id="limsSampleForm"${editId ? on('submit', 'limsSampleSave', editId) : on('submit', 'limsSampleSave')}>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${esc(tt('lims.barcode', 'Barcode'))}</label>${editId ? `<div>${esc(s.barcode)}</div>` : `<input id="f_barcode" value="${esc(newSampleNo())}" required>`}</div>
          <div class="lims-field"><label>${esc(tt('lims.client', 'Client'))}</label><select id="f_client" required><option value="">— ${esc(tt('lims.chooseClient', 'choose the client'))} —</option>${clients.map(c=>`<option value="${esc(c.id)}"${sel(s.clientId, c.id)}>${esc(c.name)}${c.source==='erp'?' (ERP)':''}</option>`).join('')}</select></div>
          <div class="lims-field lims-field-wide"><label>${esc(tt('lims.description', 'Description'))}</label><input id="f_desc" value="${esc(s.description||'')}" placeholder="e.g. Reservoir outlet — Sample point 3" required></div>
          <div class="lims-field"><label>${esc(tt('lims.matrix', 'Matrix'))}</label><select id="f_matrix"${on('change', 'limsMatrixChanged')}>${matrices.map(m => `<option${sel(s.matrix, m)}>${esc(m)}</option>`).join('')}</select></div>
          <div class="lims-field"><label>${esc(tt('lims.assessAgainst', 'Assess against'))}</label><select id="f_assess"${on('change', 'limsAssessTouched', EL)}${s.assess ? ' data-touched="1"' : ''}><option value="limits"${sel(assessOf(editId ? s : { matrix: matrices[0] }), 'limits')}>${esc(tt('lims.assessLimits', 'Drinking-water limits (SANS 241)'))}</option><option value="none"${sel(assessOf(editId ? s : { matrix: matrices[0] }), 'none')}>${esc(tt('lims.assessNone', 'None: report the results only'))}</option></select></div>
          <div class="lims-field"><label>${esc(tt('lims.priority', 'Priority'))}</label><select id="f_pri"><option value="normal"${sel(s.priority,'normal')}>${esc(tt('lims.priNormal', 'Normal'))}</option><option value="high"${sel(s.priority,'high')}>${esc(tt('lims.priHigh', 'High'))}</option><option value="urgent"${sel(s.priority,'urgent')}>${esc(tt('lims.priUrgent', 'Urgent'))}</option></select></div>
          <div class="lims-field"><label>${esc(tt('lims.sampledAt', 'Sampled at'))}</label><input type="datetime-local" id="f_samp" value="${esc(dt(s.sampledAt))}" required></div>
          <div class="lims-field"><label>${esc(tt('lims.sampledBy', 'Sampled by'))}</label><input id="f_sby" list="f_sby_list" value="${esc(sampler)}" placeholder="Customer, or who took it" required autocomplete="off"><datalist id="f_sby_list"><option value="Customer"></option>${users.filter(u => u && u.name && u.active !== false).map(u => `<option value="${esc(u.name)}"></option>`).join('')}</datalist></div>
          <div class="lims-field"><label>${esc(tt('lims.receivedAt', 'Received at'))}</label><input type="datetime-local" id="f_rec" value="${esc(editId ? dt(s.received) : localDT())}" required></div>
          <div class="lims-field"><label>${esc(tt('lims.tempOnReceiptC', 'Temperature on receipt (°C)'))}</label><input type="number" step="0.1" id="f_temp" value="${s.temp != null ? esc(s.temp) : ''}" placeholder="not measured"></div>
          <div class="lims-field"><label>${esc(tt('lims.storage', 'Storage'))}</label><input id="f_store" value="${esc(s.storage||'')}" placeholder="e.g. Fridge B, 4 °C"></div>
          ${editId ? '' : `<div class="lims-field"><label>${esc(tt('lims.profile', 'Profile'))}</label><select id="f_prof"${on('change', 'limsProfileChanged')}><option value="">— ${esc(tt('lims.pickTestsManually', 'pick tests manually'))} —</option>${profiles.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></div>`}
          <div class="lims-field lims-field-wide"><label>${esc(tt('lims.notes', 'Notes'))}</label><textarea id="f_notes" rows="2">${esc(s.notes||'')}</textarea></div>
        </div>

        <div class="lims-section-title">${esc(tt('lims.conditionOnReceipt', 'Condition on receipt'))}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${esc(tt('lims.rcContainer', 'Container suitable for the tests'))}</label>${yn('f_rc_cont', rc.container, false)}</div>
          <div class="lims-field"><label>${esc(tt('lims.rcPreserved', 'Preserved as the method needs'))}</label>${yn('f_rc_pres', rc.preserved, true)}</div>
          <div class="lims-field"><label>${esc(tt('lims.rcSealed', 'Seal intact'))}</label>${yn('f_rc_seal', rc.sealed, true)}</div>
          <div class="lims-field lims-field-wide"><label>${esc(tt('lims.rcDeviation', 'Anything not as it should be (deviation)'))}</label><input id="f_rc_dev" value="${esc(rc.deviation||'')}" maxlength="300" placeholder="e.g. Received at 14 °C, above 10 °C"></div>
          <div class="lims-field"><label>${esc(tt('lims.rcTold', 'Customer told of it'))}</label>${yn('f_rc_told', rc.clientTold, true)}</div>
        </div>

        ${editId ? `<div class="lims-field lims-field-wide" style="margin-top:12px;"><label>${esc(tt('lims.correctionReason', 'Reason for the correction'))}</label><input id="f_reason" maxlength="300" required placeholder="e.g. Wrong sampling time written on the bottle"></div>` : `
        <div class="lims-section-title">${esc(tt('lims.tests', 'Tests'))}</div>
        <div class="lims-checkgrid" id="f_tests">
          ${groupNames.map(g => `<div style="grid-column:1/-1;font-weight:700;font-size:12px;color:var(--muted);margin-top:6px;">${esc(g)}</div>${groups[g].map(t => `
            <label class="lims-check"><input type="checkbox" value="${esc(t.id)}"> <strong>${esc(t.code)}</strong> ${esc(t.name)} <span style="color:#888;">${esc(t.unit||'')}</span></label>
          `).join('')}`).join('') || `<p style="color:var(--muted);font-size:13px;">${esc(tt('lims.noTestsInCatalogue', 'No tests in the catalogue yet: an owner adds them under Tests.'))}</p>`}
        </div>`}

        <div style="margin-top:20px;display:flex;gap:10px;">
          <button type="submit" class="lims-btn primary">✅ ${editId ? esc(tt('lims.saveCorrection', 'Save the correction')) : esc(tt('lims.loginSample', 'Login sample'))}</button>
          <button type="button" class="lims-btn"${act('limsBack')}>${esc(tt('lims.cancel', 'Cancel'))}</button>
        </div>
      </form>
    `;
    window._limsProfiles = profiles;
    if (window.hgMakeSearchable) window.hgMakeSearchable('f_client', { placeholder: tt('lims.searchClients', 'Search clients…') });
  }
  // The matrix sets what it is assessed against, until that was chosen by hand
  window.limsMatrixChanged = function() {
    const a = document.getElementById('f_assess'), m = document.getElementById('f_matrix');
    if (a && m && !a.dataset.touched) a.value = assessOf({ matrix: m.value });
  };
  // What it is assessed against, chosen by hand: the matrix doesn't change it any more
  window.limsAssessTouched = function(el) { if (el && el.dataset) el.dataset.touched = '1'; };

  window.limsProfileChanged = function() {
    const pid = document.getElementById('f_prof').value;
    const p = (window._limsProfiles||[]).find(x=>x.id===pid);
    document.querySelectorAll('#f_tests input[type=checkbox]').forEach(cb => { cb.checked = false; });
    if (p) (p.testIds || p.tests || []).forEach(tid => { const cb = document.querySelector(`#f_tests input[value="${CSS.escape(tid)}"]`); if(cb) cb.checked = true; });
  };

  // Is this barcode used by another of the organisation's samples on the server? (four seconds at most; can't tell: false)
  async function limsServerHasBarcode(barcode) {
    const sb = window.HG_SUPA, org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    if (!sb || !org || navigator.onLine === false || window.__hgOfflineSession) return false;
    try {
      const like = barcode.replace(/[\\%_]/g, (c) => '\\' + c);
      const res = await Promise.race([sb.from('samples').select('id').eq('organisation_id', org).ilike('sample_no', like).is('deleted_at', null).limit(1), new Promise(r => setTimeout(() => r(null), 4000))]);
      return !!(res && !res.error && Array.isArray(res.data) && res.data.length);
    } catch (_) { return false; }
  }

  window.limsSampleSave = async function(editId) {
    if (editId ? limsOwnerOnly('correct a sample') : limsNoAdd()) return;
    const f = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
    const old = editId ? await DB.get('samples', editId) : null;
    if (editId && (!old || limsSampleClosed(old) || old.status === 'rejected')) { toast('This sample can’t be corrected now', 'warn'); render(); return; }
    const barcode = editId ? old.barcode : String(f('f_barcode') || '').trim();
    if (!barcode) { toast('Enter a barcode','warn'); return; }
    const clientId = f('f_client');
    if (!clientId) { toast('Choose the client','warn'); return; }
    const description = String(f('f_desc') || '').trim();
    if (!description) { toast('Describe the sample (where it was taken)','warn'); return; }
    const sampledAt = new Date(f('f_samp')), received = new Date(f('f_rec'));   // (a datetime-local value is this phone's local time)
    if (isNaN(sampledAt)) { toast('Enter the date and time the sample was taken','warn'); return; }
    if (isNaN(received)) { toast('Enter the date and time the sample was received','warn'); return; }
    if (received.getTime() > Date.now() + 300000) { toast('The time received is in the future','warn'); return; }
    if (sampledAt.getTime() > Date.now() + 300000) { toast('The time of sampling is in the future','warn'); return; }
    if (sampledAt.getTime() > received.getTime() + 60000) { toast('The sample was taken after it was received? Check both times','warn', 5000); return; }
    const sampledBy = String(f('f_sby') || '').trim().slice(0, 120);
    if (!sampledBy) { toast('Who took the sample? (Customer, if they did)','warn'); return; }
    const tempText = String(f('f_temp')).trim(), temp = tempText === '' ? null : parseFloat(tempText.replace(',', '.'));   // (0 °C is a temperature)
    if (tempText !== '' && !isFinite(temp)) { toast('The temperature isn’t a number','warn'); return; }
    const receipt = { container: f('f_rc_cont') || null, preserved: f('f_rc_pres') || null, sealed: f('f_rc_seal') || null,
      deviation: String(f('f_rc_dev') || '').trim().slice(0, 300) || null, clientTold: f('f_rc_told') || null };
    if (!receipt.container) { toast('Condition on receipt: is the container suitable for the tests?','warn', 5000); return; }
    if ((receipt.container === 'no' || receipt.preserved === 'no' || receipt.sealed === 'no') && !receipt.deviation) { toast('Say what isn’t as it should be (the deviation)','warn', 5000); return; }
    if (receipt.deviation && !receipt.clientTold) { toast('Was the customer told of the deviation?','warn', 5000); return; }
    if (!editId || clientId !== old.clientId) {
      const cl = await DB.get('clients', clientId);
      if (!cl) { toast('That client isn’t on this phone any more. Choose the client again.', 'warn'); return; }
      if (cl.archived === true) { toast((cl.name || 'This client') + ' is archived: new samples aren’t booked for it. An owner can bring it back in the Customers app.', 'warn', 6000); return; }
    }
    receipt.by = S.currentUser.id; receipt.at = nowISO();
    const common = { clientId, description, matrix: f('f_matrix'), assess: f('f_assess') === 'none' ? 'none' : 'limits', priority: f('f_pri'),
      sampledAt: sampledAt.toISOString(), sampledBy, received: received.toISOString(), temp, storage: String(f('f_store') || '').trim(), notes: f('f_notes'), receipt };
    if (editId) {
      const reason = String(f('f_reason') || '').trim().slice(0, 300);
      if (!reason) { toast('Give the reason for the correction','warn'); return; }
      const before = {}, after = {};
      Object.keys(common).forEach(k => { if (k !== 'receipt' && JSON.stringify(old[k] == null ? null : old[k]) !== JSON.stringify(common[k] == null ? null : common[k])) { before[k] = old[k] == null ? null : old[k]; after[k] = common[k]; } });
      const rcOld = Object.assign({}, old.receipt || {}), rcNew = Object.assign({}, receipt); delete rcOld.by; delete rcOld.at; delete rcNew.by; delete rcNew.at;
      if (JSON.stringify(rcOld) !== JSON.stringify(rcNew)) { before.receipt = old.receipt || null; after.receipt = receipt; } else common.receipt = old.receipt || receipt;
      if (!Object.keys(after).length) { toast('Nothing changed'); return; }
      Object.assign(old, common, { changeReason: reason });
      old.custody = old.custody || []; old.custody.push({ ts: nowISO(), event: 'Corrected (' + Object.keys(after).join(', ') + '): ' + reason, by: S.currentUser.id });
      await DB.put('samples', old);
      await DB.audit('UPDATE','sample',old.id,before,Object.assign({ reason }, after));
      toast('Sample corrected');
      recDone('sample', { id: old.id });   // (J5: Back from the sample doesn't open the form again)
      return;
    }
    const all = await DB.all('samples');
    const sameCode = all.find(x => String(x.barcode || '').trim().toLowerCase() === barcode.toLowerCase());
    if (sameCode) { toast('Barcode ' + barcode + ' is already used by another sample' + (sameCode.description ? ' (' + cut(sameCode.description, 40) + ')' : ''), 'warn', 6000); return; }
    if (await limsServerHasBarcode(barcode)) { toast('Barcode ' + barcode + ' is already used by another of your lab’s samples (booked on another phone). Use another barcode.', 'warn', 7000); return; }
    const tests = [...document.querySelectorAll('#f_tests input[type=checkbox]:checked')].map(cb=>cb.value);
    if (!tests.length) { toast('Pick at least one test','warn'); return; }
    const booked = [];
    for (const tid of tests) booked.push(await DB.get('tests', tid));
    const retired = booked.filter(t => t && t.retired === true);
    if (retired.length) { toast(retired.map(t => t.code || t.name).join(', ') + (retired.length === 1 ? ' is' : ' are') + ' retired: ' + (retired.length === 1 ? 'it isn’t' : 'they aren’t') + ' booked any more', 'warn', 6000); return; }
    const s = Object.assign({ id: uid('s'), barcode }, common, {
      profileId: f('f_prof')||null,
      tests,
      status: 'received',
      custody: [
        { ts: sampledAt.toISOString(), event: 'Collected', by: sampledBy },
        { ts: received.toISOString(), event: 'Received at lab', by: S.currentUser.id },
        { ts: nowISO(), event: 'Booked in', by: S.currentUser.id }
      ]
    });
    await DB.put('samples', s);
    await DB.audit('CREATE','sample',s.id,null,s);
    toast('Sample ' + s.barcode + ' logged in');
    // Holding times (C3): a test whose time from sampling is already past it, said now
    const late = booked.map(t => t && { t, h: holdCheck(s, t) }).filter(x => x && x.h && !x.h.missing).map(x => holdText(x.t.name || x.t.code, x.h));
    if (late.length) toast(late.join('. ') + '. The results will say so.', 'warn', 9000);
    recDone('sample', { id: s.id });   // (in the form's place: Back from the sample went to the empty form again, J5)
  };

  window.limsSampleGenerateCOA = async function(id) {
    limsGo('reports', { sampleId: id });
  };

  /* ---------- TESTS ---------- */
  // A test's place in a list or a picker: its category, or "Other" (one without a category vanished from some pickers, F8)
  const recCat = (t) => String((t && t.category) || '').trim() || 'Other';
  // Tests by name, then code (F8: the store gives them by id)
  const recByName = (a, b) => String(a.name || a.code || '').localeCompare(String(b.name || b.code || '')) || String(a.code || '').localeCompare(String(b.code || ''));
  // The categories of these tests in order, "Other" last
  const recCats = (tests) => [...new Set(tests.map(recCat))].sort((a, b) => ((a === 'Other') - (b === 'Other')) || a.localeCompare(b));
  const recRetiredChip = (t) => t && t.retired ? ' ' + chip(tt('lims.retired', 'Retired'), 'neutral') : '';
  // The options of a test picker for new work (a worksheet): live tests only (F4), by category and name
  function recTestOptions(tests) {
    const live = tests.filter(t => t && !t.retired);
    return recCats(live).map(cat => `<optgroup label="${esc(cat)}">${live.filter(t => recCat(t) === cat).sort(recByName)
      .map(t => `<option value="${esc(t.id)}">${esc(t.name || t.code)}${t.code ? ' (' + esc(t.code) + ')' : ''}</option>`).join('')}</optgroup>`).join('');
  }
  // A result as it reads: a number as written, or the choice (D7) for a test whose results are choices
  const recResText = (r) => resText(r) || ((r && r.value == null && typeof r.text === 'string') ? r.text : '');
  // A test's limit in words: for a choice test, the choices that pass
  function recLimitText(t) {
    if (t && t.resultType === 'choice') { const ok = (Array.isArray(t.choices) ? t.choices : []).filter(c => c && c.pass === true).map(c => c.text); return ok.length ? ok.join(' / ') : '—'; }
    return specText(t.specMin, t.specMax);
  }
  // A date as a date field gives it (YYYY-MM-DD) and a real day; n days on from such a date, this phone's calendar (not UTC)
  const recDay = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && localDay(new Date(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10))) === v;
  const recAddDays = (day, n) => { const d = new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10)); d.setDate(d.getDate() + n); return localDay(d); };
  // A date that falls due, as a chip (F5: limsDue, one check everywhere). A missing date is a warning, not fine.
  function recDueChip(v, soon, words) {
    const d = limsDue(v, soon), w = words || {};
    if (d.state === 'missing') return chip(w.missing || 'No date', 'warn');
    if (d.state === 'overdue') return chip(w.overdue || (-d.days) + 'd overdue', 'fail');
    if (d.state === 'soon') return chip(d.days === 0 ? (w.today || 'Due today') : (w.soon || 'Due in') + ' ' + d.days + 'd', 'warn');
    return chip(w.ok || 'OK', 'ok');
  }
  // After a form is saved: back to where the form was opened (the record's page, or the list it is in), else the record's page in
  // the form's place, so Back from it doesn't open the form again
  function recDone(view, params, list) {
    const prev = S.stack[S.stack.length - 1];
    if (prev && ((prev.view === view && String((prev.params || {}).id) === String((params || {}).id)) || (list && prev.view === list))) { limsBack(); return; }
    S.view = view; S.params = params || {}; navigated = true; render(0);
  }
  // Is a record still used by the lab's records (F4)? The server's rules (0030): a test asked for by a sample, with a result, or in a
  // profile; an instrument with a result or a calibration record; a reagent lot on a worksheet; a person with competency records or
  // results; a customer with lab samples. '' when nothing uses it, else what does ("3 samples"): it isn't removed then, it is retired.
  async function recUses(kind, id) {
    const sid = String(id), n = (list, what) => list.length ? list.length + ' ' + what + (list.length === 1 ? '' : 's') : '';
    if (kind === 'test') {
      return n((await DB.all('samples')).filter(s => Array.isArray(s.tests) && s.tests.some(x => String(x) === sid)), 'sample')
        || n((await DB.all('results')).filter(r => String(r.testId) === sid), 'result')
        || n((await DB.all('profiles')).filter(p => [].concat(Array.isArray(p.testIds) ? p.testIds : [], Array.isArray(p.tests) ? p.tests : []).some(x => String(x) === sid)), 'profile');
    }
    if (kind === 'instrument') {
      return n((await DB.all('results')).filter(r => r.instrumentId != null && String(r.instrumentId) === sid), 'result')
        || n((await DB.all('calibrations')).filter(c => String(c.instrumentId) === sid), 'calibration record');
    }
    if (kind === 'inventory') return n((await DB.all('worksheets')).filter(w => Array.isArray(w.lots) && w.lots.some(l => l && String(l.id) === sid)), 'worksheet');
    if (kind === 'user') {
      return n((await DB.all('competencies')).filter(c => String(c.userId) === sid), 'competency record')
        || n((await DB.all('results')).filter(r => String(r.analyst) === sid), 'result');
    }
    if (kind === 'client') return n((await DB.all('samples')).filter(s => String(s.clientId) === sid), 'lab sample');
    return '';
  }

  async function renderTests(root) {
    const tests = await DB.all('tests');
    const live = tests.filter(t => !t.retired), retired = tests.filter(t => t.retired).sort(recByName);
    const own = limsCanSignOff(), acc = limsLab().accredited;
    const th = (k, en) => '<th>' + esc(tt(k, en)) + '</th>';
    const card = (title, list) => `
        <div class="lims-card">
          <div class="lims-section-title">${esc(title)}</div>
          <table class="lims-table compact">
            <thead><tr>${th('lims.code', 'Code')}${th('lims.name', 'Name')}${th('lims.method', 'Method')}${th('lims.ver', 'Ver')}${th('lims.unit', 'Unit')}${th('lims.lodLoq', 'LOD / LOQ')}${th('lims.sans241Limit', 'SANS 241 limit')}${th('lims.riskClass', 'Risk class')}${th('lims.tat', 'TAT')}${th('lims.accredShort', 'Accred.')}<th></th></tr></thead>
            <tbody>
              ${list.map(t => `
                <tr${go('test', { id: t.id })}>
                  <td><strong>${esc(t.code)}</strong></td>
                  <td>${esc(t.name)}${recRetiredChip(t)}</td>
                  <td>${esc(t.method)}</td>
                  <td>${esc(t.methodVer)}</td>
                  <td>${esc(t.unit)}</td>
                  <td>${esc(t.lod)} / ${esc(t.loq)}</td>
                  <td>${esc(recLimitText(t))}</td>
                  <td>${esc(t.sans241||'—')}</td>
                  <td>${t.tat ? esc(t.tat) + 'd' : '—'}</td>
                  <td>${acc ? (t.accredited?chip('SANAS','ok'):chip(tt('lims.nonAccredShort', 'Non-accred'),'warn')) : '—'}</td>
                  <td style="white-space:nowrap;">
                    ${own?`<button class="lims-btn ghost" title="${esc(tt('lims.edit', 'Edit'))}"${go('test-form', { id: t.id })}>✏️</button>
                    ${t.retired ? `<button class="lims-btn ghost"${act('limsTestUnretire', t.id)}>${esc(tt('lims.bringBack', 'Bring back'))}</button>`
                      : `<button class="lims-btn ghost" title="${esc(tt('lims.removeOrRetire', 'Remove or retire'))}"${act('limsDeleteTest', t.id)}>🗑️</button>`}`:''}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    // The search (H8): code, name, method or category; the live tests page in the order they are shown (by category, then name)
    const textOf = (t) => [t.code, t.name, t.method, recCat(t)].join(' ');
    const inOrder = (list) => recCats(list).reduce((out, cat) => out.concat(list.filter(t => recCat(t) === cat).sort(recByName)), []);
    const found = inOrder(listFind('tests', live, textOf)), page = listPage('tests', found), oldFound = listFind('tests', retired, textOf);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.tests', 'Tests'),view:'tests'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(tt('lims.testCatalogue', 'Test Catalogue'))} <span class="lims-count">${found.length}</span></h2>
        ${tests.length ? listSearch('tests', tt('lims.searchTests', 'Search code, name, method or category')) : ''}
        ${tests.length===0&&own?`<button class="lims-btn"${act('limsLoadCatalogue')}>⬇ ${esc(tt('lims.loadSans241', 'Load standard SANS 241 tests'))}</button>`:''}
        ${own?`<button class="lims-btn primary"${go('test-form', {})}>➕ ${esc(tt('lims.addTest', 'Add test'))}</button>`:''}
      </div>
      ${found.length ? recCats(page.rows).map(cat => card(cat, page.rows.filter(t => recCat(t) === cat))).join('') + page.more
        : tests.length ? (listQuery('tests') && !oldFound.length ? '<div class="lims-card">' + listNone('tests', 0, '') + '</div>' : '')
        : '<div class="lims-card"><div class="lims-empty">' + (own ? 'No tests yet — click <strong>Load standard SANS 241 tests</strong> to start from the standard catalogue, or ➕ Add test to create your own.' : esc(tt('lims.noTestsYet', 'No tests yet. An owner adds them.'))) + '</div></div>'}
      ${oldFound.length ? card(tt('lims.retiredTests', 'Retired tests (kept on the records that use them, left out of new work)'), oldFound) : ''}
    `;
  }

  async function renderTestDetail(root) {
    const t = await DB.get('tests', S.params.id);
    if (!t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const sampleMap = Object.fromEntries((await DB.all('samples')).map(s => [s.id, s]));
    const userMap = Object.fromEntries((await DB.all('users')).map(u => [u.id, u.name]));
    const results = (await DB.all('results')).filter(r => String(r.testId) === String(t.id));
    const recent = results.slice().sort((a, b) => (Date.parse(b.entered || '') || 0) - (Date.parse(a.entered || '') || 0)).slice(0, 20);
    const own = limsCanSignOff(), choice = t.resultType === 'choice';
    const choices = (Array.isArray(t.choices) ? t.choices : []).filter(c => c && c.text);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.tests', 'Tests'),view:'tests'},{label:t.code||t.name,view:'test',params:{id:t.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(t.code)} · ${esc(t.name)}</h2>
        ${limsLab().accredited ? (t.accredited?chip('SANAS T0492','ok'):chip(tt('lims.nonAccredited', 'Non-accredited'),'warn')) : ''}${recRetiredChip(t)}
        <div style="flex:1"></div>
        ${own?`<button class="lims-btn ghost"${go('test-form', { id: t.id })}>✏️ ${esc(tt('lims.edit', 'Edit'))}</button>
        ${t.retired?`<button class="lims-btn ghost"${act('limsTestUnretire', t.id)}>${esc(tt('lims.bringBack', 'Bring back'))}</button>`:`<button class="lims-btn ghost"${act('limsTestRetire', t.id)}>${esc(tt('lims.retire', 'Retire'))}</button>`}`:''}
      </div>
      ${t.retired ? `<div class="lims-card" style="border-left:4px solid #888;">Retired ${fmtDate(t.retiredAt)}${t.retiredBy&&userMap[t.retiredBy]?' by '+esc(userMap[t.retiredBy]):''}${t.retireReason?': '+esc(t.retireReason):''}. It stays on the samples and results that have it, and is left out of new work.</div>` : ''}
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${esc(tt('lims.method', 'Method'))}</label><div>${esc(t.method)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.methodVersion', 'Method version'))}</label><div>${esc(t.methodVer)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.category', 'Category'))}</label><div>${esc(recCat(t))}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.unit', 'Unit'))}</label><div>${esc(t.unit)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.lod', 'LOD'))}</label><div>${esc(t.lod)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.loq', 'LOQ'))}</label><div>${esc(t.loq)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.workingRange', 'Working range'))}</label><div>${esc(t.range)}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.specSans241', 'Spec (SANS 241)'))}</label><div>${choice?esc(recLimitText(t)):(limNum(t.specMin)!=null||limNum(t.specMax)!=null)?esc(specText(t.specMin, t.specMax)+' '+(t.unit||'')):'—'}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.tat', 'TAT'))}</label><div>${t.tat == null || t.tat === '' ? '—' : esc(String(t.tat) === '1' ? tt('lims.oneDay', '1 day') : tt('lims.nDays', '{n} days').replace('{n}', asIs(t.tat)))}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.sans241RiskClass', 'SANS 241 risk class'))}</label><div>${esc(t.sans241||'—')}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.result', 'Result'))}</label><div>${esc(choice ? tt('lims.aChoice', 'A choice') : tt('lims.aNumber', 'A number'))}</div></div>
          <div class="lims-field"><label>${esc(tt('lims.holdingTime', 'Holding time'))}</label><div>${limNum(t.holdHours)!=null?esc(limNum(t.holdHours) === 1 ? tt('lims.holdOneHour', '1 hour from sampling to analysis') : tt('lims.holdNHours', '{n} hours from sampling to analysis').replace('{n}', limNum(t.holdHours))):'—'}</div></div>
          ${choice?`<div class="lims-field lims-field-wide"><label>${esc(tt('lims.choices', 'Choices'))}</label><div>${choices.length?choices.map(c=>esc(c.text)+' '+(c.pass===true?chip(tt('lims.passes', 'Passes'),'ok'):c.pass===false?chip(tt('lims.fails', 'Fails'),'fail'):chip(tt('lims.notJudged', 'Not judged'),'neutral'))).join(' · '):'—'}</div></div>`:''}
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${esc(tt('lims.recentResults', 'Recent results ({n})').replace('{n}', recent.length))}</div>
        <table class="lims-table compact">
          <thead><tr><th>${esc(tt('lims.when', 'When'))}</th><th>${esc(tt('lims.sample', 'Sample'))}</th><th>${esc(tt('lims.value', 'Value'))}</th><th>${esc(tt('lims.flag', 'Flag'))}</th><th>${esc(tt('lims.status', 'Status'))}</th></tr></thead>
          <tbody>${recent.map(r=>{ const s = sampleMap[r.sampleId]; return `<tr${s ? go('sample', { id: s.id }) : ''}><td>${fmtDate(r.entered)}</td><td><strong>${esc(s?(s.barcode||s.no||'—'):'—')}</strong></td><td>${esc(recResText(r))} ${esc(r.unit)}</td><td>${flagChip(r, t)}</td><td>${chip(statusWord(r.status), r.status==='authorised'?'authorised':r.status==='rejected'?'fail':'review')}</td></tr>`; }).join('') || `<tr><td colspan="5">${esc(tt('lims.noResultsYet', 'No results yet'))}</td></tr>`}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- WORKSHEETS ---------- */
  async function renderWorksheets(root) {
    const ws = (await DB.all('worksheets')).slice().sort((a, b) => String(b.opened || '').localeCompare(String(a.opened || '')));
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t.name])), codeOf = Object.fromEntries(tests.map(t=>[t.id,t.code]));
    const userMap = Object.fromEntries((await DB.all('users')).map(u=>[u.id,u.name]));
    const live = tests.filter(t => !t.retired);
    // The search (H8): code, test, status or analyst
    const found = listFind('worksheets', ws, w => [w.code, testMap[w.test] || w.testName || w.test, codeOf[w.test], statusWord(w.status), statusWordEn(w.status), userMap[w.analyst] || w.analyst].join(' '));
    const page = listPage('worksheets', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.worksheets', 'Worksheets'),view:'worksheets'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(tt('lims.worksheets', 'Worksheets'))} <span class="lims-count">${found.length}</span></h2>
        ${ws.length ? listSearch('worksheets', tt('lims.searchWorksheets', 'Search code, test, status or analyst')) : ''}
        <div style="flex:1"></div>
        ${!limsCanAddResult() ? '' : live.length ? `
        <select id="limsWsTest" class="lims-search" aria-label="${esc(tt('lims.testForNewWorksheet', 'Test for the new worksheet'))}" style="max-width:260px;">
          <option value="">— ${esc(tt('lims.chooseTest', 'choose a test'))} —</option>
          ${recTestOptions(tests)}
        </select>
        <button class="lims-btn primary"${act('limsWorksheetNew')}>+ ${esc(tt('lims.newWorksheet', 'New worksheet'))}</button>` : `<span style="color:var(--muted);font-size:13px;">${esc(tt('lims.addTestFirst', 'Add a test to the catalogue first (Tests).'))}</span>`}
      </div>
      <table class="lims-table">
        <thead><tr><th>${esc(tt('lims.code', 'Code'))}</th><th>${esc(tt('lims.test', 'Test'))}</th><th>${esc(tt('lims.opened', 'Opened'))}</th><th>${esc(tt('lims.closed', 'Closed'))}</th><th>${esc(tt('lims.samples', 'Samples'))}</th><th>${esc(tt('lims.qcShort', 'QC'))}</th><th>${esc(tt('lims.status', 'Status'))}</th></tr></thead>
        <tbody>${page.rows.map(w => {
          const qc = qcLive(w.qc), qcpass = qc.filter(q=>q.status==='pass').length, qcfail = qc.filter(q=>q.status==='fail').length;
          return `<tr${go('worksheet', { id: w.id })}>
            <td><strong>${esc(w.code)}</strong>${w.rerunOf?`<div style="font-size:11px;color:var(--muted);">${esc(tt('lims.rerun', 'Re-run'))}</div>`:''}</td>
            <td>${esc(testMap[w.test]||w.testName||w.test)}</td>
            <td>${fmtDate(w.opened)}</td>
            <td>${w.closed?fmtDate(w.closed):'—'}</td>
            <td>${esc((Array.isArray(w.samples)?w.samples:[]).length)}</td>
            <td>${qcfail ? chip(tt('lims.qcFailed', 'QC failed'),'fail') : chip(tt('lims.qcPassed', '{n}/{all} pass').replace('{n}', qcpass).replace('{all}', qc.length), qc.length && qcpass===qc.length?'ok':'warn')}</td>
            <td>${chip(statusWord(w.status), w.status==='closed'?'authorised':'in-progress')}${w.rerunBy?`<div style="font-size:11px;color:var(--muted);">${esc(tt('lims.rerunSince', 'Re-run since'))}</div>`:''}</td>
          </tr>`;
        }).join('') || listNone('worksheets', 7, esc(tt('lims.noWorksheets', 'No worksheets yet')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  // Open samples that still need a result for this test and aren't on an open worksheet for it.
  async function limsWaitingFor(testId) {
    const results = await DB.all('results');
    const taken = new Set();
    (await DB.all('worksheets')).forEach(w => { if (w.test === testId && w.status === 'open') (w.samples || []).forEach(id => taken.add(id)); });
    return (await DB.all('samples')).filter(s => ['received','in-progress','under-review'].includes(s.status) && (s.tests || []).includes(testId) && !taken.has(s.id) && !currentResult(results, s.id, testId));
  }

  window.limsWorksheetNew = async function() {
    if (limsNoAdd()) return;
    const tests = await DB.all('tests');
    if (!tests.length) { toast('Add a test to the catalogue first (Tests)', 'warn'); return; }
    const pick = document.getElementById('limsWsTest');
    const t = tests.find(x => pick && String(x.id) === pick.value);
    if (!t) { toast('Choose a test for the worksheet first', 'warn'); return; }
    if (t.retired) { toast((t.code || t.name) + ' is retired: choose another test', 'warn'); return; }
    // (an operator can add samples to an open worksheet later, not take them off: the samples waiting go on now)
    const waiting = await limsWaitingFor(t.id);
    const take = waiting.length > 0 && confirm((waiting.length === 1 ? 'One sample is' : waiting.length + ' samples are') + ' waiting for ' + t.name + '. Put ' + (waiting.length === 1 ? 'it' : 'them') + ' on this worksheet?');
    const codes = new Set((await DB.all('worksheets')).map(x => String(x.code || '')));
    let code = newWorksheetCode();
    for (let n = 0; codes.has(code) && n < 20; n++) code = newWorksheetCode();
    const w = {
      id: uid('ws'),
      code,
      test: t.id,
      testName: t.name || t.code || '',
      analyst: S.currentUser.id,
      opened: nowISO(), closed: null, samples: take ? waiting.map(s => s.id) : [],
      qc: [{id:uid('qc'),type:'blank',expected:'<LOD',actual:null,status:'pending'}],
      status:'open'
    };
    await DB.put('worksheets', w);
    await DB.audit('CREATE','worksheet',w.id,null,w);
    toast('Worksheet ' + w.code + ' created');
    limsGo('worksheet', { id: w.id });
  };

  // A worksheet's code (E7): the day, the time of day to a tenth of a second and two random characters, as a sample's number (the
  // three random digits it had came out twice in 22 days at ten a day)
  function newWorksheetCode(d) { return 'WS-' + newSampleNo(d).slice(4); }

  // A reagent lot's warning as it goes on a worksheet (E8): expired (limsDue on its expiry), no expiry date, no stock left. '' when none.
  function lotWarning(it) {
    const out = [], due = limsDue(it && it.expiry), q = limNum(it && it.qty);
    if (due.state === 'overdue') out.push('expired ' + fmtDate(dateOf(it.expiry)));
    else if (due.state === 'missing') out.push('no expiry date');
    if (q != null && q <= 0) out.push('no stock left');
    return out.join(', ');
  }

  async function renderWorksheetDetail(root) {
    const w = await DB.get('worksheets', S.params.id);
    if (!w) { root.innerHTML = `<div class="lims-empty">Worksheet not found</div>`; return; }
    const tests = await DB.all('tests');
    const samples = await DB.all('samples');
    const users = await DB.all('users');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const sampleMap = Object.fromEntries(samples.map(s=>[s.id,s]));
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const clients = await DB.all('clients');
    const clientMap = Object.fromEntries(clients.map(c=>[c.id,c.name]));
    const wsMap = Object.fromEntries((await DB.all('worksheets')).map(x=>[x.id,x]));
    // An owner changes a worksheet; on an open one an operator adds samples, QC checks and reagent lots, and records the result of a QC
    // check still pending (0030, E4). A viewer changes nothing.
    const open = w.status === 'open', owner = limsCanSignOff(), canAdd = limsCanAddResult();
    const edit = open && owner, work = open && canAdd;
    const wsSamples = Array.isArray(w.samples) ? w.samples : [];
    const waiting = work ? await limsWaitingFor(w.test) : [];
    const qcRows = Array.isArray(w.qc) ? w.qc : [];
    const anyTyping = work && qcRows.some(qcEditable);
    const failedRows = qcRows.map((q, i) => ({ q, k: qcKey(q, i) })).filter(x => x.q && typeof x.q === 'object' && !x.q.void && x.q.status === 'fail');
    const lots = (Array.isArray(w.lots) ? w.lots : []).filter(l => l && typeof l === 'object');
    const onWs = new Set(lots.map(l => String(l.id)));
    const pickLots = work ? (await DB.all('inventory')).filter(it => it.status !== 'retired' && !onWs.has(String(it.id))).sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')) || String(a.lot || '').localeCompare(String(b.lot || ''))) : [];
    const again = w.rerunBy ? wsMap[w.rerunBy] : null, before = w.rerunOf ? wsMap[w.rerunOf] : null;
    const ncs = (await DB.all('ncs')).filter(n => n.worksheetId != null && String(n.worksheetId) === String(w.id));
    const grid = typeof limsEntryGrid === 'function' && wsSamples.length > 0 && !w.rerunBy;   // (D2: the results part draws it)

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.worksheets', 'Worksheets'),view:'worksheets'},{label:w.code,view:'worksheet',params:{id:w.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(w.code)}</h2>
        ${chip(statusWord(w.status), w.status==='closed'?'authorised':'in-progress')}
        <div style="flex:1"></div>
        <button class="lims-btn ghost"${act('limsWorksheetPdf', w.id)}>🖨 ${esc(tt('lims.printWorksheet', 'Print worksheet'))}</button>
        ${owner && failedRows.length && !w.rerunBy?`<button class="lims-btn"${act('limsWorksheetRerun', w.id)}>${esc(tt('lims.rerunBatch', 'Re-run this batch'))}</button>`:''}
        ${edit?`<button class="lims-btn primary"${act('limsWorksheetClose', w.id)}>${esc(tt('lims.closeWorksheet', 'Close worksheet'))}</button>`:''}
      </div>
      ${w.rerunBy ? `<div class="lims-card" style="border-left:4px solid var(--warn-ink,#9A6400);">This batch was re-run on <a href="#"${go('worksheet', { id: w.rerunBy })}>${esc(again ? again.code : 'a new worksheet')}</a> after its QC failed. Its results were sent back to be tested again.</div>` : ''}
      ${w.rerunOf ? `<div class="lims-card" style="font-size:13px;">A re-run of <a href="#"${go('worksheet', { id: w.rerunOf })}>${esc(before ? before.code : 'an earlier worksheet')}</a>, whose QC failed.</div>` : ''}
      ${failedRows.length && !w.rerunBy ? `<div class="lims-card" style="border-left:4px solid #e53935;">
        <strong>QC failed on this worksheet</strong> (${esc([...new Set(failedRows.map(x => qcTypeWord(x.q.type)))].join(', '))}). Its results may not be valid${owner?': re-run the batch to test the samples again.':'. An owner can re-run the batch.'}
        ${ncs.length ? `<div style="margin-top:8px;font-size:13px;">Raised: ${ncs.map(n => `<a href="#"${go('nc', { id: n.id })}>${esc(n.no || 'Nonconformance')}</a> ${ncStatusChip(n)}`).join(' · ')}</div>` : ''}
        ${canAdd?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">${failedRows.map(x => `<button class="lims-btn"${act('limsNcFromQc', w.id, x.k)}>${esc(tt('lims.raiseNc', 'Raise a nonconformance'))}${failedRows.length > 1 ? ' (' + esc(qcTypeWord(x.q.type)) + ')' : ''}</button>`).join('')}</div>`:''}
      </div>` : ''}

      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.header', 'Header'))}</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>${esc(tt('lims.test', 'Test'))}</label><div>${esc(testMap[w.test]?testMap[w.test].name:(w.testName||w.test))}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.method', 'Method'))}</label><div>${esc(testMap[w.test]?testMap[w.test].method:'—')}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.analyst', 'Analyst'))}</label><div>${esc(userMap[w.analyst]||w.analyst)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.opened', 'Opened'))}</label><div>${fmtDT(w.opened)}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.closed', 'Closed'))}</label><div>${w.closed?fmtDT(w.closed):'—'}</div></div>
              <div class="lims-field"><label>${esc(tt('lims.samplesOnPlate', 'Samples on plate'))}</label><div>${esc(wsSamples.length)}</div></div>
            </div>
          </div>

          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.samples', 'Samples'))}</div>
            <table class="lims-table compact">
              <thead><tr><th>${esc(tt('lims.position', 'Position'))}</th><th>${esc(tt('lims.barcode', 'Barcode'))}</th><th>${esc(tt('lims.description', 'Description'))}</th><th>${esc(tt('lims.client', 'Client'))}</th>${edit?'<th></th>':''}</tr></thead>
              <tbody>${wsSamples.map((sid,i) => {
                const s = sampleMap[sid]; if(!s) return '';
                return `<tr><td>${i+1}</td><td><strong>${esc(s.barcode)}</strong></td><td>${esc(s.description)}</td><td>${esc(clientMap[s.clientId]||s.clientId||'—')}</td>${edit?`<td><button class="lims-btn ghost"${act('limsWorksheetSample', w.id, sid, false)}>${esc(tt('lims.remove', 'Remove'))}</button></td>`:''}</tr>`;
              }).join('') || `<tr><td colspan="5">${esc(tt('lims.noWsSamples', 'No samples on this worksheet yet'))}</td></tr>`}</tbody>
            </table>
            ${work ? (waiting.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <select id="limsWsSample" class="lims-search" aria-label="${esc(tt('lims.sampleToAdd', 'Sample to add'))}" style="max-width:320px;">${waiting.map(s=>`<option value="${esc(s.id)}">${esc(s.barcode)} · ${esc(cut(s.description, 40))}</option>`).join('')}</select>
              <button class="lims-btn"${act('limsWorksheetAddSample', w.id)}>+ ${esc(tt('lims.addSampleToWs', 'Add sample'))}</button>
            </div>` : `<p style="color:var(--muted);font-size:13px;margin:10px 0 0;">${esc(tt('lims.noWaitingSamples', 'No other open samples are waiting for this test.'))}</p>`) : ''}
            ${work && !owner ? `<p style="color:var(--muted);font-size:12px;margin:8px 0 0;">You can add samples, QC checks and reagent lots, and record the QC checks still pending. An owner takes a sample off, changes a judged QC check and closes the worksheet.</p>` : ''}
          </div>

          ${grid ? `<div class="lims-card"><div class="lims-section-title">${esc(tt('lims.enterResults', 'Enter results'))}</div><div id="limsWsEntry"></div></div>` : ''}

          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.reagentLots', 'Reagent lots'))}</div>
            <table class="lims-table compact">
              <thead><tr><th>${esc(tt('lims.reagent', 'Reagent'))}</th><th>${esc(tt('lims.lot', 'Lot'))}</th><th>${esc(tt('lims.expiry', 'Expiry'))}</th><th>${esc(tt('lims.warning', 'Warning'))}</th>${edit?'<th></th>':''}</tr></thead>
              <tbody>${lots.map(l => `<tr><td>${esc(l.name||'—')}</td><td>${esc(l.lot||'—')}</td><td>${fmtDate(dateOf(l.expiry))}</td><td>${l.warning?chip(l.warning,'warn'):''}</td>${edit?`<td><button class="lims-btn ghost" title="${esc(tt('lims.takeLotOff', 'Take this lot off the worksheet'))}"${act('limsWorksheetLot', w.id, 'remove', l.id)}>✕</button></td>`:''}</tr>`).join('') || `<tr><td colspan="5">${esc(tt('lims.noLots', 'No reagent lots recorded on this worksheet'))}</td></tr>`}</tbody>
            </table>
            ${work ? (pickLots.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <select id="limsWsLot" class="lims-search" aria-label="${esc(tt('lims.lotToAdd', 'Reagent lot to add'))}" style="max-width:360px;">
                <option value="">— ${esc(tt('lims.chooseLot', 'choose a reagent lot'))} —</option>
                ${pickLots.map(it => { const warn = lotWarning(it); return `<option value="${esc(it.id)}">${esc(it.name)} · lot ${esc(it.lot||'—')} · exp ${esc(fmtDate(dateOf(it.expiry)))}${warn?' ('+esc(warn)+')':''}</option>`; }).join('')}
              </select>
              <button class="lims-btn"${act('limsWorksheetAddLot', w.id)}>+ ${esc(tt('lims.addLot', 'Add lot'))}</button>
            </div>` : `<p style="color:var(--muted);font-size:13px;margin:10px 0 0;">${esc(tt('lims.noOtherLots', 'No other reagent lots in Inventory.'))}</p>`) : ''}
          </div>
        </div>

        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">${esc(tt('lims.qcInserts', 'QC inserts'))}</div>
            <table class="lims-table compact"${work?' style="min-width:0;"':''}>
              <thead><tr><th>${esc(tt('lims.type', 'Type'))}</th><th>${esc(tt('lims.expected', 'Expected'))}</th><th>${esc(tt('lims.found', 'Found'))}</th><th>${esc(tt('lims.status', 'Status'))}</th>${owner?'<th></th>':''}</tr></thead>
              <tbody>${qcRows.map((q,i)=>{
                const k = qcKey(q,i), typing = work && qcEditable(q), pt = qcPoint(q);
                const hist = (Array.isArray(q.history) ? q.history : []).map(h => `<div style="color:var(--muted);font-size:11px;">${fmtDT(h.at)}: ${esc(h.from)} → ${esc(h.to)} · ${esc(h.reason)}</div>`).join('');
                const figure = pt && pt.unit === '%' ? `<div style="color:var(--muted);font-size:11px;">${esc(q.type==='spike'?tt('lims.recovery', 'Recovery'):tt('lims.difference', 'Difference'))} ${esc(pt.v.toFixed(1))} %</div>` : '';
                const qcName = tt('lims.qcN', 'QC {n} ({type})').replace('{n}', i + 1).replace('{type}', asIs(qcTypeWord(q.type)));
                const found = typing ? `<input id="limsQcA-${esc(k)}" class="lims-search" aria-label="${esc(tt('lims.qcValueFound', 'Value found for {qc}').replace('{qc}', asIs(qcName)))}" style="display:block;width:100%;min-width:92px;" placeholder="${esc(tt('lims.value', 'Value'))}" value="${esc(q.actual!=null?q.actual:'')}">` : esc(q.actual!=null?q.actual:'—');
                const st = typing ? `<select id="limsQcS-${esc(k)}" class="lims-search" aria-label="${esc(tt('lims.qcOutcome', 'Outcome of {qc}').replace('{qc}', asIs(qcName)))}" style="display:block;width:100%;min-width:92px;padding-left:8px;padding-right:2px;">${['pending','pass','fail'].map(v=>`<option value="${v}"${(q.status||'pending')===v?' selected':''}>${esc(tt('lims.qcSt.' + v, v))}</option>`).join('')}</select>`
                  : q.void ? chip(tt('lims.void', 'Void'), 'neutral') : chip(tt('lims.qcSt.' + (q.status || 'pending'), q.status || 'pending'), q.status==='pass'?'ok':(q.status==='fail'?'fail':'warn'));
                const acts = !owner || q.void ? '' : `${!typing && (q.status==='pass'||q.status==='fail') ? `<button class="lims-btn ghost" title="${esc(tt('lims.changeQc', 'Change this QC result'))}"${act('limsWorksheetQc', w.id, 'change', k)}>✎</button>` : ''}<button class="lims-btn ghost" title="${esc(tt('lims.voidQc', 'Void this QC (it stays on the worksheet, struck out)'))}"${act('limsWorksheetQc', w.id, 'void', k)}>✕</button>`;
                return `<tr${q.void?' style="text-decoration:line-through;opacity:.6;"':''}><td>${esc(q.type)}${q.void?`<div style="font-size:11px;text-decoration:none;">${esc(tt('lims.void', 'Void'))}: ${esc(q.void.reason||'')}</div>`:''}</td><td>${esc(q.expected||q.rpd||q.recovery||'')}</td><td>${found}${typing?'':figure}${hist}</td><td>${st}</td>${owner?`<td style="padding-left:0;padding-right:0;white-space:nowrap;">${acts}</td>`:''}</tr>`;
              }).join('') || `<tr><td colspan="5">${esc(tt('lims.noQc', 'No QC on this worksheet yet. A worksheet needs QC before it can be closed.'))}</td></tr>`}</tbody>
            </table>
            ${work?`${anyTyping?`<button class="lims-btn primary" style="margin-top:10px;"${act('limsWorksheetQc', w.id, 'save')}>${esc(tt('lims.saveQc', 'Save QC results'))}</button>`:''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
              <select id="limsQcType" class="lims-search" aria-label="${esc(tt('lims.qcTypeToAdd', 'Type of QC to add'))}" style="width:auto;min-width:0;">${LIMS_QC_TYPES.map(t=>`<option value="${t[0]}">${esc(tt('lims.qcType.' + t[0], t[1]))}</option>`).join('')}</select>
              <input id="limsQcExpected" class="lims-search" aria-label="${esc(tt('lims.qcExpected', 'Expected value or limit'))}" placeholder="Expected, e.g. 5.0 ± 0.3" style="flex:1;min-width:120px;">
              <button class="lims-btn"${act('limsWorksheetQc', w.id, 'add')}>+ ${esc(tt('lims.addQc', 'Add QC'))}</button>
            </div>
            <p style="color:var(--muted);font-size:12px;margin:8px 0 0;">For a spike, expected is the value the spiked sample should give: its recovery is worked out. For a duplicate, expected is the first reading and found the second: their difference is worked out.</p>`:''}
          </div>
        </div>
      </div>
    `;
    if (grid) {   // (D2) the entry grid for this test and these samples, drawn by the results part
      const host = typeof root.querySelector === 'function' ? root.querySelector('#limsWsEntry') : null;
      if (host) {
        try { await limsEntryGrid(host, { worksheetId: w.id, testId: w.test, sampleIds: wsSamples.slice() }); }
        catch (e) { console.error(e); host.innerHTML = '<div class="lims-empty">The results can’t be shown here. Enter them from each sample.</div>'; }
      }
    }
  }

  // "+ Add sample" and "+ Add lot" on a worksheet's page: the one picked beside the button
  window.limsWorksheetAddSample = function(id) { const el = document.getElementById('limsWsSample'); return window.limsWorksheetSample(id, el ? el.value : '', true); };
  window.limsWorksheetAddLot = function(id) { const el = document.getElementById('limsWsLot'); return window.limsWorksheetLot(id, 'add', el ? el.value : ''); };
  // A sample onto an open worksheet (an owner's or an operator's), or taken off it (an owner's: 0030)
  window.limsWorksheetSample = async function(id, sampleId, add) {
    if (add ? limsNoAdd() : limsOwnerOnly('take a sample off a worksheet')) return;
    const w = await DB.get('worksheets', id);
    if (!w || w.status !== 'open' || !sampleId) return;
    const before = { samples: w.samples || [] };
    w.samples = before.samples.filter(x => x !== sampleId);
    if (add) w.samples.push(sampleId);
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',id,before,{samples:w.samples});
    render();
  };

  // A reagent lot from Inventory onto an open worksheet (E8: an owner's or an operator's), with its warning when it has one: expired,
  // no expiry date, no stock. An owner may take one off again.
  window.limsWorksheetLot = async function(id, action, lotId) {
    if (action === 'remove' ? limsOwnerOnly('take a reagent lot off a worksheet') : limsNoAdd()) return;
    const w = await DB.get('worksheets', id);
    if (!w || w.status !== 'open') { toast('This worksheet is closed: its reagent lots stay as they are', 'warn'); render(); return; }
    const lots = (Array.isArray(w.lots) ? w.lots : []).slice(), before = { lots: Array.isArray(w.lots) ? w.lots : [] };
    if (action === 'remove') {
      const at = lots.findIndex(l => l && String(l.id) === String(lotId));
      if (at < 0) { render(); return; }
      if (!confirm('Take ' + (lots[at].name || 'this reagent') + ' lot ' + (lots[at].lot || '—') + ' off the worksheet?')) return;
      lots.splice(at, 1);
      w.lots = lots;
      await DB.put('worksheets', w);
      await DB.audit('UPDATE','worksheet',id,before,{lots:w.lots});
      toast('Lot taken off the worksheet');
      render(); return;
    }
    if (lotId == null || lotId === '') { toast('Choose a reagent lot first', 'warn'); return; }
    const it = (await DB.all('inventory')).find(x => String(x.id) === String(lotId));
    if (!it || it.status === 'retired') { toast('That reagent lot is no longer in use', 'warn'); render(); return; }
    if (lots.some(l => l && String(l.id) === String(it.id))) { toast('That lot is on this worksheet already', 'warn'); return; }
    const warning = lotWarning(it);
    if (warning && !confirm((it.name || 'This reagent') + ' lot ' + (it.lot || '—') + ': ' + warning + '. Use it anyway? The worksheet keeps the warning with the lot.')) return;
    const entry = { id: it.id, name: it.name || '', lot: it.lot || '', expiry: dateOf(it.expiry) || '', by: S.currentUser.id, at: nowISO() };
    if (warning) entry.warning = warning;
    w.lots = lots.concat([entry]);
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',id,before,{lots:w.lots});
    toast(warning ? 'Lot added with a warning: ' + warning : 'Lot added', warning ? 'warn' : 'ok', warning ? 6000 : 3000);
    render();
  };

  const LIMS_QC_TYPES = [['blank','Blank'],['duplicate','Duplicate'],['crm','CRM / check standard'],['spike','Spike']];
  const qcTypeWord = (type) => { const x = LIMS_QC_TYPES.find(p => p[0] === type); return x ? x[1] : String(type || 'QC'); };
  // A QC row's key on the screen: its id. A row from before v192 has none until the worksheet is next saved (which gives it one):
  // its place in the list stands in until then.
  const qcKey = (q, i) => (q && q.id != null && q.id !== '') ? String(q.id) : 'n' + i;
  // The QC list with what is typed on the screen, each value matched to its row by the row's key: a row removed or added on another
  // phone meanwhile mustn't move a value onto another row. Null: the screen doesn't show the list as it is saved, and said why.
  // A QC row still to be judged (once passed or failed it is locked: a change needs a reason, E1); a void one counts for nothing
  const qcEditable = (q) => !!q && !q.void && q.status !== 'pass' && q.status !== 'fail';
  const qcLive = (list) => (Array.isArray(list) ? list : []).filter(q => q && typeof q === 'object' && !q.void);
  function limsQcTyped(w) {
    const rows = (w.qc || []).map(q => Object.assign({}, q)), keys = rows.map(qcKey);
    const want = keys.filter((k, i) => qcEditable(rows[i]));
    const shown = [...document.querySelectorAll('[id^="limsQcA-"]')].map(e => String(e.id).slice(8));
    if (want.some(k => !document.getElementById('limsQcA-' + k)) || shown.some(k => want.indexOf(k) < 0)) {
      toast('This worksheet was changed on another device. Check the QC list and try again', 'warn'); render(); return null;
    }
    for (let i = 0; i < rows.length; i++) {
      if (!qcEditable(rows[i])) continue;
      const q = rows[i], typed = document.getElementById('limsQcA-' + keys[i]).value.trim(), status = document.getElementById('limsQcS-' + keys[i]).value;
      const was = q.actual != null ? String(q.actual) : '';
      if (!typed && status !== 'pending') { toast('Enter the value found for the ' + q.type + ' before you mark it ' + status, 'warn'); return null; }
      if (typed === was && status === (q.status || 'pending')) continue;
      q.actual = typed || null; q.status = status; q.by = S.currentUser.id; q.at = nowISO();
    }
    return rows;
  }

  // QC on a worksheet. Adding a check and recording a pending one's result: an owner's or an operator's on an open worksheet (0030,
  // E4). Changing a judged one or making one void: an owner's.
  window.limsWorksheetQc = async function(id, action, i) {
    if (action === 'change' || action === 'void' ? limsOwnerOnly('change a QC check that is already judged') : limsNoAdd()) return;
    const w = await DB.get('worksheets', id);
    if (!w) return;
    if (action === 'change' || action === 'void') return limsQcAmend(w, action, String(i));
    if (w.status !== 'open') return;
    const before = { qc: w.qc || [] }, rows = limsQcTyped(w);
    if (!rows) return;
    if (action === 'add') {
      const expected = document.getElementById('limsQcExpected').value.trim();
      if (!expected) { toast('Enter the expected value or limit for this QC', 'warn'); return; }
      rows.push({ id: uid('qc'), type: document.getElementById('limsQcType').value, expected: expected, actual: null, status: 'pending' });
    }
    if (JSON.stringify(rows) === JSON.stringify(before.qc)) { toast('Nothing to save: the QC results have not changed'); return; }
    rows.forEach(q => { if (q.id == null || q.id === '') q.id = uid('qc'); });   // (found by its id from now on)
    w.qc = rows;
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',id,before,{qc:rows});
    toast(action === 'add' ? 'QC added' : 'QC results saved');
    render();
    if (rows.some((q, j) => q.status === 'fail' && !q.void && (before.qc[j] || {}).status !== 'fail')) limsQcFailedSay(w);
  };
  // A QC result already judged: changed with a reason (its history keeps what it was), or made void (it stays on the worksheet, struck
  // out, and counts for nothing). Also on a closed worksheet: a check found wrong later.
  async function limsQcAmend(w, action, key) {
    const rows = (w.qc || []).map(q => Object.assign({}, q)), at = rows.findIndex((q, j) => qcKey(q, j) === key), q = rows[at];
    if (!q || q.void) { render(); return; }
    const before = { qc: w.qc || [] };
    if (action === 'void') {
      const reason = limsAskReason('Void the ' + q.type + (q.actual != null ? ' (' + q.actual + ', ' + (q.status || 'pending') + ')' : '') + '? It stays on the worksheet, struck out, and no longer counts. Reason:');
      if (!reason) return;
      q.void = { at: nowISO(), by: S.currentUser.id, reason };
    } else {
      const value = prompt('The ' + q.type + ': the value found (now ' + (q.actual != null ? q.actual : '—') + ')', q.actual != null ? String(q.actual) : '');
      if (value === null) return;
      const said = String(prompt('Pass or fail? (now ' + (q.status || 'pending') + ')', q.status || '') || '').trim().toLowerCase();
      if (said !== 'pass' && said !== 'fail') { toast('Type pass or fail', 'warn'); return; }
      if (!value.trim()) { toast('Enter the value found', 'warn'); return; }
      if (value.trim() === String(q.actual != null ? q.actual : '') && said === q.status) { toast('Nothing changed'); return; }
      const reason = limsAskReason('Reason for changing a QC result that was already ' + (q.status || 'pending') + ':');
      if (!reason) return;
      q.history = (Array.isArray(q.history) ? q.history : []).concat([{ at: nowISO(), by: S.currentUser.id, from: (q.actual != null ? q.actual : '—') + ' ' + (q.status || 'pending'), to: value.trim() + ' ' + said, reason }]).slice(-20);
      q.actual = value.trim(); q.status = said; q.by = S.currentUser.id; q.at = nowISO();
    }
    rows[at] = q;
    w.qc = rows; w.changeReason = (action === 'void' ? 'QC void: ' : 'QC changed: ') + (q.void ? q.void.reason : q.history[q.history.length - 1].reason);
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',w.id,before,{qc:rows,reason:w.changeReason});
    toast(action === 'void' ? 'QC made void' : 'QC result changed');
    render();
    if (action !== 'void' && q.status === 'fail') limsQcFailedSay(w);
  }
  // A QC check failed: the results on this worksheet may not be valid. Authorised ones already (and certificates) are listed (E2).
  async function limsQcFailedSay(w) {
    const results = await DB.all('results'), samples = Object.fromEntries((await DB.all('samples')).map(s => [s.id, s]));
    const hit = (w.samples || []).map(sid => currentResult(results, sid, w.test)).filter(r => r && r.status === 'authorised');
    if (!hit.length) return;
    const names = hit.map(r => (samples[r.sampleId] || {}).barcode || r.sampleId);
    toast('QC failed on ' + (w.code || 'this worksheet') + '. Authorised results from it: ' + names.slice(0, 8).join(', ') + (names.length > 8 ? ' and ' + (names.length - 8) + ' more' : '')
      + '. Reopen them' + (hit.some(r => (samples[r.sampleId] || {}).status === 'released') ? ' (some are on a certificate already)' : '') + ' and test them again.', 'warn', 15000);
  }

  window.limsWorksheetClose = async function(id) {
    if (limsOwnerOnly('close a worksheet')) return;
    const w = await DB.get('worksheets', id);
    if (!w || !(w.samples || []).length) { toast('This worksheet is empty: put samples on it before you close it', 'warn'); return; }
    const oldQc = w.qc || [], qc = limsQcTyped(w);
    if (!qc) return;
    const live = qcLive(qc);
    const open = live.filter(q => q.status !== 'pass' && q.status !== 'fail').length, failed = live.filter(q => q.status === 'fail').length;
    if (!live.length) { toast('There is no QC on this worksheet. Add at least one check (a blank, a check standard, a duplicate) and its result: without QC its results can’t be authorised.', 'warn', 8000); return; }
    if (open) { toast((open === 1 ? 'One QC result is' : open + ' QC results are') + ' still pending: enter the value and pass or fail before you close the worksheet', 'warn'); return; }
    if (failed && !confirm((failed === 1 ? 'One QC check' : failed + ' QC checks') + ' failed on this worksheet. Its results may not be valid, so they can’t be authorised: test the samples again on a new worksheet. Close it anyway?')) return;
    qc.forEach(q => { if (q.id == null || q.id === '') q.id = uid('qc'); });
    w.qc = qc;
    w.status = 'closed'; w.closed = nowISO();
    await DB.put('worksheets', w);
    await DB.audit('CLOSE','worksheet',id,{qc:oldQc},{closed:w.closed,qc:qc});
    toast('Worksheet closed');
    render();
  };

  // Re-run this batch (E6): a QC check failed, so its results may not be valid. A new open worksheet for the same test takes the same
  // samples, with the same QC checks to do again (rerunOf); this one is marked (rerunBy) and closed; and the samples' results from this
  // batch are sent back to be tested again: rejected, with the reason, so a new result is entered from the re-run. A sample already
  // authorised or released goes back with them (limsMoveSampleBack).
  window.limsWorksheetRerun = async function(id) {
    if (limsOwnerOnly('re-run a batch')) return;
    const w = await DB.get('worksheets', id);
    if (!w) { render(); return; }
    if (w.rerunBy) { toast('This batch has been re-run already', 'warn'); render(); return; }
    const failed = qcLive(w.qc).filter(q => q.status === 'fail');
    if (!failed.length) { toast('No QC check failed on this worksheet', 'warn'); render(); return; }
    const worksheets = await DB.all('worksheets'), results = await DB.all('results'), tests = await DB.all('tests');
    const sampleMap = Object.fromEntries((await DB.all('samples')).map(s => [s.id, s]));
    const ids = (Array.isArray(w.samples) ? w.samples : []).filter(sid => sampleMap[sid] && sampleMap[sid].status !== 'rejected');
    if (!ids.length) { toast('None of the samples on this worksheet can be tested again', 'warn'); return; }
    // (its results: those of its samples for its test that this worksheet stands for, none newer having taken the sample since)
    const back = results.filter(r => String(r.testId) === String(w.test) && ids.indexOf(r.sampleId) >= 0 && r.status !== 'rejected' && (worksheetOf(r, worksheets) || {}).id === w.id);
    const auth = back.filter(r => r.status === 'authorised').length, certs = back.some(r => (sampleMap[r.sampleId] || {}).status === 'released');
    const many = (n, one, more) => n === 1 ? one : n + ' ' + more;
    if (!confirm('Re-run ' + (w.code || 'this batch') + '? A new worksheet takes its ' + many(ids.length, 'sample', 'samples') + ' to be tested again.'
      + (back.length ? ' ' + many(back.length, 'The result', 'results') + ' from this batch ' + (back.length === 1 ? 'is' : 'are') + ' rejected'
        + (auth ? ' (' + auth + ' authorised' + (certs ? ', and on a certificate' : '') + ')' : '') + ': new results are entered from the re-run.' : '')
      + ' This worksheet is closed.')) return;
    const reason = 'Tested again: QC failed on ' + (w.code || 'its worksheet') + ' (' + [...new Set(failed.map(q => qcTypeWord(q.type)))].join(', ') + ')';
    const codes = new Set(worksheets.map(x => String(x.code || '')));
    let code = newWorksheetCode();
    for (let n = 0; codes.has(code) && n < 20; n++) code = newWorksheetCode();
    const t = tests.find(x => String(x.id) === String(w.test));
    const plan = qcLive(w.qc).map(q => ({ id: uid('qc'), type: q.type, expected: q.expected, actual: null, status: 'pending' }));
    const nw = { id: uid('ws'), code, test: w.test, testName: w.testName || (t ? (t.name || t.code || '') : ''), analyst: S.currentUser.id,
      opened: nowISO(), closed: null, samples: ids.slice(), qc: plan.length ? plan : [{ id: uid('qc'), type: 'blank', expected: '<LOD', actual: null, status: 'pending' }],
      status: 'open', rerunOf: w.id };
    await DB.put('worksheets', nw);
    await DB.audit('CREATE','worksheet',nw.id,null,nw);
    const was = Object.assign({}, w);
    w.rerunBy = nw.id; w.rerunAt = nowISO(); w.changeReason = 'Re-run on ' + code + ': QC failed';
    if (w.status === 'open') { w.status = 'closed'; w.closed = nowISO(); }
    await DB.put('worksheets', w);
    await DB.audit('RERUN','worksheet',w.id,was,{rerunBy:nw.id,status:w.status,reason:w.changeReason});
    for (const r of back) {
      const b = { value: r.value, qualifier: r.qualifier || '', unit: r.unit, status: r.status, analyst: r.analyst, reviewer: r.reviewer || null, authoriser: r.authoriser || null, authorised: r.authorised || null };
      const at = laterThan(r.reopened);   // (newer than its last reopen: the server takes the change from it, 0029)
      clearSignOff(r);
      r.status = 'rejected'; r.reopened = at; r.reopenedBy = S.currentUser.id; r.reopenReason = reason;
      r.rejected = at; r.rejectedBy = S.currentUser.id; r.rejectReason = reason;
      await DB.put('results', r);
      await DB.audit('REJECT','result',r.id,b,{status:'rejected',reason,rerun:nw.id});
    }
    for (const sid of [...new Set(back.map(r => r.sampleId))]) {
      const s = await DB.get('samples', sid);
      if (s && !(await limsMoveSampleBack(s, reason))) await limsSampleFollow(sid);
    }
    toast('Re-run on ' + code + ': ' + many(ids.length, 'one sample', 'samples') + ' to test again' + (back.length ? ', ' + many(back.length, 'one result', 'results') + ' sent back' : ''), 'ok', 6000);
    limsGo('worksheet', { id: nw.id });
  };

  // The worksheet on paper (E8): what was tested, the samples (with room for the readings), the QC checks and the reagent lots used,
  // with their warnings
  window.limsWorksheetPdf = async function(id) {
    const w = await DB.get('worksheets', id);
    if (!w) return;
    if (!window.jspdf || !window.jspdf.jsPDF) { toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.', 'warn'); return; }
    const t = await DB.get('tests', w.test);
    const sampleMap = Object.fromEntries((await DB.all('samples')).map(s => [s.id, s]));
    const userMap = Object.fromEntries((await DB.all('users')).map(u => [u.id, u.name]));
    const clientMap = Object.fromEntries((await DB.all('clients')).map(c => [c.id, c.name]));
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    const P = pdfSafe, PW = pdf.internal.pageSize.getWidth(), PH = pdf.internal.pageSize.getHeight(), M = 44;
    let y = 54, pages = 1;
    const write = (text, o) => {
      o = o || {};
      const style = () => { pdf.setFont('helvetica', o.bold ? 'bold' : 'normal'); pdf.setFontSize(o.size || 10); pdf.setTextColor(o.grey ? 110 : 30, o.grey ? 110 : 30, o.grey ? 110 : 30); };
      style();
      pdf.splitTextToSize(P(text), PW - 2 * M - (o.indent || 0)).forEach(l => {
        if (y > PH - 56) { pdf.addPage(); pages++; y = 54; style(); }
        pdf.text(l, M + (o.indent || 0), y); y += (o.size || 10) * 1.4;
      });
    };
    const lab = limsLab();
    write((lab.name || 'Laboratory') + ' · Worksheet ' + (w.code || ''), { bold: true, size: 16 });
    y += 4;
    write('Test: ' + (t ? (t.code ? t.code + ' · ' : '') + (t.name || '') : (w.testName || w.test || '—')) + (t && t.method ? '   ·   Method: ' + t.method + (t.methodVer ? ' (' + t.methodVer + ')' : '') : ''));
    write('Analyst: ' + (userMap[w.analyst] || '—') + '   ·   Opened: ' + fmtDT(w.opened) + '   ·   ' + (w.closed ? 'Closed: ' + fmtDT(w.closed) : 'Open'));
    if (w.rerunOf) write('A re-run of an earlier batch whose QC failed.', { grey: true });
    if (w.rerunBy) write('This batch was re-run after its QC failed: its results were sent back.', { bold: true });
    y += 8; write('Samples', { bold: true, size: 12 });
    const ss = Array.isArray(w.samples) ? w.samples : [];
    if (!ss.length) write('None', { grey: true });
    ss.forEach((sid, i) => { const s = sampleMap[sid] || {}; write((i + 1) + '.  ' + (s.barcode || sid) + (s.description ? '  ·  ' + cut(s.description, 60) : '') + (clientMap[s.clientId] ? '  ·  ' + clientMap[s.clientId] : '') + '      Reading: ____________', { indent: 6 }); });
    y += 8; write('QC checks', { bold: true, size: 12 });
    const qc = Array.isArray(w.qc) ? w.qc : [];
    if (!qc.length) write('None', { grey: true });
    qc.forEach(q => { if (!q || typeof q !== 'object') return; const pt = qcPoint(q);
      write(qcTypeWord(q.type) + '  ·  expected ' + (q.expected || '—') + '  ·  found ' + (q.actual != null && q.actual !== '' ? q.actual : '____________') + '  ·  ' + (q.void ? 'VOID: ' + (q.void.reason || '') : (q.status || 'pending'))
        + (pt && pt.unit === '%' ? '  ·  ' + (q.type === 'spike' ? 'recovery ' : 'difference ') + pt.v.toFixed(1) + ' %' : ''), { indent: 6 }); });
    y += 8; write('Reagent lots', { bold: true, size: 12 });
    const lots = (Array.isArray(w.lots) ? w.lots : []).filter(l => l && typeof l === 'object');
    if (!lots.length) write('None recorded', { grey: true });
    lots.forEach(l => write((l.name || '—') + '  ·  lot ' + (l.lot || '—') + '  ·  expires ' + fmtDate(dateOf(l.expiry)) + (l.warning ? '  ·  WARNING: ' + l.warning : ''), { indent: 6, bold: !!l.warning }));
    const printed = fmtDT(nowISO());
    for (let p = 1; p <= pages; p++) {
      pdf.setPage(p); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(120, 120, 120);
      pdf.text(P('Worksheet ' + (w.code || '') + ' · printed ' + printed), M, PH - 28);
      pdf.text('Page ' + p + ' of ' + pages, PW - M, PH - 28, { align: 'right' });
    }
    pdf.save(String(w.code || 'worksheet').replace(/[^A-Za-z0-9_-]+/g, '_') + '.pdf');
  };

  /* ---------- RESULTS ---------- */
  async function renderResults(root) {
    const results = await DB.all('results');
    const samples = await DB.all('samples');
    const tests = await DB.all('tests');
    const users = await DB.all('users');
    const sampleMap = Object.fromEntries(samples.map(s=>[s.id,s]));
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const clientMap = Object.fromEntries((await DB.all('clients')).map(c=>[c.id,c.name]));
    const owner = limsCanSignOff(), canAdd = limsCanAddResult(), me = S.currentUser ? S.currentUser.id : null;

    let list = results.slice();
    const f = S.params.filter;
    const count = (st) => results.filter(r => r.status === st).length;
    if (f === 'pending-review' || f === 'entered' || f === 'reviewed') list = list.filter(r => r.status === f);
    else if (S.params.sampleId) list = list.filter(r => r.sampleId === S.params.sampleId);
    list.sort((a, b) => (Date.parse(b.entered || '') || 0) - (Date.parse(a.entered || '') || 0));

    // sample-restricted entry view
    let entryForSample = null;
    if (S.params.sampleId) {
      entryForSample = sampleMap[S.params.sampleId];
    }
    const ctx = entryForSample ? await entryCtx() : null;
    // The search (H8) in the list of all results: sample number, test, client, status or analyst. A sample's own results (under its
    // entry form) are few: they page, without a search.
    const found = entryForSample ? list : listFind('results', list, r => { const sp = sampleMap[r.sampleId], t = testMap[r.testId], i = resInfo(r, t);
      return [sp ? sp.barcode : r.sampleId, i.code, i.name, sp ? clientMap[sp.clientId] : '', statusWord(r.status), statusWordEn(r.status), userMap[r.analyst]].join(' '); });
    const page = listPage(entryForSample ? 'sampleResults' : 'results', found);
    const tab = (on, params, label) => `<button class="lims-btn ${on?'primary':''}" aria-pressed="${on?'true':'false'}"${go('results', params)}>${esc(label)}</button>`;
    const withN = (k, en, n) => tt(k, en).replace('{n}', n);

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.results', 'Results'),view:'results'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${entryForSample ? esc((canAdd&&(owner||!limsSampleClosed(entryForSample)) ? tt('lims.resultsEntryFor', 'Results entry — {x}') : tt('lims.resultsFor', 'Results — {x}')).replace('{x}', asIs(entryForSample.barcode))) : esc(tt('lims.results', 'Results'))} <span class="lims-count">${found.length}</span></h2>
        ${entryForSample ? '' : listSearch('results', tt('lims.searchResults', 'Search sample, test, client, status or analyst'))}
        <div style="flex:1"></div>
        ${tab(!f, {}, tt('lims.all', 'All'))}
        ${tab(f==='entered', { filter: 'entered' }, withN('lims.enteredN', 'Entered ({n})', count('entered')))}
        ${tab(f==='pending-review', { filter: 'pending-review' }, withN('lims.waitingReviewN', 'Waiting for review ({n})', count('pending-review')))}
        ${tab(f==='reviewed', { filter: 'reviewed' }, withN('lims.toAuthoriseN', 'To authorise ({n})', count('reviewed')))}
      </div>

      ${entryForSample ? batchBar(entryForSample, results, ctx) : ''}
      ${entryForSample ? renderResultsEntryForm(entryForSample, list, testMap, ctx) : ''}

      <table class="lims-table">
        <thead><tr><th>${esc(tt('lims.sample', 'Sample'))}</th><th>${esc(tt('lims.test', 'Test'))}</th><th>${esc(tt('lims.value', 'Value'))}</th><th>${esc(tt('lims.flag', 'Flag'))}</th><th>${esc(tt('lims.status', 'Status'))}</th><th>${esc(tt('lims.analyst', 'Analyst'))}</th><th>${esc(tt('lims.reviewer', 'Reviewer'))}</th><th>${esc(tt('lims.authoriser', 'Authoriser'))}</th><th>${esc(tt('lims.actions', 'Actions'))}</th></tr></thead>
        <tbody>${page.rows.map(r => {
          const sp = sampleMap[r.sampleId]; const t = testMap[r.testId];
          const statCls = r.status==='authorised'?'authorised':(r.status==='pending-review'||r.status==='reviewed'?'review':(r.status==='rejected'?'fail':'in-progress'));
          const said = r.status==='rejected' ? r.rejectReason : r.reopenReason;
          const self = r.selfAuthorised || r.selfReviewed;
          const mine = !owner && canAdd && !!me && r.analyst === me;   // (an operator's own result: theirs to send for review or take back, E4)
          return `<tr>
            <td><a href="#"${go('sample', { id: r.sampleId })}><strong>${esc(sp?sp.barcode:r.sampleId)}</strong></a></td>
            <td title="${esc(resInfo(r, t).name)}">${esc(resInfo(r, t).code)}</td>
            <td>${esc(resText(r))} ${esc(r.unit)}</td>
            <td>${flagChip(r, t)}</td>
            <td>${chip(statusWord(r.status), statCls)}${said?`<div style="color:var(--muted);font-size:11px;">${r.status==='rejected'?'':esc(tt('lims.reopenedNote', 'Reopened')) + ': '}${esc(said)}</div>`:''}${self?`<div style="color:var(--muted);font-size:11px;">${esc(r.selfAuthorised ? tt('lims.selfAuthorised', 'Authorised by the analyst') : tt('lims.selfReviewed', 'Reviewed by the analyst'))}</div>`:''}${r.amended?`<div style="color:var(--muted);font-size:11px;">${esc(tt('lims.changedOn', 'Changed {date}').replace('{date}', fmtDT(r.amended)))}${r.changeReason?': '+esc(r.changeReason):''}</div>`:''}${notesHtml(r)}</td>
            <td>${esc(userMap[r.analyst]||'')}</td>
            <td>${esc(userMap[r.reviewer]||r.reviewerName||'—')}</td>
            <td>${esc(userMap[r.authoriser]||r.authoriserName||'—')}</td>
            <td>
              ${owner && r.status==='entered'?`<button class="lims-btn"${act('limsResultSubmit', r.id)}>${esc(tt('lims.submit', 'Submit'))}</button>`:''}
              ${mine && r.status==='entered'?`<button class="lims-btn"${act('limsResultSubmit', r.id)}>${esc(tt('lims.sendForReview', 'Send for review'))}</button>`:''}
              ${mine && r.status==='pending-review'?`<button class="lims-btn ghost"${act('limsResultTakeBack', r.id)}>${esc(tt('lims.takeBack', 'Take back'))}</button>`:''}
              ${owner && r.status==='pending-review'?`<button class="lims-btn"${act('limsResultReview', r.id, true)}>✓ ${esc(tt('lims.review', 'Review'))}</button>`:''}
              ${owner && r.status==='reviewed'?`<button class="lims-btn primary"${act('limsResultAuthorise', r.id)}>🔒 ${esc(tt('lims.authorise', 'Authorise'))}</button>`:''}
              ${owner && ['reviewed','authorised'].includes(r.status)?`<button class="lims-btn ghost"${act('limsResultReopen', r.id)}>↩ ${esc(tt('lims.reopen', 'Reopen'))}</button>`:''}
              ${owner && ['pending-review','reviewed','authorised'].includes(r.status)?`<button class="lims-btn ghost"${act('limsResultReject', r.id)}>✕ ${esc(tt('lims.reject', 'Reject'))}</button>`:''}
              ${!owner && !(mine && ['entered','pending-review'].includes(r.status)) && ['entered','pending-review','reviewed'].includes(r.status)?`<span style="color:var(--muted);font-size:12px;white-space:nowrap;">${esc(tt('lims.waitingForOwner', 'Waiting for an owner'))}</span>`:''}
              ${canAdd && r.status==='rejected'?`<button class="lims-btn ghost"${act('limsResultRaiseNc', r.id)}>${esc(tt('lims.raiseNc', 'Raise a nonconformance'))}</button>`:''}
            </td>
          </tr>`;
        }).join('') || listNone(entryForSample ? 'sampleResults' : 'results', 9, esc(tt('lims.noResults', 'No results')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  // What a result says beside its value (B5, C3, C6, D5), in lines for the screen: past its holding time, an instrument used though
  // it wasn't fit for use, signed without a current competency, an acute-health failure and who was told.
  function resultNotes(r) {
    const out = [];
    if (!r) return out;
    const h = r.holdExceeded, i = r.instrumentOverride, c = r.competenceOverride, f = r.failNote;
    if (h && typeof h === 'object' && h.limit != null) out.push('Recorded ' + (h.hours != null ? hoursWord(h.hours) + ' after sampling, ' : '') + 'past its ' + h.limit + '-hour holding time');
    if (i && typeof i === 'object' && i.reason) out.push('Instrument ' + (INST_WORDS[i.state] || i.state || 'not fit for use') + ', used by ' + (i.byName || 'an owner') + ': ' + i.reason);
    if (c && typeof c === 'object' && c.reason) out.push((c.step === 'authorise' ? 'Authorised' : 'Reviewed') + ' by ' + (c.byName || 'an owner') + ' without a current competency: ' + c.reason);
    if (f && typeof f === 'object' && (f.told || f.comment)) out.push('Failure reported' + (f.told ? ' to ' + f.told : '') + howSaid(f.how) + (f.toldAt ? ', ' + fmtDT(f.toldAt) : '') + (f.comment ? '. ' + f.comment : ''));
    return out;
  }
  const notesHtml = (r) => resultNotes(r).map(x => `<div style="color:var(--muted);font-size:11px;">${esc(x)}</div>`).join('');

  // An operator doesn't add to a sample that is finished: a certificate may already stand on it.
  const limsSampleClosed = (s) => !!s && (s.status === 'authorised' || s.status === 'released');
  const LIMS_SAMPLE_CLOSED = 'This sample is finished. Only an owner can add to it.';
  const LIMS_ROLE_LOADING = 'Still checking your account…';

  // Results entry (D2, D5, E4): the result entry form (one sample, a row per test) and a worksheet's grid (one test, a row per sample)
  // are drawn by the same row builder and saved by the same code. ctx: who is entering, and the instruments with their calibrations.
  async function entryCtx() {
    return { owner: limsCanSignOff(), canAdd: limsCanAddResult(), me: S.currentUser ? S.currentUser.id : null,
      instruments: await DB.all('instruments'), calibrations: await DB.all('calibrations') };
  }
  // An operator's own result before review (0030): theirs to correct, send for review, or take back from review
  const ownOpen = (r, me) => !!r && !!me && r.analyst === me && ['entered','pending','pending-review'].includes(r.status || 'entered');
  // May this result be typed in? An owner: any (an authorised one is reopened first). An operator: a new one, or their own before
  // review, on a sample still open. Nobody: a rejected sample's.
  function entryOpen(ctx, s, r) {
    if (s && s.status === 'rejected') return false;
    if (ctx.owner) return true;
    return !!ctx.canAdd && !limsSampleClosed(s) && (!r || ownOpen(r, ctx.me));
  }
  // The instrument picker (D5): the instruments linked to the test first, then every other one in use, each with its calibration
  // state. One that isn't fit for use (overdue, failed, paused, retired, no dates) can't be picked by an operator; an owner may, and
  // gives the reason on saving. A value typed before v194, or an instrument removed since, still shows as it was.
  function instSelectHtml(ctx, tid, current, dis, label) {
    current = current == null ? '' : String(current);
    const mine = (i) => String(i.id) === current;
    const all = (ctx.instruments || []).filter(i => i && i.id != null).slice().sort((a, b) => String(a.name || a.id).localeCompare(String(b.name || b.id)));
    const linked = (i) => Array.isArray(i.tests) && i.tests.map(String).includes(String(tid));
    const shown = (i) => mine(i) || String(i.status || '') !== 'retired' || (ctx.owner && linked(i));
    const opt = (i) => {
      const st = limsInstrumentState(i, ctx.calibrations), off = !st.usable && !ctx.owner && !mine(i);
      return `<option value="${esc(i.id)}"${mine(i) ? ' selected' : ''}${off ? ' disabled' : ''}>${esc(instName(i))} · ${esc(instStateText(st))}</option>`;
    };
    const forTest = all.filter(i => linked(i) && shown(i)), other = all.filter(i => !linked(i) && shown(i));
    const known = all.some(mine);
    return `<select class="res-inst" aria-label="${esc(label || tt('lims.instrument', 'Instrument'))}" style="width:auto;max-width:220px;" ${dis}><option value="">— ${esc(tt('lims.noneOption', 'none'))} —</option>`
      + (current && !known ? `<option value="${esc(current)}" selected>${esc(current)} ${esc(tt('lims.asTypedBefore', '(as typed before)'))}</option>` : '')
      + (forTest.length ? `<optgroup label="${esc(tt('lims.forThisTest', 'For this test'))}">${forTest.map(opt).join('')}</optgroup>` : '')
      + (other.length ? (forTest.length ? `<optgroup label="${esc(tt('lims.other', 'Other'))}">${other.map(opt).join('')}</optgroup>` : other.map(opt).join('')) : '')
      + '</select>';
  }
  // One row of results entry: first is the first cell (the test on the form, the sample on a grid). { html, editable }
  function entryRowHtml(ctx, s, tid, t, r, first, grid) {
    const sid = grid ? ` data-sid="${esc(s.id)}"` : '';
    if (!t && !r) return { editable: false, html: `<tr data-tid="${esc(tid)}"${sid}><td colspan="6">${first} <span style="color:var(--muted);font-size:12px;">(${esc(tt('lims.notInCatalogueEntry', 'no longer in the catalogue: it can’t be entered'))})</span></td></tr>` };
    const i = t ? resInfo(null, t) : resInfo(r, t);   // (a new value is judged by the catalogue as it is now)
    // The fields' names (J2): the test, and on a worksheet's grid (a row per sample) the sample too
    const what = grid ? i.name + ', ' + (s.barcode || s.id) : i.name, named = (k, en) => esc(tt(k, en).replace('{what}', asIs(what)));
    const locked = !entryOpen(ctx, s, r) || (r && r.status === 'authorised');
    const dis = locked ? 'disabled' : '';
    const choice = t ? isChoiceTest(t) : isChoiceResult(r);   // (D7: one of the test's choices, not a number)
    let value;
    if (choice) {
      const list = t ? choicesOf(t) : (Array.isArray(r.choices) ? r.choices : []);
      const saved = r ? resText(r) : '', known = !!saved && list.some(c => sameWord(c.text, saved));
      value = `<select class="res-choice" aria-label="${named('lims.resultFor', 'Result for {what}')}" style="width:auto;max-width:200px;" ${dis}><option value="">${saved && !known ? esc(saved) + ' ' + esc(tt('lims.asSaved', '(as saved)')) : '—'}</option>${list.map(c => `<option value="${esc(c.text)}"${known && sameWord(c.text, saved) ? ' selected' : ''}>${esc(c.text)}</option>`).join('')}</select>`;
    } else {
      value = `<select class="res-q" aria-label="${named('lims.qualifierFor', 'Exactly, less than, or more than: {what}')}" style="width:auto;" ${dis}><option value="">=</option><option value="<"${r&&r.qualifier==='<'?' selected':''}>&lt;</option><option value=">"${r&&r.qualifier==='>'?' selected':''}>&gt;</option></select> <input class="res-val" type="text" inputmode="decimal" autocomplete="off" aria-label="${named('lims.valueFor', 'Value for {what}')}" value="${r&&r.value!=null?esc(r.text&&Number(r.text)===Number(r.value)?r.text:r.value):''}" style="width:110px;" ${dis}>`;
    }
    const lq = limNum(t ? t.loq : (r && r.loq));
    const hold = limNum(t && t.holdHours);
    return { editable: !locked, html: `<tr data-tid="${esc(tid)}"${sid}>
      <td>${first}</td>
      <td style="white-space:nowrap;">${value}</td>
      <td>${esc(i.unit)}</td>
      <td>${esc(choice ? specOf(i, true) : specText(i.min, i.max))}${!choice&&lq!=null&&lq>0?`<div style="color:var(--muted);font-size:11px;">LOQ ${esc(lq)}</div>`:''}${hold!=null&&hold>0?`<div style="color:var(--muted);font-size:11px;">${esc(tt('lims.holdH', 'Hold {n} h').replace('{n}', hold))}</div>`:''}</td>
      <td>${instSelectHtml(ctx, tid, r ? r.instrumentId : '', dis, tt('lims.instrumentFor', 'Instrument for {what}').replace('{what}', asIs(what)))}</td>
      <td>${r ? chip(statusWord(r.status), r.status==='authorised'?'authorised':'review') + notesHtml(r) : `<span style="color:var(--muted);font-size:12px;">${esc(tt('lims.notSaved', 'Not saved'))}</span>`}</td>
    </tr>` };
  }
  const ENTRY_HINT = 'Nothing found? Choose &lt; and enter the reporting limit (or type &lt;0.001). Too many to count? Choose &gt; and enter the most the method can count (or type &gt;2000).';
  const entryNote = (ctx, closed) => ctx.owner ? '' : !ctx.canAdd ? (limsAppRole() ? 'Your account can view results, not enter them.' : LIMS_ROLE_LOADING)
    : closed ? LIMS_SAMPLE_CLOSED : 'A saved result goes to an owner for review. You can correct it, or take it back from review, until it is reviewed.';

  // The column headings of the entry form and grid (the first: the test on the form, the sample on a grid)
  const entryHeads = (first) => [first, tt('lims.value', 'Value'), tt('lims.unit', 'Unit'), tt('lims.spec', 'Spec'), tt('lims.instrument', 'Instrument'), tt('lims.status', 'Status')].map(x => '<th>' + esc(x) + '</th>').join('');
  function renderResultsEntryForm(sample, existingResults, testMap, ctx) {
    ctx = ctx || { owner: limsCanSignOff(), canAdd: limsCanAddResult(), me: S.currentUser ? S.currentUser.id : null, instruments: [], calibrations: [] };
    const owner = ctx.owner, canAdd = ctx.canAdd, closed = limsSampleClosed(sample);
    const note = entryNote(ctx, closed);
    let editable = 0;
    const rows = (sample.tests || []).map(tid => {
      const t = testMap[tid], r = currentResult(existingResults, sample.id, tid);
      const i = (t || r) ? (t ? resInfo(null, t) : resInfo(r, t)) : null;
      const row = entryRowHtml(ctx, sample, tid, t, r, i ? `<strong>${esc(i.code)}</strong> ${esc(i.name)}` : esc(tid), false);
      if (row.editable) editable++;
      return row.html;
    }).join('');
    return `
      <div class="lims-card" id="limsEntry">
        <div class="lims-section-title">${esc(owner ? tt('lims.enterUpdateResults', 'Enter / update results') : (canAdd&&!closed ? tt('lims.enterResults', 'Enter results') : tt('lims.results', 'Results')))}</div>
        ${note?`<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${note}</p>`:''}
        ${canAdd&&(owner||!closed)?`<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${ENTRY_HINT}${owner?' An authorised result is changed by reopening it in the list below.':''}</p>`:''}
        <table class="lims-table compact">
          <thead><tr>${entryHeads(tt('lims.test', 'Test'))}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
        ${editable ? `<div style="margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><button class="lims-btn primary"${act('limsResultSaveAll', sample.id, EL)}>💾 ${esc(tt('lims.saveAll', 'Save all'))}</button><span style="color:var(--muted);font-size:12px;">${esc(tt('lims.saveAllNote', 'Saves every value you typed above. An empty box is left as it is.'))}</span></div>` : ''}
      </div>
    `;
  }

  // An entry grid for one test on a worksheet (D2): a row per sample, with the inputs, checks and Save all of the result entry form
  // (the same code). Drawn into host, and drawn again there after a save. A result saved from it records the worksheet (worksheetId):
  // its QC is the one that counts for the result. opts: { worksheetId, testId, sampleIds }.
  const GRIDS = {};
  async function limsEntryGrid(host, opts) {
    if (!host) return;
    opts = opts || {};
    const gid = 'limsGrid-' + String(opts.worksheetId || 'grid').replace(/[^A-Za-z0-9_-]/g, '_');
    GRIDS[gid] = { host, opts };
    const ctx = await entryCtx();
    const t = opts.testId != null ? await DB.get('tests', opts.testId) : null;
    const results = await DB.all('results');
    const sMap = Object.fromEntries((await DB.all('samples')).map(s => [s.id, s]));
    const ids = (Array.isArray(opts.sampleIds) ? opts.sampleIds : []).filter((id, k, a) => sMap[id] && a.indexOf(id) === k);
    let editable = 0;
    const rows = ids.map(sid => {
      const s = sMap[sid], r = currentResult(results, sid, opts.testId);
      const row = entryRowHtml(ctx, s, opts.testId, t, r, `<strong>${esc(s.barcode || s.id)}</strong> <span style="color:var(--muted);font-size:12px;">${esc(cut(s.description, 40))}</span>`, true);
      if (row.editable) editable++;
      return row.html;
    }).join('');
    const i = t ? resInfo(null, t) : { code: '', name: String(opts.testId || '') };
    const note = entryNote(ctx, false);
    host.innerHTML = `<div class="lims-entry-grid" id="${esc(gid)}">
      <div class="lims-section-title">${esc(tt('lims.resultsOf', 'Results: {x}').replace('{x}', asIs([i.code, i.name].filter((x, k, all) => x && (k === 0 || String(x).toLowerCase() !== String(all[0] || '').toLowerCase())).join(' '))))}</div>
      ${note ? `<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${note}</p>` : ''}
      ${editable && t && !isChoiceTest(t) ? `<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${ENTRY_HINT}</p>` : ''}
      <table class="lims-table compact">
        <thead><tr>${entryHeads(tt('lims.sample', 'Sample'))}</tr></thead>
        <tbody>${rows || `<tr><td colspan="6">${esc(tt('lims.noSamplesOnWs', 'No samples on this worksheet'))}</td></tr>`}</tbody>
      </table>
      ${editable ? `<div style="margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><button class="lims-btn primary"${act('limsGridSaveAll', gid, EL)}>💾 ${esc(tt('lims.saveAll', 'Save all'))}</button><span style="color:var(--muted);font-size:12px;">${esc(tt('lims.saveAllNote', 'Saves every value you typed above. An empty box is left as it is.'))}</span></div>` : ''}
    </div>`;
  }
  window.limsEntryGrid = limsEntryGrid;
  window.limsGridSaveAll = async function(gid, btn) {
    const g = GRIDS[gid];
    if (!g) { render(); return; }
    const box = document.getElementById(gid);
    const rows = box ? Array.from(box.querySelectorAll('tr[data-sid]')) : [];
    const redraw = async () => { await limsEntryGrid(g.host, g.opts); };
    await saveEntries(rows.map(row => ({ row, sampleId: row.getAttribute('data-sid'), testId: row.getAttribute('data-tid') })),
      { worksheetId: g.opts.worksheetId || null, btn, redraw, grid: true });
  };

  // Save all (D1): every value typed on the form, checked first, then saved together (one Save no longer wipes what was typed in the
  // other rows). A saved result that changes needs a reason (B6): who entered it, when, and what it was stay on it (amendments).
  window.limsResultSave = function(sampleId) { return window.limsResultSaveAll(sampleId); };   // (a screen still showing the old button)
  window.limsResultSaveAll = async function(sampleId, btn) {
    if (!limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not enter them' : LIMS_ROLE_LOADING, 'warn'); return; }
    if (btn && btn.disabled) return;
    const owner = limsCanSignOff();
    const s = await DB.get('samples', sampleId);
    if (!s) { toast('Sample not found', 'warn'); return; }
    if (!owner && limsSampleClosed(s)) { toast(LIMS_SAMPLE_CLOSED, 'warn'); return; }
    if (s.status === 'rejected') { toast('This sample was rejected: it isn’t tested', 'warn'); return; }
    const rows = Array.from(document.querySelectorAll('#limsEntry tr[data-tid]'));
    await saveEntries(rows.map(row => ({ row, sampleId, testId: row.getAttribute('data-tid') })), { btn });
  };

  // The one saving code of results entry. items: [{ row, sampleId, testId }]; opts: { worksheetId, btn, redraw, grid }. Everything is
  // checked before anything is saved. True when something was saved.
  async function saveEntries(items, opts) {
    opts = opts || {};
    const btn = opts.btn;
    if (!limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not enter them' : LIMS_ROLE_LOADING, 'warn'); return false; }
    if (btn && btn.disabled) return false;
    const owner = limsCanSignOff(), me = S.currentUser.id;
    const redraw = () => (opts.redraw ? opts.redraw() : render());
    const all = await DB.all('results');
    const sampleOf = {};
    const changes = [];
    for (const it of items) {
      const row = it.row, sampleId = it.sampleId, testId = it.testId;
      const pickOne = row.querySelector('.res-choice'), input = pickOne || row.querySelector('.res-val');
      if (!input || input.disabled || !String(input.value).trim()) continue;
      const s = sampleOf[sampleId] || (sampleOf[sampleId] = await DB.get('samples', sampleId));
      if (!s) { toast('Sample not found', 'warn'); return false; }
      const test = await DB.get('tests', testId);
      const r = currentResult(all, sampleId, testId);
      const pick = row.querySelector('.res-q'), instEl = row.querySelector('.res-inst');
      const inst = (instEl && String(instEl.value).trim()) || null;
      const i = resInfo(r, test), label = (opts.grid ? (s.barcode || sampleId) + ' ' : '') + (i.name || testId);
      const choice = test ? isChoiceTest(test) : isChoiceResult(r);
      const typed = choice ? parseChoice(input.value, test ? choicesOf(test) : i.choices) : parseResult(input.value, pick && pick.value);
      if (typed.error) { toast(label + ': ' + typed.error, 'warn', 6000); try { input.focus(); } catch (_) {} return false; }
      if (s.status === 'rejected') { toast((s.barcode || 'This sample') + ' was rejected: it isn’t tested', 'warn'); return false; }
      if (!owner && limsSampleClosed(s)) { toast((opts.grid ? (s.barcode || '') + ': ' : '') + LIMS_SAMPLE_CLOSED, 'warn'); return false; }
      if (r && !owner && !ownOpen(r, me)) continue;   // (locked on the form: an owner's to change)
      if (r && r.status === 'authorised') continue;
      if (!test && !r) { toast(label + ' is no longer in the catalogue, so a result can’t be judged or saved', 'warn', 5000); return false; }
      // What it is tested and judged by goes on the result (a test deleted meanwhile: what the result has)
      const snap = test ? snapOf(test) : Object.assign({ testCode: i.code, testName: i.name, method: i.method, unit: i.unit, specMin: i.min, specMax: i.max, sansClass: i.sans, micro: i.micro, lod: i.lod, loq: i.loq, mu: i.mu },
        i.acc == null ? {} : { accredited: i.acc }, choice ? { resultType: 'choice', choices: i.choices } : {});
      let q = typed.q || '', n = choice ? null : typed.n, text = typed.text;
      if (!choice) {
        if (n < 0 && startsAtZero(test, snap)) { toast('A reading below 0 can’t be reported for ' + (snap.testName || 'this test') + ', which starts at 0. If nothing was found, choose < and enter the reporting limit.', 'warn', 7000); return false; }
        // Below what the method can quantify (D4): reported as "<LOQ" when the analyst agrees
        if (!q && snap.loq != null && snap.loq > 0 && n < snap.loq
            && confirm(label + ': ' + text + ' is below the limit of quantification (' + snap.loq + (snap.unit ? ' ' + snap.unit : '') + ').\n\nReport it as <' + snap.loq + '?')) { q = '<'; n = snap.loq; text = String(snap.loq); }
      }
      if (r && resText(r) === resText({ value: n, qualifier: q, text }) && (r.instrumentId || null) === inst) continue;
      changes.push({ s, sampleId, testId, test, r, snap, q, n, text, inst, label, choice });
    }
    if (!changes.length) { toast('Nothing to save: type a value first, or nothing changed'); return false; }
    // The instrument (D5): one not fit for use can't be used by an operator; an owner may, giving the reason (once per instrument)
    const instruments = await DB.all('instruments'), calibrations = await DB.all('calibrations');
    const asked = {};
    for (const c of changes) {
      if (!c.inst || (c.r && (c.r.instrumentId || null) === c.inst)) continue;   // (none, or the one it was saved with)
      const ins = instruments.find(x => x && String(x.id) === String(c.inst));
      if (!ins) continue;   // (one typed before v194: kept as it was)
      const st = limsInstrumentState(ins, calibrations);
      if (st.usable) continue;
      const what = instName(ins) + ': ' + instStateText(st);
      if (!owner) { toast(c.label + ': ' + what + ', so it can’t be used. Choose another instrument, or ask an owner.', 'warn', 8000); return false; }
      if (!asked[ins.id]) {
        const why = limsAskReason(what + '. To use it anyway, give the reason (it is kept on the result):');
        if (!why) return false;
        asked[ins.id] = { by: me, byName: S.currentUser.name, at: nowISO(), reason: why, state: st.state, instrumentId: String(ins.id) };
      }
      c.instOverride = asked[ins.id];
    }
    const edits = changes.filter(c => c.r);
    let reason = null;
    if (edits.length) {
      reason = limsAskReason((edits.length === 1 ? 'You are changing a saved result: ' + edits[0].label + ' ' + resText(edits[0].r) : 'You are changing ' + edits.length + ' saved results')
        + '. Who entered it and what it was stay on record.\n\nReason for the change:');
      if (!reason) return false;
    }
    for (const c of changes.filter(c => !c.r)) {
      if (await limsServerHasResult(c.sampleId, c.testId)) {
        toast('Another phone has already saved a result for ' + c.label + ', so nothing was saved. This phone now shows that result: change it there if it needs changing.', 'warn', 8000);
        await redraw(); return false;
      }
    }
    // Holding time (C3): a new result recorded past its test's holding time says so (and so does the certificate)
    const late = [];
    changes.forEach(c => {
      if (c.r) return;
      const h = holdCheck(c.s, c.test);
      if (!h) return;
      if (!h.missing) c.hold = { hours: h.hours, limit: h.limit };
      late.push(holdText((opts.grid ? (c.s.barcode || c.sampleId) + ' ' : '') + (c.snap.testName || c.testId), h));
    });
    // Competence (B5): entering a test you aren't authorised for is allowed (training, witnessed work); you are told
    const mine = await limsMyCompetences(changes.map(c => c.testId));
    const unskilled = mine ? [...new Set(changes.filter(c => !mine[c.testId].ok).map(c => c.snap.testName || c.testId))] : [];
    if (btn) btn.disabled = true;
    const saved = [];
    for (const c of changes) {
      const flag = c.choice ? judgeChoice(c.snap.choices, c.text) : judge(c.q, c.n, c.snap.specMin, c.snap.specMax, c.snap.micro);
      let r = c.r, before = null;
      if (!r) {
        r = Object.assign({ id: uid('r'), sampleId: c.sampleId, testId: c.testId, value: c.n, qualifier: c.q, text: c.text, analyst: me, reviewer:null, authoriser:null, entered: nowISO(), reviewed:null, authorised:null, status: owner?'entered':'pending-review', instrumentId: c.inst, flag }, c.snap);   // (an operator's goes for review at once: 0010)
        if (opts.worksheetId) r.worksheetId = opts.worksheetId;
        if (c.hold) r.holdExceeded = c.hold;
        if (c.instOverride) r.instrumentOverride = c.instOverride;
      } else {
        before = { value: r.value, qualifier: r.qualifier || '', text: r.text || null, unit: r.unit, flag: r.flag, status: r.status, analyst: r.analyst, reviewer: r.reviewer || null, instrumentId: r.instrumentId || null };
        const was = resText(r) + (r.unit ? ' ' + r.unit : ''), now = resText({ value: c.n, qualifier: c.q, text: c.text }) + (c.snap.unit ? ' ' + c.snap.unit : '');
        r.amendments = (Array.isArray(r.amendments) ? r.amendments : []).concat([{ at: nowISO(), by: me, byName: S.currentUser.name, from: was, to: now, reason }]).slice(-20);
        // (who entered it and when stay: the server keeps them too, and stamps who changed it and when)
        Object.assign(r, c.snap, { value: c.n, qualifier: c.q, text: c.text, instrumentId: c.inst, flag, changeReason: reason, amendedBy: me, amended: nowISO() });
        if (!c.choice) { delete r.resultType; delete r.choices; }   // (a number now, whatever it was)
        if (c.instOverride) r.instrumentOverride = c.instOverride; else if (before.instrumentId !== c.inst) delete r.instrumentOverride;
        if (opts.worksheetId) r.worksheetId = opts.worksheetId;
        if (r.failNote && r.failNote.value !== resText(r)) delete r.failNote;   // (it was about the value before)
        if (owner) { clearSignOff(r); r.status = 'entered'; }   // whoever reviewed it saw another value (an operator's own keeps its step: E4)
      }
      // The sample follows (C5), before the result: a sample still queued goes to the back of the queue when it is written again, and
      // sample_results.sample_id references it.
      await limsSampleFollow(c.sampleId, r);
      await DB.put('results', r);
      await DB.audit('SAVE','result',r.id,before,{sampleId:c.sampleId,testId:c.testId,test:r.testName,value:c.n,qualifier:c.q,text:c.text,unit:r.unit,flag,status:r.status,reason:reason||undefined,
        worksheetId:opts.worksheetId||undefined,holdExceeded:c.hold||undefined,instrumentOverride:c.instOverride||undefined});
      saved.push(r);
    }
    await redraw();
    if (late.length) toast(late.join('. ') + '. ' + (changes.some(c => c.hold) ? 'The result says so, and so will its certificate.' : 'Record the time of sampling on the sample.'), 'warn', 9000);
    if (unskilled.length) toast('Your competency record doesn’t authorise you for ' + missingText(unskilled) + '. Saved all the same: it is checked at review.', 'warn', 7000);
    const fails = saved.filter(r => r.flag === 'fail').length, unjudged = saved.filter(r => r.flag === 'none' && judgeable(r, resInfo(r, null))).length;
    let sent = false;
    if (!owner) {
      const away = window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.whenSent === 'function' ? saved.map(r => window.HG_LIMS_SYNC.whenSent('results', r.id)).filter(Boolean) : [];
      if (away.length) sent = await Promise.race([Promise.all(away).then(a => a.every(Boolean)), new Promise(res => setTimeout(() => res(false), 6000))]);
    }
    const unsent = navigator.onLine === false || !!window.__hgOfflineSession;   // (it waits in the queue)
    const waiting = saved.some(r => r.status === 'pending-review'), kept = !owner && !waiting;   // (an operator's own correction before sending: still theirs)
    toast((saved.length === 1 ? 'Result saved' : saved.length + ' results saved') + (fails ? ' · ⚠ ' + fails + ' out of spec' : '') + (unjudged ? ' · ' + unjudged + ' can’t be judged against the limit' : '')
      + (owner || kept ? '' : sent ? ' · sent for review' : unsent ? ' · goes for review once you’re online' : ' · goes for review once it reaches the server'), fails || unjudged ? 'warn' : 'info', fails || unjudged ? 7000 : 3500);
    return true;
  }

  // A new result where the server already has one for the same test, saved on another phone and not here yet: the server takes it
  // from an owner (0021 stops an operator's only), and the sample would have two results that count. Asked of the server when it
  // can be (four seconds at most: else it can't be told). True: it has one, and this phone has been brought up to date.
  async function limsServerHasResult(sampleId, testId) {
    const api = window.HG_DB && window.HG_DB.sample_results, org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    if (!api || typeof api.listAll !== 'function' || !org || navigator.onLine === false || window.__hgOfflineSession) return false;
    let rows = null, pending = new Set();
    try { rows = await Promise.race([api.listAll({ organisation_id: org, sample_id: sampleId, test_code: testId }), new Promise(res => setTimeout(() => res(null), 4000))]); } catch (_) {}
    try { pending = window.HG_DB._pendingKeys ? window.HG_DB._pendingKeys() : pending; } catch (_) {}
    // (one this phone has a change for on its way up, a rejection, say, is this phone's to settle)
    const live = (Array.isArray(rows) ? rows : []).filter(x => x && String(x.sample_id) === String(sampleId) && String(x.test_code) === String(testId) && !x.deleted_at
      && (x.status || (x.payload && x.payload.status)) !== 'rejected' && !pending.has('sample_results:' + x.id));
    if (!live.length) return false;
    try { if (window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.pullAll === 'function') await window.HG_LIMS_SYNC.pullAll(['results']); } catch (_) {}
    return true;
  }

  function clearSignOff(r) {
    r.reviewer = null; r.reviewed = null; r.authoriser = null; r.authorised = null;
    ['reviewerName','authoriserName','authoriserSig','selfReviewed','selfAuthorised','competenceOverride'].forEach(k => { delete r[k]; });
  }
  const LIMS_MOVED_ON = 'This result has changed since. Check it again.';
  // Everyone in the company with their app role, asked of the server (kept for five minutes) and kept on this phone for when it can't
  // be asked (offline): { known, list: [{ id, role, name, email }] }. known false: never asked yet.
  let teamCache = null, teamAt = 0;
  async function limsTeam() {
    const org = window.HG_PROFILE && window.HG_PROFILE.organisation_id, key = 'hg_lims_team:' + (org || '');
    if (teamCache && teamCache.org === org && Date.now() - teamAt < 300000) return teamCache;
    try {
      const api = window.HG_DB && window.HG_DB.profiles;
      if (org && api && navigator.onLine !== false && !window.__hgOfflineSession) {
        const list = await Promise.race([api.list({ organisation_id: org }), new Promise(r => setTimeout(() => r(null), 4000))]);
        if (Array.isArray(list) && list.length) {
          teamCache = { org, known: true, list: list.map(p => ({ id: p.id, role: p.role, name: p.full_name || p.email || '', email: p.email || '' })) }; teamAt = Date.now();
          try { localStorage.setItem(key, JSON.stringify(teamCache.list)); } catch (_) {}
          return teamCache;
        }
      }
    } catch (_) {}
    try { const kept = JSON.parse(localStorage.getItem(key) || 'null'); if (Array.isArray(kept) && kept.length) return { org, known: true, list: kept }; } catch (_) {}
    return { org, known: false, list: [] };
  }
  // A person's Personnel record: theirs by account id, else by e-mail (B4). It says what they may sign, and whether they are active.
  const SIGN_ROLES = { review: ['admin','authoriser','reviewer'], authorise: ['admin','authoriser'] };
  function personnelOf(people, id, email) {
    const e = String(email || '').trim().toLowerCase();
    return people.find(u => u && u.id === id) || (e ? people.find(u => u && String(u.email || '').trim().toLowerCase() === e) : null) || null;
  }
  const mayByRecord = (rec, word) => !rec || (rec.active !== false && SIGN_ROLES[word].includes(rec.role || 'admin'));
  // May the signed-in person sign off at all (their Personnel record)? Says why not.
  async function limsMaySign(word) {
    const p = window.HG_PROFILE || {}, me = S.currentUser || {};
    const rec = personnelOf(await DB.all('users'), me.id, p.email || me.email);
    if (mayByRecord(rec, word)) return true;
    toast(rec && rec.active === false ? 'Your Personnel record is inactive, so you can’t ' + word + ' results. An owner can change it under Personnel.'
      : 'Your Personnel role (' + (rec.role || '') + ') doesn’t ' + word + ' results. An owner can change it under Personnel.', 'warn', 7000);
    return false;
  }
  // The other owners who may sign this off (word: review / authorise): owner accounts of the organisation whose Personnel record (if
  // they have one) is active with a role that signs
  async function limsOtherSigners(word) {
    const me = S.currentUser.id, team = await limsTeam(), people = await DB.all('users');
    return { team, able: team.list.filter(m => m && m.id !== me && (m.role === 'admin' || m.role === 'customer_admin') && mayByRecord(personnelOf(people, m.id, m.email), word)) };
  }
  // May the current user sign off this result (word: review / authorise)? Somebody else's: yes. Their own (they entered or changed it):
  // only when nobody else can, and the result then says so. Somebody else = another owner account of the organisation whose Personnel
  // record (if they have one) is active with a role that signs. The list is the server's, kept on this phone, so being offline doesn't
  // turn an independent review into a self-review.  false, 'other' or 'self'
  async function limsSignOffAs(r, roles, word) {
    const me = S.currentUser.id;
    if (!(r.analyst === me || r.amendedBy === me)) return 'other';
    const { team, able } = await limsOtherSigners(word);
    if (able.length) { toast('You ' + (r.analyst === me ? 'entered' : 'changed') + ' this result yourself: ' + able.slice(0, 3).map(m => m.name || 'another owner').join(' or ') + ' must ' + word + ' it', 'warn', 6000); return false; }
    return confirm('You ' + (r.analyst === me ? 'entered' : 'changed') + ' this result yourself. ' + (team.known ? 'Nobody else in this lab can ' + word + ' it.' : 'If someone else in your lab can ' + word + ' it, let them.') + '\n\n' + word.charAt(0).toUpperCase() + word.slice(1) + ' it yourself? The result will say so.') ? 'self' : false;
  }
  // Signing off is recorded by the server (who and when): it needs a connection, and this phone's copy of the result on the server
  async function limsSignOffOnline(r, word) {
    if (!(window.HG_AUTH && window.HG_AUTH.configured)) return true;   // (a lab on this phone only)
    if (navigator.onLine === false || window.__hgOfflineSession || !window.HG_PROFILE) { toast('To ' + word + ' a result you need a connection: the server records who did it, and when.', 'warn', 6000); return false; }
    const waiting = () => { try { return window.HG_DB._pendingKeys().has('sample_results:' + r.id); } catch (_) { return false; } };
    if (waiting()) {
      try { if (window.HG_DB._flush) await Promise.race([window.HG_DB._flush(), new Promise(res => setTimeout(res, 6000))]); } catch (_) {}
      if (waiting()) { toast('This result has a change still on its way to the server. Try again in a moment.', 'warn', 6000); return false; }
    }
    return true;
  }
  // The worksheet a result was tested on: the one it was entered on (D2: worksheetId), else the newest for its test with its sample
  function worksheetOf(r, worksheets) {
    const list = worksheets || [];
    if (r && r.worksheetId != null) { const w = list.find(x => x && String(x.id) === String(r.worksheetId)); if (w) return w; }
    return list.filter(x => x && x.test === r.testId && Array.isArray(x.samples) && x.samples.includes(r.sampleId))
      .sort((a, b) => (Date.parse(b.opened) || 0) - (Date.parse(a.opened) || 0))[0] || null;
  }

  // Competence (B5): the signed-in person's records are theirs by account id or by the id of a Personnel record that is theirs (the
  // same e-mail: one made before they had an account). A person with no competency record at all (a lab that doesn't keep the matrix)
  // is told once and not stopped: null. Else { testId: limsCompetence }.
  const COMP_WORDS = { lapsed: 'its review is overdue', witnessed: 'witnessed only', training: 'in training', none: 'no competency record' };
  let compToldNone = '';
  async function limsMyCompetences(testIds) {
    const comps = await DB.all('competencies'), me = S.currentUser || {}, p = window.HG_PROFILE || {};
    const mail = String(p.email || me.email || '').trim().toLowerCase();
    const ids = [me.id].concat((await DB.all('users')).filter(u => u && mail && String(u.email || '').trim().toLowerCase() === mail).map(u => u.id))
      .filter((x, k, a) => x != null && a.indexOf(x) === k).map(String);
    if (!comps.some(c => c && ids.includes(String(c.userId)))) {
      if (compToldNone !== String(me.id)) { compToldNone = String(me.id); toast('You have no competency records, so they aren’t checked. To check them, an owner sets them up in Personnel, in the competency matrix.', 'info', 7000); }
      return null;
    }
    const out = {};
    testIds.forEach(tid => {
      const seen = ids.map(id => limsCompetence(comps, id, tid));
      out[tid] = seen.find(x => x.ok) || seen.find(x => x.state !== 'none') || seen[0];
    });
    return out;
  }
  // Review and authorisation need a current competency for the test (B5). Without one an owner goes on with a reason, kept on the
  // result (competenceOverride). items: [{ r, label }]; mine: limsMyCompetences, when it is known. False: stopped. Else { resultId: override }.
  async function limsCompetenceGate(items, word, mine) {
    if (mine === undefined) mine = await limsMyCompetences(items.map(x => x.r.testId));
    if (!mine) return {};
    const short = items.filter(x => mine[x.r.testId] && !mine[x.r.testId].ok);
    if (!short.length) return {};
    const names = short.map(x => x.label + ' (' + (COMP_WORDS[mine[x.r.testId].state] || mine[x.r.testId].state) + ')');
    const reason = limsAskReason('Your competency record doesn’t authorise you for ' + missingText(names) + '. To ' + word + ' ' + (short.length === 1 ? 'it' : 'them') + ' anyway, give the reason (it is kept on the result):');
    if (!reason) return false;
    const out = {}, at = nowISO();
    short.forEach(x => { out[x.r.id] = { by: S.currentUser.id, byName: S.currentUser.name, at, reason, step: word, state: mine[x.r.testId].state }; });
    return out;
  }

  // An acute-health failure (C6) is authorised with what was done about it and who was told, how and when: kept on the result
  // (failNote) for the value it was given for. Asks in a sheet (hg-ui.js), else in prompts. { comment, told, how, toldAt } or null.
  const hasFailNote = (r) => !!(r && r.failNote && typeof r.failNote === 'object' && (r.failNote.told || r.failNote.comment) && (r.failNote.value == null || r.failNote.value === resText(r)));
  const FAIL_HOW = ['Phone', 'E-mail', 'In person', 'Message', 'Letter'];
  function readFailNote(get) {
    const comment = String(get('comment') || '').trim().slice(0, 300), told = String(get('told') || '').trim().slice(0, 120);
    const how = String(get('how') || '').trim().slice(0, 40) || 'Phone', when = String(get('at') || '').trim();
    if (!comment) return { error: 'Say what was done about it.' };
    if (!told) return { error: 'Say who was told.' };
    const at = when ? new Date(when) : new Date();
    if (isNaN(at)) return { error: 'The time they were told can’t be read. Use a date and time like 2026-12-22 14:30.' };
    if (at.getTime() > Date.now() + 300000) return { error: 'The time they were told is in the future.' };
    return { comment, told, how, toldAt: at.toISOString() };
  }
  function limsAskFailNote(label, valueText) {
    const intro = label + ' failed (' + valueText + '). It is an acute health risk: before it is authorised, say what was done and who was told.';
    if (window.hgSheet && typeof window.hgSheet.open === 'function') {
      return new Promise((res) => {
        let done = false;
        const finish = (v) => { if (!done) { done = true; res(v); } };
        const sel = 'min-height:48px;box-sizing:border-box;width:100%;padding:0 12px;border-radius:12px;border:1px solid var(--border,#2D3B4F);background:var(--bg,#0F172A);color:var(--text,#F1F5F9);font:inherit;font-size:16px';
        try {
          window.hgSheet.open({
            title: tt('lims.acuteFailure', 'Acute-health failure: {x}').replace('{x}', asIs(label)),
            body: `<p>${esc(intro)}</p>
              <label class="hg-sheet-field">${esc(tt('lims.whatWasDone', 'What was done'))}<input id="limsFnComment" maxlength="300" placeholder="e.g. Client advised to boil water; resampling booked"></label>
              <label class="hg-sheet-field">${esc(tt('lims.whoWasTold', 'Who was told'))}<input id="limsFnTold" maxlength="120" placeholder="Name and organisation"></label>
              <label class="hg-sheet-field">${esc(tt('lims.how', 'How'))}<select id="limsFnHow" style="${sel}">${FAIL_HOW.map(h => `<option>${esc(h)}</option>`).join('')}</select></label>
              <label class="hg-sheet-field">${esc(tt('lims.when', 'When'))}<input id="limsFnAt" type="datetime-local" value="${esc(localDT())}"></label>
              <p id="limsFnErr" role="alert" style="color:var(--danger-ink,#C0392B);"></p>`,
            actions: [
              { label: tt('lims.authorise', 'Authorise'), kind: 'primary', keepOpen: true, onClick: (c) => {
                const f = (id) => { const el = c.body.querySelector('#' + id); return el ? el.value : ''; };
                const v = readFailNote((k) => f({ comment: 'limsFnComment', told: 'limsFnTold', how: 'limsFnHow', at: 'limsFnAt' }[k]));
                if (v.error) { const e = c.body.querySelector('#limsFnErr'); if (e) e.textContent = v.error; return; }
                finish(v); c.close();
              } },
              { label: tt('lims.cancel', 'Cancel'), kind: 'plain', onClick: () => finish(null) }
            ],
            onClose: () => finish(null)
          });
        } catch (_) { finish(null); }
      });
    }
    const ask = (q) => { const v = prompt(q); return v == null ? null : v; };
    const comment = ask(intro + '\n\nWhat was done about it?');
    if (comment == null) return Promise.resolve(null);
    if (!comment.trim()) { toast('Say what was done about it first', 'warn'); return Promise.resolve(null); }
    const told = ask('Who was told (name and organisation)?');
    if (told == null) return Promise.resolve(null);
    if (!told.trim()) { toast('Say who was told first', 'warn'); return Promise.resolve(null); }
    const how = ask('How were they told (phone, e-mail, in person)?');
    if (how == null) return Promise.resolve(null);
    const when = ask('When were they told? Leave it empty for now, or give a date and time (2026-12-22 14:30).');
    if (when == null) return Promise.resolve(null);
    const v = readFailNote((k) => ({ comment, told, how, at: String(when).trim().replace(' ', 'T') }[k]));
    if (v.error) { toast(v.error, 'warn', 6000); return Promise.resolve(null); }
    return Promise.resolve(v);
  }
  const failNoteOf = (note, r) => Object.assign({}, note, { by: S.currentUser.id, byName: S.currentUser.name, at: nowISO(), value: resText(r) });

  window.limsResultSubmit = async function(id) {
    const owner = limsCanSignOff();
    if (!owner && !limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not send them for review' : LIMS_ROLE_LOADING, 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!r || r.status !== 'entered') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    if (!owner) {   // (an operator sends their own result, while its sample is open: E4)
      if (r.analyst !== S.currentUser.id) { toast('Only an owner can send someone else’s result for review', 'warn'); return; }
      if (limsSampleClosed(await DB.get('samples', r.sampleId))) { toast(LIMS_SAMPLE_CLOSED, 'warn'); return; }
    }
    r.status = 'pending-review';
    await limsSampleFollow(r.sampleId, r);
    await DB.put('results', r);
    await DB.audit('SUBMIT','result',id,{status:'entered'},{status:'pending-review'});
    toast('Submitted for review'); render();
  };
  // An operator takes their own result back from review (E4), to correct it before an owner reviews it
  window.limsResultTakeBack = async function(id) {
    if (!limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not change them' : LIMS_ROLE_LOADING, 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!r || r.status !== 'pending-review') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    if (r.analyst !== S.currentUser.id) { toast('Only whoever entered it can take it back. An owner can reject it instead.', 'warn', 6000); return; }
    if (!limsCanSignOff() && limsSampleClosed(await DB.get('samples', r.sampleId))) { toast(LIMS_SAMPLE_CLOSED, 'warn'); return; }
    r.status = 'entered';
    await limsSampleFollow(r.sampleId, r);
    await DB.put('results', r);
    await DB.audit('TAKE_BACK','result',id,{status:'pending-review'},{status:'entered'});
    toast('Taken back from review. Correct it, then send it for review again.', 'info', 5000); render();
  };
  window.limsResultReview = async function(id, approve) {
    if (!limsCanSignOff()) { toast('Only an owner can review a result', 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!S.currentUser || !(await limsMaySign('review'))) return;
    if (!r || r.status !== 'pending-review') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    if (!(await limsSignOffOnline(r, 'review'))) return;
    const as = await limsSignOffAs(r, ['reviewer','authoriser','admin'], 'review');
    if (!as) return;
    const gate = await limsCompetenceGate([{ r, label: resInfo(r, await DB.get('tests', r.testId)).name || r.testId }], 'review');
    if (!gate) return;
    r.status = 'reviewed'; r.reviewer = S.currentUser.id; r.reviewerName = S.currentUser.name; r.reviewed = nowISO();
    if (as === 'self') r.selfReviewed = true;
    if (gate[r.id]) r.competenceOverride = gate[r.id];
    await DB.put('results', r);
    await DB.audit('REVIEW','result',id,{status:'pending-review'},{status:'reviewed',reviewer:S.currentUser.id,value:r.value,qualifier:r.qualifier||'',text:r.text||undefined,unit:r.unit,self:as==='self',competenceOverride:gate[r.id]||undefined});
    toast('Reviewed'); render();
  };
  window.limsResultAuthorise = async function(id) {
    if (!limsCanSignOff()) { toast('Only an owner can authorise a result', 'warn'); return; }
    if (limsJustMoved()) return;
    let r = await DB.get('results', id);
    if (!S.currentUser || !(await limsMaySign('authorise'))) return;
    if (!r || r.status !== 'reviewed') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    // A result is authorised once its worksheet is closed (E2): its QC is judged by then. One whose QC failed may not be valid, and one
    // whose QC isn't done can't be told: neither is authorised.
    const worksheets = await DB.all('worksheets'), ws = worksheetOf(r, worksheets);
    if (ws && ws.status !== 'closed') { toast('Worksheet ' + (ws.code || ws.id) + ' is still open. Close it (its QC is checked then), then authorise this result.', 'warn', 8000); return; }
    const qc = qcProblem(r, worksheets);
    if (qc) {
      toast(qc.failed ? 'QC failed on worksheet ' + qc.code + ' (' + qc.what + '), so this result can’t be authorised: it may not be valid. Reject it and test the sample again on a new worksheet.'
        : 'The QC on worksheet ' + qc.code + ' isn’t finished (' + qc.what + ' still pending). Enter the QC results on the worksheet, then authorise this result.', 'warn', 9000);
      return;
    }
    if (!(await limsSignOffOnline(r, 'authorise'))) return;
    const as = await limsSignOffAs(r, ['authoriser','admin'], 'authorise');
    if (!as) return;
    const t = await DB.get('tests', r.testId), label = resInfo(r, t).name || r.testId;
    const gate = await limsCompetenceGate([{ r, label }], 'authorise');
    if (!gate) return;
    // An acute-health failure (C6): what was done and who was told, before it is authorised
    let note = null;
    if (isAcuteFail(r, t) && !hasFailNote(r)) {
      note = await limsAskFailNote(label, resText(r) + (r.unit ? ' ' + r.unit : ''));
      if (!note) { toast('Not authorised: say who was told of the failure first.', 'warn', 5000); return; }
      const now = await DB.get('results', id);   // (the sheet was open a while: it may have changed meanwhile)
      if (!now || now.status !== 'reviewed' || resText(now) !== resText(r)) { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
      r = now;
    }
    const me = personnelOf(await DB.all('users'), S.currentUser.id, (window.HG_PROFILE || {}).email || S.currentUser.email);
    r.status = 'authorised'; r.authoriser = S.currentUser.id; r.authorised = nowISO();
    r.authoriserName = S.currentUser.name; r.authoriserSig = (me && me.signature) || S.currentUser.signature || '';   // (as signed: the certificate prints it)
    if (as === 'self') r.selfAuthorised = true;
    if (gate[r.id]) r.competenceOverride = gate[r.id];
    if (note) r.failNote = failNoteOf(note, r);
    await DB.put('results', r);
    await DB.audit('AUTHORISE','result',id,{status:'reviewed'},{status:'authorised',authoriser:S.currentUser.id,value:r.value,qualifier:r.qualifier||'',text:r.text||undefined,unit:r.unit,self:as==='self',competenceOverride:gate[r.id]||undefined,failNote:r.failNote&&note?r.failNote:undefined});
    render();
    const after = await limsAfterAuthorise(r.sampleId, [r.id], worksheets);
    if (after.state === 'sample') { toast('Authorised 🔒 · every result of ' + (after.barcode || 'the sample') + ' is authorised: the sample is too'); render(); return; }
    if (after.state === 'wait') { toast('Authorised 🔒 · once this phone has sent it, move the sample on to authorised (Move on)', 'info', 6000); return; }
    toast('Authorised 🔒');
  };
  // Every result of the sample authorised: the sample is too, once the server has these results (it checks them itself, and refused a
  // sample that arrived before its last result). { state: 'sample' (authorised now) | 'wait' (not sent yet) | 'none', barcode }
  async function limsAfterAuthorise(sampleId, ids, worksheets) {
    const s = await DB.get('samples', sampleId);
    const testMap = Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t]));
    let all = await DB.all('results');
    if (!s || limsSampleClosed(s) || certCheck(s, all, testMap, worksheets).missing.length) return { state: 'none' };
    const sync = window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.whenSent === 'function' ? window.HG_LIMS_SYNC : null;
    const away = sync ? ids.map(id => sync.whenSent('results', id)) : [];
    const there = !(window.HG_AUTH && window.HG_AUTH.configured)
      || (away.length && away.every(Boolean) ? await Promise.race([Promise.all(away).then(a => a.every(Boolean)), new Promise(res => setTimeout(() => res(false), 10000))]) : false);
    const now = await DB.get('samples', sampleId);
    all = await DB.all('results');
    if (there && now && !limsSampleClosed(now) && !certCheck(now, all, testMap, worksheets).missing.length && (await limsServerHas(now, all, true))) {
      const before = { status: now.status };
      now.status = 'authorised';
      now.custody = now.custody || []; now.custody.push({ts:nowISO(),event:'Authorised',by:S.currentUser.id});
      await DB.put('samples', now);
      await DB.audit('STATUS_CHANGE','sample',now.id,before,{status:now.status});
      return { state: 'sample', barcode: now.barcode };
    }
    return { state: 'wait', barcode: s.barcode };
  }

  // One tap for all of a sample's results that are ready (D1): send for review, review, or authorise. The checks are those of one at a
  // time; one question first says what will happen, and what is left out and why. A result that changed meanwhile is left out too.
  const BATCH = { submit: { from: 'entered', word: 'send for review', done: 'sent for review' },
    review: { from: 'pending-review', word: 'review', done: 'reviewed' },
    authorise: { from: 'reviewed', word: 'authorise', done: 'authorised' } };
  function batchCounts(s, results, ctx) {
    const cur = [...new Set(s.tests || [])].map(tid => currentResult(results, s.id, tid)).filter(Boolean);
    const st = (x) => cur.filter(r => r.status === x);
    return { submit: st('entered').filter(r => ctx.owner || (ctx.canAdd && !!ctx.me && r.analyst === ctx.me)).length,
      review: ctx.owner ? st('pending-review').length : 0, authorise: ctx.owner ? st('reviewed').length : 0 };
  }
  function batchBar(s, results, ctx) {
    if (!ctx || !s || s.status === 'rejected') return '';
    const n = batchCounts(s, results, ctx), b = [];
    if (n.submit) b.push(`<button class="lims-btn"${act('limsBatchSubmit', s.id)}>${esc((ctx.owner ? tt('lims.sendAllForReview', 'Send all for review ({n})') : tt('lims.sendMineForReview', 'Send mine for review ({n})')).replace('{n}', n.submit))}</button>`);
    if (n.review) b.push(`<button class="lims-btn"${act('limsBatchReview', s.id)}>✓ ${esc(tt('lims.reviewAll', 'Review all ({n})').replace('{n}', n.review))}</button>`);
    if (n.authorise) b.push(`<button class="lims-btn primary"${act('limsBatchAuthorise', s.id)}>🔒 ${esc(tt('lims.authoriseAll', 'Authorise all ({n})').replace('{n}', n.authorise))}</button>`);
    return b.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px;">${b.join('')}</div>` : '';
  }
  window.limsBatchSubmit = (id) => limsBatch(id, 'submit');
  window.limsBatchReview = (id) => limsBatch(id, 'review');
  window.limsBatchAuthorise = (id) => limsBatch(id, 'authorise');
  async function limsBatch(sampleId, step) {
    const B = BATCH[step], owner = limsCanSignOff();
    if (step === 'submit') { if (!owner && !limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not send them for review' : LIMS_ROLE_LOADING, 'warn'); return; } }
    else if (limsOwnerOnly(step + ' results')) return;
    if (limsJustMoved()) return;
    if (!S.currentUser) return;
    if (step !== 'submit' && !(await limsMaySign(step))) return;
    const me = S.currentUser.id;
    const s = await DB.get('samples', sampleId);
    if (!s) { toast('Sample not found', 'warn'); return; }
    if (s.status === 'rejected') { toast('This sample was rejected: it isn’t tested', 'warn'); return; }
    if (!owner && limsSampleClosed(s)) { toast(LIMS_SAMPLE_CLOSED, 'warn'); return; }
    const results = await DB.all('results'), testMap = Object.fromEntries((await DB.all('tests')).map(t => [t.id, t])), worksheets = await DB.all('worksheets');
    const name = (r) => resInfo(r, testMap[r.testId]).name || String(r.testId);
    const ready = [...new Set(s.tests || [])].map(tid => currentResult(results, s.id, tid)).filter(r => r && r.status === B.from);
    const go = [], skip = [];
    ready.forEach(r => {
      if (step === 'submit' && !owner && r.analyst !== me) { skip.push(name(r) + ': entered by someone else (an owner sends it)'); return; }
      if (step === 'authorise') {
        const ws = worksheetOf(r, worksheets);
        if (ws && ws.status !== 'closed') { skip.push(name(r) + ': worksheet ' + (ws.code || ws.id) + ' is still open'); return; }
        const qc = qcProblem(r, worksheets);
        if (qc) { skip.push(name(r) + ': ' + (qc.failed ? 'QC failed on worksheet ' + qc.code : 'QC not finished on worksheet ' + qc.code)); return; }
      }
      go.push(r);
    });
    // Your own results: somebody else signs them while somebody else can (as one at a time); else you do, and they say so
    let self = [];
    if (step !== 'submit') {
      const own = go.filter(r => r.analyst === me || r.amendedBy === me);
      if (own.length) {
        const { able } = await limsOtherSigners(step);
        if (able.length) own.forEach(r => { skip.push(name(r) + ': you ' + (r.analyst === me ? 'entered' : 'changed') + ' it yourself, so ' + able.slice(0, 2).map(m => m.name || 'another owner').join(' or ') + ' must ' + step + ' it'); go.splice(go.indexOf(r), 1); });
        else self = own;
      }
    }
    // Signing off is recorded by the server: a connection, and this phone's changes to these results sent first
    if (step !== 'submit' && go.length && window.HG_AUTH && window.HG_AUTH.configured) {
      if (navigator.onLine === false || window.__hgOfflineSession || !window.HG_PROFILE) { toast('To ' + step + ' results you need a connection: the server records who did it, and when.', 'warn', 6000); return; }
      const waiting = (r) => { try { return window.HG_DB._pendingKeys().has('sample_results:' + r.id); } catch (_) { return false; } };
      if (go.some(waiting)) { try { if (window.HG_DB._flush) await Promise.race([window.HG_DB._flush(), new Promise(res => setTimeout(res, 6000))]); } catch (_) {} }
      go.filter(waiting).forEach(r => { skip.push(name(r) + ': a change is still on its way to the server'); go.splice(go.indexOf(r), 1); self = self.filter(x => x !== r); });
    }
    if (!go.length) { toast('Nothing to ' + B.word + ' on ' + (s.barcode || 'this sample') + (skip.length ? '. ' + skip.join('; ') + '.' : '.'), 'warn', 9000); return; }
    const mine = step === 'submit' ? null : await limsMyCompetences(go.map(r => r.testId));
    const short = mine ? go.filter(r => mine[r.testId] && !mine[r.testId].ok) : [];
    const acute = step === 'authorise' ? go.filter(r => isAcuteFail(r, testMap[r.testId]) && !hasFailNote(r)) : [];
    const nres = go.length + ' result' + (go.length === 1 ? '' : 's') + ' of ' + (s.barcode || 'this sample');
    const lines = [(step === 'submit' ? 'Send ' + nres + ' for review' : (step === 'review' ? 'Review ' : 'Authorise ') + nres) + ': ' + missingText(go.map(name)) + '?'];
    if (self.length) lines.push('You entered or changed ' + missingText(self.map(name)) + ' yourself, and nobody else here can ' + step + ' ' + (self.length === 1 ? 'it' : 'them') + ': ' + (self.length === 1 ? 'it' : 'they') + ' will say so.');
    if (short.length) lines.push('Your competency record doesn’t authorise you for ' + missingText(short.map(name)) + ': you will be asked for the reason.');
    if (acute.length) lines.push(missingText(acute.map(name)) + ' failed on an acute-health test: you will be asked who was told.');
    if (skip.length) lines.push('Left out: ' + skip.join('; ') + '.');
    if (!confirm(lines.join('\n\n'))) return;
    let gate = {};
    if (short.length) { gate = await limsCompetenceGate(short.map(r => ({ r, label: name(r) })), step, mine); if (!gate) return; }
    const done = [];
    let stopped = null;
    for (const r0 of go) {
      let r = await DB.get('results', r0.id);
      if (!r || r.status !== B.from || resText(r) !== resText(r0)) { skip.push(name(r0) + ': changed since'); continue; }
      const t = testMap[r.testId], isSelf = self.indexOf(r0) >= 0;
      if (step === 'submit') {
        r.status = 'pending-review';
        await limsSampleFollow(r.sampleId, r);
        await DB.put('results', r);
        await DB.audit('SUBMIT','result',r.id,{status:'entered'},{status:'pending-review'});
        done.push(r); continue;
      }
      if (step === 'review') {
        r.status = 'reviewed'; r.reviewer = me; r.reviewerName = S.currentUser.name; r.reviewed = nowISO();
        if (isSelf) r.selfReviewed = true;
        if (gate[r.id]) r.competenceOverride = gate[r.id];
        await DB.put('results', r);
        await DB.audit('REVIEW','result',r.id,{status:'pending-review'},{status:'reviewed',reviewer:me,value:r.value,qualifier:r.qualifier||'',text:r.text||undefined,unit:r.unit,self:isSelf,competenceOverride:gate[r.id]||undefined});
        done.push(r); continue;
      }
      // authorise: an acute-health failure stops here and asks (C6); cancelled, the rest wait
      let note = null;
      if (isAcuteFail(r, t) && !hasFailNote(r)) {
        note = await limsAskFailNote(name(r), resText(r) + (r.unit ? ' ' + r.unit : ''));
        if (!note) { stopped = go.slice(go.indexOf(r0)).map(name); break; }
        const again = await DB.get('results', r.id);
        if (!again || again.status !== 'reviewed' || resText(again) !== resText(r)) { skip.push(name(r0) + ': changed since'); continue; }
        r = again;
      }
      const rec = personnelOf(await DB.all('users'), me, (window.HG_PROFILE || {}).email || S.currentUser.email);
      r.status = 'authorised'; r.authoriser = me; r.authorised = nowISO();
      r.authoriserName = S.currentUser.name; r.authoriserSig = (rec && rec.signature) || S.currentUser.signature || '';
      if (isSelf) r.selfAuthorised = true;
      if (gate[r.id]) r.competenceOverride = gate[r.id];
      if (note) r.failNote = failNoteOf(note, r);
      await DB.put('results', r);
      await DB.audit('AUTHORISE','result',r.id,{status:'reviewed'},{status:'authorised',authoriser:me,value:r.value,qualifier:r.qualifier||'',text:r.text||undefined,unit:r.unit,self:isSelf,competenceOverride:gate[r.id]||undefined,failNote:note?r.failNote:undefined});
      done.push(r);
    }
    render();
    let tail = '';
    if (step === 'authorise' && done.length) {
      const after = await limsAfterAuthorise(s.id, done.map(r => r.id), worksheets);
      tail = after.state === 'sample' ? ' · every result of ' + (after.barcode || 'the sample') + ' is authorised: the sample is too'
        : after.state === 'wait' ? ' · once this phone has sent them, move the sample on to authorised (Move on)' : '';
      if (after.state === 'sample') render();
    }
    const said = (done.length ? done.length + ' result' + (done.length === 1 ? '' : 's') + ' ' + B.done : 'Nothing ' + B.done) + tail
      + (stopped ? '. Stopped at ' + stopped[0] + ': ' + (stopped.length > 1 ? 'it and ' + missingText(stopped.slice(1)) + ' are' : 'it is') + ' not authorised yet' : '')
      + (skip.length ? '. Left out: ' + skip.join('; ') : '');
    toast(said, stopped || skip.length || !done.length ? 'warn' : 'info', stopped || skip.length ? 9000 : 4000);
  }

  // Reopen: back to "entered", to be corrected or sent for review again. Reject: it doesn't count any more, and the test is entered
  // anew. Both say why, and take an authorised or released sample back with them. `reopened`: see limsMoveSampleBack.
  async function limsUndoResult(id, from, to, action, question) {
    if (limsOwnerOnly(action === 'REJECT' ? 'reject a result' : 'reopen a result')) return;
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!r || !from.includes(r.status)) { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    const name = resInfo(r, await DB.get('tests', r.testId)).name;
    const s = await DB.get('samples', r.sampleId);
    const reason = limsAskReason(question + ' ' + name + ' ' + resText(r) + (limsSampleClosed(s) ? '? The sample goes back to "in progress" and a certificate already given out no longer stands. Reason:' : '? Reason:'));
    if (!reason) return;
    const before = { value: r.value, qualifier: r.qualifier || '', text: r.text || undefined, unit: r.unit, status: r.status, analyst: r.analyst, reviewer: r.reviewer || null, authoriser: r.authoriser || null, authorised: r.authorised || null };
    const at = laterThan(r.reopened);   // (newer than its last reopen, whatever this phone's clock says)
    clearSignOff(r);
    r.status = to; r.reopened = at; r.reopenedBy = S.currentUser.id; r.reopenReason = reason;
    if (to === 'rejected') { r.rejected = at; r.rejectedBy = S.currentUser.id; r.rejectReason = reason; }
    await DB.put('results', r);
    await DB.audit(action,'result',id,before,{value:r.value,qualifier:r.qualifier||'',text:r.text||undefined,unit:r.unit,status:to,reason});
    if (s && !(await limsMoveSampleBack(s, name + (to === 'rejected' ? ' rejected: ' : ' reopened: ') + reason))) await limsSampleFollow(s.id);
    toast(to === 'rejected' ? 'Result rejected: enter it again' : 'Result reopened');
    render();
  }
  // A rejected result is a nonconformance to look into (E9): the form, filled in from the result
  window.limsResultRaiseNc = async function(id) {
    if (limsNoAdd()) return;
    const r = await DB.get('results', id);
    if (!r) { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    const s = await DB.get('samples', r.sampleId), name = resInfo(r, await DB.get('tests', r.testId)).name || r.testId;
    const who = r.rejectedBy && S.currentUser && r.rejectedBy === S.currentUser.id ? S.currentUser.name : '';
    if (typeof window.limsNcNew !== 'function') { toast('Nonconformances can’t be raised on this version of the app', 'warn'); return; }
    window.limsNcNew({ source: 'rejection', title: 'Result rejected: ' + name + ' for ' + ((s && s.barcode) || r.sampleId),
      detail: name + ' ' + resText(r) + (r.unit ? ' ' + r.unit : '') + ' was rejected' + (r.rejected ? ' on ' + fmtDT(r.rejected) : '') + (who ? ' by ' + who : '') + (r.rejectReason ? ': ' + r.rejectReason : '') + '.',
      sampleId: r.sampleId, resultId: r.id, worksheetId: r.worksheetId || null, instrumentId: r.instrumentId || null, testId: r.testId });
  };
  window.limsResultReopen = (id) => limsUndoResult(id, ['reviewed','authorised'], 'entered', 'REOPEN', 'Reopen');
  window.limsResultReject = (id) => limsUndoResult(id, ['pending-review','reviewed','authorised'], 'rejected', 'REJECT', 'Reject');

  /* ---------- INSTRUMENTS ---------- */
  // The words of the lab's record screens and Admin go through the translations (J3; what is printed or saved stays English):
  // lbT: a text in the screen's language, escaped for the page. lbF: the same with its blanks ({name}, {n}) filled in, the values as
  // they are (a $ in a name stays). lbHead: a table's headings, [key, English] each ('' for the buttons' column). lbCount: the count
  // by a list's heading, "3 of 12" while its search finds 3 of 12 (H8).
  const lbT = (k, en) => esc(tt(k, en));
  const lbF = (k, en, vals) => Object.keys(vals || {}).reduce((s, x) => s.split('{' + x + '}').join(vals[x] == null ? '' : String(vals[x])), tt(k, en));
  const lbHead = (cols) => '<thead><tr>' + cols.map(c => '<th>' + (c ? lbT(c[0], c[1]) : '') + '</th>').join('') + '</tr></thead>';
  const lbCount = (key, found, total, plain) => listQuery(key) ? lbF('lims.nOfAll', '{n} of {all}', { n: found, all: total }) : String(plain == null ? total : plain);
  // A date that falls due, in the screen's words (the rule is recDueChip's: limsDue). w: { missing, overdue, soon, today, ok }, each
  // in the screen's language already; {n} in them is the number of days. lbDue: as a chip.
  function lbDueParts(v, soon, w) {
    const d = limsDue(v, soon), x = w || {}, n = (s) => s.split('{n}').join(String(d.state === 'overdue' ? -d.days : d.days));
    if (d.state === 'missing') return { text: x.missing || tt('lims.noDate', 'No date'), cls: 'warn' };
    if (d.state === 'overdue') return { text: n(x.overdue || tt('lims.nDaysOverdue', '{n}d overdue')), cls: 'fail' };
    if (d.state === 'soon') return { text: d.days === 0 ? (x.today || tt('lims.dueToday', 'Due today')) : n(x.soon || tt('lims.dueInN', 'Due in {n}d')), cls: 'warn' };
    return { text: x.ok || tt('lims.ok', 'OK'), cls: 'ok' };
  }
  const lbDue = (v, soon, w) => { const p = lbDueParts(v, soon, w); return chip(p.text, p.cls); };

  // An instrument's calibration as a chip: limsInstrumentState, one rule everywhere (F1). Failed until a calibration passes; an
  // operator's calibration counts too, though only an owner's moves the dates on the instrument's own record. (On the screen only:
  // INST_WORDS says it on the records.)
  function instStateWord(st) {
    if (st.state === 'retired') return tt('lims.retired', 'Retired');
    if (st.state === 'paused') return tt('lims.inst.paused', 'Paused');
    if (st.state === 'failed') return tt('lims.inst.failed', 'Calibration failed');
    if (st.state === 'missing') return tt('lims.noDueDate', 'No due date');
    if (st.state === 'overdue') return lbF('lims.nDaysOverdue', '{n}d overdue', { n: -st.days });
    if (st.state === 'soon' && st.days === 0) return tt('lims.dueToday', 'Due today');
    return lbF('lims.nDaysLeft', '{n}d left', { n: st.days });
  }
  const INST_CHIP = { retired: 'neutral', paused: 'neutral', failed: 'fail', missing: 'warn', overdue: 'fail', soon: 'warn' };
  const instChip = (st) => chip(instStateWord(st), INST_CHIP[st.state] || 'ok');
  const INST_ORDER = { failed: 0, overdue: 1, missing: 2, soon: 3, ok: 4, paused: 5, retired: 6 };
  const instStatusWord = (s) => s === 'retired' ? tt('lims.retired', 'Retired') : s === 'paused' ? tt('lims.inst.paused', 'Paused') : tt('lims.inst.inUse', 'In use');
  const instStatusChip = (i) => chip(instStatusWord(i && i.status), !i || !i.status || i.status === 'active' ? 'ok' : 'neutral');

  async function renderInstruments(root) {
    const list = await DB.all('instruments'), cals = await DB.all('calibrations');
    const own = limsCanSignOff();
    // From the dashboard's "Cal overdue or due" figure ({ filter: 'cal-due' }): only the instruments in use that need a calibration
    const due = S.params && S.params.filter === 'cal-due';
    const rows = list.map(i => ({ i, st: limsInstrumentState(i, cals) }))
      .filter(x => !due || ['overdue', 'failed', 'soon', 'missing'].indexOf(x.st.state) >= 0)
      .sort((a, b) => (INST_ORDER[a.st.state] - INST_ORDER[b.st.state]) || String(a.st.nextCal || '9999').localeCompare(String(b.st.nextCal || '9999')) || String(a.i.name || '').localeCompare(String(b.i.name || '')));
    // H8: the name, model, serial, location or state as the list says it; 50 at a time
    const found = listFind('instruments', rows, x => [x.i.name, x.i.model, x.i.serial, x.i.location, instStatusWord(x.i.status), instStateWord(x.st)].join(' '));
    const page = listPage('instruments', found);
    const named = (k, en, i) => esc(lbF(k, en, { name: i.name }));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.instruments', 'Instruments'),view:'instruments'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.instruments', 'Instruments')} <span class="lims-count">${esc(lbCount('instruments', found.length, rows.length, due ? rows.length : list.filter(i => i.status !== 'retired').length))}</span></h2>
        ${listSearch('instruments', tt('lims.searchInstruments', 'Search name, model, serial, location or state'))}
        ${own?`<button class="lims-btn primary"${go('instrument-form')}>➕ ${lbT('lims.addInstrument', 'Add instrument')}</button>`:''}
      </div>
      ${due ? `<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${lbT('lims.calDueNote', 'Showing the instruments that need a calibration: overdue, failed, due within 14 days or with no date.')} <a href="#"${go('instruments')}>${lbT('lims.showAll', 'Show all')}</a></p>` : ''}
      <table class="lims-table">
        ${lbHead([['lims.instrument', 'Instrument'], ['lims.model', 'Model'], ['lims.serial', 'Serial'], ['lims.location', 'Location'], ['lims.calInterval', 'Cal interval'], ['lims.lastCal', 'Last cal'], ['lims.nextCal', 'Next cal'], ['lims.status', 'Status'], ''])}
        <tbody>${page.rows.map(({ i, st }) => `<tr${go('instrument', { id: i.id })}>
            <td><strong>${esc(i.name)}</strong></td>
            <td>${esc(i.model)}</td>
            <td>${esc(i.serial)}</td>
            <td>${esc(i.location)}</td>
            <td>${i.calIntDays ? esc(i.calIntDays) + 'd' : '—'}</td>
            <td>${fmtDate(st.lastCal)}</td>
            <td>${fmtDate(st.nextCal)} ${instChip(st)}</td>
            <td>${instStatusChip(i)}</td>
            <td style="white-space:nowrap;">
              ${own?`<button class="lims-btn ghost" title="${named('lims.editNamed', 'Edit {name}', i)}"${go('instrument-form', { id: i.id })}>✏️</button>
              ${i.status === 'retired' ? '' : `<button class="lims-btn ghost" title="${named('lims.removeOrRetireNamed', 'Remove or retire {name}', i)}"${act('limsDeleteInstrument', i.id)}>🗑️</button>`}`:''}
            </td>
          </tr>`).join('') || listNone('instruments', 9, esc(own ? lbF('lims.noInstrumentsAdd', 'No instruments yet — click {add} to register one.', { add: '➕ ' + tt('lims.addInstrument', 'Add instrument') }) : tt('lims.noInstrumentsOwner', 'No instruments yet. An owner adds them.')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  async function renderInstrumentDetail(root) {
    const i = await DB.get('instruments', S.params.id);
    if (!i) { root.innerHTML = `<div class="lims-empty">Instrument not found</div>`; return; }
    const tests = await DB.all('tests');
    const allCals = await DB.all('calibrations');
    const cals = allCals.filter(c => String(c.instrumentId) === String(i.id)).sort((a,b) => String(b.at || b.date || '').localeCompare(String(a.at || a.date || '')));
    const st = limsInstrumentState(i, allCals);
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const ncs = (await DB.all('ncs')).filter(n => n.source === 'calibration' && String(n.instrumentId) === String(i.id));
    const own = limsCanSignOff(), canAdd = limsCanAddResult();
    const linked = Array.isArray(i.tests) ? i.tests : [];
    // (an NC raised from this instrument after this calibration was logged)
    const ncOf = (c) => ncs.find(n => String(n.raisedAt || '') >= String(c.logged || c.at || c.date || ''));
    const raw = (v) => v == null ? '' : String(v);   // (the sticker's words as they are: its own page escapes them)
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.instruments', 'Instruments'),view:'instruments'},{label:i.name,view:'instrument',params:{id:i.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(i.name)}</h2>
        ${instStatusChip(i)} ${instChip(st)}
        <div style="flex:1"></div>
        ${canAdd && i.status !== 'retired' ?`<button class="lims-btn primary"${act('limsInstCalibrate', i.id)}>🧰 ${lbT('lims.logCalibration', 'Log calibration')}</button>`:''}
        ${own?`<button class="lims-btn ghost"${go('instrument-form', { id: i.id })}>✏️ ${lbT('lims.edit', 'Edit')}</button>${i.status !== 'retired' ? `<button class="lims-btn ghost"${act('limsInstRetire', i.id)}>${lbT('lims.retire', 'Retire')}</button>` : ''}`:''}
      </div>
      ${st.state === 'failed' ? `<div class="lims-card" style="border-left:4px solid #e53935;">The latest calibration (${fmtDate(st.last && st.last.date)}) failed. Don’t use this instrument for results until a calibration passes.</div>` : ''}
      ${i.status === 'retired' ? `<div class="lims-card" style="border-left:4px solid #888;">Retired ${fmtDate(i.retiredAt)}${i.retireReason ? ': ' + esc(i.retireReason) : ''}. Its calibration records and the results made with it are kept.</div>` : ''}
      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">${lbT('lims.details', 'Details')}</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>${lbT('lims.model', 'Model')}</label><div>${esc(i.model)}</div></div>
              <div class="lims-field"><label>${lbT('lims.serial', 'Serial')}</label><div>${esc(i.serial)}</div></div>
              <div class="lims-field"><label>${lbT('lims.location', 'Location')}</label><div>${esc(i.location)}</div></div>
              <div class="lims-field"><label>${lbT('lims.calIntervalLong', 'Calibration interval')}</label><div>${i.calIntDays ? esc(Number(i.calIntDays) === 1 ? tt('lims.oneDay', '1 day') : lbF('lims.nDays', '{n} days', { n: i.calIntDays })) : '—'}</div></div>
              <div class="lims-field"><label>${lbT('lims.lastCalibration', 'Last calibration')}</label><div>${fmtDate(st.lastCal)}</div></div>
              <div class="lims-field"><label>${lbT('lims.nextDue', 'Next due')}</label><div>${fmtDate(st.nextCal)} ${instChip(st)}</div></div>
              <div class="lims-field lims-field-wide"><label>${lbT('lims.instTests', 'Tests performed on this instrument')}</label><div>${linked.length?linked.map(t=>chip(testMap[t] ? (testMap[t].name || testMap[t].code) + (testMap[t].retired ? ' ' + tt('lims.retiredParen', '(retired)') : '') : t,'neutral')).join(' '):'—'}</div></div>
            </div>
          </div>
          <div class="lims-card">
            <div class="lims-section-title">${lbT('lims.calHistory', 'Calibration history')}</div>
            <table class="lims-table compact">
              ${lbHead([['lims.date', 'Date'], ['lims.type', 'Type'], ['lims.performedBy', 'Performed by'], ['lims.referenceUsed', 'Reference used'], ['lims.result', 'Result'], ['lims.nextDue', 'Next due'], ['lims.notes', 'Notes']])}
              <tbody>${cals.map(c=>{ const nc = c.result === 'fail' ? ncOf(c) : null; return `<tr><td>${fmtDate(c.date)}</td><td>${esc(c.type)}</td><td>${esc(userMap[c.performedBy]||'—')}</td><td>${esc(c.reference||'—')}</td><td>${chip(c.result === 'pass' ? tt('lims.passed', 'Passed') : c.result === 'fail' ? tt('lims.failed', 'Failed') : (c.result || '—'),c.result==='pass'?'ok':'fail')}${c.result === 'fail' ? (nc ? `<div><a href="#"${go('nc', { id: nc.id })}>${esc(nc.no || tt('lims.nonconformance', 'Nonconformance'))}</a></div>` : canAdd ? `<div><button class="lims-btn ghost" style="font-size:12px;"${act('limsNcFromCal', c.id)}>${lbT('lims.raiseNc', 'Raise a nonconformance')}</button></div>` : '') : ''}</td><td>${c.result === 'pass' ? fmtDate(c.next) : '—'}</td><td>${esc(c.notes||'')}</td></tr>`; }).join('') || `<tr><td colspan="7">${lbT('lims.noRecordsYet', 'No records yet')}</td></tr>`}</tbody>
            </table>
          </div>
        </div>
        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">${lbT('lims.qrTag', 'QR / Asset tag')}</div>
            <div class="lims-sticker">
              <div class="sticker-barcode">${esc(i.serial)}</div>
              <div class="sticker-qr-real">${realQR(i.id, 'instrument', 140)}</div>
              <div class="sticker-client">${esc(i.name)}</div>
              <div class="sticker-desc">${esc(i.model)} · ${esc(i.location)}</div>
              <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:4px;">
                <button class="lims-btn"${act('limsQrPrint', 'instrument', raw(i.id), raw(i.name), raw(i.model) + ' · SN ' + raw(i.serial))}>🖨 ${lbT('lims.sticker', 'Sticker')}</button>
                <button class="lims-btn ghost"${act('limsQrBuilder', 'instrument', raw(i.id))}>⬛ ${lbT('lims.qrBuilder', 'QR Builder')}</button>
              </div>
              <div style="font-size:10px;color:#6b7684;margin-top:6px;word-break:break-all;">${esc(qrURL('instrument', i.id))}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Log a calibration: the form (F1)
  window.limsInstCalibrate = async function(id) {
    if (limsNoAdd()) return;
    const i = await DB.get('instruments', id);
    if (!i) { toast('Instrument not found', 'warn'); return; }
    if (i.status === 'retired') { toast('This instrument is retired. An owner can bring it back on its form first.', 'warn'); return; }
    limsGo('calibration-form', { id: i.id });
  };

  const CAL_TYPES = ['Routine', 'Verification', 'After repair', 'Initial', 'External'];
  // A calibration logged with a form (F1). params: { id: the instrument }. The date (not in the future), the type, who did it, the
  // result, the reference used, notes, and the next due date (the instrument's interval on from the date, unless one is set).
  async function renderCalibrationForm(root) {
    const i = await DB.get('instruments', S.params.id);
    if (!i) { root.innerHTML = `<div class="lims-empty">Instrument not found</div>`; return; }
    const crumbs = breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.instruments', 'Instruments'),view:'instruments'},{label:i.name,view:'instrument',params:{id:i.id}},{label:tt('lims.logCalibration', 'Log calibration'),view:'calibration-form',params:{id:i.id}}]);
    if (!limsCanAddResult()) { root.innerHTML = crumbs + '<div class="lims-card"><div class="lims-empty">Your account can view the lab, not add to it.</div></div>'; return; }
    const users = (await DB.all('users')).filter(u => u.active !== false || String(u.id) === String(S.currentUser.id)).sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    if (!users.some(u => String(u.id) === String(S.currentUser.id))) users.unshift({ id: S.currentUser.id, name: S.currentUser.name || 'Me' });
    const interval = Math.round(limNum(i.calIntDays) || 0) > 0 ? Math.round(limNum(i.calIntDays)) : 90, today = localDay();
    root.innerHTML = `
      ${crumbs}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(lbF('lims.logCalibrationOf', 'Log a calibration · {name}', { name: i.name }))}</h2></div>
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${lbT('lims.date', 'Date')} *</label><input id="calf_date" type="date" class="lims-search" value="${today}" max="${today}"></div>
          <div class="lims-field"><label>${lbT('lims.type', 'Type')}</label><select id="calf_type" class="lims-search">${CAL_TYPES.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select></div>
          <div class="lims-field"><label>${lbT('lims.performedBy', 'Performed by')} *</label><select id="calf_by" class="lims-search">${users.map(u => `<option value="${esc(u.id)}"${String(u.id) === String(S.currentUser.id) ? ' selected' : ''}>${esc(u.name || u.id)}</option>`).join('')}</select></div>
          <div class="lims-field"><label>${lbT('lims.result', 'Result')} *</label><select id="calf_result" class="lims-search"><option value="">${lbT('lims.choose', '— choose —')}</option><option value="pass">${lbT('lims.passed', 'Passed')}</option><option value="fail">${lbT('lims.failed', 'Failed')}</option></select></div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.referenceUsed', 'Reference used')}</label><input id="calf_ref" class="lims-search" placeholder="e.g. pH 4.01 and 7.00 buffers, lot 2245; or the certificate number"></div>
          <div class="lims-field"><label>${lbT('lims.nextDue', 'Next due')}</label><input id="calf_next" type="date" class="lims-search" min="${today}"><div style="font-size:12px;color:var(--muted);margin-top:4px;">${esc(interval === 1 ? tt('lims.calNextHintOne', 'Leave it empty for 1 day on from the date (the instrument’s interval). A failed calibration sets no due date.') : lbF('lims.calNextHint', 'Leave it empty for {n} days on from the date (the instrument’s interval). A failed calibration sets no due date.', { n: interval }))}</div></div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.notes', 'Notes')}</label><textarea id="calf_notes" class="lims-search" rows="3" placeholder="Readings, adjustments made, what was done"></textarea></div>
        </div>
      </div>
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveCalibration', i.id)}>💾 ${lbT('lims.saveCalibration', 'Save calibration')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }

  window.limsSaveCalibration = async function(instrumentId) {
    if (limsNoAdd()) return;
    const i = await DB.get('instruments', instrumentId);
    if (!i) { toast('Instrument not found', 'warn'); return; }
    if (i.status === 'retired') { toast('This instrument is retired. An owner can bring it back on its form first.', 'warn'); return; }
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : ''; };
    const date = v('calf_date'), result = v('calf_result'), next = v('calf_next'), today = localDay();
    if (!recDay(date)) { toast('Enter the date of the calibration', 'warn'); return; }
    if (date > today) { toast('The calibration date can’t be in the future', 'warn'); return; }
    if (result !== 'pass' && result !== 'fail') { toast('Choose whether the calibration passed or failed', 'warn'); return; }
    if (next && !recDay(next)) { toast('The next due date can’t be read. Choose it again, or leave it empty.', 'warn'); return; }
    if (result === 'pass' && next && next <= date) { toast('The next due date must be after the calibration date', 'warn'); return; }
    const interval = Math.round(limNum(i.calIntDays) || 0) > 0 ? Math.round(limNum(i.calIntDays)) : 90;
    const cals = await DB.all('calibrations'), was = limsInstrumentState(i, cals);
    // at: when it was done, for the order of the instrument's calibrations (one logged later for an earlier day stays earlier)
    const at = date === today ? nowISO() : new Date(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10), 12).toISOString();
    const cal = { id: uid('cal'), instrumentId: i.id, date, at, logged: nowISO(), type: v('calf_type') || 'Routine', performedBy: v('calf_by') || S.currentUser.id,
      reference: v('calf_ref'), result, notes: v('calf_notes'), next: result === 'pass' ? (next || recAddDays(date, interval)) : null, by: S.currentUser.id };
    const owner = limsCanSignOff(), before = Object.assign({}, i);
    await DB.put('calibrations', cal);
    // An owner's passed calibration moves the dates on the instrument too (an operator's counts by its own record: the server keeps
    // the instrument an owner's). An earlier one logged late doesn't move them back.
    let moved = false;
    if (result === 'pass' && owner && date >= String(i.lastCal || '').slice(0, 10)) { i.lastCal = date; i.nextCal = cal.next; await DB.put('instruments', i); moved = true; }
    await DB.audit('CALIBRATE','instrument',i.id,{ lastCal: before.lastCal || null, nextCal: before.nextCal || null, state: was.state },Object.assign({}, cal, moved ? { lastCal: i.lastCal, nextCal: i.nextCal } : {}));
    const now = limsInstrumentState(i, cals.concat([cal]));
    if (result === 'fail') toast('Failed calibration logged. ' + i.name + ' shows as failed until a calibration passes. You can raise a nonconformance from its page.', 'warn', 9000);
    else if (now.state === 'failed') toast('Calibration logged. A later calibration failed, so ' + i.name + ' still shows as failed.', 'warn', 8000);
    else toast('Calibration logged. Next due ' + fmtDate(now.nextCal || cal.next) + '.', 'ok', 5000);
    recDone('instrument', { id: i.id });
  };

  // Retire an instrument (F4): it stays with its calibrations and the results made with it, and is out of use
  window.limsInstRetire = async function(id) {
    if (limsOwnerOnly('retire an instrument')) return;
    const i = await DB.get('instruments', id);
    if (!i || i.status === 'retired') { render(); return; }
    const reason = limsAskReason('Retire ' + (i.name || 'this instrument') + '? It stays on the records, and no new calibration or result can use it. Reason:');
    if (!reason) return;
    const before = Object.assign({}, i);
    i.status = 'retired'; i.retiredAt = nowISO(); i.retiredBy = S.currentUser.id; i.retireReason = reason;
    await DB.put('instruments', i);
    await DB.audit('RETIRE','instrument',i.id,before,{ status: 'retired', reason });
    toast(i.name + ' retired', 'ok');
    render();
  };

  /* ---------- INVENTORY ---------- */
  async function renderInventory(root) {
    const list = await DB.all('inventory');
    const own = limsCanSignOff(), canAdd = limsCanAddResult();
    // in use first, by expiry (the one that expires first at the top); out of use last
    const sorted = list.slice().sort((a,b) => ((a.status === 'retired') - (b.status === 'retired')) || String(dateOf(a.expiry) || '9999').localeCompare(String(dateOf(b.expiry) || '9999')));
    // each lot with its state in words (the chips), for the list and its search
    const rows = sorted.map(it => {
      const out = it.status === 'retired', q = limNum(it.qty), mn = limNum(it.min);
      const state = out ? { text: tt('lims.outOfUse', 'Out of use'), cls: 'neutral' }
        : lbDueParts(dateOf(it.expiry), 30, { missing: tt('lims.noExpiry', 'No expiry date'), overdue: tt('lims.expired', 'Expired'), soon: tt('lims.expiresInN', 'Expires in {n}d'), today: tt('lims.expiresToday', 'Expires today') });
      const low = out ? '' : (q != null && q <= 0) ? tt('lims.noStock', 'No stock') : (q != null && mn != null && q < mn) ? tt('lims.lowStock', 'Low stock') : '';
      return { it, out, state, low };
    });
    // H8: the name, lot, supplier, category, where it is kept, or its state; 50 at a time
    const found = listFind('inventory', rows, x => [x.it.name, x.it.lot, x.it.supplier, x.it.category, x.it.storage, x.it.location, x.state.text, x.low].join(' '));
    const page = listPage('inventory', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.inventory', 'Inventory'),view:'inventory'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.inventory', 'Inventory')} <span class="lims-count">${esc(lbCount('inventory', found.length, rows.length, list.filter(it => it.status !== 'retired').length))}</span></h2>
        ${listSearch('inventory', tt('lims.searchInventory', 'Search name, lot, supplier, storage or state'))}
        ${canAdd?`<button class="lims-btn primary"${go('inventory-form')}>➕ ${lbT('lims.addReagent', 'Add reagent')}</button>`:''}
      </div>
      <table class="lims-table">
        ${lbHead([['lims.item', 'Item'], ['lims.lot', 'Lot'], ['lims.supplier', 'Supplier'], ['lims.received', 'Received'], ['lims.expiry', 'Expiry'], ['lims.qty', 'Qty'], ['lims.storage', 'Storage'], ['lims.status', 'Status'], ''])}
        <tbody>${page.rows.map(({ it, out, state, low }) => {
          const name = it.name == null ? '' : String(it.name), lot = it.lot == null ? '' : String(it.lot);   // (raw: the sticker's own page escapes them)
          const named = (k, en) => esc(lbF(k, en, { name }));
          return `<tr${out ? ' style="opacity:.65;"' : ''}>
            <td><strong>${esc(it.name)}</strong>${out && it.retireReason ? `<div style="font-size:11px;color:var(--muted);">${esc(it.retireReason)}</div>` : ''}</td>
            <td>${esc(it.lot)}</td>
            <td>${esc(it.supplier)}</td>
            <td>${fmtDate(dateOf(it.received))}</td>
            <td>${fmtDate(dateOf(it.expiry))}</td>
            <td>${esc(it.qty)} ${esc(it.unit)} ${low ? chip(low, 'warn') : ''}</td>
            <td>${esc(it.storage)}</td>
            <td>${chip(state.text, state.cls)}</td>
            <td style="white-space:nowrap;">
              <button class="lims-btn" title="${named('lims.stickerFor', 'Print a sticker for {name}')}"${act('limsQrPrint', 'inventory', String(it.id), name, 'Lot ' + lot + ' · Exp ' + fmtDate(dateOf(it.expiry)))}>🖨</button>
              <button class="lims-btn ghost" title="${named('lims.qrBuilderFor', 'QR Builder for {name}')}"${act('limsQrBuilder', 'inventory', String(it.id))}>⬛</button>
              ${own?`<button class="lims-btn ghost" title="${named('lims.editNamed', 'Edit {name}')}"${go('inventory-form', { id: it.id })}>✏️</button>
              ${out ? `<button class="lims-btn ghost" aria-label="${named('lims.bringBackNamed', 'Bring back {name}')}"${act('limsInvUnretire', it.id)}>${lbT('lims.bringBack', 'Bring back')}</button>` : `<button class="lims-btn ghost" title="${named('lims.removeOrUsedUp', 'Remove {name}, or mark it used up')}"${act('limsDeleteInventory', it.id)}>🗑️</button>`}`:''}
            </td>
          </tr>`;
        }).join('') || listNone('inventory', 9, esc(canAdd ? lbF('lims.noReagentsAdd', 'No reagents in inventory yet — click {add} to register one.', { add: '➕ ' + tt('lims.addReagent', 'Add reagent') }) : tt('lims.noReagents', 'No reagents in inventory yet.')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  /* ---------- QC ---------- */
  // A QC check as a point on its control chart (E5): a check standard (CRM) or a blank as the value found; a spike as its recovery
  // (found ÷ expected × 100 %); a duplicate as the relative difference of its two readings (|found − expected| ÷ their mean × 100 %),
  // the first reading kept as "expected". A figure already given in % is taken as it is. Null: nothing to draw ("<LOD", void).
  function qcPoint(q) {
    if (!q || typeof q !== 'object' || q.void || q.actual == null || String(q.actual).trim() === '') return null;
    const num = (v) => { const m = String(v == null ? '' : v).replace(',', '.').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : null; };
    const pct = (v) => String(v == null ? '' : v).indexOf('%') >= 0;
    const lt = (v) => /^\s*[<>]/.test(String(v == null ? '' : v));
    const a = num(q.actual), e = num(q.expected);
    if (a == null || lt(q.actual)) return null;
    if (q.type === 'spike') {
      if (pct(q.actual)) return { v: a, unit: '%' };
      return e != null && e > 0 && !pct(q.expected) && !lt(q.expected) ? { v: a / e * 100, unit: '%' } : null;
    }
    if (q.type === 'duplicate') {
      if (pct(q.actual)) return { v: a, unit: '%' };
      return e != null && !pct(q.expected) && !lt(q.expected) && (a + e) !== 0 ? { v: Math.abs(a - e) / Math.abs((a + e) / 2) * 100, unit: '%' } : null;
    }
    return { v: a, unit: '' };
  }
  // The points of one control chart: a test's QC checks of one type on every worksheet, in the order they were done
  function qcSeries(worksheets, testId, type) {
    const out = [];
    (worksheets || []).forEach(w => { if (String(w.test) !== String(testId)) return;
      (Array.isArray(w.qc) ? w.qc : []).forEach(q => { if (!q || q.type !== type) return; const p = qcPoint(q); if (p) out.push({ v: p.v, unit: p.unit, at: String(q.at || w.opened || ''), ws: w, q }); }); });
    return out.sort((a, b) => a.at.localeCompare(b.at));
  }
  // Mean and spread of a set of figures (the spread of the whole set, as the Shewhart chart had)
  const qcStats = (vals) => { const n = vals.length, mean = n ? vals.reduce((a, b) => a + b, 0) / n : 0; return { n, mean, sd: n ? Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / n) : 0 }; };

  async function renderQC(root) {
    const results = await DB.all('results');
    const tests = await DB.all('tests');
    const worksheets = await DB.all('worksheets');
    const ncs = await DB.all('ncs');
    const testMap = Object.fromEntries(tests.map(t => [t.id, t]));
    // Control charts: from the worksheets' QC checks, per test and type of check
    const groups = {};
    worksheets.forEach(w => (Array.isArray(w.qc) ? w.qc : []).forEach(q => {
      if (!q || !q.type || !qcPoint(q)) return;
      const k = String(w.test) + '|' + q.type;
      if (!groups[k]) groups[k] = { testId: w.test, type: q.type };
    }));
    const charts = Object.values(groups).map(g => Object.assign(g, { pts: qcSeries(worksheets, g.testId, g.type) }))
      .filter(g => g.pts.length).sort((a, b) => recByName(testMap[a.testId] || { name: String(a.testId) }, testMap[b.testId] || { name: String(b.testId) }) || String(a.type).localeCompare(String(b.type)));
    // Result trends: customers' results (not QC)
    const byTest = {};
    for (const r of results) {
      if (r.status === 'rejected' || r.value == null || r.value === '' || !isFinite(Number(r.value))) continue;
      (byTest[r.testId] = byTest[r.testId] || []).push(r);
    }
    const openNcs = ncs.filter(n => ncState(n) !== 'closed');
    const lateNcs = openNcs.filter(n => limsDue(n.due).state === 'overdue').length;
    // H8: one search for both kinds of card (the test's code or name; a control chart's kind of check too), 50 of each at a time.
    // (The trends' own page count starts again when the search changes, as the charts' does.)
    const testWords = (id) => { const t = testMap[id]; return t ? [t.code, t.name].join(' ') : String(id); };
    const chartsFound = listFind('qc', charts, g => [testWords(g.testId), qcTypeWord(g.type), g.type].join(' '));
    const chartsPage = listPage('qc', chartsFound);
    const trendTests = tests.filter(t => byTest[t.id] && byTest[t.id].length > 1).sort(recByName);
    const tq = listOf('qcTrends');
    if (tq.q !== listQuery('qc')) { tq.q = listQuery('qc'); tq.n = LIST_PAGE; }
    const trendsFound = listFind('qcTrends', trendTests, t => testWords(t.id));
    const trendsPage = listPage('qcTrends', trendsFound);
    const muted = (html) => `<p style="color:var(--muted);font-size:13px;margin:0;">${html}</p>`;
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.qc', 'Quality Control'),view:'qc'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${lbT('lims.qc', 'Quality Control')}</h2>${charts.length || trendTests.length ? listSearch('qc', tt('lims.searchQc', 'Search test or kind of check')) : ''}</div>

      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.qcChartsTitle', 'Control charts (from the QC checks on worksheets)')}</div>
        ${chartsFound.length ? `<div class="lims-tests-grid">
          ${chartsPage.rows.map(g => {
            const t = testMap[g.testId], vals = g.pts.map(p => p.v), s = qcStats(vals), unit = g.pts[0].unit;
            return `<div class="lims-testcard"${go('qc-chart', { testId: g.testId, qcType: g.type })}>
              <div style="font-weight:700;">${esc(t ? t.code : g.testId)} · ${esc(t ? t.name : '')}</div>
              <div style="font-size:12px;margin-top:2px;">${esc(qcTypeWord(g.type))}${g.type === 'spike' ? ' ' + lbT('lims.recoveryPct', '(recovery %)') : g.type === 'duplicate' ? ' ' + lbT('lims.differencePct', '(difference %)') : ''}</div>
              <div style="color:#6b7684;font-size:12px;margin:4px 0;">n=${s.n} · x̄=${s.mean.toFixed(2)}${unit ? ' ' + esc(unit) : ''} · s=${s.sd.toFixed(3)}</div>
              <div class="lims-sparkline">${sparkline(vals, null, null)}</div>
            </div>`;
          }).join('')}
        </div>${chartsPage.more}` : charts.length ? listNone('qc', 0, '') : muted(lbT('lims.noQcYet', 'No QC results on worksheets yet. Each check standard, blank, spike or duplicate recorded on a worksheet is drawn here, per test.'))}
      </div>

      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.qcTrendsTitle', 'Result trends (customers’ results, not QC)')}</div>
        ${trendsFound.length ? `<div class="lims-tests-grid">
          ${trendsPage.rows.map(t=>{
            const vals = byTest[t.id].slice().sort((a, b) => String(a.entered || '').localeCompare(String(b.entered || ''))).map(r => Number(r.value)), s = qcStats(vals);
            return `<div class="lims-testcard"${go('qc-chart', { testId: t.id, trend: 1 })}>
              <div style="font-weight:700;">${esc(t.code)} · ${esc(t.name)}</div>
              <div style="color:#6b7684;font-size:12px;margin:4px 0;">n=${s.n} · x̄=${s.mean.toFixed(2)}</div>
              <div class="lims-sparkline">${sparkline(vals, limNum(t.specMin), limNum(t.specMax))}</div>
            </div>`;
          }).join('')}
        </div>${trendsPage.more}` : trendTests.length ? listNone('qcTrends', 0, '') : `<div class="lims-tests-grid">${muted(lbT('lims.notEnoughResults', 'Not enough results yet.'))}</div>`}
      </div>

      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.ncs', 'Nonconformances')}</div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <span>${esc(lbF('lims.nOpen', '{n} open', { n: openNcs.length }))}${lateNcs ? ' · ' + chip(lbF('lims.nOverdue', '{n} overdue', { n: lateNcs }), 'fail') : ''} · ${esc(lbF('lims.nClosed', '{n} closed', { n: ncs.length - openNcs.length }))}</span>
          <div style="flex:1"></div>
          <button class="lims-btn"${go('ncs')}>${lbT('lims.openRegister', 'Open the register')}</button>
          ${limsCanAddResult() ? `<button class="lims-btn primary"${act('limsNcNew', {})}>${lbT('lims.raiseNc', 'Raise a nonconformance')}</button>` : ''}
        </div>
      </div>
    `;
  }

  function sparkline(vals, specMin, specMax) {
    if (!vals.length) return '';
    const W=200, H=40;
    const min = Math.min(...vals, specMin!=null?specMin:Infinity);
    const max = Math.max(...vals, specMax!=null?specMax:-Infinity);
    const span = (max-min)||1;
    const pts = vals.map((v,i)=>`${(i/(vals.length-1||1))*W},${H-((v-min)/span)*H}`).join(' ');
    const specLines = [];
    if (specMin!=null) specLines.push(`<line x1="0" y1="${H-((specMin-min)/span)*H}" x2="${W}" y2="${H-((specMin-min)/span)*H}" stroke="#e53935" stroke-dasharray="3,3" stroke-width="1"/>`);
    if (specMax!=null) specLines.push(`<line x1="0" y1="${H-((specMax-min)/span)*H}" x2="${W}" y2="${H-((specMax-min)/span)*H}" stroke="#e53935" stroke-dasharray="3,3" stroke-width="1"/>`);
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${specLines.join('')}<polyline points="${pts}" fill="none" stroke="#3AAEDB" stroke-width="2"/></svg>`;
  }

  // A chart: the points and the lines across it ({ v, c: colour, l: label, solid })
  function qcChartSvg(vals, lines, hot) {
    const W=720, H=320, pad=40;
    const all = vals.concat(lines.map(z => z.v)).filter(x => isFinite(x));
    const min = all.length ? Math.min(...all) : 0, max = all.length ? Math.max(...all) : 1, span = (max-min)||1;
    const xScale = (i) => pad + (i/(vals.length-1||1))*(W-2*pad);
    const y = (v) => pad + (1-(v-min)/span)*(H-2*pad);
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
            <rect x="0" y="0" width="${W}" height="${H}" fill="transparent"/>
            ${lines.map(z=>`<line x1="${pad}" x2="${W-pad}" y1="${y(z.v)}" y2="${y(z.v)}" stroke="${z.c}" stroke-dasharray="${z.solid?'0':'4,4'}" stroke-width="${z.solid?2:1}"/>
              <text x="${W-pad+4}" y="${y(z.v)+4}" font-size="10" fill="${z.c}">${esc(z.l)}</text>`).join('')}
            <polyline points="${vals.map((v,i)=>`${xScale(i)},${y(v)}`).join(' ')}" fill="none" style="stroke:var(--text)" stroke-width="1.5"/>
            ${vals.map((v,i)=>`<circle cx="${xScale(i)}" cy="${y(v)}" r="3.5" fill="${hot && hot(v, i) ? '#e53935' : '#3AAEDB'}" stroke="#fff" stroke-width="1"/>`).join('')}
          </svg>`;
  }

  // A control chart (params: testId, qcType): a test's QC checks of one type, from the worksheets, with the mean and the 1, 2 and 3 s
  // limits worked out from those checks, and the Westgard rules. Without qcType (trend: 1): the result trend of customers' results.
  async function renderQCChart(root) {
    const t = await DB.get('tests', S.params.testId);
    if (!t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const type = S.params.qcType ? String(S.params.qcType) : '';
    if (!type) return renderResultTrend(root, t);
    const pts = qcSeries(await DB.all('worksheets'), t.id, type);
    const vals = pts.map(p => p.v), unit = pts.length ? pts[0].unit : '', { mean, sd } = qcStats(vals);
    const what = qcTypeWord(type) + (type === 'spike' ? ': recovery' : type === 'duplicate' ? ': difference between the two readings' : '');
    const zones = [
      {v:mean+3*sd, c:'#e53935', l:'+3s (UCL)'},
      {v:mean+2*sd, c:'#c59d2b', l:'+2s'},
      {v:mean+sd,   c:'#999',    l:'+1s'},
      {v:mean,      c:'#3AAEDB', l:'Mean', solid:true},
      {v:mean-sd,   c:'#999',    l:'−1s'},
      {v:mean-2*sd, c:'#c59d2b', l:'−2s'},
      {v:mean-3*sd, c:'#e53935', l:'−3s (LCL)'}
    ];
    const violations = [];
    vals.forEach((v,i) => {
      if (sd > 0 && Math.abs(v-mean) > 3*sd) violations.push({i, v, rule:'1-3s (one point beyond 3s)'});
      if (sd > 0 && i>=1 && (v-mean)*(vals[i-1]-mean)>0 && Math.abs(v-mean) > 2*sd && Math.abs(vals[i-1]-mean) > 2*sd) violations.push({i, v, rule:'2-2s (two in a row beyond 2s, same side)'});
    });
    // The checks, newest first, 50 at a time; found by worksheet, date or result (H8: a chart's own list)
    const qcWord = (st) => st === 'pass' ? tt('lims.qcPass', 'pass') : st === 'fail' ? tt('lims.qcFail', 'fail') : st === 'pending' || !st ? tt('lims.qcPending', 'pending') : st;
    const checks = pts.map((p, i) => ({ p, i })).reverse(), checksKey = 'qcChecks-' + t.id + '-' + type;
    const checksFound = listFind(checksKey, checks, ({ p }) => [p.ws.code, fmtDate(p.at), p.q.expected, p.q.actual, p.v.toFixed(p.unit === '%' ? 1 : 3), qcWord(p.q.status), p.q.status].join(' '));
    const checksPage = listPage(checksKey, checksFound);
    const tn = (t.code == null ? '' : String(t.code)) + ' · ' + (t.name == null ? '' : String(t.name));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.qc', 'Quality Control'),view:'qc'},{label:(t.code||t.name)+' · '+qcTypeWord(type),view:'qc-chart',params:{testId:t.id,qcType:type}}])}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(lbF('lims.controlChartOf', 'Control chart — {test}', { test: tn }))}</h2></div>
      <div class="lims-card">
        <div style="font-size:13px;margin-bottom:8px;">${esc(what)}${unit ? ' (' + esc(unit) + ')' : t.unit ? ' (' + esc(t.unit) + ')' : ''}, from the QC checks on the worksheets. The mean and limits are worked out from these checks.</div>
        ${vals.length ? `<div class="lims-chart-wrap">${qcChartSvg(vals, zones, (v) => sd > 0 && Math.abs(v-mean) > 2*sd)}</div>` : `<div class="lims-empty">${lbT('lims.noQcOfType', 'No QC results of this type for this test yet')}</div>`}
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>n</label><div>${vals.length}</div></div>
          <div class="lims-field"><label>${lbT('lims.meanX', 'Mean (x̄)')}</label><div>${mean.toFixed(3)} ${esc(unit || t.unit || '')}</div></div>
          <div class="lims-field"><label>${lbT('lims.sdS', 'Std dev (s)')}</label><div>${sd.toFixed(4)}</div></div>
          <div class="lims-field"><label>CV</label><div>${mean ? ((sd/mean)*100).toFixed(2) + '%' : '—'}</div></div>
        </div>
        <div class="lims-section-title" style="margin-top:14px;">${lbT('lims.westgard', 'Westgard rule violations')}</div>
        ${vals.length < 2 ? `<div style="color:var(--muted);">${lbT('lims.tooFewPoints', 'Too few points to judge.')}</div>` : violations.length?`<ul>${violations.map(v=>`<li>Point #${v.i+1} (${v.v.toFixed(3)}, ${esc(pts[v.i].ws.code || '')}): <strong>${esc(v.rule)}</strong></li>`).join('')}</ul>`:`<div style="color:#2a9d3f;">✅ ${lbT('lims.noWestgard', 'No Westgard violations detected')}</div>`}
      </div>
      ${pts.length ? `<div class="lims-card">
        <div class="lims-section-title">${lbT('lims.theChecks', 'The checks')}${listQuery(checksKey) ? ` <span class="lims-count">${esc(lbCount(checksKey, checksFound.length, checks.length))}</span>` : ''}</div>
        <div class="lims-toolbar">${listSearch(checksKey, tt('lims.searchQcChecks', 'Search worksheet, date or result'))}</div>
        <table class="lims-table compact">
          <thead><tr><th>#</th><th>${lbT('lims.worksheet', 'Worksheet')}</th><th>${lbT('lims.date', 'Date')}</th><th>${lbT('lims.expected', 'Expected')}</th><th>${lbT('lims.found', 'Found')}</th><th>${type === 'spike' ? lbT('lims.recovery', 'Recovery') : type === 'duplicate' ? lbT('lims.difference', 'Difference') : lbT('lims.value', 'Value')}</th><th>${lbT('lims.judged', 'Judged')}</th></tr></thead>
          <tbody>${checksPage.rows.map(({ p, i }) => `<tr${go('worksheet', { id: p.ws.id })}><td>${i + 1}</td><td><strong>${esc(p.ws.code || '—')}</strong></td><td>${fmtDate(p.at)}</td><td>${esc(p.q.expected || '')}</td><td>${esc(p.q.actual)}</td><td>${esc(p.v.toFixed(p.unit === '%' ? 1 : 3))}${p.unit ? ' ' + esc(p.unit) : ''}</td><td>${chip(qcWord(p.q.status), p.q.status === 'pass' ? 'ok' : p.q.status === 'fail' ? 'fail' : 'warn')}</td></tr>`).join('') || listNone(checksKey, 7, '')}</tbody>
        </table>
        ${checksPage.more}
      </div>` : ''}
    `;
  }

  // The result trend of a test: customers' results in the order they were entered, with the mean and the limits of the standard.
  // Not a control chart: the spread of customers' water says nothing about the method.
  async function renderResultTrend(root, t) {
    const results = (await DB.all('results')).filter(r => String(r.testId) === String(t.id) && r.status !== 'rejected' && r.value != null && r.value !== '' && isFinite(Number(r.value)))
      .sort((a,b) => String(a.entered || '').localeCompare(String(b.entered || '')));
    const under = results.filter(r=>r.qualifier==='<').length, over = results.filter(r=>r.qualifier==='>').length;
    const vals = results.map(r=>Number(r.value)), { mean, sd } = qcStats(vals);
    const lo = limNum(t.specMin), hi = limNum(t.specMax);
    const lines = [{ v: mean, c: '#3AAEDB', l: 'Mean', solid: true }];
    if (lo != null) lines.push({ v: lo, c: '#e53935', l: 'Limit (min)' });
    if (hi != null) lines.push({ v: hi, c: '#e53935', l: 'Limit (max)' });
    const tn = (t.code == null ? '' : String(t.code)) + ' · ' + (t.name == null ? '' : String(t.name));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.qc', 'Quality Control'),view:'qc'},{label:(t.code||t.name)+' · '+tt('lims.resultTrendLc', 'result trend'),view:'qc-chart',params:{testId:t.id,trend:1}}])}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(lbF('lims.resultTrendOf', 'Result trend — {test}', { test: tn }))}</h2></div>
      <div class="lims-card">
        <div style="font-size:13px;margin-bottom:8px;">Customers’ results, in the order they were entered. This is not QC: for the method’s control charts, see the QC checks on the worksheets.</div>
        ${vals.length ? `<div class="lims-chart-wrap">${qcChartSvg(vals, lines, (v) => (lo != null && v < lo) || (hi != null && v > hi))}</div>` : `<div class="lims-empty">${lbT('lims.noResultsForTest', 'No results for this test yet')}</div>`}
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>n</label><div>${vals.length}</div></div>
          <div class="lims-field"><label>${lbT('lims.meanX', 'Mean (x̄)')}</label><div>${mean.toFixed(3)} ${esc(t.unit)}</div></div>
          <div class="lims-field"><label>${lbT('lims.sdS', 'Std dev (s)')}</label><div>${sd.toFixed(4)}</div></div>
          <div class="lims-field"><label>${lbT('lims.specMin', 'Spec min')}</label><div>${lo!=null?esc(lo):'—'}</div></div>
          <div class="lims-field"><label>${lbT('lims.specMax', 'Spec max')}</label><div>${hi!=null?esc(hi):'—'}</div></div>
        </div>
        ${under?`<p style="color:var(--muted);font-size:12px;">${under} "&lt;" result${under===1?' is':'s are'} drawn at the reporting limit.</p>`:''}
        ${over?`<p style="color:var(--muted);font-size:12px;">${over} "&gt;" result${over===1?' is':'s are'} drawn at the most the method can count.</p>`:''}
      </div>
    `;
  }

  /* ---------- NONCONFORMANCES (E9) ---------- */
  // The register of nonconformances and their corrective action (the ncs store, lims_ncs). Anyone who may add records raises one,
  // filled in at once (the server lets an operator add one, not change it); changes after that, closing included, are an owner's.
  // [value kept on the record, the English word, its translation's key] (the words are the screen's: what is saved is the value)
  const NC_SOURCES = [['qc','Failed QC check','lims.ncSrcQc'],['rejection','Rejected result','lims.ncSrcRejection'],['calibration','Failed calibration','lims.ncSrcCalibration'],['complaint','Complaint','lims.ncSrcComplaint'],['other','Other','lims.other']];
  const NC_SEVERITY = [['minor','Minor','lims.sevMinor'],['major','Major','lims.sevMajor'],['critical','Critical','lims.sevCritical']];
  const NC_STATUS = [['open','Open','lims.open'],['action','Action under way','lims.ncAction'],['closed','Closed','lims.closed']];
  const ncWord = (list, v) => { const x = list.find(p => p[0] === v); return x ? tt(x[2], x[1]) : String(v || '—'); };
  const ncState = (n) => n && n.status === 'closed' ? 'closed' : n && n.status === 'action' ? 'action' : 'open';
  const ncRaised = (n) => String((n && (n.raisedAt || n.raised)) || '');
  const ncTitle = (n) => String((n && (n.title || n.ref || n.type)) || 'Nonconformance');
  const ncStatusChip = (n) => chip(ncWord(NC_STATUS, ncState(n)), ncState(n) === 'closed' ? 'ok' : ncState(n) === 'action' ? 'in-progress' : 'warn');
  const ncSevChip = (n) => n && n.severity ? chip(ncWord(NC_SEVERITY, n.severity), n.severity === 'critical' || n.severity === 'major' ? 'fail' : n.severity === 'moderate' ? 'warn' : 'neutral') : '';
  // An open one's due date: overdue marked; none set is a warning (F5)
  const ncDueChip = (n) => ncState(n) === 'closed' ? '' : lbDue(n.due, 7, { missing: tt('lims.noDueDate', 'No due date'), ok: lbF('lims.dueOn', 'Due {date}', { date: fmtDate(n.due) }) });
  // The next number this year: NC-2026-001, -002, …
  async function ncNextNo() {
    const pre = 'NC-' + new Date().getFullYear() + '-';
    const top = (await DB.all('ncs')).reduce((m, n) => { const s = String(n.no || ''); if (s.indexOf(pre) !== 0) return m; const k = parseInt(s.slice(pre.length), 10); return isFinite(k) && k > m ? k : m; }, 0);
    return pre + String(top + 1).padStart(3, '0');
  }

  async function renderNcs(root) {
    const all = await DB.all('ncs');
    const userMap = Object.fromEntries((await DB.all('users')).map(u => [u.id, u.name]));
    const filter = ['open', 'action', 'closed'].indexOf(S.params.status) >= 0 ? S.params.status : '';
    const ORDER = { open: 0, action: 1, closed: 2 };
    const dueKey = (n) => ncState(n) === 'closed' ? '' : (limsDue(n.due).state === 'missing' ? '9999' : String(dateOf(n.due)));
    const list = all.filter(n => !filter || ncState(n) === filter).sort((a, b) => (ORDER[ncState(a)] - ORDER[ncState(b)])
      || dueKey(a).localeCompare(dueKey(b)) || String(b.closedAt || '').localeCompare(String(a.closedAt || '')) || ncRaised(b).localeCompare(ncRaised(a)));
    const count = (s) => all.filter(n => ncState(n) === s).length;
    const tab = (s, label, n) => `<button class="lims-btn ${filter === s ? 'primary' : 'ghost'}" aria-pressed="${filter === s}"${go('ncs', { status: s })}>${esc(label)} (${n})</button>`;
    // H8: the number, what happened, the source, severity or status as the list says them, or who follows it up; 50 at a time
    const found = listFind('ncs', list, n => [n.no, ncTitle(n), n.source ? ncWord(NC_SOURCES, n.source) : n.type, n.severity ? ncWord(NC_SEVERITY, n.severity) : '', ncWord(NC_STATUS, ncState(n)), userMap[n.owner]].join(' '));
    const page = listPage('ncs', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.ncs', 'Nonconformances'),view:'ncs'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.ncs', 'Nonconformances')} <span class="lims-count">${esc(lbCount('ncs', found.length, list.length, lbF('lims.nOpen', '{n} open', { n: count('open') + count('action') })))}</span></h2>
        ${listSearch('ncs', tt('lims.searchNcs', 'Search number, what happened, source or status'))}
        <div style="flex:1"></div>
        ${limsCanAddResult() ? `<button class="lims-btn primary"${act('limsNcNew', {})}>${lbT('lims.raiseNc', 'Raise a nonconformance')}</button>` : ''}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${tab('', tt('lims.all', 'All'), all.length)}${tab('open', ncWord(NC_STATUS, 'open'), count('open'))}${tab('action', ncWord(NC_STATUS, 'action'), count('action'))}${tab('closed', ncWord(NC_STATUS, 'closed'), count('closed'))}
      </div>
      <table class="lims-table">
        ${lbHead([['lims.number', 'Number'], ['lims.raised', 'Raised'], ['lims.whatHappened', 'What happened'], ['lims.source', 'Source'], ['lims.severity', 'Severity'], ['lims.whoFollowsUp', 'Who follows it up'], ['lims.due', 'Due'], ['lims.status', 'Status']])}
        <tbody>${page.rows.map(n => `<tr${go('nc', { id: n.id })}>
          <td><strong>${esc(n.no || '—')}</strong></td>
          <td>${fmtDate(ncRaised(n))}</td>
          <td>${esc(ncTitle(n))}</td>
          <td>${esc(n.source ? ncWord(NC_SOURCES, n.source) : (n.type || '—'))}</td>
          <td>${ncSevChip(n) || '—'}</td>
          <td>${esc(userMap[n.owner] || '—')}</td>
          <td>${ncState(n) === 'closed' ? '—' : (n.due ? fmtDate(n.due) + ' ' : '') + ncDueChip(n)}</td>
          <td>${ncStatusChip(n)}</td>
        </tr>`).join('') || listNone('ncs', 8, filter ? lbT('lims.none', 'None') : lbT('lims.noNcs', 'No nonconformances raised'))}</tbody>
      </table>
      ${page.more}
    `;
  }

  async function renderNcDetail(root) {
    const n = await DB.get('ncs', S.params.id);
    if (!n) { root.innerHTML = `<div class="lims-empty">Nonconformance not found</div>`; return; }
    const userMap = Object.fromEntries((await DB.all('users')).map(u => [u.id, u.name]));
    const s = n.sampleId != null ? await DB.get('samples', n.sampleId) : null;
    const w = n.worksheetId != null ? await DB.get('worksheets', n.worksheetId) : null;
    const i = n.instrumentId != null ? await DB.get('instruments', n.instrumentId) : null;
    const t = n.testId != null ? await DB.get('tests', n.testId) : null;
    const owner = limsCanSignOff(), closed = ncState(n) === 'closed';
    const link = (label, view, id, text) => `<div class="lims-field"><label>${label}</label><div><a href="#"${go(view, { id: id })}>${esc(text)}</a></div></div>`;
    const field = (label, v, wide) => `<div class="lims-field${wide ? ' lims-field-wide' : ''}"><label>${label}</label><div style="white-space:pre-wrap;">${v ? esc(v) : '—'}</div></div>`;
    const by = (when, who) => who ? lbF('lims.whenBy', '{when} by {name}', { when: when, name: who }) : when;
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.ncs', 'Nonconformances'),view:'ncs'},{label:n.no||'Nonconformance',view:'nc',params:{id:n.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(n.no ? n.no + ' · ' : '')}${esc(ncTitle(n))}</h2>
        ${ncStatusChip(n)} ${ncSevChip(n)} ${ncDueChip(n)}
        <div style="flex:1"></div>
        ${owner ? `<button class="lims-btn ghost"${go('nc-form', { id: n.id })}>✏️ ${lbT('lims.edit', 'Edit')}</button>${closed ? '' : `<button class="lims-btn primary"${go('nc-form', { id: n.id, close: 1 })}>${lbT('lims.closeIt', 'Close it')}</button>`}` : ''}
      </div>
      ${!owner && !closed ? `<div class="lims-card" style="font-size:13px;color:var(--muted);">${lbT('lims.ncOwnerNote', 'An owner follows it up and closes it.')}</div>` : ''}
      <div class="lims-card">
        <div class="lims-fieldgrid">
          ${field(lbT('lims.raised', 'Raised'), by(fmtDT(ncRaised(n)), userMap[n.raisedBy]))}
          ${field(lbT('lims.source', 'Source'), n.source ? ncWord(NC_SOURCES, n.source) : n.type)}
          ${field(lbT('lims.whoFollowsUp', 'Who follows it up'), userMap[n.owner])}
          ${field(lbT('lims.due', 'Due'), n.due ? fmtDate(n.due) : '')}
          ${s ? link(lbT('lims.sample', 'Sample'), 'sample', s.id, s.barcode || s.no || 'Sample') : ''}
          ${w ? link(lbT('lims.worksheet', 'Worksheet'), 'worksheet', w.id, w.code || 'Worksheet') : ''}
          ${i ? link(lbT('lims.instrument', 'Instrument'), 'instrument', i.id, i.name || 'Instrument') : ''}
          ${t ? link(lbT('lims.test', 'Test'), 'test', t.id, (t.code ? t.code + ' · ' : '') + (t.name || '')) : ''}
          ${field(lbT('lims.whatHappened', 'What happened'), n.detail || (n.ref && n.ref !== ncTitle(n) ? n.ref : ''), true)}
          ${field(lbT('lims.immediateAction', 'Immediate action'), n.immediateAction, true)}
          ${field(lbT('lims.cause', 'Cause'), n.cause, true)}
          ${field(lbT('lims.correctiveAction', 'Corrective action'), n.correctiveAction, true)}
          ${field(lbT('lims.checkItWorked', 'Check that it worked'), n.effective, true)}
          ${closed ? field(lbT('lims.closed', 'Closed'), by(fmtDT(n.closedAt), userMap[n.closedBy])) : ''}
        </div>
      </div>
    `;
  }

  // The form (a direct view): a new one, filled in from S.params.prefill; or an owner's change to one (params.id; close: 1 to close it)
  async function renderNcForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const old = id != null ? await DB.get('ncs', id) : null;
    if (id != null && !old) { root.innerHTML = `<div class="lims-empty">Nonconformance not found</div>`; return; }
    const crumbs = breadcrumb([{label:'LIMS',view:'hub'},{label:'Nonconformances',view:'ncs'},{label:old?(old.no||'Nonconformance'):'Raise a nonconformance',view:'nc-form'}]);
    if (old ? !limsCanSignOff() : !limsCanAddResult()) {
      root.innerHTML = crumbs + `<div class="lims-card"><div class="lims-empty">${old ? 'Only an owner can change a nonconformance once it is raised.' : 'Your account can view the lab, not add to it.'}</div></div>`;
      return;
    }
    const p = old || Object.assign({ source: 'other', severity: 'minor' }, (S.params && S.params.prefill) || {});
    const users = (await DB.all('users')).filter(u => u.active !== false || (old && String(u.id) === String(old.owner))).sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    const s = p.sampleId != null ? await DB.get('samples', p.sampleId) : null, w = p.worksheetId != null ? await DB.get('worksheets', p.worksheetId) : null;
    const i = p.instrumentId != null ? await DB.get('instruments', p.instrumentId) : null, t = p.testId != null ? await DB.get('tests', p.testId) : null;
    const links = [s ? tt('lims.sample', 'Sample') + ' ' + (s.barcode || s.no || '') : '', w ? tt('lims.worksheet', 'Worksheet') + ' ' + (w.code || '') : '', i ? tt('lims.instrument', 'Instrument') + ' ' + (i.name || '') : '', t ? tt('lims.test', 'Test') + ' ' + (t.code || t.name || '') : ''].filter(Boolean);
    const closing = !!old && !!S.params.close, status = closing ? 'closed' : ncState(old);
    const sel = (id2, list, v) => `<select id="${id2}" class="lims-search">${list.map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${esc(tt(x[2], x[1]))}</option>`).join('')}</select>`;
    const area = (id2, v, ph) => `<textarea id="${id2}" class="lims-search" rows="3" placeholder="${esc(ph)}">${esc(v || '')}</textarea>`;
    root.innerHTML = `
      ${crumbs}
      <div class="lims-toolbar"><h2 class="lims-title">${old ? esc(closing ? lbF('lims.closeNamed', 'Close {name}', { name: old.no || 'nonconformance' }) : lbF('lims.editNamed', 'Edit {name}', { name: old.no || 'nonconformance' })) : lbT('lims.raiseNc', 'Raise a nonconformance')}</h2></div>
      ${!old ? `<div class="lims-card" style="font-size:13px;color:var(--muted);">${lbT('lims.ncNewNote', 'Fill in what you know now: once it is raised, only an owner can change it.')}</div>` : ''}
      ${closing ? `<div class="lims-card" style="font-size:13px;">${lbT('lims.ncCloseNote', 'To close it, record the corrective action and the check that it worked.')}</div>` : ''}
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>${lbT('lims.ncWhatWrong', 'What went wrong, in a few words')} *</label><input id="ncf_title" class="lims-search" value="${esc(p.title || (old ? ncTitle(old) : ''))}" placeholder="e.g. CRM out of range on WS-…"></div>
          <div class="lims-field"><label>${lbT('lims.source', 'Source')}</label>${sel('ncf_source', NC_SOURCES, p.source || 'other')}</div>
          <div class="lims-field"><label>${lbT('lims.severity', 'Severity')}</label>${sel('ncf_severity', NC_SEVERITY, NC_SEVERITY.some(x => x[0] === p.severity) ? p.severity : 'minor')}</div>
          ${links.length ? `<div class="lims-field lims-field-wide"><label>${lbT('lims.about', 'About')}</label><div>${links.map(x => chip(x, 'neutral')).join(' ')}</div></div>` : ''}
          <div class="lims-field lims-field-wide"><label>${lbT('lims.whatHappened', 'What happened')} *</label>${area('ncf_detail', p.detail || (old && !old.detail ? old.ref : ''), 'What was found, where and when')}</div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.immediateAction', 'Immediate action')}</label>${area('ncf_immediate', p.immediateAction, 'What was done at once (results held back, instrument taken out of use, …)')}</div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.cause', 'Cause')}</label>${area('ncf_cause', p.cause, 'Why it happened, once known')}</div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.correctiveAction', 'Corrective action')}</label>${area('ncf_corrective', p.correctiveAction, 'What is done so it doesn’t happen again')}</div>
          <div class="lims-field"><label>${lbT('lims.whoFollowsUp', 'Who follows it up')}</label><select id="ncf_owner" class="lims-search"><option value="">${lbT('lims.notChosen', '— not chosen —')}</option>${users.map(u => `<option value="${esc(u.id)}"${p.owner != null && String(p.owner) === String(u.id) ? ' selected' : ''}>${esc(u.name || u.id)}</option>`).join('')}</select></div>
          <div class="lims-field"><label>${lbT('lims.due', 'Due')}</label><input id="ncf_due" type="date" class="lims-search" value="${esc(String(dateOf(p.due) || '').slice(0, 10))}"></div>
          ${old ? `<div class="lims-field"><label>${lbT('lims.status', 'Status')}</label>${sel('ncf_status', NC_STATUS, status)}</div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.checkItWorked', 'Check that it worked')}${closing ? ' *' : ''}</label>${area('ncf_effective', old.effective, 'How it was checked that the action worked, and when')}</div>` : ''}
        </div>
      </div>
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveNc', old ? old.id : null)}>💾 ${old ? (closing ? lbT('lims.closeIt', 'Close it') : lbT('lims.save', 'Save')) : lbT('lims.raiseIt', 'Raise it')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }

  window.limsSaveNc = async function(existingId) {
    if (saveStopped(existingId, 'a nonconformance')) return;
    const old = existingId != null ? await DB.get('ncs', existingId) : null;
    if (existingId != null && !old) { toast('This nonconformance was not found', 'warn'); return; }
    // (a field not on the screen keeps what it had)
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const keep = (id, key) => { const x = v(id); return x == null ? (old && old[key] != null ? old[key] : '') : x; };
    const title = keep('ncf_title', 'title'), detail = keep('ncf_detail', 'detail');
    if (!title) { toast('Say what went wrong, in a few words', 'warn'); return; }
    if (!detail) { toast('Say what happened', 'warn'); return; }
    const due = keep('ncf_due', 'due');
    if (due && !recDay(String(due))) { toast('The due date can’t be read. Choose it again, or leave it empty.', 'warn'); return; }
    const raisedDay = old && ncRaised(old) ? localDay(new Date(ncRaised(old))) : localDay();
    if (due && String(due) < raisedDay) { toast('The due date can’t be before the day it was raised', 'warn'); return; }
    const source = keep('ncf_source', 'source'), severity = keep('ncf_severity', 'severity');
    const status = old ? (v('ncf_status') || ncState(old)) : 'open';
    const corrective = keep('ncf_corrective', 'correctiveAction'), effective = old ? keep('ncf_effective', 'effective') : '';
    if (status === 'closed' && !corrective) { toast('Record the corrective action before you close it', 'warn'); return; }
    if (status === 'closed' && !effective) { toast('Record the check that the action worked before you close it', 'warn'); return; }
    const ownerId = keep('ncf_owner', 'owner'), users = await DB.all('users');
    const ownerRec = users.find(u => String(u.id) === String(ownerId));
    const fields = { title, detail, source: NC_SOURCES.some(x => x[0] === source) ? source : 'other', severity: NC_SEVERITY.some(x => x[0] === severity) ? severity : 'minor',
      immediateAction: keep('ncf_immediate', 'immediateAction'), cause: keep('ncf_cause', 'cause'), correctiveAction: corrective,
      owner: ownerId === '' || ownerId == null ? null : (ownerRec ? ownerRec.id : ownerId), due: due || null };
    let n;
    if (!old) {
      const p = (S.params && S.params.prefill) || {};
      const ref = (k) => p[k] == null || p[k] === '' ? null : p[k];
      n = Object.assign({ id: uid('nc'), no: await ncNextNo(), raisedAt: nowISO(), raisedBy: S.currentUser.id,
        sampleId: ref('sampleId'), resultId: ref('resultId'), worksheetId: ref('worksheetId'), instrumentId: ref('instrumentId'), testId: ref('testId') },
        fields, { status: 'open', closedAt: null, closedBy: null, effective: '' });
    } else {
      n = Object.assign({}, old, fields, { status, effective });
      if (status === 'closed' && ncState(old) !== 'closed') { n.closedAt = nowISO(); n.closedBy = S.currentUser.id; }
      if (status !== 'closed') { n.closedAt = null; n.closedBy = null; }
      if (JSON.stringify(n) === JSON.stringify(old)) { toast('Nothing changed'); recDone('nc', { id: old.id }, 'ncs'); return; }
    }
    await DB.put('ncs', n);
    await DB.audit(!old ? 'CREATE' : status === 'closed' && ncState(old) !== 'closed' ? 'CLOSE' : 'UPDATE', 'nc', n.id, old, n);
    toast(!old ? n.no + ' raised' : status === 'closed' && ncState(old) !== 'closed' ? n.no + ' closed' : n.no + ' saved', 'ok');
    recDone('nc', { id: n.id }, old ? null : 'ncs');
  };

  // Raise one from where the problem was seen (a failed QC check, a rejected result, a failed calibration): the form, filled in.
  // prefill: { source: 'qc' | 'rejection' | 'calibration' | 'complaint' | 'other', title, detail, sampleId, resultId, worksheetId,
  // instrumentId, testId }.
  function limsNcNew(prefill) { limsGo('nc-form', { prefill: prefill || {} }); }
  window.limsNcNew = limsNcNew;
  // From a failed QC check on a worksheet (key: the check's key on the screen)
  window.limsNcFromQc = async function(wsId, key) {
    if (limsNoAdd()) return;
    const w = await DB.get('worksheets', wsId);
    if (!w) return;
    const rows = Array.isArray(w.qc) ? w.qc : [], q = rows.find((x, j) => qcKey(x, j) === String(key)) || null;
    const t = await DB.get('tests', w.test), what = q ? qcTypeWord(q.type) : 'QC check', tn = t ? (t.code || t.name) : (w.testName || '');
    limsNcNew({ source: 'qc', title: what + ' failed on ' + (w.code || 'a worksheet') + (tn ? ' (' + tn + ')' : ''),
      detail: what + (q ? ': expected ' + (q.expected || '—') + ', found ' + (q.actual != null ? q.actual : '—') : '') + ', on worksheet ' + (w.code || '') + (tn ? ' for ' + tn : '') + '.',
      worksheetId: w.id, testId: w.test });
  };
  // From a failed calibration
  window.limsNcFromCal = async function(calId) {
    if (limsNoAdd()) return;
    const c = await DB.get('calibrations', calId);
    if (!c) return;
    const i = await DB.get('instruments', c.instrumentId);
    limsNcNew({ source: 'calibration', title: 'Calibration failed: ' + (i ? i.name : 'an instrument'),
      detail: (c.type || 'Calibration') + ' on ' + fmtDate(c.date) + ' failed.' + (c.reference ? ' Reference used: ' + c.reference + '.' : '') + (c.notes ? ' Notes: ' + c.notes : ''),
      instrumentId: c.instrumentId });
  };

  /* ---------- PERSONNEL ---------- */
  // A person's competencies, each as limsCompetence sees it (B5: an authorised one whose review is overdue is lapsed)
  function recCompRows(cms, userId) {
    const seen = new Set(), out = [];
    (cms || []).forEach(c => { if (!c || String(c.userId) !== String(userId) || seen.has(String(c.testId))) return; seen.add(String(c.testId)); out.push(Object.assign({ testId: c.testId }, limsCompetence(cms, userId, c.testId))); });
    return out;
  }
  const NAMES_ONLY_NOTE = 'Full Personnel records are for owners. You see your own record and the team’s names.';
  const lbActive = (u) => chip(u.active ? tt('lims.active', 'Active') : tt('lims.inactive', 'Inactive'), u.active ? 'ok' : 'neutral');
  // A competency's status in the screen's words (the select's, and the chip on the person's page)
  const LB_COMP = { none: ['lims.compNone', 'Not authorised'], training: ['lims.inTraining', 'In training'], witnessed: ['lims.compWitnessed', 'Witnessed'], authorised: ['lims.compAuthorised', 'Authorised'] };
  const lbComp = (st) => LB_COMP[st] ? tt(LB_COMP[st][0], LB_COMP[st][1]) : String(st || '—');
  async function renderPersonnel(root) {
    const users = await DB.all('users');
    const cms = await DB.all('competencies');
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const own = limsCanSignOff(), namesOnly = users.some(u => u._namesOnly);
    const sorted = users.slice().sort((a, b) => ((!a.active) - (!b.active)) || String(a.name || '').localeCompare(String(b.name || '')));
    const code = (id) => testMap[id] ? (testMap[id].code || testMap[id].name) : '?';
    // H8: the name, role or e-mail; 50 at a time
    const found = listFind('personnel', sorted, u => u._namesOnly ? String(u.name || '') : [u.name, u.role, u.email].join(' '));
    const page = listPage('personnel', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.personnel', 'Personnel'),view:'personnel'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.personnelCompetency', 'Personnel & Competency')} <span class="lims-count">${esc(lbCount('personnel', found.length, users.length))}</span></h2>
        ${listSearch('personnel', tt('lims.searchPersonnel', 'Search name, role or e-mail'))}
        ${own?`<button class="lims-btn primary"${go('person-form')}>➕ ${lbT('lims.addOperator', 'Add operator')}</button>`:''}
      </div>
      ${namesOnly ? `<div class="lims-card" style="font-size:13px;color:var(--muted);">${lbT('lims.namesOnlyNote', NAMES_ONLY_NOTE)}</div>` : ''}
      <table class="lims-table">
        ${lbHead([['lims.name', 'Name'], ['lims.role', 'Role'], ['lims.email', 'Email'], ['lims.authorisedTests', 'Authorised tests'], ['lims.inTraining', 'In training'], ['lims.status', 'Status'], ''])}
        <tbody>${page.rows.map(u => {
          if (u._namesOnly) return `<tr><td><strong>${esc(u.name)}</strong></td><td colspan="4" style="color:var(--muted);">—</td><td>${lbActive(u)}</td><td></td></tr>`;
          const rows = recCompRows(cms, u.id);
          const auth = rows.filter(c => c.state === 'authorised' || c.state === 'lapsed');
          const train = rows.filter(c => c.state === 'training' || c.state === 'witnessed');
          const named = (k, en) => esc(lbF(k, en, { name: u.name }));
          return `<tr${go('person', { id: u.id })}>
            <td><strong>${esc(u.name)}</strong></td>
            <td>${chip(u.role,'neutral')}</td>
            <td>${esc(u.email)}</td>
            <td>${auth.length?auth.map(c=>c.state === 'lapsed' ? `<span title="${lbT('lims.reviewOverdueLapsed', 'Review overdue: lapsed')}">${chip(lbF('lims.codeLapsed', '{code} lapsed', { code: code(c.testId) }),'fail')}</span>` : chip(code(c.testId),'ok')).join(' '):'—'}</td>
            <td>${train.length?train.map(c=>chip(code(c.testId),'warn')).join(' '):'—'}</td>
            <td>${lbActive(u)}</td>
            <td style="white-space:nowrap;">
              ${own?`<button class="lims-btn ghost" title="${named('lims.editNamed', 'Edit {name}')}"${go('person-form', { id: u.id })}>✏️</button>
              ${u.active ? `<button class="lims-btn ghost" title="${named('lims.removeOrInactiveNamed', 'Remove {name}, or make inactive')}"${act('limsDeleteUser', u.id)}>🗑️</button>` : ''}`:''}
            </td>
          </tr>`;
        }).join('') || listNone('personnel', 7, esc(own ? lbF('lims.noOperatorsAdd', 'No operators yet — click {add} to create one', { add: '➕ ' + tt('lims.addOperator', 'Add operator') }) : tt('lims.noOperatorsOwner', 'No operators yet. An owner adds them.')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  /* ---------- PERSON FORM (add / edit) ---------- */
  async function renderPersonForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const isNew = id == null;
    const u = !isNew ? (await DB.get('users', id)) : { id:'', name:'', role:'analyst', email:'', signature:'', active:true };
    if (!u) { root.innerHTML = `<div class="lims-empty">Person not found</div>`; return; }
    const crumbs = breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.personnel', 'Personnel'),view:'personnel'},{label:isNew?tt('lims.addOperator', 'Add operator'):lbF('lims.editNamed', 'Edit {name}', { name: u.name }),view:'person-form'}]);
    if (u._namesOnly || !limsCanSignOff()) { root.innerHTML = crumbs + `<div class="lims-card"><div class="lims-empty">${esc(u._namesOnly ? NAMES_ONLY_NOTE : 'Only an owner can change Personnel records.')}</div></div>`; return; }
    const roles = [
      { v:'admin',      label:tt('lims.roleAdmin', 'Admin (full access)') },
      { v:'authoriser', label:tt('lims.roleAuthoriser', 'Authoriser (signs off reports)') },
      { v:'reviewer',   label:tt('lims.roleReviewer', 'Reviewer (reviews results)') },
      { v:'analyst',    label:tt('lims.roleAnalyst', 'Analyst (enters results)') },
      { v:'sampler',    label:tt('lims.roleSampler', 'Sampler (collects samples)') },
      { v:'viewer',     label:tt('lims.roleViewer', 'Viewer (read-only)') }
    ];
    // The competency editor is for a saved operator (it needs an id): a new one is saved first, then opened again.
    const tests = await DB.all('tests');
    const allCompetencies = await DB.all('competencies');
    const userCompetencies = isNew ? [] : allCompetencies.filter(c => String(c.userId) === String(id));
    const compByTest = Object.fromEntries(userCompetencies.map(c => [String(c.testId), c]));
    // live tests, and a retired one this person has a record for
    const shown = tests.filter(t => !t.retired || compByTest[String(t.id)]);
    const cats = recCats(shown);
    let row = 0;
    const competencyEditor = isNew ? `
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.competencies', 'Competencies')}</div>
        <p style="color:#6b7684;font-size:13px;margin:0;">${lbT('lims.compSaveFirst', 'Save the operator first, then come back to set their authorised tests, training status, and review dates.')}</p>
      </div>
    ` : `
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.competencyMatrix', 'Competency matrix')}</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">Set what each operator is authorised to perform. <strong>Authorised</strong> = signed off; <strong>In training</strong> = working towards competency under supervision; <strong>Witnessed</strong> = recently observed performing the test. An authorised test whose review is overdue is <strong>lapsed</strong> until it is reviewed. Only the rows you change are saved, signed by you.</p>
        <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <button class="lims-btn ghost" type="button"${act('limsCompMarkAll', 'authorised')}>${lbT('lims.markAllAuthorised', 'Mark all authorised')}</button>
          <button class="lims-btn ghost" type="button"${act('limsCompMarkAll', 'training')}>${lbT('lims.markAllTraining', 'Mark all in training')}</button>
          <button class="lims-btn ghost" type="button"${act('limsCompMarkAll', 'none')}>${lbT('lims.clearAll', 'Clear all')}</button>
        </div>
        <div style="max-height:480px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${cats.length ? cats.map(cat=>`
            <div style="margin-bottom:14px;">
              <div style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;opacity:0.7;margin-bottom:6px;">${esc(cat)}</div>
              <table class="lims-table compact" style="margin:0;">
                <thead><tr><th style="width:32%;">${lbT('lims.test', 'Test')}</th><th>${lbT('lims.status', 'Status')}</th><th>${lbT('lims.assessed', 'Assessed')}</th><th>${lbT('lims.nextReview', 'Next review')}</th></tr></thead>
                <tbody>
                  ${shown.filter(t=>recCat(t)===cat).sort(recByName).map(t=>{
                    const c = compByTest[String(t.id)] || { status:'none', assessed:'', nextReview:'' };
                    const k = c.id ? limsCompetence([c], c.userId, c.testId) : null, r = row++;
                    const note = !k ? '' : k.state === 'lapsed' ? chip(tt('lims.lapsedReviewOverdue', 'Lapsed: review overdue'),'fail') : (k.state === 'authorised' && k.review.state === 'soon') ? chip(lbF('lims.reviewInN', 'Review in {n}d', { n: k.review.days }),'warn') : (k.state === 'authorised' && k.review.state === 'missing') ? chip(tt('lims.noReviewDate', 'No review date'),'warn') : '';
                    const tn = (t.code == null ? '' : String(t.code)) + ' · ' + (t.name == null ? '' : String(t.name)), forT = (key, en) => esc(lbF(key, en, { test: tn }));
                    return `<tr>
                      <td><strong>${esc(t.code)}</strong> · ${esc(t.name)}${recRetiredChip(t)}</td>
                      <td>
                        <select id="cfS-${r}" class="lims-search cf_status" data-row="${r}" data-test-id="${esc(t.id)}" data-existing-id="${esc(c.id||'')}" aria-label="${forT('lims.statusFor', 'Status for {test}')}" style="padding:6px 8px;font-size:13px;">
                          <option value="none"       ${c.status==='none'      ?'selected':''}>${esc(lbComp('none'))}</option>
                          <option value="training"   ${c.status==='training'  ?'selected':''}>${esc(lbComp('training'))}</option>
                          <option value="witnessed"  ${c.status==='witnessed' ?'selected':''}>${esc(lbComp('witnessed'))}</option>
                          <option value="authorised" ${c.status==='authorised'?'selected':''}>${esc(lbComp('authorised'))}</option>
                        </select>${note ? '<div style="margin-top:4px;">' + note + '</div>' : ''}
                      </td>
                      <td><input type="date" id="cfA-${r}" class="lims-search cf_assessed" data-test-id="${esc(t.id)}" value="${esc(String(c.assessed||'').slice(0,10))}" max="${localDay()}" aria-label="${forT('lims.assessedFor', 'Assessed for {test}')}" style="padding:6px 8px;font-size:13px;"></td>
                      <td><input type="date" id="cfR-${r}" class="lims-search cf_review" data-test-id="${esc(t.id)}" value="${esc(String(c.nextReview||'').slice(0,10))}" aria-label="${forT('lims.nextReviewFor', 'Next review for {test}')}" style="padding:6px 8px;font-size:13px;"></td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `).join('') : `<div style="opacity:0.6;font-size:13px;">${lbT('lims.noTestsYetAdd', 'No tests in catalogue yet — add some under Tests first.')}</div>`}
        </div>
      </div>
    `;

    root.innerHTML = `
      ${crumbs}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addNewOperator', 'Add new operator') : esc(lbF('lims.editNamed', 'Edit {name}', { name: u.name }))}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.operatorDetails', 'Operator details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>${lbT('lims.fullName', 'Full name')} *</label><input id="pf_name" class="lims-search" value="${esc(u.name)}" placeholder="e.g. Dr. J. Smith"></div>
          <div class="lims-field"><label>${lbT('lims.role', 'Role')} *</label>
            <select id="pf_role" class="lims-search">
              ${roles.map(r=>`<option value="${esc(r.v)}" ${u.role===r.v?'selected':''}>${esc(r.label)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.sigInitials', 'Signature initials')}</label><input id="pf_sig" class="lims-search" value="${esc(u.signature)}" placeholder="e.g. JS" maxlength="6"></div>
          <div class="lims-field"><label>${lbT('lims.email', 'Email')} *</label><input id="pf_email" type="email" class="lims-search" value="${esc(u.email)}" placeholder="user@company.com"></div>
          <div class="lims-field"><label>${lbT('lims.status', 'Status')}</label>
            <select id="pf_active" class="lims-search">
              <option value="1" ${u.active?'selected':''}>${lbT('lims.active', 'Active')}</option>
              <option value="0" ${!u.active?'selected':''}>${lbT('lims.inactive', 'Inactive')}</option>
            </select>
          </div>
        </div>
        <p style="font-size:12px;color:#6b7684;margin-top:10px;">The role says what this person does in the lab: an <strong>Authoriser</strong> signs off results, a <strong>Reviewer</strong> checks them, an <strong>Analyst</strong> enters them. A result is signed by whoever is signed in. An owner who entered it can review or authorise it only when no other owner with such a role can, and the result then says so.</p>
      </div>
      ${competencyEditor}
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveUser', isNew ? null : u.id)}>💾 ${isNew ? lbT('lims.saveOperator', 'Save operator') : lbT('lims.saveOperatorComps', 'Save operator & competencies')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }
  // The competency matrix's buttons: every test's status set at once (saved with the form, as a change made by hand is)
  window.limsCompMarkAll = function (status) { document.querySelectorAll('.cf_status').forEach(function (s) { s.value = status; }); };

  window.limsSaveUser = async function(existingId) {
    if (saveStopped(existingId, 'personnel')) return;
    const old = existingId != null ? await DB.get('users', existingId) : null;
    if (existingId != null && !old) { toast('This person was not found', 'warn'); return; }
    if (old && old._namesOnly) { toast(NAMES_ONLY_NOTE, 'warn'); return; }
    // (a field not on the screen keeps what it had)
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const name = v('pf_name') != null ? v('pf_name') : (old ? old.name || '' : '');
    const email = v('pf_email') != null ? v('pf_email') : (old ? old.email || '' : '');
    if (!name) { toast('Name is required', 'warn'); return; }
    if (!email) { toast('Email is required', 'warn'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Check the email address: it should look like user@company.com', 'warn'); return; }
    const role = v('pf_role') || (old && old.role) || 'analyst';
    let signature = (v('pf_sig') != null ? v('pf_sig') : (old ? old.signature || '' : '')).toUpperCase();
    if (!signature) signature = name.split(/\s+/).map(w=>w[0]||'').join('').toUpperCase().slice(0,4);   // (from the initials)
    if (signature.length > 6) { toast('Signature initials: 6 letters at most', 'warn'); return; }
    const active = v('pf_active') != null ? v('pf_active') === '1' : (old ? !!old.active : true);

    // The competencies (an operator already saved): only the rows that changed are saved, signed by whoever saves them (B7). All
    // are checked before anything is saved.
    const plan = [], today = localDay();
    if (old) {
      const tests = await DB.all('tests');
      const comps = (await DB.all('competencies')).filter(c => String(c.userId) === String(old.id));
      for (const sel of Array.from(document.querySelectorAll('.cf_status'))) {
        const tid = sel.getAttribute('data-test-id'), exId = sel.getAttribute('data-existing-id') || '', r = sel.getAttribute('data-row');
        const ex = exId ? comps.find(c => String(c.id) === exId) || null : null;
        const t = tests.find(x => String(x.id) === String(tid)) || null, label = t ? (t.code || t.name) : String(tid);
        const status = sel.value;
        const aEl = document.getElementById('cfA-' + r), rEl = document.getElementById('cfR-' + r);
        const assessed = aEl && aEl.value != null ? String(aEl.value).trim() : (ex ? String(ex.assessed || '').slice(0, 10) : '');
        const review = rEl && rEl.value != null ? String(rEl.value).trim() : (ex ? String(ex.nextReview || '').slice(0, 10) : '');
        if (status === 'none') { if (ex) plan.push({ del: ex }); continue; }
        if (ex && status === (ex.status || 'none') && assessed === String(ex.assessed || '').slice(0, 10) && review === String(ex.nextReview || '').slice(0, 10)) continue;   // unchanged
        if (assessed && !recDay(assessed)) { toast(label + ': the assessment date can’t be read', 'warn'); return; }
        if (assessed && assessed > today) { toast(label + ': the assessment date can’t be in the future', 'warn'); return; }
        if (review && !recDay(review)) { toast(label + ': the review date can’t be read', 'warn'); return; }
        const a = assessed || today;
        if (review && review <= a) { toast(label + ': the next review must be after the assessment', 'warn'); return; }
        plan.push({ put: Object.assign({}, ex || {}, { id: ex ? ex.id : uid('cm'), userId: old.id, testId: ex ? ex.testId : (t ? t.id : tid), status, assessed: a, nextReview: review || null, assessor: S.currentUser ? S.currentUser.id : null }), before: ex });
      }
    }

    const u = Object.assign({}, old || {}, { name, role, email, signature, active }, { id: old ? old.id : uid('u') });
    const changed = !old || JSON.stringify(u) !== JSON.stringify(old);
    if (changed) {
      await DB.put('users', u);
      await DB.audit(old ? 'UPDATE' : 'CREATE', 'user', u.id, old, u);
    }
    let upserts = 0, removals = 0;
    const was = [], now = [];
    for (const step of plan) {
      if (step.del) { await DB.del('competencies', step.del.id); removals++; was.push(step.del); now.push({ id: step.del.id, testId: step.del.testId, status: 'none' }); }
      else { await DB.put('competencies', step.put); upserts++; was.push(step.before || { testId: step.put.testId, status: 'none' }); now.push(step.put); }
    }
    if (upserts || removals) await DB.audit('COMPETENCY_UPDATE', 'user', u.id, { competencies: was }, { upserts, removals, competencies: now });

    toast(!old ? 'Operator added — open them again to set competencies' : (changed || upserts || removals) ? 'Operator updated' : 'Nothing changed', 'ok');
    recDone('person', { id: u.id }, 'personnel');
  };

  // Remove a person (F4): one with competency records or results stays, made inactive instead
  window.limsDeleteUser = async function(id) {
    if (limsOwnerOnly('remove an operator')) return;
    if (S.currentUser && String(S.currentUser.id) === String(id)) {
      toast('Cannot delete the currently logged-in operator', 'warn');
      return;
    }
    const u = await DB.get('users', id);
    if (!u || u._namesOnly) { render(); return; }
    const used = await recUses('user', u.id);
    if (used) {
      if (!u.active) { toast((u.name || 'This person') + ' has ' + used + ', so the record stays. It is inactive already.', 'warn', 6000); return; }
      if (!confirm((u.name || 'This person') + ' has ' + used + ', so the record can’t be removed. Make them inactive instead? Their records are kept.')) return;
      const before = Object.assign({}, u);
      const n = Object.assign({}, u, { active: false });
      await DB.put('users', n);
      await DB.audit('DEACTIVATE', 'user', n.id, before, { active: false });
      toast((u.name || 'Operator') + ' made inactive', 'ok');
      render(); return;
    }
    if (!confirm('Remove ' + (u.name || 'this operator') + '? Nothing in the lab records refers to them. Their audit trail entries are kept.')) return;
    await DB.del('users', u.id);
    await DB.audit('DELETE', 'user', u.id, u, null);
    toast('Operator removed', 'ok');
    render();
  };

  async function renderPersonDetail(root) {
    const u = await DB.get('users', S.params.id);
    if (!u) { root.innerHTML = `<div class="lims-empty">Person not found</div>`; return; }
    const crumbs = breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.personnel', 'Personnel'),view:'personnel'},{label:u.name,view:'person',params:{id:u.id}}]);
    if (u._namesOnly) { root.innerHTML = crumbs + `<div class="lims-toolbar"><h2 class="lims-title">${esc(u.name)}</h2></div><div class="lims-card" style="font-size:13px;color:var(--muted);">${lbT('lims.namesOnlyNote', NAMES_ONLY_NOTE)}</div>`; return; }
    const all = await DB.all('competencies');
    const cms = all.filter(c=>String(c.userId)===String(u.id));
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const userMap = Object.fromEntries((await DB.all('users')).map(x=>[x.id,x.name]));
    const lapsed = cms.filter(c => limsCompetence([c], u.id, c.testId).state === 'lapsed').length;
    root.innerHTML = `
      ${crumbs}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(u.name)}</h2>${chip(u.role,'neutral')}
        ${limsCanSignOff()?`<button class="lims-btn primary"${go('person-form', { id: u.id })}>✏️ ${lbT('lims.edit', 'Edit')}</button>`:''}
      </div>
      ${lapsed ? `<div class="lims-card" style="border-left:4px solid #e53935;">${lapsed === 1 ? 'One authorisation has' : lapsed + ' authorisations have'} lapsed: the review is overdue. ${esc(u.name || 'This person')} shouldn’t sign results for ${lapsed === 1 ? 'that test' : 'those tests'} until reviewed.</div>` : ''}
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.contact', 'Contact')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${lbT('lims.email', 'Email')}</label><div>${esc(u.email)}</div></div>
          <div class="lims-field"><label>${lbT('lims.sigInitials', 'Signature initials')}</label><div>${esc(u.signature)}</div></div>
          <div class="lims-field"><label>${lbT('lims.role', 'Role')}</label><div>${esc(u.role)}</div></div>
          <div class="lims-field"><label>${lbT('lims.status', 'Status')}</label><div>${lbActive(u)}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.competencyMatrix', 'Competency matrix')}</div>
        <table class="lims-table compact">
          ${lbHead([['lims.test', 'Test'], ['lims.status', 'Status'], ['lims.assessed', 'Assessed'], ['lims.nextReview', 'Next review'], ['lims.assessor', 'Assessor']])}
          <tbody>${cms.slice().sort((a, b) => recByName(testMap[a.testId] || {}, testMap[b.testId] || {})).map(c=>{ const k = limsCompetence([c], u.id, c.testId); return `<tr>
            <td><strong>${esc(testMap[c.testId]?testMap[c.testId].code:'—')}</strong> ${esc(testMap[c.testId]?testMap[c.testId].name:'')}${recRetiredChip(testMap[c.testId])}</td>
            <td>${k.state === 'lapsed' ? chip(tt('lims.lapsedReviewOverdue', 'Lapsed: review overdue'),'fail') : chip(lbComp(c.status), c.status==='authorised'?'ok':(c.status==='training'?'warn':'neutral'))}</td>
            <td>${fmtDate(c.assessed)}</td>
            <td>${fmtDate(c.nextReview)}${c.status === 'authorised' && k.state !== 'lapsed' ? ' ' + lbDue(c.nextReview, 30, { missing: tt('lims.noReviewDate', 'No review date'), ok: tt('lims.ok', 'OK') }) : ''}</td>
            <td>${esc(userMap[c.assessor]||'—')}</td>
          </tr>`; }).join('') || `<tr><td colspan="5">${lbT('lims.noCompetencies', 'No competencies assigned')}</td></tr>`}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- DOCUMENTS ---------- */
  async function renderDocuments(root) {
    const docs = await DB.all('documents');
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const own = limsCanSignOff();
    const sorted = docs.slice().sort((a, b) => ((a.status === 'retired') - (b.status === 'retired')) || String(a.code || a.title || '').localeCompare(String(b.code || b.title || '')));
    const canAdd = limsCanAddResult();
    // H8: the code, title, type or status; 50 at a time
    const found = listFind('documents', sorted, d => [d.code, d.title, d.type, statusWord(d.status), userMap[d.owner]].join(' '));
    const page = listPage('documents', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.documents', 'Documents'),view:'documents'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.controlledDocuments', 'Controlled Documents')} <span class="lims-count">${esc(lbCount('documents', found.length, sorted.length, docs.filter(d => d.status !== 'retired').length))}</span></h2>
        ${listSearch('documents', tt('lims.searchDocuments', 'Search code, title, type or status'))}
        ${canAdd?`<button class="lims-btn primary"${go('document-form')}>➕ ${lbT('lims.addDocument', 'Add document')}</button>`:''}
      </div>
      <table class="lims-table">
        ${lbHead([['lims.title', 'Title'], ['lims.type', 'Type'], ['lims.version', 'Version'], ['lims.effective', 'Effective'], ['lims.reviewBy', 'Review by'], ['lims.owner', 'Owner'], ['lims.status', 'Status'], ''])}
        <tbody>${page.rows.map(d => {
          const revChip = d.status === 'retired' ? '' : lbDue(d.review, 90, { missing: tt('lims.noDate', 'No date'), overdue: tt('lims.overdue', 'Overdue'), soon: tt('lims.dueNd', 'Due {n}d') });
          const hasContent = d.content && String(d.content).trim().length > 0;
          const named = (k, en) => esc(lbF(k, en, { name: d.title }));
          return `<tr${go('document', { id: d.id })}>
            <td><strong>${esc(d.title)}</strong>${hasContent?' <span style="font-size:11px;opacity:0.6;">📄</span>':''}</td>
            <td>${esc(d.type)}</td>
            <td>${esc(d.ver)}</td>
            <td>${fmtDate(d.effective)}</td>
            <td>${fmtDate(d.review)} ${revChip}</td>
            <td>${esc(userMap[d.owner]||'—')}</td>
            <td>${chip(statusWord(d.status), d.status==='approved'?'ok':d.status==='retired'?'neutral':'warn')}${d.draft?`<div style="font-size:11px;color:var(--muted);">${lbT('lims.revisionDrafted', 'Revision drafted')}</div>`:''}</td>
            <td style="white-space:nowrap;">
              ${hasContent?`<button class="lims-btn ghost" title="${named('lims.printPdfNamed', 'Print {name} as a PDF')}"${act('limsDocumentPdf', d.id)}>🖨️</button>`:''}
              ${own && d.status !== 'retired'?`<button class="lims-btn ghost" title="${named('lims.editNamed', 'Edit {name}')}"${go('document-form', { id: d.id })}>✏️</button>
              <button class="lims-btn ghost" title="${d.status === 'draft' ? named('lims.removeDraftNamed', 'Remove the draft {name}') : named('lims.retireNamed', 'Retire {name}')}"${act('limsDeleteDocument', d.id)}>🗑️</button>`:''}
            </td>
          </tr>`;
        }).join('') || listNone('documents', 8, esc(canAdd ? lbF('lims.noDocumentsAdd', 'No documents yet — click {add} to register one.', { add: '➕ ' + tt('lims.addDocument', 'Add document') }) : tt('lims.noDocuments', 'No documents yet.')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  /* ---------- REPORTS & COA ---------- */
  async function renderReports(root) {
    const samples = (await DB.all('samples')).slice().sort((a, b) => (Date.parse(b.received || '') || 0) - (Date.parse(a.received || '') || 0));
    const testMap = Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t]));
    const bySample = {}, worksheets = await DB.all('worksheets');
    (await DB.all('results')).forEach(r => { (bySample[r.sampleId] = bySample[r.sampleId] || []).push(r); });
    const owner = limsCanSignOff();
    const stage = (s) => s.status === 'released' || s.status === 'reported' ? 'issued' : s.status === 'authorised' ? 'ready' : s.status === 'rejected' ? 'rejected' : 'open';
    const action = (s) => {
      if (stage(s) === 'issued') return `<button class="lims-btn primary"${act('limsCertReprint', s.id)}>📄 ${esc(tt('lims.certificate', 'Certificate'))}${s.coa && s.coa.no ? ' ' + esc(s.coa.no) : ''}</button>`;
      if (stage(s) === 'rejected') return `<span style="color:#888;font-size:12px;">${esc(statusWord('rejected'))}</span>`;
      const { missing } = certCheck(s, bySample[s.id] || [], testMap, worksheets);
      if (missing.length) return `<span style="color:var(--warn-ink,#9A6400);font-size:12px;">No authorised result for ${esc(missingText(missing))}</span>`;
      const preview = `<button class="lims-btn"${act('limsCertPreview', s.id)}>👁 ${esc(tt('lims.preview', 'Preview'))}</button>`;
      if (stage(s) === 'ready' && owner) return preview + ` <button class="lims-btn primary"${act('limsCertIssue', s.id)}>📄 ${esc(tt('lims.issueRelease', 'Issue and release'))}</button>`;
      return preview + (stage(s) === 'ready' ? '' : ` <span style="color:#888;font-size:12px;">${esc(tt('lims.notAuthorisedYet', 'Not authorised yet'))}</span>`);
    };
    const clients = await DB.all('clients');
    const clientMap = Object.fromEntries(clients.map(c=>[c.id,c.name]));
    const f = S.params.f || (S.params.sampleId ? 'all' : 'ready');
    const counts = { ready: 0, issued: 0, open: 0 };
    samples.forEach(s => { const k = stage(s); if (counts[k] != null) counts[k]++; });
    const list = samples.filter(s => f === 'all' || stage(s) === f || (S.params.sampleId && s.id === S.params.sampleId));
    // The search (H8): barcode, client, description or certificate number, as before; then a page of the list
    const found = listFind('reports', list, s => [s.barcode, clientMap[s.clientId], s.description, s.coa && s.coa.no].join(' '));
    const preselect = S.params.sampleId;
    // (opened for one sample: its row first, so the page shows it)
    if (preselect != null) { const k = found.findIndex(s => s.id === preselect); if (k > 0) found.unshift(found.splice(k, 1)[0]); }
    const page = listPage('reports', found);
    const btn = (k, label) => `<button class="lims-btn ${f===k?'primary':''}" aria-pressed="${f===k?'true':'false'}"${go('reports', { f: k })}>${esc(label)}</button>`;
    const withN = (k, en, n) => tt(k, en).replace('{n}', n);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.reports', 'Reports & COA'),view:'reports'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(tt('lims.certificatesOfAnalysis', 'Certificates of Analysis'))}</h2>
        <div style="flex:1"></div>
        ${btn('ready', withN('lims.toIssueN', 'To issue ({n})', counts.ready))} ${btn('issued', withN('lims.issuedN', 'Issued ({n})', counts.issued))} ${btn('open', withN('lims.inTheLabN', 'In the lab ({n})', counts.open))} ${btn('all', tt('lims.all', 'All'))}
      </div>
      <div class="lims-card">
        <p style="color:#6b7684;font-size:13px;margin-top:0;">Preview shows what a certificate would say, marked DRAFT: it changes nothing. Issue and release (an owner, online) has the server check every result, number the certificate and keep a copy of it; the sample is released and the customer told. Reprints come from that copy.</p>
        <div style="margin-bottom:10px;">${listSearch('reports', tt('lims.searchCertificates', 'Search barcode, client or description'))}</div>
        <table class="lims-table compact" id="limsRepTable">
          <thead><tr><th>${esc(tt('lims.barcode', 'Barcode'))}</th><th>${esc(tt('lims.client', 'Client'))}</th><th>${esc(tt('lims.description', 'Description'))}</th><th>${esc(tt('lims.received', 'Received'))}</th><th>${esc(tt('lims.status', 'Status'))}</th><th></th></tr></thead>
          <tbody>${page.rows.map(s=>`<tr style="${preselect===s.id?'background:#fffde7;':''}">
            <td><a href="#"${go('sample', { id: s.id })}><strong>${esc(s.barcode)}</strong></a></td>
            <td>${esc(clientMap[s.clientId]||'—')}</td>
            <td>${esc(s.description)}</td>
            <td>${fmtDate(s.received)}</td>
            <td>${chip(statusWord(s.status), statusChipClass(s.status))}</td>
            <td>${action(s)}</td>
          </tr>`).join('') || listNone('reports', 6, esc(tt('lims.nothingHere', 'Nothing here')))}</tbody>
        </table>
        ${page.more}
      </div>
    `;
  }

  // The laboratory's address, printed on its certificates (ISO/IEC 17025 7.8.2.1 b): the organisation's, set by an owner under Admin.
  // Kept on this phone for an offline print.
  async function limsLabAddress(fresh) {
    const org = window.HG_PROFILE && window.HG_PROFILE.organisation_id, key = 'hg_lab_address:' + (org || '');
    if (!org) return '';
    const sb = window.HG_SUPA;
    if (sb && navigator.onLine !== false && !window.__hgOfflineSession) {
      try {
        const res = await Promise.race([sb.from('organisations').select('lab_address').eq('id', org).maybeSingle(), new Promise(r => setTimeout(() => r(null), fresh ? 6000 : 3000))]);
        if (res && !res.error && res.data) { const v = String(res.data.lab_address || '').trim(); try { localStorage.setItem(key, v); } catch (_) {} return v; }
      } catch (_) {}
    }
    try { return localStorage.getItem(key) || ''; } catch (_) { return ''; }
  }
  window.limsSaveLabAddress = async function() {
    if (limsOwnerOnly('set the laboratory address')) return;
    const el = document.getElementById('limsLabAddr'), v = String((el && el.value) || '').trim().slice(0, 300);
    const sb = window.HG_SUPA, org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    if (!sb || !org || navigator.onLine === false) { toast('This needs a connection', 'warn'); return; }
    const res = await sb.from('organisations').update({ lab_address: v || null }).eq('id', org).select('lab_address');
    if (res.error || !Array.isArray(res.data) || !res.data.length) { toast('Not saved: ' + ((res.error && res.error.message) || 'only an admin of the organisation can change it'), 'warn', 7000); return; }
    try { localStorage.setItem('hg_lab_address:' + org, v); } catch (_) {}
    toast('Saved: certificates print this address');
  };

  // Everything a certificate says, from the records on this phone (the server checks the results when it is issued). rows: as printed;
  // missing: what stands in the way. The same content is kept by the server and reprinted from.
  async function certBuild(s) {
    const tests = await DB.all('tests'), testMap = Object.fromEntries(tests.map(t => [t.id, t]));
    const results = await DB.all('results'), worksheets = await DB.all('worksheets');
    const { rows, missing } = certCheck(s, results, testMap, worksheets);
    const client = s.clientId ? await DB.get('clients', s.clientId) : null;
    const users = Object.fromEntries((await DB.all('users')).map(u => [u.id, u]));
    const lab = limsLab(), assess = assessOf(s);
    // (the value as the server keeps it, which it checks the certificate by; a choice result's is its text, D7)
    const vt = (r) => { const v = (window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.valueText === 'function') ? window.HG_LIMS_SYNC.valueText(r) : resText(r); return (v == null || v === '') && isChoiceResult(r) ? resText(r) : v; };
    const out = rows.map(({ r, i }) => {
      const t = testMap[r.testId], acc = i.acc != null ? i.acc : !!(t && t.accredited);
      const row = { resultId: String(r.id), testId: String(r.testId), code: i.code || '', name: i.name || String(r.testId), method: [i.method, r.methodVer].filter(Boolean).join(' '),
        valueText: vt(r), unit: i.unit || '', min: assess === 'none' ? null : i.min, max: assess === 'none' ? null : i.max,
        flag: assess === 'none' ? 'none' : judgeAgain(r, t), sans: !!i.sans, accredited: acc, fromCatalogue: !hasSnap(r) || (!!lab.accredited && i.acc == null),
        lod: i.lod == null ? null : i.lod, loq: i.loq == null ? null : i.loq, mu: i.mu || '', entered: r.entered || null, authorised: r.authorised || null,
        authoriser: r.authoriser || null, authoriserName: r.authoriserName || (users[r.authoriser] || {}).name || '', authoriserSig: r.authoriserSig || (users[r.authoriser] || {}).signature || '' };
      if (isChoiceResult(r)) row.limit = assess === 'none' ? null : specOf(i, true, true);   // (the choice that passes: "Absent")
      const h = r.holdExceeded;
      if (h && typeof h === 'object' && limNum(h.limit) != null) row.hold = { hours: limNum(h.hours), limit: limNum(h.limit) };
      if (hasFailNote(r)) row.failNote = { told: r.failNote.told || '', how: r.failNote.how || '', toldAt: r.failNote.toldAt || null, comment: r.failNote.comment || '' };
      return row;
    });
    const accredited = !!lab.accredited && out.some(x => x.accredited);
    const failed = out.filter(x => x.flag === 'fail'), passed = out.filter(x => x.flag === 'ok'), unjudged = out.filter(x => x.flag !== 'fail' && x.flag !== 'ok');
    const names = (list) => list.map(x => x.name).join(', ');
    const sans = assess === 'limits' && failed.concat(passed).length > 0 && failed.concat(passed).every(x => x.sans);
    const by = sans ? 'the SANS 241:2015 drinking-water limits' : 'the limits shown on this certificate';
    const conclusion = [];
    if (assess === 'none') conclusion.push('The results are reported as requested, without assessment against limits.');
    else {
      if (failed.length) conclusion.push('Outside ' + by + ': ' + names(failed) + '. The sample is NOT COMPLIANT for ' + (failed.length === 1 ? 'this parameter.' : 'these parameters.'));
      else if (passed.length && !unjudged.length) conclusion.push('All tested parameters are within ' + by + '.');
      else if (passed.length) conclusion.push('The results that were judged are within the limits shown. This is not a statement of compliance for the sample as a whole.');
      else conclusion.push('No result on this certificate was judged against a limit, so it makes no statement of compliance.');
      if (unjudged.length && (failed.length || passed.length)) conclusion.push('Not judged (no limit set, or the result can’t be held against its limit): ' + names(unjudged) + '.');
    }
    const signers = [];
    out.forEach(x => {
      const name = x.authoriserName || '', at = Date.parse(x.authorised || '') || 0;
      let k = signers.find(y => y.name === name);
      if (!k) { k = { name, sig: '', at: 0 }; signers.push(k); }
      k.sig = k.sig || x.authoriserSig || ''; k.at = Math.max(k.at, at);
    });
    const times = out.map(x => Date.parse(x.entered || '')).filter(isFinite);
    const sampler = s.sampledBy ? ((users[s.sampledBy] || {}).name || String(s.sampledBy)) : '';
    const content = {
      v: 1,
      lab: { name: lab.name || '', accredited, accLine: accredited ? lab.accLine : '', contact: lab.contact || '', address: await limsLabAddress() },
      client: { name: (client && client.name) || '', contact: [client && client.contact, client && client.email, client && client.phone].filter(Boolean).join(' · '), address: (client && client.address) || '' },
      sample: { id: String(s.id), barcode: s.barcode || '', description: s.description || '', matrix: s.matrix || '', point: s.point || s.location || '', sampledAt: s.sampledAt || null, sampledBy: sampler,
        byCustomer: /^customer\b/i.test(sampler), received: s.received || null, temp: s.temp == null ? null : s.temp, receipt: receiptText(s), assess, deviation: !!(s.receipt && s.receipt.deviation) },
      tested: times.length ? { from: new Date(Math.min.apply(null, times)).toISOString(), to: new Date(Math.max.apply(null, times)).toISOString() } : null,
      rows: out, conclusion, failed: failed.length, signers: signers.map(x => ({ name: x.name, sig: x.sig, at: x.at ? new Date(x.at).toISOString() : null }))
    };
    return { content, missing, rows: out };
  }

  // Draws a certificate: mode 'draft' (Preview: marked DRAFT, no number), 'issued' (as issued) or 'copy' (a reprint). coa: its number,
  // revision, what it replaces and why, when it was issued.
  function certDraw(c, coa, mode) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = 210, L = 10, BOTTOM = 270, P = pdfSafe, draft = mode === 'draft';
    const no = draft ? 'DRAFT (not issued)' : String(coa.no || '');
    const wrap = (v, w) => [].concat(doc.splitTextToSize(P(v), w));
    const decor = () => {
      if (!draft) return;
      doc.setTextColor(225, 225, 225); doc.setFont('helvetica', 'bold'); doc.setFontSize(70);
      doc.text('DRAFT', 45, 215, { angle: 45 });
      doc.setFontSize(16); doc.text('Not issued: not a certificate', 70, 230, { angle: 45 });
      doc.setTextColor(0, 0, 0); doc.setFont('helvetica', 'normal');
    };
    decor();
    // Header: the lab's name (wrapped, never run off the page), its accreditation only with an accredited result on it, address, contact
    doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
    const nameLines = wrap((c.lab.name ? c.lab.name.toUpperCase() + ' · ' : '') + 'LABORATORY', W - 20).slice(0, 3);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    const sub = [].concat(c.lab.accLine ? wrap(c.lab.accLine, W - 20) : [], c.lab.address ? wrap(c.lab.address, W - 20) : [], c.lab.contact ? wrap(c.lab.contact, W - 20) : []);
    const band = 5 + nameLines.length * 6 + sub.length * 4 + 2;
    doc.setFillColor(0, 177, 202); doc.rect(0, 0, W, band, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(nameLines, L, 9);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); if (sub.length) doc.text(sub, L, 9 + nameLines.length * 6 - 1);
    doc.setTextColor(0, 0, 0);
    let y = band + 9;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(14);
    doc.text(draft ? 'CERTIFICATE OF ANALYSIS: DRAFT' : coa.rev ? 'AMENDED CERTIFICATE OF ANALYSIS' : 'CERTIFICATE OF ANALYSIS', L, y);
    y += 6; doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
    doc.text(P('COA No: ' + no), L, y);
    doc.text(P('Date of issue: ' + (draft ? 'not issued' : fmtDate(coa.issuedAt))), 125, y);
    y += 5;
    doc.setFontSize(8.5);
    if (mode === 'copy') { doc.text(P('Copy printed ' + fmtDT(nowISO()) + ' of the certificate as issued.'), L, y); y += 4; }
    if (!draft && coa.rev) {
      const t = wrap('This certificate replaces COA No: ' + (coa.replaces || '—') + '. Reason for the amendment: ' + (coa.reason || 'not recorded') + '.', W - 20);
      doc.text(t, L, y); y += t.length * 4;
    }
    // Client and sample (wrapped: nothing cut)
    const col = (pairs, w) => { const out = []; pairs.forEach(([k, v]) => { if (v != null && String(v).trim() !== '') wrap(k + ': ' + v, w).forEach(l => out.push(l)); }); return out; };
    const s = c.sample;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    const left = col([['Client', c.client.name || '—'], ['Contact', c.client.contact], ['Address', c.client.address],
      ['Sampled', (s.sampledAt ? fmtDT(s.sampledAt) : 'not recorded') + (s.sampledBy ? ' by ' + s.sampledBy : '')],
      ['Received', (s.received ? fmtDT(s.received) : 'not recorded') + (s.temp != null ? ', at ' + s.temp + ' °C' : '')]], 90);
    const right = col([['Sample', s.barcode], ['Description', s.description], ['Matrix', s.matrix], ['Sampling point', s.point],
      ['Tested', c.tested ? fmtDate(c.tested.from) + (fmtDate(c.tested.to) !== fmtDate(c.tested.from) ? ' to ' + fmtDate(c.tested.to) : '') : '—'],
      ['Condition on receipt', s.receipt || 'not recorded']], 88);
    y += 2;
    const boxH = Math.max(left.length, right.length) * 4 + 6;
    doc.setDrawColor(200); doc.rect(L, y, W - 20, boxH);
    doc.setFontSize(9); doc.text(left, L + 2, y + 5); doc.text(right, 108, y + 5);
    y += boxH + 7;
    // Results
    const hasU = c.rows.some(x => x.mu);
    const cols = hasU ? [[12, 46], [59, 37], [97, 22], [120, 16], [137, 18], [156, 24], [181, 18]] : [[12, 48], [61, 38], [100, 30], null, [131, 22], [154, 26], [181, 18]];
    const heads = ['Test', 'Method', 'Result', '± U', 'Unit', 'Limit', 'Judged'];
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text('Results', L, y); y += 3;
    let pages = 1;
    const heading = () => {
      doc.setFillColor(240, 245, 250); doc.rect(L, y, W - 20, 6, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8);
      cols.forEach((cl, k) => { if (cl) doc.text(heads[k], cl[0], y + 4); });
      y += 7; doc.setFont('helvetica', 'normal');
    };
    const room = (need, table) => { if (y + need <= BOTTOM) return; doc.addPage(); pages++; decor(); y = 18; doc.setFontSize(8); doc.text(P('COA No: ' + no + ' (continued)'), L, 12); if (table) heading(); };
    heading();
    const star = (x) => c.lab.accredited && !x.accredited;
    c.rows.forEach((x) => {
      doc.setFontSize(8);
      const limited = x.limit != null ? x.limit !== '—' : hasLimit(x.min, x.max);
      const cells = [wrap(x.name + (star(x) ? ' *' : '') + (x.fromCatalogue ? ' †' : ''), cols[0][1]), wrap(x.method + (x.loq != null && x.loq > 0 ? '\nLOQ ' + x.loq : ''), cols[1][1]),
        wrap(x.valueText || '', cols[2][1]), cols[3] ? wrap(x.mu ? '± ' + x.mu : '', cols[3][1]) : [], wrap(x.unit, cols[4][1]),
        wrap(c.sample.assess === 'none' ? '—' : x.limit != null ? x.limit : specText(x.min, x.max, true), cols[5][1])];
      const lines = Math.max.apply(null, cells.map(l => l.length || 1));
      room(lines * 3.5 + 1.5, true);
      cells.forEach((l, k) => { if (cols[k] && l.length) doc.text(l, cols[k][0], y + 3); });
      if (x.flag === 'fail') { doc.setTextColor(220, 38, 38); doc.text('FAIL', cols[6][0], y + 3); }
      else if (x.flag === 'ok') { doc.setTextColor(42, 157, 63); doc.text('PASS', cols[6][0], y + 3); }
      else doc.text(c.sample.assess === 'none' ? '—' : limited ? 'Not judged' : '—', cols[6][0], y + 3);
      doc.setTextColor(0, 0, 0);
      y += lines * 3.5 + 1.5;
    });
    // Notes under the table
    const notes = [];
    if (c.rows.some(star)) notes.push('* Not SANAS accredited: this test is not in the laboratory’s schedule of accreditation.');
    if (c.rows.some(x => x.fromCatalogue)) notes.push('† Saved by an older version of the app, which didn’t keep everything on the result: what it didn’t keep (the limit' + (c.lab.accredited ? ', or whether the test was accredited' : '') + ') is shown from the test catalogue as it is now.');
    if (hasU) notes.push('± U: the expanded measurement uncertainty (k = 2, about 95 % confidence), in the result’s unit.');
    if (c.rows.some(x => x.loq != null && x.loq > 0)) notes.push('LOQ: the limit of quantification. A result given as "<" a value is below it.');
    if (c.sample.assess !== 'none') notes.push('Decision rule: simple acceptance. Each result is compared with its limit as measured; the measurement uncertainty is not taken into account in the judgement.');
    if (s.byCustomer) notes.push('Sampled by the customer: the results apply to the sample as received, and the sampling details are as the customer gave them.');
    if (s.deviation) notes.push('The sample was not received as it should be (see the condition on receipt): the results may be affected.');
    c.rows.forEach(x => {
      const h = x.hold, f = x.failNote;
      if (h && h.limit != null) notes.push(x.name + ': recorded ' + (h.hours != null ? hoursWord(h.hours) + ' after sampling, ' : '') + 'past its ' + h.limit + '-hour holding time. The result may be affected.');
      if (f && (f.told || f.comment)) notes.push(x.name + ': the failure was reported' + (f.told ? ' to ' + f.told : '') + howSaid(f.how) + (f.toldAt ? ', ' + fmtDT(f.toldAt) : '') + '.' + (f.comment ? ' ' + f.comment : ''));
    });
    doc.setFontSize(7);
    notes.forEach(n => { const l = wrap(n, W - 24); room(l.length * 3 + 1, false); doc.text(l, 12, y + 3); y += l.length * 3 + 1; });
    // Conclusion
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    const said = wrap(c.conclusion.join(' '), W - 20);
    y += 5; room(6 + said.length * 4, false);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text('Conclusion', L, y); y += 5;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    if (c.failed) doc.setTextColor(220, 38, 38);
    doc.text(said, L, y); doc.setTextColor(0, 0, 0);
    y += said.length * 4 + 6;
    // Who authorised the results, as recorded on them by the server, and when
    room(8 + 16, false);
    doc.setFont('helvetica', 'bold'); doc.text('Authorised by', L, y); y += 5;
    doc.setFont('helvetica', 'normal');
    (c.signers.length ? c.signers : [{ name: '', sig: '', at: null }]).forEach(x => {
      room(16, false);
      doc.text(P(x.name || 'Not recorded'), L, y);
      doc.text(P('Electronically authorised: ' + (x.at ? fmtDT(x.at) : 'date not recorded')), L, y + 5);
      doc.text(P('Signature: ' + (x.sig || '—')), L, y + 10);
      y += 17;
    });
    if (!draft && coa.issuedByName) { room(6, false); doc.setFontSize(8); doc.text(P('Issued by ' + coa.issuedByName + ', ' + fmtDT(coa.issuedAt) + '.'), L, y); y += 5; }
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(100, 100, 100);
      doc.text(wrap('Results apply only to the sample tested, as received. This certificate may not be reproduced, except in full, without the written approval of the laboratory.', W - 20), L, 280);
      doc.text(P('COA No: ' + no + (p === pages ? ' · End of certificate' : '') + ' · Page ' + p + ' of ' + pages), L, 289);
      doc.setTextColor(0, 0, 0);
    }
    doc.save('COA-' + (draft ? 'DRAFT-' + (s.barcode || s.id) : String(coa.no || s.barcode || s.id)).replace(/[^A-Za-z0-9._-]+/g, '-') + '.pdf');
  }
  // A certificate from what it printed, for the customer portal (portal.js): a copy as issued. meta: { no, rev, replaces, reason,
  // issuedAt, issuedByName }. False when the PDF maker isn't loaded or the content isn't a certificate's.
  window.HG_LIMS_CERT_PDF = function (content, meta) {
    if (!content || !Array.isArray(content.rows) || !(window.jspdf && window.jspdf.jsPDF)) return false;
    certDraw(content, meta || {}, 'copy');
    return true;
  };
  const certPdfReady = () => { if (window.jspdf && window.jspdf.jsPDF) return true; toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.', 'warn'); return false; };

  // Preview: what the certificate would say now, marked DRAFT. Anyone; it changes nothing.
  window.limsCertPreview = async function(id) {
    if (limsJustMoved() || !certPdfReady()) return;
    const s = await DB.get('samples', id);
    if (!s) { toast('Sample not found', 'warn'); return; }
    const b = await certBuild(s);
    if (!b.rows.length) { toast('Nothing to preview yet: no authorised result. Missing: ' + missingText(b.missing), 'warn', 8000); return; }
    if (b.missing.length) toast('Draft only: not on it yet, ' + missingText(b.missing), 'info', 7000);
    try { certDraw(b.content, {}, 'draft'); } catch (e) { console.warn('[LIMS] preview', e); toast('Couldn’t make the PDF', 'warn'); }
  };
  // A certificate already issued: from the copy kept when it was issued (from v193). One from before has no copy: made again from the
  // records, with the number it had.
  window.limsCertReprint = async function(id) {
    if (limsJustMoved() || !certPdfReady()) return;
    const s = await DB.get('samples', id);
    if (!s) { toast('Sample not found', 'warn'); return; }
    if (s.coa && s.coaDoc && Array.isArray(s.coaDoc.rows)) { certDraw(s.coaDoc, s.coa, 'copy'); return; }
    const b = await certBuild(s);
    if (b.missing.length) { toast('No certificate: no authorised result for ' + missingText(b.missing), 'warn', 9000); return; }
    const old = coaIssue(s), rel = (s.custody || []).filter(c => c && c.event === 'COA Released').pop();
    certDraw(b.content, { no: old.no, rev: old.rev, replaces: old.replaces ? old.replaces.no : null, reason: old.reasons.join('; '), issuedAt: (rel && rel.ts) || s.released || nowISO() }, 'copy');
  };
  // Issue and release: an owner's, asked first. The server checks every result it prints against its own, numbers the certificate,
  // keeps what it says and releases the sample (it tells the customer). Then this phone prints it.
  window.limsCertIssue = async function(id) {
    if (limsOwnerOnly('issue a certificate')) return;
    if (limsJustMoved() || !certPdfReady()) return;
    const s = await DB.get('samples', id);
    if (!s) { toast('Sample not found', 'warn'); return; }
    if (s.status !== 'authorised') { toast(s.status === 'released' ? 'Already released: print its certificate' : 'This sample isn’t authorised yet', 'warn'); return; }
    const b = await certBuild(s);
    if (b.missing.length) { toast('No certificate: no authorised result for ' + missingText(b.missing), 'warn', 9000); return; }
    const cloud = !!(window.HG_AUTH && window.HG_AUTH.configured);
    if (cloud && !(await limsServerHas(s, await DB.all('results')))) return;
    const client = b.content.client.name;
    if (!confirm('Issue the certificate for ' + (s.barcode || 'this sample') + ' and release it?' + (client ? '\n\n' + client + ' is told it is ready.' : '') + '\n\nAfter this, a change needs the sample reopened and an amended certificate.')) return;
    if (!cloud) {   // (a lab on this phone only: numbered and kept here)
      const n = coaIssue(s), at = nowISO();
      const coa = { no: n.no, rev: n.rev, replaces: n.replaces ? n.replaces.no : null, reason: n.rev ? (s.reopenReason || n.reasons.join('; ')) : null, issuedAt: at, issuedByName: S.currentUser.name };
      s.status = 'released'; s.released = at; s.coa = coa; s.coaDoc = b.content;
      s.custody = s.custody || []; s.custody.push({ ts: at, event: 'COA Released', by: S.currentUser.id, coaNo: coa.no });
      await DB.put('samples', s);
      await DB.audit('RELEASE','sample',s.id,{status:'authorised'},{status:'released',coa:coa.no});
      certDraw(b.content, coa, 'issued'); toast('Certificate ' + coa.no + ' issued'); render(); return;
    }
    let res = null;
    try { res = await Promise.race([window.HG_SUPA.rpc('hg_issue_certificate', { p_sample_id: String(s.id), p_content: b.content }), new Promise(r => setTimeout(() => r(null), 25000))]); }
    catch (e) { res = { error: e }; }
    const sync = window.HG_LIMS_SYNC;
    if (!res) { toast('The server didn’t answer in time. Check whether the sample shows as released before you try again.', 'warn', 9000); try { await sync.pullAll(['samples']); } catch (_) {} render(); return; }
    if (res.error) {
      const code = String(res.error.code || ''), msg = String(res.error.message || '');
      if (code === 'PGRST202' || code === '42883' || /could not find the function/i.test(msg)) { toast('The server isn’t ready to issue certificates yet. Nothing was released: try again later.', 'warn', 8000); return; }
      toast(msg || 'The certificate wasn’t issued', 'warn', 10000);
      try { await sync.pullAll(['samples', 'results']); } catch (_) {}
      render(); return;
    }
    const back = res.data || {}, cert = back.certificate || {}, row = back.sample;
    try { if (row && sync && typeof sync.mapIn === 'function') await DB.putLocal('samples', sync.mapIn('samples', row)); } catch (_) {}
    const coa = (row && row.payload && row.payload.coa) || { no: cert.coa_no, rev: cert.revision, replaces: cert.replaces, reason: cert.reason, issuedAt: cert.issued_at, issuedByName: cert.issued_by_name };
    await DB.audit('RELEASE','sample',s.id,{status:'authorised'},{status:'released',coa:coa.no});
    try { certDraw(b.content, coa, 'issued'); } catch (e) { console.warn('[LIMS] certificate PDF', e); toast('Issued, but the PDF couldn’t be made here: print it again from the sample', 'warn', 8000); }
    toast('Certificate ' + coa.no + ' issued · sample released');
    render();
  };
  // (the old name, from a screen still showing it)
  window.limsGenerateCOA = async function(id) {
    const s = await DB.get('samples', id);
    if (s && (s.status === 'released' || s.status === 'reported')) return window.limsCertReprint(id);
    return window.limsCertPreview(id);
  };

  /* ---------- CLIENTS ---------- */
  // The customers are kept in the Customers app on the Home screen (F10): the LIMS's client screens ('clients', 'client',
  // 'client-form') open it, at the customer when one is given (hgCustomersOpen, the Customers app's own; without it, its list).
  function limsOpenCustomers(id) {
    if (typeof window.hgCustomersOpen === 'function') {
      try { window.hgCustomersOpen(id == null || id === '' ? undefined : id); return true; } catch (e) { console.error(e); }
    }
    if (typeof openWindow === 'function') { openWindow('customers'); return true; }
    toast('Open Customers from the Home screen', 'info');
    return false;
  }
  window.limsOpenCustomers = limsOpenCustomers;
  // The screen says where the customers are, and opens the Customers app once (a redraw for new data doesn't open it again)
  async function renderToCustomers(root, id) {
    const has = id != null && id !== '';
    const c = has ? await DB.get('clients', id) : null;
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.customers', 'Customers'),view:'clients'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${c ? esc(c.name) : lbT('lims.customers', 'Customers')}</h2></div>
      <div class="lims-card">
        <p style="margin:0 0 10px;">${c ? lbT('lims.customersAppAt', 'Customers are kept in the Customers app on the Home screen. It opens at this customer.') : lbT('lims.customersApp', 'Customers are kept in the Customers app on the Home screen.')}</p>
        <button class="lims-btn primary"${act('limsOpenCustomers', has ? (c ? c.id : id) : null)}>${lbT('lims.openCustomers', 'Open Customers')}</button>
      </div>
    `;
    if (!S.params._toCustomers) { S.params._toCustomers = 1; limsOpenCustomers(has ? (c ? c.id : id) : null); }
  }
  async function renderClients(root) { return renderToCustomers(root, null); }

  /* ---------- CLIENT FORM (add / edit) ---------- */
  async function renderClientForm(root) { return renderToCustomers(root, S.params.id); }

  // (no screen calls these now: the Customers app keeps the customers. Kept safe: a change keeps every field the record has.)
  window.limsSaveClient = async function(existingId) {
    if (!limsCanManageClients()) { toast('Only the account owner can manage customers', 'warn'); return; }
    const ex = existingId != null ? await DB.get('clients', existingId) : null;
    if (ex && ex.source === 'erp') { toast('This client is synced from the ERP — read-only', 'warn'); return; }
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const keep = (id, key, dflt) => { const x = v(id); return x == null ? (ex && ex[key] != null ? ex[key] : dflt) : x; };
    const name = keep('cf_name', 'name', '');
    if (!name) { toast('Company name is required', 'warn'); return; }
    const c = Object.assign({}, ex || {}, {
      name,
      industry: keep('cf_industry', 'industry', 'Other'),
      contact: keep('cf_contact', 'contact', ''),
      email: keep('cf_email', 'email', ''),
      phone: keep('cf_phone', 'phone', ''),
      address: keep('cf_address', 'address', ''),
      source: (ex && ex.source) || 'app',                 // local customers are 'app' (never 'erp'); preserved on edit
      created: ex ? ex.created : nowISO()
    }, { id: ex ? ex.id : uid('c') });
    await DB.put('clients', c);
    await DB.audit(ex?'UPDATE':'CREATE', 'client', c.id, ex, c);
    toast(ex ? 'Client updated' : 'Client added', 'ok');
    limsBack();
  };

  // Programmatic add-a-customer for the Customers home app (index.html). Writes a local
  // client (source 'app') straight to the LIMS store; DB.put fires lims-sync so it lands in
  // the cloud customers table under RLS. Never creates an ERP-sourced client. Returns the row.
  window.hgSaveCustomer = async function(obj) {
    if (!limsCanManageClients()) throw new Error('Only the account owner can add customers');
    if (!S.db) await DB.open();                            // works even if LIMS was never opened this session
    obj = obj || {};
    const name = String(obj.name || '').trim();
    if (!name) throw new Error('Company name is required');
    const c = {
      id: uid('c'),
      name,
      industry: obj.industry || 'Other',
      contact: String(obj.contact || '').trim(),
      email: String(obj.email || '').trim(),
      phone: String(obj.phone || '').trim(),
      address: String(obj.address || '').trim(),
      source: 'app',
      created: nowISO()
    };
    await DB.put('clients', c);
    await DB.audit('CREATE', 'client', c.id, null, c);
    return c;
  };

  // (as limsSaveClient: no screen calls it) A customer with lab samples is kept (F4, the server's rule too)
  window.limsDeleteClient = async function(id) {
    if (!limsCanManageClients()) { toast('Only the account owner can manage customers', 'warn'); return; }
    const ex = await DB.get('clients', id);
    if (!ex) { render(); return; }
    if (ex.source === 'erp') { toast('This client is synced from the ERP — read-only', 'warn'); return; }
    const used = await recUses('client', ex.id);
    if (used) { toast('This customer has ' + used + ', so it can’t be removed', 'warn', 6000); return; }
    if (!confirm('Delete this client?')) return;
    await DB.del('clients', ex.id);
    await DB.audit('DELETE', 'client', ex.id, ex, null);
    toast('Client deleted', 'ok');
    render();
  };

  async function renderClientDetail(root) { return renderToCustomers(root, S.params.id); }

  /* ---------- CHANGES NOT SAVED (H4) ---------- */
  // The changes the server refused, record by record, with why, to send again or let go. (v194 placeholder, filled in next.)
  // Changes the server refused (H4), kept per record by the sync (HG_DB.setAside…): what each one was, when and why, to send again or
  // let go. Without that list (an older sync) there is nothing to show, and the hub and Admin don't offer it.
  const setAsideApi = () => { const d = window.HG_DB; return d && typeof d.setAside === 'function' ? d : null; };
  function setAsideCount() {
    const d = setAsideApi();
    if (!d || typeof d.setAsideCount !== 'function') return 0;
    try { const n = Number(d.setAsideCount()); return isFinite(n) && n > 0 ? Math.floor(n) : 0; } catch (_) { return 0; }
  }
  const SET_ASIDE_STORE = { customers: 'clients', samples: 'samples', sample_results: 'results', lims_tests: 'tests', lims_test_profiles: 'profiles', lims_worksheets: 'worksheets',
    lims_instruments: 'instruments', lims_inventory: 'inventory', lims_documents: 'documents', lims_competencies: 'competencies', lims_personnel: 'users', lims_calibrations: 'calibrations', lims_ncs: 'ncs', lims_quotes: 'quotes' };
  const SET_ASIDE_WORD = { customers: 'Client', samples: 'Sample', sample_results: 'Result', lims_tests: 'Test', lims_test_profiles: 'Test profile', lims_worksheets: 'Worksheet',
    lims_instruments: 'Instrument', lims_inventory: 'Reagent', lims_documents: 'Document', lims_competencies: 'Competency', lims_personnel: 'Personnel record', lims_calibrations: 'Calibration',
    lims_ncs: 'Nonconformance', lims_quotes: 'Quote', lab_certificates: 'Certificate', sites: 'Site', incidents: 'Incident', jobs: 'Job', audit_log: 'Audit entry' };
  // What a refused change was: from this phone's copy when the LIMS has it, else from what was sent, else the table and the id
  async function setAsideWhat(e) {
    const table = String(e.table || ''), store = SET_ASIDE_STORE[table];
    const word = SET_ASIDE_WORD[table] || (table ? table.charAt(0).toUpperCase() + table.slice(1).replace(/_/g, ' ') : 'Record');
    const sent = e.row && typeof e.row === 'object' ? Object.assign({}, e.row, e.row.payload && typeof e.row.payload === 'object' ? e.row.payload : {}) : {};
    const get = async (st, id) => { if (!st || id == null || id === '') return null; try { return (await DB.get(st, id)) || null; } catch (_) { return null; } };
    const o = (await get(store, e.id)) || sent;
    if (table === 'sample_results') {
      const sid = o.sampleId != null ? o.sampleId : o.sample_id, s = await get('samples', sid);
      const test = o.testName || o.testCode || o.test_code || o.testId || 'result';
      return 'Result ' + test + ' for ' + ((s && s.barcode) || o.sample_no || sid || 'a sample');
    }
    const named = [o.barcode, o.sample_no, o.code && o.name ? o.code + ' ' + o.name : '', o.name, o.title, o.no, o.code, o.lot ? 'lot ' + o.lot : ''].find(x => x != null && String(x).trim() !== '');
    return word + ' ' + cut(named != null ? named : (e.id != null ? e.id : ''), 80);   // (J7: a long name cut ends in "…")
  }
  async function renderSetAside(root) {
    const api = setAsideApi();
    let list = [], failed = false;
    if (api) {
      try { list = await Promise.race([Promise.resolve(api.setAside()), new Promise(r => setTimeout(() => r(null), 5000))]); } catch (_) { list = null; }
      if (!Array.isArray(list)) { failed = true; list = []; }
    }
    const rows = [];
    for (const e of list) { if (e && typeof e === 'object' && e.key != null) rows.push({ e, what: await setAsideWhat(e) }); }
    const gone = (k) => /remove|delete/i.test(String(k || ''));
    const page = listPage('setaside', rows);   // (H8: a long list pages)
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.admin', 'Admin'),view:'admin'},{label:tt('lims.changesNotSaved', 'Changes not saved'),view:'setaside'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${esc(tt('lims.changesNotSaved', 'Changes not saved'))} <span class="lims-count">${rows.length}</span></h2></div>
      <p style="color:var(--muted);font-size:13px;margin:0 0 10px;">These are changes made on this phone that the server refused. They are kept here only: nobody else sees them. Put right what the server says, then send one again, or let it go.</p>
      ${!api ? '<div class="lims-empty">This version of the app doesn’t keep the changes the server refused.</div>'
        : failed ? '<div class="lims-empty">The list couldn’t be read now. Try again in a moment.</div>'
        : rows.length ? `<table class="lims-table">
          <thead><tr><th>${esc(tt('lims.what', 'What'))}</th><th>${esc(tt('lims.when', 'When'))}</th><th>${esc(tt('lims.why', 'Why'))}</th><th></th></tr></thead>
          <tbody>${page.rows.map(x => `<tr>
            <td><strong>${esc(x.what)}</strong>${gone(x.e.kind) ? `<div style="color:var(--muted);font-size:11px;">${esc(tt('lims.aRemoval', 'A removal'))}</div>` : ''}</td>
            <td>${fmtDT(x.e.at)}</td>
            <td>${esc(x.e.message || 'Refused by the server')}${x.e.code ? `<div style="color:var(--muted);font-size:11px;">${esc(tt('lims.code', 'Code'))} ${esc(x.e.code)}</div>` : ''}</td>
            <td style="white-space:nowrap;">${setAsideCanSend(x.e) ? `<button class="lims-btn"${act('limsSetAsideRetry', x.e.key)}>${esc(tt('lims.sendAgain', 'Send again'))}</button> ` : ''}<button class="lims-btn ghost"${act('limsSetAsideDiscard', x.e.key)}>${esc(tt('lims.letItGo', 'Let it go'))}</button>${setAsideCanSend(x.e) ? '' : '<div style="color:var(--muted);font-size:11px;white-space:normal;max-width:220px;">What was in it couldn’t be kept on this phone, so it can only be let go.</div>'}</td>
          </tr>`).join('')}</tbody>
        </table>${page.more}` : `<div class="lims-empty">${esc(tt('lims.nothingWaiting', 'Nothing waiting: every change reached the server.'))}</div>`}
    `;
  }
  // A removal is sent again as it was; a new or changed record only with what was in it (kept when there was room)
  function setAsideCanSend(e) { return !!e && (/remove|delete/i.test(String(e.kind || '')) || e.row != null); }
  async function setAsideEntry(api, key) {
    try { const l = await api.setAside(); return (Array.isArray(l) ? l : []).find(e => e && e.key === key) || null; } catch (_) { return null; }
  }
  window.limsSetAsideRetry = async function(key) {
    const api = setAsideApi();
    if (!api || typeof api.setAsideRetry !== 'function') { toast('This version of the app can’t send it again', 'warn'); return; }
    if (navigator.onLine === false || window.__hgOfflineSession) { toast('Sending it again needs a connection.', 'warn'); return; }
    const before = await setAsideEntry(api, key);
    if (before && !setAsideCanSend(before)) { toast('What was in it couldn’t be kept on this phone, so it can only be let go.', 'warn', 6000); return; }
    try {
      const sent = await api.setAsideRetry(key);   // true only once the server has it
      if (sent === true) toast('Sent. The server has it now.', 'info', 5000);
      else if (await setAsideEntry(api, key)) toast('The server refused it again. The reason is in the list.', 'warn', 6000);
      else toast('It’s waiting to be sent, and goes with the next sync.', 'info', 6000);
    }
    catch (e) { toast('It couldn’t be sent again' + (e && e.message ? ': ' + e.message : '') + '. Try again in a moment.', 'warn', 6000); }
    if (S.view === 'setaside') render();
  };
  window.limsSetAsideDiscard = async function(key) {
    const api = setAsideApi();
    if (!api || typeof api.setAsideDiscard !== 'function') { toast('This version of the app can’t let it go', 'warn'); return; }
    if (!confirm('Let this change go? It won’t be sent to the server, and it can’t be brought back.')) return;
    try { await api.setAsideDiscard(key); toast('Let go. The server keeps what it had.'); }
    catch (e) { toast('It couldn’t be let go' + (e && e.message ? ': ' + e.message : '') + '. Try again in a moment.', 'warn', 6000); }
    if (S.view === 'setaside') render();
  };

  /* ---------- ADMIN ---------- */
  // The audit trail: its newest 80 events read at first (auditRows), 200 older ones more each time they're asked for; shown 50 at
  // a time. How many are read is kept with the list's search (listOf), so it starts again at 80 when LIMS is opened again.
  const AUDIT_READ = 80, AUDIT_MORE = 200;
  async function renderAdmin(root) {
    const users = await DB.all('users');
    const auditRead = listOf('audit').read || AUDIT_READ;
    const trail = await auditRows(auditRead), audit = trail.rows;
    const own = limsCanSignOff();
    const labAddr = own && limsHasAccount() ? await limsLabAddress() : '';
    const unsaved = setAsideCount();
    // H8: the users by name, role, e-mail or initials; the audit trail by who, what, the record or the change; 50 at a time
    const usersFound = listFind('adminUsers', users, u => [u.name, u.role, u.email, u.signature].join(' '));
    const usersPage = listPage('adminUsers', usersFound);
    const auditFound = listFind('audit', audit, a => [fmtDT(a.ts), a.user, a.action, a.entity, a.entityId, auditDetail(a)].join(' '));
    const auditPage = listPage('audit', auditFound);
    // every event read is on the screen, and there can be older ones (as many were read as asked for): Show older events
    const auditOlder = !auditPage.more && audit.length >= auditRead
      ? `<div class="lims-listmore"><button class="lims-btn"${act('limsAuditOlder', auditFound.length)}>${lbT('lims.showOlderEvents', 'Show older events')}</button></div>` : '';
    const countIf = (key, found, all) => listQuery(key) ? ` <span class="lims-count">${esc(lbCount(key, found, all))}</span>` : '';
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.admin', 'Admin'),view:'admin'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${lbT('lims.administration', 'Administration')}</h2></div>

      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.signedIn', 'Signed in')}</div>
        <p style="font-size:13px;margin:0;">Results entered, reviewed and authorised on this phone are signed <strong>${esc(S.currentUser?S.currentUser.name:'')}</strong>${limsHasAccount()
          ? ', the account signed in. Someone else reviews or authorises a result by signing in on their own account.'
          : '. This phone isn’t signed in to an account, so it has only this one user: a result you review or authorise yourself says so.'}</p>
      </div>

      ${setAsideApi() ? `<div class="lims-card">
        <div class="lims-section-title">${lbT('lims.changesNotSaved', 'Changes not saved')}</div>
        <p style="font-size:13px;margin:0 0 8px;">${esc(unsaved === 1 ? tt('lims.adminUnsavedOne', '1 change the server refused is kept on this phone.') : unsaved ? lbF('lims.adminUnsavedN', '{n} changes the server refused are kept on this phone.', { n: unsaved }) : tt('lims.unsavedNone', 'Every change made on this phone reached the server.'))}</p>
        <button class="lims-btn"${go('setaside')}>${lbT('lims.openTheList', 'Open the list')}</button>
      </div>` : ''}

      <div class="lims-card">
        <div class="lims-section-title" style="display:flex;justify-content:space-between;align-items:center;">
          <span>${lbT('lims.users', 'Users')}${countIf('adminUsers', usersFound.length, users.length)}</span>
          ${own?`<button class="lims-btn primary"${go('person-form')}>➕ ${lbT('lims.addUser', 'Add user')}</button>`:''}
        </div>
        <div class="lims-toolbar">${listSearch('adminUsers', tt('lims.searchPersonnel', 'Search name, role or e-mail'))}</div>
        <table class="lims-table compact">
          ${lbHead([['lims.name', 'Name'], ['lims.role', 'Role'], ['lims.email', 'Email'], ['lims.signature', 'Signature'], ['lims.active', 'Active'], ''])}
          <tbody>${usersPage.rows.map(u=>`<tr>
            <td>${esc(u.name)}</td>
            <td>${chip(u.role,'neutral')}</td>
            <td>${esc(u.email)}</td>
            <td>${esc(u.signature)}</td>
            <td>${chip(u.active ? tt('lims.yes', 'Yes') : tt('lims.no', 'No'), u.active?'ok':'neutral')}</td>
            <td style="white-space:nowrap;">
              ${own?`<button class="lims-btn ghost" title="${esc(lbF('lims.editNamed', 'Edit {name}', { name: u.name }))}"${go('person-form', { id: u.id })}>✏️</button>
              <button class="lims-btn ghost" title="${esc(lbF('lims.removeOrInactiveNamed', 'Remove {name}, or make inactive', { name: u.name }))}"${act('limsDeleteUser', u.id)}>🗑️</button>`:''}
            </td>
          </tr>`).join('') || listNone('adminUsers', 6, lbT('lims.noUsers', 'No users yet'))}</tbody>
        </table>
        ${usersPage.more}
      </div>

      ${own && limsHasAccount() ? `<div class="lims-card">
        <div class="lims-section-title">${lbT('lims.certificates', 'Certificates')}</div>
        <div class="lims-field lims-field-wide"><label>${lbT('lims.labAddress', 'Laboratory address (printed on every certificate)')}</label><input id="limsLabAddr" class="lims-search" maxlength="300" placeholder="Street, town, postal code" value="${esc(labAddr)}"></div>
        <button class="lims-btn" style="margin-top:8px;"${act('limsAdminSaveAddress')}>${lbT('lims.save', 'Save')}</button>
      </div>` : ''}

      <div class="lims-card">
        <div class="lims-section-title">${esc(lbF('lims.auditLastN', 'Audit trail (last {n} events)', { n: auditRead }))}${countIf('audit', auditFound.length, audit.length)}</div>
        <p style="color:var(--muted);font-size:12px;margin:0 0 8px;">${trail.cloud?'Everyone in your company, from the server. The time and the person are the server’s. “Note” rows are the app’s own notes beside them.':'This phone’s own entries only: the server’s list isn’t available now.'}</p>
        <div class="lims-toolbar">${listSearch('audit', tt('lims.searchAudit', 'Search who, what, record or change'))}</div>
        <table class="lims-table compact">
          ${lbHead([['lims.time', 'Time'], ['lims.who', 'Who'], ['lims.what', 'What'], ['lims.record', 'Record'], ['lims.change', 'Change']])}
          <tbody>${auditPage.rows.map(a=>`<tr${a.note?' style="color:var(--muted);"':''}><td>${fmtDT(a.ts)}${a.unsent?' '+chip(tt('lims.notSentYet', 'not sent yet'),'warn'):''}</td><td>${esc(a.user)}</td><td>${esc(a.action)}${a.note?` <span style="font-size:11px;">${lbT('lims.noteParen', '(note)')}</span>`:''}</td><td>${esc(a.entity)} <span style="font-size:11px;color:var(--muted);">${esc(a.entityId)}</span></td><td>${esc(auditDetail(a))}</td></tr>`).join('') || listNone('audit', 5, lbT('lims.noEvents', 'No events'))}</tbody>
        </table>
        ${auditPage.more}${auditOlder}
      </div>

      ${own?`<div class="lims-card">
        <div class="lims-section-title">⚠️ ${lbT('lims.dangerZone', 'Danger zone')}</div>
        <button class="lims-btn warn"${act('limsResetDB')}>${lbT('lims.clearLocalData', 'Clear local LIMS data')}</button>
        <p style="font-size:12px;color:#6b7684;margin-top:8px;">${limsHasAccount() ? 'Removes the LIMS data cached on this device. Your organisation\'s cloud records are not deleted and reload when you reopen the app.' : 'Removes the LIMS data on this device. Without an account nothing is kept in the cloud, so it can’t be brought back.'}</p>
      </div>`:''}
    `;
  }
  // Show older events: 200 more read from the server (or this phone), and the next 50 of them shown
  window.limsAuditOlder = function (shown) {
    const st = listOf('audit');
    st.read = (st.read || AUDIT_READ) + AUDIT_MORE;
    st.n = Math.max(st.n, (Number(shown) || 0) + LIST_PAGE);
    const box = limsBox();
    render(box ? box.scrollTop : 0);
  };
  // The laboratory address saved (limsSaveLabAddress): once the server has it, the field counts as saved, so leaving the page
  // doesn't ask about it (J5)
  window.limsAdminSaveAddress = async function () {
    await window.limsSaveLabAddress();
    const el = document.getElementById('limsLabAddr'), org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    if (!el || !org) return;
    let kept = null;
    try { kept = localStorage.getItem('hg_lab_address:' + org); } catch (_) {}
    if (kept != null && kept === String(el.value || '').trim().slice(0, 300)) el.defaultValue = el.value;
  };

  // The history of a record and its parts, as the server recorded it (B3), newest first: into the element elId
  const histCache = new Map();
  window.limsLoadHistory = async function(ids, elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    const key = ids.map(String).join(','), hit = histCache.get(key);
    if (hit && Date.now() - hit.at < 20000) { el.innerHTML = hit.html; return; }
    const sb = window.HG_SUPA, org = window.HG_PROFILE && window.HG_PROFILE.organisation_id;
    if (!sb || !org) { el.textContent = limsHasAccount() ? 'History needs the account to be loaded.' : 'History is kept by the server: this phone has no account.'; return; }
    if (navigator.onLine === false || window.__hgOfflineSession) { el.textContent = 'History needs a connection.'; return; }
    let res = null;
    try { res = await Promise.race([sb.from('audit_log').select('id, user_id, entity_table, entity_id, action, payload, created_at').eq('organisation_id', org).in('entity_id', ids.map(String).slice(0, 150)).order('created_at', { ascending: false }).limit(150), new Promise(r => setTimeout(() => r(null), 6000))]); } catch (_) {}
    const box = document.getElementById(elId);
    if (!box) return;
    if (!res || res.error || !Array.isArray(res.data)) { box.textContent = 'The history couldn’t be read now.'; return; }
    const rows = res.data.map(auditFromServer).filter(a => a.server || /^(REOPEN|REJECT|RELEASE)$/.test(a.action));
    if (!rows.length) { box.textContent = 'Nothing recorded on the server yet.'; return; }
    box.innerHTML = '<table class="lims-table compact"><thead><tr><th>Time</th><th>Who</th><th>What</th><th>Change</th></tr></thead><tbody>'
      + rows.map(a => '<tr' + (a.note ? ' style="color:var(--muted);"' : '') + '><td>' + fmtDT(a.ts) + '</td><td>' + esc(a.user) + '</td><td>' + esc(a.action.toLowerCase()) + ' ' + esc(a.entity) + '</td><td>' + esc(auditDetail(a)) + '</td></tr>').join('')
      + '</tbody></table>';
    histCache.set(key, { at: Date.now(), html: box.innerHTML });
    if (histCache.size > 30) histCache.delete(histCache.keys().next().value);
  };

  // Signed in to an account (or an offline start of one): who signs is that account. Without one (local mode) there is one user.
  function limsHasAccount() {
    try { return !!(window.HG_PROFILE && window.HG_PROFILE.id) || !!window.__hgOfflineSession || !!(window.HG_AUTH && window.HG_AUTH.configured); } catch (_) { return true; }
  }
  // Results are signed by whoever is signed in (ensureCurrentUser). A name picked from a list proved nothing, and a result reviewed or
  // authorised "as" someone else passed for another person's check: there is no switching. (Kept for a screen still showing the old
  // button: it changes nothing.)
  window.limsSwitchUser = async function() {
    toast(limsHasAccount() ? 'Results are signed by the account signed in on this phone. Someone else signs in on their own account to review or authorise.'
      : 'This phone isn’t signed in to an account, so it has only one user.', 'warn', 7000);
  };

  window.limsResetDB = async function() {
    if (limsOwnerOnly('clear the LIMS data on this phone')) return;
    if (!confirm(limsHasAccount() ? "Clear the LIMS data cached on this device? Your organisation's cloud data is not affected."
      : 'Clear the LIMS data on this device? Without an account nothing is kept in the cloud, so it can’t be brought back.')) return;
    // (closed here first; another tab of the app is asked to let go, and told about when it doesn't: H9)
    const out = await DB.drop(10000, () => toast('Another tab of this app has the LIMS open. Close that tab so the data can be cleared.', 'warn', 8000));
    const finish = async () => {
      resetSyncMarks();
      try { await DB.open(); await SEED.run(); } catch (_) {}
      toast('Local LIMS data cleared', 'info');
      S.view = 'hub'; S.stack = []; listsClear(); render(0);
    };
    if (out.ok) { await finish(); return; }
    if (out.later) {   // (still waiting for the other tab: cleared as soon as it closes)
      toast('Another tab of this app still has the LIMS open. Close that tab: the data is cleared as soon as it closes.', 'warn', 10000);
      out.later.then((ok) => { if (ok) finish(); });
      return;
    }
    toast('The LIMS data couldn’t be cleared' + (out.error && out.error.message ? ' (' + out.error.message + ')' : '') + '. Try again.', 'warn', 8000);
    try { await DB.open(); } catch (_) {}
    render(0);
  };
  // The sync reads everything again after the data here is cleared (its marks of what it has seen go too: H3)
  function resetSyncMarks() { try { if (window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.resetMarks === 'function') window.HG_LIMS_SYNC.resetMarks(); } catch (_) {} }

  // Wipe ALL local LIMS data (no re-seed) — used on sign-out / account switch so
  // one tenant's clients/samples/results never linger for the next login.
  // Three seconds at most (sign-out waits for it); another tab still holding the database: it is deleted once that tab lets go.
  window.hgWipeLimsDb = async function() {
    S.currentUser = null; S.view = 'hub'; S.stack = []; S.params = {}; listsClear();   // (whoever signs in next is themselves, not the one before)
    const out = await DB.drop(3000, null);
    if (out.ok) resetSyncMarks();
    else if (out.later) out.later.then((ok) => { if (ok) resetSyncMarks(); });
    return !!out.ok;
  };

  /* ============================================================
     CRUD: Tests / Instruments / Documents / Test Profiles
     Mirrors the client/user pattern — list ➜ form ➜ save / delete,
     with audit logging. Cloud sync flows automatically via lims-sync.js.
     ============================================================ */

  // ── TEST FORM ───────────────────────────────────────────
  // A test's result is a number (as before) or one of a list of choices (D7: e.g. "Absent" or "Present"), each
  // passing, failing or not judged against the standard. Holding time (C3): the most hours from sampling to analysis.
  async function renderTestForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const isNew = id == null;
    const t = !isNew ? (await DB.get('tests', id)) : {
      id:'', code:'', name:'', category:'Physical', method:'', methodVer:'', unit:'', lod:'', loq:'',
      range:'', specMin:null, specMax:null, sans241:'', tat:1, accredited:false, resultType:'number', choices:[], holdHours:null
    };
    if (!t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const tests = await DB.all('tests');
    const existingCats = [...new Set(tests.map(x=>String(x.category||'').trim()).filter(Boolean))];
    const cats = [...new Set([...existingCats, 'Physical','Chemical','Microbiological','Heavy metals','Organics','Radiological','Other'])];
    const sansClasses = ['', 'Acute health', 'Chronic health', 'Aesthetic', 'Operational'];
    const choice = t.resultType === 'choice';
    const choices = (Array.isArray(t.choices) ? t.choices : []).filter(c => c && c.text != null && String(c.text).trim() !== '');
    const rows = Math.min(10, Math.max(4, choices.length + 2));
    const pass = (c) => c && c.pass === true ? 'pass' : c && c.pass === false ? 'fail' : 'none';
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.tests', 'Tests'),view:'tests'},{label:isNew?tt('lims.addTest', 'Add test'):lbF('lims.editNamed', 'Edit {name}', { name: t.code||t.name }),view:'test-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addNewTest', 'Add new test') : esc(lbF('lims.editNamed', 'Edit {name}', { name: (t.code == null ? '' : String(t.code)) + ' — ' + (t.name == null ? '' : String(t.name)) }))}</h2>${recRetiredChip(t)}</div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.testDetails', 'Test details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${lbT('lims.code', 'Code')} *</label><input id="tf_code" class="lims-search" value="${esc(t.code)}" placeholder="e.g. PH"></div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.name', 'Name')} *</label><input id="tf_name" class="lims-search" value="${esc(t.name)}" placeholder="e.g. pH at 25 °C"></div>
          <div class="lims-field"><label>${lbT('lims.category', 'Category')}</label>
            <select id="tf_category" class="lims-search">
              ${cats.map(c=>`<option value="${esc(c)}" ${recCat(t)===c?'selected':''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.result', 'Result')}</label>
            <select id="tf_resultType" class="lims-search"${on('change', 'limsTestFormType', EL)}>
              <option value="number" ${!choice?'selected':''}>${lbT('lims.resultNumber', 'A number')}</option>
              <option value="choice" ${choice?'selected':''}>${lbT('lims.resultChoice', 'A choice (e.g. not offensive / offensive)')}</option>
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.unit', 'Unit')}</label><input id="tf_unit" class="lims-search" value="${esc(t.unit)}" placeholder="e.g. pH, mg/L, NTU"></div>
          <div class="lims-field"><label>${lbT('lims.method', 'Method')}</label><input id="tf_method" class="lims-search" value="${esc(t.method)}" placeholder="e.g. SANS 1828:2017"></div>
          <div class="lims-field"><label>${lbT('lims.methodVersion', 'Method version')}</label><input id="tf_methodVer" class="lims-search" value="${esc(t.methodVer)}" placeholder="e.g. 2017"></div>
          <div class="lims-field"><label>LOD</label><input id="tf_lod" class="lims-search" value="${esc(t.lod==null?'':t.lod)}" placeholder="Limit of detection"></div>
          <div class="lims-field"><label>LOQ</label><input id="tf_loq" class="lims-search" value="${esc(t.loq==null?'':t.loq)}" placeholder="Limit of quantitation"></div>
          <div class="lims-field"><label>${lbT('lims.uncertainty', 'Uncertainty ± U (k = 2)')}</label><input id="tf_mu" class="lims-search" value="${esc(t.mu==null?'':t.mu)}" placeholder="e.g. 0.1, or 5 %: printed with each result"></div>
          <div class="lims-field"><label>${lbT('lims.workingRange', 'Working range')}</label><input id="tf_range" class="lims-search" value="${esc(t.range)}" placeholder="e.g. 0.1 – 10 mg/L"></div>
          <div class="lims-field"><label>${lbT('lims.specMinSans', 'Spec min (SANS 241)')}</label><input id="tf_specMin" type="number" step="any" class="lims-search" value="${esc(t.specMin!=null?t.specMin:'')}" placeholder="optional"></div>
          <div class="lims-field"><label>${lbT('lims.specMaxSans', 'Spec max (SANS 241)')}</label><input id="tf_specMax" type="number" step="any" class="lims-search" value="${esc(t.specMax!=null?t.specMax:'')}" placeholder="optional"></div>
          <div class="lims-field"><label>${lbT('lims.sansRiskClass', 'SANS 241 risk class')}</label>
            <select id="tf_sans241" class="lims-search">
              ${sansClasses.map(c=>`<option value="${esc(c)}" ${(t.sans241||'')===c?'selected':''}>${c ? esc(c) : lbT('lims.noneDashed', '— none —')}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.turnaroundDays', 'Turnaround (days)')}</label><input id="tf_tat" type="number" min="0" step="1" class="lims-search" value="${esc(t.tat!=null?t.tat:1)}"></div>
          <div class="lims-field"><label>${lbT('lims.holdingHours', 'Holding time (hours)')}</label><input id="tf_holdHours" type="number" min="0" step="any" class="lims-search" value="${esc(t.holdHours!=null?t.holdHours:'')}" placeholder="Most hours from sampling to analysis"></div>
          <div class="lims-field"><label>${lbT('lims.accredited', 'Accredited')}${limsLab().accredited ? ' (SANAS)' : ''}</label>
            <select id="tf_accredited" class="lims-search">
              <option value="false" ${!t.accredited?'selected':''}>${lbT('lims.no', 'No')}</option>
              <option value="true"  ${ t.accredited?'selected':''}>${lbT('lims.yes', 'Yes')}</option>
            </select>
          </div>
        </div>
        <div id="tf_choiceBox" style="${choice?'':'display:none;'}margin-top:14px;">
          <div class="lims-section-title">${lbT('lims.choices', 'Choices')}</div>
          <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">A result is one of these. Say which pass the standard, which fail it, and which aren’t judged. Leave a row empty to leave it out.</p>
          ${Array.from({ length: rows }, (_, k) => { const c = choices[k] || null; return `<div style="display:flex;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
            <input id="tf_choice${k}" class="lims-search" aria-label="${esc(lbF('lims.choiceN', 'Choice {n}', { n: k + 1 }))}" value="${esc(c ? c.text : '')}" placeholder="${k === 0 ? 'e.g. Not offensive' : k === 1 ? 'e.g. Offensive' : 'Another choice'}" style="flex:1;min-width:160px;">
            <select id="tf_choicePass${k}" class="lims-search" aria-label="${esc(lbF('lims.choiceNPass', 'Choice {n}: against the standard', { n: k + 1 }))}" style="width:auto;">
              <option value="pass" ${pass(c)==='pass'?'selected':''}>${lbT('lims.passes', 'Passes')}</option>
              <option value="fail" ${pass(c)==='fail'?'selected':''}>${lbT('lims.fails', 'Fails')}</option>
              <option value="none" ${pass(c)==='none'?'selected':''}>${lbT('lims.notJudged', 'Not judged')}</option>
            </select>
          </div>`; }).join('')}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveTest', isNew ? null : t.id)}>💾 ${lbT('lims.saveTest', 'Save test')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }

  // The test form's Result: the choices are shown for a choice
  window.limsTestFormType = function (sel) { const box = document.getElementById('tf_choiceBox'); if (box && sel) box.style.display = sel.value === 'choice' ? '' : 'none'; };

  window.limsSaveTest = async function(existingId) {
    if (saveStopped(existingId, 'a test')) return;
    const old = existingId != null ? await DB.get('tests', existingId) : null;
    if (existingId != null && !old) { toast('This test was not found', 'warn'); return; }
    // A field not on the screen keeps what the test had (F7): the record is merged, never rebuilt
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const had = (key, dflt) => old && old[key] !== undefined ? old[key] : dflt;
    const text = (id, key, dflt) => { const x = v(id); return x == null ? had(key, dflt) : x; };
    const code = text('tf_code', 'code', ''), name = text('tf_name', 'name', '');
    if (!String(code || '').trim() || !String(name || '').trim()) { toast('Code and name are required', 'warn'); return; }
    const tests = await DB.all('tests');
    if ((!old || String(old.code || '').trim().toUpperCase() !== String(code).trim().toUpperCase())
        && tests.some(x => (!old || String(x.id) !== String(old.id)) && String(x.code || '').trim().toUpperCase() === String(code).trim().toUpperCase())) {
      toast('Another test has the code ' + code + '. Give this one its own code.', 'warn'); return;
    }
    // numbers: empty is none; anything else must read as a number
    const numOf = (id, key, label) => { const x = v(id); if (x == null) return { ok: true, n: had(key, null) }; if (x === '') return { ok: true, n: null }; const n = limNum(x); if (n == null) { toast(label + ' must be a number', 'warn'); return { ok: false }; } return { ok: true, n }; };
    const lod = numOf('tf_lod', 'lod', 'The LOD'); if (!lod.ok) return;
    const loq = numOf('tf_loq', 'loq', 'The LOQ'); if (!loq.ok) return;
    const lo = numOf('tf_specMin', 'specMin', 'Spec min'); if (!lo.ok) return;
    const hi = numOf('tf_specMax', 'specMax', 'Spec max'); if (!hi.ok) return;
    const hold = numOf('tf_holdHours', 'holdHours', 'The holding time'); if (!hold.ok) return;
    const nLod = limNum(lod.n), nLoq = limNum(loq.n), nLo = limNum(lo.n), nHi = limNum(hi.n), nHold = limNum(hold.n);
    if ((nLod != null && nLod < 0) || (nLoq != null && nLoq < 0)) { toast('The LOD and LOQ can’t be below 0', 'warn'); return; }
    if (nLod != null && nLoq != null && nLod > nLoq) { toast('The LOD can’t be above the LOQ', 'warn'); return; }
    if (nLo != null && nHi != null && nLo > nHi) { toast('The minimum is above the maximum', 'warn'); return; }
    if (nHold != null && nHold <= 0) { toast('Holding time: a number of hours above 0, or leave it empty', 'warn'); return; }
    let tat = had('tat', 0);
    const tatText = v('tf_tat');
    if (tatText != null) {
      const n = tatText === '' ? 0 : Number(tatText);
      if (!isFinite(n) || n < 0 || Math.round(n) !== n) { toast('Turnaround: a whole number of days, 0 or more', 'warn'); return; }
      tat = n;
    }
    const resultType = v('tf_resultType') != null ? (v('tf_resultType') === 'choice' ? 'choice' : 'number') : had('resultType', undefined);
    let choices = had('choices', undefined);
    if (resultType === 'choice' && v('tf_choice0') != null) {
      choices = [];
      for (let k = 0; k < 10; k++) {
        const c = v('tf_choice' + k);
        if (c == null) break;
        if (!c) continue;
        const p = v('tf_choicePass' + k);
        choices.push({ text: c.slice(0, 60), pass: p === 'pass' ? true : p === 'fail' ? false : null });
      }
      const seen = new Set(choices.map(c => c.text.toLowerCase()));
      if (seen.size !== choices.length) { toast('Each choice must be different', 'warn'); return; }
    }
    if (resultType === 'choice' && (!Array.isArray(choices) || choices.length < 2)) { toast('A test whose result is a choice needs at least two choices', 'warn'); return; }
    const fields = {
      code: String(code).trim(), name: String(name).trim(),
      category: text('tf_category', 'category', ''),
      unit: text('tf_unit', 'unit', ''),
      method: text('tf_method', 'method', ''),
      methodVer: text('tf_methodVer', 'methodVer', ''),
      lod: lod.n, loq: loq.n,
      range: text('tf_range', 'range', ''),
      specMin: lo.n, specMax: hi.n,
      sans241: v('tf_sans241') != null ? (v('tf_sans241') || null) : had('sans241', null),
      tat,
      accredited: v('tf_accredited') != null ? v('tf_accredited') === 'true' : !!had('accredited', false),
      mu: v('tf_mu') != null ? v('tf_mu').slice(0, 40) : had('mu', '')
    };
    if (v('tf_holdHours') != null || (old && 'holdHours' in old)) fields.holdHours = hold.n;
    if (resultType !== undefined) fields.resultType = resultType;
    if (choices !== undefined) fields.choices = choices;
    const t = Object.assign({}, old || {}, fields, { id: old ? old.id : uid('t') });
    if (old && JSON.stringify(t) === JSON.stringify(old)) { toast('Nothing changed'); recDone('test', { id: t.id }, 'tests'); return; }
    await DB.put('tests', t);
    await DB.audit(old?'UPDATE':'CREATE', 'test', t.id, old, t);
    toast(old ? 'Test updated' : 'Test added', 'ok');
    recDone('test', { id: t.id }, 'tests');
  };

  // Remove a test (F4): one still used (asked for by a sample, with a result, in a profile: the server's rules) is kept, and may be
  // retired instead: it stays on those records and is left out of new work
  window.limsDeleteTest = async function(id) {
    if (limsOwnerOnly('remove a test')) return;
    const t = await DB.get('tests', id);
    if (!t) { render(); return; }
    const used = await recUses('test', t.id);
    if (used) {
      if (t.retired) { toast('This test is still used on ' + used + ', so it can’t be removed. It is retired already.', 'warn', 6000); return; }
      if (confirm('This test is still used on ' + used + ', so it can’t be removed. Retire it instead? It stays on those records and is left out of new work.')) await recRetireTest(t);
      return;
    }
    if (!confirm('Remove ' + (t.code || t.name) + ' from the catalogue? Nothing uses it yet.')) return;
    await DB.del('tests', t.id);
    await DB.audit('DELETE', 'test', t.id, t, null);
    toast('Test removed', 'ok');
    render();
  };
  async function recRetireTest(t) {
    const reason = limsAskReason('Retire ' + (t.code || t.name) + '? It stays on the samples and results that have it, and is left out of new work. Reason:');
    if (!reason) return false;
    const n = Object.assign({}, t, { retired: true, retiredAt: nowISO(), retiredBy: S.currentUser.id, retireReason: reason });
    await DB.put('tests', n);
    await DB.audit('RETIRE', 'test', n.id, t, { retired: true, reason });
    toast((t.code || t.name) + ' retired', 'ok');
    render();
    return true;
  }
  window.limsTestRetire = async function(id) {
    if (limsOwnerOnly('retire a test')) return;
    const t = await DB.get('tests', id);
    if (!t || t.retired) { render(); return; }
    await recRetireTest(t);
  };
  window.limsTestUnretire = async function(id) {
    if (limsOwnerOnly('bring back a test')) return;
    const t = await DB.get('tests', id);
    if (!t || !t.retired) { render(); return; }
    if (!confirm('Bring ' + (t.code || t.name) + ' back into use? It can then be used for new work again.')) return;
    const n = Object.assign({}, t, { retired: false });
    ['retiredAt', 'retiredBy', 'retireReason'].forEach(k => { delete n[k]; });
    await DB.put('tests', n);
    await DB.audit('UPDATE', 'test', n.id, t, { retired: false });
    toast((t.code || t.name) + ' is in use again', 'ok');
    render();
  };

  // ── INSTRUMENT FORM ─────────────────────────────────────
  // The calibration dates (F2): from the instrument's calibration records when it has them (shown, not typed: log a calibration to
  // change them); typed only for an instrument with none, and then checked.
  async function renderInstrumentForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const isNew = id == null;
    const i = !isNew ? (await DB.get('instruments', id)) : {
      id:'', name:'', model:'', serial:'', location:'', tests:[], calIntDays:90,
      lastCal:'', nextCal:'', status:'active'
    };
    if (!i) { root.innerHTML = `<div class="lims-empty">Instrument not found</div>`; return; }
    const allTests = await DB.all('tests');
    const linkedTests = new Set((Array.isArray(i.tests) ? i.tests : []).map(String));
    const cals = isNew ? [] : (await DB.all('calibrations')).filter(c => String(c.instrumentId) === String(i.id));
    const st = limsInstrumentState(i, cals);
    const shown = allTests.filter(t => !t.retired || linkedTests.has(String(t.id)));
    const today = localDay();
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.instruments', 'Instruments'),view:'instruments'},{label:isNew?tt('lims.addInstrument', 'Add instrument'):lbF('lims.editNamed', 'Edit {name}', { name: i.name }),view:'instrument-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addNewInstrument', 'Add new instrument') : esc(lbF('lims.editNamed', 'Edit {name}', { name: i.name }))}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.instrumentDetails', 'Instrument details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>${lbT('lims.name', 'Name')} *</label><input id="if_name" class="lims-search" value="${esc(i.name)}" placeholder="e.g. pH Meter — Bench"></div>
          <div class="lims-field"><label>${lbT('lims.model', 'Model')}</label><input id="if_model" class="lims-search" value="${esc(i.model)}" placeholder="e.g. Hanna HI-5522"></div>
          <div class="lims-field"><label>${lbT('lims.serialNumber', 'Serial number')}</label><input id="if_serial" class="lims-search" value="${esc(i.serial)}" placeholder="e.g. HI25501"></div>
          <div class="lims-field"><label>${lbT('lims.location', 'Location')}</label><input id="if_location" class="lims-search" value="${esc(i.location)}" placeholder="e.g. Lab A — Bench 1"></div>
          <div class="lims-field"><label>${lbT('lims.calIntervalDays', 'Calibration interval (days)')} *</label><input id="if_calIntDays" type="number" min="1" step="1" class="lims-search" value="${esc(i.calIntDays||90)}"></div>
          ${cals.length ? `
          <div class="lims-field"><label>${lbT('lims.lastCalibration', 'Last calibration')}</label><div>${fmtDate(st.lastCal)}</div></div>
          <div class="lims-field"><label>${lbT('lims.nextCalibration', 'Next calibration')}</label><div>${fmtDate(st.nextCal)} ${instChip(st)}</div></div>
          <div class="lims-field lims-field-wide"><div style="font-size:12px;color:var(--muted);">${lbT('lims.instDatesNote', 'These dates come from its calibration records. Log a calibration on the instrument’s page to change them.')}</div></div>` : `
          <div class="lims-field"><label>${lbT('lims.lastCalibration', 'Last calibration')}</label><input id="if_lastCal" type="date" class="lims-search" max="${today}" value="${esc(String(i.lastCal||'').slice(0,10))}"></div>
          <div class="lims-field"><label>${lbT('lims.nextCalibration', 'Next calibration')}</label><input id="if_nextCal" type="date" class="lims-search" value="${esc(String(i.nextCal||'').slice(0,10))}"><div style="font-size:12px;color:var(--muted);margin-top:4px;">${lbT('lims.instNextCalHint', 'Empty: the interval on from the last calibration. Once a calibration is logged, the dates come from its records.')}</div></div>`}
          <div class="lims-field"><label>${lbT('lims.status', 'Status')}</label>
            <select id="if_status" class="lims-search">
              <option value="active"  ${!i.status||i.status==='active' ?'selected':''}>${lbT('lims.active', 'Active')}</option>
              <option value="paused"  ${i.status==='paused' ?'selected':''}>${lbT('lims.inst.pausedLong', 'Paused (out of service)')}</option>
              <option value="retired" ${i.status==='retired'?'selected':''}>${lbT('lims.retired', 'Retired')}</option>
            </select>
          </div>
        </div>
        <div class="lims-section-title" style="margin-top:18px;">${lbT('lims.linkedTests', 'Linked tests')}</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">${lbT('lims.linkedTestsNote', 'Tick which catalogue tests this instrument is used for.')}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;max-height:280px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${shown.length ? shown.slice().sort((a, b) => (recCats(shown).indexOf(recCat(a)) - recCats(shown).indexOf(recCat(b))) || recByName(a, b)).map(t => `
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;">
              <input type="checkbox" class="if_test" value="${esc(t.id)}" ${linkedTests.has(String(t.id))?'checked':''}>
              <span><strong>${esc(t.code)}</strong> · ${esc(t.name)}${t.retired ? ' ' + lbT('lims.retiredParen', '(retired)') : ''}</span>
            </label>`).join('') : `<div style="opacity:0.6;font-size:12px;">${lbT('lims.noTestsYetAdd', 'No tests in catalogue yet — add some under Tests first.')}</div>`}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveInstrument', isNew ? null : i.id)}>💾 ${lbT('lims.saveInstrument', 'Save instrument')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }

  window.limsSaveInstrument = async function(existingId) {
    if (saveStopped(existingId, 'an instrument')) return;
    const old = existingId != null ? await DB.get('instruments', existingId) : null;
    if (existingId != null && !old) { toast('This instrument was not found', 'warn'); return; }
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const keep = (id, key, dflt) => { const x = v(id); return x == null ? (old && old[key] != null ? old[key] : dflt) : x; };
    const name = keep('if_name', 'name', '');
    if (!name) { toast('Name is required', 'warn'); return; }
    let calIntDays = old && old.calIntDays != null ? old.calIntDays : 90;
    const intText = v('if_calIntDays');
    if (intText != null) {
      const n = Number(intText);
      if (!intText || !isFinite(n) || n < 1 || Math.round(n) !== n) { toast('Calibration interval: a whole number of days, 1 or more', 'warn'); return; }
      calIntDays = n;
    }
    // The dates: kept as they are for an instrument with calibration records (they come from those); typed for one with none
    const cals = old ? (await DB.all('calibrations')).filter(c => String(c.instrumentId) === String(old.id)) : [];
    let lastCal = old ? (old.lastCal || '') : '', nextCal = old ? (old.nextCal || '') : '';
    if (!cals.length) {
      const l = v('if_lastCal'), n = v('if_nextCal');
      if (l != null) lastCal = l;
      if (n != null) nextCal = n;
      lastCal = String(lastCal || '').slice(0, 10); nextCal = String(nextCal || '').slice(0, 10);
      if (lastCal && !recDay(lastCal)) { toast('The last calibration date can’t be read. Choose it again.', 'warn'); return; }
      if (lastCal && lastCal > localDay()) { toast('The last calibration can’t be in the future', 'warn'); return; }
      if (nextCal && !recDay(nextCal)) { toast('The next calibration date can’t be read. Choose it again.', 'warn'); return; }
      if (!nextCal && lastCal) nextCal = recAddDays(lastCal, calIntDays);
      if (lastCal && nextCal && nextCal <= lastCal) { toast('The next calibration must be after the last one', 'warn'); return; }
    }
    const tests = await DB.all('tests');
    const boxes = Array.from(document.querySelectorAll('.if_test'));
    const linked = boxes.length ? boxes.filter(cb => cb.checked).map(cb => { const t = tests.find(x => String(x.id) === String(cb.value)); return t ? t.id : cb.value; })
      : (old && Array.isArray(old.tests) ? old.tests : []);
    const status = ['active', 'paused', 'retired'].indexOf(v('if_status')) >= 0 ? v('if_status') : (old && old.status) || 'active';
    const inst = Object.assign({}, old || {}, {
      name,
      model: keep('if_model', 'model', ''),
      serial: keep('if_serial', 'serial', ''),
      location: keep('if_location', 'location', ''),
      calIntDays, lastCal, nextCal, status,
      tests: linked
    }, { id: old ? old.id : uid('i') });
    if (status === 'retired' && (!old || old.status !== 'retired')) { inst.retiredAt = nowISO(); inst.retiredBy = S.currentUser.id; }
    if (status !== 'retired') ['retiredAt', 'retiredBy', 'retireReason'].forEach(k => { delete inst[k]; });
    if (old && JSON.stringify(inst) === JSON.stringify(old)) { toast('Nothing changed'); recDone('instrument', { id: inst.id }, 'instruments'); return; }
    await DB.put('instruments', inst);
    await DB.audit(old?'UPDATE':'CREATE', 'instrument', inst.id, old, inst);
    toast(old ? 'Instrument updated' : 'Instrument added', 'ok');
    recDone('instrument', { id: inst.id }, 'instruments');
  };

  // Remove an instrument (F4): one with results or calibration records is kept, and may be retired instead
  window.limsDeleteInstrument = async function(id) {
    if (limsOwnerOnly('remove an instrument')) return;
    const i = await DB.get('instruments', id);
    if (!i) { render(); return; }
    const used = await recUses('instrument', i.id);
    if (used) {
      if (i.status === 'retired') { toast('This instrument is still used on ' + used + ', so it can’t be removed. It is retired already.', 'warn', 6000); return; }
      if (confirm('This instrument is still used on ' + used + ', so it can’t be removed. Retire it instead? Its records are kept, and it is out of use.')) await window.limsInstRetire(i.id);
      return;
    }
    if (!confirm('Remove ' + (i.name || 'this instrument') + '? It has no calibration records and no results.')) return;
    await DB.del('instruments', i.id);
    await DB.audit('DELETE', 'instrument', i.id, i, null);
    toast('Instrument removed', 'ok');
    render();
  };

  // ── DOCUMENT FORM ───────────────────────────────────────
  async function renderDocumentForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const rec = id ? (await DB.get('documents', id)) : null;
    if (id && !rec) { root.innerHTML = `<div class="lims-empty">Document not found</div>`; return; }
    if (rec && rec.status === 'retired') { root.innerHTML = `<div class="lims-empty">This document is retired: it can't be changed.</div>`; return; }
    // An approved document is changed as a revision: the approved one stays in use until the revision is approved (G2)
    const revising = !!rec && rec.status === 'approved';
    const nextVer = (v) => { const m = /^(\d+)(?:\.(\d+))?$/.exec(String(v || '').trim()); return m ? (Number(m[1]) + 1) + '.0' : ''; };
    const d = isNew ? { id:'', code:'', title:'', type:'SOP', ver:'1.0', effective:'', review:'', owner: (S.currentUser ? S.currentUser.id : ''), content:'' }
      : revising ? Object.assign({}, rec, rec.draft || { ver: nextVer(rec.ver), effective: '' }) : rec;
    const users = await DB.all('users');
    const types = ['SOP','QM','Form','Policy','Work Instruction','Method','Quality Manual','Other'];
    const docName = revising ? lbF('lims.reviseNamed', 'Revise {name}', { name: d.code||d.title }) : lbF('lims.editNamed', 'Edit {name}', { name: d.code||d.title });
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.documents', 'Documents'),view:'documents'},{label:isNew?tt('lims.addDocument', 'Add document'):docName,view:'document-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addControlledDocument', 'Add controlled document') : esc(docName)}</h2></div>
      ${revising ? `<div class="lims-card" style="border-left:4px solid var(--warn-ink,#9A6400);font-size:13px;">Version ${esc(rec.ver||'—')} is approved and stays in use. This is the next version: it is a draft until an owner approves it.</div>` : ''}
      ${isNew || (rec && rec.status === 'draft') ? `<div class="lims-card" style="font-size:13px;color:var(--muted);">${lbT('lims.docDraftNote', 'A new document is a draft. An owner approves it on its page; it prints marked DRAFT until then.')}</div>` : ''}
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.documentDetails', 'Document details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${lbT('lims.code', 'Code')}</label><input id="df_code" class="lims-search" value="${esc(d.code)}" placeholder="e.g. SOP-001"></div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.title', 'Title')} *</label><input id="df_title" class="lims-search" value="${esc(d.title)}" placeholder="e.g. Sample receipt and chain of custody"></div>
          <div class="lims-field"><label>${lbT('lims.type', 'Type')}</label>
            <select id="df_type" class="lims-search">
              ${types.map(t=>`<option value="${esc(t)}" ${d.type===t?'selected':''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.version', 'Version')}</label><input id="df_ver" class="lims-search" value="${esc(d.ver)}" placeholder="e.g. 1.0"></div>
          <div class="lims-field"><label>${lbT('lims.reviewBy', 'Review by')}</label><input id="df_review" type="date" class="lims-search" value="${esc(String(d.review||'').slice(0,10))}"></div>
          <div class="lims-field"><label>${lbT('lims.owner', 'Owner')}</label>
            <select id="df_owner" class="lims-search">
              <option value="">${lbT('lims.unassigned', '— unassigned —')}</option>
              ${users.map(u=>`<option value="${esc(u.id)}" ${d.owner===u.id?'selected':''}>${esc(u.name)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.documentContent', 'Document content')}</div>
        <p style="color:#6b7684;font-size:12px;margin:0 0 6px;">
          <strong>Light formatting:</strong>
          <code>## Heading</code> · <code>### Sub-heading</code> · <code>**bold**</code> · <code>*italic*</code> · <code>- bullet</code> · <code>1. numbered</code> · blank line = new paragraph
        </p>
        <textarea id="df_content" class="lims-search"
          style="width:100%;min-height:340px;font-family:inherit;line-height:1.5;padding:12px;font-size:14px;resize:vertical;"
          placeholder="## Purpose&#10;Describe what this SOP covers.&#10;&#10;## Scope&#10;Who and what it applies to.&#10;&#10;## Procedure&#10;1. First step&#10;2. Second step&#10;3. Third step&#10;&#10;## References&#10;- SANS 241:2015&#10;- ISO/IEC 17025" aria-label="${lbT('lims.documentContent', 'Document content')}">${esc(d.content||'')}</textarea>
      </div>
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveDocument', isNew ? null : rec.id)}>💾 ${revising ? lbT('lims.saveRevision', 'Save the revision') : lbT('lims.saveDocument', 'Save document')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }

  window.limsSaveDocument = async function(existingId) {
    if (saveStopped(existingId, 'a document')) return;
    const old = existingId != null ? await DB.get('documents', existingId) : null;
    if (existingId != null && !old) { toast('Document not found', 'warn'); return; }
    if (old && old.status === 'retired') { toast('This document is retired: it can’t be changed', 'warn'); return; }
    // (a field not on the screen keeps what it had: the revision's, for an approved document being revised)
    const base = old ? (old.status === 'approved' ? Object.assign({}, old, old.draft || {}) : old) : {};
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value) : null; };
    const keep = (id, key, dflt) => { const x = v(id); return x == null ? (base[key] != null ? base[key] : dflt) : x.trim(); };
    const title = keep('df_title', 'title', '');
    if (!title) { toast('Title is required', 'warn'); return; }
    const fields = {
      code: keep('df_code', 'code', ''),
      title,
      type: keep('df_type', 'type', 'SOP'),
      ver:  keep('df_ver', 'ver', ''),
      review: String(keep('df_review', 'review', '') || '').slice(0, 10),
      owner: v('df_owner') != null ? (v('df_owner') || null) : (base.owner != null ? base.owner : null),
      content: keep('df_content', 'content', '')
    };
    // The review date (F5, F7): a real date; a new one not in the past, nor before the date the document took effect
    const was = String(base.review || '').slice(0, 10);
    if (fields.review && !recDay(fields.review)) { toast('The review date can’t be read. Choose it again.', 'warn'); return; }
    if (fields.review && fields.review !== was && fields.review < localDay()) { toast('The review date can’t be in the past', 'warn'); return; }
    if (fields.review && fields.review !== was && old && old.effective && fields.review < String(old.effective).slice(0, 10)) { toast('The review date can’t be before the date the document took effect', 'warn'); return; }
    let doc;
    if (!old) doc = Object.assign({ id: uid('doc'), status: 'draft', effective: '' }, fields);
    else if (old.status === 'approved') {
      if (fields.ver && fields.ver === old.ver) { toast('Give the revision a new version number (this one is ' + old.ver + ')', 'warn'); return; }
      doc = Object.assign({}, old, { draft: Object.assign({}, fields, { by: S.currentUser.id, byName: S.currentUser.name, at: nowISO() }) });
    } else doc = Object.assign({}, old, fields);
    await DB.put('documents', doc);
    await DB.audit(old?'UPDATE':'CREATE', 'document', doc.id, old, old && old.status === 'approved' ? { revision: fields.ver, draft: doc.draft } : doc);
    toast(!old ? 'Document added as a draft' : old.status === 'approved' ? 'Revision ' + (fields.ver || '') + ' saved: an owner approves it' : 'Document saved', 'ok');
    recDone('document', { id: doc.id }, old ? 'documents' : null);
  };
  // An owner approves: a draft document, or the revision of an approved one (the version it replaces is kept)
  window.limsDocApprove = async function(id) {
    if (limsOwnerOnly('approve a document')) return;
    const d = await DB.get('documents', id);
    if (!d || d.status === 'retired' || (d.status === 'approved' && !d.draft)) { render(); return; }
    const ver = d.draft ? d.draft.ver : d.ver;
    if (!confirm('Approve ' + (d.code || d.title) + (ver ? ' version ' + ver : '') + '? It becomes the version in use from today, approved by you.')) return;
    const at = nowISO(), before = Object.assign({}, d);
    if (d.draft) {
      const kept = { ver: d.ver, title: d.title, content: d.content, effective: d.effective, approvedAt: d.approvedAt || null, approvedByName: d.approvedByName || '', supersededAt: at };
      d.versions = (Array.isArray(d.versions) ? d.versions : []).concat([kept]).slice(-10);
      const r = d.draft; ['code','title','type','ver','review','owner','content'].forEach(k => { if (k in r) d[k] = r[k]; });
      d.draft = null;
    }
    d.status = 'approved'; d.approvedBy = S.currentUser.id; d.approvedByName = S.currentUser.name; d.approvedAt = at; d.effective = localDay();
    d.changeReason = 'Approved version ' + (d.ver || '');
    await DB.put('documents', d);
    await DB.audit('APPROVE', 'document', id, before, { ver: d.ver, status: 'approved' });
    toast('Approved: version ' + (d.ver || '') + ' is in use');
    render();
  };
  window.limsDocDropRevision = async function(id) {
    if (limsOwnerOnly('change a document')) return;
    const d = await DB.get('documents', id);
    if (!d || !d.draft || !confirm('Throw away the draft revision ' + (d.draft.ver || '') + '? The approved version stays.')) return;
    const before = Object.assign({}, d);
    d.draft = null; d.changeReason = 'Draft revision withdrawn';
    await DB.put('documents', d);
    await DB.audit('UPDATE', 'document', id, before, { revision: 'withdrawn' });
    render();
  };
  window.limsDocRetire = async function(id) {
    if (limsOwnerOnly('retire a document')) return;
    const d = await DB.get('documents', id);
    if (!d || d.status === 'retired') { render(); return; }
    const reason = limsAskReason('Retire ' + (d.code || d.title) + '? It stays on record, marked RETIRED, and is no longer in use. Reason:');
    if (!reason) return;
    const before = Object.assign({}, d);
    d.status = 'retired'; d.retiredAt = nowISO(); d.retiredBy = S.currentUser.id; d.retiredByName = S.currentUser.name; d.retireReason = reason; d.changeReason = reason; d.draft = null;
    await DB.put('documents', d);
    await DB.audit('RETIRE', 'document', id, before, { status: 'retired', reason });
    toast('Document retired');
    render();
  };

  window.limsDeleteDocument = async function(id) {
    if (limsOwnerOnly('delete a document')) return;
    const d = await DB.get('documents', id);
    if (!d) { render(); return; }
    if (d.status !== 'draft') {
      toast((d.status === 'retired' ? 'A retired document is kept on record' : 'An approved document is kept') + ': it is retired, not deleted.', 'warn', 6000);
      if (d.status === 'approved' && confirm('Retire ' + (d.code || d.title) + ' instead? It stays on record, marked RETIRED, and is no longer in use.')) await window.limsDocRetire(d.id);
      return;
    }
    if (!confirm('Delete this draft document?')) return;
    await DB.del('documents', id);
    await DB.audit('DELETE', 'document', id, d, null);
    toast('Document deleted', 'ok');
    render();
  };

  // ── DOCUMENT DETAIL (read-only view with print/download) ──
  async function renderDocumentDetail(root) {
    const d = await DB.get('documents', S.params.id);
    if (!d) { root.innerHTML = `<div class="lims-empty">Document not found</div>`; return; }
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const rendered = renderDocMarkdownLight(d.content || '');
    const revChip = d.status === 'retired' ? '' : lbDue(d.review, 90, { missing: tt('lims.noDate', 'No date'), overdue: tt('lims.overdue', 'Overdue'), soon: tt('lims.dueNd', 'Due {n}d') });
    const owner = limsCanSignOff();
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.documents', 'Documents'),view:'documents'},{label:d.code||d.title,view:'document',params:{id:d.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(d.code?d.code+' · ':'')}${esc(d.title)}</h2>
        ${chip(statusWord(d.status), d.status==='approved'?'ok':d.status==='retired'?'neutral':'warn')}
        <div style="flex:1"></div>
        ${d.content?`<button class="lims-btn primary"${act('limsDocumentPdf', d.id)}>🖨️ ${lbT('lims.printPdf', 'Print PDF')}</button>`:''}
        ${owner && d.status==='draft'?`<button class="lims-btn"${act('limsDocApprove', d.id)}>✔ ${lbT('lims.approve', 'Approve')}</button>`:''}
        ${owner && d.status!=='retired'?`<button class="lims-btn ghost"${go('document-form', { id: d.id })}>✏️ ${d.status==='approved'?(d.draft?lbT('lims.editRevision', 'Edit the revision'):lbT('lims.revise', 'Revise')):lbT('lims.edit', 'Edit')}</button>`:''}
        ${owner && d.status==='approved'?`<button class="lims-btn ghost"${act('limsDocRetire', d.id)}>${lbT('lims.retire', 'Retire')}</button>`:''}
      </div>
      ${d.draft ? `<div class="lims-card" style="border-left:4px solid var(--warn-ink,#9A6400);">
        <strong>${esc(lbF('lims.revisionVerDrafted', 'Revision {ver} drafted', { ver: d.draft.ver || '' }))}</strong> <span style="color:var(--muted);font-size:12px;">${esc(lbF('lims.byNameWhen', 'by {name}, {when}', { name: d.draft.byName || userMap[d.draft.by] || '', when: fmtDT(d.draft.at) }))}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"><button class="lims-btn"${act('limsDocumentPdf', d.id, 'draft')}>🖨️ ${lbT('lims.printDraft', 'Print the draft')}</button>${owner?`<button class="lims-btn primary"${act('limsDocApprove', d.id)}>✔ ${lbT('lims.approveRevision', 'Approve the revision')}</button><button class="lims-btn ghost"${act('limsDocDropRevision', d.id)}>${lbT('lims.throwAway', 'Throw it away')}</button>`:''}</div>
      </div>` : ''}
      ${d.status==='retired' ? `<div class="lims-card" style="border-left:4px solid #888;">Retired ${fmtDate(d.retiredAt)}${d.retiredByName?' by '+esc(d.retiredByName):''}${d.retireReason?': '+esc(d.retireReason):''}</div>` : ''}
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>${lbT('lims.type', 'Type')}</label><div>${esc(d.type)}</div></div>
          <div class="lims-field"><label>${lbT('lims.version', 'Version')}</label><div>${esc(d.ver)}</div></div>
          <div class="lims-field"><label>${lbT('lims.effective', 'Effective')}</label><div>${d.status==='draft'?lbT('lims.notApprovedYet', 'Not approved yet'):fmtDate(d.effective)}</div></div>
          <div class="lims-field"><label>${lbT('lims.approved', 'Approved')}</label><div>${d.approvedAt?(d.approvedByName?esc(lbF('lims.whenBy', '{when} by {name}', { when: fmtDate(d.approvedAt), name: d.approvedByName })):fmtDate(d.approvedAt)):'—'}</div></div>
          <div class="lims-field"><label>${lbT('lims.reviewBy', 'Review by')}</label><div>${fmtDate(d.review)} ${revChip}</div></div>
          <div class="lims-field"><label>${lbT('lims.owner', 'Owner')}</label><div>${esc(userMap[d.owner]||'—')}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.documentBody', 'Document body')}</div>
        ${d.content
          ? `<div class="hg-doc-body" style="line-height:1.6;font-size:14.5px;">${rendered}</div>`
          : `<div class="lims-empty">${lbT('lims.noContentYet', 'No content has been written yet.')}</div>`}
      </div>
      ${(d.versions||[]).length ? `<div class="lims-card"><div class="lims-section-title">${lbT('lims.earlierVersions', 'Earlier versions')}</div>
        <table class="lims-table compact">${lbHead([['lims.version', 'Version'], ['lims.approved', 'Approved'], ['lims.replaced', 'Replaced'], ''])}
        <tbody>${d.versions.map((v,i)=>`<tr><td>${esc(v.ver||'—')}</td><td>${v.approvedAt?fmtDate(v.approvedAt)+(v.approvedByName?' · '+esc(v.approvedByName):''):'—'}</td><td>${fmtDate(v.supersededAt)}</td><td>${v.content?`<button class="lims-btn ghost" title="${esc(lbF('lims.printVersion', 'Print version {ver}', { ver: v.ver || '—' }))}"${act('limsDocumentPdf', d.id, i)}>🖨️</button>`:''}</td></tr>`).reverse().join('')}</tbody></table></div>` : ''}
    `;
  }

  // Markdown-light renderer — same flavour as the Academy module.
  // Supports: ## h3, ### h4, **bold**, *italic*, `code`, - / 1. lists, paragraphs. A numbered step keeps the number it was given (a
  // note between steps no longer starts the list again at 1), and an asterisk between figures ("2*3") stays.
  const MD_BOLD = /\*\*(\S(?:.*?\S)?)\*\*/g, MD_ITALIC = /(^|[^\w*])\*(\S(?:[^*]*?\S)?)\*(?![\w*])/g, MD_CODE = /`([^`]+)`/g;
  function renderDocMarkdownLight(src) {
    if (!src) return '';
    const lines = src.split(/\r?\n/);
    let out = [];
    let inUl = false, inOl = false;
    const closeLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    };
    const inline = (s) => esc(s)
      .replace(MD_BOLD, '<strong>$1</strong>')
      .replace(MD_ITALIC, '$1<em>$2</em>')
      .replace(MD_CODE, '<code>$1</code>');
    let paraBuf = [];
    const flushPara = () => {
      if (paraBuf.length) {
        out.push('<p>' + inline(paraBuf.join(' ')) + '</p>');
        paraBuf = [];
      }
    };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flushPara(); closeLists(); continue; }
      if (/^### /.test(line))  { flushPara(); closeLists(); out.push('<h4 style="color:#1a3d9e;margin:14px 0 6px;">' + inline(line.slice(4)) + '</h4>'); continue; }
      if (/^## /.test(line))   { flushPara(); closeLists(); out.push('<h3 style="color:#1a3d9e;margin:18px 0 8px;border-bottom:1px solid #ddd;padding-bottom:4px;">' + inline(line.slice(3)) + '</h3>'); continue; }
      if (/^# /.test(line))    { flushPara(); closeLists(); out.push('<h2 style="margin:22px 0 10px;">' + inline(line.slice(2)) + '</h2>'); continue; }
      if (/^[-*] /.test(line)) { flushPara(); if (inOl) { out.push('</ol>'); inOl=false; } if (!inUl) { out.push('<ul style="margin:8px 0 8px 24px;">'); inUl = true; } out.push('<li>' + inline(line.slice(2)) + '</li>'); continue; }
      const num = /^(\d+)\.\s/.exec(line);
      if (num) { flushPara(); if (inUl) { out.push('</ul>'); inUl=false; } if (!inOl) { out.push('<ol start="' + Number(num[1]) + '" style="margin:8px 0 8px 24px;">'); inOl = true; } out.push('<li value="' + Number(num[1]) + '">' + inline(line.slice(num[0].length)) + '</li>'); continue; }
      // accumulate paragraph
      closeLists();
      paraBuf.push(line);
    }
    flushPara(); closeLists();
    return out.join('\n');
  }

  // ── DOCUMENT PDF GENERATOR ──────────────────────────────
  // Branded PDF with header, footer, "Page n of N". Markdown-light body. which: 'draft' (the revision being drafted), a number (an
  // earlier version), else the document as it is. Anything not in use says so on every page: DRAFT, RETIRED or SUPERSEDED.
  window.limsDocumentPdf = async function(id, which) {
    const rec = await DB.get('documents', id);
    if (!rec) return;
    if (!window.jspdf || !window.jspdf.jsPDF) {
      toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.', 'warn');
      return;
    }
    let d = rec, mark = rec.status === 'draft' ? 'DRAFT' : rec.status === 'retired' ? 'RETIRED' : '';
    if (which === 'draft' && rec.draft) { d = Object.assign({}, rec, rec.draft, { status: 'draft', approvedAt: null, approvedByName: '' }); mark = 'DRAFT'; }
    else if (typeof which === 'number' && rec.versions && rec.versions[which]) { d = Object.assign({}, rec, rec.versions[which]); mark = 'SUPERSEDED'; }
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    const P = pdfSafe;

    const PAGE_W = pdf.internal.pageSize.getWidth();
    const PAGE_H = pdf.internal.pageSize.getHeight();
    const MARGIN = 48;
    const CYAN  = [0, 177, 202];
    const NAVY  = [26, 61, 158];
    const GREY  = [60, 60, 60];
    const SOFT  = [120, 120, 120];

    let pageNum = 1;
    const drawHeader = () => {
      if (mark) {   // (under the text: drawn first)
        pdf.setTextColor(232, 232, 232); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(mark.length > 7 ? 70 : 90);
        pdf.text(mark, 110, PAGE_H - 230, { angle: 45 });
      }
      pdf.setFillColor.apply(pdf, NAVY);
      pdf.rect(0, 0, PAGE_W, 80, 'F');
      pdf.setFillColor.apply(pdf, CYAN);
      pdf.rect(0, 80, PAGE_W, 4, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(18);
      const lab = limsLab();   // the account's own name; Hadron's web address only on Hadron's documents
      pdf.text(pdf.splitTextToSize(P((lab.name || 'Laboratory').toUpperCase()), PAGE_W - MARGIN * 2 - 150)[0], MARGIN, 38);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text(P(d.type + ' · ' + (d.code || 'Untitled')), MARGIN, 56);
      pdf.setFontSize(9);
      if (lab.web) pdf.text(lab.web, MARGIN, 70);
      pdf.text(P('Version ' + (d.ver||'—') + '   ·   ' + (mark || statusWordEn(d.status))), PAGE_W - MARGIN, 70, { align: 'right' });
    };
    const newPage = () => { pdf.addPage(); pageNum++; drawHeader(); };

    drawHeader();
    let y = 110;

    // Title block
    pdf.setTextColor.apply(pdf, GREY);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    const titleLines = pdf.splitTextToSize(P(d.title || 'Untitled'), PAGE_W - MARGIN * 2);
    titleLines.forEach(line => { pdf.text(line, MARGIN, y); y += 22; });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor.apply(pdf, SOFT);
    const meta = [];
    if (mark === 'DRAFT') meta.push('Draft: not approved');
    else if (d.approvedAt) meta.push('Approved ' + fmtDate(d.approvedAt) + (d.approvedByName ? ' by ' + d.approvedByName : ''));
    if (mark !== 'DRAFT' && d.effective) meta.push('Effective: ' + fmtDate(d.effective));
    if (mark === 'SUPERSEDED' && d.supersededAt) meta.push('Replaced ' + fmtDate(d.supersededAt));
    if (mark === 'RETIRED' && rec.retiredAt) meta.push('Retired ' + fmtDate(rec.retiredAt));
    if (d.review && !mark) meta.push('Review by: ' + fmtDate(d.review));
    if (d.owner && userMap[d.owner]) meta.push('Owner: ' + userMap[d.owner]);
    if (meta.length) { pdf.splitTextToSize(P(meta.join('   ·   ')), PAGE_W - MARGIN * 2).forEach(l => { pdf.text(l, MARGIN, y); y += 14; }); y += 4; }
    y += 8;

    // Body — render markdown-light into the PDF flow
    const writeLine = (text, opts) => {
      opts = opts || {};
      const style = () => { pdf.setFont('helvetica', opts.bold ? 'bold' : 'normal'); pdf.setFontSize(opts.size || 11); pdf.setTextColor.apply(pdf, opts.color || GREY); };
      style();
      const wrapped = pdf.splitTextToSize(P(text), PAGE_W - MARGIN * 2 - (opts.indent||0));
      const lineHeight = (opts.size || 11) * 1.32;
      for (const line of wrapped) {
        if (y > PAGE_H - 60) { newPage(); y = 110; style(); }   // (the header leaves white text: the line's own style again)
        pdf.text(line, MARGIN + (opts.indent||0), y);
        y += lineHeight;
      }
    };

    const stripMd = (s) => s.replace(MD_BOLD, '$1').replace(MD_ITALIC, '$1$2').replace(MD_CODE, '$1');

    const lines = (d.content || '').split(/\r?\n/);
    let paraBuf = [];
    const flushPara = () => {
      if (paraBuf.length) {
        writeLine(stripMd(paraBuf.join(' ')), { size: 11 });
        y += 4;
        paraBuf = [];
      }
    };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flushPara(); y += 4; continue; }
      if (/^### /.test(line)) { flushPara(); y += 6; writeLine(stripMd(line.slice(4)), { bold: true, size: 12, color: NAVY }); y += 2; continue; }
      if (/^## /.test(line))  { flushPara(); y += 10; writeLine(stripMd(line.slice(3)), { bold: true, size: 14, color: NAVY }); y += 4; continue; }
      if (/^# /.test(line))   { flushPara(); y += 12; writeLine(stripMd(line.slice(2)), { bold: true, size: 16, color: GREY }); y += 6; continue; }
      if (/^[-*] /.test(line)){ flushPara(); writeLine('•  ' + stripMd(line.slice(2)), { size: 11, indent: 14 }); continue; }
      const num = /^(\d+)\.\s/.exec(line);
      if (num){ flushPara(); writeLine(num[1] + '.  ' + stripMd(line.slice(num[0].length)), { size: 11, indent: 14 }); continue; }
      paraBuf.push(line);
    }
    flushPara();

    const printedAt = fmtDT(new Date().toISOString());
    for (let p = 1; p <= pageNum; p++) {
      pdf.setPage(p);
      pdf.setTextColor.apply(pdf, SOFT);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.text(P((mark ? mark + ': not the version in use. ' : 'Controlled when viewed in LIMS. A printed copy is uncontrolled. ') + 'Printed ' + printedAt), MARGIN, PAGE_H - 30);
      pdf.text('Page ' + p + ' of ' + pageNum, PAGE_W - MARGIN, PAGE_H - 30, { align: 'right' });
    }
    const filename = ((d.code || d.title || 'document').replace(/[^A-Za-z0-9_-]+/g,'_')) + '_v' + (d.ver||'1') + (mark ? '_' + mark : '') + '.pdf';
    pdf.save(filename);
  };

  // ── INVENTORY (reagents / consumables) FORM ─────────────
  async function renderInventoryForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const isNew = id == null;
    const it = !isNew ? (await DB.get('inventory', id)) : {
      id:'', name:'', lot:'', supplier:'', received: localDay(), expiry:'',
      qty: 0, unit:'mL', min: 0, storage:'Room Temp', coa:false, notes:''
    };
    if (!it) { root.innerHTML = `<div class="lims-empty">Reagent not found</div>`; return; }
    const list = await DB.all('inventory');
    const existingUnits    = [...new Set(list.map(x=>x.unit).filter(Boolean))];
    const existingStorages = [...new Set(list.map(x=>x.storage).filter(Boolean))];
    const units    = [...new Set([...existingUnits,    'mL','L','g','kg','sachets','set','tablets','units','vials'])];
    const storages = [...new Set([...existingStorages, 'Room Temp','+4 °C','-20 °C','-80 °C','Dry','Dark, cool','Flammable cabinet','Acid cabinet','Reagent shelf'])];
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.inventory', 'Inventory'),view:'inventory'},{label:isNew?tt('lims.addReagent', 'Add reagent'):lbF('lims.editNamed', 'Edit {name}', { name: it.name }),view:'inventory-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addNewReagent', 'Add new reagent / consumable') : esc(lbF('lims.editNamed', 'Edit {name}', { name: it.name }))}</h2>${it.status === 'retired' ? chip(tt('lims.outOfUse', 'Out of use'), 'neutral') : ''}</div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.reagentDetails', 'Reagent details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>${lbT('lims.name', 'Name')} *</label><input id="rf_name" class="lims-search" value="${esc(it.name)}" placeholder="e.g. pH Buffer 7.00"></div>
          <div class="lims-field"><label>${lbT('lims.lotBatch', 'Lot / batch')}</label><input id="rf_lot" class="lims-search" value="${esc(it.lot)}" placeholder="e.g. PH7-2025-118"></div>
          <div class="lims-field"><label>${lbT('lims.supplier', 'Supplier')}</label><input id="rf_supplier" class="lims-search" value="${esc(it.supplier)}" placeholder="e.g. Hanna, Hach, Merck"></div>
          <div class="lims-field"><label>${lbT('lims.received', 'Received')}</label><input id="rf_received" type="date" class="lims-search" max="${localDay()}" value="${esc(String(dateOf(it.received)||'').slice(0,10))}"></div>
          <div class="lims-field"><label>${lbT('lims.expiry', 'Expiry')}</label><input id="rf_expiry" type="date" class="lims-search" value="${esc(String(dateOf(it.expiry)||'').slice(0,10))}"></div>
          <div class="lims-field"><label>${lbT('lims.quantity', 'Quantity')}</label><input id="rf_qty" type="number" step="any" min="0" class="lims-search" value="${esc(it.qty!=null?it.qty:0)}"></div>
          <div class="lims-field"><label>${lbT('lims.unit', 'Unit')}</label>
            <select id="rf_unit" class="lims-search">
              ${units.map(u=>`<option value="${esc(u)}" ${it.unit===u?'selected':''}>${esc(u)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.minStock', 'Min stock (re-order trigger)')}</label><input id="rf_min" type="number" step="any" min="0" class="lims-search" value="${esc(it.min!=null?it.min:0)}"></div>
          <div class="lims-field"><label>${lbT('lims.storage', 'Storage')}</label>
            <select id="rf_storage" class="lims-search">
              ${storages.map(s=>`<option value="${esc(s)}" ${it.storage===s?'selected':''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>${lbT('lims.coaOnFile', 'Certificate of Analysis on file')}</label>
            <select id="rf_coa" class="lims-search">
              <option value="false" ${!it.coa?'selected':''}>${lbT('lims.no', 'No')}</option>
              <option value="true"  ${ it.coa?'selected':''}>${lbT('lims.yes', 'Yes')}</option>
            </select>
          </div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.notes', 'Notes')}</label><input id="rf_notes" class="lims-search" value="${esc(it.notes||'')}" placeholder="Anything operators should know"></div>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveInventory', isNew ? null : it.id)}>💾 ${lbT('lims.saveReagent', 'Save reagent')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
        <p style="font-size:12px;color:#6b7684;margin-top:10px;">When stock drops below the min, it'll show a "Low stock" chip on the Inventory list and trigger an alert on the LIMS Dashboard. When expiry is within 30 days, the same happens with a yellow "Expires in Xd" chip.</p>
      </div>
    `;
  }

  window.limsSaveInventory = async function(existingId) {
    if (saveStopped(existingId, 'a reagent')) return;
    const old = existingId != null ? await DB.get('inventory', existingId) : null;
    if (existingId != null && !old) { toast('This reagent was not found', 'warn'); return; }
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const keep = (id, key, dflt) => { const x = v(id); return x == null ? (old && old[key] != null ? old[key] : dflt) : x; };
    const name = keep('rf_name', 'name', '');
    if (!name) { toast('Reagent name is required', 'warn'); return; }
    const amount = (id, key, label) => {
      const x = v(id);
      if (x == null) return { ok: true, n: old && old[key] != null ? old[key] : 0 };
      if (x === '') return { ok: true, n: 0 };
      const n = limNum(x);
      if (n == null || n < 0) { toast(label + ': a number, 0 or more', 'warn'); return { ok: false }; }
      return { ok: true, n };
    };
    const qty = amount('rf_qty', 'qty', 'Quantity'); if (!qty.ok) return;
    const min = amount('rf_min', 'min', 'Min stock'); if (!min.ok) return;
    const received = String(dateOf(keep('rf_received', 'received', '')) || '').slice(0, 10), expiry = String(dateOf(keep('rf_expiry', 'expiry', '')) || '').slice(0, 10);
    if (received && !recDay(received)) { toast('The received date can’t be read. Choose it again.', 'warn'); return; }
    if (received && received > localDay()) { toast('The received date can’t be in the future', 'warn'); return; }
    if (expiry && !recDay(expiry)) { toast('The expiry date can’t be read. Choose it again.', 'warn'); return; }
    if (received && expiry && expiry < received) { toast('The expiry date can’t be before the day it was received', 'warn'); return; }
    const fields = {
      name,
      lot: keep('rf_lot', 'lot', ''),
      supplier: keep('rf_supplier', 'supplier', ''),
      received, expiry,
      qty: qty.n,
      unit: keep('rf_unit', 'unit', ''),
      min: min.n,
      storage: keep('rf_storage', 'storage', ''),
      coa: v('rf_coa') != null ? v('rf_coa') === 'true' : !!(old && old.coa),
      notes: keep('rf_notes', 'notes', '')
    };
    // (an old reagent's dates read from Excel stay as they were when the form didn't change them)
    if (old && String(dateOf(old.received) || '').slice(0, 10) === received) fields.received = old.received;
    if (old && String(dateOf(old.expiry) || '').slice(0, 10) === expiry) fields.expiry = old.expiry;
    const it = Object.assign({}, old || {}, fields, { id: old ? old.id : uid('inv') });
    if (old && JSON.stringify(it) === JSON.stringify(old)) { toast('Nothing changed'); recDone('inventory', {}); return; }
    await DB.put('inventory', it);
    await DB.audit(old?'UPDATE':'CREATE', 'inventory', it.id, old, it);
    toast(old ? 'Reagent updated' : 'Reagent added', 'ok');
    recDone('inventory', {});
  };

  // Remove a reagent lot (F4): one on a worksheet is kept, and may be marked used up (out of use) instead
  window.limsDeleteInventory = async function(id) {
    if (limsOwnerOnly('remove a reagent')) return;
    const it = await DB.get('inventory', id);
    if (!it) { render(); return; }
    const used = await recUses('inventory', it.id);
    if (used) {
      if (it.status === 'retired') { toast('This reagent lot is on ' + used + ', so it can’t be removed. It is out of use already.', 'warn', 6000); return; }
      if (confirm('This reagent lot is on ' + used + ', so it can’t be removed. Mark it used up instead? It stays on those worksheets and is left out of the lot picker.')) await recRetireLot(it);
      return;
    }
    if (!confirm('Remove ' + (it.name || 'this reagent') + (it.lot ? ' lot ' + it.lot : '') + ' from inventory? No worksheet uses it.')) return;
    await DB.del('inventory', it.id);
    await DB.audit('DELETE', 'inventory', it.id, it, null);
    toast('Reagent removed', 'ok');
    render();
  };
  async function recRetireLot(it) {
    const said = prompt('Why is ' + (it.name || 'this reagent') + (it.lot ? ' lot ' + it.lot : '') + ' out of use? (for example: used up, expired, spilled)', 'Used up');
    if (said == null) return false;
    const reason = String(said).trim().slice(0, 300) || 'Used up';
    const n = Object.assign({}, it, { status: 'retired', retiredAt: nowISO(), retiredBy: S.currentUser.id, retireReason: reason });
    await DB.put('inventory', n);
    await DB.audit('RETIRE', 'inventory', n.id, it, { status: 'retired', reason });
    toast((it.name || 'Reagent') + ' marked out of use', 'ok');
    render();
    return true;
  }
  window.limsInvUnretire = async function(id) {
    if (limsOwnerOnly('bring back a reagent')) return;
    const it = await DB.get('inventory', id);
    if (!it || it.status !== 'retired') { render(); return; }
    if (!confirm('Bring ' + (it.name || 'this reagent') + (it.lot ? ' lot ' + it.lot : '') + ' back into use?')) return;
    const n = Object.assign({}, it);
    ['status', 'retiredAt', 'retiredBy', 'retireReason'].forEach(k => { delete n[k]; });
    await DB.put('inventory', n);
    await DB.audit('UPDATE', 'inventory', n.id, it, { status: 'in use' });
    toast((it.name || 'Reagent') + ' is in use again', 'ok');
    render();
  };

  // ── TEST PROFILES (named bundles of tests) ──────────────
  // A profile's tests: the testIds it was saved with (or the tests of a catalogue profile), as test records
  const recProfileTests = (p, testMap) => (Array.isArray(p.testIds) ? p.testIds : Array.isArray(p.tests) ? p.tests : []).map(id => testMap[String(id)]).filter(Boolean);
  async function renderTestProfiles(root) {
    const profiles = (await DB.all('profiles')).slice().sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[String(t.id),t]));
    const own = limsCanSignOff();
    // H8: the name, the description or a test's code; 50 at a time
    const found = listFind('profiles', profiles, p => [p.name, p.description, recProfileTests(p, testMap).map(t => t.code).join(' ')].join(' '));
    const page = listPage('profiles', found);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.profiles', 'Test Profiles'),view:'profiles'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${lbT('lims.profiles', 'Test Profiles')} <span class="lims-count">${esc(lbCount('profiles', found.length, profiles.length))}</span></h2>
        ${listSearch('profiles', tt('lims.searchProfiles', 'Search name, description or test code'))}
        ${own?`<button class="lims-btn primary"${go('profile-form')}>➕ ${lbT('lims.addProfile', 'Add profile')}</button>`:''}
      </div>
      <table class="lims-table">
        ${lbHead([['lims.name', 'Name'], ['lims.description', 'Description'], ['lims.tests', 'Tests'], ''])}
        <tbody>${page.rows.map(p=>{ const ts = recProfileTests(p, testMap), live = ts.filter(t => !t.retired).length, gone = ts.length - live, named = (k, en) => esc(lbF(k, en, { name: p.name })); return `
          <tr${go('profile', { id: p.id })}>
            <td><strong>${esc(p.name)}</strong></td>
            <td>${esc(p.description||'')}</td>
            <td>${esc(live === 1 ? tt('lims.oneTest', '1 test') : lbF('lims.nTests', '{n} tests', { n: live }))}${gone ? ` <span style="font-size:11px;color:var(--muted);">${esc(lbF('lims.nRetiredLeftOut', '({n} retired, left out)', { n: gone }))}</span>` : ''}</td>
            <td style="white-space:nowrap;">
              ${own?`<button class="lims-btn ghost" title="${named('lims.editNamed', 'Edit {name}')}"${go('profile-form', { id: p.id })}>✏️</button>
              <button class="lims-btn ghost" title="${named('lims.removeNamed', 'Remove {name}')}"${act('limsDeleteTestProfile', p.id)}>🗑️</button>`:''}
            </td>
          </tr>`; }).join('') || listNone('profiles', 4, esc(own ? lbF('lims.noProfilesAdd', 'No profiles yet — click {add} to bundle some tests together.', { add: '➕ ' + tt('lims.addProfile', 'Add profile') }) : tt('lims.noProfilesOwner', 'No profiles yet. An owner adds them.')))}</tbody>
      </table>
      ${page.more}
    `;
  }

  async function renderTestProfileDetail(root) {
    const p = await DB.get('profiles', S.params.id);
    if (!p) { root.innerHTML = `<div class="lims-empty">Profile not found</div>`; return; }
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[String(t.id),t]));
    const linked = recProfileTests(p, testMap).sort(recByName), live = linked.filter(t => !t.retired).length;
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.profiles', 'Test Profiles'),view:'profiles'},{label:p.name,view:'profile',params:{id:p.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(p.name)}</h2>
        ${limsCanSignOff()?`<button class="lims-btn primary"${go('profile-form', { id: p.id })}>✏️ ${lbT('lims.edit', 'Edit')}</button>`:''}
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.description', 'Description')}</div>
        <div>${esc(p.description||'—')}</div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">${esc(lbF('lims.testsInProfileN', 'Tests in this profile ({n})', { n: live }))}</div>
        <table class="lims-table compact">
          ${lbHead([['lims.code', 'Code'], ['lims.name', 'Name'], ['lims.method', 'Method'], ['lims.unit', 'Unit'], ['lims.riskClass', 'Risk class']])}
          <tbody>${linked.length ? linked.map(t=>`
            <tr${go('test', { id: t.id })}>
              <td><strong>${esc(t.code)}</strong></td>
              <td>${esc(t.name)}${t.retired ? ' ' + chip(tt('lims.retiredLeftOut', 'Retired: left out of new work'), 'neutral') : ''}</td>
              <td>${esc(t.method)}</td>
              <td>${esc(t.unit)}</td>
              <td>${esc(t.sans241||'—')}</td>
            </tr>`).join('') : `<tr><td colspan="5" class="lims-empty">${lbT('lims.noTestsInProfile', 'No tests in this profile yet.')}</td></tr>`}</tbody>
        </table>
      </div>
    `;
  }

  async function renderTestProfileForm(root) {
    const id = S.params.id != null && S.params.id !== '' ? S.params.id : null;
    const isNew = id == null;
    const p = !isNew ? (await DB.get('profiles', id)) : { id:'', name:'', description:'', testIds:[] };
    if (!p) { root.innerHTML = `<div class="lims-empty">Profile not found</div>`; return; }
    const tests = await DB.all('tests');
    const linked = new Set((Array.isArray(p.testIds) ? p.testIds : Array.isArray(p.tests) ? p.tests : []).map(String));
    // live tests, and a retired one already in this profile (to take it out)
    const shown = tests.filter(t => !t.retired || linked.has(String(t.id)));
    const cats = recCats(shown);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:tt('lims.profiles', 'Test Profiles'),view:'profiles'},{label:isNew?tt('lims.addProfile', 'Add profile'):lbF('lims.editNamed', 'Edit {name}', { name: p.name }),view:'profile-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew ? lbT('lims.addTestProfile', 'Add test profile') : esc(lbF('lims.editNamed', 'Edit {name}', { name: p.name }))}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">${lbT('lims.profileDetails', 'Profile details')}</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>${lbT('lims.name', 'Name')} *</label><input id="pf_name" class="lims-search" value="${esc(p.name)}" placeholder="e.g. Potable water — full SANS 241"></div>
          <div class="lims-field lims-field-wide"><label>${lbT('lims.description', 'Description')}</label><input id="pf_description" class="lims-search" value="${esc(p.description)}" placeholder="When to use this profile"></div>
        </div>
        <div class="lims-section-title" style="margin-top:18px;">${lbT('lims.testsInProfile', 'Tests in this profile')} *</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">${lbT('lims.profileTestsNote', 'Tick all the tests that should run when this profile is selected on a sample.')}</p>
        <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <button class="lims-btn ghost" type="button"${act('limsProfileTick', true)}>${lbT('lims.selectAll', 'Select all')}</button>
          <button class="lims-btn ghost" type="button"${act('limsProfileTick', false)}>${lbT('lims.clearAll', 'Clear all')}</button>
        </div>
        <div style="max-height:380px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${cats.map(cat=>`
            <div style="margin-bottom:14px;">
              <div style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;opacity:0.7;margin-bottom:6px;">${esc(cat)}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;">
                ${shown.filter(t=>recCat(t)===cat).sort(recByName).map(t=>`
                  <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;">
                    <input type="checkbox" class="pf_test" value="${esc(t.id)}" ${linked.has(String(t.id))?'checked':''}>
                    <span><strong>${esc(t.code)}</strong> · ${esc(t.name)}${t.retired ? ' ' + lbT('lims.retiredUntick', '(retired: untick to take it out)') : ''}</span>
                  </label>`).join('')}
              </div>
            </div>
          `).join('') || `<div style="opacity:0.6;">${lbT('lims.noTestsYetAdd', 'No tests in catalogue yet — add some under Tests first.')}</div>`}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary"${act('limsSaveTestProfile', isNew ? null : p.id)}>💾 ${lbT('lims.saveProfile', 'Save profile')}</button>
          <button class="lims-btn ghost"${act('limsBack')}>${lbT('lims.cancel', 'Cancel')}</button>
        </div>
      </div>
    `;
  }
  // The profile form's Select all and Clear all: every test ticked, or none (saved with the form)
  window.limsProfileTick = function (on) { document.querySelectorAll('.pf_test').forEach(function (c) { c.checked = !!on; }); };

  window.limsSaveTestProfile = async function(existingId) {
    if (saveStopped(existingId, 'a test profile')) return;
    const old = existingId != null ? await DB.get('profiles', existingId) : null;
    if (existingId != null && !old) { toast('This profile was not found', 'warn'); return; }
    const v = (id) => { const e = document.getElementById(id); return e && e.value != null ? String(e.value).trim() : null; };
    const name = v('pf_name') != null ? v('pf_name') : (old ? old.name || '' : '');
    if (!name) { toast('Name is required', 'warn'); return; }
    const tests = await DB.all('tests');
    const boxes = Array.from(document.querySelectorAll('.pf_test'));
    const testIds = boxes.length ? boxes.filter(cb => cb.checked).map(cb => { const t = tests.find(x => String(x.id) === String(cb.value)); return t ? t.id : cb.value; })
      : (old ? (Array.isArray(old.testIds) ? old.testIds : Array.isArray(old.tests) ? old.tests : []) : []);
    if (!testIds.length) { toast('Tick at least one test for the profile', 'warn'); return; }
    // (tests too: the server's check that a test still in a profile isn't removed reads that list, 0030)
    const p = Object.assign({}, old || {}, { name, description: v('pf_description') != null ? v('pf_description') : (old ? old.description || '' : ''), testIds: testIds.slice(), tests: testIds.slice() }, { id: old ? old.id : uid('p') });
    if (old && JSON.stringify(p) === JSON.stringify(old)) { toast('Nothing changed'); recDone('profile', { id: p.id }, 'profiles'); return; }
    await DB.put('profiles', p);
    await DB.audit(old?'UPDATE':'CREATE', 'profile', p.id, old, p);
    toast(old ? 'Profile updated' : 'Profile added', 'ok');
    recDone('profile', { id: p.id }, 'profiles');
  };

  window.limsDeleteTestProfile = async function(id) {
    if (limsOwnerOnly('remove a test profile')) return;
    const p = await DB.get('profiles', id);
    if (!p) { render(); return; }
    if (!confirm('Remove the profile ' + (p.name || '') + '? The samples registered with it keep their tests.')) return;
    await DB.del('profiles', p.id);
    await DB.audit('DELETE', 'profile', p.id, p, null);
    toast('Profile removed', 'ok');
    render();
  };

  // The profile has arrived: who this is (a LIMS user made before it has no name, or no id of its own) and what the account may do.
  document.addEventListener('hg:profile:loaded', async function () {
    try { if (S.currentUser && (S.currentUser.id === 'self' || S.currentUser.name === 'Me')) await SEED.ensureCurrentUser(true); } catch (_) {}
    window.limsRerender();
  });

  /* ---------- Public: open ---------- */
  window.limsOpen = async function() {
    if (!S.db) await DB.open();
    await SEED.run();
    if (!S.currentUser) await SEED.ensureCurrentUser(true);   // (whoever is signed in: never a person picked from Personnel)
    S.view = 'hub'; S.stack = []; S.params = {}; listsClear();
    navigated = true;
    render(0);
  };

  // Opt-in: load the standard SANS 241 test catalogue (button in the Tests view).
  window.limsLoadCatalogue = async function() {
    if (limsOwnerOnly('load the standard tests')) return;
    const added = await SEED.loadCatalogue();
    toast(added ? (added === 1 ? 'Added 1 standard SANS 241 test or profile.' : 'Added ' + added + ' standard SANS 241 tests and profiles.') + ' The ones you had are as they were.' : 'You have all the standard tests already: they are as you left them.', 'ok', 6000);
    render();
  };
  // This session has the server's copy now: the standard tests' update can run (an owner's phone, once)
  document.addEventListener('hg:lims:synced', function () { if (S.db) SEED.run().catch(() => {}); });
  // The list of changes the server refused changed (H4): the hub's banner, Admin and the list itself show it
  document.addEventListener('hg:sync:setaside', function () { if (S.view === 'hub' || S.view === 'admin' || S.view === 'setaside') window.limsRerender(); });

})();
