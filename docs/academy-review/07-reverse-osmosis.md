# Track: Reverse Osmosis (`track-ro`)

_RO, NF, UF, MF & antiscalants_

4 courses.

- [RO-101 — Membrane Fundamentals](#ro-101-membrane-fundamentals)
- [RO-201 — RO System Design & Operation](#ro-201-ro-system-design-operation)
- [RO-202 — Pretreatment & Antiscalant Selection](#ro-202-pretreatment-antiscalant-selection)
- [RO-301 — Performance Monitoring & CIP](#ro-301-performance-monitoring-cip)

---

## RO-101 Membrane Fundamentals

| Field | Value |
|---|---|
| Course id | `c-ro-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | CHEM-101 |
| Linked app tools | RO Performance |

**Summary:** MF, UF, NF, RO — the size-exclusion ladder, driving forces, and basic membrane chemistry.

**Learning outcomes:**

- Place MF / UF / NF / RO on the size-exclusion ladder
- Explain osmotic pressure and flux
- Describe spiral-wound vs hollow-fibre construction
- Read a membrane datasheet

**Sources cited:**

- Hydranautics Engineering Manual
- AWWA M46 — RO/NF for Water Treatment

### RO-101 / m1: Size exclusion ladder (40 min)

_Module summary:_ From 0.1 µm bacteria down to 0.0001 µm sodium ion.

_Outline:_

- MF removes bacteria, particulates
- UF removes viruses, macromolecules
- NF removes hardness, NOM
- RO removes monovalent ions

#### Lesson body (249 words)

##### The size-exclusion ladder

Membrane processes separate by size, from microns down to single ions:

| Process | Pore size | Removes | Driving pressure |
|---|---|---|---|
| Microfiltration (MF) | 0.05–10 µm | Bacteria, particulates | 0.5–2 bar |
| Ultrafiltration (UF) | 0.001–0.05 µm | Viruses, macromolecules | 1–4 bar |
| Nanofiltration (NF) | 0.0001–0.005 µm | Hardness, NOM, divalent ions | 5–15 bar |
| Reverse osmosis (RO) | < 0.0001 µm | Monovalent ions | 10–80 bar |

Each step demands more pressure, more pretreatment, and rejects smaller particles.

##### What MF / UF removes

- MF: 6-log removal of bacteria, 2-log virus
- UF: 6-log virus, 4-log Cryptosporidium
- Used as a barrier in drinking water, ahead of RO, or for tertiary wastewater polishing

##### What NF removes

- 70–90 % rejection of divalent ions (Ca, Mg, SO₄)
- 30–60 % rejection of monovalent ions (Na, Cl)
- 90 %+ rejection of NOM
- Used for water softening, NOM removal, partial desalination

##### What RO removes

- 99 % rejection of all ionic species
- 99.9 % rejection of organics > 100 Da
- Standard for desalination, ultrapure water, water reuse

##### Membrane materials

- **Cellulose acetate (CA)** — chlorine-tolerant (1 mg/L OK), hydrolyses outside pH 4–7, lower rejection
- **Polyamide thin-film composite (TFC)** — high rejection (99.5 %+), broader pH range, but chlorine-intolerant (must dechlorinate)

Modern systems are 99 % polyamide.

_Source: AWWA M46 — Reverse Osmosis and Nanofiltration; Hydranautics Engineering Manual._

---

### RO-101 / m2: Driving forces (40 min)

_Module summary:_ Pressure, concentration, electrical potential.

_Outline:_

- Osmotic pressure ≈ 0.7 bar/g/L NaCl
- Net driving pressure (NDP)
- Recovery vs rejection trade-off

#### Lesson body (300 words)

##### Osmotic pressure

Osmosis is the natural flow of water through a semi-permeable membrane from low to high solute concentration. The pressure required to stop that flow is the **osmotic pressure**:

  π ≈ 0.7 bar per 1 000 mg/L NaCl  (at 25 °C)

So a feedwater of 35 000 mg/L (seawater) has osmotic pressure ≈ 25 bar. To force water _backward_ (from high TDS to low), you need pressure exceeding the osmotic pressure.

##### Net driving pressure (NDP)

The actual force pushing water through the membrane:

  NDP = (P_feed − ΔP_membrane − P_permeate) − (π_feed − π_permeate)

Typical feed pressures (the NDP is lower, because osmotic pressure and pressure losses come off):
- Brackish water RO: 15–25 bar
- Seawater RO: 50–70 bar
- Wastewater reuse: 15–20 bar

##### Recovery vs rejection

Two key performance metrics:

###### Recovery (R)
  R = Q_permeate / Q_feed × 100 %

Typical: 75 % for brackish, 35–50 % for seawater.

###### Rejection (Ro)
  Ro = (1 − C_permeate / C_feed) × 100 %

For NaCl on a TFC membrane: 99.5 %.

##### Why high recovery is hard

As recovery rises, the concentrate (reject) becomes increasingly concentrated. At 75 % recovery, the concentrate is 4× the feed concentration. At 90 %, it's 10×. Scaling species (Ca, SO₄, Si, Ba) hit solubility limits; organic + biological fouling accelerates.

Recovery limit set by:
- Calcium carbonate / sulfate solubility
- Silica solubility
- Membrane element ΔP (bursting)
- Concentration polarisation (boundary layer at membrane surface)

##### Thermodynamics in 1 line

You always pay the osmotic-pressure tax. A perfect RO system at 50 % recovery on 35 g/L seawater has minimum specific energy ≈ 1 kWh/m³ permeate. Real systems hit 2.5–3 kWh/m³ at best, 4–6 kWh/m³ typical.

_Source: AWWA M46; Wilf — _The Guidebook to Membrane Desalination Technology__.

---

### RO-101 / m3: Membrane chemistry & construction (45 min)

_Module summary:_ Polyamide vs CA, spiral-wound vs hollow-fibre.

_Outline:_

- Thin-film composite (TFC) PA
- Cellulose acetate (chlorine-tolerant)
- 8" vs 4" elements
- Pressure-vessel arrangements

#### Lesson body (258 words)

##### Membrane chemistry

###### Polyamide thin-film composite (TFC)
Modern standard. Three-layer construction:
- Polyester support fabric
- Microporous polysulfone substrate
- Polyamide active layer (~ 0.2 µm thick)

Manufactured by interfacial polymerisation of m-phenylenediamine + trimesoyl chloride at the substrate surface.

Properties:
- 99.5 % NaCl rejection
- pH operating range 2–11
- Temperature 5–45 °C
- Chlorine intolerance — > 0.05 mg/L free Cl irreversibly damages the membrane

###### Cellulose acetate (CA)
Older technology, still used in specific applications:
- 90–95 % NaCl rejection
- pH 4–7 (hydrolyses outside)
- Tolerates 1 mg/L free Cl
- Lower flux than TFC, higher operating pressure

##### Construction

###### Spiral-wound element
The standard for water RO:
- Flat-sheet membrane wrapped around a central permeate tube
- Mesh feed-spacers create channels
- Permeate-spacers conduct permeate inward
- 8" diameter × 40" long elements typical
- 4" elements for small systems

###### Hollow-fibre
Most common for MF / UF (high packing density). Less common for RO; mainly seawater niche use.

###### Plate-and-frame and tubular
Used for industrial / dirty applications (paper mill effluent, dairy whey UF). High capital, robust.

##### Pressure-vessel arrangements

Spiral-wound elements load 4–8 per pressure vessel. Multiple vessels arranged in stages:

- 2:1 — typical brackish water RO at 75 % recovery
- 3:2:1 — high recovery (85 %), brackish
- Single-pass — seawater desalination at 35–50 % recovery
- 2-pass — high purity (e.g. boiler feed): permeate of 1st pass becomes feed of 2nd pass

_Source: Hydranautics Engineering Manual; DuPont WAVE software docs; Pentair / Lewabrane membrane datasheets._

---

### RO-101 / m4: Reading a datasheet (15 min)

_Module summary:_ Rated flow, % rejection, MTC, fouling factor.

_Outline:_

- Datasheet conditions are best-case
- MTC and temperature correction
- Fouling factor over 3 yr life

#### Lesson body (259 words)

##### Reading a membrane datasheet

Every TFC element comes with a published spec sheet. Standard test conditions:

- Feed: 2 000 ppm NaCl
- Pressure: 15.5 bar (225 psi)
- Recovery: 15 %
- Temperature: 25 °C
- pH: 8

At those conditions, the rated flow + rated rejection are listed.

##### Real-world derating

At plant conditions, performance differs:

- **Temperature** — flow rises 3 % per °C above 25, drops 3 % per °C below
- **Pressure** — flow proportional to NDP
- **Salinity** — higher feed TDS → higher osmotic pressure → lower flow
- **Fouling** — surface obstruction reduces effective area
- **Age** — membrane compaction reduces flow over time

##### Mass-transfer coefficient (MTC)

The element's "permeability constant", normalised to 25 °C and design pressure:

  MTC = J_w / (NDP × A)

where J_w is permeate flow (L/h), A is membrane area (m²). Used in normalisation calculations to compare performance across operating conditions.

##### Fouling factor

A "running" reduction applied to design flow:

- Year 1: 1.0 (new)
- Year 2: 0.85
- Year 3: 0.7

Account for this in design — system sized for end-of-life flow, runs faster than design when new.

##### Recommendations

When picking a membrane for a new application:

1. Pull datasheets from multiple suppliers (Hydranautics, DuPont/Filmtec, Toray, Lewabrane)
2. Run vendor projection software (RO-Pro, IMSDesign, WAVE) with actual feedwater analysis
3. Compare predicted permeate quality, recovery, energy
4. Verify pretreatment requirements (especially SDI₁₅)
5. Consider availability + shipping (replacements may be needed unexpectedly)

_Source: Hydranautics Engineering Manual; Hadron RO Performance calc._

---

## RO-201 RO System Design & Operation

| Field | Value |
|---|---|
| Course id | `c-ro-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | RO-101 |
| Linked app tools | RO Performance; LIMS |

**Summary:** Array design, recovery vs concentration polarisation, energy recovery, daily operator practice.

**Learning outcomes:**

- Design a 2-stage 75 % recovery array
- Calculate ΔP, recovery, salt passage
- Set a normalisation routine
- Apply the 15 % flux / 15 % salt / 10–15 % ΔP rules

**Sources cited:**

- Hydranautics IMS Design
- DuPont WAVE software documentation
- Hadron RO Performance Calc

### RO-201 / m1: Array design (60 min)

_Module summary:_ 2:1 array, 75 % recovery, 6-element vessels — the typical brackish design.

_Outline:_

- Recovery vs concentration polarisation
- Element ΔP limits
- Ratio between stages

#### Lesson body (305 words)

##### The 2:1 brackish array

Standard design for 75 % recovery brackish water RO:

- Stage 1: 2 pressure vessels in parallel (e.g. 6 elements each)
- Stage 2: 1 pressure vessel (also 6 elements)
- Concentrate from stage 1 → feed to stage 2

Each stage has less feed flow than the one before it, and slightly lower pressure, because pressure is lost through each stage unless an inter-stage booster pump is fitted. The downstream stage sees concentrated, slower-moving feed; rejection per stage drops; overall system rejection still 99 %.

##### Recovery and concentration polarisation

At the membrane surface, the velocity drops and salts accumulate (concentration polarisation). The local concentration is higher than bulk; scaling potential rises.

Design rule: cross-flow velocity > 0.1 m/s at every element. Below that, polarisation factors > 1.2 and scaling kicks in.

##### Element ΔP limits

Each element has a maximum allowable ΔP (typically 1.0 bar) and a maximum cumulative ΔP per pressure vessel (typically 3.5 bar). Above these, the element creases / telescopes / breaks.

A bank running at full recovery hits these limits when fouled — clean it (CIP). Spiral-wound RO elements cannot be backwashed.

##### Stage ratio

For 75 % recovery, stage ratio (Q_stage1 : Q_stage2) is typically 2:1. For higher recovery (85 %), need a 3-stage array such as 3:2:1 or 4:2:1. Vendor projection software optimises the ratio for membrane area, energy, and end-of-life performance.

##### Brackish vs seawater

| Variable | Brackish | Seawater |
|---|---|---|
| Feed TDS | 1 000–10 000 mg/L | 35 000 mg/L |
| Operating pressure | 8–25 bar | 50–80 bar |
| Recovery | 75–85 % | 35–50 % |
| SEC | 0.3–0.8 kWh/m³ | 2.5–4 kWh/m³ |
| Energy recovery | optional | mandatory (PX) |

_Source: Hydranautics IMS Design (online); DuPont WAVE software._

---

### RO-201 / m2: Energy recovery (45 min)

_Module summary:_ Pressure-exchanger devices in seawater RO.

_Outline:_

- ERI PX devices
- Turbine-based recovery
- SEC kWh/m³

#### Lesson body (266 words)

##### Why energy recovery for seawater

A seawater RO at 60–70 bar feed pressure, 40 % recovery: 60 % of feed leaves as concentrate at near-feed pressure. That high-pressure concentrate carries 60 % of pumping energy to the drain — 2–3 kWh/m³ permeate equivalent.

Energy recovery devices (ERDs) capture that pressure and apply it back to the feed:

##### ERI Pressure Exchanger (PX)

Rotary positive-displacement device:
- High-pressure concentrate enters one end
- Low-pressure feed enters the other
- The two streams swap position via rotating ducts
- Pressure transferred at 95–98 % efficiency

Modern seawater RO with PX: SEC 2.0–2.5 kWh/m³ — ~ half of pre-PX systems.

##### Turbine-based ERDs

Older technology. Pelton wheel or reverse-pump on the concentrate, mechanically coupled to the high-pressure feed pump shaft.

Efficiency 75–85 %; simpler, less expensive than PX, but lower energy savings.

##### Where ERDs aren't economic

Brackish RO (low pressure, low recovery) doesn't need ERD — energy recovery would be < 0.1 kWh/m³, not worth capital.

ERDs become economic above ~ 30 bar feed pressure and ~ 50 % recovery. Below that, throttling concentrate is cheap enough.

##### SEC (specific energy consumption)

Industry benchmark:

| Application | SEC kWh/m³ permeate |
|---|---|
| Brackish water (1 000 ppm) | 0.3–0.5 |
| Brackish water (5 000 ppm) | 0.6–1.0 |
| Seawater (with PX) | 2.0–3.0 |
| Seawater (no PX) | 4.5–6.0 |
| Wastewater reuse | 0.5–1.5 |

Real plant SEC depends on permeate quality, feed temperature, fouling, and ancillary loads (pumps, controls).

_Source: ERI PX brochures; IDA Desalination Yearbook; Wilf — _Membrane Desalination Technology__.

---

### RO-201 / m3: Daily operation (60 min)

_Module summary:_ CIP triggers, normalisation, fouling diagnosis.

_Outline:_

- Normalised flow, salt passage, ΔP
- 15 / 15 / 15 rules
- Profiling first vs last vessel

#### Lesson body (275 words)

##### Daily routine

Operator checks every shift:

- **Permeate flow** (per stage)
- **Pressure**: feed, interstage, concentrate, permeate
- **Conductivity**: feed, permeate, concentrate
- **Temperature**: feed
- **pH**: feed
- **Free Cl** — must be zero
- **Turbidity / SDI** of feed (if measured)
- **Antiscalant pump** (visual confirmation of dose)

##### Normalisation

Raw plant numbers need to be _normalised_ to a reference temperature and pressure to spot true trends. Three normalised metrics:

###### Normalised flow
  Q_n = Q_actual × (NDP_design / NDP_actual) × (TCF_25 / TCF_actual)

TCF = temperature correction factor (1.0 at 25 °C, 1.03 at 26, 0.97 at 24, etc.).

###### Normalised salt passage
  SP_n = SP_actual × (Q_actual / Q_ref) × (C_ref / C_actual)

###### Normalised ΔP
  ΔP_n = ΔP_actual × (Q_design / Q_actual)²

##### The 15 / 15 / 15 rules

Common cleaning triggers:

- Normalised flow drops 15 % vs initial
- Normalised salt passage rises 15 % vs initial
- Normalised ΔP rises 10–15 % vs initial

Any one trigger → CIP (cleaning in place).

##### First vs last vessel profiling

Take samples at:
- Each element's permeate (via probe)
- Concentrate at each stage exit

Compare first-stage to last-stage:
- ΔP rising on stage 1 only → particulate fouling
- Salt passage rising on stage 2 only → scaling on tail-end
- Both rising → biofouling (biofilm spreads through all stages)

##### When in doubt — autopsy

Pull a stage-2 element after 6+ months service. Cut, photograph, lab-analyse:
- Surface deposits (FTIR, EDS)
- Microbial counts
- Permeability test post-clean

The autopsy report informs cleaning frequency + chemistry.

_Source: Hydranautics TSB-107; DuPont WAVE; Hadron RO Performance Calc._

---

### RO-201 / m4: Hadron RO calc walk-through (25 min)

_Module summary:_ Calculate recovery and concentrate TDS for a real plant.

_Outline:_

- Capture feed flow, permeate flow, conductivities
- Run RO Perf calc
- Compare vs vendor-specified normalisation

#### Lesson body (373 words)

##### Setting up the worked example

The Hadron RO Performance calc takes:

- Feed flow + permeate flow → recovery
- Feed conductivity + permeate conductivity → rejection
- Feed pressure + concentrate pressure → ΔP
- Feed temperature → TCF correction

##### Worked example

**Plant data:**
- Feed: 4 200 mg/L TDS, 8 m³/h, 22 °C, 14 bar
- Permeate: 80 mg/L TDS, 6 m³/h, 0.5 bar
- Concentrate: 11 bar (back-pressure)

**Calc:**
- Recovery R = 6 / 8 = 75 %
- Rejection: feed = 4 200 mg/L; concentrate (mass balance) = (4 200 × 8 − 80 × 6) / (8 − 6) = 16 560 mg/L
  Average feed-concentrate = (4 200 + 16 560) / 2 = 10 380 mg/L
  Rejection = (1 − 80 / 10 380) × 100 % = 99.2 %
- ΔP across array = 14 − 11 = 3 bar
- Osmotic pressure (avg feed-conc) ≈ 0.7 × (10 380/1 000) = 7.3 bar
- NDP = (P_feed − ΔP/2 − P_perm) − (π_feed_avg − π_perm)
       = (14 − 1.5 − 0.5) − (7.3 − 0.06) = 4.7 bar

The system is running at low NDP — feed pressure could be raised to drive higher flux, but check antiscalant + ΔP first.

##### Compare to vendor-specified normalisation

Vendor projection at 25 °C, 14 bar feed: 7 m³/h permeate, 30 mg/L. Real plant at 22 °C: 6 m³/h, 80 mg/L.

Temperature-corrected expected flow at 22 °C = 7 × 0.91 = 6.37. Real = 6 → 6 % below normalised.
Salt passage actual vs expected = 80 / 30 = 2.7× → 170 % above expected.

This pattern — salt passage far above expected, with only a small loss of flow — does not look like fouling. It points to membrane damage (for example chlorine attack) or to a leaking O-ring or brine seal. Probe each pressure vessel to find the element with high permeate conductivity before you plan any CIP.

##### When to call the membrane supplier

When normalised performance has degraded > 20 % from design and three CIP cycles haven't recovered it. Element replacement may be needed; supplier autopsy can confirm.

_Source: Hadron RO Performance Calc; Hydranautics IMS Design; DuPont WAVE._

---

## RO-202 Pretreatment & Antiscalant Selection

| Field | Value |
|---|---|
| Course id | `c-ro-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | RO-101 |
| Linked app tools | RO Performance; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); LSI / RSI Index |

**Summary:** Pretreatment is 80 % of RO success. SDI, chlorine removal, antiscalant chemistry and dose calculation.

**Learning outcomes:**

- Run an SDI₁₅ test and read it
- Specify GAC vs SBS for de-chlorination
- Pick an antiscalant for the dominant scale
- Calculate antiscalant dose from feed flow + speciation

**Sources cited:**

- Hydranautics TSB-107
- AvistaTech antiscalant manuals

### RO-202 / m1: Pretreatment train (45 min)

_Module summary:_ Coagulation → MMF → cartridge → de-chlor → antiscalant.

_Outline:_

- Multimedia filter for SDI control
- 5 µm cartridge final guard
- SBS or GAC for chlorine

#### Lesson body (293 words)

##### Why pretreatment is everything

A polyamide membrane is a delicate film. Three things destroy it:

- Particulates (scratch, plug feed channels)
- Chlorine / oxidants (chemical attack on PA film)
- Scale (precipitates onto membrane surface)

Pretreatment removes all three before they reach the membrane.

##### The standard pretreatment train

For brackish water RO:

1. **Multimedia filter (MMF)** — 5–15 µm cutoff. Reduces TSS to < 1 mg/L, SDI₁₅ to < 3.
2. **Cartridge filter** — 5 µm nominal. Final guard against particulate breakthrough.
3. **Antiscalant injection** — phosphonate or polymer at 3–6 mg/L
4. **Dechlorination** (if free Cl present in feed) — SBS or GAC
5. **pH adjustment** (sometimes) — drop to 5.5–6.5 for CaCO₃ scale control
6. **High-pressure pump** → membrane

For seawater:
- Pre-screening (1 mm)
- Coagulation + flocculation
- DAF or sedimentation
- Multimedia + cartridge
- Chlorination of the intake to control biological growth, followed by dechlorination before the membranes
- _Then_ dechlorination
- Antiscalant
- HP pump

For wastewater reuse:
- MBR or UF as fine pre-treatment
- Cartridge filter
- pH + antiscalant
- HP pump (lower pressure than seawater, similar to brackish)

##### Multimedia filter detail

Standard SA design:
- 1.5–2 m bed depth
- Anthracite (1.0–1.2 mm) + silica sand (0.5–0.7 mm) + sometimes garnet (0.3 mm)
- Underdrain: Leopold or nozzle plate
- Filtration rate 8–12 m/h
- Backwash with air + water, at a water rate of 30–50 m/h
- Typical service interval 24–48 h

##### Final guard cartridge

- 5 µm nominal (or 1 µm absolute for sensitive applications)
- Pleated polypropylene or string-wound cellulose
- ΔP at clean: 0.1 bar; replace at 1.0–1.5 bar
- Disposable (not cleaned) — change every 1–4 months

_Source: Hydranautics TSB-107; AWWA M46._

---

### RO-202 / m2: SDI / MFI / fouling indices (45 min)

_Module summary:_ SDI₁₅ < 3 for membrane life. How to test it and what to do if it's high.

_Outline:_

- SDI₁₅ apparatus & procedure
- MFI as alternative
- Cleaning vs upgrading pretreatment

#### Lesson body (265 words)

##### SDI₁₅ — the membrane fouling proxy

Silt Density Index is the standard measure of particulate fouling potential:

  SDI₁₅ = 100 × (1 − t_initial/t_final) / 15 min

where t is the time to filter 500 mL through a 0.45 µm filter under 2.1 bar feed pressure.

##### Targets

- SDI₁₅ < 3 — design target for membrane RO
- SDI₁₅ < 5 — operational maximum
- SDI₁₅ > 5 — pretreatment failing; membranes will foul rapidly

##### How to test

1. Filter at 2.1 bar through fresh 0.45 µm membrane
2. Note time for first 500 mL
3. Continue filtering for 15 minutes
4. Note time for last 500 mL (after 15 min)
5. Calculate SDI₁₅

The ratio of times indicates how much the filter clogged during the test — surrogate for membrane fouling rate.

##### Modified Fouling Index (MFI)

More rigorous than SDI:
- Measures filtration rate over time
- Identifies fouling type (cake, blocking, intermediate)
- Better predictor of actual membrane fouling
- Used by some specialists; SDI more common operationally

##### When SDI rises

Causes:
- Pretreatment performance drift (MMF needs cleaning, cartridge change)
- Source-water turbidity rise (storm, algal bloom)
- Coagulant programme change

Response:
- Check MMF effluent SDI separately from system feed
- Replace cartridge filter
- Increase pretreatment dose
- Worst case: upgrade pretreatment (UF instead of MMF)

##### Cleaning vs upgrading

If SDI₁₅ trends upward over months but pretreatment is intact: source water has changed — consider permanent upgrade. If a single excursion: short-term action, find cause, restore.

_Source: ASTM D4189-95 (SDI test method); Hydranautics TSB-107._

---

### RO-202 / m3: Antiscalant chemistry (45 min)

_Module summary:_ Phosphonates, polymers, blends. When phosphonate is wrong (Sr/Ba).

_Outline:_

- HEDP, ATMP, PBTC
- Acrylates and copolymers
- Vendor projection software

#### Lesson body (262 words)

##### Why antiscalant matters

At 75 % recovery, sparingly soluble salts in the feed concentrate 4× in the reject. CaCO₃, CaSO₄, BaSO₄, SrSO₄, silica all approach or exceed solubility.

Without antiscalant, calcium scale forms on the membrane within days and rejection collapses.

##### The chemistry

Antiscalants don't prevent _saturation_ — they prevent _crystallisation_:

- **Threshold inhibition** — small dose (mg/L) stabilises supersaturated solution by adsorbing onto incipient crystal nuclei
- **Dispersion** — keeps any precipitate suspended, away from membrane surface

##### Major antiscalant chemistries

###### Phosphonates
- HEDP, ATMP, PBTC
- Most cost-effective for CaCO₃, calcium phosphate
- 2–6 mg/L typical
- Risk: form Ca-phosphonate scale at very high concentration; use dilute brine

###### Polymers
- Polyacrylates, AA-AMPS copolymers
- Better for silica, iron oxide, heavy metals
- Higher cost; 3–8 mg/L typical
- More forgiving of overfeed

###### Blends
- Most commercial products are phosphonate + polymer + dispersant
- Vendor will run feedwater analysis through projection software (Vitec, AquaWorks, Pretreat-Plus)

##### When phosphonate is wrong

- High Sr / Ba in feed → use polymer
- Very high silica (> 100 mg/L) → use polymer
- Very high iron / Mn → use polymer + dispersant
- Effluent reuse with high organics → use polymer (phosphonate fouls quickly)

##### Testing dose

Vendor tools predict the minimum dose for your feedwater. Real-world: start at vendor recommendation + 25 % safety, monitor scaling indicators, optimise downward over 6 months.

Operational dose typically 3–6 mg/L. Don't underdose — scaling damage is permanent.

_Source: Avista Technologies — Antiscalant Manual; Hydranautics — Antiscalant Selection Guide._

---

### RO-202 / m4: Dose calculation (25 min)

_Module summary:_ Use the Hadron Coagulants / Dosage calc to verify the projected dose.

_Outline:_

- Feed flow × dose mg/L → kg/day
- Adjust for product strength + density
- Pump cal in mL/min

#### Lesson body (275 words)

##### Calculating dose

Dose target × feed flow = mass per time. Use the Hadron Coagulants / Dosage calc:

- Plant feed flow: 100 m³/h
- Antiscalant dose: 4 mg/L
- Active strength: 50 % (most antiscalants are sold as 50 % or 100 % active solutions)
- Density: 1.10 kg/L

Daily mass of active = 100 × 24 × 4 = 9.6 kg/d
Daily as-delivered (50 % product) = 9.6 / 0.5 = 19.2 kg/d
Daily volume = 19.2 / 1.10 = 17.5 L/d
Pump rate = 17.5 / 24 = 0.73 L/h = 12.1 mL/min

##### Verification

Catch the dosing pump output for 1 minute in a measuring cylinder. Should match calculated mL/min.

##### Pump selection

- Diaphragm metering pump for low-flow accuracy (Pulsafeeder, Grundfos)
- Set turn-down range 5–100 % so flow can vary with seasonal feed
- Pump on level switch alarm — empty antiscalant tank should sound alarm before membrane sees clean feed

##### Dilution / pre-mix

Many antiscalants are 50–100 % active. Dilute 1:10 with permeate (not raw water — risk of seeding crystals from raw water minerals into the antiscalant tank) for easier metering.

##### Storage life

- Most antiscalants stable 12 months from manufacture
- Date-stamp every drum on receipt
- FIFO usage
- Visual: discoloured / precipitated product → reject

##### Safety

- Many antiscalants are acidic (often pH 2–4), but it depends on the product: check the SDS
- Skin contact = irritation
- Eye contact = serious
- Required PPE: nitrile gloves + splash goggles for transfers
- SDS in Hadron LIMS Documents

_Source: Hadron Coagulants Calculator; Avista / GE / Hydranautics antiscalant SDS._

---

## RO-301 Performance Monitoring & CIP

| Field | Value |
|---|---|
| Course id | `c-ro-301` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | RO-201, RO-202 |
| Linked app tools | RO Performance; LIMS |

**Summary:** Normalisation theory, fouling diagnosis, CIP recipes, replacement planning.

**Learning outcomes:**

- Normalise plant data to T = 25 °C, design pressure
- Diagnose biofouling vs scaling vs particulate
- Specify low-pH vs high-pH CIP and contact time
- Build a 3-year membrane replacement schedule

**Sources cited:**

- Hydranautics — CIP guide
- DuPont — Membrane Cleaning bulletin

### RO-301 / m1: Normalisation in detail (50 min)

_Module summary:_ Why raw plant numbers lie, and how to extract the trend.

_Outline:_

- Temperature correction factor
- Pressure correction
- Flow correction

#### Lesson body (294 words)

##### Why normalise

Raw RO plant data is misleading. Run pressure changes by flow demand. Temperature swings by season. Feed salinity by source. Without normalising, you can't tell genuine fouling from operational drift.

##### The three normalised metrics

###### Normalised permeate flow
Adjusts for:
- Temperature (TCF — flow rises with T)
- Net Driving Pressure (NDP)

  Q_n = Q_actual × (NDP_ref / NDP_actual) × (TCF_ref / TCF_actual)

Plot Q_n over time. Falling → membrane fouling.

###### Normalised salt passage
Adjusts for:
- Permeate flow (membrane "leaks" more salt at low flow)
- Feed-side salinity (higher feed → higher SP)

  SP_n = SP_actual × (Q_actual / Q_ref) × (C_ref / C_actual)

Plot SP_n over time. Rising → membrane damage or scaling allowing leakage.

###### Normalised ΔP
Adjusts for:
- Flow (ΔP scales with Q²)

  ΔP_n = ΔP_actual × (Q_ref / Q_actual)²

Plot ΔP_n over time. Rising → particulate or biological fouling between elements.

##### TCF (temperature correction factor)

  TCF = e^(2640 × (1/298 − 1/(273+T)))

At 20 °C: 0.85
At 25 °C: 1.00
At 30 °C: 1.18

So a 20 °C plant runs 15 % below 25 °C normalised flow on temperature alone. Don't blame fouling for what's just the season.

##### Pressure correction

NDP = (P_feed − ΔP/2 − P_perm) − (π_feed_avg − π_perm)

At lower feed pressure, NDP is lower, flow is lower. The normalisation factor brings it back to design.

##### Plant data acquisition

Modern RO has SCADA logging:
- Every parameter every minute
- Daily extracts to spreadsheet / database
- Trend plots (per stage)
- 30-day moving average

Without good data acquisition, normalisation is impossible. Old plants with paper logs simply can't normalise — first upgrade to digital before any optimisation.

_Source: Hydranautics IMS Design + TSB-107; DuPont WAVE._

---

### RO-301 / m2: Fouling diagnosis (50 min)

_Module summary:_ Pattern of ΔP / flow / salt-passage tells you the fouling type.

_Outline:_

- Biofouling: ΔP up, flow down, salt passage stable
- Scaling: salt passage up, flow down
- Particulate: ΔP up, salt passage stable
- Oxidation: salt passage up only

#### Lesson body (234 words)

##### Reading the fouling pattern

Different fouling types produce distinctive patterns in the three normalised metrics:

###### Biofouling
- ΔP_n rises (biofilm thickens between elements)
- Q_n drops (surface obstruction)
- SP_n stable or slowly rising
- Usually starts in the lead elements, where the nutrients arrive first, and then spreads through the system

###### Scaling
- ΔP_n stable or slow rise
- Q_n drops sharply
- SP_n rises (defects in scale layer let salt through)
- Worse on tail end (highest concentration)

###### Particulate fouling (silt, colloidal)
- ΔP_n rises (cake on lead element)
- Q_n drops
- SP_n stable
- Worse on stage 1 (catches everything first)

###### Oxidation damage
- Q_n stable or higher (chlorine attack opens up membrane)
- SP_n rises sharply
- ΔP_n stable
- Often spotted within hours of free-Cl excursion

###### Membrane compaction (age)
- Q_n drops gradually over years
- SP_n stable
- ΔP_n stable

##### Stage-by-stage diagnosis

Profile each stage to localise:

- Lead-stage flow normal, tail-stage flow low → scaling (concentrating)
- Lead-stage ΔP high → particulate (catches solids first)
- All stages flow drop → biofouling (spreads everywhere)

##### Confirmation

- Pull representative element after 6+ months
- Visually inspect (sticky biofilm? hard scale? oily deposits?)
- Lab analysis (FTIR, EDS, viable counts)
- Test cleaning recipes on lab-scale before full plant CIP

_Source: Hydranautics — Biofouling Solutions; DuPont — Membrane Cleaning Guide._

---

### RO-301 / m3: CIP recipes (50 min)

_Module summary:_ High-pH for organics/bio, low-pH for scale, sequence and timing.

_Outline:_

- High-pH: NaOH ± SDS or Na₄EDTA
- Low-pH: HCl or citric
- 30–60 min recirculation
- Soak overnight if heavy fouling

#### Lesson body (313 words)

##### CIP categories

Two main cleanings, sometimes combined:

###### High-pH (alkaline) clean — for organics and biological fouling
- 0.1–0.2 % NaOH (pH 11–12)
- ± 0.1 % Na₄EDTA (chelant for organic + iron-organic complexes)
- ± 0.05 % SDS or biocide (deep-clean biofilm)
- Temperature 30–35 °C (max 45 °C for TFC)
- 30–60 min recirculation

###### Low-pH (acid) clean — for scale
- 0.2 % HCl or 2 % citric acid (pH about 2; never below the membrane maker's limit)
- Or 1 % oxalic for iron scale
- Temperature 30–35 °C
- 30–60 min recirculation

###### Combined clean (biofouling with scale layer)
- High-pH first
- Drain, rinse to neutral
- Low-pH second
- Drain, rinse, return to service

##### CIP equipment

A dedicated CIP rig:
- Cleaning solution tank (large enough to fill the pressure vessels and the pipework, with about 20 % spare)
- Heater (steam coil or electric)
- Recirculation pump (sized for membrane manufacturer's recommended flow)
- pH probe + temperature gauge

##### Cleaning sequence

1. Take RO offline, isolate from feed
2. Drain feed channel, fill with permeate
3. Heat to 30–35 °C, dose cleaning chemistry
4. Recirculate at low pressure (typically 1.5–4 bar, low enough that almost no permeate is produced)
5. Soak overnight if heavy fouling
6. Drain, rinse with permeate until pH neutral
7. Performance test at design conditions

##### Frequency

- Light fouling environment: 2–4 cleanings per year
- Heavy fouling (effluent reuse, surface water): 6–12 per year
- Each clean takes 4–24 h

##### When clean doesn't work

If three CIPs in succession don't restore performance to within 90 % of normalised baseline, membrane is at end-of-life. Replacement strategy: stagger over 2–3 years (replace stage 2 first, since it sees worst conditions; rotate stage 1 elements to stage 2 next round).

_Source: Hydranautics CIP Guide; DuPont — Membrane Cleaning Bulletin._

---

### RO-301 / m4: Replacement planning (30 min)

_Module summary:_ Use last-stage element ΔP to predict end-of-life.

_Outline:_

- Last-stage ΔP rises first
- Stagger replacement over 3 years
- Used-element autopsy benefits

#### Lesson body (305 words)

##### Predicting membrane life

A membrane element typically lasts 3–7 years in brackish water RO. Key indicators of approaching end-of-life:

- Normalised flow > 25 % below initial after CIP
- Salt passage > 2× initial after CIP
- Visible damage (creasing, telescoping, brown deposits not removable)
- Element ΔP > 1.0 bar individual

##### End-of-life ΔP signature

The "last-stage ΔP rises first" pattern is universal:
1. Stage 2 elements see highest concentration
2. Scaling / biofouling begins there
3. ΔP rises across stage 2
4. Cleaning recovers some but not all
5. Eventually stage 2 is saturated; replace

##### Stagger replacement

The cheapest strategy:
- Year N: replace stage 2 elements (move new to stage 2)
- Year N+1: replace stage 1 elements (move stage 1 from year N-1 to stage 2)
- Year N+2: repeat

Result: each element sees ~3 years stage 1 + ~2 years stage 2. Whole system rotated every 2–3 years at half-cost-per-year of replacing all annually.

##### Used-element autopsy

Don't throw away a failed element. Send for autopsy:
- Surface: visual + optical microscopy
- Salts: XRD + EDS
- Organics: FTIR
- Bio: viable count + microscopic morphology
- Membrane condition: dye penetration test, lab-scale flow test

The autopsy report tells you _why_ it failed, so you can fix the cause for the next set.

##### Disposal

Used membranes are mostly polypropylene + polyamide:
- Cleaned, dried → low-grade plastic recycle
- Or landfill (general waste) if free of process contaminants
- Some specialist recyclers reclaim membrane elements for industrial filter use (rough applications)

##### Replacement specs

When buying:
- Same vendor + spec where possible (avoids re-piping, re-projection)
- If switching vendor: run new projection
- Verify membrane area, geometry, performance ratings
- Check warranty terms

_Source: Hydranautics + DuPont end-of-life guides; IDA Yearbook membrane longevity studies._

---

