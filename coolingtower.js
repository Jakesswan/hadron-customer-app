/*
 * Hadron Group — Cooling Tower field calculator
 * =============================================
 * A complete on-site calculator for cooling-tower water balance, ion-balance
 * diagnostics, scaling/corrosion indices, limiting-species cycles, chemical
 * dosing and health/corrosion monitoring.
 *
 * SOURCE OF TRUTH for the water balance: The Nalco Water Handbook (3rd ed.,
 * Flynn, McGraw-Hill), Ch.14 "Cooling System Dynamics", Eqs. 14.7–14.20;
 * indices from Ch.15 (15.3, 15.4); corrosion targets Ch.16. Each formula
 * carries its Nalco equation number inline and in its "Show formula" expander.
 *
 * Field constraints: works fully OFFLINE (no network, no CDN deps), mobile-first,
 * every input optional (compute what the data allows), metric default with an
 * imperial toggle, colour-coded interpretation, editable coefficients.
 *
 * Reuses window.HG_langelier() (shared with the LSI/RSI Index tool) for pHs/LSI/RSI
 * rather than forking that maths. Exposes window.coolingtowerOpen() as entry point,
 * window.HG_CT for the calc core + self-tests, and feeds the app's Save-to-History
 * (CALC_META) and PDF export via window.HG_CT.lastReading().
 */
(function () {
  'use strict';

  /* ============================================================
     PALETTE — Hadron ERP theme (matches the rest of the Customer App).
     NOTE (keep this): every colour in this tool must stay on the app's ERP design
     palette — teal #3AAEDB, dark #2e3742, gold #f5a623, green #157b3a, red #c0392b.
     Do NOT introduce off-scheme brand hexes; future changes must stay consistent
     with the rest of the app so the whole product reads as one system.
     ============================================================ */
  var PAL = {
    charcoal: '#2e3742', teal: '#3AAEDB', gold: '#f5a623',
    ok: '#157b3a', watch: '#f5a623', action: '#c0392b'
  };

  /* Shared Langelier pHs/LSI/RSI — SINGLE SOURCE OF TRUTH for this tool AND the LSI/RSI
     Index tool (Nalco Ch.15 uses these indices but does not define pHs; this is the standard
     Langelier pHs). Defined here if not already present; the LSI/RSI Index calls the same fn. */
  if (typeof window.HG_langelier !== 'function') {
    window.HG_langelier = function (pH, tC, tds, ca, alk) {
      var A = (Math.log10(tds) - 1) / 10, B = -13.12 * Math.log10(tC + 273.15) + 34.55,
        C = Math.log10(ca) - 0.4, D = Math.log10(alk), pHs = (9.3 + A + B) - (C + D);
      return { pHs: pHs, lsi: pH - pHs, rsi: 2 * pHs - pH };  // 15.3 / 15.4
    };
  }

  /* ============================================================
     EDITABLE COEFFICIENTS (settings) — persisted like the rest of the app
     ============================================================ */
  var SETTINGS_KEY = 'hadron_ct_settings';
  var UNITS_KEY = 'hadron_ct_units';
  var DEFAULTS = {
    f: 0.85,          // evaporation factor (14.8): ~85% of heat rejection is evaporative
    driftPct: 0.01,   // drift as % of R (14.18): 0.01% modern default; older 0.005–0.02%
    Cp: 4.1868,       // kJ/(kg·°C)  [1 Btu/(lb·°F)]
    lambda: 2300,     // kJ/kg       [1000 Btu/lb]
    approachLo: 3,    // °C design approach window
    approachHi: 6,
    csAmber: 76,      // carbon-steel corrosion µm/y (Ch.16: acceptable <76 = 3 mpy)
    csRed: 100,
    cuAmber: 5,       // copper-alloy corrosion µm/y (acceptable <5 = 0.2 mpy)
    cuRed: 8,
    ionDevPct: 10,    // % deviation from median CR that flags an ion
    halogenTarget: 1.0, // mg/L free residual target
    orpTarget: 650    // mV ORP target
  };
  function loadSettings() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); }
    catch (e) { return Object.assign({}, DEFAULTS); }
  }
  function saveSettings(s) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {} }
  var S = loadSettings();

  /* ============================================================
     UNITS — metric canonical internally; imperial for display only
     Round-trip safe: every convertible field carries a "kind".
     ============================================================ */
  var UNITS = (function () { try { return localStorage.getItem(UNITS_KEY) === 'imperial' ? 'imperial' : 'metric'; } catch (e) { return 'metric'; } })();
  // The unit the conductivity is typed in: the meter's (1 mS/m = 10 µS/cm; 1 mS/cm = 1000 µS/cm, what a handheld meter
  // switches to above ~2000 µS/cm). Cycles are ratios and don't depend on it; the conductivity sent to the service
  // report (in µS/cm) does.
  var COND_TO_US = { 'µS/cm': 1, 'mS/m': 10, 'mS/cm': 1000 };
  var COND_UNIT_KEY = 'hadron_ct_cond_unit';
  var COND_UNIT = (function () { try { var u = localStorage.getItem(COND_UNIT_KEY); return COND_TO_US[u] ? u : 'µS/cm'; } catch (e) { return 'µS/cm'; } })();
  function condUnitSelect() {
    return '<select id="ct_condUnit" aria-label="Conductivity unit" onchange="HG_CT.setCondUnit(this.value)" style="display:block;margin-top:4px;min-height:40px;padding:6px 6px;font-size:14px;border:1px solid #d7dee4;border-radius:8px;">' +
      Object.keys(COND_TO_US).map(function (u) { return '<option value="' + u + '"' + (u === COND_UNIT ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select>';
  }
  var CONV = {
    flow: 4.40286754,   // 1 m³/h = 4.40287 US gpm
    vol: 264.172052,    // 1 m³   = 264.172 US gal
    corr: 1 / 25.4      // 1 µm/y = 1/25.4 mpy (1 mpy = 25.4 µm/y)
  };
  // absolute temperature
  function c2f(c) { return c * 9 / 5 + 32; }
  function f2c(f) { return (f - 32) * 5 / 9; }
  // temperature difference (no offset)
  function dc2f(c) { return c * 9 / 5; }
  function df2c(f) { return f * 5 / 9; }
  // Convert a display value (current UNITS) → metric, by field kind.
  function toMetric(val, kind) { return val == null || isNaN(val) ? null : convertBetween(val, kind, UNITS, 'metric'); }
  // Convert a metric value → display (current UNITS).
  function toDisplay(val, kind) { return val == null || isNaN(val) ? null : convertBetween(val, kind, 'metric', UNITS); }
  // Convert a raw value between two unit systems: the one place the factors are applied. CONV holds display units per
  // metric unit, so metric → imperial multiplies and imperial → metric divides. Other kinds (conc, cond, mV) pass through.
  function convertBetween(val, kind, from, to) {
    if (val == null || isNaN(val) || from === to) return val;
    // route through metric
    var metric = (from === 'metric') ? val : (function () {
      switch (kind) {
        case 'flow': return val / CONV.flow; case 'vol': return val / CONV.vol;
        case 'tempAbs': return f2c(val); case 'tempDelta': return df2c(val);
        case 'corr': return val / CONV.corr; default: return val;
      }
    })();
    if (to === 'metric') return metric;
    switch (kind) {
      case 'flow': return metric * CONV.flow; case 'vol': return metric * CONV.vol;
      case 'tempAbs': return c2f(metric); case 'tempDelta': return dc2f(metric);
      case 'corr': return metric * CONV.corr; default: return metric;
    }
  }
  // Unit label for a kind under the current system.
  function U(kind) {
    var m = { flow: 'm³/h', vol: 'm³', tempAbs: '°C', tempDelta: '°C', corr: 'µm/y', conc: 'mg/L', cond: 'µS/cm', mV: 'mV', ppm: 'mg/L', Lday: 'L/day', h: 'h', pct: '%' };
    var i = { flow: 'gpm', vol: 'US gal', tempAbs: '°F', tempDelta: '°F', corr: 'mpy', conc: 'mg/L', cond: 'µS/cm', mV: 'mV', ppm: 'mg/L', Lday: 'L/day', h: 'h', pct: '%' };
    return (UNITS === 'imperial' ? i : m)[kind] || '';
  }

  /* ============================================================
     PURE CALC CORE — all metric. Every formula tagged with its Nalco eq no.
     ============================================================ */

  // A. WATER BALANCE (Nalco Ch.14). Input keys are metric; any may be null.
  function waterBalance(x, s) {
    s = s || S;
    var r = {};
    var R = num(x.R), V = num(x.V), L = num(x.L) || 0;
    // ΔT: prefer T1−T2 (14.7), else a directly supplied dT.
    var dT = (isN(x.T1) && isN(x.T2)) ? (x.T1 - x.T2) : num(x.dT);
    r.dT = dT;                                                        // 14.7  ΔT = T1 − T2
    r.approach = (isN(x.T2) && isN(x.wetbulb)) ? (x.T2 - x.wetbulb) : null; // approach = T2 − wet-bulb

    // Evaporation (14.8): E = f · R · ΔT · Cp / λ
    var E = (isN(R) && isN(dT)) ? s.f * R * dT * s.Cp / s.lambda : null;
    r.E = E;

    // Drift (14.18): D = driftPct% · R
    var D = isN(R) ? (s.driftPct / 100) * R : null;
    r.D = D;

    // What was measured. A reading that can't be right is an input conflict (r.conflicts), not a number to work from.
    var conflicts = r.conflicts = [];
    var MUm = num(x.MU_meas), BDm = num(x.BD_meas);
    if ([R, V, L, MUm, BDm].some(function (v) { return isN(v) && v < 0; })) conflicts.push('negative');
    if (isN(E) && E < 0) { conflicts.push('dt'); E = r.E = null; }
    if (isN(MUm) && MUm < 0) MUm = null;
    if (isN(BDm) && BDm < 0) BDm = null;
    var tracer = (isN(x.tracerM) && x.tracerM > 0 && isN(x.tracerR)) ? x.tracerR / x.tracerM : null;               // 14.9  CR = C_recirc / C_makeup
    if (isN(tracer) && tracer <= 1) { conflicts.push('tracer'); tracer = null; }
    if (isN(MUm) && isN(BDm) && BDm >= MUm) { conflicts.push('bd_over_mu'); MUm = BDm = null; }
    if (isN(MUm) && isN(E) && MUm < E) conflicts.push('mu_under_e');

    // Blowdown (TOTAL — already includes drift + leakage) and Makeup: the measured flows first, then one measured flow with
    // the cycles or the evaporation, and only without either the estimate from evaporation and cycles.
    var BD = null, MU = null;
    if (isN(MUm) && isN(BDm)) {
      BD = BDm; MU = MUm; r.bdEq = 'measured'; r.muEq = 'measured';
      // the two meters imply an evaporation MU − BD: outside what f = 0.5 to 1.0 gives, one of them (or R, ΔT) is wrong
      if (isN(E) && E > 0 && conflicts.indexOf('mu_under_e') < 0) { var fImplied = s.f * (MU - BD) / E; if (fImplied < 0.5 || fImplied > 1) conflicts.push('flows_vs_e'); }
    } else if (isN(MUm)) {
      MU = MUm; r.muEq = 'measured';
      if (conflicts.indexOf('mu_under_e') < 0) {
        if (isN(tracer)) { BD = MU / tracer; r.bdEq = '14.10'; }                                                   // 14.10 BD = MU / CR
        else if (isN(E)) { BD = MU - E; r.bdEq = '14.15'; }                                                       // 14.15 BD = MU − E
      }
    } else if (isN(BDm)) {
      BD = BDm; r.bdEq = 'measured';
      if (isN(tracer)) { MU = BD * tracer; r.muEq = '14.10'; }                                                     // 14.10 MU = BD · CR
      else if (isN(E)) { MU = BD + E; r.muEq = '14.11'; }                                                         // 14.11 MU = BD + E
    }
    var measured = isN(MUm) || isN(BDm);

    // Cycles of concentration. Prefer chemistry (14.9), else the flows in use (14.10), else target.
    var CR = null, crBasis = null, fromFlows = (measured && isN(MU) && isN(BD) && BD > 0) ? MU / BD : null;
    if (isN(tracer)) { CR = tracer; crBasis = 'chem'; }
    else if (isN(fromFlows)) { CR = fromFlows; crBasis = 'flows'; }                                                // 14.10 CR = MU / BD
    else if (isN(x.targetCR)) { CR = x.targetCR; crBasis = 'target'; if (CR <= 1) conflicts.push('target'); }
    r.CR = CR; r.crBasis = crBasis;
    if (isN(tracer) && isN(MUm) && isN(BDm) && Math.abs(fromFlows - tracer) > 0.25 * tracer) conflicts.push('flows_vs_tracer');

    if (!measured && conflicts.indexOf('bd_over_mu') < 0 && conflicts.indexOf('negative') < 0 && isN(E) && isN(CR) && CR > 1) {
      BD = E / (CR - 1); MU = E * CR / (CR - 1); r.bdEq = '14.17'; r.muEq = '14.13';                               // 14.17 / 14.13
    }
    r.BD = BD; r.MU = MU;
    // Measured away from the target: the total blowdown the target would need
    r.targetBD = (measured && isN(E) && isN(x.targetCR) && x.targetCR > 1) ? E / (x.targetCR - 1) : null;

    // Controlled blowdown the operator actually valves: BDc = BD − D − L   (14.14 rearranged)
    var BDc = (isN(BD)) ? BD - (D || 0) - L : null;
    // A measured total can't be less than its own drift and leakage (an estimated one can: then no controlled blowdown is needed)
    if (measured && isN(BDc) && BDc < 0) { conflicts.push('bd_under_losses'); BDc = null; }
    r.BDc = BDc;
    r.bdcWarn = (isN(BDc) && BDc <= 0 && !measured);
    // Conflicts that leave no flow to dose on (the others are shown with the flows)
    r.blocked = conflicts.some(function (c) { return c !== 'flows_vs_e' && c !== 'flows_vs_tracer' && c !== 'tracer'; });

    // Time per cycle (14.19) and Holding Time Index (14.20, uses TOTAL BD).
    r.t = (isN(V) && isN(R) && R > 0) ? V / R : null;                          // 14.19  t = V / R
    r.HTI = (isN(V) && isN(BD) && BD > 0) ? 0.693 * V / BD : null;             // 14.20  HTI = 0.693·V / BD

    // Percentages of R
    r.pctE = pctOf(E, R); r.pctBD = pctOf(BD, R); r.pctD = pctOf(D, R);
    r.R = R; r.V = V; r.L = L;
    // Guard: MU can never be below E (the makeup floor is the evaporation rate).
    r.muFloorOk = !(isN(MU) && isN(E)) || MU >= E - 1e-9;
    return r;
  }

  // B. ION-BALANCE DIAGNOSTIC (Nalco Ch.14, Table 14.3). species: {key,label,makeup,recirc}
  function ionBalance(species, s) {
    s = s || S;
    var rows = species.map(function (sp) {
      var cr = (isN(sp.makeup) && sp.makeup > 0 && isN(sp.recirc)) ? sp.recirc / sp.makeup : null;
      return { key: sp.key, label: sp.label, makeup: sp.makeup, recirc: sp.recirc, cr: cr };
    });
    var crs = rows.map(function (r) { return r.cr; }).filter(isN).sort(function (a, b) { return a - b; });
    var median = crs.length ? (crs.length % 2 ? crs[(crs.length - 1) / 2] : (crs[crs.length / 2 - 1] + crs[crs.length / 2]) / 2) : null;
    var byKey = {}; rows.forEach(function (r) { byKey[r.key] = r.cr; });
    var dev = s.ionDevPct / 100;
    // CaCO3 precipitation flag: BOTH Ca and alkalinity CR are >dev% below Mg CR.
    var caco3 = (isN(byKey.ca) && isN(byKey.malk) && isN(byKey.mg)) &&
      (byKey.ca < byKey.mg * (1 - dev)) && (byKey.malk < byKey.mg * (1 - dev));
    // Per-ion interpretation notes (a deviation is not always scale — check chemical feeds).
    var notes = [];
    if (isN(median)) rows.forEach(function (r) {
      if (!isN(r.cr)) return;
      var hi = r.cr > median * (1 + dev), lo = r.cr < median * (1 - dev);
      if (r.key === 'so4' && hi) notes.push('SO₄ cycles elevated → sulfuric-acid dosing, or SO₂ in the plant atmosphere.');
      if (r.key === 'malk' && lo) notes.push('Alkalinity cycles depressed → alkalinity destroyed by acid feed.');
      if (r.key === 'cl' && hi) notes.push('Chloride cycles elevated → chlorination.');
    });
    return { rows: rows, median: median, caco3: caco3, notes: notes };
  }

  // C. INDICES (Nalco Ch.15) — reuse the shared Langelier helper (do not fork).
  function indices(x) {
    if (!(isN(x.pH) && isN(x.tempC) && isN(x.tds) && isN(x.ca) && x.ca > 0 && isN(x.alk) && x.alk > 0 && x.tds > 0)) return null;
    var L = (typeof window.HG_langelier === 'function')
      ? window.HG_langelier(x.pH, x.tempC, x.tds, x.ca, x.alk)
      : langelierFallback(x.pH, x.tempC, x.tds, x.ca, x.alk);
    return { pHs: L.pHs, lsi: L.lsi, rsi: L.rsi };
  }
  // Defensive local copy of the exact standard Langelier pHs (only used if the shared
  // helper is somehow unavailable). Kept identical to the LSI/RSI Index tool.
  function langelierFallback(pH, tC, tds, ca, alk) {
    var A = (Math.log10(tds) - 1) / 10;
    var B = -13.12 * Math.log10(tC + 273.15) + 34.55;
    var C = Math.log10(ca) - 0.4;
    var D = Math.log10(alk);
    var pHs = (9.3 + A + B) - (C + D);      // 15.x standard Langelier pHs
    return { pHs: pHs, lsi: pH - pHs, rsi: 2 * pHs - pH };  // 15.3 / 15.4
  }

  // D. MAX CYCLES FROM A LIMITING SPECIES. limits: [{key,label,makeup,limit}]
  function maxCycles(limits) {
    var rows = limits.map(function (l) {
      var crMax = (isN(l.makeup) && l.makeup > 0 && isN(l.limit)) ? l.limit / l.makeup : null;
      return { key: l.key, label: l.label, crMax: crMax };
    }).filter(function (r) { return isN(r.crMax); });
    if (!rows.length) return null;
    var min = rows.reduce(function (a, b) { return b.crMax < a.crMax ? b : a; });
    return { rows: rows, practicalMax: min.crMax, limiting: min.label };
  }

  // E. CHEMICAL DOSING (standard relationship, NOT a Nalco Handbook equation). x.active is the fraction, 0–1 (the form takes %).
  function dosing(x) {
    if (!(isN(x.active) && x.active <= 1 && isN(x.dosePpm) && x.dosePpm >= 0)) return null;
    if (!(isN(x.dosePpm) && isN(x.controlFlow) && x.controlFlow > 0 && isN(x.active) && x.active > 0 && isN(x.sg) && x.sg > 0)) return null;
    var controlLday = x.controlFlow * 1000 * 24;                 // m³/h → L/day
    var Lday = (x.dosePpm * controlLday) / (1e6 * x.active * x.sg);
    return { Lday: Lday, mlMin: Lday * 1000 / 1440 };
  }

  // The form's dosing inputs: what is out of range (the strength is typed in %). Until v187 the field took a fraction, so 1 or
  // less is refused, not read as 1 % or under: 0.2 meant 20 % and 1 meant neat, and guessing wrong is a hundredfold dose.
  function dosingErrors(ppm, pct, sg) {
    var out = [];
    if (isN(ppm) && ppm < 0) out.push('Dose cannot be negative.');
    if (isN(pct)) {
      if (pct <= 0 || pct > 100) out.push('Active content must be a percentage above 1 and up to 100.');
      else if (pct <= 1) out.push('Type the active content as a percentage, not a fraction: 20 for 20 %, 100 for a neat product (' + pct + ' as a fraction is ' + Math.round(pct * 1e4) / 100 + ' %).');
    }
    if (isN(sg) && (sg < 0.5 || sg > 3.5)) out.push('Product SG must be between 0.5 and 3.5 (kg per litre, e.g. 1.2).');
    return out;
  }

  /* ---------- helpers ---------- */
  function isN(v) { return typeof v === 'number' && isFinite(v); }
  function num(v) { return isN(v) ? v : (v == null || v === '' || isNaN(+v) ? null : +v); }
  function pctOf(x, R) { return (isN(x) && isN(R) && R > 0) ? 100 * x / R : null; }

  /* ============================================================
     SELF-TESTS — assert on load; also runnable via window.HG_CT.selfTest()
     ============================================================ */
  function selfTest() {
    var out = [], ok = true;
    function approx(a, b, tolPct, name) {
      var pass = isN(a) && Math.abs(a - b) <= Math.abs(b) * tolPct / 100 + 1e-9;
      if (!pass) ok = false;
      out.push((pass ? 'PASS ' : 'FAIL ') + name + ' got ' + (isN(a) ? a.toFixed(3) : a) + ' exp ' + b);
    }
    // Test 1 — worked water balance
    var t1 = waterBalance({ R: 500, dT: 8, targetCR: 5, V: 300, L: 0 }, DEFAULTS);
    approx(t1.E, 6.19, 1, '14.8 E');
    approx(t1.BD, 1.55, 1, '14.17 BD');
    approx(t1.MU, 7.74, 1, '14.13/14.11 MU');
    approx(t1.D, 0.05, 1, '14.18 D');
    approx(t1.BDc, 1.50, 1, '14.14 BDc');
    approx(t1.t, 0.60, 1, '14.19 t');
    approx(t1.HTI, 134, 1, '14.20 HTI');
    // Test 2 — Nalco Table 14.3 (Corunna) ion balance
    var ib = ionBalance([
      { key: 'ca', label: 'Ca', makeup: 69, recirc: 420 }, { key: 'mg', label: 'Mg', makeup: 30, recirc: 180 },
      { key: 'na', label: 'Na', makeup: 7.7, recirc: 77 }, { key: 'cl', label: 'Cl', makeup: 13, recirc: 100 },
      { key: 'so4', label: 'SO₄', makeup: 19, recirc: 510 }, { key: 'malk', label: 'M-alk', makeup: 72, recirc: 27 },
      { key: 'cond', label: 'Cond', makeup: 240, recirc: 1400 }
    ], DEFAULTS);
    var crMap = {}; ib.rows.forEach(function (r) { crMap[r.key] = r.cr; });
    approx(crMap.ca, 6.1, 2, 'CR Ca'); approx(crMap.mg, 6.0, 2, 'CR Mg'); approx(crMap.na, 10, 2, 'CR Na');
    approx(crMap.cl, 7.7, 2, 'CR Cl'); approx(crMap.so4, 26.8, 2, 'CR SO4'); approx(crMap.malk, 0.375, 3, 'CR M-alk');
    approx(crMap.cond, 5.83, 2, 'CR Cond');
    if (ib.caco3) { ok = false; out.push('FAIL Corunna must NOT raise CaCO3-precip flag'); } else out.push('PASS Corunna no CaCO3 flag');
    // Test 3 — MU never below E for CR>1
    var mu3 = true; [1.2, 2, 5, 10, 50].forEach(function (cr) { var t = waterBalance({ R: 500, dT: 8, targetCR: cr }, DEFAULTS); if (t.MU < t.E - 1e-6) mu3 = false; });
    if (!mu3) ok = false; out.push((mu3 ? 'PASS ' : 'FAIL ') + 'MU ≥ E for all CR>1');
    // Test 4 — unit round-trip
    var rt = true;
    [['flow', 500], ['vol', 300], ['tempAbs', 30], ['tempDelta', 8], ['corr', 76]].forEach(function (p) {
      var back = convertBetween(convertBetween(p[1], p[0], 'metric', 'imperial'), p[0], 'imperial', 'metric');
      if (Math.abs(back - p[1]) > 1e-6) rt = false;
    });
    if (!rt) ok = false; out.push((rt ? 'PASS ' : 'FAIL ') + 'unit round-trip metric→imperial→metric');
    // Test 5 — absolute conversions, every direction (a round trip passes with a factor upside down)
    function is(cond, name) { if (!cond) ok = false; out.push((cond ? 'PASS ' : 'FAIL ') + name); }
    approx(convertBetween(3, 'corr', 'imperial', 'metric'), 76.2, 0.01, '3 mpy in µm/y');
    approx(convertBetween(76.2, 'corr', 'metric', 'imperial'), 3, 0.01, '76.2 µm/y in mpy');
    approx(convertBetween(1, 'flow', 'metric', 'imperial'), 4.4029, 0.01, '1 m³/h in gpm');
    approx(convertBetween(1, 'vol', 'metric', 'imperial'), 264.17, 0.01, '1 m³ in US gal');
    approx(convertBetween(30, 'tempAbs', 'metric', 'imperial'), 86, 0.01, '30 °C in °F');
    approx(convertBetween(10, 'tempDelta', 'metric', 'imperial'), 18, 0.01, '10 °C difference in °F');
    var keep = UNITS;
    try { UNITS = 'imperial'; approx(toMetric(3, 'corr'), 76.2, 0.01, 'typed 3 mpy read as µm/y'); approx(toDisplay(76.2, 'corr'), 3, 0.01, '76.2 µm/y shown in mpy'); }
    finally { UNITS = keep; }
    // Test 6 — measured flows are used; contradictions are conflicts, never a blowdown
    var base = { R: 500, dT: 8 }, wb6 = function (x) { return waterBalance(Object.assign({}, base, x), DEFAULTS); };
    var a6 = wb6({ targetCR: 5, BD_meas: 3 });
    approx(a6.BD, 3, 0.1, 'measured BD used'); approx(a6.MU, 9.19, 0.5, 'MU = measured BD + E'); approx(a6.CR, 3.06, 1, 'CR from the measured BD, not the target');
    var b6 = wb6({ MU_meas: 8, BD_meas: 2 });
    approx(b6.BD, 2, 0.1, 'both measured: BD'); approx(b6.MU, 8, 0.1, 'both measured: MU'); is(!b6.conflicts.length, 'both measured and consistent: no conflict');
    var c6 = wb6({ MU_meas: 5 });
    is(c6.BD === null && c6.blocked && c6.conflicts.indexOf('mu_under_e') >= 0, 'MU below E is a conflict, no blowdown');
    is(wb6({ MU_meas: 3, BD_meas: 4 }).conflicts.indexOf('bd_over_mu') >= 0, 'BD above MU is a conflict');
    is(wb6({ MU_meas: 20, BD_meas: 2 }).conflicts.indexOf('flows_vs_e') >= 0, 'MU − BD far from the evaporation is a conflict');
    // Test 7 — dosing: strength as a fraction in the core, as % in the form
    approx((dosing({ dosePpm: 100, controlFlow: 7.74, active: 0.2, sg: 1.2 }) || {}).Lday, 77.4, 0.1, 'product feed at 20 % active');
    // 100 ppm held in the tower water is fed on the total blowdown: a fifth of the same ppm on the make-up at 5 cycles
    approx((dosing({ dosePpm: 100, controlFlow: t1.BD, active: 0.2, sg: 1.2 }) || {}).Lday, 15.47, 0.5, 'tower-water basis feeds on the total blowdown');
    approx(t1.MU / t1.BD, 5, 0.5, 'make-up basis is the cycles factor stronger');
    is(dosing({ dosePpm: 100, controlFlow: 7.74, active: 20, sg: 1.2 }) === null, 'active above 1 refused by the core');
    is(dosingErrors(100, 0.2, 1.2).length === 1 && dosingErrors(100, 120, 1.2).length === 1 && !dosingErrors(100, 20, 1.2).length, 'active content: 0.2 and 120 refused, 20 accepted');
    out.forEach(function (l) { (l.indexOf('FAIL') === 0 ? console.error : console.log)('[CT self-test] ' + l); });
    console.log('[CT self-test] ' + (ok ? 'ALL PASS' : 'FAILURES ABOVE'));
    return { ok: ok, lines: out };
  }

  /* ============================================================
     RENDERING
     ============================================================ */
  var TRACERS = [['cond', 'Conductivity'], ['ca', 'Calcium'], ['mg', 'Magnesium'], ['cl', 'Chloride'], ['na', 'Sodium'], ['so4', 'Sulfate'], ['malk', 'M-alkalinity']];
  var ION_SPECIES = [['ca', 'Ca (as CaCO₃)'], ['mg', 'Mg (as CaCO₃)'], ['na', 'Na'], ['cl', 'Cl'], ['so4', 'SO₄'], ['malk', 'M-alkalinity'], ['cond', 'Conductivity']];

  function injectStyles() {
    if (document.getElementById('ct-styles')) return;
    var css = '' +
      '#ct_root{--ct-char:' + PAL.charcoal + ';--ct-teal:var(--accent-ink,' + PAL.teal + ');--ct-gold:' + PAL.gold + ';--ct-ok:' + PAL.ok + ';--ct-watch:' + PAL.watch + ';--ct-act:' + PAL.action + ';}' +
      'body.dark #ct_root{--ct-char:#e8ecef;--ct-ok:var(--ok-ink,#34D399);}' +   /* charcoal text → light in dark mode (fixes bare var(--ct-char) inline section titles) */
      '#ct_root .ct-lead{font-size:13px;color:#6b7684;margin:0 0 12px;}' +
      '#ct_root .ct-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;}' +
      '#ct_root .ct-seg{display:inline-flex;border:1.5px solid var(--ct-teal);border-radius:10px;overflow:hidden;}' +
      '#ct_root .ct-seg button{border:0;background:#fff;color:var(--ct-teal);font-weight:700;padding:9px 16px;font-size:14px;cursor:pointer;}' +
      '#ct_root .ct-seg button.on{background:var(--accent-ink,#1B77A0);color:var(--on-accent,#fff);}' +
      'body.dark #ct_root .ct-seg button{background:#243044;}' +
      'body.dark #ct_root .ct-seg button.on{background:var(--accent-ink,#1B77A0);color:var(--on-accent,#fff);}' +   /* keep active toggle teal in dark */
      'body.dark #ct_root details.ct-sec[data-accent="gold"]{border-left-color:var(--ct-gold);}' +   /* keep gold headline accent in dark */
      '#ct_root details.ct-sec{border:1px solid #e3e9ee;border-left:4px solid var(--ct-teal);border-radius:12px;margin-bottom:12px;background:#fff;overflow:hidden;}' +
      'body.dark #ct_root details.ct-sec{background:#1A222F;border-color:#2D3B4F;border-left-color:var(--ct-teal);}' +
      '#ct_root details.ct-sec[data-accent="gold"]{border-left-color:var(--ct-gold);}' +
      '#ct_root summary.ct-head{list-style:none;cursor:pointer;padding:14px 16px;font-weight:800;font-size:15px;color:var(--ct-char);display:flex;justify-content:space-between;align-items:center;}' +
      'body.dark #ct_root summary.ct-head{color:#e8ecef;}' +
      '#ct_root summary.ct-head::-webkit-details-marker{display:none;}' +
      '#ct_root summary.ct-head .ct-chev{color:var(--ct-teal);font-size:13px;font-weight:700;}' +
      '#ct_root .ct-body{padding:0 16px 16px;}' +
      '#ct_root .ct-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;}' +
      '#ct_root .ct-fg label{display:block;font-size:12px;font-weight:600;color:#5a6a76;margin-bottom:4px;}' +
      'body.dark #ct_root .ct-fg label{color:#9aa3aa;}' +
      '#ct_root .ct-fg input,#ct_root .ct-fg select{width:100%;padding:12px;font-size:16px;border:1px solid #d7dee4;border-radius:10px;background:#fff;color:var(--ct-char);}' +
      'body.dark #ct_root .ct-fg input,body.dark #ct_root .ct-fg select{background:#243044;border-color:#3A4A61;color:#e8ecef;}' +
      '#ct_root .ct-fg input:focus{outline:2px solid var(--ct-teal);border-color:var(--ct-teal);}' +
      '#ct_root .ct-res{margin-top:12px;border-top:1px dashed #dce3e9;padding-top:10px;}' +
      '#ct_root .ct-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #f0f3f6;}' +
      'body.dark #ct_root .ct-row{border-color:#2D3B4F;}' +
      '#ct_root .ct-row.dim{opacity:.45;}' +
      '#ct_root .ct-row .k{font-size:13px;color:var(--ct-char);}' +
      'body.dark #ct_root .ct-row .k{color:#c8cfd6;}' +
      '#ct_root .ct-row .v{font-weight:800;font-size:16px;white-space:nowrap;}' +
      '#ct_root .ct-badge{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px;vertical-align:middle;}' +
      '#ct_root .st-ok{color:var(--ct-ok);} #ct_root .st-ok .ct-badge{background:var(--ct-ok);}' +
      '#ct_root .st-watch{color:var(--ct-watch);} #ct_root .st-watch .ct-badge{background:var(--ct-watch);}' +
      '#ct_root .st-act{color:var(--ct-act);} #ct_root .st-act .ct-badge{background:var(--ct-act);}' +
      '#ct_root .ct-fx{margin:2px 0 8px;}' +
      '#ct_root .ct-fx summary{cursor:pointer;font-size:11px;color:var(--ct-teal);font-weight:700;}' +
      '#ct_root .ct-fx div{font-size:12px;color:#5a6a76;background:#f5f8fa;border-radius:8px;padding:8px 10px;margin-top:5px;line-height:1.5;}' +
      'body.dark #ct_root .ct-fx div{background:#0F172A;color:#b5c4cf;}' +
      '#ct_root .ct-fx code{font-family:ui-monospace,Menlo,Consolas,monospace;color:var(--ct-char);}' +
      'body.dark #ct_root .ct-fx code{color:#9fe6f0;}' +
      '#ct_root .ct-flag{border-radius:10px;padding:10px 12px;margin:8px 0;font-size:13px;line-height:1.5;}' +
      '#ct_root .ct-flag.red{background:rgba(192,57,43,.10);border:1px solid rgba(192,57,43,.4);color:#8e2419;}' +
      '#ct_root .ct-flag.amber{background:rgba(245,166,35,.12);border:1px solid rgba(245,166,35,.5);color:#8a5a00;}' +
      '#ct_root .ct-flag.info{background:rgba(58,174,219,.10);border:1px solid rgba(58,174,219,.4);color:#1f6f7a;}' +
      'body.dark #ct_root .ct-flag.info{color:#8fd3dd;} body.dark #ct_root .ct-flag.amber{color:#f0c674;} body.dark #ct_root .ct-flag.red{color:#f5b0a6;}' +
      '#ct_root .ct-chart{margin-top:10px;}' +
      '#ct_root .ct-bar{display:flex;align-items:center;gap:8px;margin:5px 0;font-size:12px;}' +
      '#ct_root .ct-bar .lab{width:96px;color:var(--ct-char);flex-shrink:0;}' +
      'body.dark #ct_root .ct-bar .lab{color:#c8cfd6;}' +
      '#ct_root .ct-bar .track{flex:1;height:16px;background:#eef2f5;border-radius:8px;position:relative;overflow:hidden;}' +
      'body.dark #ct_root .ct-bar .track{background:#243044;}' +
      '#ct_root .ct-bar .fill{height:100%;border-radius:8px;}' +
      '#ct_root .ct-bar .med{position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--ct-char);opacity:.6;}' +
      '#ct_root .ct-bar .val{width:64px;text-align:right;font-weight:700;flex-shrink:0;}' +
      '#ct_root .ct-actions{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 4px;}' +
      '#ct_root .ct-btn{border:0;border-radius:10px;padding:12px 16px;font-size:14px;font-weight:700;cursor:pointer;}' +
      '#ct_root .ct-btn.teal{background:var(--accent-ink,#1B77A0);color:var(--on-accent,#fff);} #ct_root .ct-btn.gold{background:var(--ct-gold);color:#2E3742;} #ct_root .ct-btn.ghost{background:#fff;color:var(--ct-char);border:1px solid #cdd6dd;}' +
      'body.dark #ct_root .ct-btn.ghost{background:#243044;color:#e8ecef;border-color:#3A4A61;}' +
      '#ct_root .ct-note{font-size:11.5px;color:#8a97a4;margin:6px 0 0;line-height:1.5;}';
    var st = document.createElement('style'); st.id = 'ct-styles'; st.textContent = css;
    document.head.appendChild(st);
  }

  // small input builder
  function fg(id, label, kind, ph, val) {
    var unit = kind ? (' (' + U(kind) + ')') : '';
    return '<div class="ct-fg"><label>' + esc(label) + unit + '</label>' +
      '<input type="number" inputmode="decimal" id="' + id + '" data-kind="' + (kind || 'plain') + '" step="any" placeholder="' + (ph || '') + '"' + (val != null ? ' value="' + val + '"' : '') + '></div>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function shell() {
    var h = '';
    h += '<h2 style="margin:0 0 2px;">Cooling Tower Field Calculator</h2>';
    h += '<p class="ct-lead">Enter whatever you have measured — every field is optional and results compute live. Water balance per Nalco Water Handbook (3rd ed.) Ch.14. Units convert consistently; nothing is ever mixed.</p>';
    h += '<div class="ct-toolbar"><div class="ct-seg"><button id="ct_um" class="' + (UNITS === 'metric' ? 'on' : '') + '" onclick="HG_CT.setUnits(\'metric\')">Metric</button><button id="ct_ui" class="' + (UNITS === 'imperial' ? 'on' : '') + '" onclick="HG_CT.setUnits(\'imperial\')">Imperial</button></div>' +
      '<button class="ct-btn ghost" onclick="HG_CT.toggle(\'ct_help\')">How to use</button>' +
      '<button class="ct-btn ghost" onclick="HG_CT.toggle(\'ct_settings\')">⚙ Settings</button></div>';

    // Help (hidden)
    h += '<div id="ct_help" style="display:none;">' + helpPanel() + '</div>';
    // Settings (hidden)
    h += '<div id="ct_settings" style="display:none;">' + settingsPanel() + '</div>';

    // B — ION BALANCE (headline, open)
    h += sec('ct_sec_ion', 'Ion-balance diagnostic — the headline check', true, 'gold',
      '<p class="ct-note">In a balanced system every ion cycles up by the same factor. Enter make-up and recirculating concentrations; deviations expose scale, acid feed or chlorination. (Nalco Table 14.3.)</p>' +
      '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:340px;">' +
      '<tr style="text-align:left;color:#6b7684;"><th style="padding:4px;">Species</th><th>Make-up</th><th>Recirc</th></tr>' +
      ION_SPECIES.map(function (sp) {
        return '<tr><td style="padding:4px;font-weight:600;">' + sp[1] + (sp[0] === 'cond' ? condUnitSelect() : '') + '</td>' +
          '<td><input type="number" inputmode="decimal" id="ct_ion_' + sp[0] + '_m" style="width:90px;padding:9px;font-size:15px;border:1px solid #d7dee4;border-radius:8px;"></td>' +
          '<td><input type="number" inputmode="decimal" id="ct_ion_' + sp[0] + '_r" style="width:90px;padding:9px;font-size:15px;border:1px solid #d7dee4;border-radius:8px;"></td></tr>';
      }).join('') + '</table></div>' +
      '<div id="ct_ion_out"></div>');

    // A — WATER BALANCE (open)
    h += sec('ct_sec_wb', 'Water balance (evaporation, blowdown, make-up, HTI)', true, 'teal',
      '<div class="ct-grid">' +
      fg('ct_R', 'Recirculation rate', 'flow', 'e.g. 500') +
      fg('ct_T1', 'Hot return T₁', 'tempAbs', 'e.g. 38') +
      fg('ct_T2', 'Cold basin T₂', 'tempAbs', 'e.g. 30') +
      fg('ct_wb', 'Wet-bulb', 'tempAbs', 'e.g. 24') +
      fg('ct_dT', 'ΔT (if T₁/T₂ unknown)', 'tempDelta', 'e.g. 8') +
      fg('ct_V', 'System volume', 'vol', 'e.g. 300') +
      fg('ct_targetCR', 'Target cycles (CR)', null, 'e.g. 5') +
      fg('ct_L', 'Leakage loss L', 'flow', '0') +
      fg('ct_MU', 'Measured make-up', 'flow', 'optional') +
      fg('ct_BD', 'Measured blowdown (total)', 'flow', 'optional') +
      '<div class="ct-fg"><label>CR tracer (chemistry, preferred)</label><select id="ct_tracerSel">' + TRACERS.map(function (t) { return '<option value="' + t[0] + '">' + t[1] + '</option>'; }).join('') + '</select></div>' +
      fg('ct_trM', 'Tracer in make-up', 'conc', 'e.g. 300') +
      fg('ct_trR', 'Tracer in recirc', 'conc', 'e.g. 1500') +
      '</div>' +
      '<div id="ct_wb_out" class="ct-res"></div>' +
      '<p class="ct-note">Evaporation (14.8) is a rule-of-thumb — error grows at low ambient temperature and at very low or high humidity. A value from a <b>measured</b> make-up or blowdown plus cycles is better.</p>');

    // C — INDICES
    h += sec('ct_sec_idx', 'Scaling / corrosion indices (LSI & RSI)', false, 'teal',
      '<div class="ct-grid">' +
      fg('ct_idx_ph', 'pH', null, 'e.g. 8.2') +
      fg('ct_idx_t', 'Temperature', 'tempAbs', 'e.g. 30') +
      fg('ct_idx_tds', 'TDS', 'conc', 'e.g. 1400') +
      fg('ct_idx_ca', 'Calcium (as CaCO₃)', 'conc', 'e.g. 420') +
      fg('ct_idx_alk', 'M-alkalinity (as CaCO₃)', 'conc', 'e.g. 120') +
      '</div><div id="ct_idx_out" class="ct-res"></div>' +
      '<div class="ct-flag amber">⚠ Simple indices are rules of thumb and should seldom be relied on for cooling systems. They ignore or severely limit temperature and ionic-strength effects, ignore scaling species other than CaCO₃, and ignore ion pairing. Treat as <b>directional only</b>; confirm against your water-treatment programme. <i>(Paraphrased from Nalco Ch.15.)</i></div>' +
      '<button class="ct-btn ghost" style="margin-top:4px;" onclick="if(typeof openWindow===\'function\')openWindow(\'waterindex\')">Open the LSI / RSI Index tool →</button>');

    // D — MAX CYCLES
    h += sec('ct_sec_max', 'Practical max cycles from a limiting species', false, 'teal',
      '<p class="ct-note">Enter each species\' make-up concentration and its recirc limit. Practical max CR = the smallest limit ÷ make-up.</p>' +
      '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:340px;">' +
      '<tr style="text-align:left;color:#6b7684;"><th style="padding:4px;">Species</th><th>Make-up</th><th>Recirc limit</th></tr>' +
      [['ca', 'Ca (as CaCO₃)'], ['mg', 'Mg (as CaCO₃)'], ['cl', 'Cl'], ['so4', 'SO₄'], ['sio2', 'Silica (SiO₂)'], ['cond', 'Conductivity']].map(function (sp) {
        return '<tr><td style="padding:4px;font-weight:600;">' + sp[1] + (sp[0] === 'cond' ? ' <span class="ct-cond-u" style="font-weight:400;">(' + COND_UNIT + ')</span>' : '') + '</td>' +
          '<td><input type="number" inputmode="decimal" id="ct_lim_' + sp[0] + '_m" style="width:90px;padding:9px;font-size:15px;border:1px solid #d7dee4;border-radius:8px;"></td>' +
          '<td><input type="number" inputmode="decimal" id="ct_lim_' + sp[0] + '_l" style="width:90px;padding:9px;font-size:15px;border:1px solid #d7dee4;border-radius:8px;"></td></tr>';
      }).join('') + '</table></div><div id="ct_max_out"></div>');

    // E — DOSING
    h += sec('ct_sec_dose', 'Chemical dosing', false, 'teal',
      '<div class="ct-grid">' +
      fg('ct_dose_ppm', 'Dose (ppm as active)', null, 'e.g. 100') +
      // The dose to hold in the tower water comes first: it is what a product's dose usually means, and fed on the make-up
      // the same ppm ends up about "cycles" times stronger in the tower.
      '<div class="ct-fg"><label>Dose basis</label><select id="ct_dose_stream"><option value="bd">In the tower water (fed on total blowdown)</option><option value="mu">On the make-up (concentrates × cycles)</option></select></div>' +
      fg('ct_dose_act', 'Product active content (%)', null, 'e.g. 20 (neat = 100)') +
      fg('ct_dose_sg', 'Product SG', null, 'e.g. 1.2') +
      '</div><div id="ct_dose_out" class="ct-res"></div>' +
      '<p class="ct-note">Standard proportional-feed relationship — <b>not</b> a Nalco Handbook equation. A long Holding Time Index means a slug dose persists far longer.</p>');

    // F — HEALTH
    h += sec('ct_sec_health', 'Corrosion, halogen & Legionella monitoring', false, 'teal',
      '<div class="ct-grid">' +
      fg('ct_cs', 'Carbon-steel coupon', 'corr', 'e.g. 40') +
      fg('ct_cu', 'Copper-alloy coupon', 'corr', 'e.g. 3') +
      fg('ct_dpdF', 'Free halogen (DPD, as Cl₂)', 'ppm', 'e.g. 0.8') +   // as the kit reads it, bromine too (no Br₂ conversion)
      fg('ct_dpdT', 'Total halogen (DPD, as Cl₂)', 'ppm', 'optional') +
      fg('ct_orp', 'ORP', 'mV', 'e.g. 650') +
      '<div class="ct-fg"><label>Drift eliminators</label><select id="ct_drifts"><option value="ok">Good condition</option><option value="bad">Damaged / fouled</option></select></div>' +
      '</div><div id="ct_health_out" class="ct-res"></div>');

    // Actions
    h += '<div class="ct-actions">' +
      '<button class="ct-btn teal save-calc-btn" style="background:var(--ct-teal);" onclick="saveCalculation(\'coolingtower\', this)">💾 Save reading</button>' +
      '<button class="ct-btn gold" onclick="HG_CT.copyText(this)">📋 Copy as text</button>' +
      '<button class="ct-btn ghost" onclick="HG_CT.prefillServiceReport()">📝 To service report</button>' +
      '<button class="ct-btn ghost pdf-calc-btn" onclick="exportPdf(\'coolingtower\')">📄 PDF</button>' +
      '</div>';
    return h;
  }

  function sec(id, title, open, accent, body) {
    return '<details class="ct-sec" id="' + id + '" data-accent="' + accent + '"' + (open ? ' open' : '') + '>' +
      '<summary class="ct-head">' + esc(title) + '<span class="ct-chev">▾</span></summary>' +
      '<div class="ct-body">' + body + '</div></details>';
  }

  function settingsPanel() {
    var f = [
      ['f', 'Evaporation factor f (0.5–1.0)'], ['driftPct', 'Drift (% of R)'], ['Cp', 'Cp kJ/(kg·°C)'], ['lambda', 'λ latent heat kJ/kg'],
      ['approachLo', 'Approach min °C'], ['approachHi', 'Approach max °C'],
      ['csAmber', 'Carbon steel amber µm/y'], ['csRed', 'Carbon steel red µm/y'], ['cuAmber', 'Copper amber µm/y'], ['cuRed', 'Copper red µm/y'],
      ['ionDevPct', 'Ion deviation flag %'], ['halogenTarget', 'Halogen target mg/L'], ['orpTarget', 'ORP target mV']
    ];
    return '<div class="ct-sec" style="border-left-color:var(--ct-gold);padding:14px 16px;"><div style="font-weight:800;color:var(--ct-char);margin-bottom:8px;">Coefficients & thresholds</div>' +
      '<div class="ct-grid">' + f.map(function (x) {
        return '<div class="ct-fg"><label>' + x[1] + '</label><input type="number" inputmode="decimal" id="ct_set_' + x[0] + '" step="any" value="' + S[x[0]] + '"></div>';
      }).join('') + '</div>' +
      '<div class="ct-actions"><button class="ct-btn teal" style="background:var(--ct-teal);" onclick="HG_CT.applySettings()">Save settings</button><button class="ct-btn ghost" onclick="HG_CT.resetSettings()">Reset defaults</button></div>' +
      '<p class="ct-note">Drift: modern eliminators ≈0.0005%; older 0.005–0.02% — prefer the tower spec. Corrosion targets: Nalco Ch.16 (carbon steel &lt;3 mpy/76 µm·y⁻¹; copper &lt;0.2 mpy/5 µm·y⁻¹).</p></div>';
  }

  function helpPanel() {
    return '<div class="ct-sec" style="border-left-color:var(--ct-gold);padding:14px 16px;">' +
      '<div style="font-weight:800;color:var(--ct-char);margin-bottom:6px;">Using this on site</div>' +
      '<ol style="margin:0;padding-left:18px;font-size:13px;line-height:1.7;color:#5a6a76;">' +
      '<li><b>Start with the ion balance.</b> Enter make-up and tower concentrations for whatever the lab gave you. Equal cycles = balanced. A red flag = probable CaCO₃ scaling.</li>' +
      '<li><b>Water balance:</b> enter recirculation, temperatures (or ΔT) and target cycles. Prefer a <b>measured</b> make-up/blowdown or a chemistry tracer over the evaporation rule-of-thumb.</li>' +
      '<li>Every result has a <b>Show formula</b> link with its Nalco equation number and the constants used.</li>' +
      '<li>Colours: <span style="color:' + PAL.ok + ';font-weight:700;">green</span> OK · <span style="color:' + PAL.watch + ';font-weight:700;">amber</span> watch · <span style="color:' + PAL.action + ';font-weight:700;">red</span> action.</li>' +
      '<li><b>Save reading</b> stores it on this device (works offline); <b>Copy as text</b> gives a summary to paste into WhatsApp or email.</li>' +
      '<li>Adjust coefficients under <b>⚙ Settings</b> — they persist on this device.</li>' +
      '</ol><p class="ct-note">This tool flags risk; it does not certify safety. Confirm against your water-treatment programme.</p></div>';
  }

  /* ---------- live compute + render ---------- */
  function readF(id, kind) { var el = document.getElementById(id); if (!el) return null; var v = el.value; if (v === '' || v == null) return null; var n = +v; return isN(n) ? toMetric(n, kind || (el.getAttribute('data-kind'))) : null; }
  function dsp(metricVal, kind, dp) { var v = toDisplay(metricVal, kind); return isN(v) ? v.toFixed(dp == null ? 2 : dp) : '—'; }

  var LAST = { summary: '', inputs: [], results: [] };

  function recompute() {
    if (!document.getElementById('ct_root')) return;
    S = loadSettings();
    var summaryParts = [], inputsRec = [], resultsRec = [];

    /* ---- B ion balance ---- */
    var species = ION_SPECIES.map(function (sp) {
      return { key: sp[0], label: sp[1], makeup: readF('ct_ion_' + sp[0] + '_m', 'conc'), recirc: readF('ct_ion_' + sp[0] + '_r', 'conc') };
    });
    var ib = ionBalance(species, S);
    var ionOut = '';
    var haveIon = ib.rows.some(function (r) { return isN(r.cr); });
    if (haveIon) {
      if (ib.caco3) ionOut += '<div class="ct-flag red">🔴 CaCO₃ is probably precipitating in the system — calcium and alkalinity are both cycling well below magnesium.</div>';
      ib.notes.forEach(function (n) { ionOut += '<div class="ct-flag amber">⚠ ' + esc(n) + '</div>'; });
      ionOut += '<div class="ct-chart">';
      var maxCr = Math.max.apply(null, ib.rows.map(function (r) { return isN(r.cr) ? r.cr : 0; }).concat([ib.median || 1]));
      ib.rows.forEach(function (r) {
        if (!isN(r.cr)) return;
        var dev = ib.median ? Math.abs(r.cr - ib.median) / ib.median : 0;
        var col = dev > S.ionDevPct / 100 ? (r.cr < ib.median ? PAL.action : PAL.gold) : PAL.teal;
        var w = Math.max(3, Math.round(r.cr / maxCr * 100));
        var medLeft = ib.median ? Math.round(ib.median / maxCr * 100) : 0;
        ionOut += '<div class="ct-bar"><span class="lab">' + r.label + '</span><span class="track"><span class="fill" style="width:' + w + '%;background:' + col + ';"></span><span class="med" style="left:' + medLeft + '%;"></span></span><span class="val">' + r.cr.toFixed(1) + '×</span></div>';
        resultsRec.push({ label: 'CR ' + r.label.replace(/<[^>]+>/g, ''), value: r.cr.toFixed(2) + '×' });
      });
      ionOut += '</div><p class="ct-note">Vertical mark = median CR (' + (ib.median ? ib.median.toFixed(1) : '—') + '×). Amber = above median, red = below — a deviation is not always scale, check chemical feeds.</p>';
      summaryParts.push('Ion CR median ' + (ib.median ? ib.median.toFixed(1) : '—') + '×' + (ib.caco3 ? ' ⚠CaCO₃ risk' : ''));
    } else { ionOut = '<p class="ct-note">Enter make-up and recirc concentrations above to compute cycles per species.</p>'; }
    setHtml('ct_ion_out', ionOut);

    /* ---- A water balance ---- */
    var trSel = (document.getElementById('ct_tracerSel') || {}).value;
    // the tracer fields' unit: the conductivity unit picked in the ion-balance table when Conductivity is the tracer, else mg/L
    ['ct_trM', 'ct_trR'].forEach(function (id, i) { var el = document.getElementById(id), lab = el && el.previousElementSibling; if (lab) lab.textContent = (i ? 'Tracer in recirc' : 'Tracer in make-up') + ' (' + (trSel === 'cond' ? COND_UNIT : U('conc')) + ')'; });
    var wbIn = {
      R: readF('ct_R', 'flow'), T1: readF('ct_T1', 'tempAbs'), T2: readF('ct_T2', 'tempAbs'), wetbulb: readF('ct_wb', 'tempAbs'),
      dT: readF('ct_dT', 'tempDelta'), V: readF('ct_V', 'vol'), targetCR: readF('ct_targetCR'), L: readF('ct_L', 'flow'),
      MU_meas: readF('ct_MU', 'flow'), BD_meas: readF('ct_BD', 'flow'), tracerM: readF('ct_trM', 'conc'), tracerR: readF('ct_trR', 'conc')
    };
    var wb = waterBalance(wbIn, S);
    var wbOut = '';
    wb.conflicts.forEach(function (c) { wbOut += '<div class="ct-flag red">🔴 <b>Input conflict:</b> ' + conflictText(c, wb, wbIn) + '</div>'; });
    var flowSt = wb.conflicts.length ? 'watch' : 'ok';   // no green on figures that contradict each other
    wbOut += row('Range ΔT', wb.dT, 'tempDelta', 1, statusApproach(null), fx('ΔT = T₁ − T₂', '14.7', 'T₁, T₂ in ' + U('tempAbs')));
    var apSt = 'none', apNote = '', apTxt = function (c) { return String(Math.round(toDisplay(c, 'tempDelta') * 10) / 10); };   // (the settings are in °C)
    if (isN(wb.approach)) { apSt = (wb.approach > S.approachHi ? 'act' : (wb.approach < S.approachLo ? 'watch' : 'ok')); if (wb.approach > S.approachHi) apNote = ' — tower underperforming'; }
    wbOut += row('Approach' + (apNote ? '<span class="ct-note" style="display:inline;"> ' + apNote + '</span>' : ''), wb.approach, 'tempDelta', 1, apSt, fx('approach = T₂ − wet-bulb', 'Ch.14', 'design ' + apTxt(S.approachLo) + '–' + apTxt(S.approachHi) + ' ' + U('tempDelta') + '; >' + apTxt(S.approachHi) + ' ⇒ underperforming'));
    wbOut += row('Cycles of concentration' + (wb.crBasis ? ' <span class="ct-note" style="display:inline;">(' + ({ chem: 'chemistry', flows: 'MU/BD', target: 'target' }[wb.crBasis]) + ')</span>' : ''), wb.CR, null, 2, wb.CR ? (wb.CR <= 1 ? 'act' : flowSt) : 'none', fx('CR = C_recirc / C_makeup (preferred)', '14.9', 'or CR = MU/BD (14.10)'));
    wbOut += row('Evaporation E', wb.E, 'flow', 2, wb.E ? 'ok' : 'none', fx('E = f · R · ΔT · Cp / λ', '14.8', 'f=' + S.f + ', Cp=' + S.Cp + ' kJ/(kg·°C), λ=' + S.lambda + ' kJ/kg · metric check E≈R·ΔT·0.001547 at f=0.85'), wb.pctE);
    wbOut += row('Drift D', wb.D, 'flow', 3, wb.D ? 'ok' : 'none', fx('D = ' + S.driftPct + '% · R', '14.18', 'modern eliminators ≈0.0005%; older 0.005–0.02%'), wb.pctD);
    wbOut += row('Blowdown BD (total)', wb.BD, 'flow', 2, wb.BD ? flowSt : 'none', fx('BD ' + ({ '14.17': '= E / (CR − 1)', '14.15': '= MU (measured) − E', '14.10': '= MU (measured) / CR', measured: '(measured)' }[wb.bdEq] || '= MU − E'), wb.bdEq || '14.14', 'TOTAL loss — already includes drift + leakage'), wb.pctBD);
    var bdcSt = wb.bdcWarn ? 'act' : (isN(wb.BDc) ? flowSt : 'none');
    wbOut += row('Controlled blowdown BDc', wb.BDc, 'flow', 2, bdcSt, fx('BDc = BD − D − L', '14.14', 'the valve loss the operator actually sets'));
    if (wb.bdcWarn) wbOut += '<div class="ct-flag amber">⚠ Drift + leakage alone exceed the required loss — no controlled blowdown needed; actual cycles will settle above target.</div>';
    wbOut += row('Make-up MU', wb.MU, 'flow', 2, wb.MU ? flowSt : 'none', fx('MU ' + ({ '14.11': '= BD (measured) + E', '14.10': '= BD (measured) · CR', measured: '(measured)' }[wb.muEq] || '= E · CR / (CR − 1)'), wb.muEq || '14.13', 'MU = BD + E (14.11) = E·CR/(CR − 1) (14.13). Floor: MU can never be below E.'));
    if (isN(wb.targetBD) && !wb.blocked && isN(wbIn.targetCR)) wbOut += '<div class="ct-flag info">Target ' + wbIn.targetCR + ' cycles needs a total blowdown of about <b>' + dsp(wb.targetBD, 'flow', 2) + ' ' + U('flow') + '</b> (E / (CR − 1), estimated evaporation). The figures above are for the flows you measured.</div>';
    if (!wb.muFloorOk && !wb.conflicts.length) wbOut += '<div class="ct-flag red">🔴 Internal check failed: MU computed below E.</div>';
    wbOut += row('Time per cycle t', wb.t, 'h', 2, wb.t ? 'ok' : 'none', fx('t = V / R', '14.19', ''));
    wbOut += row('Holding Time Index', wb.HTI, 'h', 0, wb.HTI ? 'ok' : 'none', fx('HTI = 0.693 · V / BD', '14.20', 'half-life of an added chemical; uses TOTAL BD'));
    if (isN(wb.L) && wb.L > 0 && isN(wb.MU) && wb.L > 0.3 * wb.MU) wbOut += '<div class="ct-flag amber">⚠ Heavy leakage/once-through use can hold a system below CR 1.2–1.5, blocking economical chemical treatment.</div>';
    wbOut += '<div class="ct-flag info">💡 Make-up falls steeply as cycles rise from 1 to ~6, then only marginally above 6. The floor on make-up is the evaporation rate — MU can never be less than E.</div>';
    setHtml('ct_wb_out', wbOut);
    if (isN(wb.MU)) summaryParts.unshift('CR ' + (isN(wb.CR) ? wb.CR.toFixed(1) : '—') + ' · MU ' + dsp(wb.MU, 'flow', 2) + ' ' + U('flow') + ' · BD ' + dsp(wb.BD, 'flow', 2));
    if (isN(wb.MU)) resultsRec.push({ label: 'Make-up', value: dsp(wb.MU, 'flow', 2) + ' ' + U('flow') });
    if (isN(wb.BD)) resultsRec.push({ label: 'Blowdown (total)', value: dsp(wb.BD, 'flow', 2) + ' ' + U('flow') });
    if (wb.conflicts.length) { resultsRec.push({ label: 'Input conflict', value: wb.conflicts.map(function (c) { return conflictText(c, wb, wbIn); }).join(' ') }); summaryParts.unshift('⚠ Input conflict in the water balance'); }
    if (isN(wb.HTI)) resultsRec.push({ label: 'HTI', value: wb.HTI.toFixed(0) + ' h' });

    /* ---- C indices ---- */
    var idx = indices({ pH: readF('ct_idx_ph'), tempC: readF('ct_idx_t', 'tempAbs'), tds: readF('ct_idx_tds', 'conc'), ca: readF('ct_idx_ca', 'conc'), alk: readF('ct_idx_alk', 'conc') });
    var idxOut = '';
    if (idx) {
      idxOut += row('Saturation pH (pHs)', idx.pHs, null, 2, 'none', fx('pHs = (9.3 + A + B) − (C + D)', 'std Langelier (NOT from Nalco)', 'A=(log₁₀TDS−1)/10, B=−13.12·log₁₀T(K)+34.55, C=log₁₀Ca−0.4, D=log₁₀alk'));
      // A negative LSI is corrosive, not fine: only the balanced band is green (the same bands as the Water index tool).
      idxOut += row('LSI', idx.lsi, null, 2, Math.abs(idx.lsi) < 0.5 ? 'ok' : 'watch', fx('LSI = pH − pHs', '15.3', 'LSI ≥ +0.5 scale-forming; −0.5 to +0.5 balanced; ≤ −0.5 corrosive'));
      idxOut += row('RSI', idx.rsi, null, 2, idx.rsi > 6 ? 'act' : 'watch', fx('RSI = 2·pHs − pH', '15.4', 'RSI>6.0 corrosive; <6.0 scaling'));
      resultsRec.push({ label: 'LSI', value: idx.lsi.toFixed(2) }, { label: 'RSI', value: idx.rsi.toFixed(2) });
      summaryParts.push('LSI ' + idx.lsi.toFixed(2) + ' / RSI ' + idx.rsi.toFixed(2));
    } else idxOut = '<p class="ct-note">Enter pH, temperature, TDS, calcium and alkalinity to compute LSI/RSI.</p>';
    setHtml('ct_idx_out', idxOut);

    /* ---- D max cycles ---- */
    var limits = [['ca', 'Ca'], ['mg', 'Mg'], ['cl', 'Cl'], ['so4', 'SO₄'], ['sio2', 'Silica'], ['cond', 'Conductivity']].map(function (sp) {
      return { key: sp[0], label: sp[1], makeup: readF('ct_lim_' + sp[0] + '_m', 'conc'), limit: readF('ct_lim_' + sp[0] + '_l', 'conc') };
    });
    var mc = maxCycles(limits);
    var maxOut = '';
    if (mc) {
      mc.rows.forEach(function (r) { maxOut += row('Max CR — ' + r.label, r.crMax, null, 1, r.crMax === mc.practicalMax ? 'act' : 'ok', ''); });
      maxOut += '<div class="ct-flag info">Practical max CR = <b>' + mc.practicalMax.toFixed(1) + '×</b>, limited by <b>' + esc(mc.limiting) + '</b>. Each conservative species concentrates as C_recirc = C_makeup × CR.</div>';
      resultsRec.push({ label: 'Practical max CR', value: mc.practicalMax.toFixed(1) + '× (' + mc.limiting + ')' });
      summaryParts.push('Max CR ' + mc.practicalMax.toFixed(1) + '× (' + mc.limiting + ')');
    } else maxOut = '<p class="ct-note">Enter a make-up concentration and a recirc limit for at least one species.</p>';
    setHtml('ct_max_out', maxOut);

    /* ---- E dosing ---- */
    // The product leaves the tower only with the water it loses as liquid: the total blowdown (drift and leakage included),
    // which is the make-up ÷ cycles. So the feed that holds a concentration in the tower water is that concentration on
    // the total blowdown; the same ppm fed on the make-up concentrates to about ppm × cycles.
    var onMU = (document.getElementById('ct_dose_stream') || {}).value === 'mu';
    var ctrl = onMU ? wb.MU : wb.BD;
    var dosePpm = readF('ct_dose_ppm'), actPct = readF('ct_dose_act'), doseSg = readF('ct_dose_sg');
    var doseErr = dosingErrors(dosePpm, actPct, doseSg);
    if (!doseErr.length && wb.blocked && isN(dosePpm)) doseErr.push('Sort out the input conflict in the water balance first: the dose depends on that flow.');
    var dose = doseErr.length ? null : dosing({ dosePpm: dosePpm, controlFlow: ctrl, active: isN(actPct) ? actPct / 100 : null, sg: doseSg });
    var doseOut = '';
    if (doseErr.length) {
      doseOut = doseErr.map(function (m) { return '<div class="ct-flag red">🔴 ' + esc(m) + '</div>'; }).join('');
    } else if (dose) {
      var ppmTxt = String(Math.round(dosePpm * 100) / 100), basisTxt = onMU ? 'on the make-up' : 'in the tower water';
      var flowTxt = (onMU ? 'make-up ' : 'total blowdown ') + dsp(ctrl, 'flow', 2) + ' ' + U('flow');
      doseOut += row('Product feed <span class="ct-note" style="display:inline;">(' + ppmTxt + ' ppm ' + basisTxt + ')</span>', dose.Lday, 'Lday', 2, 'ok', fx('L/day = dose_ppm × flow_L/day / (1e6 × active × SG), active = % ÷ 100', 'standard feed (not Nalco)', 'flow = ' + flowTxt));
      doseOut += row('Product feed', dose.mlMin, null, 1, 'ok', '') .replace('</span></div>', ' mL/min</span></div>');
      doseOut += '<div class="ct-flag info">' + (onMU
        ? 'Fed on the make-up, ' + flowTxt.replace('make-up ', '') + '. The product concentrates with the water' + (isN(wb.CR) && wb.CR > 1 ? ': at ' + wb.CR.toFixed(1) + ' cycles the tower water holds about <b>' + String(Math.round(dosePpm * wb.CR * 10) / 10) + ' ppm</b>' : '') + '. If the dose is the one to hold in the tower water, change the basis.'
        : 'Fed on the total blowdown, ' + flowTxt.replace('total blowdown ', '') + ' (make-up ÷ cycles): it holds ' + ppmTxt + ' ppm in the tower water.') + '</div>';
      doseOut += '<div class="ct-flag info">HTI beside this: ' + (isN(wb.HTI) ? '<b>' + wb.HTI.toFixed(0) + ' h</b> — a long holding time means a slug dose persists far longer.' : 'enter system volume + blowdown for the holding time.') + '</div>';
      resultsRec.push({ label: 'Product feed', value: dose.Lday.toFixed(2) + ' L/day (' + ppmTxt + ' ppm ' + basisTxt + ')' });
    } else doseOut = '<p class="ct-note">Enter dose (ppm), product active content (%) and SG. Needs the total blowdown (or, on the make-up basis, the make-up flow) from the water balance.</p>';
    setHtml('ct_dose_out', doseOut);

    /* ---- F health ---- */
    var cs = readF('ct_cs', 'corr'), cu = readF('ct_cu', 'corr'), dpdF = readF('ct_dpdF'), orp = readF('ct_orp');
    var drifts = (document.getElementById('ct_drifts') || {}).value;
    var hOut = '';
    hOut += row('Carbon-steel corrosion', cs, 'corr', 1, isN(cs) ? (cs > S.csRed ? 'act' : cs > S.csAmber ? 'watch' : 'ok') : 'none', fx('acceptable < 76 µm/y (3 mpy)', 'Ch.16', 'amber ' + S.csAmber + '–' + S.csRed + ', red >' + S.csRed + ' µm/y'));
    hOut += row('Copper-alloy corrosion', cu, 'corr', 2, isN(cu) ? (cu > S.cuRed ? 'act' : cu > S.cuAmber ? 'watch' : 'ok') : 'none', fx('acceptable < 5 µm/y (0.2 mpy)', 'Ch.16', 'amber ' + S.cuAmber + '–' + S.cuRed + ', red >' + S.cuRed + ' µm/y'));
    hOut += row('Free halogen (DPD, as Cl₂)', dpdF, 'ppm', 2, isN(dpdF) ? (dpdF >= S.halogenTarget ? 'ok' : 'watch') : 'none', fx('target ≥ ' + S.halogenTarget + ' mg/L', 'operator target', 'DPD working range to 5 mg/L'));
    hOut += row('ORP', orp, 'mV', 0, isN(orp) ? (orp >= S.orpTarget ? 'ok' : 'watch') : 'none', fx('target ≥ ' + S.orpTarget + ' mV', 'operator target', 'convenient oxidant-control measure'));
    if (isN(orp)) hOut += '<div class="ct-flag amber">⚠ ORP readings are affected by temperature and pH, and ORP does <b>not</b> work for stabilised halogens.</div>';
    if (drifts === 'bad') hOut += '<div class="ct-flag amber">⚠ Damaged drift eliminators: drift (not evaporated vapour) is the aerosol that can carry <i>Legionella</i> — repair is a direct health control.</div>';
    hOut += '<div class="ct-flag info">This tool flags risk; it does not certify safety. <i>Legionella</i> control depends on drift-eliminator condition, biocide programme and regular sampling.</div>';
    setHtml('ct_health_out', hOut);

    /* ---- what was entered, as the form shows it, for the saved record and the PDF (a field only when it has a value) ---- */
    var typed = function (id) { var el = document.getElementById(id); return el && el.value != null ? String(el.value).trim() : ''; };
    var put = function (label, id, unit) { var v = typed(id); if (v !== '') inputsRec.push({ label: label, value: v + (unit ? ' ' + unit : '') }); };
    var pair = function (label, a, b, unit) { var x = typed(a), y = typed(b); if (x !== '' || y !== '') inputsRec.push({ label: label, value: (x || '—') + ' / ' + (y || '—') + (unit ? ' ' + unit : '') }); };
    ION_SPECIES.forEach(function (sp) { pair(sp[1] + ': make-up / recirc', 'ct_ion_' + sp[0] + '_m', 'ct_ion_' + sp[0] + '_r', sp[0] === 'cond' ? COND_UNIT : U('conc')); });
    put('Recirculation rate', 'ct_R', U('flow')); put('Hot return T₁', 'ct_T1', U('tempAbs')); put('Cold basin T₂', 'ct_T2', U('tempAbs'));
    put('Wet-bulb', 'ct_wb', U('tempAbs')); put('ΔT', 'ct_dT', U('tempDelta')); put('System volume', 'ct_V', U('vol'));
    put('Target cycles (CR)', 'ct_targetCR', ''); put('Leakage loss L', 'ct_L', U('flow'));
    put('Measured make-up', 'ct_MU', U('flow')); put('Measured blowdown (total)', 'ct_BD', U('flow'));
    pair('Tracer (' + ((TRACERS.filter(function (t) { return t[0] === trSel; })[0] || [, 'conductivity'])[1]) + '): make-up / recirc', 'ct_trM', 'ct_trR', trSel === 'cond' ? COND_UNIT : U('conc'));
    put('pH', 'ct_idx_ph', ''); put('Temperature', 'ct_idx_t', U('tempAbs')); put('TDS', 'ct_idx_tds', U('conc'));
    put('Calcium (as CaCO₃)', 'ct_idx_ca', U('conc')); put('M-alkalinity (as CaCO₃)', 'ct_idx_alk', U('conc'));
    [['ca', 'Ca (as CaCO₃)'], ['mg', 'Mg (as CaCO₃)'], ['cl', 'Cl'], ['so4', 'SO₄'], ['sio2', 'Silica (SiO₂)'], ['cond', 'Conductivity']].forEach(function (sp) {
      pair(sp[1] + ': make-up / recirc limit', 'ct_lim_' + sp[0] + '_m', 'ct_lim_' + sp[0] + '_l', sp[0] === 'cond' ? COND_UNIT : U('conc'));
    });
    if (typed('ct_dose_ppm') !== '') { put('Dose (ppm as active)', 'ct_dose_ppm', ''); inputsRec.push({ label: 'Dose basis', value: onMU ? 'On the make-up' : 'In the tower water (fed on total blowdown)' }); }
    put('Product active content', 'ct_dose_act', '%'); put('Product SG', 'ct_dose_sg', '');
    put('Carbon-steel coupon', 'ct_cs', U('corr')); put('Copper-alloy coupon', 'ct_cu', U('corr'));
    put('Free halogen (DPD, as Cl₂)', 'ct_dpdF', 'mg/L'); put('Total halogen (DPD, as Cl₂)', 'ct_dpdT', 'mg/L'); put('ORP', 'ct_orp', 'mV');
    if (drifts === 'bad') inputsRec.push({ label: 'Drift eliminators', value: 'Damaged / fouled' });

    LAST = { summary: summaryParts.join('  ·  ') || 'No inputs yet', inputs: inputsRec, results: resultsRec };
  }

  // What each water-balance conflict says (values in the units shown)
  function conflictText(c, wb, x) {
    var f = function (v) { return dsp(v, 'flow', 2) + ' ' + U('flow'); };
    switch (c) {
      case 'negative': return 'a flow or volume is negative.';
      case 'dt': return 'ΔT is negative: the hot return must be warmer than the cold basin.';
      case 'tracer': return 'the tracer in the recirculating water is not higher than in the make-up, so it gives no cycles. Check the two values.';
      case 'bd_over_mu': return 'measured blowdown (' + f(x.BD_meas) + ') is not less than measured make-up (' + f(x.MU_meas) + '). Check both meters.';
      case 'mu_under_e': return 'measured make-up (' + f(x.MU_meas) + ') is less than the estimated evaporation (' + f(wb.E) + '), so blowdown would be negative. Check the make-up meter, recirculation rate and ΔT.';
      case 'flows_vs_e': return 'measured make-up less blowdown is ' + f(x.MU_meas - x.BD_meas) + ', but the estimated evaporation is ' + f(wb.E) + '. Check the meters, recirculation rate and ΔT, and look for a loss that is not metered.';
      case 'flows_vs_tracer': return 'the measured flows give ' + (x.MU_meas / x.BD_meas).toFixed(1) + ' cycles and the tracer ' + (x.tracerR / x.tracerM).toFixed(1) + '. Check the meters and the tracer.';
      case 'bd_under_losses': return 'blowdown (' + f(wb.BD) + ') is less than drift plus leakage. It must be the total loss, drift and leakage included.';
      case 'target': return 'target cycles must be above 1.';
      default: return 'check the water-balance inputs.';
    }
  }

  // Build a result row: label, metric value, unit-kind, decimals, status, formula HTML, optional %ofR.
  function row(label, metricVal, kind, dp, status, formulaHtml, pct) {
    var has = isN(metricVal);
    var disp = has ? (kind ? dsp(metricVal, kind, dp) : metricVal.toFixed(dp)) : '—';
    var unit = kind ? (' ' + U(kind)) : '';
    var st = 'st-' + ({ ok: 'ok', watch: 'watch', act: 'act', none: 'none' }[status] || 'none');
    var pctTxt = (isN(pct)) ? ' <span class="ct-note" style="display:inline;">(' + pct.toFixed(1) + '% of R)</span>' : '';
    return '<div class="ct-row ' + (has ? '' : 'dim') + '">' +
      '<span class="k">' + label + (formulaHtml ? formulaHtml : '') + '</span>' +
      '<span class="v ' + (has ? st : '') + '">' + (has ? '<span class="ct-badge"></span>' : '') + disp + unit + pctTxt + '</span></div>';
  }
  function fx(formula, eq, constants) {
    return '<details class="ct-fx"><summary>ƒ formula · Nalco ' + esc(eq) + '</summary><div><code>' + esc(formula) + '</code>' + (constants ? '<br>' + esc(constants) : '') + '</div></details>';
  }
  function statusApproach() { return 'none'; }
  function setHtml(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  /* ---------- units toggle ---------- */
  function setUnits(u) {
    if (u === UNITS) return;
    // convert every registered numeric field's raw value between systems
    document.querySelectorAll('#ct_root input[data-kind]').forEach(function (el) {
      var v = el.value; if (v === '' || v == null) return; var n = +v; if (!isN(n)) return;
      var conv = convertBetween(n, el.getAttribute('data-kind'), UNITS, u);
      el.value = (Math.round(conv * 1e6) / 1e6);
    });
    UNITS = u; try { localStorage.setItem(UNITS_KEY, u); } catch (e) {}
    // re-render shell to refresh all unit labels, preserving current field values
    var vals = {}; document.querySelectorAll('#ct_root input,#ct_root select').forEach(function (el) { if (el.id) vals[el.id] = el.value; });
    mount(true);
    Object.keys(vals).forEach(function (id) { var el = document.getElementById(id); if (el) el.value = vals[id]; });
    recompute();
  }

  // The conductivity unit picked in the ion-balance table: the numbers typed stay as typed (they are in the meter's
  // unit); the max-cycles table's label follows.
  function setCondUnit(u) {
    COND_UNIT = COND_TO_US[u] ? u : 'µS/cm';
    try { localStorage.setItem(COND_UNIT_KEY, COND_UNIT); } catch (e) {}
    var sel = document.getElementById('ct_condUnit'); if (sel && sel.value !== COND_UNIT) sel.value = COND_UNIT;
    document.querySelectorAll('#ct_root .ct-cond-u').forEach(function (el) { el.textContent = '(' + COND_UNIT + ')'; });
    recompute();
  }

  /* ---------- settings ---------- */
  function applySettings() {
    var n = {};
    Object.keys(DEFAULTS).forEach(function (k) { var el = document.getElementById('ct_set_' + k); if (el && el.value !== '') { var v = +el.value; if (isN(v)) n[k] = v; } });
    S = Object.assign(loadSettings(), n); saveSettings(S); if (typeof showToast === 'function') showToast('Settings saved'); recompute();
  }
  function resetSettings() { S = Object.assign({}, DEFAULTS); saveSettings(S); document.getElementById('ct_settings').style.display = 'none'; mount(true); recompute(); if (typeof showToast === 'function') showToast('Defaults restored'); }
  function toggle(id) { var el = document.getElementById(id); if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none'; }

  /* ---------- copy / service report ---------- */
  function textSummary() {
    var lines = ['*Hadron — Cooling Tower reading*', new Date().toLocaleString(), ''];
    LAST.inputs.forEach(function (i) { lines.push('• ' + i.label + ': ' + i.value); });
    if (LAST.inputs.length) lines.push('');
    LAST.results.forEach(function (r) { lines.push(r.label + ': ' + r.value); });
    lines.push('', 'Units: ' + UNITS + '  ·  ' + LAST.summary);
    return lines.join('\n');
  }
  function copyText(btn) {
    recompute();
    var txt = textSummary();
    var done = function () { if (btn && !btn.dataset.hgFlash) { var o = btn.innerHTML; btn.dataset.hgFlash = '1'; btn.textContent = '✓ Copied'; setTimeout(function () { btn.innerHTML = o; delete btn.dataset.hgFlash; }, 1500); } if (typeof showToast === 'function') showToast('Copied — paste into WhatsApp or email'); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt, done); }); }
    else fallbackCopy(txt, done);
  }
  function fallbackCopy(txt, done) {
    var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { if (typeof showToast === 'function') showToast('Copy not supported — long-press to select'); }
    document.body.removeChild(ta);
  }
  // The readings go into the report's Cooling Tower sample point (see hgSrAddReadings), in the Cooling Tower pack's rows (pH, temperature
  // in °C, ORP, free / total halogen, system and make-up conductivity in µS/cm); the full reading lives in History (Save reading). (Until v161 they went to
  // fields the report no longer has, while the toast said they were sent.)
  function condUS(id) { var v = readF(id, 'conc'); return v == null ? null : v * (COND_TO_US[COND_UNIT] || 1); }   // in µS/cm
  function prefillServiceReport() {
    recompute();
    if (typeof openWindow !== 'function') return;
    if (typeof window.hgGuestAsk === 'function' && window.hgGuestAsk('report')) return;   // a guest: an account first (one question, not two)
    var readings = [
      { id: 'x-orp', value: readF('ct_orp') },
      { id: 'x-fhal', value: readF('ct_dpdF') },   // free halogen: its own row (chlorine or bromine, as Cl₂), not SANS free chlorine
      { id: 'x-thal', value: readF('ct_dpdT') }
    ];
    // What may come from a lab certificate rather than this visit: the ion balance's conductivity, and with it the LSI's pH and
    // temperature (Jaco, 2026-11-04: covered by the same question)
    var lsi = [
      { id: 't-ph', value: readF('ct_idx_ph') },
      { id: 'x-temp', value: readF('ct_idx_t', 'tempAbs') }
    ];
    var cond = [
      { id: 'x-syscond', value: condUS('ct_ion_cond_r') },   // the ion-balance table's recirc conductivity
      { id: 'x-mucond', value: condUS('ct_ion_cond_m') }
    ];
    var hasCond = cond.some(function (c) { return c.value != null; });
    var words = function (a) { return a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
    var lab = [];   // what "Leave them out" leaves out, as said: the conductivity readings there are, and the pH and temperature
    if (cond[0].value != null && cond[1].value != null) lab.push('system and make-up conductivity');
    else if (cond[0].value != null) lab.push('system conductivity');
    else if (cond[1].value != null) lab.push('make-up conductivity');
    if (lsi[0].value != null) lab.push('pH');
    if (lsi[1].value != null) lab.push('temperature');
    var labWords = words(lab);
    var many = cond.concat(lsi).filter(function (x) { return x.value != null; }).length > 1;   // readings, not words (system and make-up: two)
    // what goes in either way: the field readings there are
    var field = [];
    if (readings[1].value != null) field.push('free halogen');
    if (readings[2].value != null) field.push('total halogen');
    if (readings[0].value != null) field.push('ORP');
    var either = field.length ? ' ' + words(field).charAt(0).toUpperCase() + words(field).slice(1) + (field.length === 1 ? ' goes' : ' go') + ' in either way.' : '';
    var send = function (withLab) {
      openWindow('servicereport');
      Promise.resolve(typeof newServiceReport === 'function' ? newServiceReport() : null).catch(function () {}).then(function () {
        var r = typeof window.hgSrAddReadings === 'function' ? window.hgSrAddReadings(withLab ? lsi.concat(readings, cond) : readings, 'Cooling Tower') : null;
        var msg = r && r.message ? r.message : 'New service report: no readings to add yet';
        // a converted conductivity is named, so a reading typed with the wrong unit picked doesn't slip in unnoticed
        var conv = withLab && COND_UNIT !== 'µS/cm' && r && r.added && (readF('ct_ion_cond_r', 'conc') != null || readF('ct_ion_cond_m', 'conc') != null);
        if (conv) msg += ' · conductivity typed in ' + COND_UNIT + ', recorded in µS/cm';
        if (!withLab) msg += ' · ' + labWords + ' left out (not measured today)';
        if (typeof showToast === 'function') showToast(msg, conv || !withLab ? 5000 : 3500);
      });
    };
    if (!hasCond) { send(true); return; }   // no conductivity: no question (pH and temperature go in, as before)
    // Measured today? The ion balance can be worked from an earlier sample or a lab certificate: then its conductivity, and the
    // pH and temperature with it, aren't readings of this visit, and stay out of the report (asked each time). Free and total
    // halogen and ORP go in either way.
    var later = function (withLab) { return function () { setTimeout(function () { send(withLab); }, 0); }; };   // (after the sheet has closed)
    if (window.hgSheet && typeof window.hgSheet.open === 'function') {
      window.hgSheet.open({
        title: 'Measured today?',
        body: '<p>The ' + labWords + ' ' + (many ? 'go' : 'goes') + ' into today’s visit report as ' + (many ? 'readings' : 'a reading') + '. If ' + (many ? 'they come' : 'it comes') + ' from an earlier sample or a lab certificate, leave ' + (many ? 'them' : 'it') + ' out.' + either + '</p>',
        actions: [{ label: 'Measured today', kind: 'primary', onClick: later(true) },
                  { label: many ? 'Leave them out' : 'Leave it out', kind: 'secondary', onClick: later(false) },
                  { label: 'Cancel', kind: 'plain', focus: true }]
      });
    } else send(window.confirm('Measured today: the ' + labWords + '?\n\nOK: into the visit report.\nCancel: left out.'));
  }

  /* ---------- mount ---------- */
  function mount(keepPanels) {
    var root = document.getElementById('ct_root');
    if (!root) return;
    injectStyles();
    root.innerHTML = shell();
    // live compute on any input/select change
    root.addEventListener('input', recompute);
    root.addEventListener('change', recompute);
  }

  window.coolingtowerOpen = function () { mount(); recompute(); };
  window.HG_CT = {
    // calc core (metric) — auditable + used by self-tests
    waterBalance: waterBalance, ionBalance: ionBalance, indices: indices, maxCycles: maxCycles, dosing: dosing, convert: convertBetween,
    selfTest: selfTest, lastReading: function () { recompute(); return { inputs: LAST.inputs, results: LAST.results, summary: LAST.summary }; },
    setUnits: setUnits, toggle: toggle, applySettings: applySettings, resetSettings: resetSettings,
    copyText: copyText, prefillServiceReport: prefillServiceReport, setCondUnit: setCondUnit
  };

  // Run self-tests on load (assert), non-blocking.
  try { selfTest(); } catch (e) { console.error('[CT self-test] crashed', e); }
})();
