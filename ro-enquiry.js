/*
 * Hadron Group — Order an RO plant (the RO enquiry questionnaire)
 * ================================================================
 * A step-by-step questionnaire a customer fills in to order a reverse-osmosis plant, with a preliminary
 * engineering check on the answers. A sent enquiry goes to Hadron through the server (migration 0023): the
 * sender's organisation keeps its row, the server delivers a copy into the Hadron organisation, and
 * Hadron's status ("Proposal sent") is echoed back to the sender. Hadron staff see every enquiry here
 * (Enquiries), can fill one in for a client, and move its status.
 *
 * Steps: About you → What the water is for → How much water → Where the water comes from →
 *        Water analysis → Your site → Scope, budget & timing → Review & send.
 *
 * BASIS of the preliminary check (indicative only: the design itself is done with projection software):
 *   - RO feed limits: free chlorine ≤ 0.1 mg/L; oxidised iron, manganese and aluminium ≤ 0.05 mg/L;
 *     turbidity ≤ 1 NTU; SDI ≤ 5 (≤ 3 preferred); oil & grease 0; H₂S ≤ 0.1 mg/L; TOC ≤ 2–3 mg/L,
 *     COD ≤ 10 mg/L — membrane makers' feed-water guidelines (LG Chem TAB 106, Hydranautics, DuPont FilmTec).
 *   - Silica: concentrate SiO₂ held ≤ 140 mg/L → recovery ≤ 1 − SiO₂(feed) / 140.
 *   - Design flux by feed source: FilmTec design guidelines for 8-inch elements (Form 45-D01695).
 *   - Analysis check: Standard Methods 1030 E (cation–anion balance bands; TDS : EC 0.55–0.70).
 *   - Drinking-water limits: SANS 241-1:2015. Irrigation salinity: FAO (severe restriction above ~3 dS/m).
 *
 * Field constraints, as the other tools: works OFFLINE (the draft lives on the phone; a send goes through the
 * app's offline queue), mobile-first, only the answers needed to quote are required, and a guest can fill it
 * in (sending needs an account — or "Email it instead").
 * Entry point: window.roEnquiryOpen();  core + self-tests: window.HG_ROENQ.
 */
(function () {
  'use strict';

  /* ============================================================
     CONFIG
     ============================================================ */
  var SALES_EMAIL = 'sales@hadrongrp.com';        // "Email it instead" (a guest, a view-only account, a send the server refused)
  var TABLE = 'ro_enquiries';                      // migration 0023
  var DRAFT_KEY = 'hadron_roenq_draft';            // the enquiry being written (tenant data; carried over from a guest session)
  var FILES_KEY = 'hadron_roenq_files';            // its attachments, kept apart so typing doesn't re-save them
  var LIST_KEY = 'hadron_roenq';                   // sent enquiries (without attachment data), for offline viewing
  var OUTBOX_KEY = 'hadron_roenq_outbox';          // enquiries waiting in the offline queue, kept whole until the server has them
  var DEAD_KEY = 'hg_sync_deadletter_v1';          // supabase-client.js: what the queue had to set aside, with the server's reason
  var HADRON_ORG_ID = 'e955af0c-cbbf-4696-a2b9-5cde4f882892';   // Hadron's organisation (as lims.js and migration 0023 pin it)
  var LIST_MAX = 300;                              // enquiries a list shows (then "Show older")
  var CACHE_PAYLOADS = 30;                         // of those, the newest whose answers are kept on the phone for offline viewing
  var LIST_COLS = 'id, ref, status, created_at, updated_at, user_id, source_org_name, source_enquiry_id, submitted_by_name, submitted_by_email, hadron_notes, summary';
  var MAX_FILES = 3;                             // per attachment question
  var MAX_PDF_BYTES = 1024 * 1024;                 // a PDF as attached (photos are shrunk first)
  var MAX_TOTAL_CHARS = 2000000;                   // all attachments of one enquiry, as data-URL characters (~1.5 MB of files)
  var IMG_MAX_PX = 1280, IMG_QUALITY = 0.7;        // photos are re-encoded as JPEG at most this size
  var DEFAULT_HOURS = 20;                          // plant run time assumed when none is given
  var SIO2_LIMIT = 140;                            // mg/L silica in the concentrate (antiscalant review above this)
  var SEND_TIMEOUT_MS = 20000;
  var CONSENT_TEXT = 'I agree that The Hadron Group may use these details to prepare a proposal and to contact me about it.';
  var CONSENT_TEXT_STAFF = 'The client agreed that The Hadron Group may use these details to prepare a proposal and to contact them about it.';

  /* ============================================================
     SMALL HELPERS
     ============================================================ */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function isN(v) { return typeof v === 'number' && isFinite(v); }
  // A typed number: '2,5' and '2.5' are both 2.5, '1 200' and '1,200' are 1200; anything that isn't a number is null.
  // ('1,200' could also be 1.2: the form refuses that one comma with three digits after it, see ambiguousComma.)
  function num(v) {
    if (v == null) return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    var s = String(v);
    if (s.length > 40) return null;   // no reading is that long (and a sent enquiry can hold anything: keep the work bounded)
    s = s.trim().replace(/[\s  ]/g, '');
    if (!s) return null;
    if (/^[+-]?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');                                   // 1,200 — thousands
    else if (s.indexOf(',') !== -1 && s.indexOf('.') === -1 && s.split(',').length === 2) s = s.replace(',', '.');   // 2,5 — a decimal comma
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return null;
    var n = parseFloat(s);
    return isFinite(n) ? n : null;
  }
  function pos(v) { var n = num(v); return isN(n) && n >= 0 ? n : null; }
  function has(arr, v) { return Array.isArray(arr) && arr.indexOf(v) !== -1; }
  function round(v, dp) { var f = Math.pow(10, dp || 0); return Math.round(v * f) / f; }
  function sig2(v) { if (!isN(v) || v === 0) return v; var p = Math.pow(10, Math.floor(Math.log10(Math.abs(v))) - 1); return Math.round(v / p) * p; }
  // 12 500.5 → '12 500.5'; trailing zeros dropped; a space between thousands from 10 000 up.
  function fmt(v, dp) {
    if (!isN(v)) return '—';
    dp = dp == null ? 1 : dp;
    var s = v.toFixed(dp);
    if (dp > 0) s = s.replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    var parts = s.split('.');
    if (Math.abs(v) >= 10000) parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join('.');
  }
  function pct(f) { return isN(f) ? Math.round(f * 100) + ' %' : '—'; }
  function flowStr(m3h) { if (!isN(m3h)) return '—'; return m3h < 1 ? fmt(m3h * 1000, m3h < 0.1 ? 1 : 0) + ' L/h' : fmt(m3h, m3h < 10 ? 2 : 1) + ' m³/h'; }
  function dayStr(m3d) { if (!isN(m3d)) return '—'; return m3d < 5 ? fmt(m3d * 1000, 0) + ' L/day' : fmt(m3d, m3d < 100 ? 1 : 0) + ' m³/day'; }
  function sizeStr(b) { return !isN(b) ? '' : b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + ' KB' : fmt(b / 1048576, 1) + ' MB'; }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function fmtDateTime(iso) { var d = new Date(iso); return isNaN(d) ? '' : fmtDate(iso) + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  // 'YYYY-MM-DD' / 'YYYY-MM' as typed (no time zone shift)
  function fmtYmd(s) { var m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(s || '')); if (!m) return String(s || ''); var mo = MONTHS[(+m[2] - 1)] || m[2]; return (m[3] ? (+m[3]) + ' ' : '') + mo + ' ' + m[1]; }
  function ago(iso) {
    var t = Date.parse(iso); if (!isFinite(t)) return '';
    var s = (Date.now() - t) / 1000;
    if (s < 60) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago'; if (s < 86400) return Math.round(s / 3600) + ' h ago';
    var d = Math.round(s / 86400); return d === 1 ? 'yesterday' : d + ' days ago';
  }
  function nowIso() { return new Date().toISOString(); }
  function newId() { return 'roq-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function byId(id) { return document.getElementById(id); }
  function wait(ms, val) { return new Promise(function (r) { setTimeout(function () { r(val); }, ms); }); }

  // Storage: nothing is written while sign-out / a user switch is clearing this phone (as index.html LS.set).
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { if (window.__hgTenantFrozen) return false; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function lsDel(k) { if (window.__hgTenantFrozen) return; try { localStorage.removeItem(k); } catch (e) {} }
  function toast(m, ms) { if (typeof window.showToast === 'function') window.showToast(m, ms); }

  // Who is using it
  function isGuest() { return document.body.classList.contains('hg-guest'); }
  function prof() { return window.HG_PROFILE || null; }
  function role() { var p = prof(); if (p && p.role) return p.role; try { return localStorage.getItem('hg-last-role') || ''; } catch (e) { return ''; } }
  function orgType() { var p = prof(); return (p && p.organisations && p.organisations.type) || document.body.getAttribute('data-org-type') || ''; }
  function orgName() { var p = prof(); var n = p && p.organisations && p.organisations.name; if (n) return n; try { return localStorage.getItem('hg-last-org-name') || ''; } catch (e) { return ''; } }
  function orgId() { var p = prof(); if (p && p.organisation_id) return p.organisation_id; try { return localStorage.getItem('hg-last-org') || ''; } catch (e) { return ''; } }
  // Hadron staff: Hadron's own organisation, by its id (an organisation's admin can edit its type; not its id).
  function isStaff() { return orgType() === 'hadron' && orgId() === HADRON_ORG_ID; }
  function isOwner() { var r = role(); return r === 'admin' || r === 'customer_admin'; }
  function signedIn() { return !isGuest() && !!(window.HG_PROFILE || window.__hgOfflineSession); }
  function canSend() { return ['admin', 'customer_admin', 'operator'].indexOf(role()) !== -1; }
  function myUid() { var p = prof(); if (p && p.id) return p.id; try { return localStorage.getItem('hg-last-uid') || ''; } catch (e) { return ''; } }
  // The organisation this phone's data belongs to (index.html hgStampOrg): a send queued offline can't land in another one.
  function stampOrg(row) { if (typeof window.hgStampOrg === 'function') return window.hgStampOrg(row); var p = prof(); if (p && p.organisation_id) row.organisation_id = p.organisation_id; return row; }
  function pendingKeys() { try { return (window.HG_DB && window.HG_DB._pendingKeys) ? window.HG_DB._pendingKeys() : new Set(); } catch (e) { return new Set(); } }
  function isPending(id) { return pendingKeys().has(TABLE + ':' + id); }

  /* ============================================================
     UNITS — each converts to one canonical unit for the sums
     ============================================================ */
  var UNITS = {
    vday: { def: 'm3d', list: [['Ld', 'L/day', 0.001], ['m3d', 'm³/day', 1]] },                     // → m³/day
    vhr: { def: 'm3h', list: [['Lh', 'L/h', 0.001], ['m3h', 'm³/h', 1]] },                          // → m³/h
    vol: { def: 'm3', list: [['L', 'litres', 0.001], ['m3', 'm³', 1]] },                            // → m³
    ec: { def: 'mSm', list: [['mSm', 'mS/m', 10], ['uScm', 'µS/cm', 1]] },                          // → µS/cm (SA labs report mS/m; 1 mS/m = 10 µS/cm)
    no3: { def: 'N', list: [['N', 'mg/L as N', 1], ['NO3', 'mg/L as NO₃', 1 / 4.427]] },           // → mg/L as N (NO₃ ÷ 4.427)
    qual: { def: 'tds', list: [['tds', 'mg/L TDS', 1], ['uScm', 'µS/cm', 1], ['mSm', 'mS/m', 1]] }  // a target, kept as given
  };
  function unitOf(kind, u) {
    var k = UNITS[kind]; if (!k) return null;
    var hit = null, def = null;
    k.list.forEach(function (x) { if (x[0] === u) hit = x; if (x[0] === k.def) def = x; });
    return hit || def;
  }
  function conv(val, kind) {   // { v, u } → the canonical number, or null
    if (!val || typeof val !== 'object') return null;
    var n = pos(val.v); if (!isN(n)) return null;
    var u = unitOf(kind, val.u); return u ? n * u[2] : null;
  }

  /* ============================================================
     THE QUESTIONNAIRE — options are [value, label, hint, exclusive]
     ============================================================ */
  var APPS = [
    ['home', 'Drinking water for a home'],
    ['community', 'Drinking water for many people', 'A farm, school, clinic, lodge, office, village or mine'],
    ['refill', 'Water shop or refill station'],
    ['bottling', 'Bottled water, ice or beverages'],
    ['food', 'Food, dairy or brewing'],
    ['boiler', 'Boiler feed / steam'],
    ['cooling', 'Cooling tower make-up'],
    ['industrial', 'Industrial process or washing'],
    ['lab', 'Laboratory, medical or pharmaceutical'],
    ['agri', 'Irrigation, hydroponics or livestock'],
    ['carwash', 'Car wash (spot-free rinse)'],
    ['reuse', 'Effluent recovery or water reuse'],
    ['other', 'Something else']
  ];
  var DRINKING_APPS = ['home', 'community', 'refill', 'bottling'];
  var QUALITY = [
    ['sans241', 'Safe drinking water (SANS 241)'],
    ['target', 'A specific TDS or conductivity'],
    ['high', 'High purity (below about 10 µS/cm)', 'Usually an RO followed by EDI or a mixed-bed polisher'],
    ['unsure', 'Not sure — advise me']
  ];
  var CONCERNS = [['salt', 'Salty or brackish taste'], ['hardness', 'Hardness / scale'], ['nitrate', 'Nitrate'], ['fluoride', 'Fluoride'],
    ['iron', 'Iron or manganese'], ['arsenic', 'Arsenic or uranium'], ['microbes', 'Bacteria and viruses'], ['taste', 'Colour, taste or odour'],
    ['organics', 'Pesticides or organics'], ['sodium', 'Sodium'], ['silica', 'Silica'], ['other', 'Something else']];
  var POST = [
    ['remin', 'Remineralisation / pH correction', 'RO water is very soft and corrodes pipes'],
    ['disinfect', 'Disinfection (UV or chlorine)'],
    ['storage', 'Storage tank and pressure pump'],
    ['polish', 'Further polishing (EDI or mixed bed)'],
    ['unsure', 'Not sure', '', true]
  ];
  var CERTS = [['haccp', 'Food safety (HACCP / FSSC 22000)'], ['usp', 'Pharmacopoeia purified water (USP / EP)'], ['iso3696', 'Laboratory water (ISO 3696 grade)'], ['other', 'Other / not sure']];
  var SOURCES = [['municipal', 'Municipal / tap water'], ['borehole', 'Borehole or well'], ['surface', 'River, dam or lake'], ['seawater', 'Seawater or estuary'],
    ['rain', 'Rainwater (harvested)'], ['effluent', 'Treated effluent / wastewater'], ['process', 'Process water'], ['other', 'Something else']];
  var CHLOR = [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']];
  var VARY = [['stable', 'It’s stable'], ['seasonal', 'It changes with the seasons or rain'], ['switch', 'The source switches or is blended'], ['unsure', 'Not sure']];
  var LOOK = [['clear', 'Clear'], ['cloudy', 'Cloudy or muddy'], ['colour', 'Coloured (tea-coloured)'], ['egg', 'Rotten-egg smell'], ['oily', 'Oily sheen'], ['salty', 'Salty taste']];
  var STAIN = [['orange', 'Orange-brown (iron)'], ['black', 'Black (manganese)'], ['white', 'White scale (hardness)'], ['bluegreen', 'Blue-green (copper)'], ['none', 'No stains', '', true]];
  var EXISTING = [['none', 'Nothing yet', '', true], ['sediment', 'Sediment filter'], ['media', 'Sand or multimedia filter'], ['carbon', 'Activated carbon'],
    ['softener', 'Water softener'], ['ironfilter', 'Iron removal filter'], ['chlor', 'Chlorination'], ['uv', 'UV'], ['ro', 'An existing RO plant'], ['other', 'Something else']];
  var HAVE = [['yes', 'Yes — I have a lab report'], ['test', 'No — please arrange a water test'], ['none', 'No, not for now']];
  var LPD = [['5', 'Drinking and cooking only (about 5 L each)'], ['50', 'Basic needs (about 50 L each)'], ['150', 'Full household use (about 150 L each)']];
  var STORAGE = [['yes', 'Yes, we have a tank'], ['include', 'No — include storage'], ['unsure', 'Not sure']];
  var GROWTH = [['no', 'No'], ['soon', 'Yes, within 2 years'], ['later', 'Yes, later on']];
  var CRITICAL = [['standard', 'Standard — one plant is fine'], ['critical', 'Critical — we need standby equipment'], ['unsure', 'Not sure']];
  var LOCS = [['inside', 'Inside a building or plant room'], ['roof', 'Outside, under a roof'], ['open', 'Outside, in the open'], ['container', 'In a container (supplied with the plant)'], ['undecided', 'Not decided']];
  var POWER = [['single', 'Single-phase 230 V'], ['three', 'Three-phase 400 V'], ['generator', 'Generator only'], ['solar', 'Solar / off-grid'], ['unsure', 'Not sure']];
  var POWER_REL = [['yes', 'Reliable'], ['outages', 'Load-shedding or outages'], ['unsure', 'Not sure']];
  var DRAIN = [['sewer', 'Municipal sewer'], ['pond', 'Evaporation pond'], ['irrigation', 'Irrigation or garden'], ['soakaway', 'Soakaway / French drain'],
    ['river', 'Back to a river or the sea'], ['reuse', 'Reuse (toilets, washing)'], ['unsure', 'Not sure — advise me']];
  var ACCESS = [['truck', 'A truck can reach the spot'], ['forklift', 'Forklift on site'], ['crane', 'Crane needed or available'], ['tight', 'Narrow or difficult access']];
  var SERVICES = [['supply', 'Supply the plant'], ['install', 'Install it'], ['commission', 'Commission it and train operators'], ['service', 'Service and maintenance contract'],
    ['consumables', 'Chemicals and consumables', 'Antiscalant, cartridges, cleaning chemicals'], ['testing', 'Water testing'], ['operate', 'Operate the plant for us']];
  var BUILD = [['skid', 'Skid-mounted'], ['container', 'Containerised'], ['compact', 'Wall-mounted / compact'], ['unsure', 'Not sure']];
  var CONTROL = [['basic', 'Basic (manual, with gauges)'], ['auto', 'Automatic (PLC, alarms, auto-flush)'], ['remote', 'Automatic + remote monitoring'], ['unsure', 'Not sure']];
  var MATERIAL = [['standard', 'Standard (uPVC, FRP)'], ['ss', 'Stainless steel (food / pharma grade)'], ['unsure', 'Not sure']];
  var BUY = [['buy', 'Buy outright'], ['rent', 'Rent or finance'], ['unsure', 'Not sure yet']];
  var BUDGET = [['lt50', 'Under R50 000'], ['50to250', 'R50 000 – R250 000'], ['250to1m', 'R250 000 – R1 million'], ['1to5m', 'R1 – R5 million'], ['gt5m', 'Over R5 million'], ['unsure', 'Not sure / rather not say']];
  var WHEN = [['asap', 'As soon as possible (within a month)'], ['1to3', 'In 1–3 months'], ['3to6', 'In 3–6 months'], ['6to12', 'In 6–12 months'], ['planning', 'Just budgeting or planning']];
  var STAGE = [['exploring', 'Just exploring'], ['approved', 'Budget approved'], ['tender', 'A formal tender or RFQ'], ['replace', 'Replacing or upgrading a plant']];
  var HEARD = [['customer', 'Existing Hadron customer'], ['referral', 'A referral'], ['google', 'Google search'], ['social', 'Social media'], ['app', 'This app'], ['event', 'A trade show or event'], ['other', 'Other']];
  var PREF = [['phone', 'Phone call'], ['whatsapp', 'WhatsApp'], ['email', 'Email']];
  var WHO = [['enduser', 'The owner or end user'], ['consultant', 'A consultant or engineer'], ['contractor', 'A contractor or installer'], ['reseller', 'A reseller']];
  var COUNTRIES = ['South Africa', 'Botswana', 'Namibia', 'Zimbabwe', 'Mozambique', 'Zambia', 'Malawi', 'Lesotho', 'Eswatini', 'Angola', 'DR Congo', 'Tanzania', 'Other'].map(function (c) { return [c, c]; });
  var PROVINCES = ['Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'].map(function (c) { return [c, c]; });

  // The raw-water analysis. s = short label (summary), lim = SANS 241 hint (drinking water only).
  var AN_GROUPS = [['gen', 'General'], ['hard', 'Hardness & scaling'], ['salt', 'Salts & nutrients'], ['metal', 'Metals'], ['org', 'Organics, oxidants & bacteria']];
  var AN = [
    { id: 'an_ph', g: 'gen', label: 'pH', s: 'pH', max: 14, lim: '5 to 9.7 (operational)' },
    { id: 'an_ec', g: 'gen', label: 'Conductivity (EC)', s: 'EC', units: 'ec', lim: '≤ 170 mS/m' },
    { id: 'an_tds', g: 'gen', label: 'Total dissolved solids (TDS)', s: 'TDS', unit: 'mg/L', lim: '≤ 1 200' },
    { id: 'an_turb', g: 'gen', label: 'Turbidity', s: 'Turbidity', unit: 'NTU', lim: '≤ 1 (operational), ≤ 5 (aesthetic)' },
    { id: 'an_sdi', g: 'gen', label: 'SDI (silt density index)', s: 'SDI', unit: '' },
    { id: 'an_th', g: 'hard', label: 'Total hardness', s: 'Hardness', unit: 'mg/L as CaCO₃' },
    { id: 'an_ca', g: 'hard', label: 'Calcium (Ca)', s: 'Ca', unit: 'mg/L' },
    { id: 'an_mg', g: 'hard', label: 'Magnesium (Mg)', s: 'Mg', unit: 'mg/L' },
    { id: 'an_alk', g: 'hard', label: 'Total alkalinity', s: 'Alkalinity', unit: 'mg/L as CaCO₃' },
    { id: 'an_so4', g: 'hard', label: 'Sulphate (SO₄)', s: 'SO₄', unit: 'mg/L', lim: '≤ 500 (health), ≤ 250 (aesthetic)' },
    { id: 'an_sio2', g: 'hard', label: 'Silica (SiO₂)', s: 'SiO₂', unit: 'mg/L' },
    { id: 'an_ba', g: 'hard', label: 'Barium (Ba)', s: 'Ba', unit: 'mg/L', lim: '≤ 0.7' },
    { id: 'an_sr', g: 'hard', label: 'Strontium (Sr)', s: 'Sr', unit: 'mg/L' },
    { id: 'an_f', g: 'hard', label: 'Fluoride (F)', s: 'F', unit: 'mg/L', lim: '≤ 1.5' },
    { id: 'an_na', g: 'salt', label: 'Sodium (Na)', s: 'Na', unit: 'mg/L', lim: '≤ 200' },
    { id: 'an_k', g: 'salt', label: 'Potassium (K)', s: 'K', unit: 'mg/L' },
    { id: 'an_cl', g: 'salt', label: 'Chloride (Cl)', s: 'Cl', unit: 'mg/L', lim: '≤ 300' },
    { id: 'an_no3', g: 'salt', label: 'Nitrate', s: 'Nitrate', units: 'no3', lim: '≤ 11 mg/L as N' },
    { id: 'an_nh3', g: 'salt', label: 'Ammonia (as N)', s: 'NH₃-N', unit: 'mg/L', lim: '≤ 1.5' },
    { id: 'an_fe', g: 'metal', label: 'Iron (Fe)', s: 'Fe', unit: 'mg/L', lim: '≤ 2 (health), ≤ 0.3 (aesthetic)' },
    { id: 'an_mn', g: 'metal', label: 'Manganese (Mn)', s: 'Mn', unit: 'mg/L', lim: '≤ 0.4 (health), ≤ 0.1 (aesthetic)' },
    { id: 'an_al', g: 'metal', label: 'Aluminium (Al)', s: 'Al', unit: 'mg/L', lim: '≤ 0.3' },
    { id: 'an_as', g: 'metal', label: 'Arsenic (As)', s: 'As', unit: 'µg/L', lim: '≤ 10 µg/L' },
    { id: 'an_b', g: 'metal', label: 'Boron (B)', s: 'B', unit: 'mg/L', lim: '≤ 2.4' },
    { id: 'an_toc', g: 'org', label: 'TOC', s: 'TOC', unit: 'mg/L' },
    { id: 'an_cod', g: 'org', label: 'COD', s: 'COD', unit: 'mg/L' },
    { id: 'an_cl2', g: 'org', label: 'Free chlorine', s: 'Free Cl₂', unit: 'mg/L' },
    { id: 'an_h2s', g: 'org', label: 'Hydrogen sulphide (H₂S)', s: 'H₂S', unit: 'mg/L' },
    { id: 'an_og', g: 'org', label: 'Oil & grease', s: 'Oil & grease', unit: 'mg/L' },
    { id: 'an_ecoli', g: 'org', label: 'E. coli', s: 'E. coli', unit: 'per 100 mL', lim: 'not detected' }
  ];

  var C = {
    home: function (a) { return a.u_app === 'home'; },
    notHome: function (a) { return a.u_app !== 'home'; },
    drinking: function (a) { return DRINKING_APPS.indexOf(a.u_app) !== -1 || a.u_quality === 'sans241'; },
    staff: function () { return isStaff(); },
    report: function (a) { return a.a_have === 'yes'; }
  };

  var STEPS = [
    { id: 'contact', title: 'About you', lead: 'Who should we send the proposal to?', fields: [
      { id: 'c_note', type: 'note', showIf: C.staff, text: 'Filling this in for a client? Enter the client’s details here — the proposal goes to them.' },
      { id: 'c_name', type: 'text', label: 'Your name', staffLabel: 'Client contact name', req: true, ac: 'name', max: 120 },
      { id: 'c_company', type: 'text', label: 'Company or organisation', staffLabel: 'Client company or organisation', ac: 'organization', ph: 'Leave blank for a private home', max: 160 },
      { id: 'c_role', type: 'text', label: 'Your role', staffLabel: 'Their role', ph: 'e.g. plant manager, owner, consultant', max: 120 },
      { id: 'c_email', type: 'email', label: 'Email', staffLabel: 'Client email', req: true, ac: 'email', max: 200 },
      { id: 'c_phone', type: 'tel', label: 'Phone or WhatsApp', staffLabel: 'Client phone or WhatsApp', req: true, ac: 'tel', max: 40 },
      { id: 'c_pref', type: 'choice', label: 'Best way to reach you', staffLabel: 'Best way to reach them', opts: PREF, row: true },
      { id: 'c_who', type: 'choice', label: 'You are…', staffLabel: 'They are…', opts: WHO }
    ] },
    { id: 'use', title: 'What the water is for', lead: 'This sets the quality the plant has to deliver.', fields: [
      { id: 'u_app', type: 'choice', label: 'What will the treated water be used for?', req: true, opts: APPS },
      { id: 'u_other', type: 'text', label: 'Tell us what it’s for', req: true, showIf: function (a) { return a.u_app === 'other'; }, max: 200 },
      { id: 'u_quality', type: 'choice', label: 'What quality do you need?', req: true, opts: QUALITY },
      { id: 'u_target', type: 'unitnum', label: 'Target for the treated water', units: 'qual', req: true, ph: 'e.g. 50', showIf: function (a) { return a.u_quality === 'target'; } },
      { id: 'u_concerns', type: 'multi', label: 'Anything specific you want removed?', hint: 'Choose all that apply.', opts: CONCERNS },
      { id: 'u_post', type: 'multi', label: 'After the RO, do you also need…', opts: POST, cards: true },
      { id: 'u_cert', type: 'multi', label: 'Standards the water must meet', opts: CERTS, cards: true, showIf: function (a) { return ['bottling', 'food', 'lab'].indexOf(a.u_app) !== -1; } }
    ] },
    { id: 'demand', title: 'How much water', lead: 'Give a daily volume or a flow rate — whichever you know.', fields: [
      { id: 'd_daily', type: 'unitnum', label: 'Treated water needed per day', units: 'vday', ph: 'e.g. 20', unitDef: function (a) { return DRINKING_APPS.indexOf(a.u_app) !== -1 && a.u_app !== 'bottling' ? 'Ld' : 'm3d'; } },
      { id: 'd_est', type: 'estimator' },
      { id: 'd_flow', type: 'unitnum', label: 'Or the flow rate you need', units: 'vhr', ph: 'e.g. 1.5', hint: 'If you already know the plant size.', unitDef: function (a) { return a.u_app === 'home' ? 'Lh' : 'm3h'; } },
      { id: 'd_hours', type: 'number', label: 'Hours a day the plant can run', ph: '20', min: 1, max: 24, hint: 'Plants usually run about 20 hours a day into a storage tank; peaks are drawn from the tank.' },
      { id: 'd_storage', type: 'choice', label: 'Do you have a tank for the treated water?', opts: STORAGE },
      { id: 'd_storage_vol', type: 'unitnum', label: 'Tank size', units: 'vol', ph: 'e.g. 10', showIf: function (a) { return a.d_storage === 'yes'; } },
      { id: 'd_peak', type: 'unitnum', label: 'Peak draw-off', units: 'vhr', hint: 'The most water used at one time, if you know it.', showIf: C.notHome },
      { id: 'd_growth', type: 'choice', label: 'Will you need more water later?', opts: GROWTH },
      { id: 'd_growth_pct', type: 'number', label: 'About how much more (%)', ph: 'e.g. 50', min: 0, max: 1000, showIf: function (a) { return a.d_growth === 'soon' || a.d_growth === 'later'; } },
      { id: 'd_critical', type: 'choice', label: 'How critical is the supply?', opts: CRITICAL, showIf: C.notHome }
    ], validate: function (a) {
      if (!(pos(a.d_daily && a.d_daily.v) > 0) && !(pos(a.d_flow && a.d_flow.v) > 0)) return [{ id: 'd_daily', msg: 'Enter the water you need per day — or the flow rate.' }];
      return [];
    } },
    { id: 'source', title: 'Where the water comes from', lead: 'The raw water decides the pre-treatment, the recovery and the price.', fields: [
      { id: 's_type', type: 'choice', label: 'Water source', req: true, opts: SOURCES },
      { id: 's_other', type: 'text', label: 'Describe the source', max: 200, showIf: function (a) { return a.s_type === 'other'; } },
      { id: 's_chlor', type: 'choice', label: 'Is the water chlorinated (or chloraminated)?', opts: CHLOR, row: true, hint: 'Municipal water usually is. Chlorine destroys RO membranes, so it has to come out first.', showIf: function (a) { return a.s_type === 'municipal'; } },
      { id: 's_yield', type: 'unitnum', label: 'Tested borehole yield', units: 'vhr', unitDef: 'm3h', hint: 'From the borehole pump-test certificate, if you have it.', showIf: function (a) { return a.s_type === 'borehole'; } },
      { id: 's_pressure', type: 'number', label: 'Supply pressure at the plant (bar)', ph: 'If known', min: 0, max: 100 },
      { id: 's_temp', type: 'range', label: 'Water temperature over the year (°C)', unit: '°C', min: -5, max: 100, hint: 'Cold water needs more pressure; above 35 °C needs a special design.' },
      { id: 's_vary', type: 'choice', label: 'Does the water quality change?', opts: VARY },
      { id: 's_look', type: 'multi', label: 'How does the water look, smell or taste?', opts: LOOK },
      { id: 's_stain', type: 'multi', label: 'Any stains or deposits?', opts: STAIN },
      { id: 's_existing', type: 'multi', label: 'Treatment already in place', opts: EXISTING },
      { id: 's_ro_info', type: 'textarea', label: 'About the existing RO', ph: 'Make, size, age, membranes — and what’s wrong with it', max: 1000, showIf: function (a) { return has(a.s_existing, 'ro'); } }
    ] },
    { id: 'analysis', title: 'Water analysis', lead: 'A lab analysis of the raw water is the most important input for the design.', fields: [
      { id: 'a_have', type: 'choice', label: 'Do you have a recent water analysis?', req: true, opts: HAVE },
      { id: 'a_files', type: 'files', label: 'Attach the lab report', hint: 'A photo or PDF of every page.', showIf: C.report },
      { id: 'a_date', type: 'month', label: 'When was the sample taken?', showIf: C.report },
      { id: 'a_lab', type: 'text', label: 'Laboratory', max: 120, showIf: C.report },
      { id: 'a_values', type: 'analysis', showIf: C.report },
      { id: 'a_note_test', type: 'note', text: 'We’ll contact you to arrange a water test. Until the results are in, any price is a budget estimate.', showIf: function (a) { return a.a_have === 'test'; } },
      { id: 'a_note_none', type: 'note', text: 'That’s fine — we can still give a budget estimate from your other answers. A proper design needs an analysis, and we can arrange one later.', showIf: function (a) { return a.a_have === 'none'; } }
    ] },
    { id: 'site', title: 'Your site', lead: 'Where the plant goes and what’s available there.', fields: [
      { id: 't_site', type: 'text', label: 'Site or project name', max: 160 },
      { id: 't_town', type: 'text', label: 'Town or nearest town', req: true, ac: 'address-level2', max: 120 },
      { id: 't_country', type: 'select', label: 'Country', req: true, opts: COUNTRIES },
      { id: 't_province', type: 'select', label: 'Province', opts: PROVINCES, blank: 'Choose…', showIf: function (a) { return (a.t_country || 'South Africa') === 'South Africa'; } },
      { id: 't_gps', type: 'gps', label: 'Pin the site on a map', hint: 'Only if you’re there now.' },
      { id: 't_loc', type: 'choice', label: 'Where will the plant go?', opts: LOCS },
      { id: 't_space', type: 'dims', label: 'Space available (metres)', hint: 'Length × width × height.' },
      { id: 't_power', type: 'choice', label: 'Power available', req: true, opts: POWER },
      { id: 't_power_rel', type: 'choice', label: 'Is the power reliable?', opts: POWER_REL, row: true },
      { id: 't_drain', type: 'choice', label: 'Where can the reject water go?', req: true, opts: DRAIN, hint: 'Every RO sends part of its feed water to drain as concentrate (brine) — from about a quarter on larger plants to more than half on small units and seawater plants.' },
      { id: 't_access', type: 'multi', label: 'Delivery access', opts: ACCESS, showIf: C.notHome }
    ] },
    { id: 'scope', title: 'Scope, budget & timing', lead: 'So the proposal covers what you need.', fields: [
      { id: 'p_services', type: 'multi', label: 'What should Hadron do?', opts: SERVICES, cards: true },
      { id: 'p_build', type: 'choice', label: 'Plant style', opts: BUILD, showIf: C.notHome },
      { id: 'p_control', type: 'choice', label: 'Controls', opts: CONTROL, showIf: C.notHome },
      { id: 'p_material', type: 'choice', label: 'Materials', opts: MATERIAL, showIf: function (a) { return ['bottling', 'food', 'lab', 'industrial', 'boiler'].indexOf(a.u_app) !== -1; } },
      { id: 'p_buy', type: 'choice', label: 'How would you like to pay?', opts: BUY, row: true },
      { id: 'p_budget', type: 'choice', label: 'Budget range', opts: BUDGET, hint: 'In rand, or the equivalent. Optional — it helps us propose the right option.' },
      { id: 'p_when', type: 'choice', label: 'When do you need it running?', req: true, opts: WHEN },
      { id: 'p_stage', type: 'choice', label: 'Where are you in the process?', opts: STAGE },
      { id: 'p_tender_no', type: 'text', label: 'Tender or RFQ number', max: 80, showIf: function (a) { return a.p_stage === 'tender'; } },
      { id: 'p_tender_close', type: 'date', label: 'Closing date', showIf: function (a) { return a.p_stage === 'tender'; } },
      { id: 'p_photos', type: 'files', label: 'Photos of the site or existing equipment', hint: 'Optional — where the plant will stand, the water source, the treatment already there.', images: true },
      { id: 'p_notes', type: 'textarea', label: 'Anything else we should know?', max: 2000 },
      { id: 'p_heard', type: 'choice', label: 'How did you hear about Hadron?', opts: HEARD }
    ] },
    { id: 'review', title: 'Review & send', lead: 'Check your answers, then send. We’ll come back to you with a proposal.', fields: [
      { id: 'r_consent', type: 'check', req: true, label: CONSENT_TEXT }
    ] }
  ];
  var LAST = STEPS.length - 1;
  var FIELD = {};
  STEPS.forEach(function (st, i) { st.fields.forEach(function (f) { f.step = i; FIELD[f.id] = f; }); });
  AN.forEach(function (x) { FIELD[x.id] = { id: x.id, type: x.units ? 'unitnum' : 'number', units: x.units, label: x.label, min: 0, max: x.max, analysis: true, step: 4 }; });

  function lbl(f) { return isStaff() && f.staffLabel ? f.staffLabel : (f.label || ''); }
  function visible(f, a) { if (f.analysis) return C.report(a); return !f.showIf || !!f.showIf(a); }
  function optLabel(opts, v) { for (var i = 0; i < opts.length; i++) if (opts[i][0] === v) return opts[i][1]; return v == null ? '' : String(v); }
  function isEmptyVal(v) {
    if (v == null || v === '' || v === false) return true;
    if (Array.isArray(v)) return v.length === 0;
    if (typeof v === 'object') { for (var k in v) { if (k === 'u') continue; if (v[k] != null && String(v[k]).trim() !== '') return false; } return true; }
    return String(v).trim() === '';
  }
  function defUnit(f, a) { return typeof f.unitDef === 'function' ? f.unitDef(a) : (f.unitDef || UNITS[f.units].def); }

  // The answers that count: only the questions that are showing (an answer left behind on a branch the person
  // turned away from is dropped), and no empty ones.
  function effective(a) {
    var out = {};
    STEPS.forEach(function (st) {
      st.fields.forEach(function (f) {
        if (f.type === 'note' || f.type === 'estimator' || f.type === 'files' || f.type === 'check') return;
        if (!visible(f, a)) return;
        if (f.type === 'analysis') { AN.forEach(function (x) { if (!isEmptyVal(a[x.id])) out[x.id] = a[x.id]; }); return; }
        if (!isEmptyVal(a[f.id])) out[f.id] = a[f.id];
      });
    });
    if (out.d_daily && a.d_est_note) out.d_est_note = a.d_est_note;
    return out;
  }

  /* ============================================================
     ENGINEERING CORE (pure — no DOM)
     ============================================================ */
  var DEFAULT_TDS = { municipal: 300, rain: 50, borehole: 1000, surface: 400, seawater: 35000, effluent: 1000, process: 1000, other: 800 };
  var CLASS_LABEL = { low: 'Tap-water RO', bwro: 'Brackish-water RO', hbwro: 'High-salinity brackish RO', swro: 'Seawater RO' };
  // FilmTec design guidelines for 8-inch elements (Form 45-D01695): design flux range (LMH) by feed source.
  var FLUX = {
    borehole: [27, 34, 'Well water (SDI < 3)'],
    municipal: [20, 27, 'Surface supply, conventional pre-treatment (SDI < 5)'],
    surface: [20, 27, 'Surface supply, conventional pre-treatment (SDI < 5)'],
    rain: [20, 27, 'Surface supply, conventional pre-treatment (SDI < 5)'],
    other: [20, 27, 'Surface supply, conventional pre-treatment (SDI < 5)'],
    effluent: [14, 20, 'Wastewater, conventional pre-treatment (SDI < 5)'],
    process: [14, 20, 'Wastewater, conventional pre-treatment (SDI < 5)'],
    seawater: [12, 17, 'Seawater, open intake (SDI < 5)']
  };
  function feedPressure(tds, cls) { return cls === 'swro' ? 60 : tds >= 15000 ? 45 : tds >= 10000 ? 35 : tds >= 3000 ? 22 : tds >= 1000 ? 15 : 10; }   // bar, rule of thumb

  // Standard Methods 1030 E: cation–anion balance. meq/L from mg/L (alkalinity and hardness as CaCO₃, nitrate and ammonia as N).
  function ionBalance(a) {
    var ca = pos(a.an_ca), mg = pos(a.an_mg), th = pos(a.an_th), na = pos(a.an_na), k = pos(a.an_k), nh = pos(a.an_nh3), ba = pos(a.an_ba), sr = pos(a.an_sr);
    var alk = pos(a.an_alk), cl = pos(a.an_cl), so4 = pos(a.an_so4), no3 = conv(a.an_no3, 'no3'), f = pos(a.an_f);
    var hasHard = isN(ca) || isN(mg) || isN(th);
    if (!hasHard || !isN(na) || !isN(cl) || !(isN(alk) || isN(so4))) return { ok: false };
    var cat = 0, an = 0;
    if (isN(ca) || isN(mg)) cat += (ca || 0) / 20.04 + (mg || 0) / 12.153; else cat += th / 50.04;
    cat += na / 22.99 + (k || 0) / 39.098 + (nh || 0) / 14.007 + (ba || 0) / 68.665 + (sr || 0) / 43.81;
    an += (alk || 0) / 50.04 + cl / 35.453 + (so4 || 0) / 48.03 + (no3 || 0) / 14.007 + (f || 0) / 18.998;
    var sum = cat + an, diff = sum > 0 ? 100 * (cat - an) / sum : 0, band, pass;
    if (an <= 3) { band = '±0.2 meq/L'; pass = Math.abs(cat - an) <= 0.2; }
    else if (an <= 10) { band = '±2 %'; pass = Math.abs(diff) <= 2; }
    else { band = '±5 %'; pass = Math.abs(diff) <= 5; }
    return { ok: true, cat: cat, an: an, diff: diff, band: band, pass: pass };
  }
  function tdsEcRatio(a) {
    var tds = pos(a.an_tds), ec = conv(a.an_ec, 'ec');
    if (!isN(tds) || !isN(ec) || tds <= 0 || ec <= 0) return null;
    var r = tds / ec; return { r: r, ok: r >= 0.55 && r <= 0.70 };
  }

  // SANS 241-1:2015 limits, raw water (for a drinking-water plant): [field, label, limit, second (stricter) limit, unit, kind,
  // the second limit's kind (aesthetic unless given)]. pH has a range, 5 to 9.7 (operational): sansCheck tests it apart.
  var SANS241 = [
    ['an_no3', 'Nitrate', 11, null, 'mg/L as N', 'health'],
    ['an_f', 'Fluoride', 1.5, null, 'mg/L', 'health'],
    ['an_as', 'Arsenic', 10, null, 'µg/L', 'health'],
    ['an_ba', 'Barium', 0.7, null, 'mg/L', 'health'],
    ['an_b', 'Boron', 2.4, null, 'mg/L', 'health'],
    ['an_so4', 'Sulphate', 500, 250, 'mg/L', 'health'],
    ['an_fe', 'Iron', 2, 0.3, 'mg/L', 'health'],
    ['an_mn', 'Manganese', 0.4, 0.1, 'mg/L', 'health'],
    ['an_ecoli', 'E. coli', 0, null, 'per 100 mL', 'health'],
    ['an_ec', 'Conductivity', 170, null, 'mS/m', 'aesthetic'],
    ['an_tds', 'TDS', 1200, null, 'mg/L', 'aesthetic'],
    ['an_na', 'Sodium', 200, null, 'mg/L', 'aesthetic'],
    ['an_cl', 'Chloride', 300, null, 'mg/L', 'aesthetic'],
    ['an_nh3', 'Ammonia', 1.5, null, 'mg/L as N', 'aesthetic'],
    ['an_turb', 'Turbidity', 5, 1, 'NTU', 'aesthetic', 'operational'],
    ['an_al', 'Aluminium', 0.3, null, 'mg/L', 'operational']
  ];
  function sansCheck(a) {
    var out = [];
    SANS241.forEach(function (s) {
      var v = s[0] === 'an_no3' ? conv(a.an_no3, 'no3') : s[0] === 'an_ec' ? (function () { var e = conv(a.an_ec, 'ec'); return isN(e) ? e / 10 : null; })() : pos(a[s[0]]);
      if (!isN(v)) return;
      if (v > s[2]) out.push({ label: s[1], v: v, lim: s[2], unit: s[4], kind: s[5] });
      else if (s[3] != null && v > s[3]) out.push({ label: s[1], v: v, lim: s[3], unit: s[4], kind: s[6] || 'aesthetic' });
    });
    var ph = pos(a.an_ph);
    if (isN(ph) && (ph < 5 || ph > 9.7)) out.push({ label: 'pH', v: ph, lim: ph < 5 ? 5 : 9.7, unit: '', kind: 'operational', below: ph < 5 });
    return out;
  }

  function assess(a) {
    a = a || {};
    var r = { pre: [], post: [], checks: [], sans: [], eng: null };
    var app = a.u_app || '', src = a.s_type || '';
    var drinking = C.drinking(a);
    r.drinking = drinking;

    // ---- demand: design permeate flow (m³/h) and daily volume
    var hoursIn = pos(a.d_hours);
    var hours = isN(hoursIn) && hoursIn > 0 ? Math.min(24, hoursIn) : DEFAULT_HOURS;
    var qday = conv(a.d_daily, 'vday'), qflow = conv(a.d_flow, 'vhr'), qp = null;
    if (isN(qflow) && qflow > 0) qp = qflow;
    if (isN(qday) && qday > 0) qp = Math.max(qp || 0, qday / hours);
    if (!(isN(qday) && qday > 0) && isN(qp)) qday = qp * hours;
    r.hours = hours; r.hoursAssumed = !(isN(hoursIn) && hoursIn > 0); r.qp = qp; r.qday = isN(qday) && qday > 0 ? qday : null;

    // ---- feed salinity and system class
    var tds = pos(a.an_tds), basis = 'measured', ec = conv(a.an_ec, 'ec');
    if (!(isN(tds) && tds > 0) && isN(ec) && ec > 0) { tds = ec * 0.65; basis = 'ec'; }
    if (!(isN(tds) && tds > 0)) { tds = DEFAULT_TDS[src] || 800; basis = 'assumed'; }
    r.tds = tds; r.tdsBasis = basis;
    var cls = (src === 'seawater' || tds >= 25000) ? 'swro' : tds >= 10000 ? 'hbwro' : tds >= 1000 ? 'bwro' : 'low';
    r.cls = cls; r.clsLabel = CLASS_LABEL[cls];

    // ---- recovery (indicative): by salinity, held down for fouling feeds and small units, capped by silica
    var R = cls === 'swro' ? 0.40 : cls === 'hbwro' ? 0.55 : tds >= 3000 ? 0.65 : 0.75;
    if ((src === 'effluent' || src === 'process') && R > 0.70) R = 0.70;
    if (isN(qp) && qp < 0.05 && R > 0.30) R = 0.30;
    else if (isN(qp) && qp < 0.25 && R > 0.50) R = 0.50;
    var sio2 = pos(a.an_sio2);
    r.silicaLimit = null;
    if (isN(sio2) && sio2 > 0) {
      var rsi = 1 - sio2 / SIO2_LIMIT;
      r.silicaLimit = rsi;
      if (rsi < R) { R = Math.max(0.25, rsi); r.silicaLimited = true; }
    }
    r.R = R; r.cf = 1 / (1 - R);
    if (isN(qp)) { r.qf = qp / R; r.qc = r.qf - qp; }
    if (r.qday != null) r.concDay = r.qday * (1 / R - 1);
    r.concTds = tds / (1 - R);   // upper estimate (all salt rejected)

    // ---- pre-treatment
    var chl = pos(a.an_cl2);
    var chlorinated = a.s_chlor === 'yes' || (src === 'municipal' && a.s_chlor !== 'no') || has(a.s_existing, 'chlor') || (isN(chl) && chl > 0);
    if (chlorinated) r.pre.push({ lvl: isN(chl) && chl > 0.1 ? 'act' : 'watch', t: 'Remove the chlorine first',
      d: 'Activated carbon or sodium metabisulphite (SMBS) dosing ahead of the membranes' + (isN(chl) ? ' — your water has ' + fmt(chl, 2) + ' mg/L free chlorine.' : '.'),
      b: 'Polyamide RO membranes are damaged by free chlorine. Membrane makers set the feed limit at about 0.1 mg/L, and aim for none.' });

    var fe = pos(a.an_fe), mn = pos(a.an_mn);
    if ((isN(fe) && fe > 0.05) || (isN(mn) && mn > 0.05)) {
      r.pre.push({ lvl: (fe || 0) > 0.3 || (mn || 0) > 0.1 ? 'act' : 'watch', t: 'Iron and manganese removal',
        d: 'Oxidation and filtration ahead of the RO' + (isN(fe) ? ' — iron ' + fmt(fe, 2) + ' mg/L' : '') + (isN(mn) ? (isN(fe) ? ', manganese ' : ' — manganese ') + fmt(mn, 2) + ' mg/L' : '') + '.',
        b: 'Membrane makers limit oxidised iron and manganese in RO feed to about 0.05 mg/L; above that they foul the membranes.' });
    } else if (!isN(fe) && !isN(mn) && (has(a.s_stain, 'orange') || has(a.s_stain, 'black'))) {
      r.pre.push({ lvl: 'watch', t: 'Possible iron or manganese', d: 'The staining suggests it — include iron and manganese in the water test.' });
    }

    var turb = pos(a.an_turb), sdi = pos(a.an_sdi);
    var filtB = 'RO feed should be below 1 NTU turbidity and below SDI 5 (below 3 is better).';
    if ((isN(turb) && turb > 1) || (isN(sdi) && sdi > 5)) {
      r.pre.push({ lvl: 'act', t: 'Filtration ahead of the RO', d: 'Multimedia filtration or ultrafiltration' + (isN(turb) && turb > 1 ? ' — turbidity is ' + fmt(turb, 1) + ' NTU' : '') + (isN(sdi) && sdi > 5 ? (isN(turb) && turb > 1 ? ', SDI ' : ' — SDI ') + fmt(sdi, 1) : '') + '.', b: filtB });
    } else if (['surface', 'effluent', 'process', 'rain'].indexOf(src) !== -1) {
      r.pre.push({ lvl: 'watch', t: 'Clarification and filtration (or ultrafiltration)', d: src === 'rain' ? 'Harvested rainwater picks up particles and organics from roofs and tanks.' : src === 'surface' ? 'Normal for river and dam water ahead of an RO.' : 'Normal for effluent and process water ahead of an RO.', b: filtB });
    } else if (has(a.s_look, 'cloudy')) {
      r.pre.push({ lvl: 'watch', t: 'Filtration ahead of the RO', d: 'Cloudy water has to be filtered before the membranes.', b: filtB });
    } else if (isN(sdi) && sdi > 3) {
      r.pre.push({ lvl: 'info', t: 'SDI between 3 and 5', d: 'Workable, with a lower membrane flux and more frequent cleaning — or better filtration.', b: filtB });
    }

    var ca = pos(a.an_ca), mgv = pos(a.an_mg), th = pos(a.an_th);
    if (!isN(th) && (isN(ca) || isN(mgv))) th = (ca || 0) * 2.497 + (mgv || 0) * 4.118;
    r.th = th;
    var also = [];
    if (pos(a.an_ba) > 0) also.push('barium sulphate');
    if (isN(sio2) && sio2 > 20) also.push('silica');
    if (isN(qp) && qp < 0.25) {
      if (isN(th) && th > 170) r.pre.push({ lvl: 'watch', t: 'Softening or antiscalant', d: 'Hardness of ' + fmt(th, 0) + ' mg/L as CaCO₃ scales small RO units — a softener or antiscalant dosing ahead of it.', b: 'Small RO units are usually rated for hardness below about 170 mg/L as CaCO₃ (10 grains), or softened feed.' });
    } else if (isN(qp)) {
      r.pre.push({ lvl: 'info', t: 'Antiscalant dosing', d: 'Standard on a plant this size' + (isN(th) ? ' — hardness ' + fmt(th, 0) + ' mg/L as CaCO₃' : '') + (also.length ? '; it must also hold back ' + also.join(' and ') : '') + '. The product is chosen from the full analysis.', b: 'Scale control is set from the concentrate chemistry (LSI, sulphate and silica saturation) at the design recovery.' });
    }

    var og = pos(a.an_og);
    if ((isN(og) && og > 0) || has(a.s_look, 'oily')) r.pre.push({ lvl: 'act', t: 'Remove all oil and grease', d: 'Oil fouls RO membranes permanently — it has to be taken out completely (separation, DAF or coalescing filtration) ahead of the plant.', b: 'The feed limit for oil and grease is effectively zero.' });
    var h2s = pos(a.an_h2s);
    if ((isN(h2s) && h2s > 0.1) || has(a.s_look, 'egg')) r.pre.push({ lvl: 'watch', t: 'Hydrogen sulphide', d: 'Keep the feed sealed from air, or oxidise and filter the sulphide out — otherwise sulphur fouls the membranes.', b: 'About 0.1 mg/L is the feed limit unless the system stays free of oxygen.' });
    var toc = pos(a.an_toc), cod = pos(a.an_cod);
    if ((isN(toc) && toc > 3) || (isN(cod) && cod > 10) || has(a.s_look, 'colour')) r.pre.push({ lvl: 'watch', t: 'Organic load', d: 'Risk of organic and biological fouling — activated carbon or ultrafiltration ahead of the RO, and a fouling-resistant membrane.', b: 'Membrane makers advise TOC below about 2–3 mg/L and COD below about 10 mg/L in RO feed.' });
    var al = pos(a.an_al);
    if (isN(al) && al > 0.05) r.pre.push({ lvl: 'watch', t: 'Aluminium', d: fmt(al, 2) + ' mg/L aluminium (often carried over from an aluminium coagulant) fouls membranes.', b: 'Keep aluminium in RO feed below about 0.05 mg/L.' });
    var ecoli = pos(a.an_ecoli);
    if (isN(ecoli) && ecoli > 0) r.pre.push({ lvl: 'watch', t: 'Bacteria in the raw water', d: 'Disinfect the feed (then take the chlorine out before the RO), and disinfect the treated water too.' });

    // ---- after the RO
    if (drinking) {
      r.post.push({ lvl: 'info', t: 'Remineralisation and pH correction', d: 'RO water is very soft and slightly acidic — it corrodes pipes and fittings and tastes flat. A calcite filter or dosing puts some hardness back.' });
      r.post.push({ lvl: 'info', t: 'Disinfection of the treated water', d: 'UV and/or chlorination, because a storage tank can re-contaminate clean water.' });
    }
    if (a.u_quality === 'high' || has(a.u_post, 'polish') || app === 'lab') r.post.push({ lvl: 'info', t: 'Polishing after the RO', d: 'A second RO pass and/or EDI or mixed-bed ion exchange to reach high purity.' });

    // ---- SANS 241 (raw water, drinking-water plants)
    if (drinking) r.sans = sansCheck(a);

    // ---- engineering pre-size (Hadron staff only)
    if (isN(qp)) {
      var fx = FLUX[src] || FLUX.other, flux = (fx[0] + fx[1]) / 2, big = qp >= 1, area = big ? 37 : 7.6;
      var el = Math.max(1, Math.ceil(qp * 1000 / (flux * area)));
      var p = feedPressure(tds, cls);
      r.eng = { flux: flux, fluxRange: fx, elType: big ? '8-inch (8040, ≈37 m²)' : '4-inch (4040, ≈7.6 m²)', elements: el, actualFlux: qp * 1000 / (el * area), pBar: p,
        kw: r.qf * p / (36 * 0.65), kwhm3: p / (36 * 0.65 * R) };
    }

    // ---- things to check
    var yieldM3h = conv(a.s_yield, 'vhr');
    if (src === 'borehole' && isN(yieldM3h) && yieldM3h > 0 && isN(r.qf)) {
      if (yieldM3h >= r.qf) r.checks.push({ lvl: 'ok', t: 'Borehole yield is enough', d: 'The borehole gives ' + flowStr(yieldM3h) + '; the plant needs about ' + flowStr(r.qf) + ' of raw water.' });
      else if (yieldM3h * 24 >= r.qf * hours) r.checks.push({ lvl: 'watch', t: 'Borehole can’t feed the plant directly', d: 'It gives ' + flowStr(yieldM3h) + ' and the plant draws about ' + flowStr(r.qf) + ' — but over 24 hours it yields enough. A raw-water tank between borehole and plant solves it.' });
      else r.checks.push({ lvl: 'act', t: 'Not enough borehole water', d: 'The plant needs about ' + dayStr(r.qf * hours) + ' of raw water at ' + pct(R) + ' recovery; the borehole yields at most ' + dayStr(yieldM3h * 24) + '. Options: another source, a higher recovery (if the chemistry allows) or less treated water.' });
    }
    if (r.eng && a.t_power === 'single' && r.eng.kw > 2.2) r.checks.push({ lvl: 'watch', t: 'Probably needs three-phase power', d: 'The high-pressure pump for a plant this size is roughly ' + fmt(r.eng.kw, 1) + ' kW — more than single-phase supplies usually run. Three-phase power or a generator may be needed.' });
    if (a.t_power === 'solar') r.checks.push({ lvl: 'info', t: 'Off-grid power', d: 'We size the plant and the treated-water tank around the hours of power you have.' });
    if (a.t_power_rel === 'outages') r.checks.push({ lvl: 'info', t: 'Power outages', d: 'Size the treated-water storage to ride through outages, with automatic restart on the plant.' });

    var cd = r.concDay, cdTxt = cd != null ? 'About ' + dayStr(cd) + ' of concentrate' : 'The concentrate', ctds = fmt(sig2(r.concTds), 0);
    switch (a.t_drain) {
      case 'sewer': r.checks.push({ lvl: 'info', t: 'Concentrate to sewer', d: cdTxt + ' goes to the sewer. Larger volumes usually need the municipality’s trade-effluent approval.' }); break;
      case 'river': case 'soakaway': r.checks.push({ lvl: 'watch', t: 'Concentrate to land or water', d: cdTxt + ' at about ' + ctds + ' mg/L TDS may need authorisation under the National Water Act (in South Africa) or the local equivalent.' }); break;
      case 'irrigation': r.checks.push(r.concTds > 2000 ? { lvl: 'watch', t: 'Concentrate too salty for most irrigation', d: 'It will be about ' + ctds + ' mg/L TDS — above the level where most crops and soils suffer.', b: 'FAO irrigation guidelines: severe restriction above about 3 dS/m (≈2 000 mg/L TDS).' } : { lvl: 'info', t: 'Concentrate for irrigation', d: 'It will be about ' + ctds + ' mg/L TDS — check it suits the plants and soil.' }); break;
      case 'pond': r.checks.push({ lvl: 'info', t: 'Evaporation pond', d: cdTxt + ' a day — the pond is sized on that and the local evaporation rate.' }); break;
      case 'reuse': r.checks.push({ lvl: 'info', t: 'Reusing the concentrate', d: cdTxt + ' at about ' + ctds + ' mg/L TDS — fine for flushing toilets or washing where the salt doesn’t matter.' }); break;
      case 'unsure': r.checks.push({ lvl: 'watch', t: 'Plan for the concentrate', d: cdTxt + ' needs somewhere to go. We’ll advise — it often decides the recovery we design for.' }); break;
    }

    var tmin = num(a.s_temp && a.s_temp.min), tmax = num(a.s_temp && a.s_temp.max);
    if (isN(tmax) && tmax > 45) r.checks.push({ lvl: 'act', t: 'Feed above 45 °C', d: 'Standard RO membranes are rated to 45 °C — the feed has to be cooled.' });
    else if (isN(tmax) && tmax > 35) r.checks.push({ lvl: 'watch', t: 'Warm feed', d: 'Above about 35 °C salt passage rises and fouling speeds up — the design has to allow for it.' });
    if (isN(tmin) && tmin < 10) r.checks.push({ lvl: 'watch', t: 'Cold water in winter', d: 'At ' + fmt(tmin, 0) + ' °C the membranes make less water at the same pressure — the plant needs more pressure or membrane area.' });

    if (cls === 'swro') r.checks.push({ lvl: 'info', t: 'Seawater plant', d: 'High-pressure pump (about 55–70 bar), corrosion-resistant materials (duplex or super-duplex steel on the high-pressure side) and usually an energy-recovery device.' });
    if (r.silicaLimited) r.checks.push({ lvl: 'watch', t: 'Silica limits the recovery', d: 'At ' + fmt(sio2, 0) + ' mg/L silica the recovery is held to about ' + pct(R) + ', so silica in the concentrate stays below ' + SIO2_LIMIT + ' mg/L.', b: 'Membrane makers advise reviewing the antiscalant when concentrate silica goes above about 140 mg/L.' });
    if (basis === 'assumed') r.checks.push({ lvl: 'info', t: 'No salinity figure yet', d: 'We assumed about ' + fmt(tds, 0) + ' mg/L TDS for ' + optLabel(SOURCES, src || 'other').toLowerCase() + ' — the analysis will firm this up.' });

    var ib = ionBalance(a); r.ib = ib;
    if (ib.ok && !ib.pass) r.checks.push({ lvl: 'watch', t: 'The analysis doesn’t balance', d: 'Cations ' + fmt(ib.cat, 2) + ' and anions ' + fmt(ib.an, 2) + ' meq/L (' + fmt(ib.diff, 1) + ' %). Usually an ion is missing or a value is mistyped — we’ll check it against the report.', b: 'Standard Methods 1030 E accepts ' + ib.band + ' at this anion total.' });
    var ter = tdsEcRatio(a);
    if (ter && !ter.ok) r.checks.push({ lvl: 'info', t: 'TDS and conductivity don’t match well', d: 'TDS ÷ EC = ' + fmt(ter.r, 2) + ' (usually 0.55–0.70): one of the two may be wrong, or the water is unusual.' });
    if (/^\d{4}-\d{2}/.test(a.a_date || '')) {
      var p2 = a.a_date.split('-'), ageMonths = (new Date().getFullYear() - +p2[0]) * 12 + (new Date().getMonth() + 1 - +p2[1]);
      if (ageMonths > 12) r.checks.push({ lvl: 'info', t: 'The analysis is over a year old', d: 'Water quality drifts — a fresh sample is worth taking before the final design.' });
    }
    var grow = pos(a.d_growth_pct);
    if (isN(grow) && grow > 0 && isN(qp)) r.checks.push({ lvl: 'info', t: 'Room to grow', d: 'With ' + fmt(grow, 0) + ' % more water the plant would make about ' + flowStr(qp * (1 + grow / 100)) + ' — the design can leave space for extra membranes.' });
    if (a.d_critical === 'critical') r.checks.push({ lvl: 'info', t: 'Critical supply', d: 'Duty/standby pumps and enough treated-water storage — or two smaller plants side by side.' });
    if (has(a.s_existing, 'ro')) r.checks.push({ lvl: 'info', t: 'Existing RO', d: 'Have its membrane model and recent operating logs ready — upgrading it may cost less than a new plant.' });
    return r;
  }

  // How much of what a designer usually needs is in the enquiry. counts = { a_files: n, p_photos: n }.
  function completeness(a, counts) {
    counts = counts || {};
    var anyAn = AN.some(function (x) { return !isEmptyVal(a[x.id]); });
    var items = [
      ['a water analysis', a.a_have === 'yes' && ((counts.a_files || 0) > 0 || anyAn)],
      ['TDS or conductivity', isN(pos(a.an_tds)) || isN(conv(a.an_ec, 'ec'))],
      ['hardness or calcium', isN(pos(a.an_th)) || isN(pos(a.an_ca))],
      ['iron and manganese', isN(pos(a.an_fe)) && isN(pos(a.an_mn))],
      ['the water temperature', !!(a.s_temp && (num(a.s_temp.min) != null || num(a.s_temp.max) != null))],
      ['the hours the plant can run', !isEmptyVal(a.d_hours)],
      ['the treatment already in place', Array.isArray(a.s_existing) && a.s_existing.length > 0]
    ];
    if (a.s_type === 'borehole') items.push(['the borehole yield', !!(a.s_yield && pos(a.s_yield.v) != null)]);
    if (a.u_app !== 'home') {
      items.push(['silica', isN(pos(a.an_sio2))]);
      items.push(['the space available', !isEmptyVal(a.t_space)]);
      items.push(['site photos', (counts.p_photos || 0) > 0]);
    }
    items.push(['a budget range', !!a.p_budget]);
    var done = items.filter(function (x) { return x[1]; }).length;
    return { pct: Math.round(100 * done / items.length), missing: items.filter(function (x) { return !x[1]; }).map(function (x) { return x[0]; }) };
  }

  /* ============================================================
     SELF-TESTS — assert on load; runnable via window.HG_ROENQ.selfTest()
     ============================================================ */
  function selfTest() {
    var out = [], ok = true;
    function ap(cond, msg) { out.push((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) ok = false; }
    function near(x, y, t) { return isN(x) && Math.abs(x - y) <= (t == null ? 0.01 : t); }
    // 1) 50 m³/day over 20 h → 2.5 m³/h; municipal (assumed 300 mg/L) → tap-water RO at 75 %
    var r1 = assess({ d_daily: { v: '50', u: 'm3d' }, s_type: 'municipal' });
    ap(near(r1.qp, 2.5), 'qp = 2.5 m³/h (got ' + r1.qp + ')');
    ap(r1.cls === 'low' && near(r1.R, 0.75), 'municipal → tap-water RO at 75 % (got ' + r1.cls + ' ' + r1.R + ')');
    ap(near(r1.qf, 3.333, 0.001) && near(r1.concDay, 16.667, 0.01), 'feed 3.33 m³/h, concentrate 16.7 m³/day (got ' + r1.qf + ', ' + r1.concDay + ')');
    ap(r1.pre.some(function (f) { return /chlorine/i.test(f.t); }), 'municipal → remove chlorine');
    // 2) borehole 2 500 mg/L with 50 mg/L silica: silica caps recovery at 1 − 50/140 = 64.3 %
    var r2 = assess({ d_daily: { v: '50', u: 'm3d' }, s_type: 'borehole', an_tds: '2500', an_sio2: '50' });
    ap(r2.cls === 'bwro' && r2.silicaLimited && near(r2.R, 1 - 50 / 140, 0.0001), 'silica-limited recovery 64.3 % (got ' + r2.R + ')');
    // 3) seawater → 40 %; 1 m³/h → feed 2.5 m³/h
    var r3 = assess({ d_flow: { v: '1', u: 'm3h' }, s_type: 'seawater' });
    ap(r3.cls === 'swro' && near(r3.R, 0.40) && near(r3.qf, 2.5), 'seawater: 40 %, feed 2.5 m³/h (got ' + r3.R + ', ' + r3.qf + ')');
    // 4) 500 L/day for a home → 25 L/h → a small unit at 30 %
    var r4 = assess({ d_daily: { v: '500', u: 'Ld' }, s_type: 'municipal', u_app: 'home' });
    ap(near(r4.qp, 0.025) && near(r4.R, 0.30), 'home 500 L/day → 25 L/h at 30 % (got ' + r4.qp + ', ' + r4.R + ')');
    // 5) ion balance: Ca 2.0 + Mg 1.0 + Na 1.0 meq/L vs alkalinity 2.0 + Cl 1.0 + SO₄ 1.0 meq/L → balanced
    var ib = ionBalance({ an_ca: '40.08', an_mg: '12.153', an_na: '22.99', an_alk: '100.08', an_cl: '35.453', an_so4: '48.03' });
    ap(ib.ok && ib.pass && near(ib.cat, 4.0, 0.01) && near(ib.an, 4.0, 0.01), 'ion balance 4.0 / 4.0 meq/L passes (got ' + (ib.cat || 0).toFixed(3) + ' / ' + (ib.an || 0).toFixed(3) + ')');
    var ib2 = ionBalance({ an_ca: '80', an_na: '23', an_cl: '35.45', an_alk: '50' });
    ap(ib2.ok && !ib2.pass, 'unbalanced analysis fails (diff ' + fmt(ib2.diff, 1) + ' %)');
    // 6) nitrate entered as NO₃: 44.27 mg/L = 10 mg/L as N (below 11); 12 as N is above
    ap(near(conv({ v: '44.27', u: 'NO3' }, 'no3'), 10, 0.001), 'nitrate 44.27 as NO₃ = 10 as N');
    ap(sansCheck({ an_no3: { v: '12', u: 'N' } }).length === 1 && sansCheck({ an_no3: { v: '44.27', u: 'NO3' } }).length === 0, 'SANS 241 nitrate flag at > 11 mg/L as N');
    // 7) EC 150 mS/m = 1 500 µS/cm → TDS ≈ 975 mg/L
    var r7 = assess({ d_daily: { v: '10', u: 'm3d' }, s_type: 'borehole', an_ec: { v: '150', u: 'mSm' } });
    ap(r7.tdsBasis === 'ec' && near(r7.tds, 975, 0.5), 'EC 150 mS/m → TDS ≈ 975 (got ' + r7.tds + ')');
    // 8) borehole yield: plant 2.5 m³/h at 75 % → feed 3.33 m³/h, 66.7 m³ over 20 h; 2 m³/h (48 m³/day) is short, 3 m³/h (72) needs a tank
    var y2 = assess({ d_daily: { v: '50', u: 'm3d' }, s_type: 'borehole', an_tds: '800', s_yield: { v: '2', u: 'm3h' } });
    var y3 = assess({ d_daily: { v: '50', u: 'm3d' }, s_type: 'borehole', an_tds: '800', s_yield: { v: '3', u: 'm3h' } });
    ap(y2.checks.some(function (c) { return c.lvl === 'act' && /borehole/i.test(c.t); }), 'yield 2 m³/h → not enough water');
    ap(y3.checks.some(function (c) { return c.lvl === 'watch' && /borehole/i.test(c.t); }), 'yield 3 m³/h → raw-water tank');
    // 9) pre-size: borehole, 2.5 m³/h at 30.5 LMH on 37 m² elements → 3 × 8040
    ap(y2.eng && y2.eng.elements === 3, 'borehole 2.5 m³/h → 3 × 8040 (got ' + (y2.eng && y2.eng.elements) + ')');
    // 10) number entry: decimal comma and thousands
    ap(num('2,5') === 2.5 && num('1,200') === 1200 && num('1 200') === 1200 && num('0,025') === 0.025 && num('abc') === null, 'numbers: 2,5 · 1,200 · 1 200 · 0,025 · abc');
    // ... but the form doesn't guess at one comma with three digits after it: 1025 or 1.025?
    ap(/1025 or 1\.025/.test(numErr('1,025', {}) || '') && !numErr('1,234,567', {}) && !numErr('1,234.5', {}) && !numErr('1 025', {}) && !numErr('0,025', {}) && !numErr('1,02', {}) && !numErr('1.025', {}),
      'typed 1,025 is asked about; 1,234,567 · 1,234.5 · 1 025 · 0,025 · 1,02 · 1.025 are not');
    // SANS 241: barium and boron (chronic health), pH 5 to 9.7 (operational), turbidity 1 (operational) and 5 (aesthetic)
    var sn = function (a) { return sansCheck(a).map(function (x) { return x.label + ':' + x.kind + ':' + x.lim + (x.below ? ':below' : ''); }).join(','); };
    ap(sn({ an_ba: '0.8', an_b: '2.5' }) === 'Barium:health:0.7,Boron:health:2.4' && sn({ an_ba: '0.7', an_b: '2.4' }) === '', 'SANS 241 barium above 0.7, boron above 2.4');
    ap(sn({ an_ph: '4.5' }) === 'pH:operational:5:below' && sn({ an_ph: '10' }) === 'pH:operational:9.7' && sn({ an_ph: '5' }) === '' && sn({ an_ph: '9.7' }) === '', 'SANS 241 pH outside 5 to 9.7');
    ap(sn({ an_turb: '3' }) === 'Turbidity:operational:1' && sn({ an_turb: '6' }) === 'Turbidity:aesthetic:5' && sn({ an_turb: '1' }) === '', 'SANS 241 turbidity: above 1 operational, above 5 aesthetic');
    ap(sansLine(sansCheck({ an_ph: '4.5' })[0]) === 'pH 4.5 — below the operational limit of 5', 'pH line reads "below"');
    // 11) a branch turned away from doesn't count: u_other only when "Something else"
    var eff = effective({ u_app: 'home', u_other: 'left behind', t_country: 'South Africa' });
    ap(!('u_other' in eff) && eff.u_app === 'home', 'hidden answers are dropped');
    // 12) an enquiry of an unexpected shape (another version, or a tampered one) is still shown, as text
    var junk = { u_app: 'drink', u_post: 'uv', t_gps: { lat: 1, lng: 'x' }, d_daily: null, d_flow: 7, t_space: 5, a_date: ['2020-01'], s_temp: 'hot', u_concerns: { a: 1 }, a_have: 'yes', an_tds: { v: 'x' }, an_ec: 9 };
    var rowsOk = true; try { STEPS.forEach(function (st) { summaryRows(st, junk, { a_files: 'x' }); }); cachePayload({ answers: junk, files: { a_files: 'x', p_photos: [null, 3] } }); } catch (e) { rowsOk = false; }
    ap(rowsOk, 'answers of the wrong shape are shown, not fatal');
    var sf = cachePayload({ answers: { c_name: 'Ann', zz_unknown: 'x'.repeat(5000), p_notes: 'y'.repeat(9000), u_concerns: ['fe', 7, 'mn'] }, files: { a_files: 'x', p_photos: [null, { name: 'p.jpg', type: 'image/jpeg', size: 9, data: 'data:image/jpeg;base64,AA' }] } });
    ap(!sf.files.a_files && sf.files.p_photos.length === 1 && !('data' in sf.files.p_photos[0]) && !('zz_unknown' in sf.answers) && sf.answers.p_notes.length === 2000 && sf.answers.u_concerns.length === 2,
      'kept on the phone: known answers only, each short, attachments without their data');
    var t0 = Date.now(), big = num('1'.repeat(100000) + 'x');
    ap(big === null && Date.now() - t0 < 50, 'a 100 000-digit "number" is refused at once (' + (Date.now() - t0) + ' ms)');
    // 13) only plain addresses go into a mailto: link (no "?bcc=" or other headers riding along)
    ap(mailOk('jan.smit@acme.co.za') && !mailOk('a@b.co?bcc=x@evil.test') && !mailOk('a@b.co&body=x') && !mailOk('a@b') && !mailOk('<a@b.co>'), 'e-mail addresses for mailto: links');
    // 14) a "PDF" must start like one, and is saved under a .pdf name
    ap(isPdfData('data:application/pdf;base64,JVBERi0xLjQK') && !isPdfData('data:application/pdf;base64,PGh0bWw+') && pdfName('invoice.html') === 'invoice.pdf' && pdfName('Lab report.PDF') === 'Lab report.PDF', 'PDF check and .pdf names');
    out.forEach(function (l) { (l.indexOf('FAIL') === 0 ? console.error : console.log)('[RO enquiry self-test] ' + l); });
    console.log('[RO enquiry self-test] ' + (ok ? 'ALL PASS' : 'FAILURES ABOVE'));
    return { ok: ok, out: out };
  }

  /* ============================================================
     STATE
     ============================================================ */
  var S = { view: 'home', draft: null, files: {}, detail: null, detailSeq: 0, filter: 'open', busy: false, pulling: false, capped: false, older: null, olderDone: false, loadingOlder: false, done: null };
  var root = null;

  function newDraft() {
    var a = { t_country: 'South Africa' }, p = prof();
    if (p && !isStaff()) {   // a customer's own details; Hadron staff usually fill it in for a client
      if (p.full_name && p.full_name !== p.email) a.c_name = p.full_name;
      if (p.email) a.c_email = p.email;
      if (p.phone) a.c_phone = p.phone;
      var on = orgName(), local = String(p.email || '').split('@')[0];
      if (on && on !== p.full_name && on !== local) a.c_company = on;   // a self-signup's own org is named after the person: not a company
    }
    return { v: 1, id: newId(), createdAt: nowIso(), updatedAt: nowIso(), step: 0, maxStep: 0, a: a };
  }
  function draftHasContent(d) { if (!d || !d.a) return false; for (var k in d.a) { if (k !== 't_country' && !isEmptyVal(d.a[k])) return true; } return (d.step || 0) > 0; }
  var saveTimer = 0;
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 400); }
  function saveNow() {
    clearTimeout(saveTimer);
    if (!S.draft) return;
    S.draft.updatedAt = nowIso();
    if (!lsSet(DRAFT_KEY, S.draft) && !window.__hgTenantFrozen) toast('Couldn’t save on this phone — its storage is full.');
  }
  function fileCounts() { var c = {}; Object.keys(S.files || {}).forEach(function (k) { c[k] = (S.files[k] || []).length; }); return c; }
  function filesFor(a) {   // attachments of the questions that are showing
    var out = {};
    ['a_files', 'p_photos'].forEach(function (k) { if (visible(FIELD[k], a) && (S.files[k] || []).length) out[k] = S.files[k]; });
    return out;
  }
  function getList() { return arr(lsGet(LIST_KEY, [])).filter(function (x) { return x && typeof x.id === 'string'; }); }
  // The list on the phone: at most LIST_MAX enquiries, answers kept for the newest CACHE_PAYLOADS only (and for any
  // still waiting to send); if the phone's storage is nearly full, without answers rather than not at all.
  function saveList(list) {
    var n = 0;
    list = list.slice(0, LIST_MAX).map(function (x) {
      if (!x.payload) return x;
      if (n >= CACHE_PAYLOADS && !x.queued && !x.failed) { var y = Object.assign({}, x); delete y.payload; return y; }
      n++; return x;
    });
    if (lsSet(LIST_KEY, list)) return true;
    return lsSet(LIST_KEY, list.map(function (x) { var y = Object.assign({}, x); delete y.payload; return y; }));
  }
  function findItem(id) {
    var l = getList().concat(S.older || []);
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function updateLocal(id, fields) {
    var l = getList(), hit = false;
    l.forEach(function (x) { if (x.id === id) { Object.assign(x, fields); hit = true; } });
    if (hit) saveList(l);
    (S.older || []).forEach(function (x) { if (x.id === id) Object.assign(x, fields); });
  }
  // A sent enquiry is data from someone else's phone: anything in it may be missing or of the wrong shape.
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function filesOf(p) { var f = obj(p && p.files), out = {}; ['a_files', 'p_photos'].forEach(function (k) { var l = arr(f[k]).filter(function (x) { return x && typeof x === 'object'; }); if (l.length) out[k] = l; }); return out; }
  // What the phone keeps of a sent enquiry for offline viewing: the questionnaire's own answers, each short, and the
  // attachments' names — a few KB at most, whatever the enquiry held (it may come from anyone's phone).
  function cachePayload(p) {
    var a = obj(p && p.answers), out = {}, files = {}, f = filesOf(p);
    Object.keys(a).forEach(function (k) {
      if (!FIELD[k] && k !== 'd_est_note') return;
      var v = a[k];
      if (typeof v === 'string') out[k] = v.slice(0, 2000);
      else if (typeof v === 'number' || typeof v === 'boolean') out[k] = v;
      else if (Array.isArray(v)) out[k] = v.slice(0, 40).filter(function (x) { return typeof x === 'string'; }).map(function (x) { return x.slice(0, 120); });
      else if (v && typeof v === 'object') {
        var o = {};
        Object.keys(v).slice(0, 8).forEach(function (j) { var x = v[j]; if (typeof x === 'string') o[j] = x.slice(0, 60); else if (typeof x === 'number' || typeof x === 'boolean') o[j] = x; });
        out[k] = o;
      }
    });
    Object.keys(f).forEach(function (k) { files[k] = f[k].slice(0, MAX_FILES).map(function (x) { return { name: plain(x.name).slice(0, 200), type: plain(x.type).slice(0, 60), size: isN(x.size) ? x.size : null }; }); });
    var c = { answers: out, files: files };
    return JSON.stringify(c).length <= 40000 ? c : null;
  }
  // The attachments of the enquiry being written, kept with its id (so they can only ever come back with that enquiry).
  function saveFiles() { return !S.draft || lsSet(FILES_KEY, { id: S.draft.id, f: S.files || {} }); }
  function loadFiles(draftId) { var x = lsGet(FILES_KEY, null); return x && x.id === draftId ? obj(x.f) : {}; }
  // Enquiries waiting in the offline queue: the whole draft, until the server has them (a send the server refuses for
  // good — a daily limit, a role taken away meanwhile — then comes back as "Not sent", with its answers, to send again).
  function getOutbox() { return obj(lsGet(OUTBOX_KEY, {})); }
  function setOutbox(ob) { if (Object.keys(ob).length) lsSet(OUTBOX_KEY, ob); else lsDel(OUTBOX_KEY); }
  function deadReason(id) {
    var d = arr(lsGet(DEAD_KEY, [])), hit = null;
    d.forEach(function (x) { if (x && x.table === TABLE && x.id === id) hit = x; });
    return hit ? String(hit.reason || 'refused') : null;
  }

  var STATUS = {
    submitted: { cust: 'Received', staff: 'New', cls: 'new' },
    reviewing: { cust: 'Being reviewed', staff: 'Reviewing', cls: 'prog' },
    quoted: { cust: 'Proposal sent', staff: 'Proposal sent', cls: 'prog' },
    won: { cust: 'Order placed', staff: 'Won', cls: 'done' },
    lost: { cust: 'Closed', staff: 'Lost', cls: 'closed' },
    closed: { cust: 'Closed', staff: 'Closed', cls: 'closed' },
    withdrawn: { cust: 'Withdrawn', staff: 'Withdrawn', cls: 'closed' }
  };
  function statusOf(x) {
    if (x.failed) return { label: 'Not sent', cls: 'fail' };
    if (x.queued) return isPending(x.id) ? { label: 'Waiting to send', cls: 'wait' } : { label: 'Sending…', cls: 'wait' };
    var s = STATUS[x.status] || STATUS.submitted;
    return { label: isStaff() ? s.staff : s.cust, cls: s.cls };
  }
  var FILTERS = [['open', 'Open', ['submitted', 'reviewing']], ['quoted', 'Proposal sent', ['quoted']], ['won', 'Won', ['won']], ['closed', 'Closed', ['lost', 'closed', 'withdrawn']], ['all', 'All', null]];

  /* ============================================================
     STYLES — on the app's theme tokens, so light and dark both work
     ============================================================ */
  function injectStyles() {
    if (byId('roenq-styles')) return;
    var R = '#roq_root ';
    var css = [
      // position: relative keeps every absolutely placed bit (the screen-reader text, the hidden inputs) inside the scroll
      // area: without it they hang off the fixed .window, which then scrolls itself when a field gets focus.
      '#roq_root{color:var(--text);position:relative;}',
      R + '.rq-wrap{max-width:720px;margin:0 auto;}',
      R + '.rq-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px;margin:0 0 14px;}',
      R + '.rq-h3{font-size:16px;font-weight:800;margin:0 0 10px;color:var(--text);}',
      R + '.rq-h4{font-size:13px;font-weight:800;margin:16px 0 6px;color:var(--accent-ink);text-transform:uppercase;letter-spacing:.04em;}',
      R + '.rq-step-title{font-size:21px;font-weight:800;margin:4px 0 4px;color:var(--text);outline:none;line-height:1.25;}',
      R + '.rq-lead{color:var(--muted);font-size:14px;margin:0 0 16px;line-height:1.45;}',
      R + '.rq-hint{color:var(--muted);font-size:13px;margin:6px 0 0;line-height:1.45;}',
      R + '.rq-center{text-align:center;}',
      R + '.rq-req{color:var(--danger-ink);margin-left:3px;font-weight:800;}',
      R + '.rq-reqnote{margin:-6px 0 14px;}',
      // progress
      R + '.rq-prog{margin:0 0 10px;}',
      R + '.rq-prog-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);font-weight:700;}',
      R + '.rq-bar{height:6px;border-radius:6px;background:var(--bg-soft);overflow:hidden;margin:6px 0 10px;}',
      R + '.rq-bar span{display:block;height:100%;background:var(--accent);border-radius:6px;transition:width .25s;}',
      R + '.rq-dots{display:flex;gap:6px;list-style:none;margin:0;padding:0 0 2px;overflow-x:auto;}',
      R + '.rq-dots button{width:32px;height:32px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--muted);font:inherit;font-weight:800;font-size:13px;cursor:pointer;flex:none;padding:0;}',
      R + '.rq-dots button.done{background:rgba(58,174,219,.15);color:var(--accent-ink);border-color:var(--accent);}',
      R + '.rq-dots button.cur{background:var(--accent-ink);color:var(--on-accent);border-color:var(--accent-ink);}',
      R + '.rq-dots button:disabled{opacity:.5;cursor:default;}',
      R + '.rq-dots button:focus-visible{outline:3px solid var(--accent);outline-offset:2px;}',
      // fields
      R + '.rq-f{margin:0 0 18px;border:0;padding:0;min-width:0;}',
      R + '.rq-f[hidden],' + R + '.rq-note[hidden]{display:none!important;}',
      R + '.rq-f>label,' + R + '.rq-lbl,' + R + 'legend.rq-lbl{display:block;font-weight:700;font-size:15px;color:var(--text);margin:0 0 7px;padding:0;line-height:1.35;}',
      R + 'input[type=text],' + R + 'input[type=email],' + R + 'input[type=tel],' + R + 'input[type=date],' + R + 'input[type=month],' + R + 'select,' + R + 'textarea{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:11px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);min-height:48px;}',
      R + 'textarea{min-height:100px;resize:vertical;line-height:1.45;}',
      R + 'input:focus,' + R + 'select:focus,' + R + 'textarea:focus{outline:2px solid var(--accent);outline-offset:0;border-color:var(--accent);}',
      R + '.rq-has-err input,' + R + '.rq-has-err select,' + R + '.rq-has-err textarea{border-color:var(--danger-ink);}',
      R + '.rq-has-err .rq-opt,' + R + '.rq-has-err .rq-chip{border-color:var(--danger-ink);}',
      R + '.rq-err{color:var(--danger-ink);font-size:13px;font-weight:700;margin:6px 0 0;}',
      R + '.rq-inrow{display:flex;gap:8px;align-items:center;}',
      R + '.rq-inrow input{flex:1;min-width:0;}',
      R + '.rq-inrow select{flex:0 0 auto;width:auto;min-width:104px;}',
      R + '.rq-unit{flex:0 0 auto;font-size:13px;color:var(--muted);font-weight:700;white-space:nowrap;}',
      R + '.rq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;}',
      R + '.rq-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}',
      R + '.rq-sub{display:block;font-size:12px;font-weight:700;color:var(--muted);margin:0 0 4px;}',
      R + '.rq-note{background:rgba(58,174,219,.10);border-left:4px solid var(--accent);border-radius:10px;padding:11px 13px;margin:0 0 18px;font-size:14px;line-height:1.45;color:var(--text);}',
      // single choice cards and multi chips
      R + '.rq-opts{display:grid;gap:8px;}',
      R + '.rq-opts.row{grid-template-columns:repeat(auto-fit,minmax(104px,1fr));}',
      R + '.rq-opt{position:relative;display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1px solid var(--border);border-radius:12px;background:var(--bg);cursor:pointer;min-height:48px;box-sizing:border-box;line-height:1.35;}',
      R + '.rq-opt input,' + R + '.rq-chip input{position:absolute;opacity:0;width:1px;height:1px;margin:0;}',
      R + '.rq-dot{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--muted);box-sizing:border-box;margin-top:1px;}',
      R + '.rq-opt.sq .rq-dot{border-radius:5px;}',
      R + '.rq-opt.on{border-color:var(--accent);background:rgba(58,174,219,.12);}',
      R + '.rq-opt.on .rq-dot{border-color:var(--accent);background:radial-gradient(circle,var(--accent) 0 42%,transparent 47%);}',
      R + '.rq-opt.sq.on .rq-dot{background:var(--accent);box-shadow:inset 0 0 0 3px var(--bg);}',
      R + '.rq-opt input:focus-visible~.rq-dot{outline:3px solid var(--accent);outline-offset:2px;}',
      R + '.rq-opt-txt{display:flex;flex-direction:column;gap:2px;min-width:0;}',
      R + '.rq-opt-t{font-size:15px;font-weight:600;color:var(--text);}',
      R + '.rq-opt-h{font-size:13px;color:var(--muted);}',
      R + '.rq-chips{display:flex;flex-wrap:wrap;gap:8px;}',
      R + '.rq-chip{position:relative;display:inline-flex;align-items:center;padding:10px 14px;border:1px solid var(--border);border-radius:999px;background:var(--bg);cursor:pointer;font-size:14px;font-weight:600;min-height:44px;box-sizing:border-box;color:var(--text);}',
      R + '.rq-chip.on{background:var(--accent-ink);color:var(--on-accent);border-color:var(--accent-ink);}',
      R + '.rq-chip input:focus-visible+span{outline:3px solid var(--accent);outline-offset:4px;border-radius:4px;}',
      R + '.rq-check{display:flex;gap:12px;align-items:flex-start;cursor:pointer;font-size:14px;line-height:1.45;}',
      R + '.rq-check input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:var(--accent-ink);}',
      R + '.rq-check a{color:var(--accent-ink);font-weight:700;}',
      // buttons and nav
      R + '.rq-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 18px;border-radius:12px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;border:1px solid transparent;touch-action:manipulation;text-decoration:none;box-sizing:border-box;}',
      R + '.rq-btn.primary{background:var(--accent-ink);color:var(--on-accent);}',
      R + '.rq-btn.ghost{background:transparent;border-color:var(--border);color:var(--text);}',
      R + '.rq-btn.link{background:none;border:0;color:var(--accent-ink);padding:0 4px;min-height:40px;font-weight:700;}',
      R + '.rq-btn[disabled]{opacity:.55;cursor:default;}',
      R + '.rq-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px;}',
      R + '.rq-wide{width:100%;}',
      R + '.rq-row{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 14px;}',
      R + '.rq-nav{max-width:none;position:sticky;bottom:-16px;margin:22px -14px -16px;padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px));background:var(--surface);border-top:1px solid var(--border);display:flex;gap:10px;z-index:3;}',
      '@media (min-width:769px){' + R + '.rq-nav{bottom:-20px;margin:22px 0 -20px;border-radius:14px 14px 0 0;border:1px solid var(--border);border-bottom:0;}}',
      R + '.rq-nav .rq-btn{flex:1;}',
      R + '.rq-nav .rq-btn.back{flex:0 0 auto;}',
      R + '.rq-jump{text-align:center;margin:8px 0 0;}',
      // estimator, analysis, files, gps
      R + 'details.rq-est{margin:-6px 0 18px;}',
      R + 'details.rq-est>summary{cursor:pointer;color:var(--accent-ink);font-weight:700;font-size:14px;padding:6px 0;}',
      R + '.rq-est-b{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px;margin-top:6px;}',
      R + '.rq-est-b .rq-f{margin:0;}',
      R + '.rq-est-b .rq-grid{grid-template-columns:1fr;}',
      R + '.rq-est-out{font-weight:800;font-size:16px;margin:12px 0 10px;min-height:1.4em;}',
      R + 'details.rq-ang{border:1px solid var(--border);border-radius:12px;background:var(--surface);margin:0 0 10px;}',
      R + 'details.rq-ang>summary{list-style:none;cursor:pointer;padding:13px 14px;font-weight:800;display:flex;justify-content:space-between;gap:10px;}',
      R + 'details.rq-ang>summary::-webkit-details-marker{display:none;}',
      R + 'details.rq-ang>summary:after{content:"▾";color:var(--accent-ink);}',
      R + 'details.rq-ang[open]>summary:after{content:"▴";}',
      R + '.rq-ang-n{font-size:12px;color:var(--accent-ink);font-weight:700;margin-left:auto;}',
      R + 'details.rq-ang .rq-grid{padding:0 14px 14px;}',
      R + '.rq-f-an{margin:0;}',
      R + '.rq-f-an.wide{grid-column:1/-1;}',
      R + '.rq-f-an>label{font-size:13px;margin-bottom:5px;}',
      R + '.rq-lim{font-size:11.5px;color:var(--muted);margin:4px 0 0;}',
      R + '.rq-files{display:grid;gap:8px;margin:8px 0;}',
      R + '.rq-file{display:flex;align-items:center;gap:10px;padding:8px;border:1px solid var(--border);border-radius:10px;background:var(--bg);}',
      R + '.rq-file img,' + R + '.rq-file .ic{width:48px;height:48px;border-radius:8px;flex:none;}',
      R + '.rq-file img{object-fit:cover;}',
      R + '.rq-file .ic{display:grid;place-items:center;background:var(--bg-soft);font-weight:800;font-size:12px;color:var(--muted);}',
      R + '.rq-file .n{flex:1;min-width:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      R + '.rq-file .n small{display:block;color:var(--muted);font-size:12px;}',
      R + '.rq-x{width:40px;height:40px;border-radius:10px;border:1px solid var(--border);background:transparent;color:var(--text);font-size:16px;cursor:pointer;flex:none;}',
      R + '.rq-add{position:relative;overflow:hidden;}',
      R + '.rq-add input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;}',
      R + '.rq-gps-v{margin:0 0 8px;font-weight:700;}',
      R + '.rq-gps-v a{color:var(--accent-ink);}',
      // flags and assessment
      R + '.rq-flag{border-radius:12px;padding:10px 12px;margin:8px 0;font-size:14px;line-height:1.45;border:1px solid;}',
      R + '.rq-flag b{display:block;margin-bottom:2px;}',
      R + '.rq-flag.act{background:rgba(192,57,43,.10);border-color:rgba(192,57,43,.45);}',
      R + '.rq-flag.act b{color:var(--danger-ink);}',
      R + '.rq-flag.watch{background:rgba(245,166,35,.12);border-color:rgba(245,166,35,.5);}',
      R + '.rq-flag.watch b{color:var(--warn-ink);}',
      R + '.rq-flag.info{background:rgba(58,174,219,.09);border-color:rgba(58,174,219,.4);}',
      R + '.rq-flag.info b{color:var(--accent-ink);}',
      R + '.rq-flag.ok{background:rgba(52,211,153,.10);border-color:rgba(52,211,153,.45);}',
      R + '.rq-flag.ok b{color:var(--ok-ink);}',
      R + '.rq-basis summary{cursor:pointer;font-size:12px;color:var(--accent-ink);font-weight:700;margin-top:4px;}',
      R + '.rq-basis div{font-size:12.5px;color:var(--muted);margin-top:4px;}',
      R + '.rq-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:2px 0 6px;}',
      R + '.rq-kpi{background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px 12px;min-width:0;}',
      R + '.rq-kpi .k{font-size:12px;color:var(--muted);font-weight:700;}',
      R + '.rq-kpi .v{font-size:19px;font-weight:800;color:var(--text);margin-top:2px;line-height:1.2;}',
      R + '.rq-kpi .s{font-size:12px;color:var(--muted);margin-top:3px;line-height:1.35;}',
      R + '.rq-sans{margin:4px 0 0;padding-left:18px;font-size:14px;line-height:1.6;}',
      R + '.rq-disc{font-size:12px;color:var(--muted);margin:14px 0 0;line-height:1.45;}',
      R + 'details.rq-eng{margin-top:14px;border:1px dashed var(--accent);border-radius:12px;padding:10px 12px;}',
      R + 'details.rq-eng>summary{cursor:pointer;font-weight:800;color:var(--accent-ink);}',
      R + '.rq-meter{display:flex;align-items:center;gap:12px;}',
      R + '.rq-meter-bar{flex:1;height:10px;border-radius:10px;background:var(--bg-soft);overflow:hidden;}',
      R + '.rq-meter-bar span{display:block;height:100%;background:var(--accent-2);border-radius:10px;}',
      // summary
      R + '.rq-sum-g h4{display:flex;justify-content:space-between;align-items:center;margin:14px 0 4px;font-size:13px;color:var(--accent-ink);text-transform:uppercase;letter-spacing:.04em;}',
      R + '.rq-sum-g:first-of-type h4{margin-top:0;}',
      R + '.rq-sum dl,' + R + '.rq-eng dl{display:grid;grid-template-columns:minmax(100px,38%) 1fr;gap:6px 12px;margin:6px 0 0;font-size:14px;}',
      R + '.rq-sum dt,' + R + '.rq-eng dt{color:var(--muted);}',
      R + '.rq-sum dd,' + R + '.rq-eng dd{margin:0;color:var(--text);font-weight:600;word-break:break-word;}',
      // home, list, detail, done
      R + '.rq-need{margin:14px 0 0;padding-left:18px;font-size:14px;line-height:1.6;color:var(--text);}',
      R + '.rq-draft-t{display:flex;flex-direction:column;gap:2px;margin-bottom:10px;}',
      R + '.rq-list-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:22px 0 8px;}',
      R + '.rq-list-head .rq-h3{margin:0;}',
      R + '.rq-filters{display:flex;gap:8px;overflow-x:auto;margin:0 0 10px;padding-bottom:2px;}',
      R + '.rq-filters button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:inherit;font-size:13px;font-weight:700;cursor:pointer;}',
      R + '.rq-filters button.on{background:var(--accent-ink);color:var(--on-accent);border-color:var(--accent-ink);}',
      R + '.rq-item{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin:0 0 8px;cursor:pointer;color:var(--text);font:inherit;box-sizing:border-box;}',
      R + '.rq-item:focus-visible{outline:3px solid var(--accent);outline-offset:2px;}',
      R + '.rq-item-b{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}',
      R + '.rq-item .t{font-weight:800;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      R + '.rq-item .m{font-size:13px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      R + '.rq-st{display:inline-flex;align-items:center;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;white-space:nowrap;flex:none;}',
      R + '.rq-st.new{background:rgba(245,166,35,.2);color:var(--warn-ink);}',
      R + '.rq-st.prog{background:rgba(58,174,219,.16);color:var(--accent-ink);}',
      R + '.rq-st.done{background:rgba(52,211,153,.15);color:var(--ok-ink);}',
      R + '.rq-st.closed,' + R + '.rq-st.wait{background:var(--bg-soft);color:var(--muted);}',
      R + '.rq-st.fail{background:rgba(248,113,113,.16);color:var(--danger-ink);}',
      R + '.rq-det-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}',
      R + '.rq-done{text-align:center;padding-top:10px;}',
      R + '.rq-done .rq-card{text-align:left;}',
      R + '.rq-done .rq-row{justify-content:center;}',
      R + '.rq-done-ic{width:64px;height:64px;border-radius:50%;margin:8px auto 10px;display:grid;place-items:center;font-size:32px;font-weight:800;background:rgba(52,211,153,.15);color:var(--ok-ink);}',
      R + '.rq-ref{font-size:16px;margin:4px 0 16px;}',
      R + '.rq-next{margin:0;padding-left:20px;line-height:1.65;font-size:14px;}',
      R + '.rq-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}'
    ].join('\n');
    var st = document.createElement('style'); st.id = 'roenq-styles'; st.textContent = css; document.head.appendChild(st);
  }

  /* ============================================================
     RENDER — fields
     ============================================================ */
  function req(f) { return f.req ? '<span class="rq-req" aria-hidden="true">*</span><span class="rq-sr"> (required)</span>' : ''; }
  function errP(id) { return '<p class="rq-err" id="rq_' + id + '__err" hidden></p>'; }
  function hintP(f) { return f.hint ? '<p class="rq-hint" id="rq_' + f.id + '__hint">' + esc(f.hint) + '</p>' : ''; }
  function described(f) { return ' aria-describedby="' + (f.hint ? 'rq_' + f.id + '__hint ' : '') + 'rq_' + f.id + '__err"'; }
  function unitOptions(kind, cur) { return UNITS[kind].list.map(function (u) { return '<option value="' + u[0] + '"' + (u[0] === cur ? ' selected' : '') + '>' + esc(u[1]) + '</option>'; }).join(''); }

  function optsHtml(f, a, multi) {
    var v = a[f.id], cards = !multi || f.cards;
    var body = f.opts.map(function (o) {
      var on = multi ? has(v, o[0]) : v === o[0];
      var inp = '<input type="' + (multi ? 'checkbox' : 'radio') + '" name="rq_' + f.id + '" value="' + esc(o[0]) + '" data-f="' + f.id + '"' + (on ? ' checked' : '') + '>';
      if (!cards) return '<label class="rq-chip' + (on ? ' on' : '') + '">' + inp + '<span>' + esc(o[1]) + '</span></label>';
      return '<label class="rq-opt' + (multi ? ' sq' : '') + (on ? ' on' : '') + '">' + inp + '<span class="rq-dot" aria-hidden="true"></span><span class="rq-opt-txt"><span class="rq-opt-t">' + esc(o[1]) + '</span>' + (o[2] ? '<span class="rq-opt-h">' + esc(o[2]) + '</span>' : '') + '</span></label>';
    }).join('');
    return '<div class="' + (cards ? 'rq-opts' + (f.row ? ' row' : '') : 'rq-chips') + '">' + body + '</div>';
  }

  function fieldHtml(f, a) {
    var vis = visible(f, a), id = 'rq_' + f.id, v = a[f.id];
    var hid = vis ? '' : ' hidden', dfw = ' data-fw="' + f.id + '"';
    var L = esc(lbl(f));
    switch (f.type) {
      case 'note':
        return '<div class="rq-note"' + dfw + hid + '>' + esc(f.text) + '</div>';
      case 'text': case 'email': case 'tel':
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label>' +
          '<input id="' + id + '" type="' + f.type + '" data-f="' + f.id + '" autocomplete="' + (f.ac || 'off') + '"' + (f.max ? ' maxlength="' + f.max + '"' : '') +
          (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + (f.type === 'email' ? ' inputmode="email" autocapitalize="off" spellcheck="false"' : '') + (f.type === 'tel' ? ' inputmode="tel"' : '') +
          ' value="' + esc(v || '') + '"' + described(f) + '>' + hintP(f) + errP(f.id) + '</div>';
      case 'textarea':
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label><textarea id="' + id + '" data-f="' + f.id + '"' + (f.max ? ' maxlength="' + f.max + '"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + described(f) + '>' + esc(v || '') + '</textarea>' + hintP(f) + errP(f.id) + '</div>';
      case 'number':
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label><input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" data-f="' + f.id + '"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + ' value="' + esc(v || '') + '"' + described(f) + '>' + hintP(f) + errP(f.id) + '</div>';
      case 'unitnum': {
        var cur = (v && v.u) || defUnit(f, a);
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label><div class="rq-inrow"><input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" data-f="' + f.id + '" data-k="v"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + ' value="' + esc((v && v.v) || '') + '"' + described(f) + '>' +
          '<select data-f="' + f.id + '" data-k="u" aria-label="' + L + ' — unit">' + unitOptions(f.units, cur) + '</select></div>' + hintP(f) + errP(f.id) + '</div>';
      }
      case 'date': case 'month':
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label><input id="' + id + '" type="' + f.type + '" data-f="' + f.id + '"' + (f.type === 'month' ? ' placeholder="YYYY-MM"' : '') + ' value="' + esc(v || '') + '"' + described(f) + '>' + hintP(f) + errP(f.id) + '</div>';
      case 'select':
        return '<div class="rq-f"' + dfw + hid + '><label for="' + id + '">' + L + req(f) + '</label><select id="' + id + '" data-f="' + f.id + '"' + described(f) + '>' +
          (f.blank ? '<option value="">' + esc(f.blank) + '</option>' : '') + f.opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>' + hintP(f) + errP(f.id) + '</div>';
      case 'choice': case 'multi':
        return '<fieldset class="rq-f"' + dfw + hid + described(f) + '><legend class="rq-lbl">' + L + req(f) + '</legend>' + (f.hint && f.type === 'multi' ? hintP(f).replace('rq-hint"', 'rq-hint" style="margin:-4px 0 8px"') : '') + optsHtml(f, a, f.type === 'multi') + (f.hint && f.type !== 'multi' ? hintP(f) : '') + errP(f.id) + '</fieldset>';
      case 'range': {
        var rv = v || {};
        return '<fieldset class="rq-f"' + dfw + hid + described(f) + '><legend class="rq-lbl">' + L + req(f) + '</legend><div class="rq-grid">' +
          '<div><label class="rq-sub" for="' + id + '_min">Lowest</label><input id="' + id + '_min" type="text" inputmode="decimal" autocomplete="off" data-f="' + f.id + '" data-k="min" value="' + esc(rv.min || '') + '" placeholder="e.g. 12"></div>' +
          '<div><label class="rq-sub" for="' + id + '_max">Highest</label><input id="' + id + '_max" type="text" inputmode="decimal" autocomplete="off" data-f="' + f.id + '" data-k="max" value="' + esc(rv.max || '') + '" placeholder="e.g. 28"></div>' +
          '</div>' + hintP(f) + errP(f.id) + '</fieldset>';
      }
      case 'dims': {
        var dv = v || {};
        var dim = function (k, t) { return '<div><label class="rq-sub" for="' + id + '_' + k + '">' + t + '</label><input id="' + id + '_' + k + '" type="text" inputmode="decimal" autocomplete="off" data-f="' + f.id + '" data-k="' + k + '" value="' + esc(dv[k] || '') + '"></div>'; };
        return '<fieldset class="rq-f"' + dfw + hid + described(f) + '><legend class="rq-lbl">' + L + '</legend><div class="rq-grid3">' + dim('l', 'Length') + dim('w', 'Width') + dim('h', 'Height') + '</div>' + hintP(f) + errP(f.id) + '</fieldset>';
      }
      case 'gps': {
        var g = v && isN(v.lat) && isN(v.lng) ? v : null;
        return '<div class="rq-f"' + dfw + hid + '><span class="rq-lbl">' + L + '</span>' +
          (g ? '<p class="rq-gps-v">📍 ' + g.lat.toFixed(5) + ', ' + g.lng.toFixed(5) + (g.acc ? ' (±' + Math.round(g.acc) + ' m)' : '') + ' · <a href="https://maps.google.com/?q=' + g.lat + ',' + g.lng + '" target="_blank" rel="noopener">Map</a></p><button type="button" class="rq-btn ghost" data-act="gps-clear">Remove the pin</button>'
            : '<button type="button" class="rq-btn ghost" data-act="gps">📍 Use my current location</button>') + hintP(f) + errP(f.id) + '</div>';
      }
      case 'files': return filesHtml(f, a, hid);
      case 'estimator': return estimatorHtml(a);
      case 'analysis': return '<div class="rq-f rq-an"' + dfw + hid + '>' + analysisHtml(a) + '</div>';
    }
    return '';
  }

  function filesHtml(f, a, hid) {
    var list = S.files[f.id] || [], full = list.length >= MAX_FILES;
    var items = list.map(function (x, i) {
      var img = safeData(x.data, true);
      return '<div class="rq-file">' + (img ? '<img src="' + esc(x.data) + '" alt="">' : '<span class="ic">PDF</span>') + '<span class="n">' + esc(x.name) + '<small>' + sizeStr(x.size) + '</small></span>' +
        '<button type="button" class="rq-x" data-act="file-del" data-field="' + f.id + '" data-i="' + i + '" aria-label="Remove ' + esc(x.name) + '">✕</button></div>';
    }).join('');
    return '<div class="rq-f"' + ' data-fw="' + f.id + '"' + hid + '><span class="rq-lbl">' + esc(lbl(f)) + '</span>' + hintP(f) +
      (items ? '<div class="rq-files">' + items + '</div>' : '') +
      (full ? '<p class="rq-hint">That’s the most for this question (' + MAX_FILES + ').</p>'
        : '<label class="rq-btn ghost rq-add" style="margin-top:8px">＋ ' + (f.images ? 'Add photos' : 'Add a photo or PDF') + '<input type="file" accept="' + (f.images ? 'image/*' : 'image/*,application/pdf') + '" multiple data-file="' + f.id + '" aria-label="' + esc(lbl(f)) + '"></label>') +
      errP(f.id) + '</div>';
  }

  function estimatorHtml(a) {
    return '<details class="rq-est" data-fw="d_est"><summary>Not sure? Estimate it from the number of people</summary><div class="rq-est-b"><div class="rq-grid">' +
      '<div class="rq-f"><label for="rq_est_people">Number of people</label><input id="rq_est_people" type="text" inputmode="numeric" autocomplete="off" data-est="people"></div>' +
      '<div class="rq-f"><label for="rq_est_lpd">Water per person a day</label><select id="rq_est_lpd" data-est="lpd">' + LPD.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '</div><p class="rq-est-out" id="rq_est_out" aria-live="polite"></p><button type="button" class="rq-btn ghost" data-act="est-use" id="rq_est_use" disabled>Use this</button></div></details>';
  }

  function analysisHtml(a) {
    var drink = C.drinking(a);
    var h = '<span class="rq-lbl">Type in the main results</span><p class="rq-hint" style="margin:-4px 0 10px">Optional, but it speeds up the proposal. Leave blank what isn’t on the report; values in mg/L unless shown.</p>';
    AN_GROUPS.forEach(function (g, gi) {
      var items = AN.filter(function (x) { return x.g === g[0]; });
      var filled = items.filter(function (x) { return !isEmptyVal(a[x.id]); }).length;
      h += '<details class="rq-ang" data-ang="' + g[0] + '"' + (gi === 0 || filled ? ' open' : '') + '><summary><span>' + esc(g[1]) + '</span><span class="rq-ang-n" id="rq_ang_' + g[0] + '">' + (filled ? filled + ' entered' : '') + '</span></summary><div class="rq-grid">' +
        items.map(function (x) { return anInputHtml(x, a, drink); }).join('') + '</div></details>';
    });
    h += '<div id="rq_an_check" aria-live="polite">' + anCheckHtml(a) + '</div>';
    return h;
  }
  function anInputHtml(x, a, drink) {
    var id = 'rq_' + x.id, v = a[x.id];
    var after = x.units ? '<select data-f="' + x.id + '" data-k="u" aria-label="' + esc(x.label) + ' — unit">' + unitOptions(x.units, (v && v.u) || UNITS[x.units].def) + '</select>'
      : (x.unit && x.unit !== 'mg/L' ? '<span class="rq-unit">' + esc(x.unit) + '</span>' : '');
    return '<div class="rq-f rq-f-an' + (x.units ? ' wide' : '') + '" data-fw="' + x.id + '"><label for="' + id + '">' + esc(x.label) + '</label><div class="rq-inrow"><input id="' + id + '" type="text" inputmode="decimal" autocomplete="off" data-f="' + x.id + '"' + (x.units ? ' data-k="v"' : '') +
      ' value="' + esc(x.units ? (v && v.v) || '' : v || '') + '" aria-describedby="' + id + '__err">' + after + '</div>' + (drink && x.lim ? '<p class="rq-lim">SANS 241: ' + esc(x.lim) + '</p>' : '') + errP(x.id) + '</div>';
  }
  function anCheckHtml(a) {
    var ib = ionBalance(a), out = [];
    if (ib.ok) {
      out.push(flagHtml(ib.pass
        ? { lvl: 'ok', t: 'The analysis balances', d: 'Cations ' + fmt(ib.cat, 2) + ' and anions ' + fmt(ib.an, 2) + ' meq/L (' + fmt(ib.diff, 1) + ' %) — within the Standard Methods limit of ' + ib.band + '.' }
        : { lvl: 'watch', t: 'The analysis doesn’t balance', d: 'Cations ' + fmt(ib.cat, 2) + ' and anions ' + fmt(ib.an, 2) + ' meq/L (' + fmt(ib.diff, 1) + ' %; the limit is ' + ib.band + '). Usually an ion is missing or a value is mistyped — check against the report. We’ll check it too.' }));
    }
    var t = tdsEcRatio(a);
    if (t && !t.ok) out.push(flagHtml({ lvl: 'info', t: 'TDS and conductivity don’t match well', d: 'TDS ÷ EC = ' + fmt(t.r, 2) + ' (usually 0.55–0.70) — check both values.' }));
    return out.join('') || '<p class="rq-hint">Enter calcium (or hardness), sodium, chloride and alkalinity or sulphate, and the app checks that the analysis balances.</p>';
  }

  /* ============================================================
     RENDER — views
     ============================================================ */
  function flagHtml(f) {
    var lvlTxt = { act: 'Important: ', watch: 'Check: ', info: '', ok: '' }[f.lvl] || '';
    return '<div class="rq-flag ' + f.lvl + '"><b>' + (lvlTxt ? '<span class="rq-sr">' + lvlTxt + '</span>' : '') + esc(f.t) + '</b>' + (f.d ? '<span>' + esc(f.d) + '</span>' : '') +
      (f.b ? '<details class="rq-basis"><summary>Why</summary><div>' + esc(f.b) + '</div></details>' : '') + '</div>';
  }
  function kpi(k, v, s) { return '<div class="rq-kpi"><div class="k">' + esc(k) + '</div><div class="v">' + esc(v) + '</div>' + (s ? '<div class="s">' + esc(s) + '</div>' : '') + '</div>'; }
  function tdsNote(r) {
    var t = '≈ ' + fmt(sig2(r.tds), 0) + ' mg/L TDS';
    return r.tdsBasis === 'measured' ? t + ', from your analysis' : r.tdsBasis === 'ec' ? t + ', from the conductivity' : t + ' assumed — no analysis yet';
  }
  function sansLine(s) { return s.label + ' ' + fmt(s.v, s.v < 10 ? 2 : 0) + (s.unit ? ' ' + s.unit : '') + ' — ' + (s.below ? 'below' : 'above') + ' the ' + s.kind + ' limit of ' + fmt(s.lim, 2) + (s.label === 'E. coli' ? ' (none allowed)' : ''); }

  function assessHtml(r, staff) {
    var h = '';
    if (isN(r.qp)) {
      h += '<div class="rq-kpis">' +
        kpi('Plant output', flowStr(r.qp), r.qday != null ? dayStr(r.qday) + ' over ' + fmt(r.hours, 1) + ' h a day' + (r.hoursAssumed ? ' (assumed)' : '') : '') +
        kpi('Raw water needed', flowStr(r.qf), 'at about ' + pct(r.R) + ' recovery') +
        kpi('Concentrate (brine)', r.concDay != null ? dayStr(r.concDay) : flowStr(r.qc), 'about ' + fmt(sig2(r.concTds), 0) + ' mg/L TDS') +
        kpi('System type', r.clsLabel, tdsNote(r)) + '</div>';
    } else {
      h += '<p class="rq-hint" style="margin-top:0">Enter how much water you need (step 3) to see the plant size, the raw water it needs and the concentrate it makes.</p>';
    }
    if (r.pre.length) h += '<h4 class="rq-h4">Likely pre-treatment</h4>' + r.pre.map(flagHtml).join('');
    if (r.post.length) h += '<h4 class="rq-h4">After the RO</h4>' + r.post.map(flagHtml).join('');
    if (r.sans.length) h += '<h4 class="rq-h4">Outside SANS 241 drinking-water limits (raw water)</h4><ul class="rq-sans">' + r.sans.map(function (s) { return '<li>' + esc(sansLine(s)) + '</li>'; }).join('') + '</ul><p class="rq-hint">The RO and post-treatment have to bring these within the limits; the design confirms it.</p>';
    if (r.checks.length) h += '<h4 class="rq-h4">Things to check</h4>' + r.checks.map(flagHtml).join('');
    if (staff && r.eng) h += engHtml(r);
    h += '<p class="rq-disc">Indicative only, from the answers given. Hadron’s engineers confirm the design with a full projection before quoting.</p>';
    return h;
  }
  function engHtml(r) {
    var e = r.eng, ib = r.ib, rows = [
      ['Feed category', e.fluxRange[2]],
      ['Design flux', fmt(e.flux, 1) + ' LMH (FilmTec guideline ' + e.fluxRange[0] + '–' + e.fluxRange[1] + ')'],
      ['Membranes', e.elements + ' × ' + e.elType + ' → ' + fmt(e.actualFlux, 1) + ' LMH'],
      ['Feed pressure', '≈ ' + e.pBar + ' bar (rule of thumb)'],
      ['High-pressure pump', '≈ ' + fmt(e.kw, 1) + ' kW (η 0.65)'],
      ['Specific energy', '≈ ' + fmt(e.kwhm3, 2) + ' kWh/m³ before energy recovery'],
      ['Concentration factor', fmt(r.cf, 2) + ' → concentrate ≈ ' + fmt(sig2(r.concTds), 0) + ' mg/L TDS']
    ];
    if (isN(r.silicaLimit)) rows.push(['Silica-limited recovery', pct(Math.max(0, r.silicaLimit)) + ' (concentrate SiO₂ ≤ ' + SIO2_LIMIT + ' mg/L)']);
    if (isN(r.th)) rows.push(['Hardness', fmt(r.th, 0) + ' mg/L as CaCO₃']);
    if (ib && ib.ok) rows.push(['Ion balance', 'Σ+ ' + fmt(ib.cat, 2) + ' / Σ− ' + fmt(ib.an, 2) + ' meq/L, ' + fmt(ib.diff, 1) + ' % (SM 1030 E: ' + ib.band + ')']);
    return '<details class="rq-eng" open><summary>Engineering pre-size (Hadron only)</summary><dl>' + rows.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' +
      '<p class="rq-hint">A first pass to steer the conversation — run a projection (WAVE, IMSDesign or Q+) before quoting.</p></details>';
  }

  // Any value as short plain text (an answer of a shape this version doesn't know is shown, not fatal).
  function plain(v) { if (v == null) return ''; if (typeof v !== 'object') return String(v).slice(0, 2000); try { return JSON.stringify(v).slice(0, 300); } catch (e) { return ''; } }
  function valStr(f, v, a) {
    try {
      var o = obj(v);
      switch (f.type) {
        case 'choice': case 'select': return optLabel(f.opts, typeof v === 'string' ? v : plain(v));
        case 'multi': return (Array.isArray(v) ? v : [v]).map(function (x) { return optLabel(f.opts, typeof x === 'string' ? x : plain(x)); }).join(', ');
        case 'unitnum': { if (typeof v !== 'object') return fmt(num(v), 4); var u = unitOf(f.units, o.u || defUnit(f, a)); return fmt(num(o.v), 4) + ' ' + (u ? u[1] : ''); }
        case 'number': return fmt(num(v), 4);
        case 'range': { var lo = num(o.min), hi = num(o.max); return (isN(lo) ? fmt(lo, 1) : '?') + ' – ' + (isN(hi) ? fmt(hi, 1) : '?') + (f.unit ? ' ' + f.unit : ''); }
        case 'dims': return ['l', 'w', 'h'].map(function (k) { var n = num(o[k]); return isN(n) ? fmt(n, 2) : '?'; }).join(' × ') + ' m';
        case 'gps': return isN(o.lat) && isN(o.lng) ? o.lat.toFixed(5) + ', ' + o.lng.toFixed(5) + (isN(o.acc) && o.acc ? ' (±' + Math.round(o.acc) + ' m)' : '') : '';
        case 'month': case 'date': return fmtYmd(typeof v === 'string' ? v : plain(v));
      }
    } catch (e) { /* fall through */ }
    return plain(v);
  }
  function anValStr(x, v) {
    try {
      if (x.units && v && typeof v === 'object') { var u = unitOf(x.units, v.u); return fmt(num(v.v), 4) + ' ' + (u ? u[1] : ''); }
      return fmt(num(v), 4) + (x.unit ? ' ' + x.unit : '');
    } catch (e) { return plain(v); }
  }
  function summaryRows(st, a, files) {
    var rows = [];
    st.fields.forEach(function (f) {
      if (f.type === 'note' || f.type === 'estimator' || f.type === 'check') return;
      if (f.type === 'analysis') {
        if (!visible(f, a)) return;
        var parts = AN.filter(function (x) { return !isEmptyVal(a[x.id]); }).map(function (x) { return x.s + ' ' + anValStr(x, a[x.id]); });
        if (parts.length) rows.push(['Results', parts.join(' · ')]);
        return;
      }
      if (f.type === 'files') { var list = arr(files && files[f.id]); if (list.length) rows.push([lbl(f), list.map(function (x) { return plain(x && x.name); }).join(', ')]); return; }
      if (!(f.id in a)) return;
      rows.push([lbl(f), valStr(f, a[f.id], a)]);
      if (f.id === 'd_daily' && a.d_est_note) rows.push(['Estimated from', plain(a.d_est_note)]);
    });
    return rows;
  }
  function summaryHtml(a, files, edit) {
    return STEPS.map(function (st, i) {
      if (st.id === 'review') return '';
      var rows = summaryRows(st, a, files);
      return '<div class="rq-sum-g"><h4><span>' + esc(st.title) + '</span>' + (edit ? '<button type="button" class="rq-btn link" data-act="goto" data-step="' + i + '" aria-label="Edit: ' + esc(st.title) + '">Edit</button>' : '') + '</h4>' +
        (rows.length ? '<dl>' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' : '<p class="rq-hint">Nothing entered.</p>') + '</div>';
    }).join('');
  }
  function completeHtml(c) {
    return '<div class="rq-meter"><div class="rq-meter-bar" role="img" aria-label="' + c.pct + ' percent complete"><span style="width:' + c.pct + '%"></span></div><b>' + c.pct + ' %</b></div>' +
      (c.missing.length ? '<p class="rq-hint">Adding ' + esc(c.missing.slice(0, 5).join(', ')) + ' makes the proposal faster and more accurate — but nothing here is required.</p>' : '<p class="rq-hint">Everything we usually need is here.</p>');
  }

  function progHtml(i) {
    var n = STEPS.length, max = S.draft.maxStep || 0;
    return '<div class="rq-prog"><div class="rq-prog-top"><span>Step ' + (i + 1) + ' of ' + n + '</span><button type="button" class="rq-btn link" data-act="close-draft">Save &amp; close</button></div>' +
      '<div class="rq-bar" role="progressbar" aria-label="Progress" aria-valuemin="1" aria-valuemax="' + n + '" aria-valuenow="' + (i + 1) + '"><span style="width:' + Math.round(100 * (i + 1) / n) + '%"></span></div>' +
      '<ol class="rq-dots">' + STEPS.map(function (st, k) {
        var cls = k === i ? 'cur' : (k <= max ? 'done' : '');
        return '<li><button type="button" class="' + cls + '" data-act="goto" data-step="' + k + '"' + (k > max ? ' disabled' : '') + (k === i ? ' aria-current="step"' : '') + ' aria-label="Step ' + (k + 1) + ': ' + esc(st.title) + '">' + (k + 1) + '</button></li>';
      }).join('') + '</ol></div>';
  }
  function navHtml(i) {
    var h = '<div class="rq-nav">';
    if (i > 0) h += '<button type="button" class="rq-btn ghost back" data-act="back">← Back</button>';
    if (i < LAST) h += '<button type="button" class="rq-btn primary" data-act="next">' + (i === LAST - 1 ? 'Review →' : 'Next →') + '</button>';
    else h += '<button type="button" class="rq-btn primary" data-act="submit" id="rq_send"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Sending…' : 'Send enquiry') + '</button>';
    return h + '</div>';
  }
  function wizardHtml() {
    var i = S.draft.step || 0, st = STEPS[i], a = S.draft.a;
    var h = '<div class="rq-wrap rq-wiz">' + progHtml(i) + '<h2 class="rq-step-title" id="rq_step_title" tabindex="-1">' + esc(st.title) + '</h2>' + (st.lead ? '<p class="rq-lead">' + esc(st.lead) + '</p>' : '');
    if (i === 0) h += '<p class="rq-hint rq-reqnote"><span class="rq-req" aria-hidden="true">*</span> needed to quote — everything else is optional, but helps.</p>';
    if (st.id === 'review') h += reviewHtml();
    else h += '<div class="rq-form">' + st.fields.map(function (f) { return fieldHtml(f, a); }).join('') + '</div>';
    if ((S.draft.maxStep || 0) === LAST && i < LAST - 1) h += '<p class="rq-jump"><button type="button" class="rq-btn link" data-act="goto" data-step="' + LAST + '">Jump to review</button></p>';
    return h + navHtml(i) + '</div>';
  }
  function reviewHtml() {
    var a = S.draft.a, eff = effective(a), r = assess(eff), files = filesFor(a);
    var counts = {}; Object.keys(files).forEach(function (k) { counts[k] = files[k].length; });
    var staff = isStaff();
    return '<section class="rq-card"><h3 class="rq-h3">Preliminary assessment</h3>' + assessHtml(r, staff) + '</section>' +
      '<section class="rq-card"><h3 class="rq-h3">How complete is it?</h3>' + completeHtml(completeness(eff, counts)) + '</section>' +
      '<section class="rq-card rq-sum"><h3 class="rq-h3">' + (staff ? 'The answers' : 'Your answers') + '</h3>' + summaryHtml(eff, files, true) + '</section>' +
      '<div class="rq-f" data-fw="r_consent"><label class="rq-check"><input type="checkbox" id="rq_r_consent" data-f="r_consent"' + (a.r_consent ? ' checked' : '') + ' aria-describedby="rq_r_consent__err"><span>' + esc(staff ? CONSENT_TEXT_STAFF : CONSENT_TEXT) +
      ' <a href="privacy.html" target="_blank" rel="noopener">Privacy policy</a></span></label>' + errP('r_consent') + '</div>' +
      (isGuest() ? '<p class="rq-hint">Sending needs a free account — your answers stay on this phone while you make one. Or <button type="button" class="rq-btn link" data-act="email" style="min-height:0;padding:0">email it instead</button>.</p>' : '');
  }

  function homeHtml() {
    var d = lsGet(DRAFT_KEY, null), staff = isStaff();
    var h = '<div class="rq-wrap"><div class="hg-hero"><h2 class="hg-hero-title">Order an RO plant</h2><div class="hg-hero-sub">' +
      (staff ? 'Customer enquiries arrive here. You can also fill one in for a client.' : 'Tell us about your water and what you need it for — we design and quote the right reverse-osmosis system.') + '</div></div>';
    if (draftHasContent(d)) {
      var si = Math.min(Math.max(0, d.step | 0), LAST);
      h += '<section class="rq-card"><div class="rq-draft-t"><b>' + (staff ? 'Enquiry in progress' : 'Your enquiry in progress') + '</b><span class="rq-hint" style="margin:0">Step ' + (si + 1) + ' of ' + STEPS.length + ' · ' + esc(STEPS[si].title) + ' · saved ' + esc(ago(d.updatedAt)) + '</span></div>' +
        '<div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn primary" data-act="continue">Continue</button><button type="button" class="rq-btn ghost" data-act="discard">Discard</button></div></section>';
    } else {
      h += '<section class="rq-card"><button type="button" class="rq-btn primary rq-wide" data-act="start">' + (staff ? 'New enquiry for a client' : 'Start an enquiry') + '</button>' +
        '<ul class="rq-need"><li>About 10 minutes. Your answers save as you go — even offline.</li><li>Have your <b>water analysis</b> handy if you have one (a photo of the report is fine).</li><li>Know roughly <b>how much water</b> you need a day.</li></ul></section>';
    }
    return h + listHtml() + '</div>';
  }
  function listHtml() {
    if (isGuest() || !signedIn()) return '<p class="rq-hint rq-center">Sign in to send enquiries and follow their progress.</p>';
    var list = getList().concat(S.older || []), staff = isStaff();
    var h = '<section><div class="rq-list-head"><h3 class="rq-h3">' + (staff ? 'Enquiries' : 'Your enquiries') + '</h3>' + (S.pulling ? '<span class="rq-hint" style="margin:0">Updating…</span>' : '') + '</div>';
    var shown = list;
    if (staff && list.length) {
      h += '<div class="rq-filters" role="group" aria-label="Show">' + FILTERS.map(function (f) {
        var n = f[2] ? list.filter(function (x) { return f[2].indexOf(x.status || 'submitted') !== -1; }).length : list.length;
        return '<button type="button" data-act="filter" data-f2="' + f[0] + '" class="' + (S.filter === f[0] ? 'on' : '') + '" aria-pressed="' + (S.filter === f[0]) + '">' + esc(f[1]) + ' · ' + n + '</button>';
      }).join('') + '</div>';
      var fl = FILTERS.filter(function (f) { return f[0] === S.filter; })[0];
      if (fl && fl[2]) shown = list.filter(function (x) { return fl[2].indexOf(x.status || 'submitted') !== -1; });
    }
    if (!list.length) h += '<p class="rq-hint">' + (staff ? 'No enquiries yet.' : 'Enquiries you send appear here, with their progress.') + '</p>';
    else if (!shown.length) h += '<p class="rq-hint">None in this list.</p>';
    else h += shown.map(itemHtml).join('');
    if (S.capped && !S.olderDone && signedIn()) h += '<p class="rq-center"><button type="button" class="rq-btn ghost" data-act="older">Show older enquiries</button></p>';
    return h + '</section>';
  }
  function itemHtml(x) {
    if (!x || typeof x.id !== 'string') return '';
    var st = statusOf(x), s = obj(x.summary), staff = isStaff();
    var who = plain(staff ? (x.fromOrg || s.company || s.name || '') : (s.site || s.company || ''));
    var what = [plain(s.appLabel), plain(s.town), isN(s.qp) ? flowStr(s.qp) : ''].filter(Boolean).join(' · ');
    return '<button type="button" class="rq-item" data-act="open" data-id="' + esc(x.id) + '"><span class="rq-item-b"><span class="t">' + esc(x.ref || 'New enquiry') + (who ? ' · ' + esc(who) : '') + '</span>' +
      (what ? '<span class="m">' + esc(what) + '</span>' : '') + '<span class="m">' + esc(fmtDate(x.createdAt)) + '</span></span><span class="rq-st ' + st.cls + '">' + esc(st.label) + '</span></button>';
  }
  function doneHtml() {
    var d = S.done || {};
    // retry: online, but the send didn't get through straight away (slow, or cut off): the app goes on sending it.
    return '<div class="rq-wrap rq-done"><div class="rq-done-ic" aria-hidden="true">✓</div><h2 class="rq-step-title" id="rq_step_title" tabindex="-1">' + (d.queued ? (d.retry ? 'Saved — still sending' : 'Saved — it sends when you’re online') : 'Enquiry sent') + '</h2>' +
      (d.ref ? '<p class="rq-ref">Reference <b>' + esc(d.ref) + '</b></p>' : '<p class="rq-hint" style="margin:4px 0 16px">' + (d.queued ? (d.retry ? 'The connection is slow or broke off, so the app keeps the enquiry and goes on sending it. Its reference appears under Your enquiries once Hadron has it.' : 'The connection isn’t there right now, so the enquiry waits in the app and goes as soon as it is. Its reference appears under Your enquiries then.') : '') + '</p>') +
      '<section class="rq-card"><h3 class="rq-h3">What happens next</h3><ol class="rq-next"><li>A Hadron water specialist reviews the answers' + (d.analysis ? ' and the analysis' : '') + '.</li><li>We contact ' + (isStaff() ? 'the client' : 'you') + ' to confirm the details' + (d.test ? ' and arrange the water test' : '') + '.</li><li>' + (isStaff() ? 'The client receives' : 'You receive') + ' a proposal with the system design and the price.</li></ol></section>' +
      '<div class="rq-row"><button type="button" class="rq-btn primary" data-act="open" data-id="' + esc(d.id) + '">View the enquiry</button><button type="button" class="rq-btn ghost" data-act="copy-rec" data-id="' + esc(d.id) + '">Copy as text</button><button type="button" class="rq-btn ghost" data-act="home">Done</button></div></div>';
  }
  function detailHtml() {
    var D = S.detail, x = D && D.item, staff = isStaff();
    var back = '<p style="margin:0 0 6px"><button type="button" class="rq-btn link" data-act="home">← ' + (staff ? 'Enquiries' : 'Your enquiries') + '</button></p>';
    if (!x) return '<div class="rq-wrap">' + back + '<p class="rq-hint">' + (S.detailLoading ? 'Loading…' : 'This enquiry isn’t on this phone. Open it when you’re online.') + '</p></div>';
    var p = D.payload || x.payload || null, st = statusOf(x), waiting = x.queued || x.failed;
    var h = '<div class="rq-wrap">' + back + '<div class="rq-det-head"><h2 class="rq-step-title" id="rq_step_title" tabindex="-1">' + esc(x.ref || (x.failed ? 'Not sent' : 'New enquiry')) + '</h2><span class="rq-st ' + st.cls + '">' + esc(st.label) + '</span></div>' +
      '<p class="rq-hint" style="margin:0 0 14px">' + (waiting ? 'Written ' : 'Sent ') + esc(fmtDateTime(x.createdAt)) + (!waiting && x.updatedAt && fmtDateTime(x.updatedAt) !== fmtDateTime(x.createdAt) ? ' · updated ' + esc(fmtDateTime(x.updatedAt)) : '') + '</p>';
    if (x.failed) h += failedHtml(x);
    if (staff && x.inbound) {
      h += '<section class="rq-card"><h3 class="rq-h3">Sent by</h3><p style="margin:0;color:var(--text)"><b>' + esc(x.fromOrg || '—') + '</b><br>' + esc(x.fromName || '') +
        (mailOk(x.fromEmail) ? ' · <a href="mailto:' + esc(x.fromEmail) + '?subject=' + encodeURIComponent('Your RO enquiry ' + (x.ref || '')) + '" style="color:var(--accent-ink)">' + esc(x.fromEmail) + '</a>' : '') + '</p>' +
        '<p class="rq-hint">The app account it came from: the company and name are as the customer registered them; the e-mail is their login. The contact person is under “About you” below.</p></section>';
    }
    if (staff && isOwner() && !waiting) h += statusEditorHtml(x);
    if (!p) return h + '<p class="rq-hint">' + (S.detailLoading ? 'Loading the answers…' : 'The answers aren’t on this phone. Open the enquiry when you’re online.') + '</p></div>';
    var eff = obj(p.answers), files = filesOf(p);
    try { h += '<section class="rq-card"><h3 class="rq-h3">Preliminary assessment</h3>' + assessHtml(assess(eff), staff) + '</section>'; }
    catch (e) { h += '<section class="rq-card"><h3 class="rq-h3">Preliminary assessment</h3><p class="rq-hint">Can’t be worked out from these answers.</p></section>'; }
    h += '<section class="rq-card rq-sum"><h3 class="rq-h3">Answers</h3>' + summaryHtml(eff, files, false) + '</section>';
    h += attachmentsHtml(files);
    var mail = staff && mailOk(eff.c_email) ? '<a class="rq-btn ghost" href="mailto:' + esc(eff.c_email) + '?subject=' + encodeURIComponent('Your RO enquiry ' + (x.ref || '')) + '">Email the contact</a>' : '';
    h += '<div class="rq-row"><button type="button" class="rq-btn ghost" data-act="copy-rec" data-id="' + esc(x.id) + '">Copy as text</button>' +
      (navigator.share ? '<button type="button" class="rq-btn ghost" data-act="share-rec" data-id="' + esc(x.id) + '">Share</button>' : '') + mail +
      (isOwner() && !waiting ? '<button type="button" class="rq-btn ghost" data-act="archive" data-id="' + esc(x.id) + '">' + (staff ? 'Archive' : 'Remove from list') + '</button>' : '') + '</div>';
    return h + '</div>';
  }
  // A send the server refused after it had waited in the offline queue: its answers are still here.
  function failedHtml(x) {
    var ob = getOutbox()[x.id], why = x.failReason || deadReason(x.id) || '';
    var nice = /daily limit/.test(why) ? (/company/.test(why) ? 'Your company has sent the most enquiries allowed in a day (50).' : 'That’s the most enquiries one person can send in a day (25).')
      : /42501|not allowed|row-level security|permission/i.test(why) ? 'Your account isn’t allowed to send enquiries for this company.' : why ? 'The server didn’t accept it (' + why.slice(0, 160) + ').' : 'The server didn’t accept it.';
    return '<section class="rq-card rq-failed"><h3 class="rq-h3">It didn’t reach Hadron</h3><p class="rq-hint" style="color:var(--text)">' + esc(nice) + '</p>' +
      (ob ? '<p class="rq-hint">The answers are kept on this phone' + (ob.files === null ? ' (the attachments didn’t fit — add them again)' : '') + '.</p><div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn primary" data-act="resend" data-id="' + esc(x.id) + '">Edit and send again</button>' +
        '<button type="button" class="rq-btn ghost" data-act="drop-failed" data-id="' + esc(x.id) + '">Delete</button></div>'
        : '<div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn ghost" data-act="drop-failed" data-id="' + esc(x.id) + '">Remove from list</button></div>') + '</section>';
  }
  // An e-mail address safe to put in a mailto: link (nothing that could add a "?bcc=" or another header).
  function mailOk(e) { return typeof e === 'string' && e.length <= 200 && /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$/.test(e); }
  function statusEditorHtml(x) {
    var opts = ['submitted', 'reviewing', 'quoted', 'won', 'lost', 'closed'].map(function (k) { return '<option value="' + k + '"' + ((x.status || 'submitted') === k ? ' selected' : '') + '>' + esc(STATUS[k].staff) + '</option>'; }).join('');
    var custSees = x.inbound ? '<p class="rq-hint">The customer sees this as: ' + esc((STATUS[x.status] || STATUS.submitted).cust) + '. Notes stay internal.</p>' : '<p class="rq-hint">Notes stay internal.</p>';
    return '<section class="rq-card"><h3 class="rq-h3">Progress</h3><div class="rq-f"><label for="rq_st_sel">Status</label><select id="rq_st_sel">' + opts + '</select>' + custSees + '</div>' +
      '<div class="rq-f"><label for="rq_st_notes">Internal notes</label><textarea id="rq_st_notes" maxlength="4000">' + esc(x.notes || '') + '</textarea></div>' +
      '<button type="button" class="rq-btn primary" data-act="save-status" data-id="' + esc(x.id) + '">Save</button></section>';
  }
  function attachmentsHtml(files) {
    var all = [].concat(arr(files.a_files), arr(files.p_photos));
    if (!all.length) return '';
    return '<section class="rq-card"><h3 class="rq-h3">Attachments</h3><div class="rq-files">' + all.map(function (x, i) {
      var ok = safeData(x.data), img = safeData(x.data, true);
      return '<div class="rq-file">' + (img ? '<img src="' + esc(x.data) + '" alt="">' : '<span class="ic">' + (/^data:application\/pdf/.test(x.data || '') || /pdf/.test(plain(x.type)) ? 'PDF' : 'FILE') + '</span>') + '<span class="n">' + esc(plain(x.name)) + '<small>' + sizeStr(x.size) + '</small></span>' +
        (ok ? '<button type="button" class="rq-btn link" data-act="att-open" data-i="' + i + '">Open</button>' : '<span class="rq-hint" style="margin:0">' + (x.data ? 'Can’t open' : 'Open online') + '</span>') + '</div>';
    }).join('') + '</div></section>';
  }

  function render() {
    if (!root) return;
    var html;
    try { html = S.view === 'wizard' && S.draft ? wizardHtml() : S.view === 'done' ? doneHtml() : S.view === 'detail' ? detailHtml() : homeHtml(); }
    catch (e) { console.error('[RO enquiry] render', e); html = brokenHtml(); }
    root.innerHTML = html;
    if (S.view === 'wizard') updateEstimate();
  }
  // What shows when a screen can't be drawn (a stored record this version can't read): a way back, and a way out.
  function brokenHtml() {
    var x = S.view === 'detail' && S.detail && S.detail.item, h = '<div class="rq-wrap"><p style="margin:0 0 6px"><button type="button" class="rq-btn link" data-act="home">← Back</button></p>' +
      '<section class="rq-card"><h3 class="rq-h3">This can’t be shown</h3><p class="rq-hint">' + (x ? 'This enquiry’s answers aren’t in a form this version of the app can show.' : S.view === 'wizard' ? 'The enquiry you were writing can’t be opened on this version of the app.' : 'Something on this phone can’t be read by this version of the app.') + '</p>';
    if (x && isOwner() && !x.queued && !x.failed && typeof x.id === 'string') h += '<div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn ghost" data-act="archive" data-id="' + esc(x.id) + '">' + (isStaff() ? 'Archive' : 'Remove from list') + '</button></div>';
    if (S.view === 'wizard') h += '<div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn ghost" data-act="discard">Discard it</button></div>';
    if (!x && S.view !== 'wizard') h += '<div class="rq-row" style="margin-bottom:0"><button type="button" class="rq-btn ghost" data-act="reset-list">Clear the list on this phone</button></div>';
    return h + '</section></div>';
  }
  function scrollTop() { var sc = root && root.closest('.window-content'); if (sc) sc.scrollTop = 0; else window.scrollTo(0, 0); }
  function focusTitle() { var h = byId('rq_step_title'); if (h) { try { h.focus({ preventScroll: true }); } catch (e) {} } }
  function rerenderField(id) {
    var f = FIELD[id], w = root && root.querySelector('[data-fw="' + id + '"]');
    if (!f || !w || !S.draft) return;
    var tmp = document.createElement('div'); tmp.innerHTML = fieldHtml(f, S.draft.a);
    if (tmp.firstChild) w.parentNode.replaceChild(tmp.firstChild, w);
  }

  /* ============================================================
     EVENTS
     ============================================================ */
  function readInput(t) {
    var id = t.getAttribute('data-f'), k = t.getAttribute('data-k'), a = S.draft.a, f = FIELD[id] || {};
    if (t.type === 'radio') { if (t.checked) a[id] = t.value; return; }
    if (t.type === 'checkbox') {
      if (f.type === 'multi') {
        var arr = Array.isArray(a[id]) ? a[id].slice() : [], i = arr.indexOf(t.value);
        if (t.checked && i === -1) arr.push(t.value);
        if (!t.checked && i !== -1) arr.splice(i, 1);
        if (arr.length) a[id] = arr; else delete a[id];
      } else if (t.checked) a[id] = true; else delete a[id];
      return;
    }
    if (k) {
      var o = a[id] && typeof a[id] === 'object' && !Array.isArray(a[id]) ? Object.assign({}, a[id]) : {};
      o[k] = t.value;
      if (k === 'v' && !o.u) { var sel = root.querySelector('select[data-f="' + id + '"][data-k="u"]'); if (sel) o.u = sel.value; }
      a[id] = o;
    } else if (t.value === '') delete a[id];
    else a[id] = t.value;
    if (id === 'd_daily') delete a.d_est_note;   // typed over the estimate
  }
  // "Nothing yet" / "No stains" / "Not sure" can't sit with the other choices.
  function exclusive(id, t) {
    var f = FIELD[id]; if (!f || !t.checked) return;
    var x = {}; f.opts.forEach(function (o) { if (o[3]) x[o[0]] = true; });
    var a = S.draft.a, keep = x[t.value] ? [t.value] : (a[id] || []).filter(function (v) { return !x[v]; });
    a[id] = keep;
    root.querySelectorAll('input[data-f="' + id + '"]').forEach(function (el) { el.checked = keep.indexOf(el.value) !== -1; });
  }
  function markOpts(id) { root.querySelectorAll('input[data-f="' + id + '"]').forEach(function (el) { var l = el.closest('.rq-opt,.rq-chip'); if (l) l.classList.toggle('on', el.checked); }); }
  function updateVisibility() {
    if (!S.draft || S.view !== 'wizard') return;
    var a = S.draft.a;
    STEPS[S.draft.step || 0].fields.forEach(function (f) {
      var el = root.querySelector('[data-fw="' + f.id + '"]'); if (!el) return;
      var vis = visible(f, a); if (el.hidden === vis) el.hidden = !vis;
    });
  }
  function clearErr(id) {
    var w = root.querySelector('[data-fw="' + id + '"]'); if (!w || !w.classList.contains('rq-has-err')) return;
    w.classList.remove('rq-has-err');
    var p = byId('rq_' + id + '__err'); if (p) { p.textContent = ''; p.hidden = true; }
    w.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
  }
  function live(id) {
    if (/^an_/.test(id)) {
      var box = byId('rq_an_check'); if (box) box.innerHTML = anCheckHtml(S.draft.a);
      var x = AN.filter(function (q) { return q.id === id; })[0];
      if (x) { var n = AN.filter(function (q) { return q.g === x.g && !isEmptyVal(S.draft.a[q.id]); }).length, c = byId('rq_ang_' + x.g); if (c) c.textContent = n ? n + ' entered' : ''; }
    }
  }
  function afterChange(id) {
    var a = S.draft.a;
    if (id === 'u_app' && DRINKING_APPS.indexOf(a.u_app) !== -1 && !a.u_quality) {   // a sensible default the person can change
      a.u_quality = 'sans241';
      var r = root.querySelector('input[data-f="u_quality"][value="sans241"]'); if (r) { r.checked = true; markOpts('u_quality'); updateVisibility(); }
    }
  }
  function onInput(e) {
    var t = e.target;
    if (t.hasAttribute('data-est')) { updateEstimate(); return; }
    if (!t.hasAttribute('data-f') || !S.draft || t.type === 'radio' || t.type === 'checkbox' || t.tagName === 'SELECT') return;
    var id = t.getAttribute('data-f');
    readInput(t); clearErr(id); saveSoon(); live(id);
  }
  function onChange(e) {
    var t = e.target;
    if (t.hasAttribute('data-file')) { addFiles(t.getAttribute('data-file'), t.files, t); return; }
    if (t.hasAttribute('data-est')) { updateEstimate(); return; }
    if (!t.hasAttribute('data-f') || !S.draft) return;
    var id = t.getAttribute('data-f');
    readInput(t);
    if (t.type === 'checkbox' && FIELD[id] && FIELD[id].type === 'multi') exclusive(id, t);
    if (t.type === 'radio' || t.type === 'checkbox') markOpts(id);
    clearErr(id); saveSoon(); updateVisibility(); live(id); afterChange(id);
  }
  function onClick(e) {
    var t = e.target;
    // A second tap on the chosen answer of an optional question clears it.
    if (t && t.matches && t.matches('input[type=radio][data-f]') && S.draft) {
      var f = FIELD[t.getAttribute('data-f')];
      if (f && !f.req && S.draft.a[f.id] === t.value) { t.checked = false; delete S.draft.a[f.id]; markOpts(f.id); saveSoon(); updateVisibility(); }
      return;
    }
    var b = t && t.closest && t.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    var id = b.getAttribute('data-id');
    switch (b.getAttribute('data-act')) {
      case 'start': startNew(); break;
      case 'continue': continueDraft(); break;
      case 'discard': discardDraft(); break;
      case 'next': next(); break;
      case 'back': goStep((S.draft.step || 0) - 1); break;
      case 'goto': goStep(+b.getAttribute('data-step')); break;
      case 'close-draft': saveNow(); S.view = 'home'; render(); scrollTop(); refreshList(); break;
      case 'submit': submit(); break;
      case 'email': saveNow(); emailInstead(); break;
      case 'est-use': useEstimate(); break;
      case 'gps': locate(b); break;
      case 'gps-clear': delete S.draft.a.t_gps; saveSoon(); rerenderField('t_gps'); break;
      case 'file-del': removeFile(b.getAttribute('data-field'), +b.getAttribute('data-i')); break;
      case 'open': openDetail(id); break;
      case 'home': S.view = 'home'; S.detail = null; render(); scrollTop(); refreshList(); break;
      case 'filter': S.filter = b.getAttribute('data-f2'); render(); break;
      case 'copy-rec': copyRecord(id, b); break;
      case 'share-rec': shareRecord(id); break;
      case 'save-status': saveStatus(id, b); break;
      case 'archive': archive(id); break;
      case 'att-open': openAttachment(+b.getAttribute('data-i')); break;
      case 'resend': resendFailed(id); break;
      case 'drop-failed': dropFailed(id); break;
      case 'reset-list': lsDel(LIST_KEY); S.older = null; S.view = 'home'; S.detail = null; render(); refreshList(); break;
      case 'older': loadOlder(b); break;
    }
  }

  /* ============================================================
     ACTIONS — the form
     ============================================================ */
  function startNew() {
    S.draft = newDraft(); S.files = {}; lsDel(FILES_KEY); saveNow();
    S.view = 'wizard'; render(); scrollTop(); focusTitle();
  }
  function continueDraft() {
    var d = lsGet(DRAFT_KEY, null); if (!d || !d.a) { startNew(); return; }
    S.draft = d; S.files = loadFiles(d.id);
    S.view = 'wizard'; render(); scrollTop(); focusTitle();
  }
  function discardDraft() {
    confirmSheet({ title: 'Discard this enquiry?', body: '<p>Your answers and attachments are deleted from this phone.</p>', ok: 'Discard', danger: true }, function () {
      lsDel(DRAFT_KEY); lsDel(FILES_KEY); S.draft = null; S.files = {}; S.view = 'home'; render(); toast('Discarded');
    });
  }
  function goStep(i) {
    if (!S.draft) return;
    i = Math.max(0, Math.min(LAST, i | 0));
    S.draft.step = i; S.draft.maxStep = Math.max(S.draft.maxStep || 0, i);
    saveNow(); render(); scrollTop(); focusTitle();
  }
  function reqMsg(f) { return f.type === 'choice' || f.type === 'select' ? 'Choose one.' : f.type === 'multi' ? 'Choose at least one.' : f.type === 'check' ? 'Tick the box to agree.' : (f.type === 'unitnum' || f.type === 'number') ? 'Enter a number.' : 'Fill this in.'; }
  // "1,025" can be 1025 (a thousands comma) or 1.025 (a decimal comma), a thousandfold apart: the form asks rather than
  // guess. (num() still reads it as 1025, so an enquiry sent before this reads as it did when it was sent.)
  function ambiguousComma(v) {
    var s = typeof v === 'string' ? v.trim().replace(/[\s  ]/g, '') : '';
    var m = /^([+-]?[1-9]\d{0,2}),(\d{3})$/.exec(s);
    return m ? m[1] + ',' + m[2] + ' could be ' + m[1] + m[2] + ' or ' + m[1] + '.' + m[2] + '. Type it without the comma, or with a decimal point.' : null;
  }
  function numErr(v, f) {
    if (isEmptyVal(v)) return null;
    var amb = ambiguousComma(v); if (amb) return amb;
    var n = num(v); if (n == null) return 'Enter a number.';
    var min = f.min != null ? f.min : 0;
    if (n < min) return min === 0 ? 'Enter a number of 0 or more.' : 'Enter at least ' + min + '.';
    if (f.max != null && n > f.max) return 'Enter at most ' + f.max + '.';
    return null;
  }
  function valueError(f, v) {
    if (isEmptyVal(v)) return null;
    switch (f.type) {
      case 'email': return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? null : 'Enter a valid email address.';
      case 'tel': return String(v).replace(/\D/g, '').length >= 7 ? null : 'Enter a phone number we can call.';
      case 'number': return numErr(v, f);
      case 'unitnum': return isEmptyVal(v.v) ? null : numErr(v.v, f);
      case 'range': {
        var e1 = numErr(v.min, f) || numErr(v.max, f); if (e1) return e1;
        var lo = num(v.min), hi = num(v.max); return isN(lo) && isN(hi) && lo > hi ? 'The lowest can’t be above the highest.' : null;
      }
      case 'dims': return numErr(v.l, f) || numErr(v.w, f) || numErr(v.h, f);
      case 'month': return /^\d{4}-\d{2}$/.test(String(v)) ? null : 'Use the form YYYY-MM, e.g. 2026-03.';
    }
    return null;
  }
  function stepErrors(i) {
    var st = STEPS[i], a = S.draft.a, errs = [];
    st.fields.forEach(function (f) {
      if (!visible(f, a)) return;
      if (f.type === 'analysis') { AN.forEach(function (x) { var m = valueError(FIELD[x.id], a[x.id]); if (m) errs.push({ id: x.id, msg: m }); }); return; }
      if (f.type === 'files' || f.type === 'note' || f.type === 'estimator' || f.type === 'gps') return;
      var v = a[f.id];
      if (isEmptyVal(v)) { if (f.req) errs.push({ id: f.id, msg: reqMsg(f) }); return; }
      var m = valueError(f, v); if (m) errs.push({ id: f.id, msg: m });
    });
    if (st.validate) errs = errs.concat(st.validate(a) || []);
    return errs;
  }
  function showErrors(errs) {
    root.querySelectorAll('.rq-has-err').forEach(function (w) { clearErr(w.getAttribute('data-fw')); });
    errs.forEach(function (er) {
      var w = root.querySelector('[data-fw="' + er.id + '"]'); if (!w) return;
      w.classList.add('rq-has-err');
      var p = byId('rq_' + er.id + '__err'); if (p) { p.textContent = er.msg; p.hidden = false; }
      w.querySelectorAll('input,select,textarea').forEach(function (x) { x.setAttribute('aria-invalid', 'true'); });
    });
    var first = errs[0] && root.querySelector('[data-fw="' + errs[0].id + '"]');
    if (first) {
      var det = first.closest('details'); if (det && !det.open) det.open = true;
      var inp = first.querySelector('input,select,textarea');
      try { first.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { first.scrollIntoView(); }
      if (inp) setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 300);
    }
    toast(errs.length === 1 ? errs[0].msg : errs.length + ' answers need a look.');
  }
  function next() { var i = S.draft.step || 0, errs = stepErrors(i); if (errs.length) { showErrors(errs); return; } goStep(i + 1); }

  function estimate() {
    var pe = byId('rq_est_people'), le = byId('rq_est_lpd'); if (!pe || !le) return null;
    var p = pos(pe.value), l = +le.value;
    return isN(p) && p > 0 && l > 0 ? { people: p, lpd: l, litres: p * l } : null;
  }
  function updateEstimate() {
    var e = estimate(), out = byId('rq_est_out'), btn = byId('rq_est_use'); if (!out) return;
    out.textContent = e ? fmt(e.people, 0) + ' × ' + e.lpd + ' L = ' + dayStr(e.litres / 1000) : '';
    if (btn) btn.disabled = !e;
  }
  function useEstimate() {
    var e = estimate(); if (!e || !S.draft) return;
    var a = S.draft.a, m3 = e.litres / 1000;
    a.d_daily = m3 >= 10 ? { v: String(round(m3, 1)), u: 'm3d' } : { v: String(Math.round(e.litres)), u: 'Ld' };
    a.d_est_note = fmt(e.people, 0) + ' people × ' + e.lpd + ' L a day';
    saveSoon(); rerenderField('d_daily'); clearErr('d_daily'); toast('Filled in: ' + dayStr(m3));
  }

  function locate(btn) {
    if (!navigator.geolocation) { toast('This phone can’t share its location.'); return; }
    btn.disabled = true; btn.textContent = 'Finding you…';
    navigator.geolocation.getCurrentPosition(function (p) {
      if (!S.draft) return;
      S.draft.a.t_gps = { lat: +p.coords.latitude.toFixed(6), lng: +p.coords.longitude.toFixed(6), acc: Math.round(p.coords.accuracy || 0), at: nowIso() };
      saveSoon(); rerenderField('t_gps');
    }, function (err) {
      btn.disabled = false; btn.textContent = '📍 Use my current location';
      toast(err && err.code === 1 ? 'Location is blocked for this app — allow it in the phone’s settings, or skip this.' : 'Couldn’t get a location. Try again outside, or skip this.', 4000);
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
  }

  // Attachments: photos are shrunk to a JPEG; PDFs go as they are (up to 1 MB). Only these types are ever shown or opened.
  // A PDF really is one (its first bytes are "%PDF-", base64 "JVBERi0"), and is saved under a name ending in .pdf.
  function isPdfData(d) { return typeof d === 'string' && /^data:application\/pdf;base64,JVBERi0/.test(d); }
  function pdfName(n) { n = String(n || 'attachment').replace(/[^\w.\- ()]+/g, '_').slice(0, 120); return /\.pdf$/i.test(n) ? n : n.replace(/\.[^.]*$/, '') + '.pdf'; }
  function safeData(d, imageOnly) { return typeof d === 'string' && (imageOnly ? /^data:image\/(jpeg|png|webp);base64,/ : /^data:(image\/(jpeg|png|webp)|application\/pdf);base64,/).test(d); }
  function readDataUrl(file) { return new Promise(function (res) { var rd = new FileReader(); rd.onload = function () { res(rd.result); }; rd.onerror = function () { res(null); }; rd.readAsDataURL(file); }); }
  function shrinkImage(file) {
    return readDataUrl(file).then(function (src) {
      if (!src) return null;
      return new Promise(function (res) {
        var img = new Image();
        img.onload = function () {
          var w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) { res(null); return; }
          var s = Math.min(1, IMG_MAX_PX / Math.max(w, h)), c = document.createElement('canvas');
          c.width = Math.round(w * s); c.height = Math.round(h * s);
          var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
          try { res(c.toDataURL('image/jpeg', IMG_QUALITY)); } catch (e) { res(null); }
        };
        img.onerror = function () { res(null); };   // a format this browser can't show (e.g. HEIC)
        img.src = src;
      });
    });
  }
  function totalChars(except) { var n = 0; Object.keys(S.files).forEach(function (k) { if (k === except) return; (S.files[k] || []).forEach(function (x) { n += (x.data || '').length; }); }); return n; }
  async function addFiles(fid, fileList, input) {
    var arr = Array.prototype.slice.call(fileList || []); input.value = '';
    if (!arr.length || !S.draft) return;
    var draftId = S.draft.id, list = (S.files[fid] || []).slice(), added = 0;
    toast('Adding…');
    for (var i = 0; i < arr.length; i++) {
      if (list.length >= MAX_FILES) { toast('Up to ' + MAX_FILES + ' files here.'); break; }
      var f = arr[i], item = null;
      if (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)) {
        var data = await shrinkImage(f);
        if (!data) { toast('“' + f.name + '” can’t be used. Choose a JPG or PNG photo.', 4000); continue; }
        item = { name: f.name.replace(/\.(heic|heif|png|webp)$/i, '.jpg'), type: 'image/jpeg', size: Math.round(data.length * 0.75), data: data };
      } else if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
        if (f.size > MAX_PDF_BYTES) { toast('“' + f.name + '” is over 1 MB. Attach photos of the pages instead, or email the PDF to ' + SALES_EMAIL + '.', 5000); continue; }
        var d2 = await readDataUrl(f);
        if (!d2) { toast('Couldn’t read “' + f.name + '”.'); continue; }
        d2 = d2.replace(/^data:[^;,]*/, 'data:application/pdf');
        if (!isPdfData(d2)) { toast('“' + f.name + '” isn’t a PDF. Attach a PDF or photos of the pages.', 4000); continue; }
        item = { name: pdfName(f.name), type: 'application/pdf', size: f.size, data: d2 };
      } else { toast('Only photos and PDFs can be attached.'); continue; }
      if (totalChars(fid) + list.reduce(function (n, x) { return n + x.data.length; }, 0) + item.data.length > MAX_TOTAL_CHARS) { toast('That’s more than one enquiry can carry. Email large files to ' + SALES_EMAIL + '.', 5000); break; }
      list.push(item); added++;
    }
    if (!S.draft || S.draft.id !== draftId) return;   // the person moved on to another enquiry meanwhile
    var before = S.files[fid];
    S.files[fid] = list;
    if (!saveFiles()) { S.files[fid] = before || []; saveFiles(); toast('Not enough space on this phone for that. Remove a file or use fewer photos.', 4500); }
    else if (added) toast(added === 1 ? 'Added' : added + ' files added');
    rerenderField(fid);
  }
  function removeFile(fid, i) {
    var list = (S.files[fid] || []).slice(); list.splice(i, 1); S.files[fid] = list;
    saveFiles(); rerenderField(fid);
  }
  function openAttachment(i) {
    var p = S.detail && S.detail.payload; if (!p) return;
    var f = filesOf(p), all = [].concat(arr(f.a_files), arr(f.p_photos)), x = all[i];
    if (!x || !safeData(x.data)) return;
    if (safeData(x.data, true)) {
      sheet({ title: plain(x.name), body: '<img src="' + esc(x.data) + '" alt="" style="width:100%;border-radius:10px">', actions: [{ label: 'Close', kind: 'primary' }] });
      return;
    }
    if (!isPdfData(x.data)) { toast('That file isn’t a PDF, so it isn’t opened.', 3500); return; }
    try {   // a PDF: as a download (a blob with the PDF type only, under a .pdf name — nothing that could run in the app)
      var bin = atob(x.data.split(',')[1]), bytes = new Uint8Array(bin.length);
      for (var k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
      var url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })), a = document.createElement('a');
      a.href = url; a.download = pdfName(x.name); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    } catch (e) { toast('Couldn’t open that file.'); }
  }

  /* ============================================================
     SENDING
     ============================================================ */
  function sheet(opts) {
    if (window.hgSheet && window.hgSheet.open) return window.hgSheet.open(opts);
    var txt = (opts.title || '') + '\n\n' + String(opts.body || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    var main = (opts.actions || [])[0];
    if (opts.actions && opts.actions.length > 1) { if (window.confirm(txt) && main && main.onClick) main.onClick(); }
    else window.alert(txt);
    return null;
  }
  function confirmSheet(o, onOk) {
    sheet({ title: o.title, body: o.body, actions: [{ label: o.ok, kind: o.danger ? 'danger' : 'primary', onClick: onOk }, { label: 'Cancel', kind: 'plain', focus: true }] });
  }
  function guestSheet() {
    var auth = function (m) { return function () { if (window.HG_AUTH_UI && window.HG_AUTH_UI.show) window.HG_AUTH_UI.show(m); }; };
    sheet({ title: 'Send your enquiry', body: '<p>Create a free account — or sign in — to send it and follow its progress. Your answers stay on this phone and come with you.</p>',
      actions: [{ label: 'Create an account', kind: 'primary', onClick: auth('signup') }, { label: 'Sign in', kind: 'secondary', onClick: auth('signin') },
        { label: 'Email it instead', kind: 'plain', onClick: emailInstead }, { label: 'Not now', kind: 'plain', focus: true }] });
  }
  function viewerSheet() {
    sheet({ title: 'Your account is view-only', body: '<p>View-only accounts can’t send enquiries. Ask your company’s admin to send it — or email it to Hadron.</p>',
      actions: [{ label: 'Email it instead', kind: 'primary', onClick: emailInstead }, { label: 'Close', kind: 'plain', focus: true }] });
  }
  function errorSheet(err) {
    var code = (err && err.code) || '', st = (err && err.status) || 0, m = String((err && err.message) || ''), msg;
    var sent = /already sent as (RO-[\d-]+)/.exec(m);
    if (sent) {   // this enquiry reached Hadron before (the reply got lost), with other answers than these
      sheet({ title: 'Already sent', body: '<p>This enquiry already reached Hadron as <b>' + esc(sent[1]) + '</b>, before these changes. Send the changes as a new enquiry — Hadron sees both.</p>',
        actions: [{ label: 'Send as a new enquiry', kind: 'primary', onClick: function () { if (S.draft) { S.draft.id = newId(); saveNow(); saveFiles(); submit(); } } },
          { label: 'Close', kind: 'plain', focus: true }] });
      return;
    }
    if (code === '42P01' || code === 'PGRST205' || st === 404) msg = 'Sending isn’t switched on yet on Hadron’s server.';
    else if (code === '42501' || st === 403) msg = 'Your account isn’t allowed to send enquiries for this company. Ask your company’s admin.';
    else if (/daily limit/.test(m)) msg = /company/.test(m) ? 'Your company has sent the most enquiries allowed in a day (50). Send this one tomorrow, or email it.' : 'That’s the most enquiries one person can send in a day (25). Send this one tomorrow, or email it.';
    else msg = 'The server didn’t accept it' + (m ? ' (' + m.slice(0, 200) + ')' : '') + '.';
    sheet({ title: 'Couldn’t send it', body: '<p>' + esc(msg) + ' Your answers are kept on this phone.</p>',
      actions: [{ label: 'Email it instead', kind: 'primary', onClick: emailInstead }, { label: 'Close', kind: 'plain', focus: true }] });
  }
  function isPermanent(res) {
    var st = res.status || 0, code = (res.error && res.error.code) || '';
    if (st === 401 || st === 408 || st === 429 || st >= 500) return false;
    return (st >= 400 && st < 500) || /^(42|23|22|PGRST2)/.test(code);
  }
  function buildRecord() {
    var d = S.draft, eff = effective(d.a), files = filesFor(d.a), asm = assess(eff), at = nowIso();
    var summary = { name: eff.c_name || '', company: eff.c_company || '', email: eff.c_email || '', phone: eff.c_phone || '', app: eff.u_app || '', appLabel: optLabel(APPS, eff.u_app),
      source: eff.s_type || '', site: eff.t_site || '', town: eff.t_town || '', country: eff.t_country || '', qp: isN(asm.qp) ? round(asm.qp, 4) : null, qday: isN(asm.qday) ? round(asm.qday, 3) : null };
    var payload = { v: 1, id: d.id, createdAt: d.createdAt, submittedAt: at, answers: eff, files: files, summary: summary,
      assessment: { qp: asm.qp, qday: asm.qday, hours: asm.hours, R: asm.R, qf: asm.qf, concDay: asm.concDay, tds: asm.tds, tdsBasis: asm.tdsBasis, cls: asm.cls,
        flags: [].concat(asm.pre, asm.post, asm.checks).map(function (f) { return f.lvl + ': ' + f.t; }) },
      consent: { text: isStaff() ? CONSENT_TEXT_STAFF : CONSENT_TEXT, at: at },
      app: { version: (function () { var v = document.querySelector('.v'); return v ? v.textContent.trim() : ''; })() } };
    return { id: d.id, payload: payload };
  }
  // Into the offline queue, without waiting on the network: HG_DB writes it there before it sends anything, so it is kept
  // even if the app is closed now. HG_DB then sends it at once when it can, one request at a time per enquiry, and the
  // queue sends it again until the server has it. later: the server's row (with its ref) if that first send gets through,
  // else null.
  function queueRow(row) {
    var api = window.HG_DB && window.HG_DB[TABLE];
    if (!api) return { ok: false, error: { message: 'Sending isn’t available in this version of the app' } };
    var later = Promise.resolve(null);
    try { later = Promise.resolve(api.upsert(row)).then(function (out) { return out && out.ref ? out : null; }, function () { return null; }); } catch (e) {}
    if (isPending(row.id)) return { queued: true, later: later };
    return { ok: false, error: { message: 'This phone’s storage is full, so the enquiry couldn’t be kept for sending' } };
  }
  async function sendRecord(rec) {
    var row = stampOrg({ id: rec.id, payload: rec.payload }), sb = window.HG_SUPA;
    if (!sb || navigator.onLine === false || window.__hgOfflineSession) return queueRow(row);
    // The server gets SEND_TIMEOUT_MS to answer. A send still going then is stopped before the queue takes the enquiry,
    // so two uploads of it never run at once, and the button doesn't wait on the queue's own (longer) try.
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null, q = null, res = null;
    try {
      q = sb.from(TABLE).upsert(row).select('id, ref, status, created_at').maybeSingle();
      if (ctrl && typeof q.abortSignal === 'function') q = q.abortSignal(ctrl.signal); else ctrl = null;
      q = Promise.resolve(q);   // one request: a query builder sends again each time it is awaited
      res = await Promise.race([q, wait(SEND_TIMEOUT_MS, { timeout: true })]);
    } catch (e) { res = null; }
    if (res && res.timeout && !ctrl) {   // this browser can't stop it: the queue takes it only once it has failed
      return { queued: true, retry: true, later: q.then(function (r) { return r && !r.error && r.data ? r.data : null; }, function () { return null; })
        .then(function (d) { return d || queueRow(row).later || null; }) };
    }
    if (res && res.timeout) ctrl.abort();
    else if (res && !res.error && res.data) return { ok: true, ref: res.data.ref, status: res.data.status, createdAt: res.data.created_at };
    else if (res && res.error && isPermanent(res)) return { ok: false, error: Object.assign({ status: res.status }, res.error) };
    return Object.assign(queueRow(row), { retry: true });   // timed out, or a failure that may pass: the queue sends it
  }
  // The queue's send of an enquiry got through while the app is open: the list, and the screen that said it was still
  // sending, show its reference now rather than at the next refresh.
  function sentMeanwhile(id, out) {
    var l = getList(), hit = false;
    l.forEach(function (x, k) { if (x.id === id && x.queued) { l[k] = Object.assign({}, x, { ref: out.ref, status: out.status || x.status, createdAt: out.created_at || x.createdAt, queued: false, failed: false }); hit = true; } });
    if (!hit) return;
    saveList(l);
    var ob = getOutbox(); if (ob[id]) { delete ob[id]; setOutbox(ob); }
    if (S.view === 'done' && S.done && S.done.id === id) { S.done = Object.assign({}, S.done, { ref: out.ref, queued: false, retry: false }); render(); }
    else if (S.view === 'home') render();
  }
  async function submit() {
    if (S.busy || !S.draft) return;
    saveNow();
    for (var i = 0; i <= LAST; i++) {
      var errs = stepErrors(i);
      if (errs.length) { if (i !== (S.draft.step || 0)) goStep(i); setTimeout(function () { showErrors(errs); }, 50); return; }
    }
    if (!signedIn()) { guestSheet(); return; }
    if (!canSend()) { viewerSheet(); return; }
    var rec = buildRecord();
    S.busy = true; render();
    var res = await sendRecord(rec);
    S.busy = false;
    if (res.ok || res.queued) {
      if (res.queued) {   // kept whole until the server has it (a send it refuses later comes back as "Not sent")
        lsDel(FILES_KEY);   // (first: the attachments move, rather than sit on the phone twice)
        var ob = getOutbox(); ob[rec.id] = { draft: S.draft, files: S.files || {}, at: nowIso() };
        if (!lsSet(OUTBOX_KEY, ob)) { ob[rec.id] = { draft: S.draft, files: null, at: nowIso() }; lsSet(OUTBOX_KEY, ob); }
      }
      var list = getList().filter(function (x) { return x.id !== rec.id; });
      list.unshift({ id: rec.id, ref: res.ref || null, status: res.status || 'submitted', createdAt: res.createdAt || rec.payload.submittedAt, updatedAt: nowIso(), summary: rec.payload.summary,
        queued: !!res.queued, mine: true, payload: cachePayload(rec.payload) });
      saveList(list);
      S.done = { id: rec.id, ref: res.ref || null, queued: !!res.queued, retry: !!(res.queued && res.retry), analysis: rec.payload.answers.a_have === 'yes', test: rec.payload.answers.a_have === 'test' };
      lsDel(DRAFT_KEY); lsDel(FILES_KEY); S.draft = null; S.files = {};
      S.view = 'done'; render(); scrollTop(); focusTitle();
      if (res.queued && res.later) res.later.then(function (out) { if (out && out.ref) sentMeanwhile(rec.id, out); });
    } else { render(); errorSheet(res.error); }
  }

  // A copy for the clipboard / WhatsApp / e-mail.
  function toText(rec) {
    var a = rec.answers || {}, L = [];
    L.push('*Hadron — RO enquiry' + (rec.ref ? ' ' + rec.ref : '') + '*');
    if (rec.createdAt) L.push('Sent ' + fmtDateTime(rec.createdAt));
    if (rec.fromOrg) L.push('From ' + rec.fromOrg);
    STEPS.forEach(function (st) {
      if (st.id === 'review') return;
      var rows = summaryRows(st, a, rec.files); if (!rows.length) return;
      L.push('', '*' + st.title + '*');
      rows.forEach(function (r) { L.push('• ' + r[0] + ': ' + r[1]); });
    });
    var r = assess(a);
    L.push('', '*Preliminary assessment (indicative)*');
    if (isN(r.qp)) {
      L.push('• Plant output: ' + flowStr(r.qp) + (r.qday != null ? ' (' + dayStr(r.qday) + ' over ' + fmt(r.hours, 1) + ' h)' : ''));
      L.push('• Raw water needed: ' + flowStr(r.qf) + ' at about ' + pct(r.R) + ' recovery');
      L.push('• Concentrate: ' + (r.concDay != null ? dayStr(r.concDay) : flowStr(r.qc)) + ', about ' + fmt(sig2(r.concTds), 0) + ' mg/L TDS');
      L.push('• System: ' + r.clsLabel + ' (' + tdsNote(r) + ')');
    }
    [['Pre-treatment', r.pre], ['After the RO', r.post], ['Things to check', r.checks]].forEach(function (g) {
      if (!g[1].length) return;
      L.push('', '_' + g[0] + '_');
      g[1].forEach(function (f) { L.push('• ' + f.t + (f.d ? ' — ' + f.d : '')); });
    });
    if (r.sans.length) { L.push('', '_Outside SANS 241 limits (raw water)_'); r.sans.forEach(function (s) { L.push('• ' + sansLine(s)); }); }
    L.push('', 'Indicative only — Hadron confirms the design after reviewing the analysis.');
    return L.join('\n');
  }
  function copyText(txt, btn) {
    var done = function () {
      if (btn && !btn.dataset.hgFlash) { var o = btn.innerHTML; btn.dataset.hgFlash = '1'; btn.textContent = '✓ Copied'; setTimeout(function () { btn.innerHTML = o; delete btn.dataset.hgFlash; }, 1500); }
      if (btn) toast('Copied — paste it into WhatsApp or an email');
    };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { if (btn) toast('Copy isn’t supported here'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  }
  function emailInstead() {
    if (!S.draft) return;
    var eff = effective(S.draft.a), files = filesFor(S.draft.a), txt = toText({ answers: eff, files: files });
    copyText(txt, null);
    var n = Object.keys(files).reduce(function (k, key) { return k + files[key].length; }, 0);
    var body = txt.length > 1500 ? txt.slice(0, 1450) + '\n\n[…the full enquiry is copied — paste it here]' : txt;
    if (n) body += '\n\n(Please attach the ' + n + ' file' + (n > 1 ? 's' : '') + ' from the enquiry to this email.)';
    window.location.href = 'mailto:' + SALES_EMAIL + '?subject=' + encodeURIComponent('RO enquiry — ' + (eff.c_company || eff.c_name || 'new enquiry')) + '&body=' + encodeURIComponent(body);
  }
  function recordForText(id) {
    var D = S.detail && S.detail.item && S.detail.item.id === id ? S.detail : null, x = D ? D.item : findItem(id), p = (D && D.payload) || (x && x.payload);
    if (!x || !p) { toast('Open the enquiry when you’re online to copy it.'); return null; }
    return { ref: x.ref, createdAt: x.createdAt, answers: obj(p.answers), files: filesOf(p), fromOrg: isStaff() ? x.fromOrg : '' };
  }
  function safeText(rec) { try { return toText(rec); } catch (e) { return 'RO enquiry ' + (rec.ref || '') + '\n\n' + plain(rec.answers); } }
  function copyRecord(id, btn) { var rec = recordForText(id); if (rec) copyText(safeText(rec), btn); }
  function shareRecord(id) {
    var rec = recordForText(id); if (!rec || !navigator.share) return;
    navigator.share({ title: 'RO enquiry ' + (rec.ref || ''), text: safeText(rec) }).catch(function () {});
  }

  /* ============================================================
     THE LIST, DETAIL AND STATUS (signed in)
     ============================================================ */
  function rowToItem(r) {
    return { id: r.id, ref: r.ref || null, status: STATUS[r.status] ? r.status : 'submitted', createdAt: r.created_at, updatedAt: r.updated_at, summary: obj(r.summary),
      inbound: !!r.source_enquiry_id, fromOrg: r.source_org_name || '', fromName: r.submitted_by_name || '', fromEmail: r.submitted_by_email || '', notes: r.hadron_notes || '', mine: r.user_id === myUid() };
  }
  async function pull() {
    var sb = window.HG_SUPA; if (!sb || !window.HG_PROFILE || navigator.onLine === false) return false;
    var pendingBefore = pendingKeys(), res;
    try {
      res = await Promise.race([sb.from(TABLE).select(LIST_COLS).is('deleted_at', null).order('created_at', { ascending: false }).limit(LIST_MAX), wait(15000, null)]);
    } catch (e) { return false; }
    if (!res || res.error || !Array.isArray(res.data)) return false;   // a failed read never wipes the list on this phone
    var rows = res.data.filter(function (r) { return r && typeof r.id === 'string'; });
    S.capped = res.data.length >= LIST_MAX;
    var local = getList(), prev = {}; local.forEach(function (x) { prev[x.id] = x; });
    var out = rows.map(function (r) { var it = rowToItem(r), old = prev[r.id]; if (old && old.payload) it.payload = old.payload; return it; });
    var have = {}; out.forEach(function (x) { have[x.id] = true; });
    if (S.older) S.older = S.older.filter(function (x) { return !have[x.id]; });
    var ob = getOutbox(), obDirty = false;
    Object.keys(ob).forEach(function (id) { if (have[id]) { delete ob[id]; obDirty = true; } });   // the server has it
    // Sends that were waiting and aren't in the list: still in the queue, refused, or there but hidden or older.
    var asks = [];
    local.forEach(function (x) {
      if (have[x.id] || !(x.queued || x.failed)) return;
      if (isPending(x.id)) { out.unshift(Object.assign({}, x, { queued: true, failed: false })); return; }   // still on its way up
      if (x.failed) { out.unshift(x); return; }
      if (pendingBefore.has(TABLE + ':' + x.id)) { out.unshift(x); return; }   // sent while this read was on its way: next time
      asks.push(x);
    });
    if (asks.length) {   // the queue was done with them before this read began: ask the server whether it has them at all
      var chk = null;
      try { chk = await Promise.race([sb.from(TABLE).select('id').in('id', asks.map(function (x) { return x.id; })), wait(15000, null)]); } catch (e) { chk = null; }
      var known = chk && !chk.error && Array.isArray(chk.data), there = {};
      if (known) chk.data.forEach(function (r) { if (r && r.id) there[r.id] = true; });
      asks.forEach(function (x) {
        if (!known) out.unshift(x);                                                  // couldn't ask: as it was
        else if (there[x.id]) { delete ob[x.id]; obDirty = true; }                  // it got there (since hidden, or older than the list)
        else out.unshift(Object.assign({}, x, { queued: false, failed: true, failReason: deadReason(x.id) }));   // refused
      });
    }
    if (obDirty) setOutbox(ob);
    saveList(out);
    return true;
  }
  // Staff with more than LIST_MAX enquiries: the next older page, on request (kept while the app is open).
  async function loadOlder(btn) {
    var sb = window.HG_SUPA; if (!sb || S.loadingOlder) return;
    var all = getList().concat(S.older || []), oldest = '';
    all.forEach(function (x) { if (!x.queued && !x.failed && x.createdAt && (!oldest || x.createdAt < oldest)) oldest = x.createdAt; });
    if (!oldest) return;
    S.loadingOlder = true; if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
    var res = null;
    try { res = await Promise.race([sb.from(TABLE).select(LIST_COLS).is('deleted_at', null).lt('created_at', oldest).order('created_at', { ascending: false }).limit(LIST_MAX), wait(15000, null)]); } catch (e) { res = null; }
    S.loadingOlder = false;
    if (!res || res.error || !Array.isArray(res.data)) { toast('Couldn’t load more. Try again when you’re online.'); render(); return; }
    var have = {}; all.forEach(function (x) { have[x.id] = true; });
    S.older = (S.older || []).concat(res.data.filter(function (r) { return r && typeof r.id === 'string' && !have[r.id]; }).map(rowToItem));
    S.olderDone = res.data.length < LIST_MAX;
    render();
  }
  async function refreshList() {
    if (!root || !signedIn() || S.pulling || !window.HG_SUPA) return;
    S.pulling = true; if (S.view === 'home') render();
    var done = await pull();
    S.pulling = false;
    if (S.view === 'home') { render(); return; }
    var cur = S.view === 'detail' && S.detail && S.detail.item, it = done && cur && findItem(cur.id);
    if (it && (!!it.failed !== !!cur.failed || !!it.queued !== !!cur.queued)) { S.detail.item = Object.assign({}, cur, it); render(); }   // sent, or refused, meanwhile
  }
  // "Not sent": back into the form (as a new enquiry), or away.
  function resendFailed(id) {
    var ob = getOutbox(), e = ob[id];
    if (!e || !e.draft || !e.draft.a) { toast('The answers aren’t on this phone any more.'); return; }
    var go = function () {
      delete ob[id]; setOutbox(ob);   // (first: the attachments move back, rather than sit on the phone twice)
      saveList(getList().filter(function (x) { return x.id !== id; }));
      S.draft = Object.assign({}, e.draft, { id: newId(), step: LAST, maxStep: LAST });
      S.files = obj(e.files);
      saveNow();
      if (!saveFiles()) toast('Not enough space on this phone to keep the attachments — send it now, or add them again later.', 5000);
      S.view = 'wizard'; S.detail = null; render(); scrollTop(); focusTitle();
    };
    if (draftHasContent(lsGet(DRAFT_KEY, null))) confirmSheet({ title: 'Replace the enquiry you’re writing?', body: '<p>Another enquiry is in progress on this phone. It is replaced by this one.</p>', ok: 'Replace', danger: true }, go);
    else go();
  }
  function dropFailed(id) {
    confirmSheet({ title: 'Delete this enquiry?', body: '<p>It never reached Hadron. Its answers are deleted from this phone.</p>', ok: 'Delete', danger: true }, function () {
      var ob = getOutbox(); delete ob[id]; setOutbox(ob);
      saveList(getList().filter(function (x) { return x.id !== id; }));
      S.view = 'home'; S.detail = null; render(); toast('Deleted');
    });
  }
  async function openDetail(id) {
    if (!id) return;
    var seq = ++S.detailSeq, item = findItem(id);
    S.view = 'detail'; S.detail = item ? { item: item, payload: item.payload || null } : null; S.detailLoading = true;
    render(); scrollTop(); focusTitle();
    var full = null, sb = window.HG_SUPA;
    if (sb && window.HG_PROFILE && navigator.onLine !== false) {
      try { var res = await Promise.race([sb.from(TABLE).select('*').eq('id', id).maybeSingle(), wait(15000, null)]); full = res && !res.error && res.data ? res.data : null; } catch (e) { full = null; }
    }
    if (seq !== S.detailSeq || S.view !== 'detail') return;   // the person has moved on
    S.detailLoading = false;
    if (full) {
      var it = rowToItem(full), ob = getOutbox();
      if (ob[id]) { delete ob[id]; setOutbox(ob); }
      S.detail = { item: it, payload: full.payload };
      var l = getList(), hit = false;
      l.forEach(function (x, k) { if (x.id === id) { l[k] = Object.assign({}, x, it, { payload: cachePayload(full.payload), queued: false, failed: false, failReason: null }); hit = true; } });
      if (hit) saveList(l);
    }
    render(); focusTitle();
  }
  // A change to one enquiry: straight to the server when there's a connection (its answer says whether the change was
  // made); otherwise through the offline queue.
  async function serverUpdate(id, fields) {
    var sb = window.HG_SUPA, api = window.HG_DB && window.HG_DB[TABLE], res = null;
    if (sb && navigator.onLine !== false && !window.__hgOfflineSession) {
      try { res = await Promise.race([sb.from(TABLE).update(fields).eq('id', id).select('id'), wait(SEND_TIMEOUT_MS, { timeout: true })]); } catch (e) { res = null; }
      if (res && !res.timeout && !res.error && Array.isArray(res.data)) return res.data.length ? { ok: true } : { ok: false, msg: 'Your account can’t change this enquiry.' };
      if (res && res.error && isPermanent(res)) return { ok: false, msg: /only Hadron/.test(res.error.message || '') ? 'Only Hadron’s admins can move an enquiry along.' : 'The server didn’t accept the change' + (res.error.message ? ' (' + String(res.error.message).slice(0, 160) + ')' : '') + '.' };
    }
    if (!api || !api.patch) return { ok: false, msg: 'Can’t save from here.' };
    try { await api.patch(id, fields); } catch (e) { return { ok: false, msg: 'Couldn’t save it on this phone.' }; }
    return { ok: true, queued: true };
  }
  async function saveStatus(id, btn) {
    var sel = byId('rq_st_sel'), notes = byId('rq_st_notes');
    if (!sel) return;
    var patch = { status: sel.value, hadron_notes: (notes && notes.value.trim()) || null };
    btn.disabled = true;
    var r = await serverUpdate(id, patch);
    btn.disabled = false;
    if (!r.ok) { sheet({ title: 'Not saved', body: '<p>' + esc(r.msg) + '</p>', actions: [{ label: 'Close', kind: 'primary', focus: true }] }); return; }
    updateLocal(id, { status: patch.status, notes: patch.hadron_notes || '', updatedAt: nowIso() });
    if (S.detail && S.detail.item && S.detail.item.id === id) { S.detail.item.status = patch.status; S.detail.item.notes = patch.hadron_notes || ''; }
    toast(r.queued ? 'Saved — it syncs when you’re online' : 'Saved');
    render();
  }
  function archive(id) {
    var staff = isStaff();
    confirmSheet({ title: staff ? 'Archive this enquiry?' : 'Remove it from your list?', body: '<p>' + (staff ? 'It leaves the Enquiries list. The customer’s copy stays as it is.' : 'It leaves your list. Hadron keeps its copy.') + '</p>', ok: staff ? 'Archive' : 'Remove', danger: true }, async function () {
      var r = await serverUpdate(id, { deleted_at: nowIso() });
      if (!r.ok) { sheet({ title: 'Not removed', body: '<p>' + esc(r.msg) + '</p>', actions: [{ label: 'Close', kind: 'primary', focus: true }] }); return; }
      saveList(getList().filter(function (x) { return x.id !== id; }));
      if (S.older) S.older = S.older.filter(function (x) { return x.id !== id; });
      S.view = 'home'; S.detail = null; render(); toast(staff ? 'Archived' : 'Removed');
    });
  }

  /* ============================================================
     MOUNT + PUBLIC API
     ============================================================ */
  function mount() {
    root = byId('roq_root'); if (!root) return false;
    injectStyles();
    if (!root._rqBound) {
      root.addEventListener('input', onInput); root.addEventListener('change', onChange); root.addEventListener('click', onClick);
      root._rqBound = true;
    }
    // Opened again: an unfinished form comes back where it was left; anything else starts on the list (a deep link
    // to one enquiry opens it after this).
    if (!(S.view === 'wizard' && S.draft)) { S.view = 'home'; S.detail = null; }
    render();
    if (S.view === 'home') refreshList();
    return true;
  }
  // The offline queue has sent (or set aside) what it held: if this tool is open, its list follows.
  document.addEventListener('hg:sync:flushed', function () { var w = root && root.closest('.window'); if (w && w.classList.contains('active') && (S.view === 'home' || S.view === 'detail')) refreshList(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && S.draft) saveNow(); });
  window.addEventListener('pagehide', function () { if (S.draft) saveNow(); });

  window.roEnquiryOpen = function () { mount(); };
  window.HG_ROENQ = {
    assess: assess, ionBalance: ionBalance, completeness: completeness, effective: effective, num: num, toText: toText, selfTest: selfTest,
    steps: STEPS, analysis: AN,
    // A deep link (#roenq/<id>, e.g. from a push notification): show that enquiry.
    openEnquiry: function (id) { if (mount()) openDetail(id); }
  };
  try { selfTest(); } catch (e) { console.error('[RO enquiry self-test] crashed', e); }
})();
