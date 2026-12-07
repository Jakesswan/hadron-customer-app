# Track: Boiler Water (`track-boiler`)

_Steam systems & internal treatment_

4 courses.

- [BOIL-101 — Boiler Water Chemistry](#boil-101-boiler-water-chemistry)
- [BOIL-201 — Pretreatment, Internal Treatment & Steam](#boil-201-pretreatment-internal-treatment-steam)
- [BOIL-202 — Boiler Mass Balance, Cycles & Blowdown Optimisation](#boil-202-boiler-mass-balance-cycles-blowdown-optimisation)
- [BOIL-301 — Layup, Cleaning & Failure Analysis](#boil-301-layup-cleaning-failure-analysis)

---

## BOIL-101 Boiler Water Chemistry

| Field | Value |
|---|---|
| Course id | `c-boil-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | CHEM-101 |
| Linked app tools | Boiler / Steam; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Hardness, alkalinity, dissolved oxygen, silica — why each matters and what the ABMA / ASME limits look like at different drum pressures.

**Learning outcomes:**

- List the four main boiler-water enemies
- Read an ABMA recommended-limits table
- Apply correct sample handling for boiler chemistry
- Recognise carry-over symptoms

**Sources cited:**

- ABMA Recommended Boiler Water Limits
- ASME Consensus on Boiler Water Quality
- Nalco Water Handbook — Boilers

### BOIL-101 / m1: The four enemies (40 min)

_Module summary:_ Hardness, oxygen, silica, organics. What each one does to a boiler.

_Outline:_

- Hardness → scale → tube failure
- O₂ → pitting
- Silica → turbine deposits
- Organics → foaming, carry-over

#### Lesson body (293 words)

##### The four water-side enemies

A steam boiler runs at high temperature, high pressure, with constant evaporation that concentrates whatever is in the feedwater. Four damage mechanisms dominate:

###### Hardness scale
Ca²⁺ + Mg²⁺ entering with feedwater concentrate in boiler water and precipitate as CaCO₃, CaSO₄, MgSiO₃ on the hot tube side. 1 mm of scale can raise tube metal temperature 50–100 °C → tube failure. Hardness in feedwater must approach zero.

###### Dissolved oxygen
Causes pitting. Even 50 ppb O₂ causes localised pinhole failures over months. Mechanical deaeration + chemical scavenger required.

###### Silica
Volatile under high-pressure boiler conditions, carries over with steam, deposits on superheater + turbine blades. Boiler-water silica limits drop with pressure: 150 mg/L below 20 bar, 20 mg/L at about 60 bar, and 2 mg/L or less above 70 bar (see m2).

###### Organics
Foam, carry-over of liquid into steam, and decomposition products in superheaters. Modern feedwater specs limit TOC to single ppm.

##### Why hardness must approach zero

A 100 t/h boiler that runs all year evaporates 100 × 24 × 365 = 876 000 t of water. If feedwater carries even 5 mg/L hardness:

  876 000 t × 5 g/t = 4 380 kg of hardness entering per year

That's more than 4 t of potential scale per boiler. Either the softener / demin must deliver < 0.5 mg/L hardness, or the chemical programme must hold what gets through in suspension.

##### Carry-over

Volatile species (silica, ammonia, organic acids) and entrained droplets cross from boiler water into steam. Steam should be analysed for:
- Silica < spec (depends on pressure)
- Sodium (cation conductivity surrogate)
- Conductivity (carry-over indicator)

_Source: ABMA Recommended Boiler Water Limits; ASME Consensus on Boiler Water Quality; Nalco Water Handbook Ch 11–13._

---

### BOIL-101 / m2: Limits by pressure (45 min)

_Module summary:_ Low-pressure (< 20 bar) vs medium (20–40) vs high (> 40). Different rules.

_Outline:_

- Conductivity, TDS, silica caps
- Alkalinity vs hydroxide alkalinity
- pH targets

#### Lesson body (370 words)

##### Pressure tiers

Limits for boiler water tighten dramatically with pressure. ABMA / ASME guidelines simplified:

###### Low-pressure (< 20 bar / 300 psig)

| Parameter | Limit |
|---|---|
| Total alkalinity | 350–700 mg/L CaCO₃ |
| OH alkalinity | 100–500 |
| TDS | ≤ 3 500 |
| Silica | ≤ 150 |
| Iron | ≤ 0.1 |
| Hardness | < 1 |

Forgiving regime — most industrial process boilers.

###### Medium-pressure (20–40 bar / 300–600 psig)

| Parameter | Limit |
|---|---|
| Total alkalinity | 250–500 |
| TDS | ≤ 3 000 (20–31 bar); ≤ 2 500 (31–41 bar) |
| Silica | ≤ 90 (20–31 bar); ≤ 40 (31–41 bar) |
| Iron | ≤ 0.05 |
| Hardness | < 0.5 |

Tighter feedwater spec, demin or RO-prepared make-up.

###### High-pressure (> 40 bar / 600 psig)

Limits keep tightening as pressure rises:

| Drum pressure | TDS | Total alkalinity | Silica |
|---|---|---|---|
| 41–52 bar | ≤ 2 000 | ≤ 400 | ≤ 30 |
| 52–62 bar | ≤ 1 500 | ≤ 300 | ≤ 20 |
| 62–69 bar | ≤ 1 250 | ≤ 250 | ≤ 8 |

Above 69 bar the limits fall sharply (silica to 2 mg/L or less, with very low dissolved solids), and they depend on the steam purity that the turbine needs. Follow the boiler maker's limits.

Feedwater iron and hardness must be near zero at these pressures (iron ≤ 0.02 mg/L, hardness < 0.05 mg/L). That means demineralised make-up, and volatile or low-solids chemistry at the top of the range.

###### Supercritical (> 220 bar)

Polishing demin + condensate polish + AVT (all-volatile treatment). Power-plant operators only.

##### pH targets

- Low pressure: 10.5–11.5 (alkaline phosphate-pH curve)
- Medium pressure: 9.5–10.5
- High pressure: 9.0–9.5 (AVT)
- Cu-bearing alloy systems: 8.8–9.2 to protect copper

##### Why higher pressure is unforgiving

At higher pressure / temperature:
- Solubility limits drop sharply (silica)
- Volatility increases (silica, NH₃)
- Tube heat flux rises (deposit insulation matters more)
- Cleaning and inspection windows shrink (downtime is enormous cost)

_Source: ABMA Recommended Limits; Nalco Water Handbook Ch 12._

---

### BOIL-101 / m3: Sampling boiler water (30 min)

_Module summary:_ Cooled samples, stainless-steel coil, isokinetic. Get this wrong and the data is useless.

_Outline:_

- Cooled-sample station
- Conductivity measurement post-cation column
- Storage and hold times

#### Lesson body (275 words)

##### Why sample handling is a high bar

Boiler water is hot (up to 350 °C in HP boilers) and highly alkaline. Sample lines must:

- Cool to < 25 °C before reaching analyser (heat exchanger required)
- Not flash-evaporate (pressure-reduce slowly)
- Use proper materials (316L SS, no copper / brass)

A bad sample (flash-evaporated, hot, contaminated) gives values that may be 50 % wrong.

##### The cooled-sample station

A dedicated cooler for boiler-water sampling:

- 1/4" or 3/8" tubing from sample tap
- Stainless-steel tube-in-shell heat exchanger (cooling water on shell side)
- Pressure-reducing orifice or back-pressure regulator
- Continuous flow ~ 500 mL/min
- Sample taken at the cooled outlet

##### What to test

- pH (cooled sample, glass electrode)
- Conductivity (specific + cation conductivity)
- Total alkalinity (M / P, by titration)
- Hardness (EDTA titration)
- Silica (molybdate-blue colorimetric)
- Phosphate residual (programme-dependent)
- Iron (where corrosion concern)

##### Cation conductivity

Cooled sample passed through a cation-exchange column converts all dissolved salts to their acid form. Measured conductivity then reflects total anion content (Cl⁻, SO₄, NO₃, organic acids) — sensitive way to detect carry-over from condenser leak or organic contamination.

Target < 0.2 µS/cm in HP boiler systems. Climbing trend = leak.

##### Storage and hold times

Boiler-water samples for off-line lab analysis:
- Glass or HDPE bottles (no metal)
- Cooled to < 5 °C
- Hold time ≤ 24 h for pH / alkalinity
- ≤ 7 d for chloride / sulfate / silica
- Silica preserves better acidified, but other parameters change at low pH

_Source: ASME Guide to Steam Sampling; Nalco Water Handbook Ch 11._

---

## BOIL-201 Pretreatment, Internal Treatment & Steam

| Field | Value |
|---|---|
| Course id | `c-boil-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | BOIL-101 |
| Linked app tools | Boiler / Steam; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Softening, dealkalisation, demineralisation, polymeric and phosphate-based internal programmes, deaeration, condensate amines.

**Learning outcomes:**

- Specify softening vs dealkaliser vs demin train
- Pick a phosphate vs polymer internal programme
- Set a deaerator pressure / temperature
- Choose neutralising amines for condensate pH

**Sources cited:**

- Nalco Water Handbook — Boilers / Steam
- EPRI feedwater chemistry

### BOIL-201 / m1: External pretreatment (60 min)

_Module summary:_ Softener, dealkaliser, demin, RO + EDI.

_Outline:_

- Cation softener — Na-form, capacity
- Strong-acid + weak-base demin
- RO + EDI for HP boilers

#### Lesson body (271 words)

##### The pretreatment ladder

Feedwater quality determines internal treatment requirement. Climb the ladder until quality matches boiler pressure tier:

###### Softener (Na-form ion-exchange)
Removes Ca + Mg, swaps for Na. Capacity typically 40–60 g of hardness (as CaCO₃) per litre of resin per regeneration, depending on the salt dose. Regenerated with NaCl brine. Effluent hardness < 1 mg/L.

Use when: low-pressure boiler (< 20 bar), abundant brine disposal, raw water hardness < 500 mg/L.

###### Dealkaliser (chloride-form ion-exchange)
Removes HCO₃⁻, swaps for Cl⁻. Used after softener. Drops alkalinity (and CO₂ in steam → condensate corrosion).

Use when: medium-pressure boiler with high-alkalinity feedwater; high condensate return rate where CO₂ is a corrosion driver.

###### Demineraliser (cation + anion + mixed bed)
Removes everything ionic. Strong-acid cation in H-form + strong-base anion in OH-form. A two-bed plant gives 1–10 µS/cm; a mixed-bed polisher brings that under 0.2 µS/cm.

Use when: HP boiler (> 40 bar), TDS specification < 250 mg/L feedwater.

###### RO + EDI (electrodeionisation)
Modern alternative to demin. RO removes 98–99 % of TDS; EDI polishes to < 1 µS/cm continuously without chemical regen.

Use when: HP / supercritical boiler; low waste-stream tolerance; lower OpEx than demin over life.

##### The feedwater spec

Three tiers commonly specified:

- **Softened**: hardness < 1, alkalinity unchanged
- **Demin**: conductivity < 5 µS/cm (specific), < 0.2 µS/cm (cation conductivity)
- **Polished demin**: < 0.1 µS/cm (cation conductivity)

A new boiler installation should match feedwater treatment to the boiler pressure with one tier of headroom — it avoids problems later, when the water chemistry drifts.

_Source: Nalco Water Handbook Ch 11–13; Hadron RO Performance calc._

---

### BOIL-201 / m2: Internal treatment (60 min)

_Module summary:_ Coordinated phosphate, all-volatile, polymer chelates.

_Outline:_

- Phosphate-pH curves
- AVT(R) / AVT(O) for HP
- Polymer dispersants

#### Lesson body (307 words)

##### The internal-treatment programmes

Internal treatment (chemicals dosed _into_ the boiler / feedwater) controls residual hardness, alkalinity, dispersion, and corrosion:

###### Phosphate treatment
Classic LP / MP programme:
- Trisodium phosphate (Na₃PO₄) + sodium hydroxide doses
- pH-PO₄ curve held within an envelope (avoids both caustic gouging and acidic conditions)
- Phosphate reacts with residual hardness → calcium phosphate sludge → suspended → blowdown

For low- and medium-pressure boilers the usual programme is a phosphate residual: pH 10.5–11.5 and PO₄ 30–60 mg/L, with free hydroxide present. High-pressure boilers use coordinated phosphate-pH control instead, at much lower phosphate levels, as the next section explains.

###### All-volatile treatment (AVT)
HP and supercritical:
- Only volatile species (NH₃ for pH, hydrazine / DEHA for O₂)
- No solids in boiler water → no carry-over of solids in steam
- Demands polished water (no hardness, near-zero TDS)

###### Polymer / chelant (low-pressure, alternative)
- Polymeric dispersant + chelant (EDTA, NTA, polyacrylate)
- No phosphate → simpler chemistry
- Operating cost slightly higher
- Used where phosphate scaling has been a recurring problem

##### Coordinated phosphate envelope

Plot PO₄ vs pH; the operating envelope is bounded:

- Above by Na/PO₄ ratio < 3 (avoids free caustic)
- Below by Na/PO₄ ratio > 2.6 (avoids acid phosphate)

Operating outside the envelope = caustic gouging (above) or acidic phosphate attack (below). Both eat tubes.

##### AVT(R) vs AVT(O)

- AVT(R) — reducing AVT, with hydrazine or DEHA scavenger. Standard for steam-only boilers.
- AVT(O) — oxidising AVT, with low-level dissolved oxygen (5–20 ppb) for ferritic-steel passivation. Used in supercritical units.

##### Polymer dispersants

Even in phosphate-pH systems, a polyacrylate or sulfonated copolymer at 5–15 mg/L holds suspended scale-precipitate in dispersion until blowdown carries it out. Without the polymer, scale falls onto the tube surface.

_Source: Nalco Water Handbook Ch 12; EPRI feedwater chemistry guidelines._

---

### BOIL-201 / m3: Deaeration & oxygen scavengers (45 min)

_Module summary:_ Mechanical removal, then chemical removal of the last traces.

_Outline:_

- Tray vs spray deaerators
- Sulfite, hydrazine, carbohydrazide, DEHA
- Residual O₂ targets ppb

#### Lesson body (333 words)

##### Mechanical removal first

Dissolved oxygen comes in with feedwater. Two-stage removal:

###### Tray deaerator
Vertical column with stack of trays. Steam injected at base, feedwater cascades over trays. Steam strips O₂ + CO₂ out of water. Vent at top releases gas.

Performance: O₂ < 7 ppb, CO₂ < 1 ppm in deaerated water.

Sizing: HRT 10–15 min in storage compartment below trays. Steam consumption 1–2 % of feedwater flow.

###### Spray deaerator
Vertical column with spray nozzles. Water atomised, contacts steam. More compact than tray, slightly less efficient.

Performance: O₂ < 15 ppb.

##### Chemical scavenger (removes the last traces)

After mechanical deaeration, residual O₂ is reduced chemically:

###### Sulfite (Na₂SO₃)
- Reaction: 2 Na₂SO₃ + O₂ → 2 Na₂SO₄
- Stoichiometric: 7.9 g sulfite per g O₂
- Practical control: feed sulfite to the deaerator storage section, and hold a residual of 30–60 mg/L SO₃ in the boiler water (low-pressure boilers)
- Cheap, fast-acting at hot temperatures
- Limit: produces TDS (sulfate) — restricted in HP boilers
- Catalysed by cobalt for faster kinetics

###### Hydrazine (N₂H₄)
- Reaction: N₂H₄ + O₂ → 2 H₂O + N₂
- Stoichiometric: 1 g per g O₂
- Volatile (carries to steam), no TDS contribution
- Toxicity / carcinogen — being phased out
- Still used in HP boilers in some regions

###### DEHA (diethylhydroxylamine)
- Reaction: similar to hydrazine
- Lower toxicity than hydrazine
- Volatile, helps condensate corrosion (acts as filming agent precursor)
- Common modern replacement

###### Carbohydrazide
- Volatile, hydrazine-like reactivity, lower toxicity
- Used in HP / supercritical AVT programmes

##### Residual O₂ targets

- Low pressure: < 50 ppb
- Medium pressure: < 20 ppb
- High pressure: < 7 ppb
- Supercritical: < 5 ppb

##### ORP-based scavenger control

Modern HP plants use ORP probes on deaerator outlet for closed-loop scavenger control. Target ORP −300 to −400 mV (reducing). Below = over-fed; above = under-fed.

_Source: Nalco Water Handbook Ch 13; ASME Consensus on Boiler Water Quality._

---

### BOIL-201 / m4: Steam, condensate & amines (45 min)

_Module summary:_ Volatile vs non-volatile alkalinity, neutralising vs filming amines.

_Outline:_

- Cyclohexylamine, morpholine, DEAE
- Amine distribution coefficient
- Filming amines (octadecylamine)

#### Lesson body (309 words)

##### Volatile vs non-volatile alkalinity

Boiler water alkalinity comes from two sources:

- **Non-volatile** — Na₂CO₃, NaOH, Na₃PO₄. Stays in boiler. Builds via concentration cycles.
- **Volatile** — NH₃, amines. Vaporises with steam, distributes to condensate.

The condensate system needs volatile alkalinity for pH protection; the boiler water is fine on non-volatile.

##### Neutralising amines

Volatile amines that protect condensate from CO₂-driven corrosion. CO₂ + H₂O → H₂CO₃ → drops condensate pH to 5.5 → corrodes steel pipes.

Amines neutralise H₂CO₃:
  R-NH₂ + H₂CO₃ → R-NH₃⁺ + HCO₃⁻

###### Common amines
| Amine | DR (distribution ratio) | Use |
|---|---|---|
| Ammonia | 5–10 | HP, no Cu in system |
| Cyclohexylamine | 4 | LP-MP, broad coverage |
| Morpholine | 0.4 | Concentrates near deaerator (head-end protection) |
| DEAE | 1.7 | Mid-range condensate protection |

The DR (distribution ratio) determines how the amine partitions between steam and condensate. Multi-amine blends (high DR + low DR) protect both head-end and far-end of condensate system.

##### Filming amines

For aggressive conditions or where neutralising amines insufficient:

- Octadecylamine (ODA) — long-chain alkylamine
- Forms hydrophobic film on metal surface
- Physical barrier to water + CO₂ + O₂
- Dose 0.5–2 mg/L
- Used in cyclic / load-following plants where neutralising amine alone insufficient

##### Setting amine dose

- Measure condensate pH at multiple points (head, mid, far)
- Target pH 8.5–9.0 across all points
- Mismatched pH (head 9.5, far 7.0) → wrong amine blend
- Adjust by switching the high-DR / low-DR ratio

##### Condensate return

Returning condensate halves make-up water demand and dramatically reduces chemical cost. But:
- Risk of contamination from process leak
- Conductivity / cation-conductivity monitoring on returned condensate essential
- Auto-divert to drain when conductivity exceeds setpoint

_Source: Nalco Water Handbook Ch 13–14; Drew — Steam System Operations._

---

## BOIL-202 Boiler Mass Balance, Cycles & Blowdown Optimisation

| Field | Value |
|---|---|
| Course id | `c-boil-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | BOIL-201 |
| Linked app tools | Boiler / Steam; Unit Converters (M ↔ N ↔ ppm); LIMS |

**Summary:** Steam leaves the boiler pure; every dissolved solid it carried in stays behind. Blowdown is the deliberate loss of water that stops that concentration running away into scale, corrosion and dirty steam — and every kilogram of it costs fuel. This course teaches the boiler mass balance from first principles, the cycles of concentration and percent blowdown relationships, and the two sampling mistakes that silently corrupt every calculation. It closes on optimisation: finding the species that actually limits your cycles, and what it is worth to relieve it. Includes a full worked example showing how reducing makeup silica cuts blowdown by a quarter.

**Learning outcomes:**

- Explain why boiler blowdown is necessary and distinguish continuous, surface and bottom blowdown
- Construct a boiler mass balance linking makeup, feedwater, condensate return, steam and blowdown
- Calculate percent blowdown, percent makeup and cycles of concentration from flows or from water chemistry
- Draw correct feedwater and boiler water samples, and explain what each sampling error does to the result
- Identify the species limiting the maximum concentration ratio and quantify the blowdown saving from relieving it
- State the practical cycles ceiling for industrial boilers and describe blowdown heat recovery

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.9, Boiler Systems (Eqs. 9.1–9.9, Table 9.1)
- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.11, Boiler Feedwater Treatment (Table 11.5)

### BOIL-202 / m1: Why boilers blow down (35 min)

_Module summary:_ How steam generation concentrates solids, what blowdown prevents, and the three kinds of blowdown.

_Outline:_

- Steam leaves, solids stay
- What blowdown prevents — and what the limits are
- Continuous, surface and bottom blowdown

#### Lesson body (370 words)

##### Steam leaves, solids stay
A boiler is a separation device whether you intend it or not. Water is boiled and the vapour discharged at controlled temperature and pressure, and **as vapour leaves the boiling water, the dissolved solids originally in the water are left behind**.

The consequence is inescapable: **the boiler water left behind becomes increasingly concentrated**. Add fresh makeup, boil it, and the solids in that makeup join the ones already there. Left alone, the boiler water would concentrate without limit.

##### What blowdown prevents — and what the limits are
Eventually concentration reaches a level where further concentration would **cause scale or deposits to form, or result in problems with steam quality or steam purity**. That highly concentrated water must be removed **to prevent scale deposition or corrosion**. This deliberate removal is **blowdown** — a planned loss of boiler water, replaced by makeup.

How concentrated is too concentrated? **Exact limits are impossible to determine.** Consensus guidelines exist, published by **ASME**, the **ABMA** and **Nalco**, with further references from **EPRI**, **VGB**, **VdTÜV**, the **BSI** and **JIS**. Each approaches the problem differently, so **recommended values differ depending on the source**.

Treat all of them as **suggested guidelines**. The actual boiler specification limits **must be established on an individual basis**, depending on the desired steam purity and the end use of the steam.

##### Continuous, surface and bottom blowdown
Blowdown is not one thing, because the boiler holds two kinds of contaminant.

- **Continuous blowdown** is a steady bleed, and its line is **designed to remove soluble species efficiently**. It is **not optimised to remove particulate matter**.
- **Surface blowdown** — typically via a surface skimmer under conductivity control — removes **some particulate**, but it is **not isokinetically designed** to remove two-phase material (liquid plus solids).
- **Intermittent manual blowdown of the mud drum** exists precisely because of those gaps. Suspended material settles, and the bottom blowdown is what clears it.

A boiler is simply **not designed to remove suspended material effectively**; much of the iron reaching steam-generating surfaces **deposits there and never becomes available for removal by blowdown at all**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9 — Boiler Systems (steam generation, blowdown); Ch.11 — boiler iron transport._

---

### BOIL-202 / m2: The boiler mass balance (45 min)

_Module summary:_ Total makeup and the three loss streams, the feedwater equation, and steam versus returned condensate.

_Outline:_

- Total makeup and the loss streams
- Feedwater, condensate and the deaerator
- Steam and returned condensate

#### Lesson body (303 words)

##### Total makeup and the loss streams
Everything that leaves must be replaced. The top-level balance is:

`TM = SL + CL + BL`  (Eq. 9.1)

where **TM** is total makeup, **SL** steam losses, **CL** condensate losses and **BL** boiler water losses. Blowdown sits inside BL — which is why **every kilogram of blowdown is a kilogram of treated makeup you must buy, heat and treat again**.

##### Feedwater, condensate and the deaerator
Feedwater is what the boiler actually receives, and it is assembled from three streams:

`FW = MU + RC + DA − V`  (Eq. 9.8)

- **MU** — makeup
- **RC** — returned steam condensate
- **DA** — deaerator heating steam
- **V** — deaerator vent loss

Returned condensate is the most valuable water in the plant: it is hot, and it is nearly free of dissolved solids. **The more condensate you return, the lower the feedwater solids, and the higher the cycles the boiler can safely hold.** Every condensate loss is paid for twice — once in fresh makeup, once in the extra blowdown its solids demand.

##### Steam and returned condensate
Steam divides into what comes back and what does not:

`S = RC + NRC`  (Eq. 9.9)

where **NRC** is non-returned condensate — steam sent to process and lost, vented, or contaminated and discarded.

Reading Eqs. 9.1, 9.8 and 9.9 together gives the operator's picture. Steam goes out; some returns as clean condensate; the rest must be replaced with makeup, whose dissolved solids then concentrate in the boiler and must be blown down. **Blowdown is therefore governed by the quality of your makeup and the fraction of your condensate you get back.** Use the **Boiler / Steam** tool to assemble the balance.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Eqs. 9.1, 9.8, 9.9 (mass balance equations)._

---

### BOIL-202 / m3: Cycles and percent blowdown (50 min)

_Module summary:_ The feedwater convention, the percentage and cycles equations, and calculating blowdown from steam flow.

_Outline:_

- Percent blowdown and percent makeup
- Cycles of concentration
- Calculating blowdown from steam flow

#### Lesson body (360 words)

##### Percent blowdown and percent makeup
Blowdown and makeup are usually expressed as a **percentage of feedwater**. (They can be calculated as a percentage of steam flow instead; this course uses the **feedwater convention** throughout.)

`%BD = (100)(BD)/FW`  (Eq. 9.2)
`%MU = (100)(MU)/FW`  (Eq. 9.3)

**Warning:** this differs from the cooling tower convention in COOL-202, where the concentration ratio is built on makeup and blowdown flows. Keep the two straight; the equations look similar and are not interchangeable.

Where flows are unknown — the usual case — the percentages come from chemistry instead:

`%BD = (100)(TDS_FW)/TDS_BD`  (Eq. 9.4)
`%MU = (100)(TDS_FW − TDS_C)/(TDS_MU − TDS_C)`  (Eq. 9.5)

where subscript C denotes condensate.

##### Cycles of concentration
Cycles (COC) are simply the **reciprocal of the percent blowdown**:

`COC = 100/%BD`  (Eq. 9.6)

So 5% blowdown is 20 cycles; 4% is 25 cycles. Cycles can equally be read straight off a water analysis:

`COC = boiler water concentration / feedwater concentration`  (Eq. 9.7a)

##### Calculating blowdown from steam flow
Steam flow is metered in most plants. **Blowdown rate is rarely metered**, most plants meter makeup, and only some meter feedwater. So the practical route is to get cycles from chemistry, then compute the rest:

`COC = (S + BD)/BD`  (Eq. 9.7b)
`BD = S/(COC − 1)`  (Eq. 9.7c)
`FW = S + BD`  (Eq. 9.7d)
`FW = (S)(COC)/(COC − 1)`  (Eq. 9.7e)

**Worked check.** A boiler makes **S = 10 000 kg/h** of steam at **COC = 20**:
- `BD = 10 000 ÷ 19 = 526.3 kg/h`
- `FW = 10 000 + 526.3 = 10 526.3 kg/h` — and Eq. 9.7e agrees: `10 000 × 20 ÷ 19 = 10 526.3` ✓
- `%BD = 100 × 526.3 ÷ 10 526.3 = 5.0%`, and `COC = 100 ÷ 5.0 = 20` ✓

One equation to avoid:
`BD = FW − S`  (Eq. 9.7f)
It is valid, but it **results in a higher error, because a relatively small number is calculated from the difference between two larger numbers, taken from two separate meters, both of which may be out of calibration**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Eqs. 9.2–9.7f._

---

### BOIL-202 / m4: Sampling: the two mistakes that ruin the numbers (40 min)

_Module summary:_ Where the feedwater sample must be taken, why boiler water must be neutralised, and when TDS methods fail.

_Outline:_

- The feedwater sample
- The boiler water sample
- When TDS methods do not apply

#### Lesson body (355 words)

##### The feedwater sample
Every chemistry-based blowdown calculation stands on two samples. Get either one wrong and the arithmetic is flawless and meaningless.

**The feedwater sample must be taken after all chemicals have been added to the system.** Sample upstream of the chemical feed and you measure a feedwater that never existed — one carrying fewer solids than the boiler actually receives. Since `%BD = 100 × TDS_FW / TDS_BD`, understating TDS_FW **understates the blowdown** you appear to need.

##### The boiler water sample
**If conductivity is used to measure dissolved solids, the boiler water sample must first be neutralised before measuring the conductivity.**

The reason is chemical. Boiler water carries **hydrate (O) alkalinity**, and hydroxide is exceptionally conductive. Any hydrate alkalinity present will **greatly increase the conductivity of the sample**. The meter therefore reports a **falsely high TDS_BD**, and in Eq. 9.4 a high denominator produces a **low percent blowdown**.

Follow the consequence through to the plant floor. The operator reads 3% blowdown when the truth is 5%. Believing there is headroom, they cycle the boiler up. The boiler water concentrates past its real limit, and scale, corrosion or carryover follow — all from an un-neutralised sample.

Ideally, **both the feedwater and the boiler water samples** are handled with this discipline, and the **Boiler / Steam** tool should refuse to display TDS-derived results until both conditions are confirmed.

##### When TDS methods do not apply
There is a case where these equations simply cannot be used. Where the makeup is **demineralised or otherwise of high purity**, the **TDS in the feedwater is too low to measure accurately**, and dividing one unreliable small number by another gives nonsense.

For those systems, cycles are determined by **tracer methods** instead: an inert, soluble, non-volatile, accurately measurable species is fed to the feedwater until it reaches equilibrium, and cycles are derived from the relative tracer concentrations in feedwater and blowdown. The **Boiler / Steam** tool routes you to the tracer method automatically when feedwater TDS is too low.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9 — sampling requirements for percent blowdown; Ch.33 — tracer determination of cycles._

---

### BOIL-202 / m5: Optimising blowdown: the limiting species (50 min)

_Module summary:_ Maximum concentration ratio, a worked silica-versus-TDS example, the 50-cycle cap and heat recovery.

_Outline:_

- Maximum concentration ratio
- Worked example: silica versus TDS
- The cycles ceiling and blowdown heat recovery

#### Lesson body (524 words)

##### Maximum concentration ratio
Cycles are not limited by one number but by **whichever species hits its boiler limit first**. For each species:

`COC_max = boiler limit ÷ feedwater concentration`

Compute it for every species you have a limit for — TDS, silica, alkalinity, and so on — and the **lowest answer governs**. That species is your **controlling factor**, and it alone sets the minimum blowdown: `%BD = 100 ÷ COC_max`.

This reframes optimisation entirely. You do not raise cycles by deciding to; you raise them by **finding the controlling species and removing it upstream**.

One rule to enforce alongside: maintain an **O (hydrate) alkalinity to SiO₂ ratio of at least 3:1** to inhibit silica deposition. Silica may be carried at higher levels **if there are no condensing turbines in the cycle**.

##### Worked example: silica versus TDS
A boiler is fed from hot-lime-softened, ion-exchanged makeup. Boiler limits are **TDS 2000 mg/L** and **silica 30 mg/L**. Compute the maximum cycles each species allows:

- **TDS** — makeup 150, feedwater 75, boiler limit 2000 → COC_max = `2000 ÷ 75 = 26.7`
- **SiO₂** — makeup 3, feedwater 1.5, boiler limit 30 → COC_max = `30 ÷ 1.5 = 20.0`

**Silica is the controlling factor**, setting the maximum CR at **20**, i.e. `%BD = 100 ÷ 20 = 5%`. The water could have been concentrated **26.7 times** on TDS — so there is real incentive to reduce silica.

Now reduce makeup silica from **3 to 2 mg/L**, by adding **dolomitic lime rather than hydrated lime**, or magnesium oxide, in the hot lime softener. Feedwater silica falls proportionally to **1.0 mg/L**:
- silica now allows `30 ÷ 1.0 = 30` cycles;
- **TDS becomes the limiting factor** at **26.7** cycles;
- `%BD = 100 ÷ 26.7 = 3.75%`.

Blowdown drops from **5% to 3.75%** — a **25% reduction**. Depending on steam production, the availability of blowdown heat recovery and fuel costs, that can mean **sizeable fuel savings**, plus **reduced makeup water costs and blowdown sewer costs**.

**Sanity-check:** the limiting species **changed** when silica was relieved. Always recompute every species after an upstream change; relieving one constraint simply exposes the next.

##### The cycles ceiling and blowdown heat recovery
Two closing constraints.

**The ceiling.** Despite whatever the TDS maximum permits, **industrial boilers — as opposed to utility units — should not be operated above 50 cycles of concentration.** Treat 50 as a hard stop regardless of what the arithmetic offers.

**The heat.** Blowdown leaves at boiler temperature and pressure, carrying **valuable heat**. In low-pressure units, or systems not producing large quantities of steam, blowdown is often simply **sewered**. In larger systems it is recovered: **flash tanks extract low-pressure steam** and send it to the **deaerator or lower-pressure processes**, and the **water leaving the flash tank still has considerable heat value** and can **preheat incoming makeup water**.

Where heat recovery exists, the fuel penalty of blowdown is partly recovered — so the fuel saving from reducing blowdown is **largest on boilers with no heat recovery at all**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Table 9.1 and blowdown heat recovery; Ch.11, Table 11.5 (50-cycle limit, silica/alkalinity ratio)._

---

### BOIL-202 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** Why does boiler water become increasingly concentrated in dissolved solids?

- A. Because makeup water is added
- B. Because the vapour leaving the boiler is essentially pure, leaving dissolved solids behind  ✅ (correct)
- C. Because chemicals are dosed
- D. Because the boiler leaks

_Explanation:_ As vapour leaves the boiling water, the dissolved solids originally in the water are left behind. Concentration is therefore inevitable, and blowdown is the deliberate removal of that concentrated water.

**Q2.** If highly concentrated boiler water is not removed, the consequences are:

- A. Scale deposition, corrosion, and problems with steam quality or purity  ✅ (correct)
- B. Only a higher water bill
- C. Reduced fuel use
- D. Nothing measurable

_Explanation:_ Beyond a certain concentration, further concentration causes scale or deposits, corrosion, or degraded steam quality and purity — which is precisely why the concentrated water must be blown down.

**Q3.** The continuous blowdown line of a boiler is designed to:

- A. Remove particulate matter efficiently
- B. Remove soluble species efficiently, and is not optimised for particulate  ✅ (correct)
- C. Vent steam
- D. Dose chemicals

_Explanation:_ Continuous blowdown removes soluble species efficiently but is not optimised for particulate. Surface blowdown removes some particulate but is not isokinetically designed for two-phase liquid-and-solids material — which is why intermittent manual blowdown of the mud drum is also practised.

**Q4.** Total makeup to a boiler system equals:

- A. Steam flow only
- B. Blowdown only
- C. Steam losses + condensate losses + boiler water losses  ✅ (correct)
- D. Feedwater minus steam

_Explanation:_ TM = SL + CL + BL (Eq. 9.1). Makeup must replace every stream leaving the system — steam that is not returned, condensate that is lost, and the boiler water deliberately blown down.

**Q5.** Boiler feedwater is made up of:

- A. Makeup + returned condensate + deaerator heating steam − deaerator vent  ✅ (correct)
- B. Makeup only
- C. Steam + blowdown
- D. Condensate only

_Explanation:_ FW = MU + RC + DA − V (Eq. 9.8). Makeup and returned condensate combine with deaerator steam to become feedwater, less whatever is lost out of the deaerator vent.

**Q6.** In the Nalco convention, blowdown and makeup are expressed as a percentage of:

- A. Steam flow
- B. Feedwater  ✅ (correct)
- C. Makeup
- D. Boiler volume

_Explanation:_ %BD = 100 × BD/FW and %MU = 100 × MU/FW (Eqs. 9.2, 9.3). They can be calculated as a percentage of steam flow instead, but the feedwater convention is used throughout — and it differs from the cooling tower convention, so do not mix them.

**Q7.** Cycles of concentration in a boiler relate to percent blowdown as:

- A. COC = %BD / 100
- B. COC = 100 − %BD
- C. COC = 100 / %BD  ✅ (correct)
- D. COC = %BD × 100

_Explanation:_ COC = 100/%BD (Eq. 9.6) — the cycles are the reciprocal of the percent blowdown. So 5% blowdown corresponds to 20 cycles, and 3.75% blowdown to 26.7 cycles.

**Q8.** A boiler produces 10 000 kg/h of steam at 20 cycles of concentration. The blowdown rate is:

- A. 500 kg/h
- B. 526 kg/h  ✅ (correct)
- C. 2 000 kg/h
- D. 200 kg/h

_Explanation:_ BD = S/(COC − 1) = 10 000/19 = 526.3 kg/h (Eq. 9.7c). Sanity-check with Eq. 9.7d: FW = S + BD = 10 526.3 kg/h, so %BD = 100 × 526.3/10 526.3 = 5.0%, and COC = 100/5 = 20 ✓.

**Q9.** Calculating blowdown as BD = FW − S is discouraged because:

- A. It is not a valid equation
- B. A relatively small number is derived from the difference of two larger numbers, taken from two meters that may both be out of calibration  ✅ (correct)
- C. Steam flow cannot be measured
- D. It only works above 50 cycles

_Explanation:_ Equation 9.7f is valid but carries a high error. Prefer BD = S/(COC − 1), since steam flow is usually metered and cycles are easily obtained from a water analysis — blowdown itself is rarely metered.

**Q10.** When taking a feedwater sample for a percent blowdown calculation, the sample must be drawn:

- A. Before any chemicals are added
- B. After all chemicals have been added to the system  ✅ (correct)
- C. From the steam header
- D. From the makeup line

_Explanation:_ The feedwater sample must be taken after all chemicals have been added. Sampling upstream of chemical addition understates the feedwater solids and therefore falsifies the percent blowdown.

**Q11.** Why must a boiler water sample be neutralised before its conductivity is measured?

- A. To prevent the meter corroding
- B. Because hydrate alkalinity greatly increases the sample conductivity, which would understate TDS and give a falsely low percent blowdown  ✅ (correct)
- C. To remove suspended solids
- D. To cool the sample

_Explanation:_ Hydrate (O) alkalinity greatly increases conductivity. An un-neutralised sample reads high in apparent TDS, so %BD = 100 × TDS_FW/TDS_BD comes out low — and the operator wrongly believes the boiler is cycling harder than it really is.

**Q12.** Makeup contains 150 mg/L TDS and 3 mg/L silica; feedwater 75 mg/L TDS and 1.5 mg/L silica. Boiler limits are 2000 mg/L TDS and 30 mg/L silica. The maximum concentration ratio is:

- A. 26.7, limited by TDS
- B. 20.0, limited by silica  ✅ (correct)
- C. 30.0, limited by silica
- D. 2000, limited by TDS

_Explanation:_ TDS allows 2000/75 = 26.7 cycles, but silica allows only 30/1.5 = 20.0. The lower figure governs, so silica is the controlling species: max CR = 20, i.e. 5% blowdown. Reducing makeup silica to 2 mg/L would lift silica to 30 cycles and hand the limit to TDS at 26.7 — cutting blowdown to 3.75%.

---

## BOIL-301 Layup, Cleaning & Failure Analysis

| Field | Value |
|---|---|
| Course id | `c-boil-301` |
| Level | Advanced |
| Duration | 3 hrs |
| Prerequisites | BOIL-201 |
| Linked app tools | Boiler / Steam; LIMS; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Wet vs dry layup, off-line cleaning chemistries, deposit weight density, and metallographic failure analysis.

**Learning outcomes:**

- Design wet and dry layup procedures
- Specify acid-clean vs chelant-clean vs alkaline
- Read a deposit weight-density report
- Diagnose caustic gouging, hydrogen damage, fatigue

**Sources cited:**

- Nalco Water Handbook — Cleaning chapter
- NACE corrosion handbook

### BOIL-301 / m1: Layup (40 min)

_Module summary:_ Short, medium and long-term layup procedures.

_Outline:_

- Wet layup chemistry
- Dry layup with N₂
- Documentation & re-commissioning

#### Lesson body (253 words)

##### Layup philosophy

Whenever a boiler is offline > 24 h, water-side corrosion accelerates dramatically. Air contact + residual water + hot metal = pitting + stress-corrosion cracking. A poor 6-month layup can erase 5 years of careful operation.

##### Wet layup

For short-term offline (days to ~ 3 months) or where the boiler will return to service quickly:

- Fill the boiler completely with treated, deaerated water plus scavenger, so that no air space is left
- Maintain pH 9.5–10.5 with NaOH or amine
- Maintain reducing conditions (sulfite 200 mg/L or hydrazine 50 mg/L)
- Periodic recirc (weekly)
- If the boiler cannot be filled completely, keep a nitrogen blanket (about 0.1 bar) over the water surface to exclude O₂

##### Dry layup

For extended offline (> 3 months) or where freeze risk:

- Drain completely, dry mechanically (warm air, fans)
- Maintain dryness with desiccant (silica gel) trays
- Cap all openings + N₂ purge
- Inspection windows once per quarter

##### Long-term storage

For new boilers awaiting commissioning, or extended-shutdown plants:

- Combination: drain, dry, N₂ blanket, monthly inspection
- Surface-treated with vapour-phase corrosion inhibitor (VCI) for steel parts
- Documented procedure with chain of custody

##### Re-commissioning

After layup:
- Pre-fill flush (chemistry verification)
- Leak check at operating pressure during the first warm-up
- Confirm scavenger residual
- Steam-blow re-checked for cleanliness
- All instruments re-calibrated

A 24-hour layup→re-commission protocol is documented in the plant operating manual; deviation requires manager sign-off.

_Source: Nalco Water Handbook Ch 12._

---

### BOIL-301 / m2: Off-line cleaning (50 min)

_Module summary:_ When and how to clean — including the safety case.

_Outline:_

- Inhibited HCl / formic / citric
- Chelant cleaning (EDTA, NTA)
- Alkaline boilout
- Passivation

#### Lesson body (300 words)

##### When to clean

Triggers for an off-line cleaning:

- Deposit weight density (DWD) > 30 g/ft² (HP) or > 60 g/ft² (LP), which is about 320 and 650 g/m² → clean before tube failure
- Heat-flux loss > 5 % → economic case for cleaning
- Tube failure → forced cleaning + RCA
- Approaching scheduled outage → opportunistic clean

##### Inhibited acid clean

For CaCO₃ / Fe oxide deposits:

###### Inhibited HCl
- 5–10 % HCl with corrosion inhibitor (typically aromatic amine + sulfur)
- 65–80 °C
- 4–8 h circulation
- Followed by neutralisation rinse + passivation

###### Inhibited formic / citric
- For HP boilers where Cl⁻ is forbidden (stress-corrosion cracking risk)
- Lower acid strength, longer contact time
- More environmentally manageable waste

##### Chelant clean

For hardness scale + iron oxide:
- Na₄EDTA at pH 8.5–10
- 90–100 °C
- 6–12 h circulation
- Excellent for Cu / Cu-alloy systems (acid attacks Cu)

##### Alkaline boilout (new boiler / heavy oil deposits)

- 2–5 % NaOH + dispersant + surfactant
- 90–100 °C
- 8–24 h
- Removes hydrocarbon residues from manufacturing oils, mill scale conditioning

##### Passivation

After acid / chelant clean, surface is highly active and oxidises rapidly:
- Na₂CO₃ + Na₂SO₃ at pH 9.5–10
- Forms protective magnetite layer
- 2–4 h hot circulation
- Critical step — skip and surface re-rusts within hours

##### Safety

Acid cleanings are extremely hazardous:
- Hydrogen evolution → explosion risk
- Hot acid spray
- Dissolved metals in waste (Fe, Cu, Zn, sometimes Ni / Cr)
- Specialist contractor strongly recommended
- Plant emergency plan reviewed and rehearsed before start
- Entry into a drum or furnace is confined-space work: permit, gas test, ventilation, and a standby person

_Source: Nalco Water Handbook Ch 12._

---

### BOIL-301 / m3: Deposit analysis & failures (40 min)

_Module summary:_ How to read the post-mortem and prevent the next one.

_Outline:_

- DWD (g/ft² and g/m²) and cleaning trigger
- Caustic gouging vs acid attack
- Hydrogen damage
- Steam-side oxide

#### Lesson body (372 words)

##### DWD — deposit weight density

Standard inspection metric. Cut a section of tube, weigh deposits per unit area:

- < 15 g/ft² (about 160 g/m²) — clean
- 15–30 g/ft² (160–320 g/m²) — light deposits
- 30–60 g/ft² (320–650 g/m²) — moderate, schedule cleaning
- > 60 g/ft² (650 g/m²) — heavy, immediate cleaning + tube damage check

Deposit charts usually use g/ft² (1 g/ft² = 10.8 g/m²). These bands suit low and medium pressure; high-pressure boilers need cleaning at lower deposit weights, so use the boiler maker's chart.

DWD measurements at multiple locations (steam-drum, mud-drum, water-tube headers) reveal deposit pattern.

##### Caustic gouging

Excess free hydroxide attacks ferritic steel under deposits. Symptoms:
- Local thinning under deposit
- "Caustic well" — hemispherical pit
- Operating boiler outside the phosphate-pH envelope (Na/PO₄ > 3)

Prevention: hold Na/PO₄ ratio < 3, avoid dosing pure NaOH, control coordinated phosphate.

##### Hydrogen damage

Corrosion under deposits releases atomic H, which diffuses into steel. Steel becomes brittle, cracks at boiler pressure.

Symptoms:
- Sudden tube rupture without prior thinning
- "Window-tube" failure (clean break)
- Usually follows low-pH conditions under heavy deposits, for example after a condenser leak or acid-cleaning residue. Caustic gouging is the high-pH form of under-deposit attack

Prevention: clean to remove deposits (so water-side corrosion stops), fix root cause of high deposit rate.

##### Fatigue (mechanical)

Cyclic stress from start-stop, rapid load swings, scale-induced thermal cycling. Failures show ductile fracture features, often at expansions / supports.

Prevention: avoid rapid temperature swings; rationalise startup ramp rate.

##### Steam-side oxide

On the steam side of HP / supercritical boilers, surface forms a thick oxide (Fe₃O₄) layer. As it grows it spalls, blocks tube outlets, and produces:
- Uneven heat flux
- "Tube-bulge" failures
- Chemical cleaning required

##### A failure-analysis routine

1. Photograph failure in situ
2. Sample failed tube section
3. Metallographic exam (cross-section, microstructure)
4. EDS / XRD of deposits
5. Chemistry record review (last 6 months)
6. Operations record review (start-stops, off-spec excursions)
7. Root cause + corrective action
8. Re-inspect adjacent tubes for similar damage

A complete failure-analysis report is what insurance + regulator demand after a major incident.

_Source: NACE Corrosion Handbook; EPRI Boiler Failure Studies; ASME Section VII._

---

