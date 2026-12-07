# Track: Potable Water (`track-potable`)

_Drinking water treatment from source to tap_

8 courses.

- [POT-101 — Introduction to Drinking Water Treatment](#pot-101-introduction-to-drinking-water-treatment)
- [POT-201 — Coagulation, Flocculation & Sedimentation](#pot-201-coagulation-flocculation-sedimentation)
- [POT-202 — Filtration: Sand, Multimedia & Leopold](#pot-202-filtration-sand-multimedia-leopold)
- [POT-203 — Coagulant Blends: Selection, Dosing & Plant Trials](#pot-203-coagulant-blends-selection-dosing-plant-trials)
- [POT-204 — SANS 241 Determinands, Limits & Risk Categories](#pot-204-sans-241-determinands-limits-risk-categories)
- [POT-301 — Water Safety Plans & Climate Resilience](#pot-301-water-safety-plans-climate-resilience)
- [POT-302 — SANS 241 Compliance: Monitoring, Sampling & Non-conformance](#pot-302-sans-241-compliance-monitoring-sampling-non-conformance)
- [POT-303 — Legionella & Building Water Systems](#pot-303-legionella-building-water-systems)

---

## POT-101 Introduction to Drinking Water Treatment

| Field | Value |
|---|---|
| Course id | `c-pot-101` |
| Level | Foundation |
| Duration | 4 hrs |
| Prerequisites | none |
| Linked app tools | LSI / RSI Index; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); LIMS |

**Summary:** A grounded tour of why we treat water, the typical treatment train, and the operator's daily reality. Sets up every other course in the Potable track.

**Learning outcomes:**

- Describe the public-health drivers behind water treatment
- Identify the major unit processes in a conventional plant
- List the SANS 241 risk classes (acute / chronic / aesthetic / operational)
- Run a basic operator pre-shift walk-down

**Sources cited:**

- WRC Handbook for the Operation of Water Treatment Works (Schutte, 2006)
- Rand Water — Introduction to Water Treatment
- SANS 241:2015

### POT-101 / m1: Why we treat water (25 min)

_Module summary:_ Pathogens, chemical risks, aesthetics — the three reasons the world built water plants.

_Outline:_

- The water cycle and where contamination enters
- Public-health goals: acute vs chronic risk
- SANS 241:2015 vs WHO guidelines for drinking water

#### Lesson body (315 words)

##### The water cycle and where contamination enters

Every drop you treat has been somewhere first. Rain falls onto a catchment, runs over rooftops, roads, farmland and informal settlements, picks up nutrients, microbes and chemical run-off, and ends up in a river, dam or aquifer. Groundwater spends months to centuries underground, dissolving minerals from the rock — calcium, magnesium, iron, sometimes nitrate from agriculture and uranium from natural deposits. By the time water arrives at the works, it carries the entire history of its catchment.

The treatment plant's job is to take whatever the catchment hands you and turn it into water that is _safe_ (no immediate health risk), _wholesome_ (palatable, odour-free, doesn't stain) and _stable_ (doesn't corrode pipes or scale them up).

##### Public-health goals: acute vs chronic risk

Two categories of harm drive every standard:

- **Acute risk** — pathogens (E. coli, _Vibrio cholerae_, hepatitis A, _Cryptosporidium_) that make people sick within hours to days. Even one bad day at the plant can produce an outbreak.
- **Chronic risk** — chemicals (fluoride, lead, arsenic, nitrate, disinfection by-products) that cause harm only after months or years of exposure. The plant can't see the consequence today, so the standard demands continuous compliance.

Aesthetic problems (taste, odour, colour, hardness) are non-toxic but still cause public mistrust — unhappy customers buy bottled water and stop trusting your plant.

##### SANS 241:2015 vs WHO guidelines

The South African standard SANS 241:2015 is the legally binding minimum. It splits determinands into four risk classes — _acute health_, _chronic health_, _aesthetic_, _operational_ — each with maximum allowable limits and a sampling frequency tied to the population served. The WHO _Guidelines for Drinking-water Quality_ (4th ed.) is the international reference SANS draws from. Where SANS is silent (e.g. a new emerging pollutant), look to WHO.

_Source: WRC Handbook (Schutte 2006), Ch A2; SANS 241:2015 Parts 1 & 2; WHO 4th ed._

---

### POT-101 / m2: Source water types (30 min)

_Module summary:_ Surface water, groundwater and reuse each behave differently. Knowing which one you have decides everything that follows.

_Outline:_

- Surface water — variability, algae, NOM
- Groundwater — hardness, iron, manganese, nitrate
- Direct potable / indirect potable reuse
- Catchment management & raw-water sampling

#### Lesson body (397 words)

##### Surface water — variability, algae and NOM

Rivers and dams are the most common raw-water source in South Africa. Their defining feature is _variability_: turbidity can swing from 5 NTU on a calm winter day to 5 000 NTU after a storm. Algal blooms in eutrophic dams produce taste-and-odour metabolites (geosmin, MIB) and, more dangerously, cyanotoxins like microcystin. Natural organic matter (NOM) — humic and fulvic acids leached from soil — gives water its yellow-brown tea colour, demands coagulant and chlorine, and produces THMs and HAAs when chlorinated.

The operator's first job on surface water is to know the source: where does the intake sit, how does turbidity behave seasonally, when does the dam stratify and turn over, what are the upstream landowners doing?

##### Groundwater — hardness, iron, manganese, nitrate

Groundwater feels easier — it's microbiologically clean, low turbidity, stable from one day to the next. The traps are dissolved minerals:

- **Hardness** (Ca²⁺ + Mg²⁺) above 300 mg/L scales kettles and ruins geysers
- **Iron** above 0.3 mg/L stains laundry orange the moment it oxidises
- **Manganese** above 0.1 mg/L stains everything black. That is the SANS 241 aesthetic limit; the chronic-health limit is 0.4 mg/L
- **Nitrate** from agriculture above 11 mg/L (as N) causes blue-baby syndrome
- **Fluoride** in dolomitic and igneous regions can naturally exceed 1.5 mg/L
- **Uranium** in some Karoo and West Rand boreholes is regulated at 0.03 mg/L

Each of these needs targeted treatment — aeration + filtration for Fe/Mn, ion exchange or RO for nitrate, blending or RO for U.

##### Reuse — direct and indirect potable

Cape Town and Beaufort West have demonstrated that water-scarce cities will eventually need to drink their own treated effluent. _Indirect potable reuse_ blends advanced-treated effluent into a dam first; _direct potable reuse_ feeds it straight into the distribution system. Both demand a multi-barrier train (MBR + RO + advanced oxidation + GAC + chlorination) and a level of monitoring and operator competency well beyond a conventional works.

##### Catchment management

The cheapest treatment is the one you don't have to do. Protecting the catchment — buffering riparian zones, regulating land-use, stopping sewer discharge upstream — keeps NOM, microbial and chemical loads down and the chemistry of the works simpler.

_Source: WRC Handbook Ch A1; Rand Water — Introduction to Water Treatment (Module 2); Drinking Water Management (DWS 2024) Ch 3._

---

### POT-101 / m3: The conventional treatment train (40 min)

_Module summary:_ Coagulation → flocculation → sedimentation → filtration → disinfection → stabilisation. The skeleton of 95 % of plants you'll meet.

_Outline:_

- Block diagram and why each step exists
- Direct filtration vs conventional vs DAF-conventional
- Membrane and hybrid trains — when they fit
- Storage, reservoir cycling and contact time

#### Lesson body (343 words)

##### The block diagram

The conventional drinking-water train is a sequence of unit processes, each fixing one problem before the next stage is overwhelmed:

1. **Screening** — bar racks remove twigs, fish, rags
2. **Pre-chlorination / pre-oxidation** — kills algae, breaks NOM, oxidises Fe/Mn
3. **Coagulation + flocculation** — destabilises colloids and grows floc
4. **Sedimentation or DAF** — removes the settleable / floatable solids
5. **Filtration** — polishes the remaining turbidity
6. **Disinfection** — kills surviving pathogens, leaves a residual
7. **Stabilisation** — pH-adjust + lime/CO₂ for non-corrosive water
8. **Storage and distribution** — clear well, reservoirs, network

Each stage exists because the next one can't cope without it. A filter can't run for more than a few hours on raw 100-NTU water; and chlorine disinfection is unreliable above about 1 NTU, because particles shield organisms and keep consuming chlorine.

##### Direct filtration vs conventional vs DAF-conventional

Three common variations:

- **Conventional** — full coagulation → flocculation → sedimentation → filtration. Best for variable, high-turbidity surface water.
- **Direct filtration** — coagulation → in-line floc → filtration only. Works on low-turbidity (< 10 NTU), low-colour raw water; about 30 % cheaper to build.
- **DAF + filtration** — coagulation → DAF → filtration. Best for algae-heavy, low-density floc waters where settling is poor.

##### Membrane and hybrid trains

Microfiltration (MF) and ultrafiltration (UF) replace conventional clarification + filtration in one footprint, deliver ≤ 0.1 NTU permeate every minute of the day, and are the de-facto choice for new small-to-medium plants. Nanofiltration removes hardness and NOM. RO is reserved for desalination and reuse. Hybrid trains pair UF with conventional pre-treatment to handle bad raw water.

##### Storage and contact time

The clear well does double duty: it provides _Ct_ for disinfection (concentration × contact time) and acts as a buffer between the works and the network. Well-baffled clear wells get a t10/T ratio of about 0.7; unbaffled ones drop to about 0.1 and the operator has to dose more chlorine for the same kill.

_Source: WRC Handbook Part B; Rand Water Module 3._

---

### POT-101 / m4: The operator's daily checks (30 min)

_Module summary:_ A short, repeatable routine that catches most plant problems before the public ever sees them.

_Outline:_

- Pre-shift walk-down checklist
- On-line vs grab sampling regime
- Logbooks, hand-overs and audit trails
- Escalation: when to phone the manager

#### Lesson body (319 words)

##### The pre-shift walk-down

Every shift starts the same way: walk the plant. Look, listen, smell. The eye, the ear and the nose still catch problems an SCADA dashboard misses — a drip from a flange, a hum that wasn't there yesterday, the chlorine smell that means a leak.

A pre-shift checklist that most works use:

- Raw-water turbidity, colour and pH on the inlet
- Coagulant tank levels and pump operation
- Filter head loss across the filter bank
- Clear-well level and disinfection residual
- Final pH and conductivity
- Chemical-store dyke clean and dry
- Any alarms in the control room since last shift

Make it a written form, not a memory test.

##### Sample regimen

The lab gets two streams of samples: _operational_ (high-frequency, turbidity / pH / residual Cl on every shift) and _compliance_ (full SANS 241 panel weekly, monthly or quarterly depending on population served). Operational samples drive day-to-day decisions; compliance samples prove to the regulator the standard was met.

##### The logbook

A logbook is a legal record. Time-stamp every entry, sign every page, never tear out a page, never write in pencil. If a court of inquiry asks you in two years what you dosed at 04:30 on a Tuesday morning, the logbook must answer. Counter-sign the hand-over with the incoming shift — that signature transfers responsibility.

##### Escalation: when to phone

Three tiers:
1. **Internal** — process upset that can be fixed on shift; supervise and log
2. **Manager** — exceedance of operational limit or extended chemical-feed failure; phone within 15 minutes
3. **Regulator + public-health authority** — exceedance of a SANS 241 acute-health limit (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, or water unfit for consumption; immediate notification and consideration of a public notice (a boil-water notice for microbial risk; a do-not-drink advisory for chemicals and cyanotoxins)

_Source: WISA 2008 P112 — Plant Operations; WRC Handbook Ch C2._

---

### POT-101 / m5: Knowledge check (15 min)

_Module summary:_ 8 interactive multi-choice questions covering the train, SANS 241 classes and operator routine. 70% to pass.

_Outline:_

- 8 interactive MCQ spanning the four prior modules

#### Quiz (8 questions, pass mark 70%)

**Q1.** The two categories of health risk that drive drinking-water standards are:

- A. Acute (pathogens) and chronic (chemicals)  ✅ (correct)
- B. Bacterial and viral
- C. Physical and biological
- D. Primary and secondary

_Explanation:_ Acute risk = pathogens that make people ill within hours to days; chronic risk = chemicals that harm over months to years. Aesthetic problems are a third, non-toxic concern.

**Q2.** How many risk classes does SANS 241:2015 split determinands into?

- A. Two
- B. Three
- C. Four  ✅ (correct)
- D. Six

_Explanation:_ Four: acute health, chronic health, aesthetic and operational — each with limits and a sampling frequency tied to the population served.

**Q3.** In the conventional train, which step comes immediately BEFORE filtration?

- A. Disinfection
- B. Sedimentation / DAF  ✅ (correct)
- C. Coagulation
- D. Screening

_Explanation:_ Clarification (sedimentation or DAF) removes the bulk of solids so the filter is not overwhelmed; filtration then polishes the remaining turbidity.

**Q4.** Direct filtration (no sedimentation stage) is best suited to:

- A. High-turbidity, variable surface water
- B. Low-turbidity, low-colour raw water  ✅ (correct)
- C. Algae-heavy water
- D. Seawater desalination

_Explanation:_ Without a settling stage it only suits low-turbidity (<10 NTU), low-colour water. Variable or high-turbidity water needs full conventional treatment.

**Q5.** Why is chlorine disinfection unreliable at high turbidity?

- A. Particles shield organisms and keep consuming chlorine  ✅ (correct)
- B. Chlorine evaporates
- C. Turbidity lowers the pH
- D. Turbidity neutralises chlorine gas

_Explanation:_ Suspended particles shield pathogens and keep consuming chlorine, so disinfection is only reliable once turbidity is about 1 NTU or less.

**Q6.** Manganese in groundwater fails SANS 241 and stains fixtures black above roughly:

- A. 0.01 mg/L
- B. 0.1 mg/L  ✅ (correct)
- C. 1.0 mg/L
- D. 10 mg/L

_Explanation:_ Manganese above ~0.1 mg/L stains black; iron above ~0.3 mg/L stains orange. Both are removed by aeration plus filtration.

**Q7.** What key disinfection parameter does a clear well (contact tank) provide?

- A. G-value
- B. Ct — concentration × contact time  ✅ (correct)
- C. Surface overflow rate
- D. Zeta potential

_Explanation:_ The clear well supplies contact time for Ct. A well-baffled tank reaches a t10/T ratio of 0.7+, so less chlorine is needed for the same kill.

**Q8.** Which routine catches most plant problems before the public is affected?

- A. The annual external audit
- B. The operator pre-shift walk-down  ✅ (correct)
- C. The monthly SANS 241 report
- D. Turbidimeter calibration

_Explanation:_ A short, repeatable pre-shift walk-down is the single highest-value operator habit for catching problems early.

#### ⚠️ Lesson body written for this quiz module — NOT shown in the app (quiz modules only display the quiz)

##### Knowledge check

Ten short questions covering the four prior modules. Score yourself; revisit any module where you score below 8/10.

1. Name three classes of contaminant a treatment plant exists to remove.
2. State the SANS 241 limit for E. coli in drinking water.
3. List the eight unit processes of a conventional treatment train, in order.
4. What is the difference between operational and compliance sampling?
5. Which two metals stain laundry and bathroom fittings, and at what threshold?
6. Define _Ct_ and explain why a baffled clear well delivers more of it than an unbaffled one.
7. When does direct filtration beat conventional treatment?
8. Why is groundwater rarely a microbiological problem but commonly a chemical one?
9. List three items on a pre-shift walk-down checklist.
10. What triggers an immediate regulator notification?

##### Suggested study path from here

If you scored 9–10/10, move on to **POT-201 Coagulation, Flocculation & Sedimentation**.
If you scored 6–8/10, revisit module 3 (the treatment train) and module 4 (operator routine) before progressing.
If below 6/10, work back through all four modules — these are the foundations every other Potable course builds on.

_Self-assessment compiled from WRC Handbook end-of-chapter questions and Rand Water training-module recap quizzes._

---

## POT-201 Coagulation, Flocculation & Sedimentation

| Field | Value |
|---|---|
| Course id | `c-pot-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | POT-101, CHEM-101 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Effluent Tools (BOD / F:M / SRT / Jar Test); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** The "C-F-S" stage drives everything that follows. Pick the wrong coagulant or the wrong G-value and the rest of the plant pays for it all day.

**Learning outcomes:**

- Pick a coagulant for a given raw water (alum, PAC, ferric, organic polymer)
- Run a 6-jar jar-test and read it correctly
- Calculate dose in kg/day and L/h on the dosing pump
- Design rapid-mix and slow-mix energy (G·t) targets

**Sources cited:**

- WRC Handbook (Schutte) — Ch B1
- AWWA Coagulation & Flocculation
- Hadron Coagulants Calculator

### POT-201 / m1: Colloid chemistry & destabilisation (40 min)

_Module summary:_ Why colloids float around forever — and the four ways we knock them out.

_Outline:_

- Zeta potential & the electrical double-layer
- Double-layer compression, charge neutralisation, sweep, bridging
- Selecting a coagulant based on water type

#### Lesson body (388 words)

##### Why colloids float around forever

A colloid is a particle small enough (1 nm – 1 µm) that thermal motion of water molecules keeps it suspended indefinitely. Clay, silt, bacteria, viruses, NOM macromolecules, oil droplets — all colloids. In raw water they carry a negative surface charge. Because every particle has the same charge, they repel each other and refuse to come together. Left alone, your raw-water sample will still be turbid in a year.

This is the core problem of clarification: not removing big particles (those settle by themselves), but _persuading colloids to attach to each other_ so that the agglomerate is big and dense enough to settle or filter out.

##### Zeta potential and the electrical double-layer

A negatively charged colloid attracts positive ions from the surrounding water. Right at the surface those counter-ions are tightly bound (Stern layer); a little further out they are loosely associated and shaded by thermal motion (diffuse layer). Together they form the _electrical double-layer_. The voltage you measure at the boundary between the bound and the diffuse layer is the **zeta potential** — typically –20 to –30 mV in South African surface water.

Coagulation works by knocking that zeta potential close to zero so the inter-particle repulsion disappears.

##### Four ways to destabilise a colloid

1. **Double-layer compression** — add a high-ionic-strength salt; the diffuse layer collapses and zeta potential drops. Works in seawater; not the route used in drinking water.
2. **Charge neutralisation** — add a multivalent positive ion (Al³⁺, Fe³⁺, cationic polymer). It adsorbs onto the negative surface and neutralises it. The classic alum / ferric mechanism.
3. **Sweep coagulation** — overdose alum or ferric so it precipitates as a voluminous Al(OH)₃ or Fe(OH)₃ floc; colloids get caught up in the precipitate as it settles. Uses 30–60 mg/L alum.
4. **Bridging** — add a long-chain polymer that adsorbs onto multiple colloids simultaneously, physically linking them. Anionic and non-ionic polymers act this way.

Most plants run a **dual programme** — a primary coagulant (alum, ferric or PAC) that destabilises by charge neutralisation + sweep, and a secondary polymer that bridges the destabilised particles into bigger, denser floc. The optimum dose for each is found by jar-test, _not_ by formula.

_Source: WRC Handbook Ch B1; Rand Water Module 4; Bratby — _Coagulation and Flocculation in Water and Wastewater Treatment_._

---

### POT-201 / m2: Coagulant chemistry side-by-side (45 min)

_Module summary:_ Alum, ferric, PAC and organic polymers — chemistry, dose ranges, pH windows and side-effects.

_Outline:_

- Alum vs ferric vs PAC — when each wins
- Polymer aids: cationic, anionic, non-ionic
- Acid demand and pH-shift
- Sludge production per kg coagulant

#### Lesson body (321 words)

##### Alum (aluminium sulfate)

Cheap, widely available, depresses pH (acid-demanding). Dose 5–60 mg/L as product (commercial alum is close to Al₂(SO₄)₃·14H₂O). Optimum coagulation pH 5.8–7.5. Each 1 mg/L of alum destroys ≈ 0.5 mg/L of alkalinity, so soft / low-alkalinity water needs lime co-dose. Aluminium residual in finished water must stay < 0.3 mg/L (SANS 241 operational).

##### Ferric chloride / ferric sulfate

Higher coagulant cost than alum but stronger over a wider pH window (4–10) and better at NOM removal — important for THM control. Ferric makes a denser, faster-settling floc. Side effects: orange tint to the floor, iron stain on concrete, and you need careful pump material selection (Hastelloy or PVC-lined steel).

##### PAC (polyaluminium chloride)

Pre-polymerised aluminium with chloride / hydroxide ligands. Less acid demand than alum, broader optimum pH window (5–9), works in cold water (< 5 °C) where alum struggles, and lower aluminium residual. About 30 % more expensive but typically 10–20 % less dose needed. Most new SA plants now run PAC as primary.

##### Organic polymers (polyelectrolytes)

- **Cationic** (poly-DADMAC, polyamine) — primary coagulant on low-turbidity water, partial replacement for alum
- **Anionic** (polyacrylamide–acrylate copolymer) — bridging flocculant, dosed at 0.1–1 mg/L after the primary
- **Non-ionic** (polyacrylamide) — bridging in low-ionic-strength water

Polymers are powerful — overdose produces _re-stabilised, sticky_ colloids that pass straight through the filter. Underdose and there's no bridging. The jar test is your only honest answer.

##### Sludge and side-effects

Alum/ferric programmes generate hydroxide sludge — about 0.44 kg of dry solids per kg of alum, or about 2.9 kg per kg of iron dosed, on top of the suspended solids removed from the raw water. Polymer programmes add comparatively little sludge. Sludge handling is _the_ bottleneck of many SA plants and a big driver of operational cost (the WRC Handbook has a chapter on it).

_Source: WRC Handbook Ch B1; Nalco Water Handbook Ch 8 (Coagulants & Flocculants)._

---

### POT-201 / m3: The jar test, properly run (50 min)

_Module summary:_ How to set the test up, what speeds and times to use, and how to read the result.

_Outline:_

- Stock dilutions and dose ladder (e.g. 5–60 mg/L)
- Rapid mix 200 rpm × 1 min, slow mix 30 rpm × 15 min
- Settle 20 min, read NTU & UV-254
- Confirm with full-scale dose-response

#### Lesson body (336 words)

##### What a jar test actually proves

The jar test is the single most useful tool in clarification. In 30 minutes it answers: (1) what coagulant works on _this_ raw water _today_, (2) at what dose, (3) at what pH, (4) what polymer type and dose helps, (5) how fast does the floc settle. No projection software replaces it.

##### Equipment and stock prep

Standard kit is a 6-paddle stirrer with one-litre square Phipps & Bird beakers. Stock solutions:

- Alum / ferric: 1 % w/v (10 g/L) — 1 mL added to 1 L beaker = 10 mg/L
- Polymer: 0.1 % w/v (1 g/L) — 1 mL = 1 mg/L (always pre-wet polymer; never dump dry)
- Lime / soda ash for pH adjustment: separate stocks 1 % each

##### The dose ladder

A typical first-pass ladder for surface water at 50 NTU:
beaker 1 = 5 mg/L, 2 = 10, 3 = 20, 4 = 30, 5 = 45, 6 = 60 mg/L.

If turbidity is < 5 NTU, drop the ladder to 1–15 mg/L. If > 200 NTU, climb to 80 mg/L.

##### The mixing programme

| Step | Speed | Time |
|------|-------|------|
| Rapid mix | 200 rpm | 1 min |
| Tapered floc | 60 → 30 rpm | 15 min |
| Settle (paddle out) | — | 20 min |

Pull samples 2 cm below the meniscus, measure NTU and UV-254. The lowest NTU + UV-254 within an acceptable settled-time window is the optimum dose. Don't pick the very first beaker that hits 0.5 NTU — you want the dose at which the system is _robust_, not just at minimum.

##### Confirming with full-scale

A jar test is a sanity check, not gospel. Always confirm jar-test optimum at the works by stepping plant dose toward it, watching settled-water turbidity for 4–6 hours. Floc behaviour at 200 m³/h is never quite what 1 L beakers showed.

_Source: WRC Handbook Ch B1.4; Rand Water Coagulation Practical (Lab Manual)._

---

### POT-201 / m4: Mixing energy and basin design (45 min)

_Module summary:_ G·t targets for the rapid mix and floc basin and how to set impeller speed to hit them.

_Outline:_

- Rapid mix G ≈ 700–1000 s⁻¹, t ≈ 30–60 s
- Flocculation tapered G: 70 → 30 s⁻¹, t ≈ 20–30 min
- Calculating G from power input or paddle area

#### Lesson body (341 words)

##### What G·t actually means

The intensity of mixing is measured by the velocity gradient _G_ (s⁻¹) — essentially how violently neighbouring water layers shear past each other. Camp & Stein's equation:

  G = √(P / (μ · V))

where P is power input (W), μ is dynamic viscosity (Pa·s), V is tank volume (m³).

G·t (the dimensionless product of G and contact time) controls whether floc forms, grows or shears apart.

##### Targets

| Stage | G | Time | G·t |
|-------|---|------|-----|
| Rapid mix | 700–1000 s⁻¹ | 30–60 s | 21 000 – 60 000 |
| Floc 1 | 70 s⁻¹ | 8 min | 33 600 |
| Floc 2 | 50 s⁻¹ | 8 min | 24 000 |
| Floc 3 | 30 s⁻¹ | 8 min | 14 400 |

The _tapered_ floc design — high G first to grow many small floc, lower G later so they don't shear apart — gives the densest, fastest-settling floc.

##### Sizing the impeller

For a paddle flocculator with paddles:

  P = 0.5 · Cd · ρ · A · v_rel³

where Cd ≈ 1.8, A = paddle area, v_rel = relative velocity between paddle and water (typically 0.75 × paddle tip speed). For axial-flow turbines:

  P = Np · ρ · n³ · D⁵

where Np is power number from manufacturer (1–6 typical), n = rev/s, D = impeller diameter.

Plug into Camp's equation, solve for the impeller speed that gives the target G.

##### Common G·t mistakes

- Skipping the rapid mix and going straight from coagulant injection to flocculator → poor charge-neutralisation, big polymer demand
- Single-stage floc at constant G → either too much shear (small floc) or too little growth (loose floc)
- Over-baffling the rapid mix → dead zones, plug-flow rather than complete-mix
- Variable plant flow → G drops at low flow because most flocculators are fixed-speed; consider VSDs or a step-down train

_Source: WRC Handbook Ch B1.5; Kawamura — _Integrated Design and Operation of Water Treatment Facilities__._

---

### POT-201 / m5: Sedimentation & DAF — picking a clarifier (40 min)

_Module summary:_ Conventional sedimentation, plate / lamella settlers, and DAF — the three contenders for clarification.

_Outline:_

- Surface overflow rate (SOR) and Hazen's law
- Plate / tube settlers vs sludge-blanket clarifiers
- When DAF beats sedimentation (algae, low-density flocs)

#### Lesson body (295 words)

##### The three contenders for clarification

After flocculation the water needs the floc taken out before filtration. Three approaches dominate:

###### Conventional sedimentation
Floc settles by gravity in long, shallow rectangular or large circular tanks. Surface overflow rate (SOR) — the design parameter — is m³/m² · h, equivalent to the upflow velocity a particle has to overcome. For alum floc, design SOR is 1.5–2.5 m/h; ferric floc tolerates 2.5–3.5 m/h. Detention time 2–3 h. Efficient, robust, large footprint.

###### Plate / lamella settlers
Tilted plates inside the basin reduce the settling distance from metres to centimetres. Effective SOR climbs to 5–10 m/h, footprint shrinks 3–5×. Trade-offs: more sludge build-up between plates, harder to clean, sensitive to high solids. Widely used for retrofit / upgrade where land is scarce.

###### Sludge-blanket (solids-contact) clarifiers
Up-flow design with the floc held suspended as a fluidised "blanket". Incoming raw water passes through the blanket, which acts as a contact zone — colloids stick to the blanket and the clear effluent overflows the top. SOR up to 4 m/h on a stable blanket. Excellent for waters with consistent turbidity; intolerant of swings.

##### When DAF beats sedimentation

Dissolved Air Flotation reverses gravity — instead of settling solids, it floats them on microbubbles of 10 to 100 µm. DAF wins when:

- floc is low-density (algae, NOM-rich water, oily emulsions)
- raw turbidity is < 50 NTU (settling won't pack)
- footprint is constrained (DAF rate 10–15 m/h vs sedimentation 2.5)
- cold water (< 8 °C) — settling slows; DAF doesn't care

DAF is more capital-intensive (saturator, recycle pump, release nozzles) but the floor area saving usually wins on new plants where the source is a eutrophic dam.

_Source: WRC Handbook Ch B2; DAF Manual (uploaded); Bratby Ch 7._

---

### POT-201 / m6: Practical: dose a 0.5 ML/d plant (30 min)

_Module summary:_ Walk through a real worked example using the Coagulants Calculator.

_Outline:_

- Pull plant flow, target dose, product strength, density
- Run Coagulants Calc → kg/day, L/h pump rate, mL/min cal target
- Sanity-check against jar-test optimum

#### Lesson body (286 words)

##### Setting up the worked example

The Hadron Coagulants Calculator does this in 30 seconds, but the operator must understand what's happening underneath.

**Plant data:**
- Plant flow: 0.5 ML/d = 500 m³/d = 20.83 m³/h
- Target dose (from jar test): 35 mg/L of polyaluminium chloride, as active
- Product strength (active): 18 % w/w
- Product density: 1.20 kg/L
- Operating hours: 24 h/day

##### Daily and monthly active mass

Daily active dose:
  500 m³/d × 35 g/m³ = 17 500 g/d = 17.5 kg/d (active)

Monthly = 17.5 × 30 = 525 kg/month (active).

##### As-delivered product flow

The 18 % w/w strength means 18 g of active per 100 g of product, so:
  Daily as-delivered mass = 17.5 / 0.18 = 97.2 kg/d
  Daily as-delivered volume = 97.2 / 1.20 = 81.0 L/d
  Hourly pump flow = 81.0 / 24 = 3.38 L/h

##### Pump calibration target (mL/min)

  3 380 mL/h ÷ 60 = 56 mL/min

Catch in a measuring cylinder for one minute on the pump's discharge — that's your verification.

##### Sanity-check against jar test

The jar-test optimum was 35 mg/L. If the operator dialled in 56 mL/min and the settled-water turbidity is _higher_ than the jar showed at 35 mg/L, something else is wrong: the pump may be cavitating, the stock may have aged, or raw-water chemistry has shifted since the jar was run. Re-jar-test.

##### Operator habits

- Re-jar-test at minimum weekly, more often after rainfall events
- Log dose, settled NTU and final turbidity on every shift
- Replace pump tubing on schedule (peristaltic) or check diaphragm condition (diaphragm)
- Flush the dosing line if changing products

_Source: WRC Handbook Ch B1.6; Hadron Coagulants Calculator user guide._

---

## POT-202 Filtration: Sand, Multimedia & Leopold

| Field | Value |
|---|---|
| Course id | `c-pot-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | POT-201 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); LIMS |

**Summary:** Filters are where polished water becomes drinkable. This course covers media selection, run lengths, backwashing and trouble-shooting.

**Learning outcomes:**

- Specify a multimedia bed (anthracite / silica / garnet)
- Set rational filter runs and a backwash sequence
- Diagnose mud-balling, breakthrough, air-binding
- Read a filter profile (head loss vs run time)

**Sources cited:**

- WRC Handbook (Schutte) — Ch B3
- Leopold Type-S Underdrain Manual
- Kawamura — Integrated Design

### POT-202 / m1: Filter types & media (40 min)

_Module summary:_ Rapid sand, dual-media, multimedia, slow sand, GAC sandwich.

_Outline:_

- Effective size, uniformity coefficient, depth
- Anthracite-silica-garnet (1.0 / 0.5 / 0.3 mm)
- Slow sand still works — when to use it

#### Lesson body (352 words)

##### Why filter at all

Settling tanks remove the bulk of the floc, but ≥ 1 NTU residual is normal and ≤ 0.3 NTU is required for safe disinfection. Filtration is the polishing step that bridges that gap. It also captures pathogens that survived clarification — _Cryptosporidium_ and _Giardia_ in particular, which SANS 241 requires to be not detected in 10 L. Design guidance such as the USEPA rules credits well-run filtration with 2 to 3 logs of removal.

##### Rapid sand filter

The original. A bed of 0.7–1.2 m of silica sand (effective size 0.5–0.7 mm, uniformity coefficient < 1.7) on a gravel support. Rate 5–8 m/h. Run lengths 24–72 h. Backwashed by reversing flow at 36–55 m/h, optionally with air scour. Cheap, robust, well-understood. Limitation: the surface clogs first, head loss climbs sharply, and most of the bed depth is wasted as a sterile zone.

##### Dual-media (anthracite + sand)

A 0.5 m cap of anthracite (effective size 1.0–1.2 mm) on top of a 0.3 m sand layer. The coarser, less dense anthracite sits on top; the finer, denser sand sits below. Floc penetrates _into_ the bed before clogging the surface, so the head loss curve is gentler and run lengths grow to 36–96 h. Dominant choice for new plants in SA.

##### Multimedia (anthracite + sand + garnet)

Three-layer bed (1.0 mm anthracite + 0.5 mm silica + 0.3 mm garnet). The deepest layer is the densest and finest — depth filtration follows the natural pore-size gradient. Rate 8–15 m/h achievable, run lengths longer still. Capital and replacement cost higher; mainly used where filtration rate is the limiting factor.

##### Slow sand filter

A different process — 0.5–1.0 m of fine sand (effective size 0.15–0.3 mm) operating at 0.1–0.2 m/h. The biological _schmutzdecke_ on the surface does most of the work — bacteria, protozoa and a thin gel layer. No coagulant, no backwash; you scrape the top 20 mm off every 1–6 months. Well suited to small communities with raw water < 10 NTU, low-energy and operator-friendly. Just needs land.

_Source: WRC Handbook Ch B3; Rand Water Module 5._

---

### POT-202 / m2: Underdrains & wash systems (45 min)

_Module summary:_ The Leopold / Tetra / nozzle underdrain decides whether your backwash is even.

_Outline:_

- Leopold Type-S blocks, gravel layers, plenum
- Air-scour + water sequence
- Wash-trough geometry and rise rate

#### Lesson body (325 words)

##### Why the underdrain matters

The underdrain has two jobs: collect filtered water on service, and distribute backwash water + air uniformly across the whole bed. A bad underdrain produces dead zones (channels of unwashed media), preferential flow on service (turbidity breakthrough), or media loss to the trough.

##### Leopold Type-S blocks

The Leopold-type block underdrain is widely used in South Africa. Plastic blocks bolt to the filter floor in modular sheets, with a low-flow plenum below. Two-stage flow path: water enters the plenum, then percolates upward through media-retaining slots in the block top. Distribution non-uniformity is < 5 % across a typical 25-50 m² cell.

Variants: Type S (slotted top), Type SL (low-profile), Type Universal (gravel-less for shallow filters). The Hadron Group is a long-standing distributor of Leopold systems in SA.

##### Gravel layers (or no gravel)

Traditional rapid-sand filters use 200–300 mm of graded gravel between the underdrain and the sand to prevent media migration. Modern Leopold blocks with their fine slots (0.25 mm typical) eliminate the need for gravel — saves 200 mm of bed depth and avoids the long-term problem of gravel mounding during repeated backwash.

##### Air scour

Pre-1980 designs used water-only backwash. Modern designs use _air scour first_ (50–80 m/h for 2–3 min) to break up surface mud-balls, then air + water (sub-fluidisation), then water-only (40–55 m/h for 5–8 min) to lift solids out of the bed. Air scour cuts backwash water consumption by ~30 % and dramatically cleans the bed.

##### Wash troughs and rise rate

Wash troughs sit 250–400 mm above the unexpanded bed. Backwash water carries solids up to the trough lip and overflows to waste. The backwash rise rate is typically 0.6–0.9 m/min (36–55 m/h) — too low and solids settle back; too high and media washes over the lip. Trough geometry (V-notch vs flat) and spacing matter for even collection.

_Source: P. Leopold filter design manual (uploaded); WRC Handbook Ch B3.4; Kawamura Ch 6._

---

### POT-202 / m3: Run length, head loss & breakthrough (40 min)

_Module summary:_ When to take a filter off-line: time-based, head-loss based, or turbidity-breakthrough.

_Outline:_

- Filter profile interpretation
- Terminal head loss (≈ 2.4 m typical)
- 0.3 NTU breakthrough rule (some plants 0.1)

#### Lesson body (313 words)

##### Three reasons to take a filter off-line

1. **Time-based** — fixed run length (e.g. 48 h)
2. **Head-loss based** — when terminal head loss is reached (typically 2.4 m on a gravity filter, or 0.5–0.7 bar on a pressure filter)
3. **Turbidity-breakthrough** — when filtered turbidity rises through 0.3 NTU (some plants 0.1 NTU for _Crypto_ removal)

The earliest of the three triggers wins. A well-designed filter usually hits head loss before breakthrough, but operationally you should monitor both.

##### Reading a filter profile

Plot turbidity and head loss against run time:

- **Healthy filter** — flat low turbidity with a slow rise in head loss
- **Surface-clogged** — head loss climbs sharply, turbidity stays flat (bed is filtering, surface needs backwash)
- **Breakthrough** — turbidity rises fast at constant head loss (bed depth is exhausted)
- **Negative head** — head loss exceeds water depth above sand; air comes out of solution and binds the bed

If you see breakthrough _before_ head loss limit, your media is too coarse or run rate is too high.

##### Filter ripening

For 5–15 minutes after backwash, the cleaned filter shows elevated turbidity (the so-called _ripening peak_) — chemical residuals and stranded solids flush out as new floc layers establish. Plants that must control _Cryptosporidium_ run **filter-to-waste**: divert ripening water to drain, return to service only when filtered turbidity is < 0.2 NTU.

##### The 0.3 NTU rule

The USEPA surface water treatment rules require combined-filter-effluent turbidity of ≤ 0.3 NTU in 95 % of monthly readings, and the Long Term 2 rule gives extra _Cryptosporidium_ credit for ≤ 0.15 NTU. SANS 241-1:2015 sets an operational limit of 1 NTU and an aesthetic limit of 5 NTU, but good practice is well below both — many utilities run a 0.3 NTU target.

_Source: WRC Handbook Ch B3.5; USEPA surface water treatment rules (IESWTR, LT2ESWTR); SANS 241-1:2015._

---

### POT-202 / m4: Common faults & fixes (35 min)

_Module summary:_ Mud-balls, air binding, channelling, schmutzdecke for slow sand.

_Outline:_

- Mud-ball formation and remedy
- Negative head + air binding
- Cracking, side-wall short-circuiting

#### Lesson body (289 words)

##### Mud-balls

Symptom: head loss climbs slowly even on a fresh bed; backwash water comes off cloudy with chunks. Cause: insufficient air scour, low backwash rate, or coagulant-laden floc cementing media grains together. Fix: stronger air scour, longer total backwash time, occasionally a chemical "washdown" with chlorine or caustic in the backwash water.

##### Air binding (negative head)

Symptom: filtered flow drops, you can hear bubbles from the bed during a run. Cause: head loss exceeds the static water column over the sand, so dissolved gas comes out of solution inside the bed. Fix: keep filter level high enough that the water column above sand always exceeds head loss; reduce run length; consider raising the wash trough.

##### Channelling and short-circuiting

Symptom: turbidity breakthrough at unusually low head loss, but only on certain filters. Cause: poor underdrain distribution, side-wall short-circuit, or media migration leaving open paths. Fix: probe the bed with a long rod for soft spots; consider a complete backwash + air scour cycle, or a "double backwash" to redistribute media.

##### Slow-sand schmutzdecke

For slow sand filters: when filtered turbidity climbs slowly over weeks or filter rate drops at constant head, scrape the top 20 mm of sand. The scraped sand is washed and re-deposited bottom-of-bed at the next major service (every 5–10 scrapings). The schmutzdecke recovers over 1–2 weeks ("ripening").

##### Side-wall cracking

On gravity filters, you may see the media pull away from the side walls — a 5–10 mm crack runs around the perimeter. Cause: backwash flow short-circuits up the wall; can be a sign of filter wash trough mis-installation. Fix: re-level troughs, increase air scour at the start of backwash to lift the perimeter.

_Source: WRC Handbook Ch B3.6 (trouble-shooting); Hadron site reports._

---

### POT-202 / m5: Operator drill (20 min)

_Module summary:_ Walk a filter from start of run through ripening, mid-run, and backwash.

_Outline:_

- Ripening period (filter-to-waste 5–15 min)
- Mid-run inspection points
- Backwash duration & verification

#### Lesson body (254 words)

##### Walking a filter from start to finish

This is the operator's drill — what you actually do, not what the textbook says.

**T+0 (start of run, just backwashed):**
- Filter level: above sand, below trough lip
- Open inlet valve slowly to set rate
- Open filter-to-waste valve if used
- Watch turbidity ramp down through 1, 0.5, 0.3 NTU
- When < 0.2 NTU stable for 5 min, switch from waste to service

**T+30 min (early run):**
- Confirm turbidity stable at < 0.1 NTU
- Note head loss reading (typical 0.2–0.3 m at start)
- Log on shift sheet

**T+12 h (mid-run):**
- Inspect filter top for media disturbance, surface mud
- Confirm filtered turbidity still in spec
- Note head loss (climbing slowly, typically 0.6–1.0 m)

**T+terminal (end of run):**
- Head loss approaches 2.4 m (gravity) or pre-set trigger
- Switch out of service to wash sequence
- Drain to wash level (or not, if pressure-filter)

**Backwash sequence (typical):**
1. Air scour 60 m/h × 2 min — mud-ball break
2. Air + water (air about 55 m/h, water 10–15 m/h) × 3 min — sub-fluidised wash
3. Water only 50 m/h × 5–7 min — fluidised wash
4. Drain to settle, refill to ripen, return to service

Total backwash water ≈ 1–3 % of plant production.

##### Verification

After backwash, take a sample at the underdrain — a clean sample = clean bed. Filter run begins again.

_Source: WRC Handbook Ch B3.7; Operator drill cards (Rand Water training)._

---

## POT-203 Coagulant Blends: Selection, Dosing & Plant Trials

| Field | Value |
|---|---|
| Course id | `c-pot-203` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | POT-201 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Effluent Tools (BOD / F:M / SRT / Jar Test); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Most works do not dose a single coagulant — they dose a formulated blend. This course extends POT-201 into the world of blended and pre-hydrolysed coagulants: why polyaluminium chloride is almost always paired with a polyamine or polyDADMAC, what each component contributes, and how to find the right blend ratio and dose. It then walks the discipline of commissioning a blend on a live plant — the pre-trial meeting, the dose curve, the trial log and the daily review — and the faults to watch for, from polyelectrolyte overdosing to floc carry-over. It includes a worked coagulant-and-sludge saving example.

**Learning outcomes:**

- Explain why pre-hydrolysed aluminium coagulants are usually blended with a cationic polyelectrolyte
- Identify the common blend components — PACl/ACH, polyamine, polyDADMAC and natural coagulants — and the property each contributes
- Determine an optimum blend ratio and dose by jar test, and quantify the sludge and lime savings
- Run a coagulant blend trial on a plant, from pre-trial planning through the dose curve to daily review
- Diagnose blend-related faults such as polyelectrolyte overdosing and small-floc carry-over

**Sources cited:**

- Chemistry of Wastewater Treatment (WRC, 2009) — Coagulants and Flocculants (polyaluminium chlorides, polyamines, polyDADMAC, sodium aluminate)
- Saritha, Karnena & Dwarapureddi (2020), Competence of Blended Coagulants for Surface Water Treatment, Applied Water Science 10:20
- Operation of Water Treatment Works (WRC) — Coagulation, dosing and corrective actions

### POT-203 / m1: Why blend coagulants exist (30 min)

_Module summary:_ The single-coagulant trade-off, the best-of-both-worlds idea, and what a blend buys you.

_Outline:_

- The single-coagulant trade-off
- Best of both worlds
- What a blend buys you

#### Lesson body (334 words)

##### The single-coagulant trade-off
Every primary coagulant comes with a catch, and the catch is what blends exist to fix.

**Metal salts — alum and iron.** They coagulate strongly, but aluminium sulphate is **acidic**: it consumes alkalinity, drops the pH, and usually needs **lime** for correction. Metal salts also generate a relatively **large volume of sludge**, because their cation-to-anion ratio is low.

**Polyaluminium chlorides (PAC) on their own.** Pre-hydrolysed aluminium fixes the pH and sludge problems, but — especially in sulphate-free grades — it tends to form **small flocs that settle slowly** and can **carry over** the clarifier into the filters. Clarity is excellent; settling is poor.

So one family is hard on pH and sludge; the other is gentle on both but builds weak floc. Neither is ideal alone.

##### Best of both worlds
The fix is to **blend** a pre-hydrolysed aluminium with a **cationic polyelectrolyte** — a polyamine or polyDADMAC. In the blend:
- the **PAC** contributes a high degree of clarity and “sparkle”; and
- the **polyelectrolyte** contributes **floc size and settling rate**.

Because PACs are almost always limited by floc carry-over, they are **almost always used as a component of a formulated or blended product** rather than alone. The polymer covers exactly the weakness the PAC has.

##### What a blend buys you
A well-chosen blend can deliver several wins at once:
- **less sludge**, from the high cation-to-anion ratio of the PAC component;
- **little or no lime**, because the blend is far less acidic than alum, which also **reduces post-precipitation** in reservoirs and the reticulation system;
- a **lower dose** for the same clarified water; and
- **larger, faster-settling floc** than the PAC alone could make.

These are the reasons a works moves from a straight metal salt to a formulated blend — not novelty, but lower sludge, lower lime cost and steadier clarification.

_Source: Chemistry of Wastewater Treatment (WRC, 2009), §5 (Polyaluminium chlorides) and §7 (Polyamines, polyDADMAC); Operation of Water Treatment Works (WRC), Coagulation and corrective actions._

---

### POT-203 / m2: The building blocks of a blend (35 min)

_Module summary:_ Pre-hydrolysed aluminium (PACl/ACH), cationic polyelectrolytes, and other components including natural coagulants.

_Outline:_

- Pre-hydrolysed aluminium: PACl and ACH
- Cationic polyelectrolytes: polyamine and polyDADMAC
- Other components and natural coagulants

#### Lesson body (335 words)

##### Pre-hydrolysed aluminium: PACl and ACH
The inorganic backbone of most blends is a **pre-hydrolysed aluminium** — polyaluminium chloride (PACl) or, more concentrated, **aluminium chlorohydrate (ACH)**. Two properties make them valuable:
- a **high cation-to-anion ratio**, so they produce **significantly less sludge** than aluminium sulphate or an iron salt; and
- **low acidity**, so they have **little or no effect on pH**, sharply cutting the lime needed for correction and reducing post-precipitation downstream.

Their weakness is floc strength: PACs, particularly sulphate-free grades, make **small, slow-settling flocs**, which is why they are paired with a polymer.

##### Cationic polyelectrolytes: polyamine and polyDADMAC
The organic partner is a **cationic polyelectrolyte** that neutralises charge and bridges particles into larger floc.
- **Polyamines** are clear aqueous solutions with a characteristic amine smell, usually sold at around **50% solids**.
- **PolyDADMACs** are made by polymerising DADMAC monomer into a ring structure carrying a positively charged nitrogen. They have a **higher molecular weight**, so on equal solids they are **much more viscous** — a polyDADMAC above ~30% solids is hard to pump, so it is sold at around **25%**. They carry **no amine odour** and are **non-hazardous**; an experienced operator can tell the two apart by smell alone.

Dose limits apply: accreditation bodies such as **NSF specify a maximum dose of about 20 mg/L for polyamines**.

##### Other components and natural coagulants
Two further options round out the toolkit:
- **Sodium aluminate** is the unusual **high-pH** aluminium coagulant — there is no iron-based equivalent — useful where an alkaline coagulant is wanted, though it readily absorbs carbon dioxide and must be handled with care.
- **Natural coagulants** such as **chitin, sago and Moringa** can part-replace alum. Their appeal is that they **do not alter the pH**, removing the need for lime or bicarbonate, and they can cut the metal-salt dose — a low-cost, lower-sludge supplement to a conventional coagulant.

_Source: Chemistry of Wastewater Treatment (WRC, 2009), §5.3–5.4, 7.8–7.9; Saritha, Karnena & Dwarapureddi (2020), Competence of Blended Coagulants for Surface Water Treatment._

---

### POT-203 / m3: Blend ratios, dose and sludge (40 min)

_Module summary:_ Finding the optimum ratio, the dose and sludge advantage, and a worked alum-replacement example.

_Outline:_

- Finding the optimum ratio
- Dose and the sludge advantage
- Worked example: part-replacing alum with a blend

#### Lesson body (351 words)

##### Finding the optimum ratio
A blend is defined by its **ratio** of inorganic to organic (or alum to natural) component, and the ratio has a real optimum. Studies of blended coagulants report:
- **better turbidity removal than either single coagulant**, reaching around **90–99%**;
- **larger floc** in the blend than in the single coagulants; and
- better performance **across the whole pH range**, rather than only at one optimum pH.

In one study of alum blended with natural coagulants, the best results came at blend ratios of about **1:1 and 1:3** — a reminder that the ratio must be found for your water, not assumed.

##### Dose and the sludge advantage
The headline operating benefit is dose. Blended coagulants commonly hit target turbidity at **roughly half the dose** of a single coagulant. Half the dose means:
- **less chemical sludge** to handle and dispose of; and
- with a PAC-based blend, **little lime** for pH correction, because the blend barely moves the pH.

Sludge dewaterability — affected by pH, temperature and viscosity — also tends to improve when the coagulant load drops.

##### Worked example: part-replacing alum with a blend
Suppose a works doses **alum at 40 mg/L** treating **10 ML/d**.
- Alum consumption: `40 mg/L × 10 ML/d = 400 kg/day` (use **Dosage Calculator** and **Unit Converters**; note 1 mg/L × 1 ML = 1 kg).

A blend trial settles on a blend dose of about **20 mg/L** for the same clarified turbidity — roughly half, in line with blend studies.
- New consumption: `20 mg/L × 10 ML/d = 200 kg/day`.

That is **~200 kg/day less coagulant**, with roughly half the chemical sludge and, because the PAC-based blend hardly shifts pH, most of the lime previously dosed for correction eliminated. **Sanity-check:** the half-dose is a **starting hypothesis** from the dose curve, not a guarantee — confirm the reduced dose still meets the clarified **and** filtered turbidity targets in the jar test and on the plant before committing.

_Source: Saritha, Karnena & Dwarapureddi (2020), Competence of Blended Coagulants for Surface Water Treatment; Chemistry of Wastewater Treatment (WRC, 2009), §5._

---

### POT-203 / m4: Commissioning a blend: the trial (35 min)

_Module summary:_ Pre-trial planning, running the dose curve with a floc comparator, and logging and daily review.

_Outline:_

- Before the trial
- Running the dose curve
- Logging and review

#### Lesson body (283 words)

##### Before the trial
Commissioning a blend is a controlled experiment, not a swap-and-hope. Set it up properly:
- hold a **pre-trial meeting** with plant staff and the supplier;
- **agree the success criteria** up front — what “better” means and exactly how it will be measured;
- capture the **baseline**: current coagulant, dose, raw-water turbidity and pH, clarified and filtered turbidity, lime use and sludge; and
- agree that **dosing changes are made on the daylight shift only**, where staff can watch the response.

##### Running the dose curve
Work the dose deliberately so each change is clear and reversible:
- **start at the higher end of the dose curve** and **optimise downward** toward the minimum effective dose;
- change **one variable at a time** — never several at once;
- use a **jar test** to bracket the dose and ratio before changing the plant; and
- **assess the floc** with a **floc comparator**, grading floc size against the reference set (from well under a millimetre up to several millimetres) to confirm the blend is building settleable floc.

##### Logging and review
Data is what turns a trial into a decision. On an **hourly or two-hourly** basis, log:
- raw-water **flow, turbidity (NTU)**, **coagulant dose** and **polymer dose**;
- **clarified overflow turbidity**;
- **filtered-water turbidity**; and
- **pH**.

**Review the trial daily** with the plant team, comparing against the agreed criteria, and put a value on the benefits — coagulant saved, lime saved, sludge reduced. If the results do not meet the criteria, stop and reconsider the blend or ratio rather than pushing on.

_Source: Operation of Water Treatment Works (WRC), Coagulation, dosing and corrective actions; coagulant trial protocol (Chemistry of Coagulation)._

---

### POT-203 / m5: Choosing and controlling a blend in service (30 min)

_Module summary:_ Matching a blend to the water, watching for faults, and handling, storage and dose limits.

_Outline:_

- Matching a blend to the water and the works
- Watching for trouble
- Handling, storage and limits

#### Lesson body (306 words)

##### Matching a blend to the water and the works
A blend is not automatically better — it earns its place when its advantages address a real problem on your works:
- **high sludge volumes or disposal cost** → the low-sludge PAC component helps;
- **heavy lime demand** for pH correction → a less-acidic blend cuts it;
- **post-precipitation** in reservoirs and reticulation → reduced when pH is barely shifted; and
- **floc carry-over** from a PAC used alone → fixed by the polymer in the blend.

Where the raw water is easy and a single coagulant already gives good clarified and filtered water at low cost, a blend may add little. The justification is always **cost and performance on this water**, proven by the trial.

##### Watching for trouble
Blends introduce their own failure modes, mostly around the polymer:
- **polyelectrolyte overdosing** shows as **foam at the flocculation chamber** and can carry polymer over into the filtered water. Confirm it by adding a little **bentonite** to filtered water and running a jar test — **floc formation indicates excess polyelectrolyte**.
- **small-floc carry-over** suggests too little polymer or the wrong ratio — re-check the blend against the floc comparator.
- **dose drift** as raw-water turbidity and temperature change — the optimum is not fixed, so keep trending dose against clarified and filtered turbidity.

##### Handling, storage and limits
Formulated blends are convenient but demand respect:
- polyDADMAC-based products are **viscous**, so size pumps and lines accordingly and watch dosing accuracy;
- observe **dose limits** — for example NSF’s ~**20 mg/L** ceiling on polyamines; and
- store products per the supplier’s data sheet and keep batches consistent, since a formulated blend’s performance depends on its make-up staying constant.

_Source: Operation of Water Treatment Works (WRC), Corrective actions — coagulant dosing; Chemistry of Wastewater Treatment (WRC, 2009), §7.8–7.9._

---

### POT-203 / m6: Knowledge check (15 min)

_Module summary:_ 10 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 10 interactive MCQ spanning the prior modules

#### Quiz (10 questions, pass mark 70%)

**Q1.** A polyaluminium chloride (PAC) used on its own often gives:

- A. Large, fast-settling flocs
- B. No flocs at all
- C. Small flocs that settle slowly and can carry over  ✅ (correct)
- D. Excessive sludge

_Explanation:_ PACs — especially sulphate-free grades — tend to form small flocs that settle slowly and carry over, which is why they are usually blended with a polyelectrolyte that builds floc size and settling rate.

**Q2.** In a PAC-plus-polyelectrolyte blend, what does each component mainly contribute?

- A. The PAC gives clarity and ‘sparkle’; the polyelectrolyte gives floc size and settling rate  ✅ (correct)
- B. The PAC builds large flocs; the polymer adds sludge
- C. Both only neutralise charge
- D. The polymer lowers the pH

_Explanation:_ The best-of-both-worlds blend pairs the PAC’s high clarity with the polyelectrolyte’s floc-building and settling, covering the PAC’s small-floc weakness.

**Q3.** Compared with aluminium sulphate (alum), polyaluminium chlorides such as ACH tend to:

- A. Produce more sludge and need more lime
- B. Produce significantly less sludge and have little effect on pH  ✅ (correct)
- C. Be far more acidic
- D. Have no coagulating power

_Explanation:_ ACH has a high cation-to-anion ratio, so it produces significantly less sludge than alum or iron salts, and being much less acidic it barely shifts pH — cutting the lime needed for correction.

**Q4.** How does polyDADMAC typically differ from a polyamine?

- A. It is more acidic and smells strongly of amine
- B. It contains no charge
- C. It is sold at around 50% solids like polyamine
- D. It has a higher molecular weight, is more viscous, has no amine smell and is non-hazardous  ✅ (correct)

_Explanation:_ PolyDADMAC is a higher-molecular-weight cationic polymer, more viscous (sold around 25% solids versus a polyamine’s ~50%), without the amine odour, and non-hazardous — differences an experienced operator can even tell by smell.

**Q5.** A noted advantage of natural coagulants such as chitin, sago or Moringa in a blend is that they:

- A. Sharply raise the pH
- B. Do not alter the pH, so little or no lime is needed  ✅ (correct)
- C. Add large amounts of sludge
- D. Only work in hot water

_Explanation:_ Plant-based coagulants generally do not shift the water’s pH, so they avoid the lime or bicarbonate dosing that metal salts often require, adding a cost saving when used to part-replace alum.

**Q6.** Blend studies typically find that the optimum dose of a blended coagulant is about:

- A. Twice the single-coagulant dose
- B. The same as the single-coagulant dose
- C. Half the single-coagulant dose, with less sludge  ✅ (correct)
- D. Ten times the single-coagulant dose

_Explanation:_ Blended coagulants commonly reach the same or better turbidity removal at roughly half the dose of a single coagulant, which also reduces the sludge produced.

**Q7.** A works dosing alum at 40 mg/L treats 10 ML/d. Its alum consumption is:

- A. 40 kg/day
- B. 400 kg/day  ✅ (correct)
- C. 4 000 kg/day
- D. 4 kg/day

_Explanation:_ 40 mg/L × 10 ML/d = 400 kg/day (since 1 mg/L × 1 ML = 1 kg). If a blend trial halves the dose to ~20 mg/L, consumption falls to ~200 kg/day — with a matching drop in sludge and lime — once the jar test and plant confirm the clarified and filtered turbidity still meet target.

**Q8.** Good practice when running a coagulant blend trial on a plant is to:

- A. Start at the lowest dose and work up at night
- B. Change several variables at once to save time
- C. Avoid recording the raw-water turbidity
- D. Start at the higher end of the dose curve and optimise downward, making changes on the day shift and logging data regularly  ✅ (correct)

_Explanation:_ Trials begin at the high end of the dose curve and optimise down, with changes made on the daylight shift and raw, clarified and filtered readings logged hourly so the effect of each change is clear and reversible.

**Q9.** During a blend trial, a floc comparator chart is used to:

- A. Judge floc size against a standard reference set  ✅ (correct)
- B. Measure the pH of the water
- C. Count bacteria
- D. Set the pump speed

_Explanation:_ A floc comparator lets the operator grade the floc size produced (for example from well under a millimetre up to several millimetres) against a reference, a practical check that the blend and dose are building settleable floc.

**Q10.** Foam collecting at the flocculation chamber usually signals:

- A. Too little coagulant
- B. The water is too cold
- C. Overdosing of the polyelectrolyte  ✅ (correct)
- D. Perfect dosing

_Explanation:_ Foam at the flocculator is a sign of polyelectrolyte overdosing; it can be confirmed by adding a little bentonite to filtered water and running a jar test — floc formation indicates excess polyelectrolyte carrying over.

---

## POT-204 SANS 241 Determinands, Limits & Risk Categories

| Field | Value |
|---|---|
| Course id | `c-pot-204` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | POT-101 |
| Linked app tools | LIMS; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** SANS 241:2015 is the standard the whole works exists to meet — yet it is easy to know the name and not the numbers. This course is the operator’s guide to SANS 241-1: what it specifies, the legal duty behind it, and the four risk categories that decide how urgently you act. It walks every determinand group — microbiological, physical and aesthetic, chemical macro and micro, and organic — with the actual limits and what each one tells you, then teaches the sum-of-ratios rule for combined nitrate-plus-nitrite and trihalomethanes. It includes a worked compliance check that shows how water can pass every individual limit and still fail.

**Learning outcomes:**

- State what SANS 241-1:2015 specifies and the legal basis that makes compliance mandatory
- Classify a determinand by its risk category — acute health, chronic health, aesthetic or operational — and explain what that implies
- Recall the numerical limits for the key microbiological, physical, chemical and organic determinands
- Apply the sum-of-ratios rule to assess combined nitrate-plus-nitrite and combined trihalomethane compliance
- Interpret a set of water-quality results against SANS 241, including dual-limit and special-case determinands

**Sources cited:**

- SANS 241-1:2015, Drinking water — Part 1: Microbiological, physical, aesthetic and chemical determinands (SABS)
- Operation of Water Treatment Works (WRC) — Guidelines for the application of SANS 241
- Introduction to Water Treatment (Rand Water) — South African water legislation and SANS 241

### POT-204 / m1: What SANS 241 is and why it binds (35 min)

_Module summary:_ The standard’s legal force, the four risk categories, and how to read its numerical limits.

_Outline:_

- The standard and its legal force
- The four risk categories
- How the limits are structured

#### Lesson body (447 words)

##### The standard and its legal force
**SANS 241-1:2015** is the South African National Standard that defines acceptable drinking water. Water that meets it is deemed to present an **acceptable health risk for lifetime consumption** — the benchmark used is an average of **2 litres a day for 70 years by a 60 kg person**.

It is not advisory. SANS 241 is referenced in the **Water Services Act, 1997 (Act No. 108 of 1997)** and supporting legislation, so for a water services institution **compliance is a legal duty**, monitored by the Department of Water and Sanitation. The 2015 edition supersedes SANS 241:2011, and its numerical limits were derived using the **WHO Guidelines for Drinking-water Quality (4th edition)**.

_This course uses SANS 241:2015. A revised edition has been reported; check which edition your water services authority applies._

_The limits in this course are South African. If you work in another country, check your national drinking-water standard._

The standard comes in two parts: **Part 1** (this one) lists the determinands and their limits, while **Part 2** sets out how to apply them — the monitoring programme and risk assessment.

##### The four risk categories
Every determinand in SANS 241 is tagged with one of **four risk types**, and the tag tells you how urgently to act:
- **Acute health** — poses an **immediate** unacceptable health risk if its limit is exceeded (for example E. coli, nitrate, cyanide).
- **Chronic health** — a risk only after **prolonged** exposure (most metals, fluoride, trihalomethanes).
- **Aesthetic** — taints **taste, odour or colour** but is **not** a health risk at the exceedance (colour, chloride, sodium).
- **Operational** — flags the **efficiency of treatment and risks to infrastructure** (turbidity, pH, aluminium).

An acute-health failure is an emergency; an aesthetic exceedance is a customer-satisfaction issue. Same standard, very different responses.

##### How the limits are structured
The limits are written as a **numerical ceiling** — a determinand passes if its result is **at or below** the listed figure. A few points to read them correctly:
- some determinands carry **two limits** — a health limit and a lower **aesthetic** limit (iron, manganese, sulfate); the lower one usually bites first;
- units matter — macro-determinands are in **mg/L**, metals usually in **µg/L** (1 mg/L = 1000 µg/L); and
- a result below the laboratory’s **limit of quantification** is reported with a **“<”** sign (for example `< 1.0 mg/L`).

Where a determinand is not listed, the **WHO guidelines** are used for comparison. The rest of this course walks the determinand groups in turn.

_Source: SANS 241-1:2015, Drinking water — Part 1 (scope, definitions, §4.3–4.4); Introduction to Water Treatment (Rand Water) — SA water legislation and SANS 241._

---

### POT-204 / m2: Microbiological determinands (35 min)

_Module summary:_ Faecal indicators, protozoan parasites, and the operational process indicators.

_Outline:_

- The faecal-indicator determinands
- Protozoan parasites
- Process and operational indicators

#### Lesson body (313 words)

##### The faecal-indicator determinands
The microbiological determinands are the most safety-critical in the standard, because microbial contamination causes **immediate** illness. They are all **acute health** or operational process indicators.

The headline determinand is **E. coli** — or, as an alternative, **faecal coliforms** — with a limit of **Not detected per 100 mL**. E. coli is the **preferred indicator of faecal pollution**: its normal home is the gut, it does not multiply in water, so finding it means **recent faecal contamination**. Any detection is a compliance failure and a public-health trigger.

##### Protozoan parasites
**Cryptosporidium** and **Giardia** species each carry a limit of **Not detected per 10 litres** and are classed as **acute health**. They confirm a risk of infection and faecal pollution and give information on **treatment efficiency** — they are resistant to chlorine, so their control depends on effective filtration and, where used, alternative disinfection. They are sampled in a large (10 L) volume because they may be present at very low numbers yet still pose a risk.

##### Process and operational indicators
Three further microbiological determinands are **operational** — they do not signal direct disease so much as **how well the system is working**:
- **Total coliforms** — limit **≤ 10 per 100 mL**; an indicator of treatment efficiency and after-growth in the network.
- **Heterotrophic plate count (HPC)** — limit **≤ 1000 per mL**; a process indicator of treatment efficiency, after-growth and the **adequacy of the disinfectant residual**.
- **Somatic coliphages** — limit **Not detected per 10 mL**; a process indicator of treatment efficiency and a useful surrogate for virus removal.

Read together, these tell an operator whether disinfection and the barrier train are holding and whether bacteria are regrowing downstream — a rising HPC or coliform count is an early warning even before a health-based determinand fails.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 1 (microbiological determinands)._

---

### POT-204 / m3: Physical, aesthetic & macro-chemical determinands (40 min)

_Module summary:_ The physical/aesthetic group, the disinfection and nitrogen macro-determinands, and the other macros.

_Outline:_

- Physical and aesthetic determinands
- Disinfection and nitrogen macro-determinands
- Other macro determinands

#### Lesson body (300 words)

##### Physical and aesthetic determinands
This group governs how water **looks and behaves** and how efficiently the works runs.
- **Colour** — aesthetic, **≤ 15 mg/L Pt-Co**.
- **Conductivity** (at 25 °C) — aesthetic, **≤ 170 mS/m**.
- **Total dissolved solids (TDS)** — aesthetic, **≤ 1200 mg/L**.
- **Turbidity** — **operational ≤ 1 NTU** and **aesthetic ≤ 5 NTU**. Turbidity above the operational limit can **impair disinfection**, which is why it is watched so closely.
- **pH** (at 25 °C) — operational, **≥ 5 to ≤ 9.7**. Low pH can cause **structural (corrosion) problems** in the distribution system.

##### Disinfection and nitrogen macro-determinands
These are the chemical macro-determinands most tied to treatment.
- **Free chlorine** (as Cl₂) — chronic health, **≤ 5 mg/L**.
- **Monochloramine** — chronic health, **≤ 3 mg/L**, which reads as 4.1 mg/L as Cl₂ on a DPD total chlorine test.
- **Nitrate (as N)** — **acute health, ≤ 11 mg/L** (equivalent to 50 mg/L as NO₃).
- **Nitrite (as N)** — **acute health, ≤ 0.9 mg/L** (equivalent to 3 mg/L as NO₂).
- **Combined nitrate plus nitrite** — acute health; assessed by the **sum-of-ratios** rule (covered later).

The nitrogen limits protect **bottle-fed infants** from methaemoglobinaemia, and because nitrite–nitrate conversion shifts along the network, the standard applies **at the point of consumption**.

##### Other macro determinands
The remaining macro-determinands are mostly aesthetic, with two carrying a health limit:
- **Sulfate** (as SO₄) — **acute health ≤ 500 mg/L**, aesthetic **≤ 250 mg/L**.
- **Fluoride** (as F) — **chronic health, ≤ 1.5 mg/L**.
- **Ammonia** (as N) — aesthetic, **≤ 1.5 mg/L**.
- **Chloride** — aesthetic, **≤ 300 mg/L**.
- **Sodium** — aesthetic, **≤ 200 mg/L**.
- **Zinc** — aesthetic, **≤ 5 mg/L**.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 2 (physical, aesthetic and macro-chemical determinands)._

---

### POT-204 / m4: Metals and organic determinands (40 min)

_Module summary:_ The chronic-health metals (and cyanide), the dual-limit metals, and the organic determinands.

_Outline:_

- The chronic-health metals
- Dual-limit metals: iron, manganese, aluminium
- Organic determinands

#### Lesson body (353 words)

##### The chronic-health metals
The micro-determinands are metals and metalloids, almost all **chronic health**, measured in **µg/L**. The ones an operator should know, with their limits:
- **Arsenic ≤ 10**, **lead ≤ 10**, **cadmium ≤ 3**, **mercury ≤ 6** — the most toxic, with the tightest limits.
- **Total chromium ≤ 50**, **nickel ≤ 70**, **selenium ≤ 40**, **uranium ≤ 30**, **antimony ≤ 20**.
- **Barium ≤ 700**, **boron ≤ 2400**, **copper ≤ 2000** — higher limits.

The standard names **fluoride, arsenic and nitrite** as the chemicals most likely to cause widespread health problems (clause 4.3.5), and **lead** is a concern chiefly from **domestic plumbing**. The one **acute-health** member of this group is **cyanide** (recoverable, as CN), at **≤ 200 µg/L** — the exception that needs an immediate response rather than a long-term one. A practical sampling point: for metals the sample is **acidified to pH < 2 and not filtered**, so the acid-soluble metal content is captured.

##### Dual-limit metals: iron, manganese, aluminium
Three of this group carry **two limits**, and the lower one usually governs:
- **Iron** — chronic health **≤ 2000 µg/L**, **aesthetic ≤ 300 µg/L**.
- **Manganese** — chronic health **≤ 400 µg/L**, **aesthetic ≤ 100 µg/L**.
- **Aluminium** — **operational ≤ 300 µg/L**.

Iron and manganese **stain laundry and fixtures and taint taste** far below their health limits, so the **aesthetic limit is the one that triggers complaints first**. Aluminium’s operational limit also matters because it often reflects **coagulant carry-over** from the treatment process.

##### Organic determinands
The organic group is dominated by disinfection by-products:
- **Total organic carbon (TOC)** — chronic health, **≤ 10 mg/L**.
- **Trihalomethanes** — chloroform **≤ 300**, bromoform **≤ 100**, dibromochloromethane **≤ 100**, bromodichloromethane **≤ 60** µg/L, with a **combined THM** sum-of-ratios limit of **≤ 1**.
- **Total microcystin** — chronic health, **≤ 1 µg/L**, but only needs measuring where an **algal bloom (> 20 000 cyanobacteria cells/mL)** is present, or the water is visibly green or musty at the abstraction.
- **Phenols** — aesthetic, **≤ 10 µg/L**.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 2 (micro and organic determinands, §4.3.5)._

---

### POT-204 / m5: Reading the standard like an operator (35 min)

_Module summary:_ The sum-of-ratios rule, a worked compliance check, and the special cases beyond the tables.

_Outline:_

- The sum-of-ratios rule
- Worked example: a compliance check
- When a determinand isn’t listed, and other special cases

#### Lesson body (343 words)

##### The sum-of-ratios rule
Two entries in SANS 241 are not single determinands but **combinations** — **combined nitrate plus nitrite** and **combined trihalomethane**. For these, no single result tells you whether you pass. Instead you use the **sum-of-ratios** rule: add up, for each member, the ratio of its measured concentration to its own limit, and the total must **not exceed 1**.

The logic is that several related substances, each at a fraction of its limit, can still add up to an unacceptable combined exposure. A determinand can be **individually compliant yet fail the combined check**.

##### Worked example: a compliance check
A sample returns **nitrate as N = 8 mg/L** (limit 11) and **nitrite as N = 0.5 mg/L** (limit 0.9). Each is below its own limit — so is the water compliant?

Apply the sum-of-ratios rule (use **Unit Converters** if the lab reports as NO₃/NO₂, and record against limits in **LIMS**):
- nitrate ratio: `8 ÷ 11 = 0.73`
- nitrite ratio: `0.5 ÷ 0.9 = 0.56`
- sum: `0.73 + 0.56 = 1.29`

**1.29 is greater than 1, so the water is non-compliant** on combined nitrate-plus-nitrite — even though neither determinand individually exceeds its limit. **Sanity-check:** each ratio is below 1 on its own; it is only the **sum** that fails, which is exactly the case the combined limit exists to catch. The same method applies to the four trihalomethanes.

##### When a determinand isn’t listed, and other special cases
A few situations sit outside the main tables:
- **Unlisted determinands** — compare against the **WHO Guidelines for Drinking-water Quality**.
- **Radioactivity** — if the risk assessment flags it, test **gross alpha and beta**; if these exceed the WHO limits, do a **full radionuclide analysis**.
- **Treatment-chemical residues** — monomers such as **acrylamide** from polyelectrolytes must be checked against WHO limits if they could exceed them.
- **Consumer acceptability** — appearance, taste and odour should satisfy most consumers, and a **consumer complaints register** must be kept.

_Source: SANS 241-1:2015, Drinking water — Part 1 (§4.3.5–4.3.8, annex C reference to SANS 241-2)._

---

### POT-204 / m6: Knowledge check (15 min)

_Module summary:_ 11 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 11 interactive MCQ spanning the prior modules

#### Quiz (11 questions, pass mark 70%)

**Q1.** Water that complies with SANS 241-1:2015 is considered safe for:

- A. Lifetime consumption — about 2 litres a day for 70 years by a 60 kg person  ✅ (correct)
- B. A single glass only
- C. One year of use
- D. Industrial use only

_Explanation:_ SANS 241 limits are set so that water meeting them presents an acceptable health risk over a lifetime — modelled as 2 L/day for 70 years for a 60 kg adult.

**Q2.** Which SANS 241 risk category denotes a determinand that poses an immediate unacceptable health risk if its limit is exceeded?

- A. Aesthetic
- B. Operational
- C. Acute health  ✅ (correct)
- D. Chronic health

_Explanation:_ Acute-health determinands (such as E. coli, nitrate and cyanide) pose an immediate risk; chronic-health determinands act over long exposure, aesthetic ones affect only taste/odour/colour, and operational ones flag treatment or infrastructure issues.

**Q3.** What is the SANS 241 limit for E. coli in drinking water?

- A. ≤ 10 per 100 mL
- B. Not detected per 100 mL  ✅ (correct)
- C. ≤ 1 per litre
- D. ≤ 100 per 100 mL

_Explanation:_ E. coli (or faecal coliforms) must be Not detected per 100 mL — it is the preferred indicator of faecal pollution and an acute-health determinand.

**Q4.** Heterotrophic plate count and total coliforms are classified as operational determinands because they:

- A. Pose an immediate health risk
- B. Only affect taste
- C. Are never measured
- D. Indicate treatment efficiency and after-growth in the network  ✅ (correct)

_Explanation:_ As process indicators, HPC (≤ 1000/mL) and total coliforms (≤ 10/100 mL) tell you about treatment efficiency, disinfectant adequacy and after-growth in distribution, rather than signalling direct disease risk.

**Q5.** The SANS 241 turbidity limits are:

- A. Operational ≤ 1 NTU and aesthetic ≤ 5 NTU  ✅ (correct)
- B. A single limit of 10 NTU
- C. Operational ≤ 5 NTU only
- D. No limit applies

_Explanation:_ Turbidity carries an operational limit of ≤ 1 NTU and an aesthetic limit of ≤ 5 NTU; values above the operational figure may also impair disinfection, which is why it is watched closely.

**Q6.** Nitrate (as N) is an acute-health determinand with a SANS 241 limit of:

- A. ≤ 50 mg/L
- B. ≤ 11 mg/L  ✅ (correct)
- C. ≤ 0.9 mg/L
- D. ≤ 1.5 mg/L

_Explanation:_ Nitrate as N is limited to ≤ 11 mg/L (equivalent to 50 mg/L as NO₃), an acute-health limit set to protect bottle-fed infants; it applies at the point of consumption.

**Q7.** Both arsenic and lead are chronic-health determinands. Their SANS 241 limit is:

- A. 10 mg/L
- B. 10 µg/L  ✅ (correct)
- C. 100 µg/L
- D. 1 µg/L

_Explanation:_ Arsenic and lead are both limited to ≤ 10 µg/L (note the units — micrograms, not milligrams); these limits protect susceptible subpopulations over a lifetime.

**Q8.** Iron and manganese each carry two SANS 241 limits. In practice this means:

- A. Only the health limit ever matters
- B. They have no aesthetic effect
- C. The lower aesthetic limit is usually reached first, before the health limit  ✅ (correct)
- D. The two limits are identical

_Explanation:_ Iron (chronic-health ≤ 2000 µg/L, aesthetic ≤ 300 µg/L) and manganese (≤ 400 and ≤ 100 µg/L) discolour and taint water well below their health limits, so the aesthetic limit is usually the binding one.

**Q9.** A sample has nitrate-N at 8 mg/L (limit 11) and nitrite-N at 0.5 mg/L (limit 0.9). For combined nitrate-plus-nitrite, the result is:

- A. Compliant — each is below its own limit
- B. Non-compliant — the sum of the ratios exceeds 1  ✅ (correct)
- C. Not assessable
- D. Compliant only in winter

_Explanation:_ The sum-of-ratios rule applies: 8/11 + 0.5/0.9 = 0.73 + 0.56 = 1.29, which exceeds 1 — so the water fails the combined limit even though each determinand individually passes.

**Q10.** If an aesthetic determinand such as colour or chloride exceeds its limit, it means the water:

- A. Is an immediate poisoning risk
- B. Cannot be supplied under any circumstances
- C. May be unappealing in taste, odour or colour but is not a direct health risk at that level  ✅ (correct)
- D. Has failed microbiologically

_Explanation:_ Aesthetic determinands taint taste, odour or colour without posing a health risk at the exceedance; they still matter for consumer acceptability, and a complaints register must be kept.

**Q11.** When sampling for a metal determinand under SANS 241, the sample should be:

- A. Filtered and left unpreserved
- B. Frozen immediately
- C. Boiled before testing
- D. Acidified to pH < 2 and not filtered, to capture acid-soluble metals  ✅ (correct)

_Explanation:_ For metals the sample is acidified to below pH 2 and not filtered, so the acid-soluble metal content is measured; results below the limit of quantification are reported with a ‘<’ sign.

---

## POT-301 Water Safety Plans & Climate Resilience

| Field | Value |
|---|---|
| Course id | `c-pot-301` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | POT-204 |
| Linked app tools | LIMS; Service Report |

**Summary:** Knowing the SANS 241 limits (POT-204) and how to monitor them (POT-302) leaves one question: how do you consistently keep water within them? The answer is a Water Safety Plan — the catchment-to-tap risk-management system that SANS 241-2 and Blue Drop require. This Advanced course teaches the WSP end to end: the paradigm shift from end-product testing to prevention, assembling the team and assessing the system, identifying hazards and scoring risk, defining control measures and an improvement plan, and running operational monitoring, verification and corrective action. It then layers in climate resilience — how floods, droughts and rising temperatures intensify the hazards, and how to adapt — and closes with a worked risk-prioritisation example.

**Learning outcomes:**

- Explain the Water Safety Plan paradigm and why catchment-to-tap risk management replaces end-product testing
- Carry out a WSP system assessment: assemble the team, describe the system, and identify hazards and hazardous events
- Assess and prioritise risks, define control measures and critical control points, and build an improvement plan
- Set up operational monitoring, verification and corrective action that feed the WSP
- Integrate climate resilience into each step of the WSP, with appropriate adaptation and contingency measures
- Run and review a WSP as a living document aligned with SANS 241

**Sources cited:**

- Training Manual on Climate Resilient Water Safety Plans (CR-WSP): Facilitator’s Handbook (DWSS/WHO)
- SANS 241-2:2015, Drinking water — Part 2: Application of SANS 241-1, §8 (Water Safety Plans) (SABS)
- Introduction to Water Treatment (Rand Water) — Water Safety Plans, Blue Drop and the WHO risk-management paradigm
- Drinking Water Quality Management (WRC) — source risk and climate response

### POT-301 / m1: Why a Water Safety Plan (40 min)

_Module summary:_ The paradigm shift to catchment-to-tap risk management, what a WSP is, and its place under SANS 241 and Blue Drop.

_Outline:_

- The paradigm shift
- What a WSP is
- The WSP, SANS 241 and Blue Drop

#### Lesson body (404 words)

##### The paradigm shift
For most of the twentieth century, drinking-water safety rested on **testing the final water** to confirm it was safe. The Water Safety Plan, introduced by the **WHO in 2004**, replaced that with something more robust: **managing risk across the whole supply chain, from catchment to consumer**. The reasoning is that end-product testing is infrequent and after-the-fact — by the time a failed result comes back, the water has been supplied.

The shift is threefold:
- from a **defined system with fixed procedures** to **continuous assessment of a changing system**;
- from monitoring to **verify** the water is safe to monitoring to **detect** contamination, because the **potential for contamination is always present**; and
- from assuming the root cause of failure is **design** to recognising it is **varied** — design, operations, maintenance and management.

The WHO put it plainly: the most effective means of consistently ensuring a safe supply is a comprehensive **risk assessment and risk management approach covering every step from catchment to consumer**.

##### What a WSP is
A Water Safety Plan is an **integrated, preventive water-quality management system** that runs from **catchment to point of delivery**. It is built on two ideas:
- **HACCP** — hazard analysis and critical control points: systematically find the hazards and the points that control them; and
- the **multiple-barrier principle** — several independent barriers so that no single failure reaches the consumer.

A WSP starts by setting **health-based targets** (for microbial, physical and chemical quality), then assesses whether the system can consistently meet them, monitors the controls that matter, and manages the whole thing through documented procedures and review.

##### The WSP, SANS 241 and Blue Drop
The WSP is the **umbrella** over everything else in this curriculum. The determinands and limits from **POT-204** are the health-based targets; the monitoring, compliance and incident response in **POT-302** are the operational and verification monitoring inside the plan. The WSP is what ties them into a single risk-management system.

In South Africa this is not optional: **SANS 241-2 requires a water safety plan**, and risk management is built into **Blue Drop** certification — a WSP with a water-quality assessment, a system risk assessment, an implementation plan and proof of implementation, a **risk-based monitoring programme**, and a **Water Quality Incident Protocol**.

_Source: Introduction to Water Treatment (Rand Water) — WSP paradigm and Blue Drop; SANS 241-2:2015 §8; Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO)._

---

### POT-301 / m2: System assessment: team, description, hazards (45 min)

_Module summary:_ Assembling the team and describing the system, identifying hazards and hazardous events, and assessing risk.

_Outline:_

- Assemble the team and describe the system
- Identify hazards and hazardous events
- Assess the risks

#### Lesson body (336 words)

##### Assemble the team and describe the system
A WSP is built by a **team, not an individual**. The first step is to **assemble a multidisciplinary WSP team** with the authority and range of skills to cover the whole supply chain, backed by **management commitment**. Good practice is to consider **equity** in forming the team — including the people, and the vulnerable groups, the system actually serves.

The second step is to **describe the system**. The team maps the supply chain end to end — **catchment and source → intake → treatment → reservoirs → distribution → point of delivery** — usually as a **flow diagram**. A complete, accurate description is essential: you cannot find hazards in a step you have not drawn. Team members should walk the system from **source to tap** to ground the diagram in reality.

##### Identify hazards and hazardous events
With the system mapped, the team identifies **hazards** and **hazardous events** at every step. The distinction matters:
- a **hazard** is any **physical, chemical, biological or radiological agent** that can cause harm; and
- a **hazardous event** is a **process that introduces a hazard, or fails to remove it** — for example heavy rain washing agricultural runoff into the intake.

Hazards are looked for **location by location**: in the **catchment** (land use, settlements, agriculture, upstream discharges), at **treatment** (chemical dosing, filtration failure), in the **distribution network** (pipe bursts, ingress, dead ends), and at **consumer premises**.

##### Assess the risks
Not every hazard matters equally, so each hazardous event is **risk-assessed**. Risk is the combination of **likelihood and consequence** — how probable the event is, against how serious its effect on health or supply would be. Scoring each event (its **risk score**) lets the team **prioritise**: a frequent event with serious consequences rises to the top, while a rare, minor one can wait. This prioritised risk register is what drives every later decision in the plan.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Modules 1–3; SANS 241-2:2015 §4, §8._

---

### POT-301 / m3: Control measures, monitoring & verification (50 min)

_Module summary:_ Control measures and critical control points, the improvement plan, and operational monitoring, verification and corrective action.

_Outline:_

- Control measures and critical control points
- The improvement plan
- Operational monitoring, verification and corrective action

#### Lesson body (325 words)

##### Control measures and critical control points
For each significant risk, the team identifies the **control measures** already in place. A **control measure** is **any action that prevents, eliminates or reduces a hazard** to an acceptable level — catchment protection, coagulation, filtration, disinfection, a covered reservoir. The control measures that are **essential** to safety become **critical control points**, each with a **critical limit** — the threshold separating acceptable from unacceptable — and the **multiple-barrier principle** means no single barrier carries the whole load.

The team then judges whether the existing controls are **adequate** for the risk. Where they are, the risk is controlled; where they are not, it goes into the improvement plan.

##### The improvement plan
For every risk that is **not adequately controlled**, the WSP includes an **improvement (or upgrade) plan**. Because capital and resources are usually **limited**, the plan is **prioritised by risk level** — the **critical risks identified earlier are addressed first** — and split into **short-, medium- and long-term** actions, each with the time and cost to make it effective. The improvement plan is where the risk register turns into a programme of work.

##### Operational monitoring, verification and corrective action
Three linked activities keep the plan honest:
- **Operational monitoring** — a planned sequence of observations confirming each control measure is **working within its limits**, monitored at the critical control points. This is the **operational monitoring** you met in POT-302.
- **Verification** — confirming the WSP **as a whole** is effective, through **compliance monitoring**, **audits** and **consumer-satisfaction** checks. This is where POT-302’s compliance calculations feed back in.
- **Corrective action** — the **remedial steps taken when monitoring shows a control has failed**, governed by an **incident-management protocol**. This mirrors POT-302’s response monitoring.

Together they answer three questions: are the barriers working, is the plan delivering safe water, and what happens when something goes wrong.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Modules 4–7; SANS 241-2:2015 §6–7._

---

### POT-301 / m4: Climate resilience in the WSP (50 min)

_Module summary:_ How climate change intensifies the hazards, building climate into each WSP step, and adaptation and contingency.

_Outline:_

- How climate change threatens water safety
- Building climate into each WSP step
- Adaptation and contingency

#### Lesson body (387 words)

##### How climate change threatens water safety
Climate change does not create a new kind of hazard so much as **intensify the ones a WSP already manages**. Global warming is projected to amplify climatic and hydrological variability, bringing more **intense storms, floods and droughts**, and it acts on water safety in several ways:
- **more intense rainfall** raises **surface-water turbidity** and seasonal **contaminant loading** of shallow groundwater — raising the risk of **water-borne disease**;
- **flooding** can **overwhelm sanitary protection** and **damage infrastructure**, contaminating supply and disabling intakes;
- **drought** deteriorates source quality (taste, odour) and **reduces the reliable volume** of surface water;
- **higher temperatures** increase **water demand**, can trigger **water-borne disease epidemics**, and affect a source’s own self-purification capacity; and
- **groundwater recharge, level and quality** shift over the longer term.

These are exactly the events a WSP risk assessment exists to catch — climate change simply makes them more likely and more severe.

##### Building climate into each WSP step
A **climate-resilient WSP (CR-WSP)** does not bolt climate on at the end; it **layers climate considerations onto every step**:
- **hazard identification** considers climate-driven events (floods, droughts, algal blooms from warmer water);
- **risk assessment** weighs how climate raises the **likelihood** of those events;
- **control measures** are checked for whether they still hold under climate extremes; and
- **vulnerable areas** are identified, **design criteria redefined**, and **climate-friendly technologies** chosen.

Adaptive capacity is not uniform: it is **higher** where the water service provider has **strong operational capacity**, **low unaccounted-for water (UFW)** and **high user awareness** of conservation, and **lower** in arid, groundwater-dependent areas.

##### Adaptation and contingency
Resilience means having a planned response ready:
- **drought** → water rationing in severe cases, **mixing sources** to meet quality, **emergency treatment options**, and **alternative sources** such as groundwater or tankers;
- **floods** → **increase chlorine dosing** to maintain disinfection as turbidity climbs, with monitoring focused on **bacteriological** pollution;
- **the 3R principles** — **recharge, retain and reuse** — plus **rainwater harvesting**, to stretch supply;
- **strengthened hydrological and meteorological monitoring** for early warning; and
- a **sustainable-supply check** — a water balance of inflow, demand and losses against **current and future** need.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO) — climate impacts and adaptation; Drinking Water Quality Management (WRC) — source risk response._

---

### POT-301 / m5: Running and reviewing the WSP (40 min)

_Module summary:_ Management procedures and supporting programmes, the review cycle, and a worked risk-prioritisation example.

_Outline:_

- Management procedures and supporting programmes
- The WSP cycle and review
- Worked example: prioritising a hazard

#### Lesson body (387 words)

##### Management procedures and supporting programmes
The final WSP step makes the plan **operable and durable**. **Management procedures** set out what to do in **normal and incident conditions**, supported by **standard operating procedures (SOPs)** for each part of the system. Around these sit the **supporting programmes** — the training and management practices that make safe water possible: operator competence, calibration, maintenance, and communication with stakeholders and consumers.

All of it is **documented**. The WSP — system description, risk register, monitoring plans, improvement plan and incident protocol — is captured and kept current in the **Service Report** record, and roles are assigned so that team members **walk the system from source to tap** at least twice a year.

##### The WSP cycle and review
A WSP is a **living document, not a one-off**. After a full cycle, the team **reviews the plan at least once a year** and updates it by amendment or improvement; in normal conditions the cycle restarts from the **monitoring** step. It is also reviewed **whenever something changes** — which lines up exactly with the **SANS 241-2 risk-assessment triggers** from POT-302: a raw-water change, a treatment failure, a new or refurbished plant, an altered distribution zone, or a new treatment chemical. The plan must also carry **contingency actions** for emergencies that degrade water quality.

##### Worked example: prioritising a hazard
Consider a hazardous event: **heavy rainfall washes agricultural runoff into the river intake**, raising turbidity and microbial load. Score it on a **1–5 scale** for each dimension and multiply (record in **Service Report**):
- **likelihood** in the rainy season — **4** (likely);
- **consequence** — microbial contamination of supply is an acute-health risk — **4** (major);
- **risk score** = `4 × 4 = 16` out of 25 — a **high** score that demands action.

The existing controls (coagulation and chlorination) may cope at normal flow but could be **overwhelmed under flood**, so the improvement plan adds **increased chlorine dosing under flood conditions**, a **turbidity trigger**, and **catchment source control**. **Sanity-check:** it is the **product** that ranks the risk, not either factor alone — a control that works in normal flow may fail under climate extremes, which is precisely why climate scenarios belong in the risk assessment.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Module 8 and risk-prioritisation exercise; SANS 241-2:2015 §4.2._

---

### POT-301 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** What is the central idea of a Water Safety Plan?

- A. Testing only the final water to confirm it is safe
- B. Chlorinating more heavily than required
- C. Managing risk across the whole supply chain from catchment to tap  ✅ (correct)
- D. Sampling once a year

_Explanation:_ A WSP shifts from relying on end-product testing to proactively managing risk at every step from catchment to consumer — the most effective way to consistently ensure a safe supply.

**Q2.** A Water Safety Plan is built on the principles of:

- A. Hazard analysis and critical control points (HACCP) and multiple barriers  ✅ (correct)
- B. Single-barrier disinfection only
- C. Annual chemical analysis
- D. Consumer billing

_Explanation:_ The WSP applies HACCP — systematically finding hazards and the critical points that control them — together with the multiple-barrier principle, so no single failure reaches the consumer.

**Q3.** The WSP paradigm shift changes monitoring from ‘verify the water is safe’ to:

- A. Stop monitoring once compliant
- B. Monitor only after complaints
- C. Monitor to detect contamination, since the potential for it is always present  ✅ (correct)
- D. Monitor the budget

_Explanation:_ WSP thinking assumes contamination is always possible, so monitoring is designed to detect current and future risks early — not merely to confirm, after the fact, that the water was safe.

**Q4.** In WSP terms, a ‘hazardous event’ is:

- A. Any chemical in the water
- B. A scheduled maintenance task
- C. A consumer complaint
- D. A process that introduces a hazard, or fails to remove one, from the supply  ✅ (correct)

_Explanation:_ A hazard is the agent that can cause harm; a hazardous event is the process or circumstance that introduces that hazard into the water, or fails to remove it — for example heavy rain washing contamination into an intake.

**Q5.** How is risk scored in a WSP risk assessment?

- A. Consequence only
- B. Likelihood only
- C. Likelihood multiplied by consequence  ✅ (correct)
- D. The number of samples taken

_Explanation:_ Risk is assessed as likelihood × consequence, giving each hazardous event a risk score so that the most significant risks can be prioritised for control.

**Q6.** A ‘control measure’ in a WSP is:

- A. Any action that prevents, eliminates or reduces a hazard to an acceptable level  ✅ (correct)
- B. A penalty for non-compliance
- C. A type of laboratory test
- D. A billing adjustment

_Explanation:_ A control measure is any step — catchment protection, coagulation, disinfection, a covered reservoir — that prevents, eliminates or reduces a water-safety hazard; the critical ones become critical control points with defined limits.

**Q7.** With limited capital, a WSP improvement plan should address:

- A. The cheapest fixes first regardless of risk
- B. The risks identified as critical first  ✅ (correct)
- C. Only aesthetic issues
- D. Whichever item is easiest

_Explanation:_ Because resources are limited, the improvement/upgrade plan tackles the highest-risk, critical items first, with short-, medium- and long-term actions matched to the significance of each risk.

**Q8.** What is the difference between operational monitoring and verification in a WSP?

- A. They are the same thing
- B. Verification happens first
- C. Operational monitoring is done yearly only
- D. Operational monitoring checks that control measures are working; verification confirms the whole WSP is effective  ✅ (correct)

_Explanation:_ Operational monitoring checks, in real time, that each control measure is working within its limits; verification — through compliance monitoring, audits and consumer satisfaction — confirms the WSP as a whole is delivering safe water.

**Q9.** How does more intense rainfall from climate change typically threaten water safety?

- A. It always improves water quality
- B. It raises turbidity and contaminant loading and can overwhelm treatment barriers  ✅ (correct)
- C. It has no effect on treatment
- D. It only affects billing

_Explanation:_ Heavier rainfall increases surface-water turbidity and seasonal contaminant loading, and flooding can overwhelm sanitary barriers and damage infrastructure — raising the risk of water-borne disease.

**Q10.** A recommended climate-adaptation response under flood conditions is to:

- A. Reduce chlorine dosing
- B. Stop treatment
- C. Increase chlorine dosing to maintain disinfection, focusing on bacteriological risk  ✅ (correct)
- D. Ignore turbidity

_Explanation:_ Under flood conditions, disinfection becomes harder as turbidity and microbial load rise, so chlorine dosing is increased to maintain an effective residual, with monitoring focused on bacteriological pollution.

**Q11.** A hazardous event is rated likelihood 4 and consequence 4 on a 1–5 scale. Its risk score is:

- A. 8
- B. 16  ✅ (correct)
- C. 4
- D. 20

_Explanation:_ Risk score = likelihood × consequence = 4 × 4 = 16 (out of a maximum 25) — a high score that flags the event for priority control, such as boosting disinfection and adding a turbidity trigger under flood conditions.

**Q12.** A Water Safety Plan should be treated as:

- A. A living document, reviewed at least annually and after any incident or system change  ✅ (correct)
- B. A one-off document filed away
- C. A purely legal formality
- D. A monthly lab report

_Explanation:_ A WSP is reviewed and updated continuously — at least annually, and whenever an incident occurs or the system changes — mirroring the SANS 241-2 risk-assessment triggers; it is a standing management system, not a one-off.

---

## POT-302 SANS 241 Compliance: Monitoring, Sampling & Non-conformance

| Field | Value |
|---|---|
| Course id | `c-pot-302` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | POT-204 |
| Linked app tools | LIMS; Unit Converters (M ↔ N ↔ ppm); Service Report |

**Summary:** Knowing the SANS 241 limits is half the job; the other half is proving you meet them. This Advanced course covers SANS 241-2, the application standard — how a works turns the limits into a working compliance system. It walks the water quality risk assessment, the prescribed and risk-defined monitoring programmes, the sampling points and frequencies (including how E. coli sample numbers scale with population), and the incident-management response when a limit is breached. It then shows how compliance is calculated and how distribution systems are categorised from Excellent to Unacceptable, all feeding the Water Safety Plan. It includes a worked compliance calculation and the crucial distinction between an annual percentage and a single-incident response.

**Learning outcomes:**

- Explain how SANS 241-2 applies SANS 241-1 through risk assessment, monitoring, response and verification
- Distinguish prescribed from risk-defined monitoring and place sampling points across the supply chain
- Conduct a water quality risk assessment and use its results to adapt the monitoring programme
- Determine the required monitoring determinands and frequencies, including E. coli sample numbers by population
- Calculate water quality compliance and categorise distribution-system performance
- Run an incident-management response when a numerical limit is exceeded

**Sources cited:**

- SANS 241-2:2015, Drinking water — Part 2: Application of SANS 241-1 (SABS)
- SANS 241-1:2015, Drinking water — Part 1: Microbiological, physical, aesthetic and chemical determinands (SABS)
- Introduction to Water Treatment (Rand Water) — South African water legislation, DWS and Blue/Green Drop

### POT-302 / m1: The two-part monitoring system (35 min)

_Module summary:_ What Part 2 adds to Part 1, the prescribed and risk-defined programmes, and sampling points across the supply chain.

_Outline:_

- What SANS 241-2 adds to SANS 241-1
- Prescribed versus risk-defined monitoring
- Sampling points across the supply chain

#### Lesson body (352 words)

##### What SANS 241-2 adds to SANS 241-1
SANS 241-1 tells you the **limits**; SANS 241-2 tells you **how to apply them**. Part 2 is the operating manual for compliance, and it sets out five linked elements:
- a **water quality risk assessment** — from raw water through the works to the point of delivery;
- **water quality monitoring** — operational and compliance programmes, with sampling points, frequencies and determinands;
- **response monitoring** — incident management when a limit is exceeded;
- **verification** — calculating compliance against the SANS 241-1 limits; and
- a **water safety plan** — the comprehensive, preventive risk-management system that ties the rest together.

The thread running through all of it is a **risk-based management approach**: the goal is safe water at all times, not just a passing certificate.

##### Prescribed versus risk-defined monitoring
A works runs **two monitoring programmes at once**:
- the **prescribed water quality monitoring programme** — the **mandatory minimum** that every works must do, covering the prescribed process risk indicators at set frequencies; and
- the **risk-defined water quality monitoring programme** — **system-specific**, covering the **extra determinands the risk assessment has flagged** as a potential problem, at frequencies set by the associated risk.

The prescribed programme is the same backbone everywhere; the risk-defined programme is what makes monitoring fit *your* catchment and *your* works.

##### Sampling points across the supply chain
Sampling points must let you **verify quality along the whole supply chain**. At minimum they include:
- **raw water**;
- **final water** (what leaves the treatment process);
- **representative points of delivery**; and
- enough points **within the distribution zone to give at least 80% coverage** of the distribution system area.

Distribution points should target where quality is most likely to deteriorate — reservoirs, major delivery points, **network dead ends**, remote supply points, and high-occupancy or sensitive sites such as **hospitals and schools**. A subset of these, the **critical distribution sample points**, are where the greatest deterioration is expected and are used for risk-defined monitoring and the annual full SANS 241 analysis.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§1, 5.1–5.2, definitions)._

---

### POT-302 / m2: The water quality risk assessment (40 min)

_Module summary:_ What the risk assessment is and when to do it, how hazards are quantified and grouped, and how results adapt monitoring.

_Outline:_

- What the risk assessment is, and when to do it
- Quantifying and grouping hazards
- Interpreting results to adapt monitoring

#### Lesson body (399 words)

##### What the risk assessment is, and when to do it
The water quality risk assessment is the process of **identifying and documenting every hazard, and quantifying the risk**, across the supply chain from catchment to point of delivery. It is the foundation — the monitoring programme is built from its findings.

It must be conducted **at least annually**, timed to cover the period of **poorest water quality or peak demand**, and also **whenever a trigger occurs**, namely:
- a change in the **raw water** supply;
- a **failure** of a treatment-process component;
- a **new** treatment system, or a **refurbished** one recommissioned;
- a **new or altered distribution** system or zone; or
- a **different treatment chemical** being used.

Each of these can change the risk picture, so full information on spatial and temporal risks has to be refreshed.

##### Quantifying and grouping hazards
Risks are quantified by assessing **each determinand over the review period against its SANS 241-1 limit**. The assessment must cover **all the determinands in Tables 1 and 2 of SANS 241-1**, plus any **additional determinands anticipated** in the water but not listed — which means looking at **catchment land uses and activities** that could introduce hazards the standard does not name.

Hazards are then grouped the same way SANS 241-1 classifies them: **acute** (bacteria, viruses, protozoa and some chemicals — immediate risk), **chronic health**, **other identified contaminants**, **aesthetic**, and **operational** (turbidity, conductivity, pH, disinfectant residual and the like).

##### Interpreting results to adapt monitoring
The point of the assessment is to **adapt the monitoring programme**, and the logic turns on comparing raw and final water:
- exceeds the limit in **both raw and final** → the treatment is **not removing it** → install or optimise treatment, and add it to the **risk-defined** programme;
- exceeds in **raw only** but is removed to comply in **final** → infrastructure is adequate → keep it in the **risk-defined** programme to verify that performance is sustained;
- **both raw and final comply** → risks are acceptable → keep the **prescribed** programme and analyse the remaining SANS 241-1 determinands **at least annually**.

Treatment chemicals deserve special watch: **aluminium, iron, disinfectant residuals and ammonia** can themselves add risk, and by-products such as **trihalomethanes** can form out in the network — any of these that exceed a limit move into risk-defined monitoring.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§4.1–4.3)._

---

### POT-302 / m3: Routine monitoring: determinands & frequency (45 min)

_Module summary:_ The prescribed process risk indicators, E. coli sample numbers by population, and risk-defined frequencies.

_Outline:_

- The prescribed process risk indicators
- E. coli sample numbers by population
- Risk-defined frequencies

#### Lesson body (368 words)

##### The prescribed process risk indicators
The prescribed programme is the mandatory minimum, built around a fixed set of **process risk indicators** monitored at raw water, final water and through the distribution system. The headline determinands and their minimum frequencies:
- **Conductivity or TDS** — daily (raw and final).
- **pH** — daily (raw), **once per shift** (final), fortnightly (distribution).
- **Turbidity** — daily (raw), **once per shift** (final), fortnightly (distribution).
- **Disinfectant residual** — **once per shift** (final), fortnightly (distribution).
- **E. coli (or faecal coliforms)** — **weekly** (final), and in distribution per the population-based table below.
- **Heterotrophic plate count** — weekly (final), fortnightly (distribution).
- **Treatment chemicals** — monthly (final).

A “shift” here means an **eight-hour work period**. If any indicator is non-compliant, the rule is **corrective action plus immediate follow-up sampling at an increased frequency**.

##### E. coli sample numbers by population
The number of E. coli samples in the **distribution system** scales with the **population served** (minimum samples per month):
- **under 5000** — **2** samples;
- **5000 to 100 000** — **1 per 5000** head, **plus 1** additional;
- **100 000 to 500 000** — **1 per 10 000** head, **plus 11** additional;
- **500 000 and above** — **1 per 20 000** head, **plus 36** additional.

So a city of 1.2 million needs `1 200 000 ÷ 20 000 = 60`, plus 36, = **96 samples a month**. During the **rainy season**, sampling should increase to catch the higher risk.

##### Risk-defined frequencies
For determinands flagged by the risk assessment, the frequency scales with the **risk category** (raw / final / critical distribution point):
- **acute-health chemical** — weekly / weekly / monthly;
- **chronic-health** — monthly / monthly / monthly;
- **aesthetic** — monthly / monthly / quarterly;
- **operational** — weekly / weekly / monthly;
- **protozoan parasites** — monthly on final water;
- **acute-health bacteriological** — as for the prescribed indicators.

Risk-defined monitoring **continues until** the works can show the determinand **no longer poses an unacceptable risk**. Desalination and reclamation plants follow the same logic, with reclamation needing **extra microbiological vigilance** because of its higher contamination risk.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§5.3, Tables 1–3)._

---

### POT-302 / m4: Response monitoring & verification (45 min)

_Module summary:_ Incident management when a limit is exceeded, calculating compliance, and a worked compliance calculation.

_Outline:_

- Response monitoring: incident management
- Calculating compliance
- Worked example: a compliance calculation

#### Lesson body (378 words)

##### Response monitoring: incident management
When a result **exceeds a numerical limit** in SANS 241-1, the standard requires **further investigation and corrective action**. The **adverse risk rises as the result deviates further** from the limit, so the **nature and urgency** of the response are guided by the impact of the determinand that failed.

- **Microbiological** — any **acute-health** determinand that exceeds its limit demands **remedial action and non-routine follow-up sampling**, with a resolution implemented in the **shortest possible time**; the increased sampling continues **until results comply**.
- **Chemical** — any **acute- or chronic-health** chemical exceedance likewise triggers remedial action and non-routine follow-up sampling.
- **Physical, operational and aesthetic** — an exceedance does **not necessarily** make the water unfit, but it flags a shortcoming that needs **resampling and corrective action** in treatment or distribution.

The water safety plan must **include or refer to an incident-management protocol** for these failures.

##### Calculating compliance
Verification means **calculating compliance against the SANS 241-1 limits**, and SANS 241-2 separates two views:
- **risk-defined compliance** — the prescribed indicators plus every determinand flagged in the risk assessment; and
- **drinking water quality compliance** — all determinands in Tables 1 and 2, calculated **at least annually**.

For any determinand, compliance is simply: `(number of compliant results ÷ total number of results) × 100%`. The drinking-water view rolls up into **five figures** — **acute-health microbiological**, **acute-health chemical**, **chronic-health chemical**, **operational** and **aesthetic** compliance. Nitrite and the combined nitrate-plus-nitrite ratio count **only at the point of consumption**.

##### Worked example: a compliance calculation
A large system (population over 100 000) collects, say, **1200 E. coli results** over the year — a figure driven by the population-based sampling rule. Suppose **1196 comply** (four detections).
- Compliance: `1196 ÷ 1200 × 100% = 99.67%` (compute and record in **LIMS**).
- For a population **over 100 000**, the **Excellent** threshold for acute-health microbiological is **≥ 99%**, so 99.67% rates **Excellent**.

**Sanity-check — and the key lesson:** the annual percentage and the per-incident response are **two different things**. Each of those four detections still triggered **immediate incident management** at the time, regardless of how strong the yearly figure looks. A good annual percentage never excuses ignoring a single acute-health detection.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§6–7, Annexes A–C)._

---

### POT-302 / m5: Performance categories & the Water Safety Plan (35 min)

_Module summary:_ Categorising performance, the WSP as the umbrella, and the continuous compliance cycle.

_Outline:_

- Categorising performance
- The Water Safety Plan as the umbrella
- Putting it together: the compliance cycle

#### Lesson body (337 words)

##### Categorising performance
Once compliance is calculated, the distribution system is **categorised by performance** — **Excellent**, **Good** or **Unacceptable** — against two things: the **percentage of samples complying** and the **population served**, split at **100 000 people**. The thresholds tighten with the **risk category**: acute-health determinands demand a higher percentage to reach “Excellent” than operational or aesthetic ones, and the bar is higher for larger populations.

The categories turn a pile of results into a single, comparable verdict on how a system is performing — and a slip from Excellent to Good, or Good to Unacceptable, is a clear signal to act.

##### The Water Safety Plan as the umbrella
All of this monitoring and verification feeds the **Water Safety Plan (WSP)** — the standard’s central requirement. A WSP is an **integrated, preventive water-quality management system** covering the whole chain **from catchment to point of delivery**, built on **hazard analysis (HACCP)** and **multiple-barrier** principles. When properly established and maintained, it is what consistently keeps treated water within the SANS 241-1 limits.

The standard is explicit about the mindset it wants: **move away from monitoring to confirm the water is safe, toward monitoring to detect contamination** — on the assumption that the potential for contamination is **always present**.

##### Putting it together: the compliance cycle
The pieces form a loop:
1. **Risk assessment** — identify and quantify hazards from catchment to tap.
2. **Monitoring** — run the prescribed programme, plus the risk-defined programme for flagged determinands.
3. **Response** — when a limit is exceeded, investigate and act, with follow-up sampling until compliant.
4. **Verification** — calculate compliance and **categorise performance** at least annually.
5. **Feed back** — results and incidents update the risk assessment and the WSP.

Run continuously, this cycle is what “complying with SANS 241” actually means in practice — not a single annual test, but a standing system of assessment, monitoring and response.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§7.4, 8); Introduction to Water Treatment (Rand Water) — DWS regulation and Blue/Green Drop._

---

### POT-302 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** What does SANS 241-2:2015 provide that SANS 241-1 does not?

- A. How to apply the standard — risk assessment, monitoring, response and verification  ✅ (correct)
- B. The numerical limits for determinands
- C. A list of laboratories
- D. The legal penalties for non-compliance

_Explanation:_ SANS 241-1 sets the determinand limits; SANS 241-2 is the application part — it covers the water quality risk assessment, the monitoring programmes, response monitoring and verification of compliance.

**Q2.** A SANS 241-2 monitoring programme is made up of:

- A. A single fixed list of tests for every works
- B. A prescribed (mandatory minimum) programme plus a risk-defined programme from the risk assessment  ✅ (correct)
- C. Only whatever the operator chooses
- D. Annual sampling only

_Explanation:_ Every works runs a prescribed water quality monitoring programme (the mandatory minimum in tables 1 and 2) plus a risk-defined programme covering the extra determinands the risk assessment flags.

**Q3.** Distribution-zone sampling points should be sited to ensure at least:

- A. 10% coverage of the distribution system area
- B. 50% coverage
- C. 80% coverage of the distribution system area  ✅ (correct)
- D. Coverage of the treatment works only

_Explanation:_ Sampling points must verify quality across the whole supply chain and, within the distribution zone, give at least 80% coverage of the distribution system area — including reservoirs, dead ends, and high-risk sites such as hospitals and schools.

**Q4.** How often must a water quality risk assessment be conducted, as a minimum?

- A. Once, when the works is built
- B. Every five years
- C. Only after a complaint
- D. At least annually, and whenever a defined trigger occurs  ✅ (correct)

_Explanation:_ The risk assessment is done at minimum annually — timed for the poorest water quality or peak demand — and also whenever a trigger occurs, such as a raw-water change, a treatment failure, a new or refurbished plant, or a change of treatment chemical.

**Q5.** If a determinand exceeds its limit in both the raw and the final water, it means:

- A. The water is fine — no action needed
- B. Only the laboratory is at fault
- C. The treatment system is not removing it, so treatment must be installed or optimised  ✅ (correct)
- D. The determinand should be ignored

_Explanation:_ Exceedance in both raw and final water shows the existing treatment is not removing the determinand; treatment must be installed or optimised, and the determinand added to the risk-defined monitoring programme.

**Q6.** Under the prescribed programme, the disinfectant residual in final water is monitored at minimum:

- A. Once a year
- B. Once per shift  ✅ (correct)
- C. Once a month
- D. Never

_Explanation:_ Prescribed monitoring requires the disinfectant residual to be checked once per shift (an eight-hour work period) on final water, and fortnightly in the distribution system — it is a frontline indicator that disinfection is holding.

**Q7.** A town of 200 000 people falls in the 100 000–500 000 band (1 per 10 000 head + 11 additional). The minimum E. coli samples per month in distribution is:

- A. 20
- B. 31  ✅ (correct)
- C. 11
- D. 200

_Explanation:_ 200 000 ÷ 10 000 = 20, plus 11 additional samples = 31 samples per month. Sampling should increase further during the rainy season.

**Q8.** Under the risk-defined programme, chronic-health risk determinands are monitored at minimum:

- A. Daily
- B. Weekly
- C. Monthly  ✅ (correct)
- D. Once per shift

_Explanation:_ Risk-defined frequencies scale with risk: chronic-health determinands are monitored monthly on raw, final and critical distribution points, whereas acute-health chemical and operational determinands are monitored weekly.

**Q9.** When a single E. coli detection occurs in final water, the operator must:

- A. Wait for the annual compliance calculation
- B. Do nothing if the yearly percentage is still high
- C. Only record it
- D. Take remedial action and non-routine follow-up sampling immediately, continuing until results are compliant  ✅ (correct)

_Explanation:_ Any acute-health microbiological exceedance triggers immediate response monitoring — remedial action plus non-routine follow-up sampling at increased frequency until results comply — regardless of how good the annual compliance percentage looks.

**Q10.** Risk-defined compliance for a determinand is calculated as:

- A. Total results minus failures
- B. The highest result recorded
- C. (Number of compliant results ÷ total number of results) × 100%  ✅ (correct)
- D. Compliant results ÷ population

_Explanation:_ Compliance is the percentage of compliant results: (compliant results ÷ total results) × 100%. It is worked out for each determinand and then classified against its risk category.

**Q11.** SANS 241-2 categorises distribution-system performance as:

- A. Excellent, Good or Unacceptable, by percentage compliance and population served  ✅ (correct)
- B. Pass or fail only
- C. A score out of 100
- D. Gold, Silver or Bronze

_Explanation:_ Performance is categorised as Excellent, Good or Unacceptable, with the percentage thresholds depending on the determinand’s risk category and whether the population served is above or below 100 000.

**Q12.** A Water Safety Plan, which SANS 241-2 requires, is best described as:

- A. A monthly lab report
- B. A catchment-to-tap risk management system built on HACCP and multiple-barrier principles  ✅ (correct)
- C. A list of chemical suppliers
- D. A turbidity log

_Explanation:_ A WSP is an integrated, preventive water-quality management system covering the whole supply chain from catchment to point of delivery, embracing hazard analysis (HACCP) and multiple-barrier principles; the SANS 241-2 monitoring and verification feed into it.

---

## POT-303 Legionella & Building Water Systems

| Field | Value |
|---|---|
| Course id | `c-pot-303` |
| Level | Advanced |
| Duration | 5 hrs |
| Prerequisites | POT-301 |
| Linked app tools | Service Report; LIMS; Cooling Tower |

**Summary:** Water leaving a treatment works may be perfectly compliant and still kill someone in a building three kilometres away. Legionella is not a treatment failure but a distribution and building-systems failure — amplified by warm water, stagnation, deposits and biofilm, and delivered by any system that makes a breathable aerosol. This Advanced course covers the organism and the disease it causes, the conditions that let it multiply, and why protozoa and biofilm make it so hard to kill. It then teaches control: the temperature scheme for hot and cold potable water systems, the design faults that defeat it, thermal disinfection and flushing, and the risk-assessed water management programme that ties it all together and proves control.

**Learning outcomes:**

- Distinguish legionellosis, Legionnaires’ disease and Pontiac fever, and identify who is most susceptible
- State the temperature ranges for Legionella dormancy, growth, optimal growth and thermal kill
- Explain how stagnation, deposits, biofilm and protozoa amplify and protect Legionella
- Identify the systems and design faults that generate the aerosol route of infection
- Apply the hot and cold potable water temperature control scheme, thermal disinfection and flushing regimes
- Build a risk-assessed water management programme covering growth risk, aerosol risk and human risk, with an auditable defect-action log

**Sources cited:**

- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.20, Legionella and Legionellosis
- The Nalco Water Handbook, 3rd ed. (Ed. Flynn, McGraw-Hill) — Ch.21, Water Management Programs for Engineered Water Systems

### POT-303 / m1: The disease (40 min)

_Module summary:_ Legionellosis, Legionnaires’ disease and Pontiac fever, who is susceptible, and the scale of the problem.

_Outline:_

- Legionellosis: two diseases, one genus
- Who is susceptible
- The scale of the problem

#### Lesson body (548 words)

##### Legionellosis: two diseases, one genus
Most organisms that live and grow in engineered water systems present **no significant health hazard**. *Legionella* is the exception. Of particular concern is **Legionella pneumophila serogroup 1**, which causes **over 90% of the legionellosis outbreaks that occur worldwide**.

**Legionellosis** is the umbrella term for all infections caused by *Legionella* bacteria, and it covers two very different illnesses.

**Legionnaires’ disease** is a serious infection of the respiratory system, first identified in **1976**. It is hard to distinguish from other bacterial pneumonias: **high fever, chills, headache, fatigue and muscle pain**, followed by a **dry cough** and, in most patients, **breathing difficulty**. Some develop **diarrhoea or vomiting**, or become **confused or delirious**. It develops **2 to 10 days after exposure** and can **persist for weeks, or be fatal if not treated properly**. Diagnosed early, it is **treatable with antibiotics**. Survivors of severe infection may suffer **weakness, poor memory and fatigue for months**, with **lung damage persisting even longer**.

**Pontiac fever** is the milder variant, named from a **1968 outbreak in Pontiac, Michigan**. It presents as a **flu-like illness** — headache, fatigue, fever, joint and muscle pain, sometimes nausea, vomiting and coughing. **No deaths have been attributed to Pontiac fever.** It is considered **similar to influenza rather than pneumonia**.

**Only a qualified healthcare professional can diagnose legionellosis.** Anyone with these symptoms should seek immediate attention from a physician. This course teaches water system risk management, not clinical diagnosis.

##### Who is susceptible
**Most people exposed to the bacteria do not become ill.** According to the CDC, **healthy people under 20 years of age generally do not become ill**, even if exposed. Healthy people over 20 can catch the disease, but it occurs far more often in the **elderly** and in those with common risk factors.

The age threshold varies between references from **over 40** to **over 65**. Additional risk factors include:
- **smoking**
- **cancer or a suppressed immune system**
- **lung or respiratory disease**, including **chronic obstructive lung disease** such as emphysema
- **liver or kidney failure**
- **heart disease**

This is not a complete list, and **only a qualified medical practitioner can properly assess an individual’s susceptibility**. Data from some regions suggests **men are more likely to contract the disease than women**, and **person-to-person transmission is unlikely**.

##### The scale of the problem
Case numbers are hard to pin down, because even when diagnosed the disease is **sometimes not reported**. Larger outbreaks attract publicity and get counted; **sporadic cases may go unreported**.

The **CDC** has estimated that between **8000 and 18 000 people are hospitalised in the United States each year** due to legionellosis. The **EU** estimates occurrence varying up to around **120 cases per million people**, depending on national reporting procedures. Both bodies believe the true figure is higher. Projecting the CDC value across the world population suggests **several hundred thousand cases of Legionnaires’ disease each year**.

Of these, about **20% are acquired during hospitalisation**, and **10 to 20% can be linked to larger outbreaks**. The **mortality rate is 5 to 20%** of those who contract the disease.

Two facts anchor everything that follows: **large outbreaks are uncommon, and the disease is deemed preventable.**

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — Legionella and Legionellosis (the disease, symptoms, susceptibility, Pontiac fever variant)._

---

### POT-303 / m2: The bacterium and how it thrives (50 min)

_Module summary:_ Where Legionella lives, temperature as the master variable, and the roles of stagnation, biofilm and protozoa.

_Outline:_

- Where Legionella lives
- Temperature: the master variable
- Stagnation, biofilms and protozoa

#### Lesson body (616 words)

##### Where Legionella lives
Engineered water systems become contaminated with *Legionella* for an unglamorous reason: **these bacteria are common in many natural waterways**, like **lakes and rivers**. They arrive with the water.

Once inside, they find homes. **Spas, decorative fountains, and even potable hot water systems** may be contaminated, and **all of these systems can provide adequate environmental conditions for the bacteria to survive and grow**.

This reframes the operator’s job. You are not trying to keep *Legionella* out — that battle was lost at the river. You are trying to **deny it the conditions to multiply**, and to **prevent the aerosol that delivers it to a lung**.

##### Temperature: the master variable
Warm water is the single most important growth factor, and the numbers are worth memorising:

- **Below 20 °C (68 °F)** — they **seldom grow**, and may lie **dormant**.
- **20 to 50 °C (68–122 °F)** — **growth and multiplication occur**.
- **35 to 45 °C (95–113 °F)** — **optimal growth**.
- **Above 60 °C (140 °F)** — they **do not survive**, and the temperature **kills** them, **if maintained for sufficient contact time**.

Dormant bacteria in cold water **begin to grow when the water temperature rises above 20 °C**. Note the gap between **50 °C** (top of the growth range) and **60 °C** (kill threshold): water sitting in that band does not grow the bacteria, but it kills them only slowly (hours at 50 °C, minutes at 60 °C), and it is exactly where badly-set water heaters sit.

##### Stagnation, biofilms and protozoa
*Legionella* survive and grow best under a **combination**: **warm water temperature together with stagnant conditions, deposits and biofilms**. **Stagnation, or water age, reduces biocide residual, reduces exposure of the organisms to the biocide, and promotes deposit formation** — which in turn allows complex biofilms to form and protozoa to grow.

Stagnant zones are familiar: **non-flowing or low-flow areas in a cooling tower basin, a water tank with low flow, or dead leg piping**. There **sediment, sludge, scale and iron deposits collect**, providing **inorganic and organic nutrients**.

But two subtleties defeat the simple story.

**First, stagnation is not the primary factor determining whether biofilm forms.** Biofilms also form on surfaces with **high water flow rates, such as heat exchanger tubes**; flow rate governs the **morphology and composition** of the biofilm, not its existence. On man-made surfaces, biofilms hold **a large majority of the microbial population**, with only a small part floating in the bulk water. The biofilm **facilitates nutrient and gaseous exchange** and **protects microorganisms not only from biocides but from periodic changes in physical conditions like temperature** — especially where surfaces are **scaled or corroded**.

**Second, *Legionella* are aerobic** — the water must contain some oxygen for them to grow. So **anaerobic stagnant areas may be less prone to *Legionella* growth** than areas with reasonable flow and oxygen content, **such as tower fill**. Stagnation alone does not predict risk.

Then there is the protozoan sanctuary. ***Legionella* can live inside specific amoebae and some protozoa as facultative parasites**, able to infest **at least 14 different species**, where they **thrive and multiply**. When conditions turn harsh, **certain protozoa form a cyst**, and ***Legionella* can survive inside those cysts** — which **makes control much more difficult in heavily contaminated water systems**, and may even allow survival **within airborne aerosols**.

The most striking conclusion: **it is now believed that adaptation to live within protozoa is what gives *Legionella* the ability to infect humans.** The organism learned to parasitise a single-celled predator, and in doing so learned to parasitise a human macrophage.

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — the bacteria, occurrence, conditions for growth and proliferation, role of biofilms, role of protozoa._

---

### POT-303 / m3: Sources of risk: the aerosol route (40 min)

_Module summary:_ Why breathable aerosols are the danger, which systems produce them, and how building systems amplify risk.

_Outline:_

- Why the aerosol is the danger
- The systems that generate aerosols
- How building water systems amplify risk

#### Lesson body (419 words)

##### Why the aerosol is the danger
Contaminated water only becomes dangerous when it becomes **breathable**. If the water contains *Legionella*, the systems that **produce aerosols, mists or sprays of fine water droplets that can be inhaled and penetrate deep into the lungs pose the greatest risk for infection**.

That single sentence sets the control priority. A tank of contaminated water that never aerosolises is a hazard waiting for a mechanism; a showerhead is the mechanism. Notice too what this means for a cooling tower: **it is the drift — liquid droplets carrying dissolved solids and organisms — not the evaporated vapour, that carries the risk.** The **Cooling Tower** tool’s drift calculation is therefore a Legionella control parameter, not merely a water balance term.

##### The systems that generate aerosols
**Cooling towers and evaporative condensers may be the most notorious systems, but they are not the only source** of legionellosis infections. Many others have the right characteristics and have been associated with Legionnaires’ disease:
- **whirlpool spas** that aerate or rapidly agitate the water;
- **hot and cold potable water systems with showerheads** or taps;
- **decorative fountains**;
- and other engineered systems that spray, mist or agitate.

The common feature is not the water’s purpose but its **droplet size and its route to a lung**.

##### How building water systems amplify risk
Here is the crucial point for anyone who works upstream in a treatment works. **Water supplied to a building is usually of potable water quality, and the level of *Legionella* contamination is expected to be at a very low level.** The water arriving is not the problem.

**Risk of legionellosis occurring from hot and cold potable water systems is amplified by failures in design and operation.** The building does the amplifying — warm storage, long pipe runs, dead legs, low turnover, deposits, and the aerosol at the outlet.

Some systems feed water **directly to an outlet**; others **store it in tanks before distribution**, and the use of storage tanks may be limited by local regulations. Many health authorities implement *Legionella* control policies precisely because they serve a **highly susceptible population** and recognise that **any water utility may pose a risk to health**.

A compliant SANS 241 result at the works, in other words, does not discharge the duty. The building is a treatment system in its own right — usually an unmanaged one.

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — sources of risk; Ch.21 — control scheme for hot and cold potable water systems._

---

### POT-303 / m4: Controlling hot and cold potable water (55 min)

_Module summary:_ The temperature control scheme, the design faults that defeat it, and thermal disinfection and flushing.

_Outline:_

- Keep hot water hot and cold water cold
- System design: tanks, heaters and dead legs
- Thermal disinfection and flushing

#### Lesson body (749 words)

##### Keep hot water hot and cold water cold
For hot and cold potable water systems, **the main risk reduction programme employed by many countries is control by temperature**, following a simple rule: **“keep hot water hot and cold water cold.”** And crucially, **proof is required to ensure that this simple control process remains active**.

The targets follow directly from the growth curve. The general growth range is **20 to 50 °C**, and temperatures of **25 to 42 °C (77–108 °F) provide an ideal growth environment and should be avoided as far as possible** within hot and cold potable distribution systems.

- **Hot water:** water heaters with storage tanks should **operate above 60 °C (140 °F)**, with hot water distribution **giving a temperature of 51 °C (124 °F) to the point of use or tap**. Storage capacity and rate of recovery should be selected to meet **normal fluctuations in demand**.
- **Cold water:** ideally **below 20 °C (68 °F)** to restrict bacterial activity. **In some countries incoming water is frequently above this temperature** — a live concern in South Africa — and in such cases **secondary disinfection should be considered**. **Climatic conditions may raise water temperature**, and this effect must be considered.

Where **high temperatures cannot be maintained** due to operating peculiarities or design — which happens in large, sprawling distribution systems where attaining the target is impractical without significant capital investment — **chemical disinfection should be considered as a remedial action**, and a **secondary disinfectant may be applied**. Whichever control method is used, **risk assessment is still the starting point**.

##### System design: tanks, heaters and dead legs
Temperature control is defeated by bad plumbing. The design faults to hunt for:

**Materials and fittings.** Distribution systems must be **installed by competent people using only approved fittings and materials**. Incorrect materials may contravene water supply regulations and **provide suitable habitat for microbiological activity** — certain materials support growth, for example **rubber sleeves within some flexible fittings**.

**Storage tanks.** Water entering a site is frequently stored in a tank, **which can be a source of contamination**, especially if tanks and other parts of the system are **not enclosed to prevent entry of foreign matter**. Tanks should be **constructed of materials that allow cleaning** and be **readily accessible for inspection and testing**. **Multilinked storage tanks should be avoided** where possible, and **tanks should not allow water to stagnate**. Size tanks to usage — in general, a **24-hour maximum storage**. Fit an **insect and vermin screen**, keep the **lid in good condition and tightly fitting**, keep the **water surface free of deposition**, and keep the **thermal insulation sound**.

**Water heaters.** Size them to meet demand and ensure they can heat their **entire contents** to the desired temperature. They are **prone to thermal stratification, with cooler water at the base** — and those cooler zones **are more likely to support growth** and must be **avoided or prevented**. Heaters become **scaled and contaminated with debris**; they should be accessible for cleaning, and **debris in the base purged to a suitable drain annually**. Alternatively, **point-of-use water heaters with minimal storage and low-temperature feed water are low risk** replacements.

**Accumulators.** If fitted, they should have **diaphragms accessible for cleaning**, since diaphragms have been **associated with supporting bacterial growth**.

**Dead legs.** Dead legs and low-flow zones **create a suitable habitat for *Legionella* to proliferate**. All such areas **should be avoided**, and those identified **removed from the system**.

##### Thermal disinfection and flushing
Two standing procedures.

**Thermal disinfection.** If a water heater or any substantial part of the system is **on standby**, the heater and recirculating water temperature should be **raised to 60 °C (140 °F) for at least one hour**, and **during this period each outlet should be flushed for five minutes**. This is a **pasteurisation of the water heater**.

**Flushing.** Where sections remain unused for long periods — the classic case is **an infrequently used shower in a hotel room** — **run good quality water through them to waste for several minutes, at least weekly**, or long enough to flush the **whole pipe length**. Where a section **has not been used or flushed**, a **disinfection procedure should be performed before use**. Where sections will stay unused indefinitely, **isolate them, and consider removing the piping and fixtures completely**.

Tanks should be **cleaned and disinfected if there is visual evidence of deposits, sludge or contamination**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.21 — control scheme for hot and cold potable water systems (system design factors, operational considerations)._

---

### POT-303 / m5: The water management programme (50 min)

_Module summary:_ Risk assessment across growth, aerosol and human risk; monitoring and proving control; cooling tower measures.

_Outline:_

- Assessing the risk
- Monitoring and proving control
- Cooling towers: cleaning and online disinfection

#### Lesson body (746 words)

##### Assessing the risk
A water management programme begins, as a Water Safety Plan does (POT-301), with **risk assessment**. Here it resolves into three questions:

- **Growth risk** — does this system provide the conditions for *Legionella* to multiply? Warm water in the 20–50 °C band, stagnation, deposits, biofilm, protozoa.
- **Aerosol risk** — can this system produce breathable droplets? Showerheads, spray taps, spas, fountains, cooling tower drift.
- **Human risk** — who is exposed, and how susceptible are they? A hospital, a care home or a hotel carries a very different human risk from a warehouse.

Risk is the product of all three. A system with high growth risk and no aerosol route is a different problem from a well-controlled cooling tower next to a hospital ward intake. **The risk assessment should identify all parts of the system that present a risk. If the risk cannot be eliminated, then a control programme is required.**

Note that some things you cannot change: **operating conditions favourable to growth may be impossible to alter**. But **design factors that produce stagnant conditions or allow collection of deposits may possibly be changed**, and **treatment to minimise biological growth in general also helps minimise the risk from *Legionella***.

##### Monitoring and proving control
Proactive management means nothing unless you can **prove it worked**. Monitoring programmes should be devised to ensure the treatment regime and the whole control programme **continue to reduce risk, and that control can be demonstrated**.

Typical tests, carried out **regularly, at least weekly**, and logged in **LIMS**:
- **system pH**
- **enumeration of general bacterial levels**, using for example **dip slides**
- **analysis of free halogen residual**
- **conductivity measurements**

For potable systems, the programme should **detail the control scheme, the tasks, the frequency of each task, and the specific location** — often by asset number — so records clearly identify **what work was done and where**. Record it through **Service Report**. **Water turnover within a tank on a typical day should be monitored annually**, because operational changes quietly alter water usage: a documented example is hospital staff switching to **alcohol gel** for hand hygiene to limit **MRSA**, which **reduced water usage and so increased water age and stagnation**. An infection control measure created a *Legionella* risk.

In South Africa, use **SANS 893-1** (risk management) and **SANS 893-2** (control of *Legionella* in water systems) as the local reference for the risk assessment and the control scheme.

**When control limits are not met**, a defined management process must follow: **undertake the remedial action; prove the action was effective in reducing the risk; and document the event.** This record — called in some countries a **defect/action log or escalation process** — details **all personnel responsible for each action** and all correspondence. Such systems **should be auditable**, and the review must **validate and verify that the programme has been effective**.

##### Cooling towers: cleaning and online disinfection
Cooling towers deserve their notoriety, and their own measures.

**Cleaning.** Give specific consideration to the **cleanliness of the tower fill**. If dirty, the **fill should be removed and physically cleaned or replaced**; in some countries fill removal is a **legislative requirement** unless cleanliness can be proven, and the **statutory duty holder must be made aware of that obligation**. **Borescopes** may serve as additional evidence of cleanliness. Where internals cannot be accessed, **in-situ cleaning** may be considered — but **the time to do the cleaning must be fully scheduled, and the process must not be compromised**. **Incomplete cleaning and disinfection programmes because of production pressures constitute a non-compliance in many countries**, and then **supplementary controls — increased monitoring or additional chemical treatment — are required**.

**Online disinfection.** For systems **continuously operated and unable to shut down** — heavy industry, large power stations — **online disinfection (also known as super chlorination) should be carried out every three months, or when results indicate a lack of control**. This typically involves **dosing the system to achieve 5 mg/L free residual oxidant for 5 or 6 hours**, depending on local requirements, **including the addition of a dispersant**. Automated dosing and monitoring are often favoured, and the objective is to **address the balance of risk by applying additional control factors** — typically **increased monitoring of key performance indicators and continuous biocide treatment** — which themselves **require proof of being effective**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.21 — assessment of risk (growth, aerosol and human risk), water management programme, review of control measures, records; SANS 893-1 and SANS 893-2._

---

### POT-303 / m6: Knowledge check (15 min)

_Module summary:_ 12 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 12 interactive MCQ spanning the prior modules

#### Quiz (12 questions, pass mark 70%)

**Q1.** Which organism causes over 90% of legionellosis outbreaks worldwide?

- A. Legionella pneumophila serogroup 1  ✅ (correct)
- B. Escherichia coli
- C. Pseudomonas aeruginosa
- D. Cryptosporidium parvum

_Explanation:_ Legionella pneumophila serogroup 1 causes over 90% of legionellosis outbreaks worldwide. Legionellosis is the umbrella term for all infections caused by Legionella bacteria, and includes both Legionnaires’ disease and Pontiac fever.

**Q2.** Pontiac fever differs from Legionnaires’ disease in that Pontiac fever:

- A. Is caused by a different genus of bacteria
- B. Is a milder, flu-like illness with no deaths attributed to it  ✅ (correct)
- C. Is more often fatal
- D. Only affects children

_Explanation:_ Pontiac fever, named from a 1968 outbreak in Pontiac, Michigan, is a less serious flu-like illness — headache, fatigue, fever, joint and muscle pain — and no deaths have been attributed to it. It is considered similar to influenza rather than pneumonia.

**Q3.** According to the CDC, which group of people generally does not become ill even when exposed to Legionella pneumophila?

- A. Smokers
- B. Healthy people under 20 years of age  ✅ (correct)
- C. Hospital patients
- D. People over 65

_Explanation:_ Most people exposed do not become ill, and healthy people under 20 generally do not become ill. Risk rises with age and with factors such as smoking, cancer or immune suppression, lung disease, and liver, kidney or heart disease. Only a qualified medical practitioner can assess an individual’s susceptibility.

**Q4.** The mortality rate among people who contract Legionnaires’ disease is approximately:

- A. Less than 1%
- B. 5 to 20%  ✅ (correct)
- C. 50%
- D. Over 80%

_Explanation:_ Mortality is 5 to 20% of those who contract the disease, and individual susceptibility strongly affects both contracting it and surviving it. Roughly 20% of cases are acquired during hospitalisation. The disease is deemed preventable, which is why water management matters.

**Q5.** Legionella growth and multiplication occurs over which water temperature range?

- A. 0 to 15 °C
- B. 20 to 50 °C, with optimal growth at 35 to 45 °C  ✅ (correct)
- C. 60 to 80 °C
- D. Only above 60 °C

_Explanation:_ Growth occurs from 20 to 50 °C (68–122 °F), optimally at 35 to 45 °C (95–113 °F). They seldom grow below 20 °C and do not survive above 60 °C, provided that temperature is maintained for sufficient contact time.

**Q6.** Which statement about stagnation and biofilm is correct?

- A. Biofilm only forms in stagnant water
- B. Stagnation is not the primary factor determining whether biofilm forms — biofilm also forms at high flow, such as in heat exchanger tubes  ✅ (correct)
- C. Biofilm cannot form on scaled surfaces
- D. High flow prevents all microbial growth

_Explanation:_ Stagnation reduces biocide residual and promotes deposits, but it is not what determines whether biofilm forms; biofilm also forms at high flow rates. Flow rate influences the morphology and composition of the biofilm rather than its existence.

**Q7.** Because Legionella are aerobic bacteria, an anaerobic stagnant area of a system may be:

- A. The most dangerous location
- B. Less prone to Legionella growth than a well-oxygenated area with reasonable flow, such as tower fill  ✅ (correct)
- C. Impossible to disinfect
- D. Free of all biofilm

_Explanation:_ Legionella need oxygen to grow. Anaerobic stagnant areas may therefore be less prone to Legionella growth than areas with reasonable flow and oxygen content — a counterintuitive point that stops operators assuming stagnation alone predicts risk.

**Q8.** Why does the ability of Legionella to live inside protozoa matter so much?

- A. It makes the bacteria harmless
- B. It makes control harder — protozoan cysts protect Legionella through harsh conditions, and this adaptation is believed to give Legionella the ability to infect humans  ✅ (correct)
- C. It kills the protozoa
- D. It prevents biofilm formation

_Explanation:_ Legionella infest at least 14 species of protozoa as facultative parasites and can survive inside protozoan cysts when conditions turn harsh, making control difficult in heavily contaminated systems. It is now believed that adaptation to live within protozoa is what gives Legionella the ability to infect human cells.

**Q9.** The greatest risk of Legionella infection comes from systems that:

- A. Store water in sealed tanks
- B. Produce aerosols, mists or fine sprays that can be inhaled deep into the lungs  ✅ (correct)
- C. Operate above 60 °C
- D. Carry water at high pressure

_Explanation:_ Infection occurs by inhaling fine droplets that penetrate deep into the lungs. Cooling towers and evaporative condensers are the most notorious sources, but whirlpool spas, decorative fountains, and hot and cold potable water systems with showerheads are all implicated. Person-to-person transmission is unlikely.

**Q10.** A hot water system stores water at 55 °C and delivers 46 °C at the tap. Assessed against the control scheme, this system:

- A. Meets both targets
- B. Fails both targets — storage should exceed 60 °C and distribution should deliver 51 °C — and the 46 °C tap sits inside the 20–50 °C growth range  ✅ (correct)
- C. Meets the storage target but not the tap target
- D. Is safe because 55 °C exceeds 50 °C

_Explanation:_ Water heaters with storage tanks should operate above 60 °C, with distribution delivering 51 °C to the point of use. At 55 °C the store neither kills reliably nor accounts for thermal stratification at the heater base, and a 46 °C tap lies within the growth range. Sanity-check: 55 °C is above the 50 °C growth ceiling but below the 60 °C kill threshold — the gap between those two numbers is exactly where complacency lives.

**Q11.** Thermal disinfection of a hot water system on standby involves:

- A. Raising the heater and recirculating water to 60 °C for at least one hour, flushing each outlet for five minutes  ✅ (correct)
- B. Chilling the system below 20 °C
- C. Draining the tank and leaving it dry
- D. Dosing 5 mg/L chlorine for 6 hours

_Explanation:_ This pasteurisation of the water heater raises the heater and recirculating water to 60 °C (140 °F) for at least one hour, with every outlet flushed for five minutes during that period. Super-chlorination to 5 mg/L free residual oxidant for 5–6 hours is the separate online disinfection procedure used on cooling systems.

**Q12.** When a monitoring control limit is not met, the water management programme requires that you:

- A. Wait for the next scheduled review
- B. Undertake remedial action, prove the action was effective, and document the event in an auditable defect/action log  ✅ (correct)
- C. Increase the biocide dose and say nothing
- D. Shut the building

_Explanation:_ A defined management process must follow: take remedial action, prove it reduced the risk, and document the event. The defect/action log or escalation process records who is responsible for each action and all correspondence, and must be auditable so that the review can validate and verify that the programme has been effective.

---

