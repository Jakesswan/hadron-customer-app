# Track: Sewage Treatment (`track-sewage`)

_Wastewater treatment & sludge_

8 courses.

- [SEW-101 — Sewage Composition & Treatment Overview](#sew-101-sewage-composition-treatment-overview)
- [SEW-201 — Activated Sludge & Biological Treatment](#sew-201-activated-sludge-biological-treatment)
- [SEW-202 — Sludge Treatment & Nutrient Removal](#sew-202-sludge-treatment-nutrient-removal)
- [SEW-203 — Biological Treatment & Activated Sludge Process Control](#sew-203-biological-treatment-activated-sludge-process-control)
- [SEW-204 — Fixed-Film & Natural Treatment Systems](#sew-204-fixed-film-natural-treatment-systems)
- [SEW-301 — Plant Optimisation & Compliance](#sew-301-plant-optimisation-compliance)
- [SEW-302 — Nutrient Removal: Nitrification, Denitrification & Biological Phosphorus](#sew-302-nutrient-removal-nitrification-denitrification-biological-phosphorus)
- [SEW-303 — Anaerobic Systems, Digestion & Membrane Bioreactors](#sew-303-anaerobic-systems-digestion-membrane-bioreactors)

---

## SEW-101 Sewage Composition & Treatment Overview

| Field | Value |
|---|---|
| Course id | `c-sew-101` |
| Level | Foundation |
| Duration | 4 hrs |
| Prerequisites | none |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Service Report |

**Summary:** What raw sewage actually contains, the unit-process train of a typical municipal works, and the discharge standards we have to hit.

**Learning outcomes:**

- Describe domestic sewage composition (BOD, COD, TSS, NH₃, P)
- Sketch a primary → secondary → tertiary plant
- List general & special standard discharge limits
- Explain the role of pre-treatment in protecting downstream stages

**Sources cited:**

- DWS General Authorisations (2013)
- Metcalf & Eddy — Wastewater Engineering
- WISA Plant Operations P112

### SEW-101 / m1: What's in domestic sewage (40 min)

_Module summary:_ Typical loadings per capita and how they vary over the day.

_Outline:_

- BOD₅ ≈ 60 g/cap/day, COD ≈ 120 g/cap/day
- TSS ≈ 70 g/cap/day, NH₃-N ≈ 8 g/cap/day
- Diurnal flow & load patterns
- Industrial contributions

#### Lesson body (287 words)

##### Per-capita loading

Domestic sewage from a typical South African household:

| Parameter | g/cap/day | Concentration (mg/L at 200 L/cap/d) |
|---|---|---|
| BOD₅ | 60 | 300 |
| COD | 120 | 600 |
| TSS | 70 | 350 |
| TKN (Total N) | 12 | 60 |
| NH₃-N | 8 | 40 |
| Total P | 2 | 10 |
| FOG | 25 | 125 |

Note these are _design averages_. Real-world concentrations vary 30–300 % around them depending on water consumption per capita, infiltration into the sewer, and industrial contributions.

##### Diurnal variation

Flow follows a daily pattern: minimum at 03:00 (about 30 % of average), peak at 09:00–10:00 (180 % of average), second peak at 19:00 (150 %). Load peaks around 11:00 (160 %) — slightly later than flow because morning showers / WCs dump higher-strength water.

Plant design must handle peak hourly flow (typically 2 × Q_avg) and peak hourly load (typically 1.6 × L_avg), not just averages.

##### Industrial contributions

Industrial discharge to municipal sewer is regulated by trade-effluent by-laws. Common high-strength contributions:

- Abattoirs: 5–15 kg COD/m³ × variable volume
- Breweries: 2–8 kg COD/m³
- Dairies: 1–5 kg COD/m³
- Tanneries: high SO₄, Cr — needs source control
- Mining: pH (acid mine drainage) — separate treatment usually

Operators should know the top 10 industries discharging into their plant.

##### Conservative parameters

Some pollutants pass through biological treatment unchanged: chloride, sulfate, sodium, conductivity, dissolved metals. They concentrate up if water-recycle is practised, and they tell you nothing about plant performance — just about source-water composition.

_Source: Metcalf & Eddy — Wastewater Engineering, 5th ed., Ch 3; WISA 2008 P112 — Plant Operations._

---

### SEW-101 / m2: The treatment train (45 min)

_Module summary:_ Screens → grit → primary → biological → secondary clarifier → disinfection → discharge.

_Outline:_

- Pre-treatment: bar screens, grit, FOG
- Primary settlement
- Activated sludge / trickling filter / RBCs
- Tertiary polishing & disinfection

#### Lesson body (317 words)

##### Pre-treatment

The first line of defence — keeps non-treatable solids out of the rest of the plant:

1. **Coarse screens** (50 mm) — trap rags, plastics, branches
2. **Fine screens** (3–10 mm) — final solids screening, often automatic raked
3. **Grit chambers** — sand, eggshells, coffee grounds (anything denser than 1.5 g/cm³). Aerated grit chambers (2 min HRT, coarse-bubble air) classify by density.
4. **FOG (Fat-Oil-Grease) traps** — skimmed surface scum from primary clarifier or dedicated DAF

Without these, downstream pumps clog, biological treatment chokes, and plant uptime suffers.

##### Primary settlement

Rectangular or circular tanks, 1.5–2.5 h HRT, surface overflow rate (SOR) 30–50 m³/m²·d. Removes 50–60 % TSS, 30–35 % BOD by gravity. Primary sludge is 4–6 % solids — pumped to thickening or directly to a digester.

##### Secondary biological

Three main configurations:

- **Activated sludge** — most common. Aerated tank with mixed liquor of bacteria, plus a clarifier to settle the biomass. Returns activated sludge (RAS) recirculated to maintain MLSS; waste activated sludge (WAS) removed to control SRT.
- **Trickling filter** — fixed-film: bacteria grow on the media bed, which a rotating distributor wets with settled sewage. Lower energy than aerated AS, less sensitive to load swings.
- **Rotating biological contactor (RBC)** — bacteria grow on slowly rotating discs half-submerged in sewage. Compact, reliable for small works.

Biological stages typically remove 90–95 % of remaining BOD.

##### Tertiary polishing

If discharge spec is tight (general limit COD ≤ 75 mg/L, special limit ≤ 30 mg/L), tertiary treatment polishes:

- Sand or membrane filtration (TSS, residual BOD)
- Activated carbon (residual COD)
- UV or chlorine disinfection (faecal coliforms)
- Phosphorus precipitation (FeCl₃, alum) where bio-P insufficient

##### Discharge

Final effluent must meet permit conditions — chronic BOD, COD, TSS, NH₃, P limits — before going to receiving water (river / sea / re-use scheme).

_Source: Metcalf & Eddy Ch 5–9; WISA 2008 P112._

---

### SEW-101 / m3: Discharge standards (SA) (40 min)

_Module summary:_ General Authorisation vs Special Standard, the discharge licence and risk-based regulation.

_Outline:_

- DWS General Auth limits (COD, NH₃, P, etc.)
- Special standard for sensitive catchments
- Cumulative effects and load-based limits

#### Lesson body (470 words)

##### Three discharge regimes in SA

South African wastewater discharge is governed by the National Water Act, with three permit regimes:

###### General Authorisation (Government Notice 665 of 6 September 2013)
A General Authorisation (GA) lets a works discharge up to 2 000 m³ a day into a water resource without an individual licence, provided that it registers the discharge with DWS and meets the limits. The main limits are:

| Determinand | General limit | Special limit |
|---|---|---|
| Faecal coliforms | 1 000 per 100 mL | 0 per 100 mL |
| COD | 75 mg/L | 30 mg/L |
| pH | 5.5–9.5 | 5.5–7.5 |
| Ammonia (as N) | 6 mg/L | 2 mg/L |
| Nitrate + nitrite (as N) | 15 mg/L | 1.5 mg/L |
| Free chlorine | 0.25 mg/L | 0 mg/L |
| Suspended solids | 25 mg/L | 10 mg/L |
| Electrical conductivity | 70 mS/m above intake, to a maximum of 150 mS/m | 50 mS/m above background, to a maximum of 100 mS/m |
| Ortho-phosphate (as P) | 10 mg/L | 1 mg/L (median) and 2.5 mg/L (maximum) |
| Fluoride | 1 mg/L | 1 mg/L |
| Soap, oil or grease | 2.5 mg/L | 0 mg/L |

The notice also sets limits for metals, cyanide, and boron. It uses faecal coliforms, not E. coli.

A works that discharges more than 2 000 m³ a day, or that cannot meet the limits, must hold a Water Use Licence (WUL) with site-specific limits.

_These limits are South African. If you work in another country, check your national discharge standard._

###### Special limits
These apply to discharges into the sensitive water resources that the notice lists. Every limit is tighter, including zero faecal coliforms and zero free chlorine.

###### Listed activities (NEMA, S. 24)
For works above 2 ML/d, requires an environmental authorisation in addition to WUL.

##### Sewer discharge (different rules)

Trade waste discharged into a municipal sewer follows _city by-laws_ — much more lenient, since the works will treat it. A typical municipal trade-effluent by-law sets limits such as these; check your own municipality's by-law:

- pH 6–10
- COD ≤ 5 000 mg/L
- TDS ≤ 3 000 mg/L
- Specific limits on metals, FOG, sulfide

##### The cumulative load

A river that already carries 70 mg/L COD from upstream discharges can't accept another 75 mg/L from your works without crossing class I water-quality thresholds. Modern WUL conditions limit _load_ (kg/day), not just concentration. A drought-shrunken river may be receiving 5× its design load even if every plant is at its concentration limit.

_Source: Government Notice 665 of 6 September 2013 — General Authorisations in terms of section 39 of the National Water Act (Table 2.1); municipal trade-effluent by-laws._

---

### SEW-101 / m4: Operator's daily sewage routine (30 min)

_Module summary:_ Sample regimens, sludge wasting, blockage response.

_Outline:_

- Composite vs grab sampling
- Sludge age control via WAS
- Storm-event protocols

#### Lesson body (285 words)

##### Composite vs grab sampling

For sewage compliance:

- **Composite samples** (24 h, flow-paced) — required for COD, TSS, N, P, BOD.
- **Grab samples** — required for pH, residual Cl, dissolved oxygen, faecal coliforms, E. coli (which decay during a 24 h composite).

The standard composite is 100 mL per 200 m³ flow, so a 5 ML/d plant collects 25 sub-samples spread over 24 h.

##### SRT control via WAS

Sludge retention time = total sludge mass in the system / sludge mass wasted per day. Operators control SRT by adjusting WAS pump rate. Targets:

- Conventional AS, no nitrification: 4–6 days
- AS with nitrification: 10–15 days (nitrifiers grow slowly)
- AS with simultaneous N + P removal (BNR): 15–25 days

A plant with too-short SRT loses nitrification (NH₃ rises). Too-long loses bio-P removal and breeds filamentous organisms.

##### Storm-event protocols

When influent flow exceeds 3 × Q_avg, the plant cannot biologically treat all of it. Most plants have:

- Storm overflow tanks — store excess for treatment after storm
- Bypass to receiving water — last resort, requires regulator notification

Protocols define when to activate each. The shift operator must know: "if flow > X for > Y hours, bypass; if storm tank > Z, divert to receiving water and notify".

##### Operator's daily routine

- Walk-down (smell, sight, sound — compressor running, scum on clarifier surface, brown vs grey colour of activated sludge)
- Sample regimen
- Check / log: Plant flow, RAS rate, WAS rate, MLSS, DO, blower pressure, clarifier SBV
- Adjust WAS pump (small increments only; SRT changes lag 3–5 days)
- Hand-over with full briefing

_Source: WISA 2008 P112 — Plant Operations; Metcalf & Eddy Ch 8._

---

## SEW-201 Activated Sludge & Biological Treatment

| Field | Value |
|---|---|
| Course id | `c-sew-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | SEW-101 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test) |

**Summary:** F:M, MLSS, SRT, SVI₃₀ — the core operating ratios of an activated-sludge plant, how to read them and how to act on them.

**Learning outcomes:**

- Calculate F:M and SRT from on-plant data
- Read an SVI₃₀ and call bulking vs filamentous
- Set an aeration DO target
- Manage RAS / WAS rates

**Sources cited:**

- Metcalf & Eddy
- WISA P112 — Plant Operations

### SEW-201 / m1: The activated-sludge process (50 min)

_Module summary:_ How heterotrophs, autotrophs and protozoa do all the actual work.

_Outline:_

- Carbonaceous oxidation
- Nitrification (AOB / NOB)
- Floc formation and settling
- Endogenous respiration

#### Lesson body (339 words)

##### Who does the work

Activated sludge is a complex microbial community. Each functional group has a job:

- **Heterotrophic bacteria** — eat organic carbon (BOD/COD) using oxygen. Fast-growing, robust. Most of the floc-forming bacteria you see in MLSS.
- **Autotrophic AOB** (ammonia-oxidising bacteria, _Nitrosomonas_) — oxidise NH₃ to NO₂⁻. Slow-growing, sensitive to pH, DO and toxics.
- **Autotrophic NOB** (nitrite-oxidising bacteria, _Nitrobacter_, _Nitrospira_) — oxidise NO₂⁻ to NO₃⁻. Normally faster than AOB, so ammonia oxidation is the rate-limiting step and nitrite seldom builds up.
- **Denitrifiers** — facultative heterotrophs that reduce NO₃⁻ to N₂ in anoxic conditions, using BOD as electron donor.
- **PAOs** (phosphate-accumulating organisms, _Accumulibacter_) — store P intracellularly. Active in alternating anaerobic / aerobic environments (BNR plants).
- **Protozoa** — graze on bacteria, polish the effluent, and help bacteria flocculate.

The microscopic exam (Eikelboom, Jenkins) is the operator's window into community health.

##### Carbonaceous oxidation

Heterotrophs oxidise part of the organic matter to CO₂ and water for energy, and build the rest into new cells:

  organic matter + O₂ + nutrients → CO₂ + H₂O + new cells

New cells form at a yield of about 0.6 kg VSS per kg BOD removed.

##### Endogenous respiration

When food runs short, the cells oxidise their own mass:

  C₅H₇NO₂ (cell biomass) + 5 O₂ → 5 CO₂ + 2 H₂O + NH₃ + energy

Oxidising 1 kg of biomass takes 1.42 kg of O₂. Old sludge (long SRT) uses more oxygen this way and produces less waste sludge.

##### Nitrification

  NH₄⁺ + 1.5 O₂ → NO₂⁻ + 2 H⁺ + H₂O    (AOB)
  NO₂⁻ + 0.5 O₂ → NO₃⁻                  (NOB)

Net: 4.57 g O₂ per g NH₃-N oxidised. Nitrification consumes alkalinity (~7.1 mg CaCO₃ per mg NH₃-N) — low-alkalinity sewage may need lime supplementation.

##### Floc formation

Bacteria secrete extracellular polymeric substances (EPS) that bind cells together into floc. Good floc settles fast (SVI 80–120). Bad floc (filamentous bulking, pin-floc, dispersed) doesn't settle and washes out of the clarifier.

_Source: Metcalf & Eddy Ch 8; WRC TT 685/16._

---

### SEW-201 / m2: F:M, SRT & MLSS (50 min)

_Module summary:_ The three ratios that decide whether a plant runs lean, fat or sick.

_Outline:_

- F:M = BOD-load / MLVSS-mass — typical 0.2–0.5
- SRT = MLSS-mass / WAS-mass-out per day
- MLSS targets 2500–4000 mg/L for conventional
- Use the Hadron F:M Calc

#### Lesson body (314 words)

##### F:M, MLSS, SRT — the three numbers

These three control the entire activated-sludge system:

###### F:M (food-to-microorganism ratio)

F:M = (kg BOD applied per day) / (kg MLVSS in the aeration tank)

Some references, including the one used in SEW-203, base F:M on the BOD removed (S₀ − Sₑ) instead of the BOD applied. The two differ by a few per cent when removal is high. Always say which basis you use.

Typical targets:

| Mode | F:M (kg BOD/kg MLVSS·d) |
|---|---|
| Extended aeration | 0.05–0.15 |
| Conventional | 0.2–0.4 |
| High-rate | 0.5–1.5 |

Low F:M → oxidation goes far, low sludge yield, but old sludge (filamentous risk).
High F:M → high sludge production, fast process, but dispersed effluent.

###### MLSS (mixed liquor suspended solids)

The total mass of solids (biomass + inerts) in the aeration tank. Typical:

- Conventional AS: 2 500–3 500 mg/L
- BNR plants: 3 500–5 000 mg/L
- MBR: 8 000–12 000 mg/L

MLVSS (volatile, the biological fraction) is typically 70–80 % of MLSS.

###### SRT (sludge retention time)

SRT = total sludge mass in system / sludge mass wasted per day

Targets:

| Process | SRT |
|---|---|
| Carbon removal only | 4–6 d |
| Nitrification | 10–15 d |
| BNR (N + P) | 15–25 d |
| Extended aeration | 25+ d |

SRT is the operator's main lever — adjust WAS rate, SRT changes over a few days, and the whole microbial population shifts to suit.

##### How they relate

- F:M and SRT are two faces of the same number: low F:M = high SRT, high F:M = low SRT.
- MLSS is a state variable; F:M and SRT are control variables.

The Hadron F:M Calculator gives you all three from plant readings.

_Source: Metcalf & Eddy Ch 8; WISA 2008 P112; Hadron F:M Calculator._

---

### SEW-201 / m3: Settlement & SVI₃₀ (40 min)

_Module summary:_ 30-min settled volume, sludge volume index, and what bulking looks like.

_Outline:_

- SVI = SV₃₀ × 1000 / MLSS — target 80–120
- > 150 = filamentous bulking
- < 80 = pin-floc (old sludge)
- Microscopic exam for filaments (Eikelboom)

#### Lesson body (324 words)

##### SVI₃₀

SVI (sludge volume index) is the volume occupied by 1 g of MLSS after 30 minutes settling in a 1 L cylinder:

  SVI = (SV₃₀ in mL/L × 1 000) / (MLSS in mg/L)

Where SV₃₀ is the volume the sludge occupies in 30 min.

##### Reading the SVI

| SVI | Diagnosis |
|---|---|
| < 80 mL/g | Pin-floc — sludge too old, F:M too low. Settles fast but leaves a turbid supernatant |
| 80–120 mL/g | Healthy, dense floc |
| 120–150 mL/g | Borderline — early filamentous |
| > 150 mL/g | Bulking — filamentous overgrowth |
| > 300 mL/g | Severe bulking — clarifier failure imminent |

##### Causes of bulking

- Persistent low DO (< 1 mg/L) — favours filamentous _Microthrix_
- Low nutrient (low P / low pH) — favours _Type 021N_, _Sphaerotilus_
- Septic recycle from primary or thickener — favours _Beggiatoa_, _Thiothrix_
- Industrial discharges (FOG, sulfide) — _Nocardia_, foam-causing

##### Microscopic exam

A drop of mixed liquor under 100× phase contrast. Look for:

- Floc structure: open vs compact
- Filamentous count: few = healthy, many = bulking
- Identify dominant filament type (Eikelboom guide) → root cause
- Protozoa: stalked ciliates indicate good treatment; free-swimming dominant = young sludge; absence = toxicity

##### Bulking control

Address root cause first:
- Raise DO to 2 mg/L if sustained low
- Add P or alkalinity if deficient
- Eliminate septic recycle
- Source-control industrial inputs

Symptomatic control (when running while fixing):
- Selector tank (high F:M zone at front of aeration) — re-establishes dominance of floc-formers
- Chlorination of RAS to selectively kill filaments (RAS-Cl₂). Dose on sludge mass: 2–10 kg Cl₂ per 1 000 kg MLVSS a day. Start low and watch the effluent turbidity

_Source: Eikelboom — _Process Control of Activated Sludge Plants by Microscopic Investigation_; Jenkins — _Manual on the Causes and Control of Activated Sludge Bulking_._

---

### SEW-201 / m4: Aeration & DO control (45 min)

_Module summary:_ DO 2 mg/L target, oxygen demand, blower turn-down.

_Outline:_

- α-factor and SOTE
- DO sag at peak load
- Compound loop: NH₃ + DO control

#### Lesson body (301 words)

##### Why DO matters

Aerobic bacteria need dissolved oxygen. Below 2 mg/L, oxygen transfer into floc becomes diffusion-limited; below 0.5 mg/L, anaerobic zones form inside floc and filamentous organisms (which tolerate low DO better than floc-formers) gain advantage.

##### DO targets

| Mode | DO target |
|---|---|
| Carbonaceous oxidation only | 1.5–2.0 mg/L |
| Nitrification | 2.0 mg/L (AOB cap at 0.5) |
| Pre-anoxic for denitrification | < 0.2 mg/L |
| Anaerobic for bio-P | < 0.1 mg/L |

In a single tank, DO varies along its length — uniform DO mixing isn't usually possible; instead, design as plug-flow with DO gradient.

##### Oxygen demand and α-factor

  AOTR (actual oxygen transfer rate) = SOTR × α × β × (Cs* − C) / Cs(20) × 1.024^(T-20)

α (alpha-factor) is the ratio of mass-transfer in mixed liquor vs clean water — typically 0.5–0.85 for diffused aeration. β is salinity correction (typical 0.95). The α drops as MLSS rises; modern fine-bubble diffusers in deep tanks (6–9 m) achieve SOTE 25–30 %.

##### Blower turn-down

Blowers are typically 50 % of total plant energy. DO-based blower control trims air supply to match demand:

- Most-Open-Valve (MOV) control — tracks the most-demanded zone, sets blower output
- Ammonia-based control — blower output set to keep effluent NH₃ at target (saves 10–25 % energy vs DO-only)

##### Diurnal sag

DO drops at peak load (10:00, 19:00) when oxygen demand exceeds blower output. Operators should expect this and design for peak-hour demand, not 24 h average.

##### Compound loop control

Modern PLCs run NH₃ + DO control: ammonia analyser drives blower base output; DO sensor trims it for transient response. Well-tuned plants save 10–25 % of aeration energy against fixed-DO control.

_Source: Metcalf & Eddy Ch 8; EPRI Wastewater Energy Performance database._

---

### SEW-201 / m5: RAS / WAS strategy (30 min)

_Module summary:_ How to actually set the pump rates day-to-day.

_Outline:_

- RAS to maintain MLSS
- WAS to control SRT
- Sludge age 10–20 days for nitrification

#### Lesson body (302 words)

##### RAS — return activated sludge

The clarifier collects MLSS as settled sludge at the bottom. Most of it is recirculated to the head of aeration as RAS to maintain MLSS. Typical RAS rates:

- 50–100 % of plant flow Q for conventional AS
- 100–150 % Q for nitrification
- BNR plants also run an internal mixed-liquor recycle from the aerobic zone to the anoxic zone, at 100–400 % of Q. That is a separate stream from the RAS

Higher RAS rate = higher MLSS at given WAS rate. RAS adjusts MLSS, WAS adjusts SRT.

##### WAS — waste activated sludge

A small fraction of returned sludge is wasted to control SRT. WAS pump rate (m³/h) typically 0.5–3 % of plant flow. Calculation:

  WAS rate = MLSS × V_aeration / (RAS_solids × SRT_target)

Most plants waste 3–6× per day in pulses rather than continuously, to keep RAS thickener consistent.

##### Day-to-day strategy

The operator's three-step routine:

1. **Measure** MLSS at 09:00 daily
2. **Compare** to target (e.g. 3 000 mg/L)
3. **Adjust**:
   - If MLSS rising — increase WAS slightly (e.g. + 5 % rate)
   - If MLSS falling — decrease WAS
   - If MLSS swinging — check RAS pump operation, clarifier sludge depth

##### Sludge age 10–20 days for nitrification

Nitrifiers grow at ~0.5 d⁻¹. To prevent washout, SRT must exceed 1/μ = 2 d. Add safety factor 5× for cold winter and target 10–15 d. Below 10 d, NH₃ will rise; above 25 d, biomass goes endogenous and effluent quality may worsen.

##### Integration with chemistry

For BNR plants: keep RAS DO low (< 0.5) so denitrification can complete in pre-anoxic zone before recirculation. RAS that arrives oxic carries NO₃ into the anaerobic P-release zone, ruining bio-P.

_Source: Metcalf & Eddy Ch 8; WRC TT 685/16; WISA 2008 P112._

---

## SEW-202 Sludge Treatment & Nutrient Removal

| Field | Value |
|---|---|
| Course id | `c-sew-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | SEW-201 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Service Report |

**Summary:** Anaerobic digestion, dewatering, nitrification-denitrification, BNR for phosphorus removal.

**Learning outcomes:**

- Specify a sludge thickening + dewatering line
- Run a Modified Ludzack-Ettinger N-removal scheme
- Set a UCT or 5-stage Bardenpho for combined N + P
- Manage digester pH and gas production

**Sources cited:**

- Metcalf & Eddy
- WRC TT 685/16 — Biological Nutrient Removal

### SEW-202 / m1: Sludge handling (45 min)

_Module summary:_ Thickening (gravity / DAF / drum), digestion (mesophilic / thermophilic) and disposal.

_Outline:_

- Primary + WAS sludge characteristics
- Belt-press, centrifuge, screw-press dewatering
- Cake disposal — landfill, agriculture, incineration

#### Lesson body (315 words)

##### Two sludge streams

A typical municipal works produces:

- **Primary sludge** — settled solids from the primary clarifier. 4–6 % dry solids, putrescible (turns septic in hours), high VS:TS ratio.
- **Waste activated sludge (WAS)** — biomass wasted to control SRT. 0.8–1.2 % dry solids, less septic (already aerated), 60–70 % VS.

Modern plants thicken WAS first to bring it up to 2–4 % before further processing.

##### Thickening

- **Gravity thickener** — primary sludge to 5–8 % DS by simple settling. SOR 25–35 m³/m²·d.
- **Dissolved-Air Flotation (DAF) thickener** — for WAS. Air bubbles attach to floc and float them; thickened sludge skimmed off. 3–5 % DS achievable.
- **Mechanical drum / belt thickeners** — newer, more compact, 4–6 % DS typical with polymer.

##### Dewatering

After digestion (or directly, in plants without digesters):

- **Belt-press** — old workhorse. 18–22 % DS cake with polymer. Cheap, dependable, water-hungry.
- **Centrifuge** — 22–28 % DS cake. More energy, high capital, less footprint, smaller polymer dose.
- **Screw-press** — 20–24 % DS, low energy, slow throughput. Good for small works.
- **Filter-press / chamber-press** — 25–35 % DS, batch operation, used for industrial sludges with high inerts.

##### Disposal

- **Landfill** — cheapest historically; increasingly restricted (no organic waste allowed in some jurisdictions)
- **Land application / agriculture** — sludge classified under the South African sludge guidelines by microbiological class (A to C), stability class (1 to 3), and pollutant class (a to c); the class, the soil chemistry, and the crop type control the use
- **Incineration** — energy-intensive; common in Europe, rare in SA
- **Beneficial reuse** — composting, pyrolysis to biochar, lime stabilisation for soil amendment

The disposal pathway dictates the dewatering target — agricultural use accepts 18 % cake; landfill demands ≥ 25 %.

_Source: WRC TT 261/05 (Guidelines for utilisation and disposal of wastewater sludge); Metcalf & Eddy Ch 14._

---

### SEW-202 / m2: Anaerobic digestion (45 min)

_Module summary:_ How a digester actually works, and the four causes of acidic upset.

_Outline:_

- Hydrolysis → acidogenesis → acetogenesis → methanogenesis
- HRT 15–30 d, T 35 °C
- VFA / alkalinity ratio < 0.3 healthy
- Biogas: 60–65 % CH₄, 0.45–0.60 m³ CH₄/kg VS destroyed

#### Lesson body (322 words)

##### The four-stage degradation

Anaerobic digestion is the controlled decomposition of organic sludge in absence of oxygen, producing biogas (60–65 % CH₄, 35–40 % CO₂):

1. **Hydrolysis** — extracellular enzymes break complex organics into sugars, amino acids, fatty acids. Slow, often rate-limiting.
2. **Acidogenesis** — fermenting bacteria convert sugars to volatile fatty acids (VFA), H₂, CO₂.
3. **Acetogenesis** — VFAs converted to acetate, H₂, CO₂.
4. **Methanogenesis** — methanogens convert acetate or H₂/CO₂ to methane. Strict anaerobes, slow growers, sensitive to upset.

##### Operating parameters

| Parameter | Mesophilic | Thermophilic |
|---|---|---|
| Temperature | 35 °C | 55 °C |
| HRT | 20–30 d | 12–18 d |
| VSS destruction | 50–60 % | 55–65 % |
| Pathogen reduction | Class B | Class A |
| Stability | High | Sensitive |

Most SA plants run mesophilic — easier to operate, more forgiving.

##### Stability indicators

A healthy digester:

- pH 6.8–7.4 (methanogens fail outside this range)
- Alkalinity 2 000–5 000 mg/L (CaCO₃) — buffers against VFA accumulation
- VFA / alkalinity ratio < 0.3 (early warning if > 0.5)
- Biogas: 60–65 % CH₄. Drop to 50 % = methanogens stressed.

##### Why digesters fail

Most acidic upsets follow:
- Hydraulic shock (too much sludge, too fast)
- Toxic load (heavy metals, ammonia > 1 500 mg/L NH₄-N inhibits methanogens)
- Cooling (winter, especially short HRT systems)
- Foaming from foaming organisms (Microthrix, Nocardia)

When VFA climbs above 1 000 mg/L acetate-equivalent, stop sludge feed, raise alkalinity (lime or NaOH dose), wait. Recovery takes 1–4 weeks.

##### Biogas yield

Typical yield 0.45–0.60 m³ CH₄ / kg VS destroyed. A 50 ML/d plant with well-run digesters can produce about 2 000 m³/d of biogas — enough to run a 200 kW combined-heat-and-power unit, partially offsetting plant energy.

_Source: Metcalf & Eddy Ch 14; WRC research projects; Hadron site reports on Pretoria / Joburg digester operation._

---

### SEW-202 / m3: Biological nutrient removal (50 min)

_Module summary:_ How anoxic, aerobic, and anaerobic zones work together for combined N and P removal.

_Outline:_

- Modified Ludzack-Ettinger (MLE)
- UCT and Johannesburg processes
- 5-stage Bardenpho
- PAOs and the bio-P window

#### Lesson body (386 words)

##### Why BNR

In-river phosphorus is the #1 driver of eutrophication and algal blooms. Nitrogen forms (NH₃, NO₃) consume oxygen in receiving water and are toxic to aquatic life. The cheapest place to remove both is the WWTW — biologically, in the activated-sludge stage.

##### Modified Ludzack-Ettinger (MLE) — N removal only

Two-zone process:

- **Anoxic zone** at front — receives raw sewage + RAS + internal recycle (NO₃-rich aerated effluent) — denitrification using BOD as electron donor
- **Aerobic zone** at back — nitrification

Internal recycle 200–400 % Q. NO₃ removal 70–80 %. Simple, robust, low chemical cost.

##### UCT (University of Cape Town) — N + P removal

Three-zone:

- **Anaerobic zone** at front — raw sewage plus a recycle of mixed liquor from the anoxic zone; PAOs release stored P and take up VFA
- **Anoxic zone** middle — receives the RAS and the nitrate recycle from the aerobic zone, and denitrifies
- **Aerobic zone** at back — nitrification and P uptake by PAOs

The key to UCT is where the RAS goes. In an A2O plant the RAS returns to the anaerobic zone and carries nitrate with it, which stops P release. In UCT the RAS returns to the anoxic zone, where the nitrate is removed first. Only nitrate-free mixed liquor is then recycled to the anaerobic zone.

The **Johannesburg process** solves the same problem another way: the RAS passes through a small pre-anoxic tank, which removes its nitrate before it enters the anaerobic zone.

##### 5-stage Bardenpho

Anaerobic → anoxic → aerobic → second anoxic (post-denitrification) → re-aerobic. The second anoxic uses endogenous respiration as electron donor for residual NO₃ removal. Achieves < 5 mg/L total N. Capital-heavy but the benchmark for tight-spec discharge.

##### PAOs and the bio-P cycle

In anaerobic conditions, PAOs use stored polyphosphate as energy and accumulate VFA into PHB granules. In subsequent aerobic conditions, they oxidise the PHB and recharge polyphosphate from the surrounding water — taking up _more_ P than they released. Net effect: P concentrates in biomass, leaving the water.

Effluent P typically 0.5–2 mg/L from bio-P alone. To hit < 1 mg/L reliably, supplement with FeCl₃ or alum dosing — often called "polish" P removal.

_Source: Metcalf & Eddy Ch 8; WRC TT 685/16 — _Biological Nutrient Removal_; Wentzel & Ekama (UCT) papers._

---

### SEW-202 / m4: Operator targets (30 min)

_Module summary:_ Effluent NH₃, NO₃ and total-P targets and how to chase them.

_Outline:_

- NH₃-N < 3 mg/L typical
- NO₃-N target via internal recycle
- TP < 1 mg/L on bio-P + chemical polish

#### Lesson body (339 words)

##### NH₃ effluent target

General limit: 6 mg/L (as N). Special limit: 2 mg/L. Achievable targets:

- 6 mg/L: SRT > 8 d, DO 2 mg/L
- 3 mg/L: SRT > 12 d
- 1 mg/L: SRT > 18 d, alkalinity > 100 mg/L, MLSS > 3 500

Cold weather (T < 12 °C) adds 30 % to required SRT — design winter, not summer.

##### NO₃ effluent target

The General Authorisation limits nitrate plus nitrite to 15 mg/L (as N); the special limit is 1.5 mg/L. NO₃ removal needs an anoxic zone with BOD as electron donor. Typical:

- 70 % NO₃ removal: MLE, internal recycle 300 % Q
- 90 % NO₃ removal: 5-stage Bardenpho or external carbon dosing (methanol, glycerol)

NO₃ budget: denitrifying 1 g of NO₃-N has an oxygen equivalent of 2.86 g, and in practice needs about 4 g of BOD. If the BOD:NO₃-N ratio is under 4, supplement carbon.

##### Phosphate effluent target

General limit: 10 mg/L ortho-phosphate (as P). Special limit: 1 mg/L (median) and 2.5 mg/L (maximum). Achievable:

- < 5 mg/L: bio-P with anaerobic zone
- < 1 mg/L: bio-P + chemical polish (FeCl₃ at clarifier weir)
- < 0.1 mg/L: tertiary alum + sand filtration

Chemical P removal stoichiometry: 1.5 mol Fe per mol P (operational), which is about 2.7 g Fe, or 7.9 g FeCl₃, per g P removed.

##### Operator drill

Read the daily lab report. If:

- NH₃ rises → SRT too short or DO too low → trim WAS down, raise DO target
- NO₃ rises → anoxic zone failing → check internal recycle pump, check for DO bleed into anoxic zone
- P rises → bio-P struggling (NO₃ in anaerobic zone?) → check recycle paths, raise FeCl₃ dose
- All three rise simultaneously → likely hydraulic / load shock — review flow records

Use the Hadron F:M and SRT calculators to convert "we wasted 100 m³ today" into a target SRT trend.

_Source: WRC TT 685/16; Metcalf & Eddy Ch 8; Hadron Effluent Tools._

---

## SEW-203 Biological Treatment & Activated Sludge Process Control

| Field | Value |
|---|---|
| Course id | `c-sew-203` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | SEW-101 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); LIMS; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Secondary treatment is where sewage is actually cleaned, and it is done by organisms, not chemicals. This course opens up the biological heart of a works: the microbial community that builds the floc, the growth curve that governs it, and the ten parameters that keep it alive. It covers the nutrient ratio that industrial effluent so often violates, where the sludge actually comes from, and how to calculate the oxygen the process demands. It then teaches the three levers an operator has — solids retention time, food-to-microorganism ratio and sludge volume index — and how to read pin floc, straggler floc and bulking as symptoms of specific failures. Includes a fully worked, self-consistent process check.

**Learning outcomes:**

- Describe the two essential components of a biological treatment system and classify the major process types
- Identify the key microorganisms in activated sludge and interpret their presence as indicators of process health
- Control pH, alkalinity, temperature and nutrients within the ranges biological treatment requires
- Calculate carbonaceous and nitrogenous oxygen demand and check them against loading rules of thumb
- Calculate solids retention time, food-to-microorganism ratio and sludge volume index, and act on the results
- Diagnose pin floc, straggler floc and bulking from SRT, F/M and SVI data

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.23, Secondary Effluent Treatment (Eqs. 23.6, 23.7, 23.9–23.12, Tables 23.1, 23.3–23.5)

### SEW-203 / m1: Why biology, and who does the work (45 min)

_Module summary:_ The two essential components, the major process families, the microbial community and how bacteria grow.

_Outline:_

- The two essential components
- The microbial community
- How bacteria grow

#### Lesson body (589 words)

##### The two essential components
Strip any biological treatment system down and you find the same two parts:

1. **A reactor** — in which organic matter is brought **into contact with the microbial population**.
2. **A clarifier** — in which **biological solids are settled and collected in the sludge blanket**, and thereby **separated from the clarified effluent**, which passes to the receiving waters.

Everything else is variation. **Secondary effluent treatment methods include activated sludge, aerated lagoons, trickling filters, and rotating biological contactors.** They divide into families:

- **Suspended growth (aerobic)** — activated sludge in its many forms (conventional plug flow, continuous flow stirred tank, step aeration, pure oxygen, modified aeration, contact stabilization, extended aeration, oxidation ditch), suspended growth nitrification, aerated lagoons, aerobic digestion.
- **Attached growth (aerobic)** — trickling filters (low rate, high rate, roughing), **rotating biological contactors (RBC)**, and packed bed reactors for nitrification.
- **Combined processes** — trickling filter plus activated sludge, or the reverse.
- **Anoxic processes** — denitrification, in both suspended and attached growth forms.

Biological waste treatment removes organic matter **much as naturally occurring stream biota would** in surface receiving waters — but **there is usually not as much time**. Microorganisms work **most efficiently on dissolved organic matter**, and the **active microorganisms are a relatively small fraction of the total biomass**.

##### The microbial community
**Bacteria are the most important group**, because they are **responsible for the structural and functional activity of the activated sludge floc**. All types of bacteria except pathogens make up activated sludge, and the predominant type is set by the **nature of the organic substances, the mode of plant operation, and the environmental conditions**.

Above them sit the grazers, and each tells you something:
- **Free-swimming ciliates** (for example **Paramecium**) must swim after bacteria and **require a great deal of food**, because they expend so much energy swimming.
- **Stalked ciliates** (for example **Vorticella**) attach to something solid and catch food as it passes. Their limited movement means they **require less food**. Vorticella is especially important in the activated sludge process.
- **Rotifers** are aerobic, heterotrophic, multicellular organisms with two sets of rotating cilia on the head. They are very effective at consuming **dispersed and flocculated bacteria and small particles of organic matter**, and **their presence in mixed liquor indicates a highly efficient aerobic biological purification process**.
- **Worms** are characteristic higher life forms appearing in systems with **very high sludge age**.

A microscope is therefore a process instrument, not a curiosity.

##### How bacteria grow
Bacteria reproduce by **binary fission**, and the **generation time** can vary from **days to less than 20 minutes**. In a batch culture, the population passes through four phases by **cell number**:

1. **Lag phase** — time required for organisms to **acclimate** to the new environment.
2. **Log growth phase** — cells divide at a rate set by generation time and their ability to process food (constant percentage growth rate).
3. **Stationary phase** — the population remains stationary; **substrate or nutrients are exhausted**, and growth of new cells is offset by death of old ones.
4. **Log death phase** — the **death rate exceeds production** of new cells.

Described by **mass** rather than number, the phases become **log growth** (excess food, growth limited by ability to consume), **stationary** (food and organisms in balance), **declining growth**, and finally **endogenous respiration**. That last phase is where the sludge yield comes from — the subject of module 3.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Secondary Effluent Treatment (general principles, important microorganisms, bacterial growth, Table 23.1)._

---

### SEW-203 / m2: The control parameters (50 min)

_Module summary:_ The ten parameters, pH and alkalinity, temperature, and the nutrient ratio that industrial effluent violates.

_Outline:_

- The ten parameters
- pH, alkalinity and temperature
- Nutrients and the 100/5/1 rule

#### Lesson body (621 words)

##### The ten parameters
To ensure a favourable environment for the biological reactions, **ten parameters must be controlled**:

- **pH and alkalinity**
- **temperature**
- **oxygen requirements**
- **nutrient requirements**
- **solids separation**
- **biological solids recirculation**
- **aeration capacity**
- **mixing energy**
- **hydraulic retention time**
- **solids retention time**

Note what this list implies. Six of the ten are **physical or hydraulic**, not chemical. An operator who only watches the chemistry is watching four-tenths of the process.

Certain constituents **adversely affect** the process, and knowing which is the difference between a diagnosis and a guess:
- **Ammonia nitrogen** — **needed for growth**; too little **inhibits growth**, but **high levels of unionised ammonia inhibit nitrification**.
- **Phosphate** — needed for growth; too little inhibits growth.
- **Calcium and magnesium** — very small amounts needed.
- **Chloride** — corrosive; **toxic to microorganisms at very high levels**.
- **Mercury and other heavy metals** — **toxic at designated levels**.
- **Sulfate** — needed in small amounts.
- **Sulfide** — corrosive, **depletes oxygen**, and **toxic for nitrification bacteria**.
- **Petrochemicals** — toxic at high levels.
- **Phenol compounds** — toxic at high levels **until organisms acclimate**.
- **Surfactants** — **cause foaming and can decrease oxygen transfer efficiency**.

Nor is all organic matter equal. **Easily biodegradable:** sugars, alcohols. **Slower or moderately biodegradable:** ketones, phenol compounds, organic acids, esters, ethers. **Less easily biodegradable:** cellulose, fats, lignins, polymeric compounds, and aliphatic and aromatic hydrocarbons.

##### pH, alkalinity and temperature
**pH of effluent is not always a problem** — but in biological treatment **pH can drop**, mainly because of **nitrate and carbon dioxide generation from BOD and nitrogen**.

Operation of most biological processes is **limited to a pH range of 5 to 9, with an optimum of 6.5 to 7.5**. If the effluent **does not contain enough alkalinity (bicarbonate)**, the biological production of CO₂ and nitrate can **drop pH out of the optimum range**. If it falls below optimum, **caustics, limes or other alkalis can be added as needed**.

**Temperature** works through oxygen. **Oxygen solubility increases as temperature decreases** — so cold water holds more oxygen, while warm water accelerates the biology that consumes it. The two effects pull in opposite directions across the seasons.

##### Nutrients and the 100/5/1 rule
Microorganisms are not just carbon. **In general, a ratio of BOD/nitrogen/phosphorus of 100/5/1 is recommended for maintaining the best biological conditions.**

To confirm sufficiency, **maintain a small excess in the final effluent** — approximately **1 or 2 mg/L of nitrogen (as ammonia)** and **soluble orthophosphate on a filtered sample**.

Source selection matters:
- **Phosphorus:** phosphoric acid, and mono-, di- and trisodium phosphate. **Polyphosphates and hexametaphosphate are NOT a readily available source of phosphate for microorganisms, and should not be used.**
- **Nitrogen:** anhydrous or aqueous ammonia, and urea. **Ammonium phosphate can be used**, but it is difficult to meet the different demands for N and P from a single product.

Beyond N and P, many **mineral elements are essential**. For an effluent of 200 mg/L BOD (300 mg/L COD), minimum influent concentrations run: **N 10, P 2, K 1.2, Ca 1.2, Mg 0.8, S 0.7, Na 0.4, Cl 0.4, Fe 0.2, Zn 0.02, Mn 0.01** mg/L. **At higher BOD, minimum requirements increase proportionally.**

Here is the practical divide: **municipal effluents usually contain enough of all micronutrients.** But **many industrial effluents suffer from nutrient deficiency** because of a narrow range of raw materials — chemical and pharmaceutical effluents often carry **very high BOD and COD with low mineral content**. For proper treatment, **K, Ca, Mg, S and Fe should be added as needed, along with N and P**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — biological treatment control parameters, pH and alkalinity, nutrient requirements (Tables 23.3–23.5)._

---

### SEW-203 / m3: Sludge production & oxygen demand (50 min)

_Module summary:_ Where the sludge comes from, calculating carbonaceous and nitrogenous oxygen demand, and the loading rules of thumb.

_Outline:_

- Where the sludge comes from
- Carbonaceous oxygen demand
- Nitrogenous oxygen demand and rules of thumb

#### Lesson body (517 words)

##### Where the sludge comes from
Sludge production is **the net effect of two competing processes**:

1. **Synthesis of new organisms** resulting from assimilation of the organic matter removed; minus
2. **Reduction of the mass of organisms under aeration**, by die-off and oxidation over an extended period — known as **endogenous respiration**.

Net sludge production is therefore **mainly a function of the total BOD treated and the solids retention time (SRT)**, also known as **mean cell residence time (MCRT)**.

The number to carry: **for an activated sludge process where SRT is 5 to 10 days, sludge yield is typically 0.5 to 0.6 kg of dry mass per 1 kg of domestic BOD treated — and lower with longer SRT**, because endogenous respiration has more time to consume the biomass. **Sludge yield is different for different industrial effluents.**

That single relationship explains a real operating tension: **running a longer sludge age makes less sludge to dispose of, but demands a bigger aeration basin and more air.**

##### Carbonaceous oxygen demand
The theoretical oxygen requirement starts from the **five-day BOD**, less the organisms wasted from the system per day. If all the BOD₅ were converted to CO₂ and H₂O, the total demand would follow from converting BOD₅ to **BOD_L**. But **a portion of the waste is converted to cell structure and removed from the system**, so the BOD_L of the wasted cells is subtracted:

`ODC = [Q(S' − S)fC / fBOD] − 1.42 Px`  (Eq. 23.6)

where **OD_C** is carbonaceous oxygen demand (kg O₂/d), **Q** the influent flow (m³/d), **S′** the influent BOD and **S** the effluent BOD (mg/L), **f_C** the unit conversion factor (1/1000 in metric), **f_BOD** the factor converting BOD₅ to BOD_L (**0.68 for municipal effluent**), and **P_x** the net sludge production as volatile solids (kg/d). The **1.42** is the oxygen needed to oxidise cell mass: **1 g of cells (C₅H₇NO₂) has an oxygen demand of 1.42 g**.

##### Nitrogenous oxygen demand and rules of thumb
**When nitrification occurs**, the total oxygen requirement is the carbonaceous demand **plus** the oxygen needed to convert ammonia to nitrate:

`ODN = 4.57 × Q(N0 − N) × fC`  (Eq. 23.7)

where **N₀** and **N** are the influent and effluent **total Kjeldahl nitrogen (TKN)** in mg/L, and **4.57** is the conversion factor for the oxygen needed for **complete oxidation of TKN**. Nitrification is not a free add-on — it carries its own, substantial air bill.

For a quick check, use the loading rules of thumb for **total oxygen supplied to a biological plant**:
- **2 to 4 kg O₂ per kg BOD removed** for **low loaded systems** (0.05 kg BOD/kg MLSS);
- **1.5 to 2.5 kg O₂ per kg BOD removed** for **medium loaded systems** (0.1–0.2 kg BOD/kg MLSS).

Note the pattern: the **more lightly loaded the system, the more oxygen per kilogram of BOD** it consumes — because at low loading a larger share of the air goes into endogenous respiration rather than into treating new food. Low sludge production is paid for in air.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — sludge production, oxygen requirements (Eqs. 23.6–23.7)._

---

### SEW-203 / m4: Activated sludge process control (50 min)

_Module summary:_ The conventional process, solids retention time and what it dictates, and the food-to-microorganism ratio.

_Outline:_

- The conventional process
- Solids retention time
- Food-to-microorganism ratio

#### Lesson body (658 words)

##### The conventional process
The **conventional activated sludge process** consists of an **aeration tank**, a **secondary clarifier**, a **method of returning sludge** to the aeration tank, and a **means of wasting excess sludge**. **Sludge wasting is accomplished from the recycle or mixed liquor line.**

The flow model is **plug flow with clarifier underflow recycle**. Both the **influent settled effluent and the recycled sludge enter the tank at the head end**, and are **aerated for a period of 4 to 12 hours**. During this period, **absorption, flocculation and oxidation of organic matter occur**, with mixing by diffused or mechanical aeration held constant as the mixed liquor moves down the tank.

Mixed liquor then settles in the **activated sludge clarifier/thickener**, and **sludge is returned at a rate of approximately 25 to 100% of the influent flow rate**.

Some equipment constraints worth knowing: aeration tanks are usually **reinforced concrete, open to the atmosphere**, and **rectangular** so that multiple tanks share common walls. **If total capacity exceeds about 140 m³, the volume should be divided among two or more units capable of independent operation.** For diffused air, **water depth should be 3 to 5 m** so diffusers work efficiently, with **0.3 to 0.6 m of freeboard** above the waterline.

Four control methods are in common use: **solids retention time (SRT)**, **food-to-microorganism ratio (F/M)**, **constant MLSS**, and **return activated sludge control**. The objective throughout is to **keep process parameters within a narrow range**, so that swings in efficiency from **shock loads or upsets are minimised**.

##### Solids retention time
**SRT** — also called **MCRT or sludge age** — is calculated by **dividing the total quantity of sludge in the aeration basin and clarifier by the daily sludge losses through waste activated sludge and effluent** (Eq. 23.9):

`SRT = (solids in aeration basin + solids in clarifier) ÷ (solids leaving in WAS + solids leaving in effluent)`, in days.

The system can be controlled by holding SRT constant. Both directions of error have a signature:

**SRT too high.** This means **scarce food, a low F/M ratio**. The **sludge floc can be dismantled and pin floc formed**, often accompanied by **solids loss and an increase in effluent turbidity** from the secondary clarifier.

**SRT too low.** A condition called **“young sludge”**: **light, fluffy, buoyant sludge**, also called **straggler floc**, which **settles slowly**. It is witnessed in the clarifier when **fluffy floc particles are pulled over the weirs even though the effluent may be relatively clear**, and in the aeration basin as **white billowy foam**. These conditions are **typical just after startup**.

And the constraint that governs nitrogen: **an SRT lower than five days is not sufficient to grow enough of the slowly growing autotrophic microorganisms that oxidise nitrogen. Consequently, nitrification is not possible at low SRT.** No amount of aeration substitutes for sludge age.

##### Food-to-microorganism ratio
**F/M** expresses the **organic loading** of the process, and is **a critical factor in process design and operation, especially in determining aeration basin volume**:

`F/M = Q0(S0 − Se) ÷ (XA × VA)`  (Eq. 23.10)

with **Q₀** the influent flow (m³/d), **S₀** and **S_e** the influent and effluent BOD₅ (mg/L), **X_A** the **mixed liquor volatile suspended solids (MLVSS)** in the aeration basin (mg/L), and **V_A** the basin volume (m³). Units are **kg BOD per kg MLVSS per day**.

Two conversions for when the lab data is incomplete, for **domestic effluent**:
- if **only COD is available**, **divide COD by 1.5** to approximate BOD₅;
- **multiply MLSS by 0.75** to approximate MLVSS.

**BOD/COD and MLSS/MLVSS ratios for industrial effluent can vary significantly** with the process, so do not carry these factors across to an industrial works without checking.

**F/M and MLVSS are important design criteria for sizing the aeration basin**, and together with **sludge age** they are the important **operating** criteria. Use the **Effluent Tools** tool to compute and trend them.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — activated sludge process, process equipment, process control concepts (Eqs. 23.9–23.10)._

---

### SEW-203 / m5: Settling, diagnosis & a worked example (50 min)

_Module summary:_ Sludge volume index and its trap, a fully worked process check, and reading pin floc, straggler floc and bulking.

_Outline:_

- Sludge volume index
- Worked example: a full process check
- Reading the process: pin floc, straggler floc and bulking

#### Lesson body (683 words)

##### Sludge volume index
**SVI** is defined as the **volume in millilitres occupied by one gram of activated sludge mixed liquor solids, dry weight, after settling for 30 minutes in a 1000 mL graduated cylinder**:

`SVI = Vs ÷ MLSS`  (Eq. 23.11)

where **V_s** is the volume of settled sludge after 30 minutes (mL/L) and **MLSS** is in **g/L**. The sample is taken **at the outlet of the aeration tank**.

For mixed liquor concentrations in the range **1500–3500 mg/L**:
- **SVI 80–120** — **normal, considered good settling**
- **SVI above 120** — **an indication of possible bulking in the clarifier**
- **SVI below 80** — **an indication of very compact and heavy floc**

**The trap.** The Handbook is explicit: **the SVI characteristic of good settling sludge varies with the type of industrial waste and the concentration of mixed liquor solids, and observed values at a given plant should not be compared with those reported for other plants or in the literature.** SVI is a **trend instrument for your works**, not a league table.

Alongside SVI, track **oxygen uptake rate**, **microscopic examination**, **aerator loading**, **detention time** and **mixed liquor DO level**. Oxygen uptake rate follows Eq. 23.12: `OUR = (DO0 − DO10) × 60 ÷ 10`, from a short-duration DO test in a standard 300 mL BOD bottle, taken once or twice a shift.

##### Worked example: a full process check
A works treats **Q₀ = 5000 m³/d**. Influent BOD₅ **S₀ = 250 mg/L**, effluent **S_e = 20 mg/L**. Aeration basin **V_A = 2000 m³**, **MLSS = 3000 mg/L**. The 30-minute settled volume is **300 mL/L**. Work it with the **Effluent Tools** and **Unit Converters** tools.

**Step 1 — SVI.**
`SVI = 300 mL/L ÷ 3.0 g/L = 100 mL/g` → sits in the **80–120 band: good settling**.

**Step 2 — MLVSS.**
`MLVSS ≈ 0.75 × 3000 = 2250 mg/L`

**Step 3 — F/M.**
`F/M = 5000 × (250 − 20) ÷ (2250 × 2000) = 1 150 000 ÷ 4 500 000 = 0.26 kg BOD/(kg MLVSS·d)`

**Step 4 — BOD load removed.**
`5000 m³/d × 230 g/m³ = 1 150 000 g/d = 1150 kg BOD/d`

**Step 5 — aerator loading, on an MLSS basis.**
MLSS inventory = `3.0 kg/m³ × 2000 m³ = 6000 kg`
`1150 ÷ 6000 = 0.19 kg BOD/(kg MLSS·d)` → a **medium loaded** system (0.1–0.2).

**Step 6 — oxygen demand check.**
Medium loaded rule of thumb, **1.5–2.5 kg O₂ per kg BOD removed**:
`1150 × 1.5 = 1725` to `1150 × 2.5 = 2875 kg O₂/d`

**Sanity-check:** the picture is internally consistent — an SVI of 100 (good settling), an F/M of 0.26, and an aerator loading of 0.19 that lands squarely in the medium-loaded band the oxygen rule of thumb assumes. Had the aerator loading come out at 0.05, the correct oxygen factor would have been 2–4 kg/kg, not 1.5–2.5, and the air demand estimate would have nearly doubled. **Always confirm which loading band you are in before applying the rule of thumb.**

##### Reading the process: pin floc, straggler floc and bulking
The three levers now become three diagnoses.

- **Pin floc.** SVI low, effluent turbid, solids lost over the weirs, SRT well above the recommended range and **F/M low**. The floc has been **dismantled by starvation**. Waste more sludge to bring SRT down.
- **Straggler floc (young sludge).** SVI unhelpful, effluent relatively **clear** yet **light fluffy floc rides over the weirs**, **white billowy foam** in the basin, SRT below range. **Waste less sludge** and let the population build. Expect this after startup.
- **Bulking.** **SVI above 120**, sludge blanket rising in the clarifier, poor compaction. Check **F/M**, **DO**, and the **nutrient balance** — remember that surfactants **cause foaming and decrease oxygen transfer efficiency**, sulfide **depletes oxygen and is toxic to nitrifying bacteria**, and a **nutrient-deficient industrial effluent** starves the floc-formers.

And when ammonia is passing through untreated, check the **sludge age before the aeration**: below **five days**, nitrification is simply not available to you.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — sludge volume index, dissolved oxygen uptake, process control concepts (Eqs. 23.11–23.12)._

---

### SEW-203 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** The two essential components of a biological effluent treatment system are:

- A. A screen and a grit chamber
- B. A reactor where organic matter contacts the microbial population, and a clarifier where biological solids settle  ✅ (correct)
- C. An aerator and a chlorinator
- D. A digester and a drying bed

_Explanation:_ Every biological system needs a reactor in which organic matter is brought into contact with the microbial population, and a clarifier in which biological solids settle into a sludge blanket and are separated from the clarified effluent passing to receiving waters.

**Q2.** A trickling filter and a rotating biological contactor are both examples of:

- A. Suspended growth processes
- B. Attached growth processes  ✅ (correct)
- C. Anoxic processes
- D. Chemical treatment

_Explanation:_ Activated sludge and aerated lagoons are suspended growth; trickling filters, RBCs and packed bed reactors are attached growth. Denitrification appears in both forms as an anoxic process.

**Q3.** The presence of rotifers in the mixed liquor indicates:

- A. A toxic shock load
- B. A highly efficient aerobic biological purification process  ✅ (correct)
- C. Imminent bulking
- D. Insufficient oxygen

_Explanation:_ Rotifers are aerobic, heterotrophic, multicellular organisms that effectively consume dispersed and flocculated bacteria and small organic particles. Their presence indicates a highly efficient aerobic purification process. Worms, by contrast, characterise systems with very high sludge age.

**Q4.** Most biological treatment processes operate within a pH range of:

- A. 2 to 4
- B. 5 to 9, with an optimum of 6.5 to 7.5  ✅ (correct)
- C. 9 to 12
- D. Any pH

_Explanation:_ Operation is limited to pH 5–9, optimally 6.5–7.5. pH tends to fall because nitrate and carbon dioxide are generated from BOD and nitrogen; if the effluent lacks bicarbonate alkalinity, the pH can drop out of range and caustic, lime or another alkali must be added.

**Q5.** The recommended BOD to nitrogen to phosphorus ratio for maintaining good biological conditions is:

- A. 100/5/1  ✅ (correct)
- B. 10/1/1
- C. 100/50/10
- D. 1/1/1

_Explanation:_ A ratio of BOD/N/P of 100/5/1 is recommended. For healthy growth, maintain a small excess in the final effluent — roughly 1 or 2 mg/L of nitrogen as ammonia and soluble orthophosphate on a filtered sample.

**Q6.** Which is NOT a suitable source of phosphorus for a nutrient-deficient effluent?

- A. Phosphoric acid
- B. Monosodium phosphate
- C. Polyphosphates and hexametaphosphate  ✅ (correct)
- D. Trisodium phosphate

_Explanation:_ Polyphosphates and hexametaphosphate are not a readily available source of phosphate for microorganisms and should not be used. Phosphoric acid and mono-, di- and trisodium phosphate are suitable; ammonia and urea supply nitrogen.

**Q7.** For an activated sludge process operating at an SRT of 5 to 10 days, typical sludge yield when treating domestic BOD is about:

- A. 0.05 kg dry solids per kg BOD
- B. 0.5 to 0.6 kg dry solids per kg BOD  ✅ (correct)
- C. 2 kg dry solids per kg BOD
- D. 5 kg dry solids per kg BOD

_Explanation:_ Net sludge production is mainly a function of total BOD treated and SRT. At 5–10 days SRT the yield is typically 0.5–0.6 kg dry mass per kg of domestic BOD treated, and lower with longer SRT, because endogenous respiration reduces the biomass over time.

**Q8.** When nitrification occurs, the additional oxygen demand is calculated using a conversion factor of:

- A. 1.42
- B. 0.68
- C. 4.57  ✅ (correct)
- D. 8.34

_Explanation:_ ODN = 4.57 × Q(N₀ − N) × f_C, where 4.57 is the oxygen required for complete oxidation of TKN. In the carbonaceous equation, 0.68 converts BOD₅ to BOD_L for municipal effluent, and 1.42 relates cell mass to its oxygen equivalent.

**Q9.** Why is nitrification impossible at a solids retention time below five days?

- A. The clarifier overflows
- B. There is not enough time to grow the slowly growing autotrophic microorganisms that oxidise nitrogen  ✅ (correct)
- C. The pH is too high
- D. Oxygen cannot dissolve

_Explanation:_ The autotrophs that oxidise ammonia grow slowly. An SRT below five days does not retain them long enough to build a population, so nitrification cannot occur regardless of aeration or loading.

**Q10.** A mixed liquor sample settles to 300 mL/L after 30 minutes, with an MLSS of 3000 mg/L. The sludge volume index is:

- A. 10 mL/g
- B. 100 mL/g  ✅ (correct)
- C. 900 mL/g
- D. 0.1 mL/g

_Explanation:_ SVI = Vs ÷ MLSS = 300 mL/L ÷ 3.0 g/L = 100 mL/g. For mixed liquor in the 1500–3500 mg/L range, an SVI of 80–120 is normal and indicates good settling. Sanity-check the units: mL/L divided by g/L gives mL/g.

**Q11.** An SVI consistently above 120 most likely indicates:

- A. Very compact, heavy floc
- B. Possible bulking in the clarifier  ✅ (correct)
- C. Perfect settling
- D. A failed clarifier scraper

_Explanation:_ SVI above 120 indicates possible bulking; below 80 indicates very compact and heavy floc. Note the important caveat: a good-settling SVI varies with the type of waste and mixed liquor concentration, so a plant’s own values should not be compared with those from other plants or the literature.

**Q12.** An operator finds light, fluffy, buoyant floc being pulled over the clarifier weirs, white billowy foam in the aeration basin, and a clear effluent. This is characteristic of:

- A. Young sludge — SRT below the recommended range  ✅ (correct)
- B. Pin floc from excessive SRT
- C. Nutrient deficiency
- D. Toxic shock

_Explanation:_ Operating below the recommended SRT gives “young sludge”, also called straggler floc: light, fluffy and slow-settling, with white billowy foam — typical just after startup. The opposite fault, excessive SRT, dismantles the floc into pin floc, causing solids loss and rising effluent turbidity.

---

## SEW-204 Fixed-Film & Natural Treatment Systems

| Field | Value |
|---|---|
| Course id | `c-sew-204` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | SEW-203 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Unit Converters (M ↔ N ↔ ppm); LIMS |

**Summary:** Activated sludge is not the only way to treat sewage, and on a small or remote works it is rarely the best. This course covers the alternatives: the trickling filter, which despite its name filters nothing; the rotating biological contactor, which carries the microbes through the water rather than the water over the microbes; aerated lagoons, which are activated sludge without the recycle; and stabilization ponds, where sunlight and depth do the work. It closes on the sludge these processes create — and the disintegration techniques that reduce it — with the sobering figure that excess sludge treatment can consume 40 to 60% of a works’ total cost.

**Learning outcomes:**

- Explain why a trickling filter is not a filter, and select rock or synthetic media for a given duty
- Describe how a rotating biological contactor works and calculate the media area for secondary treatment or nitrification
- Specify solids retention time, pH, oxygen and temperature conditions for an aerated lagoon
- Classify stabilization ponds by depth, oxygenation method and application
- Compare fixed-film, lagoon and pond options against land, energy and reliability constraints
- Explain the sludge reduction process and the role of sludge disintegration

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.23, Secondary Effluent Treatment: trickling filters, RBCs, aerated lagoons, stabilization ponds, sludge reduction (Table 23.10)

### SEW-204 / m1: The trickling filter (45 min)

_Module summary:_ What a trickling filter is and is not, its components, media choice, and recirculation.

_Outline:_

- Not a filter at all
- Components and the rotary distributor
- Media, depth and recirculation

#### Lesson body (531 words)

##### Not a filter at all
Start by discarding the name. **Trickling filters are not a filtering or straining process as the name implies.** The rocks in a rock filter are **25 to 102 mm in diameter — far too large to strain solids**.

What they actually do: **provide large amounts of surface area where microorganisms cling and grow in slime on the rocks as they feed on organic matter**. It is an **attached growth** process, the counterpart to the suspended growth of activated sludge.

A trickling filter is **a bed of coarse material — stones, slats or plastic — over which effluent is discharged from moving spray distributors or fixed nozzles**. Because **excess growths of microorganisms wash from the media and would cause high levels of suspended solids in the plant effluent if not removed**, a **secondary clarifier usually follows** to settle them.

Sometimes the filter is not the whole treatment at all: **trickling or high-rate filters are used as a first stage for high-BOD effluents, followed by an activated sludge system** — a roughing stage that knocks the load down before the biology proper.

##### Components and the rotary distributor
Three parts do the work:
- the **distribution system**, which applies effluent to the filter media;
- the **filter media**, which provides surface area for microorganisms to grow; and
- the **under-drain system**, which **supports the media and provides drainage of waste flow to a collection channel, while permitting air circulation up through the media to supply oxygen to the microorganisms**.

That last clause matters more than it looks. The organisms are **aerobic**, and their air arrives **from below**, drawn up through the void spaces. Blind the under-drain and you suffocate the bed.

The **rotary distributor** exists for a specific reason: **to prevent growth of flies that were common in older designs using pipe headers and nozzles**. It needs no motor — **distributors are rotated by reaction of the discharge of water through orifices on the distributor arms**.

##### Media, depth and recirculation
**Synthetic media** — **modules of corrugated plastic sheets, redwood slats and plastic rings** — have displaced rock for good reasons:
- **larger surface area for slime growth**: typically **about 90 m² per m³**, against **40 to 60 m² per m³** for 76 mm rocks;
- **greatly increased void ratios for increased airflow**;
- **about 30 times lighter than rock**, so **filters can be much taller without structural problems**.

Consequently, **rock in filters is usually not more than 3 m deep, while synthetic media depths are often 6.1 m or more**, reducing the overall space requirement. **Moulded plastic media use interlocking corrugated sheets that look like a honeycomb**, stacked so they interlock inside the filter structure.

Two operating measures round it out. When **effluent flows are too low to keep the filter wet**, the biological slime dries out and dies. **Recycle filter effluent**: recirculation **reduces odour potential and improves filter efficiency**, giving microbes **another opportunity to consume organics that escaped the first pass**. And to **improve performance or handle strong effluents**, use **two filters in series — a two-stage trickling filter system**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Trickling Filters (principles of operation, media)._

---

### SEW-204 / m2: Rotating biological contactors (40 min)

_Module summary:_ How the bio-disc works, why staging enables nitrification, and the loading rates that size it.

_Outline:_

- How an RBC works
- Staging and nitrification
- Loading rates and design

#### Lesson body (517 words)

##### How an RBC works
A **rotating biological contactor (RBC)**, also called a **bio-disc**, **uses a biological slime of microorganisms which grow on a series of thin discs mounted side-by-side on a shaft**. Like a trickling filter, it is an **attached growth** process.

The **discs are rotated slowly and are partially submerged in effluent**, and are **usually made of lightweight plastic**. **The RBC may be covered to protect the process from low temperatures and to reduce odours.**

On startup, **microbes in the effluent begin to stick to the disc surfaces and grow there until all discs are covered with a 1.6 to 3.2 mm layer of biological slime**. Then the cycle repeats endlessly: **a thin film of effluent and the organisms on the disc get oxygen from air as the disc rotates**, and **this film of effluent then mixes with the rest of the effluent, adding oxygen to the treated and partially treated effluent**. **Excess growth of microbes breaks off from the discs and flows to the clarifier** to be separated.

Rotation does three jobs at once: it **provides fresh media surface for buildup of attached microbial growth**, **brings growth into contact with effluent**, and **aerates effluent and growths in the effluent reservoir**.

The cleanest way to hold the distinction in mind: **the attached growth is like the growth in a trickling filter, except that microbes are passed through the effluent rather than effluent passing over the microbes.**

##### Staging and nitrification
**The process can achieve secondary effluent quality or better.** And **by placing several sets of discs in series, it is possible to achieve even higher degrees of treatment, including biological conversion of ammonia to nitrate — nitrification.**

The logic is the same as sludge age in activated sludge (SEW-302 covers this in depth): the slow-growing autotrophs need conditions the fast heterotrophs will not leave them. In a staged RBC, the **first stage** strips the carbonaceous BOD, and by the **later stages** the heterotrophs have run out of food — leaving surface, oxygen and time to the nitrifiers. Staging buys, in space, what sludge age buys in time.

##### Loading rates and design
**RBC system design is based on disc surface area and percent BOD and ammonia removal efficiency.**

- **Secondary treatment of municipal effluents:** common loading rates are **0.08 to 0.16 m³/(d·m²) of effective media area**.
- **Nitrification:** **at temperatures above 15 °C, 90% nitrification can be obtained at loadings of 0.06 m³/(d·m²)**.

Read those two numbers together. Nitrifying demands a loading roughly **a third** of the upper secondary rate — which is to say **roughly three times the disc area** for the same flow. Nitrification is never free; on an RBC you pay for it in media, and on an activated sludge plant you pay for it in sludge age and air.

Note also the temperature qualifier: **above 15 °C**. Below it, the same caution applies as for nitrification in activated sludge (see SEW-302) — the autotrophs slow, and the covered RBC that protects the process from low temperatures earns its cover.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Rotating Biological Contactors._

---

### SEW-204 / m3: Aerated lagoons (45 min)

_Module summary:_ Activated sludge without recycle: solids retention time, BOD removal, pH, oxygen and the temperature problem.

_Outline:_

- Activated sludge without the recycle
- Solids retention time and BOD removal
- pH, oxygen and temperature

#### Lesson body (496 words)

##### Activated sludge without the recycle
**Aerated lagoons or ponds evolved from facultative stabilization ponds when surface aerators were installed to overcome odours from organically overloaded ponds.** The aerator was a fix, and the fix became a process.

In an aerated lagoon, **all solids are maintained in suspension**. They are **operated as flow-through activated sludge systems without recycle, usually followed by large settling ponds**. That single difference — **no recycle** — is what separates them from activated sludge. Add **a clarifier with sludge recycle** and **aerated lagoons become very similar to activated sludge systems with respect to operation and control**.

An aerated lagoon is **usually deeper than a facultative pond**. **Mechanical or diffused aerators provide most of the DO required and mix the lagoon contents**, and **turbulence levels should be high enough to ensure uniform DO and suspended solids concentrations throughout**. There is a neat coupling here: **the higher the rate of oxygen transfer to the system, the more intense the mixing in the pond, and subsequently the less pronounced the tendency for sedimentation.** Air is both the oxygen supply and the mixer.

The factors to consider are the familiar ones: **biological solids produced, SRT, BOD removal, pond mixing and temperature effects**.

##### Solids retention time and BOD removal
**The basis of operation for an aerated lagoon is SRT.** Typical design values:
- **3 to 6 days** for **low-strength industrial wastes**;
- **10 to 20 days** in **paper mills, refineries and petrochemical plants**, which **generally operate in the extended aeration mode**.

**High-rate aerated lagoons can generate 0.27 to 0.32 kg of suspended solids per kg of BOD₅ removed** — a lower yield than the 0.5–0.6 kg/kg of conventional activated sludge, reflecting the long retention and endogenous respiration.

Performance: **properly designed, operated and maintained, aerated lagoons can produce an effluent low in solids with an effluent BOD₅ of less than 30 mg/L.** But be honest about the solids: **effluent solids concentrations are variable, 20 to 100 mg/L, and are affected by seasonal changes.**

##### pH, oxygen and temperature
**In general, aerated lagoons operate most satisfactorily in the pH range of 7.2 to 7.8.** To achieve that, **influent waste pH should be maintained from 6.5 to 8.3**.

**Oxygen required varies from 0.7 to 1.4 times the amount of BOD₅ removed**, based on operating results from a number of industrial and domestic installations. Compute with the **Effluent Tools** tool.

**Temperature** presents two problems: **reduced biological activity and treatment efficiency**, and **formation of ice**.

**Icing effects may be minimised by increasing the depth of the lagoon or by altering the method of operation.** And a striking design lever: **reducing the area by one-half increases effluent temperature**, an action that **corresponds roughly to about a 50% increase in the rate of biological activity**. A smaller, deeper lagoon loses less heat and treats faster — the opposite of the intuition that more surface area means more treatment.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Aerated Lagoons (significant operational control parameters)._

---

### SEW-204 / m4: Stabilization ponds (40 min)

_Module summary:_ How ponds are classified, the aerobic, facultative and anaerobic types, their limits, and where they still fit.

_Outline:_

- Classifying a pond
- Aerobic, facultative and anaerobic ponds
- The limits of ponds, and where they still fit

#### Lesson body (569 words)

##### Classifying a pond
A **stabilization pond**, also called an **oxidation pond**, is **a relatively shallow body of water contained in an earthen basin of controlled shape, designed for treating effluent**.

Ponds are classified on three independent axes:
- the **type of influent** — untreated, screened, settled effluent, or activated sludge effluent;
- the **pond overflow condition** — non-existent, intermittent, or continuous; and
- the **method of oxygenation** — **photosynthesis, atmospheric surface reaeration, or mechanical aerators**.

That third axis is the interesting one. A pond can be oxygenated by **algae**, by the **wind on its surface**, or by a **machine** — and which it is determines almost everything about its behaviour.

**Stabilization ponds have been used singly or in various combinations to treat both domestic and industrial wastes.**

##### Aerobic, facultative and anaerobic ponds
By depth and oxygen regime:

- **High-rate aerobic pond** — **0.2 to 0.6 m** deep. Application: **nutrient removal, treatment of soluble organic wastes, conversion of wastes**.
- **Low-rate aerobic pond** — **0.6 to 1.5 m** deep, **designed to maintain aerobic conditions throughout the liquid depth**. Application: **treatment of soluble organic wastes and secondary effluents**.
- **Maturation or tertiary pond** — **similar to low-rate aerobic ponds but very lightly loaded**. Application: **polishing (upgrading) effluents from conventional secondary treatment processes such as trickling filter or activated sludge**.
- **Facultative (aerobic–anaerobic) pond** — **deeper than a high-rate pond**. **Photosynthesis and surface reaeration provide oxygen for aerobic stabilization in the upper layers. Lower layers are facultative. The bottom layer of solids undergoes anaerobic digestion.** Application: **treatment of screened or primary settled effluent and industrial wastes, and secondary effluent polishing**. A variant adds **small mechanical surface aerators** to supply the oxygen.
- **Anaerobic ponds** — **especially effective in bringing about the rapid stabilization of strong organic wastes**. **Usually used in series with aerobic–anaerobic ponds to provide complete treatment.**

**Aerobic–anaerobic (facultative) ponds are the most common type**, used for **domestic effluent and a wide variety of industrial wastes**. **Aerobic ponds are used primarily for treatment of soluble organic wastes and effluents from effluent treatment plants.**

The facultative pond is a whole works in one basin — aerobic at the top, anaerobic at the bottom, a digester under a photosynthetic reactor.

##### The limits of ponds, and where they still fit
**Lagoons and stabilization ponds are currently in use in older plants but are out of favour for new construction**, for three reasons:
- **odours from algae blooms**;
- **groundwater contamination concerns, because they are only clay lined**; and
- **large land area requirements**.

**In South Africa and across SADC the picture is different.** Ponds remain a standard choice for small towns and rural works, because land is available, the climate is warm, power is unreliable, and skilled operators are scarce. Icing is not a concern here. The limits still apply: ponds struggle to meet ammonia and suspended-solids limits (algae carry over), they need desludging every few years, and a new pond needs a proper liner.

There is one capability worth preserving. **Seasonal continuous nitrification may be achieved in aerated lagoon systems**, with **the degree depending on design and operating conditions and on effluent temperature**. **Generally, with higher effluent temperatures and lower loadings — increased SRT — higher degrees of nitrification can be achieved.** In a warm climate with land available, that is not a trivial offer.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Stabilization Ponds (Table 23.10), Aerated Lagoons._

---

### SEW-204 / m5: Choosing a process & reducing the sludge (45 min)

_Module summary:_ Comparing the options, the sludge reduction process, and a worked RBC and lagoon sizing example.

_Outline:_

- Comparing the options
- The sludge reduction process
- Worked example: RBC area and lagoon oxygen

#### Lesson body (753 words)

##### Comparing the options
Set the four processes against the constraints that actually decide a small works:

- **Land.** Ponds need the most by far; RBCs and deep synthetic-media trickling filters the least. Ponds’ **large land area requirements** are a stated reason they have fallen from favour.
- **Energy.** Trickling filters and ponds oxygenate by **natural draught and photosynthesis**; aerated lagoons and activated sludge buy their oxygen. An RBC pays only to turn a shaft slowly.
- **Operator skill.** A trickling filter has no MLSS, no SVI, no wasting decision. An activated sludge plant has all three. On a remote works, a process that cannot be mis-controlled is worth real money.
- **Reliability under shock.** Fixed-film biomass is attached and cannot be washed out; a suspended-growth system can lose its sludge in one hydraulic surge.
- **Effluent quality.** Activated sludge and staged RBCs reach secondary quality or better, including nitrification. Ponds polish but produce **variable solids**.
- **Sludge.** All of them produce it; the aerated lagoon’s **0.27–0.32 kg SS per kg BOD₅ removed** is lower than activated sludge’s **0.5–0.6 kg/kg**.

##### The sludge reduction process
Whatever you build, **biological effluent treatment processes always result in generation of a considerable amount of excess sludge that has to be wasted** — **in general 0.5 to 0.6 kg dry sludge per kg BOD treated**.

Here is the number that reframes the whole subject: **the expense for excess sludge treatment has been estimated at 40 to 60% of the total expense of effluent treatment.** More than a third, possibly more than half, of what a works costs to run is spent on the by-product, not the product. **Landfilling may cause secondary pollution problems**, and where **landfilling of sludge is restricted, sludge disintegration methods have an economic benefit**; where **disposal is still relatively inexpensive, they are not readily employed** because of the equipment and operating cost.

The **sludge reduction process** works by returning solubilised sludge to the biology. **Some part of the return sludge thickened in the clarifier is sent to a sludge disintegrator to solubilise it.** The **solubilised sludge, which contains soluble BOD and cell debris, is sent back to the bioreactors, where live microorganisms consume the BOD and cell debris.** The trick is in the carbon balance: **only about 60% of the carbon in disintegrated sludge is converted to new microorganisms, while about 40% turns to carbon dioxide** — so each pass through the loop **destroys** mass, and **net sludge reduction is readily achieved**.

**In principle, all kinds of chemical, mechanical and biological methods that kill microorganisms can be used for disintegration.** **Ozone is most commonly used, at a dosage of 0.02 to 0.10 g O₃ per g TSS**; **ball mill, microwave, ultrasound, electrolysis and alkaline/acid treatments** are alternatives. Biological methods include **thermophilic reactors operated at 60 to 70 °C**, where most organisms in the return sludge die and their debris grows thermophiles that die in turn on recycle — and **anoxic selectors**, on identical logic.

One limit: **about 8% of cell mass is non-biodegradable in aeration basin conditions**, so **inert material can accumulate** in the loop.

##### Worked example: RBC area and lagoon oxygen
A small municipality discharges **Q = 2000 m³/d**, influent **BOD₅ = 250 mg/L**, target effluent **25 mg/L**. Summer temperature exceeds 15 °C. Use the **Effluent Tools** and **Unit Converters** tools.

**Option A — RBC.**
- Secondary treatment only, at the upper rate **0.16 m³/(d·m²)**:
  `A = 2000 ÷ 0.16 = 12 500 m²` of media
- With **nitrification**, at **0.06 m³/(d·m²)**:
  `A = 2000 ÷ 0.06 = 33 333 m²` of media

**Sanity-check:** nitrifying needs about **2.7 times** the media. That ratio, not the absolute number, is the design insight.

**Option B — aerated lagoon.**
- BOD removed: `2000 m³/d × (250 − 25) g/m³ = 450 000 g/d = 450 kg BOD5/d`
- Oxygen required, at **0.7 to 1.4 × BOD₅ removed**:
  `450 × 0.7 = 315` to `450 × 1.4 = 630 kg O2/d`
- Suspended solids generated, at **0.27 to 0.32 kg/kg**:
  `450 × 0.27 = 122` to `450 × 0.32 = 144 kg SS/d`

**Sanity-check:** the lagoon’s oxygen factor (0.7–1.4) is **well below** the 1.5–2.5 and 2–4 kg O₂/kg BOD rules of thumb for activated sludge from SEW-203. That is not an error — a flow-through lagoon without recycle carries less biomass, so less air goes into endogenous respiration. Compare processes on their own coefficients, never by borrowing one another’s.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Sludge Reduction Process; Aerated Lagoons; Rotating Biological Contactors._

---

### SEW-204 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** A trickling filter removes BOD by:

- A. Straining solids out of the effluent
- B. Providing large surface area on which microorganisms grow in slime and feed on organic matter  ✅ (correct)
- C. Chemical precipitation
- D. Filtering through fine sand

_Explanation:_ Trickling filters are not a filtering or straining process, despite the name. The rocks are 25 to 102 mm in diameter — far too large to strain solids. They provide surface area for microorganisms to cling and grow in slime as they feed on organic matter.

**Q2.** A secondary clarifier follows a trickling filter because:

- A. The filter cannot remove BOD
- B. Excess microbial growths wash off the media and would otherwise raise effluent suspended solids  ✅ (correct)
- C. Chemicals must be added
- D. The filter produces foam

_Explanation:_ Excess growths of microorganisms wash from the media and would cause high suspended solids in the plant effluent if not removed, so flow from the filter passes through a secondary clarifier to let those solids settle.

**Q3.** The under-drain system of a trickling filter serves to:

- A. Support the media, drain flow to the collection channel, and permit air circulation up through the media to supply oxygen  ✅ (correct)
- B. Distribute effluent evenly
- C. Prevent flies
- D. Store sludge

_Explanation:_ The under-drain does three jobs at once. Its air circulation function is easily forgotten — the microorganisms in a trickling filter are aerobic, and the air rises through the bed from below.

**Q4.** Compared with 76 mm rock, synthetic trickling filter media offers:

- A. Less surface area but better drainage
- B. Larger surface area, greatly increased void ratio, and about 30 times lower weight, allowing depths of 6.1 m or more  ✅ (correct)
- C. The same surface area at higher cost
- D. Lower airflow

_Explanation:_ Synthetic media give roughly 90 m² per m³ versus 40–60 m² per m³ for rock, greatly increase void ratio for airflow, and are about 30 times lighter. Rock filters are usually no more than 3 m deep; synthetic media often reach 6.1 m or more, reducing plant footprint.

**Q5.** Recirculating trickling filter effluent:

- A. Increases odour and reduces efficiency
- B. Prevents the biological slime drying out at low flows, reduces odour potential and improves efficiency  ✅ (correct)
- C. Is only done in winter
- D. Replaces the secondary clarifier

_Explanation:_ Recirculation keeps the filter wet when effluent flows are too low, reduces odour potential, and improves efficiency by giving microbes another chance at organics that escaped the first pass. For stronger effluents, two filters in series — a two-stage system — is the alternative.

**Q6.** The essential difference between an RBC and a trickling filter is that in an RBC:

- A. There are no microorganisms
- B. The microbes are passed through the effluent, rather than the effluent passing over the microbes  ✅ (correct)
- C. Treatment is anaerobic
- D. No clarifier is needed

_Explanation:_ Both are attached growth processes, but the RBC rotates its discs so the attached growth is carried through the effluent and then up into the air. Rotation provides fresh media surface, brings growth into contact with effluent, and aerates both.

**Q7.** At temperatures above 15 °C, 90% nitrification can be obtained in an RBC at a loading of about:

- A. 0.06 m³/(d·m²)  ✅ (correct)
- B. 0.16 m³/(d·m²)
- C. 1.6 m³/(d·m²)
- D. 6.0 m³/(d·m²)

_Explanation:_ Common loading for secondary treatment of municipal effluent is 0.08 to 0.16 m³/(d·m²) of effective media area. To nitrify, the loading must be cut to about 0.06 m³/(d·m²) — roughly a third of the upper secondary rate. Placing several sets of discs in series raises the degree of treatment further.

**Q8.** An aerated lagoon differs from an activated sludge system in that it:

- A. Has no aeration
- B. Is operated as a flow-through system without sludge recycle, usually followed by large settling ponds  ✅ (correct)
- C. Uses attached growth
- D. Operates anaerobically

_Explanation:_ All solids are maintained in suspension, but aerated lagoons run as flow-through activated sludge systems without recycle. Add a clarifier with sludge recycle and they become very similar to activated sludge in operation and control.

**Q9.** For an aerated lagoon, the amount of oxygen required varies from:

- A. 0.1 to 0.3 times the BOD₅ removed
- B. 0.7 to 1.4 times the BOD₅ removed  ✅ (correct)
- C. 2 to 4 times the BOD₅ removed
- D. 10 times the BOD₅ removed

_Explanation:_ Based on results from industrial and domestic installations, the oxygen requirement is 0.7 to 1.4 times the amount of BOD₅ removed. Aerated lagoons operate most satisfactorily at pH 7.2 to 7.8, achieved by holding influent pH between 6.5 and 8.3.

**Q10.** In an aerated lagoon, halving the surface area to reduce icing:

- A. Has no effect on biology
- B. Increases effluent temperature, corresponding roughly to a 50% increase in the rate of biological activity  ✅ (correct)
- C. Halves the biological activity
- D. Prevents all treatment

_Explanation:_ The two most important temperature effects are reduced biological activity and treatment efficiency, and formation of ice. Icing is minimised by increasing lagoon depth or altering operation; reducing area by one-half increases effluent temperature and corresponds to roughly a 50% increase in biological activity rate.

**Q11.** A facultative stabilization pond is characterised by:

- A. Aerobic conditions throughout the full liquid depth
- B. Aerobic stabilization in the upper layers from photosynthesis and surface reaeration, facultative lower layers, and anaerobic digestion of the bottom solids  ✅ (correct)
- C. Complete anaerobic conditions
- D. Mechanical aeration only

_Explanation:_ The facultative (aerobic–anaerobic) pond is the most common type. It is deeper than a high-rate pond; photosynthesis and surface reaeration oxygenate the upper layers, the lower layers are facultative, and the bottom layer of solids undergoes anaerobic digestion.

**Q12.** The expense of treating excess sludge has been estimated at what share of the total cost of effluent treatment?

- A. 5 to 10%
- B. 15 to 20%
- C. 40 to 60%  ✅ (correct)
- D. Over 90%

_Explanation:_ Biological treatment always generates considerable excess sludge — generally 0.5 to 0.6 kg dry sludge per kg BOD treated — and its treatment is estimated at 40 to 60% of the total expense of effluent treatment. That figure is why sludge disintegration processes exist.

---

## SEW-301 Plant Optimisation & Compliance

| Field | Value |
|---|---|
| Course id | `c-sew-301` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | SEW-202 |
| Linked app tools | Service Report; Effluent Tools (BOD / F:M / SRT / Jar Test) |

**Summary:** Green-Drop, energy optimisation, instrumentation control loops, and digital tools to get the most from an existing works.

**Learning outcomes:**

- Read a Green-Drop report
- Optimise blower control to cut aeration energy by 10–25 %
- Set up a real-time dashboard from existing instruments
- Lead a plant-wide audit

**Sources cited:**

- DWS Green Drop reports
- Hadron Service Report tool

### SEW-301 / m1: Green-Drop framework (45 min)

_Module summary:_ The audit dimensions and how to score well in each.

_Outline:_

- The five key performance areas
- Score bands
- Works classes and process controller classes
- Recovery roadmap

#### Lesson body (492 words)

##### What Green Drop measures

Green Drop is the DWS incentive-based audit of wastewater systems: the sewer network, the pump stations, and the treatment works. Each system scores from 0 to 100 % across five key performance areas. The 2022 audit used these:

###### A. Capacity management
- Design capacity against the flow and load that the works receives
- Registered process controllers and supervisors of the right class on every shift
- Access to engineering, scientific, and maintenance skills

###### B. Environmental management
- A wastewater risk abatement plan (W₂RAP) that is in use, not on a shelf
- Operational and compliance monitoring programmes
- Credible laboratory results

###### C. Financial management
- An operations and maintenance budget, and proof that it is spent on the works
- Known energy and asset costs

###### D. Technical management
- A recent process audit and a sewer condition assessment
- An asset register and maintenance records
- Evidence that findings are acted on

###### E. Effluent and sludge compliance
- Effluent results against the works' authorisation over 12 months
- Sludge classified and managed under the sludge guidelines

Effluent and sludge compliance carries the most weight. The detailed criteria change between audit cycles, so read the requirements for the current cycle.

##### The Green Drop scorecard

Score bands:
- ≥ 90 % = Green Drop certification
- 80 to < 90 % = excellent
- 50 to < 80 % = good to average
- 31 to < 50 % = poor
- < 31 % = critical state

The 2022 report found 334 of 850 municipal systems (39 %) in a critical state, up from 29 % in 2013. Only 22 municipal systems earned Green Drop certification. Check the latest Green Drop report for the current figures and for your own system's score.

##### Works classes and process controller classes

Regulation 3630 of 30 June 2023 replaced the older classification rules:
- Each **works** is classified from Class A (the largest and most complex) to Class E
- Each **process controller** is classified from Class 0 (trainee) to Class VI
- The class of the works sets the minimum class of process controller and of supervisor on each shift
- Class V and Class VI process controllers must register with WISA as professional process controllers. The compliance date was 30 June 2025

##### Recovery roadmap

A failing plant doesn't fix itself. The roadmap:

1. **Process controller competency** — staff every shift at the class that Regulation 3630 requires for your works, and register the staff
2. **Sampling discipline** — fix the lab pipeline first; you can't manage what you can't measure
3. **Maintenance backlog** — focus on aeration system (50 % of energy), filter under-drains, dewatering
4. **Capital upgrade** — only after operations are sound; otherwise upgrade is wasted

_Source: DWS Green Drop National Report 2022; Regulation 3630 of 30 June 2023 (compulsory national standards for process controllers and water services works)._

---

### SEW-301 / m2: Aeration energy (45 min)

_Module summary:_ Aeration is 50 % of plant energy. DO control and blower turn-down typically cut it by 10–25 %.

_Outline:_

- Most-open valve (MOV) control
- Ammonia-based aeration control
- Turbo-blowers vs lobe blowers

#### Lesson body (294 words)

##### Where the energy goes

A typical 50 ML/d plant uses 0.5–1.0 kWh/m³ treated. Of that:

| Process | Share of energy |
|---|---|
| Aeration blowers | 40–55 % |
| Pumping (RAS/WAS, plant feed) | 15–20 % |
| Sludge handling | 15–20 % |
| Mixing, scraping, lighting | 10–15 % |

So aeration is _the_ energy-saving target. Cutting it 30 % cuts plant power bill 15 %.

##### Most-Open-Valve (MOV) control

The blower output should track the most-demanded zone. MOV strategy:

1. Identify the air valve that's most open across all aeration zones
2. Adjust blower output (variable-speed drive or inlet guide vane) so that valve sits at 90–95 % open
3. All other valves throttle as needed

Result: blower never delivers more pressure than the leakiest zone needs. Saves 10–25 % vs constant-pressure strategy.

##### Ammonia-based control

Even smarter: install a NH₃ analyser on aeration outlet. Set blower output so effluent NH₃ stays at target (e.g. 1 mg/L). Saves further 10–15 % because nitrification only happens when needed, not 24 h continuous.

##### Turbo vs lobe blowers

- **Lobe blowers** (Roots-type): cheap, robust, fixed-speed without VSD, efficiency ≈ 50 %. Fine for small works.
- **Multi-stage centrifugal**: efficiency ≈ 65 % at design point, drops sharply off-design.
- **Turbo (high-speed magnetic-bearing)** — newer, 75–80 % efficient, wide turn-down 30–100 %, minimal maintenance. 30–40 % more capital, often pays back in 2–3 years on energy alone.

##### Diffuser maintenance

Old / fouled diffusers reduce SOTE from 30 % to 15 %. Half the oxygen, double the air. Symptom: blower output rising over months at constant load. Fix: bring tank empty for diffuser inspection / replacement every 5–8 years.

_Source: EPRI Wastewater Energy Performance database; Eskom-funded WRC studies on aeration energy._

---

### SEW-301 / m3: Digital tools & dashboards (40 min)

_Module summary:_ How to wire the existing plant SCADA into a phone dashboard your manager actually checks.

_Outline:_

- On-line BOD/COD surrogates (UV-254)
- Soft sensors for MLSS
- Daily Service Report routine

#### Lesson body (278 words)

##### What's already on the plant

Most plants have more instrumentation than they realise:

- Plant inlet flow (mag flow meter)
- DO probes in aeration
- Sludge depth in clarifier
- pH at clarifier outlet
- Effluent flow
- Sometimes: NH₃, NO₃, TSS, conductivity

These feed into a PLC / SCADA, but the data often dies there — SCADA shows live trends but nobody looks at yesterday's behaviour.

##### Soft sensors

Where there's no direct sensor, _calculated_ values fill in:

- **MLSS** from clarifier sludge depth + RAS rate
- **F:M** from inlet flow + influent COD + MLVSS (manual sample)
- **OUR** (oxygen uptake rate) from blower output + DO setpoint + flow
- **SRT** from MLSS × tank volume / WAS pump record

UV-254 absorbance is a great _surrogate_ for COD — instant reading, much cheaper to instrument than continuous COD.

##### Daily Service Report

The Hadron Service Report tool turns a plant tour into a structured daily record. Per shift, capture:

- Influent flow + composite COD/BOD/TSS
- Aeration MLSS / DO / pH
- Clarifier sludge depth / RAS rate / WAS rate
- Effluent flow + pH + ammonia / NO₃ / TSS
- Photos of mixed liquor, foam, scum

After 30 days you have a trend dataset. After 90 days you can spot drift before it becomes a non-conformance.

##### Phone dashboards

The PLC can push key KPIs to a manager dashboard via MQTT or HTTPS. Manager checks 10 numbers each morning before leaving for the office. Doesn't replace plant visits — but flags the plant that needs a visit.

_Source: WRC TT (digital tools for WWTW); Hadron Service Report module._

---

### SEW-301 / m4: Audit walk-through (30 min)

_Module summary:_ A repeatable plant audit you can run in one afternoon.

_Outline:_

- Mass balances on flow / load
- Sample integrity check
- Maintenance & calibration register review

#### Lesson body (273 words)

##### A repeatable plant audit

Every 6–12 months, an audit walk that takes one afternoon:

###### Step 1: Mass balances on flow

Compare influent meter to effluent meter. Difference > 10 % = leak (concrete crack, infiltration), unmetered bypass, or meter calibration error. Reconcile.

###### Step 2: Mass balance on load

  Influent COD load (kg/d) = Q × COD = effluent COD load + COD in the wasted sludge (1.42 × kg VSS) + COD oxidised (the oxygen consumed, less the oxygen used for nitrification) + COD converted to methane in any digester

If load doesn't balance, your sampling regime has a hole.

###### Step 3: Sample integrity

Walk the sampling round. Are samplers calibrated? Are they pulling from a representative point? Are bottles pre-cleaned? Is the LIMS booking-in procedure followed?

###### Step 4: Maintenance + calibration register

Open the file. When was the DO probe last calibrated (should be quarterly)? When was the magflow meter last verified (annual)? When were aeration diffusers last inspected (5 yr)? Anything overdue is a finding.

###### Step 5: Operator competency review

Talk to each shift operator for 15 min. Can they explain F:M, SRT, alkalinity, why the clarifier is short-circuiting? If not, training plan. Class certification on file?

###### Step 6: Risk register

Open the wastewater risk abatement plan (W₂RAP) and its risk register. When was it last reviewed? Are corrective actions for past NCs closed? Are they re-assessed on current data?

##### The audit report

Three pages — findings, recommendations, scoring. Distribute to plant manager, asset manager and regulator-facing official. Re-audit in 6 months.

_Source: DWS Green Drop audit framework; WISA Plant Operations Auditor course._

---

## SEW-302 Nutrient Removal: Nitrification, Denitrification & Biological Phosphorus

| Field | Value |
|---|---|
| Course id | `c-sew-302` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | SEW-203 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); LIMS; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Acid / Alkali Neutralisation |

**Summary:** Removing BOD is the easy part. Nitrogen and phosphorus are what actually kill a receiving water, and removing them means running the same tank under three different oxygen regimes and asking three different populations of organism to cooperate. This Advanced course teaches nitrogen removal end to end — the autotrophs that oxidise ammonia, why they wash out below five days sludge age, why they stall in cold weather, and the carbon and alkalinity arithmetic of denitrification. It then covers biological phosphorus removal, where organisms cycled between anaerobic and aerobic conditions take up more phosphorus than they need, and closes with chemical phosphorus removal and the alkalinity and sludge penalties it carries.

**Learning outcomes:**

- Explain why phosphorus and ammonia nitrogen are prioritised in receiving-water protection
- Write the nitrification and denitrification pathways and identify the organisms responsible
- Diagnose nitrification failure from sludge age, temperature and inhibitory constituents
- Calculate the BOD to TKN ratio required for complete denitrification and specify a supplemental carbon source
- Explain biological phosphorus removal through cyclic DO conditions, PAO and luxury uptake
- Select between biological and chemical phosphorus removal, accounting for the alkalinity and sludge penalties

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.23, Secondary Effluent Treatment: Nutrient Removal in Activated Sludge (Eqs. 23.14–23.17)

### SEW-302 / m1: Why nutrients matter (40 min)

_Module summary:_ Phosphorus and eutrophication, why ammonia outranks nitrate, and what the biomass removes without help.

_Outline:_

- Phosphorus, nitrogen and eutrophication
- Why ammonia outranks nitrate
- What the biomass removes anyway

#### Lesson body (380 words)

##### Phosphorus, nitrogen and eutrophication
In water environments such as **rivers, lakes and oceans, the most stringent nutrient for algal growth is phosphorus**. The conclusion follows directly: **controlling phosphorus in the water environment is the single most effective means to maintain clean water and prevent eutrophication** — that is, algal growth.

**Nitrogen is the next most stringent nutrient**, though with an important caveat: **some algae can fix gaseous nitrogen from the air**. Deny an algal bloom phosphorus and it starves; deny it nitrogen and some species simply take theirs from the atmosphere. That asymmetry is why phosphorus control comes first.

##### Why ammonia outranks nitrate
Nitrogen exists in many oxidation states, but they are not equally dangerous.

**Ammonia nitrogen is the most readily utilised form for most organisms that contaminate water.** Worse, **ammonia nitrogen consumes dissolved oxygen and may suffocate fish and higher life forms when it is biologically oxidised** in the receiving water — the nitrification you failed to do at the works simply happens in the river instead, at the fish’s expense.

Both matter, but **controlling ammonia nitrogen is given higher priority than controlling nitrate nitrogen**. Nitrate, once formed, is **less harmful to the water environment**.

##### What the biomass removes anyway
Some nutrient removal happens whether you plan it or not. **Microorganisms treating effluent contain 1.7% phosphorus and 8.7% nitrogen.** So **some part of the phosphorus and nitrogen is converted to biomass and eventually removed through sludge wastage** — every kilogram of waste activated sludge carries nutrients out of the plant.

Beyond that, **if SRT and other conditions are properly managed, the majority of ammonia and organic nitrogen can be oxidised to nitrate**, which is less harmful. That is nitrification, and it is achievable in any conventional activated sludge plant with sufficient sludge age.

To go further — to convert nitrate to nitrogen gas, and to strip phosphorus below what cell synthesis takes — **phosphorus and nitrogen removal can be further enhanced biologically using cyclic DO conditions**. That single phrase, *cyclic DO conditions*, is the foundation of everything in this course. You do not add a new chemical. You **vary the oxygen in time and space**, and let the organisms sort themselves out.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nutrient Removal in Activated Sludge._

---

### SEW-302 / m2: Nitrification (50 min)

_Module summary:_ The nitrogen pathway, the autotrophs and their reactions, and the two conditions that make nitrification fail.

_Outline:_

- The nitrogen pathway
- The autotrophs and their reactions
- Why nitrification fails: sludge age and temperature

#### Lesson body (414 words)

##### The nitrogen pathway
Nitrogen removal is a relay, not a single reaction:

`NH4+ --O2--> NO2- --O2--> NO3- --BOD--> N2 (gas)`  (Eq. 23.14)

Read it as three distinct requirements. The first two arrows need **oxygen**. The third arrow needs **BOD, and no free oxygen**. A plant that supplies only aeration can complete the first two steps and will discharge nitrate. A plant that wants nitrogen **gone** must build an environment where the third arrow can happen — an **anoxic zone**.

##### The autotrophs and their reactions
**Nitrification occurs by autotrophs in aerobic conditions with consumption of DO.** **All biological processes having oxygen-rich stages and long sludge age can oxidise ammonia nitrogen to nitrate.** Two genera do the work in sequence:

`2NH4+ + 3O2 --Nitrosomonas--> 2NO2- + 2H2O + 4H+`  (Eq. 23.15)
`2NO2- + O2 --Nitrobacter--> 2NO3-`  (Eq. 23.16)

Look at what Eq. 23.15 produces besides nitrite: **4H⁺**. Nitrification is an **acid-generating** reaction, and that acid is the subject of the next module.

Note also that these are **autotrophs** — they build their cells from inorganic carbon, not from the BOD in the sewage. They are not competing with the heterotrophs for food. They are competing for **oxygen and time**.

##### Why nitrification fails: sludge age and temperature
Two failures dominate, and neither is fixed by adding air.

**Sludge age.** The autotrophs grow **slowly**. **Below five days SRT, autotrophs rarely build up to a sufficient level, due to washout** — they are removed from the system faster than they reproduce. This is the same constraint met in SEW-203, seen now from the biology: **nitrification is not possible at low SRT**, and no amount of dissolved oxygen substitutes for sludge age.

**Temperature.** **Autotrophs are more sensitive to temperature** than the heterotrophs around them. **Nitrification can be severely affected below 10 °C (50 °F)** — which in a South African winter is a live risk on an exposed works. The exception: **where MLSS is very high, such as in membrane bioreactor (MBR) processes running around 10 g/L**, the sheer mass of retained autotrophs can carry nitrification through the cold.

A third failure comes from the influent itself. Recall from SEW-203 that **high levels of unionised ammonia inhibit nitrification**, and that **sulfide is toxic for nitrification bacteria**. When ammonia passes through a plant with adequate SRT, temperature and DO, look for an inhibitor before you look for a design fault. Trend the results in **LIMS**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nitrogen Removal (Eqs. 23.14–23.16)._

---

### SEW-302 / m3: Denitrification (50 min)

_Module summary:_ Anoxic respiration on combined oxygen, the carbon requirement, and the alkalinity that denitrification returns.

_Outline:_

- Anoxic respiration
- The carbon requirement
- Alkalinity: what nitrification takes and denitrification returns

#### Lesson body (560 words)

##### Anoxic respiration
**Denitrification occurs in the absence of free oxygen** — the **anoxic** condition. The insight is that oxygen does not have to arrive as O₂. **Most heterotrophs can respire with consumption of combined oxygen in the form of nitrate, nitrite, hypochlorite and so on.**

`2NO3- + 2H+ → N2 (gas) ↑ + H2O + 2.5 O2`  (Eq. 23.17)

The `2.5 O2` in Eq. 23.17 is not released as gas. It is the oxygen equivalent of the nitrate, which the bacteria use to oxidise BOD. This is why denitrification lowers the aeration demand.

The nitrogen leaves the plant as **gas**, up through the surface of the basin. Nothing is wasted to sludge, nothing is precipitated, nothing needs disposal. It is the cheapest removal in the whole works — provided two conditions are met.

**Condition one: no free oxygen.** If dissolved oxygen is present, the heterotrophs will use it in preference and ignore the nitrate. An anoxic zone that is accidentally aerated does nothing.

**Condition two: carbon.** Which brings us to the ratio.

##### The carbon requirement
**Since the combined oxygen in nitrate is utilised during BOD oxidation by heterotrophs, a certain amount of BOD is necessary to reduce nitrate.** The organisms are eating BOD and breathing nitrate; take away the food and the breathing stops.

**Theoretically, the BOD/TKN ratio should be at least 3.4:1 to denitrify all nitrogen.** If the ratio is **lower than 3.4:1**, **nitrogen removal is limited to some extent depending on the BOD deficiency**. In those cases, **a source of carbon such as methanol is added to the denitrification basin**.

This is why municipal sewage denitrifies readily and many industrial effluents do not. Domestic sewage arrives carbon-rich. A nitrogen-bearing industrial stream may arrive with plenty of TKN and almost no biodegradable carbon — and must then **buy** its carbon, by the tanker.

Sequence matters too: put the anoxic zone **where the carbon is**, at the head of the process, and recycle nitrate back to it. Put it at the end, after the heterotrophs have consumed all the BOD, and you must dose methanol to do the same job.

##### Alkalinity: what nitrification takes and denitrification returns
Recall Eq. 23.15 produced **4H⁺**. In practice, **pH in the aeration basin often decreases below the optimum range (6.5–7.5), mainly due to formation of nitrates during oxidation of TKN** (ammonia nitrogen plus organic nitrogen) contained in the influent.

**From Eq. 23.15, nitrifying 1 mg of ammonia nitrogen consumes 7.14 mg of alkalinity as CaCO₃. Denitrifying 1 mg of nitrate nitrogen returns 3.57 mg, so the net loss with full denitrification is about 3.6 mg.**

_A caution on this figure: the source for this course gives 3.6 mg, which is the net figure when the nitrate is denitrified. Before sizing an alkali dose, verify against your own plant’s alkalinity balance across the aeration basin rather than relying on a textbook coefficient alone._

The elegant part: **when denitrification is performed, net acid formation by nitrification can be reduced, and pH can be maintained more easily.** Denitrification hands back a share of the alkalinity that nitrification consumed. A plant that nitrifies but does not denitrify pays twice — once in nitrate discharged, and once in the caustic or lime it must buy to hold pH in range.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nitrogen Removal (Eq. 23.17, BOD/TKN ratio, alkalinity)._

---

### SEW-302 / m4: Biological phosphorus removal (50 min)

_Module summary:_ The cyclic DO strategy, the polyphosphate accumulating organisms, PHB and luxury uptake.

_Outline:_

- The cyclic DO strategy
- PAO, PHB and luxury uptake
- What biological phosphorus removal demands of the plant

#### Lesson body (492 words)

##### The cyclic DO strategy
Biological phosphorus removal rests on a piece of ecological engineering. **If sludge containing many kinds of different microorganisms is circulated periodically between low anaerobic and high DO conditions, some species that can adapt well in this cyclic DO condition will have an advantage over other microorganisms.**

You are not dosing anything. You are **changing the rules of the environment** so that the organism you want wins.

**Most heterotrophic microorganisms can make energy only under an oxygen-rich environment.** But **some microorganisms — polyphosphate accumulating organisms (PAO) — can make energy without oxygen, by hydrolysing the polyphosphate accumulated in the cell.** They carry their own energy reserve, in the form of stored phosphorus.

Cycle the sludge, and the PAO thrive where the others merely survive. **During anaerobic conditions, PAO have a clear advantage in survival over other microorganisms.**

##### PAO, PHB and luxury uptake
Follow one PAO cell around the loop.

**In the DO-rich (aerobic) zone**, the PAO **accumulate excess phosphorus to prepare for the DO-scarce conditions** ahead. They take up **more phosphorus than they need for growth**. This is **“luxury uptake”** — the mechanism the whole process exploits. **Under aerobic conditions, more phosphorus is accumulated by PAO to prepare for anaerobic conditions.**

**In the DO-scarce (anaerobic) zone**, the PAO **absorb fatty acids from the liquid phase and store them in the form of polyhydroxybutyrate (PHB)**, paying for that uptake by hydrolysing their stored polyphosphate — which releases phosphorus back to the water. The stored **PHB is then used to produce new PAO during the DO-rich conditions**.

So phosphorus is **released** in the anaerobic zone and **taken up in excess** in the aerobic zone. Net removal happens not in the water but in the **sludge**: PAO leave the plant as waste activated sludge, carrying far more phosphorus per cell than an ordinary heterotroph would.

The corollary catches people out: **biological phosphorus removal only removes phosphorus when you waste sludge.** Hold the sludge, and the phosphorus you so carefully packed into it is released straight back when the cells go anaerobic in the clarifier blanket or the thickener.

##### What biological phosphorus removal demands of the plant
Three demands follow directly from the mechanism:

- **A genuine anaerobic zone** — not merely anoxic. Nitrate arriving in the anaerobic zone lets heterotrophs respire and consume the fatty acids the PAO need, undermining their advantage.
- **Volatile fatty acids** in the influent for the PAO to store as PHB. Septic, fermented sewage is friendlier to bio-P than fresh, well-aerated sewage.
- **Sludge wasting discipline**, and prompt handling of the wasted sludge, so the phosphorus leaves the plant rather than being released back into a sidestream.

Where those can be met, phosphorus is removed with **no chemical, no extra sludge beyond the biomass itself, and no alkalinity penalty** — which is exactly what the chemical route cannot claim.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Phosphorous Removal (PAO, PHB, luxury uptake)._

---

### SEW-302 / m5: Chemical phosphorus removal & worked example (50 min)

_Module summary:_ Metal salt precipitation, its alkalinity and sludge penalties, and a worked carbon and alkalinity check.

_Outline:_

- Metal salt precipitation
- The alkalinity and sludge penalties
- Worked example: carbon and alkalinity check

#### Lesson body (691 words)

##### Metal salt precipitation
**Phosphorus can also be removed chemically.** **Addition of chemicals to the secondary clarifier for phosphate precipitation is commonly practised.** A **mineral salt addition involving Fe³⁺ or Al³⁺ combines with the soluble orthophosphate available and precipitates as insoluble metal phosphates.**

It is reliable, fast-acting and indifferent to the state of the biology — which is precisely why it is popular, and why it is over-used. Note also that **the solubility of the metal salts used in phosphorus precipitation is strongly pH dependent**, so dose control and pH control are the same problem.

Dosages for chemical phosphorus removal, and the reactions of the various agents, depend on the wastewater, so set them by jar test. As a starting point, a molar ratio of 1.5 to 2.5 metal to phosphorus is typical. Use the **Dosage Calculator** tool to compute product feed from the chosen dose.

##### The alkalinity and sludge penalties
Chemical phosphorus removal is not free, and both penalties land on the biology.

**The alkalinity penalty.** **Adding acid salts of these metals neutralises the alkalinity of the waste and drops pH.** And **reduction in alkalinity sometimes inhibits biological treatment in the activated sludge process.** You are already fighting for alkalinity because nitrification consumes it; ferric or alum dosing takes more of the same reserve. A plant that nitrifies, does not denitrify, **and** dose ferric for phosphorus can find its aeration basin drifting out of the 6.5–7.5 optimum with no obvious single cause.

**The sludge penalty.** **Formation of a substantial amount of insoluble iron or aluminium hydroxide can increase sludge handling and dewatering costs significantly.** The hydroxide is inert bulk — you pay to thicken it, dewater it and haul it.

**The mitigation.** **Where chemical phosphorus removal is intended to take place in activated sludge, tests should be run to see if sodium aluminate can be substituted for the acid metal salts of iron or aluminium.** Sodium aluminate is the alkaline aluminium coagulant — it delivers Al³⁺ without the acid load, sparing the alkalinity the biology needs. **Run the test; do not assume.**

##### Worked example: carbon and alkalinity check
A works receives **BOD 250 mg/L** and **TKN 45 mg/L**, with influent alkalinity **200 mg/L as CaCO₃**. It nitrifies. Should it denitrify, and can it? Use the **Effluent Tools** and **Unit Converters** tools.

**Step 1 — carbon check.**
`BOD ÷ TKN = 250 ÷ 45 = 5.6`
This is comfortably **above the 3.4:1 minimum**, so the effluent carries enough carbon to denitrify all its nitrogen. **No methanol required.**

**Step 2 — alkalinity consumed if the nitrate is NOT denitrified.**
`45 mg/L N × 7.14 mg CaCO3 per mg N = 321 mg/L as CaCO3`
The demand is more than the 200 mg/L available. Without denitrification the plant must add at least `321 − 200 = 121 mg/L` of alkalinity, plus a residual of about 50 mg/L, or nitrification stalls as the pH falls.

**Step 3 — alkalinity remaining with full denitrification.**
`45 mg/L N × 3.57 mg CaCO3 per mg N = 161 mg/L returned`
`200 − 321 + 161 = 40 mg/L as CaCO3`

**Sanity-check and conclusion.** With denitrification, about **40 mg/L** of alkalinity survives — a thin buffer, so the aeration basin pH is still under pressure and the plant should keep lime or caustic available. Without denitrification the plant cannot nitrify fully unless it buys the whole 121 mg/L shortfall as alkali.

Now contrast the industrial case: **BOD 100 mg/L, TKN 40 mg/L**.
`100 ÷ 40 = 2.5` — **below 3.4:1**, so nitrogen removal is **limited in proportion to the BOD deficiency**, and **a carbon source such as methanol must be added to the denitrification basin**.

The lesson binds the course together. **Denitrification is not merely a nitrogen polish — it is the alkalinity strategy.** By reducing the net acid formed by nitrification, it holds pH in range, protects the biology, and reduces the alkali bill. Where the carbon is there, take it. Where it is not, decide honestly whether methanol is cheaper than caustic plus a nitrate consent breach.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Phosphorous Removal (chemical), Nitrogen Removal (BOD/TKN ratio, alkalinity)._

---

### SEW-302 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** In rivers, lakes and oceans, which nutrient is the most stringent limit on algal growth?

- A. Nitrogen
- B. Phosphorus  ✅ (correct)
- C. Carbon
- D. Potassium

_Explanation:_ Phosphorus is the most stringent nutrient for algal growth, so controlling phosphorus is the single most effective means to maintain clean water and prevent eutrophication. Nitrogen is next, though some algae can fix gaseous nitrogen from the air.

**Q2.** Why is controlling ammonia nitrogen given higher priority than controlling nitrate nitrogen?

- A. Ammonia is the most readily utilised form for organisms that contaminate water, and it consumes dissolved oxygen when biologically oxidised  ✅ (correct)
- B. Nitrate is harmless
- C. Ammonia is easier to measure
- D. Nitrate cannot be removed

_Explanation:_ Ammonia nitrogen is the most readily utilised nitrogen form for most organisms contaminating water, and when biologically oxidised it consumes dissolved oxygen and may suffocate fish and higher life forms. Nitrate is comparatively less harmful.

**Q3.** Microorganisms treating effluent contain approximately:

- A. 8.7% phosphorus and 1.7% nitrogen
- B. 1.7% phosphorus and 8.7% nitrogen  ✅ (correct)
- C. 50% phosphorus and 50% nitrogen
- D. No phosphorus or nitrogen

_Explanation:_ The biomass contains about 1.7% phosphorus and 8.7% nitrogen, so some nitrogen and phosphorus is converted to cells and removed through sludge wastage — before any dedicated nutrient removal step is applied.

**Q4.** Nitrification is carried out by:

- A. Heterotrophs under anoxic conditions
- B. Autotrophs under aerobic conditions, consuming dissolved oxygen  ✅ (correct)
- C. Protozoa
- D. Polyphosphate accumulating organisms

_Explanation:_ Nitrification occurs by autotrophs in aerobic conditions with consumption of DO. Nitrosomonas oxidises ammonium to nitrite, and Nitrobacter oxidises nitrite to nitrate. Any biological process with oxygen-rich stages and long sludge age can achieve it.

**Q5.** Below a solids retention time of five days, nitrification fails because:

- A. Autotrophs rarely build up to a sufficient level due to washout  ✅ (correct)
- B. The pH is too high
- C. There is too much oxygen
- D. Heterotrophs die

_Explanation:_ The autotrophs grow slowly, so below five days SRT they are washed out of the system faster than they reproduce and never reach a sufficient population. Sludge age, not aeration, is the governing variable.

**Q6.** Nitrification can be severely affected below which temperature?

- A. 25 °C
- B. 20 °C
- C. 10 °C  ✅ (correct)
- D. 0 °C

_Explanation:_ Autotrophs are more sensitive to temperature than heterotrophs, and nitrification can be severely affected below 10 °C (50 °F) — except where MLSS is very high, such as in membrane bioreactor processes running around 10 g/L.

**Q7.** Denitrification occurs when heterotrophs:

- A. Consume free dissolved oxygen
- B. Respire using the combined oxygen in nitrate, under anoxic conditions, converting it to nitrogen gas  ✅ (correct)
- C. Accumulate polyphosphate
- D. Oxidise ammonia to nitrite

_Explanation:_ In the absence of free oxygen, most heterotrophs can respire by consuming combined oxygen in the form of nitrate or nitrite, releasing nitrogen gas. Because they use nitrate as the oxygen source while oxidising BOD, denitrification requires a carbon supply.

**Q8.** Theoretically, what minimum BOD to TKN ratio is required to denitrify all the nitrogen?

- A. 1.0:1
- B. 3.4:1  ✅ (correct)
- C. 7.1:1
- D. 10:1

_Explanation:_ A BOD/TKN ratio of at least 3.4:1 is needed to denitrify all nitrogen, because BOD is the electron donor consumed while nitrate supplies the oxygen. Below that ratio, nitrogen removal is limited in proportion to the BOD deficiency.

**Q9.** An industrial effluent has BOD 100 mg/L and TKN 40 mg/L. To achieve complete denitrification the operator should:

- A. Do nothing — the ratio is adequate
- B. Reduce the sludge age
- C. Add a carbon source such as methanol to the denitrification basin  ✅ (correct)
- D. Increase aeration

_Explanation:_ BOD/TKN = 100 ÷ 40 = 2.5, which is below the 3.4:1 minimum, so the effluent is carbon deficient. A carbon source such as methanol is added to the denitrification basin. Sanity-check: adding aeration would supply free oxygen and stop denitrification entirely.

**Q10.** In the activated sludge process, pH in the aeration basin often falls below the optimum range mainly because:

- A. Denitrification consumes alkalinity
- B. Nitrates form during oxidation of TKN, consuming alkalinity  ✅ (correct)
- C. Phosphorus is removed
- D. Oxygen dissolves as carbonic acid

_Explanation:_ Nitrate formation during oxidation of TKN generates acid and consumes alkalinity. Where denitrification is also performed, the net acid formation by nitrification is reduced and pH is maintained more easily — one of the strongest arguments for pairing the two.

**Q11.** Polyphosphate accumulating organisms (PAO) gain their advantage because they:

- A. Can make energy without oxygen by hydrolysing polyphosphate stored in the cell  ✅ (correct)
- B. Grow faster than all other bacteria
- C. Do not need phosphorus
- D. Only survive in aerobic conditions

_Explanation:_ Most heterotrophs make energy only in an oxygen-rich environment, but PAO can generate energy anaerobically by hydrolysing accumulated intracellular polyphosphate. Cycling the sludge between anaerobic and DO-rich conditions therefore selects for them.

**Q12.** A drawback of removing phosphorus chemically with acid salts of iron or aluminium is that:

- A. It removes too much phosphorus
- B. It neutralises the alkalinity of the waste and drops pH, which can inhibit the biological process  ✅ (correct)
- C. It cannot be done in a clarifier
- D. It produces no sludge

_Explanation:_ Acid metal salts neutralise alkalinity and drop pH, and the reduction in alkalinity sometimes inhibits biological treatment in the activated sludge process. Substantial insoluble iron or aluminium hydroxide also increases sludge handling and dewatering costs. Testing whether sodium aluminate can substitute is worthwhile.

---

## SEW-303 Anaerobic Systems, Digestion & Membrane Bioreactors

| Field | Value |
|---|---|
| Course id | `c-sew-303` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | SEW-302 |
| Linked app tools | Effluent Tools (BOD / F:M / SRT / Jar Test); Unit Converters (M ↔ N ↔ ppm); LIMS |

**Summary:** Take the oxygen away and biology changes completely: growth is slow, sludge yield collapses, and the end product is a fuel. This Advanced course covers anaerobic sludge digestion — standard rate versus high rate, the two-stage reactor, and what methane recovery is worth — and anaerobic treatment of the high-strength industrial effluents that would bankrupt an aerobic plant. It works through the three-stage biochemistry from acidification to methanogenesis, the Monod kinetics that show why a 15 °C temperature drop can cut treatment rate elevenfold, and closes with the membrane bioreactor, which removes the clarifier entirely and with it every constraint that settleability ever imposed on the biology.

**Learning outcomes:**

- Distinguish standard-rate from high-rate anaerobic digestion and describe the two-stage configuration
- Explain why anaerobic treatment yields minimal sludge but requires long detention times
- Trace the anaerobic biochemistry from acidification through acetogenesis to methanogenesis
- Apply the Monod relationship and its temperature coefficients to assess anaerobic reactor performance
- Calculate methane production from COD removed and judge whether a reactor can heat itself
- Explain how a membrane bioreactor decouples the biological process from biomass settling, and manage flux and fouling

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.23, Secondary Effluent Treatment: Anaerobic Systems and Membrane Bioreactors (Eqs. 23.18–23.22, Tables 23.11–23.12)

### SEW-303 / m1: Anaerobic sludge digestion (45 min)

_Module summary:_ What digestion achieves, standard rate versus high rate, the two-stage reactor and methane use.

_Outline:_

- What digestion achieves
- Standard rate and high rate
- The two-stage system and methane

#### Lesson body (407 words)

##### What digestion achieves
**Anaerobic digestion is one of the oldest processes used for stabilisation and reduction of domestic primary and biological sludges.** Note the scope: **typically it is not used in industrial effluent treatment systems** — it is a municipal sludge process.

**In the process, organic material in sludge is converted biologically to a variety of end products, including methane (CH₄) and carbon dioxide (CO₂), under anaerobic conditions.** It is **carried out in an airtight reactor with sludge introduced and removed on an intermittent basis**.

Two outcomes justify it. **The resulting sludge is well stabilised** — no longer putrescible, safer to handle and dispose of — and **total solids are reduced 45 to 50% by weight**. Recall from SEW-204 that **excess sludge treatment can be 40 to 60% of the total cost of effluent treatment**. Halving the solids halves the largest cost line in the works.

##### Standard rate and high rate
**There are two basic types of sludge digestion systems: standard rate and high rate.**

**Standard rate.** **The reactor contents are unmixed and unheated. The detention time is 60 to 90 days.** Simple, tolerant, and enormous.

**High rate.** **The reactor is completely mixed and heated to 29 to 38 °C (85 to 100 °F), resulting in a typical detention time of 15 days or less.**

Mixing and heat buy a **four- to six-fold reduction in reactor volume**. That is the entire economic case for the high-rate digester, and it is why the methane balance in module 4 matters: the heat has to come from somewhere.

##### The two-stage system and methane
**The most common configuration is the two-stage system.**

- **The first stage is heated and mixed** — this is where the biology happens.
- **The second stage reactor is not mixed or heated, and is allowed to stratify** to separate **concentrated digested sludge, supernatant liquor, and methane gas**. **Generally a scum layer develops on the surface of the liquor in domestic systems.**

Stage one digests; stage two separates. Splitting the duties lets each be optimised, and gives a quiet vessel in which gas can disengage.

**Methane produced is used to heat the digester, heat buildings, generate electricity, or drive mechanical equipment such as pumps and blowers.** In a well-run works the digester is not merely a cost centre — it is the plant’s power station, and it heats itself first.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Systems: Anaerobic Sludge Digestion._

---

### SEW-303 / m2: Anaerobic treatment of high-strength effluent (45 min)

_Module summary:_ Where anaerobic treatment fits, the consequences of slow growth, and the effluents it suits.

_Outline:_

- Where anaerobic treatment fits
- The consequences of slow growth
- The effluents it suits

#### Lesson body (493 words)

##### Where anaerobic treatment fits
Distinguish this from digestion. **The anaerobic treatment process involves decomposition of organics in effluent to methane and carbon dioxide in the absence of oxygen.** It treats the **wastewater itself**, not the sludge.

**Process kinetics and material balances are similar to aerobic systems, but there are certain basic differences that require consideration.**

**The anaerobic process may be the sole treatment, or it may be ahead of an aerobic treatment system, depending on treated water discharge requirements.** **Typical organic removals are 75 to 95%, depending on design and application** — excellent for a roughing stage, usually insufficient for direct discharge.

##### The consequences of slow growth
Everything distinctive about anaerobic treatment traces to one fact: **conversion of organics to methane gas yields little energy.**

Little energy means **the rate of cell growth is slow and the quantity of organic growth is low**. From which: **the rate of treatment and the sludge solids yield are both considerably less than in the activated sludge process.**

**Advantages and disadvantages of the anaerobic treatment process, as compared to aerobic systems, relate directly to the slow growth rate of organisms.** Read them as two sides of one coin:

- **The disadvantage:** **slow growth rates mean that reactor detention times have to be relatively long for high efficiency.** Big vessels, long residence.
- **The advantage:** **slow growth also means that only a small portion of organic material is synthesised into new cells** — therefore **there is a minimal amount of sludge for disposal.**

And a third: instead of paying for air, you **produce a fuel**.

**A sufficient amount of nutrients must be present, just as in aerobic systems** — though the amount required is substantially lower, tracking the lower cell yield.

##### The effluents it suits
**The anaerobic treatment process is used for treating effluents that have high organic content.** Among the industries: **meatpacking, breweries, alcohol production, pharmaceutical, various types of food processing, pulp and paper, and oilfield produced water.**

The strengths involved dwarf municipal sewage. **Influent BOD and COD in some effluents are very high, such as alcohol stillage with 40 g/L BOD and 120 g/L COD.** For orientation, typical strengths:

- **sugar** — BOD 50–500, COD 250–1500 mg/L
- **dairy** — BOD 150–500, COD 250–1200 mg/L
- **potato** — BOD 200–300, COD 250–1500 mg/L
- **wine** — BOD 3500 mg/L
- **pulp** — BOD 350–900, COD 1400–8000 mg/L
- **fibre board** — BOD 2500–5500, COD 8800–14 900 mg/L
- **paper mill** — BOD 100–200, COD 280–300 mg/L
- **landfill leachate** — COD 500–4000 mg/L
- **brewery** — COD 2 000–6 000 mg/L (the worked example in m4 uses 3 000 mg/L)

Now apply SEW-203’s aerobic arithmetic to a fibre board effluent at 5000 mg/L BOD: the air demand and the sludge yield are both ruinous. Anaerobic treatment is not a curiosity for these streams — it is the only affordable answer.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Table 23.11)._

---

### SEW-303 / m3: The anaerobic biochemistry (50 min)

_Module summary:_ Acidification, acetogenesis and methanogenesis — and where COD actually disappears.

_Outline:_

- Acidification
- Acetogenesis
- Methanogenesis

#### Lesson body (310 words)

##### Acidification
Anaerobic degradation runs in three biological stages, performed by three different groups of organisms in sequence. Understanding where COD actually disappears explains every operating fault.

**Stage one — hydrolysis and acidification.** Complex organics are broken to simple **acids: acetic, propionic and butyric**.

The critical point: **in the acidification stage, there is minimal reduction of COD.** Should a large amount of hydrogen be formed, some COD reduction occurs, but **this seldom exceeds 10%**. The COD has been **rearranged, not removed**.

This is why a stalled digester **acidifies**. If acidification proceeds and the later stages do not keep up, acids accumulate, pH falls, and the acid-sensitive methanogens are inhibited — a self-reinforcing failure. Volatile acid and alkalinity monitoring in **LIMS** is the early warning.

##### Acetogenesis
**Stage two.** **All acids higher than acetic acid are converted to acetic acid and hydrogen by acetogenic microorganisms.** For propionic acid:

`C3H6O2 + 2H2O → C2H4O2 + CO2 + 3H2`  (Eq. 23.18)

**In this reaction, COD reduction does occur, in the form of H₂.** The oxygen demand leaves the liquid as hydrogen gas.

##### Methanogenesis
**Stage three.** **Acetic acid and hydrogen are converted to methane by methanogenic organisms — the methane formers.**

From acetic acid:
`C2H4O2 → CO2 + CH4`  (Eq. 23.19)
`CH3COO- + H2O → CH4 + HCO3-`  (Eq. 23.20)

From hydrogen:
`HCO3- + 4H2 → CH4 + OH- + 2H2O`  (Eq. 23.21)

Note Eq. 23.21 produces **hydroxide**. The hydrogen-consuming methanogens **generate alkalinity**, buffering the acids made in stage one. In a healthy reactor the three stages are in balance and the pH holds itself. Knock out the methanogens — by a temperature drop, a toxic slug, or an organic overload — and stage one runs on unchecked. **The acids that accumulate are the symptom; the methanogens are the patient.**

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Eqs. 23.18–23.21)._

---

### SEW-303 / m4: Kinetics, temperature & methane yield (50 min)

_Module summary:_ The Monod relationship, the temperature coefficients, and a worked methane and self-heating calculation.

_Outline:_

- The Monod relationship
- Temperature coefficients
- Worked example: methane yield and self-heating

#### Lesson body (573 words)

##### The Monod relationship
**The kinetic relationship commonly employed for anaerobic degradation is the Monod relationship:**

`ds/dt = Kmax × S × X ÷ (KS + S)`  (Eq. 23.22)

where **ds/dt** is the **substrate (COD) utilisation rate** in mg/(L·d), **K_max** the **maximum specific substrate utilisation rate** in g COD/(g VSS·d), **S** the **effluent COD concentration** (mg/L), **X** the **biomass concentration** (mg/L), and **K_S** the **half saturation concentration** (mg/L).

Read the structure. When **S is much greater than K_S**, the fraction approaches 1 and the rate is set by **K_max** alone — the reactor is saturated with food and running flat out. When **S is comparable to or below K_S**, the fraction collapses and the rate falls sharply. **K_S is the concentration at which the rate is half its maximum**, and it decides how hard the reactor must work to reach a low effluent COD.

##### Temperature coefficients
Now the coefficients, and the reason temperature dominates anaerobic design:

- **35 °C** — K_max 6.67 per day, K_S 164 mg/L
- **25 °C** — K_max 4.65 per day, K_S 930 mg/L
- **20 °C** — K_max 3.85 per day, K_S 2130 mg/L

Between 35 and 20 °C, **K_max falls by about 42%** — unremarkable. But **K_S rises thirteen-fold**, from 164 to 2130 mg/L. And because K_S sits in the denominator, the damage at **low effluent COD** is severe.

Test it. At an effluent **S = 200 mg/L**:
- at **35 °C**: `6.67 × 200 ÷ (164 + 200) = 6.67 × 0.549 = 3.66` (per unit biomass)
- at **20 °C**: `3.85 × 200 ÷ (2130 + 200) = 3.85 × 0.0858 = 0.33`

**The treatment rate falls by a factor of about eleven** for a 15 °C drop. Not 42% — **eleven times**. This is why the high-rate digester is **heated to 29–38 °C**, and why an unheated anaerobic reactor in a cold month is not slow but effectively stopped.

##### Worked example: methane yield and self-heating
**One key yield figure:** **0.45 kg of COD or ultimate BOD_L removed in the process yields 0.16 m³ of methane at standard conditions (0 °C and one atmosphere).** That is approximately **0.36 m³ of methane per kg of COD removed**.

A brewery discharges **Q = 500 m³/d** at **COD = 3000 mg/L**, and the anaerobic reactor achieves **85% removal** (within the stated 75–95%). Use the **Effluent Tools** and **Unit Converters** tools.

- COD removed: `500 m³/d × 3.0 kg/m³ × 0.85 = 1275 kg COD/d`
- Methane: `1275 × 0.36 = 459 m³ CH4 per day`

**Sanity-check:** cross-check against the source ratio directly — `1275 ÷ 0.45 × 0.16 = 453 m³/d`. The two agree within rounding. ✓

**The self-heating question.** **Low BOD and COD effluents may not produce enough gas to heat the reactor. Conversely, high-strength wastes produce excess gas that is used as a source of energy such as heat and electricity.** At 3000 mg/L COD this brewery generates a substantial gas stream and will comfortably heat its own reactor to the 29–38 °C the Monod coefficients demand. Halve the COD to 1500 mg/L and the gas halves — while the heat loss through the reactor wall does not. **There is a strength below which anaerobic treatment cannot pay for its own warmth**, and below that line it slides down the K_S curve into the eleven-fold penalty above.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Eq. 23.22, Table 23.12, methane yield)._

---

### SEW-303 / m5: Membrane bioreactors (45 min)

_Module summary:_ Decoupling biology from settling, the operating envelope MBR unlocks, and managing flux and fouling.

_Outline:_

- Decoupling biology from settling
- The operating envelope
- Flux, fouling and cleaning

#### Lesson body (587 words)

##### Decoupling biology from settling
**Use of MBR has expanded considerably, from a few systems in the 1980s to several thousand in 2005.** In these systems, **ultrafiltration (UF) or microfiltration (MF) membranes replace sedimentation basins for separation of biomass from water.**

**The membrane can be installed in the bioreactor tank** — submerged — **or in an external tank**, where biomass is continuously separated from water. **These microporous membranes have a pore size range between 0.04 and 0.4 µm and allow for almost complete particle separation from mixed liquor.** **Since solids–liquid separation is performed by a membrane, lower effluent TSS can be achieved compared to a conventional settling basin.**

But the headline benefit is not cleaner effluent. **More importantly, MBR decouples the biological process from the process of settling biomass.**

Consider what that undoes. Everything limiting in SEW-203 — the SVI, the bulking, the pin floc, the straggler floc, the sludge blanket — exists because the **clarifier** must settle what the **aeration basin** grows. Remove the clarifier and the biology is freed. **This allows operation of the biological process at conditions that would be untenable in a conventional system, including high MLSS of 8 to 15 g/L, long SRT, and low hydraulic retention time.** **In conventional systems, such conditions could lead to sludge bulking and poor settleability.**

##### The operating envelope
The stated benefits of MBR:
- **MLSS can be increased to 8 to 15 g/L**, versus **1.5 to 8 g/L for conventional systems**;
- **higher MLSS can reduce HRT** — more biomass per litre means less litre needed;
- **lower sludge production**;
- **lower effluent TSS**;
- **lower effluent BOD**;
- **up to 50% footprint reduction**; and
- **higher SRT can produce good nitrification**.

That last point closes a loop from SEW-302. Nitrification fails **below five days SRT** because autotrophs wash out, and it **fails below 10 °C** — **except where MLSS is very high, such as in membrane bioreactor processes running around 10 g/L**. The MBR carries enough retained autotroph mass to nitrify through conditions that would defeat a conventional plant. The membrane is, indirectly, a cold-weather nitrification strategy.

##### Flux, fouling and cleaning
Nothing is free, and the MBR pays in **fouling** — particle build-up on the membrane surface.

**The main operating variables used to maintain flow across the membrane surface (flux) are the aeration rate and suction pressure**, the latter being **the driving force that controls the amount of water transported across the membranes, and directly related to flux**. In an **external MBR**, **cross-flow velocity is the main operating variable that controls flux**.

**To further maintain flux, both systems depend on intermittent operation.** **During the off cycle, the membrane surface continues to be scoured by water and air, and solid debris is loosened and removed.** In **hollow fibre** systems, **a periodic back pulse of permeate** helps remove accumulated solids. When that is not enough, **membranes can be taken out of service and cleaned chemically with sodium hypochlorite, caustic, or organic acids**.

**Membranes are constructed of polymeric or ceramic materials**, but **the vast majority are polymeric — polyvinylidene difluoride, polyethylene, and chlorinated polyethylene**. **Membrane geometry is usually either hollow fibre or flat sheet.**

The operator’s summary: an MBR trades a **settling problem** you cannot control for a **fouling problem** you can — with aeration, suction, back pulse and a cleaning schedule. That is usually a good trade, and it is the reason the clarifier is disappearing from new plants.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Membrane Bioreactors (MBR process, fouling, membrane materials)._

---

### SEW-303 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** A standard-rate anaerobic digester has a detention time of:

- A. 15 days or less
- B. 60 to 90 days  ✅ (correct)
- C. 1 to 2 days
- D. About 6 months

_Explanation:_ In the standard-rate system the reactor contents are unmixed and unheated, requiring 60 to 90 days. The high-rate reactor is completely mixed and heated to 29–38 °C, giving a typical detention time of 15 days or less.

**Q2.** In the common two-stage digestion system, the second-stage reactor:

- A. Is heated and mixed
- B. Is neither mixed nor heated, and is allowed to stratify to remove digested sludge, supernatant liquor and methane gas  ✅ (correct)
- C. Is aerated
- D. Adds coagulant

_Explanation:_ The first stage is heated and mixed; the second stage is left to stratify so that concentrated digested sludge, supernatant liquor and methane gas separate. A scum layer generally develops on the liquor surface in domestic systems.

**Q3.** Anaerobic digestion reduces total solids by approximately:

- A. 5 to 10% by weight
- B. 20 to 25% by weight
- C. 45 to 50% by weight  ✅ (correct)
- D. Over 90% by weight

_Explanation:_ The resulting sludge is well stabilised, with total solids reduced 45 to 50% by weight. The methane produced is used to heat the digester, heat buildings, generate electricity, or drive mechanical equipment such as pumps and blowers.

**Q4.** Compared with the activated sludge process, anaerobic treatment has:

- A. A faster rate of treatment and higher sludge yield
- B. A slower rate of treatment and considerably lower sludge yield  ✅ (correct)
- C. The same rate and yield
- D. No sludge at all

_Explanation:_ Conversion of organics to methane yields little energy, so cell growth is slow and organic growth is low. Both the rate of treatment and the sludge solids yield are considerably less than in activated sludge — meaning long detention times, but minimal sludge for disposal.

**Q5.** Anaerobic treatment is chiefly used for effluents that are:

- A. Very dilute
- B. High in organic content, such as from meatpacking, breweries, alcohol production and pulp and paper  ✅ (correct)
- C. High in heavy metals
- D. Cold

_Explanation:_ It suits high-organic effluents from meatpacking, breweries, alcohol production, pharmaceutical and food processing, pulp and paper, and oilfield produced water. Alcohol stillage can reach 40 g/L BOD and 120 g/L COD. Typical organic removals are 75 to 95%.

**Q6.** During the acidification stage of anaerobic degradation:

- A. Most of the COD is destroyed
- B. There is minimal reduction of COD; any reduction via hydrogen formation seldom exceeds 10%  ✅ (correct)
- C. Methane is the main product
- D. Nitrogen gas is released

_Explanation:_ Acidification produces acetic, propionic and butyric acids with minimal COD reduction. Should a large amount of hydrogen occur, some COD reduction results, but this seldom exceeds 10%. The COD is rearranged, not removed.

**Q7.** Acetogenic microorganisms convert:

- A. Acetic acid to methane
- B. All acids higher than acetic acid to acetic acid and hydrogen  ✅ (correct)
- C. Methane to carbon dioxide
- D. Ammonia to nitrate

_Explanation:_ Acetogens convert higher acids — for example propionic acid, per Eq. 23.18 — to acetic acid, carbon dioxide and hydrogen. In this reaction COD reduction does occur, in the form of hydrogen. Methanogens then convert the acetic acid and hydrogen to methane.

**Q8.** How much methane is produced per 0.45 kg of COD or ultimate BOD removed, at standard conditions?

- A. 0.016 m³
- B. 0.16 m³  ✅ (correct)
- C. 1.6 m³
- D. 16 m³

_Explanation:_ 0.45 kg of COD or BOD_L removed yields 0.16 m³ of methane at 0 °C and one atmosphere — roughly 0.36 m³ of methane per kg of COD removed. Low BOD and COD effluents may not produce enough gas to heat the reactor; high-strength wastes produce excess gas usable as heat or electricity.

**Q9.** In the Monod relationship for anaerobic degradation, dropping the temperature from 35 °C to 20 °C changes the half-saturation constant Ks from about 164 mg/L to about:

- A. 16 mg/L
- B. 164 mg/L
- C. 930 mg/L
- D. 2130 mg/L  ✅ (correct)

_Explanation:_ Ks rises from 164 mg/L at 35 °C to 930 at 25 °C and 2130 at 20 °C, while Kmax falls from 6.67 to 3.85 per day. Because Ks appears in the denominator, the effect on rate at low substrate concentration is far more severe than the fall in Kmax alone would suggest.

**Q10.** A membrane bioreactor replaces the secondary clarifier with ultrafiltration or microfiltration membranes of pore size:

- A. 0.04 to 0.4 µm  ✅ (correct)
- B. 4 to 40 µm
- C. 0.4 to 4 mm
- D. Under 0.001 µm

_Explanation:_ These microporous membranes have a pore size range between 0.04 and 0.4 µm, allowing almost complete particle separation from the mixed liquor and giving lower effluent TSS than a conventional settling basin.

**Q11.** The most important consequence of the MBR is that it:

- A. Removes the need for aeration
- B. Decouples the biological process from the settling of biomass, permitting MLSS of 8 to 15 g/L, long SRT and low HRT  ✅ (correct)
- C. Eliminates sludge entirely
- D. Removes dissolved salts

_Explanation:_ By separating solids with a membrane rather than gravity, the MBR allows operation at conditions that would be untenable in a conventional system — high MLSS, long SRT and low hydraulic retention time — which in a conventional plant would cause sludge bulking and poor settleability.

**Q12.** To maintain flux across an MBR membrane, the main operating variables are:

- A. Aeration rate and suction pressure, supported by intermittent operation and periodic chemical cleaning  ✅ (correct)
- B. Temperature and pH only
- C. Sludge age alone
- D. Coagulant dose

_Explanation:_ Aeration rate and suction pressure control flux in a submerged MBR; cross-flow velocity does so in an external MBR. Both rely on intermittent operation, during which the surface is scoured by water and air, and hollow fibre systems add a periodic back pulse of permeate. Membranes are cleaned chemically with sodium hypochlorite, caustic or organic acids.

---

