/*
 * Hadron Group — Customer Portal
 *
 * A simplified, read-mostly home for customer_admin and viewer users.
 *  - Open samples (received, in progress, under review): this organisation's own LIMS, without values
 *  - Certificates (v194): those issued by the labs this account is linked to (rpc hg_portal_certificates) and by this
 *    organisation's own lab when it runs one (lab_certificates), newest first. Tapping one makes its PDF from what it printed
 *    (window.HG_LIMS_CERT_PDF). No single result shows before a certificate is issued.
 *  - Linking to your lab: the labs this account is linked to (any member) and, for an owner, the code a lab enters once
 *    (rpc hg_portal_code), with Remove link (rpc hg_portal_leave). The lab's side is in the Customers app (index.html).
 *  - Upcoming jobs (status: open / in_progress)
 *  - Quick actions: open LIMS, open Academy, contact Support
 *
 * RLS already filters this organisation's rows to it; a linked lab's certificates come only through the portal's server
 * functions. Hadron staff and operators never see this view — they get the regular desktop.
 */

(function () {
  'use strict';

  let autoOpenedFor = null; // the profile.id it was opened for by itself on this page load
  let mounted   = false;
  let renderSeq = 0;         // only the newest drawing of the portal fills it

  // ── Render ──────────────────────────────────────────────
  function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return isNaN(d) ? '—' : d.toLocaleDateString(undefined, { day:'2-digit', month:'short', year:'numeric' });
  }

  // The lab's own record is in the row's payload; the typed columns stand in for a row without one.
  const pay = (row) => (row && row.payload && typeof row.payload === 'object') ? row.payload : {};
  const barcodeOf = (s) => pay(s).barcode || s.sample_no || s.id;
  const timeOf = (v) => Date.parse(v || '') || 0;
  const sampleTime = (s) => timeOf(pay(s).received) || timeOf(s.created_at);
  // The status column's, which the server checks (and, from 0028, copies into the payload); the payload's for a row without one
  const statusOf = (row) => row.status || pay(row).status;
  // Every row (list() stops at the first 1000, in no order); null when the server couldn't be read.
  async function readRows(api) {
    try { return typeof api.listAll === 'function' ? await api.listAll() : await api.list(); } catch (_) { return null; }
  }

  // ── Server calls ────────────────────────────────────────
  const toast = (m, ms) => { if (typeof window.showToast === 'function') window.showToast(m, ms); };
  // Offline, or signed in but not confirmed by the server yet (auth-ui __hgOfflineSession): nothing is asked of the server.
  const offline = () => navigator.onLine === false || !!window.__hgOfflineSession;
  const isOwner = () => { const r = window.HG_PROFILE && window.HG_PROFILE.role; return r === 'customer_admin' || r === 'admin'; };
  const WAIT_MS = 20000;
  // A refusal in plain words: the server's own message (the portal's functions say what is wrong), else what is known.
  function plainError(e) {
    const code = String((e && e.code) || ''), msg = String((e && e.message) || '');
    if (code === 'PGRST202' || code === '42883' || /could not find the function/i.test(msg)) return 'The server isn’t ready for this yet. Try again later.';
    if (/failed to fetch|networkerror|load failed|network request failed/i.test(msg)) return 'The server couldn’t be reached. Try again in a moment.';
    return msg || 'The server refused this.';
  }
  // A request's answer: { data }, or { error } in plain words (net: it didn't get through; offline: this phone is offline).
  async function answerOf(request) {
    let res;
    try { res = await Promise.race([request, new Promise(r => setTimeout(() => r({ timedOut: true }), WAIT_MS))]); }
    catch (_) { return { error: 'The server couldn’t be reached. Try again in a moment.', net: true }; }
    if (!res || res.timedOut) return { error: 'The server didn’t answer. Try again in a moment.', net: true };
    if (res.error) return { error: plainError(res.error), code: String(res.error.code || '') };
    return { data: res.data };
  }
  const OFFLINE = { error: 'You’re offline. This needs a connection.', net: true, offline: true };
  // A server function, called as the rest of the app calls one (window.HG_SUPA.rpc)
  function call(fn, args) {
    if (!window.HG_SUPA || typeof window.HG_SUPA.rpc !== 'function') return Promise.resolve({ error: 'The server isn’t connected on this phone.', net: true });
    if (offline()) return Promise.resolve(OFFLINE);
    return answerOf(window.HG_SUPA.rpc(fn, args || {}));
  }

  function statusBadge(status) {
    const map = {
      received:    { color: '#5a73c2', label: 'Received' },
      testing:     { color: '#f5a623', label: 'In testing' },
      'in-progress':  { color: '#f5a623', label: 'In testing' },
      'under-review': { color: '#8E7CC3', label: 'Under review' },
      pending:     { color: '#5a73c2', label: 'Pending' },
      pass:        { color: '#2bb673', label: 'PASS' },
      fail:        { color: '#d44a26', label: 'FAIL' },
      reported:    { color: '#2bb673', label: 'Reported' },
      archived:    { color: '#4b5b6d', label: 'Archived' },
      rejected:    { color: '#d44a26', label: 'Rejected' },
      open:        { color: '#5a73c2', label: 'Open' },
      in_progress: { color: '#f5a623', label: 'In progress' },
      done:        { color: '#2bb673', label: 'Done' },
      cancelled:   { color: '#4b5b6d', label: 'Cancelled' }
    };
    const m = map[status] || { color:'#888', label: status || '—' };
    return `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:${m.color}1f;color:${m.color};font-size:11px;font-weight:600;">${esc(m.label)}</span>`;
  }

  function emptyState(emoji, title, body) {
    return `
      <div class="hg-empty" style="padding:30px 20px;text-align:center;">
        <span class="emoji" style="font-size:36px;">${emoji}</span>
        <h3 style="margin:10px 0 6px;">${title}</h3>
        <p style="margin:0;font-size:13px;opacity:0.75;">${body}</p>
      </div>`;
  }

  async function renderInto(host) {
    if (!host) return;
    const seq = ++renderSeq;
    if (!window.HG_DB || !window.HG_PROFILE) {
      host.innerHTML = `<div class="hg-card">${offline()
        ? emptyState('🔌', 'You’re offline', 'Your samples and certificates show here once you’re back online.')
        : emptyState('🔌', 'Cloud not connected', 'Sign in to see your samples and certificates here.')}</div>`;
      return;
    }

    const profile = window.HG_PROFILE;
    const orgName = profile.organisations?.name || 'Your organisation';

    host.innerHTML = `
      <div class="hg-hero" style="background: linear-gradient(135deg, #3AAEDB 0%, #1a3d9e 100%);">
        <div>
          <h2 class="hg-hero-title">${esc(orgName)}</h2>
          <div class="hg-hero-sub">Welcome back, ${esc(profile.full_name || profile.email)}</div>
        </div>
        <div class="hg-hero-icon">🌊</div>
      </div>

      <div class="hg-card" id="portal-samples">
        <div class="hg-section-title">Open samples</div>
        <div class="hg-empty" style="padding:18px 0;font-size:13px;opacity:0.6;">Loading…</div>
      </div>

      <div class="hg-card" id="portal-certs">
        <div class="hg-section-title">Certificates</div>
        <div class="hg-empty" style="padding:18px 0;font-size:13px;opacity:0.6;">Loading…</div>
      </div>

      <div class="hg-card" id="portal-link">
        <div class="hg-section-title">Linking to your lab</div>
        <div class="hg-empty" style="padding:18px 0;font-size:13px;opacity:0.6;">Loading…</div>
      </div>

      <div class="hg-card" id="portal-jobs">
        <div class="hg-section-title">Upcoming service visits</div>
        <div class="hg-empty" style="padding:18px 0;font-size:13px;opacity:0.6;">Loading…</div>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">Quick actions</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="hg-btn primary" onclick="openWindow('lims')">🧪 Open LIMS</button>
          <button class="hg-btn ghost"   onclick="openWindow('academy')">🎓 Hadron Academy</button>
          <button class="hg-btn ghost"   onclick="openWindow('support')">🎧 Contact Support</button>
        </div>
      </div>
    `;

    // Pull data in parallel (the link card draws itself)
    const [samples, certs, jobs] = await Promise.all([
      readRows(window.HG_DB.samples),
      loadCertificates(),
      window.HG_DB.jobs.list().catch(()=>[]),
      renderLinkCard(seq)
    ]);
    if (seq !== renderSeq) return;   // drawn again meanwhile: the newer one fills the screen
    const unread = emptyState('🔌', 'Couldn’t load this', 'The server couldn’t be reached. Open the portal again in a moment.');

    // ── Open samples ──
    const openSamples = (samples || [])
      .filter(s => !s.deleted_at && ['received','testing','in-progress','under-review','pending'].includes(statusOf(s)))   // not deleted (a deletion mark)
      .sort((a,b) => sampleTime(b) - sampleTime(a))
      .slice(0, 8);

    const sampleHost = document.getElementById('portal-samples');
    if (sampleHost) {
      if (!openSamples.length) {
        sampleHost.querySelector('.hg-empty').outerHTML = !samples ? unread : emptyState('🧪','No open samples','New samples your operator logs will appear here.');
      } else {
        sampleHost.innerHTML = `
          <div class="hg-section-title">Open samples</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${openSamples.map(s => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:10px;cursor:pointer;" onclick="if (window.hgOpenRoute) window.hgOpenRoute('lims/sample/${escJs(encodeURIComponent(s.id))}'); else { location.hash='#lims/sample/${escJs(encodeURIComponent(s.id))}'; openWindow('lims'); }">
                <div>
                  <div style="font-weight:600;">${esc(barcodeOf(s))}</div>
                  <div style="font-size:12px;opacity:0.7;">${[pay(s).matrix || s.matrix, pay(s).description || s.sample_point].filter(Boolean).map(esc).concat(fmtDate(pay(s).sampledAt || s.sampled_at)).join(' · ')}</div>
                </div>
                <div>${statusBadge(statusOf(s))}</div>
              </div>
            `).join('')}
          </div>`;
      }
    }

    // ── Certificates ──
    // (single results are not shown: a result counts for the customer once a certificate carries it)
    certList = certs;
    paintCertificates();

    // ── Upcoming jobs ──
    const upcomingJobs = (jobs || [])
      .filter(j => ['open','in_progress'].includes(j.status))
      .sort((a,b) => new Date(a.scheduled_for||a.created_at||0) - new Date(b.scheduled_for||b.created_at||0))
      .slice(0, 6);

    const jobsHost = document.getElementById('portal-jobs');
    if (jobsHost) {
      if (!upcomingJobs.length) {
        jobsHost.querySelector('.hg-empty').outerHTML = emptyState('📅','No upcoming visits','Hadron Group will schedule visits here when they\'re booked.');
      } else {
        jobsHost.innerHTML = `
          <div class="hg-section-title">Upcoming service visits</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${upcomingJobs.map(j => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:10px;">
                <div>
                  <div style="font-weight:600;">${esc(j.title||'Service visit')}</div>
                  <div style="font-size:12px;opacity:0.7;">${j.scheduled_for ? fmtDate(j.scheduled_for) : 'Date TBC'}${j.description?(' · '+esc(String(j.description).slice(0,60))):''}</div>
                </div>
                <div>${statusBadge(j.status)}</div>
              </div>
            `).join('')}
          </div>`;
      }
    }
  }

  // ── Certificates ────────────────────────────────────────
  let certList = null;                              // the last load: { items, problem }
  const certView = { all: false, replaced: false };  // show every one, and the replaced revisions
  const CERT_SHOW = 10;

  // This organisation's own lab's certificates (it runs its own LIMS), newest first, without what they printed
  function ownCertificates() {
    if (!window.HG_SUPA || typeof window.HG_SUPA.from !== 'function') return Promise.resolve({ data: [] });
    if (offline()) return Promise.resolve(OFFLINE);
    return answerOf(window.HG_SUPA.from('lab_certificates')
      .select('id, sample_id, coa_no, revision, replaces, reason, issued_at, issued_by_name, barcode:content->sample->>barcode, description:content->sample->>description, matrix:content->sample->>matrix, failed:content->failed, client:content->client->>name')
      .order('issued_at', { ascending: false }).limit(500));
  }
  // The linked labs' certificates and the own lab's as one list, newest first. A certificate is replaced once its sample has one
  // of a later revision (the server says so for a linked lab's; the own lab's are compared here).
  function mergeCertificates(linked, own, ownLab) {
    const out = [], seen = new Set();
    (Array.isArray(linked) ? linked : []).forEach(x => {
      if (!x || !x.id || seen.has(String(x.id))) return;
      seen.add(String(x.id));
      out.push({ id: String(x.id), kind: 'linked', coa_no: x.coa_no || '', revision: Number(x.revision) || 0, replaces: x.replaces || '',
        issued_at: x.issued_at, lab: x.lab || '', client: '', sample: x.barcode || x.sample_no || '', description: x.description || '',
        matrix: x.matrix || '', failed: Number(x.failed) || 0, superseded: !!x.superseded });
    });
    const mine = Array.isArray(own) ? own.filter(x => x && x.id) : [], top = new Map();
    mine.forEach(x => { const k = String(x.sample_id), r = Number(x.revision) || 0; if (!top.has(k) || r > top.get(k)) top.set(k, r); });
    mine.forEach(x => {
      if (seen.has(String(x.id))) return;
      seen.add(String(x.id));
      const f = x.failed, r = Number(x.revision) || 0;
      out.push({ id: String(x.id), kind: 'own', coa_no: x.coa_no || '', revision: r, replaces: x.replaces || '', issued_at: x.issued_at,
        lab: ownLab || '', client: x.client || '', sample: x.barcode || '', description: x.description || '', matrix: x.matrix || '',
        failed: typeof f === 'number' ? f : (f === true || f === 'true') ? 1 : (Number(f) || 0), superseded: r < top.get(String(x.sample_id)) });
    });
    return out.sort((a, b) => (Date.parse(b.issued_at || '') || 0) - (Date.parse(a.issued_at || '') || 0));
  }
  async function loadCertificates() {
    const got = await Promise.all([call('hg_portal_certificates'), ownCertificates()]);
    const ownLab = (window.HG_PROFILE && window.HG_PROFILE.organisations && window.HG_PROFILE.organisations.name) || '';
    const problem = got[0].error ? got[0] : got[1].error ? got[1] : null;   // what couldn't be read is said, beside what could
    return { items: mergeCertificates(got[0].data, got[1].data, ownLab), problem };
  }
  function certItem(c) {
    const sample = [c.sample, c.description, c.matrix].filter(Boolean).map(esc).join(' · ');
    const rev = c.revision ? 'Revision ' + c.revision + (c.replaces ? ', replaces ' + esc(c.replaces) : '') : 'First issue';
    const who = [c.lab ? esc(c.lab) : '', c.client ? 'for ' + esc(c.client) : '', 'issued ' + esc(fmtDate(c.issued_at))].filter(Boolean).join(' · ');
    return `
      <div role="button" tabindex="0" onclick="hgPortalOpenCert('${escJs(c.id)}','${c.kind === 'own' ? 'own' : 'linked'}')" onkeydown="if(event.key==='Enter')this.click();"
           style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:10px;cursor:pointer;${c.superseded ? 'opacity:0.6;' : ''}">
        <div style="min-width:0;">
          <div style="font-weight:600;">${esc(c.coa_no || 'Certificate')} <span style="font-weight:400;font-size:12px;opacity:0.8;">${rev}</span></div>
          ${sample ? `<div style="font-size:12px;opacity:0.75;">Sample ${sample}</div>` : ''}
          <div style="font-size:12px;opacity:0.75;">${who}</div>
          ${c.superseded ? '<div style="font-size:12px;font-weight:600;opacity:0.85;">Replaced by a newer revision</div>' : ''}
        </div>
        <div style="text-align:right;flex-shrink:0;">${c.failed > 0 ? `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#d44a261f;color:#d44a26;font-size:11px;font-weight:600;">Outside limits: ${esc(c.failed)}</span>` : ''}</div>
      </div>`;
  }
  // The latest revision of each sample's certificate; the replaced ones and the older ones on request
  function paintCertificates() {
    const host = document.getElementById('portal-certs'); if (!host || !certList) return;
    const all = certList.items, p = certList.problem, replaced = all.filter(c => c.superseded).length;
    const list = all.filter(c => certView.replaced || !c.superseded), shown = certView.all ? list : list.slice(0, CERT_SHOW);
    if (!all.length) {
      host.innerHTML = '<div class="hg-section-title">Certificates</div>' + (p
        ? (p.offline ? emptyState('🔌', 'You’re offline', 'Certificates show here once you’re back online.') : emptyState('🔌', 'Couldn’t load this', esc(p.error)))
        : emptyState('📊', 'No certificates yet', 'When your lab issues a certificate for one of your samples, it appears here.'));
      return;
    }
    host.innerHTML = `
      <div class="hg-section-title">Certificates</div>
      ${p ? `<p style="margin:0 0 8px;font-size:13px;color:var(--warn-ink,#9A6400);">${esc(p.offline ? 'You’re offline: some certificates show here only once you’re back online.' : 'Some certificates couldn’t be loaded. ' + p.error)}</p>` : ''}
      <div style="display:flex;flex-direction:column;gap:8px;">${shown.map(certItem).join('')}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        ${list.length > CERT_SHOW ? `<button class="hg-btn ghost" onclick="hgPortalCertView('all')">${certView.all ? 'Show fewer' : 'Show all ' + list.length}</button>` : ''}
        ${replaced ? `<button class="hg-btn ghost" onclick="hgPortalCertView('replaced')">${certView.replaced ? 'Hide replaced revisions' : 'Show replaced revisions (' + replaced + ')'}</button>` : ''}
      </div>
      <p style="margin:8px 0 0;font-size:12px;opacity:0.7;">Tap a certificate to open its PDF.</p>`;
  }
  window.hgPortalCertView = function (what) {
    if (what === 'all') certView.all = !certView.all; else certView.replaced = !certView.replaced;
    paintCertificates();
  };

  // jsPDF comes with the app (index.html loads it). Should it not have loaded, it is asked for once more, from the same address
  // (the service worker keeps it for offline use).
  let jsPdfLoading = null;
  function ensureJsPdf() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(true);
    if (jsPdfLoading) return jsPdfLoading;
    const tag = document.querySelector('script[src*="jspdf-2.5.1.umd.min.js"]');
    const src = (tag && tag.getAttribute('src')) || 'jspdf-2.5.1.umd.min.js';
    jsPdfLoading = new Promise(res => {
      const s = document.createElement('script');
      const end = (ok) => { clearTimeout(t); jsPdfLoading = null; if (!ok) s.remove(); res(!!(ok && window.jspdf && window.jspdf.jsPDF)); };
      const t = setTimeout(() => end(false), 15000);
      s.src = src; s.async = true;
      s.onload = () => end(true);
      s.onerror = () => end(false);
      document.head.appendChild(s);
    });
    return jsPdfLoading;
  }
  const PDF_MISSING = 'Couldn’t make the PDF: part of the app didn’t load. Close and reopen the app, then try again.';
  let opening = false;
  // A certificate as it was issued: what it printed, from the server, drawn by the LIMS's certificate maker
  window.hgPortalOpenCert = async function (id, kind) {
    if (opening) return;
    opening = true;
    try {
      if (!(await ensureJsPdf()) || typeof window.HG_LIMS_CERT_PDF !== 'function') { toast(PDF_MISSING, 7000); return; }
      toast('Getting the certificate…', 2500);
      let r;
      if (kind === 'own') {
        r = offline() ? OFFLINE : !(window.HG_SUPA && typeof window.HG_SUPA.from === 'function') ? { error: 'The server isn’t connected on this phone.' } : await answerOf(window.HG_SUPA.from('lab_certificates')
          .select('id, coa_no, revision, replaces, reason, issued_at, issued_by_name, content').eq('id', id).maybeSingle());
      } else r = await call('hg_portal_certificate', { p_id: id });
      if (r.error) { toast('The certificate couldn’t be opened. ' + r.error, 8000); return; }
      const row = r.data;
      if (!row || !row.content) { toast('This certificate can’t be opened from this account any more.', 7000); return; }
      let made;
      try {
        made = window.HG_LIMS_CERT_PDF(row.content, { no: row.coa_no, rev: row.revision, replaces: row.replaces, reason: row.reason,
          issuedAt: row.issued_at, issuedByName: row.issued_by_name });
      } catch (e) { console.warn('[portal] certificate PDF', e); made = null; }
      if (made === null) toast('The PDF couldn’t be made: part of this certificate couldn’t be drawn.', 8000);
      else if (!made) toast(window.jspdf && window.jspdf.jsPDF ? 'The PDF couldn’t be made: this certificate’s contents can’t be read here.' : PDF_MISSING, 8000);
    } finally { opening = false; }
  };

  // ── Linking to your lab ─────────────────────────────────
  // The labs this account is linked to, and for an owner the code a lab enters once to link its customer record to this account.
  let lastLinks = null, lastCode = null;
  const fmtCode = (c) => { const s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length > 5 ? s.slice(0, 5) + '-' + s.slice(5) : s; };
  async function renderLinkCard(seq) {
    if (!document.getElementById('portal-link')) return;
    const owner = isOwner();
    const got = await Promise.all([call('hg_portal_links'), owner ? call('hg_portal_code', { p_new: false }) : Promise.resolve(null)]);
    if (seq !== renderSeq) return;
    lastLinks = got[0]; lastCode = got[1] && got[1].data ? got[1].data : null;
    paintLinkCard(got[1]);
  }
  function codeHtml(code) {
    if (!code) return '';
    if (code.error) return `<p style="margin:0;font-size:13px;color:var(--warn-ink,#9A6400);">${esc(code.offline ? 'You’re offline: the code shows here once you’re back online.' : 'The code couldn’t be loaded. ' + code.error)}</p>`;
    const c = code.data || {};
    return `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span id="portal-code" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:20px;font-weight:700;letter-spacing:2px;padding:6px 12px;border:1px dashed var(--border,rgba(0,0,0,0.25));border-radius:8px;">${esc(fmtCode(c.code))}</span>
        <button class="hg-btn ghost" onclick="hgPortalCopyCode()">Copy</button>
        <button class="hg-btn ghost" onclick="hgPortalNewCode()">New code</button>
      </div>
      <div style="font-size:12px;opacity:0.7;margin-top:6px;">It works once, until ${esc(fmtDate(c.expires_at))}.</div>`;
  }
  function paintLinkCard(code) {
    const host = document.getElementById('portal-link'); if (!host) return;
    const owner = isOwner(), links = lastLinks || {};
    const list = Array.isArray(links.data) ? links.data.filter(x => x && x.lab) : [];
    let linksHtml;
    if (links.error) linksHtml = `<p style="margin:0;font-size:13px;color:var(--warn-ink,#9A6400);">${esc(links.offline ? 'You’re offline: your linked labs show here once you’re back online.' : 'The linked labs couldn’t be loaded. ' + links.error)}</p>`;
    else if (!list.length) linksHtml = '<p style="margin:0;font-size:13px;opacity:0.75;">No lab is linked to this account yet.</p>';
    else linksHtml = list.map(x => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:10px;">
        <div style="min-width:0;">
          <div style="font-weight:600;">${esc(x.lab_name || 'A lab')}</div>
          ${x.customer ? `<div style="font-size:12px;opacity:0.7;">Listed there as ${esc(x.customer)}</div>` : ''}
        </div>
        ${owner ? `<button class="hg-btn ghost" onclick="hgPortalLeave('${escJs(x.lab)}','${escJs(x.lab_name || 'this lab')}')">Remove link</button>` : ''}
      </div>`).join('');
    host.innerHTML = `
      <div class="hg-section-title">Linking to your lab</div>
      <p style="margin:0 0 10px;font-size:13px;opacity:0.85;">${owner
        ? 'Give this code to the lab that tests your water. They enter it once, and the certificates they issue for you appear here.'
        : 'When an owner of this account gives your lab its link code, the certificates the lab issues for you appear here.'}</p>
      ${owner ? codeHtml(code) : ''}
      <div style="font-weight:600;font-size:13px;margin:14px 0 6px;">Linked labs</div>
      <div style="display:flex;flex-direction:column;gap:8px;">${linksHtml}</div>`;
  }
  window.hgPortalCopyCode = function () {
    const txt = lastCode && lastCode.code ? fmtCode(lastCode.code) : '';
    if (!txt) return;
    const done = () => toast('Code copied: ' + txt, 3000);
    const fallback = () => {
      const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      if (ok) done(); else toast('This phone didn’t copy it. The code is ' + txt + '.', 7000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  };
  window.hgPortalNewCode = async function () {
    if (!confirm('Make a new code? The code you have now stops working.')) return;
    const r = await call('hg_portal_code', { p_new: true });
    if (r.error) { toast('No new code was made. ' + r.error, 8000); return; }
    lastCode = r.data || null;
    paintLinkCard({ data: lastCode });
    toast('New code made. The old one no longer works.', 4000);
  };
  window.hgPortalLeave = async function (lab, name) {
    if (!confirm('Remove the link to ' + name + '? Its certificates stop showing here. To link again, the lab needs a new code from you.')) return;
    const r = await call('hg_portal_leave', { p_lab: lab });
    if (r.error) { toast('The link wasn’t removed. ' + r.error, 8000); return; }
    toast('The link to ' + name + ' is removed.', 4000);
    const host = document.getElementById('portalContent');
    if (host) renderInto(host);
  };

  // simple esc helper
  // A value inside a JS string in an inline handler (onclick="f('…')"): hex escapes, which HTML decoding leaves alone
  // (esc() is wrong there: the browser turns &#39; back into a quote before the JS runs).
  const escJs = (v) => String(v == null ? '' : v).replace(/[\\'"<>&\r\n\t]/g, (c) => '\\x' + c.charCodeAt(0).toString(16).padStart(2, '0'));
  function esc(s) {
    return (s == null ? '' : String(s)).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  // ── Mount the window if the role demands it ─────────────
  function ensureMounted() {
    if (mounted) return;
    if (document.getElementById('window-portal')) { mounted = true; return; }
    const win = document.createElement('div');
    win.className = 'window';
    win.id = 'window-portal';
    win.innerHTML = `
      <div class="window-header">
        <button class="back-button" onclick="closeWindow('portal')">←</button>
        <span class="window-title">Customer Portal</span>
      </div>
      <div class="window-content" id="portalContent">
        <div class="hg-empty" style="padding:30px 20px;text-align:center;">Loading…</div>
      </div>
    `;
    document.body.appendChild(win);
    mounted = true;
  }

  // Add a tile to the home grid for customer_admin role.
  function ensureTile() {
    const grid = document.querySelector('.app-icons') || document.querySelector('.apps-grid') || document.querySelector('.home-grid');
    if (!grid) return;
    if (document.querySelector('[data-app="portal"]')) return;
    const tile = document.createElement('div');
    tile.className = 'app-icon';
    tile.setAttribute('data-app', 'portal');
    tile.setAttribute('data-roles', 'customer_admin,viewer');
    tile.setAttribute('onclick', "openWindow('portal')");
    tile.innerHTML = `
      <div class="icon">🌊</div>
      <div class="app-name">Portal</div>
    `;
    // Insert at the very front so it's the first thing the customer sees.
    if (!(window.hgHomePlace && window.hgHomePlace(tile))) grid.insertBefore(tile, grid.firstChild);
    if (typeof window.paintHadronIcons === 'function') window.paintHadronIcons();   // the same icon style as the other tiles
  }

  // Hook openWindow to render content when portal opens.
  const _origOpen = window.openWindow;
  window.openWindow = function (id) {
    if (typeof _origOpen === 'function') _origOpen(id);
    if (id === 'portal') {
      ensureMounted();
      const host = document.getElementById('portalContent');
      renderInto(host);
    }
  };

  // ── Boot on profile load ────────────────────────────────
  function onProfileLoaded() {
    ensureMounted();
    ensureTile();

    // Re-apply role visibility now that the new tile exists.
    const role = window.HG_PROFILE?.role;
    document.querySelectorAll('[data-roles]').forEach(el => {
      const allowed = (el.getAttribute('data-roles') || '').split(',').map(s => s.trim()).filter(Boolean);
      el.style.display = allowed.includes(role) ? '' : 'none';
    });

    // Auto-open the portal for customer admins on sign-in (only if no other
    // window is already open). Once per page load and person: the profile is read again each time the app comes back to the
    // front, and that must not open it over the home screen.
    const who = window.HG_PROFILE?.id;
    if ((role === 'customer_admin' || role === 'viewer') && who && who !== autoOpenedFor) {
      autoOpenedFor = who;
      if (!document.querySelector('.window.active')) setTimeout(() => { if (!document.querySelector('.window.active')) window.openWindow('portal'); }, 250);
    }
  }

  if (window.HG_PROFILE) onProfileLoaded();
  document.addEventListener('hg:profile:loaded', onProfileLoaded);

  // Refresh content when LIMS sync delivers new data.
  document.addEventListener('hg:lims:synced', () => {
    const host = document.getElementById('portalContent');
    if (host && document.getElementById('window-portal')?.classList.contains('active')) {
      renderInto(host);
    }
  });
})();
