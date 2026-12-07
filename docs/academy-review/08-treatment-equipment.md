# Track: Treatment Equipment (`track-equipment`)

_Pumps, filters, dosers, instruments_

4 courses.

- [EQ-101 — Pumps, Mixers & Dosing Systems](#eq-101-pumps-mixers-dosing-systems)
- [EQ-201 — Filters & Clarifiers](#eq-201-filters-clarifiers)
- [EQ-202 — Instruments & Calibration](#eq-202-instruments-calibration)
- [EQ-301 — Maintenance & Troubleshooting](#eq-301-maintenance-troubleshooting)

---

## EQ-101 Pumps, Mixers & Dosing Systems

| Field | Value |
|---|---|
| Course id | `c-eq-101` |
| Level | Foundation |
| Duration | 4 hrs |
| Prerequisites | none |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Effluent Tools (BOD / F:M / SRT / Jar Test); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** How a pump curve really works, mixer design, and the essential rules of chemical dosing.

**Learning outcomes:**

- Read a pump curve & pick a duty point
- Design rapid + slow mixing G·t
- Specify diaphragm vs peristaltic dosing pumps
- Set anti-siphon and back-pressure valves correctly

**Sources cited:**

- Karassik — Pump Handbook
- Watson Marlow / Grundfos / ProMinent manuals

### EQ-101 / m1: Pumps & curves (60 min)

_Module summary:_ Centrifugal, positive-displacement, screw, piston. When each one is right.

_Outline:_

- Centrifugal Q-H curve
- NPSH and cavitation
- PD pumps for accurate dose

#### Lesson body (283 words)

##### Centrifugal pumps

The workhorse of water treatment. A rotating impeller imparts kinetic energy to water; volute converts kinetic to pressure energy. Plot **Q-H curve** — flow versus head — and identify duty point (intersection with system curve).

Characteristics:
- Smooth flow (no pulsation)
- Single duty point per impeller
- Run-out (high flow, low head) and shut-off (zero flow, max head) extremes
- Efficiency drops away from BEP (best efficiency point)

##### NPSH and cavitation

Net Positive Suction Head Required (NPSHR) is the absolute pressure the pump needs at suction to avoid vapour bubble formation. NPSHA (Available) must exceed NPSHR with margin.

NPSHA = (P_atm − P_vap) / (ρ × g) − suction lift − suction friction

Cavitation symptoms:
- Pump noise like "rocks in pump"
- Pressure pulsation
- Erosion of impeller surface
- Drop in head

Prevention:
- Flooded suction (positive head)
- Short, smooth suction pipe
- Suction strainer kept clean

##### Positive-displacement pumps

For accurate dosing, low flow, high pressure:

- **Diaphragm metering** — accurate (1 % volumetric), 5–100 % turn-down, 3–10 bar typical
- **Piston** — higher pressure (up to 100 bar), high accuracy, more wear parts
- **Peristaltic** — squeeze a hose; chemical never touches metal; self-priming, gas-tolerant

PD pumps generate fixed volume per stroke regardless of discharge head — critical for accurate chemical dose.

##### Common selection mistakes

- Centrifugal pump for chemistry → flow varies with system head; dose isn't consistent
- Diaphragm pump on suction lift → cavitates, no flow
- Oversized pump → throttled at duty point, wears prematurely
- Wrong material → polymer attack on EPDM O-rings, etc.

_Source: Karassik — _Pump Handbook_; Grundfos / Watson Marlow / ProMinent technical literature._

---

### EQ-101 / m2: Mixing (60 min)

_Module summary:_ G-value, axial vs radial impellers, baffles.

_Outline:_

- G·t targets for rapid + slow mix
- Power number Np
- Vortex prevention

#### Lesson body (329 words)

##### Why mix at all

Two distinct mixing jobs in water treatment:

###### Rapid mix
Distribute coagulant uniformly into raw water in seconds. High intensity (G ≈ 1 000 s⁻¹), short time (30–60 s).

###### Slow / floc mix
Allow destabilised colloids to collide and grow into floc. Lower intensity (G ≈ 30–70 s⁻¹), longer time (15–30 min total in 3 stages).

##### G-value (velocity gradient)

  G = √(P / (μ V))

where P = power (W), μ = dynamic viscosity (Pa·s), V = tank volume (m³). Typical:

| Stage | G (s⁻¹) | t (min) | G·t |
|---|---|---|---|
| Rapid mix | 700–1 500 | 0.5–1 | ~30 000 |
| Floc 1 | 70 | 10 | 42 000 |
| Floc 2 | 50 | 10 | 30 000 |
| Floc 3 | 30 | 10 | 18 000 |

Tapered G in floc gives densest, fastest-settling floc.

##### Impeller types

- **Axial-flow turbine** (marine prop) — high flow, low pressure; efficient mixing in tall tanks
- **Radial-flow turbine** (Rushton) — high shear, lower flow — for rapid mix
- **Hydrofoil** — modern, very efficient axial flow; low power for given mixing
- **Paddle** — slow flocculator; long arms, low rpm

##### Calculating power

For Rushton turbine in turbulent flow:

  P = Np × ρ × n³ × D⁵

where Np = power number (5.5 typical), ρ = water density, n = rev/s, D = impeller diameter.

For paddle:

  P = 0.5 × Cd × ρ × A × v_rel³

where Cd ≈ 1.8, A = paddle area, v_rel = paddle velocity relative to water.

Plug into G equation, solve for impeller speed.

##### Vortex prevention

In rapid mix, central vortex pulls air down into water and reduces effective mixing. Prevent with:
- 4 baffles 1/12 of tank diameter
- Off-centre impeller
- Inclined impeller axis

For floc, slow speed avoids vortex naturally.

_Source: WRC Handbook Ch B1.5; AWWA — Mixing in Water Treatment._

---

### EQ-101 / m3: Dosing systems (45 min)

_Module summary:_ Tank, suction, pump, discharge, injection.

_Outline:_

- Diaphragm metering pumps
- Peristaltic for difficult fluids
- Calibration cylinders, pulsation dampeners

#### Lesson body (385 words)

##### The dosing system layout

Every chemical dosing setup has the same skeleton:

1. **Storage tank** (HDPE, FRP, lined steel — material per chemistry)
2. **Suction line** (rigid, no leaks, valve-isolatable)
3. **Pump** (diaphragm or peristaltic)
4. **Discharge line** (no dead legs)
5. **Anti-siphon valve** (close to feed point)
6. **Pressure-relief valve** (back to tank)
7. **Calibration cylinder** (clear, marked, 100–500 mL)
8. **Pulsation dampener** (if pump pulses are problematic)
9. **Injection quill / point** (into mainline)

##### Materials of construction

- **Acid (HCl, H₂SO₄)** — PVC, CPVC; PTFE/Viton seals; Hastelloy if needed
- **Caustic (NaOH)** — HDPE; EPDM seals; not aluminium / brass
- **Hypochlorite (NaOCl)** — HDPE; Viton or Kalrez seals; tank vent
- **Polymer** — HDPE; mild steel acceptable
- **Lime slurry** — abrasion-resistant: Hastelloy, Hardened SS, ceramic-lined

##### Calibration cylinders

A vertical clear tube, sealed top with a 3-way valve to suction line:
- Switch valve to "calibrate" — pump draws from cylinder, not tank
- Time the drop in cylinder volume → flow rate
- Verify against expected setpoint

##### Anti-siphon valve

Prevents siphon-back when pump stops. Spring-loaded check valve. Must be installed close to mainline injection point — long discharge line allows siphon despite check valve.

##### Back-pressure valve

A dosing pump needs steady pressure to push against, or it over-doses. Fit a back-pressure valve on the discharge line when the injection point is at low pressure, or lower than the tank. Set it about 1 bar above the highest line pressure, and at least 1.5 bar. Fit a pressure-relief valve between the pump and the first isolating valve, piped back to the tank, so that a closed valve cannot burst the line.

##### Common dosing mistakes

- **Pump too far from chemical tank** — long suction line gas-locks
- **No calibration cylinder** — operator can't verify dose
- **Anti-siphon valve missing** — chemical drains into mainline overnight
- **Storage tank uncovered** — bacteria + dust contaminate chemistry
- **No leak detection** — invisible drip becomes visible after R 50 000 of chemical lost

##### Maintenance schedule

- Weekly: visual check, calibrate cylinder
- Monthly: replace pump tubing (peristaltic)
- Quarterly: replace diaphragm + valves (diaphragm pumps)
- Annual: hydrotest, full pump strip + rebuild

_Source: ProMinent / LMI / Watson Marlow technical manuals; SANS / OHS chemical-handling regulations._

---

### EQ-101 / m4: Practical: cal a dosing pump (30 min)

_Module summary:_ Use the Hadron Coagulant / Chlorine calc to set up and verify a dosing pump.

_Outline:_

- Read calc target mL/min
- Catch in measuring cylinder for 1 min
- Adjust stroke / frequency

#### Lesson body (253 words)

##### Worked example: dosing pump calibration

**Plant data:**
- Coagulant target: 35 mg/L
- Plant flow: 500 m³/d
- Product: PAC 18 % w/w active, density 1.2 kg/L

##### Calculate target

Daily active = 500 × 35 = 17 500 g = 17.5 kg/d
Daily as-product = 17.5 / 0.18 = 97.2 kg/d
Daily volume = 97.2 / 1.2 = 81 L/d
Hourly = 81 / 24 = 3.4 L/h
Per-minute = 3.4 × 1000 / 60 = 56 mL/min

##### Calibrate

1. Switch suction to calibration cylinder
2. Open suction line, pump primed
3. Note start volume (e.g. 500 mL)
4. Run pump for exactly 60 seconds at intended setpoint
5. Note end volume (e.g. 444 mL)
6. Pumped volume = 500 − 444 = 56 mL → matches target

##### If calibration is off

If real flow is 50 mL/min when target is 56:
- Increase pump stroke length (or frequency) until calibration matches
- Re-verify after adjustment

##### Verifying dose at the works

Confirmation in the plant — increase coagulant by 10 % and watch settled water turbidity:
- Improvement → dose was on the underside; new dose better
- No change → dose is at optimum
- Worsening → over-dose, restabilising

##### Build a calibration log

Per pump:
- Date / time
- Operator
- Pump setpoint
- Calibration result (mL/min)
- Difference vs target
- Notes (tubing replaced, etc.)

This log is key to LIMS-tracked maintenance + audit defense.

_Source: Hadron Coagulants Calculator user guide; pump manufacturer manuals._

---

## EQ-201 Filters & Clarifiers

| Field | Value |
|---|---|
| Course id | `c-eq-201` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | EQ-101, POT-201, POT-202 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test) |

**Summary:** Sedimentation tanks, plate / lamella, sludge-blanket clarifiers, sand and multimedia filters.

**Learning outcomes:**

- Size a clarifier on SOR + WSR
- Specify a multimedia filter bed
- Set a backwash sequence
- Trouble-shoot short-circuiting and sludge problems

**Sources cited:**

- WRC Handbook — Ch B2 / B3
- Kawamura — Integrated Design and Operation

### EQ-201 / m1: Sedimentation tanks (50 min)

_Module summary:_ Rectangular, circular, plate / lamella settler, sludge-blanket clarifier.

_Outline:_

- Surface overflow rate
- Detention time, weir loading
- Sludge collector mechanics

#### Lesson body (271 words)

##### Sedimentation tanks

Three common geometries:

###### Rectangular
Long horizontal tank, water enters one end, settles, exits other end:
- Length-to-width 4–6:1
- Surface overflow rate (SOR) 1.5–2.5 m/h
- Detention 2–4 h
- Sludge collected by chain-and-flight scraper to hopper at inlet end

###### Circular (clarifier)
Centre-inlet, peripheral overflow:
- Diameter 5–50 m typical
- SOR 1.0–2.0 m/h
- Centre-driven scraper bridge
- Sludge to centre hopper

###### Plate / lamella settler
Tilted plates create multiple parallel settling zones:
- Effective SOR 5–10 m/h (3–5× rectangular)
- Footprint 3–5× smaller
- Plate fouling risk; periodic flush

##### Sludge-blanket clarifier

Up-flow, with a "fluidised" sludge blanket suspended at mid-depth:
- SOR 3–4 m/h
- Excellent for stable feeds
- Intolerant of swings
- Used in older plants and select industrial

##### Surface Overflow Rate (SOR)

The design parameter. Effectively the maximum upflow velocity a particle has to overcome to escape:

  SOR = Q / A

where Q is overflow flow, A is surface area. A particle settling at velocity vs > SOR will be removed; below, it escapes.

Hazen's law: settling velocity is the design driver, not retention time.

##### Weir loading

Outlet weirs limit how fast water leaves:
- Typical 200–250 m³/m·d (8–10 m³/h per linear m)
- Higher rates re-entrain settled solids
- V-notch weirs preferred for low loadings

##### Sludge-mechanism types

- **Chain-and-flight** — old workhorse, simple, slow speed
- **Travelling bridge** — better cleaning of corner zones
- **Suction-tube** — for shallow / dilute sludges
- **Helical scraper** — modern, energy-efficient, low-RPM

_Source: WRC Handbook Ch B2; Kawamura — _Integrated Design and Operation of Water Treatment Facilities__.

---

### EQ-201 / m2: Filter design (50 min)

_Module summary:_ Bed depth, media, filtration rate, support gravels.

_Outline:_

- Filtration rate 5–15 m/h
- UC < 1.5 ideally
- Anthracite cap depth

#### Lesson body (273 words)

##### Filter design parameters

A rapid sand or multimedia filter has these key dimensions:

###### Bed depth
- Single sand: 0.7–1.2 m
- Dual media (anthracite + sand): 0.8–1.4 m total (anthracite 0.5 m + sand 0.3 m)
- Multimedia: 1.0–1.5 m total

###### Filtration rate
- Rapid sand: 5–8 m/h
- Dual media: 8–12 m/h
- Multimedia: 12–15 m/h
- Slow sand: 0.1–0.2 m/h

###### Effective size + uniformity coefficient
ES = 10th-percentile grain size; UC = 60th / 10th percentile.

| Media | ES (mm) | UC max |
|---|---|---|
| Anthracite | 1.0–1.2 | 1.7 |
| Silica sand | 0.5–0.7 | 1.5 |
| Garnet | 0.25–0.3 | 1.5 |

Lower UC = more uniform = better stratification + cleaner backwash.

##### Support gravels

Between filter media and underdrain, graded gravels prevent media migration:

| Layer | Depth | Size |
|---|---|---|
| Top gravel | 100 mm | 1.2–2.5 mm |
| Mid gravel | 100 mm | 2.5–5 mm |
| Bottom gravel | 100 mm | 5–10 mm |
| Underdrain | — | nozzles/blocks |

Modern Leopold underdrains with fine slots eliminate gravel — saves 300 mm of bed depth.

##### Underdrain options

- **Leopold blocks** (modular plastic) — most common, even distribution, no gravel
- **Nozzle plate** — ceramic / plastic strainers in concrete floor; cheaper but uneven
- **False bottom** — perforated plate with gravels; legacy

##### Air-scour vs water-only backwash

Modern: air scour first (mud-balls), then sub-fluidised air + water, then fluidised water-only. 30 % less water than pre-1990 water-only systems.

_Source: WRC Handbook Ch B3; AWWA M44 — Backwashing Filter Media._

---

### EQ-201 / m3: Backwash systems (45 min)

_Module summary:_ Air-scour, water-only, simultaneous, and the sequence.

_Outline:_

- Backwash rate 50–55 m/h
- Air scour 50–80 m/h
- Sequence: 1 min air → 2 min air+water → 5 min water

#### Lesson body (302 words)

##### Backwash phases

Standard sequence on a multimedia filter:

###### Phase 1: Air scour (mud-ball break)
- Air rate 60–80 m/h
- Duration 2–3 min
- Water level just above sand surface
- Breaks up surface mud, dislodges sticky deposits

###### Phase 2: Air + water (sub-fluidised wash)
- Air at same rate
- Water 35–45 m/h (below fluidisation)
- Duration 3–5 min
- Suspends solids without lifting media

###### Phase 3: Water-only (fluidised wash)
- Air off
- Water 50–55 m/h (fluidised, expanded ~30 %)
- Duration 5–8 min
- Carries solids to wash trough

###### Phase 4: Drain or rinse
- Drain to set level for refill
- Or rinse top of bed before service

##### Backwash water budget

Total backwash water ≈ 1–3 % of plant production. For a 5 ML/d plant: 50–150 m³/d to drain.

##### Wash trough geometry

The trough lip must sit clear of the expanded bed; POT-202 m2 gives the dimensions. Spacing such that horizontal travel < 1 m. V-notch or flat lip:
- V-notch — better for low rise rates, more even distribution
- Flat — handles higher rates

The backwash rise rate is 0.8–0.9 m/min at the wash rate given here (50–55 m/h). Too low and solids fall back; too high and media carries over.

##### Backwash rate vs media

Rate must fluidise the media without expelling it. For 0.5 mm sand at 25 °C: 50 m/h. For 1.0 mm anthracite: 65 m/h. Multimedia uses 55–60 m/h to balance both.

##### Cold-water adjustment

Backwash rate depends on water density / viscosity:
- 5 °C: 75 % of 25 °C rate (colder water is more viscous)
- 30 °C: 110 % of 25 °C rate

Plants in winter need lower backwash rates or longer durations to compensate.

_Source: WRC Handbook Ch B3.5; AWWA M44._

---

### EQ-201 / m4: Trouble-shooting (25 min)

_Module summary:_ Short-circuiting, jet-streaming, sludge build-up.

_Outline:_

- Tracer tests
- Inlet baffle redesign
- Sludge-pull rate

#### Lesson body (258 words)

##### Common filter problems

###### Mud-balls
Symptom: head loss climbs rapidly, backwash water dirty.
Cause: insufficient air scour, sticky floc cementing media.
Fix: stronger air scour, longer total wash, occasional NaOH wash (chemical cleaning).

###### Channelling / short-circuiting
Symptom: turbidity breakthrough at unusually low head loss.
Cause: media migration, side-wall short-circuit, uneven underdrain.
Fix: probe bed for soft spots, double-backwash to redistribute, repair underdrain.

###### Air binding (negative head)
Symptom: filtered flow drops, audible bubbles in bed.
Cause: head loss exceeds water column, dissolved gas comes out of solution.
Fix: keep water level high above bed; reduce run length.

###### Cracking / wall pull-away
Symptom: visible 5–10 mm gap around filter wall.
Cause: backwash short-circuits up wall.
Fix: re-level wash troughs, increase air scour.

##### Clarifier problems

###### Short-circuiting
Symptom: tracer test shows quick early peak.
Cause: poor inlet baffling, floor irregularity, density currents.
Fix: install or improve flocculator-clarifier baffle, even distribution wall.

###### Sludge build-up
Symptom: sludge depth climbs, scraper bogs down.
Cause: scraper failure, sludge pump unable to keep up.
Fix: increase sludge withdrawal frequency, verify scraper torque, check sludge pump.

###### Floating sludge
Symptom: clumps surface in clarifier.
Cause: gases (CO₂, N₂) generated in sludge layer; sludge too old.
Fix: withdraw sludge more often, and stop the sludge going septic (a shorter sludge residence time in the clarifier, or pre-aeration upstream).

###### Algae growth on clarifier walls
Symptom: green / brown slime visible.
Cause: sunlight + nutrients.
Fix: cover, periodic clean, light-resistant cover material.

_Source: WRC Handbook Ch B2.6 + B3.6 (trouble-shooting); Hadron site reports._

---

## EQ-202 Instruments & Calibration

| Field | Value |
|---|---|
| Course id | `c-eq-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | EQ-101 |
| Linked app tools | LIMS; Service Report |

**Summary:** pH, ORP, conductivity, turbidity, DO, residual Cl — the analyser ladder, plus calibration and validation.

**Learning outcomes:**

- Specify a probe / analyser correctly
- Run a 2-point pH calibration
- Set conductivity cell-constant correction
- Manage a calibration register and audit trail

**Sources cited:**

- Hach Analytical Procedures
- Endress+Hauser Liquid Analytical
- Hadron Calibration Reminders module

### EQ-202 / m1: pH / ORP / conductivity (50 min)

_Module summary:_ How each electrode works, lifetime, common faults.

_Outline:_

- Glass electrode, 4 / 7 / 10 buffer
- ORP redox couples
- Cell constant 1 / 0.1 / 0.01

#### Lesson body (253 words)

##### pH electrode

Glass-membrane electrode produces a voltage proportional to pH:

  E = E_0 + (R T / F) × ln(a_H+)

at 25 °C, 59.16 mV per pH unit.

Lifespan: 12–18 months in clean water; 6–12 months in dirty / extreme. Drift signs:
- Slow response (> 30 s to stabilise)
- Slope < 90 % (i.e., not 53 mV per pH unit)
- Erratic readings

Calibration: 2-point with pH 4 / 7 / 10 buffers. Slope 92–102 % is healthy. Replace the probe when the slope stays under 90 % after cleaning.

##### ORP electrode

Measures redox potential against reference electrode (Ag/AgCl):
- Used for chlorine residual control (cooling water)
- Range −500 to +800 mV
- Calibration with quinhydrone or Zobell solution
- Pt electrode tip — easily fouled, monthly cleaning

##### Conductivity

Measures ionic content via electrical conductance between two cells:

- Cell constant K = 1.0 (typical for clean water)
- 0.1 (low conductivity, e.g., RO permeate)
- 10 (high conductivity, e.g., seawater)

  σ (µS/cm) = G × K

Temperature compensation built in (default 2 % / °C).

Calibration: standard solution (e.g., 1 413 µS/cm KCl) at 25 °C. Cell constant verified annually.

##### Common faults

- pH probe slow → glass dirty (clean with dilute HCl), or aged (replace)
- pH drift → reference electrode poisoned (KCl bridge contaminated)
- ORP fluctuating → Pt tip oxidised (clean with dilute HNO₃)
- Conductivity low → cell fouled (clean with dilute acid)

_Source: Hach Analytical Procedures; Endress+Hauser Liquid Analytical handbook._

---

### EQ-202 / m2: Turbidity & residual Cl (50 min)

_Module summary:_ Nephelometric vs scattered, DPD vs amperometric.

_Outline:_

- Hach 2100 series, on-line
- DPD colorimetric (CL17 type) vs amperometric
- Maintenance schedule

#### Lesson body (268 words)

##### Turbidity (nephelometry)

90° scatter from incident light:
- Hach 2100 series — bench / online
- Range 0–10 000 NTU
- Calibration: formazin or polymer-bead standards
- Typical accuracy ± 2 % to 100 NTU; ± 5 % above

Online turbidimeters need:
- Constant flow through the cell, at the rate in the instrument manual (typically 200–750 mL/min for a process turbidimeter)
- Bubble trap (air bubbles read as turbidity)
- Periodic vial cleaning (deposit forms over weeks)

##### Residual chlorine

Two technologies:

###### DPD photometric
- Reagent (DPD) added to sample, develops pink colour, photometric reading
- Hach CL17 / Endress E+H series
- 0.05–5 mg/L range
- Reagent change monthly; check weekly against a DPD grab sample

###### Amperometric
- Direct electrochemical reading
- No reagent
- More precise at low residual (< 0.1 mg/L)
- Calibration weekly with DPD grab

For most water plants, DPD is adequate. For drinking-water at low residual, amperometric preferred.

##### Chlorine dioxide

- Lovibond comparator (manual)
- Online ClO₂ analysers (Hach, Knick) — selective vs free Cl, chlorite, chlorate
- Dual-probe systems for ClO₂ + chlorite (verifies generator efficiency)

##### Maintenance schedule

| Instrument | Cleaning | Calibration |
|---|---|---|
| pH | Weekly | Weekly buffer check; monthly two-point calibration |
| ORP | Monthly | Quarterly |
| Conductivity | Monthly | Quarterly |
| Turbidity | Monthly cell wipe | Quarterly with formazin |
| Cl₂ DPD | Weekly reagent change | Monthly with grab |
| Cl₂ amperometric | Weekly | Weekly with DPD grab |

_Source: Hach Analytical Procedures; AWWA M53 — Operational Monitoring._

---

### EQ-202 / m3: Calibration discipline (45 min)

_Module summary:_ Two-point cal, slope, drift, validation against grab sample.

_Outline:_

- Slope 92–102 % healthy
- Daily zero, monthly cal
- Documentation in LIMS

#### Lesson body (293 words)

##### Calibration discipline

Calibration is the single biggest factor distinguishing audit-passing from audit-failing plants. The discipline:

###### Two-point cal at minimum
For pH: pH 4 + pH 7 (acidic range) or pH 7 + pH 10 (alkaline range). Both buffers fresh, in-spec date.

###### Slope check
Healthy probe: slope 92–102 % of theoretical (53–61 mV/pH).
- < 90 % → probe ageing, replace
- > 102 % → probe error, check buffer fresh

###### Drift monitoring
After 7 days at field conditions, check the probe in buffer — it should read within ± 0.05 pH. Recalibrate if it does not, and at least once a month.

###### Validation against grab sample
Independently of calibration, compare online reading to grab sample analysed in lab:
- Daily for residual Cl
- Weekly for pH, conductivity
- Monthly for turbidity

###### Documentation
Log every calibration:
- Date, time, operator
- Buffer batch / standard batch
- As-found reading + as-left reading
- Slope (for pH, ORP)
- Pass/fail vs acceptance criteria
- Action if fail (re-cal, probe replace)

##### Reference standards

Critical: traceability of calibration standards to national reference (NMISA in SA). When you buy buffer or standard:
- Verify CoA
- Note batch + expiry
- Refrigerate if required
- Single-use small bottles preferred (avoid contamination)

##### Documentation in LIMS

Hadron LIMS Calibration module records each cal event. Overdue alerts when interval expires. Master calibration register for the audit.

##### Audit defence

When the auditor asks "show me calibration records for instrument X over past 12 months":
- Pull report from LIMS
- 12 months of dated entries with operator signatures
- Slopes within tolerance
- Validation events logged

This is what good vs bad plant looks like.

_Source: ISO/IEC 17025:2017 §6.5; SANAS R 47._

---

### EQ-202 / m4: Audit trail (25 min)

_Module summary:_ Use the Hadron Calibration module to keep an SANAS-friendly register.

_Outline:_

- Per-meter interval
- Log cal events
- Overdue alerts

#### Lesson body (300 words)

##### The Hadron Calibration module

In LIMS or in the Calibration sub-app:

- Per-meter / per-instrument record
- Calibration interval (days)
- Last cal date + result
- Next cal due date
- Auto-alarm when overdue
- Calibration history visible to auditor

##### What goes in each record

For every instrument:
- ID + serial number
- Make + model
- Tag location
- Calibration interval
- Last cal: date, operator, slope, action
- Next cal due
- Status: in-tolerance / out-of-tolerance / scheduled / overdue

##### Per-meter interval

| Instrument | Interval |
|---|---|
| pH probe | 30 d (two-point calibration); 7 d (buffer check) |
| ORP probe | 90 d |
| Conductivity | 180 d |
| Turbidity | 90 d |
| Free Cl | 30 d |
| Mass-flow meters | 365 d (verify) or 1095 d (recal) |
| Pressure gauge | 365 d |
| Temperature transmitter | 365 d |

##### Logging cal events

Use the Hadron Calibration app:

1. Open the meter's record
2. Click "Log calibration"
3. Enter:
   - As-found reading
   - As-left reading
   - Slope (for pH/ORP)
   - Pass / fail
   - Notes
4. Save → calibration history updated, next cal date scheduled

##### Overdue alerts

When a cal expires, the instrument shows in red on the Calibration dashboard. Manager reviews weekly. Action either:
- Recalibrate (if instrument still in service)
- Decommission (if replaced or removed)
- Justify the delay (rare — needs manager + QA sign-off)

##### Auditor review

Audit trail in Hadron LIMS shows:
- All calibration events
- Who performed (signature + role chip)
- When (timestamp)
- Action

This is the kind of digital audit trail SANAS / ISO auditors increasingly expect.

_Source: Hadron Calibration module user guide; ISO 17025 calibration requirements._

---

## EQ-301 Maintenance & Troubleshooting

| Field | Value |
|---|---|
| Course id | `c-eq-301` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | EQ-101 |
| Linked app tools | Service Report |

**Summary:** Preventive vs reactive maintenance, root-cause analysis, and the operator's troubleshooting decision tree.

**Learning outcomes:**

- Build a PM schedule
- Run a 5-Why / fishbone RCA
- Use a structured decision tree to diagnose plant faults
- Document corrective + preventive actions

**Sources cited:**

- SAE JA-1011 RCM
- WRC Handbook — Ch C3

### EQ-301 / m1: PM scheduling (45 min)

_Module summary:_ Run-to-failure vs interval-based vs condition-based.

_Outline:_

- RCM thinking
- Vibration, oil analysis, thermography
- PM register & overdue alerts

#### Lesson body (231 words)

##### Maintenance philosophies

###### Run-to-failure
Operate equipment until it breaks, then fix. Acceptable for non-critical, low-cost items (e.g., spare submersible pump).

###### Time-based PM
Service at fixed intervals (e.g., pump rebuild every 4 000 h). Simple to schedule, often over- or under-services.

###### Condition-based monitoring (CBM)
Service triggered by measured condition (vibration rising, oil contamination, temperature rising). Optimum: catches failures before they happen, doesn't service unnecessarily.

###### Reliability-Centred Maintenance (RCM)
Holistic — analyse each piece of equipment for failure modes, decide for each whether RTF / time / condition-based is best. Time-intensive to implement; gold standard for critical assets.

##### Vibration analysis

For rotating equipment (pumps, blowers, fans):
- Accelerometer on bearing housing
- FFT analysis identifies fault frequencies
- Detects unbalance, misalignment, bearing wear, looseness

Trend over 6+ months. Sudden increase → schedule service.

##### Oil analysis

For gearboxes, large pumps:
- Sample oil monthly
- Lab analysis: viscosity, water content, particle count, wear metals
- Detects bearing wear (Fe, Cr, Ni rising), seal failure (water rising), oil ageing (viscosity changing)

##### Thermography

Infrared camera for:
- Electrical hotspots (loose connections, overload)
- Bearing failure (hot bearing housing)
- Insulation degradation

Quarterly thermography survey on critical motor circuits and gearbox housings.

##### PM register + overdue alerts

Hadron Service Report + Calibration modules log every PM event. Monthly review by maintenance manager.

_Source: SAE JA-1011 (RCM); ISO 17359 (Condition Monitoring)._

---

### EQ-301 / m2: Root-cause analysis (45 min)

_Module summary:_ Beyond "operator error" — actually finding the root.

_Outline:_

- 5-Why technique
- Ishikawa fishbone
- Pareto of failures

#### Lesson body (292 words)

##### The "5 Whys" technique

A failure → ask "why" five times. Don't stop at "operator error":

> Pump failed.
> Why? Bearing seized.
> Why? No oil in housing.
> Why? Operator didn't top up.
> Why? Top-up SOP didn't include this pump.
> Why? When the pump was installed, SOP wasn't updated.

The fix sits at the deepest "why" — update SOP procedure for adding new equipment.

##### Ishikawa fishbone diagram

Categorise possible causes:
- **Man** — operator error, training, fatigue
- **Method** — SOP wrong, missing
- **Machine** — equipment issue
- **Material** — chemical, water, parts
- **Measurement** — instruments, sampling
- **Environment** — temperature, humidity, ventilation

Each cause asks the 5-Whys. Visual layout shows multiple contributing factors.

##### Pareto of failures

80/20 rule applied to maintenance: 20 % of failure modes cause 80 % of downtime. Identify those modes first.

For most water plants:
- Dosing-pump failures (chemistry stops)
- Filter underdrain damage (filter offline)
- Aeration blower issues (biology fails)
- pH probe drift (operating outside coag pH window)

Focusing PM effort on these 4 categories captures most reliability gain.

##### RCA documentation

After major failure:
1. Capture facts immediately (photo, sample, data)
2. Quarantine evidence — don't repair / clean until evidence preserved
3. Convene RCA team (ops, maintenance, engineering)
4. 5-Why session (1–2 h)
5. Document findings + corrective + preventive actions
6. Track CAPA closure
7. Review at quarterly maintenance review

##### Common RCA mistakes

- Stopping at first plausible cause
- Blaming "operator error" without asking why operator did that
- Not testing the conclusion (does the proposed fix actually prevent recurrence?)
- Not closing the loop — CAPA opened but not verified

_Source: Apollo Root Cause Analysis methodology; Six Sigma DMAIC._

---

### EQ-301 / m3: Decision trees (45 min)

_Module summary:_ Pre-built trees for the common big-five plant faults.

_Outline:_

- RO permeate TDS rising
- Cooling tower algae bloom
- Dosing pump no output
- Chlorinator not dissolving
- Coag floc carry-over

#### Lesson body (299 words)

##### Pre-built decision trees

For common faults, a decision tree gets the operator to root cause in minutes. Hadron Troubleshoot module has trees for the big-five plant faults:

###### RO permeate TDS rising
- Q: Salt passage normalised? Yes/No
  - Yes → check feed-side concentration polarisation, check antiscalant, check feed-pump
  - No → membrane damage (oxidation, biofouling), inspect membrane stage by stage

###### Cooling tower algae bloom
- Q: Sunlight + warmth + nutrient? Yes
- Q: Biocide dose adequate? Check log + ORP
  - No → boost biocide
  - Yes → check biocide effectiveness (resistance? rotation?)

###### Dosing pump no output
- Q: Pump motor running?
  - No → power, control signal, motor failure
  - Yes → suction issue (gas-locked, empty tank, blocked strainer), discharge issue (blocked line), pump internal (diaphragm rupture)

###### Chlorinator not dissolving tablets
- Q: Tablet quality OK?
  - No → reject batch
  - Yes → flow rate too low (fluidisation issue), water ageing, calcium buildup on basket

###### Coag floc carry-over
- Q: pH in coag window?
  - No → adjust pH
  - Yes → dose too low / too high (re-jar), turbulence at clarifier inlet (baffling), sludge wasting overdue

##### How operators use trees

The decision tree is visible in the Hadron Troubleshoot app. When a fault occurs:
1. Open Troubleshoot, select the fault
2. Walk the questions in order
3. Capture observations along the way
4. Reach root cause in 5–10 minutes
5. Apply documented fix

If the tree leads nowhere (root cause not in tree) → flag for engineer review and add new branch to tree.

##### Continuously evolving

Each new RCA closes a fault → update the relevant tree with the new branch. Over years, trees become institutional knowledge.

_Source: Hadron Troubleshoot module; WRC Handbook Ch C3 (operational trouble-shooting)._

---

### EQ-301 / m4: Documenting CAPA (30 min)

_Module summary:_ Write a CAPA that an auditor (and your replacement) can read.

_Outline:_

- Problem statement
- Immediate action
- Root cause
- Permanent fix
- Verification

#### Lesson body (275 words)

##### Writing a CAPA that survives audit

A good CAPA report is short, specific, and traceable. Sections:

###### Problem statement
What happened, when, where, how detected.

> Example: "On 14 Mar 2024 at 14:30, free chlorine residual at distribution exit dropped to 0.05 mg/L (target 0.5 mg/L). Detected by online analyser. Re-sampled at 14:45, confirmed 0.07 mg/L. Disinfection barrier at risk."

###### Immediate action
What was done in the first hour.

> "Manually increased dose by 50 %. Notified plant manager and DWS regional office. Issued precautionary boil-water notice for affected zone. Re-sampled hourly until residual > 0.3 mg/L for 4 consecutive samples."

###### Root cause
The 5-Why result.

> "Calcium hypochlorite saturator clogged with calcium scale. Operator hadn't noted feed pressure dropping. Saturator clean SOP last performed 6 months prior; SOP frequency was monthly. SOP not on display."

###### Corrective action (fix immediate)
Specific actions.

> "Saturator fully cleaned 14 Mar 2024. SOP frequency revised to monthly. SOP printed and posted on saturator door. Operator trained on the SOP."

###### Preventive action (stop recurrence)
Systemic changes.

> "Pressure trend on saturator added to operator daily walk-down. Alarm threshold of 4 bar feed-pressure increase configured. Calcium hardness in saturator water added to monthly test list."

###### Verification
Confirmation it worked.

> "Saturator pressure stable 0.5–1 bar over 4 weeks. No further chlorine residual NCs. Boil-water notice lifted on 18 Mar after 4 days of in-spec residual."

###### Closure
Date + responsible person.

##### CAPA review

Quarterly: review all open CAPAs. If any has been open > 90 days without progress, escalate. Audit pulls open CAPAs first.

_Source: ISO 9001 § 10.2 (nonconformity and corrective action)._

---

