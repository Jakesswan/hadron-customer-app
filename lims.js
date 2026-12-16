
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

  const DB = {
    open() {
      return new Promise((res, rej) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onerror = () => rej(req.error);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          STORES.forEach(s => {
            if (!db.objectStoreNames.contains(s)) {
              db.createObjectStore(s, { keyPath: 'id' });
            }
          });
        };
        req.onsuccess = () => { S.db = req.result; res(req.result); };
      });
    },
    tx(store, mode='readonly') { return S.db.transaction(store, mode).objectStore(store); },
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
          sb.from('audit_log').select('id, entity_table, entity_id, action, payload, created_at').eq('organisation_id', org).order('created_at', { ascending: false }).limit(limit),
          new Promise((r) => setTimeout(() => r(null), 4000))
        ]);
        if (res && !res.error && Array.isArray(res.data)) cloud = res.data;
      } catch (_) {}
    }
    if (!cloud) return { rows: local, cloud: false };
    const rows = cloud.map((c) => {
      const p = (c.payload && typeof c.payload === 'object') ? c.payload : {};
      return { id: c.id, ts: p.at || c.created_at, user: p.by || '', action: c.action, entity: p.entity || c.entity_table, entityId: c.entity_id, before: p.before, after: p.after };
    });
    const have = new Set(rows.map((r) => String(r.id)));
    let waiting = new Set();
    try { waiting = window.HG_DB._pendingKeys ? window.HG_DB._pendingKeys() : waiting; } catch (_) {}
    local.forEach((a) => { if (!have.has(String(a.id))) rows.push(Object.assign({}, a, { unsent: waiting.has('audit_log:' + a.id) })); });
    return { rows: rows.sort(newest).slice(0, limit), cloud: true };
  }
  // What changed, in a few words: a result's old and new value, a status, a reason.
  function auditDetail(a) {
    const b = (a.before && typeof a.before === 'object') ? a.before : {}, n = (a.after && typeof a.after === 'object') ? a.after : {};
    const val = (o) => o.value == null ? '' : resText(o) + (o.unit ? ' ' + o.unit : '');
    const out = [];
    if (a.entity === 'result' && (val(b) || val(n)) && val(b) !== val(n)) out.push((val(b) || 'new') + ' → ' + (val(n) || '—'));
    if (b.status && n.status && b.status !== n.status) out.push(b.status + ' → ' + n.status);
    if (n.reason) out.push(String(n.reason));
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
  const nowISO = () => new Date().toISOString();
  const fmtDate = (iso) => { if(!iso) return '—'; const d=new Date(iso); return isNaN(d) ? '—' : d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }); };   // (the month in letters: 12/11 is read both ways)
  // A reagent's date imported from Excel before v170 can be the spreadsheet's serial day number (45567 = 2024-10-02):
  // read as that date (not 1/1/1970, not "Expired"; the form showed it empty and saved it empty).
  const dateOf = (v) => { const n = typeof v === 'number' ? v : (typeof v === 'string' && /^\d{5}(\.\d+)?$/.test(v) ? +v : NaN); return (isFinite(n) && n > 20000 && n < 2958466) ? new Date(Math.round((n - 25569) * 86400000)).toISOString().slice(0, 10) : v; };
  window.limsDateOf = dateOf;   // the QR Builder's reagent label (qr-app.js)
  const fmtDT = (iso) => { if(!iso) return '—'; const d=new Date(iso); return isNaN(d) ? '—' : fmtDate(iso) + ', ' + d.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' }); };
  const daysBetween = (a,b) => Math.round((new Date(b)-new Date(a))/86400000);
  const daysFromNow = (iso) => daysBetween(new Date(), iso);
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
  // "0 – 10", "≤ 5", "≥ 0.2", or "—" without a limit. pdf: the PDF's font has no ≤ and ≥.
  function specText(min, max, pdf) {
    min = limNum(min); max = limNum(max);
    if (min != null && max != null) return min + ' – ' + max;
    if (max != null) return (pdf ? 'max ' : '≤ ') + max;
    if (min != null) return (pdf ? 'min ' : '≥ ') + min;
    return '—';
  }
  // A result as it is written: "0.004", "<0.001", ">2000".
  const resText = (r) => (!r || r.value == null || r.value === '') ? '' : (r.qualifier === '<' || r.qualifier === '>' ? r.qualifier : '') + r.value;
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
    return { q, n };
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
  const snapOf = (t) => ({ testCode: t.code || '', testName: t.name || t.code || '', method: t.method || '', methodVer: t.methodVer || '', unit: t.unit || '',
    specMin: limNum(t.specMin), specMax: limNum(t.specMax), sansClass: sansOf(t.id, t.sans241), micro: isMicro(t), accredited: !!t.accredited });
  function resInfo(r, t) {
    if (hasSnap(r)) return { code: r.testCode || r.testId, name: r.testName || r.testId, method: r.method || '', unit: r.unit || '', min: limNum(r.specMin), max: limNum(r.specMax), sans: sansOf(r.testId, r.sansClass), micro: !!r.micro,
      acc: 'accredited' in r ? !!r.accredited : null };
    const c = t ? snapOf(t) : {};
    const same = !r || !r.unit || !c.unit || r.unit === c.unit;
    return { code: c.testCode || (r && r.testId) || '', name: c.testName || (r && (r.testName || r.testId)) || '', method: c.method || (r && r.method) || '', unit: (r && r.unit) || c.unit || '',
      min: same && c.specMin != null ? c.specMin : null, max: same && c.specMax != null ? c.specMax : null, sans: same ? (c.sansClass || null) : null, micro: !!c.micro, acc: null };
  }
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
    return (i.min != null || i.max != null) ? chip('Not judged', 'warn') : '—';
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
    const w = (worksheets || []).filter(x => x && x.test === r.testId && Array.isArray(x.samples) && x.samples.includes(r.sampleId))
      .sort((a, b) => (Date.parse(b.opened) || 0) - (Date.parse(a.opened) || 0))[0];
    const qc = (w && Array.isArray(w.qc) ? w.qc : []).filter(q => q && typeof q === 'object');
    const failed = qc.filter(q => q.status === 'fail'), open = qc.filter(q => q.status !== 'pass' && q.status !== 'fail');
    const types = (list) => [...new Set(list.map(q => q.type || 'QC'))].join(', ');
    if (failed.length) return { failed: true, code: w.code || w.id, what: types(failed) };
    if (open.length) return { failed: false, code: w.code || w.id, what: types(open) };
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

  function breadcrumb(path) {
    // path: array of {label, view, params}
    const items = path.map((p,i) => {
      if (i === path.length-1) return `<span class="current">${esc(p.label)}</span>`;
      return `<a href="#" onclick="event.preventDefault();limsGo('${escJs(p.view)}',${esc(JSON.stringify(p.params||{}))})">${esc(p.label)}</a><span class="sep">›</span>`;
    });
    return `<div class="lims-breadcrumb">${items.join('')}</div>`;
  }

  /* ---------- Router ---------- */
  // Tiny localiser for chrome — falls back to English when t() unavailable
  const tt = (k, en) => { if (typeof window.t !== 'function') return en; const v = window.t(k); return (v && v !== k) ? v : en; };

  // Exposed for the cloud-sync layer (lims-sync.js).
  window.HG_LIMS_DB    = DB;
  window.HG_LIMS_STORES = STORES;

  // Is someone working in this view? A form, something here with focus, or a field that differs from how it was drawn.
  function limsInUse(root) {
    if (/-form$|-new$/.test(S.view)) return true;
    const a = document.activeElement;
    if (a && a !== root && root.contains(a)) return true;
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
  window.limsGo = function(view, params) {
    const box = limsBox();
    S.stack.push({ view: S.view, params: S.params, y: box ? box.scrollTop : 0 });
    S.view = view;
    S.params = params || {};
    render(0);
  };
  window.limsBack = function() {
    if (S.view === 'hub') {
      // Leave LIMS entirely
      if (typeof closeWindow === 'function') closeWindow('lims');
      return;
    }
    if (S.stack.length) {
      const prev = S.stack.pop();
      S.view = prev.view;
      S.params = prev.params;
      render(prev.y || 0);
    } else {
      S.view = 'hub'; S.params = {}; render(0);
    }
  };

  // Bump this when the test catalogue / profile bundles change so existing
  // devices pick up the new reference data without wiping their samples,
  // clients, results or audit trail.
  const CATALOGUE_VERSION = 4; // v3 = + Food & Beverage microbiology panel (faecal coliforms, enterococci, TPC 22°C, Pseudomonas, yeasts & moulds, C. perfringens, Legionella, Salmonella)
                               // v4 = of those, only faecal coliforms keep a SANS 241 class (the others aren't SANS 241 determinands: NOT_SANS241)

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
    { id:'t-thm',    code:'THM',    name:'Total Trihalomethanes',        method:'APHA 6232-B (GC-ECD)',  methodVer:'v1.0', unit:'µg/L',       lod:1,    loq:5,    range:'0–500',    tat:5, specMin:0, specMax:100,   category:'Disinfectant',     accredited:false, sans241:'Chronic health' },

    // ── Macro-determinands (Inorganic chemistry) ────────────────────────
    { id:'t-no3',    code:'NO3',    name:'Nitrate (as N)',               method:'APHA 4500-NO3 B',       methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–100',    tat:2, specMin:0, specMax:11,    category:'Inorganic',        accredited:true,  sans241:'Acute health' },
    { id:'t-no2',    code:'NO2',    name:'Nitrite (as N)',               method:'APHA 4500-NO2 B',       methodVer:'v1.0', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–50',     tat:2, specMin:0, specMax:0.9,   category:'Inorganic',        accredited:true,  sans241:'Acute health' },
    { id:'t-nh4',    code:'NH4',    name:'Ammonia (as N)',               method:'APHA 4500-NH3',         methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–100',    tat:2, specMin:0, specMax:1.5,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-so4',    code:'SO4',    name:'Sulfate',                      method:'APHA 4500-SO4 E',       methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:5,    range:'0–2000',   tat:2, specMin:0, specMax:250,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-cl',     code:'CL',     name:'Chloride',                     method:'APHA 4500-Cl B',        methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:5,    range:'0–10000',  tat:1, specMin:0, specMax:300,   category:'Inorganic',        accredited:true,  sans241:'Aesthetic' },
    { id:'t-f',      code:'F',      name:'Fluoride',                     method:'APHA 4500-F C',         methodVer:'v1.0', unit:'mg/L',       lod:0.05, loq:0.1,  range:'0–10',     tat:2, specMin:0, specMax:1.5,   category:'Inorganic',        accredited:true,  sans241:'Chronic health' },
    { id:'t-cn',     code:'CN',     name:'Cyanide (Total)',              method:'APHA 4500-CN E',        methodVer:'v1.0', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–5',      tat:3, specMin:0, specMax:0.07,  category:'Inorganic',        accredited:false, sans241:'Acute health' },
    { id:'t-hard',   code:'HARD',   name:'Total Hardness (as CaCO₃)',    method:'APHA 2340-C',           methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:2,    range:'0–1000',   tat:2, specMin:0, specMax:500,   category:'Inorganic',        accredited:true,  sans241:'Operational' },
    { id:'t-alk',    code:'ALK',    name:'Total Alkalinity (as CaCO₃)',  method:'APHA 2320-B',           methodVer:'v1.0', unit:'mg/L',       lod:1,    loq:2,    range:'0–1000',   tat:1, specMin:0, specMax:500,   category:'Inorganic',        accredited:true,  sans241:'Operational' },

    // ── Trace Metals (ICP-OES / ICP-MS) ─────────────────────────────────
    { id:'t-al',     code:'AL',     name:'Aluminium',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.3,   category:'Metals',           accredited:true,  sans241:'Operational' },
    { id:'t-sb',     code:'SB',     name:'Antimony',                     method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.02,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-as',     code:'AS',     name:'Arsenic',                      method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.01,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-ba',     code:'BA',     name:'Barium',                       method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–10',     tat:5, specMin:0, specMax:0.7,   category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-b',      code:'B',      name:'Boron',                        method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–10',     tat:3, specMin:0, specMax:2.4,   category:'Metals',           accredited:false, sans241:'Chronic health' },
    { id:'t-cd',     code:'CD',     name:'Cadmium',                      method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.0005,loq:0.001,range:'0–1',     tat:5, specMin:0, specMax:0.003, category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-ca',     code:'CA',     name:'Calcium',                      method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–500',    tat:3, specMin:0, specMax:150,   category:'Metals',           accredited:true,  sans241:'Operational' },
    { id:'t-cr',     code:'CR',     name:'Chromium (Total)',             method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.05,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-cu',     code:'CU',     name:'Copper',                       method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:2.0,   category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-fe',     code:'FE',     name:'Iron (Total)',                 method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.01, loq:0.05, range:'0–50',     tat:3, specMin:0, specMax:0.3,   category:'Metals',           accredited:true,  sans241:'Aesthetic' },
    { id:'t-pb',     code:'PB',     name:'Lead',                         method:'ICP-MS (EPA 200.8)',    methodVer:'v1.0', unit:'mg/L',       lod:0.001,loq:0.005,range:'0–1',      tat:5, specMin:0, specMax:0.01,  category:'Metals',           accredited:true,  sans241:'Chronic health' },
    { id:'t-mg',     code:'MG',     name:'Magnesium',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.5,  loq:1,    range:'0–500',    tat:3, specMin:0, specMax:70,    category:'Metals',           accredited:true,  sans241:'Operational' },
    { id:'t-mn',     code:'MN',     name:'Manganese',                    method:'ICP-OES (EPA 200.7)',   methodVer:'v2.3', unit:'mg/L',       lod:0.005,loq:0.01, range:'0–10',     tat:3, specMin:0, specMax:0.4,   category:'Metals',           accredited:true,  sans241:'Aesthetic' },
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
    { id:'p-sans241-disinf',    name:'SANS 241 — Disinfectants / By-products',tests:['t-fcl','t-mchla','t-thm'] },
    { id:'p-sans241-macro',     name:'SANS 241 — Macro-determinands',         tests:['t-nh4','t-no3','t-no2','t-cl','t-so4','t-f','t-cn','t-hard','t-alk'] },
    { id:'p-sans241-metals',    name:'SANS 241 — Trace Metals (full)',        tests:['t-al','t-sb','t-as','t-ba','t-b','t-cd','t-ca','t-cr','t-cu','t-fe','t-pb','t-mg','t-mn','t-hg','t-ni','t-na','t-se','t-u','t-v','t-zn'] },
    { id:'p-sans241-organic',   name:'SANS 241 — Organic determinands',       tests:['t-toc','t-phen','t-mcyst'] },
    { id:'p-sans241-operational',name:'SANS 241 — Operational Monitoring',    tests:['t-ph','t-cond','t-turb','t-fcl','t-ec','t-colif'] },
    { id:'p-sans241-full',      name:'SANS 241 — FULL Compliance Suite',      tests:['t-ec','t-colif','t-hpc','t-somph','t-ph','t-cond','t-tds','t-turb','t-colour','t-fcl','t-mchla','t-thm','t-nh4','t-no3','t-no2','t-cl','t-so4','t-f','t-cn','t-hard','t-alk','t-al','t-sb','t-as','t-cd','t-cr','t-cu','t-fe','t-pb','t-mn','t-hg','t-ni','t-na','t-se','t-u','t-zn','t-toc'] },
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
      if (cv && (cv.value || 1) < CATALOGUE_VERSION && limsCanSignOff()) {   // (an owner's: it rewrites tests that are on the server)
        // From v3 only the SANS 241 classes changed: just those, so the lab's own changes to its standard tests stay
        if ((cv.value || 1) >= 3) await SEED.dropWrongSansClasses(); else await SEED.refreshCatalogue();
        await DB.put('settings', { id:'catalogueVersion', value:CATALOGUE_VERSION, ts: nowISO() });
        await DB.audit('CATALOGUE_REFRESH', 'system', 'tests+profiles', { from: cv.value }, { to: CATALOGUE_VERSION });
      }
      await SEED.purgeLegacyDemo();
      await SEED.ensureCurrentUser();
    },

    // Opt-in: load the standard SANS 241 test catalogue + profiles (button-triggered).
    async loadCatalogue() {
      await SEED.refreshCatalogue();
      await DB.put('settings', { id:'catalogueVersion', value:CATALOGUE_VERSION, ts: nowISO() });
      await DB.audit('CATALOGUE_LOAD', 'system', 'tests+profiles', null, { count: _SANS241_TESTS.length });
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
      // Drop existing rows in tests + profiles, then re-add from the source of
      // truth — re-running run() with a flag would double-seed, so instead we
      // pull the canonical arrays out of the closure via a marker constant.
      // Easiest: clear, then re-run the seed which will skip because seeded:true
      // is already there. So we manually duplicate the catalogue arrays here.
      const tests = SEED._tests();
      const profiles = SEED._profiles();
      // Overwrite the standard set in place. Nothing is deleted: a delete is now a mark the whole
      // organisation sees (migration 0019), and this used to wipe the lab's own tests and profiles too.
      for (const t of tests) await DB.put('tests', t);
      for (const p of profiles) await DB.put('profiles', p);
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
    new MutationObserver(function () { wrapTables(shell); }).observe(shell, { childList: true, subtree: true });
  })();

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
    if (!background) return;
    wrapTables(shell);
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
    const box = shell.parentElement || shell;   // what scrolls: the window's content, not the shell
    const view = S.view;
    const direct = /-form$|-new$/.test(view);   // a form's code reaches its fields by id as it is drawn
    if (background && direct) return;   // (a form opened while this waited: never over it)
    const seq = ++drawSeq;
    const root = direct ? shell : document.createElement('div');
    const title = document.getElementById('limsWinTitle');
    const mod = MODULES.find(m => m.key === S.view);
    title.textContent = mod ? ('LIMS · ' + mod.label) : 'LIMS';

    try {
      switch (S.view) {
        case 'hub':         return await renderHub(root);
        case 'dashboard':   return await renderDashboard(root);
        case 'samples':     return await renderSamples(root);
        case 'sample':      return await renderSampleDetail(root);
        case 'sample-new':  return await renderSampleForm(root);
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
        case 'inventory':       return await renderInventory(root);
        case 'inventory-form':  return await renderInventoryForm(root);
        case 'qc':              return await renderQC(root);
        case 'qc-chart':        return await renderQCChart(root);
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
        default: S.view = 'hub'; return await draw(at, background);
      }
    } catch (err) {
      root.innerHTML = `<div class="lims-empty">❌ ${esc(err.message)}</div>`;
      console.error(err);
    } finally {
      if (direct) painted = null;
      else if (view === S.view && seq === drawSeq) paint(shell, root, box, background);   // (moved on, or timed out and overtaken: the newer draw shows)
      if (!background && at != null) box.scrollTop = at;
    }
  }

  /* ---------- HUB ---------- */
  async function renderHub(root) {
    const [samples, results, instruments, ncs] = await Promise.all([DB.all('samples'), DB.all('results'), DB.all('instruments'), DB.all('ncs')]);
    const active = samples.filter(s => ['received','in-progress','under-review'].includes(s.status)).length;
    const pending = results.filter(r => r.status === 'pending-review').length;
    const overdueCals = instruments.filter(i => new Date(i.nextCal) < new Date()).length;
    const openNCs = ncs.filter(n => n.status === 'open').length;

    root.innerHTML = `
      <div class="lims-hub-header">
        <div class="lims-hub-welcome">
          <div class="lims-hub-hello">${esc(tt('lims.welcome','Welcome back'))}, ${esc((S.currentUser&&S.currentUser.name)||'Analyst')} 👋</div>
          <div class="lims-hub-sub">${esc(limsLab().hubLine)}</div>
        </div>
        <div class="lims-hub-clock" id="limsClock">${new Date().toLocaleString()}</div>
      </div>

      <div class="lims-kpis">
        <div class="lims-kpi" onclick="limsGo('samples',{filter:'active'})"><div class="v">${active}</div><div class="l">${esc(tt('lims.activeSamples','Active samples'))}</div></div>
        <div class="lims-kpi" onclick="limsGo('results',{filter:'pending-review'})"><div class="v">${pending}</div><div class="l">${esc(tt('lims.pendingReview','Pending review'))}</div></div>
        <div class="lims-kpi" onclick="limsGo('instruments',{filter:'cal-due'})"><div class="v">${overdueCals}</div><div class="l">${esc(tt('lims.calOverdue','Cal overdue/due'))}</div></div>
        <div class="lims-kpi" onclick="limsGo('qc')"><div class="v">${openNCs}</div><div class="l">${esc(tt('lims.openNCs','Open NCs / CAPAs'))}</div></div>
      </div>

      <div class="lims-apps">
        ${MODULES.map(m => `
          <div class="lims-app" style="--g:${m.g};--c:${m.g.split(',')[1].trim().split(' ')[0]}" onclick="limsGo('${escJs(m.key)}')">
            <div class="ribbon"></div>
            <div class="appicon">${m.icon}</div>
            <div class="appname">${esc(tt('lims.'+m.key, m.label))}</div>
            <div class="appsub">${esc(m.sub)}</div>
          </div>
        `).join('')}
      </div>
    `;
    // live clock
    if (window._limsClockTimer) clearInterval(window._limsClockTimer);
    window._limsClockTimer = setInterval(()=>{ const el=document.getElementById('limsClock'); if(el) el.textContent=new Date().toLocaleString(); },1000);
  }

  /* ---------- DASHBOARD ---------- */
  async function renderDashboard(root) {
    const [samples, results, instruments, inventory, ncs, tests] = await Promise.all([
      DB.all('samples'), DB.all('results'), DB.all('instruments'), DB.all('inventory'), DB.all('ncs'), DB.all('tests')
    ]);
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));

    const now = new Date();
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

    const calDue14 = instruments.filter(i => { const d = daysBetween(now, i.nextCal); return d <= 14 && d >= 0; });
    const calOverdue = instruments.filter(i => daysBetween(now, i.nextCal) < 0);
    const invExpSoon = inventory.filter(i => { const d = daysBetween(now, dateOf(i.expiry)); return d <= 30 && d >= 0; });
    const invExpired = inventory.filter(i => daysBetween(now, dateOf(i.expiry)) < 0);
    const invLow = inventory.filter(i => i.qty < i.min);
    const ncsOpen = ncs.filter(n => n.status === 'open');
    const failFlags = results.filter(r => r.status !== 'rejected' && flagOf(r, testMap[r.testId]) === 'fail').length;

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Dashboard',view:'dashboard'}])}
      <div class="lims-kpis">
        <div class="lims-kpi"><div class="v">${active.length}</div><div class="l">Active samples</div></div>
        <div class="lims-kpi"><div class="v">${todayReceived}</div><div class="l">Received today</div></div>
        <div class="lims-kpi"><div class="v">${authorised}</div><div class="l">Authorised / Released</div></div>
        <div class="lims-kpi"><div class="v">${avgTat}</div><div class="l">Avg TAT (released)</div></div>
        <div class="lims-kpi"><div class="v" style="color:#e53935;">${calOverdue.length}</div><div class="l">Cal overdue</div></div>
        <div class="lims-kpi"><div class="v" style="color:var(--warn-ink,#9A6400);">${calDue14.length}</div><div class="l">Cal due ≤14d</div></div>
        <div class="lims-kpi"><div class="v" style="color:#e53935;">${invExpired.length}</div><div class="l">Reagents expired</div></div>
        <div class="lims-kpi"><div class="v" style="color:var(--warn-ink,#9A6400);">${invExpSoon.length}</div><div class="l">Expire ≤30d</div></div>
        <div class="lims-kpi"><div class="v">${invLow.length}</div><div class="l">Low stock</div></div>
        <div class="lims-kpi"><div class="v">${ncsOpen.length}</div><div class="l">Open NCs</div></div>
        <div class="lims-kpi"><div class="v">${failFlags}</div><div class="l">Out-of-spec results</div></div>
      </div>

      <div class="lims-dashgrid">
        <div class="lims-dashcard">
          <div class="lims-section-title">Sample Workflow Board</div>
          <div class="lims-kanban">
            ${['received','in-progress','under-review','authorised','released'].map(st => `
              <div class="lims-kcol">
                <div class="lims-kcol-head">${st.replace('-',' ')} <span>(${samples.filter(s=>s.status===st).length})</span></div>
                ${samples.filter(s=>s.status===st).slice(0,5).map(s => `
                  <div class="lims-kcard" onclick="limsGo('sample',{id:'${escJs(s.id)}'})">
                    <div class="kcard-title">${esc(s.barcode)}</div>
                    <div class="kcard-sub">${esc(s.description)}</div>
                    <div class="kcard-meta">${chip(s.priority,'neutral')} · ${esc(s.tests.length)} tests</div>
                  </div>
                `).join('') || '<div class="kcard-empty">—</div>'}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lims-dashcard">
          <div class="lims-section-title">Alerts</div>
          <ul class="lims-alerts">
            ${calOverdue.map(i => `<li class="alert-fail">⚠️ <strong>Cal overdue:</strong> ${esc(i.name)} (by ${Math.abs(daysBetween(now,i.nextCal))}d) <a href="#" onclick="event.preventDefault();limsGo('instrument',{id:'${escJs(i.id)}'})">open</a></li>`).join('')}
            ${calDue14.map(i => `<li class="alert-warn">🔔 <strong>Cal due ${daysBetween(now,i.nextCal)}d:</strong> ${esc(i.name)} <a href="#" onclick="event.preventDefault();limsGo('instrument',{id:'${escJs(i.id)}'})">open</a></li>`).join('')}
            ${invExpired.map(it => `<li class="alert-fail">🛑 <strong>Reagent expired:</strong> ${esc(it.name)} (lot ${esc(it.lot)}) <a href="#" onclick="event.preventDefault();limsGo('inventory')">open</a></li>`).join('')}
            ${invExpSoon.map(it => `<li class="alert-warn">⏳ <strong>Expiring in ${daysBetween(now,dateOf(it.expiry))}d:</strong> ${esc(it.name)} (lot ${esc(it.lot)})</li>`).join('')}
            ${ncsOpen.map(n => `<li class="alert-warn">📌 <strong>Open NC:</strong> ${esc(n.type)} — ${esc(n.ref)}</li>`).join('')}
            ${(calOverdue.length+calDue14.length+invExpired.length+invExpSoon.length+ncsOpen.length===0) ? '<li class="alert-ok">✅ All clear — no active alerts.</li>':''}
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

    const byStatus = (st) => list.filter(s=>s.status===st);
    const view = S.params.view || 'kanban';

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Samples',view:'samples'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Samples <span class="lims-count">${list.length}</span></h2>
        <div style="flex:1"></div>
        <div class="lims-viewtoggle">
          <button class="lims-btn ${view==='kanban'?'primary':''}" onclick="limsGo('samples',{view:'kanban',filter:'${escJs(filter||'')}'})">⊞ Kanban</button>
          <button class="lims-btn ${view==='list'?'primary':''}" onclick="limsGo('samples',{view:'list',filter:'${escJs(filter||'')}'})">☰ List</button>
        </div>
        ${limsCanAddResult() ? `<button class="lims-btn primary" onclick="limsGo('sample-new')">+ New sample</button>` : ''}
      </div>

      ${view === 'kanban' ? `
        <div class="lims-kanban">
          ${['received','in-progress','under-review','authorised','released','failed'].map(st => `
            <div class="lims-kcol">
              <div class="lims-kcol-head">${st.replace('-',' ')} <span>(${byStatus(st).length})</span></div>
              ${byStatus(st).map(s => `
                <div class="lims-kcard" onclick="limsGo('sample',{id:'${escJs(s.id)}'})">
                  <div class="kcard-title">${esc(s.barcode)} ${s.priority==='urgent'?'🔥':(s.priority==='high'?'⚡':'')}</div>
                  <div class="kcard-sub">${esc(s.description)}</div>
                  <div class="kcard-meta"><span style="color:#6b7684;">${esc(clientMap[s.clientId]||'—').slice(0,28)}</span></div>
                  <div class="kcard-meta">${esc(s.tests.length)} test${s.tests.length!==1?'s':''} · Received ${fmtDate(s.received)}</div>
                </div>
              `).join('') || '<div class="kcard-empty">No samples</div>'}
            </div>
          `).join('')}
        </div>
      ` : `
        <table class="lims-table">
          <thead><tr><th>Barcode</th><th>Client</th><th>Description</th><th>Matrix</th><th>Received</th><th>Tests</th><th>Priority</th><th>Status</th></tr></thead>
          <tbody>
            ${list.map(s => `
              <tr onclick="limsGo('sample',{id:'${escJs(s.id)}'})">
                <td><strong>${esc(s.barcode)}</strong></td>
                <td>${esc(clientMap[s.clientId]||'—')}</td>
                <td>${esc(s.description)}</td>
                <td>${esc(s.matrix)}</td>
                <td>${fmtDate(s.received)}</td>
                <td>${esc(s.tests.length)}</td>
                <td>${chip(s.priority, s.priority==='urgent'?'fail':(s.priority==='high'?'warn':'neutral'))}</td>
                <td>${chip(s.status, statusChipClass(s.status))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `}
    `;
  }

  function statusChipClass(st) {
    return { received:'received','in-progress':'in-progress','under-review':'review',authorised:'authorised',released:'released',failed:'failed',expired:'expired',ok:'ok',warn:'warn' }[st] || 'neutral';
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

    const testRows = s.tests.map(tid => {
      const t = testMap[tid];
      const r = currentResult(results, s.id, tid);
      const old = r || results.find(x=>x.testId===tid);   // only a rejected one
      const i = resInfo(old, t);
      const gone = !t ? ` <span style="color:var(--muted);font-size:12px;">(no longer in the catalogue)</span>${!old && limsCanSignOff() && !limsSampleClosed(s) ? ` <button class="lims-btn ghost" onclick="limsSampleDropTest('${escJs(s.id)}','${escJs(tid)}')">Remove</button>` : ''}` : '';
      const flagTxt = r ? flagChip(r, t) : chip('Pending','neutral');
      const statusTxt = r ? chip(r.status, r.status==='authorised'?'authorised':(r.status==='pending-review'?'review':'in-progress')) : (old ? chip('Rejected: enter again','fail') : chip('Awaiting','neutral'));
      return `<tr>
        <td><strong>${esc(i.code)}</strong> ${esc(i.name)}${gone}</td>
        <td>${esc(resText(r)||'—')} ${esc(i.unit)}</td>
        <td>${esc(specText(i.min, i.max))}</td>
        <td>${flagTxt}</td>
        <td>${statusTxt}</td>
        <td>${r?esc(userMap[r.analyst]||''):''}</td>
      </tr>`;
    }).join('');

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Samples',view:'samples'},{label:s.barcode,view:'sample',params:{id:s.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(s.barcode)}</h2>
        <span class="lims-badge-row">${chip(s.status,statusChipClass(s.status))} ${chip(s.priority, s.priority==='urgent'?'fail':'neutral')}</span>
        <div style="flex:1"></div>
        ${limsCanSignOff() ? `<button class="lims-btn" onclick="limsSampleAddCustody('${escJs(s.id)}')">+ Custody event</button>
        ${limsSampleClosed(s) ? `<button class="lims-btn" onclick="limsSampleReopen('${escJs(s.id)}')">↩ Reopen</button>` : ''}
        ${s.status !== 'released' ? `<button class="lims-btn" onclick="limsSampleAdvance('${escJs(s.id)}')">⏩ Advance status</button>` : ''}` : ''}
        <button class="lims-btn primary" onclick="limsSampleGenerateCOA('${escJs(s.id)}')">📄 Generate COA</button>
      </div>

      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">Sample details</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>Client</label><div>${esc(client?client.name:'—')}</div></div>
              <div class="lims-field"><label>Description</label><div>${esc(s.description)}</div></div>
              <div class="lims-field"><label>Matrix</label><div>${esc(s.matrix)}</div></div>
              <div class="lims-field"><label>Sampled at</label><div>${fmtDT(s.sampledAt)}</div></div>
              <div class="lims-field"><label>Sampled by</label><div>${esc(userMap[s.sampledBy]||'—')}</div></div>
              <div class="lims-field"><label>Received at lab</label><div>${fmtDT(s.received)}</div></div>
              <div class="lims-field"><label>Temperature on receipt</label><div>${s.temp!=null?esc(s.temp)+' °C':'—'}</div></div>
              <div class="lims-field"><label>Storage</label><div>${esc(s.storage||'—')}</div></div>
              <div class="lims-field lims-field-wide"><label>Notes</label><div>${esc(s.notes||'—')}</div></div>
            </div>
          </div>

          <div class="lims-card">
            <div class="lims-section-title">Tests requested (${esc(s.tests.length)})</div>
            <table class="lims-table compact">
              <thead><tr><th>Test</th><th>Result</th><th>Spec</th><th>Flag</th><th>Status</th><th>Analyst</th></tr></thead>
              <tbody>${testRows || '<tr><td colspan="6">No tests</td></tr>'}</tbody>
            </table>
            <div style="margin-top:10px;">
              <button class="lims-btn" onclick="limsSampleOpenResults('${escJs(s.id)}')">Open result entry →</button>
            </div>
          </div>
        </div>

        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">Chain of custody</div>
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
            <div class="lims-section-title">QR / Barcode</div>
            <div class="lims-sticker">
              <div class="sticker-barcode">${esc(s.barcode)}</div>
              <div class="sticker-qr-real">${realQR(s.id, 'sample', 140)}</div>
              <div class="sticker-client">${esc(client?client.name:'')}</div>
              <div class="sticker-desc">${esc(s.description).slice(0,40)}</div>
              <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:4px;">
                <button class="lims-btn" onclick="limsQrPrint('sample','${escJs(s.id)}','${escJs(s.barcode)}','${escJs(s.description)}')">🖨 Sticker</button>
                <button class="lims-btn ghost" onclick="limsQrBuilder('sample','${escJs(s.id)}')">⬛ QR Builder</button>
              </div>
              <div style="font-size:10px;color:#6b7684;margin-top:6px;word-break:break-all;">${esc(qrURL('sample', s.id))}</div>
            </div>
          </div>
        </div>
      </div>
    `;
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
    const safeLabel = String(label||'').replace(/[<>]/g,'');
    const safeSub = String(sublabel||'').replace(/[<>]/g,'');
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
</style></head><body>
<div class="sticker">
  <div class="qr">${qrSVG}</div>
  <div class="meta">
    <div class="lbl">${safeLabel}</div>
    <div class="sub">${safeSub}</div>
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

  window.limsSampleAdvance = async function(id) {
    if (!limsCanSignOff()) { toast('Only an owner can move a sample on', 'warn'); return; }
    if (limsJustMoved()) return;
    const s = await DB.get('samples', id);
    const flow = ['received','in-progress','under-review','authorised','released'];
    const i = flow.indexOf(s.status);
    if (i < 0 || i >= flow.length-1) { toast('Already at end of flow', 'warn'); return; }
    if (flow[i+1] === 'authorised' || flow[i+1] === 'released') {
      const { missing } = certCheck(s, await DB.all('results'), Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t])), await DB.all('worksheets'));
      if (missing.length) { toast('Not ' + flow[i+1] + ' yet. No authorised result for: ' + missingText(missing), 'warn', 9000); return; }
    }
    const before = { status: s.status };
    s.status = flow[i+1];
    const label = { 'in-progress':'Testing started', 'under-review':'Results submitted for review', 'authorised':'Authorised', 'released':'COA Released' }[s.status] || s.status;
    s.custody = s.custody || []; s.custody.push({ ts: nowISO(), event: label, by: S.currentUser.id });
    await DB.put('samples', s);
    await DB.audit('STATUS_CHANGE','sample',id,before,{status:s.status});
    toast('Advanced → ' + s.status);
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
    if (v === null) return null;
    if (!v.trim()) { toast('Give a reason first', 'warn'); return null; }
    return v.trim().slice(0, 300);
  }
  window.limsSampleReopen = async function(id) {
    if (limsOwnerOnly('reopen a sample')) return;
    if (limsJustMoved()) return;
    const s = await DB.get('samples', id);
    if (!limsSampleClosed(s)) { toast('This sample is still open', 'warn'); return; }
    const reason = limsAskReason('Reopen sample ' + (s.barcode || '') + '? A certificate already given out no longer stands. Reason:');
    if (!reason) return;
    await limsMoveSampleBack(s, reason);
    toast('Sample reopened');
    render();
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
    return 'HAD-' + localDay(d).slice(2).replace(/-/g, '') + '-' + out;
  }

  async function renderSampleForm(root) {
    const clients = await DB.all('clients');
    const profiles = await DB.all('profiles');
    const tests = await DB.all('tests');
    let users = (await DB.all('users')).filter(u => u.role === 'sampler' || u.role === 'analyst');
    if (!users.length) users = await DB.all('users');   // single-user tenant: include the signed-in admin
    const defaultBarcode = newSampleNo();

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Samples',view:'samples'},{label:'New',view:'sample-new'}])}
      <div class="lims-toolbar"><h2 class="lims-title">Login new sample</h2></div>
      <form class="lims-form" id="limsSampleForm" onsubmit="event.preventDefault();limsSampleSave();">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Barcode</label><input id="f_barcode" value="${esc(defaultBarcode)}" required></div>
          <div class="lims-field"><label>Client</label><select id="f_client">${clients.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}${c.source==='erp'?' (ERP)':''}</option>`).join('')}</select></div>
          <div class="lims-field lims-field-wide"><label>Description</label><input id="f_desc" placeholder="e.g. Reservoir outlet — Sample point 3" required></div>
          <div class="lims-field"><label>Matrix</label><select id="f_matrix"><option>Drinking Water</option><option>Groundwater</option><option>Surface Water</option><option>Waste Water</option><option>Process Water</option><option>Soil</option><option>Other</option></select></div>
          <div class="lims-field"><label>Priority</label><select id="f_pri"><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
          <div class="lims-field"><label>Sampled at</label><input type="datetime-local" id="f_samp" value="${localDT(new Date(Date.now()-86400000))}"></div>
          <div class="lims-field"><label>Sampled by</label><select id="f_sby">${users.map(u=>`<option value="${esc(u.id)}">${esc(u.name)}</option>`).join('')}</select></div>
          <div class="lims-field"><label>Received at</label><input type="datetime-local" id="f_rec" value="${localDT()}"></div>
          <div class="lims-field"><label>Temperature on receipt (°C)</label><input type="number" step="0.1" id="f_temp" value="6.0"></div>
          <div class="lims-field"><label>Storage</label><input id="f_store" value="+4°C Fridge B"></div>
          <div class="lims-field"><label>Profile</label><select id="f_prof" onchange="limsProfileChanged()"><option value="">— pick tests manually —</option>${profiles.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></div>
          <div class="lims-field lims-field-wide"><label>Notes</label><textarea id="f_notes" rows="2"></textarea></div>
        </div>

        <div class="lims-section-title">Tests</div>
        <div class="lims-checkgrid" id="f_tests">
          ${tests.map(t => `
            <label class="lims-check"><input type="checkbox" value="${esc(t.id)}"> <strong>${esc(t.code)}</strong> ${esc(t.name)} <span style="color:#888;">${esc(t.unit||'')}</span></label>
          `).join('')}
        </div>

        <div style="margin-top:20px;display:flex;gap:10px;">
          <button type="submit" class="lims-btn primary">✅ Login sample</button>
          <button type="button" class="lims-btn" onclick="limsBack()">Cancel</button>
        </div>
      </form>
    `;
    window._limsProfiles = profiles;
    if (window.hgMakeSearchable) window.hgMakeSearchable('f_client', { placeholder: 'Search clients…' });
  }

  window.limsProfileChanged = function() {
    const pid = document.getElementById('f_prof').value;
    const p = (window._limsProfiles||[]).find(x=>x.id===pid);
    document.querySelectorAll('#f_tests input[type=checkbox]').forEach(cb => { cb.checked = false; });
    if (p) (p.testIds || p.tests || []).forEach(tid => { const cb = document.querySelector(`#f_tests input[value="${CSS.escape(tid)}"]`); if(cb) cb.checked = true; });
  };

  window.limsSampleSave = async function() {
    if (limsNoAdd()) return;
    const f = (id) => document.getElementById(id).value;
    const barcode = String(f('f_barcode') || '').trim();
    if (!barcode) { toast('Enter a barcode','warn'); return; }
    const sampledAt = new Date(f('f_samp')), received = new Date(f('f_rec'));   // (a datetime-local value is this phone's local time)
    if (isNaN(sampledAt)) { toast('Enter the date and time the sample was taken','warn'); return; }
    if (isNaN(received)) { toast('Enter the date and time the sample was received','warn'); return; }
    const temp = parseFloat(String(f('f_temp')).replace(',', '.'));   // (0 °C is a temperature)
    const sameCode = (await DB.all('samples')).find(x => String(x.barcode || '').trim().toLowerCase() === barcode.toLowerCase());
    if (sameCode) { toast('Barcode ' + barcode + ' is already used by another sample' + (sameCode.description ? ' (' + String(sameCode.description).slice(0, 40) + ')' : ''), 'warn', 6000); return; }
    const tests = [...document.querySelectorAll('#f_tests input[type=checkbox]:checked')].map(cb=>cb.value);
    if (!tests.length) { toast('Pick at least one test','warn'); return; }
    const s = {
      id: uid('s'),
      barcode,
      clientId: f('f_client'),
      description: f('f_desc'),
      matrix: f('f_matrix'),
      priority: f('f_pri'),
      sampledAt: sampledAt.toISOString(),
      sampledBy: f('f_sby'),
      received: received.toISOString(),
      temp: isFinite(temp) ? temp : null,
      storage: f('f_store'),
      profileId: f('f_prof')||null,
      tests,
      notes: f('f_notes'),
      status: 'received',
      custody: [
        { ts: sampledAt.toISOString(), event: 'Collected', by: f('f_sby') },
        { ts: received.toISOString(), event: 'Received at lab', by: S.currentUser.id },
        { ts: nowISO(), event: 'Booked in', by: S.currentUser.id }
      ]
    };
    await DB.put('samples', s);
    await DB.audit('CREATE','sample',s.id,null,s);
    toast('Sample ' + s.barcode + ' logged in');
    limsGo('sample', { id: s.id });
  };

  window.limsSampleGenerateCOA = async function(id) {
    limsGo('reports', { sampleId: id });
  };

  /* ---------- TESTS ---------- */
  async function renderTests(root) {
    const tests = await DB.all('tests');
    const cats = [...new Set(tests.map(t=>t.category))].sort();
    const own = limsCanSignOff();
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Tests',view:'tests'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Test Catalogue <span class="lims-count">${tests.length}</span></h2>
        ${tests.length===0&&own?`<button class="lims-btn" onclick="limsLoadCatalogue()">⬇ Load standard SANS 241 tests</button>`:''}
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('test-form',{})">➕ Add test</button>`:''}
      </div>
      ${cats.length ? cats.map(cat => `
        <div class="lims-card">
          <div class="lims-section-title">${esc(cat || 'Uncategorised')}</div>
          <table class="lims-table compact">
            <thead><tr><th>Code</th><th>Name</th><th>Method</th><th>Ver</th><th>Unit</th><th>LOD / LOQ</th><th>SANS 241 limit</th><th>Risk class</th><th>TAT</th><th>Accred.</th><th></th></tr></thead>
            <tbody>
              ${tests.filter(t=>t.category===cat).map(t => `
                <tr>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})"><strong>${esc(t.code)}</strong></td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.name)}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.method)}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.methodVer)}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.unit)}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.lod)} / ${esc(t.loq)}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(specText(t.specMin, t.specMax))}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.sans241||'—')}</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${esc(t.tat||'—')}d</td>
                  <td onclick="limsGo('test',{id:'${escJs(t.id)}'})">${limsLab().accredited ? (t.accredited?chip('SANAS','ok'):chip('Non-accred','warn')) : '—'}</td>
                  <td style="white-space:nowrap;">
                    ${own?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('test-form',{id:'${escJs(t.id)}'})">✏️</button>
                    <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteTest('${escJs(t.id)}')">🗑️</button>`:''}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      `).join('') : '<div class="lims-card"><div class="lims-empty">No tests yet — click <strong>Load standard SANS 241 tests</strong> to start from the standard catalogue, or ➕ Add test to create your own.</div></div>'}
    `;
  }

  async function renderTestDetail(root) {
    const t = await DB.get('tests', S.params.id);
    if (!t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const results = (await DB.all('results')).filter(r=>r.testId===t.id);
    const recent = results.slice(-20).reverse();
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Tests',view:'tests'},{label:t.code,view:'test',params:{id:t.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(t.code)} · ${esc(t.name)}</h2>
        ${limsLab().accredited ? (t.accredited?chip('SANAS T0492','ok'):chip('Non-accredited','warn')) : ''}
      </div>
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Method</label><div>${esc(t.method)}</div></div>
          <div class="lims-field"><label>Method version</label><div>${esc(t.methodVer)}</div></div>
          <div class="lims-field"><label>Category</label><div>${esc(t.category)}</div></div>
          <div class="lims-field"><label>Unit</label><div>${esc(t.unit)}</div></div>
          <div class="lims-field"><label>LOD</label><div>${esc(t.lod)}</div></div>
          <div class="lims-field"><label>LOQ</label><div>${esc(t.loq)}</div></div>
          <div class="lims-field"><label>Working range</label><div>${esc(t.range)}</div></div>
          <div class="lims-field"><label>Spec (SANS 241)</label><div>${(limNum(t.specMin)!=null||limNum(t.specMax)!=null)?esc(specText(t.specMin, t.specMax)+' '+(t.unit||'')):'—'}</div></div>
          <div class="lims-field"><label>TAT</label><div>${esc(t.tat)} day(s)</div></div>
          <div class="lims-field"><label>SANS 241 risk class</label><div>${esc(t.sans241||'—')}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Recent results (${recent.length})</div>
        <table class="lims-table compact">
          <thead><tr><th>When</th><th>Sample</th><th>Value</th><th>Flag</th><th>Status</th></tr></thead>
          <tbody>${recent.map(r=>`<tr><td>${fmtDate(r.entered)}</td><td>${esc(r.sampleId)}</td><td>${esc(resText(r))} ${esc(r.unit)}</td><td>${flagChip(r, t)}</td><td>${chip(r.status, r.status==='authorised'?'authorised':'review')}</td></tr>`).join('') || '<tr><td colspan="5">No results yet</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- WORKSHEETS ---------- */
  async function renderWorksheets(root) {
    const ws = await DB.all('worksheets');
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t.name]));
    const byName = tests.slice().sort((a,b)=>String(a.name||'').localeCompare(String(b.name||'')));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Worksheets',view:'worksheets'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Worksheets <span class="lims-count">${ws.length}</span></h2>
        <div style="flex:1"></div>
        ${!limsCanAddResult() ? '' : tests.length ? `
        <select id="limsWsTest" class="lims-search" aria-label="Test for the new worksheet" style="max-width:260px;">
          <option value="">— choose a test —</option>
          ${byName.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}${t.code?' ('+esc(t.code)+')':''}</option>`).join('')}
        </select>
        <button class="lims-btn primary" onclick="limsWorksheetNew()">+ New worksheet</button>` : `<span style="color:var(--muted);font-size:13px;">Add a test to the catalogue first (Tests).</span>`}
      </div>
      <table class="lims-table">
        <thead><tr><th>Code</th><th>Test</th><th>Opened</th><th>Closed</th><th>Samples</th><th>QC</th><th>Status</th></tr></thead>
        <tbody>${ws.map(w => {
          const qcpass = w.qc.filter(q=>q.status==='pass').length; const qctot = w.qc.length;
          return `<tr onclick="limsGo('worksheet',{id:'${escJs(w.id)}'})">
            <td><strong>${esc(w.code)}</strong></td>
            <td>${esc(testMap[w.test]||w.testName||w.test)}</td>
            <td>${fmtDate(w.opened)}</td>
            <td>${w.closed?fmtDate(w.closed):'—'}</td>
            <td>${esc(w.samples.length)}</td>
            <td>${chip(qcpass+'/'+qctot+' pass', qcpass===qctot?'ok':'warn')}</td>
            <td>${chip(w.status, w.status==='closed'?'authorised':'in-progress')}</td>
          </tr>`;
        }).join('')}</tbody>
      </table>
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
    // (an operator can't change a worksheet afterwards: the samples waiting go on now)
    const waiting = await limsWaitingFor(t.id);
    const take = waiting.length > 0 && confirm((waiting.length === 1 ? 'One sample is' : waiting.length + ' samples are') + ' waiting for ' + t.name + '. Put ' + (waiting.length === 1 ? 'it' : 'them') + ' on this worksheet?');
    const w = {
      id: uid('ws'),
      code: 'WS-' + localDay().slice(2).replace(/-/g,'') + '-' + Math.floor(Math.random()*900+100),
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
    const edit = w.status === 'open' && limsCanSignOff();
    const waiting = edit ? await limsWaitingFor(w.test) : [];

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Worksheets',view:'worksheets'},{label:w.code,view:'worksheet',params:{id:w.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(w.code)}</h2>
        ${chip(w.status, w.status==='closed'?'authorised':'in-progress')}
        <div style="flex:1"></div>
        ${edit?`<button class="lims-btn primary" onclick="limsWorksheetClose('${escJs(w.id)}')">Close worksheet</button>`:''}
      </div>

      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">Header</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>Test</label><div>${esc(testMap[w.test]?testMap[w.test].name:(w.testName||w.test))}</div></div>
              <div class="lims-field"><label>Method</label><div>${esc(testMap[w.test]?testMap[w.test].method:'—')}</div></div>
              <div class="lims-field"><label>Analyst</label><div>${esc(userMap[w.analyst]||w.analyst)}</div></div>
              <div class="lims-field"><label>Opened</label><div>${fmtDT(w.opened)}</div></div>
              <div class="lims-field"><label>Closed</label><div>${w.closed?fmtDT(w.closed):'—'}</div></div>
              <div class="lims-field"><label>Samples on plate</label><div>${esc(w.samples.length)}</div></div>
            </div>
          </div>

          <div class="lims-card">
            <div class="lims-section-title">Samples</div>
            <table class="lims-table compact">
              <thead><tr><th>Position</th><th>Barcode</th><th>Description</th><th>Client</th>${edit?'<th></th>':''}</tr></thead>
              <tbody>${w.samples.map((sid,i) => {
                const s = sampleMap[sid]; if(!s) return '';
                return `<tr><td>${i+1}</td><td><strong>${esc(s.barcode)}</strong></td><td>${esc(s.description)}</td><td>${esc(clientMap[s.clientId]||s.clientId||'—')}</td>${edit?`<td><button class="lims-btn ghost" onclick="limsWorksheetSample('${escJs(w.id)}','${escJs(sid)}',false)">Remove</button></td>`:''}</tr>`;
              }).join('') || `<tr><td colspan="5">No samples on this worksheet yet</td></tr>`}</tbody>
            </table>
            ${edit ? (waiting.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <select id="limsWsSample" class="lims-search" aria-label="Sample to add" style="max-width:320px;">${waiting.map(s=>`<option value="${esc(s.id)}">${esc(s.barcode)} · ${esc(String(s.description||'').slice(0,40))}</option>`).join('')}</select>
              <button class="lims-btn" onclick="limsWorksheetSample('${escJs(w.id)}',document.getElementById('limsWsSample').value,true)">+ Add sample</button>
            </div>` : `<p style="color:var(--muted);font-size:13px;margin:10px 0 0;">No other open samples are waiting for this test.</p>`) : ''}
          </div>
        </div>

        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">QC inserts</div>
            <table class="lims-table compact"${edit?' style="min-width:0;"':''}>
              <thead><tr><th>Type</th><th>Expected</th>${edit?'<th>Found</th><th></th>':'<th>Actual</th><th>Status</th>'}</tr></thead>
              <tbody>${w.qc.map((q,i)=>`<tr><td>${esc(q.type)}</td><td>${esc(q.expected||q.rpd||q.recovery||'')}</td>${edit?`
                <td><input id="limsQcA-${esc(qcKey(q,i))}" class="lims-search" aria-label="Value found for QC ${i+1} (${esc(q.type)})" style="display:block;width:100%;min-width:92px;" placeholder="Value" value="${esc(q.actual!=null?q.actual:'')}"><select id="limsQcS-${esc(qcKey(q,i))}" class="lims-search" aria-label="Outcome of QC ${i+1} (${esc(q.type)})" style="display:block;width:100%;min-width:92px;margin-top:6px;padding-left:8px;padding-right:2px;">${['pending','pass','fail'].map(v=>`<option value="${v}"${(q.status||'pending')===v?' selected':''}>${v}</option>`).join('')}</select></td>
                <td style="padding-left:0;padding-right:0;"><button class="lims-btn ghost" aria-label="Remove QC ${i+1}" title="Remove" onclick="limsWorksheetQc('${escJs(w.id)}','remove','${escJs(qcKey(q,i))}')">✕</button></td>`
                :`<td>${esc(q.actual!=null?q.actual:'')}</td><td>${chip(q.status, q.status==='pass'?'ok':(q.status==='fail'?'fail':'warn'))}</td>`}</tr>`).join('') || '<tr><td colspan="4">No QC on this worksheet</td></tr>'}</tbody>
            </table>
            ${edit?`${w.qc.length?`<button class="lims-btn primary" style="margin-top:10px;" onclick="limsWorksheetQc('${escJs(w.id)}','save')">Save QC results</button>`:''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
              <select id="limsQcType" class="lims-search" aria-label="Type of QC to add" style="width:auto;min-width:0;">${LIMS_QC_TYPES.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('')}</select>
              <input id="limsQcExpected" class="lims-search" aria-label="Expected value or limit" placeholder="Expected, e.g. 5.0 ± 0.3" style="flex:1;min-width:120px;">
              <button class="lims-btn" onclick="limsWorksheetQc('${escJs(w.id)}','add')">+ Add QC</button>
            </div>`:''}
          </div>
        </div>
      </div>
    `;
  }

  window.limsWorksheetSample = async function(id, sampleId, add) {
    if (limsOwnerOnly('change a worksheet')) return;
    const w = await DB.get('worksheets', id);
    if (!w || w.status !== 'open' || !sampleId) return;
    const before = { samples: w.samples || [] };
    w.samples = before.samples.filter(x => x !== sampleId);
    if (add) w.samples.push(sampleId);
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',id,before,{samples:w.samples});
    render();
  };

  const LIMS_QC_TYPES = [['blank','Blank'],['duplicate','Duplicate'],['crm','CRM / check standard'],['spike','Spike']];
  // A QC row's key on the screen: its id. A row from before v192 has none until the worksheet is next saved (which gives it one):
  // its place in the list stands in until then.
  const qcKey = (q, i) => (q && q.id != null && q.id !== '') ? String(q.id) : 'n' + i;
  // The QC list with what is typed on the screen, each value matched to its row by the row's key: a row removed or added on another
  // phone meanwhile mustn't move a value onto another row. Null: the screen doesn't show the list as it is saved, and said why.
  function limsQcTyped(w) {
    const rows = (w.qc || []).map(q => Object.assign({}, q)), keys = rows.map(qcKey);
    const shown = [...document.querySelectorAll('[id^="limsQcA-"]')].map(e => String(e.id).slice(8));
    if (keys.some(k => !document.getElementById('limsQcA-' + k)) || shown.some(k => keys.indexOf(k) < 0)) {
      toast('This worksheet was changed on another device. Check the QC list and try again', 'warn'); render(); return null;
    }
    for (let i = 0; i < rows.length; i++) {
      const q = rows[i], typed = document.getElementById('limsQcA-' + keys[i]).value.trim(), status = document.getElementById('limsQcS-' + keys[i]).value;
      const was = q.actual != null ? String(q.actual) : '';
      if (!typed && status !== 'pending') { toast('Enter the value found for the ' + q.type + ' before you mark it ' + status, 'warn'); return null; }
      if (typed === was && status === (q.status || 'pending')) continue;
      q.actual = typed || null; q.status = status; q.by = S.currentUser.id; q.at = nowISO();
    }
    return rows;
  }

  window.limsWorksheetQc = async function(id, action, i) {
    if (limsOwnerOnly('record QC results')) return;
    const w = await DB.get('worksheets', id);
    if (!w || w.status !== 'open') return;
    const before = { qc: w.qc || [] }, rows = limsQcTyped(w);
    if (!rows) return;
    if (action === 'add') {
      const expected = document.getElementById('limsQcExpected').value.trim();
      if (!expected) { toast('Enter the expected value or limit for this QC', 'warn'); return; }
      rows.push({ id: uid('qc'), type: document.getElementById('limsQcType').value, expected: expected, actual: null, status: 'pending' });
    }
    if (action === 'remove') {   // (i: the row's key, qcKey)
      const at = rows.findIndex((q, j) => qcKey(q, j) === String(i)), q = rows[at];
      if (!q || !confirm('Remove the ' + q.type + ' from this worksheet?' + (q.actual != null ? ' Its value (' + q.actual + ') stays in the audit trail.' : ''))) return;
      rows.splice(at, 1);
    }
    if (JSON.stringify(rows) === JSON.stringify(before.qc)) { toast('Nothing to save: the QC results have not changed'); return; }
    rows.forEach(q => { if (q.id == null || q.id === '') q.id = uid('qc'); });   // (found by its id from now on)
    w.qc = rows;
    await DB.put('worksheets', w);
    await DB.audit('UPDATE','worksheet',id,before,{qc:rows});
    toast(action === 'add' ? 'QC added' : action === 'remove' ? 'QC removed' : 'QC results saved');
    render();
  };

  window.limsWorksheetClose = async function(id) {
    if (limsOwnerOnly('close a worksheet')) return;
    const w = await DB.get('worksheets', id);
    if (!w || !(w.samples || []).length) { toast('This worksheet is empty: put samples on it before you close it', 'warn'); return; }
    const oldQc = w.qc || [], qc = limsQcTyped(w);
    if (!qc) return;
    const open = qc.filter(q => q.status !== 'pass' && q.status !== 'fail').length, failed = qc.filter(q => q.status === 'fail').length;
    if (open) { toast((open === 1 ? 'One QC result is' : open + ' QC results are') + ' still pending: enter the value and pass or fail before you close the worksheet', 'warn'); return; }
    if (failed && !confirm((failed === 1 ? 'One QC check' : failed + ' QC checks') + ' failed on this worksheet. Its results may not be valid, so they can’t be authorised: test the samples again on a new worksheet. Close it anyway?')) return;
    if (!qc.length && !confirm('There is no QC on this worksheet. Close it anyway?')) return;
    qc.forEach(q => { if (q.id == null || q.id === '') q.id = uid('qc'); });
    w.qc = qc;
    w.status = 'closed'; w.closed = nowISO();
    await DB.put('worksheets', w);
    await DB.audit('CLOSE','worksheet',id,{qc:oldQc},{closed:w.closed,qc:qc});
    toast('Worksheet closed');
    render();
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
    const owner = limsCanSignOff(), canAdd = limsCanAddResult();

    let list = results.slice();
    const f = S.params.filter;
    if (f === 'pending-review') list = list.filter(r => r.status === 'pending-review');
    else if (f === 'entered') list = list.filter(r => r.status === 'entered');
    else if (S.params.sampleId) list = list.filter(r => r.sampleId === S.params.sampleId);

    // sample-restricted entry view
    let entryForSample = null;
    if (S.params.sampleId) {
      entryForSample = sampleMap[S.params.sampleId];
    }

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Results',view:'results'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${entryForSample?(canAdd&&(owner||!limsSampleClosed(entryForSample))?'Results entry — ':'Results — ')+esc(entryForSample.barcode):'Results'} <span class="lims-count">${list.length}</span></h2>
        <div style="flex:1"></div>
        <button class="lims-btn ${!f?'primary':''}" onclick="limsGo('results')">All</button>
        <button class="lims-btn ${f==='entered'?'primary':''}" onclick="limsGo('results',{filter:'entered'})">Entered</button>
        <button class="lims-btn ${f==='pending-review'?'primary':''}" onclick="limsGo('results',{filter:'pending-review'})">Pending review</button>
      </div>

      ${entryForSample ? renderResultsEntryForm(entryForSample, list, testMap) : ''}

      <table class="lims-table">
        <thead><tr><th>Sample</th><th>Test</th><th>Value</th><th>Flag</th><th>Status</th><th>Analyst</th><th>Reviewer</th><th>Authoriser</th><th>Actions</th></tr></thead>
        <tbody>${list.map(r => {
          const sp = sampleMap[r.sampleId]; const t = testMap[r.testId];
          const statCls = r.status==='authorised'?'authorised':(r.status==='pending-review'?'review':(r.status==='rejected'?'fail':'in-progress'));
          const said = r.status==='rejected' ? r.rejectReason : r.reopenReason;
          const self = r.selfAuthorised || r.selfReviewed;
          return `<tr>
            <td><a href="#" onclick="event.preventDefault();limsGo('sample',{id:'${escJs(r.sampleId)}'})"><strong>${esc(sp?sp.barcode:r.sampleId)}</strong></a></td>
            <td title="${esc(resInfo(r, t).name)}">${esc(resInfo(r, t).code)}</td>
            <td>${esc(resText(r))} ${esc(r.unit)}</td>
            <td>${flagChip(r, t)}</td>
            <td>${chip(r.status, statCls)}${said?`<div style="color:var(--muted);font-size:11px;">${r.status==='rejected'?'':'Reopened: '}${esc(said)}</div>`:''}${self?`<div style="color:var(--muted);font-size:11px;">${r.selfAuthorised?'Authorised':'Reviewed'} by the analyst</div>`:''}</td>
            <td>${esc(userMap[r.analyst]||'')}</td>
            <td>${esc(userMap[r.reviewer]||'—')}</td>
            <td>${esc(userMap[r.authoriser]||'—')}</td>
            <td>
              ${owner && r.status==='entered'?`<button class="lims-btn" onclick="limsResultSubmit('${escJs(r.id)}')">Submit</button>`:''}
              ${owner && r.status==='pending-review'?`<button class="lims-btn" onclick="limsResultReview('${escJs(r.id)}',true)">✓ Review</button>`:''}
              ${owner && r.status==='reviewed'?`<button class="lims-btn primary" onclick="limsResultAuthorise('${escJs(r.id)}')">🔒 Authorise</button>`:''}
              ${owner && ['reviewed','authorised'].includes(r.status)?`<button class="lims-btn ghost" onclick="limsResultReopen('${escJs(r.id)}')">↩ Reopen</button>`:''}
              ${owner && ['pending-review','reviewed','authorised'].includes(r.status)?`<button class="lims-btn ghost" onclick="limsResultReject('${escJs(r.id)}')">✕ Reject</button>`:''}
              ${!owner && ['entered','pending-review','reviewed'].includes(r.status)?`<span style="color:var(--muted);font-size:12px;white-space:nowrap;">Waiting for an owner</span>`:''}
            </td>
          </tr>`;
        }).join('')}</tbody>
      </table>
    `;
  }

  // An operator doesn't add to a sample that is finished: a certificate may already stand on it.
  const limsSampleClosed = (s) => !!s && (s.status === 'authorised' || s.status === 'released');
  const LIMS_SAMPLE_CLOSED = 'This sample is finished. Only an owner can add to it.';
  const LIMS_ROLE_LOADING = 'Still checking your account…';

  function renderResultsEntryForm(sample, existingResults, testMap) {

    const owner = limsCanSignOff(), canAdd = limsCanAddResult(), closed = limsSampleClosed(sample);
    const note = owner ? '' : !canAdd ? (limsAppRole() ? 'Your account can view results, not enter them.' : LIMS_ROLE_LOADING)
      : closed ? LIMS_SAMPLE_CLOSED : 'A saved result goes to an owner for review. Only an owner can change it after that.';
    return `
      <div class="lims-card">
        <div class="lims-section-title">${owner?'Enter / update results':(canAdd&&!closed?'Enter results':'Results')}</div>
        ${note?`<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">${note}</p>`:''}
        ${canAdd&&(owner||!closed)?`<p style="color:var(--muted);font-size:13px;margin:0 0 10px;">Nothing found? Choose &lt; and enter the reporting limit (or type &lt;0.001). Too many to count? Choose &gt; and enter the most the method can count (or type &gt;2000).${owner?' An authorised result is changed by reopening it in the list below.':''}</p>`:''}
        <table class="lims-table compact">
          <thead><tr><th>Test</th><th>Value</th><th>Unit</th><th>Spec</th><th>Instrument</th><th>Action</th></tr></thead>
          <tbody>${sample.tests.map(tid => {
            const t = testMap[tid], r = currentResult(existingResults, sample.id, tid);
            if (!t && !r) return `<tr><td colspan="6">${esc(tid)} <span style="color:var(--muted);font-size:12px;">(no longer in the catalogue: it can't be entered)</span></td></tr>`;
            const i = t ? resInfo(null, t) : resInfo(r, t);   // (a new value is judged by the catalogue as it is now)
            const open = owner || (canAdd && !r && !closed);   // (an operator adds a result once, to a sample still open: after that it is the owner's)
            const locked = !open || (r && r.status==='authorised');
            return `<tr data-tid="${esc(tid)}">
              <td><strong>${esc(i.code)}</strong> ${esc(i.name)}</td>
              <td style="white-space:nowrap;"><select class="res-q" aria-label="Exactly, less than, or more than" style="width:auto;" ${locked?'disabled':''}><option value="">=</option><option value="<"${r&&r.qualifier==='<'?' selected':''}>&lt;</option><option value=">"${r&&r.qualifier==='>'?' selected':''}>&gt;</option></select> <input class="res-val" type="text" inputmode="decimal" autocomplete="off" aria-label="Value for ${esc(i.name)}" value="${r&&r.value!=null?esc(r.value):''}" style="width:110px;" ${locked?'disabled':''}></td>
              <td>${esc(i.unit)}</td>
              <td>${esc(specText(i.min, i.max))}</td>
              <td><input class="res-inst" value="${r?esc(r.instrumentId||''):''}" placeholder="instrument id" style="width:120px;" ${open?'':'disabled'}></td>
              <td>${open?`<button class="lims-btn primary" onclick="limsResultSave('${escJs(sample.id)}','${escJs(tid)}', this)" ${r&&r.status==='authorised'?'disabled':''}>${r?'Update':'Save'}</button>`:(r?'<span style="color:var(--muted);font-size:12px;">Saved</span>':'')}</td>
            </tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    `;
  }

  window.limsResultSave = async function(sampleId, testId, btn) {
    if (!limsCanAddResult()) { toast(limsAppRole() ? 'Your account can view results, not enter them' : LIMS_ROLE_LOADING, 'warn'); return; }
    const owner = limsCanSignOff();
    const row = btn.closest('tr');
    const pick = row.querySelector('.res-q');
    const typed = parseResult(row.querySelector('.res-val').value, pick && pick.value);
    if (typed.error) { toast(typed.error, 'warn', 5000); return; }
    const val = typed.n, q = typed.q;
    const inst = row.querySelector('.res-inst').value || null;
    const test = await DB.get('tests', testId);
    let r = currentResult(await DB.all('results'), sampleId, testId);
    if (r && !owner) { toast('Only an owner can change a saved result', 'warn'); return; }
    if (r && r.status === 'authorised') { toast('This result is authorised. Reopen it (with a reason) to change it.', 'warn', 5000); return; }
    const s = await DB.get('samples', sampleId);
    if (!s) { toast('Sample not found', 'warn'); return; }
    if (!owner && limsSampleClosed(s)) { toast(LIMS_SAMPLE_CLOSED, 'warn'); return; }
    if (!test && !r) { toast('This test is no longer in the catalogue, so a result can’t be judged or saved', 'warn', 5000); return; }
    // What it is tested and judged by goes on the result (a test deleted meanwhile: what the result has)
    const i = resInfo(r, test);
    const snap = test ? snapOf(test) : Object.assign({ testCode: i.code, testName: i.name, method: i.method, unit: i.unit, specMin: i.min, specMax: i.max, sansClass: i.sans, micro: i.micro }, i.acc == null ? {} : { accredited: i.acc });
    if (val < 0 && startsAtZero(test, snap)) { toast('A reading below 0 can’t be reported for ' + (snap.testName || 'this test') + ', which starts at 0. If nothing was found, choose < and enter the reporting limit.', 'warn', 7000); return; }
    const flag = judge(q, val, snap.specMin, snap.specMax, snap.micro);
    let before = null;
    if (!r) {
      if (await limsServerHasResult(sampleId, testId)) {
        toast('Another phone has already saved a result for this test, so this one wasn’t saved. This phone now shows that result: change it there if it needs changing.', 'warn', 8000);
        render(); return;
      }
      r = Object.assign({ id: uid('r'), sampleId, testId, value: val, qualifier: q, analyst: S.currentUser.id, reviewer:null, authoriser:null, entered: nowISO(), reviewed:null, authorised:null, status: owner?'entered':'pending-review', instrumentId: inst, flag }, snap);   // (an operator can't Submit it afterwards: 0010)
    } else {
      // (what the test is classed as, or whether it is accredited, doesn't make the same value a new one)
      const same = resText(r) === resText({ value: val, qualifier: q }) && (r.instrumentId || null) === inst && Object.keys(snap).every(k => k === 'accredited' || k === 'sansClass' || r[k] === snap[k]);
      if (same) { toast('Nothing changed'); return; }
      before = { value: r.value, qualifier: r.qualifier || '', unit: r.unit, flag: r.flag, status: r.status, analyst: r.analyst, reviewer: r.reviewer || null };
      // (entered: newer than the copy it changes, laterThan; everything else on it, reopened too, stays)
      Object.assign(r, snap, { value: val, qualifier: q, instrumentId: inst, flag, entered: laterThan(r.entered), analyst: S.currentUser.id });
      clearSignOff(r); r.status = 'entered';   // whoever reviewed it saw another value
    }
    // If sample is 'received', advance to in-progress (an owner's: the server refuses an operator's change to a sample). Before the
    // result: a sample still queued goes to the back of the queue when it is written again, and sample_results.sample_id references it.
    if (owner && s.status === 'received') { s.status = 'in-progress'; s.custody = s.custody || []; s.custody.push({ts:nowISO(),event:'Testing started',by:S.currentUser.id}); await DB.put('samples',s); }
    await DB.put('results', r);
    await DB.audit('SAVE','result',r.id,before,{sampleId,testId,test:r.testName,value:val,qualifier:q,unit:r.unit,flag,status:r.status});
    render();
    const limited = r.specMin != null || r.specMax != null;
    const said = flag==='fail' ? '⚠ Out-of-spec' : flag==='ok' ? '✓ In spec' : !limited ? 'no limit to judge it by'
      : '⚠ not judged: "' + resText(r) + '" can’t be held against the limit ' + specText(r.specMin, r.specMax);
    // An operator's result goes to an owner from the server: "sent for review" once the server has it (a few seconds at most), else
    // it is saved here and goes when it can.
    let sent = false;
    if (!owner) {
      const away = window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.whenSent === 'function' ? window.HG_LIMS_SYNC.whenSent('results', r.id) : null;
      if (away) sent = await Promise.race([away, new Promise(res => setTimeout(() => res(false), 5000))]);
    }
    const unsent = navigator.onLine === false || !!window.__hgOfflineSession;   // (it waits in the queue)
    toast('Result saved · ' + said + (owner ? '' : sent ? ' · sent for review' : unsent ? ' · goes for review once you’re online' : ' · goes for review once it reaches the server'), flag==='ok'||!limited?'info':'warn', flag==='none'&&limited?7000:3000);
  };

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
    ['reviewerName','authoriserName','authoriserSig','selfReviewed','selfAuthorised'].forEach(k => { delete r[k]; });
  }
  const LIMS_MOVED_ON = 'This result has changed since. Check it again.';
  // The app role of everyone in the company (asked of the server, kept for five minutes); {} when it can't be asked.
  let teamRoles = null, teamAt = 0;
  async function limsTeamRoles() {
    if (teamRoles && Date.now() - teamAt < 300000) return teamRoles;
    try {
      const org = window.HG_PROFILE && window.HG_PROFILE.organisation_id, api = window.HG_DB && window.HG_DB.profiles;
      if (org && api && navigator.onLine !== false && !window.__hgOfflineSession) {
        const list = await Promise.race([api.list({ organisation_id: org }), new Promise(r => setTimeout(() => r(null), 4000))]);
        if (Array.isArray(list) && list.length) { teamRoles = Object.fromEntries(list.map(p => [p.id, p.role])); teamAt = Date.now(); return teamRoles; }
      }
    } catch (_) {}
    return teamRoles || {};
  }
  // May the current user sign off this result (word: review / authorise)? Somebody else's: yes. Their own: only when nobody else
  // can, and the result then says so. The current user is whoever is signed in on this phone (ensureCurrentUser: nobody can sign as
  // another person), so somebody else = another account that is an owner, active under Personnel with such a role. A person kept
  // under Personnel without an account can't sign in, so can't sign off either. An account whose app role can't be asked now (every
  // account is a LIMS admin) doesn't lock the lab out: the question says it.  false, 'other' or 'self'
  async function limsSignOffAs(r, roles, word) {
    if (!r.analyst || r.analyst !== S.currentUser.id) return 'other';
    const team = await limsTeamRoles(), known = Object.keys(team).length > 0;
    const account = (u) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(u.id));
    const others = (await DB.all('users')).filter(u => u && u.id !== r.analyst && u.active !== false && roles.includes(u.role) && account(u));
    const able = others.filter(u => team[u.id] === 'admin' || team[u.id] === 'customer_admin');
    if (able.length) { toast('You entered this result yourself: ' + able.slice(0, 3).map(u => u.name).join(' or ') + ' must ' + word + ' it', 'warn', 6000); return false; }
    const unsure = !known && others.length > 0;
    return confirm('You entered this result yourself. ' + (unsure ? 'If someone else in your lab can ' + word + ' it, let them.' : 'Nobody else in this lab can ' + word + ' it.') + '\n\n' + word.charAt(0).toUpperCase() + word.slice(1) + ' it yourself? The result will say so.') ? 'self' : false;
  }

  window.limsResultSubmit = async function(id) {
    if (!limsCanSignOff()) { toast('Only an owner can send a saved result for review', 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!r || r.status !== 'entered') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    r.status = 'pending-review'; await DB.put('results', r);
    await DB.audit('SUBMIT','result',id,{status:'entered'},{status:'pending-review'});
    toast('Submitted for review'); render();
  };
  window.limsResultReview = async function(id, approve) {
    if (!limsCanSignOff()) { toast('Only an owner can review a result', 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!S.currentUser || (S.currentUser.role !== 'reviewer' && S.currentUser.role !== 'authoriser' && S.currentUser.role !== 'admin')) { toast('Reviewer role required','warn'); return; }
    if (!r || r.status !== 'pending-review') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    const as = await limsSignOffAs(r, ['reviewer','authoriser','admin'], 'review');
    if (!as) return;
    r.status = 'reviewed'; r.reviewer = S.currentUser.id; r.reviewerName = S.currentUser.name; r.reviewed = nowISO();
    if (as === 'self') r.selfReviewed = true;
    await DB.put('results', r);
    await DB.audit('REVIEW','result',id,{status:'pending-review'},{status:'reviewed',reviewer:S.currentUser.id,value:r.value,qualifier:r.qualifier||'',unit:r.unit,self:as==='self'});
    toast('Reviewed'); render();
  };
  window.limsResultAuthorise = async function(id) {
    if (!limsCanSignOff()) { toast('Only an owner can authorise a result', 'warn'); return; }
    if (limsJustMoved()) return;
    const r = await DB.get('results', id);
    if (!S.currentUser || (S.currentUser.role !== 'authoriser' && S.currentUser.role !== 'admin')) { toast('Authoriser role required','warn'); return; }
    if (!r || r.status !== 'reviewed') { toast(LIMS_MOVED_ON, 'warn'); render(); return; }
    // A result whose worksheet QC failed may not be valid, and one whose QC isn't done yet can't be told: neither is authorised
    const worksheets = await DB.all('worksheets'), qc = qcProblem(r, worksheets);
    if (qc) {
      toast(qc.failed ? 'QC failed on worksheet ' + qc.code + ' (' + qc.what + '), so this result can’t be authorised: it may not be valid. Reject it and test the sample again on a new worksheet.'
        : 'The QC on worksheet ' + qc.code + ' isn’t finished (' + qc.what + ' still pending). Enter the QC results on the worksheet, then authorise this result.', 'warn', 9000);
      return;
    }
    const as = await limsSignOffAs(r, ['authoriser','admin'], 'authorise');
    if (!as) return;
    r.status = 'authorised'; r.authoriser = S.currentUser.id; r.authorised = nowISO();
    r.authoriserName = S.currentUser.name; r.authoriserSig = S.currentUser.signature || '';   // (as signed: the certificate prints it)
    if (as === 'self') r.selfAuthorised = true;
    await DB.put('results', r);
    await DB.audit('AUTHORISE','result',id,{status:'reviewed'},{status:'authorised',authoriser:S.currentUser.id,value:r.value,qualifier:r.qualifier||'',unit:r.unit,self:as==='self'});
    // If all results for sample are authorised, bump sample to authorised
    const s = await DB.get('samples', r.sampleId);
    const testMap = Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t]));
    if (s && !limsSampleClosed(s) && !certCheck(s, await DB.all('results'), testMap, worksheets).missing.length) {
      const before = { status: s.status };
      s.status = 'authorised';
      s.custody = s.custody || []; s.custody.push({ts:nowISO(),event:'Authorised',by:S.currentUser.id});
      await DB.put('samples', s);
      await DB.audit('STATUS_CHANGE','sample',s.id,before,{status:s.status});
    }
    toast('Authorised 🔒'); render();
  };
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
    const before = { value: r.value, qualifier: r.qualifier || '', unit: r.unit, status: r.status, analyst: r.analyst, reviewer: r.reviewer || null, authoriser: r.authoriser || null, authorised: r.authorised || null };
    const at = laterThan(r.reopened);   // (newer than its last reopen, whatever this phone's clock says)
    clearSignOff(r);
    r.status = to; r.reopened = at; r.reopenedBy = S.currentUser.id; r.reopenReason = reason;
    if (to === 'rejected') { r.rejected = at; r.rejectedBy = S.currentUser.id; r.rejectReason = reason; }
    await DB.put('results', r);
    await DB.audit(action,'result',id,before,{value:r.value,qualifier:r.qualifier||'',unit:r.unit,status:to,reason});
    if (s) await limsMoveSampleBack(s, name + (to === 'rejected' ? ' rejected: ' : ' reopened: ') + reason);
    toast(to === 'rejected' ? 'Result rejected: enter it again' : 'Result reopened');
    render();
  }
  window.limsResultReopen = (id) => limsUndoResult(id, ['reviewed','authorised'], 'entered', 'REOPEN', 'Reopen');
  window.limsResultReject = (id) => limsUndoResult(id, ['pending-review','reviewed','authorised'], 'rejected', 'REJECT', 'Reject');

  /* ---------- INSTRUMENTS ---------- */
  async function renderInstruments(root) {
    const list = await DB.all('instruments');
    const now = new Date();
    const sorted = list.slice().sort((a,b)=>new Date(a.nextCal||0)-new Date(b.nextCal||0));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Instruments',view:'instruments'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Instruments <span class="lims-count">${list.length}</span></h2>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('instrument-form',{})">➕ Add instrument</button>`:''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Instrument</th><th>Model</th><th>Serial</th><th>Location</th><th>Cal interval</th><th>Last cal</th><th>Next cal</th><th>Status</th><th></th></tr></thead>
        <tbody>${sorted.length ? sorted.map(i => {
          const d = i.nextCal ? daysBetween(now, i.nextCal) : null;
          const calChip = d == null ? chip('No date','warn') : (d < 0 ? chip(Math.abs(d)+'d overdue','fail') : (d <= 14 ? chip(d+'d left','warn') : chip(d+'d left','ok')));
          return `<tr>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})"><strong>${esc(i.name)}</strong></td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${esc(i.model)}</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${esc(i.serial)}</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${esc(i.location)}</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${esc(i.calIntDays||'—')}d</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${fmtDate(i.lastCal)}</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${fmtDate(i.nextCal)} ${calChip}</td>
            <td onclick="limsGo('instrument',{id:'${escJs(i.id)}'})">${chip(i.status, i.status==='active'?'ok':'warn')}</td>
            <td style="white-space:nowrap;">
              ${limsCanSignOff()?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('instrument-form',{id:'${escJs(i.id)}'})">✏️</button>
              <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteInstrument('${escJs(i.id)}')">🗑️</button>`:''}
            </td>
          </tr>`;
        }).join('') : '<tr><td colspan="9" class="lims-empty">No instruments yet — click ➕ Add instrument to register one.</td></tr>'}</tbody>
      </table>
    `;
  }

  async function renderInstrumentDetail(root) {
    const i = await DB.get('instruments', S.params.id);
    if (!i) { root.innerHTML = `<div class="lims-empty">Instrument not found</div>`; return; }
    const tests = await DB.all('tests');
    const cals = (await DB.all('calibrations')).filter(c=>c.instrumentId===i.id).sort((a,b)=>new Date(b.at||b.date)-new Date(a.at||a.date));
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t.name]));
    const d = daysBetween(new Date(), i.nextCal);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Instruments',view:'instruments'},{label:i.name,view:'instrument',params:{id:i.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(i.name)}</h2>
        ${chip(i.status, i.status==='active'?'ok':'warn')} ${cals[0]&&cals[0].result==='fail'?chip('Last calibration failed','fail'):''}
        <div style="flex:1"></div>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsInstCalibrate('${escJs(i.id)}')">🧰 Log calibration</button>`:''}
      </div>
      <div class="lims-detail-grid">
        <div class="lims-detail-main">
          <div class="lims-card">
            <div class="lims-section-title">Details</div>
            <div class="lims-fieldgrid">
              <div class="lims-field"><label>Model</label><div>${esc(i.model)}</div></div>
              <div class="lims-field"><label>Serial</label><div>${esc(i.serial)}</div></div>
              <div class="lims-field"><label>Location</label><div>${esc(i.location)}</div></div>
              <div class="lims-field"><label>Calibration interval</label><div>${esc(i.calIntDays)} days</div></div>
              <div class="lims-field"><label>Last calibration</label><div>${fmtDate(i.lastCal)}</div></div>
              <div class="lims-field"><label>Next due</label><div>${fmtDate(i.nextCal)} · <strong style="color:${d<0?'#e53935':(d<14?'#c59d2b':'#2a9d3f')};">${d<0?Math.abs(d)+'d overdue':d+'d left'}</strong></div></div>
              <div class="lims-field lims-field-wide"><label>Tests performed on this instrument</label><div>${i.tests.length?i.tests.map(t=>chip(testMap[t]||t,'neutral')).join(' '):'—'}</div></div>
            </div>
          </div>
          <div class="lims-card">
            <div class="lims-section-title">Calibration history</div>
            <table class="lims-table compact">
              <thead><tr><th>Date</th><th>Type</th><th>Performed by</th><th>Result</th><th>Notes</th></tr></thead>
              <tbody>${cals.map(c=>`<tr><td>${fmtDate(c.date)}</td><td>${esc(c.type)}</td><td>${esc(userMap[c.performedBy]||'—')}</td><td>${chip(c.result,c.result==='pass'?'ok':'fail')}</td><td>${esc(c.notes||'')}</td></tr>`).join('') || '<tr><td colspan="5">No records yet</td></tr>'}</tbody>
            </table>
          </div>
        </div>
        <div class="lims-detail-side">
          <div class="lims-card">
            <div class="lims-section-title">QR / Asset tag</div>
            <div class="lims-sticker">
              <div class="sticker-barcode">${esc(i.serial)}</div>
              <div class="sticker-qr-real">${realQR(i.id, 'instrument', 140)}</div>
              <div class="sticker-client">${esc(i.name)}</div>
              <div class="sticker-desc">${esc(i.model)} · ${esc(i.location)}</div>
              <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:4px;">
                <button class="lims-btn" onclick="limsQrPrint('instrument','${escJs(i.id)}','${escJs(i.name)}','${escJs(i.model)} · SN ${escJs(i.serial)}')">🖨 Sticker</button>
                <button class="lims-btn ghost" onclick="limsQrBuilder('instrument','${escJs(i.id)}')">⬛ QR Builder</button>
              </div>
              <div style="font-size:10px;color:#6b7684;margin-top:6px;word-break:break-all;">${esc(qrURL('instrument', i.id))}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.limsInstCalibrate = async function(id) {
    if (limsNoAdd()) return;
    const i = await DB.get('instruments', id);
    if (!i) { toast('Instrument not found', 'warn'); return; }
    const said = prompt('Did the calibration pass? Type pass or fail:');
    if (said === null) return;
    const result = /^\s*(p|pass|passed)\s*$/i.test(said) ? 'pass' : /^\s*(f|fail|failed)\s*$/i.test(said) ? 'fail' : '';
    if (!result) { toast('Not logged: type pass or fail', 'warn'); return; }
    const notes = prompt('Calibration notes / standards used:');
    if (notes === null) return;
    const cal = { id: uid('cal'), instrumentId: id, date: localDay(), at: nowISO(), type:'Routine', performedBy: S.currentUser.id, result, notes, next: null };
    const nd = new Date(); nd.setDate(nd.getDate() + (Number(i.calIntDays) || 90));
    if (result === 'pass') cal.next = localDay(nd);
    const owner = limsCanSignOff();
    await DB.put('calibrations', cal);
    // A failed one doesn't move the due date; an operator's can't (the server refuses an operator's change to an instrument)
    if (result === 'pass' && owner) { i.lastCal = cal.date; i.nextCal = cal.next; await DB.put('instruments', i); }
    await DB.audit('CALIBRATE','instrument',id,null,cal);
    if (result === 'fail') toast('Failed calibration logged. The due date stays as it was' + (owner ? ': set the instrument to Paused if it is out of service.' : ': tell an owner, who can take it out of service.'), 'warn', 8000);
    else if (!owner) toast('Calibration logged. The due date on the instrument stays as it was: only an owner can move it (to ' + cal.next + ').', 'warn', 8000);
    else toast('Calibration logged — next due ' + cal.next);
    render();
  };

  /* ---------- INVENTORY ---------- */
  async function renderInventory(root) {
    const list = await DB.all('inventory');
    const now = new Date();
    const sorted = list.slice().sort((a,b)=>new Date(dateOf(a.expiry)||0)-new Date(dateOf(b.expiry)||0));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Inventory',view:'inventory'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Inventory <span class="lims-count">${list.length}</span></h2>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('inventory-form',{})">➕ Add reagent</button>`:''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Item</th><th>Lot</th><th>Supplier</th><th>Received</th><th>Expiry</th><th>Qty</th><th>Storage</th><th>Status</th><th></th></tr></thead>
        <tbody>${sorted.length ? sorted.map(it => {
          const exp = it.expiry ? daysBetween(now, dateOf(it.expiry)) : null;
          const statusC = exp == null ? chip('No date','warn') : (exp < 0 ? chip('Expired','fail') : (exp <= 30 ? chip('Expires '+exp+'d','warn') : chip('OK','ok')));
          const lowC = (it.qty != null && it.min != null && it.qty < it.min) ? chip('Low stock','warn') : '';
          const safeName = it.name == null ? '' : String(it.name);   // raw: the sticker button passes it through escJs
          const safeLot = it.lot == null ? '' : String(it.lot);
          return `<tr>
            <td><strong>${esc(it.name)}</strong></td>
            <td>${esc(it.lot)}</td>
            <td>${esc(it.supplier)}</td>
            <td>${fmtDate(dateOf(it.received))}</td>
            <td>${fmtDate(dateOf(it.expiry))}</td>
            <td>${esc(it.qty)} ${esc(it.unit)} ${lowC}</td>
            <td>${esc(it.storage)}</td>
            <td>${statusC}</td>
            <td style="white-space:nowrap;">
              <button class="lims-btn" title="Print sticker" onclick="event.stopPropagation();limsQrPrint('inventory','${escJs(it.id)}','${escJs(safeName)}','Lot ${escJs(safeLot)} · Exp ${escJs(fmtDate(dateOf(it.expiry)))}')">🖨</button>
              <button class="lims-btn ghost" title="QR Builder" onclick="event.stopPropagation();limsQrBuilder('inventory','${escJs(it.id)}')">⬛</button>
              ${limsCanSignOff()?`<button class="lims-btn ghost" title="Edit" onclick="event.stopPropagation();limsGo('inventory-form',{id:${jsId(it.id)}})">✏️</button>
              <button class="lims-btn ghost" title="Delete" onclick="event.stopPropagation();limsDeleteInventory(${jsId(it.id)})">🗑️</button>`:''}
            </td>
          </tr>`;
        }).join('') : '<tr><td colspan="9" class="lims-empty">No reagents in inventory yet — click ➕ Add reagent to register one.</td></tr>'}</tbody>
      </table>
    `;
  }

  /* ---------- QC ---------- */
  async function renderQC(root) {
    const results = await DB.all('results');
    const tests = await DB.all('tests');
    const ncs = await DB.all('ncs');
    const byTest = {};
    for (const r of results) { if (r.status !== 'rejected') (byTest[r.testId] = byTest[r.testId]||[]).push(r); }
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Quality Control',view:'qc'}])}
      <div class="lims-toolbar"><h2 class="lims-title">Quality Control</h2></div>

      <div class="lims-card">
        <div class="lims-section-title">Control trends (click a test for Shewhart chart)</div>
        <div class="lims-tests-grid">
          ${tests.filter(t=>byTest[t.id]&&byTest[t.id].length>1).map(t=>{
            const vals = byTest[t.id].map(r=>Number(r.value)).filter(x=>!isNaN(x));
            const mean = vals.reduce((a,b)=>a+b,0)/vals.length;
            const sd = Math.sqrt(vals.reduce((a,b)=>a+(b-mean)**2,0)/vals.length);
            return `<div class="lims-testcard" onclick="limsGo('qc-chart',{testId:'${escJs(t.id)}'})">
              <div style="font-weight:700;">${esc(t.code)} · ${esc(t.name)}</div>
              <div style="color:#6b7684;font-size:12px;margin:4px 0;">n=${vals.length} · x̄=${mean.toFixed(2)} · s=${sd.toFixed(3)}</div>
              <div class="lims-sparkline">${sparkline(vals, t.specMin, t.specMax)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="lims-card">
        <div class="lims-section-title">Non-conformances & CAPAs</div>
        <table class="lims-table compact">
          <thead><tr><th>Raised</th><th>Type</th><th>Reference</th><th>Severity</th><th>Corrective action</th><th>Status</th></tr></thead>
          <tbody>${ncs.map(n=>`<tr>
            <td>${fmtDate(n.raised)}</td>
            <td>${esc(n.type)}</td>
            <td>${esc(n.ref)}</td>
            <td>${chip(n.severity, n.severity==='major'?'fail':(n.severity==='moderate'?'warn':'neutral'))}</td>
            <td>${esc(n.correctiveAction||'—')}</td>
            <td>${chip(n.status, n.status==='closed'?'ok':'warn')}</td>
          </tr>`).join('')}</tbody>
        </table>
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

  async function renderQCChart(root) {
    const t = await DB.get('tests', S.params.testId);
    if (!t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const results = (await DB.all('results')).filter(r=>r.testId===t.id && r.status!=='rejected').sort((a,b)=>new Date(a.entered)-new Date(b.entered));
    const under = results.filter(r=>r.qualifier==='<').length, over = results.filter(r=>r.qualifier==='>').length;
    const vals = results.map(r=>Number(r.value)).filter(x=>!isNaN(x));
    const mean = vals.reduce((a,b)=>a+b,0)/vals.length;
    const sd = Math.sqrt(vals.reduce((a,b)=>a+(b-mean)**2,0)/vals.length);
    const W=720, H=320, pad=40;
    const xScale = (i) => pad + (i/(vals.length-1||1))*(W-2*pad);
    const min = Math.min(...vals, mean-3*sd);
    const max = Math.max(...vals, mean+3*sd);
    const span = (max-min)||1;
    const y = (v) => pad + (1-(v-min)/span)*(H-2*pad);
    const pts = vals.map((v,i)=>`${xScale(i)},${y(v)}`).join(' ');
    const zones = [
      {v:mean+3*sd, c:'#e53935', l:'+3σ (UCL)'},
      {v:mean+2*sd, c:'#c59d2b', l:'+2σ'},
      {v:mean+sd,   c:'#999',    l:'+1σ'},
      {v:mean,      c:'#3AAEDB', l:'Mean'},
      {v:mean-sd,   c:'#999',    l:'−1σ'},
      {v:mean-2*sd, c:'#c59d2b', l:'−2σ'},
      {v:mean-3*sd, c:'#e53935', l:'−3σ (LCL)'}
    ];
    const violations = [];
    vals.forEach((v,i) => {
      if (Math.abs(v-mean) > 3*sd) violations.push({i, v, rule:'1-3s (single beyond 3σ)'});
      if (i>=1 && vals[i-1] && (v-mean)*(vals[i-1]-mean)>0 && Math.abs(v-mean) > 2*sd && Math.abs(vals[i-1]-mean) > 2*sd) violations.push({i, v, rule:'2-2s (two consecutive beyond 2σ, same side)'});
    });
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Quality Control',view:'qc'},{label:t.code,view:'qc-chart',params:{testId:t.id}}])}
      <div class="lims-toolbar"><h2 class="lims-title">Shewhart / Westgard — ${esc(t.code)} · ${esc(t.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-chart-wrap">
          <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
            <rect x="0" y="0" width="${W}" height="${H}" fill="transparent"/>
            ${zones.map(z=>`<line x1="${pad}" x2="${W-pad}" y1="${y(z.v)}" y2="${y(z.v)}" stroke="${z.c}" stroke-dasharray="${z.c==='#3AAEDB'?'0':'4,4'}" stroke-width="${z.c==='#3AAEDB'?2:1}"/>
              <text x="${W-pad+4}" y="${y(z.v)+4}" font-size="10" fill="${z.c}">${z.l}</text>`).join('')}
            <polyline points="${pts}" fill="none" style="stroke:var(--text)" stroke-width="1.5"/>
            ${vals.map((v,i)=>`<circle cx="${xScale(i)}" cy="${y(v)}" r="3.5" fill="${Math.abs(v-mean)>2*sd?'#e53935':'#3AAEDB'}" stroke="#fff" stroke-width="1"/>`).join('')}
          </svg>
        </div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>n</label><div>${vals.length}</div></div>
          <div class="lims-field"><label>Mean (x̄)</label><div>${mean.toFixed(3)} ${esc(t.unit)}</div></div>
          <div class="lims-field"><label>Std dev (s)</label><div>${sd.toFixed(4)}</div></div>
          <div class="lims-field"><label>CV</label><div>${((sd/mean)*100).toFixed(2)}%</div></div>
          <div class="lims-field"><label>Spec min</label><div>${t.specMin!=null?esc(t.specMin):'—'}</div></div>
          <div class="lims-field"><label>Spec max</label><div>${t.specMax!=null?esc(t.specMax):'—'}</div></div>
        </div>
        ${under?`<p style="color:var(--muted);font-size:12px;">${under} "&lt;" result${under===1?' is':'s are'} drawn at the reporting limit.</p>`:''}
        ${over?`<p style="color:var(--muted);font-size:12px;">${over} "&gt;" result${over===1?' is':'s are'} drawn at the most the method can count.</p>`:''}
        <div class="lims-section-title" style="margin-top:14px;">Westgard rule violations</div>
        ${violations.length?`<ul>${violations.map(v=>`<li>Point #${v.i+1} (${v.v.toFixed(3)}): <strong>${esc(v.rule)}</strong></li>`).join('')}</ul>`:'<div style="color:#2a9d3f;">✅ No Westgard violations detected</div>'}
      </div>
    `;
  }

  /* ---------- PERSONNEL ---------- */
  async function renderPersonnel(root) {
    const users = await DB.all('users');
    const cms = await DB.all('competencies');
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const cmByUser = {};
    cms.forEach(cm => { (cmByUser[cm.userId]=cmByUser[cm.userId]||[]).push(cm); });
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Personnel',view:'personnel'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Personnel & Competency <span class="lims-count">${users.length}</span></h2>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('person-form',{})">➕ Add operator</button>`:''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Authorised tests</th><th>In training</th><th>Status</th><th></th></tr></thead>
        <tbody>${users.length ? users.map(u => {
          const mine = cmByUser[u.id] || [];
          const auth = mine.filter(c=>c.status==='authorised');
          const train = mine.filter(c=>c.status==='training');
          return `<tr>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})"><strong>${esc(u.name)}</strong></td>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})">${chip(u.role,'neutral')}</td>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})">${esc(u.email)}</td>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})">${auth.length?auth.map(c=>chip(testMap[c.testId]?testMap[c.testId].code:'?','ok')).join(' '):'—'}</td>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})">${train.length?train.map(c=>chip(testMap[c.testId]?testMap[c.testId].code:'?','warn')).join(' '):'—'}</td>
            <td onclick="limsGo('person',{id:'${escJs(u.id)}'})">${chip(u.active?'active':'inactive', u.active?'ok':'neutral')}</td>
            <td style="white-space:nowrap;">
              ${limsCanSignOff()?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('person-form',{id:'${escJs(u.id)}'})">✏️</button>
              <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteUser('${escJs(u.id)}')">🗑️</button>`:''}
            </td>
          </tr>`;
        }).join('') : '<tr><td colspan="7" class="lims-empty">No operators yet — click ➕ Add operator to create one</td></tr>'}</tbody>
      </table>
    `;
  }

  /* ---------- PERSON FORM (add / edit) ---------- */
  async function renderPersonForm(root) {
    const id = S.params.id || null;
    const u = id ? (await DB.get('users', id)) : { id:'', name:'', role:'analyst', email:'', signature:'', active:true };
    const isNew = !id;
    const roles = [
      { v:'admin',      label:'Admin (full access)' },
      { v:'authoriser', label:'Authoriser (signs off reports)' },
      { v:'reviewer',   label:'Reviewer (reviews results)' },
      { v:'analyst',    label:'Analyst (enters results)' },
      { v:'sampler',    label:'Sampler (collects samples)' },
      { v:'viewer',     label:'Viewer (read-only)' }
    ];
    // Build the competency editor only for existing operators (need an id).
    // For new operators we save first then they can come back to set competencies.
    const tests = await DB.all('tests');
    const cats = [...new Set(tests.map(t=>t.category).filter(Boolean))].sort();
    const allCompetencies = await DB.all('competencies');
    const userCompetencies = isNew ? [] : allCompetencies.filter(c => c.userId === id);
    const compByTest = Object.fromEntries(userCompetencies.map(c => [c.testId, c]));
    const todayISO = localDay();

    const competencyEditor = isNew ? `
      <div class="lims-card">
        <div class="lims-section-title">Competencies</div>
        <p style="color:#6b7684;font-size:13px;margin:0;">Save the operator first, then come back to set their authorised tests, training status, and review dates.</p>
      </div>
    ` : `
      <div class="lims-card">
        <div class="lims-section-title">Competency matrix</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">Set what each operator is authorised to perform. <strong>Authorised</strong> = signed off; <strong>In training</strong> = working towards competency under supervision; <strong>Witnessed</strong> = recently observed performing the test.</p>
        <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <button class="lims-btn ghost" type="button" onclick="document.querySelectorAll('.cf_status').forEach(s=>s.value='authorised');">Mark all authorised</button>
          <button class="lims-btn ghost" type="button" onclick="document.querySelectorAll('.cf_status').forEach(s=>s.value='training');">Mark all in training</button>
          <button class="lims-btn ghost" type="button" onclick="document.querySelectorAll('.cf_status').forEach(s=>s.value='none');">Clear all</button>
        </div>
        <div style="max-height:480px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${cats.length ? cats.map(cat=>`
            <div style="margin-bottom:14px;">
              <div style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;opacity:0.7;margin-bottom:6px;">${esc(cat)}</div>
              <table class="lims-table compact" style="margin:0;">
                <thead><tr><th style="width:32%;">Test</th><th>Status</th><th>Assessed</th><th>Next review</th></tr></thead>
                <tbody>
                  ${tests.filter(t=>t.category===cat).map(t=>{
                    const c = compByTest[t.id] || { status:'none', assessed:'', nextReview:'' };
                    return `<tr>
                      <td><strong>${esc(t.code)}</strong> · ${esc(t.name)}</td>
                      <td>
                        <select class="lims-search cf_status" data-test-id="${esc(t.id)}" data-existing-id="${esc(c.id||'')}" style="padding:6px 8px;font-size:13px;">
                          <option value="none"       ${c.status==='none'      ?'selected':''}>Not authorised</option>
                          <option value="training"   ${c.status==='training'  ?'selected':''}>In training</option>
                          <option value="witnessed"  ${c.status==='witnessed' ?'selected':''}>Witnessed</option>
                          <option value="authorised" ${c.status==='authorised'?'selected':''}>Authorised</option>
                        </select>
                      </td>
                      <td><input type="date" class="lims-search cf_assessed" data-test-id="${esc(t.id)}" value="${esc(String(c.assessed||'').slice(0,10))}" style="padding:6px 8px;font-size:13px;"></td>
                      <td><input type="date" class="lims-search cf_review" data-test-id="${esc(t.id)}" value="${esc(String(c.nextReview||'').slice(0,10))}" style="padding:6px 8px;font-size:13px;"></td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `).join('') : '<div style="opacity:0.6;font-size:13px;">No tests in catalogue yet — add some under Tests first.</div>'}
        </div>
      </div>
    `;

    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Personnel',view:'personnel'},{label:isNew?'Add operator':'Edit '+u.name,view:'person-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add new operator':'Edit '+esc(u.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Operator details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>Full name *</label><input id="pf_name" class="lims-search" value="${esc(u.name)}" placeholder="e.g. Dr. J. Smith"></div>
          <div class="lims-field"><label>Role *</label>
            <select id="pf_role" class="lims-search">
              ${roles.map(r=>`<option value="${esc(r.v)}" ${u.role===r.v?'selected':''}>${r.label}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Signature initials</label><input id="pf_sig" class="lims-search" value="${esc(u.signature)}" placeholder="e.g. JS" maxlength="6"></div>
          <div class="lims-field"><label>Email *</label><input id="pf_email" type="email" class="lims-search" value="${esc(u.email)}" placeholder="user@company.com"></div>
          <div class="lims-field"><label>Status</label>
            <select id="pf_active" class="lims-search">
              <option value="1" ${u.active?'selected':''}>Active</option>
              <option value="0" ${!u.active?'selected':''}>Inactive</option>
            </select>
          </div>
        </div>
        <p style="font-size:12px;color:#6b7684;margin-top:10px;">The role says what this person does in the lab: an <strong>Authoriser</strong> signs off results, a <strong>Reviewer</strong> checks them, an <strong>Analyst</strong> enters them. A result is signed by whoever is signed in. An owner who entered it can review or authorise it only when no other owner with such a role can, and the result then says so.</p>
      </div>
      ${competencyEditor}
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveUser(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save operator${isNew?'':' &amp; competencies'}</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveUser = async function(existingId) {
    if (saveStopped(existingId, 'personnel')) return;
    const name = document.getElementById('pf_name').value.trim();
    const email = document.getElementById('pf_email').value.trim();
    if (!name) { toast('Name is required', 'warn'); return; }
    if (!email) { toast('Email is required', 'warn'); return; }
    const role = document.getElementById('pf_role').value;
    let signature = document.getElementById('pf_sig').value.trim().toUpperCase();
    if (!signature) {
      // auto-generate signature from initials
      signature = name.split(/\s+/).map(w=>w[0]||'').join('').toUpperCase().slice(0,4);
    }
    const u = {
      id: existingId || uid('u'),
      name, role, email, signature,
      active: document.getElementById('pf_active').value === '1'
    };
    await DB.put('users', u);
    await DB.audit(existingId?'UPDATE':'CREATE', 'user', u.id, null, u);

    // Persist competency matrix if the editor is in the form (i.e. editing
    // an existing operator). For new operators the editor isn't rendered.
    if (existingId) {
      const assessor = S.currentUser ? S.currentUser.id : null;
      const todayISO = localDay();
      const statusSelects = Array.from(document.querySelectorAll('.cf_status'));
      let upserts = 0, removals = 0;
      for (const sel of statusSelects) {
        const testId   = sel.getAttribute('data-test-id');
        const existing = sel.getAttribute('data-existing-id') || '';
        const status   = sel.value;
        const assessed = (document.querySelector(`.cf_assessed[data-test-id="${CSS.escape(testId)}"]`) || {}).value || '';
        const review   = (document.querySelector(`.cf_review[data-test-id="${CSS.escape(testId)}"]`)   || {}).value || '';
        if (status === 'none') {
          // Remove any existing competency record.
          if (existing) {
            await DB.del('competencies', existing);
            removals++;
          }
        } else {
          const c = {
            id: existing || uid('cm'),
            userId: u.id,
            testId,
            status,
            assessed: assessed || todayISO,
            nextReview: review || null,
            assessor
          };
          await DB.put('competencies', c);
          upserts++;
        }
      }
      if (upserts || removals) {
        await DB.audit('COMPETENCY_UPDATE', 'user', u.id, null, { upserts, removals });
      }
    }

    toast(existingId ? 'Operator updated' : 'Operator added — open them again to set competencies', 'ok');
    limsGo('personnel');
  };

  window.limsDeleteUser = async function(id) {
    if (limsOwnerOnly('delete an operator')) return;
    if (S.currentUser && S.currentUser.id === id) {
      toast('Cannot delete the currently logged-in operator', 'warn');
      return;
    }
    if (!confirm('Delete this operator? Their audit trail entries will be kept.')) return;
    await DB.del('users', id);
    await DB.audit('DELETE', 'user', id, null, null);
    toast('Operator deleted', 'ok');
    render();
  };

  async function renderPersonDetail(root) {
    const u = await DB.get('users', S.params.id);
    if (!u) { root.innerHTML = `<div class="lims-empty">Person not found</div>`; return; }
    const cms = (await DB.all('competencies')).filter(c=>c.userId===u.id);
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const userMap = Object.fromEntries((await DB.all('users')).map(x=>[x.id,x.name]));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Personnel',view:'personnel'},{label:u.name,view:'person',params:{id:u.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(u.name)}</h2>${chip(u.role,'neutral')}
        ${limsCanSignOff()?`<button class="lims-btn primary" onclick="limsGo('person-form',{id:'${escJs(u.id)}'})">✏️ Edit</button>`:''}
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Contact</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Email</label><div>${esc(u.email)}</div></div>
          <div class="lims-field"><label>Signature initials</label><div>${esc(u.signature)}</div></div>
          <div class="lims-field"><label>Role</label><div>${esc(u.role)}</div></div>
          <div class="lims-field"><label>Status</label><div>${chip(u.active?'active':'inactive', u.active?'ok':'neutral')}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Competency matrix</div>
        <table class="lims-table compact">
          <thead><tr><th>Test</th><th>Status</th><th>Assessed</th><th>Next review</th><th>Assessor</th></tr></thead>
          <tbody>${cms.map(c=>`<tr>
            <td><strong>${esc(testMap[c.testId]?testMap[c.testId].code:'—')}</strong> ${esc(testMap[c.testId]?testMap[c.testId].name:'')}</td>
            <td>${chip(c.status, c.status==='authorised'?'ok':(c.status==='training'?'warn':'neutral'))}</td>
            <td>${fmtDate(c.assessed)}</td>
            <td>${fmtDate(c.nextReview)}</td>
            <td>${esc(userMap[c.assessor]||'—')}</td>
          </tr>`).join('') || '<tr><td colspan="5">No competencies assigned</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- DOCUMENTS ---------- */
  async function renderDocuments(root) {
    const docs = await DB.all('documents');
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Documents',view:'documents'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Controlled Documents <span class="lims-count">${docs.length}</span></h2>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('document-form',{})">➕ Add document</button>`:''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Title</th><th>Type</th><th>Version</th><th>Effective</th><th>Review by</th><th>Owner</th><th>Status</th><th></th></tr></thead>
        <tbody>${docs.length ? docs.map(d => {
          const rd = d.review ? daysBetween(new Date(), d.review) : null;
          const revChip = rd == null ? chip('No date','warn') : (rd < 0 ? chip('Overdue','fail') : (rd < 90 ? chip('Due '+rd+'d','warn') : chip('OK','ok')));
          const hasContent = d.content && d.content.trim().length > 0;
          return `<tr>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})"><strong>${esc(d.title)}</strong>${hasContent?' <span style="font-size:11px;opacity:0.6;">📄</span>':''}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${esc(d.type)}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${esc(d.ver)}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${fmtDate(d.effective)}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${fmtDate(d.review)} ${revChip}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${esc(userMap[d.owner]||'—')}</td>
            <td onclick="limsGo('document',{id:'${escJs(d.id)}'})">${chip(d.status, d.status==='approved'?'ok':'warn')}</td>
            <td style="white-space:nowrap;">
              ${hasContent?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsDocumentPdf('${escJs(d.id)}')">🖨️</button>`:''}
              ${limsCanSignOff()?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('document-form',{id:'${escJs(d.id)}'})">✏️</button>
              <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteDocument('${escJs(d.id)}')">🗑️</button>`:''}
            </td>
          </tr>`;
        }).join('') : '<tr><td colspan="8" class="lims-empty">No documents yet — click ➕ Add document to register one.</td></tr>'}</tbody>
      </table>
    `;
  }

  /* ---------- REPORTS & COA ---------- */
  async function renderReports(root) {
    const samples = await DB.all('samples');
    const testMap = Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t]));
    const bySample = {}, worksheets = await DB.all('worksheets');
    (await DB.all('results')).forEach(r => { (bySample[r.sampleId] = bySample[r.sampleId] || []).push(r); });
    const ready = (s) => {
      if (!limsSampleClosed(s)) return `<span style="color:#888;font-size:12px;">Not yet authorised</span>`;
      const { missing } = certCheck(s, bySample[s.id] || [], testMap, worksheets);
      return missing.length ? `<span style="color:var(--warn-ink,#9A6400);font-size:12px;">No certificate: no authorised result for ${esc(missingText(missing))}</span>`
        : `<button class="lims-btn primary" onclick="limsGenerateCOA('${escJs(s.id)}')">📄 Download PDF</button>`;
    };
    const clients = await DB.all('clients');
    const clientMap = Object.fromEntries(clients.map(c=>[c.id,c.name]));
    const preselect = S.params.sampleId;
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Reports & COA',view:'reports'}])}
      <div class="lims-toolbar"><h2 class="lims-title">Certificates of Analysis</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Generate COA</div>
        <p style="color:#6b7684;font-size:13px;">A certificate can be generated once every requested test has an authorised result. It is a PDF with the name and initials of whoever authorised the results, and when.</p>
        <table class="lims-table compact">
          <thead><tr><th>Barcode</th><th>Client</th><th>Description</th><th>Status</th><th></th></tr></thead>
          <tbody>${samples.map(s=>`<tr style="${preselect===s.id?'background:#fffde7;':''}">
            <td><strong>${esc(s.barcode)}</strong></td>
            <td>${esc(clientMap[s.clientId]||'—')}</td>
            <td>${esc(s.description)}</td>
            <td>${chip(s.status, statusChipClass(s.status))}</td>
            <td>${ready(s)}</td>
          </tr>`).join('')}</tbody>
        </table>
      </div>
    `;
  }

  window.limsGenerateCOA = async function(id) {
    if (limsJustMoved()) return;
    const s = await DB.get('samples', id);
    if (!s) { toast('Sample not found', 'warn'); return; }
    const testMap = Object.fromEntries((await DB.all('tests')).map(t=>[t.id,t]));
    const { rows, missing } = certCheck(s, await DB.all('results'), testMap, await DB.all('worksheets'));
    if (missing.length) { toast('No certificate: ' + (limsSampleClosed(s) ? 'this sample is marked ' + s.status + ', but there is ' : '') + 'no authorised result for ' + missingText(missing), 'warn', 9000); return; }
    if (!limsSampleClosed(s)) { toast('This sample isn’t authorised yet: move it on to authorised first', 'warn', 5000); return; }
    const client = s.clientId ? await DB.get('clients', s.clientId) : null;
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u]));

    if (!window.jspdf) { toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.', 'warn'); return; }   // (jsPDF is part of the app: missing, it didn't load)
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:'mm', format:'a4'});
    const W = 210;
    // Header
    doc.setFillColor(0,177,202); doc.rect(0,0,W,22,'F');
    // Lab identity: accreditation + contact print ONLY for the accredited lab that holds them.
    const lab = limsLab();
    doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(16);
    doc.text(((lab.name ? lab.name.toUpperCase() + ' · ' : '') + 'LABORATORY').slice(0, 60), 10, 10);
    doc.setFontSize(9); doc.setFont('helvetica','normal');
    if (lab.accLine) doc.text(lab.accLine, 10, 16);
    if (lab.contact) doc.text(lab.contact, 10, 20);
    doc.setTextColor(0,0,0);
    // Title. A sample reopened after its certificate was given out gets a new one, which says it is amended and what it replaces.
    const coa = coaIssue(s);
    doc.setFontSize(14); doc.setFont('helvetica','bold');
    doc.text(coa.rev ? 'AMENDED CERTIFICATE OF ANALYSIS' : 'CERTIFICATE OF ANALYSIS', 10, 32);
    doc.setFontSize(10); doc.setFont('helvetica','normal');
    doc.text('COA No: ' + coa.no, 10, 38);
    const signedAt = rows.map(x => Date.parse(x.r.authorised || '')).filter(n => isFinite(n));   // (the latest: not the moment of this download)
    doc.text('Authorised: ' + (signedAt.length ? fmtDate(new Date(Math.max.apply(null, signedAt)).toISOString()) : 'date not recorded'), 140, 38);

    // Client / sample box
    doc.setDrawColor(200); doc.rect(10, 42, W-20, 38);
    doc.setFont('helvetica','bold'); doc.setFontSize(10);
    doc.text('Client', 12, 48); doc.text('Sample', 110, 48);
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    // every text a string: a client without a contact or address (an ERP customer), a test without a method or unit,
    // made jsPDF throw and the PDF silently didn't come
    // (and the PDF's font has no subscript figures, CaCO₃, or Greek mu)
    const str = (v) => (v == null ? '' : String(v)).replace(/[₀-₉]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x2050)).replace(/μ/g, 'µ').replace(/≤/g, '<=').replace(/≥/g, '>=');
    doc.text((str(client && client.name) || '—').slice(0,50), 12, 54);
    doc.text(str(client && client.contact).slice(0,50), 12, 59);
    doc.text(str(client && client.address).slice(0,50), 12, 64);
    doc.text('Barcode: '+str(s.barcode), 110, 54);
    doc.text(('Description: '+str(s.description)).slice(0,55), 110, 59);
    doc.text('Matrix: '+str(s.matrix), 110, 64);
    doc.text('Sampled: '+fmtDT(s.sampledAt), 12, 74);
    doc.text('Received: '+fmtDT(s.received), 110, 74);

    // Results table
    let y = 88;
    const wrap = (v, w) => [].concat(doc.splitTextToSize(str(v), w));
    if (coa.rev) {
      const amended = wrap('This certificate replaces COA No: ' + (coa.replaces ? coa.replaces.no + ', issued ' + fmtDate(coa.replaces.at) : '') + '. Reason for the amendment: ' + (coa.reasons.join('; ') || 'not recorded') + '.', W-20);
      doc.setFontSize(9); doc.text(amended, 10, y - 2); y += amended.length * 4;
    }
    doc.setFont('helvetica','bold'); doc.setFontSize(10);
    doc.text('Results', 10, y); y += 4;
    const BOTTOM = 276;   // above the footer
    const heading = () => {
      doc.setTextColor(0,0,0); doc.setFillColor(240,245,250); doc.rect(10, y, W-20, 6, 'F');
      doc.setFont('helvetica','bold'); doc.setFontSize(8);
      doc.text('Test',12, y+4); doc.text('Method',58, y+4); doc.text('Result',100, y+4);
      doc.text('Unit',122, y+4); doc.text('Limit',146, y+4); doc.text('Judged',178, y+4);
      y += 6;
      doc.setFont('helvetica','normal');
    };
    // the next thing needs this much room: a new page when there isn't (the table's heading again on it)
    let pages = 1;
    const room = (need, table) => { if (y + need <= BOTTOM) return; doc.addPage(); pages++; y = 20; if (table) heading(); };
    heading();
    // The header claims the accreditation for the laboratory, so a test that wasn't accredited when it was done says so itself: as
    // kept on the result. A result from before that was kept (v192) takes the catalogue's now, and so does one from before its limit
    // was kept (v189): marked †, and the footnote says so.
    const fromCatalogue = (x) => !hasSnap(x.r) || (!!lab.accredited && x.i.acc == null);
    const unaccredited = (x) => !!lab.accredited && !(x.i.acc != null ? x.i.acc : (testMap[x.r.testId] && testMap[x.r.testId].accredited));
    rows.forEach((x) => {
      const { r, i, flag } = x;
      const limited = i.min != null || i.max != null;
      const cells = [[12, wrap(i.name + (unaccredited(x) ? ' *' : '') + (fromCatalogue(x) ? ' †' : ''), 44)], [58, wrap(i.method, 40)], [100, wrap(resText(r), 20)], [122, wrap(i.unit, 22)], [146, wrap(specText(i.min, i.max, true), 30)]];
      const lines = Math.max.apply(null, cells.map(c => c[1].length));
      room(lines * 3.5 + 1.5, true);
      cells.forEach(c => doc.text(c[1], c[0], y+4));
      if (flag === 'fail') { doc.setTextColor(220,38,38); doc.text('FAIL', 178, y+4); }
      else if (flag === 'ok') { doc.setTextColor(42,157,63); doc.text('PASS', 178, y+4); }
      else doc.text(limited ? 'Not judged' : '—', 178, y+4);
      doc.setTextColor(0,0,0);
      y += lines * 3.5 + 1.5;
    });

    if (rows.some(unaccredited)) {
      room(6, false);
      doc.setFontSize(7); doc.text('* Not SANAS accredited: this test is not in the laboratory’s schedule of accreditation.', 12, y + 4); doc.setFontSize(8); y += 5;
    }
    if (rows.some(fromCatalogue)) {
      const note = wrap('† Saved by an older version of the app, which didn’t keep everything on the result: what it didn’t keep (' + (lab.accredited ? 'the limit, or whether the test was accredited' : 'the limit')
        + ') is shown from the test catalogue as it is now. The judgement is the one made when the result was saved.', W-24);
      room(2 + note.length * 3, false);
      doc.setFontSize(7); doc.text(note, 12, y + 4); doc.setFontSize(8); y += 1 + note.length * 3;
    }

    // Conclusion: only what the table shows. SANS 241 is named only for drinking water, and only when every limit used is one of its
    // limits (the test has a SANS 241 class); "all within" only when every result was judged and passed.
    const failed = rows.filter(x => x.flag === 'fail'), passed = rows.filter(x => x.flag === 'ok'), unjudged = rows.filter(x => x.flag !== 'fail' && x.flag !== 'ok');
    const names = (list) => list.map(x => x.i.name).join(', ');
    const isSans = String(s.matrix || '').trim().toLowerCase() === 'drinking water' && failed.concat(passed).every(x => x.i.sans);
    const by = isSans ? 'the SANS 241:2015 drinking water specifications' : 'the limits shown on this certificate';
    const concl = [];
    if (failed.length) concl.push('Outside ' + by + ': ' + names(failed) + '. The sample is NOT COMPLIANT for ' + (failed.length === 1 ? 'this parameter.' : 'these parameters.'));
    else if (passed.length && !unjudged.length) concl.push('All tested parameters are within ' + by + '.');
    else if (passed.length) concl.push('The results that were judged are within the limits shown. This is not a statement of compliance for the sample as a whole.');
    else concl.push('No result on this certificate was judged against a limit, so it makes no statement of compliance.');
    if (unjudged.length && (failed.length || passed.length)) concl.push('Not judged (no limit set, or the result can’t be held against its limit): ' + names(unjudged) + '.');
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    const said = wrap(concl.join(' '), W-20);
    y += 6; room(5 + said.length * 4, false);
    doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.text('Conclusion', 10, y); y += 5;
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    if (failed.length) doc.setTextColor(220,38,38);
    doc.text(said, 10, y);
    doc.setTextColor(0,0,0);
    y += said.length * 4 + 6;

    // Signature: whoever authorised the printed results, as recorded on them, with when
    const signers = new Map();
    rows.forEach(({ r }) => {
      const u = userMap[r.authoriser] || {}, name = r.authoriserName || u.name || '';
      const x = signers.get(name) || { name, sig: '', at: 0 };
      x.sig = x.sig || r.authoriserSig || u.signature || '';
      x.at = Math.max(x.at, Date.parse(r.authorised || '') || 0);
      signers.set(name, x);
    });
    room(8 + 16, false);
    doc.setFont('helvetica','bold'); doc.text('Authorised by', 10, y); y += 5;
    doc.setFont('helvetica','normal');
    signers.forEach(x => {
      room(16, false);
      doc.text(str(x.name) || 'Not recorded', 10, y);
      doc.text('Electronically authorised: ' + (x.at ? fmtDT(new Date(x.at).toISOString()) : 'date not recorded'), 10, y+5);
      doc.text('Signature: ' + (str(x.sig) || '—'), 10, y+10);
      y += 17;
    });

    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setFont('helvetica','normal'); doc.setFontSize(7); doc.setTextColor(100,100,100);
      doc.text('Results apply only to items tested as received. Report may not be reproduced, except in full, without written approval of the laboratory.', 10, 285);
      doc.text('COA ' + str(s.barcode || s.id) + (coa.rev ? '-R' + coa.rev + ' (amended)' : '') + (p === pages ? ' — End of Certificate' : '') + ' — Page ' + p + ' of ' + pages, 10, 290);
    }

    const fname = 'COA-' + s.barcode + (coa.rev ? '-R' + coa.rev : '') + '.pdf';
    doc.save(fname);

    // Mark released (an owner's: anyone may download an authorised certificate, but the server refuses an operator's change to a sample)
    if (s.status === 'authorised' && limsCanSignOff()) {
      s.status = 'released';
      s.custody = s.custody || []; s.custody.push({ts:nowISO(),event:'COA Released', by:S.currentUser.id});   // (coaIssue counts the certificates by it)
      await DB.put('samples', s);
      await DB.audit('RELEASE','sample',s.id,{status:'authorised'},Object.assign({status:'released',coa:fname}, coa.replaces ? { replaces: coa.replaces.no } : {}));
    }
    toast('COA generated: '+fname);
    render();
  };

  /* ---------- CLIENTS ---------- */
  async function renderClients(root) {
    const clients = await DB.all('clients');
    const samples = await DB.all('samples');
    const quotes = await DB.all('quotes');
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Clients',view:'clients'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Clients <span class="lims-count">${clients.length}</span></h2>
        ${limsCanManageClients() ? '<button class="lims-btn primary" onclick="limsGo(\'client-form\',{})">➕ Add client</button>' : ''}
        ${erpLinked() ? '<span class="lims-chip neutral" title="ERP customers are synced here and stay read-only; the clients you add here are your own">🔗 ERP customers are read-only</span>' : ''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Client</th><th>Industry</th><th>Contact</th><th>Email</th><th>Samples</th><th>Quotes</th><th></th></tr></thead>
        <tbody>${clients.length ? clients.map(c=>{
          const sc = samples.filter(s=>s.clientId===c.id).length;
          const qc = quotes.filter(q=>q.clientId===c.id).length;
          // ERP-sourced clients are read-only: show a badge instead of edit/delete.
          const actions = (c.source === 'erp')
            ? '<span class="lims-chip neutral" title="Synced from the ERP — read-only">🔗 ERP</span>'
            : (limsCanManageClients()
                ? `<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('client-form',{id:'${escJs(c.id)}'})">✏️</button>
                   <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteClient('${escJs(c.id)}')">🗑️</button>`
                : '');
          return `<tr>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})"><strong>${esc(c.name)}</strong></td>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})">${chip(c.industry,'neutral')}</td>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})">${esc(c.contact)}</td>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})">${esc(c.email)}</td>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})">${sc}</td>
            <td onclick="limsGo('client',{id:'${escJs(c.id)}'})">${qc}</td>
            <td style="white-space:nowrap;">${actions}</td>
          </tr>`;
        }).join('') : '<tr><td colspan="7" class="lims-empty">No clients yet — click ➕ Add client to create one</td></tr>'}</tbody>
      </table>
    `;
  }

  /* ---------- CLIENT FORM (add / edit) ---------- */
  async function renderClientForm(root) {
    const id = S.params.id || null;
    const c = id ? (await DB.get('clients', id)) : { id:'', name:'', industry:'Municipal', contact:'', email:'', phone:'', address:'' };
    if (!limsCanManageClients()) {
      toast('Only the account owner can manage customers', 'warn');
      return limsGo('clients');
    }
    // ERP-sourced clients are read-only (mastered in the ERP); local clients are editable
    // even for ERP-linked tenants (they add their own customers alongside the ERP ones).
    if (c && c.source === 'erp') {
      toast('This client is synced from the ERP — read-only', 'warn');
      return limsGo('clients');
    }
    const isNew = !id;
    const industries = ['Municipal','Petrochemical','Mining','Agriculture','Industrial','Pharmaceutical','Food & Beverage','Hospitality','Healthcare','Other'];
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Clients',view:'clients'},{label:isNew?'Add client':'Edit '+c.name,view:'client-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add new client':'Edit '+esc(c.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Client details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>Company name *</label><input id="cf_name" class="lims-search" value="${esc(c.name)}" placeholder="e.g. ACME Industries (Pty) Ltd"></div>
          <div class="lims-field"><label>Industry</label>
            <select id="cf_industry" class="lims-search">
              ${industries.map(i=>`<option value="${esc(i)}" ${c.industry===i?'selected':''}>${i}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Contact person</label><input id="cf_contact" class="lims-search" value="${esc(c.contact)}" placeholder="e.g. Mr. J. Smith"></div>
          <div class="lims-field"><label>Email</label><input id="cf_email" type="email" class="lims-search" value="${esc(c.email)}" placeholder="contact@company.com"></div>
          <div class="lims-field"><label>Phone</label><input id="cf_phone" class="lims-search" value="${esc(c.phone)}" placeholder="012-345-6789"></div>
          <div class="lims-field lims-field-wide"><label>Address</label><input id="cf_address" class="lims-search" value="${esc(c.address)}" placeholder="Street, City, Province"></div>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveClient(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save client</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveClient = async function(existingId) {
    if (!limsCanManageClients()) { toast('Only the account owner can manage customers', 'warn'); return; }
    const ex = existingId ? await DB.get('clients', existingId) : null;
    if (ex && ex.source === 'erp') { toast('This client is synced from the ERP — read-only', 'warn'); return; }
    const name = document.getElementById('cf_name').value.trim();
    if (!name) { toast('Company name is required', 'warn'); return; }
    const c = {
      id: existingId || uid('c'),
      name,
      industry: document.getElementById('cf_industry').value,
      contact: document.getElementById('cf_contact').value.trim(),
      email: document.getElementById('cf_email').value.trim(),
      phone: document.getElementById('cf_phone').value.trim(),
      address: document.getElementById('cf_address').value.trim(),
      source: (ex && ex.source) || 'app',                 // local customers are 'app' (never 'erp'); preserved on edit
      created: ex ? ex.created : nowISO()
    };
    if (ex && ex.external_id) c.external_id = ex.external_id;
    await DB.put('clients', c);
    await DB.audit(existingId?'UPDATE':'CREATE', 'client', c.id, null, c);
    toast(existingId ? 'Client updated' : 'Client added', 'ok');
    limsGo('clients');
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

  window.limsDeleteClient = async function(id) {
    if (!limsCanManageClients()) { toast('Only the account owner can manage customers', 'warn'); return; }
    const ex = await DB.get('clients', id);
    if (ex && ex.source === 'erp') { toast('This client is synced from the ERP — read-only', 'warn'); return; }
    if (!confirm('Delete this client? Samples linked to it will keep the reference.')) return;
    await DB.del('clients', id);
    await DB.audit('DELETE', 'client', id, null, null);
    toast('Client deleted', 'ok');
    render();
  };

  async function renderClientDetail(root) {
    const c = await DB.get('clients', S.params.id);
    if (!c) { root.innerHTML = `<div class="lims-empty">Client not found</div>`; return; }
    const samples = (await DB.all('samples')).filter(s=>s.clientId===c.id);
    const quotes = (await DB.all('quotes')).filter(q=>q.clientId===c.id);
    const profiles = await DB.all('profiles');
    const profMap = Object.fromEntries(profiles.map(p=>[p.id,p]));
    const editBtn = (c.source === 'erp')
      ? '<span class="lims-chip neutral" title="Synced from the ERP — read-only">🔗 Managed in ERP</span>'
      : (limsCanManageClients()
          ? `<button class="lims-btn primary" onclick="limsGo('client-form',{id:'${escJs(c.id)}'})">✏️ Edit</button>`
          : '');
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Clients',view:'clients'},{label:c.name,view:'client',params:{id:c.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(c.name)}</h2>
        ${editBtn}
      </div>
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Industry</label><div>${esc(c.industry)}</div></div>
          <div class="lims-field"><label>Contact</label><div>${esc(c.contact)}</div></div>
          <div class="lims-field"><label>Email</label><div>${esc(c.email)}</div></div>
          <div class="lims-field"><label>Phone</label><div>${esc(c.phone)}</div></div>
          <div class="lims-field lims-field-wide"><label>Address</label><div>${esc(c.address)}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Recent samples (${samples.length})</div>
        <table class="lims-table compact">
          <thead><tr><th>Barcode</th><th>Description</th><th>Received</th><th>Status</th></tr></thead>
          <tbody>${samples.slice(-10).reverse().map(s=>`<tr onclick="limsGo('sample',{id:'${escJs(s.id)}'})"><td><strong>${esc(s.barcode)}</strong></td><td>${esc(s.description)}</td><td>${fmtDate(s.received)}</td><td>${chip(s.status,statusChipClass(s.status))}</td></tr>`).join('') || '<tr><td colspan="4">None yet</td></tr>'}</tbody>
        </table>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Bookings &amp; Requests (${quotes.length})</div>
        <table class="lims-table compact">
          <thead><tr><th>Date</th><th>Items requested</th><th>Status</th></tr></thead>
          <tbody>${quotes.map(q=>`<tr>
            <td>${fmtDate(q.date)}</td>
            <td>${esc(q.items.map(it=>(it.profileId?(profMap[it.profileId]?profMap[it.profileId].name:it.profileId):it.testId)+' ×'+it.qty).join(', '))}</td>
            <td>${chip(q.status, q.status==='accepted'?'ok':(q.status==='draft'?'neutral':'warn'))}</td>
          </tr>`).join('') || '<tr><td colspan="3">No bookings yet</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- ADMIN ---------- */
  async function renderAdmin(root) {
    const users = await DB.all('users');
    const trail = await auditRows(80), audit = trail.rows;
    const own = limsCanSignOff();
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Admin',view:'admin'}])}
      <div class="lims-toolbar"><h2 class="lims-title">Administration</h2></div>

      <div class="lims-card">
        <div class="lims-section-title">Signed in</div>
        <p style="font-size:13px;margin:0;">Results entered, reviewed and authorised on this phone are signed <strong>${esc(S.currentUser?S.currentUser.name:'')}</strong>${limsHasAccount()
          ? ', the account signed in. Someone else reviews or authorises a result by signing in on their own account.'
          : '. This phone isn’t signed in to an account, so it has only this one user: a result you review or authorise yourself says so.'}</p>
      </div>

      <div class="lims-card">
        <div class="lims-section-title" style="display:flex;justify-content:space-between;align-items:center;">
          <span>Users</span>
          ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('person-form',{})">➕ Add user</button>`:''}
        </div>
        <table class="lims-table compact">
          <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Signature</th><th>Active</th><th></th></tr></thead>
          <tbody>${users.map(u=>`<tr>
            <td>${esc(u.name)}</td>
            <td>${chip(u.role,'neutral')}</td>
            <td>${esc(u.email)}</td>
            <td>${esc(u.signature)}</td>
            <td>${chip(u.active?'yes':'no', u.active?'ok':'neutral')}</td>
            <td style="white-space:nowrap;">
              ${own?`<button class="lims-btn ghost" onclick="limsGo('person-form',{id:'${escJs(u.id)}'})">✏️</button>
              <button class="lims-btn ghost" onclick="limsDeleteUser('${escJs(u.id)}')">🗑️</button>`:''}
            </td>
          </tr>`).join('')}</tbody>
        </table>
      </div>

      <div class="lims-card">
        <div class="lims-section-title">Audit trail (last 80 events)</div>
        <p style="color:var(--muted);font-size:12px;margin:0 0 8px;">${trail.cloud?'Everyone in your company, from the server.':'This phone’s own entries only: the server’s list isn’t available now.'}</p>
        <table class="lims-table compact">
          <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Entity</th><th>Entity ID</th><th>Change</th></tr></thead>
          <tbody>${audit.map(a=>`<tr><td>${fmtDT(a.ts)}${a.unsent?' '+chip('not sent yet','warn'):''}</td><td>${esc(a.user)}</td><td>${esc(a.action)}</td><td>${esc(a.entity)}</td><td>${esc(a.entityId)}</td><td>${esc(auditDetail(a))}</td></tr>`).join('') || '<tr><td colspan="6">No events</td></tr>'}</tbody>
        </table>
      </div>

      ${own?`<div class="lims-card">
        <div class="lims-section-title">⚠️ Danger zone</div>
        <button class="lims-btn warn" onclick="limsResetDB()">Clear local LIMS data</button>
        <p style="font-size:12px;color:#6b7684;margin-top:8px;">${limsHasAccount() ? 'Removes the LIMS data cached on this device. Your organisation\'s cloud records are not deleted and reload when you reopen the app.' : 'Removes the LIMS data on this device. Without an account nothing is kept in the cloud, so it can’t be brought back.'}</p>
      </div>`:''}
    `;
  }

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
    await new Promise((res, rej) => {
      S.db.close();
      const del = indexedDB.deleteDatabase(DB_NAME);
      del.onsuccess = () => res(); del.onerror = () => rej(del.error); del.onblocked = () => res();
    });
    await DB.open();
    await SEED.run();
    toast('Local LIMS data cleared', 'info');
    S.view = 'hub'; S.stack = []; render(0);
  };

  // Wipe ALL local LIMS data (no re-seed) — used on sign-out / account switch so
  // one tenant's clients/samples/results never linger for the next login.
  window.hgWipeLimsDb = async function() {
    try { if (S.db) { S.db.close(); S.db = null; } } catch (_) {}
    await new Promise((res) => {
      let done = false; const finish = () => { if (!done) { done = true; res(); } };
      try { const del = indexedDB.deleteDatabase(DB_NAME); del.onsuccess = finish; del.onerror = finish; del.onblocked = finish; } catch (_) { finish(); }
      setTimeout(finish, 1500);
    });
  };

  /* ============================================================
     CRUD: Tests / Instruments / Documents / Test Profiles
     Mirrors the client/user pattern — list ➜ form ➜ save / delete,
     with audit logging. Cloud sync flows automatically via lims-sync.js.
     ============================================================ */

  // ── TEST FORM ───────────────────────────────────────────
  async function renderTestForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const t = id ? (await DB.get('tests', id)) : {
      id:'', code:'', name:'', category:'Physical', method:'', methodVer:'', unit:'', lod:'', loq:'',
      range:'', specMin:null, specMax:null, sans241:'', tat:1, accredited:false
    };
    if (id && !t) { root.innerHTML = `<div class="lims-empty">Test not found</div>`; return; }
    const tests = await DB.all('tests');
    const existingCats = [...new Set(tests.map(x=>x.category).filter(Boolean))];
    const cats = [...new Set([...existingCats, 'Physical','Chemical','Microbiological','Heavy metals','Organics','Radiological','Other'])];
    const sansClasses = ['', 'Acute health', 'Chronic health', 'Aesthetic', 'Operational'];
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Tests',view:'tests'},{label:isNew?'Add test':'Edit '+t.code,view:'test-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add new test':'Edit '+esc(t.code)+' — '+esc(t.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Test details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Code *</label><input id="tf_code" class="lims-search" value="${esc(t.code)}" placeholder="e.g. PH"></div>
          <div class="lims-field lims-field-wide"><label>Name *</label><input id="tf_name" class="lims-search" value="${esc(t.name)}" placeholder="e.g. pH at 25 °C"></div>
          <div class="lims-field"><label>Category</label>
            <select id="tf_category" class="lims-search">
              ${cats.map(c=>`<option value="${esc(c)}" ${t.category===c?'selected':''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Unit</label><input id="tf_unit" class="lims-search" value="${esc(t.unit)}" placeholder="e.g. pH, mg/L, NTU"></div>
          <div class="lims-field"><label>Method</label><input id="tf_method" class="lims-search" value="${esc(t.method)}" placeholder="e.g. SANS 1828:2017"></div>
          <div class="lims-field"><label>Method version</label><input id="tf_methodVer" class="lims-search" value="${esc(t.methodVer)}" placeholder="e.g. 2017"></div>
          <div class="lims-field"><label>LOD</label><input id="tf_lod" class="lims-search" value="${esc(t.lod)}" placeholder="Limit of detection"></div>
          <div class="lims-field"><label>LOQ</label><input id="tf_loq" class="lims-search" value="${esc(t.loq)}" placeholder="Limit of quantitation"></div>
          <div class="lims-field"><label>Working range</label><input id="tf_range" class="lims-search" value="${esc(t.range)}" placeholder="e.g. 0.1 – 10 mg/L"></div>
          <div class="lims-field"><label>Spec min (SANS 241)</label><input id="tf_specMin" type="number" step="any" class="lims-search" value="${esc(t.specMin!=null?t.specMin:'')}" placeholder="optional"></div>
          <div class="lims-field"><label>Spec max (SANS 241)</label><input id="tf_specMax" type="number" step="any" class="lims-search" value="${esc(t.specMax!=null?t.specMax:'')}" placeholder="optional"></div>
          <div class="lims-field"><label>SANS 241 risk class</label>
            <select id="tf_sans241" class="lims-search">
              ${sansClasses.map(c=>`<option value="${esc(c)}" ${(t.sans241||'')===c?'selected':''}>${esc(c||'— none —')}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Turnaround (days)</label><input id="tf_tat" type="number" min="0" class="lims-search" value="${esc(t.tat!=null?t.tat:1)}"></div>
          <div class="lims-field"><label>Accredited${limsLab().accredited ? ' (SANAS)' : ''}</label>
            <select id="tf_accredited" class="lims-search">
              <option value="false" ${!t.accredited?'selected':''}>No</option>
              <option value="true"  ${ t.accredited?'selected':''}>Yes</option>
            </select>
          </div>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveTest(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save test</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveTest = async function(existingId) {
    if (saveStopped(existingId, 'a test')) return;
    const code = document.getElementById('tf_code').value.trim();
    const name = document.getElementById('tf_name').value.trim();
    if (!code || !name) { toast('Code and name are required', 'warn'); return; }
    const specMin = document.getElementById('tf_specMin').value;
    const specMax = document.getElementById('tf_specMax').value;
    if (specMin !== '' && specMax !== '' && parseFloat(specMin) > parseFloat(specMax)) { toast('The minimum is above the maximum', 'warn'); return; }
    const t = {
      id: existingId || uid('t'),
      code, name,
      category: document.getElementById('tf_category').value,
      unit: document.getElementById('tf_unit').value.trim(),
      method: document.getElementById('tf_method').value.trim(),
      methodVer: document.getElementById('tf_methodVer').value.trim(),
      lod: document.getElementById('tf_lod').value.trim(),
      loq: document.getElementById('tf_loq').value.trim(),
      range: document.getElementById('tf_range').value.trim(),
      specMin: specMin === '' ? null : parseFloat(specMin),
      specMax: specMax === '' ? null : parseFloat(specMax),
      sans241: document.getElementById('tf_sans241').value || null,
      tat: parseInt(document.getElementById('tf_tat').value, 10) || 0,
      accredited: document.getElementById('tf_accredited').value === 'true'
    };
    await DB.put('tests', t);
    await DB.audit(existingId?'UPDATE':'CREATE', 'test', t.id, null, t);
    toast(existingId ? 'Test updated' : 'Test added', 'ok');
    limsGo('tests');
  };

  window.limsDeleteTest = async function(id) {
    if (limsOwnerOnly('delete a test')) return;
    const used = (await DB.all('results')).filter(r => r.testId === id).length;
    if (used) { toast('This test has ' + used + ' result' + (used === 1 ? '' : 's') + ', so it can’t be deleted', 'warn', 6000); return; }
    const asked = (await DB.all('samples')).filter(s => !limsSampleClosed(s) && s.status !== 'failed' && (s.tests || []).includes(id)).length;
    if (asked) { toast(asked + ' open sample' + (asked === 1 ? ' asks' : 's ask') + ' for this test, so it can’t be deleted', 'warn', 6000); return; }
    if (!confirm('Delete this test from the catalogue?')) return;
    await DB.del('tests', id);
    await DB.audit('DELETE', 'test', id, null, null);
    toast('Test deleted', 'ok');
    render();
  };

  // ── INSTRUMENT FORM ─────────────────────────────────────
  async function renderInstrumentForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const i = id ? (await DB.get('instruments', id)) : {
      id:'', name:'', model:'', serial:'', location:'', tests:[], calIntDays:90,
      lastCal: localDay(), nextCal:'', status:'active'
    };
    if (id && !i) { root.innerHTML = `<div class="lims-empty">Instrument not found</div>`; return; }
    const allTests = await DB.all('tests');
    const linkedTests = new Set(i.tests || []);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Instruments',view:'instruments'},{label:isNew?'Add instrument':'Edit '+i.name,view:'instrument-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add new instrument':'Edit '+esc(i.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Instrument details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>Name *</label><input id="if_name" class="lims-search" value="${esc(i.name)}" placeholder="e.g. pH Meter — Bench"></div>
          <div class="lims-field"><label>Model</label><input id="if_model" class="lims-search" value="${esc(i.model)}" placeholder="e.g. Hanna HI-5522"></div>
          <div class="lims-field"><label>Serial number</label><input id="if_serial" class="lims-search" value="${esc(i.serial)}" placeholder="e.g. HI25501"></div>
          <div class="lims-field"><label>Location</label><input id="if_location" class="lims-search" value="${esc(i.location)}" placeholder="e.g. Lab A — Bench 1"></div>
          <div class="lims-field"><label>Calibration interval (days)</label><input id="if_calIntDays" type="number" min="1" class="lims-search" value="${esc(i.calIntDays||90)}"></div>
          <div class="lims-field"><label>Last calibration</label><input id="if_lastCal" type="date" class="lims-search" value="${esc(String(i.lastCal||'').slice(0,10))}"></div>
          <div class="lims-field"><label>Next calibration</label><input id="if_nextCal" type="date" class="lims-search" value="${esc(String(i.nextCal||'').slice(0,10))}" placeholder="auto from interval"></div>
          <div class="lims-field"><label>Status</label>
            <select id="if_status" class="lims-search">
              <option value="active"  ${i.status==='active' ?'selected':''}>Active</option>
              <option value="paused"  ${i.status==='paused' ?'selected':''}>Paused (out of service)</option>
              <option value="retired" ${i.status==='retired'?'selected':''}>Retired</option>
            </select>
          </div>
        </div>
        <div class="lims-section-title" style="margin-top:18px;">Linked tests</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">Tick which catalogue tests this instrument is used for.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;max-height:280px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${allTests.length ? allTests.map(t => `
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;">
              <input type="checkbox" class="if_test" value="${esc(t.id)}" ${linkedTests.has(t.id)?'checked':''}>
              <span><strong>${esc(t.code)}</strong> · ${esc(t.name)}</span>
            </label>`).join('') : '<div style="opacity:0.6;font-size:12px;">No tests in catalogue yet — add some under Tests first.</div>'}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveInstrument(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save instrument</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveInstrument = async function(existingId) {
    if (saveStopped(existingId, 'an instrument')) return;
    const name = document.getElementById('if_name').value.trim();
    if (!name) { toast('Name is required', 'warn'); return; }
    const calIntDays = parseInt(document.getElementById('if_calIntDays').value, 10) || 90;
    const lastCal = document.getElementById('if_lastCal').value;
    let nextCal = document.getElementById('if_nextCal').value;
    // Auto-derive next cal if not provided.
    if (!nextCal && lastCal) {
      const d = new Date(lastCal);
      d.setDate(d.getDate() + calIntDays);
      nextCal = d.toISOString().slice(0,10);
    }
    const linkedTests = Array.from(document.querySelectorAll('.if_test:checked')).map(cb => cb.value);
    const inst = {
      id: existingId || uid('i'),
      name,
      model: document.getElementById('if_model').value.trim(),
      serial: document.getElementById('if_serial').value.trim(),
      location: document.getElementById('if_location').value.trim(),
      calIntDays,
      lastCal,
      nextCal,
      status: document.getElementById('if_status').value,
      tests: linkedTests
    };
    await DB.put('instruments', inst);
    await DB.audit(existingId?'UPDATE':'CREATE', 'instrument', inst.id, null, inst);
    toast(existingId ? 'Instrument updated' : 'Instrument added', 'ok');
    limsGo('instruments');
  };

  window.limsDeleteInstrument = async function(id) {
    if (limsOwnerOnly('delete an instrument')) return;
    if (!confirm('Delete this instrument? Calibration history linked to it will keep the reference but the instrument record will be removed.')) return;
    await DB.del('instruments', id);
    await DB.audit('DELETE', 'instrument', id, null, null);
    toast('Instrument deleted', 'ok');
    render();
  };

  // ── DOCUMENT FORM ───────────────────────────────────────
  async function renderDocumentForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const d = id ? (await DB.get('documents', id)) : {
      id:'', code:'', title:'', type:'SOP', ver:'1.0', effective: localDay(), review:'',
      owner: (S.currentUser ? S.currentUser.id : ''), status:'draft', content:''
    };
    if (id && !d) { root.innerHTML = `<div class="lims-empty">Document not found</div>`; return; }
    const users = await DB.all('users');
    const types = ['SOP','QM','Form','Policy','Work Instruction','Method','Quality Manual','Other'];
    const statuses = ['draft','approved','retired'];
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Documents',view:'documents'},{label:isNew?'Add document':'Edit '+(d.code||d.title),view:'document-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add controlled document':'Edit '+esc(d.code||d.title)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Document details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Code</label><input id="df_code" class="lims-search" value="${esc(d.code)}" placeholder="e.g. SOP-001"></div>
          <div class="lims-field lims-field-wide"><label>Title *</label><input id="df_title" class="lims-search" value="${esc(d.title)}" placeholder="e.g. Sample receipt and chain of custody"></div>
          <div class="lims-field"><label>Type</label>
            <select id="df_type" class="lims-search">
              ${types.map(t=>`<option value="${esc(t)}" ${d.type===t?'selected':''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Version</label><input id="df_ver" class="lims-search" value="${esc(d.ver)}" placeholder="e.g. 1.0"></div>
          <div class="lims-field"><label>Effective date</label><input id="df_effective" type="date" class="lims-search" value="${esc(String(d.effective||'').slice(0,10))}"></div>
          <div class="lims-field"><label>Review by</label><input id="df_review" type="date" class="lims-search" value="${esc(String(d.review||'').slice(0,10))}"></div>
          <div class="lims-field"><label>Owner</label>
            <select id="df_owner" class="lims-search">
              <option value="">— unassigned —</option>
              ${users.map(u=>`<option value="${esc(u.id)}" ${d.owner===u.id?'selected':''}>${esc(u.name)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Status</label>
            <select id="df_status" class="lims-search">
              ${statuses.map(s=>`<option value="${esc(s)}" ${d.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Document content</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">
          Type or paste the SOP body here. Save it once, then anyone with access can view it on screen and print or download a branded PDF — no more chasing Word files around.
        </p>
        <p style="color:#6b7684;font-size:12px;margin:0 0 6px;">
          <strong>Light formatting:</strong>
          <code>## Heading</code> · <code>### Sub-heading</code> · <code>**bold**</code> · <code>*italic*</code> · <code>- bullet</code> · <code>1. numbered</code> · blank line = new paragraph
        </p>
        <textarea id="df_content" class="lims-search"
          style="width:100%;min-height:340px;font-family:inherit;line-height:1.5;padding:12px;font-size:14px;resize:vertical;"
          placeholder="## Purpose&#10;Describe what this SOP covers.&#10;&#10;## Scope&#10;Who and what it applies to.&#10;&#10;## Procedure&#10;1. First step&#10;2. Second step&#10;3. Third step&#10;&#10;## References&#10;- SANS 241:2015&#10;- ISO/IEC 17025">${esc(d.content||'')}</textarea>
      </div>
      <div class="lims-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveDocument(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save document</button>
          ${isNew?'':`<button class="lims-btn ghost" onclick="limsDocumentPdf('${escJs(id)}')">🖨️ Print PDF</button>`}
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveDocument = async function(existingId) {
    if (saveStopped(existingId, 'a document')) return;
    const title = document.getElementById('df_title').value.trim();
    if (!title) { toast('Title is required', 'warn'); return; }
    const doc = {
      id: existingId || uid('doc'),
      code: document.getElementById('df_code').value.trim(),
      title,
      type: document.getElementById('df_type').value,
      ver:  document.getElementById('df_ver').value.trim(),
      effective: document.getElementById('df_effective').value,
      review: document.getElementById('df_review').value,
      owner: document.getElementById('df_owner').value || null,
      status: document.getElementById('df_status').value,
      content: (document.getElementById('df_content').value || '').trim()
    };
    await DB.put('documents', doc);
    await DB.audit(existingId?'UPDATE':'CREATE', 'document', doc.id, null, doc);
    toast(existingId ? 'Document updated' : 'Document added', 'ok');
    limsGo('documents');
  };

  window.limsDeleteDocument = async function(id) {
    if (limsOwnerOnly('delete a document')) return;
    if (!confirm('Delete this controlled document?')) return;
    await DB.del('documents', id);
    await DB.audit('DELETE', 'document', id, null, null);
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
    const rd = d.review ? daysBetween(new Date(), d.review) : null;
    const revChip = rd == null ? chip('No date','warn') : (rd < 0 ? chip('Overdue','fail') : (rd < 90 ? chip('Due '+rd+'d','warn') : chip('OK','ok')));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Documents',view:'documents'},{label:d.code||d.title,view:'document',params:{id:d.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(d.code?d.code+' · ':'')}${esc(d.title)}</h2>
        ${chip(d.status, d.status==='approved'?'ok':'warn')}
        <div style="flex:1"></div>
        ${d.content?`<button class="lims-btn primary" onclick="limsDocumentPdf('${escJs(d.id)}')">🖨️ Print PDF</button>`:''}
        ${limsCanSignOff()?`<button class="lims-btn ghost" onclick="limsGo('document-form',{id:'${escJs(d.id)}'})">✏️ Edit</button>`:''}
      </div>
      <div class="lims-card">
        <div class="lims-fieldgrid">
          <div class="lims-field"><label>Type</label><div>${esc(d.type)}</div></div>
          <div class="lims-field"><label>Version</label><div>${esc(d.ver)}</div></div>
          <div class="lims-field"><label>Effective</label><div>${fmtDate(d.effective)}</div></div>
          <div class="lims-field"><label>Review by</label><div>${fmtDate(d.review)} ${revChip}</div></div>
          <div class="lims-field"><label>Owner</label><div>${esc(userMap[d.owner]||'—')}</div></div>
          <div class="lims-field"><label>Status</label><div>${esc(d.status)}</div></div>
        </div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Document body</div>
        ${d.content
          ? `<div class="hg-doc-body" style="line-height:1.6;font-size:14.5px;">${rendered}</div>`
          : '<div class="lims-empty">No content has been written yet — click ✏️ Edit to add the SOP text.</div>'}
      </div>
    `;
  }

  // Markdown-light renderer — same flavour as the Academy module.
  // Supports: ## h3, ### h4, **bold**, *italic*, `code`, - / 1. lists, paragraphs.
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
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g,     '<em>$1</em>')
      .replace(/`([^`]+)`/g,     '<code>$1</code>');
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
      if (/^\d+\.\s/.test(line)){flushPara(); if (inUl) { out.push('</ul>'); inUl=false; } if (!inOl) { out.push('<ol style="margin:8px 0 8px 24px;">'); inOl = true; } out.push('<li>' + inline(line.replace(/^\d+\.\s/, '')) + '</li>'); continue; }
      // accumulate paragraph
      closeLists();
      paraBuf.push(line);
    }
    flushPara(); closeLists();
    return out.join('\n');
  }

  // ── DOCUMENT PDF GENERATOR ──────────────────────────────
  // Branded PDF with header, footer, page numbers. Markdown-light body.
  window.limsDocumentPdf = async function(id) {
    const d = await DB.get('documents', id);
    if (!d) return;
    if (!window.jspdf || !window.jspdf.jsPDF) {
      toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.', 'warn');
      return;
    }
    const users = await DB.all('users');
    const userMap = Object.fromEntries(users.map(u=>[u.id,u.name]));
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });

    const PAGE_W = pdf.internal.pageSize.getWidth();
    const PAGE_H = pdf.internal.pageSize.getHeight();
    const MARGIN = 48;
    const CYAN  = [0, 177, 202];
    const NAVY  = [26, 61, 158];
    const GREY  = [60, 60, 60];
    const SOFT  = [120, 120, 120];

    let pageNum = 1;
    const drawHeader = () => {
      pdf.setFillColor.apply(pdf, NAVY);
      pdf.rect(0, 0, PAGE_W, 80, 'F');
      pdf.setFillColor.apply(pdf, CYAN);
      pdf.rect(0, 80, PAGE_W, 4, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(20);
      const lab = limsLab();   // the account's own name; Hadron's web address only on Hadron's documents
      pdf.text((lab.name || 'Laboratory').toUpperCase().slice(0, 40), MARGIN, 38);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      pdf.text(d.type + ' · ' + (d.code || 'Untitled'), MARGIN, 56);
      pdf.setFontSize(9);
      if (lab.web) pdf.text(lab.web, MARGIN, 70);
      // Status pill on the right
      pdf.setFontSize(9);
      pdf.text('Version ' + (d.ver||'—') + '   ·   Status: ' + (d.status||'—'), PAGE_W - MARGIN, 70, { align: 'right' });
    };
    const drawFooter = () => {
      pdf.setTextColor.apply(pdf, SOFT);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      const printedAt = fmtDT(new Date().toISOString());
      pdf.text('Controlled when viewed in LIMS. Printed copy is uncontrolled. Printed: ' + printedAt, MARGIN, PAGE_H - 30);
      pdf.text('Page ' + pageNum, PAGE_W - MARGIN, PAGE_H - 30, { align: 'right' });
    };
    const newPage = () => {
      drawFooter();
      pdf.addPage();
      pageNum++;
      drawHeader();
    };

    drawHeader();
    let y = 110;

    // Title block
    pdf.setTextColor.apply(pdf, GREY);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    const titleLines = pdf.splitTextToSize(d.title || 'Untitled', PAGE_W - MARGIN * 2);
    titleLines.forEach(line => { pdf.text(line, MARGIN, y); y += 22; });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor.apply(pdf, SOFT);
    const meta = [];
    if (d.effective) meta.push('Effective: ' + fmtDate(d.effective));
    if (d.review)    meta.push('Review by: ' + fmtDate(d.review));
    if (d.owner && userMap[d.owner]) meta.push('Owner: ' + userMap[d.owner]);
    if (meta.length) { pdf.text(meta.join('   ·   '), MARGIN, y); y += 18; }
    y += 8;

    // Body — render markdown-light into the PDF flow
    const writeLine = (text, opts) => {
      opts = opts || {};
      pdf.setFont('helvetica', opts.bold ? 'bold' : 'normal');
      pdf.setFontSize(opts.size || 11);
      pdf.setTextColor.apply(pdf, opts.color || GREY);
      const wrapped = pdf.splitTextToSize(text, PAGE_W - MARGIN * 2 - (opts.indent||0));
      const lineHeight = (opts.size || 11) * 1.32;
      for (const line of wrapped) {
        if (y > PAGE_H - 50) newPage(), y = 110;
        pdf.text(line, MARGIN + (opts.indent||0), y);
        y += lineHeight;
      }
    };

    const stripMd = (s) => s
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1');

    const lines = (d.content || '').split(/\r?\n/);
    let inList = false;
    let listIdx = 0;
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
      if (!line) { flushPara(); inList = false; listIdx = 0; y += 4; continue; }
      if (/^### /.test(line)) { flushPara(); y += 6; writeLine(stripMd(line.slice(4)), { bold: true, size: 12, color: NAVY }); y += 2; continue; }
      if (/^## /.test(line))  { flushPara(); y += 10; writeLine(stripMd(line.slice(3)), { bold: true, size: 14, color: NAVY }); y += 4; continue; }
      if (/^# /.test(line))   { flushPara(); y += 12; writeLine(stripMd(line.slice(2)), { bold: true, size: 16, color: GREY }); y += 6; continue; }
      if (/^[-*] /.test(line)){ flushPara(); writeLine('•  ' + stripMd(line.slice(2)), { size: 11, indent: 14 }); inList = true; continue; }
      if (/^\d+\.\s/.test(line)){ flushPara(); listIdx++; writeLine(listIdx + '.  ' + stripMd(line.replace(/^\d+\.\s/,'')), { size: 11, indent: 14 }); inList = true; continue; }
      paraBuf.push(line);
    }
    flushPara();

    drawFooter();
    const filename = ((d.code || d.title || 'document').replace(/[^A-Za-z0-9_-]+/g,'_')) + '_v' + (d.ver||'1') + '.pdf';
    pdf.save(filename);
  };

  // ── INVENTORY (reagents / consumables) FORM ─────────────
  async function renderInventoryForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const it = id ? (await DB.get('inventory', id)) : {
      id:'', name:'', lot:'', supplier:'', received: localDay(), expiry:'',
      qty: 0, unit:'mL', min: 0, storage:'Room Temp', coa:false, notes:''
    };
    if (id && !it) { root.innerHTML = `<div class="lims-empty">Reagent not found</div>`; return; }
    const list = await DB.all('inventory');
    const existingUnits    = [...new Set(list.map(x=>x.unit).filter(Boolean))];
    const existingStorages = [...new Set(list.map(x=>x.storage).filter(Boolean))];
    const units    = [...new Set([...existingUnits,    'mL','L','g','kg','sachets','set','tablets','units','vials'])];
    const storages = [...new Set([...existingStorages, 'Room Temp','+4 °C','-20 °C','-80 °C','Dry','Dark, cool','Flammable cabinet','Acid cabinet','Reagent shelf'])];
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Inventory',view:'inventory'},{label:isNew?'Add reagent':'Edit '+it.name,view:'inventory-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add new reagent / consumable':'Edit '+esc(it.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Reagent details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>Name *</label><input id="rf_name" class="lims-search" value="${esc(it.name)}" placeholder="e.g. pH Buffer 7.00"></div>
          <div class="lims-field"><label>Lot / batch</label><input id="rf_lot" class="lims-search" value="${esc(it.lot)}" placeholder="e.g. PH7-2025-118"></div>
          <div class="lims-field"><label>Supplier</label><input id="rf_supplier" class="lims-search" value="${esc(it.supplier)}" placeholder="e.g. Hanna, Hach, Merck"></div>
          <div class="lims-field"><label>Received</label><input id="rf_received" type="date" class="lims-search" value="${esc(String(dateOf(it.received)||'').slice(0,10))}"></div>
          <div class="lims-field"><label>Expiry</label><input id="rf_expiry" type="date" class="lims-search" value="${esc(String(dateOf(it.expiry)||'').slice(0,10))}"></div>
          <div class="lims-field"><label>Quantity</label><input id="rf_qty" type="number" step="any" min="0" class="lims-search" value="${esc(it.qty!=null?it.qty:0)}"></div>
          <div class="lims-field"><label>Unit</label>
            <select id="rf_unit" class="lims-search">
              ${units.map(u=>`<option value="${esc(u)}" ${it.unit===u?'selected':''}>${esc(u)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Min stock (re-order trigger)</label><input id="rf_min" type="number" step="any" min="0" class="lims-search" value="${esc(it.min!=null?it.min:0)}"></div>
          <div class="lims-field"><label>Storage</label>
            <select id="rf_storage" class="lims-search">
              ${storages.map(s=>`<option value="${esc(s)}" ${it.storage===s?'selected':''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
          <div class="lims-field"><label>Certificate of Analysis on file</label>
            <select id="rf_coa" class="lims-search">
              <option value="false" ${!it.coa?'selected':''}>No</option>
              <option value="true"  ${ it.coa?'selected':''}>Yes</option>
            </select>
          </div>
          <div class="lims-field lims-field-wide"><label>Notes</label><input id="rf_notes" class="lims-search" value="${esc(it.notes||'')}" placeholder="Anything operators should know"></div>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveInventory(${isNew?'null':jsId(it.id)})">💾 Save reagent</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
        <p style="font-size:12px;color:#6b7684;margin-top:10px;">When stock drops below the min, it'll show a "Low stock" chip on the Inventory list and trigger an alert on the LIMS Dashboard. When expiry is within 30 days, the same happens with a yellow "Expires Xd" chip.</p>
      </div>
    `;
  }

  window.limsSaveInventory = async function(existingId) {
    if (saveStopped(existingId, 'a reagent')) return;
    const name = document.getElementById('rf_name').value.trim();
    if (!name) { toast('Reagent name is required', 'warn'); return; }
    const it = {
      id: existingId || uid('inv'),
      name,
      lot: document.getElementById('rf_lot').value.trim(),
      supplier: document.getElementById('rf_supplier').value.trim(),
      received: document.getElementById('rf_received').value,
      expiry:   document.getElementById('rf_expiry').value,
      qty: parseFloat(document.getElementById('rf_qty').value) || 0,
      unit: document.getElementById('rf_unit').value,
      min: parseFloat(document.getElementById('rf_min').value) || 0,
      storage: document.getElementById('rf_storage').value,
      coa: document.getElementById('rf_coa').value === 'true',
      notes: document.getElementById('rf_notes').value.trim()
    };
    await DB.put('inventory', it);
    await DB.audit(existingId?'UPDATE':'CREATE', 'inventory', it.id, null, it);
    toast(existingId ? 'Reagent updated' : 'Reagent added', 'ok');
    limsGo('inventory');
  };

  window.limsDeleteInventory = async function(id) {
    if (limsOwnerOnly('delete a reagent')) return;
    if (!confirm('Delete this reagent from inventory? Historical worksheet references will keep the lot number.')) return;
    await DB.del('inventory', id);
    await DB.audit('DELETE', 'inventory', id, null, null);
    toast('Reagent deleted', 'ok');
    render();
  };

  // ── TEST PROFILES (named bundles of tests) ──────────────
  async function renderTestProfiles(root) {
    const profiles = await DB.all('profiles');
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Test Profiles',view:'profiles'}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">Test Profiles <span class="lims-count">${profiles.length}</span></h2>
        ${limsCanAddResult()?`<button class="lims-btn primary" onclick="limsGo('profile-form',{})">➕ Add profile</button>`:''}
      </div>
      <table class="lims-table">
        <thead><tr><th>Name</th><th>Description</th><th>Tests</th><th></th></tr></thead>
        <tbody>${profiles.length ? profiles.map(p=>`
          <tr>
            <td onclick="limsGo('profile',{id:'${escJs(p.id)}'})"><strong>${esc(p.name)}</strong></td>
            <td onclick="limsGo('profile',{id:'${escJs(p.id)}'})">${esc(p.description||'')}</td>
            <td onclick="limsGo('profile',{id:'${escJs(p.id)}'})">${esc((p.testIds||p.tests||[]).length)} tests</td>
            <td style="white-space:nowrap;">
              ${limsCanSignOff()?`<button class="lims-btn ghost" onclick="event.stopPropagation();limsGo('profile-form',{id:'${escJs(p.id)}'})">✏️</button>
              <button class="lims-btn ghost" onclick="event.stopPropagation();limsDeleteTestProfile('${escJs(p.id)}')">🗑️</button>`:''}
            </td>
          </tr>`).join('') : '<tr><td colspan="4" class="lims-empty">No profiles yet — click ➕ Add profile to bundle some tests together.</td></tr>'}</tbody>
      </table>
    `;
  }

  async function renderTestProfileDetail(root) {
    const p = await DB.get('profiles', S.params.id);
    if (!p) { root.innerHTML = `<div class="lims-empty">Profile not found</div>`; return; }
    const tests = await DB.all('tests');
    const testMap = Object.fromEntries(tests.map(t=>[t.id,t]));
    const linked = (p.testIds||p.tests||[]).map(id=>testMap[id]).filter(Boolean);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Test Profiles',view:'profiles'},{label:p.name,view:'profile',params:{id:p.id}}])}
      <div class="lims-toolbar">
        <h2 class="lims-title">${esc(p.name)}</h2>
        ${limsCanSignOff()?`<button class="lims-btn primary" onclick="limsGo('profile-form',{id:'${escJs(p.id)}'})">✏️ Edit</button>`:''}
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Description</div>
        <div>${esc(p.description||'—')}</div>
      </div>
      <div class="lims-card">
        <div class="lims-section-title">Tests in this profile (${linked.length})</div>
        <table class="lims-table compact">
          <thead><tr><th>Code</th><th>Name</th><th>Method</th><th>Unit</th><th>Risk class</th></tr></thead>
          <tbody>${linked.length ? linked.map(t=>`
            <tr onclick="limsGo('test',{id:'${escJs(t.id)}'})">
              <td><strong>${esc(t.code)}</strong></td>
              <td>${esc(t.name)}</td>
              <td>${esc(t.method)}</td>
              <td>${esc(t.unit)}</td>
              <td>${esc(t.sans241||'—')}</td>
            </tr>`).join('') : '<tr><td colspan="5" class="lims-empty">No tests in this profile yet.</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  async function renderTestProfileForm(root) {
    const id = S.params.id || null;
    const isNew = !id;
    const p = id ? (await DB.get('profiles', id)) : { id:'', name:'', description:'', testIds:[] };
    if (id && !p) { root.innerHTML = `<div class="lims-empty">Profile not found</div>`; return; }
    const tests = await DB.all('tests');
    const cats = [...new Set(tests.map(t=>t.category).filter(Boolean))].sort();
    const linked = new Set(p.testIds || p.tests || []);
    root.innerHTML = `
      ${breadcrumb([{label:'LIMS',view:'hub'},{label:'Test Profiles',view:'profiles'},{label:isNew?'Add profile':'Edit '+p.name,view:'profile-form'}])}
      <div class="lims-toolbar"><h2 class="lims-title">${isNew?'Add test profile':'Edit '+esc(p.name)}</h2></div>
      <div class="lims-card">
        <div class="lims-section-title">Profile details</div>
        <div class="lims-fieldgrid">
          <div class="lims-field lims-field-wide"><label>Name *</label><input id="pf_name" class="lims-search" value="${esc(p.name)}" placeholder="e.g. Potable water — full SANS 241"></div>
          <div class="lims-field lims-field-wide"><label>Description</label><input id="pf_description" class="lims-search" value="${esc(p.description)}" placeholder="When to use this profile"></div>
        </div>
        <div class="lims-section-title" style="margin-top:18px;">Tests in this profile</div>
        <p style="color:#6b7684;font-size:13px;margin:0 0 8px;">Tick all the tests that should run when this profile is selected on a sample.</p>
        <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <button class="lims-btn ghost" type="button" onclick="document.querySelectorAll('.pf_test').forEach(c=>c.checked=true);">Select all</button>
          <button class="lims-btn ghost" type="button" onclick="document.querySelectorAll('.pf_test').forEach(c=>c.checked=false);">Clear all</button>
        </div>
        <div style="max-height:380px;overflow-y:auto;border:1px solid var(--border,rgba(0,0,0,0.08));padding:10px;border-radius:8px;">
          ${cats.map(cat=>`
            <div style="margin-bottom:14px;">
              <div style="font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;opacity:0.7;margin-bottom:6px;">${esc(cat)}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;">
                ${tests.filter(t=>t.category===cat).map(t=>`
                  <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;">
                    <input type="checkbox" class="pf_test" value="${esc(t.id)}" ${linked.has(t.id)?'checked':''}>
                    <span><strong>${esc(t.code)}</strong> · ${esc(t.name)}</span>
                  </label>`).join('')}
              </div>
            </div>
          `).join('') || '<div style="opacity:0.6;">No tests in catalogue yet — add some under Tests first.</div>'}
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="lims-btn primary" onclick="limsSaveTestProfile(${isNew?'null':"'"+escJs(id)+"'"})">💾 Save profile</button>
          <button class="lims-btn ghost" onclick="limsBack()">Cancel</button>
        </div>
      </div>
    `;
  }

  window.limsSaveTestProfile = async function(existingId) {
    if (saveStopped(existingId, 'a test profile')) return;
    const name = document.getElementById('pf_name').value.trim();
    if (!name) { toast('Name is required', 'warn'); return; }
    const testIds = Array.from(document.querySelectorAll('.pf_test:checked')).map(cb => cb.value);
    const p = {
      id: existingId || uid('p'),
      name,
      description: document.getElementById('pf_description').value.trim(),
      testIds
    };
    await DB.put('profiles', p);
    await DB.audit(existingId?'UPDATE':'CREATE', 'profile', p.id, null, p);
    toast(existingId ? 'Profile updated' : 'Profile added', 'ok');
    limsGo('profiles');
  };

  window.limsDeleteTestProfile = async function(id) {
    if (limsOwnerOnly('delete a test profile')) return;
    if (!confirm('Delete this test profile?')) return;
    await DB.del('profiles', id);
    await DB.audit('DELETE', 'profile', id, null, null);
    toast('Profile deleted', 'ok');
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
    S.view = 'hub'; S.stack = []; S.params = {};
    render(0);
  };

  // Opt-in: load the standard SANS 241 test catalogue (button in the Tests view).
  window.limsLoadCatalogue = async function() {
    if (limsOwnerOnly('load the standard tests')) return;
    await SEED.loadCatalogue();
    toast('Loaded the standard SANS 241 test catalogue', 'ok');
    render();
  };

})();
