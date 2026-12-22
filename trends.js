/*
 * Hadron Group — Trends & Reports
 *
 * Traces water-quality measurements over time: field readings from Service Reports, and lab results.
 *  - Reads local reports (localStorage 'hadron_sr') + the whole org's cloud reports
 *    (public.service_reports, RLS org-scoped) so a manager sees every teammate's field data.
 *  - Lab results (v194): what the certificates of the labs this account is linked to printed (rpc hg_portal_results), and
 *    this organisation's own authorised results when it runs its own LIMS (the LIMS records on this phone, which lims-sync
 *    keeps in step with the server). Each is labelled "Lab" with its certificate, drawn with its own marker (a diamond, on a
 *    dashed line), and Source shows field readings, lab results or both. A result in words ("Absent") is listed, not charted.
 *  - Flattens each report's points[].tests[] into readings keyed by the STABLE parameter id
 *    (test.id, e.g. 't-ph'); each reading carries the spec limits snapshotted at save time.
 *  - Pick Customer -> Site -> Sample point -> Parameter -> date range and see the values charted
 *    over time against their pass/fail spec band, with stats + a readings table.
 *  - Export a branded PDF report + a CSV for the selection.
 *
 * Self-contained (own esc/LS helpers); uses only window globals (HG_SUPA, jspdf, showToast,
 * hgMakeSearchable). Charts are hand-drawn theme-aware SVG so they work offline (no chart lib).
 * Entry point window.hgTrendsOpen() is called by index.html's openWindow('trends').
 */
(function () {
  'use strict';

  // ── helpers ─────────────────────────────────────────────
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (_) { return d; } } };
  function toast(m) { if (window.showToast) window.showToast(m); }
  function num(v) { if (v === '' || v == null) return null; const n = parseFloat(typeof v === 'string' && /^\s*-?\d+,\d+\s*$/.test(v) ? v.replace(',', '.') : v); return isFinite(n) ? n : null; }
  // A reading's "<" (below the reporting limit): typed in the value ("<0.001") or kept next to it.
  function under(t) { return t.qualifier === '<' || (typeof t.value === 'string' && /^\s*</.test(t.value)); }
  // A reading as it was measured (trace metals too: 0.004, not 0), an average to three figures below 1, two decimals from there.
  // (q: true or '<' below the reporting limit, '>' more than the method measures)
  function show(n, q) { return n == null ? '—' : (q === '>' ? '>' : q ? '<' : '') + String(parseFloat(Number(n).toPrecision(6))); }
  // A reading as it is shown: a lab result as its certificate printed it ("7.10", "<0.001", "Absent"), a field reading as measured.
  function valText(r) {
    if (r.lab && r.text) return r.text;
    return r.value == null ? (r.text || '—') : show(r.value, r.over ? '>' : r.under);
  }
  function showAvg(n) { return n == null ? '—' : String(Math.abs(n) >= 1 ? round(n, 2) : parseFloat(Number(n).toPrecision(3))); }
  function fmtDate(d) { if (!d) return '—'; if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return d; const x = new Date(d); if (isNaN(x)) return String(d).slice(0, 10); const p = (n) => String(n).padStart(2, '0'); return x.getFullYear() + '-' + p(x.getMonth() + 1) + '-' + p(x.getDate()); }   // the phone's own calendar day
  // Smallest and largest of a list (Math.min.apply runs out of stack on very long lists).
  function lowHigh(vals) { let lo = Infinity, hi = -Infinity; for (let i = 0; i < vals.length; i++) { const v = vals[i]; if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; }
  // The limits of the newest reading that has them (rows are oldest first).
  function newestSpec(rows) { let min = null, max = null; for (let i = rows.length - 1; i >= 0 && (min == null || max == null); i--) { if (min == null && rows[i].specMin != null) min = rows[i].specMin; if (max == null && rows[i].specMax != null) max = rows[i].specMax; } return { min, max }; }
  function round(n, p) { const f = Math.pow(10, p == null ? 2 : p); return Math.round(n * f) / f; }

  function themeColors() {
    const cs = getComputedStyle(document.documentElement);
    const g = (name, fb) => { const v = (cs.getPropertyValue(name) || '').trim(); return v || fb; };
    return {
      text:    g('--text', '#1d262d'),
      muted:   g('--muted', '#7a8794'),
      border:  g('--border', '#ccd3da'),
      surface: g('--surface', '#ffffff'),
      accent:  g('--accent', '#3AAEDB'),
      accent2: g('--accent-2', '#F5A623'),
      danger:  g('--danger', '#F87171'),
      success: g('--success', '#34D399')
    };
  }
  // Distinct series palette (built off the brand accents, cycled).
  const SERIES_COLORS = ['#3AAEDB', '#F5A623', '#8E7CC3', '#5FB878', '#E4785B', '#4A7CB5', '#C0507A', '#7A8794'];

  // ── data ────────────────────────────────────────────────
  let _readings = null;   // cached flat readings
  let _lastLoad = 0;
  let _partial = false;      // the server could not be reached: only this phone's reports are shown
  let _labFailed = false;    // the linked labs' certificates (hg_portal_results) couldn't be read
  let _loadSeq = 0;          // only the newest load may replace the readings
  const CLOUD_WAIT_MS = 12000;

  // The server answers at most 1000 rows per request: read page after page, after the last id seen (a report
  // added meanwhile can't shift a page). { rows } on success, { rejected: true } when the server refused this
  // select (400), null when the read failed.
  async function readAll(cols) {
    const PAGE = 1000, out = [];
    let after = null;
    for (;;) {
      let q = window.HG_SUPA.from('service_reports').select(cols).order('id', { ascending: true }).limit(PAGE);
      if (after !== null) q = q.gt('id', after);
      const res = await q;
      if (!res || res.error || !Array.isArray(res.data)) return (res && res.status === 400) ? { rejected: true } : null;
      for (const r of res.data) out.push(r);
      if (res.data.length !== PAGE) return { rows: out };   // a short page is the last; a longer one means no paging was applied
      const next = res.data[res.data.length - 1].id;
      if (next == null || next === after) return null;   // no progress: never loop on a bad answer
      after = next;
    }
  }

  async function fetchCloudReports() {
    if (!window.HG_SUPA) return [];
    try {
      // Light: pull just the readings (points) + identity keys, NOT the base64 photos/signature.
      // + which report it amends (that one gives way to it), and deleted_at (an owner removed it: not plotted). Asked
      // without deleted_at when the server refuses it (before migration 0020).
      // (+ status and when it was submitted: an amendment counts once it is submitted, the latest of a report's)
      const LIGHT = 'id, status, report_date, site, customer_name, points:payload->points, p_siteId:payload->>siteId, p_customerId:payload->>customerId, p_customerName:payload->>customerName, p_date:payload->>date, p_amendsId:payload->amends->>id, p_submittedAt:payload->>submittedAt';
      let r = await readAll(LIGHT + ', deleted_at');
      if (r && r.rejected) r = await readAll(LIGHT);
      if (r && r.rows) return r.rows;
      if (!r || !r.rejected) return null;   // only a rejected select is retried with the whole payload (photos and all)
      // Fallback: some PostgREST configs differ — pull the whole payload and extract client-side.
      r = await readAll('id, status, report_date, site, customer_name, payload');
      if (r && r.rows) {
        return r.rows.map(row => ({
          id: row.id, status: row.status || (row.payload && row.payload.status), report_date: row.report_date, site: row.site, customer_name: row.customer_name,
          points: (row.payload && row.payload.points) || [],
          p_siteId: row.payload && row.payload.siteId, p_customerId: row.payload && row.payload.customerId,
          p_customerName: row.payload && row.payload.customerName, p_date: row.payload && row.payload.date,
          p_amendsId: row.payload && row.payload.amends && row.payload.amends.id, p_submittedAt: row.payload && row.payload.submittedAt
        }));
      }
    } catch (_) {}
    return null;   // couldn't reach the server: the caller shows this phone's reports only
  }

  function pointsOf(rep) {
    if (Array.isArray(rep.points) && rep.points.length) return rep.points;
    if (Array.isArray(rep.tests) && rep.tests.length) return [{ name: '', tests: rep.tests }];   // legacy flat report
    return [];
  }
  function localToReading(r) {
    return { id: r.id, date: r.date || r.savedAt, customerId: r.customerId || '', customerName: r.customerName || '',
             siteId: r.siteId || '', site: r.site || '', points: pointsOf(r), amendsId: (r.amends && r.amends.id) || '',
             status: r.status || 'draft', submittedAt: r.submittedAt || '' };
  }
  function cloudToReading(cr) {
    return { id: cr.id, date: cr.p_date || cr.report_date, customerId: cr.p_customerId || '',
             customerName: cr.p_customerName || cr.customer_name || '', siteId: cr.p_siteId || '',
             site: cr.site || '', points: cr.points || [], amendsId: cr.p_amendsId || '',
             status: cr.status || 'draft', submittedAt: cr.p_submittedAt || '' };
  }

  // ── lab results ─────────────────────────────────────────
  const MICRO_UNIT = /\b(cfu|pfu|mpn|oocysts|cysts)\b/i;
  // A value as a lab writes it: "7.10", "<0.001", ">2000", or words ("Absent"). n: the number (null for words), q: its < or >.
  function labValue(v) {
    const s = String(v == null ? '' : v).trim();
    const q = (s.charAt(0) === '<' || s.charAt(0) === '>') ? s.charAt(0) : '';
    const bare = q ? s.slice(1).trim() : s;
    const n = /^[-+]?(\d+[.,]?\d*|[.,]\d+)(e[-+]?\d+)?$/i.test(bare) ? Number(bare.replace(',', '.')) : NaN;
    return isFinite(n) ? { text: s, q, n } : { text: s, q: '', n: null };
  }
  // A time as the server writes it ("2026-12-01 09:30:00+00"), in the form every phone's Date reads.
  function isoish(v) {
    if (!v) return '';
    let s = String(v).trim();
    if (/^\d{4}-\d{2}-\d{2} \d/.test(s)) s = s.replace(' ', 'T');
    return s.replace(/(T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)([+-]\d{2})$/, '$1$2:00');
  }
  const limitOf = (v) => (v === '' || v == null || typeof v === 'boolean') ? null : num(v);
  const verdictOf = (flag) => flag === 'ok' ? true : flag === 'fail' ? false : null;   // in, out, not judged
  // What the certificates of the labs this account is linked to printed (each sample's latest certificate): [] when there are none
  // (or the server has no such function yet), null when the server couldn't be asked.
  async function fetchPortalResults() {
    if (!window.HG_SUPA || typeof window.HG_SUPA.rpc !== 'function') return [];
    try {
      const res = await window.HG_SUPA.rpc('hg_portal_results', { p_since: null });
      if (res && res.error) {
        const code = String(res.error.code || ''), msg = String(res.error.message || '');
        return (code === 'PGRST202' || code === '42883' || /could not find the function/i.test(msg)) ? [] : null;
      }
      return Array.isArray(res && res.data) ? res.data : [];
    } catch (_) { return null; }
  }
  function portalToReadings(list) {
    const out = [];
    list.forEach(x => {
      if (!x || typeof x !== 'object') return;
      const v = labValue(x.value_text);
      if (!v.text) return;
      const lab = String(x.lab || 'Lab'), cust = String(x.customer || '—'), unit = String(x.unit || '');
      out.push({
        reportId: 'cert:' + (x.certificate || ''), date: isoish(x.sampled_at || x.issued_at),
        custKey: 'lab:' + lab + '|' + cust, customerName: cust + ' (' + lab + ')',   // as the lab names this account, and which lab
        siteKey: 'name:—', site: '—',
        point: String(x.point || '').trim() || '(unnamed)',
        paramId: String(x.test_id || x.code || x.name || '?'),
        name: String(x.name || x.code || x.test_id || 'Parameter'), unit,
        value: v.n, text: v.text, under: v.q === '<', over: v.q === '>', micro: MICRO_UNIT.test(unit),
        specMin: limitOf(x.min), specMax: limitOf(x.max), pass: null,
        verdict: verdictOf(x.flag),   // as the certificate judged it
        lab: true, source: 'Lab · ' + (x.coa_no || 'certificate')
      });
    });
    return out;
  }
  // This organisation's own lab (it runs its own LIMS): the result that stands for each sample's test, the latest authorised one
  // (as lims.js currentResult), from the LIMS records on this phone. [] without a LIMS, null when they couldn't be read.
  async function ownLabReadings() {
    const D = window.HG_LIMS_DB;
    if (!D || typeof D.open !== 'function' || typeof D.all !== 'function') return [];
    // (opened only when the LIMS hasn't opened it yet: each open is another connection)
    const read = async () => [await D.all('samples'), await D.all('results'), await D.all('clients'), await D.all('tests')];
    let got;
    try { got = await read(); } catch (_) { try { await D.open(); got = await read(); } catch (e) { return null; } }
    const samples = got[0], results = got[1], clients = got[2], tests = got[3];
    const sById = new Map(), cName = new Map(), tById = new Map(), siteName = new Map();
    (samples || []).forEach(s => { if (s && s.id != null && s.status !== 'rejected') sById.set(String(s.id), s); });
    (clients || []).forEach(c => { if (c && c.id != null) cName.set(String(c.id), c.name || ''); });
    (tests || []).forEach(t => { if (t && t.id != null) tById.set(String(t.id), t); });
    LS.get('hadron_sites', []).forEach(x => { if (x && x.id) siteName.set(String(x.id), x.name || ''); });
    const at = (r) => Date.parse(r.authorised || r.entered || '') || 0;
    const best = new Map();
    (results || []).forEach(r => {
      if (!r || r.status !== 'authorised' || !sById.has(String(r.sampleId))) return;
      const k = String(r.sampleId) + '|' + String(r.testId), c = best.get(k);
      if (!c || at(r) > at(c)) best.set(k, r);
    });
    const vt = (window.HG_LIMS_SYNC && typeof window.HG_LIMS_SYNC.valueText === 'function') ? window.HG_LIMS_SYNC.valueText : null;
    const out = [];
    best.forEach(r => {
      const s = sById.get(String(r.sampleId)), t = tById.get(String(r.testId)) || null;
      // What the sample is held against (lims.js assessOf): "none" is reported, not judged
      const assess = (s.assess === 'limits' || s.assess === 'none') ? s.assess : (/drinking|ground|bore/i.test(String(s.matrix || '')) ? 'limits' : 'none');
      // The limits it was tested against (kept on the result since v189), else the catalogue's while the unit is the same
      const unit = r.unit || (t && t.unit) || '', same = !r.unit || !t || !t.unit || r.unit === t.unit, snap = 'specMin' in r;
      let min = snap ? limitOf(r.specMin) : (t && same ? limitOf(t.specMin) : null);
      let max = snap ? limitOf(r.specMax) : (t && same ? limitOf(t.specMax) : null);
      let v;
      if (r.value == null || r.value === '') v = { text: String(r.text == null ? '' : r.text).trim(), q: '', n: null };   // a result in words
      else {
        const w = vt ? vt(r) : ((r.qualifier === '<' || r.qualifier === '>' ? r.qualifier : '') + String(r.value));
        v = labValue(w);
        if (v.n == null) { const n = num(r.value); v = { text: String(w == null ? '' : w), q: n != null && (r.qualifier === '<' || r.qualifier === '>') ? r.qualifier : '', n }; }
      }
      if (!v.text && v.n == null) return;
      let verdict;   // a number is judged here from its value and limits, as its certificate judges it; a result in words as it was entered
      if (assess === 'none') { min = null; max = null; verdict = null; }
      else if (v.n == null) verdict = verdictOf(r.flag);
      const coaNo = s.coa && s.coa.no ? String(s.coa.no) : '';
      out.push({
        reportId: 'sample:' + s.id, date: s.sampledAt || s.received || r.authorised || r.entered || '',
        custKey: s.clientId ? String(s.clientId) : 'name:—', customerName: (s.clientId && cName.get(String(s.clientId))) || '—',
        siteKey: s.siteId ? String(s.siteId) : 'name:—', site: (s.siteId && siteName.get(String(s.siteId))) || '—',
        point: String(s.point || s.location || '').trim() || '(unnamed)',
        paramId: String(r.testId || r.testCode || r.testName || '?'),
        name: r.testName || (t && t.name) || String(r.testId || 'Parameter'), unit,
        value: v.n, text: v.text, under: v.q === '<', over: v.q === '>',
        micro: !!r.micro || /microb/i.test((t && t.category) || '') || MICRO_UNIT.test(unit),
        specMin: min, specMax: max, pass: null, verdict,
        lab: true, source: 'Lab · ' + (coaNo || ('sample ' + (s.barcode || s.no || s.id)))
      });
    });
    return out;
  }

  async function loadReadings(force) {
    if (_readings && !force && (Date.now() - _lastLoad) < 60000) return _readings;
    const seq = ++_loadSeq;
    const byId = {};
    LS.get('hadron_sr', []).forEach(r => { if (r && r.id) byId[r.id] = localToReading(r); });
    // A slow or dead connection must not leave the screen on "Loading…": after CLOUD_WAIT_MS use this phone's reports.
    // Offline, or signed in but not confirmed by the server yet (auth-ui __hgOfflineSession): don't wait for it.
    const offline = navigator.onLine === false || !!window.__hgOfflineSession;
    const wait = (p) => Promise.race([p, new Promise(res => setTimeout(() => res(null), CLOUD_WAIT_MS))]);
    // The field reports, the linked labs' certificates and this organisation's own lab results, read side by side
    const got = await Promise.all([
      offline ? null : wait(fetchCloudReports()),
      offline ? null : wait(fetchPortalResults()),
      wait(ownLabReadings().catch(() => null))
    ]);
    const cloud = got[0], portal = got[1], own = got[2];
    if (seq !== _loadSeq) return null;   // a newer load (Refresh) has taken over: it draws the screen
    _partial = cloud == null;
    _labFailed = !offline && portal == null;
    (cloud || []).forEach(cr => { if (cr && cr.id && !cr.deleted_at && !byId[cr.id]) byId[cr.id] = cloudToReading(cr); });   // removed by an owner: not plotted
    (cloud || []).forEach(cr => { if (cr && cr.deleted_at) delete byId[cr.id]; });   // …also this phone's copy of it
    // A report that has an amendment gives way to it once the amendment is submitted: the visit once, with the corrected
    // values. An amendment still a draft (no reason given yet, perhaps never submitted) isn't plotted: the submitted report
    // stands until it is. Of several submitted amendments of one report, the latest stands.
    const latest = new Map();   // amended report id -> its latest submitted amendment
    Object.values(byId).forEach(x => {
      if (!x.amendsId || x.status !== 'submitted') return;
      const c = latest.get(x.amendsId);
      if (!c || String(x.submittedAt || '') > String(c.submittedAt || '')) latest.set(x.amendsId, x);
    });

    const out = [];
    Object.values(byId).forEach(rep => {
      if (latest.has(rep.id)) return;                                   // amended
      if (rep.amendsId && latest.get(rep.amendsId) !== rep) return;     // a draft amendment, or an earlier one of the same report
      pointsOf(rep).forEach(pt => {
        const pointName = (pt && pt.name != null ? String(pt.name) : '').trim();   // any member can write a report: a name that isn't text mustn't stop Trends for everyone
        (pt && Array.isArray(pt.tests) ? pt.tests : []).forEach(t => {
          if (!t) return;
          const q = under(t), v = num(q ? String(t.value).replace(/^\s*</, '').trim() : t.value);
          if (v == null) return;                                     // skip blank / non-numeric readings
          out.push({
            reportId: rep.id, date: rep.date,
            custKey: rep.customerId || ('name:' + (rep.customerName || '—')),
            customerName: rep.customerName || rep.customerId || '—',
            siteKey: rep.siteId || ('name:' + (rep.site || '—')),
            site: rep.site || '—',
            point: pointName || '(unnamed)',
            paramId: t.id || t.code || t.name || '?',
            name: t.name || t.code || t.id || 'Parameter', unit: t.unit || '',
            value: v, under: q, micro: /microb/i.test(t.category || '') || /\b(cfu|pfu|mpn)\b/i.test(t.unit || ''), specMin: num(t.specMin), specMax: num(t.specMax),
            pass: (typeof t.pass === 'boolean') ? t.pass : null,
            lab: false, source: 'Field'
          });
        });
      });
    });
    (own || []).forEach(r => out.push(r));
    portalToReadings(Array.isArray(portal) ? portal : []).forEach(r => out.push(r));
    out.sort((a, b) => new Date(a.date) - new Date(b.date));
    _readings = out; _lastLoad = (_partial || _labFailed) ? 0 : Date.now();   // partial: ask the server again next time
    return out;
  }

  function inSpec(r) {
    if (r.lab && r.verdict !== undefined) return r.verdict;   // a lab result as its certificate judged it (null: not judged)
    if (r.value == null) return null;
    const min = r.specMin === 0 ? null : r.specMin;   // a minimum of 0 is no limit, as the lab judges it (lims.js judge)
    if (r.under) {   // "<x", as the lab judges it: in when x is at or below the maximum ("<1" organism for 0), else it can't be said
      if (min == null && r.specMax == null) return null;
      if (min != null && min > 0) return r.value <= min ? false : null;
      return r.specMax == null || r.value <= r.specMax || (r.micro && r.specMax === 0 && r.value <= 1) ? true : null;
    }
    if (r.over) {   // ">x": out when x is at or above the maximum, else it can't be said; with no maximum, in when x is at or above the minimum
      if (r.specMax != null) return r.value >= r.specMax ? false : null;
      return min != null && r.value >= min ? true : null;
    }
    if (typeof r.pass === 'boolean') return r.pass;
    if (min == null && r.specMax == null) return null;         // no spec → not judged
    if (min != null && r.value < min) return false;
    if (r.specMax != null && r.value > r.specMax) return false;
    return true;
  }

  // ── filter option builders ──────────────────────────────
  function uniqBy(rows, keyFn, labelFn) {
    const m = new Map();
    rows.forEach(r => { const k = keyFn(r); if (!m.has(k)) m.set(k, { key: k, label: labelFn(r) }); });
    return Array.from(m.values()).sort((a, b) => String(a.label).localeCompare(String(b.label)));
  }

  // ── state ───────────────────────────────────────────────
  const F = { cust: '', site: '', point: '__all__', param: '', days: 0, src: '' };   // days 0 = all time; src '' field and lab, 'field', 'lab'
  const srcOk = (r) => !F.src || (F.src === 'lab') === !!r.lab;

  function filtered() {
    const now = Date.now();
    return _readings.filter(r =>
      srcOk(r) &&
      (!F.cust || r.custKey === F.cust) &&
      (!F.site || r.siteKey === F.site) &&
      (F.point === '__all__' || r.point === F.point) &&
      (!F.param || r.paramId === F.param) &&
      (!F.days || (now - new Date(r.date).getTime()) <= F.days * 86400000)
    );
  }

  // ── stats ───────────────────────────────────────────────
  function computeStats(rows) {
    if (!rows.length) return null;
    const nums = rows.filter(r => r.value != null);   // a result in words ("Absent") is counted and judged, not measured
    const vals = nums.map(r => r.value);
    const judged = rows.map(inSpec).filter(x => x !== null);
    const breaches = rows.filter(r => inSpec(r) === false).length;
    const last = rows.reduce((a, b) => new Date(a.date) >= new Date(b.date) ? a : b);
    const [lo, hi] = lowHigh(vals), at = (v) => nums.filter(r => r.value === v);
    const anyUnder = nums.some(r => r.under), anyOver = nums.some(r => r.over);
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    return {
      // min, max and average count a "<" reading at its reporting limit (and a ">" one at the most the method measures): the lowest
      // then is below it, the average at most this
      minText: vals.length ? show(lo, at(lo).some(r => r.under) ? '<' : at(lo).every(r => r.over) ? '>' : '') : '—',
      maxText: vals.length ? show(hi, at(hi).some(r => r.over) ? '>' : at(hi).every(r => r.under) ? '<' : '') : '—',
      latestText: valText(last),
      anyUnder, anyOver, anyWords: nums.length < rows.length,
      avgText: avg == null ? '—' : (anyUnder && anyOver ? '≈' : anyUnder ? '≤' : anyOver ? '≥' : '') + showAvg(avg),
      count: rows.length, latest: last.value, latestDate: last.date, latestIn: inSpec(last),
      unit: rows[0].unit,
      min: vals.length ? lo : null, max: vals.length ? hi : null,
      avg,
      breaches, judgedCount: judged.length,
      pctIn: judged.length ? Math.floor((judged.filter(Boolean).length / judged.length) * 100) : null   // floored: one breach is never "100 %"
    };
  }

  // ── chart (theme-aware, offline SVG) ────────────────────
  // One line per sample point and source: a point's lab results in the point's colour, drawn as diamonds on a dashed line.
  // A result in words isn't charted (it is in the readings table).
  function buildSeries(rows) {
    const byKey = new Map(), colorOf = new Map();
    rows.forEach(r => {
      if (r.value == null) return;
      if (!colorOf.has(r.point)) colorOf.set(r.point, SERIES_COLORS[colorOf.size % SERIES_COLORS.length]);
      const k = (r.lab ? 'lab|' : 'field|') + r.point;
      if (!byKey.has(k)) byKey.set(k, { name: r.lab ? r.point + ' (lab)' : r.point, color: colorOf.get(r.point), lab: !!r.lab, points: [] });
      byKey.get(k).points.push(r);
    });
    return Array.from(byKey.values()).map(s => ({
      name: s.name, color: s.color, lab: s.lab,
      points: s.points.slice().sort((a, b) => new Date(a.date) - new Date(b.date))
    }));
  }

  // Drawn at the width it is shown at (meta.width; about 300 px on a phone), so its labels stay 10-11 px
  // instead of shrinking with a fixed 760-wide drawing. The PDF uses the full 760 x 360.
  function chartSvg(series, spec, meta, colors) {
    const C = colors || themeColors();
    // Drop readings with an unparseable date — they can't be placed on the time axis, and one NaN
    // time would poison tMin/tMax and blank the whole chart for that one bad report.
    series = series.map(function (s) { return { name: s.name, color: s.color, lab: !!s.lab, points: s.points.filter(function (p) { return p.value != null && isFinite(new Date(p.date).getTime()); }) }; }).filter(function (s) { return s.points.length; });
    const W = Math.max(230, Math.min(760, Math.round((meta && meta.width) || 760)));
    const small = W < 500, FS = small ? 11 : 10, H = small ? 250 : 360;
    const NS = 'xmlns="http://www.w3.org/2000/svg"';   // needed when the PDF loads it as an image
    const all = [];
    series.forEach(s => s.points.forEach(p => all.push(p)));
    if (!all.length) return `<svg ${NS} viewBox="0 0 ${W} ${H}" width="100%"></svg>`;

    let [vMin, vMax] = lowHigh(all.map(p => p.value));
    if (spec && spec.min != null) vMin = Math.min(vMin, spec.min);
    if (spec && spec.max != null) vMax = Math.max(vMax, spec.max);
    if (vMin === vMax) { const d = Math.abs(vMin) >= 1 ? 1 : (Math.abs(vMin) / 2 || 1); vMin -= d; vMax += d; }   // (a flat trace value keeps its scale)
    const pad = (vMax - vMin) * 0.08; vMin -= pad; vMax += pad;
    const span = vMax - vMin;
    const dp = span > 20 ? 0 : span > 2 ? 1 : span > 0.2 ? 2 : span > 0.02 ? 3 : span > 0.002 ? 4 : span > 0.0002 ? 5 : 6;   // tick labels as short as the range allows (trace values too)
    const yticks = small ? 4 : 5;
    const yLabels = [];
    for (let i = 0; i <= yticks; i++) yLabels.push(vMin + (i / yticks) * (vMax - vMin));
    const labelW = Math.max.apply(null, yLabels.map(v => String(round(v, dp)).length)) * FS * 0.6;

    // Legend (more than one sample point) laid out first: its rows decide the bottom margin.
    const unitRoom = meta && meta.unit ? FS + 6 : 2;
    const mL = Math.ceil(labelW + 8 + unitRoom), mR = small ? 10 : 16, mT = 12;
    const legend = [];
    if (series.length > 1) {
      let lx = 0, row = 0, more = 0;
      const room = W - mL - mR, MAXR = small ? 3 : 5;   // the plot keeps its height: the rest become "+N more"
      series.forEach(s => {
        const name = s.name || '(unnamed)';
        const label = name.length > 28 ? name.slice(0, 27) + '…' : name;
        const w = 22 + label.length * FS * 0.6;
        if (lx > 0 && lx + w > room) { lx = 0; row++; }
        if (row >= MAXR) { more++; return; }
        legend.push({ s, label, x: lx, row });
        lx += w;
      });
      if (more) { const last = legend.pop(); legend.push({ s: null, label: '+' + (more + 1) + ' more', x: last.x, row: last.row }); }
    }
    const lRows = legend.length ? legend[legend.length - 1].row + 1 : 0;
    const mB = FS + 10 + (lRows ? 8 + lRows * (FS + 6) : 0);
    const pL = mL, pR = W - mR, pT = mT, pB = H - mB, pW = pR - pL, pH = pB - pT;

    const [tMin, tMax] = lowHigh(all.map(p => new Date(p.date).getTime()));
    const xOf = t => (tMax === tMin) ? pL + pW / 2 : pL + ((t - tMin) / (tMax - tMin)) * pW;
    const yOf = v => pB - ((v - vMin) / (vMax - vMin)) * pH;

    let svg = `<svg ${NS} viewBox="0 0 ${W} ${H}" width="100%" style="max-width:100%;font-family:system-ui,sans-serif;">`;
    svg += `<rect x="${pL}" y="${pT}" width="${pW}" height="${pH}" fill="${C.surface}" stroke="${C.border}"/>`;

    // spec band (in-spec zone) + dashed limit lines
    if (spec && (spec.min != null || spec.max != null)) {
      const yTop = spec.max != null ? yOf(spec.max) : pT;
      const yBot = spec.min != null ? yOf(spec.min) : pB;
      svg += `<rect x="${pL}" y="${yTop}" width="${pW}" height="${Math.max(0, yBot - yTop)}" fill="${C.success}" opacity="0.10"/>`;
      if (spec.max != null) svg += `<line x1="${pL}" y1="${yOf(spec.max)}" x2="${pR}" y2="${yOf(spec.max)}" stroke="${C.danger}" stroke-width="1" stroke-dasharray="5 4"/>`;
      if (spec.min != null) svg += `<line x1="${pL}" y1="${yOf(spec.min)}" x2="${pR}" y2="${yOf(spec.min)}" stroke="${C.danger}" stroke-width="1" stroke-dasharray="5 4"/>`;
    }

    // y gridlines + labels
    yLabels.forEach(v => {
      const y = yOf(v);
      svg += `<line x1="${pL}" y1="${y}" x2="${pR}" y2="${y}" stroke="${C.border}" stroke-width="0.5" opacity="0.6"/>`;
      svg += `<text x="${pL - 6}" y="${y + FS * 0.35}" text-anchor="end" font-size="${FS}" fill="${C.muted}">${round(v, dp)}</text>`;
    });
    // x date labels: 2-3 on a phone, up to 5 otherwise; the end ones anchored so they stay inside
    const xticks = tMax === tMin ? 1 : Math.min(pW < 200 ? 2 : small ? 3 : 5, all.length);   // one moment: one date; each label is about 66 px wide
    for (let i = 0; i < xticks; i++) {
      const t = tMin + (xticks === 1 ? 0.5 : i / (xticks - 1)) * (tMax - tMin), x = xOf(t);
      const anchor = xticks === 1 ? 'middle' : i === 0 ? 'start' : i === xticks - 1 ? 'end' : 'middle';
      svg += `<line x1="${x}" y1="${pB}" x2="${x}" y2="${pB + 4}" stroke="${C.muted}"/>`;
      svg += `<text x="${x}" y="${pB + 6 + FS}" text-anchor="${anchor}" font-size="${FS}" fill="${C.muted}">${fmtDate(t)}</text>`;
    }

    // series
    series.forEach(s => {
      const pts = s.points;
      if (pts.length > 1) {
        const d = pts.map(p => `${round(xOf(new Date(p.date).getTime()), 1)},${round(yOf(p.value), 1)}`).join(' ');
        svg += `<polyline points="${d}" fill="none" stroke="${s.color}" stroke-width="2"${s.lab ? ' stroke-dasharray="6 3"' : ''}/>`;
      }
      pts.forEach(p => {
        const bad = inSpec(p) === false, cx = round(xOf(new Date(p.date).getTime()), 1), cy = round(yOf(p.value), 1);
        if (s.lab) {   // a lab result: a diamond
          const h = bad ? 5.5 : 4.5;
          svg += `<polygon points="${cx},${round(cy - h, 1)} ${round(cx + h, 1)},${cy} ${cx},${round(cy + h, 1)} ${round(cx - h, 1)},${cy}" fill="${bad ? C.danger : s.color}" stroke="${C.surface}" stroke-width="1"/>`;
        } else svg += `<circle cx="${cx}" cy="${cy}" r="${bad ? 4 : 3}" fill="${bad ? C.danger : s.color}" stroke="${C.surface}" stroke-width="1"/>`;
      });
    });

    // legend rows under the dates
    legend.forEach(it => {
      const lx = pL + it.x, ly = pB + FS + 14 + it.row * (FS + 6);
      if (it.s) svg += it.s.lab ? `<polygon points="${lx + 5},${ly} ${lx + 10},${ly + 5} ${lx + 5},${ly + 10} ${lx},${ly + 5}" fill="${it.s.color}"/>` : `<rect x="${lx}" y="${ly}" width="10" height="10" fill="${it.s.color}"/>`;
      svg += `<text x="${it.s ? lx + 14 : lx}" y="${ly + 9}" font-size="${FS}" fill="${it.s ? C.text : C.muted}">${esc(it.label)}</text>`;
    });
    // y-axis title (unit)
    if (meta && meta.unit) svg += `<text x="${FS + 2}" y="${pT + pH / 2}" transform="rotate(-90 ${FS + 2} ${pT + pH / 2})" text-anchor="middle" font-size="${FS}" fill="${C.muted}">${esc(meta.unit)}</text>`;
    svg += `</svg>`;
    return svg;
  }

  function opt(list, sel, extra) {
    return (extra || []).concat(list.map(o => ({ key: o.key, label: o.label })))
      .map(o => `<option value="${esc(o.key)}"${o.key === sel ? ' selected' : ''}>${esc(o.label)}</option>`).join('');
  }

  function repopulate() {
    // Source: shown when there are both field readings and lab results
    const anyLab = _readings.some(r => r.lab), anyField = _readings.some(r => !r.lab), both = anyLab && anyField;
    if (!both) F.src = '';
    const sw = document.getElementById('trf_src_wrap'); if (sw) sw.style.display = both ? '' : 'none';
    const se = document.getElementById('trf_src'); if (se) se.value = F.src;
    const rd = _readings.filter(srcOk);
    // customers
    const custs = uniqBy(rd, r => r.custKey, r => r.customerName);
    if (F.cust && !custs.some(c => c.key === F.cust)) F.cust = '';
    // sites within customer
    const siteRows = rd.filter(r => !F.cust || r.custKey === F.cust);
    const sites = uniqBy(siteRows, r => r.siteKey, r => r.site);
    if (F.site && !sites.some(s => s.key === F.site)) F.site = '';
    // points within customer+site
    const ptRows = siteRows.filter(r => !F.site || r.siteKey === F.site);
    const points = uniqBy(ptRows, r => r.point, r => r.point);
    if (F.point !== '__all__' && !points.some(p => p.key === F.point)) F.point = '__all__';
    // params within the above
    const paRows = ptRows.filter(r => F.point === '__all__' || r.point === F.point);
    const newest = new Map(); paRows.forEach(r => newest.set(r.paramId, r));   // rows are oldest first: the last one is the newest
    const params = uniqBy(paRows, r => r.paramId, r => { const n = newest.get(r.paramId) || r; return n.name + (n.unit ? ' (' + n.unit + ')' : ''); });
    if (F.param && !params.some(p => p.key === F.param)) F.param = params.length ? params[0].key : '';
    if (!F.param && params.length) F.param = params[0].key;

    const setSel = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; if (el) { if (window.hgSearchableSync) window.hgSearchableSync(id); } };
    setSel('trf_cust', opt(custs, F.cust, [{ key: '', label: 'All customers' }]));
    setSel('trf_site', opt(sites, F.site, [{ key: '', label: 'All sites' }]));
    setSel('trf_point', opt(points, F.point, [{ key: '__all__', label: 'All sample points' }]));
    setSel('trf_param', opt(params, F.param, []));
    const cs = document.getElementById('trf_cust'), ss = document.getElementById('trf_site');
    if (cs) cs.value = F.cust; if (ss) ss.value = F.site;
    if (window.hgSearchableSync) { window.hgSearchableSync('trf_cust'); window.hgSearchableSync('trf_site'); }
  }

  function partialNote() {
    if (_partial) return '<div class="tr-note" role="status">Showing what is saved on this phone only: the server couldn’t be reached. Tap Refresh to try again.</div>';
    return _labFailed ? '<div class="tr-note" role="status">The lab certificates couldn’t be loaded: the server didn’t answer. Tap Refresh to try again.</div>' : '';
  }

  function renderChartArea() {
    const host = document.getElementById('tr_chartArea'); if (!host) return;
    const rows = filtered();
    if (!F.param) { host.innerHTML = partialNote() + `<p style="color:var(--muted);padding:20px;text-align:center;">No readings yet. They appear here once Service Reports with readings are saved, or lab results come in.</p>`; return; }
    if (!rows.length) { host.innerHTML = partialNote() + `<p style="color:var(--muted);padding:20px;text-align:center;">No readings match this selection.</p>`; return; }
    const series = buildSeries(rows);
    const spec = newestSpec(rows);
    const st = computeStats(rows);
    const chartW = host.clientWidth ? host.clientWidth - 18 : 0;   // the chart box's inside (8 px padding, 1 px border)
    const paramName = rows[rows.length - 1].name, unit = rows[rows.length - 1].unit;   // the newest reading's name (rows: oldest first)

    const stat = (label, val, cls) => `<div class="tr-stat"><div class="tr-stat-v"${cls ? ` style="color:${cls}"` : ''}>${val}</div><div class="tr-stat-l">${esc(label)}</div></div>`;
    const cC = themeColors();
    host.innerHTML = partialNote() + `
      <div style="margin:4px 2px 10px;font-weight:700;font-size:15px;color:var(--text);">${esc(paramName)}${unit ? ` <span style="color:var(--muted);font-weight:400;">(${esc(unit)})</span>` : ''}</div>
      <div class="tr-stats">
        ${stat('Latest', esc(st.latestText) + (st.latestIn === false ? ' ⚠' : ''), st.latestIn === false ? cC.danger : '')}
        ${stat('Readings', st.count)}
        ${stat('Min', esc(st.minText))}
        ${stat('Max', esc(st.maxText))}
        ${stat('Average', esc(st.avgText))}
        ${stat('In spec', st.pctIn == null ? 'n/a' : st.pctIn + '%', st.pctIn != null && st.pctIn < 100 ? cC.danger : cC.success)}
        ${stat('Breaches', st.breaches, st.breaches ? cC.danger : '')}
      </div>
      ${series.length ? `<div style="border:1px solid var(--border);border-radius:10px;padding:8px;background:var(--surface);overflow-x:auto;">${chartSvg(series, spec, { unit, width: chartW || 760 })}</div>`
        : '<p style="color:var(--muted);padding:12px 2px;margin:0;">These results are in words, so there is nothing to chart. They are listed below.</p>'}
      <details style="margin-top:12px;"${series.length ? '' : ' open'}><summary style="cursor:pointer;color:var(--accent-ink);font-weight:600;">Readings (${rows.length})</summary>
        <div style="overflow-x:auto;margin-top:8px;"><table class="tr-table"><thead><tr><th>Date</th><th>Source</th><th>Site</th><th>Point</th><th>Value</th><th>Spec</th><th>Status</th></tr></thead><tbody>
        ${rows.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).map(r => {
          const ok = inSpec(r);
          const specTxt = (r.specMin != null || r.specMax != null) ? `${r.specMin != null ? r.specMin : ''}–${r.specMax != null ? r.specMax : ''}` : '—';
          return `<tr><td>${esc(fmtDate(r.date))}</td><td>${esc(r.source || 'Field')}</td><td>${esc(r.site)}</td><td>${esc(r.point)}</td><td>${esc(valText(r))}</td><td>${esc(specTxt)}</td><td style="color:${ok === false ? cC.danger : ok ? cC.success : cC.muted};">${ok === false ? 'Out' : ok ? 'In' : '—'}</td></tr>`;
        }).join('')}
        </tbody></table></div>
      </details>${notesHtml(st, rows)}`;
  }
  // What the chart and the table can't say themselves
  function notesHtml(st, rows) {
    const p = (t) => '<p style="color:var(--muted);font-size:12px;margin:8px 2px 0;">' + t + '</p>';
    let h = '';
    if (st.anyUnder) h += p('A &lt; reading is drawn, and counted in the average, at its reporting limit.');
    if (st.anyOver) h += p('A &gt; reading is drawn, and counted in the average, at the most the method measures.');
    if (st.anyWords) h += p('A result in words (such as Absent) is in the readings table, not on the chart.');
    if (rows.some(r => r.lab) && rows.some(r => !r.lab && r.value != null)) h += p('Lab results are drawn as diamonds on a dashed line, field readings as dots.');
    return h;
  }

  function onFilterChange() { repopulate(); renderChartArea(); }

  function render() {
    const root = document.getElementById('trendsContent'); if (!root) return;
    root.innerHTML = `
      <style>
        .tr-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px;margin:6px 0 12px;}
        .tr-stat{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 6px;text-align:center;}
        .tr-stat-v{font-size:17px;font-weight:800;color:var(--text);}
        .tr-stat-l{font-size:10px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-top:2px;}
        .tr-table{width:100%;border-collapse:collapse;font-size:13px;}
        .tr-table th,.tr-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border);white-space:nowrap;}
        .tr-table th{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.03em;}
        .tr-field label{display:block;font-size:11px;color:var(--muted);margin:0 0 3px;text-transform:uppercase;letter-spacing:.03em;}
        .tr-field select{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);font-size:14px;}
        #trendsContent .hg-card{overflow:visible;}
        .tr-note{margin:0 0 10px;padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.4;background:rgba(245,166,35,.14);color:var(--warn-ink,#9A6400);}
      </style>
      <div class="hg-hero">
        <h2 class="hg-hero-title">Trends &amp; Reports</h2>
        <div class="hg-hero-sub">Field readings from Service Reports, and lab results, over time</div>
      </div>
      <div class="hg-card">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;">
          <div class="tr-field"><label>Customer</label><select id="trf_cust"></select></div>
          <div class="tr-field"><label>Site</label><select id="trf_site"></select></div>
          <div class="tr-field"><label>Sample point</label><select id="trf_point"></select></div>
          <div class="tr-field"><label>Parameter</label><select id="trf_param"></select></div>
          <div class="tr-field" id="trf_src_wrap" style="display:none"><label>Source</label><select id="trf_src">
            <option value="">Field and lab</option><option value="field">Field readings only</option><option value="lab">Lab results only</option></select></div>
          <div class="tr-field"><label>Period</label><select id="trf_days">
            <option value="0">All time</option><option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option><option value="180">Last 6 months</option>
            <option value="365">Last 12 months</option></select></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="hg-btn primary" onclick="hgTrendsExportPdf()">📄 Export PDF report</button>
          <button class="hg-btn ghost" onclick="hgTrendsExportCsv()">⬇️ Export CSV</button>
          <button class="hg-btn ghost" onclick="hgTrendsRefresh()">↻ Refresh</button>
        </div>
      </div>
      <div class="hg-card"><div id="tr_chartArea"><p style="color:var(--muted);padding:20px;text-align:center;">Loading…</p></div></div>`;

    ['trf_cust', 'trf_site', 'trf_point', 'trf_param'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => {
        F.cust = document.getElementById('trf_cust').value;
        F.site = document.getElementById('trf_site').value;
        F.point = document.getElementById('trf_point').value;
        F.param = document.getElementById('trf_param').value;
        onFilterChange();
      });
    });
    const srcEl = document.getElementById('trf_src');
    if (srcEl) { srcEl.value = F.src; srcEl.addEventListener('change', () => { F.src = srcEl.value; onFilterChange(); }); }
    const daysEl = document.getElementById('trf_days');
    if (daysEl) { daysEl.value = String(F.days); daysEl.addEventListener('change', () => { F.days = +daysEl.value || 0; renderChartArea(); }); }
    if (window.hgMakeSearchable) { window.hgMakeSearchable('trf_cust', { placeholder: 'Search customers…' }); window.hgMakeSearchable('trf_site', { placeholder: 'Search sites…' }); }
  }

  // ── exports ─────────────────────────────────────────────
  function currentContext() {
    const rows = filtered();
    const custLabel = F.cust ? (rows[0] ? rows[0].customerName : F.cust) : 'All customers';
    const siteLabel = F.site ? (rows[0] ? rows[0].site : F.site) : 'All sites';
    const paramLabel = rows.length ? rows[rows.length - 1].name : '';   // the newest reading's name
    const unit = rows.length ? rows[rows.length - 1].unit : '';
    const period = ({ 0: 'All time', 30: 'Last 30 days', 90: 'Last 90 days', 180: 'Last 6 months', 365: 'Last 12 months' })[F.days] || 'All time';
    const anyLab = rows.some(r => r.lab);
    const srcLabel = F.src === 'lab' ? 'Lab results' : F.src === 'field' ? 'Field readings' : anyLab && rows.some(r => !r.lab) ? 'Field readings and lab results' : anyLab ? 'Lab results' : 'Field readings';
    return { rows, custLabel, siteLabel, paramLabel, unit, period, anyLab, srcLabel };
  }
  // A value for the CSV: a lab result as its certificate printed it, a field reading as before
  function csvValue(r) {
    if (r.lab) return r.text || ((r.over ? '>' : r.under ? '<' : '') + (r.value == null ? '' : r.value));
    return (r.under ? '<' : '') + r.value;
  }

  window.hgTrendsExportCsv = function () {
    const { rows, custLabel, paramLabel } = currentContext();
    if (!rows.length) { toast('Nothing to export for this selection'); return; }
    const head = ['Date', 'Customer', 'Site', 'Sample point', 'Parameter', 'Value', 'Unit', 'Spec min', 'Spec max', 'Status', 'Source'];
    // A name starting with = + - @ must not run as a formula when the CSV is opened in a spreadsheet.
    const q = s => { let v = String(s == null ? '' : s); if (/^[=+\-@\t\r]/.test(v) && !isFinite(Number(v))) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    const lines = [head.map(q).join(',')].concat(rows.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).map(r =>
      [fmtDate(r.date), r.customerName, r.site, r.point, r.name, csvValue(r), r.unit, r.specMin == null ? '' : r.specMin, r.specMax == null ? '' : r.specMax,
       inSpec(r) === false ? 'Out of spec' : inSpec(r) ? 'In spec' : '', r.source || 'Field'].map(q).join(',')));
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });   // BOM: Excel reads it as UTF-8
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = ('trend-' + custLabel + '-' + paramLabel + '.csv').replace(/[^a-z0-9.\-]+/gi, '_');
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  function svgToPng(svg, scale) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = 760 * (scale || 2); c.height = 360 * (scale || 2);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  window.hgTrendsExportPdf = async function () {
    if (!(window.jspdf && window.jspdf.jsPDF)) { toast('Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.'); return; }   // (jsPDF is part of the app, offline too: missing, it didn't load)
    const ctx = currentContext();
    if (!ctx.rows.length) { toast('Nothing to export for this selection'); return; }
    const rows = ctx.rows;
    const series = buildSeries(rows);
    const spec = newestSpec(rows);
    const st = computeStats(rows);
    // The PDF's Helvetica has no sub/superscript digits (PO₄, SO₄²⁻): plain characters instead.
    const P = (s) => String(s == null ? '' : s).replace(/[\u2080-\u2089]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x2050)).replace(/[\u2070\u2074-\u2079]/g, c => String.fromCharCode(c.charCodeAt(0) === 0x2070 ? 48 : c.charCodeAt(0) - 0x2040)).replace(/\u207A/g, '+').replace(/\u207B/g, '-');

    // Render the chart with a fixed LIGHT palette so it rasterizes crisply on the white PDF page,
    // regardless of the app's current (possibly dark) theme.
    const LIGHT = { text: '#1d262d', muted: '#6b7684', border: '#c9d2da', surface: '#ffffff', accent: '#3AAEDB', accent2: '#F5A623', danger: '#C0392B', success: '#2E7D5B' };
    let png = null;
    if (series.length) { try { png = await svgToPng(chartSvg(series, spec, { unit: ctx.unit }, LIGHT), 2); } catch (_) {} }   // (results in words only: no chart)

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const PW = doc.internal.pageSize.getWidth();
    // header
    doc.setFillColor(0, 168, 224); doc.rect(0, 0, PW, 60, 'F');
    doc.setFillColor(245, 184, 46); doc.rect(0, 60, PW, 4, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
    doc.text('Water-Quality Trend Report', 40, 30);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    // Whose readings these are: the account's company (as last known, on an offline start). Never "The Hadron Group" for want of
    // a name: a customer's report would carry Hadron's.
    let orgName = (window.HG_PROFILE && window.HG_PROFILE.organisations && window.HG_PROFILE.organisations.name) || '';
    if (!orgName) { try { orgName = localStorage.getItem('hg-last-org-name') || ''; } catch (_) {} }
    if (orgName) doc.text(P(orgName), 40, 48);

    let y = 90;
    doc.setTextColor(30, 38, 45); doc.setFontSize(11);
    const line = (k, v) => { doc.setFont('helvetica', 'bold'); doc.text(k, 40, y); doc.setFont('helvetica', 'normal'); doc.text(P(v), 150, y); y += 18; };
    line('Customer:', ctx.custLabel);
    line('Site:', ctx.siteLabel);
    line('Parameter:', ctx.paramLabel + (ctx.unit ? ' (' + ctx.unit + ')' : ''));
    line('Period:', ctx.period);
    if (ctx.anyLab || F.src) line('Source:', ctx.srcLabel);
    line('Generated:', fmtDate(new Date().toISOString()));
    y += 6;

    if (png) { const iw = PW - 80, ih = iw * (360 / 760); doc.addImage(png, 'PNG', 40, y, iw, ih); y += ih + 16; }

    // stats
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('Summary', 40, y); y += 16;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    const summary = `Readings: ${st.count}    Latest: ${P(st.latestText)}    Min: ${st.minText.replace('—', '-')}    Max: ${st.maxText.replace('—', '-')}    Avg: ${st.avgText.replace('—', '-').replace('≤', '<= ').replace('≥', '>= ').replace('≈', '~')}    In spec: ${st.pctIn == null ? 'n/a' : st.pctIn + '%'}    Breaches: ${st.breaches}`;
    doc.text(summary, 40, y); y += 22;

    // readings table
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('Readings', 40, y); y += 16;
    doc.setFontSize(9);
    const cols = [['Date', 40], ['Source', 100], ['Site', 200], ['Point', 290], ['Value', 385], ['Spec', 445], ['Status', 515]];
    const heading = () => {
      doc.setTextColor(30, 38, 45); doc.setFont('helvetica', 'bold'); cols.forEach(c => doc.text(c[0], c[1], y)); y += 4;
      doc.setDrawColor(200); doc.line(40, y, PW - 40, y); y += 12;
      doc.setFont('helvetica', 'normal');
    };
    heading();
    const sorted = rows.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    const PH = doc.internal.pageSize.getHeight();
    sorted.forEach(r => {
      if (y > PH - 40) { doc.addPage(); y = 50; doc.setFontSize(9); heading(); }   // the heading again on every page
      const ok = inSpec(r);
      const specTxt = (r.specMin != null || r.specMax != null) ? `${r.specMin != null ? r.specMin : ''}-${r.specMax != null ? r.specMax : ''}` : '-';
      const cells = [fmtDate(r.date), P(r.source || 'Field').slice(0, 21), P(r.site).slice(0, 18), P(r.point).slice(0, 18), P(valText(r)).slice(0, 12), specTxt, ok === false ? 'Out' : ok ? 'In' : '-'];
      if (ok === false) doc.setTextColor(200, 40, 40); else doc.setTextColor(30, 38, 45);
      cells.forEach((t, i) => doc.text(t, cols[i][1], y));
      y += 14;
    });

    // "Page 2 of 5" on every page, once they are all there
    const pages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(110, 118, 132);
      doc.text('Page ' + i + ' of ' + pages, PW - 40, PH - 20, { align: 'right' });
    }

    doc.save(('trend-' + ctx.custLabel + '-' + ctx.paramLabel + '.pdf').replace(/[^a-z0-9.\-]+/gi, '_'));
  };

  window.hgTrendsRefresh = async function () {
    const host = document.getElementById('tr_chartArea'); if (host) host.innerHTML = `<p style="color:var(--muted);padding:20px;text-align:center;">Refreshing…</p>`;
    if (!(await loadReadings(true))) return;
    repopulate(); renderChartArea();
    toast(_partial ? 'Server not reachable: showing this phone’s reports' : _labFailed ? 'Refreshed, but the lab certificates didn’t load. Try again in a moment.' : 'Trends refreshed');
  };

  // The LIMS on this phone has caught up with the server: the next look at Trends reads its results again.
  document.addEventListener('hg:lims:synced', function () { _lastLoad = 0; });

  // Turning the phone: draw the chart again at the new width. Only when the width changed (the on-screen
  // keyboard changes just the height) and Trends is open.
  let _lastW = window.innerWidth, _resizeT = null;
  window.addEventListener('resize', function () {
    clearTimeout(_resizeT);
    _resizeT = setTimeout(function () {
      if (window.innerWidth === _lastW) return;
      _lastW = window.innerWidth;
      const win = document.getElementById('window-trends');
      if (_readings && win && win.classList.contains('active')) renderChartArea();
    }, 250);
  });

  // ── entry ───────────────────────────────────────────────
  window.hgTrendsOpen = async function () {
    render();
    try {
      if (!(await loadReadings(false))) return;
      repopulate();
      renderChartArea();
    } catch (e) {
      const host = document.getElementById('tr_chartArea');
      if (host) host.innerHTML = `<p style="color:var(--danger);padding:20px;text-align:center;">Could not load trend data.</p>`;
    }
  };
})();
