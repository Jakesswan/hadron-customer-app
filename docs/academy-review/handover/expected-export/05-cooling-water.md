# Track: Cooling Water (`track-cooling`)

_Cooling towers & closed-loop systems_

5 courses.

- [COOL-101 — Cooling Tower Fundamentals](#cool-101-cooling-tower-fundamentals)
- [COOL-201 — Scale, Corrosion & Biofouling Control](#cool-201-scale-corrosion-biofouling-control)
- [COOL-202 — Cooling System Dynamics: Water Balance, Cycles & Control](#cool-202-cooling-system-dynamics-water-balance-cycles-control)
- [COOL-301 — Optimisation & Cycle Management](#cool-301-optimisation-cycle-management)
- [COOL-302 — Cooling System Deposition & Corrosion](#cool-302-cooling-system-deposition-corrosion)

---

## COOL-101 Cooling Tower Fundamentals

| Field | Value |
|---|---|
| Course id | `c-cool-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | none |
| Linked app tools | Cooling Tower; LSI / RSI Index |

**Summary:** Open recirculating cooling, evaporation losses, drift, blowdown and cycles of concentration. The numbers that decide a tower's economics.

**Learning outcomes:**

- Calculate evaporation, drift, blowdown and make-up
- Set a cycles-of-concentration target
- Read a cooling tower mass balance
- List the LSI / Ryznar implications of high COC

**Sources cited:**

- Nalco Water Handbook (2nd ed.) — Cooling chapters
- Cooling Technology Institute (CTI) bulletins

### COOL-101 / m1: How a cooling tower works (40 min)

_Module summary:_ Counterflow, crossflow, induced vs forced draft. The hot side, the cold side and the evaporator in between.

_Outline:_

- Wet-bulb approach
- Range and approach
- Counterflow vs crossflow fill

#### Lesson body (307 words)

##### How a cooling tower works

A cooling tower removes heat from a process by exposing recirculating water to ambient air. Heat transfer occurs by:

- **Sensible heat** transfer (water → air, by temperature difference) — small contribution
- **Latent heat** of evaporation — about 90 % of total cooling

Each kg of water that evaporates removes ~ 2 270 kJ from the bulk water (latent heat of vaporisation). Hot water cools, cool water gets pumped back to process.

##### The two basic types

###### Counterflow
Water falls vertically through the fill; air drawn upward by induced-draft fan. Most efficient — exit air is closest to entering water temperature.

###### Crossflow
Water falls vertically, air flows horizontally across. Easier to maintain, less efficient. Common on smaller commercial / HVAC towers.

###### Induced vs forced draft
- Induced (fan at top, pulling air through) — more common, prevents recirculation of saturated air
- Forced (fan at bottom, blowing air through) — older / smaller designs, prone to ice in cold climates

##### Wet-bulb approach and range

Two key design temperatures:

- **Range** (R) = Temperature drop across tower = T_in − T_out (typically 5–15 °C)
- **Approach** (A) = Cold water temp − wet-bulb temp (typically 3–8 °C)

The lower the approach, the bigger and more expensive the tower. South African design typically targets approach = 5 °C at design wet-bulb (e.g. 22 °C → cold water 27 °C).

##### Counterflow vs crossflow fill

Modern counterflow towers use either:
- **Splash fill** — slats arranged so droplets break and form film. Robust, fouling-tolerant.
- **Film fill** — corrugated PVC sheets, water flows as film. 2–3× more efficient, but can plug if water dirty.

Industrial / utility towers usually film fill; chiller plants on dirty water often splash.

_Source: Nalco Water Handbook Ch 18; Cooling Technology Institute (CTI) bulletins._

---

### COOL-101 / m2: The mass balance (45 min)

_Module summary:_ E + D + B = M. Cycles = M / B. Numbers operators must know cold.

_Outline:_

- Evaporation ≈ 1 % of recirc per 5.5 °C ΔT
- Drift 0.001 – 0.2 %
- Cycles 3–8 typical

#### Lesson body (309 words)

##### The mass balance

For every cooling tower:

  M = E + D + B

where:
- **M** = make-up water (added)
- **E** = evaporation (lost as vapour)
- **D** = drift (lost as entrained droplets in air stream)
- **B** = blowdown (intentionally wasted to control TDS)

##### Numbers operators must know

###### Evaporation
  E ≈ 1 % of recirculation flow per 5.5 °C of cooling range

This rule of thumb assumes that all the heat leaves by evaporation. The Cooling Tower tool and COOL-202 apply a factor of about 0.85 for the heat that leaves as warm air, so their figure is about 15 % lower.

For a tower with 1 000 m³/h recirc and 10 °C range:
  E ≈ 1 000 × (10/5.5) × 0.01 = 18 m³/h

###### Drift
Modern drift eliminators: 0.001–0.005 % of recirc flow. Old towers: 0.05–0.2 %. Drift carries salts at full recirc concentration (so high-cycle operation amplifies salt loss to environment).

###### Blowdown
Blowdown is the controllable variable. Set by required cycles of concentration:

  B = E / (cycles − 1)

For 5 cycles: B = 18 / 4 = 4.5 m³/h.

##### Cycles of concentration (COC)

COC measures how concentrated the recirc water is relative to make-up:

  COC = TDS_recirc / TDS_makeup
       = Cl_recirc / Cl_makeup
       = Conductivity_recirc / Conductivity_makeup

Chloride is the favourite tracer (conservative, easy to measure, no scaling).

Typical operation:
- 3 cycles: very generous blowdown, low scaling risk
- 5 cycles: target for most installations
- 8+ cycles: aggressive operation, requires advanced chemistry

##### Why operators stare at conductivity

Recirc conductivity is the everyday proxy for cycles. Plant has:
- Make-up: 50 mS/m
- Recirc target: 250 mS/m → 5 cycles
- Conductivity-based blowdown valve opens when recirc > 270, closes when < 230

_Source: Nalco Water Handbook Ch 18; Hadron Cooling Tower Calculator._

---

### COOL-101 / m3: Why cycles matter (40 min)

_Module summary:_ Higher cycles = less make-up + chemical, but at a scaling/corrosion price.

_Outline:_

- Higher cycles cut blowdown: B = E ÷ (C − 1)
- LSI/RSI at 5× cycles
- Practical economic optimum

#### Lesson body (299 words)

##### Higher cycles = lower water + chemicals

Raising the cycles cuts blowdown sharply, because blowdown = evaporation ÷ (cycles − 1). That reduces:
- Make-up water consumed (assuming same evaporation)
- Chemicals consumed (proportional to blowdown)
- Effluent produced (and tariff if water is purchased)

For a 1 000 m³/h tower at 5 °C range, evaporation is about 9.1 m³/h. Going from 3 to 6 cycles cuts blowdown from 4.5 to 1.8 m³/h — a saving of 2.7 m³/h, 65 m³/d, or about 24 000 m³/y. Blowdown falls by 60 % and make-up by 20 %.

##### ... but at a chemistry price

Each doubling of cycles concentrates dissolved species 2×:
- Hardness, alkalinity, chloride, silica, sulfate all double
- LSI (Langelier Saturation Index) climbs sharply
- Silica may exceed 150 mg/L → silicate scale (very hard to remove)

Practical limits:
- LSI < +2.5 with polymer + acid feed
- Total silica < 150 mg/L
- Conductivity < 4 000 µS/cm (Cu/Zn corrosion otherwise)

##### LSI / RSI implications

For 50 mg/L Ca, 70 mg/L alkalinity, pH 7.5 make-up:
- 3 cycles: 150 / 210 / pH ~ 8.0 → LSI ~ +0.5 (mild scale risk)
- 5 cycles: 250 / 350 / pH ~ 8.3 → LSI ~ +1.3 (scale risk, polymer essential)
- 8 cycles: 400 / 560 / pH ~ 8.5 → LSI ~ +2.3 (acid-feed mandatory)

Use the Hadron LSI Calculator at each cycle to plot the trajectory.

##### Practical economic optimum

Cost optimum sits where:
- Water tariff savings = additional chemical + acid feed + membrane / fouling cost

For most SA installations:
- Municipal water: 5–6 cycles
- Borehole make-up: 4–5 cycles
- Treated effluent reuse: 3–4 cycles

_Source: Nalco Water Handbook Ch 18; CTI water-conservation papers; Hadron LSI Calc._

---

### COOL-101 / m4: Plant walk (15 min)

_Module summary:_ Use the Hadron Cooling Tower calc on a real installation.

_Outline:_

- Capture circulation, ΔT, makeup conductivity
- Run the calc → cycles, blowdown, evaporation
- Compare LSI before / after a cycle change

#### Lesson body (313 words)

##### A worked example using Hadron Cooling Tower calc

**Plant data:**
- Circulation rate: 1 200 m³/h
- ΔT (range): 7 °C
- Make-up conductivity: 50 mS/m
- Blowdown conductivity (current): 200 mS/m
- Drift loss factor: 0.02 %

**Run the calc:**
- Evaporation E = 1 200 × (7/5.5) × 0.01 = 15.27 m³/h
- Drift D = 1 200 × 0.0002 = 0.24 m³/h
- Cycles = 200 / 50 = 4×
- Blowdown plus drift = E / (cycles − 1) = 15.27 / 3 = 5.09 m³/h, so controlled blowdown B = 5.09 − 0.24 = 4.85 m³/h
- Make-up M = E + D + B = 15.27 + 0.24 + 4.85 = 20.36 m³/h

##### What if cycles climb to 6×?

- New blowdown target = 50 × 6 = 300 mS/m
- Blowdown plus drift = 15.27 / 5 = 3.05 m³/h (saves 2 m³/h vs 4×)
- M = 15.27 + 3.05 = 18.32 m³/h

Annual water saving = 2 × 24 × 365 = 17 520 m³/y. At R 25/m³, that's R 438 000/y.

##### The LSI implication

Run the Hadron LSI calc on:
- 4 cycles: Ca 200 mg/L, alk 280 mg/L → LSI ~ +1.0 (manageable with phosphonate)
- 6 cycles: Ca 300 mg/L, alk 420 mg/L → LSI ~ +1.7 (needs phosphonate + acid feed)

The 6× operation makes good economic sense if the chemical programme can hold the calcium in solution. Specify acid-feed (sulfuric or hydrochloric to drop pH 0.3–0.5) plus a phosphonate antiscalant.

##### Operator hand-over routine

- Read circulation flow, ΔT, make-up & blowdown conductivities
- Calculate E, B, M, cycles via Hadron Cooling Tower calc
- Compare against design / target
- Trend chemistry (hardness, alkalinity, silica) weekly
- Adjust blowdown setpoint quarterly as season changes wet-bulb

_Source: Hadron Cooling Tower Calculator; Nalco Water Handbook Ch 18._

---

## COOL-201 Scale, Corrosion & Biofouling Control

| Field | Value |
|---|---|
| Course id | `c-cool-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | COOL-101, CHEM-102 |
| Linked app tools | Cooling Tower; LSI / RSI Index; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** The chemical programme: scale inhibitors, corrosion inhibitors, biocides — and how to dose them via the Hadron Coagulants/Dosage tool.

**Learning outcomes:**

- Calculate LSI, Ryznar and Puckorius
- Specify a phosphonate / polymer scale programme
- Pick a corrosion inhibitor for steel + Cu/Zn
- Run an oxidising + non-oxidising biocide rotation

**Sources cited:**

- Nalco Water Handbook
- AWT Technical Reference
- Hadron LSI Calc

### COOL-201 / m1: Scale chemistry & control (60 min)

_Module summary:_ CaCO₃, CaSO₄, silica, calcium phosphate. Indices vs reality.

_Outline:_

- LSI / RSI / Puckorius / S&DSI
- Threshold inhibitors (HEDP, PBTC, AA-AMPS)
- Dispersants for silt + iron

#### Lesson body (281 words)

##### Why scale is bad

CaCO₃ scale on heat-exchanger tubes:
- 0.5 mm scale = 15–20 % loss of heat-transfer (insulating layer)
- Increases pumping head (rough surface)
- Localised under-deposit corrosion
- Hard to remove; chemical cleaning needed

Three scaling species dominate cooling water:

###### CaCO₃ (calcium carbonate)
The classic scale. Forms from saturated Ca + alkalinity at warm temperatures. Predicted by LSI.

###### CaSO₄ (calcium sulfate)
Solubility 2 000 mg/L; forms when high-Ca + sulfate together. Less common but harder to remove than CaCO₃.

###### Silica (SiO₂, MgSiO₃)
Forms above 150 mg/L. Glass-hard, almost impossible to chemically clean. Requires alkaline cleaning at high temperature.

###### Calcium phosphate (Ca₃(PO₄)₂)
Forms from phosphate-based programmes if Ca × PO₄ × pH product exceeds threshold. Avoidable by programme balance.

##### The four indices

- **LSI** (Langelier) — the standard, fresh water TDS < 500 mg/L
- **RSI** (Ryznar) — gives stability category from corrosive to scaling
- **PSI** (Puckorius) — empirical, for cooling water specifically (corrects for high-cycle effects)
- **S&DSI** (Stiff-Davis) — for high-TDS waters (> 4 000 mg/L)

Use the Hadron LSI calc which computes all four.

##### Threshold inhibitors

Phosphonates and polymers _suspend_ super-saturated species rather than letting them crystallise:

- **HEDP** (1-hydroxyethylidene-1,1-diphosphonic acid) — broad-spectrum, low cost
- **PBTC** (phosphonobutane tricarboxylic acid) — chlorine-stable, high-temperature stability
- **AA-AMPS** (acrylic acid–acrylamido sulfonic acid copolymer) — silica scale specialist

Typical dose 5–15 mg/L active in tower water.

##### Dispersants for silt and iron

Polymeric dispersants prevent agglomerated particulates depositing:
- Polyacrylate (low MW, anionic) for sludge dispersion
- Sulfonate copolymers for ferric / iron oxide
- 5–20 mg/L typical

_Source: Nalco Water Handbook Ch 18; AWT Technical Reference; Hadron LSI Calc._

---

### COOL-201 / m2: Corrosion control (60 min)

_Module summary:_ Mild steel + Cu + galvanised — three different problems, often one programme.

_Outline:_

- Anodic / cathodic / mixed inhibitors
- Phosphate-zinc, all-organic, molybdate
- Tolytriazole for Cu

#### Lesson body (339 words)

##### Three different problems

Most cooling systems have three different metals — mild steel (heat exchanger shells, piping), copper alloys (HX tubes), galvanised steel (tower casing and structure). Each corrodes by a different mechanism:

###### Mild steel
General + localised corrosion. Drivers: dissolved O₂, Cl⁻, SO₄, low pH, low alkalinity. Symptom: red rust on suction strainers; thin, sometimes pitted, surface.

###### Copper alloys (admiralty brass, 90/10 Cu/Ni)
Selective leaching (dezincification of brass), MIC, pitting under deposits. Drivers: free Cl₂ > 0.5 mg/L, NH₃, polysulfide. Symptom: green / blue corrosion product, pinhole leaks.

###### Galvanised steel (zinc on steel)
Sacrificial protection until zinc consumed. White rust forms on new galvanising when the pH is above about 8.3, especially in soft, low-alkalinity water. Symptom: white, waxy deposits on the galvanised surfaces.

##### Inhibitor types

###### Anodic inhibitors
Form passive film at the anode (where iron dissolves). Examples: nitrite, molybdate, orthophosphate, silicate.

Risk: under-dose creates _localised_ corrosion (pitting) rather than uniform — worse than no inhibitor at all.

###### Cathodic inhibitors
Form barrier film at the cathode (where O₂ + e⁻ → OH⁻). Examples: zinc, calcium phosphate, polyphosphate.

Lower risk of localised attack; usually combined with anodic for best protection.

###### Mixed inhibitors
Most modern programmes:
- **Phosphate-zinc** (anodic + cathodic) — broad-spectrum, classic
- **All-organic** (polymer + phosphonate + tolyltriazole) — phosphate-free, environmentally friendlier
- **Molybdate-based** — nitrite-zinc replacement; higher cost but excellent for soft water

##### Tolyltriazole for copper

Tolyltriazole (TTZ) and benzotriazole (BTZ) form chemisorbed films on Cu/Cu-alloy surfaces. Dose 1–3 mg/L active. Not optional in any system with Cu.

##### Programme verification

Mild-steel and copper coupons exposed in side-stream rack for 30–90 days. Mass-loss measurement → corrosion rate (mils per year, mpy; 1 mpy = 25 µm/y). For mild steel:

- < 2 mpy = excellent
- 2–5 mpy = acceptable
- > 5 mpy = unacceptable, programme review

Copper alloys corrode far more slowly: the target is under 0.2 mpy (5 µm/y), as in COOL-302.

_Source: Nalco Water Handbook Ch 18; NACE corrosion handbook; Hadron Service Reports._

---

### COOL-201 / m3: Microbiological control (60 min)

_Module summary:_ Algae, slime, sulfate-reducers and Legionella — and the rotation that keeps them in check.

_Outline:_

- Oxidising biocides: Cl₂, Br₂, ClO₂
- Non-oxidising: isothiazolone, glut, DBNPA
- Legionella risk assessment
- Dispersants and clean-out hits

#### Lesson body (323 words)

##### What lives in cooling water

Open recirculating cooling water at 30–45 °C is a perfect bioreactor. Common organisms:

- **Algae** (Chlorella, Cladophora) — green slime on tower fill, sunlit surfaces
- **Bacteria** (heterotrophs, _Pseudomonas_, _Sphaerotilus_) — slime / biofilm on heat exchanger tubes
- **Sulfate-reducing bacteria** (_Desulfovibrio_) — anaerobic in deposit underside; produce H₂S, drive MIC
- **Iron-oxidising bacteria** (_Gallionella_) — orange tubercles, MIC of mild steel
- **Legionella pneumophila** — health risk; aerosol infectious dose < 100 cfu

Biofilm is dramatically harder to inactivate than planktonic cells (1 000× the chlorine dose for same kill).

##### Oxidising biocides

- **Free chlorine** — cheap, effective, residual control, depleted by NOM. Maintain 0.5–1 mg/L free.
- **Bromine** (NaBr + Cl₂ → HOBr) — works at higher pH (HOBr pKa = 8.7 vs HOCl 7.5)
- **Chlorine dioxide** — strong, no THM formation, biofilm penetration. ~ 0.2 mg/L target.
- **Stabilised oxidants** (BCDMH, DBDMH tablets) — slow-release, automated.

##### Non-oxidising biocides

For periodic shock or where oxidising biocide ineffective:

- **Isothiazolone** (Kathon) — 2–10 mg/L, broad-spectrum
- **Glutaraldehyde** — 25–100 mg/L, fast-acting on planktonic
- **DBNPA** (2,2-dibromo-3-nitrilopropionamide) — fast kill, short half-life (hours)
- **THPS** (tetrakis hydroxymethyl phosphonium sulfate) — selective for SRB, biofilm-active

##### Legionella risk

Cooling towers must be assessed under OHS Act / SANS 893:
- Routine HPC < 10 000 cfu/mL
- Legionella < 1 000 cfu/L
- Quarterly verification

Risk-mitigation programme:
- Drift eliminators in good condition
- Free residual maintained 0.5+ mg/L
- Periodic shock chlorination (about 5 mg/L free chlorine held for 5–6 h, as in POT-303)
- Tower cleaning annually + after extended shutdown

##### Dispersants and clean-out

Biofilm shielded by EPS (extracellular polymeric matrix). Surfactants and polymeric dispersants help biocides reach the cells. Clean-out hits — high-dose biocide + dispersant + acid clean — once or twice per year.

_Source: Nalco Water Handbook Ch 18; HSE L8 ACoP — Legionella; SANS 893; AWT Technical Reference._

---

### COOL-201 / m4: On-site testing & dosing (45 min)

_Module summary:_ Daily / weekly tests, pump turn-down, alarm thresholds.

_Outline:_

- Conductivity-based blowdown
- ORP-based biocide
- Inhibitor residual via fluorescent tracer

#### Lesson body (273 words)

##### The daily / weekly / monthly cadence

###### Daily
- Visual: fill condition, water clarity, foam, scum
- Conductivity (proxy for cycles)
- pH
- Free chlorine residual at distribution point

###### Weekly
- Hardness, alkalinity (jar titrations)
- Total iron / manganese (post-corrosion proxy)
- Inhibitor residual (chemical-specific test kit or fluorescent tracer)

###### Monthly
- Full water analysis (Cl⁻, SO₄, SiO₂, total Fe, total Mn)
- Corrosion coupon mass-loss read
- HPC + Legionella sample

###### Quarterly
- Heat-exchanger inspection (deposit weight)
- Programme review with chemistry supplier

##### Conductivity-based blowdown

The standard control loop:
- Probe in basin or pumped sample line
- PLC / controller compares to setpoint
- Solenoid / motorised blowdown valve opens / closes

Setpoint = makeup_conductivity × target_cycles. Allow ±5 % deadband.

##### ORP-based biocide control

Oxidation-Reduction Potential (mV) tracks free oxidant residual. Target 600–700 mV ORP for adequate biocide. Below 500 → dose more; above 750 → reduce.

ORP probe needs cleaning monthly (deposit forms on platinum tip).

##### Inhibitor residual via fluorescent tracer

Modern programmes contain a fluorescent tracer (e.g. PTSA, sulfonated naphthol) at ratio matching the active:

- Trace fluorescence with online sensor
- Calculates residual inhibitor in real-time
- Auto-trims pump dose

This is a step-change in control vs traditional weekly residual testing — keeps residual at setpoint despite swings in load and blowdown.

##### Audit-ready records

Every test result, every dose change, every cleaning event logged in LIMS / Service Report. Cooling-water records are often the first thing an auditor asks for in a Legionella outbreak investigation.

_Source: Nalco Water Handbook Ch 18; Hadron Service Report; Hadron Calibration module._

---

## COOL-202 Cooling System Dynamics: Water Balance, Cycles & Control

| Field | Value |
|---|---|
| Course id | `c-cool-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | COOL-201 |
| Linked app tools | Cooling Tower; Unit Converters (M ↔ N ↔ ppm); Dosage Calculator (Cl, ClO₂, Coagulants, Skid) |

**Summary:** Every chemical decision on a cooling tower rests on one thing: knowing where the water goes. This course teaches the water balance of an open recirculating system — how evaporation concentrates the dissolved solids, how cycles of concentration are calculated two different ways, and how makeup, blowdown, drift and leakage fit together. It covers the holding time index that governs how long a dosed chemical survives, and the ion-by-ion cycles check that reveals scale forming inside the system before anyone sees it. It includes a full worked water balance using the cooling tower calculator.

**Learning outcomes:**

- Distinguish once-through, closed recirculating and open recirculating cooling systems
- Calculate the range, approach and evaporation rate of a cooling tower and judge its performance
- Determine cycles of concentration from water chemistry and from measured flows
- Calculate makeup, total blowdown, controlled blowdown, drift and holding time index
- Diagnose calcium carbonate precipitation by comparing cycles of concentration ion by ion
- Explain how leakage, drift and ambient air conditions limit the cycles a system can hold

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.14, Cooling System Dynamics (Eqs. 14.7–14.20, Tables 14.1, 14.3)

### COOL-202 / m1: The three cooling system types (35 min)

_Module summary:_ Once-through, closed recirculating and open recirculating systems, and why only one concentrates solids.

_Outline:_

- Once-through systems
- Closed recirculating systems
- Open recirculating systems and cooling lakes

#### Lesson body (332 words)

##### Once-through systems
In a **once-through** system, water is drawn from a source, passed through the heat exchangers once, and returned to the source. Nothing concentrates, because nothing is evaporated — but the **volumes are enormous**, so the character of the source water dominates the problems you see.

The two sources behave differently. **Groundwater** has had a very long contact time with the minerals surrounding it, so it generally carries **higher dissolved minerals** than surface water in the same locality. **Surface water** is lower in dissolved minerals but brings suspended solids, organics and biological life.

##### Closed recirculating systems
A **closed** system recirculates the same water with **no evaporation** and effectively no makeup. Because water is not lost, dissolved solids do not concentrate, and a high-quality fill water can be treated once and held. The concerns are corrosion, contamination and leaks — not cycles.

##### Open recirculating systems and cooling lakes
The **open recirculating** system — the cooling tower — is where this course lives. Water is cooled by **evaporating a fraction of it**. The vapour leaves pure; every dissolved solid it left behind stays in the circulating water. Concentration is therefore **inevitable**, and if nothing were removed the water would concentrate to brine, causing massive scale and corrosion. Controlled **blowdown** is what prevents that.

A **cooling lake or pond** is a hybrid. Its volume is so large that the condenser water is treated like a once-through system, yet the lake does recycle, with makeup from a river and often **no blowdown other than seepage**. Salts concentrate slowly, more in summer than winter. Its chemistry drifts too: as bicarbonate dissociates and **CO₂ is lost to the atmosphere**, pH climbs; during daylight **algae consume CO₂ by photosynthesis**, pushing pH higher still, while bacterial respiration returns some CO₂ at night. The result is a **diurnal pH cycle** that can rise far enough for calcium carbonate scale to form.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14 — Cooling System Dynamics (system types, Table 14.1)._

---

### COOL-202 / m2: The tower variables: range, approach & evaporation (45 min)

_Module summary:_ Recirculation rate, the range, approach temperature as a performance measure, and the evaporation equation.

_Outline:_

- Recirculation rate and the range
- Approach temperature and tower performance
- Calculating the evaporation rate

#### Lesson body (415 words)

##### Recirculation rate and the range
**Recirculation rate (R)** is the flow being pumped around the entire cooling loop. Do not take it from the **pump nameplate**: throttling valves, pipe restrictions and head pressure mean actual flow is **seldom more than nameplate and frequently 10–20% less**. A **pump curve** — measuring the pressure increase across the pump and reading flow from the manufacturer’s curve — is far more accurate. The most accurate method of all is a **tracer diagnostic study**.

The **range** (ΔT) is the temperature drop across the tower:
`ΔT = T1 − T2`  (Eq. 14.7)
where T₁ is the hot return water and T₂ the cold basin water. The range feeds directly into the evaporation calculation.

##### Approach temperature and tower performance
The **approach** is the difference between the **cold basin water temperature and the ambient wet-bulb temperature**. It is the measure of how well the tower is doing its job — the closer the cold water comes to the wet bulb, the better the tower.

For economic reasons, water cooling towers are designed for an approach of **3–6 °C (5–10 °F)**. A widening approach over time means fouled fill, poor air flow, or a distribution problem. Note that a water tower works against the **wet-bulb** temperature, whereas a **dry** cooling tower works against the **dry-bulb**.

##### Calculating the evaporation rate
Evaporation is the water lost to atmosphere in cooling. It depends on the amount of water cooled, the heat load, and the ambient air:

`E = f × R × ΔT × Cp ÷ λ`  (Eq. 14.8)

where **Cp** = 4.1868 kJ/(kg·°C) and **λ** (latent heat of evaporation) ≈ 2300 kJ/kg at normal temperature and pressure.

**f** is the **evaporation factor** — the decimal fraction of heat rejection that occurs by evaporation. If every joule left as latent heat, f = 1. But **sensible heat loss always occurs**, and can be as much as **20%** of the system heat loss. Ambient conditions matter too: **low air temperature reduces** evaporation, **high air temperature increases** it, **low humidity increases** it and **high humidity decreases** it. In extreme cases f falls as low as **0.5**.

The working rule of thumb is **f = 0.85** — 85% of heat rejection is evaporative. This is an **approximation only**, with real error at low ambient temperature or at the humidity extremes. Where you have a **measured makeup or blowdown rate** and the cycles, calculating from those is better.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.7–14.8._

---

### COOL-202 / m3: Cycles of concentration (45 min)

_Module summary:_ Two ways to calculate cycles, the economics of cycling up, and the makeup and blowdown relationships.

_Outline:_

- Two ways to calculate cycles
- The economics of cycling up
- Makeup and blowdown

#### Lesson body (319 words)

##### Two ways to calculate cycles
**Cycles of concentration** — also called the **concentration ratio (CR)** — is how many times the dissolved solids in the tower have concentrated above the makeup. There are two routes.

**From chemistry (preferred).** Divide the concentration of any conservative ion in the recirculating water by its concentration in the makeup:
`CR = C_recirc ÷ C_makeup`  (Eq. 14.9)
Conductivity, calcium, magnesium, chloride and sodium are all usable. A water analysis is easy to obtain, which is why this is the everyday method.

**From flows.** If flows are accurately known:
`CR = MU ÷ BD`  (Eq. 14.10)
In practice flows are often unmetered or the meters are out of calibration, so this is the weaker route.

##### The economics of cycling up
Cycling up saves water and chemical, but with **diminishing returns**. As CR rises from **1 to about 6**, the makeup demand drops **steeply**. Above about **6 cycles**, the further reduction in makeup is **small**.

There is a hard floor: **the lower limit for the makeup rate is the evaporation rate**. No matter how high you cycle, you must always replace what evaporates. That single fact bounds every water-saving claim anyone makes about a tower.

##### Makeup and blowdown
**Makeup (MU)** replaces everything lost. Three equivalent expressions:
`MU = BD + E`  (Eq. 14.11)
`MU = CR × BD`  (Eq. 14.12)
`MU = E × CR ÷ (CR − 1)`  (Eq. 14.13)

**Blowdown (BD)** is the concentrated water leaving the system. Related to the other variables:
`BD = MU − E`  (Eq. 14.15)
`BD = MU ÷ CR`  (Eq. 14.16)
`BD = E ÷ (CR − 1)`  (Eq. 14.17)

Equation 14.17 is the one an operator reaches for: knowing the evaporation and the cycles you want to hold, it gives the blowdown required. Use the **Cooling Tower** tool to compute these together.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.9–14.17, Fig. 14.27._

---

### COOL-202 / m4: Drift, leakage, volume & holding time (40 min)

_Module summary:_ What is inside total blowdown, why leakage caps cycles, and the holding time index that governs chemical residence.

_Outline:_

- Drift and what total blowdown contains
- Leakage and its limit on cycles
- System volume, time per cycle and holding time index

#### Lesson body (421 words)

##### Drift and what total blowdown contains
**Total blowdown is not just the valve you open.** It is every route by which concentrated water leaves:

`BD = BDᴄ + D + L`  (Eq. 14.14)

- **BDᴄ** is the **controlled blowdown**, calculated to remove solids at the same rate the makeup introduces them.
- **D** is **drift**.
- **L** is **leakage**.

So the blowdown the operator actually valves is **BDᴄ = BD − D − L**. Confusing total with controlled blowdown is one of the commonest errors on a tower.

**Drift** is the fine droplets of water carried out of the tower through the **drift eliminators** in the plenum. Unlike evaporated vapour, drift is **liquid water carrying dissolved solids** — and any organisms in the water. Modern eliminators have improved from 0.005–0.02% down to as low as **0.0005%** of recirculation; the figure is usually in the tower specification. Where the specification cannot be found:
`D = 0.0001 × R`  (Eq. 14.18) — an approximation of **0.01% of R**.

##### Leakage and its limit on cycles
**Leakage (L)** is circulating water lost through pump or valve leaks, once-through cooling of pump glands, compressor jackets or bearings, or simply because someone uses the cooling line to wash a floor. It is sometimes deliberate, usually accidental.

Leakage is corrosive to good practice. In some plants, **large miscellaneous usage of recirculating cooling water prevents operation above a concentration ratio of 1.2 to 1.5**. That severely limits economical chemical treatment and prevents effective water conservation. Finding and stopping leakage is often the cheapest water saving available.

##### System volume, time per cycle and holding time index
**Holding volume (V)** is mostly the basin. Approximate it as the basin volume plus **20–30%** for pipes and equipment, adding more for open box condensers, jacketed vessels or holding tanks. Because systems vary, **this estimate can be very inaccurate** — a tracer study gives volume, blowdown and holding time index together.

**Time per cycle** is the time for water to make one trip around the loop:
`t = V ÷ R`  (Eq. 14.19)

**Holding time index (HTI)** is the time for any ion to dilute to **50% of its original concentration** — the **half-life** of a chemical added to the system:
`HTI = 0.693 × V ÷ BD`  (Eq. 14.20)

HTI governs treatment. A long HTI means a slug-dosed biocide or inhibitor **persists far longer** than the operator expects; a short one means it is flushed away before it acts.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.14, 14.18–14.20._

---

### COOL-202 / m5: The ion balance & a full worked example (45 min)

_Module summary:_ Reading cycles ion by ion to detect precipitation, a complete worked water balance, and ambient air effects.

_Outline:_

- Reading cycles ion by ion
- Worked example: a full water balance
- Ambient air and other tower problems

#### Lesson body (477 words)

##### Reading cycles ion by ion
Here is the diagnostic that separates a technician from an operator. Calculate the concentration ratio **for several individual ions**, not just conductivity. In an ideal system, **the CR of every ion is the same** — calcium, magnesium, chloride, sodium, alkalinity all concentrate together.

**Unequal cycles mean something is leaving the water.** If the CR for **calcium and alkalinity are more than 10% below the CR for magnesium**, then **calcium carbonate is probably precipitating** in the cooling system — scaling that no single conductivity reading would have revealed.

Before blaming scale, check the chemical feeds, because dosing skews cycles too:
- **sulfate CR raised** by sulfuric acid dosing, or by SO₂ in the plant atmosphere;
- **alkalinity CR depressed**, because acid destroys alkalinity;
- **chloride CR raised** by chlorination.

Used this way, the ion balance is an early-warning instrument.

##### Worked example: a full water balance
A tower runs at **R = 500 m³/h**, hot return **38 °C**, cold basin **30 °C**, system volume **V = 300 m³**, target **CR = 5**, negligible leakage. Work it with the **Cooling Tower** tool.

- Range: `ΔT = 38 − 30 = 8 °C`
- Evaporation (f = 0.85): `E = 0.85 × 500 × 8 × 4.1868 ÷ 2300 = 6.19 m³/h`
- Total blowdown: `BD = E ÷ (CR − 1) = 6.19 ÷ 4 = 1.55 m³/h`
- Makeup: `MU = BD + E = 7.74 m³/h`  — cross-check with Eq. 14.13: `6.19 × 5 ÷ 4 = 7.74` ✓
- Drift: `D = 0.0001 × 500 = 0.05 m³/h`
- Controlled blowdown: `BDᴄ = 1.55 − 0.05 = 1.50 m³/h`
- Time per cycle: `t = 300 ÷ 500 = 0.6 h`
- Holding time index: `HTI = 0.693 × 300 ÷ 1.55 = 134 h`

**Sanity-checks:** evaporation is 1.2% of recirculation — about right for an 8 °C range. Makeup (7.74) exceeds evaporation (6.19), as it always must. And an HTI of 134 hours means a chemical dosed today is still at half strength in five and a half days — plan the biocide schedule accordingly.

##### Ambient air and other tower problems
A cooling tower **scrubs the air** it pulls through, handling roughly **900–1800 m³ of air per cubic metre of water**. Whatever is in that air ends up in the water.

In arid regions and dust-storm areas, or in plants with dirt roads, open ore, coal, lime or limestone storage, the airborne solids are **as damaging as silt** and demand **side-stream filtration**. Lime and limestone dust can **dramatically upset a scale control programme**. Acidic or alkaline gases in the plant atmosphere shift tower pH and alkalinity, and will show up in your ion balance long before anyone connects it to the air.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14 — concentration ratio (Table 14.3), ambient air effects._

---

### COOL-202 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** Which cooling system type concentrates dissolved solids because water is lost as pure vapour?

- A. Once-through
- B. Open recirculating  ✅ (correct)
- C. Closed recirculating
- D. All three equally

_Explanation:_ Only the open recirculating system evaporates water to cool it. Pure water vapour leaves, the dissolved solids stay behind and concentrate — which is why cycles of concentration, blowdown and scale control exist at all.

**Q2.** The “range” of a cooling tower is:

- A. The difference between the cold basin water and the wet-bulb temperature
- B. The width of the tower
- C. The hot return water temperature minus the cold basin water temperature  ✅ (correct)
- D. The recirculation rate

_Explanation:_ Range (ΔT) = T₁ − T₂, the temperature drop of the water passing through the tower. It is used to approximate the evaporation rate. Do not confuse it with approach.

**Q3.** Approach temperature measures tower efficiency as:

- A. The cold basin water temperature minus the ambient wet-bulb temperature  ✅ (correct)
- B. The hot water temperature minus the cold water temperature
- C. The dry-bulb minus the wet-bulb temperature
- D. The fan power divided by the flow

_Explanation:_ Approach is how closely the cold basin water “approaches” the ambient wet-bulb temperature. Water cooling towers are economically designed for an approach of 3–6 °C (5–10 °F); a widening approach signals the tower is underperforming.

**Q4.** In the evaporation equation, why is the evaporation factor f typically taken as 0.85 rather than 1.0?

- A. Because pumps are only 85% efficient
- B. Because some heat is always rejected as sensible heat, not by evaporation  ✅ (correct)
- C. Because towers run 85% of the time
- D. Because 15% of the water leaks

_Explanation:_ If all heat loss were latent (evaporative), f would be 1. But sensible heat loss — by conduction through piping and to the air — can be as much as 20% of the total, so a rule of thumb of f = 0.85 gives a better approximation. Ambient temperature and humidity can push f as low as 0.5.

**Q5.** The most reliable way to determine cycles of concentration on an operating tower is:

- A. Reading the pump nameplate
- B. Dividing the concentration of an ion in the recirculating water by its concentration in the makeup  ✅ (correct)
- C. Guessing from the tower size
- D. Measuring the fan speed

_Explanation:_ CR = C_recirc ÷ C_makeup for any conservative ion (Eq. 14.9). It can also be found from flows as CR = MU ÷ BD (Eq. 14.10), but flows are often unmetered or inaccurate, whereas a water analysis is easy to obtain.

**Q6.** As cycles of concentration increase from 1 to about 6, the makeup water demand:

- A. Rises steeply
- B. Falls steeply, then falls only marginally above about 6 cycles  ✅ (correct)
- C. Stays constant
- D. Falls to zero

_Explanation:_ Most of the water saving is won by the sixth cycle; beyond that the reduction in makeup is small. The absolute floor on makeup is the evaporation rate — makeup can never be less than what evaporates.

**Q7.** Total blowdown (BD) in the Nalco relationships:

- A. Excludes drift and leakage
- B. Equals the makeup rate
- C. Includes controlled blowdown plus drift plus leakage  ✅ (correct)
- D. Is always metered

_Explanation:_ BD = BDᴄ + D + L (Eq. 14.14). Total blowdown is every route by which concentrated water leaves the system. The controlled blowdown the operator actually valves is therefore BDᴄ = BD − D − L — a distinction that catches people out.

**Q8.** If the tower specification is unavailable, drift is estimated as:

- A. 0.01% of the recirculation rate  ✅ (correct)
- B. 10% of the recirculation rate
- C. 1% of the makeup
- D. Equal to the evaporation rate

_Explanation:_ D = 0.0001 × R (Eq. 14.18), i.e. 0.01% of recirculation. Modern drift eliminators achieve as low as 0.0005%, while older ones range 0.005–0.02% — always prefer the tower specification if you can find it.

**Q9.** The holding time index (HTI) of a cooling system tells you:

- A. How long the pump runs per day
- B. The time for a chemical to dilute to half its original concentration  ✅ (correct)
- C. How long the tower takes to fill
- D. The time for one pass around the loop

_Explanation:_ HTI = 0.693 × V ÷ BD (Eq. 14.20) — the half-life of any chemical added to the system. A long HTI means a dosed chemical persists far longer, which changes how you schedule biocide and inhibitor feeds. Time per cycle (t = V ÷ R) is a different thing entirely.

**Q10.** A tower runs at R = 500 m³/h with a range of 8 °C. Using f = 0.85, the evaporation rate is approximately:

- A. 0.62 m³/h
- B. 62 m³/h
- C. 6.2 m³/h  ✅ (correct)
- D. 16 m³/h

_Explanation:_ E = f × R × ΔT × Cp ÷ λ = 0.85 × 500 × 8 × 4.1868 ÷ 2300 ≈ 6.19 m³/h, roughly 1.2% of recirculation. Sanity-check: the rule of thumb of 1% of recirculation per 5.5 °C of range gives about 7.3 m³/h with no allowance for sensible heat; the factor f = 0.85 brings that down to 6.2 m³/h.

**Q11.** You calculate cycles for each ion and find the cycles for calcium and alkalinity are more than 10% below the cycles for magnesium. This most likely means:

- A. The magnesium result is wrong
- B. Calcium carbonate is precipitating in the system  ✅ (correct)
- C. The tower is running too few cycles
- D. Chlorination has increased

_Explanation:_ In a balanced system all ions concentrate equally. Calcium and alkalinity falling behind magnesium means they are leaving the water — precipitating as CaCO₃. Check the feeds first though: acid dosing depresses alkalinity cycles, sulfuric acid raises sulfate cycles, and chlorination raises chloride cycles.

**Q12.** Large miscellaneous losses of recirculating water (leakage) in a plant typically:

- A. Improve chemical treatment
- B. Have no effect on cycles
- C. Increase the holding time index
- D. Prevent operation above about 1.2 to 1.5 cycles of concentration  ✅ (correct)

_Explanation:_ Leakage is uncontrolled loss of concentrated water. Heavy leakage — gland cooling, floor washing, valve leaks — forces so much fresh makeup in that the system cannot cycle up, which severely limits economical chemical treatment and wastes water.

---

## COOL-301 Optimisation & Cycle Management

| Field | Value |
|---|---|
| Course id | `c-cool-301` |
| Level | Advanced |
| Duration | 3 hrs |
| Prerequisites | COOL-201 |
| Linked app tools | Cooling Tower; LSI / RSI Index; LIMS |

**Summary:** Pushing cycles up, minimising blowdown chemistry-cost, side-stream filtration and reuse of blowdown.

**Learning outcomes:**

- Build a cost model: cycles vs water + chemical + boiler
- Specify side-stream sand or media filtration
- Reuse cooling blowdown as RO feed
- Audit the chemical programme

**Sources cited:**

- Nalco Water Handbook — sustainability chapters

### COOL-301 / m1: Pushing cycles up (50 min)

_Module summary:_ How far can you go before something starts depositing or pitting?

_Outline:_

- Limits by hardness, alkalinity, silica, chloride
- LSI cap & polymer support
- Acid feed for cycle bump

#### Lesson body (290 words)

##### How far can you push cycles?

Limits set by chemistry of make-up water + chemistry of programme:

###### CaCO₃ scaling
Most common limit. Cycle limit set by LSI < +2.5 (polymer-supported) or +1.5 (no polymer).

###### Silica
SiO₂ ceiling 150 mg/L (some chemistry to 180). For makeup with 30 mg/L silica, max cycles = 5.

###### Chloride
> 1 500 mg/L promotes pitting of stainless steel and Cu alloys. Limit: cycles such that recirc Cl⁻ < 1 500.

###### Calcium × sulfate
Ca × SO₄ < 500 000 (mg/L)² — calcium sulfate solubility limit.

###### Conductivity
> 4 000–5 000 µS/cm risks corrosion of Cu, Zn, galvanised. Above 5 000, condenser tube life shortens noticeably.

##### Acid feed for cycle bump

Adding acid (typically sulfuric or hydrochloric acid) lowers alkalinity, drops pH, shifts CO₂ equilibrium, allows higher Ca × HCO₃ before LSI exceeded.

Dose: typically 2–10 mg/L acid (as 100 %), driven by pH controller. For each 0.1 unit pH drop, LSI drops 0.1.

But acid feed has risks:
- Localised low-pH spots = corrosion
- Pump failure → pH crashes → severe corrosion
- Operator must understand the chemistry and the alarm response

##### Polymer support

Phosphonate + polyacrylate dose at 10–20 mg/L active raises the scaling threshold by 1–2 LSI units. Programmes are typically dosed at 80–150 mg/L of formulated product, which delivers roughly 10–20 mg/L of active.

##### When you've gone too far

Symptoms of cycle-overshoot:
- White scale crust on tower fill
- Increasing condenser approach temperature (insulation)
- Pump head climbing (deposits)
- Drop in inhibitor residual at constant feed (over-saturation precipitates inhibitor too)

Pull back 10 % cycles, watch for recovery.

_Source: Nalco Water Handbook Ch 18; Hadron LSI Calc; AWT Technical Reference._

---

### COOL-301 / m2: Side-stream filtration (40 min)

_Module summary:_ Sand, multimedia, or hydrocyclone — usually 5–10 % of recirc.

_Outline:_

- Hydrocyclone for grit
- Multimedia for slime/scale
- Backwash regime

#### Lesson body (271 words)

##### Why filter the recirc

Cooling water picks up:
- Air-borne dust through fan stack
- Deposits sloughing off heat exchangers
- Sand / silt entering from process leaks
- Biological debris from periodic shock biocide

Without filtration, this material settles in dead zones, breeds biofilm, fouls heat exchangers. Side-stream filtration treats 5–10 % of recirc continuously.

##### Hydrocyclone

For coarse grit (> 50 µm, density > 1.5 g/cm³):
- No moving parts, low capital
- Needs pressure drop to work (typically 0.3–1.5 bar)
- Continuous reject stream (~2 % of treated flow)

Cheap and effective for low solids loading.

##### Multimedia filter

Same as drinking-water multimedia (anthracite + sand):
- Effective on 5–50 µm particles
- Backwash every 2–4 days
- Higher capital, lower operating pressure
- Removes biological + scale + grit

##### Disposable cartridge

For polish (after multimedia or for trace particle):
- 1–10 µm cartridges
- Replace when ΔP > 1 bar
- Used after major cleaning event

##### Cyclic operation

Side-stream filtration runs continuously, returning filtered water to basin or to specific HX zones. Backwash to drain (and out as part of blowdown), or in some installations to a recovery tank for solids dewatering.

##### Sizing rules-of-thumb

Side-stream flow as % of recirculation:
- Low solids load (clean make-up, indoor system): 2–3 %
- Standard industrial: 5 %
- High solids load (open / dusty / biological): 10 %

For 1 200 m³/h recirc + 5 %, side-stream = 60 m³/h. A 60 m³/h multimedia filter sized at 15 m/h = 4 m² area, single vessel.

_Source: Nalco Water Handbook Ch 18; CTI bulletins on side-stream._

---

### COOL-301 / m3: Blowdown reuse (40 min)

_Module summary:_ When the blowdown is good enough to feed the RO or another tower.

_Outline:_

- Quality screen
- Pre-treatment for second pass
- Operator practice

#### Lesson body (266 words)

##### When is it good enough

Cooling tower blowdown can sometimes feed:
- Another (lower-quality) cooling tower
- A makeup-water RO system
- Dust suppression / irrigation
- A boiler feed pretreatment (rare)

Quality screen — blowdown is acceptable if:
- TDS < 5 000 mg/L
- Hardness manageable for downstream RO antiscalant
- No biocide residual that would damage RO membranes
- COD low (no oily / organic carry-over)

##### Pre-treatment for second pass

If blowdown feeds RO:
- De-chlorinate (SBS or GAC) to remove residual oxidant
- Antiscalant for the new chemistry
- Check biocide compatibility (some membrane-friendly biocides exist)

##### Operator practice

- Auto-divert valve based on conductivity / chemistry
- Storage tank between primary and secondary use to buffer batch chemistry
- Monthly verification analysis at the secondary use point
- Loop check — blowdown reuse should not loop back into the make-up sample without isolation

##### Economic case

Typical SA municipal water cost R 25–35/m³. RO permeate from blowdown costs R 8–15/m³. For a facility producing 5 m³/h blowdown × 8 000 h, that's 40 000 m³/y × R 20 = R 800 000/y saving.

But operating complexity rises — three water-chemistry programmes to manage instead of one. Worth it only at scale.

##### A real-world example

A typical hybrid scheme polishes cooling-tower blowdown through softening and RO, and returns the permeate as make-up to a second tower. Whether it pays depends on the water tariff, the effluent charge, and the blowdown quality, so run the numbers for your own site.

_Source: Nalco Water Handbook — Reuse chapter; Hadron Sustainability projects._

---

### COOL-301 / m4: Chemical programme audit (25 min)

_Module summary:_ A repeatable annual audit format.

_Outline:_

- Cost per unit of heat rejected
- Inhibitor residual KPI
- Microbial KPI

#### Lesson body (283 words)

##### A repeatable annual audit

Once a year, formal audit of the chemical programme:

###### Cost dimension
- Total chemistry cost / m³ make-up
- Total cost per unit of heat rejected (R per MWh, or R per m³ of make-up)
- Compare cost to industry benchmark

###### Performance dimension
- Corrosion rate (coupons): mild steel mpy, copper mpy
- Heat-transfer KPI (approach trending up?)
- Microbiology: HPC, Legionella, ATP rapid test
- Scale inspection (visual + scrape sample to lab)

###### Compliance dimension
- HSE / OHS records up to date
- Legionella monitoring per SANS 893
- Effluent permit for blowdown
- Chemical SDS on file + accessible

###### Operational dimension
- Daily / weekly / monthly logs complete
- Calibration records on instruments
- Operator training records
- Service reports from chemical supplier

##### Output

The audit produces a 3-page report:

1. Findings (good + bad) — with photos, data
2. Recommendations — prioritised by impact + cost
3. Action plan — owners, dates, KPIs

##### Continuous improvement KPIs

Track quarter-on-quarter:
- Cycles operated (higher is better, until something fails)
- Mild-steel corrosion rate (lower)
- Chemical cost per m³ recirc (lower, while corrosion holds)
- HPC trend (stable low)

If KPIs all improve simultaneously, you have a great programme. If one improves at the cost of another, programme is being mis-pushed.

##### When to switch chemistry suppliers

Red flags: corrosion rate creeping up, biofouling cleaning interval shortening, condenser approach climbing, daily-test complaint queue from the operator. Re-tender; modern chemistry has come a long way and old programmes (old polyphosphate-zinc, no fluorescent tracer) are well past their prime.

_Source: Nalco Water Handbook Ch 18; AWT — Cooling Water Audit Standard._

---

## COOL-302 Cooling System Deposition & Corrosion

| Field | Value |
|---|---|
| Course id | `c-cool-302` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | COOL-202 |
| Linked app tools | LSI / RSI Index; Cooling Tower; LIMS |

**Summary:** Scale and corrosion are not two problems but one coupled problem: corroded metal is rougher, so it holds scale better; scale shields metal, so corrosion accelerates beneath it. This Advanced course opens up both. It traces how scale nucleates, grows, ages and adheres, and the chemistry and hydraulics that drive it — concentration, pH and CO₂ stripping, inverse solubility, ionic strength, ion pairing, coprecipitation and flow velocity. It then treats the scaling indices honestly, showing where they mislead on cooling towers. Finally it covers the corrosion cell, carbon steel and copper alloy behaviour, under-deposit and microbiologically influenced attack, and the coupon rates that define acceptable performance.

**Learning outcomes:**

- Explain how mineral scale nucleates, grows, ages and adheres to a metal surface
- Identify the chemical, thermal and hydraulic factors that drive deposition in a cooling system
- Distinguish inversely from directly soluble minerals and predict where each will deposit
- Calculate and interpret the Langelier and Ryznar indices, and state the limits of both
- Describe the corrosion cell and the characteristic behaviour of carbon steel and copper alloys
- Judge corrosion coupon results against accepted rates and explain the scale–corrosion coupling

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.15, Cooling Water Deposition (Eqs. 15.3–15.4)
- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.16, Cooling System Corrosion

### COOL-302 / m1: How scale forms (45 min)

_Module summary:_ Nucleation and crystal growth, the kinetic versus thermodynamic question, and how scale ages and adheres.

_Outline:_

- Nucleation and crystal growth
- Kinetics versus thermodynamics
- Ageing, adherence and the corrosion link

#### Lesson body (423 words)

##### Nucleation and crystal growth
Scale begins when dissolved ions cluster into a stable particle larger than a critical size — **nucleation**, the beginning of a fixed **crystal lattice**. Whether growth continues depends on:
- **degree of supersaturation**
- **temperature**
- **pH** of the water
- presence of **impurities or seed crystals**
- concentration of **dissolved CO₂** (which affects calcium carbonate nucleation)
- **flow velocity**

Once past critical size, crystals grow **outward in layers** called **terraces**, each only one molecule thick, with new seed clusters forming **steps** along the edges. Growth continues as molecules adsorb onto those steps.

This matters practically: **scale inhibitors act either on the formation of the initial molecule clusters, or on the growing crystal steps**. Knowing which mechanism a product uses tells you when in the process it must be present.

If precipitation is **rapid**, molecules adsorb in any orientation and the result is an **amorphous** deposit rather than a defined lattice. The form that grows depends on the mineral, supersaturation, pH, temperature, impurities and the inhibitors present.

##### Kinetics versus thermodynamics
A solution seeks the lowest energy state, and a solid scale is often lower in energy than the dissolved ions — that is the **thermodynamic** case for scaling. But some minerals form **very slowly** even when energetically favoured. That is the **kinetic** aspect.

The classic illustration: **quartz has a much lower solubility than amorphous silica, yet quartz will never occur in a cooling system** because its rate of formation is so slow. The distinction is not academic. It is the basis of the whole control strategy: **manage system conditions to minimise the thermodynamic driving force, and use inhibitors to slow the kinetic rate** of formation and growth.

##### Ageing, adherence and the corrosion link
Scale that precipitates rapidly forms a relatively **porous structure, easily removed with little mechanical effort**. But **ageing changes it**: through dissolution, redeposition and regrowth, scale **hardens and becomes denser**. Older deposits are **more adherent and difficult to remove**, and **ageing is accelerated on heat transfer surfaces**.

Adherence is governed chiefly by **surface roughness**. Consequently **adherent scale forms more readily on corroding surfaces than on non-corroding ones**, and corrosion by-products mix into the forming scale, **increasing the adhesion of the mixture**. Easily corroded metals accumulate **significantly more deposit** than metals that do not corrode.

This is the coupling at the heart of the course: **corrosion breeds deposits, and deposits breed corrosion.** They cannot be managed separately.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 — Cooling Water Deposition (nucleation, crystal growth, phase transitions, adherence)._

---

### COOL-302 / m2: What drives deposition (50 min)

_Module summary:_ Concentration and pH, temperature and inverse solubility, and the solubility effects that work in your favour.

_Outline:_

- Concentration, pH and CO₂ stripping
- Temperature and inverse solubility
- Ionic strength, ion pairing and coprecipitation

#### Lesson body (495 words)

##### Concentration, pH and CO₂ stripping
Evaporation concentrates sparingly soluble compounds — that is what a tower does. Layered on top of it, **pH has a significant effect**: as pH rises, so does the scaling potential of most common cooling water scales, including **calcium carbonate, calcium and zinc phosphates, zinc hydroxide and magnesium silicate**.

The tower drives its own pH up. Air–water contact **strips CO₂ from carbonate-buffered water**, raising pH and shifting the balance of **bicarbonate (HCO₃⁻) toward carbonate (CO₃²⁻)**. If **concentration ratio and pH are not controlled**, this shift alone can produce scale.

Low pH is no refuge either: **low pH excursions accelerate corrosion**, producing soluble corrosion products that then promote scale formation.

The other drivers to watch:
- **Process leakage** — causes fouling and raises pH, making scale-forming minerals less soluble.
- **Corrosion control chemicals** — cathodic inhibitors such as **phosphate or zinc can themselves scale** when misapplied, precipitating calcium phosphate or zinc compounds.
- **Water quality** — microbial growth and suspended solids increase deposition potential.
- **Operational variability** — poor cycles control, changing makeup composition, poor inhibitor dosage.
- **Inhibitor overdose** — **overdosing some inhibitors causes scale**.

##### Temperature and inverse solubility
Most substances dissolve better when hot. Many cooling water scales do the opposite.

- **Inversely soluble** minerals are **less soluble at high temperature**, so they precipitate **in the heat exchangers**.
- **Directly soluble** minerals are less soluble when cold, so they precipitate **in the cooling tower fill**.

Either way the consequence is a loss of efficiency — of **heat transfer** in the exchanger, or of **water and air flow** in the tower. Knowing which type of mineral you carry tells you **where to go looking**.

It is the **skin temperature of the heat transfer surface**, not the bulk water temperature, that governs deposition of some minerals — which is why a fouled, hot-skinned exchanger fouls faster still.

##### Ionic strength, ion pairing and coprecipitation
Three effects that the simple indices do not capture:

**Ionic strength.** High TDS made up of ions that **do not precipitate** — sodium, potassium, chloride — **extends the solubility of some scaling salts such as calcium sulfate**. High-TDS systems benefit most. Conversely, **high suspended solids increase scale potential** by adding **nucleation sites**.

**Ion pairing.** Certain ions form soluble pairs that **decrease** the deposition potential of other salts. Add magnesium chloride, and the solubility of Ca²⁺ **increases**, because more soluble **MgCO₃ and Mg(HCO₃)₂ ion pairs** form. The pairing is a weak association, but the effect is real — and it is the **opposite of the common ion effect**.

**Coprecipitation.** An ordinarily soluble mineral is captured by a scale that is precipitating. **Silica precipitates with calcium carbonate, magnesium hydroxide, zinc hydroxide or ferric hydroxide** even when silica sits **below** the level at which SiO₂ precipitation would be expected. Phosphates likewise deposit on precipitating iron hydroxide floc.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 — factors affecting scale formation, ionic strength, ion pairing, coprecipitation, effect of system pH._

---

### COOL-302 / m3: Predicting scale: the indices and their limits (45 min)

_Module summary:_ The Langelier and Ryznar indices, a worked example where they disagree, and how to use them responsibly.

_Outline:_

- The Langelier and Ryznar indices
- Worked example: when the indices disagree
- Why indices mislead on cooling towers

#### Lesson body (427 words)

##### The Langelier and Ryznar indices
A variety of empirical and theoretical indices have been used to predict the probability of mineral scale. The two classics both rest on **pHs**, the pH at which the water would be **saturated** with calcium carbonate.

**Langelier Saturation Index:**
`LSI = pH − pHs`  (Eq. 15.3)
- **LSI > 0** → scaling
- **LSI ≤ 0** → non-scaling

**Ryznar Stability Index:**
`RSI = 2 × pHs − pH`  (Eq. 15.4)
- **RSI > 6.0** → corrosive
- **RSI < 6.0** → scaling

Note that pHs itself is obtained from the water analysis — calcium, alkalinity, total dissolved solids and temperature — and is normally reported by the laboratory or computed by the **LSI / RSI Index** tool.

##### Worked example: when the indices disagree
A cooling water is measured at **pH 8.3**, and the laboratory reports **pHs = 7.5**. Compute both.

- `LSI = 8.3 − 7.5 = +0.8` → above zero → **scaling**
- `RSI = (2 × 7.5) − 8.3 = 15.0 − 8.3 = 6.7` → above 6.0 → **corrosive**

**The two indices contradict each other on the same water.** The arithmetic is correct in both cases; neither is a mistake. This is not a curiosity — it is the lesson. Treat each index as a **direction of travel**, not a verdict, and never make a treatment decision from an index alone.

**Sanity-check:** both results depend entirely on pHs. Since pHs is derived only from calcium, alkalinity, TDS and temperature, both indices are blind to every other scaling species in the water.

##### Why indices mislead on cooling towers
The Nalco Handbook is blunt about this: **simple indices are rules of thumb and should seldom be applied to cooling tower systems.** They are considered largely obsolete alongside modern computer models. The specific failings:

- they **ignore or severely limit temperature effects**;
- they **ignore or severely limit ionic strength effects** — so the calcium sulfate solubility gain in a high-TDS tower is invisible to them;
- they **address only calcium carbonate**, and say nothing about calcium phosphate, zinc compounds, magnesium silicate or silica;
- they **take no account of ion pairing**, the effect that raises calcium solubility in real water.

Use them, by all means — they are cheap and quick, and they will tell you which way a water is leaning. But confirm against your water treatment programme, the exchanger inspections, and the ion balance from COOL-202 before you act.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15, Eqs. 15.3–15.4 and the stated limitations of scaling indices._

---

### COOL-302 / m4: Cooling system corrosion (50 min)

_Module summary:_ The corrosion cell, carbon steel behaviour and pH, and copper alloys with their galvanic consequences.

_Outline:_

- The corrosion cell
- Carbon steel
- Copper alloys and galvanic effects

#### Lesson body (459 words)

##### The corrosion cell
Corrosion is electrochemical. **Metal dissolves at the anode, and oxygen is reduced at the cathode**, with electrons flowing between them through the metal and ions through the water. The **anode gains a more positive potential by losing electrons**.

Geometry decides the damage. When a **small anode** is coupled to a **large cathode**, all the current concentrates on a tiny area of metal, and a **deep pit** forms at the anode. A large anode and small cathode spreads the same current thinly as general wastage. This is why **localised attack is far more dangerous than uniform corrosion** at the same overall rate: the metal loss is concentrated where it can perforate a tube.

##### Carbon steel
Mild or carbon steel is **one of the most economical materials** for cooling systems, and one of the **most easily corroded in oxygenated water**.

Its behaviour is dominated by **pH and temperature**:
- **significant corrosion at low pH** (acid conditions);
- the corrosion rate **drops as pH rises above 8.5**;
- corrosion **increases again at very high pH** (caustic conditions above pH 12);
- like any chemical reaction, corrosion **increases with temperature** — so **high-heat-flux or high-temperature exchangers suffer greater metal loss than transfer piping**.

Its corrosion products are **brown or orange iron oxides**. These can go either way: they may form a **protective oxide film** that limits further attack, or a **porous, non-protective deposit**. Soluble iron in the water also deposits as non-protective iron oxide. With the right inhibitor and concentration, a **dense passive film** forms on the steel surface — which is why an effective steel inhibitor plus good system control repays itself in exchanger life.

##### Copper alloys and galvanic effects
Copper alloys — **admiralty brass** (copper, zinc, tin, and antimony or arsenic) in tower exchangers, **cupro-nickel** in large utility condensers — are **more resistant to oxygenated water than carbon steel**, but they sit **on the borderline between immunity and active corrosion**. **Oxidising agents such as halogens can push copper alloys into the corrosive state**, so **chlorination of cooling water can increase copper corrosion**. Corrosion is also influenced by **dissolved CO₂, chloride and ammonia**, and **precipitation of manganese dioxide can induce localised corrosion**.

Copper produces far fewer corrosion products than steel, because **cupric ions (Cu²⁺) are much more soluble than ferric ions (Fe³⁺)**. But that solubility is itself the hazard: **dissolved copper — from the makeup water or from corrosion — plates onto less noble metals such as steel or aluminium, setting up galvanic corrosion** on those surfaces. A copper problem becomes a steel problem.

Stainless steels resist corrosion through **11% or more chromium** in the alloy.

_Source: The Nalco Water Handbook, 3rd ed., Ch.16 — Cooling System Corrosion (corrosion cell, carbon steel, copper alloys, stainless steel)._

---

### COOL-302 / m5: Deposits, attack & monitoring (45 min)

_Module summary:_ Under-deposit and microbiologically influenced corrosion, flow velocity, and judging coupon results.

_Outline:_

- Under-deposit and microbiologically influenced corrosion
- Flow velocity and hydrodynamics
- Monitoring: coupons and acceptable rates

#### Lesson body (416 words)

##### Under-deposit and microbiologically influenced corrosion
Any deposit on a metal surface — scale, silt, corrosion product or biofilm — creates the conditions for **under-deposit corrosion**. Beneath it, water stagnates, oxygen is depleted relative to the surrounding surface, and the covered patch becomes a small anode against a large cathode. That is the pitting geometry from the previous module, created by the deposit itself.

**Microbiologically influenced corrosion (MIC)** is the biological version. Even the name is contested — some hold that corrosion is **induced** by organisms, others that it is only **influenced** by them — but the outcome is not in doubt: a biofilm establishes differential aeration and local chemistry that drives localised attack beneath it.

The practical rule follows directly from module 1: **deposits and corrosion reinforce one another.** Deposit control is corrosion control.

##### Flow velocity and hydrodynamics
Deposition is a **steady-state balance** between scale-forming processes — surface precipitation and particle agglomeration — and scale-removal processes — **shearing and sloughing**. The rate of removal by shear depends directly on **flow velocity**.

Below about **0.6 m/s (2 ft/s)** in exchanger tubes, flow becomes **non-turbulent or laminar**. A **very low velocity boundary layer** of water forms next to the metal. Two consequences follow:
- **less efficient convective heat transfer**, and therefore
- **higher surface temperatures** — which, for inversely soluble minerals, means more scale.

And with little shear, nothing sloughs off. Low flow is thus a scaling problem, a heat transfer problem and, through under-deposit attack, a corrosion problem.

##### Monitoring: coupons and acceptable rates
Corrosion is measured with **coupons** — pre-weighed metal specimens exposed in the circulating water, then cleaned and re-weighed to give an average metal loss over the exposure period. Record results in **LIMS** and trend them.

The accepted targets for a properly controlled programme:
- **Carbon steel** — generally considered acceptable below **3 mpy (76 µm/y)**.
- **Copper alloys** — general corrosion rates below **0.2 mpy (5 µm/y)**, achievable **if the surfaces are kept clean**.

Two cautions when reading a coupon. First, it reports an **average** rate over the whole coupon; a low average can still hide **deep localised pitting**, so inspect the coupon surface, do not just read the number. Second, a coupon reports the **past exposure period**, not today — pair it with the continuous indicators (pH, cycles, inhibitor residual, halogen residual) from the **Cooling Tower** tool.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 (flow velocity and hydrodynamics); Ch.16 (microbiologically influenced corrosion, carbon steel and copper alloy corrosion rates)._

---

### COOL-302 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** Scale inhibitors work by affecting:

- A. Only the water temperature
- B. The formation of initial molecule clusters, or the growing crystal steps  ✅ (correct)
- C. The pump flow rate
- D. The colour of the deposit

_Explanation:_ Scale grows by nucleation into clusters, then outward in molecule-thick layers called terraces, with new crystals forming along the steps at each terrace edge. Inhibitors intervene at one or both points — nucleation, or step growth.

**Q2.** Quartz has a much lower solubility than amorphous silica, yet quartz never forms in a cooling system. This illustrates:

- A. That thermodynamics always wins
- B. A measurement error
- C. That the kinetic rate of formation, not just the energy, governs what actually deposits  ✅ (correct)
- D. That silica cannot scale

_Explanation:_ Thermodynamics says which state has lower energy; kinetics says how fast it gets there. Quartz is favoured thermodynamically but forms so slowly it never appears. Control system conditions to reduce the driving force, and use inhibitors to slow the kinetic rate.

**Q3.** Compared with freshly precipitated scale, aged scale is generally:

- A. Softer and easier to remove
- B. Harder, denser and more adherent  ✅ (correct)
- C. Unchanged
- D. More porous

_Explanation:_ Rapidly precipitated scale is relatively porous and removable with little mechanical effort, but ageing — by dissolution, redeposition and regrowth — hardens and densifies it. Ageing is accelerated on heat transfer surfaces, which is exactly where you least want it.

**Q4.** Why does adherent scale form more readily on a corroding surface?

- A. Corrosion raises the pH
- B. Because surface roughness is a primary factor in adherence, and corrosion products mix with the scale  ✅ (correct)
- C. Corroding metal is hotter
- D. It does not — corrosion prevents scale

_Explanation:_ Microscopic surface roughness, natural or produced by corrosion, increases scale adherence, and corrosion by-products mix into the forming scale and increase adhesion. Easily corroded metals therefore accumulate significantly more deposit than metals that do not corrode.

**Q5.** An inversely soluble mineral — one less soluble at high temperature — will tend to precipitate:

- A. In the cooling tower fill
- B. In the heat exchangers  ✅ (correct)
- C. In the makeup line
- D. Nowhere

_Explanation:_ Inversely soluble minerals drop out where it is hot: the heat exchangers. Directly soluble minerals, being less soluble when cold, tend instead to precipitate in the cooling tower fill. Knowing which you have tells you where to look.

**Q6.** A high concentration of non-precipitating ions such as sodium, potassium and chloride will:

- A. Always cause immediate scaling
- B. Have no effect
- C. Extend the solubility of some scaling salts such as calcium sulfate  ✅ (correct)
- D. Lower the pH to 4

_Explanation:_ High TDS from ions that do not themselves precipitate raises ionic strength and extends the solubility of scaling salts like CaSO₄, so high-TDS systems benefit most from this effect. High suspended solids do the opposite — they add nucleation sites and increase scale potential.

**Q7.** Adding magnesium chloride to water increases calcium carbonate solubility because:

- A. Magnesium forms soluble carbonate and bicarbonate ion pairs, freeing calcium  ✅ (correct)
- B. Chloride destroys carbonate
- C. It lowers the temperature
- D. Magnesium precipitates the calcium

_Explanation:_ This is ion pairing: Mg²⁺ forms weak, soluble associations as MgCO₃ and Mg(HCO₃)₂, which raises the solubility of Ca²⁺. It is the opposite of the common ion effect — and it is one of the effects the simple scaling indices ignore entirely.

**Q8.** In a cooling tower, the contact between air and water strips CO₂ from carbonate-buffered water. The consequence is:

- A. pH falls, causing corrosion only
- B. pH rises and the bicarbonate/carbonate balance shifts, promoting scale if cycles and pH are uncontrolled  ✅ (correct)
- C. Nothing measurable
- D. Alkalinity is destroyed

_Explanation:_ Stripping CO₂ drives the pH up and pushes bicarbonate toward carbonate. Since scaling potential for calcium carbonate, calcium and zinc phosphates, zinc hydroxide and magnesium silicate all rise with pH, uncontrolled cycles plus this shift means scale.

**Q9.** Water velocity below about 0.6 m/s (2 ft/s) in exchanger tubes is a problem because:

- A. It wastes pump energy only
- B. It causes erosion corrosion
- C. Laminar flow creates a low-velocity boundary layer, reducing heat transfer, raising surface temperature and cutting scale removal by shear  ✅ (correct)
- D. It increases the drift rate

_Explanation:_ Low velocity produces non-turbulent flow and a stagnant boundary layer next to the metal: convective heat transfer falls, skin temperature rises, and the shear that would otherwise slough off forming scale disappears. Deposition is the steady-state balance of formation against removal.

**Q10.** A cooling water has pH 8.3 and the laboratory reports pHs = 7.5. Calculating both indices gives:

- A. LSI = +0.8 (scaling) and RSI = 6.7 (corrosive) — the two indices disagree  ✅ (correct)
- B. LSI = −0.8 and RSI = 6.7, both corrosive
- C. LSI = +0.8 and RSI = 5.3, both scaling
- D. Neither index can be calculated

_Explanation:_ LSI = pH − pHs = 8.3 − 7.5 = +0.8, which is above zero and so predicts scaling. RSI = 2 × pHs − pH = 15.0 − 8.3 = 6.7, which is above 6.0 and so predicts corrosion. Sanity-check: the arithmetic is right and both are legitimate — they simply disagree, which is exactly why these indices are directional at best.

**Q11.** The Nalco Handbook cautions that simple scaling indices should seldom be relied on for cooling towers because they:

- A. Are difficult to calculate
- B. Require expensive instruments
- C. Ignore or severely limit temperature and ionic strength effects, ignore scales other than CaCO₃, and ignore ion pairing  ✅ (correct)
- D. Only work above pH 10

_Explanation:_ The indices were developed for simpler waters. They address calcium carbonate alone, handle temperature and ionic strength poorly, and take no account of ion pairing — so on a concentrated, high-TDS tower water they can be badly misleading. Use them for direction; confirm against the treatment programme.

**Q12.** Generally accepted corrosion rates for a well-controlled cooling system are:

- A. Carbon steel < 30 mpy; copper alloys < 2 mpy
- B. Carbon steel < 3 mpy (76 µm/y); copper alloys < 0.2 mpy (5 µm/y)  ✅ (correct)
- C. Both metals < 10 mpy
- D. There are no accepted rates

_Explanation:_ Properly controlled programmes hold carbon steel below about 3 mpy (76 µm/y). Copper alloys, being far more corrosion resistant, are held below 0.2 mpy (5 µm/y) — achievable only if the surfaces are kept clean.

---

