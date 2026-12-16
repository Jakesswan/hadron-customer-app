/*
 * Hadron Group — Pool Water module
 *
 * Covers chlorine, saltwater (SWG) and bromine pools.
 * Inputs: volume, pool type, and full water analysis panel.
 * Outputs: exact dosing in grams/ml of specific chemical products,
 *          LSI (Langelier Saturation Index), and troubleshooting notes.
 *
 * Exposes window.poolOpen() as the entry point.
 */
(function() {
  'use strict';

  /* ---------- Target ranges ----------
   * Based on APSP / WHO / SANS 10252 guidance.
   * fc = mg/L, ta/ch/cya = mg/L as CaCO3 (TA) / Ca (CH) / CYA
   * Total chlorine has no range of its own: it is judged by the combined chlorine (TC - FC, max CC_MAX).
   * Salt for SWG, bromine for bromine pools replaces FC.
   */
  const TARGETS = {
    chlorine: {
      ph:    { min: 7.2, ideal: 7.5, max: 7.6 },
      fc:    { min: 1,   ideal: 3,   max: 5 },
      ta:    { min: 80,  ideal: 100, max: 120 },
      ch:    { min: 200, ideal: 300, max: 400 },
      cya:   { min: 30,  ideal: 50,  max: 80 },
      temp:  { min: 20,  ideal: 27,  max: 32 },
      tds:   { min: 0,   ideal: 500, max: 1500 },
      phos:  { min: 0,   ideal: 0,   max: 100 },   // ppb
      copper:{ min: 0,   ideal: 0,   max: 0.3 },
      iron:  { min: 0,   ideal: 0,   max: 0.1 },
    },
    saltwater: {
      ph:    { min: 7.2, ideal: 7.5, max: 7.6 },
      fc:    { min: 1,   ideal: 3,   max: 5 },
      ta:    { min: 80,  ideal: 100, max: 120 },
      ch:    { min: 200, ideal: 300, max: 400 },
      cya:   { min: 60,  ideal: 70,  max: 80 },    // Higher CYA recommended for SWG
      temp:  { min: 20,  ideal: 27,  max: 32 },
      tds:   { min: 0,   ideal: 500, max: 6000 },  // Higher TDS ok for salt pools
      salt:  { min: 2700, ideal: 3200, max: 3400 },// Typical SWG range, varies by unit
      phos:  { min: 0,   ideal: 0,   max: 100 },
      copper:{ min: 0,   ideal: 0,   max: 0.3 },
      iron:  { min: 0,   ideal: 0,   max: 0.1 },
    },
    bromine: {
      ph:    { min: 7.2, ideal: 7.5, max: 7.6 },
      fc:    { min: 3,   ideal: 4,   max: 6 },     // Bromine residual (mg/L as Br)
      ta:    { min: 80,  ideal: 100, max: 120 },
      ch:    { min: 200, ideal: 300, max: 400 },
      cya:   { min: 0,   ideal: 0,   max: 0 },     // CYA not used with bromine
      temp:  { min: 20,  ideal: 32,  max: 38 },
      tds:   { min: 0,   ideal: 500, max: 1500 },
      phos:  { min: 0,   ideal: 0,   max: 100 },
      copper:{ min: 0,   ideal: 0,   max: 0.3 },
      iron:  { min: 0,   ideal: 0,   max: 0.1 },
    }
  };

  const CC_MAX = 0.5;          // combined chlorine (TC - FC), mg/L
  // Highest free chlorine this tool will shock to. 20 mg/L is the level CDC uses for hyperchlorination (its Cryptosporidium
  // response); a breakpoint dose that needs more than that is a job for fresh water, not more chlorine.
  const SHOCK_MAX_FC = 20;
  const NO_SWIM = 'No swimming until free chlorine is back in the normal range (1–5 mg/L).';

  const PARAM_LABELS = {
    ph: 'pH', fc: 'Free Chlorine', tc: 'Total Chlorine', ta: 'Total Alkalinity',
    ch: 'Calcium Hardness', cya: 'Cyanuric Acid', temp: 'Temperature',
    tds: 'TDS', salt: 'Salt', phos: 'Phosphates', copper: 'Copper', iron: 'Iron'
  };

  const PARAM_UNITS = {
    ph: '', fc: 'mg/L', tc: 'mg/L', ta: 'mg/L', ch: 'mg/L', cya: 'mg/L',
    temp: '°C', tds: 'mg/L', salt: 'mg/L', phos: 'ppb', copper: 'mg/L', iron: 'mg/L'
  };

  // Decimals shown (the metals' limits are 0.3 and 0.1 mg/L)
  const PARAM_DP = { ph: 2, fc: 2, tc: 2, copper: 2, iron: 2 };

  // The readings that apply to a pool type, in the order shown
  function paramsFor(t) {
    return ['ph', 'fc'].concat(t === 'bromine' ? [] : ['tc'], ['ta', 'ch'], t === 'bromine' ? [] : ['cya'],
      ['temp', 'tds'], t === 'saltwater' ? ['salt'] : [], ['phos', 'copper', 'iron']);
  }
  function paramLabel(p, t) { return p === 'fc' && t === 'bromine' ? 'Bromine' : PARAM_LABELS[p]; }

  /* ---------- Dosing constants ----------
   * Doses are calibrated per 10 000 L (10 kL) of water.
   * Reference: APSP/Pentair/Clorox dosing tables, cross-checked.
   * (Soda ash and acid are not here: their dose depends on the alkalinity.)
   */
  const DOSES = {
    // pH up and down: no fixed dose; phDose() below works it out from the alkalinity
    // Alkalinity up: Sodium bicarbonate raises TA by 10 mg/L at 170 g / 10 kL
    bicarb_perTA: 17,        // g / 10 kL per 1 mg/L TA increase
    // Calcium hardness up: Calcium chloride dihydrate raises CH by 10 mg/L at 145 g / 10 kL
    calcChloride_perCH: 14.5, // g / 10 kL per 1 mg/L CH increase
    // Cyanuric acid: raises CYA by 10 mg/L at 100 g / 10 kL
    cya_perCYA: 10,          // g / 10 kL per 1 mg/L CYA increase
    // Free chlorine: HTH granules (65% available Cl) raise FC by 1 mg/L at ~15 g / 10 kL
    hth_perFC: 15,           // g / 10 kL per 1 mg/L FC increase
    // Liquid chlorine (12.5% sodium hypochlorite) raises FC by 1 mg/L at ~85 ml / 10 kL
    liquidCl_perFC: 85,      // ml / 10 kL per 1 mg/L FC increase
    // Salt: to raise salt by 100 mg/L, add 1 kg per 10 kL
    salt_perSalt: 0.01,      // kg / 10 kL per 1 mg/L salt increase
    // Bromine tabs (BCDMH 66%): ~18 g / 10 kL per 1 mg/L Br
    bromine_perBr: 18,
  };

  // Nothing is filled in to start with: a sample value left in place would be dosed on as if it were measured.
  const BLANK = { ph: null, fc: null, tc: null, ta: null, ch: null, cya: null, temp: null, tds: null, salt: null, phos: null, copper: null, iron: null };
  const STATE = {
    poolType: 'chlorine',
    volumeL: null,
    readings: Object.assign({}, BLANK),
    sample: {},      // "Load example" values not yet replaced by the user's own
    analysis: null,  // last run results
  };

  /* ---------- Core math ---------- */
  function fmt(n, dp) {
    if (isNaN(n) || n === null || n === undefined) return '—';
    const d = dp == null ? 2 : dp;
    return Number(n).toFixed(d);
  }

  function round(n, dp) {
    const k = Math.pow(10, dp || 0);
    return Math.round(n * k) / k;
  }

  // Scale a per-10-kL dose to the actual pool volume
  function scale(amt10kL) {
    return amt10kL * (STATE.volumeL / 10000);
  }

  // Format mass: g if < 1000, kg otherwise
  function massFmt(g) {
    if (g < 1000) return fmt(g, 0) + ' g';
    return fmt(g / 1000, 2) + ' kg';
  }
  // Format volume: ml if < 1000, L otherwise
  function volFmt(ml) {
    if (ml < 1000) return fmt(ml, 0) + ' ml';
    return fmt(ml / 1000, 2) + ' L';
  }

  function has(v) { return typeof v === 'number' && isFinite(v); }

  // Combined chlorine = TC - FC. Needs both readings: null when either was not entered.
  function combined(r) { return has(r.tc) && has(r.fc) ? Math.max(0, round(r.tc - r.fc, 3)) : null; }

  /* pH dose from the alkalinity (and stabiliser): carbonate + cyanurate equilibrium, closed system (no CO2 lost or gained).
   *   TA = C·(a1 + 2·a2) + CYA·Kc/(Kc + h) + Kw/h - h        C = total carbonate, a1/a2 = HCO3 and CO3 fractions, h = 10^-pH
   * C comes from the measured pH and TA. The test's TA includes the cyanurate.
   *   Acid leaves C as it is and removes alkalinity:          eq  = TA(now) - TA(target pH)
   *   Soda ash adds x to C and 2x to the alkalinity:          x   = (C·at + rest(target) - TA(now)) / (2 - at),  at = a1 + 2·a2
   * Constants: 25 °C, corrected for pool water (ionic strength about 0.02).
   * Products: HCl 32 % at 1.16 kg/L = 10.18 eq/L; sodium bisulfate 120.06 g/eq; soda ash 105.99 g/mol.
   * Returns the full dose per 10 kL to reach the target, or { error }.
   */
  const K1 = Math.pow(10, -6.30), K2 = Math.pow(10, -10.17), KW = Math.pow(10, -13.94), KCYA = Math.pow(10, -6.82);
  function carbonateAt(ph, cyaMgL) {
    const h = Math.pow(10, -ph), d = h * h + K1 * h + K1 * K2;
    return { at: (K1 * h + 2 * K1 * K2) / d, rest: (cyaMgL / 129070) * KCYA / (KCYA + h) + KW / h - h };
  }
  function phDose(ph, ta, cya, target) {
    if (!has(ph) || !has(ta)) return { error: 'missing' };
    if (ph < 6.5 || ph > 9) return { error: 'range' };
    const now = carbonateAt(ph, cya || 0), aim = carbonateAt(target, cya || 0);
    const alk = ta / 50040;                                  // mg/L as CaCO3 -> eq/L
    const C = (alk - now.rest) / now.at;                     // mol/L
    if (!(C > 0)) return { error: 'alkalinity' };
    if (ph > target) {
      const eq = alk - (C * aim.at + aim.rest);
      return { hclMl: eq * 1e4 / 10.18 * 1000, dryG: eq * 1e4 * 120.06, dTA: -eq * 50040 };
    }
    const x = Math.max(0, (C * aim.at + aim.rest - alk) / (2 - aim.at));
    return { sodaG: x * 1e4 * 105.99, dTA: 2 * x * 50040 };
  }
  // What to say when phDose can't give a dose
  function phDoseProblem(err) {
    if (err === 'missing') return { dose: 'Not calculated: enter the total alkalinity', note: 'The dose depends on the alkalinity: the same pH change can need three times as much at 150 mg/L as at 50 mg/L.' };
    if (err === 'range') return { dose: 'Not calculated: pH is outside 6.5–9.0', note: 'Check the reading with a calibrated meter. If it is right, correct total alkalinity first, retest, and then adjust pH in small steps. No swimming meanwhile.' };
    return { dose: 'Not calculated: the readings do not fit together', note: 'At this pH and cyanuric acid level the total alkalinity cannot be this low. Retest pH, total alkalinity and cyanuric acid.' };
  }
  const HALF_FIRST = 'Add half, let the pump run, retest pH and alkalinity after at least 30 minutes, and work out the rest from the new readings. ';
  function halfFirst(full, f) { return f(full / 2) + ' first, then retest (full calculated dose ' + f(full) + ')'; }

  // Shock dose: raise free chlorine by 10 x the combined chlorine (breakpoint: 7.6:1 in theory, about 10:1 in practice).
  // Not scaled by the stabiliser: that only slows the reaction.
  function shockDose(fc, cc) {
    const delta = 10 * cc, targetFC = fc + delta;
    return { delta: delta, targetFC: targetFC, tooHigh: targetFC > SHOCK_MAX_FC + 1e-9 };
  }

  // Langelier Saturation Index, the pool form
  // LSI = pH + TF + CF + AF - TDS factor
  // where TF = temperature factor, CF = calcium hardness factor, AF = alkalinity factor (of the carbonate alkalinity)
  function lsi(ph, temp, ch, ta, tds, cya) {
    if (!has(ph) || !has(temp) || !(ch > 0) || !(ta > 0)) return null;
    // Carbonate alkalinity: the total alkalinity less the cyanurate's part, about a third of the cyanuric acid at pool pH
    // (the usual pool rule). Without stabiliser entered, the total alkalinity.
    const carbAlk = ta - (cya > 0 ? cya / 3 : 0);
    if (!(carbAlk > 0)) return null;
    // Temperature factor: the standard pool table (32, 37, 46, 53, 60, 66, 76, 84, 94, 105 and 128 °F, here in °C), read
    // between its points. (The old 0.1-per-4 °C steps read high in spa water: 1.0 at 40 °C where this gives 0.89, and
    // up to 0.17 high by 44 °C.)
    const tfTable = [[0,0.0],[2.8,0.1],[7.8,0.2],[11.7,0.3],[15.6,0.4],[18.9,0.5],[24.4,0.6],[28.9,0.7],[34.4,0.8],[40.6,0.9],[53.3,1.0]];
    let tf = 1.0;
    for (let i = 1; i < tfTable.length; i++) {
      const [t0, v0] = tfTable[i - 1], [t1, v1] = tfTable[i];
      if (temp <= t1) { tf = temp <= t0 ? v0 : v0 + (v1 - v0) * (temp - t0) / (t1 - t0); break; }
    }
    const cf = Math.log10(ch) - 0.4;
    const af = Math.log10(carbAlk);
    // TDS factor: 12.1, and 12.2 from 1000 mg/L (a salt pool), as the usual pool table
    const tdsFactor = tds >= 1000 ? 12.2 : 12.1;
    return ph + tf + cf + af - tdsFactor;
  }

  function status(param, val, poolType) {
    if (param === 'tc') {   // judged by the combined chlorine, so only together with the free chlorine
      const cc = poolType === 'bromine' || !has(val) ? null : combined(STATE.readings);
      return cc == null ? 'unknown' : (cc > CC_MAX ? 'high' : 'ok');
    }
    const t = TARGETS[poolType][param];
    if (!t || val == null || isNaN(val)) return 'unknown';
    if (val < t.min) return 'low';
    if (val > t.max) return 'high';
    return 'ok';
  }

  /* ---------- Recommendation engine ---------- */
  function analyze() {
    const r = STATE.readings;
    const t = STATE.poolType;
    const ranges = TARGETS[t];
    const recs = [];
    const flags = [];
    const stat = {};
    const cya = t === 'bromine' ? 0 : r.cya;
    const cyaNote = t !== 'bromine' && !has(r.cya) ? ' Cyanuric acid not entered: taken as 0, which gives the smaller dose.' : '';
    const acidNote = 'Add to deep end with pump running. Never mix acid with chlorine (toxic gas) or any other chemical, in a bucket or in the pool at the same time.';

    // pH
    stat.ph = status('ph', r.ph, t);
    stat.ta = status('ta', r.ta, t);
    const taFirst = stat.ta === 'low' ? 'Alkalinity is low: raise that first, retest, and work this dose out again. ' : '';
    if (stat.ph === 'low' && stat.ta === 'high') {   // soda ash would push the alkalinity up further
      recs.push({ param:'pH', action:'Raise pH', product:'Aeration (water features, returns pointed up)', dose:'No soda ash', note:'Alkalinity is already high and soda ash would raise it more. Aerating drives off CO₂ and raises pH without it. Retest daily until pH is above ' + ranges.ph.min + '.' });
    } else if (stat.ph === 'low') {
      const d = phDose(r.ph, r.ta, cya, ranges.ph.ideal);
      const bad = d.error ? phDoseProblem(d.error) : null;
      recs.push({ param:'pH', action:'Raise pH', product:'Soda ash (sodium carbonate, Na₂CO₃)',
        dose: bad ? bad.dose : halfFirst(scale(d.sodaG), massFmt),
        note: bad ? bad.note : taFirst + HALF_FIRST + 'Pre-dissolve in a bucket of pool water, pour evenly around the perimeter with pump running. The full dose also raises total alkalinity by about ' + fmt(d.dTA, 0) + ' mg/L; aerating the water raises pH without that. Calculated from pH, alkalinity and cyanuric acid, to pH ' + ranges.ph.ideal + '.' + cyaNote });
    } else if (stat.ph === 'high') {
      const d = phDose(r.ph, r.ta, cya, ranges.ph.ideal);
      const bad = d.error ? phDoseProblem(d.error) : null;
      recs.push({ param:'pH', action:'Lower pH', product:'Hydrochloric acid (HCl 32%)',
        dose: bad ? bad.dose : halfFirst(scale(d.hclMl), volFmt),
        alt: bad ? '' : 'or sodium bisulfate (dry acid): ' + halfFirst(scale(d.dryG), massFmt),
        note: bad ? bad.note : taFirst + HALF_FIRST + acidNote + ' The full dose also lowers total alkalinity by about ' + fmt(-d.dTA, 0) + ' mg/L. Calculated from pH, alkalinity and cyanuric acid, to pH ' + ranges.ph.ideal + '.' + cyaNote });
    }

    // Alkalinity (adjust BEFORE pH ideally, but we present together)
    if (stat.ta === 'low') {
      const delta = ranges.ta.ideal - r.ta;
      const bicarb = scale(DOSES.bicarb_perTA * delta);
      recs.push({ param:'TA', action:'Raise total alkalinity', product:'Sodium bicarbonate (NaHCO₃)', dose: massFmt(bicarb), note:'Broadcast across pool surface with pump running. Safe to add alongside other chemistry. Raise TA first, then pH if both are low.' });
    } else if (stat.ta === 'high') {
      // Acid only as far as the bottom of the pH range, then aerate to bring pH (not alkalinity) back up; repeat
      const rec = { param:'TA', action:'Lower total alkalinity', product:'Hydrochloric acid (HCl 32%), then aeration', dose:'', note:'' };
      const again = 'Then aerate (water features, returns pointed up): CO₂ leaves and pH rises again without raising alkalinity. Repeat over several days until TA is in range.';
      const d = has(r.ph) && r.ph > ranges.ph.min ? phDose(r.ph, r.ta, cya, ranges.ph.min) : null;
      if (!has(r.ph)) { rec.dose = 'Not calculated: enter the pH'; rec.note = 'How much acid is safe depends on the pH.'; }
      else if (d && d.error) { const bad = phDoseProblem(d.error); rec.dose = bad.dose; rec.note = bad.note; }
      else if (stat.ph === 'high') { rec.dose = 'Use the pH acid dose above; do not add more on top of it'; rec.note = 'That dose lowers alkalinity too. ' + again; }
      else if (!d) { rec.dose = 'No acid now: pH is already at or below ' + ranges.ph.min; rec.note = 'Aerate until pH is above 7.4 (CO₂ leaves and pH rises without raising alkalinity), then retest: this tool then gives the acid dose. Repeat over several days until TA is in range.'; }
      else { rec.dose = halfFirst(scale(d.hclMl), volFmt); rec.note = 'The full dose takes pH down to ' + ranges.ph.min + ' and alkalinity down by about ' + fmt(-d.dTA, 0) + ' mg/L. ' + HALF_FIRST + acidNote + ' ' + again + cyaNote; }
      recs.push(rec);
    }

    // Calcium hardness
    stat.ch = status('ch', r.ch, t);
    if (stat.ch === 'low') {
      const delta = ranges.ch.ideal - r.ch;
      const cc = scale(DOSES.calcChloride_perCH * delta);
      recs.push({ param:'CH', action:'Raise calcium hardness', product:'Calcium chloride dihydrate (CaCl₂·2H₂O, 77%)', dose: massFmt(cc), note:'Pre-dissolve in a bucket. Low CH is aggressive — it will etch plaster and corrode metals.' });
    } else if (stat.ch === 'high') {
      recs.push({ param:'CH', action:'Lower calcium hardness', product:'Partial drain & refill', dose:'See note', note:'No chemical removes CH economically. Drain 20–30% of pool and top up with low-hardness water (rain/RO/softened). Use a sequestrant short-term to prevent scale.' });
    }

    // Cyanuric acid (skip for bromine)
    if (t !== 'bromine') {
      stat.cya = status('cya', r.cya, t);
      if (stat.cya === 'low') {
        const delta = ranges.cya.ideal - r.cya;
        const cya = scale(DOSES.cya_perCYA * delta);
        recs.push({ param:'CYA', action:'Raise cyanuric acid (stabiliser)', product:'Cyanuric acid granules', dose: massFmt(cya), note:'Add through the skimmer basket — dissolves slowly (up to a week). Do not backwash for 48 h after adding.' });
      } else if (stat.cya === 'high') {
        recs.push({ param:'CYA', action:'Lower cyanuric acid', product:'Partial drain & refill', dose:'See note', note:'CYA does not break down in normal use. Drain 25–50% and refill. Very high CYA ("chlorine lock") dramatically reduces sanitiser effectiveness.' });
      }
    }

    // Combined chlorine (TC - FC): worked out first, because a shock dose replaces the ordinary free chlorine dose
    const cc = t === 'bromine' ? null : combined(r);
    if (cc != null) stat.cc = cc > CC_MAX ? 'high' : 'ok';
    if (t !== 'bromine') stat.tc = status('tc', r.tc, t);

    // Sanitiser (FC or bromine)
    stat.fc = status('fc', r.fc, t);
    if (t === 'bromine') {
      if (stat.fc === 'low') {
        const delta = ranges.fc.ideal - r.fc;
        const br = scale(DOSES.bromine_perBr * delta);
        recs.push({ param:'Bromine', action:'Raise bromine residual', product:'Bromine tabs (BCDMH, 1" or 3")', dose: massFmt(br), note:'Add to floater or feeder. Bromine is kinetically slower than chlorine but more stable at high temperature — ideal for spas.' });
      } else if (stat.fc === 'high') {
        recs.push({ param:'Bromine', action:'Lower bromine', product:'Wait 24–48 h with pump running', dose:'—', note:'Bromine dissipates with sunlight and aeration. Uncover pool, run pump, avoid using until <6 mg/L.' });
      }
    } else {
      if (stat.fc === 'low' && stat.cc !== 'high') {
        const delta = ranges.fc.ideal - r.fc;
        const hth = scale(DOSES.hth_perFC * delta);
        const liquid = scale(DOSES.liquidCl_perFC * delta);
        recs.push({ param:'FC', action:'Raise free chlorine', product:'HTH granules (calcium hypochlorite 65%)', dose: massFmt(hth), alt:'or liquid chlorine (12.5% NaOCl): ' + volFmt(liquid), note: t==='saltwater' ? 'For salt pools, the SWG should maintain FC. Shock-dose manually only if the cell can\'t keep up (e.g. after heavy bather load).' : 'Broadcast HTH over pool with pump running; dissolve in bucket if water temp < 18 °C.' });
      } else if (stat.fc === 'high' && stat.cc !== 'high') {   // (with chloramines the shock or dilution below is the advice)
        recs.push({ param:'FC', action:'Lower free chlorine', product:'Wait + reduce SWG output / stop adding tabs', dose:'—', note: t==='saltwater' ? 'Turn SWG output down by 20–30% and retest tomorrow. Uncover pool to let UV dissipate FC.' : 'Remove any tablet feeders and let FC drop naturally. Sodium thiosulfate can neutralise quickly if needed (6 g / 10 kL per 1 mg/L reduction).' });
      }
      if (stat.fc === 'high') flags.push('Free chlorine is above ' + ranges.fc.max + ' mg/L. ' + NO_SWIM);
    }

    if (stat.cc === 'high') {
      const s = shockDose(r.fc, cc);
      const basis = 'Combined chlorine = ' + fmt(cc,2) + ' mg/L. Breakpoint = free chlorine + 10 × combined chlorine = ' + fmt(s.targetFC,1) + ' mg/L. ';
      if (s.tooHigh) {
        recs.push({ param:'CC', action:'Dilute: combined chlorine is too high to shock', product:'Partial drain & refill', dose:'No chlorine dose. Replace 30–50% of the water, then retest', note: basis + 'That is above ' + SHOCK_MAX_FC + ' mg/L, the most this tool will dose to. Retest first (a dirty cell or old reagent reads high). After diluting, test again and dose on the new readings. ' + NO_SWIM });
      } else {
        recs.push({ param:'CC', action:'Shock to breakpoint (eliminate chloramines)', product:'HTH granules (calcium hypochlorite 65%)',
          dose:'Raise FC by ' + fmt(s.delta,1) + ' mg/L, to ' + fmt(s.targetFC,1) + ' mg/L — ' + massFmt(scale(DOSES.hth_perFC * s.delta)) + ' HTH',
          alt:'or liquid chlorine (12.5% NaOCl): ' + volFmt(scale(DOSES.liquidCl_perFC * s.delta)),
          note: basis + (stat.fc === 'low' ? 'This also brings the low free chlorine up: do not add a separate dose. ' : '') + (stat.fc === 'high' ? 'Free chlorine is already above ' + ranges.fc.max + ' mg/L: do not wait for it to fall before the shock. ' : '') + 'Get pH to 7.2–7.6 first. Shock during evening (UV destroys chlorine), pump running, then retest: combined chlorine should be below ' + CC_MAX + ' mg/L. ' + (r.cya > 0 ? 'Cyanuric acid (stabiliser) slows the reaction, so allow longer; do not add more chlorine for it. ' : '') + (stat.cya === 'high' ? 'Cyanuric acid is high: dilute first. ' : '') + NO_SWIM });
      }
      flags.push('⚠️ High combined chlorine (' + fmt(cc,2) + ' mg/L) — swimmers may report red eyes, strong "chlorine" smell. ' + NO_SWIM);
    }
    if (t !== 'bromine' && has(r.tc) && has(r.fc) && r.tc < r.fc - 0.2) flags.push('Total chlorine is lower than free chlorine, which is not possible. Retest both.');

    // Salt (SWG only)
    if (t === 'saltwater') {
      stat.salt = status('salt', r.salt, t);
      if (stat.salt === 'low') {
        const delta = ranges.salt.ideal - r.salt;
        const kg = scale(DOSES.salt_perSalt * delta);
        recs.push({ param:'Salt', action:'Raise salt', product:'Pool salt (NaCl, non-iodised)', dose: fmt(kg, 1) + ' kg', note:'Broadcast into shallow end with pump running. Brush to dissolve. Re-check salt after 24 h. Check your SWG manual for the exact target (typically 3200 mg/L).' });
      } else if (stat.salt === 'high') {
        recs.push({ param:'Salt', action:'Lower salt', product:'Partial drain & refill', dose:'See note', note:'High salt stresses the SWG cell. Drain 20% and refill with fresh water.' });
      }
    }

    // Phosphates
    stat.phos = status('phos', r.phos, t);
    if (stat.phos === 'high') {
      recs.push({ param:'Phosphates', action:'Remove phosphates', product:'Phosphate remover (lanthanum-based)', dose:'Follow bottle instructions (typically 250 ml / 10 kL)', note:'Phosphates (> 100 ppb) feed algae. Reduce then run filter with the remover and clean filter afterwards.' });
      flags.push('Elevated phosphates can trigger algae blooms even with good chlorine.');
    }

    // Metals
    stat.copper = status('copper', r.copper, t);
    stat.iron   = status('iron',   r.iron,   t);
    if (stat.copper === 'high' || stat.iron === 'high') {
      recs.push({ param:'Metals', action:'Sequester metals', product:'Metal sequestrant (HEDP/EDTA)', dose:'250–500 ml / 10 kL initial dose, weekly maintenance', note:'Lower pH to 7.2 before treatment. Metals cause green/black staining and turn hair green. Retest after 1 week.' });
      flags.push('Metals detected — sequestrant needed to prevent staining.');
    }

    // LSI
    const lsiVal = lsi(r.ph, r.temp, r.ch, r.ta, r.tds, t === 'bromine' ? 0 : r.cya);
    let lsiStat = 'ok';
    if (lsiVal == null) lsiStat = 'unknown';
    else if (lsiVal < -0.3) lsiStat = 'corrosive';
    else if (lsiVal > 0.3)  lsiStat = 'scaling';

    // TDS
    stat.tds = status('tds', r.tds, t);
    if (stat.tds === 'high' && t !== 'saltwater') {
      flags.push('TDS > ' + ranges.tds.max + ' mg/L — water may look cloudy/dull; consider partial drain.');
    }

    // Ordering advice
    const orderHint = [
      '1. Adjust Total Alkalinity first (it buffers pH).',
      '2. Adjust pH to 7.4–7.6.',
      '3. Adjust Calcium Hardness.',
      '4. Adjust Cyanuric Acid (if chlorine pool).',
      '5. Dose sanitiser (FC / bromine) last.'
    ];

    // Not entered, so not judged and not dosed on
    const skipped = paramsFor(t).filter(p => !has(r[p])).map(p => paramLabel(p, t));
    const sample = paramsFor(t).filter(p => STATE.sample[p] && has(r[p])).map(p => paramLabel(p, t));
    if (STATE.sample.volumeL) sample.push('Pool volume');

    return { recs, flags, stat, cc, lsi: lsiVal, lsiStat, orderHint, skipped, sample };
  }

  // What stops an analysis: no volume, nothing measured, or a value that can't be right
  function inputErrors() {
    const r = STATE.readings, out = [], ps = paramsFor(STATE.poolType);
    if (!has(STATE.volumeL)) out.push('Enter the pool volume: every dose depends on it.');
    else if (STATE.volumeL < 200) out.push('Pool volume is ' + STATE.volumeL + ' litres. Enter it in litres (50 kL = 50000).');
    if (!ps.some(p => has(r[p]))) out.push('Enter at least one test result.');
    ps.forEach(p => {
      if (!has(r[p])) return;
      if (r[p] < 0) out.push(paramLabel(p, STATE.poolType) + ' cannot be negative.');
      else if (p === 'ph' && (r[p] < 3 || r[p] > 11)) out.push('pH ' + r[p] + ' is not a pool water reading: check it.');
    });
    return out;
  }

  /* ---------- Rendering ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function readingChip(param, val) {
    const s = status(param, val, STATE.poolType);
    const cls = s === 'ok' ? 'ok' : (s === 'unknown' ? 'neutral' : (s === 'low' ? 'warn' : 'fail'));
    const txt = s === 'ok' ? 'OK' : (s === 'unknown' ? '—' : (s === 'low' ? 'LOW' : 'HIGH'));
    return `<span class="hg-chip ${cls}">${txt}</span>`;
  }

  function readingTxt(param, val) { return has(val) ? fmt(val, PARAM_DP[param] || 0) + (PARAM_UNITS[param] ? ' ' + PARAM_UNITS[param] : '') : '—'; }

  function readingRow(param) {
    const r = STATE.readings[param];
    const t = TARGETS[STATE.poolType][param];
    if (!t && param !== 'tc') return '';
    const label = paramLabel(param, STATE.poolType);
    const unit = PARAM_UNITS[param];
    const range = param === 'tc' ? 'max FC + ' + CC_MAX + ' mg/L' : (t.min === t.max && t.max === 0) ? 'n/a' : `${t.min}–${t.max}${unit ? ' ' + unit : ''}`;
    return `
      <tr>
        <td><strong>${label}</strong></td>
        <td>${esc(readingTxt(param, r))}</td>
        <td style="color:#6b7684; font-size:12px;">${range}</td>
        <td>${readingChip(param, r)}</td>
      </tr>
    `;
  }

  function render() {
    const shell = document.getElementById('poolShell');
    if (!shell) return;
    const t = STATE.poolType;
    const isBromine = t === 'bromine';
    const isSalt = t === 'saltwater';

    // Tiny localised label helper (falls back to the English passed in)
    const tt = (k, en) => (typeof window.t === 'function') ? window.t(k) : en;
    const v = p => has(STATE.readings[p]) ? STATE.readings[p] : '';

    shell.innerHTML = `
      <div class="hg-hero" style="background:linear-gradient(135deg,#3AAEDB 0%,#1a3d9e 100%);">
        <div>
          <h2 class="hg-hero-title">${esc(tt('pool.heroTitle','Pool Water Chemistry'))}</h2>
          <div class="hg-hero-sub">${esc(tt('pool.heroSub','Analyse, dose & troubleshoot your pool'))}</div>
        </div>
        <div class="hg-hero-icon">🏊</div>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">1. ${esc(tt('pool.setup','Pool setup'))}</div>
        <div class="hg-fieldgrid">
          <div class="hg-field">
            <label>${esc(tt('pool.poolType','Pool type'))}</label>
            <select id="poolTypeSel" onchange="poolSet('poolType', this.value)">
              <option value="chlorine" ${t==='chlorine'?'selected':''}>Chlorine (tabs/liquid)</option>
              <option value="saltwater" ${t==='saltwater'?'selected':''}>Saltwater (SWG)</option>
              <option value="bromine" ${t==='bromine'?'selected':''}>Bromine</option>
            </select>
          </div>
          <div class="hg-field">
            <label>${esc(tt('pool.volume','Pool volume (litres)'))}</label>
            <input type="number" id="poolVol" value="${has(STATE.volumeL) ? STATE.volumeL : ''}" placeholder="e.g. 50000" min="0" step="1000" oninput="poolSet('volumeL', this.value)">
            <div class="hint" id="poolVolHint">${volHint()}</div>
          </div>
          <div class="hg-field">
            <label>${esc(tt('pool.calcVolume','Or calculate volume'))}</label>
            <button class="hg-btn ghost" onclick="poolCalcVol()">📐 Length × Width × Depth</button>
          </div>
        </div>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">2. ${esc(tt('pool.analysis','Water analysis (enter your test results)'))}</div>
        <div class="hg-fieldgrid">
          <div class="hg-field">
            <label>pH</label>
            <input type="number" step="0.1" min="6" max="9" value="${v('ph')}" placeholder="e.g. 7.5" oninput="poolSetR('ph', this.value)">
          </div>
          <div class="hg-field">
            <label>${isBromine ? 'Bromine (mg/L)' : 'Free Chlorine (mg/L)'}</label>
            <input type="number" step="0.1" min="0" value="${v('fc')}" placeholder="e.g. 3" oninput="poolSetR('fc', this.value)">
          </div>
          ${isBromine ? '' : `
          <div class="hg-field">
            <label>Total Chlorine (mg/L)</label>
            <input type="number" step="0.1" min="0" value="${v('tc')}" placeholder="e.g. 3.2" oninput="poolSetR('tc', this.value)">
            <div class="hint">TC − FC = combined (chloramines)</div>
          </div>`}
          <div class="hg-field">
            <label>Total Alkalinity (mg/L)</label>
            <input type="number" step="10" min="0" value="${v('ta')}" placeholder="e.g. 100" oninput="poolSetR('ta', this.value)">
          </div>
          <div class="hg-field">
            <label>Calcium Hardness (mg/L)</label>
            <input type="number" step="10" min="0" value="${v('ch')}" placeholder="e.g. 300" oninput="poolSetR('ch', this.value)">
          </div>
          ${isBromine ? '' : `
          <div class="hg-field">
            <label>Cyanuric Acid (mg/L)</label>
            <input type="number" step="5" min="0" value="${v('cya')}" placeholder="e.g. 50" oninput="poolSetR('cya', this.value)">
          </div>`}
          <div class="hg-field">
            <label>Water temperature (°C)</label>
            <input type="number" step="1" min="0" max="45" value="${v('temp')}" placeholder="e.g. 26" oninput="poolSetR('temp', this.value)">
          </div>
          <div class="hg-field">
            <label>TDS (mg/L)</label>
            <input type="number" step="100" min="0" value="${v('tds')}" placeholder="e.g. 800" oninput="poolSetR('tds', this.value)">
          </div>
          ${isSalt ? `
          <div class="hg-field">
            <label>Salt (mg/L)</label>
            <input type="number" step="100" min="0" value="${v('salt')}" placeholder="e.g. 3200" oninput="poolSetR('salt', this.value)">
          </div>` : ''}
          <div class="hg-field">
            <label>Phosphates (ppb)</label>
            <input type="number" step="50" min="0" value="${v('phos')}" placeholder="e.g. 50" oninput="poolSetR('phos', this.value)">
          </div>
          <div class="hg-field">
            <label>Copper (mg/L)</label>
            <input type="number" step="0.01" min="0" value="${v('copper')}" placeholder="e.g. 0.05" oninput="poolSetR('copper', this.value)">
          </div>
          <div class="hg-field">
            <label>Iron (mg/L)</label>
            <input type="number" step="0.01" min="0" value="${v('iron')}" placeholder="e.g. 0.05" oninput="poolSetR('iron', this.value)">
          </div>
        </div>
        <div class="hg-actions">
          <button class="hg-btn primary" onclick="poolAnalyse()">🧪 ${esc(tt('pool.analyse','Analyse & recommend'))}</button>
          <button class="hg-btn ghost" onclick="poolLoadExample()">${esc(tt('pool.loadExample','Load example'))}</button>
          <button class="hg-btn ghost" onclick="poolClear()">Clear</button>
        </div>
      </div>

      <div id="poolResults"></div>
    `;
  }

  function volHint() {
    return has(STATE.volumeL) ? fmt(STATE.volumeL/1000, 1) + ' kL · ' + fmt(STATE.volumeL*0.264,0) + ' US gal' : 'In litres: 1 kL (1 m³) = 1000 litres';
  }

  // Said above the results and in the report: what was not entered, and what is still an example value
  function notices(a) {
    const out = [];
    if (a.sample.length) out.push('Example values, not measurements: ' + a.sample.join(', ') + '. Do not dose on them.');
    if (a.skipped.length) out.push('Not entered, so not checked or dosed for: ' + a.skipped.join(', ') + '.' + (a.lsi == null ? ' The LSI needs pH, temperature, calcium hardness and total alkalinity.' : ''));
    return out;
  }
  function allOkTxt(a) { return a.skipped.length ? 'No dose needed from the readings you entered.' : 'All parameters are in range.'; }
  function allOkNext(a) { return a.skipped.length ? 'Enter the others for a full check.' : 'Maintain your current routine — retest in 3–7 days.'; }

  function renderResults() {
    const host = document.getElementById('poolResults');
    if (!host) return;
    if (!STATE.analysis) { host.innerHTML = ''; return; }
    const a = STATE.analysis;
    const r = STATE.readings;
    const t = STATE.poolType;
    const isBromine = t === 'bromine';
    const params = paramsFor(t);

    const lsiChipCls = a.lsiStat === 'ok' ? 'ok' : (a.lsiStat === 'unknown' ? 'neutral' : 'fail');
    const lsiChipTxt = a.lsiStat === 'ok' ? 'BALANCED' : (a.lsiStat === 'unknown' ? '—' : a.lsiStat.toUpperCase());

    host.innerHTML = `
      ${notices(a).map(n => `<div class="hg-alert warn">${esc(n)}</div>`).join('')}
      <div class="hg-card">
        <div class="hg-section-title">📊 Readings summary</div>
        <table class="hg-table compact" style="margin-bottom:10px;">
          <thead><tr><th>Parameter</th><th>Reading</th><th>Target</th><th>Status</th></tr></thead>
          <tbody>${params.map(p => readingRow(p)).join('')}</tbody>
        </table>
        <div class="hg-kvgrid">
          <div class="hg-kv">
            <div class="k">LSI (Langelier)</div>
            <div class="v">${a.lsi == null ? '—' : fmt(a.lsi, 2)} <span class="hg-chip ${lsiChipCls}" style="margin-left:4px;">${lsiChipTxt}</span></div>
          </div>
          <div class="hg-kv">
            <div class="k">Combined Cl (chloramines)</div>
            <div class="v">${isBromine ? 'n/a' : (a.cc == null ? '—' : fmt(a.cc, 2) + ' <small>mg/L</small>')}</div>
          </div>
          <div class="hg-kv">
            <div class="k">Pool volume</div>
            <div class="v">${fmt(STATE.volumeL/1000, 1)} <small>kL</small></div>
          </div>
        </div>
      </div>

      ${a.flags.length ? `<div class="hg-card">
        <div class="hg-section-title">⚠️ Flags</div>
        ${a.flags.map(f => `<div class="hg-alert warn">${esc(f)}</div>`).join('')}
      </div>` : ''}

      <div class="hg-card">
        <div class="hg-section-title">💊 Dosing recommendations</div>
        ${a.recs.length === 0
          ? `<div class="hg-alert ok"><strong>${allOkTxt(a)}</strong> ${allOkNext(a)}</div>`
          : a.recs.map(rec => `
            <div class="hg-recipe">
              <div style="font-weight:700; margin-bottom:4px;">${esc(rec.action)} <span class="hg-chip accent" style="margin-left:6px;">${esc(rec.param)}</span></div>
              <div style="margin-bottom:6px;"><strong>Product:</strong> ${esc(rec.product)}</div>
              <div style="margin-bottom:6px;"><strong>Dose:</strong> ${esc(rec.dose)}</div>
              ${rec.alt ? `<div style="margin-bottom:6px; color:#6b7684; font-size:13px;">${esc(rec.alt)}</div>` : ''}
              ${rec.note ? `<div style="font-size:13px; color:#4f4f4f; line-height:1.5;">${esc(rec.note)}</div>` : ''}
            </div>
          `).join('')}
      </div>

      <div class="hg-card">
        <div class="hg-section-title">🧭 Recommended order of dosing</div>
        <ol style="padding-left:20px; line-height:1.8; color:#2e3742; font-size:14px; margin:0;">
          ${a.orderHint.map(s => `<li>${esc(s.replace(/^\d+\.\s*/, ''))}</li>`).join('')}
        </ol>
        <div class="hg-alert info" style="margin-top:14px;">
          <strong>Always retest 30 min after dosing (or 24 h after major changes).</strong> Wear gloves &amp; eye protection. Never mix chemicals — add one at a time with the pump running.
        </div>
      </div>

      <div class="hg-card">
        <div class="hg-section-title">🧯 Troubleshooting</div>
        ${renderTroubleshoot(a, r, t)}
      </div>

      <div class="hg-actions">
        <button class="hg-btn primary" onclick="poolExport()">📄 Export report</button>
        <button class="hg-btn ghost" onclick="poolAnalyse()">🔁 Re-analyse</button>
      </div>
    `;
  }

  function renderTroubleshoot(a, r, t) {
    const issues = [];
    const below = (v, lim) => has(v) && v < lim;   // (a blank reading is not a low one)
    // Cloudy water
    if (r.ph > 7.8 && r.ch > 350) issues.push({ icon:'☁️', title:'Cloudy water', cause:'High pH + high CH causing calcium carbonate scale', fix:'Lower pH to 7.4, check TA, consider partial drain if CH > 400.' });
    if (r.ph > 8 || r.ta > 150) issues.push({ icon:'☁️', title:'Cloudy / dull water', cause:'High pH or alkalinity', fix:'Lower pH and TA with HCl; run filter.' });
    // Green / algae
    if (below(r.fc, 1) && t !== 'bromine') issues.push({ icon:'🟢', title:'Green tint / algae risk', cause:'Free chlorine too low — algae starting to grow', fix:'Raise free chlorine with the dose above, brush walls, run filter 24 h, backwash, retest and repeat if needed. Do not dose by the CYA level, and never above ' + SHOCK_MAX_FC + ' mg/L free chlorine. ' + NO_SWIM });
    if (r.phos > 200) issues.push({ icon:'🟢', title:'Recurring algae', cause:'High phosphates feeding algae despite chlorine', fix:'Reduce phosphates with lanthanum remover, then keep free chlorine in range.' });
    // Eye/skin irritation
    if (a.stat.cc === 'high') issues.push({ icon:'👁️', title:'Eye / skin irritation', cause:'Combined chlorine (chloramines) > 0.5 mg/L', fix:'Follow the combined chlorine recommendation above (free chlorine + 10 × combined chlorine). Check pH is 7.4–7.6. ' + NO_SWIM });
    if (below(r.ph, 7.0)) issues.push({ icon:'👁️', title:'Stinging eyes, corroding metal', cause:'Acidic water (pH < 7.0)', fix:'Raise pH with soda ash; check TA.' });
    // Scale / staining
    if (a.lsi != null && a.lsi > 0.3) issues.push({ icon:'🤍', title:'White scale on waterline / equipment', cause:'Positive LSI — water is scale-forming', fix:'Lower pH to 7.2–7.4. If CH > 400, partial drain.' });
    if (a.lsi != null && a.lsi < -0.3) issues.push({ icon:'🔘', title:'Etched plaster, corroded metals', cause:'Negative LSI — water is aggressive', fix:'Raise pH, TA and CH to bring LSI into -0.3 to +0.3 range.' });
    // Metals
    if ((r.copper||0) > 0.3) issues.push({ icon:'💚', title:'Green hair / blue-green water', cause:'High copper (' + fmt(r.copper, 2) + ' mg/L)', fix:'Sequester metals, check any copper-based algaecide, source of copper (heater coil?).' });
    if ((r.iron||0) > 0.3)   issues.push({ icon:'🟤', title:'Brown/rust staining', cause:'High iron (' + fmt(r.iron, 2) + ' mg/L)', fix:'Sequester metals; consider filling from RO or softened water.' });
    // Salt pool specifics
    if (t === 'saltwater' && below(r.salt, 2700)) issues.push({ icon:'🧂', title:'SWG not producing chlorine', cause:'Salt level too low (' + fmt(r.salt,0) + ' mg/L)', fix:'Add salt to target (~3200 mg/L). Check cell is clean & not scaled.' });
    if (t === 'saltwater' && r.ph > 7.8) issues.push({ icon:'📈', title:'pH drifts up in salt pool', cause:'SWG naturally drives pH up via aeration', fix:'Dose small amounts of HCl weekly, keep TA 70–80 mg/L (slightly lower than chlorine pools).' });

    if (issues.length === 0) return `<div class="hg-alert ok">No common issues detected from your readings.</div>`;
    return issues.map(i => `
      <div class="hg-recipe" style="border-left-color:#b37600;">
        <div style="font-weight:700; margin-bottom:4px;">${i.icon} ${esc(i.title)}</div>
        <div style="margin-bottom:4px;"><strong>Likely cause:</strong> ${esc(i.cause)}</div>
        <div style="font-size:13px; color:#4f4f4f; line-height:1.5;"><strong>Fix:</strong> ${esc(i.fix)}</div>
      </div>
    `).join('');
  }

  /* ---------- Handlers ---------- */
  function toNum(val) { const n = val === '' || val == null ? NaN : Number(val); return isFinite(n) ? n : null; }

  // An input changed: results worked out from the old one are taken down (so they can't be exported with the new one)
  function dropResults() {
    STATE.analysis = null;
    const host = document.getElementById('poolResults');
    if (host) host.innerHTML = '';
  }

  window.poolSet = function(key, val) {
    dropResults();
    if (key === 'poolType') { STATE.poolType = val; render(); }
    else if (key === 'volumeL') {   // no re-render: it would take the field away from under the typing
      STATE.volumeL = toNum(val);
      delete STATE.sample.volumeL;
      const hint = document.getElementById('poolVolHint');
      if (hint) hint.textContent = volHint();
    }
  };

  window.poolSetR = function(param, val) {
    STATE.readings[param] = toNum(val);
    delete STATE.sample[param];
    dropResults();
  };

  window.poolClear = function() {
    STATE.volumeL = null;
    STATE.readings = Object.assign({}, BLANK);
    STATE.sample = {};
    STATE.analysis = null;
    render();
  };

  window.poolAnalyse = function() {
    const errs = inputErrors();
    STATE.analysis = errs.length ? null : analyze();
    renderResults();
    if (errs.length) {
      const host = document.getElementById('poolResults');
      if (host) host.innerHTML = `<div class="hg-card">${errs.map(m => `<div class="hg-alert warn">${esc(m)}</div>`).join('')}</div>`;
    }
    setTimeout(()=>{ const el = document.getElementById('poolResults'); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); }, 60);
  };

  window.poolLoadExample = function() {
    STATE.poolType = 'chlorine';
    STATE.volumeL = 50000;
    STATE.readings = { ph: 7.8, fc: 0.6, tc: 1.4, ta: 60, ch: 150, cya: 20, temp: 27, tds: 900, salt: 0, phos: 250, copper: 0, iron: 0 };
    STATE.sample = { volumeL: true };
    Object.keys(STATE.readings).forEach(p => { STATE.sample[p] = true; });
    render();
    setTimeout(()=>window.poolAnalyse(), 50);
  };

  window.poolCalcVol = function() {
    const l = prompt('Pool length (m)?'); if (l == null) return;
    const w = prompt('Pool width (m)?'); if (w == null) return;
    const d = prompt('Average pool depth (m)?'); if (d == null) return;
    const vol = (Number(l) * Number(w) * Number(d) * 1000);
    if (isNaN(vol) || vol <= 0) { alert('Invalid dimensions'); return; }
    STATE.volumeL = Math.round(vol);
    delete STATE.sample.volumeL;
    STATE.analysis = null;
    render();
  };

  window.poolExport = function() {
    if (!STATE.analysis) return;
    const a = STATE.analysis;
    const r = STATE.readings;
    const t = STATE.poolType;
    const w = window.open('', '_blank', 'width=720,height=900');
    if (!w) { alert('Pop-up blocked — please allow pop-ups to export.'); return; }
    const lsiTxt = a.lsi == null ? '—' : fmt(a.lsi, 2) + ' (' + a.lsiStat + ')';
    const date = new Date().toLocaleString();
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Pool Water Report</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 720px; margin: 30px auto; padding: 20px; color:#2e3742; }
  h1 { color:#3AAEDB; border-bottom:2px solid #3AAEDB; padding-bottom:8px; }
  h2 { color:#3AAEDB; margin-top:28px; font-size:16px; }
  table { width:100%; border-collapse: collapse; margin-bottom:16px; }
  th,td { padding:8px 10px; border-bottom:1px solid #eee; text-align:left; font-size:13px; }
  th { background:#f5f8fa; color:#6b7684; text-transform:uppercase; font-size:11px; letter-spacing:0.5px; }
  .rec { background:#f7fbfd; border-left:4px solid #3AAEDB; padding:10px 12px; margin:8px 0; font-size:13px; line-height:1.5; border-radius:0 8px 8px 0; }
  .flag { background:#fff4de; border-left:4px solid #b37600; padding:10px 12px; margin:8px 0; font-size:13px; border-radius:0 8px 8px 0; }
  .footer { margin-top:30px; color:#9aa3aa; font-size:11px; text-align:center; border-top:1px solid #eee; padding-top:12px; }
  @media print { body { margin:0; padding:16px; } }
</style></head><body>
<h1>Hadron Group — Pool Water Report</h1>
<p><strong>Date:</strong> ${esc(date)}</p>
<p><strong>Pool type:</strong> ${esc(t)} &nbsp; · &nbsp; <strong>Volume:</strong> ${fmt(STATE.volumeL/1000,1)} kL</p>
${notices(a).map(n=>`<div class="flag">${esc(n)}</div>`).join('')}

<h2>Readings</h2>
<table>
  <tr><th>Parameter</th><th>Reading</th><th>Status</th></tr>
  ${paramsFor(t).map(k=>{
    const s = status(k, r[k], t);
    const stat = s==='ok'?'OK':(s==='low'?'LOW':(s==='high'?'HIGH':'—'));
    return `<tr><td>${esc(paramLabel(k, t))}</td><td>${esc(readingTxt(k, r[k]))}</td><td>${stat}</td></tr>`;
  }).join('')}
  <tr><td><strong>LSI</strong></td><td colspan="2">${esc(lsiTxt)}</td></tr>
</table>

${a.flags.length ? '<h2>Flags</h2>' + a.flags.map(f=>`<div class="flag">${esc(f)}</div>`).join('') : ''}

<h2>Recommendations</h2>
${a.recs.length === 0 ? '<p>' + allOkTxt(a) + ' ' + allOkNext(a) + '</p>' :
  a.recs.map(rec => `<div class="rec"><strong>${esc(rec.action)} (${esc(rec.param)})</strong><br>Product: ${esc(rec.product)}<br>Dose: ${esc(rec.dose)}${rec.alt?'<br>'+esc(rec.alt):''}${rec.note?'<br><em>'+esc(rec.note)+'</em>':''}</div>`).join('')}

<h2>Dosing order</h2>
<ol>${a.orderHint.map(s=>`<li>${esc(s.replace(/^\d+\.\s*/,''))}</li>`).join('')}</ol>

<div class="footer">Hadron Group Pool Water Assistant · All calculations are on-device · Always retest after dosing.</div>
<script>window.onload = function(){ setTimeout(function(){ window.print(); }, 200); };<\/script>
</body></html>`;
    w.document.write(html);
    w.document.close();
  };

  /* ---------- Self-tests ----------
   * Run on load (failures go to the console); also window.HG_POOL.selfTest().
   * The pH doses (per 10 kL, to pH 7.5) were worked out separately: activity-based equilibrium with Plummer & Busenberg
   * constants, solved by bisection at 25 °C and TDS 800.
   */
  function selfTest() {
    const lines = [];
    const check = (pass, name) => lines.push((pass ? 'PASS ' : 'FAIL ') + name);
    const near = (a, b, tolPct, name) => check(has(a) && Math.abs(a - b) <= Math.abs(b) * tolPct / 100, name + ' got ' + a + ' exp ' + b);
    [[50,0,6.8,237],[100,0,7.0,257],[100,50,7.2,150],[150,50,6.8,798]].forEach(c => near(phDose(c[2], c[0], c[1], 7.5).sodaG, c[3], 8, 'soda ash g, TA ' + c[0] + ' CYA ' + c[1] + ' pH ' + c[2]));
    [[50,0,7.8,31],[100,0,7.8,62],[100,50,8.2,140],[150,0,8.4,194]].forEach(c => near(phDose(c[2], c[0], c[1], 7.5).hclMl, c[3], 8, 'HCl ml, TA ' + c[0] + ' CYA ' + c[1] + ' pH ' + c[2]));
    const a = phDose(8.2, 100, 0, 7.5);
    near(a.dryG / 120.06, a.hclMl * 1.16 * 0.32 / 36.46, 0.5, 'dry acid and HCl carry the same acid');
    check(phDose(7.8, null, 50, 7.5).error === 'missing' && phDose(6.0, 100, 0, 7.5).error === 'range' && phDose(7.8, 10, 100, 7.5).error === 'alkalinity', 'no pH dose without usable readings');
    near(shockDose(2, 1).targetFC, 12, 0.1, 'shock FC 2, CC 1');
    check(!shockDose(2, 1).tooHigh && shockDose(1, 2).tooHigh, 'shock capped at ' + SHOCK_MAX_FC + ' mg/L');
    check(combined({ fc: null, tc: 1.8 }) === null && combined({ fc: 3, tc: 3.2 }) === 0.2, 'combined chlorine needs both readings');
    // LSI temperature factor from the standard table: 0.8 at 34.4 °C (94 °F), 0.9 at 40.6 °C (105 °F), in between at 38 °C
    const tfAt = t => lsi(7, t, Math.pow(10, 0.4 + 2.5), 100, null) - (7 + 2.5 + 2 - 12.1);
    near(tfAt(34.4), 0.8, 0.5, 'LSI temperature factor at 34.4 °C'); near(tfAt(40.6), 0.9, 0.5, 'at 40.6 °C'); near(tfAt(38), 0.858, 1, 'at 38 °C'); near(tfAt(27), 0.658, 1, 'at 27 °C');
    // high free chlorine with chloramines: the shock, never "lower free chlorine" beside it
    const keep = { readings: STATE.readings, poolType: STATE.poolType, volumeL: STATE.volumeL };
    try {
      STATE.poolType = 'chlorine'; STATE.volumeL = 50000; STATE.readings = Object.assign({}, BLANK, { fc: 6, tc: 7, ph: 7.5 });
      const an = analyze();
      check(an.recs.some(x => x.param === 'CC') && !an.recs.some(x => x.action === 'Lower free chlorine'), 'high FC with chloramines: shock only');
    } finally { Object.assign(STATE, keep); }
    const ok = lines.every(l => l.indexOf('PASS') === 0);
    lines.filter(l => l.indexOf('FAIL') === 0).forEach(l => console.error('[Pool self-test] ' + l));
    return { ok: ok, lines: lines };
  }
  window.HG_POOL = { phDose: phDose, shockDose: shockDose, selfTest: selfTest };
  try { selfTest(); } catch (e) { console.error('[Pool self-test] crashed', e); }

  /* ---------- Entry point ---------- */
  window.poolOpen = function() {
    render();
  };

  // Re-render when the user changes UI language so headers update.
  window.poolRerender = function() {
    const shell = document.getElementById('poolShell');
    if (shell && shell.children.length) {
      render();
      if (STATE.analysis) renderResults();
    }
  };
})();
