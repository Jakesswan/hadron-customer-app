/*
 * Hadron Group — Customer Portal
 *
 * A simplified, read-mostly home for customer_admin users.
 *  - Open samples (received, in progress, under review)
 *  - Recent results (authorised only)
 *  - Upcoming jobs (status: open / in_progress)
 *  - Quick actions: open LIMS, open Academy, contact Support
 *
 * RLS already filters everything to the user's org, so we just query
 * HG_DB and render. Hadron staff and operators never see this view —
 * they get the regular desktop.
 */

(function () {
  'use strict';

  let autoOpenedFor = null; // the profile.id it was opened for by itself on this page load
  let mounted   = false;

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
  const resultDate = (r) => { const p = pay(r); return p.authorised || p.entered || r.recorded_at || r.created_at; };
  // The status column's, which the server checks (and, from 0028, copies into the payload); the payload's for a row without one
  const statusOf = (row) => row.status || pay(row).status;
  // "<0.001", ">2000": the qualifier is kept apart from the number in the payload, and is part of value_text
  function valueOf(r) {
    const p = pay(r);
    if (p.value == null || p.value === '') return r.value_text || '—';
    return (p.qualifier === '<' || p.qualifier === '>' ? p.qualifier : '') + p.value;
  }
  function testNameOf(r) {
    const p = pay(r), id = p.testId || r.test_code;
    const t = (window.HG_SANS241_TESTS || []).find(x => x.id === id);   // a result from before names were kept on it
    return p.testName || r.test_name || (t && t.name) || id || '—';
  }
  function verdictOf(r) {
    const f = pay(r).flag;
    if (f === 'ok' || f === 'fail') return f === 'ok' ? 'pass' : 'fail';
    if (f === 'none') return '';
    return (r.pass_fail === 'pass' || r.pass_fail === 'fail') ? r.pass_fail : '';
  }
  // Every row (list() stops at the first 1000, in no order); null when the server couldn't be read.
  async function readRows(api) {
    try { return typeof api.listAll === 'function' ? await api.listAll() : await api.list(); } catch (_) { return null; }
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
    if (!window.HG_DB || !window.HG_PROFILE) {
      host.innerHTML = `<div class="hg-card">${emptyState('🔌','Cloud not connected','Sign in to see your samples and reports here.')}</div>`;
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

      <div class="hg-card" id="portal-reports">
        <div class="hg-section-title">Recent reports</div>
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

    // Pull data in parallel
    const [samples, reports, jobs] = await Promise.all([
      readRows(window.HG_DB.samples),
      readRows(window.HG_DB.sample_results),
      window.HG_DB.jobs.list().catch(()=>[])
    ]);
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

    // ── Recent reports ──
    // Authorised ones only: a result still in the lab may change
    const barcodes = new Map((samples || []).map(s => [String(s.id), barcodeOf(s)]));
    const recentReports = (reports || [])
      .filter(r => !r.deleted_at && statusOf(r) === 'authorised')
      .sort((a,b) => timeOf(resultDate(b)) - timeOf(resultDate(a)))
      .slice(0, 8);

    const reportHost = document.getElementById('portal-reports');
    if (reportHost) {
      if (!recentReports.length) {
        reportHost.querySelector('.hg-empty').outerHTML = !reports ? unread : emptyState('📊','No reports yet','Once a sample is reported and authorised, the result lands here.');
      } else {
        reportHost.innerHTML = `
          <div class="hg-section-title">Recent reports</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${recentReports.map(r => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border,rgba(0,0,0,0.08));border-radius:10px;">
                <div>
                  <div style="font-weight:600;">${esc(testNameOf(r))}</div>
                  <div style="font-size:12px;opacity:0.7;">Sample ${esc(barcodes.get(String(r.sample_id)) || r.sample_id)} · ${fmtDate(resultDate(r))}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-weight:600;">${esc(valueOf(r))} ${esc(pay(r).unit||r.units||'')}</div>
                  ${verdictOf(r) ? statusBadge(verdictOf(r)) : ''}
                </div>
              </div>
            `).join('')}
          </div>`;
      }
    }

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
