# Track: Industrial Effluent (`track-effluent`)

_Trade waste, paint detack, F&B, DAF_

6 courses.

- [EFF-101 — Effluent Characterisation & Standards](#eff-101-effluent-characterisation-standards)
- [EFF-201 — Paint Detackification](#eff-201-paint-detackification)
- [EFF-202 — Food & Beverage Effluent](#eff-202-food-beverage-effluent)
- [EFF-203 — Dissolved Air Flotation (DAF)](#eff-203-dissolved-air-flotation-daf)
- [EFF-301 — Heavy Metals & pH Neutralisation](#eff-301-heavy-metals-ph-neutralisation)
- [EFF-302 — Tertiary Treatment, Heavy Metal Removal & Sludge Handling](#eff-302-tertiary-treatment-heavy-metal-removal-sludge-handling)

---

## EFF-101 Effluent Characterisation & Standards

| Field | Value |
|---|---|
| Course id | `c-eff-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | none |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); LIMS; Acid / Alkali Neutralisation |

**Summary:** Trade waste is hugely varied. This course shows how to characterise an effluent and which discharge standards apply.

**Learning outcomes:**

- Run a comprehensive effluent characterisation
- Identify the limiting determinand for a given trade
- Apply the correct discharge standard (Municipal vs General Auth vs Special)
- Pick a treatment direction (physical / chemical / biological)

**Sources cited:**

- DWS General Auth (2013)
- Municipal trade-waste by-laws
- Hadron BOD/COD/TSS Removal Calculator

### EFF-101 / m1: Characterisation (45 min)

_Module summary:_ BOD, COD, TSS, NH₃, P, FOG, conductivity, metals — the standard panel.

_Outline:_

- Sampling: composite vs grab
- Laboratory turnaround
- Loading vs concentration thinking

#### Lesson body (312 words)

##### The minimum panel

Before you treat anything, characterise it. Standard panel for industrial effluent:

- **Flow** — peak hourly, daily volume, batch profile if intermittent
- **pH** — equalisation tank average; range hour-to-hour
- **COD / BOD** — sketch the BOD/COD ratio (≥ 0.5 = biodegradable; < 0.3 = recalcitrant)
- **TSS / VSS** — settleable solids vs total
- **TKN, NH₃-N, NO₃-N** — nitrogen forms
- **Total P** — orthophosphate vs total
- **Conductivity / TDS** — proxy for dissolved-salt loading
- **FOG (Fat-Oil-Grease)** — 1664-A solvent extraction
- **Heavy metals** — ICP scan for Cu, Zn, Cr, Ni, Pb, Cd, As (+ Hg if relevant)
- **Anions** — Cl⁻, SO₄, F⁻

Two samples a week for a month establishes the baseline.

##### Composite vs grab

- _COD, BOD, TSS, N, P_ — composite (24 h, flow-paced) is honest. Grab samples lie about variable inflow.
- _pH, residual Cl, DO, sulfide_ — grab only (composites change over time)
- _FOG_ — grab from surface (composite homogenisation breaks emulsion)

##### Loading vs concentration

Concentration tells you what comes out of the tap. _Load_ (kg/day) tells you what the receiving system has to handle. Concentration × volume = load.

A 10 m³/d tannery effluent at 20 000 mg/L COD imposes the same daily load (200 kg) as a 1 000 m³/d brewery at 200 mg/L. The treatment economics are wildly different.

##### What to ask the production floor

A dataset is necessary but not sufficient — also ask:
- What product / batch produces the worst load?
- Is there a campaign / shutdown washdown that spikes flow + COD?
- Is rinse water re-used or once-through?
- Are there any specific spent baths being dumped to drain (chrome, cyanide, paint)?
- Are pH-neutralisation chemicals already on-site?

The answers usually halve the eventual capital cost.

_Source: APHA Standard Methods; DWS WUL guidance._

---

### EFF-101 / m2: Discharge standards (45 min)

_Module summary:_ Municipal sewer permits, General Authorisation for surface discharge, Special Standard.

_Outline:_

- Sewer discharge: COD ≤ 5000, pH 6–10
- GA surface discharge: COD ≤ 75
- Special standard: receiving-water-specific

#### Lesson body (286 words)

##### Three regulatory routes

Industrial effluent has three possible legal destinations, each with its own limits:

###### To municipal sewer (trade-effluent permit)

City by-laws typically allow:

- pH 6–10
- COD ≤ 5 000 mg/L
- TDS ≤ 3 000 mg/L
- Specific limits on metals (Cu 5, Zn 5, Cr 3, Ni 5, Cd 0.5, Pb 5 mg/L typical)
- FOG ≤ 200 mg/L
- Sulfide ≤ 50 mg/L
- T ≤ 40 °C

The works will polish what you discharge. But you pay tariff on COD load.

###### To surface water (General Authorisation)

- pH 5.5–9.5
- COD ≤ 75 mg/L
- Suspended solids ≤ 25 mg/L
- NH₃ ≤ 6 mg/L
- Faecal coliforms ≤ 1 000 per 100 mL

Tightest limits — for example COD ≤ 30 mg/L, ammonia ≤ 2 mg/L (as N), and zero faecal coliforms.

###### Special standard / Water Use Licence

Site-specific. Tighter than GA. Issued where the receiving river is already stressed.

##### Picking your route

Most industrial sites discharge to sewer because sewer limits are 50–100× more lenient than surface-water limits. The trade-effluent tariff is then the operating cost driver — typically R 5–15 per kg COD loaded. A 50 t/month COD reduction saves R 250 000–750 000 a month, which is R 3 million–R 9 million a year.

##### Cumulative effects

Increasingly, regulators look at receiving water _quality_ not just permit compliance. A river already at its assimilative capacity may force a permit holder to reduce load even if they're complying with the original permit. Don't assume "we've always discharged this much" — load limits change.

_Source: National Water Act 1998; DWS GA notice 665 of 2013, amendments 2024; municipal trade-effluent by-laws (Joburg, Tshwane, eThekwini)._

---

### EFF-101 / m3: Treatment direction (40 min)

_Module summary:_ A decision matrix from "BOD-rich" to "metal-laden" effluents.

_Outline:_

- BOD/COD-rich → biological
- Metals-laden → chemical precipitation
- Oily/colloidal → DAF / coalescing

#### Lesson body (334 words)

##### A decision matrix

Walk through these questions in sequence:

###### 1. Is BOD/COD ratio > 0.5?
- **Yes** → Biological treatment is viable. Aerobic for moderate strength, anaerobic for COD above about 2 000–3 000 mg/L.
- **No** → Recalcitrant organics. Need physical/chemical pre-treatment (DAF, oxidation) before biology, or skip biology entirely.

###### 2. Are heavy metals > sewer limits?
- **Yes** → Chemical precipitation first. pH-adjust + lime/caustic to precipitate hydroxides; sulfide polish for ppb residuals. (See EFF-301)
- **No** → Skip the metals stage.

###### 3. Is FOG > 200 mg/L?
- **Yes** → Pre-treat. Gravity grease trap (cheap, low-rate), DAF (better, more expensive), or biological FOG digestion (industrial-only).
- **No** → Skip.

###### 4. Is pH within 6–10?
- **Yes** → No neutralisation needed.
- **No** → Two-stage neutraliser with auto-pH control. Acid + base feeds, residence time, pH probes.

###### 5. Are sulfides / cyanide / chrome(VI) present?
- **Yes** → Specialised pre-treatment. Sulfide → oxidation; CN → alkaline chlorination; Cr(VI) → reduction with sulfite or bisulfite.

###### 6. After all the pre-treatment, can biology handle the residual?
- **Yes** → Activated sludge / anaerobic digester / SBR / MBR
- **No** → Add tertiary polishing: GAC, ozone, RO

##### A sample treatment train

Brewery effluent (3 000 mg/L COD, BOD/COD 0.7, pH 5.2, low metals):

1. Equalisation 12 h
2. pH neutralisation to 7.0
3. Anaerobic UASB (80 % COD removal → 600 mg/L COD)
4. Aerobic SBR (80 % polish → 120 mg/L COD)
5. Optional sand filter for TSS
6. Discharge to sewer (120 mg/L is far inside the 5 000 mg/L sewer limit; it would not meet the 75 mg/L limit for discharge to a river)

##### Hadron tools that help

- BOD/COD/TSS removal calculator → measure your removal efficiency
- Effluent F:M / SRT / Jar Test → optimise biology
- Acid/Alkali → size the neutraliser
- Coagulants Calc → dose any chemical addition

_Source: Metcalf & Eddy Industrial Wastewater chapters; Hadron Effluent Tools._

---

## EFF-201 Paint Detackification

| Field | Value |
|---|---|
| Course id | `c-eff-201` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | EFF-101 |
| Linked app tools | Acid / Alkali Neutralisation; Effluent Tools (BOD / F:M / SRT / Jar Test); Service Report |

**Summary:** How automotive and powder-coat plants kill the tack of overspray paint so it floats out as a dry sludge — the chemistry and operator practice.

**Learning outcomes:**

- Distinguish solvent-borne, water-borne and 2K paint chemistries
- Specify a melamine + organic flocculant detack programme
- Run the daily booth-water tests (pH, conductivity, ORP, residual)
- Trouble-shoot sticky-floor and sludge-density issues

**Sources cited:**

- Hadron / Nalco Paint Detack Treatment Guide
- AWMA Coating Conference papers

### EFF-201 / m1: Paint chemistry & overspray (40 min)

_Module summary:_ Solvent-borne, water-borne, 2K and powder — each behaves differently in the booth water.

_Outline:_

- Resin types: alkyd, epoxy, polyurethane
- Solids loading per car / per panel
- Booth water chemistry baseline

#### Lesson body (280 words)

##### Why paint booth water is a problem

In a spray booth, only 30–50 % of paint actually lands on the part. The rest — overspray — is captured by water curtain or downdraft sump. That water progressively loads up with sticky paint solids that:

- Coat the booth floor and walls — slip hazard, fire hazard
- Block recirculation pumps and nozzles
- Accumulate as a sludge mat that won't float, won't settle, won't pump
- Generate VOC odours

Without detackification, the booth is unusable inside a week.

##### Paint chemistries

Different paint types behave differently in the sump:

###### Solvent-borne
Resin dissolved in organic solvent. Overspray droplets keep their tack until solvent evaporates. Most aggressive on booth water.

###### Water-borne
Resin dispersed in water (latex, acrylic emulsion). Overspray droplets dilute in the sump. Easier to detack, but can re-disperse if pH drifts.

###### 2K (two-component)
Polyurethane, epoxy. Cure on contact regardless of water. Detackification helps by binding the solids before they cure to surfaces.

###### Powder
Electrostatic dry powder, no solvent. If captured to water sump, must coalesce + float (different chemistry from liquid paints).

##### Solids loading

Typical loadings:
- Light vehicle production: 0.05–0.2 kg paint solids per car body
- Truck cab: 0.5–1.5 kg per cab
- Industrial component finishing: 5–15 g/m² coated

Multiply by units/day to get kg solids/day to handle.

##### Booth water baseline

Operator weekly tests:
- pH 7.5–8.5 typical
- Conductivity stable (drift = chemical accumulation)
- ORP > 0 (negative = septic — Beggiatoa, foul odour)
- Sludge depth in pit
- Booth-floor stickiness (subjective but real)

_Source: Hadron Paint Detack Treatment Guide (uploaded), Section 1; Nalco Water Handbook Ch 22._

---

### EFF-201 / m2: Detack programme design (50 min)

_Module summary:_ Melamine resins, organic polymers, dual-pump dosing systems.

_Outline:_

- Cationic detack (kill float)
- Anionic floc (form sludge)
- Dose ranges 50–250 mg/L

#### Lesson body (262 words)

##### How detackification works

Two coupled chemical actions:

###### Stage 1: Cationic detackifier — kill the tack
Cationic polymer (poly-DADMAC, polyamine, or melamine resin) bonds to the paint resin's anionic surface, neutralising charge and "killing" the surface tack. The droplet stops being sticky.

###### Stage 2: Anionic flocculant — form sludge
Anionic polyacrylamide (high MW) bridges multiple detackified particles into large floc. The floc:
- Floats (most water-borne paints) → skimmed off as a sludge mat
- Settles (solvent-borne, dense pigments) → bottom-pumped from sludge cone

Together: tack killed, floc formed, sludge separable.

##### Programme types

###### Melamine-formaldehyde based
Classical, ~80 % of installations. Cationic primary at 50–250 mg/L. Effective on most paint chemistries; some odour.

###### Bentonite + polymer
Clay-based. Bentonite adsorbs solvent; polymer bridges. Used in older systems. Higher sludge volume, lower cost per kg paint.

###### All-organic (polymer-only)
Modern systems. Cationic + anionic polymer dose. No bentonite, lower sludge volume, easier disposal.

###### Sequential mix
Mixed metering of cationic + anionic into the booth recirc. Two pumps, two storage tanks, dose ratio set by jar test.

##### Dose ranges

Typical operating dose:
- Cationic primary: 50–250 mg/L (1–5 L per 1 000 L booth water at 5 % strength stock)
- Anionic floc: 1–5 mg/L (0.1–0.5 L per 1 000 L at 1 % stock)

Always run a fresh jar test for new paint chemistry. Use a 3-jar dose ladder cation × 3-jar dose ladder anion = 9 combinations. Pick the one with cleanest float, no re-dispersion.

_Source: Hadron Paint Detack Treatment Guide, Sections 3–4; AWMA coatings conference papers._

---

### EFF-201 / m3: Daily operator checks (40 min)

_Module summary:_ pH, conductivity, residual coag, sludge depth — the four-test daily round.

_Outline:_

- pH 7.5–8.5
- Conductivity drift
- Sludge depth in the pit
- Booth-floor stickiness

#### Lesson body (264 words)

##### The four-test daily round

Take these readings every shift:

###### 1. pH
Target 7.5–8.5 (most programmes). Drift up = caustic accumulation from caustic-substrate cleaners; drift down = paint resin oxidation, septic.

###### 2. Conductivity
Trends matter more than absolute. Steady-state ≈ 1 500–3 500 µS/cm. Sharp rise = chemical overdose or losing make-up control.

###### 3. Residual cationic detackifier
Use a cationic-charge titration (Mütek-style streaming-current detector or simple charge-demand titration). Negative = under-dosed, paint will redisperse. > 0 = adequate dose.

###### 4. Sludge depth + booth-floor inspection
- Sludge depth in pit: log mm. Skim or pump when > target (200–500 mm depending on pit design).
- Booth floor: dragging fingertip across grating — should be tacky-to-firm, not gummy.

##### Settled sludge

Periodic 30-minute settlement test (1 L Imhoff cone or equivalent):
- Healthy: 200–400 mL/L floats; clear water below
- Re-dispersing (under-dosed cation): cloudy water + slow float
- Sticky carry-over (over-dosed cation): floats + bottom layer + grease ring

##### Make-up control

Booth water evaporates and is dragged out as sludge. Make-up is added to maintain level. The make-up rate sets your overall chemistry concentration:

- Add too much = dilute programme, paint re-disperses
- Add too little = chemicals concentrate, foam forms, sludge over-condenses

Most plants run a level-trigger auto-make-up with periodic blowdown to control TDS.

##### Sludge skim / bottom-pump

Every 4–8 h: skim float to dewatering pit. Every shift: log volume removed. Sludge runs ~ 5–8 % DS leaving the booth. Belt-press or filter-press dewaters to 30–40 % cake.

_Source: Hadron Paint Detack Treatment Guide, Section 5._

---

### EFF-201 / m4: Trouble-shooting (30 min)

_Module summary:_ Common faults: sticky floor, foam, sludge that won't skim.

_Outline:_

- Under-dosed cation → sticky
- Over-dosed cation → re-dispersed
- Foam: try defoamer or anionic boost

#### Lesson body (281 words)

##### Sticky booth floor

Symptom: paint solids smear, gummy patches on grating.
Cause: under-dosed cationic detackifier. The droplets aren't being killed before settling.
Fix:
1. Run a cationic-charge titration. Negative reading confirms under-dose.
2. Increase cation dose 25 % at a time, retest after 4 h
3. If problem persists, jar-test against fresh paint chemistry — formulation may have changed at the spray supplier.

##### Re-dispersed sludge

Symptom: floc breaks apart, water turns cloudy, no clean float.
Cause: over-dosed cation re-stabilises as positive zeta-potential. Or chemistry ageing.
Fix:
1. Dilute booth water 10–20 %
2. Reduce cation dose
3. Increase anion (often the answer is more bridging, not less cation)

##### Foam / surface scum

Symptom: foam on surface, doesn't settle.
Cause: surfactants from substrate cleaners; or air entrainment from over-aerated recirc; or specific paint additive.
Fix:
1. Add silicone defoamer (50–200 mg/L)
2. Reduce surfactant inflow (substrate clean before paint, not during)
3. If from paint, switch to lower-foaming detack chemistry

##### Septic odour / black sludge

Symptom: "rotten egg" or rancid smell, ORP negative.
Cause: anaerobic bacteria in pit, sulfide formation. Common after weekend shutdowns.
Fix:
1. Shock biocide (glutaraldehyde or DBNPA) at 50–100 mg/L
2. Increase recirculation flow / aeration
3. Reduce sludge residence time in pit

##### Sludge that won't dewater

Symptom: belt-press cake too soft, won't release from belt; centrifuge spinning sludge instead of compacting.
Cause: programme imbalance — too much polymer, too little floc strength.
Fix:
1. Reduce polymer dose to dewatering aid
2. Switch to a more ionic-strength polymer (anionic for water-borne, cationic for solvent)
3. Pre-condition sludge with FeCl₃ or alum before press

_Source: Hadron Paint Detack Treatment Guide, Section 6; site case-studies._

---

## EFF-202 Food & Beverage Effluent

| Field | Value |
|---|---|
| Course id | `c-eff-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | EFF-101 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Acid / Alkali Neutralisation |

**Summary:** High-BOD, FOG-laden, often warm — F&B effluents tend to crash sewers. Pre-treatment design + biological options for on-site treatment.

**Learning outcomes:**

- Profile a typical brewery / dairy / abattoir effluent
- Specify FOG removal (gravity vs DAF vs IGF)
- Decide between anaerobic + aerobic on-site treatment
- Manage the COD-NH₃ balance for biological systems

**Sources cited:**

- Hadron Food & Beverage Effluent Guide
- Brewers Association — wastewater best practice

### EFF-202 / m1: Sector profiles (50 min)

_Module summary:_ Brewery, dairy, abattoir, soft-drink, sugar — load profiles & seasonal swings.

_Outline:_

- Brewery: COD 2–8 kg per m³ of effluent
- Dairy: COD 1–5 kg/m³
- Abattoir: COD 5–15 kg/m³, high N

#### Lesson body (313 words)

##### Brewery (lager / craft / micro)

The cleanest of the F&B effluents in some ways — high carbohydrate, no surfactants beyond CIP. But _huge_ batch peaks (yeast pull, tank wash, line CIP).

- COD: 2–8 kg per m³ of effluent (2 000–8 000 mg/L). A brewery discharges roughly 3–6 hL of effluent for each hL of beer
- BOD: 1.5–5 kg per m³ of effluent
- BOD/COD ratio: 0.6–0.7 (highly biodegradable)
- pH: 4–11 swings hour by hour (CIP cycles)
- TSS: 100–500 mg/L
- N + P: usually adequate ratio for biology

A 100 hL/day micro-brewery discharges about 40 m³/day of effluent that carries 80–320 kg COD/day — the load of a town of about 700 to 2 700 people, at 120 g COD per person a day.

##### Dairy

Milk + whey are nutrient-rich, biodegradable, high FOG.

- COD: 1–5 kg per m³ milk processed
- FOG: 100–500 mg/L (very high, source of foaming + line clog)
- Lactose-rich → easy biology, but rapid souring if equalised too long
- pH 4–11 swings (alkaline CIP, acid CIP)
- Casein precipitates at pH 4.6 — pre-treat upstream of biology

##### Abattoir

The dirtiest. Blood, manure, paunch contents, fat.

- COD: 5–15 kg/m³ effluent
- FOG: 500–2 000 mg/L
- High N (urea, blood proteins → NH₃ in days)
- Suspended solids high
- Strong odour, septic in hours

Pre-treatment via screening, equalisation + DAF is mandatory. Direct biology fails.

##### Soft drinks / sugar / confectionery

High BOD from sugar, low N (sugar carries no nitrogen). Need supplemental nitrogen for biological treatment (urea or NH₃ dose).

##### Seasonal swings

Most F&B plants run campaign-style — wine in Feb–May, citrus in May–Aug, sugar in Apr–Dec. Designed for peak season; in off-season may need partial-throughput or recycle-loop operation.

_Source: Hadron Food & Beverage Effluent Guide (uploaded), Section 1; Brewers Association — wastewater BMP._

---

### EFF-202 / m2: Pre-treatment (50 min)

_Module summary:_ pH adjust, FOG separation, screening — before any biology.

_Outline:_

- Equalisation tank: 6–24 h volume
- Static skimmers vs DAF / IGF
- Auto-pH dosing

#### Lesson body (216 words)

##### The four pre-treatment stages

Before any biology, F&B effluent needs:

###### 1. Screening
1 mm screen at minimum. Removes hops, paunch, packaging fragments, hair, bones.

###### 2. Equalisation tank

The single most important tank in F&B. Without it:
- Biology is shocked by hourly load swings
- pH chemistry can't keep up with CIP cycles
- Pumping system can't size

Sizing: 6–24 h volume, equal to peak day's flow. Mixing essential (avoid sour pockets). Cover for odour control.

###### 3. pH neutralisation

Auto-pH dosing system: HCl (or H₂SO₄) for alkaline, NaOH (or Ca(OH)₂) for acidic. Two-stage with intermediate measurement. pH probe with ATC and weekly calibration.

###### 4. FOG removal

Three options:

- **Static skimmers / API separators** — gravity. Cheap. Removes 60–80 % FOG. Slow (HRT 4–8 h).
- **Dissolved-air flotation (DAF)** — microbubbles float emulsified FOG. 90–95 % removal at 5–10 m/h. (See EFF-203.)
- **Induced gas flotation (IGF)** — like DAF but uses inducers, simpler, lower removal.

##### When pre-treatment is enough

Sometimes a high-rate aerobic system can handle the residual without a separate biological stage. SBR (sequencing batch reactor) is popular — 4 cycles/d × fill / aerate / settle / decant.

For COD > 3 000 mg/L, anaerobic before aerobic almost always pays.

_Source: Hadron F&B Effluent Guide, Sections 2–3._

---

### EFF-202 / m3: Anaerobic treatment (UASB / EGSB) (50 min)

_Module summary:_ When biogas pays back the capital — typically COD > 3000 mg/L.

_Outline:_

- UASB granule formation
- COD removal 80–90 %
- Biogas: 0.4 m³/kg COD removed

#### Lesson body (276 words)

##### Why anaerobic

For COD > 2 000 mg/L:
- Anaerobic produces biogas → energy recovery
- 80–90 % COD removal at modest energy input
- Sludge yield 5–10× lower than aerobic
- Footprint smaller than equivalent aerobic

Below 2 000 mg/L COD, anaerobic struggles — slow kinetics, aerobic wins.

##### UASB — upflow anaerobic sludge blanket

The dominant technology for F&B effluents:
- Sludge granules form naturally — pellet of methanogens with high specific activity
- Effluent enters bottom, rises through granular bed, biogas separated at top
- HRT 4–8 h (way faster than CSTR digester)
- Removal: 80–90 % COD
- Granule formation 3–6 months on ramp-up

Operating temperature 30–35 °C (mesophilic). Ramp up slowly — over-feeding kills granules.

##### EGSB — expanded granular sludge blanket

The next-generation UASB:
- Higher upflow velocity (4–10 m/h vs 1–2 m/h UASB)
- Better mass transfer
- Smaller footprint at same load
- More forgiving to load swings

Used at brewery / sugar / paper mill scales.

##### Biogas yield and use

Yield: 0.4 m³ CH₄ / kg COD removed. A brewery with 1 000 kg COD/d removed → 400 m³ CH₄/d → ~ 4 000 kWh thermal value → 1 500 kWh electrical via CHP.

Most plants flare excess; modern plants run a CHP (combined heat-and-power) and offset 30–60 % of plant energy.

##### Trouble-shooting

- VFA accumulation → reduce feed rate, raise alkalinity
- Granule washout → check upflow velocity, gas-solid separator design
- Sour effluent (pH dropping below 6.5) → emergency lime feed, halve feed rate

_Source: Hadron F&B Effluent Guide, Section 4; Lettinga & Hulshoff Pol — UASB design papers; Brewers Association BMP._

---

### EFF-202 / m4: Aerobic polishing (30 min)

_Module summary:_ MBR or conventional AS following the anaerobic stage.

_Outline:_

- SBR vs continuous AS
- SRT control for nitrification
- Final discharge polish

#### Lesson body (221 words)

##### Why aerobic polishing after anaerobic

UASB effluent at 80 % COD removal still carries 400–800 mg/L COD. Aerobic stage cuts this to < 75 mg/L (GA discharge) or < 30 mg/L (special standard).

##### SBR (Sequencing Batch Reactor)

A single tank running cycles:
1. Fill (15 min – 2 h)
2. Aerate (4–6 h)
3. Settle (1 h)
4. Decant (30 min)
5. Idle / waste sludge

Whole cycle 6–8 h, so 3–4 cycles per day. Operationally simpler than continuous AS — no clarifier, no RAS pumps. But control system is more complex (timers, level sensors, auto-decant).

##### Continuous AS

Standard activated-sludge if flow / load is constant. SRT 8–15 d, MLSS 3 000–4 500 mg/L.

##### SRT control for nitrification

F&B effluent is high in N (especially abattoir). To nitrify reliably:
- SRT > 12 d (winter)
- DO > 2 mg/L
- Alkalinity supplementation if low

Without nitrification, effluent NH₃ remains high — fails GA limit of 6 mg/L.

##### Final discharge polish

After AS:
- TSS clarifier (if not in SBR)
- Sand filter (residual TSS, BOD)
- Optional UV (microbiological compliance)

For large dairy / brewery, MBR (membrane bioreactor) replaces clarifier + sand filter — gives constant 0.1 NTU, 5 mg/L TSS effluent.

_Source: Hadron F&B Effluent Guide, Section 5; Metcalf & Eddy industrial wastewater chapters._

---

## EFF-203 Dissolved Air Flotation (DAF)

| Field | Value |
|---|---|
| Course id | `c-eff-203` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | EFF-101 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test) |

**Summary:** DAF is the workhorse of FOG, algae and low-density-floc removal. This course covers principle, sizing and operation.

**Learning outcomes:**

- Explain Henry's-law solubilisation and bubble release
- Size a DAF on hydraulic + solids loading
- Set air:solids ratio and recycle pressure
- Diagnose loss-of-float and short-circuiting

**Sources cited:**

- Hadron / Nalco DAF Manual
- Bratby — Coagulation & Flocculation in Water Treatment

### EFF-203 / m1: Principle (30 min)

_Module summary:_ Pressurise, saturate, release. The microbubble physics in 30 minutes.

_Outline:_

- Henry's law and saturator vessel
- Bubble size 30–80 µm
- Particle-bubble agglomeration

#### Lesson body (283 words)

##### How DAF works in 30 seconds

1. A side-stream of treated effluent (recycle, typically 8–30 % of feed flow) is pumped through a saturator vessel held at 4–6 bar pressure with compressed air.
2. At that pressure, water dissolves about 6× as much air as at 1 bar.
3. The pressurised, air-saturated recycle is mixed with incoming effluent + chemicals, then released into the DAF tank at 1 bar.
4. The instant pressure drop releases dissolved air as ~ 30–80 µm microbubbles.
5. Microbubbles attach to floc + FOG droplets, dramatically reducing apparent density.
6. Particle-bubble agglomerate floats to the surface as a sludge mat.
7. Surface skimmer mechanically removes the float; clarified effluent leaves through a submerged outlet.

##### Henry's Law

The amount of air dissolved is proportional to pressure:

  Cs(P) = K × P

where K is the Henry constant for air in water. At 5 bar gauge (6 bar absolute), 6× as much air dissolves as at atmospheric.

##### Bubble size and capture

Bubble size 30–80 µm gives:
- Slow rise (Stokes), allowing contact time with particles
- Adequate buoyancy when attached
- High surface-area-to-volume → good attachment kinetics

Bubbles > 200 µm rise too fast; < 20 µm don't lift particles.

##### Particle-bubble agglomeration

Three mechanisms:
1. **Direct adhesion** — hydrophobic surface (FOG, bacteria) directly captures bubble
2. **Entrainment** — bubble physically traps a particle in its rising path
3. **Pre-attachment** — if floc is formed first by polymer, bubbles get trapped inside the floc as it forms

DAF works best with all three — flocculate first, then float.

_Source: Hadron DAF Manual (uploaded), Section 1; Bratby — _Coagulation & Flocculation in Water and Wastewater Treatment_, Ch 7._

---

### EFF-203 / m2: Sizing (45 min)

_Module summary:_ Hydraulic loading 5–15 m/h, solids loading 5–12 kg/m²·h, A:S 0.005–0.06.

_Outline:_

- Surface area from peak flow
- Air:solids ratio for solids type
- Recycle ratio 8–30 %

#### Lesson body (289 words)

##### Hydraulic loading

Surface loading rate (SOR or hydraulic load):

  SOR = (Q + Q_recycle) / A

Typical: 5–15 m/h. Low end for fragile floc (algae); high end for industrial sludge thickening.

Compared with sedimentation (1–3 m/h) DAF is 3–5× more compact.

##### Solids loading

  Solids load = mass solids in feed / area of DAF surface

Typical 5–12 kg/m²·h for clarification, 2–6 kg/m²·h for sludge thickening.

##### Air-to-solids ratio (A:S)

The single most important sizing number:

  A:S = 1.3 × sₐ × (f × P − 1) × R / (Q × X)

where sₐ = solubility of air in water (about 18.7 mL/L at 20 °C), f = saturator efficiency (0.7–0.8), P = absolute saturator pressure (atm), R = recycle flow, Q = feed flow, X = feed solids (mg/L), and 1.3 is the mass of 1 mL of air in mg. The term (f × P − 1) is the air that comes out of solution when the pressure drops back to 1 atm.

Typical:
- Clarification: A:S = 0.005–0.015
- Sludge thickening: A:S = 0.02–0.06
- Difficult sludges (FOG-laden, viscous): up to 0.10

Below the minimum A:S, particles don't all attach a bubble; you get short-circuit failures.

##### Recycle ratio

Recycle ratio R = Q_recycle / Q_feed. Typical 8–30 %. Higher recycle = more air available + dilution of feed (which improves visibility for the bubbles to attach).

##### Saturator pressure

5–6 bar typical. Higher pressure dissolves more air but burns more energy. Saturator "f" factor — how completely the saturator equilibrates pressure-air-water — depends on internals (random packing, structured packing, baffles); good design gets 80 %.

_Source: Hadron DAF Manual, Section 2; Edzwald — _Dissolved Air Flotation in Water and Wastewater Treatment_, IWA Publishing._

---

### EFF-203 / m3: Operation (40 min)

_Module summary:_ Recycle pressure, saturator level, skimmer speed, sludge consistency.

_Outline:_

- 4–6 bar saturator typical
- Skimmer paddle speed
- Sludge dryness 2–4 %

#### Lesson body (278 words)

##### Daily routine

The DAF operator's morning round:

1. **Saturator pressure** — should sit at design (typically 5–6 bar). Drop = compressor or relief-valve issue.
2. **Saturator level** — sight glass; should be 50–70 % full. Too high = water carries-over to outlet; too low = air carries-through, no microbubbles.
3. **Recycle pump pressure** — confirms recycle flow. Check magflow if available.
4. **Float quality** — looks like a coffee-foam mat; thick, stable, easily skimmable. Watery / non-cohesive = under-dosed coagulant.
5. **Effluent turbidity** — should be < 30 NTU after DAF on chemical-treated effluent. Higher = breakthrough or air loss.
6. **Skimmer speed** — too fast tears up the float; too slow lets it drown. Adjust to remove most of the float without breaking it.
7. **Sludge pit level** — make sure float is being collected and not just being skimmed onto an overflowing trough.

##### Float dryness

Good DAF sludge is 2–4 % dry solids. With polymer + favourable chemistry, can reach 5–6 %. Wet float (< 1 % DS) is symptomatic of skimmer too aggressive or air-bubble release insufficient.

##### Polymer dose

Most DAF chemistry runs a 2-stage programme:
- Cationic / inorganic primary coagulant (alum, ferric, PAC) at 30–100 mg/L
- Anionic polymer at 0.2–1 mg/L for floc bridging

Inject the primary 1–2 min upstream of the DAF (give time for charge neutralisation); polymer 10–30 sec upstream (immediate before float).

##### Compressor / saturator condition

Quarterly: open the saturator inspection cap, look for biofouling on the packing. Annual: relief-valve test, compressor air-receiver drain, pressure-gauge calibration. Air leaks anywhere in the saturator/release path destroy A:S; find and seal them.

_Source: Hadron DAF Manual, Section 3._

---

### EFF-203 / m4: Trouble-shooting (25 min)

_Module summary:_ Sinking sludge, no float, scum break-up.

_Outline:_

- Loss of saturation → check air supply
- Float break-up → polymer overdose

#### Lesson body (270 words)

##### Sinking sludge / loss of float

Symptom: sludge mat fragments and falls to bottom; effluent gets cloudy.
Causes:
1. A:S ratio too low — increase recycle pressure or recycle rate
2. Saturator running low / no air — refill, check air supply
3. Polymer dose wrong (too low or too high) — re-jar test
4. Inflow surge breaks mat — install / improve flow distributor

##### No float at all

Symptom: water comes through cloudy, no skimmable layer.
Causes:
1. Saturator empty (bypassed) — check air feed, level switches
2. Coagulant dose stopped — pump failure, empty tank
3. pH outside coagulant window — auto-pH dosing failed

##### Float break-up (over-treated)

Symptom: mat starts to break apart in random patches.
Causes:
1. Polymer overdose — re-stabilises particles
2. Skimmer running too fast — reduce
3. Excess turbulence at outlet — baffle the outlet weir

##### Excessive scum carry-over

Symptom: clarified effluent has surface debris.
Causes:
1. Skimmer too slow or running blind — adjust
2. Float ring around outlet weir — install scum baffle / oil-skimmer
3. Sludge trough overflowing back into clarified zone

##### Pump cavitation in recycle

Symptom: noisy recycle pump, dropping pressure.
Causes:
1. NPSH starved (saturator level too low) — top up
2. Air entrainment in pump suction — re-pipe with proper flooded suction

##### Maintaining performance

A well-run DAF should hold its operating envelope for years with minimal intervention. The key is daily monitoring and quick response to drift; once any of these fault patterns has run for hours, recovery is slow.

_Source: Hadron DAF Manual, Section 4; Edzwald — DAF for Water Treatment._

---

## EFF-301 Heavy Metals & pH Neutralisation

| Field | Value |
|---|---|
| Course id | `c-eff-301` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | EFF-101 |
| Linked app tools | Acid / Alkali Neutralisation; Effluent Tools (BOD / F:M / SRT / Jar Test); LIMS |

**Summary:** Hydroxide precipitation, sulfide polishing, pH-vs-solubility curves. Core for plating, mining and electronics effluents.

**Learning outcomes:**

- Read a metal solubility-vs-pH curve
- Specify a 2-stage neutraliser with auto-pH control
- Choose lime vs caustic vs soda ash on cost + sludge
- Polish to ppb metals using sulfide or chelate-resin

**Sources cited:**

- EPA — Metals Removal from Industrial Wastewater
- Crites & Tchobanoglous

### EFF-301 / m1: Metal hydroxide chemistry (45 min)

_Module summary:_ Each metal has its own solubility minimum — the regulatory limit decides which pH you target.

_Outline:_

- Cu min ≈ pH 9.0–9.5
- Zn min ≈ pH 9.5–10.5
- Cr(III) ≈ pH 8.5; Cr(VI) → reduce first
- Ni / Cd / Pb minima
- Cyanide: destroy it first, never acidify

#### Lesson body (466 words)

##### The principle

Most heavy metals form insoluble hydroxides. Add OH⁻ (lime / caustic / soda ash), pH rises, hydroxide precipitates. Filter / clarify / dewater. Dispose of metal-bearing sludge.

  M²⁺ + 2 OH⁻ → M(OH)₂↓

Each metal has its own minimum solubility pH, set by its Ksp. Above _and below_ that pH the hydroxide redissolves.

##### Solubility-vs-pH curves

| Metal | pH min | Min solubility |
|---|---|---|
| Zn(OH)₂ | 9.5–10.5 | 0.01 mg/L |
| Cu(OH)₂ | 9.0–9.5 | 0.05 mg/L |
| Ni(OH)₂ | 10.0 | 0.07 mg/L |
| Cd(OH)₂ | 10.0 | 0.005 mg/L |
| Pb(OH)₂ | 9.5–10.5 | 0.01 mg/L |
| Cr(III)(OH)₃ | 8.5 | 0.05 mg/L |
| Fe(III)(OH)₃ | 7.0 | < 0.01 mg/L |
| Hg(OH)₂ | wider, but precipitate poor | needs sulfide |

These are theoretical minimum values for a single metal in clean water. Complexing agents such as ammonia, cyanide, and EDTA hold far more metal in solution, so confirm the target pH with a jar test.

A common compromise: at pH 9.5, you get adequate removal of most metals simultaneously. For multi-metal effluent, target pH 9.5–10 as compromise.

##### Cr(VI) — special case

Hexavalent chromium (CrO₄²⁻, Cr₂O₇²⁻) is _soluble_ at any pH and acutely toxic. Two-step:

1. Reduce to Cr(III) at pH 2–3 with sulfite (NaHSO₃, SO₂) or ferrous sulfate (FeSO₄):
   Cr(VI) + 3 Fe(II) → Cr(III) + 3 Fe(III)
2. Raise pH to 8.5 to precipitate Cr(OH)₃

##### Other special cases

- **Mercury (Hg)** — hydroxide poor; use sulfide (Na₂S, NaHS, TMT-15)
- **Arsenic** — requires pre-oxidation As(III) → As(V); precipitate with FeCl₃ at pH 6–7
- **Cyanide (CN⁻)** — destroy it by two-stage alkaline chlorination before any other treatment (see the next section)

##### Cyanide — destroy it first

**Never let cyanide-bearing waste mix with acid.** Below about pH 9, cyanide turns into hydrogen cyanide gas, which can kill within minutes. Keep cyanide streams separate from acid and chromium streams, and destroy the cyanide before the waste goes anywhere else.

1. **Stage 1** — hold the pH at 10 or higher (about 11 is usual) and add hypochlorite to convert cyanide to cyanate. If the pH falls under 10, toxic cyanogen chloride gas forms
2. **Stage 2** — lower the pH to 8–8.5 and add more hypochlorite to convert the cyanate to carbon dioxide and nitrogen
3. Only then send the stream to metals precipitation

Control both stages with pH and ORP probes, and fit a hydrogen cyanide gas detector where cyanide solutions are handled.

##### Sludge implications

Hydroxide sludge is voluminous (1.5–2 % DS at clarifier underflow). Volume can be 5–10 % of treated effluent. Dewatering to 30 % cake essential before disposal.

_Source: USEPA — Removal of Heavy Metals from Water; Crites & Tchobanoglous Ch 12._

---

### EFF-301 / m2: Two-stage neutraliser (45 min)

_Module summary:_ Acid attack → caustic neutralise — with safe G-values and pH instruments.

_Outline:_

- HCl / H₂SO₄ acid feed
- NaOH / Ca(OH)₂ / Na₂CO₃ neutralise
- Stage 1 pH 2–3 (Cr reduction), Stage 2 pH 9–10

#### Lesson body (326 words)

**Warning: cyanide.** Never send cyanide-bearing waste to this neutraliser. Stage 1 runs at pH 2–3, and acid releases hydrogen cyanide gas from cyanide. Segregate cyanide streams and destroy the cyanide first (see m1).

##### Why two stages

Single-stage neutralisation at pH 9.5 fights against itself: at pH 9.5, Cr(VI) is still soluble, and any acid surge can drive metals back into solution. Two-stage gives finer control:

###### Stage 1 — pH 2–3 (acid attack)
- Adds HCl or H₂SO₄ to drive pH down
- Sulfite or ferrous sulfate dose for Cr(VI) reduction
- Residence time 20–30 min
- All metals soluble; acidic conditions

###### Stage 2 — pH 9–10 (alkaline precipitation)
- NaOH, lime, or soda ash dose
- Polymer dose for floc formation
- Residence time 30–60 min
- Hydroxide precipitates form
- Sludge separates in subsequent clarifier or DAF

##### Auto-pH control

Stage-by-stage pH probes drive the chemical pumps. Rules:

- Probes calibrated weekly at minimum (acid environment is harsh on glass)
- Backup probe: install two probes per stage with cross-check alarm
- Dead-band 0.2 pH to prevent hunting
- Slow-response integral term — pH systems oscillate without it

##### Lime vs caustic vs soda ash

| Reagent | Cost | Sludge | Notes |
|---|---|---|---|
| NaOH (50 %) | High | Low (Na soluble) | Easy to dose, no scale |
| Ca(OH)₂ (lime, slurry) | Cheap | High (Ca remains) | Dosing system more complex |
| Na₂CO₃ (soda ash) | Medium | Some carbonate | Useful for Pb, Cd |

For highly acidic effluent, lime is cheapest by mass; for clean dose control, NaOH; for specific metal targets (lead), soda ash.

##### Storage and feed

- 32 % HCl: HDPE tanks, Hastelloy/Viton seals on pumps
- 50 % NaOH: HDPE or steel-lined, heat-traced (freezing point 12 °C at 50 %)
- Lime slurry: agitated tank, eccentric-rotor pumps to handle solids

_Source: WRC Handbook B6 (chemical neutralisation); Hadron Acid/Alkali Calculator._

---

### EFF-301 / m3: Polishing techniques (45 min)

_Module summary:_ Sulfide precipitation and ion-exchange resins for sub-ppm metals.

_Outline:_

- Na₂S / TMT-15 sulfide polish
- Chelating resin (Lewatit TP207)
- Membrane diffusion

#### Lesson body (269 words)

##### Why polishing matters

Hydroxide precipitation gives 0.05–1 mg/L residual metals. Some discharge permits demand 0.05–0.5 mg/L for specific metals (especially Cr, Cd, Hg). At those levels, two polishing technologies dominate:

##### Sulfide precipitation

Metal sulfides have far lower solubility than hydroxides:

  M²⁺ + S²⁻ → MS↓

Solubility comparison (mg/L):
| Metal | Hydroxide | Sulfide |
|---|---|---|
| Cu | 0.05 | 0.0002 |
| Ni | 0.07 | 0.001 |
| Pb | 0.01 | 0.001 |
| Cd | 0.005 | 0.00005 |
| Hg | poor | 0.00001 |

Implementation:
- Add Na₂S, NaHS, or TMT-15 (trimercaptotriazine) at 1.05–1.2 stoichiometric ratio
- Dose at pH 8–9 (avoid H₂S evolution at low pH)
- Polymer + clarifier downstream
- Excess sulfide must be removed (catalysed air oxidation) before discharge

Risks: H₂S off-gassing if pH drops; black, foul-smelling sludge; operator-protection critical.

##### Chelating ion-exchange resin

Selective resins (Lewatit TP207, Purolite S930+, Dowex M4195) bind specific metals via chelating functional groups:

- Iminodiacetic acid groups → Cu, Ni, Zn, Cd, Pb
- Bispicolylamine → Cu, Ni preferentially
- Aminophosphonic → broader spectrum

Process:
- Polished effluent passes through column at 10–20 BV/h
- Column loads to 30–50 g metal / L resin
- Elute with HCl or H₂SO₄ to recover metal as concentrate
- Re-condition, return to service

Expensive, but the only route to ppb residuals + metal recovery (chrome plating, copper electrowinning).

##### Membrane diffusion (DDD)

For very dilute effluents with minimal organic load, donnan-dialysis membranes can selectively migrate metals to a concentrate stream. Niche application.

_Source: Crites & Tchobanoglous Ch 12; Lewatit / Purolite resin manuals._

---

### EFF-301 / m4: Sludge & disposal (30 min)

_Module summary:_ Hazardous classification, encapsulation, recycling routes.

_Outline:_

- Hazardous waste classification (GN R634, R635, R636)
- Encapsulation / S/S
- Resource recovery (Cu, Ni)

#### Lesson body (452 words)

##### What kind of waste is metal sludge

Metal hydroxide sludge from chemical precipitation is normally a **hazardous waste**. Three sets of rules under the National Environmental Management: Waste Act (NEMWA) apply:

- **Waste Classification and Management Regulations** (GN R634 of 2013, as amended) — the generator must classify the waste within 180 days and keep a safety data sheet for it
- **Norms and Standards for Assessment of Waste for Landfill Disposal** (GN R635 of 2013) — laboratory tests of total and leachable concentrations place the waste in Type 0 to Type 4. Type 0 waste may not go to landfill until it has been treated
- **Norms and Standards for Disposal of Waste to Landfill** (GN R636 of 2013) — the type decides the landfill: Type 1 goes to a Class A landfill, Type 2 to Class B, Type 3 to Class C, and Type 4 to Class D

Disposal also requires:

- A waste manifest for each load, and a licensed transporter
- A licensed landfill of the right class (few Class A sites exist nationally)
- A realistic budget: hazardous disposal is a large cost, so get current quotes for dewatered cake

##### Encapsulation / stabilisation-solidification (S/S)

Mix sludge with cement, fly ash, or proprietary binder. Result: monolithic block with metals locked in cement matrix. After S/S:
- Leachable concentrations in the GN R635 assessment fall
- The waste can move to a lower-risk type (for example from Type 1 to Type 2 or 3), which allows a lower class of landfill
- Disposal cost falls

S/S adds 50–100 % to the mass and has its own cost, so compare the total cost of both routes before you choose.

##### Resource recovery

Ideal but rare. Some technologies recover the metal:

- **Ion-exchange + electrowinning** — Cu, Ni from rinse waters recovered as plating-grade metal
- **Hydrometallurgical leaching** — Cr, Zn from sludges (chemical-recycling plants in Europe)
- **Cement kiln co-processing** — sludge fed as cement raw material; metals locked in clinker

For a typical industrial plant in SA, only ion-exchange + electrowinning is locally viable, and only for high-value (Cu, Ni) operations.

##### On-site waste minimisation

Better than treatment:
- **Counter-current rinse** — reduces drag-out 80–95 %
- **Closed-loop spray** — captures evaporated metal mist
- **Bath maintenance** — extend bath life 5–10× with carbon filtration, ion-exchange polish
- **Source segregation** — keep cyanide waste, chrome waste, and acid waste in separate streams. Cyanide must never meet acid

These cut metal load to the wastewater plant by 50–90 %, often saving more than the treatment plant ever could.

_Source: NEMWA — GN R634, R635 and R636 of 23 August 2013; HASA and CMP local case-studies; Eskom mining-effluent papers._

---

## EFF-302 Tertiary Treatment, Heavy Metal Removal & Sludge Handling

| Field | Value |
|---|---|
| Course id | `c-eff-302` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | EFF-101, EFF-301 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Acid / Alkali Neutralisation; LIMS |

**Summary:** What leaves after secondary treatment still carries phosphate, refractory organics, pathogens and — on an industrial site — dissolved metals. This Advanced course covers effluent disinfection and why no mechanical method leaves a residual; tertiary phosphate precipitation with aluminium, iron and lime, and the pH window each demands; activated carbon for organics and chlorine residual. It then treats heavy metals through the solubility product that governs every precipitation decision, the special cases of hexavalent chromium and cyanide, and the prevention-first management programme that beats end-of-pipe treatment. It closes on the sludge you have created: thickening, dewatering and the economics of removing water.

**Learning outcomes:**

- Specify a tertiary disinfection method and explain why mechanical methods require chemical follow-up
- Select aluminium, iron or lime for phosphate precipitation and state the pH window and sludge penalty of each
- Explain the role of activated carbon in organics and chlorine residual removal
- Use the solubility product to select hydroxide, sulfide or carbonate precipitation for a given metal
- Describe the two-stage alkaline chlorination of cyanide and the pretreatment of hexavalent chromium
- Calculate the volume reduction achieved by sludge thickening and select a dewatering target from the disposal route

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.24, Tertiary Effluent Treatment (Eqs. 24.4–24.6)
- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.25, Heavy Metal Removal (Eqs. 25.17–25.18, Table 25.2)
- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.26, Sludge Manipulation

### EFF-302 / m1: Tertiary objectives & disinfection (40 min)

_Module summary:_ What tertiary treatment adds, why mechanical disinfection leaves no residual, and the chemical options.

_Outline:_

- What tertiary treatment adds
- Mechanical disinfection and the residual problem
- Chlorination and its alternatives

#### Lesson body (444 words)

##### What tertiary treatment adds
Secondary treatment removes BOD and suspended solids. **Tertiary** treatment addresses what is left, and its objectives are specific:
- **disinfection**, through chemical or mechanical means;
- **dechlorination** for water discharge;
- **solids removal**;
- **ammonia reduction**;
- **phosphate reduction**; and
- **organics removal**.

Note the second item. If you chlorinate to disinfect, you must then **remove the chlorine before discharge** — the disinfectant that protects the public is toxic to the receiving water.

##### Mechanical disinfection and the residual problem
The goal of disinfection is **killing microorganisms in water to ensure suitability of the water for entry into the environment**. But a kill alone is not sufficient. The process **must not only provide a sufficient kill of microorganisms but also provide a residual effect to maintain control over the microbial population**, controlling and **preventing pathogenic bacteria from growing and recontaminating the water**.

That requirement condemns the mechanical methods to a supporting role. **Mechanical or physical disinfection processes include ultraviolet light, radiation, and heat. While these treatments can kill bacteria, none have a residual effect, and the bacteria can recontaminate water after treatment.** Consequently, **mechanical treatment is often followed by chemical treatment that has disinfection persistence in water**.

##### Chlorination and its alternatives
The chemical options are **chloramines, bromine, iodine, hydrogen peroxide, chlorination with chlorine gas or bleach (sodium hypochlorite)**, and in some cases **ozone and chlorine dioxide**.

**Use of ozone and chlorine dioxide is less common because, as gases, they tend to flash off and do not provide long-term microbial control.**

**South African limit.** The General Authorisation limits free chlorine in the discharge to 0.25 mg/L, and the special limit is zero. A chlorinated effluent therefore usually needs dechlorination, or a controlled contact time, before it reaches the river.

Note that the statement about ozone and chlorine dioxide describes effluent disinfection. In drinking water, chlorine dioxide does hold a residual (see DIS-202).

**Chlorination is the most common disinfection practice, due to the extensive knowledge of how it works, industry-wide acceptance of the practice, and overall lower cost.** It is **widely practised in municipal effluent treatment because of regulations requiring disinfection of effluents**.

One elegant special case: **ozone combined with ultraviolet light is used to maintain bacterial control in critical process waters where halogens are undesirable.** The **ozone provides bacterial control, and the ultraviolet light is used to destroy the ozone before the water is used** — disinfection with a deliberately terminated residual. It is not a common effluent practice, but **ultraviolet light is being used to disinfect effluent**, and technology developments may promote further use.

_Source: The Nalco Water Handbook, 3rd ed., Ch.24 — Tertiary Effluent Treatment (disinfection, chlorination)._

---

### EFF-302 / m2: Phosphate & organics removal (50 min)

_Module summary:_ Why phosphate persists, aluminium, iron and calcium precipitation with their pH windows, and activated carbon.

_Outline:_

- Why phosphate persists
- Aluminium, iron and calcium precipitation
- Activated carbon for organics

#### Lesson body (538 words)

##### Why phosphate persists
Phosphate is not an unwanted intruder in secondary treatment — it is a **requirement**. **Phosphate is required in secondary effluent treatment plants to maintain healthy biomass for efficient BOD reduction**, and **typically 0.5 mg/L phosphate residual in the aeration basin effluent is required to ensure biomass health**.

**Although this level is sufficiently low for most surface water discharge requirements, there is a general trend in regulations to require lower levels.** Hence a tertiary step.

**Tertiary treatment for phosphate removal involves precipitation of orthophosphate with metallic ions such as aluminium, iron and calcium.** But note the qualifier: **orthophosphate**. **Polyphosphates and organic phosphates do not readily react with metallic ions, and are removed only after conversion to orthophosphate by biological treatment and hydrolysis, followed then by chemical precipitation.** **Small amounts may be removed through absorption on floc solids** formed by the metal precipitation products.

##### Aluminium, iron and calcium precipitation
**Aluminium.** Compounds include **alum, sodium aluminate, and the various polyaluminium chloride and sulfate products**.

`Al3+ + PO4 3- → AlPO4`  (Eq. 24.4)

**Optimum pH for precipitation of metal phosphate using alum ranges from 5.5 to 6.5, with 6.0 being best.** The operating rule: **adjust the water pH to a value where, once the chemical treatment is added, the final pH is as close to 6.0 as possible. This reduces formation of aluminium hydroxide and maximises aluminium phosphate formation.** The actual alum quantity is affected by **alkalinity and final pH**, and by **sulfate, fluoride and sodium, the quantity and nature of suspended solids, microorganisms, intensity of mixing** and other physical conditions.

**Iron.** Effective in a **pH range of 7 to 8**.

`Fe3+ + PO4 3- → FePO4`  (Eq. 24.5)
`3Fe2+ + 2PO4 3- → Fe3(PO4)2`  (Eq. 24.6)

Again, adjust so the **desired final pH is obtained once the treatment chemical is added** — maximising ferric phosphate and **minimising ferric hydroxide**.

**Calcium (lime).** Calcium ions react with orthophosphate **in the presence of hydroxyl ions to form hydroxyapatite**. The **lime dose is largely determined by alkalinity reactions**, similar to lime softening, rather than by phosphate mass balance. The **largest fraction of phosphate is removed where the solubility of hydroxyapatite is lowest, at about pH 7**; in practice, **operating pH is often set by what is needed for good suspended solids removal, and as long as pH does not exceed 9.0, good phosphate removal generally follows**.

And the number that decides many plants: **the total amount of lime sludge generated is more than 2.25 times the amount when sodium aluminate is used for phosphate removal.** Compute doses with the **Dosage Calculator** tool, and cost the sludge before choosing.

##### Activated carbon for organics
**The principal uses of activated carbon as a tertiary treatment process are removal of objectionable organics from effluent and removal of chlorine residual.** Both **granular activated carbon (GAC)** and **powdered activated carbon** are used.

Its value is specific: **activated carbon removes organics that are not degraded in conventional biological treatment** — the refractory fraction the biology could not touch. And because it also strips chlorine residual, one carbon bed can serve both the **organics removal** and the **dechlorination** objectives from module 1.

_Source: The Nalco Water Handbook, 3rd ed., Ch.24 — Phosphate Removal (Eqs. 24.4–24.6), Organics Removal._

---

### EFF-302 / m3: Heavy metals: the chemistry (50 min)

_Module summary:_ The solubility product, hydroxide, sulfide and carbonate precipitation, and the two problem species.

_Outline:_

- The solubility product
- Hydroxide, sulfide and carbonate precipitation
- Hexavalent chromium and cyanide

#### Lesson body (570 words)

##### The solubility product
Every metal precipitation decision reduces to one number. **K_sp is the solubility product**, and it is **a measure of the tendency of metals to precipitate when the appropriate anion is added to a solution of the metal**. Because **temperature affects the solubility of all solids, K_sp is reported for a specific temperature**.

The rule is simple and it is the whole chapter: **in general, the smaller the solubility product, the less soluble the compound and the more effectively a metal can be removed from solution.**

**Ferric hydroxide is among the least soluble metal hydroxides (K_sp = 1.1 × 10⁻³⁶), and ferric ion is very effectively removed from solution by addition of caustic.**

##### Hydroxide, sulfide and carbonate precipitation
Comparing solubility products across anions tells you which reagent to reach for. At room temperature:

- **Sulfides** are the least soluble: **HgS ≈ 10⁻⁵⁰**, **CuS ≈ 10⁻³⁶**, **PbS ≈ 10⁻²⁶**, **ZnS ≈ 10⁻²⁴**, **NiS ≈ 10⁻²²**.
- **Hydroxides** are intermediate: **Cu(OH)₂ ≈ 10⁻²⁰**, **Zn(OH)₂ ≈ 10⁻¹⁷**, **Pb(OH)₂ ≈ 10⁻¹⁵**, **Ni(OH)₂ ≈ 10⁻¹⁵**, **Mn(OH)₂ ≈ 10⁻¹³**.
- **Carbonates** are the most soluble of the three: **PbCO₃ ≈ 10⁻¹³**, **ZnCO₃ ≈ 10⁻¹¹**, **MnCO₃ ≈ 10⁻¹¹**, **CuCO₃ ≈ 10⁻¹⁰**, **NiCO₃ ≈ 10⁻⁹**.

**Their low K_sp makes hydroxide, sulfide and carbonate effective precipitation agents for metal removal.** Where a hydroxide leaves too much metal in solution — nickel and manganese are the usual offenders — a **sulfide** will take it several orders of magnitude lower. Log the residual metals in **LIMS** and trend them against the reagent in use.

##### Hexavalent chromium and cyanide
Two species defeat straightforward precipitation, and both require **pretreatment**.

**Hexavalent chromium** must be **reduced to the trivalent state** before it can be precipitated as the hydroxide. The operational caution: **to ensure that a sufficient amount of reductant has been added, analytical testing needs to be done to determine chromium levels in the treated water accurately** — you cannot infer completeness from dose alone.

**Cyanide (CN⁻)** is used in plating processes for **zinc, cadmium, copper, brass, silver and gold**. Beyond its toxicity, **cyanide forms soluble complexes with metals that hinder subsequent removal with precipitation agents** — so it poisons the treatment of everything else in the stream. **Cyanide must be removed from rinse waters in a pretreatment process that typically reduces the level of cyanide below 1 mg/L.**

**Safety:** never let cyanide-bearing waste mix with acid. Below about pH 9, cyanide turns into hydrogen cyanide gas, which can kill within minutes. In stage one, toxic cyanogen chloride gas forms if the pH falls under 10, so hold the pH before you add the oxidant.

The standard route is **two-stage alkaline chlorination**:

**Stage one** — pH is adjusted to approximately **11**, and **chlorine gas or sodium hypochlorite oxidises cyanide to cyanate**:
`Cl2 + NaCN + 2NaOH → NaCNO + 2NaCl + H2O`  (Eq. 25.17)

**Stage two** — pH is lowered to **8 to 9** (about 8.5, by sulfuric acid addition), and more oxidant **further oxidises cyanate to carbon dioxide and nitrogen**:
`3Cl2 + 4NaOH + 2NaCNO → 2CO2 + N2 + 6NaCl + 2H2O`  (Eq. 25.18)

**The first stage is monitored and controlled by two independent loops:** caustic addition on a **pH controller**, and chlorine addition on an **ORP probe** calling for oxidant to hold a specified ORP in the tank.

_Source: The Nalco Water Handbook, 3rd ed., Ch.25 — Heavy Metal Removal (solubility products, Table 25.2; cyanide, Eqs. 25.17–25.18)._

---

### EFF-302 / m4: Heavy metals: the programme (40 min)

_Module summary:_ The mechanical, operational and chemical approach, the operational factors, and closed loop recycling.

_Outline:_

- Prevention before end-of-pipe
- Operational factors
- Closed loop recycling

#### Lesson body (445 words)

##### Prevention before end-of-pipe
The most important sentence in the heavy metals chapter is not about chemistry. **The best approach to heavy metal pollution control is a comprehensive programme of prevention practices and point source treatment.**

That programme may include **production modifications, operational changes, material substitution, materials and water conservation, recycling, and end-of-pipe chemical and equipment treatment**. Put another way: **a successful environmental management system requires a mechanical, operational and chemical (MOC) approach in order to meet regulatory compliance.**

Chemistry is one leg of three. A plant that treats metals only at the outfall is solving, at maximum cost and minimum reliability, a problem it created upstream.

##### Operational factors
Five operational levers, each of which reduces the metal load before it reaches a treatment chemical:

- **Training and supervision.** Ensures everyone is aware of the company’s regulatory goals, and emphasises that **equipment must be operated as designed in order to minimise waste**.
- **Production planning.** Can **eliminate unnecessary steps, such as cleaning operations, that contribute to overall waste generated**.
- **Raw material substitution.** Where possible, **toxic raw materials and products should be replaced with less hazardous substitutes** — for example, **replacing hexavalent chromium and cyanide in plating and metal finishing operations reduces the toxicity of the waste generated**. Note this eliminates exactly the two species that demanded pretreatment in the previous module.
- **Waste segregation and separation.** Facilities must **handle hazardous and non-hazardous waste separately**, because **mixing wastes complicates removal of the hazardous components**. For example, **cyanide-bearing effluent should be pretreated before mixing with other waste streams**.
- **Loss prevention and housekeeping.** **Maintenance of equipment to minimise spills and leaks** is necessary. And a sharp point: **use chemical analysis, rather than elapsed time or production numbers, to determine when process solutions need replacement** — dumping a bath on a calendar rather than on an assay generates avoidable waste.

##### Closed loop recycling
**Closed loop recycling is often linked to mechanical or equipment methods in waste treatment.** The principle: **any equipment treatment process — for example ion exchange or reverse osmosis — that is capable of separating or concentrating metals so that they can be returned to the process is of great value in reducing the amount of metals that are treated in an end-of-pipe treatment.**

The metal that goes back into the plating bath is not a waste at all. It is inventory. **Separation and concentration methods that form a recycle loop** convert a compliance cost into a raw material saving — and shrink the end-of-pipe plant that must be built, operated and sludge-handled forever after.

_Source: The Nalco Water Handbook, 3rd ed., Ch.25 — Metal Removal (MOC approach, operational factors, closed loop recycling)._

---

### EFF-302 / m5: Sludge thickening & dewatering (50 min)

_Module summary:_ Why thickening pays, the thickening and dewatering methods, and a worked volume-reduction example.

_Outline:_

- Why thickening pays
- Thickening and dewatering methods
- Worked example: thickening and the chemical choice

#### Lesson body (687 words)

##### Why thickening pays
Everything upstream in this course produces sludge. **Sludge thickening removes free water from a slurry to reduce volume**, and the arithmetic is unusually generous:

- increasing solids from **1% to 2%** dry solids by weight **reduces sludge volume by 50%**;
- increasing solids from **1% to 10%** **reduces sludge volume by 90%**.

**Thickening reduces the capital and operating costs of subsequent sludge processing** — **digestion, dewatering, or liquid transport by pipeline or truck** — **since these process costs are sensitive to the amount of water that has to be handled.** It also delivers **sludge flow and concentration equalisation**.

Scale decides whether it is a separate unit. **Separate thickening is seldom practised in treatment plants with less than about 160 m³/h capacity**; there, **gravity thickening is accomplished in the primary clarifier, the sludge digestion units, or both**. In larger plants, the **improved control and the higher concentrations attained** justify the additional cost, because the savings downstream are so large.

##### Thickening and dewatering methods
**Thickening** methods include **gravity thickening, flotation thickening, the rotary drum thickener, gravity table thickeners and centrifugal thickening**. Primary clarifiers, flotation clarification and digestion processes all thicken incidentally.

Understand the distinction from clarification, because it decides how a unit is judged. **Gravity thickening involves separation of solid particles from the liquid phase by gravity, just like clarification** — but **thickening treats slurries having a relatively high solids concentration and processes them to a higher concentration, and the clarity of the water removed is of secondary importance**. Clarification does the reverse: it treats **dilute slurries to produce clear liquor, with thickening being of secondary importance**. Where **both high effluent clarity and maximum underflow solids** are required, the device should properly be called a **clarifier-thickener**.

**Dewatering is normally the final liquid/solids separation step.** The method is **dictated by the nature of the solids, the final method of sludge disposal, and specific local conditions**, and the goal is a **cake of such density, solids content and strength as to meet subsequent disposal requirements**. The disposal route sets the target:
- **incineration** → extract maximum water, to **minimise auxiliary fuel**;
- **landfill** → **low cake moisture**, to **pass cake drainage tests and minimise hauling costs**;
- **land reclamation** → the cake **may not need dewatering to such a high extent**.

The **nature of the sludge** covers **viscosity, volatile (organic) content, compressibility, and particle size, shape, density and electrical surface charge**. Some of these are design considerations beyond operational control. **Within plant control are: feed solids concentration, accumulation of fines, sludge age, and biological health** — and **a change in feed solids concentration can affect solids capture, cake solids, polymer dosage and sludge throughput** of the dewatering device.

##### Worked example: thickening and the chemical choice
A works produces **100 m³/d of sludge at 1% dry solids**. It thickens to **5%**. Use the **Effluent Tools** and **Unit Converters** tools.

**Step 1 — solids mass (unchanged by thickening).**
`100 m³/d × 1% ≈ 1.0 t/d of dry solids`

**Step 2 — thickened volume.**
`V2 = V1 × C1 ÷ C2 = 100 × 1 ÷ 5 = 20 m³/d`

**Step 3 — volume reduction.**
`(100 − 20) ÷ 100 = 80% reduction`

**Sanity-check:** consistent with the handbook’s figures — 1% to 2% gives 50%, and 1% to 10% gives 90%; 1% to 5% lands sensibly between them. **Thickening removes water, not solids**, so the solids mass in Step 1 must be identical before and after; if it is not, the calculation is wrong.

**Now the integration.** Suppose this plant removes phosphorus with **lime** rather than **sodium aluminate**. Recall from module 2 that **lime generates more than 2.25 times the sludge**. The 80% volume reduction so carefully won by thickening is substantially **cancelled by the reagent chosen four process steps upstream**.

That is the lesson of the whole effluent track. **Every chemical decision at the head of the works is a sludge decision at the tail of it** — and the sludge is where the money is spent.

_Source: The Nalco Water Handbook, 3rd ed., Ch.26 — Sludge Thickening, Sludge Dewatering; Ch.24 — Calcium Treatment (lime sludge factor)._

---

### EFF-302 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** Ultraviolet light, radiation and heat can all kill bacteria in effluent, but:

- A. None of them leave a residual effect, so bacteria can recontaminate the water afterwards  ✅ (correct)
- B. They are more expensive than any chemical
- C. They only work at high pH
- D. They produce trihalomethanes

_Explanation:_ Mechanical or physical disinfection kills but leaves no persistence, so treated water can be recontaminated. Mechanical treatment is therefore often followed by a chemical treatment that has disinfection persistence in water.

**Q2.** Ozone and chlorine dioxide are less commonly used for effluent disinfection because:

- A. They are ineffective against bacteria
- B. As gases they tend to flash off and do not provide long-term microbial control  ✅ (correct)
- C. They are illegal
- D. They cannot be generated on site

_Explanation:_ Both are effective oxidants but, being gases, they flash off and give no lasting residual. Chlorination remains the most common practice because of extensive knowledge of how it works, industry-wide acceptance and overall lower cost.

**Q3.** A phosphate residual of about 0.5 mg/L in the aeration basin effluent is:

- A. A discharge violation
- B. Required to ensure biomass health  ✅ (correct)
- C. The maximum allowed anywhere
- D. Only relevant to drinking water

_Explanation:_ Phosphate is required in secondary treatment to maintain healthy biomass for efficient BOD reduction, and around 0.5 mg/L residual ensures it. That level suits most surface water discharge requirements, though regulations trend lower — hence tertiary phosphate removal.

**Q4.** Polyphosphates and organic phosphates cannot be precipitated directly with metal ions because:

- A. They are gases
- B. They do not readily react with metallic ions until converted to orthophosphate  ✅ (correct)
- C. They are already insoluble
- D. They react too violently

_Explanation:_ Only orthophosphate readily reacts with aluminium, iron or calcium ions. Polyphosphates and organic phosphates must first be converted to orthophosphate by biological treatment and hydrolysis; small amounts may be removed by absorption on the floc solids formed.

**Q5.** The optimum pH for phosphate precipitation with alum is:

- A. About 6.0, within a range of 5.5 to 6.5  ✅ (correct)
- B. About 8.5
- C. About 10.0
- D. Any pH

_Explanation:_ Optimum pH for metal phosphate precipitation with alum ranges from 5.5 to 6.5, with 6.0 being best. Adjust the water so the FINAL pH after chemical addition lands near 6.0 — this reduces aluminium hydroxide formation and maximises aluminium phosphate precipitation.

**Q6.** Iron treatment for phosphate is most effective in the pH range:

- A. 4 to 5
- B. 5.5 to 6.5
- C. 7 to 8  ✅ (correct)
- D. 9 to 10

_Explanation:_ Ferric treatment is effective at pH 7 to 8. As with alum, adjust so that the desired final pH is obtained once the chemical is added, maximising ferric phosphate precipitation and minimising ferric hydroxide formation.

**Q7.** Compared with sodium aluminate, the total lime sludge generated for phosphate removal is:

- A. About the same
- B. More than 2.25 times as much  ✅ (correct)
- C. Half as much
- D. Ten times as much

_Explanation:_ The total lime sludge generated is more than 2.25 times the amount produced when sodium aluminate is used for phosphate removal — a decisive figure once sludge thickening, dewatering and hauling costs are counted.

**Q8.** In selecting a precipitation agent for a dissolved metal, the general rule is:

- A. The larger the solubility product, the more effectively the metal is removed
- B. The smaller the solubility product, the less soluble the compound and the more effectively the metal is removed  ✅ (correct)
- C. Solubility product is irrelevant
- D. Only pH matters

_Explanation:_ The solubility product Ksp measures the tendency of a metal to precipitate when the appropriate anion is added. The smaller the Ksp, the less soluble the compound. Ferric hydroxide has a Ksp of about 1.1 × 10⁻³⁶ and is very effectively removed by caustic addition.

**Q9.** Comparing solubility products, metal sulfides such as HgS, CuS and ZnS are generally:

- A. More soluble than the corresponding hydroxides and carbonates
- B. Less soluble, making sulfide a very effective precipitation agent  ✅ (correct)
- C. Equally soluble
- D. Not precipitates at all

_Explanation:_ Sulfides typically have far lower solubility products than the corresponding hydroxides or carbonates — mercury(II) sulfide sits around 10⁻⁵⁰. Their low Ksp makes hydroxide, sulfide and carbonate all effective precipitation agents, with sulfide the most aggressive.

**Q10.** In the two-stage alkaline chlorination of cyanide, the first stage:

- A. Adjusts pH to about 11 and oxidises cyanide to cyanate  ✅ (correct)
- B. Lowers pH to 8.5 and produces nitrogen gas
- C. Adds sulfuric acid only
- D. Precipitates the metal

_Explanation:_ Stage one raises pH to approximately 11 and adds chlorine gas or sodium hypochlorite to oxidise cyanide to cyanate. Stage two lowers pH to 8 to 9 and adds more oxidant, oxidising cyanate to carbon dioxide and nitrogen. Caustic is controlled on pH, and oxidant on an ORP probe.

**Q11.** Cyanide-bearing effluent should be pretreated before mixing with other waste streams because:

- A. It smells
- B. Cyanide forms soluble complexes with metals that hinder subsequent removal by precipitation  ✅ (correct)
- C. It is too dilute
- D. It raises the temperature

_Explanation:_ Beyond its toxicity, cyanide forms soluble metal complexes that defeat downstream precipitation agents. Waste segregation — keeping hazardous and non-hazardous streams apart — is a core operational factor, because mixing wastes complicates removal of the hazardous components.

**Q12.** Increasing sludge solids concentration from 1% to 10% dry solids by weight reduces sludge volume by approximately:

- A. 10%
- B. 50%
- C. 90%  ✅ (correct)
- D. 99%

_Explanation:_ Volume varies inversely with solids concentration: 1% to 2% halves the volume (50% reduction), and 1% to 10% reduces it by 90%. Since digestion, dewatering and transport costs are all sensitive to the amount of water handled, thickening pays for itself downstream.

---

