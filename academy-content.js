/* ============================================================
   HADRON ACADEMY — Lesson body content.
   Keys are 'courseId/moduleId' (matching academy.js COURSES[].modules[].id).
   Body uses tiny markdown (## h3, ### h4, blank-line paragraphs,
   - bullet, **bold**, _italic_, `code`).

   Sources cited per lesson follow the references uploaded by the user:
   WRC TT 265/06 — Handbook for the Operation of Water Treatment Works
   (Schutte 2006); Drinking Water Management (DWS 2024); Rand Water —
   Introduction to Water Treatment; Nalco Water Handbook (3rd ed., 2024
   compress); Chlorine Handling Information Pack; Basic Chemistry of
   Chlorination (USEPA); Paint Detack Treatment Guide; Food & Beverage
   Effluent Guide; Dissolved Air Flotation manual; Leopold filter manual
   (P. Leopold); WHO/UNICEF Climate-Resilient Water Safety Plan training
   manual; WISA 2008 P112 — Plant Operations.
   ============================================================ */

window._ACADEMY_BODIES = {

  /* ════════════════════════════════════════════════════════════════
     TRACK 1 — POTABLE WATER
     ════════════════════════════════════════════════════════════════ */

  /* ───── POT-101 — Introduction to Drinking Water Treatment ───── */

  'c-pot-101/m1': `## The water cycle and where contamination enters

Every drop you treat has been somewhere first. Rain falls onto a catchment, runs over rooftops, roads, farmland and informal settlements, picks up nutrients, microbes and chemical run-off, and ends up in a river, dam or aquifer. Groundwater spends months to centuries underground, dissolving minerals from the rock — calcium, magnesium, iron, sometimes nitrate from agriculture and uranium from natural deposits. By the time water arrives at the works, it carries the entire history of its catchment.

The treatment plant's job is to take whatever the catchment hands you and turn it into water that is _safe_ (no immediate health risk), _wholesome_ (palatable, odour-free, doesn't stain) and _stable_ (doesn't corrode pipes or scale them up).

## Public-health goals: acute vs chronic risk

Two categories of harm drive every standard:

- **Acute risk** — pathogens (E. coli, _Vibrio cholerae_, hepatitis A, _Cryptosporidium_) that make people sick within hours to days. Even one bad day at the plant can produce an outbreak.
- **Chronic risk** — chemicals (fluoride, lead, arsenic, nitrate, disinfection by-products) that cause harm only after months or years of exposure. The plant can't see the consequence today, so the standard demands continuous compliance.

Aesthetic problems (taste, odour, colour, hardness) are non-toxic but still cause public mistrust — unhappy customers buy bottled water and stop trusting your plant.

## SANS 241:2015 vs WHO guidelines

The South African standard SANS 241:2015 is the legally binding minimum. It splits determinands into four risk classes — _acute health_, _chronic health_, _aesthetic_, _operational_ — each with maximum allowable limits and a sampling frequency tied to the population served. The WHO _Guidelines for Drinking-water Quality_ (4th ed.) is the international reference SANS draws from. Where SANS is silent (e.g. a new emerging pollutant), look to WHO.

_Source: WRC Handbook (Schutte 2006), Ch A2; SANS 241:2015 Parts 1 & 2; WHO 4th ed._`,

  'c-pot-101/m2': `## Surface water — variability, algae and NOM

Rivers and dams are the most common raw-water source in South Africa. Their defining feature is _variability_: turbidity can swing from 5 NTU on a calm winter day to 5 000 NTU after a storm. Algal blooms in eutrophic dams produce taste-and-odour metabolites (geosmin, MIB) and, more dangerously, cyanotoxins like microcystin. Natural organic matter (NOM) — humic and fulvic acids leached from soil — gives water its yellow-brown tea colour, demands coagulant and chlorine, and produces THMs and HAAs when chlorinated.

The operator's first job on surface water is to know the source: where does the intake sit, how does turbidity behave seasonally, when does the dam stratify and turn over, what are the upstream landowners doing?

## Groundwater — hardness, iron, manganese, nitrate

Groundwater feels easier — it's microbiologically clean, low turbidity, stable from one day to the next. The traps are dissolved minerals:

- **Hardness** (Ca²⁺ + Mg²⁺) above 300 mg/L scales kettles and ruins geysers
- **Iron** above 0.3 mg/L stains laundry orange the moment it oxidises
- **Manganese** above 0.1 mg/L stains everything black. That is the SANS 241 aesthetic limit; the chronic-health limit is 0.4 mg/L
- **Nitrate** from agriculture above 11 mg/L (as N) causes blue-baby syndrome
- **Fluoride** in dolomitic and igneous regions can naturally exceed 1.5 mg/L
- **Uranium** in some Karoo and West Rand boreholes is regulated at 0.03 mg/L

Each of these needs targeted treatment — aeration + filtration for Fe/Mn, ion exchange or RO for nitrate, blending or RO for U.

## Reuse — direct and indirect potable

Cape Town and Beaufort West have demonstrated that water-scarce cities will eventually need to drink their own treated effluent. _Indirect potable reuse_ blends advanced-treated effluent into a dam first; _direct potable reuse_ feeds it straight into the distribution system. Both demand a multi-barrier train (MBR + RO + advanced oxidation + GAC + chlorination) and a level of monitoring and operator competency well beyond a conventional works.

## Catchment management

The cheapest treatment is the one you don't have to do. Protecting the catchment — buffering riparian zones, regulating land-use, stopping sewer discharge upstream — keeps NOM, microbial and chemical loads down and the chemistry of the works simpler.

_Source: WRC Handbook Ch A1; Rand Water — Introduction to Water Treatment (Module 2); Drinking Water Management (DWS 2024) Ch 3._`,

  'c-pot-101/m3': `## The block diagram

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

## Direct filtration vs conventional vs DAF-conventional

Three common variations:

- **Conventional** — full coagulation → flocculation → sedimentation → filtration. Best for variable, high-turbidity surface water.
- **Direct filtration** — coagulation → in-line floc → filtration only. Works on low-turbidity (< 10 NTU), low-colour raw water; about 30 % cheaper to build.
- **DAF + filtration** — coagulation → DAF → filtration. Best for algae-heavy, low-density floc waters where settling is poor.

## Membrane and hybrid trains

Microfiltration (MF) and ultrafiltration (UF) replace conventional clarification + filtration in one footprint, deliver ≤ 0.1 NTU permeate every minute of the day, and are the de-facto choice for new small-to-medium plants. Nanofiltration removes hardness and NOM. RO is reserved for desalination and reuse. Hybrid trains pair UF with conventional pre-treatment to handle bad raw water.

## Storage and contact time

The clear well does double duty: it provides _Ct_ for disinfection (concentration × contact time) and acts as a buffer between the works and the network. Well-baffled clear wells get a t10/T ratio of about 0.7; unbaffled ones drop to about 0.1 and the operator has to dose more chlorine for the same kill.

_Source: WRC Handbook Part B; Rand Water Module 3._`,

  'c-pot-101/m4': `## The pre-shift walk-down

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

## Sample regimen

The lab gets two streams of samples: _operational_ (high-frequency, turbidity / pH / residual Cl on every shift) and _compliance_ (full SANS 241 panel weekly, monthly or quarterly depending on population served). Operational samples drive day-to-day decisions; compliance samples prove to the regulator the standard was met.

## The logbook

A logbook is a legal record. Time-stamp every entry, sign every page, never tear out a page, never write in pencil. If a court of inquiry asks you in two years what you dosed at 04:30 on a Tuesday morning, the logbook must answer. Counter-sign the hand-over with the incoming shift — that signature transfers responsibility.

## Escalation: when to phone

Three tiers:
1. **Internal** — process upset that can be fixed on shift; supervise and log
2. **Manager** — exceedance of operational limit or extended chemical-feed failure; phone within 15 minutes
3. **Regulator + public-health authority** — exceedance of a SANS 241 acute-health limit (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, or water unfit for consumption; immediate notification and consideration of a public notice (a boil-water notice for microbial risk; a do-not-drink advisory for chemicals and cyanotoxins)

_Source: WISA 2008 P112 — Plant Operations; WRC Handbook Ch C2._`,



  /* ───── POT-201 — Coagulation, Flocculation & Sedimentation ───── */

  'c-pot-201/m1': `## Why colloids float around forever

A colloid is a particle small enough (1 nm – 1 µm) that thermal motion of water molecules keeps it suspended indefinitely. Clay, silt, bacteria, viruses, NOM macromolecules, oil droplets — all colloids. In raw water they carry a negative surface charge. Because every particle has the same charge, they repel each other and refuse to come together. Left alone, your raw-water sample will still be turbid in a year.

This is the core problem of clarification: not removing big particles (those settle by themselves), but _persuading colloids to attach to each other_ so that the agglomerate is big and dense enough to settle or filter out.

## Zeta potential and the electrical double-layer

A negatively charged colloid attracts positive ions from the surrounding water. Right at the surface those counter-ions are tightly bound (Stern layer); a little further out they are loosely associated and shaded by thermal motion (diffuse layer). Together they form the _electrical double-layer_. The voltage you measure at the boundary between the bound and the diffuse layer is the **zeta potential** — typically –20 to –30 mV in South African surface water.

Coagulation works by knocking that zeta potential close to zero so the inter-particle repulsion disappears.

## Four ways to destabilise a colloid

1. **Double-layer compression** — add a high-ionic-strength salt; the diffuse layer collapses and zeta potential drops. Works in seawater; not the route used in drinking water.
2. **Charge neutralisation** — add a multivalent positive ion (Al³⁺, Fe³⁺, cationic polymer). It adsorbs onto the negative surface and neutralises it. The classic alum / ferric mechanism.
3. **Sweep coagulation** — overdose alum or ferric so it precipitates as a voluminous Al(OH)₃ or Fe(OH)₃ floc; colloids get caught up in the precipitate as it settles. Uses 30–60 mg/L alum.
4. **Bridging** — add a long-chain polymer that adsorbs onto multiple colloids simultaneously, physically linking them. Anionic and non-ionic polymers act this way.

Most plants run a **dual programme** — a primary coagulant (alum, ferric or PAC) that destabilises by charge neutralisation + sweep, and a secondary polymer that bridges the destabilised particles into bigger, denser floc. The optimum dose for each is found by jar-test, _not_ by formula.

_Source: WRC Handbook Ch B1; Rand Water Module 4; Bratby — _Coagulation and Flocculation in Water and Wastewater Treatment_._`,

  'c-pot-201/m2': `## Alum (aluminium sulfate)

Cheap, widely available, lowers the pH (it uses up alkalinity). Dose 5–60 mg/L as product (commercial alum is close to Al₂(SO₄)₃·14H₂O). Optimum coagulation pH 5.8–7.5. Each 1 mg/L of alum destroys ≈ 0.5 mg/L of alkalinity, so soft / low-alkalinity water needs lime co-dose. Aluminium residual in finished water must stay < 0.3 mg/L (SANS 241 operational).

## Ferric chloride / ferric sulfate

Higher coagulant cost than alum but stronger over a wider pH window (4–10) and better at NOM removal — important for THM control. Ferric makes a denser, faster-settling floc. Side effects: orange tint to the floor, iron stain on concrete, and you need careful pump material selection (Hastelloy or PVC-lined steel).

## PAC (polyaluminium chloride)

Pre-polymerised aluminium with chloride / hydroxide ligands. Uses less alkalinity than alum, broader optimum pH window (5–9), works in cold water (< 5 °C) where alum struggles, and lower aluminium residual. About 30 % more expensive but typically 10–20 % less dose needed. Most new SA plants now run PAC as primary.

## Organic polymers (polyelectrolytes)

- **Cationic** (poly-DADMAC, polyamine) — primary coagulant on low-turbidity water, partial replacement for alum
- **Anionic** (polyacrylamide–acrylate copolymer) — bridging flocculant, dosed at 0.1–1 mg/L after the primary
- **Non-ionic** (polyacrylamide) — bridging in low-ionic-strength water

Polymers are powerful — overdose produces _re-stabilised, sticky_ colloids that pass straight through the filter. Underdose and there's no bridging. The jar test is your only honest answer.

## Sludge and side-effects

Alum/ferric programmes generate hydroxide sludge — about 0.44 kg of dry solids per kg of alum (as dry Al₂(SO₄)₃·14H₂O), or about 2.9 kg per kg of iron dosed (as Fe), on top of the suspended solids removed from the raw water. Polymer programmes add comparatively little sludge. Sludge handling is _the_ bottleneck of many SA plants and a big driver of operational cost (the WRC Handbook has a chapter on it).

_Source: WRC Handbook Ch B1; Nalco Water Handbook Ch 8 (Coagulants & Flocculants)._`,

  'c-pot-201/m3': `## What a jar test actually proves

The jar test is the single most useful tool in clarification. In 30 minutes it answers: (1) what coagulant works on _this_ raw water _today_, (2) at what dose, (3) at what pH, (4) what polymer type and dose helps, (5) how fast does the floc settle. No projection software replaces it.

## Equipment and stock prep

Standard kit is a 6-paddle stirrer with one-litre square Phipps & Bird beakers. Stock solutions:

- Alum / ferric: 1 % w/v (10 g/L) — 1 mL added to 1 L beaker = 10 mg/L
- Polymer: 0.1 % w/v (1 g/L) — 1 mL = 1 mg/L (always pre-wet polymer; never dump dry)
- Lime / soda ash for pH adjustment: separate stocks 1 % each

## The dose ladder

A typical first-pass ladder for surface water at 50 NTU:
beaker 1 = 5 mg/L, 2 = 10, 3 = 20, 4 = 30, 5 = 45, 6 = 60 mg/L.

If turbidity is < 5 NTU, drop the ladder to 1–15 mg/L. If > 200 NTU, climb to 80 mg/L.

## The mixing programme

| Step | Speed | Time |
|------|-------|------|
| Rapid mix | 200 rpm | 1 min |
| Tapered floc | 60 → 30 rpm | 15 min |
| Settle (paddle out) | — | 20 min |

Pull samples 2 cm below the meniscus, measure NTU and UV-254. The lowest NTU + UV-254 within an acceptable settled-time window is the optimum dose. Don't pick the very first beaker that hits 0.5 NTU — you want the dose at which the system is _robust_, not just at minimum.

## Confirming with full-scale

A jar test is a sanity check, not gospel. Always confirm jar-test optimum at the works by stepping plant dose toward it, watching settled-water turbidity for 4–6 hours. Floc behaviour at 200 m³/h is never quite what 1 L beakers showed.

_Source: WRC Handbook Ch B1.4; Rand Water Coagulation Practical (Lab Manual)._`,

  'c-pot-201/m4': `## What G·t actually means

The intensity of mixing is measured by the velocity gradient _G_ (s⁻¹) — essentially how violently neighbouring water layers shear past each other. Camp & Stein's equation:

  G = √(P / (μ · V))

where P is power input (W), μ is dynamic viscosity (Pa·s), V is tank volume (m³).

G·t (the dimensionless product of G and contact time) controls whether floc forms, grows or shears apart.

## Targets

| Stage | G | Time | G·t |
|-------|---|------|-----|
| Rapid mix | 700–1000 s⁻¹ | 30–60 s | 21 000 – 60 000 |
| Floc 1 | 70 s⁻¹ | 8 min | 33 600 |
| Floc 2 | 50 s⁻¹ | 8 min | 24 000 |
| Floc 3 | 30 s⁻¹ | 8 min | 14 400 |

The _tapered_ floc design — high G first to grow many small floc, lower G later so they don't shear apart — gives the densest, fastest-settling floc.

## Sizing the impeller

For a paddle flocculator with paddles:

  P = 0.5 · Cd · ρ · A · v_rel³

where Cd ≈ 1.8, A = paddle area, v_rel = relative velocity between paddle and water (typically 0.75 × paddle tip speed). For axial-flow turbines:

  P = Np · ρ · n³ · D⁵

where Np is power number from manufacturer (1–6 typical), n = rev/s, D = impeller diameter.

Plug into Camp's equation, solve for the impeller speed that gives the target G.

## Common G·t mistakes

- Skipping the rapid mix and going straight from coagulant injection to flocculator → poor charge-neutralisation, big polymer demand
- Single-stage floc at constant G → either too much shear (small floc) or too little growth (loose floc)
- Over-baffling the rapid mix → dead zones, plug-flow rather than complete-mix
- Variable plant flow → at low flow a fixed-speed flocculator mixes for longer (G·t rises and floc can break), while a baffled, hydraulic one loses G; consider VSDs or a step-down train

_Source: WRC Handbook Ch B1.5; Kawamura — Integrated Design and Operation of Water Treatment Facilities._`,

  'c-pot-201/m5': `## The three contenders for clarification

After flocculation the water needs the floc taken out before filtration. Three approaches dominate:

### Conventional sedimentation
Floc settles by gravity in long, shallow rectangular or large circular tanks. Surface overflow rate (SOR) — the design parameter — is m³/m² · h, equivalent to the upflow velocity a particle has to overcome. Horizontal-flow tanks are designed for an SOR of about 1–2 m/h, with a detention time of usually 2–4 h. Efficient, robust, large footprint.

### Plate / lamella settlers
Tilted plates inside the basin reduce the settling distance from metres to centimetres. Effective SOR climbs to 5–10 m/h, footprint shrinks 3–5×. Trade-offs: more sludge build-up between plates, harder to clean, sensitive to high solids. Widely used for retrofit / upgrade where land is scarce.

### Sludge-blanket (solids-contact) clarifiers
Up-flow design with the floc held suspended as a fluidised "blanket". Incoming raw water passes through the blanket, which acts as a contact zone — colloids stick to the blanket and the clear effluent overflows the top. SOR up to 4 m/h on a stable blanket. Excellent for waters with consistent turbidity; intolerant of swings.

## When DAF beats sedimentation

Dissolved Air Flotation reverses gravity — instead of settling solids, it floats them on microbubbles of 10 to 100 µm. DAF wins when:

- floc is low-density (algae, NOM-rich water, oily emulsions)
- the raw water has low turbidity but carries algae or colour, so the floc is too light to settle
- footprint is constrained (DAF rate 10–15 m/h vs sedimentation 1–2)
- cold water (< 8 °C) — settling slows; DAF doesn't care

DAF is more capital-intensive (saturator, recycle pump, release nozzles) but the floor area saving usually wins on new plants where the source is a eutrophic dam.

_Source: WRC Handbook Ch B2; Nalco Water Handbook Ch 22 (plate clarifiers); Tetteh (2018), DAF MEng dissertation, DUT, Ch 2; Bratby Ch 7._`,

  'c-pot-201/m6': `## Setting up the worked example

The Hadron Coagulants Calculator does this in 30 seconds, but the operator must understand what's happening underneath.

**Plant data:**
- Plant flow: 0.5 ML/d = 500 m³/d = 20.83 m³/h
- Target dose (from jar test): 35 mg/L of polyaluminium chloride, as active
- Product strength (active): 18 % w/w
- Product density: 1.20 kg/L
- Operating hours: 24 h/day

## Daily and monthly active mass

Daily active dose:
  500 m³/d × 35 g/m³ = 17 500 g/d = 17.5 kg/d (active)

Monthly = 17.5 × 30 = 525 kg/month (active).

## As-delivered product flow

The 18 % w/w strength means 18 g of active per 100 g of product, so:
  Daily as-delivered mass = 17.5 / 0.18 = 97.2 kg/d
  Daily as-delivered volume = 97.2 / 1.20 = 81.0 L/d
  Hourly pump flow = 81.0 / 24 = 3.38 L/h

## Pump calibration target (mL/min)

  3 380 mL/h ÷ 60 = 56 mL/min

Catch in a measuring cylinder for one minute on the pump's discharge — that's your verification.

## Sanity-check against jar test

The jar-test optimum was 35 mg/L. If the operator dialled in 56 mL/min and the settled-water turbidity is _higher_ than the jar showed at 35 mg/L, something else is wrong: the pump may be cavitating, the stock may have aged, or raw-water chemistry has shifted since the jar was run. Re-jar-test.

## Operator habits

- Re-jar-test at minimum weekly, more often after rainfall events
- Log dose, settled NTU and final turbidity on every shift
- Replace pump tubing on schedule (peristaltic) or check diaphragm condition (diaphragm)
- Flush the dosing line if changing products

_Source: WRC Handbook Ch B1.6; Hadron Coagulants Calculator user guide._`,

  /* ───── POT-202 — Filtration: Sand, Multimedia & Leopold ───── */

  'c-pot-202/m1': `## Why filter at all

Settling tanks remove the bulk of the floc, but ≥ 1 NTU residual is normal and ≤ 0.3 NTU is required for safe disinfection. Filtration is the polishing step that bridges that gap. It also captures pathogens that survived clarification — _Cryptosporidium_ and _Giardia_ in particular, which SANS 241 requires to be not detected in 10 L. Design guidance such as the USEPA rules credits well-run filtration with 2 to 3 logs of removal.

## Rapid sand filter

The original. A bed of 0.7–1.2 m of silica sand (effective size 0.5–0.7 mm, uniformity coefficient < 1.7) on a gravel support. Rate 5–8 m/h. Run lengths 24–72 h. Backwashed by reversing the flow: after air scour a water rate of 12–30 m/h is enough, while a water-only wash needs 36–55 m/h (see m2). Cheap, robust, well-understood. Limitation: the surface clogs first, head loss climbs sharply, and most of the bed depth is wasted as a sterile zone.

## Dual-media (anthracite + sand)

A 0.5 m cap of anthracite (effective size 1.0–1.2 mm) on top of a 0.3 m sand layer. The coarser, less dense anthracite sits on top; the finer, denser sand sits below. Floc penetrates _into_ the bed before clogging the surface, so the head loss curve is gentler and run lengths grow to 36–96 h. Dominant choice for new plants in SA.

## Multimedia (anthracite + sand + garnet)

Three-layer bed (1.0 mm anthracite + 0.5 mm silica + 0.3 mm garnet). The deepest layer is the densest and finest — depth filtration follows the natural pore-size gradient. Rate 8–15 m/h achievable, run lengths longer still. Capital and replacement cost higher; mainly used where filtration rate is the limiting factor.

## Slow sand filter

A different process — 0.5–1.0 m of fine sand (effective size 0.15–0.3 mm) operating at 0.1–0.2 m/h. The biological _schmutzdecke_ on the surface does most of the work — bacteria, protozoa and a thin gel layer. No coagulant, no backwash; you scrape the top 20 mm off every 1–6 months. Well suited to small communities with raw water < 10 NTU, low-energy and operator-friendly. Just needs land.

_Source: WRC Handbook Ch B3; Rand Water Module 5._`,

  'c-pot-202/m2': `## Why the underdrain matters

The underdrain has two jobs: collect filtered water on service, and distribute backwash water + air uniformly across the whole bed. A bad underdrain produces dead zones (channels of unwashed media), preferential flow on service (turbidity breakthrough), or media loss to the trough.

## Nozzle floors and Leopold blocks

Nozzle floors (typically 20–50 nozzles per m²) are the most common underdrain in South Africa. Block underdrains such as Leopold are an alternative. Leopold-type plastic blocks bolt to the filter floor in modular sheets, with a low-flow plenum below. Two-stage flow path: water enters the plenum, then percolates upward through media-retaining slots in the block top. Distribution non-uniformity is < 5 % across a typical 25-50 m² cell.

Variants: Type S (slotted top), Type SL (low-profile), Type Universal (gravel-less for shallow filters).

## Gravel layers (or no gravel)

Traditional rapid-sand filters use 200–300 mm of graded gravel between the underdrain and the sand to prevent media migration. Gravel-less floors need openings finer than about 0.5 mm (WRC); Leopold blocks achieve this with a media-retaining cap on the block. Going gravel-less — saves 200 mm of bed depth and avoids the long-term problem of gravel mounding during repeated backwash.

## Air scour

Older designs, mainly in the USA, used water-only backwash at high rates. South African practice uses _air scour first_, at about 18–36 m/h for 1–3 minutes, to break up surface mud-balls. Longer is no better, because the air starts to form channels. Some designs then run air + water together, kept below fluidisation. Finally, wash with water at 12–30 m/h, depending on the sand size, until the wash water runs clear. The bed is seldom expanded by more than 10 %. Air scour uses less wash water and cleans the bed far better than water alone.

There are two designs. Never mix their rates:

| Step | Air-scour wash (most SA sand filters) | Fully fluidised wash (many dual and multimedia filters) |
|---|---|---|
| Air alone | 18–36 m/h for 1–3 min | 54–90 m/h for 2–4 min |
| Air and water together | Coarse sand only (over 0.9 mm): air 50–60 m/h, water 10–15 m/h | Only if the filter was designed for it |
| Water alone | 12–30 m/h until clear | 36–55 m/h for 5–8 min |
| Bed expansion | Seldom over 10 % | About 20–30 % |

The design manual of your own filter comes first. Air at the high rates can disturb a gravel layer, so it needs an underdrain made for it.

## Wash troughs and rise rate

Wash troughs sit 250–400 mm above the unexpanded bed. Backwash water carries solids up to the trough lip and overflows to waste. With air scour, the water wash rise rate is about 0.2–0.5 m/min (12–30 m/h) — too low and solids settle back; too high and media washes over the lip. Trough geometry (V-notch vs flat) and spacing matter for even collection.

_Source: WRC Handbook Ch B3 and Ch C2; Nalco Water Handbook Ch 6; Xylem Leopold underdrain literature; Kawamura Ch 6._`,

  'c-pot-202/m3': `## Three reasons to take a filter off-line

1. **Time-based** — fixed run length (e.g. 48 h)
2. **Head-loss based** — when terminal head loss is reached (typically 2.4 m on a gravity filter, or 0.5–0.7 bar on a pressure filter)
3. **Turbidity-breakthrough** — when filtered turbidity rises through 0.3 NTU (some plants 0.1 NTU for _Crypto_ removal)

The earliest of the three triggers wins. A well-designed filter usually hits head loss before breakthrough, but operationally you should monitor both.

## Reading a filter profile

Plot turbidity and head loss against run time:

- **Healthy filter** — flat low turbidity with a slow rise in head loss
- **Surface-clogged** — head loss climbs sharply, turbidity stays flat (bed is filtering, surface needs backwash)
- **Breakthrough** — turbidity rises fast at constant head loss (bed depth is exhausted)
- **Negative head** — head loss exceeds water depth above sand; air comes out of solution and binds the bed

If you see breakthrough _before_ head loss limit, your media is too coarse or run rate is too high.

## Filter ripening

For 5–15 minutes after backwash, the cleaned filter shows elevated turbidity (the so-called _ripening peak_) — chemical residuals and stranded solids flush out as new floc layers establish. Plants that must control _Cryptosporidium_ run **filter-to-waste**: divert ripening water to drain, return to service only when filtered turbidity is < 0.2 NTU.

## The 0.3 NTU rule

The USEPA surface water treatment rules require combined-filter-effluent turbidity of ≤ 0.3 NTU in 95 % of monthly readings, and the Long Term 2 rule gives extra _Cryptosporidium_ credit for ≤ 0.15 NTU. SANS 241-1:2015 sets an operational limit of 1 NTU and an aesthetic limit of 5 NTU, but good practice is well below both — many utilities run a 0.3 NTU target.

_Source: WRC Handbook Ch B3.5; USEPA surface water treatment rules (IESWTR, LT2ESWTR); SANS 241-1:2015._`,

  'c-pot-202/m4': `## Mud-balls

Symptom: head loss climbs slowly even on a fresh bed; backwash water comes off cloudy with chunks. Cause: insufficient air scour, low backwash rate, or coagulant-laden floc cementing media grains together. Fix: stronger air scour, longer total backwash time, occasionally a chemical "washdown" with chlorine or caustic in the backwash water.

## Air binding (negative head)

Symptom: filtered flow drops, you can hear bubbles from the bed during a run. Cause: head loss exceeds the static water column over the sand, so dissolved gas comes out of solution inside the bed. Fix: keep filter level high enough that the water column above sand always exceeds head loss; reduce run length; consider raising the wash trough.

## Channelling and short-circuiting

Symptom: turbidity breakthrough at unusually low head loss, but only on certain filters. Cause: poor underdrain distribution, side-wall short-circuit, or media migration leaving open paths. Fix: probe the bed with a long rod for soft spots; consider a complete backwash + air scour cycle, or a "double backwash" to redistribute media.

## Slow-sand schmutzdecke

For slow sand filters: when filtered turbidity climbs slowly over weeks or filter rate drops at constant head, scrape the top 20 mm of sand. The scraped sand is washed and re-deposited bottom-of-bed at the next major service (every 5–10 scrapings). The schmutzdecke recovers over 1–2 weeks ("ripening").

## Side-wall cracking

On gravity filters, you may see the media pull away from the side walls — a 5–10 mm crack runs around the perimeter. Cause: backwash flow short-circuits up the wall; can be a sign of filter wash trough mis-installation. Fix: re-level troughs, increase air scour at the start of backwash to lift the perimeter.

_Source: WRC Handbook Ch B3.6 (trouble-shooting); Hadron site reports._`,

  'c-pot-202/m5': `## Walking a filter from start to finish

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

**Backwash sequence (typical sand filter with air scour; use your own filter's design rates, see m2):**
1. Drain to just above the sand
2. Air scour 18–36 m/h × 2–3 min — mud-ball break
3. Wait about 1 min for trapped air to escape, so that media is not thrown into the trough
4. Water only, opened slowly, 12–30 m/h until the wash water runs clear
5. Refill, ripen, and return to service

Total backwash water ≈ 1–3 % of plant production.

## Verification

After backwash, take a sample at the underdrain — a clean sample = clean bed. Filter run begins again.

_Source: WRC Handbook Ch B3.7; Operator drill cards (Rand Water training)._`,

  /* ───── POT-203 — Coagulant Blends: Selection, Dosing & Plant Trials ───── */

  'c-pot-203/m1': `## The single-coagulant trade-off
Every primary coagulant comes with a catch, and the catch is what blends exist to fix.

**Metal salts — alum and iron.** They coagulate strongly, but aluminium sulphate is **acidic**: it consumes alkalinity, drops the pH, and usually needs **lime** for correction. Metal salts also generate a relatively **large volume of sludge**, because their cation-to-anion ratio is low.

**Polyaluminium chlorides (PAC) on their own.** Pre-hydrolysed aluminium fixes the pH and sludge problems, but — especially in sulphate-free grades — it tends to form **small flocs that settle slowly** and can **carry over** the clarifier into the filters. Clarity is excellent; settling is poor.

So one family is hard on pH and sludge; the other is gentle on both but builds weak floc. Neither is ideal alone.

## Best of both worlds
The fix is to **blend** a pre-hydrolysed aluminium with a **cationic polyelectrolyte** — a polyamine or polyDADMAC. In the blend:
- the **PAC** contributes a high degree of clarity and “sparkle”; and
- the **polyelectrolyte** contributes **floc size and settling rate**.

Because PACs are almost always limited by floc carry-over, they are **almost always used as a component of a formulated or blended product** rather than alone. The polymer covers exactly the weakness the PAC has.

## What a blend buys you
A well-chosen blend can deliver several wins at once:
- **less sludge**, from the high cation-to-anion ratio of the PAC component;
- **little or no lime**, because the blend is far less acidic than alum, which also **reduces post-precipitation** in reservoirs and the reticulation system;
- a **lower dose** for the same clarified water; and
- **larger, faster-settling floc** than the PAC alone could make.

These are the reasons a works moves from a straight metal salt to a formulated blend — not novelty, but lower sludge, lower lime cost and steadier clarification.

_Source: Chemistry of Wastewater Treatment (WRC, 2009), §5 (Polyaluminium chlorides) and §7 (Polyamines, polyDADMAC); Operation of Water Treatment Works (WRC), Coagulation and corrective actions._`,

  'c-pot-203/m2': `## Pre-hydrolysed aluminium: PACl and ACH
The inorganic backbone of most blends is a **pre-hydrolysed aluminium** — polyaluminium chloride (PACl) or, more concentrated, **aluminium chlorohydrate (ACH)**. Two properties make them valuable:
- a **high cation-to-anion ratio**, so they produce **significantly less sludge** than aluminium sulphate or an iron salt; and
- **low acidity**, so they have **little or no effect on pH**, sharply cutting the lime needed for correction and reducing post-precipitation downstream.

Their weakness is floc strength: PACs, particularly sulphate-free grades, make **small, slow-settling flocs**, which is why they are paired with a polymer.

## Cationic polyelectrolytes: polyamine and polyDADMAC
The organic partner is a **cationic polyelectrolyte** that neutralises charge and bridges particles into larger floc.
- **Polyamines** are clear aqueous solutions with a characteristic amine smell, usually sold at around **50% solids**.
- **PolyDADMACs** are made by polymerising DADMAC monomer into a ring structure carrying a positively charged nitrogen. They have a **higher molecular weight**, so on equal solids they are **much more viscous** — a polyDADMAC above ~30% solids is hard to pump, so it is sold at around **25%**. They carry **no amine odour** and are **non-hazardous**; an experienced operator can tell the two apart by smell alone.

Dose limits apply: accreditation bodies such as **NSF specify a maximum dose of about 20 mg/L for polyamines**.

## Other components and natural coagulants
Two further options round out the toolkit:
- **Sodium aluminate** is the unusual **high-pH** aluminium coagulant — there is no iron-based equivalent — useful where an alkaline coagulant is wanted, though it readily absorbs carbon dioxide and must be handled with care.
- **Natural coagulants** such as **chitin, sago and Moringa** can part-replace alum. Their appeal is that they **do not alter the pH**, removing the need for lime or bicarbonate, and they can cut the metal-salt dose — a low-cost, lower-sludge supplement to a conventional coagulant.

_Source: Chemistry of Wastewater Treatment (WRC, 2009), §5.3–5.4, 7.8–7.9; Saritha, Karnena & Dwarapureddi (2020), Competence of Blended Coagulants for Surface Water Treatment._`,

  'c-pot-203/m3': `## Finding the optimum ratio
A blend is defined by its **ratio** of inorganic to organic (or alum to natural) component, and the ratio has a real optimum. Studies of blended coagulants report:
- **better turbidity removal than either single coagulant**, reaching around **90–99%**;
- **larger floc** in the blend than in the single coagulants; and
- better performance **across the whole pH range**, rather than only at one optimum pH.

In one study of alum blended with natural coagulants, the best results came at blend ratios of about **1:1 and 1:3** — a reminder that the ratio must be found for your water, not assumed.

## Dose and the sludge advantage
The headline operating benefit is dose. Blended coagulants commonly hit target turbidity at **roughly half the dose** of a single coagulant. Half the dose means:
- **less chemical sludge** to handle and dispose of; and
- with a PAC-based blend, **little lime** for pH correction, because the blend barely moves the pH.

Sludge dewaterability — affected by pH, temperature and viscosity — also tends to improve when the coagulant load drops.

## Worked example: part-replacing alum with a blend
Suppose a works doses **alum at 40 mg/L** treating **10 ML/d**.
- Alum consumption: \`40 mg/L × 10 ML/d = 400 kg/day\` (use **Dosage Calculator** and **Converters**; note 1 mg/L × 1 ML = 1 kg).

A blend trial settles on a blend dose of about **20 mg/L** for the same clarified turbidity — roughly half, in line with blend studies.
- New consumption: \`20 mg/L × 10 ML/d = 200 kg/day\`.

That is **~200 kg/day less coagulant**, with roughly half the chemical sludge and, because the PAC-based blend hardly shifts pH, most of the lime previously dosed for correction eliminated. **Sanity-check:** the half-dose is a **starting hypothesis** from the dose curve, not a guarantee — confirm the reduced dose still meets the clarified **and** filtered turbidity targets in the jar test and on the plant before committing.

_Source: Saritha, Karnena & Dwarapureddi (2020), Competence of Blended Coagulants for Surface Water Treatment; Chemistry of Wastewater Treatment (WRC, 2009), §5._`,

  'c-pot-203/m4': `## Before the trial
Commissioning a blend is a controlled experiment, not a swap-and-hope. Set it up properly:
- hold a **pre-trial meeting** with plant staff and the supplier;
- **agree the success criteria** up front — what “better” means and exactly how it will be measured;
- capture the **baseline**: current coagulant, dose, raw-water turbidity and pH, clarified and filtered turbidity, lime use and sludge; and
- agree that **dosing changes are made on the daylight shift only**, where staff can watch the response.

## Running the dose curve
Work the dose deliberately so each change is clear and reversible:
- **start at the higher end of the dose curve** and **optimise downward** toward the minimum effective dose;
- change **one variable at a time** — never several at once;
- use a **jar test** to bracket the dose and ratio before changing the plant; and
- **assess the floc** with a **floc comparator**, grading floc size against the reference set (from well under a millimetre up to several millimetres) to confirm the blend is building settleable floc.

## Logging and review
Data is what turns a trial into a decision. On an **hourly or two-hourly** basis, log:
- raw-water **flow, turbidity (NTU)**, **coagulant dose** and **polymer dose**;
- **clarified overflow turbidity**;
- **filtered-water turbidity**; and
- **pH**.

**Review the trial daily** with the plant team, comparing against the agreed criteria, and put a value on the benefits — coagulant saved, lime saved, sludge reduced. If the results do not meet the criteria, stop and reconsider the blend or ratio rather than pushing on.

_Source: Operation of Water Treatment Works (WRC), Coagulation, dosing and corrective actions; coagulant trial protocol (Chemistry of Coagulation)._`,

  'c-pot-203/m5': `## Matching a blend to the water and the works
A blend is not automatically better — it earns its place when its advantages address a real problem on your works:
- **high sludge volumes or disposal cost** → the low-sludge PAC component helps;
- **heavy lime demand** for pH correction → a less-acidic blend cuts it;
- **post-precipitation** in reservoirs and reticulation → reduced when pH is barely shifted; and
- **floc carry-over** from a PAC used alone → fixed by the polymer in the blend.

Where the raw water is easy and a single coagulant already gives good clarified and filtered water at low cost, a blend may add little. The justification is always **cost and performance on this water**, proven by the trial.

## Watching for trouble
Blends introduce their own failure modes, mostly around the polymer:
- **polyelectrolyte overdosing** shows as **foam at the flocculation chamber** and can carry polymer over into the filtered water. Confirm it by adding a little **bentonite** to filtered water and running a jar test — **floc formation indicates excess polyelectrolyte**.
- **small-floc carry-over** suggests too little polymer or the wrong ratio — re-check the blend against the floc comparator.
- **dose drift** as raw-water turbidity and temperature change — the optimum is not fixed, so keep trending dose against clarified and filtered turbidity.

## Handling, storage and limits
Formulated blends are convenient but demand respect:
- polyDADMAC-based products are **viscous**, so size pumps and lines accordingly and watch dosing accuracy;
- observe **dose limits** — for example NSF’s ~**20 mg/L** ceiling on polyamines; and
- store products per the supplier’s data sheet and keep batches consistent, since a formulated blend’s performance depends on its make-up staying constant.

_Source: Operation of Water Treatment Works (WRC), Corrective actions — coagulant dosing; Chemistry of Wastewater Treatment (WRC, 2009), §7.8–7.9._`,

  /* ───── POT-204 — SANS 241 Determinands, Limits & Risk Categories ───── */

  'c-pot-204/m1': `## The standard and its legal force
**SANS 241-1:2015** is the South African National Standard that defines acceptable drinking water. Water that meets it is deemed to present an **acceptable health risk for lifetime consumption** — the benchmark used is an average of **2 litres a day for 70 years by a 60 kg person**.

It is not advisory. SANS 241 is referenced in the **Water Services Act, 1997 (Act No. 108 of 1997)** and supporting legislation, so for a water services institution **compliance is a legal duty**, monitored by the Department of Water and Sanitation. The 2015 edition supersedes SANS 241:2011, and its numerical limits were derived using the **WHO Guidelines for Drinking-water Quality (4th edition)**.

_This course uses SANS 241:2015, the edition in force when this was written. SABS has issued a draft Edition 7 for public comment; check the SABS catalogue for the current edition before you rely on a limit._

_The limits in this course are South African. If you work in another country, check your national drinking-water standard._

The standard comes in two parts: **Part 1** (this one) lists the determinands and their limits, while **Part 2** sets out how to apply them — the monitoring programme and risk assessment.

## The four risk categories
Every determinand in SANS 241 is tagged with one of **four risk types**, and the tag tells you how urgently to act:
- **Acute health** — poses an **immediate** unacceptable health risk if its limit is exceeded (for example E. coli, nitrate, cyanide).
- **Chronic health** — a risk only after **prolonged** exposure (most metals, fluoride, trihalomethanes).
- **Aesthetic** — taints **taste, odour or colour** but is **not** a health risk at the exceedance (colour, chloride, sodium).
- **Operational** — flags the **efficiency of treatment and risks to infrastructure** (turbidity, pH, aluminium).

An acute-health failure is an emergency; an aesthetic exceedance is a customer-satisfaction issue. Same standard, very different responses.

## How the limits are structured
The limits are written as a **numerical ceiling** — a determinand passes if its result is **at or below** the listed figure. A few points to read them correctly:
- some determinands carry **two limits** — a health limit and a lower **aesthetic** limit (iron, manganese, sulfate); the lower one usually bites first;
- units matter — macro-determinands are in **mg/L**, metals usually in **µg/L** (1 mg/L = 1000 µg/L); and
- a result below the laboratory’s **limit of quantification** is reported with a **“<”** sign (for example \`< 1.0 mg/L\`).

Where a determinand is not listed, the **WHO guidelines** are used for comparison. The rest of this course walks the determinand groups in turn.

_Source: SANS 241-1:2015, Drinking water — Part 1 (scope, definitions, §4.3–4.4); Introduction to Water Treatment (Rand Water) — SA water legislation and SANS 241._`,

  'c-pot-204/m2': `## The faecal-indicator determinands
The microbiological determinands are the most safety-critical in the standard, because microbial contamination causes **immediate** illness. They are all **acute health** or operational process indicators.

The headline determinand is **E. coli** — or, as an alternative, **faecal coliforms** — with a limit of **Not detected per 100 mL**. E. coli is the **preferred indicator of faecal pollution**: its normal home is the gut, it does not multiply in water, so finding it means **recent faecal contamination**. Any detection is a compliance failure and a public-health trigger.

## Protozoan parasites
**Cryptosporidium** and **Giardia** species each carry a limit of **Not detected per 10 litres** and are classed as **acute health**. They confirm a risk of infection and faecal pollution and give information on **treatment efficiency** — they are resistant to chlorine, so their control depends on effective filtration and, where used, alternative disinfection. They are sampled in a large (10 L) volume because they may be present at very low numbers yet still pose a risk.

## Process and operational indicators
Three further microbiological determinands are **operational** — they do not signal direct disease so much as **how well the system is working**:
- **Total coliforms** — limit **≤ 10 per 100 mL**; an indicator of treatment efficiency and after-growth in the network.
- **Heterotrophic plate count (HPC)** — limit **≤ 1000 per mL**; a process indicator of treatment efficiency, after-growth and the **adequacy of the disinfectant residual**.
- **Somatic coliphages** — limit **Not detected per 10 mL**; a process indicator of treatment efficiency and a useful surrogate for virus removal.

Read together, these tell an operator whether disinfection and the barrier train are holding and whether bacteria are regrowing downstream — a rising HPC or coliform count is an early warning even before a health-based determinand fails.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 1 (microbiological determinands)._`,

  'c-pot-204/m3': `## Physical and aesthetic determinands
This group governs how water **looks and behaves** and how efficiently the works runs.
- **Colour** — aesthetic, **≤ 15 mg/L Pt-Co**.
- **Conductivity** (at 25 °C) — aesthetic, **≤ 170 mS/m**.
- **Total dissolved solids (TDS)** — aesthetic, **≤ 1200 mg/L**.
- **Turbidity** — **operational ≤ 1 NTU** and **aesthetic ≤ 5 NTU**. Turbidity above the operational limit can **impair disinfection**, which is why it is watched so closely.
- **pH** (at 25 °C) — operational, **≥ 5 to ≤ 9.7**. Low pH can cause **structural (corrosion) problems** in the distribution system.

## Disinfection and nitrogen macro-determinands
These are the chemical macro-determinands most tied to treatment.
- **Free chlorine** (as Cl₂) — chronic health, **≤ 5 mg/L**.
- **Monochloramine** — chronic health, **≤ 3 mg/L**, which reads as 4.1 mg/L as Cl₂ on a DPD total chlorine test.
- **Nitrate (as N)** — **acute health, ≤ 11 mg/L** (equivalent to 50 mg/L as NO₃).
- **Nitrite (as N)** — **acute health, ≤ 0.9 mg/L** (equivalent to 3 mg/L as NO₂).
- **Combined nitrate plus nitrite** — acute health; assessed by the **sum-of-ratios** rule (covered later).

The nitrogen limits protect **bottle-fed infants** from methaemoglobinaemia, and because nitrite–nitrate conversion shifts along the network, the standard applies **at the point of consumption**.

## Other macro determinands
The remaining macro-determinands are mostly aesthetic, with two carrying a health limit:
- **Sulfate** (as SO₄) — **acute health ≤ 500 mg/L**, aesthetic **≤ 250 mg/L**.
- **Fluoride** (as F) — **chronic health, ≤ 1.5 mg/L**.
- **Ammonia** (as N) — aesthetic, **≤ 1.5 mg/L**.
- **Chloride** — aesthetic, **≤ 300 mg/L**.
- **Sodium** — aesthetic, **≤ 200 mg/L**.
- **Zinc** — aesthetic, **≤ 5 mg/L**.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 2 (physical, aesthetic and macro-chemical determinands)._`,

  'c-pot-204/m4': `## The chronic-health metals
The micro-determinands are metals and metalloids, almost all **chronic health**, measured in **µg/L**. The ones an operator should know, with their limits:
- **Arsenic ≤ 10**, **lead ≤ 10**, **cadmium ≤ 3**, **mercury ≤ 6** — the most toxic, with the tightest limits.
- **Total chromium ≤ 50**, **nickel ≤ 70**, **selenium ≤ 40**, **uranium ≤ 30**, **antimony ≤ 20**.
- **Barium ≤ 700**, **boron ≤ 2400**, **copper ≤ 2000** — higher limits.

The standard names **fluoride, arsenic and nitrite** as the chemicals most likely to cause widespread health problems (clause 4.3.5), and **lead** is a concern chiefly from **domestic plumbing**. The one **acute-health** member of this group is **cyanide** (recoverable, as CN), at **≤ 200 µg/L** — the exception that needs an immediate response rather than a long-term one. A practical sampling point: for metals the sample is **acidified to pH < 2 and not filtered**, so the acid-soluble metal content is captured.

## Dual-limit metals: iron, manganese, aluminium
Three of this group carry **two limits**, and the lower one usually governs:
- **Iron** — chronic health **≤ 2000 µg/L**, **aesthetic ≤ 300 µg/L**.
- **Manganese** — chronic health **≤ 400 µg/L**, **aesthetic ≤ 100 µg/L**.
- **Aluminium** — **operational ≤ 300 µg/L**.

Iron and manganese **stain laundry and fixtures and taint taste** far below their health limits, so the **aesthetic limit is the one that triggers complaints first**. Aluminium’s operational limit also matters because it often reflects **coagulant carry-over** from the treatment process.

## Organic determinands
The organic group is dominated by disinfection by-products:
- **Total organic carbon (TOC)** — chronic health, **≤ 10 mg/L**.
- **Trihalomethanes** — chloroform **≤ 300**, bromoform **≤ 100**, dibromochloromethane **≤ 100**, bromodichloromethane **≤ 60** µg/L, with a **combined THM** sum-of-ratios limit of **≤ 1**.
- **Total microcystin** — chronic health, **≤ 1 µg/L**, but only needs measuring where an **algal bloom (> 20 000 cyanobacteria cells/mL)** is present, or the water is visibly green or musty at the abstraction.
- **Phenols** — aesthetic, **≤ 10 µg/L**.

_Source: SANS 241-1:2015, Drinking water — Part 1, Table 2 (micro and organic determinands, §4.3.5)._`,

  'c-pot-204/m5': `## The sum-of-ratios rule
Two entries in SANS 241 are not single determinands but **combinations** — **combined nitrate plus nitrite** and **combined trihalomethane**. For these, no single result tells you whether you pass. Instead you use the **sum-of-ratios** rule: add up, for each member, the ratio of its measured concentration to its own limit, and the total must **not exceed 1**.

The logic is that several related substances, each at a fraction of its limit, can still add up to an unacceptable combined exposure. A determinand can be **individually compliant yet fail the combined check**.

## Worked example: a compliance check
A sample returns **nitrate as N = 8 mg/L** (limit 11) and **nitrite as N = 0.5 mg/L** (limit 0.9). Each is below its own limit — so is the water compliant?

Apply the sum-of-ratios rule (use **Converters** if the lab reports as NO₃/NO₂, and record against limits in **LIMS**):
- nitrate ratio: \`8 ÷ 11 = 0.73\`
- nitrite ratio: \`0.5 ÷ 0.9 = 0.56\`
- sum: \`0.73 + 0.56 = 1.29\`

**1.29 is greater than 1, so the water is non-compliant** on combined nitrate-plus-nitrite — even though neither determinand individually exceeds its limit. **Sanity-check:** each ratio is below 1 on its own; it is only the **sum** that fails, which is exactly the case the combined limit exists to catch. The same method applies to the four trihalomethanes.

## When a determinand isn’t listed, and other special cases
A few situations sit outside the main tables:
- **Unlisted determinands** — compare against the **WHO Guidelines for Drinking-water Quality**.
- **Radioactivity** — if the risk assessment flags it, test **gross alpha and beta**; if these exceed the WHO limits, do a **full radionuclide analysis**.
- **Treatment-chemical residues** — monomers such as **acrylamide** from polyelectrolytes must be checked against WHO limits if they could exceed them.
- **Consumer acceptability** — appearance, taste and odour should satisfy most consumers, and a **consumer complaints register** must be kept.

_Source: SANS 241-1:2015, Drinking water — Part 1 (§4.3.5–4.3.8, annex C reference to SANS 241-2)._`,

  /* ───── POT-301 — Water Safety Plans & Climate Resilience ───── */

  'c-pot-301/m1': `## The paradigm shift
For most of the twentieth century, drinking-water safety rested on **testing the final water** to confirm it was safe. The Water Safety Plan, introduced by the **WHO in 2004**, replaced that with something more robust: **managing risk across the whole supply chain, from catchment to consumer**. The reasoning is that end-product testing is infrequent and after-the-fact — by the time a failed result comes back, the water has been supplied.

The shift is threefold:
- from a **defined system with fixed procedures** to **continuous assessment of a changing system**;
- from monitoring to **verify** the water is safe to monitoring to **detect** contamination, because the **potential for contamination is always present**; and
- from assuming the root cause of failure is **design** to recognising it is **varied** — design, operations, maintenance and management.

The WHO put it plainly: the most effective means of consistently ensuring a safe supply is a comprehensive **risk assessment and risk management approach covering every step from catchment to consumer**.

## What a WSP is
A Water Safety Plan is an **integrated, preventive water-quality management system** that runs from **catchment to point of delivery**. It is built on two ideas:
- **HACCP** — hazard analysis and critical control points: systematically find the hazards and the points that control them; and
- the **multiple-barrier principle** — several independent barriers so that no single failure reaches the consumer.

A WSP starts by setting **health-based targets** (for microbial, physical and chemical quality), then assesses whether the system can consistently meet them, monitors the controls that matter, and manages the whole thing through documented procedures and review.

## The WSP, SANS 241 and Blue Drop
The WSP is the **umbrella** over everything else in this curriculum. The determinands and limits from **POT-204** are the health-based targets; the monitoring, compliance and incident response in **POT-302** are the operational and verification monitoring inside the plan. The WSP is what ties them into a single risk-management system.

In South Africa this is not optional: **SANS 241-2 requires a water safety plan**, and risk management is built into **Blue Drop** certification — a WSP with a water-quality assessment, a system risk assessment, an implementation plan and proof of implementation, a **risk-based monitoring programme**, and a **Water Quality Incident Protocol**.

_Source: Introduction to Water Treatment (Rand Water) — WSP paradigm and Blue Drop; SANS 241-2:2015 §8; Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO)._`,

  'c-pot-301/m2': `## Assemble the team and describe the system
A WSP is built by a **team, not an individual**. The first step is to **assemble a multidisciplinary WSP team** with the authority and range of skills to cover the whole supply chain, backed by **management commitment**. Good practice is to consider **equity** in forming the team — including the people, and the vulnerable groups, the system actually serves.

The second step is to **describe the system**. The team maps the supply chain end to end — **catchment and source → intake → treatment → reservoirs → distribution → point of delivery** — usually as a **flow diagram**. A complete, accurate description is essential: you cannot find hazards in a step you have not drawn. Team members should walk the system from **source to tap** to ground the diagram in reality.

## Identify hazards and hazardous events
With the system mapped, the team identifies **hazards** and **hazardous events** at every step. The distinction matters:
- a **hazard** is any **physical, chemical, biological or radiological agent** that can cause harm; and
- a **hazardous event** is a **process that introduces a hazard, or fails to remove it** — for example heavy rain washing agricultural runoff into the intake.

Hazards are looked for **location by location**: in the **catchment** (land use, settlements, agriculture, upstream discharges), at **treatment** (chemical dosing, filtration failure), in the **distribution network** (pipe bursts, ingress, dead ends), and at **consumer premises**.

## Assess the risks
Not every hazard matters equally, so each hazardous event is **risk-assessed**. Risk is the combination of **likelihood and consequence** — how probable the event is, against how serious its effect on health or supply would be. Scoring each event (its **risk score**) lets the team **prioritise**: a frequent event with serious consequences rises to the top, while a rare, minor one can wait. This prioritised risk register is what drives every later decision in the plan.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Modules 1–3; SANS 241-2:2015 §4, §8._`,

  'c-pot-301/m3': `## Control measures and critical control points
For each significant risk, the team identifies the **control measures** already in place. A **control measure** is **any action that prevents, eliminates or reduces a hazard** to an acceptable level — catchment protection, coagulation, filtration, disinfection, a covered reservoir. The control measures that are **essential** to safety become **critical control points**, each with a **critical limit** — the threshold separating acceptable from unacceptable — and the **multiple-barrier principle** means no single barrier carries the whole load.

The team then judges whether the existing controls are **adequate** for the risk. Where they are, the risk is controlled; where they are not, it goes into the improvement plan.

## The improvement plan
For every risk that is **not adequately controlled**, the WSP includes an **improvement (or upgrade) plan**. Because capital and resources are usually **limited**, the plan is **prioritised by risk level** — the **critical risks identified earlier are addressed first** — and split into **short-, medium- and long-term** actions, each with the time and cost to make it effective. The improvement plan is where the risk register turns into a programme of work.

## Operational monitoring, verification and corrective action
Three linked activities keep the plan honest:
- **Operational monitoring** — a planned sequence of observations confirming each control measure is **working within its limits**, monitored at the critical control points. This is the **operational monitoring** you met in POT-302.
- **Verification** — confirming the WSP **as a whole** is effective, through **compliance monitoring**, **audits** and **consumer-satisfaction** checks. This is where POT-302’s compliance calculations feed back in.
- **Corrective action** — the **remedial steps taken when monitoring shows a control has failed**, governed by an **incident-management protocol**. This mirrors POT-302’s response monitoring.

Together they answer three questions: are the barriers working, is the plan delivering safe water, and what happens when something goes wrong.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Modules 4–7; SANS 241-2:2015 §6–7._`,

  'c-pot-301/m4': `## How climate change threatens water safety
Climate change does not create a new kind of hazard so much as **intensify the ones a WSP already manages**. Global warming is projected to amplify climatic and hydrological variability, bringing more **intense storms, floods and droughts**, and it acts on water safety in several ways:
- **more intense rainfall** raises **surface-water turbidity** and seasonal **contaminant loading** of shallow groundwater — raising the risk of **water-borne disease**;
- **flooding** can **overwhelm sanitary protection** and **damage infrastructure**, contaminating supply and disabling intakes;
- **drought** deteriorates source quality (taste, odour) and **reduces the reliable volume** of surface water;
- **higher temperatures** increase **water demand**, can trigger **water-borne disease epidemics**, and affect a source’s own self-purification capacity; and
- **groundwater recharge, level and quality** shift over the longer term.

These are exactly the events a WSP risk assessment exists to catch — climate change simply makes them more likely and more severe.

## Building climate into each WSP step
A **climate-resilient WSP (CR-WSP)** does not bolt climate on at the end; it **layers climate considerations onto every step**:
- **hazard identification** considers climate-driven events (floods, droughts, algal blooms from warmer water);
- **risk assessment** weighs how climate raises the **likelihood** of those events;
- **control measures** are checked for whether they still hold under climate extremes; and
- **vulnerable areas** are identified, **design criteria redefined**, and **climate-friendly technologies** chosen.

Adaptive capacity is not uniform: it is **higher** where the water service provider has **strong operational capacity**, **low unaccounted-for water (UFW)** and **high user awareness** of conservation, and **lower** in arid, groundwater-dependent areas.

## Adaptation and contingency
Resilience means having a planned response ready:
- **drought** → water rationing in severe cases, **mixing sources** to meet quality, **emergency treatment options**, and **alternative sources** such as groundwater or tankers;
- **floods** → **increase chlorine dosing** to maintain disinfection as turbidity climbs, with monitoring focused on **bacteriological** pollution;
- **the 3R principles** — **recharge, retain and reuse** — plus **rainwater harvesting**, to stretch supply;
- **strengthened hydrological and meteorological monitoring** for early warning; and
- a **sustainable-supply check** — a water balance of inflow, demand and losses against **current and future** need.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO) — climate impacts and adaptation; Drinking Water Quality Management (WRC) — source risk response._`,

  'c-pot-301/m5': `## Management procedures and supporting programmes
The final WSP step makes the plan **operable and durable**. **Management procedures** set out what to do in **normal and incident conditions**, supported by **standard operating procedures (SOPs)** for each part of the system. Around these sit the **supporting programmes** — the training and management practices that make safe water possible: operator competence, calibration, maintenance, and communication with stakeholders and consumers.

All of it is **documented**. The WSP — system description, risk register, monitoring plans, improvement plan and incident protocol — is captured and kept current in the **Service Report** record, and roles are assigned so that team members **walk the system from source to tap** at least twice a year.

## The WSP cycle and review
A WSP is a **living document, not a one-off**. After a full cycle, the team **reviews the plan at least once a year** and updates it by amendment or improvement; in normal conditions the cycle restarts from the **monitoring** step. It is also reviewed **whenever something changes** — which lines up exactly with the **SANS 241-2 risk-assessment triggers** from POT-302: a raw-water change, a treatment failure, a new or refurbished plant, an altered distribution zone, or a new treatment chemical. The plan must also carry **contingency actions** for emergencies that degrade water quality.

## Worked example: prioritising a hazard
Consider a hazardous event: **heavy rainfall washes agricultural runoff into the river intake**, raising turbidity and microbial load. Score it on a **1–5 scale** for each dimension and multiply (record in **Service Report**):
- **likelihood** in the rainy season — **4** (likely);
- **consequence** — microbial contamination of supply is an acute-health risk — **4** (major);
- **risk score** = \`4 × 4 = 16\` out of 25 — a **high** score that demands action.

The existing controls (coagulation and chlorination) may cope at normal flow but could be **overwhelmed under flood**, so the improvement plan adds **increased chlorine dosing under flood conditions**, a **turbidity trigger**, and **catchment source control**. **Sanity-check:** it is the **product** that ranks the risk, not either factor alone — a control that works in normal flow may fail under climate extremes, which is precisely why climate scenarios belong in the risk assessment.

_Source: Training Manual on Climate Resilient Water Safety Plans (DWSS/WHO), Module 8 and risk-prioritisation exercise; SANS 241-2:2015 §4.2._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 2 — DISINFECTION
     ════════════════════════════════════════════════════════════════ */

  /* ───── DIS-101 — Disinfection Fundamentals ───── */

  'c-dis-101/m1': `## Pathogens by class

Drinking-water pathogens fall into four functional groups, each with different disinfectant tolerances:

- **Bacteria** — most are easy to kill (E. coli, Salmonella, Vibrio, Shigella, Campylobacter). Free chlorine 0.3 mg/L for 5 min hits them all. Indicator: total coliforms / E. coli.
- **Viruses** — small, harder to inactivate than vegetative bacteria but still vulnerable to free Cl. Examples: rotavirus, norovirus, hepatitis A. Surrogate indicator: somatic coliphages.
- **Protozoa** — _Giardia lamblia_ (cysts), _Cryptosporidium parvum_ (oocysts). Cryptosporidium is essentially _chlorine-resistant_ at any practical Ct — needs UV, ozone, or membrane filtration.
- **Spores** — bacterial endospores (Clostridium, Bacillus). Very resistant to chlorine. Good coagulation and filtration is the main barrier.

## Log-reduction targets

USEPA and WHO treatment goals are expressed as _log reductions_ (SANS 241 sets no log targets; it requires that the organisms are not detected):

| Organism | Log target | What this means |
|---|---|---|
| Giardia | 3-log | 99.9 % removal |
| Virus | 4-log | 99.99 % removal |
| Cryptosporidium | at least 2-log, more for polluted sources | 99 % or more |

A multi-barrier train (coag + filter + disinfect) earns credit at each step. Conventional clarification + filtration earns ~2.5-log Giardia and 2-log virus before disinfection even starts.

## Why indicator organisms

You cannot test for every pathogen on every sample. Indicator organisms (E. coli, total coliforms, somatic coliphages) are easy to detect and are found at higher numbers than the pathogens. E. coli shows faecal contamination. Its absence does not prove that resistant pathogens such as _Cryptosporidium_ are absent, because chlorine kills E. coli far more easily. Find indicators in finished water and you have a problem.

_Source: WRC Handbook Ch A2 and B4; Nalco Water Handbook Ch 44; USEPA SWTR Guidance Manual and LT2ESWTR; WHO Guidelines 4th ed. Ch 7 and 11._`,

  'c-dis-101/m2': `## The Ct concept

The cornerstone of disinfection design:

  Ct = C × t

where C is residual disinfectant concentration (mg/L) and t is contact time (min). Ct has units mg·min/L. The required Ct for a given log-removal of a given pathogen at a given pH and temperature is tabulated in the USEPA Surface Water Treatment Rule.

## Sample Ct values

For 3-log Giardia inactivation:

| Disinfectant | pH 7, 10 °C | pH 8, 10 °C |
|---|---|---|
| Free chlorine (1 mg/L residual) | 112 | 162 |
| Monochloramine (pH 6–9) | 1 850 | 1 850 |
| ClO₂ (pH 6–9) | 23 | 23 |
| Ozone | 1.43 | 1.43 |

Notice how ClO₂ needs about one-fifth of the Ct of free chlorine at pH 7, and ozone about one-eightieth. The Ct for chloramine is more than 10× higher than for free chlorine — that's why chloramine isn't a primary disinfectant.

## Hydraulic retention vs t10

The "t" in Ct is _not_ tank volume / flow. It's the time the _earliest_ disinfectant-water has to react before reaching the outlet — the **t10**, the 10th-percentile residence time from a tracer test. A well-baffled clear well has t10 / t_theoretical ≈ 0.7; only ideal plug flow, as in a pipeline, reaches 1.0. An unbaffled tank can drop to 0.1.

## Baffling factors (BF)

USEPA tabulates BF based on inlet/outlet design and number of baffles:

| Baffling | BF |
|---|---|
| Unbaffled (open tank) | 0.1 |
| Poor (single internal baffle) | 0.3 |
| Average (intermediate baffling) | 0.5 |
| Superior (perforated baffle inlet, longitudinal baffles) | 0.7 |
| Perfect (plug flow, as in a pipeline) | 1.0 |

Effective contact time = HRT × BF. Most plants underestimate this — your "60 min HRT clear well" might give only 30 min effective contact time.

_Source: USEPA SWTR Disinfection Profiling and Benchmarking Guidance Manual; Basic Chemistry of Chlorination Ch 4._`,

  'c-dis-101/m3': `## Free chlorine

Cheapest, most universal, most familiar. Forms HOCl in water (the active disinfectant). pKa = 7.5 — at low pH, mostly HOCl (80–100× stronger); at high pH, mostly OCl⁻ (weaker). Leaves a lasting residual that protects the network downstream. Chloramine and ClO₂ also leave a residual; ozone and UV do not. Side-effect: produces THMs and HAAs from NOM.

## Chlorine dioxide (ClO₂)

True oxidant, not a chlorinating agent — does not produce THMs. Effective at high pH, doesn't form chloramines, inactivates _Cryptosporidium_, but only at a high Ct (several hundred mg·min/L at 10 °C). By-products: chlorite (ClO₂⁻) and chlorate (ClO₃⁻). SANS 241-1:2015 does not list them, so the WHO provisional guideline of 0.7 mg/L for each applies (see DIS-302). Generated on-site (won't store). Capital cost higher than chlorine.

## UV (ultraviolet)

Photochemical — inactivates DNA without leaving any residual. Spectacular for _Cryptosporidium_ (3-log at 12 mJ/cm²). No DBPs. Operating cost is mainly lamp replacement. Limitation: only works while the water is in the reactor — no protection downstream. Almost always followed by free chlorine for residual.

## Ozone (O₃)

Strongest oxidant in routine use — it needs about one-eightieth of the Ct of free chlorine for Giardia. Very effective for taste-and-odour (geosmin / MIB), micropollutants and colour. Generated on-site from oxygen. By-products: bromate (BrO₃⁻) where bromide is present in raw water — WHO guideline 10 µg/L. Highest capital + energy cost; followed by chlorine for residual.

## The decision matrix

| Driver | Pick |
|---|---|
| Cheapest, simplest | Free chlorine |
| High pH (> 8), no THMs | ClO₂ |
| Cryptosporidium concern | UV (or ozone) |
| Taste & odour, micropollutants | Ozone |
| Long network, residual needed | Always end with free Cl or chloramine |

## Combinations

Most modern plants run a _primary_ disinfectant (UV or ozone) for pathogen kill + a _secondary_ disinfectant (free chlorine or chloramine) for residual.

_Source: WRC Handbook Ch B4; Nalco Water Handbook Ch 9; WHO Guidelines._`,

  'c-dis-101/m4': `## Source-quality screen

Before choosing primary disinfectant, ask:

- **Microbiological load** — borehole vs surface vs reuse. Surface and reuse demand multi-barrier treatment.
- **NOM (TOC) level** — high TOC → THM risk → consider ClO₂ or ozone over free Cl
- **Bromide** — > 0.05 mg/L raw → ozone may produce excess bromate
- **Cryptosporidium risk** — agricultural / informal-settlement upstream → UV or ozone needed
- **pH of finished water** — > 8 → free Cl loses potency, ClO₂ stays effective

## Capital vs operating cost (typical)

The cost multiples in this table are indicative only. They vary with plant size, power cost, and chemical supply.

| Disinfectant | CapEx (rel.) | OpEx (rel.) |
|---|---|---|
| Free Cl gas | 1× | 1× |
| Free Cl from NaOCl | 1.5× | 2.5× |
| Chloramine | 1.5× | 1.5× |
| ClO₂ | 5× | 4× |
| UV | 4× | 1.5× |
| Ozone | 8× | 5× |

Numbers vary widely by scale; small works pay disproportionately for advanced disinfection.

## Operator competency required

- Free Cl gas — high (cylinder management, leak response)
- NaOCl liquid — low
- ClO₂ generator — medium-high (acid/chlorite handling, residual chlorite testing)
- UV — low (lamp swap and quartz cleaning)
- Ozone — high (high-voltage equipment, off-gas destruction, leak monitoring)

## Regulatory acceptance

In SA, all five are accepted. Internationally, some jurisdictions discourage chloramine (taste, kidney-dialysis interaction) or ozone (bromate). Always verify with the regulator before specifying.

## The pragmatic choice

For most South African municipal works treating surface water:

- Small (< 5 ML/d): _free chlorine from NaOCl or HTH_, sometimes preceded by pre-chlorination at the head of the plant
- Medium (5–50 ML/d): _free chlorine_ ± UV for Crypto
- Large (> 50 ML/d): _UV or ozone_ + _chloramine in the network_ to limit DBPs

_Source: WRC Handbook Ch B4.7 (selection); DWS Drinking Water Management Ch 9._`,



  /* ───── DIS-201 — Chlorine Chemistry & Practice ───── */

  'c-dis-201/m1': `## Cl₂ in water

When chlorine gas dissolves in water it hydrolyses almost completely:

  Cl₂ + H₂O ⇌ HOCl + HCl

The hydrochloric acid ionises immediately, so each mole of Cl₂ dissolved yields 1 mol HOCl + 1 mol HCl.

## The HOCl ⇌ OCl⁻ equilibrium

HOCl is a weak acid:

  HOCl ⇌ H⁺ + OCl⁻       pKa = 7.5

The fraction of HOCl vs OCl⁻ depends sharply on pH (at 25 °C; in colder water the HOCl share is a little higher, e.g. about 30 % at pH 8 and 15 °C):

| pH | % HOCl | % OCl⁻ |
|---|---|---|
| 6 | 97 | 3 |
| 7 | 76 | 24 |
| 7.5 | 50 | 50 |
| 8 | 24 | 76 |
| 9 | 3 | 97 |

## Why pH matters so much

HOCl is the active disinfectant. OCl⁻ is ~80–100× weaker. So at pH 6 you get almost full disinfection power. At pH 9 you need about **three times the Ct** you need at pH 6 (WRC Table B4.10). Drinking water normally runs at pH 7.5–8.7, so **chlorinate where the pH is lowest in the process**, before any lime or caustic is added for stabilisation.

## The temperature side-effect

Disinfection rate also doubles for every 10 °C — winter water (5 °C) needs roughly 4× the Ct of summer water (25 °C). The USEPA Ct tables build in temperature corrections.

## Practical consequence for the operator

Two same-residual readings at different pH values do _not_ mean the same disinfection. Free Cl 0.5 mg/L at pH 7 is dramatically more effective than 0.5 mg/L at pH 8.5. If your plant doses lime ahead of the chlorine and the pH at chlorination is ~9, you are wasting chlorine. Re-sequence: chlorinate _before_ lime, and let the lime adjust pH at the clear-well outlet. Make sure the full contact time is reached before the lime goes in.

_Source: Basic Chemistry of Chlorination (Hydro Instruments, BCOC Rev. 7/10); WRC Handbook Ch B4 (Tables B4.4, B4.10); Nalco Water Handbook Ch 19._`,

  'c-dis-201/m2': `## Chlorine demand vs free residual

Add chlorine to water and three things happen, in this order:

1. **Reducing agents consumed first** — Fe²⁺, Mn²⁺, sulfide, NOM. They react with chlorine to form chloride.
2. **Ammonia reacts next** — forms chloramines.
3. **Free chlorine residual** — appears only after demand is satisfied.

Chlorine demand = dose − residual after the contact time.

## Mono-, di-, tri-chloramine

In presence of ammonia (NH₃), chlorine forms chloramines progressively:

  NH₃ + HOCl → NH₂Cl + H₂O    (monochloramine)
  NH₂Cl + HOCl → NHCl₂ + H₂O   (dichloramine)
  NHCl₂ + HOCl → NCl₃ + H₂O    (trichloramine)

The Cl:N mass ratio tells you which species dominates:
- Up to about 5:1 → mostly monochloramine
- 5:1 up to the breakpoint → chloramines are destroyed (to N₂ gas and chloride) and the residual drops
- Past the breakpoint → free chlorine. The breakpoint is 7.6:1 in theory and usually 8–10:1 in practice

## The breakpoint dip

Plot residual chlorine against dose. At first, residual climbs as chloramines form. Past Cl:N ≈ 5:1, the curve _dips_ — chloramines decompose faster than new ones form. The minimum (the **breakpoint**) is at Cl:N ≈ 7.6:1 stoichiometric, but in practice it is usually 8–10:1, because organics, iron and manganese use up extra chlorine. Plan the dose on 8–10:1 and confirm it with a demand curve.

Beyond the breakpoint, every extra mg of Cl appears as free residual.

## Operator consequence

To get a free chlorine residual on water containing ammonia, you must dose past the breakpoint. Dose curves are taught in every textbook and re-discovered every shift by every operator who's ever asked "why does my residual disappear at noon?". Run a chlorine demand curve on raw water once a quarter (16 jars at increasing dose, measure residual after 30 min). The lowest point of the curve is the breakpoint. Add the free residual you want on top of that dose.

_Source: Basic Chemistry of Chlorination (Hydro Instruments); WRC Handbook Ch A3 and B4 (Fig. B4.2); Nalco Water Handbook Ch 24._`,

  'c-dis-201/m3': `## Cl₂ gas

The cheapest form per kg active. In South Africa it comes in 70 kg cylinders and 925 kg portable tanks (the "ton drums"; some suppliers also offer 900 and 1 000 kg). Pure Cl₂, vacuum-fed through a chlorinator into water (under negative pressure, so any leak draws air _in_, not Cl₂ out). 1 kg Cl₂ = 1 kg active.

Pros: cheapest, very accurate dose control, decades of operator experience.
Cons: heavily regulated (OHS Act: Regulations for Hazardous Chemical Agents, 2021, and the Major Hazard Installation Regulations for large stores), needs SCBA, bunded scrubber tower, off-site emergency response plan. Increasingly avoided on new builds.

## Sodium hypochlorite (NaOCl)

Liquid bleach. Available in industrial strengths (10–15 % w/v active Cl). Pumped via diaphragm metering pump. Decomposes in storage — about 5 % loss per month at 20 °C, 15 % at 35 °C. Stored in vented HDPE / FRP tanks.

Pros: easier to handle than gas (but the mist irritates eyes and lungs, and mixing it with acid releases chlorine gas), can be made on-site by chlor-alkali (where economical).
Cons: needs ~7× the volume of Cl₂ gas for same active mass. Decomposes — buy fresh, use within about a month. Generates chlorate as a decomposition product (chronic-health by-product).

## Calcium hypochlorite (Ca(OCl)₂, HTH)

Granular or briquette, 65–70 % active Cl. Excellent for small / remote works — stable in dry storage and easy to handle. It is a strong oxidiser: keep it dry and away from acids, oil, and organic material, and never mix it with TCCA. Dissolved on-site in a saturator or batch tank. Leaves calcium scale; check feed lines monthly.

Pros: stable, long shelf life, simple infrastructure.
Cons: dust hazard during decanting, calcium accumulation in feed system.

## TCCA / DCCA tabs

Trichloroisocyanuric acid (90 % active) — slow-dissolve tablets. The granular / tab form is _stabilised_: the cyanurate moiety holds chlorine and releases it slowly. Heavy use in pool / spa / small water schemes.

Pros: extreme stability, slow dose, robust to power-failure.
Cons: cyanuric acid builds up where water recirculates (pools). Suitable for small drinking-water systems within the limits in DIS-204.

## Picking a form

Small remote works → HTH. Medium municipal → NaOCl. Large municipal with experienced operators → Cl₂ gas (still cheapest by mass). Pool / spa → TCCA.

_Source: WRC Handbook (Operation of Water Treatment Works) Ch B4; NCP Chlorchem product information (container sizes)._`,

  'c-dis-201/m4': `## The dosing pump

Three contenders in chlorine service:

- **Diaphragm metering pump** (Pulsafeeder, Grundfos, ProMinent, LMI) — most common. Stroke / frequency control, accurate at 5–100 % turn-down, typical 3–10 bar discharge. Diaphragm life 2–5 yr.
- **Peristaltic pump** (Watson-Marlow) — squeeze a tube; chlorine never touches metal. Self-priming, robust to gas-locking. Tubing replacement every 6–12 months. Lower discharge pressure (typically < 4 bar).
- **Solenoid metering** — cheap, less precise; small-scale only.

For Cl₂ gas service, the chlorinator (vacuum regulator + rotameter + injector) is _the_ pump — there's no positive-pressure pump on Cl₂ gas.

## Sample line for residual control

The on-line analyser (DPD photometric or amperometric) lives on a sample line tapped after the chlorine contact tank. Sample line design rules:

- Minimum-distance, no dead legs (avoid biofilm growth)
- Constant flow, throttled to manufacturer spec (e.g. 500 mL/min)
- Sample temperature controlled if possible (heat-tracing or cooling)
- Compared with a grab sample every day, and calibrated or verified at the intervals in EQ-202 m2 (monthly for DPD, weekly for amperometric)

## Compound-loop control

Modern plants run **compound-loop** dosing: feedforward on plant flow + feedback on residual analyser. Flow change → immediate dose change. Residual deviation → trim adjustment. This keeps residual stable at ± 0.05 mg/L despite flow swings.

## Contact tank

Standard design: long, narrow, baffled. Length-to-width 40:1 minimum, 5+ longitudinal baffles. Typical sizing: 30–60 min HRT × baffling factor 0.7. Inlet far end, outlet other end, no short-circuits. Sample tap 3 m before outlet (at point of compliance).

_Source: WRC Handbook Ch B4.5; Hach DPD analyser manual; Hadron Service Reports._`,

  'c-dis-201/m5': `## A gas that can kill

Cl₂ gas is among the most dangerous chemicals routinely used in municipal water. The level that is immediately dangerous to life or health is 10 ppm. At 30 ppm it causes coughing and chest pain within minutes, and at 1 000 ppm it is fatal after a few breaths. Treat every cylinder, line, and fitting as dangerous until you have proven it safe.

## PPE per task

- **Routine inspection** — long sleeves, splash goggles, PVC or rubber gloves
- **Cylinder change-out / valve work** — PVC or rubber gloves and a full-face respirator with a chlorine canister, as set out in DIS-203 m3. A second person stands by outside the store
- **Spill / leak response** — self-contained breathing apparatus (SCBA), a chlorine gas suit, and a standby person

A canister respirator is for routine work and for escape. It is _not_ adequate for entering a confirmed leak — use SCBA.

## Leak detection

- **Sight and smell** — you cannot see chlorine at dangerous concentrations; the yellow-green colour shows only in a very large release. Most people smell it well under 1 ppm, but the nose tires quickly. Do not rely on either.
- **Ammonia vapour** — hold a squeeze bottle of strong ammonia solution near the suspected leak and puff vapour at the joint; white fumes (NH₄Cl) confirm Cl₂. Never put liquid ammonia solution on the fitting — it corrodes it.
- **Fixed gas detector** — every Cl₂ store should have one (electrochemical sensor). Set the alarms from the occupational exposure limits in the Regulations for Hazardous Chemical Agents, 2021: 0.2 ppm over 8 hours and 0.8 ppm short-term. Set the first alarm no higher than the short-term limit, and treat every alarm as an instruction to leave the room.

## Spill / release response

Work the chlorine-leak drill in order. DIS-203 m5 covers each step in more depth.

1. **Raise the alarm.** Sound the alarm and call for help.
2. **Evacuate crosswind, then upwind.** Move sideways, at 90° to the wind, then upwind to the assembly point. Check the windsock.
3. **Count heads.** Account for every person on site.
4. **Call the emergency number** on your site plan, and the chlorine supplier's emergency line.
5. **Only trained responders, in SCBA and a chlorine gas suit, go near the leak.** They find it with ammonia vapour and close the container valve. If the valve or the container itself leaks, they fit the emergency kit.
6. **Never spray water on a leaking container.** Wet chlorine eats the metal away, so the hole gets bigger and the leak gets worse.

If someone is down in the gas, do not go in after them. A trained responder in SCBA removes the casualty to clean air.

A hiss, or frost on a fitting, helps the responders find the leak, and the ammonia vapour confirms it. Once the leak has stopped, they clear the gas before anyone goes back in without SCBA: the extraction runs to the scrubber tower (a lime or caustic absorber), and the air is tested.

Then report the release. Tell the facility manager at once. A release that harms, or may harm, people or the environment is an incident under NEMA section 30: report it to the authorities as soon as you know of it, and send a written report within 14 days. Report a serious injury or a major incident to the Department of Employment and Labour at once by phone (section 24 of the OHS Act), and send the written notice on form WCL1 or WCL2 within 7 days.

## Chlorinator maintenance

Before you open any part of the chlorinator or the gas line:
1. Close the container valve and let the ejector run until the vacuum line is empty
2. Lock out and tag the container valve and the booster pump
3. Ammonia-test the joint before you loosen it
4. Wear the cylinder change-out PPE
5. Fit new gaskets, and ammonia-test again when you put the system back in service

## Cylinder management

- Store cylinders upright and secured; store portable tanks (ton drums) on their sides. Cap them when not in use
- Never lift a cylinder with a chain, rope sling or magnet
- Leak-test full and empty containers with ammonia vapour, including on delivery while they are still on the truck
- Mark a faulty container with a red sticker and tell the supplier
- Do not draw gas faster than about 1 % of the contents per hour (at 18–20 °C), or the container and pipes frost up
- Check the emergency kit at least every 6 months, and replace any cracked gaskets
- 70 kg cylinders: rotate stock first-in-first-out
- Empty cylinders returned with all valves closed and caps fitted
- Date-stamp every cylinder on arrival
- Periodic pressure testing of cylinders and drums is the gas supplier's duty. Accept only containers that carry a current test stamp

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd; Chlorine Institute Pamphlet 1; Regulations for Hazardous Chemical Agents, 2021; NEMA section 30._`,

  'c-dis-201/m6': `## The plant

- Plant flow: 2 ML/d = 2 000 m³/d = 83.3 m³/h
- Water: SANS 241 borehole, low NH₃, low NOM. Demand: 1.5 mg/L
- Free Cl target: 0.5 mg/L at point of compliance (after contact tank)
- Chemical: Calcium hypochlorite (HTH), 65 % active

## Stoichiometric calc

Total Cl needed = demand + target residual
            = 1.5 + 0.5 = 2.0 mg/L

Daily active chlorine:
  2 000 m³ × 2.0 g/m³ = 4 000 g/d = 4 kg/d (active)

Monthly = 4 × 30 = 120 kg/month (active).

## Convert to product

HTH 65 % means 0.65 kg active per kg HTH.
  Daily HTH mass = 4 / 0.65 = 6.15 kg/d
  Monthly HTH mass = 184.6 kg/month

A 25 kg HTH bag therefore lasts about 4 days at 1.5 mg/L demand.

## Saturator solution

Make up a 200 L saturator at 30 g/L active chlorine:
  200 L × 30 g/L = 6 000 g = 6 kg active
  6 ÷ 0.65 = 9.2 kg of HTH per batch, which is 1.5 days' supply.

Pump rate from saturator:
  Daily volume out of saturator = 4 kg active ÷ 30 g/L = 133 L/d
  Hourly = 133 ÷ 24 = 5.6 L/h
  → set dosing pump at 5.6 L/h ≈ 93 mL/min

## Sanity check at far end of system

Take a residual sample at the furthest network point (typically 4–8 h hydraulic age). If residual there is < 0.2 mg/L, demand has caught up — increase plant dose. If > 1 mg/L there too, you can ease back at the plant.

## Check with the app

The Dosage Calculator's chlorine tool does this sum. Choose **HTH** as the product and set the available chlorine to the strength on your bag (65 % here), then enter the same flow (2 MLD) and the same total dose (2.0 mg/L). It should show about **6.15 kg/d** and **185 kg/month** of HTH, the figures you worked out by hand. The same tool handles TCCA (90 %), SDIC (56 %) and liquid sodium hypochlorite, for which it also gives litres.

_Source: Hadron Chlorine Calculator user guide; WRC Handbook Ch B4.6._`,

  /* ───── DIS-202 — Chlorine Dioxide & Alternative Disinfectants ───── */

  'c-dis-202/m1': `## Why ClO₂ is different

Chlorine dioxide is a true oxidant — it accepts electrons from microbial cell components without _chlorinating_ anything. The key consequence: **no THMs, no HAAs**. Where source water has high NOM and free Cl produces unacceptable THM, ClO₂ is the textbook answer.

## Generation chemistry

ClO₂ is too unstable to ship — generated on-site from sodium chlorite (NaClO₂):

  5 NaClO₂ + 4 HCl → 4 ClO₂ + 5 NaCl + 2 H₂O

This is the most common route — chlorite + hydrochloric acid. Other industrial routes:
- 2 NaClO₂ + Cl₂ (gas) → 2 ClO₂ + 2 NaCl    (chlorine-chlorite, used at large municipal scale)
- 4 NaClO₂ + 2 H₂SO₄ → 2 ClO₂ + 2 Na₂SO₄ + HClO₃ + HCl + H₂O    (sulfuric-acid route, simpler chemistry)

Yield matters: HCl route gives 80–95 % conversion, requiring residual-chlorite testing.

## By-products: chlorite and chlorate

ClO₂ partially decays to:
- **Chlorite (ClO₂⁻)** — half of all chemical reactions of ClO₂ produce this. SANS 241-1:2015 does not list chlorite; the WHO provisional guideline of 0.7 mg/L applies (see DIS-302). Many plants also hold the sum of ClO₂, chlorite, and chlorate under 1 mg/L as an operational target.
- **Chlorate (ClO₃⁻)** — forms via UV photolysis or at high pH. WHO provisional guideline 0.7 mg/L.

The operator must monitor both. A DPD-based residual analyser doesn't distinguish — use a dedicated ClO₂ analyser (Lovibond, Hach) and a chlorite test kit.

## When ClO₂ wins

- High NOM raw water → THM precursor reduction
- pH > 8 finished water → ClO₂ holds potency where free Cl fades
- Iron / manganese / sulfide oxidation
- Odour / taste removal (much better than free Cl)

_Source: WRC Handbook Ch B4.4; Nalco Water Handbook Ch 9; Hadron Dosage Calculator (ClO₂ Skid Sizing)._`,

  'c-dis-202/m2': `## The skid components

A typical 2 ML/d ClO₂ skid:

- **Stock tanks** — 25 % NaClO₂ solution and 30 % HCl, each in its own HDPE bund with its own labelled fill point (see the safety section below). Day tanks size to 2–3 days' supply.
- **Generator vessel** — small reactor (1–10 L) with mixing baffle; reaction completes in seconds.
- **Dilution / quench** — dilution water flow chosen so ClO₂ concentration is 2 000–3 000 ppm (stronger solutions release ClO₂ gas, which can explode at over about 10 % by volume in air; follow the generator supplier's limit).
- **Dosing pumps** — set to the generator's fixed ratio. Many acid-chlorite generators, and the Dosage Calculator, use 1:1 by volume, which keeps the acid in excess so that the chlorite converts properly.
- **ClO₂ analyser + dosing trim loop** — closed-loop residual control.
- **Sample line** — to plant water.

## Safety: keep the chlorite and the acid apart

- Store sodium chlorite and acid in **separate bunds** that do not share a drain or a sump, so that a leak from one can never reach the other.
- Give each tank its own **labelled fill point**. Check the delivery note against the tank label before a hose is connected.
- **Never mix concentrated chlorite with acid, or with hypochlorite, outside the generator.** The mixture releases chlorine dioxide, a toxic gas that can explode.
- Keep separate pumps, hoses, and containers for each chemical. Never put one chemical into a drum or tank that held the other.
- **Dried chlorite is a strong oxidiser and a fire hazard.** Flush spills and drips with plenty of water while they are still wet, and keep the rinse water away from acid. Never let chlorite dry on clothing, gloves, rags, wood, or other organic material, and never soak it up with sawdust or rags.
- If chlorite splashes on your clothes, take them off at once and rinse them with water before they dry.
- If you see yellow-green gas, or chlorite and acid have mixed: leave at once, move upwind, and raise the alarm. Only trained responders with self-contained breathing apparatus (SCBA) go back in.

Follow the SDS for each chemical and the generator supplier's manual.

## Sizing the skid

The ClO₂ Skid Sizing tool in the Dosage Calculator does this:

- Plant flow × dose ppm × hours = daily mass ClO₂
- Stock strength (e.g. 2 500 ppm) → daily L of generated ClO₂ solution
- Tank size = daily L × refill interval (days)
- Pump turn-down: minimum dose / maximum dose ratio

## Refill intervals

Work them out from the dose. Example: 2 ML/d at 0.5 mg/L ClO₂, 80 % yield, equal volumes of both chemicals:

- ClO₂ needed = 2 × 0.5 = 1.0 kg/d
- Pure NaClO₂ = 1.0 × 1.68 ÷ 0.80 = 2.1 kg/d, which is 8.4 kg/d (6.9 L/d) of 25 % solution
- HCl at 1:1 by volume = 6.9 L/d
- A 25 kg drum of chlorite lasts about 3 days, and a 25 L drum of acid about 3½ days

At double the dose the drums last half as long. The chlorine dioxide tool in the Dosage Calculator does this sum for your plant.

Keep at least two weeks of both in stock, and never let either run dry — generator stalls produce un-reacted feed in finished water (chlorite or HCl into product).

## Pump calibration

Daily routine: catch the generator output for one minute, measure ClO₂ concentration with analyser. Confirm matches the calculated stock strength (typically 2 500 ppm). If output drifts, suspect pump tubing wear, blockage, or feed-tank dilution.

_Source: Hadron Dosage Calculator (ClO₂ Skid Sizing) + Hadron skid datasheet; WRC Handbook Ch B4.4. The safety section is general industry safety practice, not taken from these sources._`,

  'c-dis-202/m3': `## How UV inactivates pathogens

UV-C light (254 nm) is absorbed by nucleic acids in microbial DNA, forming thymine dimers that prevent replication. The cell isn't killed — it's _sterilised_. For drinking water this is enough; the cell can't reproduce so it can't infect.

## Lamp types

- **Low-pressure (LP)** — single sharp emission line at 254 nm, electrical efficiency ≈ 35 %, lamp life 9 000–12 000 h. Compact reactor, low power. _Standard for drinking water._
- **Low-pressure high-output (LPHO)** — same wavelength, higher intensity. Lower lamp count for same UV output. Lamp life 8 000–10 000 h.
- **Medium-pressure (MP)** — broad-spectrum 200–300 nm, much hotter, very high intensity. Lamp life 6 000–8 000 h, electrical efficiency ≈ 12 %. Used for large flows and where ozone-like effects on micropollutants are wanted.

## UVT (ultraviolet transmittance)

Measures % of UV reaching 1 cm into the water. Pure water 99 %; clean filtered drinking water 90–95 %; partially clarified water 70–80 %; raw river water can be < 50 %. UVT is the operating-cost driver: at 60 % UVT, you need 3–4× the lamp count of 90 % UVT.

## Validated dose

UV dose (mJ/cm² = mWs/cm²) is the energy delivered to a unit cross-section of water. The reactor manufacturer publishes a _validated_ dose at a stated flow + UVT — this is the dose the regulator will credit.

| Target | Dose |
|---|---|
| Bacteria (E. coli, Salmonella) | 6–10 mJ/cm² |
| Viruses (set by adenovirus, the most UV-resistant) | 58 mJ/cm² (1-log); 100 (2-log); 143 (3-log); 186 (4-log) |
| Cryptosporidium oocysts | 12 mJ/cm² (3-log) |
| Giardia cysts | 11 mJ/cm² (3-log) |

A validated dose of 40 mJ/cm² is the common design minimum (DVGW, ÖNORM, and NSF/ANSI 55 Class A). USEPA sets the dose by target organism: 4-log virus credit needs 186 mJ/cm², because adenovirus resists UV.

## Quartz sleeves and fouling

The lamp sits inside a quartz sleeve to keep it dry. Hard water deposits calcium carbonate / iron oxide on the sleeve surface, blocking UV. Auto-wiper systems (mechanical or chemical) clean the sleeves on schedule. Without a wiper, manual cleaning every 1–3 months. Lamp ageing reduces UV output by ~20 % over rated life — control system trims dose with a UV intensity sensor.

_Source: IUVA UV Disinfection Guidelines; WRC Handbook Ch B4.4; Trojan / Wedeco / NeoTech reactor manuals._`,

  'c-dis-202/m4': `## Why chloramination at all

Chloramines are weaker disinfectants than free Cl (Ct for Giardia is 10× higher), so why use them? Two reasons:

1. **Persistence in long networks** — chloramine residual decays much slower than free Cl. In a network with travel times of several days, chloramine can still hold a residual at the far end, where free chlorine would have decayed away.
2. **No THMs in the network** — chloramines don't react further with NOM, so DBP formation effectively stops at the works.

## Mono- vs di-chloramine

The operator wants **monochloramine** (NH₂Cl). To stay there:

- Cl:N mass ratio = 4–5:1
- pH 7.5–8.5 (mono- favoured at higher pH)
- Do not drift above 5:1 — between 5:1 and 7.6:1 the chloramine breaks down and di- and trichloramine can form, which taste and smell bad. Past 7.6:1 you have free chlorine, not chloramine

## Practical dose

For a chlorine dose of 4 mg/L (as Cl₂), the plant doses 0.8 to 1.0 mg/L of ammonia (as N). That gives a Cl₂:N mass ratio of 4:1 to 5:1. The two are dosed one after the other at the clear-well outlet. A short contact zone (~5 min) is enough to form monochloramine.

SANS 241-1:2015 limits monochloramine to 3 mg/L, which reads as 4.1 mg/L as Cl₂ on a DPD total chlorine test, and ammonia to 1.5 mg/L as N. Excess ammonia also feeds nitrification in the network, so never overdose it.

## Nitrification in dead-ends

The classic chloramine network problem: in long dead-end mains, the ammonia portion of monochloramine slowly hydrolyses, releasing free NH₃. AOB (ammonia-oxidising bacteria) then bloom on pipe biofilm, consuming the chloramine residual entirely. Symptoms: ammonia disappearing, nitrite rising, residual collapsing.

Solutions:
- Boost chlorination at strategic points
- Periodic break-point switch (3 weeks/year) to free Cl to flush biofilm
- Avoid extended dead-ends in network design

## Switching seasonally

Some utilities run free chlorine in winter and chloramine in summer, when warmer water and algal NOM raise the THM risk. The switch needs a documented procedure — rapid switching causes massive coloured-water complaints from biofilm slough.

_Source: Drinking Water Management (DWS 2024) Ch 9; Nalco Water Handbook Ch 9; AWWA M56 — Nitrification Prevention._`,

  /* ───── DIS-203 — Gas Chlorine: Handling, Storage & Emergency Response ───── */

  'c-dis-203/m1': `## Chlorine's physical and chemical properties
Chlorine for water treatment is supplied as **liquefied gas under pressure** in steel cylinders (70 kg in South Africa) and 925 kg portable tanks ("ton drums"). Its UN number is \`UN1017\` and its CAS number is \`7782-50-5\`. A handful of properties decide almost everything about how you handle it.

Chlorine gas is **denser than air**, so a leak does not rise and blow away — it sinks and collects in low-lying spots, pits and basements. This is the single most important reason subsurface storage and below-grade chlorine rooms are forbidden.

Dry chlorine gas is chemically reactive but **not especially corrosive** to the right metals. The moment it meets water — including humidity in the air or moisture left in a pipe — it forms **hydrochloric acid**, which attacks steel and brass. Keeping moisture out of the system is therefore a handling priority, not a nicety.

Chlorine is **not flammable**, but it is a strong **oxidiser**: it makes other materials burn far more fiercely. It is only slightly soluble in water, and it **liquefies** readily under modest pressure or cold — which matters when you route and size gas lines.

## Health effects and routes of exposure
Chlorine is highly toxic. Released into the air it can cause severe injury or death through inhalation and contact, and even low concentrations are a powerful irritant.

- **Eyes:** burning, watering (lacrimation) and, at worst, corrosive damage; escaping compressed liquid can freeze the tissue.
- **Skin:** corrosive damage, and frostbite from contact with the cold liquid.
- **Lungs:** the gas irritates the airways. A person breathing it in feels their throat tighten and panics with a sense of suffocation, much like drowning. Severe exposure can stop breathing and turn the victim blue.

Knowing what exposure feels like helps you catch a leak early — a faint chlorine smell or stinging eyes is your cue to act, not to wait and see.

### Exposure limits

- **Occupational exposure limits:** the Regulations for Hazardous Chemical Agents, 2021 set 0.2 ppm averaged over 8 hours and 0.8 ppm for short-term exposure
- **Immediately dangerous to life or health (IDLH):** 10 ppm. From this level, only self-contained breathing apparatus protects you
- Most people smell chlorine well under 1 ppm, but the nose tires quickly. Never use smell to judge whether the air is safe

## The legal and code-of-practice framework
A chlorine installation is a regulated facility. Storage, equipment and handling must comply with the **Occupational Health and Safety Act**, and transport of containers follows the dangerous-goods provisions of the **National Road Traffic Act, 1996 (Act 93 of 1996)**.

Exposure to chlorine at work falls under the **Regulations for Hazardous Chemical Agents, 2021**. A bulk store that could affect the public may also be a major hazard installation under the **Major Hazard Installation Regulations**, which require a risk assessment and an emergency plan. Ask your health and safety officer whether your store is registered.

Every facility must run an ongoing, documented safety programme: regular inspections, annual servicing of equipment by qualified people, operator training, and — for sites near people or animals — an early-warning gas-detection system. Your supplier's code of practice and the chlorine wallcharts are the reference you keep on the wall and actually read.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§1–2, 5–6; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._`,

  'c-dis-203/m2': `## Storage rules and incompatible materials
Store chlorine containers — **full or empty** — in a clean, well-ventilated area. Keep the space free of rubbish, and never put chlorine in subsurface rooms or near elevators, gangways or building ventilation intakes, where a leak could be drawn through the site.

Segregate chlorine from all other compressed-gas cylinders, and keep it well clear of incompatible materials:
- turpentine, ether and hydrocarbons such as oil
- other flammable materials and finely divided metals
- **anhydrous ammonia**

Because chlorine is an oxidiser, storing it beside fuels or organics turns a small problem into a fire. Run the store on a **first-in, first-out** basis, keep full and empty containers separated, and arrange them so daily inspection and removal need a minimum of handling. Leak-test both full and "empty" containers — an "empty" drum still holds chlorine.

## Container orientation, temperature and the supply room
**Cylinders are stored and used upright; 925 kg portable tanks lie on their sides.** Orientation decides whether the valve draws gas or liquid, so it is not optional.

Temperature controls how the gas behaves. Storage should never exceed **55 °C (130 °F)** — heat makes the chlorine expand and can rupture the container. At the other extreme, below about **10 °C** the flow turns sluggish and erratic. The practical sweet spot is **18–25 °C**, with the container kept slightly cooler than the chlorinator so chlorine does not re-condense in the dosing equipment. Keep containers out of direct sunlight and away from any heat source.

## Signage, gas detection and emergency-equipment access
A compliant chlorine facility is set up so a person can act fast and safely:
- the approved **symbolic safety signs**, emergency procedures and chlorine **wallcharts** are displayed
- a **wind sock** is fitted in a conspicuous position, so anyone responding to a leak can read the wind at a glance
- **self-contained breathing apparatus (BA) sets** are placed for easy access
- personal protective equipment lives in a clearly marked, **locked cabinet near the plant — but never inside a room that contains chlorine**, so a leak cannot trap you away from your gear
- a **fixed chlorine detector** with an audible alarm is fitted in a store that holds drums or several cylinders. Set the first alarm no higher than the short-term exposure limit, and treat every alarm as an instruction to leave
- a large store has a **caustic scrubber**, or an equivalent emergency system, that starts on the detector alarm

These details look like box-ticking until the day there is a leak; then they are the difference between a controlled response and a casualty.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§2, 7, 9; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._`,

  'c-dis-203/m3': `## Tools, PPE and pre-connection checks
Changing a chlorine container is a routine job done with discipline. Lay out the correct kit before you start:
- **PVC/rubber gloves** and a **full-face respirator**
- an **ammonia squeeze bottle** for leak testing
- the **correct chlorine valve spanner**, a **"32" spanner**, and new **lead washers**

Before connecting, inspect the **serpentine** (the flexible "pigtail" linking the container to the manifold) for sharp burrs, cracks or holes, and check the threads on both the serpentine nut and the valve outlet. A new lead washer is fitted **every** time — never reuse an old one.

## The connect and disconnect sequence
Work in the right order so chlorine is never released to a joint you have not yet checked.

To **connect**:
1. Fit a new lead washer into the serpentine and seat the nut level with the valve outlet.
2. Tighten the nut clockwise by hand to a solid seat, then lock it with the valve spanner.
3. Open the chlorinator/manifold valves **first**, following your plant procedure.
4. Open the container valve by turning the spindle **anti-clockwise**.
5. Leak-test every connection by squirting **ammonia vapour** from the squeeze bottle. **Never squirt liquid ammonia solution onto the equipment** — it corrodes the fittings.

To **disconnect**: close the container valve clockwise, wait about a minute, close the system valve, loosen the serpentine nut, and ammonia-test as you go.

## Valve anatomy and freeing a stuck valve
The container valve is mostly **brass**, with a **Monel** stem, **PTFE** packing, a **lead** outlet-cap gasket, and a **fusible plug** that melts to relieve pressure if the container overheats. Treat it gently — it is the seal between you and the gas.

If a valve is stuck, **never strike the valve body with a hammer**. Use the chlorine valve spanner, hold it, and strike the **side of the spanner** with the palm of your gloved hand, turning **anti-clockwise** to open. Repeat if needed. If it still will not move, stop and tell your supervisor — forcing it risks shearing the valve and a full release.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§11–12._`,

  'c-dis-203/m4': `## Finding a leak with ammonia
Chlorine reacts with **ammonia vapour** to make a dense **white cloud of ammonium chloride** — the standard, reliable way to pinpoint a leak. Work the system methodically with the ammonia squeeze bottle:
1. start at the **container valve**
2. check the **serpentine** for cracks or holes
3. test the **main-line chlorine valve**
4. check the **chlorinator and flow meters**
5. follow the main line to the **catch pot**, testing every flange and gasket
6. continue to the end of the system

The moment you find the source, **close the container valve** and follow your maintenance and disconnection procedure. Use only **ammonia vapour** — never the liquid — and remember chlorine is only slightly soluble, so it will not simply wash away.

## Withdrawal rate and sizing the supply (worked example)
You cannot pull gas out of a container as fast as you like. Drawing too hard cools the container, **frosts** the pipework and makes the flow erratic. The supplier's rule (Chlorine Handling Information Pack): **draw no more than 1 % of the container's contents per hour**, at 18–20 °C. That is about **0.7 kg/h from a 70 kg cylinder** and **9 kg/h from a 925 kg tank**. The safe rate falls in cold weather. (Older references such as the WRC handbook quote higher rates — 1.3 kg/h from a 68 kg cylinder; use the supplier's lower figure.)

**Worked example.** A works dosing chlorine uses **50 kg/day**. How many 70 kg cylinders must be online?
- Convert to an hourly rate: \`50 kg/day ÷ 24 h = 2.1 kg/h\` (use the **Converters** and **Dosage Calculator** tools).
- Each cylinder safely delivers \`1 % × 70 kg = 0.7 kg/h\`.
- Cylinders needed: \`2.1 ÷ 0.7 = 3\`.

So **three cylinders must be manifolded** (3 × 0.7 = 2.1 kg/h). That leaves no margin, so in winter or as the plant grows, add a fourth — or move to a 925 kg tank, which alone delivers about 9 kg/h. **Sanity-check:** drawing all 2.1 kg/h from one cylinder is three times the limit, which would frost the cylinder and starve the dose — exactly the symptom that tells you a manifold is undersized.

## Suck-back, liquefaction, frosting and ferric chloride
Several classic faults follow from the same physics:
- **Suck-back (reverse flow):** if chlorine flow stops — supply runs empty, the wrong valve is shut, or an injector seat fails — water can be drawn back into the line, forming acid and a dark-red **ferric chloride** sludge that has caused serious accidents. Prevent it with **non-return valves, flow interlocks, vacuum breakers** or a **barometric loop** (useful only at atmospheric pressure, extending more than **11 m** above the liquid).
- **Liquefaction:** gas re-condenses where a line runs colder than the pressure-temperature equilibrium; a **pressure-reducing valve** prevents it.
- **Frosting:** harmless in itself, but a clear sign you are exceeding the withdrawal rate.
- **Moist chlorine:** moisture entering during connections forms ferric chloride — a yellow powder that turns brown and viscous, plugging lines and crippling vaporisers. Minimise moisture every time you break a joint.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§5, 12–13; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._`,

  'c-dis-203/m5': `## The chlorine-incident drill
Any escape of chlorine to the atmosphere is an **incident**. Work the steps in order and do not improvise:
1. **Raise the alarm.** Sound the alarm and call for help.
2. **Evacuate crosswind, then upwind.** Move sideways, at 90° to the wind, then upwind to the assembly point. Check the windsock.
3. **Count heads.** Account for every person on site.
4. **Call the emergency number** on your site plan, and the chlorine supplier's emergency line.
5. **Only trained responders, in SCBA and a chlorine gas suit, go near the leak.** They find it with ammonia vapour and close the container valve. If the valve or the container itself leaks, they fit the emergency kit.
6. **Never spray water on a leaking container.** Wet chlorine eats the metal away, so the hole gets bigger and the leak gets worse.

If someone is down in the gas, do not go in after them. A trained responder in SCBA removes the casualty to clean air.

### For trained cylinder handlers: step 5 in detail
Only handlers who are trained and equipped for leak work do this, and never alone:
- Put on the SCBA and the gas suit in a **clean area, free of chlorine**. They are kept in a marked cabinet near the plant, never in a room that holds chlorine.
- An **assistant stands by outside** the contaminated zone, with their own SCBA ready.
- **Ammonia-test** to find where the leak is.
- **Close the container valve** to stop the source, and confirm that it is shut.
- If the valve or the container itself leaks, seal the container with the **Emergency Kit** and hand over to the supplier's emergency team.
- Ammonia-test again to confirm that the leak has stopped, and tell the chlorine supplier about the incident and its cause.

## Evacuation and responder PPE
Move people **sideways — 90° to the wind — and then upwind**, and keep going until the chlorine smell is gone. Do **not** assume an upper floor or rooftop is safe: local air currents carry the gas, and height alone is no protection. Where levels are high, those without protection breathe through a wet cloth with **slow, shallow** breaths while they leave. If the gas reaches a building or a vehicle, close the windows, doors and vents (a wet towel along the bottom of a door helps), and **switch off the air-conditioning** so that gas is not drawn inside.

A responder who enters the gas must wear the right protection or they become the next casualty. The site's minimum kit is a **self-contained breathing apparatus (SCBA, or BA set)**, a **chlorine gas suit**, a **full-face mask and respirator**, **safety boots** and **PVC gloves**. To go into the gas, a responder wears the BA set and the gas suit: a canister respirator is for routine work and escape only. Renew canisters and cartridges by the manufacturer's expiry date, after any use in a leak, and whenever they are damaged. If you smell chlorine through a canister, it has failed: leave the area at once.

## First aid by exposure type
Do not become the next casualty. **A trained responder in SCBA removes the casualty to clean air.** Then reassure them — exposure causes real panic. Give **nothing by mouth** to anyone unconscious or convulsing.
- **Skin (no frostbite):** flush with copious running water for 20 minutes. **If frostbitten** by liquid chlorine, get medical help — do **not** rub or flush.
- **Eyes:** flush at low pressure for 15–20 minutes with the lids held apart; attempt **no** chemical neutralisation. If the tissue is frozen, seek medical attention.
- **Mild inhalation:** move to clean air, keep the person upright, warm and quiet, and have them breathe slowly and shallowly, resisting the urge to cough.
- **Severe inhalation:** if breathing has stopped, secure the airway and begin **artificial respiration**, continuing until a doctor or emergency service arrives.

## Emergency kits, the action plan and fire
Keep **Emergency Kit "A" (cylinders) or "B" (tanks)** ready, stored cool and dry, away from sunlight **and away from the chlorine installation** so a leak cannot block access. Inspect it every six months: replace cracked gaskets, check threads, remove rust using no penetrating oil, and confirm the kit is complete.

A **displayed emergency action plan** must name the key people to notify, give step-by-step actions for staff near the leak, and set out the first-aid procedure. In a **fire**, remember chlorine does not burn but **intensifies** other fires as an oxidiser. The priority is to evacuate and tell the fire department exactly what is stored and where. **Water** is the preferred medium for keeping containers cool, because a container that gets too hot can burst; responders wear BA sets, because water on chlorine releases more gas. **Never spray water on a leaking container**: wet chlorine eats the metal away and makes the leak worse.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§3, 5–8; Hadron Group Chlorine Training Manual — Emergency Response Procedures._`,


  /* ───── DIS-204 — Solid Chlorine Donors: SDIC & TCCA ───── */

  'c-dis-204/m1': `## The two isocyanurates: dichlor and trichlor
Solid chlorine donors give operators a dry, stable alternative to chlorine gas and hypochlorite. Two dominate.

**Sodium dichloroisocyanurate (SDIC)**, or **“dichlor”**, is a granular (sometimes tablet) compound of chlorine bound to **cyanuric acid** with sodium. It carries about **56–60% available chlorine** and is **nearly pH-neutral** in water, so it shifts water balance very little. SDIC granules dissolve fast and completely.

**Trichloroisocyanuric acid (TCCA)**, or **“trichlor”**, is the more concentrated of the two at about **90% available chlorine**. It comes as slow-dissolving tablets or pucks (often 3-inch) for feeders and floaters. Unlike SDIC, TCCA is **acidic** — its solution pH is around **2.5–3** — so continued use pulls pH and alkalinity down.

Both are **organic** (cyanurate-based) and classed as **stabilised** chlorine. As dry solids they store extremely well: TCCA tablets keep roughly **98% of their potency after three years** in proper storage, where liquid bleach loses about 5 % of its strength a month at 20 °C, and more in heat.

## How they release chlorine
Available chlorine is the figure that matters: it tells you how much active chlorine each kilogram delivers. When SDIC or TCCA dissolves, the chlorine in the molecule is released into the water as **hypochlorous acid** (\`HOCl\`) — the same free-chlorine species you get from gas or hypochlorite, and the agent that actually does the work.

That free chlorine **oxidises and destroys** bacteria, viruses, fungi and algae by attacking their cell walls and proteins. Holding a proper free-chlorine residual is what keeps water disinfected and stops algae blooming. The practical difference between the products is not _what_ they release but _how fast_: SDIC dumps its chlorine quickly, TCCA trickles it out slowly.

## Stabilised chlorine and cyanuric acid
The “stabilised” label comes from the **cyanuric acid (CYA)** in the molecule. CYA behaves like a **sunscreen for chlorine**: it shields free chlorine from the sun’s UV, which otherwise destroys an unstabilised residual rapidly. In an outdoor pool or open tank, stabilised chlorine therefore lasts far longer between doses than cal-hypo or liquid bleach.

There is a catch, covered later: CYA does not evaporate, so it accumulates every time you dose. A moderate level helps; too much works against you. For potable supply, remember that isocyanurates also add CYA to the water — a consideration that keeps gas chlorine and hypochlorite the usual choice on large municipal works, with SDIC and TCCA favoured for pools, small or package systems, and point-of-use disinfection.

_Source: Hadron Group Chlorine Training Manual — SDIC and TCCA Technical Overview, §1.1–1.3._`,

  'c-dis-204/m2': `## SDIC versus TCCA
The choice between the two solid donors comes down to **speed of release and pH**.
- **SDIC (dichlor):** ~56–60% available chlorine, fast and complete dissolving, **pH-neutral**. Good for quick adjustments and daily dosing without residue or water-balance upset.
- **TCCA (trichlor):** ~90% available chlorine, slow-dissolving tablets, **acidic (~pH 2.8)**. Built for steady, hands-off feed through a floater or erosion chlorinator.

Higher strength means less product for the same effect: roughly **100 kg of TCCA carries the chlorine of ~140 kg of 65% cal-hypo**.

## Compared with calcium hypochlorite and liquid chlorine
Operators also meet two **unstabilised** chlorines:
- **Calcium hypochlorite (cal-hypo):** typically **65% (up to 70%) available chlorine**, **alkaline** (raises pH and alkalinity), and it **adds calcium hardness** — so it can scale surfaces and equipment. It is a strong oxidiser that is especially hazardous in storage if contaminated, and it is the usual choice for fast **shock** dosing.
- **Liquid sodium hypochlorite (bleach):** cheap up front and easy to pump, but **unstabilised**, with a **short shelf life** (it loses about 5 % of its strength a month at 20 °C, and more in heat) and the spill and corrosion problems of a bulk liquid.

The trade-off in side-products is the key idea: cal-hypo leaves **calcium** behind, SDIC/TCCA leave **cyanuric acid**. Both accumulate because neither evaporates — so the operator chooses which one they would rather manage.

## Matching the product to the job
A simple way to position the four:
- **Shock / rapid lift:** cal-hypo (or SDIC granules for a smaller, gentler boost).
- **Steady maintenance, outdoor, low supervision:** TCCA tablets in a feeder — the stabiliser and slow release shine here.
- **Daily dosing with minimal pH impact:** SDIC granules.
- **Large municipal potable works:** gas chlorine or hypochlorite, where CYA carryover is undesirable.

There is no single “best” product; there is the right product for the duty, the water chemistry and how often someone can attend the plant.

_Source: Hadron Group Chlorine Training Manual — Comparison with Other Chlorine Options, §2.1–2.2._`,

  'c-dis-204/m3': `## Feeders, floaters and manual dosing
Match the dosing method to the product.
- **TCCA tablets** go into an **erosion chlorinator, tablet feeder or floater**, where water passing over the tablet dissolves it slowly for a constant feed — ideal where no one attends daily.
- **SDIC granules** are dosed **manually** or through a powder-capable system, dissolving quickly for an immediate, residue-free boost.
- **Cal-hypo** is reserved for **shock**, dosed separately.

A hard rule: **dedicate a feeder to one product**. Never load a second chlorine type into a feeder that has held another — residues of incompatible chemicals are exactly what cause violent reactions.

## Worked example: dosing to a target residual
The available-chlorine figure lets you size a dose. Suppose you must lift free chlorine by **2 mg/L** in a **50 m³** tank.
- Chlorine required: \`2 mg/L × 50 000 L = 100 000 mg = 100 g\` of available chlorine (use **Converters** for the units).
- With **SDIC at 56%**: \`100 g ÷ 0.56 ≈ 179 g\` of product.
- With **TCCA at 90%**: \`100 g ÷ 0.90 ≈ 111 g\` of product.

Run the same sum in the **Dosage Calculator** tool to confirm. **Sanity-check:** TCCA needs noticeably less product than SDIC for the identical chlorine demand — exactly what its higher strength predicts. Remember this lift sits _on top of_ the water’s chlorine demand, so the real dose to hit a target residual is higher; always confirm with a measured residual after contact.

## Managing cyanuric acid and the residual
Every dose of SDIC or TCCA adds a little **CYA**, and it never leaves on its own. A moderate level (around **30–50 ppm**) protects the residual; let it climb to roughly **80–100 ppm** and you hit **over-stabilisation** — the chlorine is “locked” and loses kill power even though a test still shows chlorine present.

Those figures are for pools and other water that recirculates. In drinking water the product passes through once, so CYA does not build up, but the dose is capped. The WHO guideline values are **50 mg/L for sodium dichloroisocyanurate** and **40 mg/L for cyanuric acid**. Use only a product certified for drinking water (for example to NSF/ANSI 60), and stay within the maximum use level on its certificate.

Control it by **partial dilution** (drain and refill some water) or by switching to an **unstabilised** chlorine for a spell. Monitor the trio together: **free chlorine, pH and CYA**. A residual that will not hold despite steady dosing, alongside high CYA, is the classic over-stabilisation signature.

_Source: Hadron Group Chlorine Training Manual — Technical Overview and Comparison, §1.2–2.1._`,

  'c-dis-204/m4': `## Store it dry, cool and segregated
Solid chlorine is forgiving in storage _if_ you keep it dry and apart.
- Keep it **cool, dry and well-ventilated**, out of direct sun and away from any heat source.
- Store in **original, labelled containers**, tightly closed — absorbed moisture makes the product clump or set into a “brick”.
- Keep the area **clean and free of combustibles**, and store chlorine **away from flammables and organics** (fuels, oils, fertiliser, leaves).
- **Lock** the store against unauthorised or curious access, and run it **first-in, first-out**.

## The cardinal rules: never mix, add chemical to water
A few rules prevent almost every serious solid-chlorine accident:
1. **Never mix different chemicals.** Add chlorine, acid and algaecide **separately** to the water, never together in one bucket. Above all, **never mix or store SDIC/TCCA with calcium hypochlorite** — the combination can cause a **fire or explosion**.
2. **Add chemical to water, never water to chemical.** If you pre-dissolve granules, fill the bucket with water first, then add the product while stirring. Dumping water onto chlorine can react violently and spatter.
3. **Use clean, dry, dedicated scoops** — one per product, never interchanged. Moisture or another chemical’s residue on a scoop is enough to start trouble.
4. **Wash hands after handling**, even if you wore gloves.

## Why mixing is so dangerous
All chlorine donors are **strong oxidisers**. Bring an oxidiser into contact with an incompatible chemical, an organic, or even moisture and it can react fast and exothermically — enough to ignite. **Cal-hypo** is the worst offender: a strong (Class 3) oxidiser that has caused pool-room fires after contact with a trace of oil, soda or another chlorine product, which is why it must never sit near trichlor.

Heat and contamination are the triggers: organic chlorines can **decompose and release gas** if heated, and **no flames or smoking** belong anywhere near the store. Chlorine itself does not burn — but as an oxidiser it makes everything around it burn far more fiercely.

_Source: Hadron Group Chlorine Training Manual — Safety, Storage and Handling Guidelines, §4.1–4.2; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._`,

  'c-dis-204/m5': `## Cleaning up a dry spill
A scattered bucket of granules is a routine, manageable event if you work in order:
1. **Clear people** from the area, especially anyone without protection.
2. Put on **PPE** — at least gloves and goggles, plus a dust mask.
3. **Sweep** the material gently into a **clean, sealable plastic container**, using a dedicated clean scoop or broom.
4. **Do not add water** to the spill and **do not vacuum** — a vacuum motor can ignite chlorine dust unless it is explosion-proof.
5. **Ventilate** to clear the chlorine odour. Clean, uncontaminated product may go back in its bucket; anything dirty is disposed of as chemical waste.

## First aid by exposure type
Protect yourself first, then treat. Give **nothing by mouth** to anyone unconscious or convulsing.
- **Eyes:** flush immediately with water for at least **15 minutes**, holding the lids open, then seek medical attention.
- **Skin:** remove contaminated clothing and flush with plenty of water; wash with soap and water. Granules left on skin can burn.
- **Inhalation:** move the person to **fresh air**. A mild whiff usually clears with fresh air; if breathing is difficult, get medical help.
- **Ingestion:** **do not induce vomiting**; rinse the mouth and seek medical attention or call a poison centre.

Keep the **safety data sheet** and a poison-centre number accessible — medical staff will ask what was involved.

## Fire and large spills
For a **large spill** — say a drum tips in a wet area and starts fuming chlorine gas — **evacuate** and call the **fire department**. Only trained responders in SCBA go into the cloud.

In a **fire**, remember chlorine **does not burn** but, as an oxidiser, **intensifies** any fire. **Water** is the preferred medium because it cools and dilutes (it also releases some gas, so responders wear self-contained breathing apparatus). Do not put a dry-chemical extinguisher straight onto burning chlorine product. The order of priority is always **people first, chemicals second**: evacuate, then tell the fire service exactly what is stored and where.

_Source: Hadron Group Chlorine Training Manual — Emergency Response Procedures, §4.3._`,

  /* ───── DIS-301 — Disinfection By-products & Compliance ───── */

  'c-dis-301/m1': `## The four families of DBPs

Disinfection necessarily creates by-products. The four major families:

### Trihalomethanes (THMs)
Chloroform (CHCl₃), bromodichloromethane (CHCl₂Br), dibromochloromethane (CHClBr₂), bromoform (CHBr₃). Sum = Total THMs (TTHM). SANS 241-1:2015 has no TTHM limit. It sets four limits: chloroform 300 µg/L, bromoform 100 µg/L, dibromochloromethane 100 µg/L, and bromodichloromethane 60 µg/L. The sum of each result divided by its limit must not exceed 1. Formed when free Cl reacts with NOM.

### Haloacetic acids (HAAs)
Five regulated species: monochloroacetic, dichloroacetic, trichloroacetic, monobromoacetic, dibromoacetic. Sum = HAA5. The USEPA limit is 60 µg/L. SANS 241-1:2015 sets no HAA limit.

### Inorganic by-products from ClO₂
Chlorite (ClO₂⁻), chlorate (ClO₃⁻). SANS 241-1:2015 does not list them; the WHO provisional guideline of 0.7 mg/L for each applies. DIS-302 covers their control in detail.

### N-nitrosamines
NDMA (N-nitrosodimethylamine) — formed from chloramination of certain organic precursors. WHO provisional 100 ng/L. A growing concern in chloraminated networks.

## Brominated DBPs

If raw water contains bromide (typical estuarine / agricultural inputs), bromine substitutes onto the THM/HAA molecules. The brominated species are 10–100× more carcinogenic per mass than chlorinated. Even a modest bromide rise dramatically shifts toxicology.

## Why DBP control matters

USEPA's Stage 2 D/DBP rule found that long-term exposure to TTHM correlates with bladder cancer. The SANS 241 limits for the individual THMs reflect the same concern. The compliance challenge is that TTHM forms _continuously in the network_, so the highest concentration is at the network extremes where contact time is longest.

_Source: USEPA Stage 2 D/DBP Rule; SANS 241-1:2015 Table 2 and clause 4.3.6; Nalco Water Handbook Ch 9._`,

  'c-dis-301/m2': `## The driver variables

Total THM formation predictably depends on:

- **NOM concentration** — measured as TOC (total organic carbon) or UV-254 absorbance. Higher TOC = more THM precursors.
- **Chlorine dose** — higher dose produces more THM, but the relationship plateaus.
- **Contact time** — TTHMs form continuously over days. The longest hydraulic age in the network sets compliance.
- **pH** — higher pH increases THM yield and shifts toward the more brominated forms.
- **Temperature** — THM formation roughly doubles per 10 °C rise.
- **Bromide** — drives the chlorinated → brominated shift.

## The SUVA proxy

SUVA = (UV-254 / TOC) × 100. A SUVA > 4 L/(mg·m) indicates aromatic, hydrophobic NOM that is highly reactive with chlorine. SUVA < 2 indicates non-reactive NOM. Use SUVA to predict whether your raw water is THM-prone — raw waters from upper-catchment dams with peat or fynbos drainage often have SUVA 4–6.

## Predicting the value

Published empirical models, such as those of Amy and co-workers for the USEPA, predict TTHM from TOC, chlorine dose, temperature, pH, bromide, and time. Each model has its own units and limits, so use the published form if you need a number. For operations, use the trend: TOC, temperature and pH dominate, contact time matters, and bromide changes the species mix.

## Worst-case sampling location

Find the longest hydraulic-age point in your network. Take THM samples there at the frequency in your SANS 241 monitoring programme. A running annual average at each location (the USEPA's LRAA) shows the trend, but SANS 241 compliance is judged on each result against the limits in m1.

_Source: Amy et al., USEPA — Disinfection By-products Information Collection Rule; Nalco Water Handbook._`,

  'c-dis-301/m3': `## Enhanced coagulation

The cheapest THM mitigation is to remove the precursors before chlorination. Enhanced coagulation:

- Higher coagulant dose (1.5–2.5× sweep dose)
- Slightly lower coagulation pH (6.0–6.5 for alum; 5.5–6.0 for ferric)
- TOC removal target tied to raw-water TOC and alkalinity (USEPA Stage 1 D/DBP Step 1 table)

For raw TOC 2–4 mg/L and alkalinity under 60 mg/L, the USEPA target is 35 % TOC removal. For TOC 4–8 mg/L at the same alkalinity, it is 45 %. Achievable with ferric or PAC + acid; alum struggles below pH 6.

## GAC adsorption

Granular activated carbon polishes residual TOC. Two configurations:

- **GAC sandwich** — replaces top 15 % of sand depth in a multimedia filter. Cheap retrofit, life 6–18 months, easy to switch back.
- **Post-filter GAC contactor** — a separate vessel after the sand filter, EBCT 10–20 min, virgin GAC life 12–36 months, on-site or off-site reactivation.

GAC removes 30–70 % of TOC depending on pore-size match.

## Move the chlorine point

Chlorinate after the precursors have been removed. Moving the first chlorine dose from the raw water to after clarification or filtration cuts THM formation, because less NOM is left to react. If you need pre-oxidation for iron, manganese, or algae, use permanganate or ClO₂ in place of chlorine.

## Switch primary disinfectant

If TTHM still exceeds, change the primary:

- **Chloramine network** — use free Cl for primary disinfection (short contact in clear well), then add ammonia at clear-well outlet to form chloramine for the network. THM formation effectively halts at the works.
- **ClO₂** — no THM formation at all from primary disinfection.

## Reduce contact time

The clear well is the single biggest place TTHM forms. Many older clear wells provide 2–4 h HRT, far more than needed for Ct compliance. A shorter, properly-baffled tank (1 h HRT, BF 0.7) gives the same Ct with much less THM yield.

_Source: USEPA Stage 1 D/DBP Rule § 141.135; WRC research projects on enhanced coagulation; Hadron Service Reports._`,

  'c-dis-301/m4': `## Where to sample

Sample THMs in the distribution system where the residence time is longest. Good locations are:

- Far end of distribution (longest hydraulic age)
- Storage tank outlet (long contact)
- Dead-end zones (high age + biofilm)
- Network pressure-zone interfaces

For a network served by a 5-ML/d works with a 24 h tankage + 48 h pipe age, the worst point is usually 60–80 km of pipe from the works.

## Frequency

THMs are chronic-health determinands. Where your risk assessment includes them, SANS 241-2 risk-defined monitoring is monthly at the raw water, the final water, and critical distribution points (see POT-302).

The population-based quarterly tables that are often quoted are USEPA rules, not SANS 241.

## Sample handling

THMs are volatile. Sample collection rules:

- Use the vials that your laboratory supplies (usually 40 mL glass with a PTFE-lined septum), filled with no headspace
- The vial contains sodium thiosulfate to dechlorinate the sample (stops further THM formation in the bottle)
- Cap tightly, no air bubble
- Cool 4 °C, hold ≤ 14 days before analysis
- Analyse by GC-ECD or GC-MS per APHA 6232 / EPA 524.2

## Checking a result against SANS 241

Divide each THM result by its limit and add the four ratios. Example: chloroform 120 µg/L, bromodichloromethane 30 µg/L, dibromochloromethane 20 µg/L, and bromoform 5 µg/L.

  120/300 + 30/60 + 20/100 + 5/100 = 0.40 + 0.50 + 0.20 + 0.05 = 1.15

Each compound is under its own limit, but the sum of the ratios is over 1, so the sample fails.

Track a running annual average at each location as well (the USEPA's LRAA). It shows the trend, and it keeps the focus on each location, not on the network average.

## Audit defence

For an exceedance to stand up to challenge or appeal: chain-of-custody complete, sample integrity documented (no headspace verified, dechlorination dose noted), method accreditation valid, lab QC samples passed, calibration records on hand. Anything weaker and the exceedance can be challenged.

_Source: SANS 241-1:2015 Table 2; SANS 241-2:2015; APHA 6232; USEPA Stage 2 D/DBP Rule (LRAA)._`,

  /* ───── DIS-302 — Chlorite & Chlorate Control ───── */

  'c-dis-302/m1': `## Why ClO₂ has a different by-product profile
Chlorine dioxide earns its place largely because of a single advantage over free chlorine: it **does not form trihalomethanes (THMs)**. ClO₂ does not react with ammonia and reacts with organics by oxidation rather than chlorine substitution, so the organic-DBP burden that drives chlorine compliance is largely absent.

The trade-off is a different family of by-products. ClO₂ produces **chlorite** (\`ClO2-\`) and **chlorate** (\`ClO3-\`), two inorganic oxyanions, plus small amounts of lower chlorinated organics. These are the by-products an Advanced operator on a ClO₂ plant must understand and control — they are governed by their own guideline values and cannot be removed as cheaply as you might hope.

## Chlorite: the inevitable by-product
Chlorite is unavoidable wherever ClO₂ is used. When ClO₂ reacts in water, **about 50–70% of it appears immediately as chlorite** (with chloride). In other words, the moment ClO₂ does its disinfecting work, most of it has already become chlorite. Chlorite is itself a **strong oxidiser**, and it is the dominant inorganic by-product of ClO₂ disinfection.

Because the conversion is so high, chlorite cannot be designed away — only limited, by dose discipline, and removed, which a later module covers. It is also bounded by mass balance: chlorite formed from ClO₂ can never exceed the ClO₂ actually applied, a useful check on the 50–70% arithmetic. A measured chlorite above about 70% of the ClO₂ dose points somewhere else: unreacted chlorite is coming through from the generator (see DIS-202), so check the generator.

## Chlorate and the hypochlorite link
Chlorate sits in a chain: **hypochlorite → chlorite → chlorate → (ultimately) perchlorate**. It arises two ways on a treatment works:
- from **chlorine dioxide**, through disproportionation and sunlight-driven photolysis; and
- from **sodium hypochlorite**, which slowly decomposes — especially when warm — forming chlorite, chlorate and eventually perchlorate.

This is the key idea for chlorate: it is **not unique to ClO₂ plants**. Any works dosing aged or warm liquid hypochlorite can carry chlorate into supply, even with no ClO₂ anywhere. Solid calcium hypochlorite decomposes far more slowly, so it is the lower-risk source.

_Source: EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2; Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §1.4–1.5._`,

  'c-dis-302/m2': `## ClO₂ disproportionation and photolysis
Chlorine dioxide is stable in pure, dark water but breaks down in real water by two routes.

**Disproportionation.** In the presence of hydroxide ions it splits into chlorite and chlorate:
\`2ClO2 + 2OH- → ClO2- + ClO3- + H2O\`.
The reaction speeds up with **alkalinity (basicity)** and is **catalysed by transition metals** such as iron and copper, and by hypobromite and hypochlorite ions. ClO₂ is also reduced to chlorite and chloride by reaction with **total organic carbon**.

**Photolysis.** ClO₂ is **photoreactive**: sunlight drives it to chlorate, chlorite and chloride, particularly in alkaline solution, and chlorate formation tends to be **higher at low pH**. Open contact tanks and sunlit channels therefore quietly raise chlorate.

## Generator performance and free-chlorine reactions
How the ClO₂ is made matters as much as how it is used. **As much as 35% of the chlorate found in a distribution system can be attributed to the type and tuning of the ClO₂ generator** — a poorly optimised generator carries unreacted chlorate feedstock straight through.

There is also a trap when ClO₂ and chlorine are used together: **if chlorite is present and not removed, it reacts with applied free chlorine to form chlorate** and chloride. Adding chlorine downstream of an uncontrolled chlorite residual simply converts one regulated by-product into another.

## Chlorate from sodium hypochlorite
On hypochlorite plants the chlorate problem is a **storage problem**. As a hypochlorite solution ages — faster when warm — it decomposes through chlorite to chlorate, and its **available chlorine falls**. That drop forces the operator to **dose more product to hold the residual**, and the extra product brings extra chlorate into the water. Purchased hypochlorite is typically 12–15% strength; topping an old batch with fresh solution **accelerates** chlorate formation rather than diluting it.

_Source: EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2; Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §1.5, 2.2, 4._`,

  'c-dis-302/m3': `## The guideline values
The numbers an operator works to:
- **Chlorite — 0.7 mg/L** (WHO provisional guideline value).
- **Chlorate — 0.7 mg/L** (WHO provisional guideline value).
- **Chlorine dioxide — no guideline value.** Any ClO₂ left at the tap is reduced to chlorite on ingestion, so the chlorite value covers it. The ClO₂ **taste-and-odour threshold is about 0.2–0.4 mg/L**.

Both by-product values are **provisional**, set by JECFA from acceptable daily intakes (chlorite ADI 0–0.03 mg/kg bw; chlorate ADI 0–0.01 mg/kg bw). _SANS 241-1:2015 does not list chlorite or chlorate. Clause 4.3.6 refers determinands that it does not list to the WHO guidelines, so the WHO provisional values apply._

## Why they matter: health effects
The limits exist because both anions are biologically active oxidisers.
- **Chlorite** causes **oxidative stress in red blood cells** — methaemoglobinaemia and haemolytic anaemia at sufficient dose. People with **G6PD deficiency** are more vulnerable. The guideline derives from reduced organ weight and red-cell effects in toxicity studies.
- **Chlorate** most sensitively affects the **thyroid**, by reducing iodide uptake — a particular concern for **iodine-deficient pregnant women** and a flagged **neurodevelopmental** uncertainty. Its mechanism is shared with perchlorate, nitrate and thiocyanate. At high acute doses chlorate, like chlorite, is a red-cell oxidant.

## The disinfection-first principle
There is a hard rule attached to these provisional values: **difficulties in meeting them must never be a reason to compromise adequate disinfection**. The values are provisional precisely because aged hypochlorite or ClO₂ can push chlorate or chlorite past them, and WHO is explicit that microbial safety comes first. The operator’s task is therefore to **control by-products by prevention and removal**, not by under-dosing the disinfectant.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §5.1–5.3; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §3 (Health Effects)._`,

  'c-dis-302/m4': `## Prevent at the generator
The cheapest chlorate is the chlorate you never make. On a ClO₂ plant:
- **Optimise and tune the generator.** With up to a third of distribution chlorate tied to generator performance, correct chemical ratios and good conversion efficiency are the first lever.
- **Minimise unreacted feedstock** — excess chlorine or chlorate carried through the generator ends up in the water.
- **Apply only the ClO₂ dose you need.** Since 50–70% becomes chlorite, every unnecessary milligram of ClO₂ is unnecessary chlorite.
- **Limit sunlight exposure** on contact tanks and channels to curb photolytic chlorate.

## Remove chlorite
Chlorite, unlike chlorate, **can be removed**. Effective reductants are **ferrous iron** (Fe²⁺), **sulfur-based reducing agents** such as sulfite, and **activated carbon**, each reducing chlorite toward chloride. Removal matters most when **ClO₂ is used as a pre-oxidant** ahead of the main train.

Sequence matters: **reduce the chlorite before adding any free chlorine**, or the leftover chlorite will convert to chlorate. Chemical reduction can take ClO₂ and chlorite effectively to **<0.1 mg/L**, though it is normal to leave a **few tenths of a mg/L of ClO₂ residual** for distribution protection.

## Manage hypochlorite to limit chlorate
Where hypochlorite is the disinfectant, chlorate is controlled in the **store**:
- buy and **use stock fresh** (ideally within about a month);
- keep it **cool and out of sunlight**;
- **dilute** concentrated solution to slow the conversion to chlorate;
- **never top up an old batch with new solution** — it accelerates decomposition;
- run **first-in, first-out**, and prefer **solid calcium hypochlorite** where chlorate is critical.

## Why chlorate is special
Chlorate has **no low-cost removal once formed**. Granular activated carbon does **not** work — chlorate is only reversibly adsorbed and bleeds back off. Anion exchange and reverse osmosis can remove it but are **high-cost**. The practical conclusion is blunt: for chlorate, **prevention is the only affordable control** — prevent its addition from hypochlorite and its formation at the ClO₂ generator.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §2.2, 4; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2._`,

  'c-dis-302/m5': `## What to monitor and how
A ClO₂ by-product programme tracks three things together:
- **ClO₂ residual**, measured **on-site**, to confirm disinfection and to see how much oxidant is left to decay into by-products.
- **Chlorite and chlorate**, determined by **laboratory analysis** as the two oxyanions, and logged against their guideline values in the **LIMS** record.
- **Generator performance**, since its tuning drives a large share of chlorate.

Trend the applied **ClO₂ dose against the resulting chlorite and chlorate**: a rising dose, an ageing hypochlorite batch, or a drifting generator will all show as climbing by-products before a limit is breached.

## Worked example: ClO₂ dose versus chlorite formed
Estimate the chlorite a dose will create before you commit to it. Suppose a works applies **ClO₂ at 1.0 mg/L**, and field experience puts the conversion at about **60%**.
- Expected chlorite: \`1.0 mg/L × 0.60 = 0.6 mg/L\` (use **Dosage Calculator** and **Converters**).
- Compare with the guideline value: **0.6 mg/L against 0.7 mg/L** — already close.

At the top of the 50–70% range the same dose gives \`1.0 × 0.70 = 0.7 mg/L\`, sitting **on the limit**. **Sanity-check:** chlorite formed from ClO₂ can never exceed the applied ClO₂ (1.0 mg/L), so a calculated value above that is an arithmetic error. A measured chlorite above about 0.7 mg/L at this dose (70% of it) is different: it points to unreacted chlorite from the generator, so check the generator (DIS-202). The lesson is that even a modest ClO₂ dose can take chlorite to its guideline value, so dose discipline and chlorite removal are not optional.

## When you exceed a limit
If chlorite or chlorate breaches its value, the response is governed by the disinfection-first principle:
1. **Do not cut the disinfectant** to chase the number — microbial safety comes first.
2. **Find the source:** generator tuning, an aged or warm hypochlorite batch, an over-high ClO₂ dose, or chlorite meeting free chlorine downstream.
3. **Act on it:** retune the generator, refresh hypochlorite stock, trim the dose, or add chlorite removal ahead of chlorination.
4. **Record the non-conformance and corrective action** through the **LIMS** CAPA trail, and verify with repeat sampling.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §4–5; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2._`,

  /* ───── POT-302 — SANS 241 Compliance: Monitoring, Sampling & Non-conformance ───── */

  'c-pot-302/m1': `## What SANS 241-2 adds to SANS 241-1
SANS 241-1 tells you the **limits**; SANS 241-2 tells you **how to apply them**. Part 2 is the operating manual for compliance, and it sets out five linked elements:
- a **water quality risk assessment** — from raw water through the works to the point of delivery;
- **water quality monitoring** — operational and compliance programmes, with sampling points, frequencies and determinands;
- **response monitoring** — incident management when a limit is exceeded;
- **verification** — calculating compliance against the SANS 241-1 limits; and
- a **water safety plan** — the comprehensive, preventive risk-management system that ties the rest together.

The thread running through all of it is a **risk-based management approach**: the goal is safe water at all times, not just a passing certificate.

## Prescribed versus risk-defined monitoring
A works runs **two monitoring programmes at once**:
- the **prescribed water quality monitoring programme** — the **mandatory minimum** that every works must do, covering the prescribed process risk indicators at set frequencies; and
- the **risk-defined water quality monitoring programme** — **system-specific**, covering the **extra determinands the risk assessment has flagged** as a potential problem, at frequencies set by the associated risk.

The prescribed programme is the same backbone everywhere; the risk-defined programme is what makes monitoring fit *your* catchment and *your* works.

## Sampling points across the supply chain
Sampling points must let you **verify quality along the whole supply chain**. At minimum they include:
- **raw water**;
- **final water** (what leaves the treatment process);
- **representative points of delivery**; and
- enough points **within the distribution zone to give at least 80% coverage** of the distribution system area.

Distribution points should target where quality is most likely to deteriorate — reservoirs, major delivery points, **network dead ends**, remote supply points, and high-occupancy or sensitive sites such as **hospitals and schools**. A subset of these, the **critical distribution sample points**, are where the greatest deterioration is expected and are used for risk-defined monitoring and the annual full SANS 241 analysis.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§1, 5.1–5.2, definitions)._`,

  'c-pot-302/m2': `## What the risk assessment is, and when to do it
The water quality risk assessment is the process of **identifying and documenting every hazard, and quantifying the risk**, across the supply chain from catchment to point of delivery. It is the foundation — the monitoring programme is built from its findings.

It must be conducted **at least annually**, timed to cover the period of **poorest water quality or peak demand**, and also **whenever a trigger occurs**, namely:
- a change in the **raw water** supply;
- a **failure** of a treatment-process component;
- a **new** treatment system, or a **refurbished** one recommissioned;
- a **new or altered distribution** system or zone; or
- a **different treatment chemical** being used.

Each of these can change the risk picture, so full information on spatial and temporal risks has to be refreshed.

## Quantifying and grouping hazards
Risks are quantified by assessing **each determinand over the review period against its SANS 241-1 limit**. The assessment must cover **all the determinands in Tables 1 and 2 of SANS 241-1**, plus any **additional determinands anticipated** in the water but not listed — which means looking at **catchment land uses and activities** that could introduce hazards the standard does not name.

Hazards are then grouped the same way SANS 241-1 classifies them: **acute** (bacteria, viruses, protozoa and some chemicals — immediate risk), **chronic health**, **other identified contaminants**, **aesthetic**, and **operational** (turbidity, conductivity, pH, disinfectant residual and the like).

## Interpreting results to adapt monitoring
The point of the assessment is to **adapt the monitoring programme**, and the logic turns on comparing raw and final water:
- exceeds the limit in **both raw and final** → the treatment is **not removing it** → install or optimise treatment, and add it to the **risk-defined** programme;
- exceeds in **raw only** but is removed to comply in **final** → infrastructure is adequate → keep it in the **risk-defined** programme to verify that performance is sustained;
- **both raw and final comply** → risks are acceptable → keep the **prescribed** programme and analyse the remaining SANS 241-1 determinands **at least annually**.

Treatment chemicals deserve special watch: **aluminium, iron, disinfectant residuals and ammonia** can themselves add risk, and by-products such as **trihalomethanes** can form out in the network — any of these that exceed a limit move into risk-defined monitoring.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§4.1–4.3)._`,

  'c-pot-302/m3': `## The prescribed process risk indicators
The prescribed programme is the mandatory minimum, built around a fixed set of **process risk indicators** monitored at raw water, final water and through the distribution system. The headline determinands and their minimum frequencies:
- **Conductivity or TDS** — daily (raw and final).
- **pH** — daily (raw), **once per shift** (final), fortnightly (distribution).
- **Turbidity** — daily (raw), **once per shift** (final), fortnightly (distribution).
- **Disinfectant residual** — **once per shift** (final), fortnightly (distribution).
- **E. coli (or faecal coliforms)** — **weekly** (final), and in distribution per the population-based table below.
- **Heterotrophic plate count** — weekly (final), fortnightly (distribution).
- **Treatment chemicals** — monthly (final).

A “shift” here means an **eight-hour work period**. If any indicator is non-compliant, the rule is **corrective action plus immediate follow-up sampling at an increased frequency**.

## E. coli sample numbers by population
The number of E. coli samples in the **distribution system** scales with the **population served** (minimum samples per month):
- **under 5000** — **2** samples;
- **5000 to 100 000** — **1 per 5000** head, **plus 1** additional;
- **100 000 to 500 000** — **1 per 10 000** head, **plus 11** additional;
- **500 000 and above** — **1 per 20 000** head, **plus 36** additional.

So a city of 1.2 million needs \`1 200 000 ÷ 20 000 = 60\`, plus 36, = **96 samples a month**. During the **rainy season**, sampling should increase to catch the higher risk.

## Risk-defined frequencies
For determinands flagged by the risk assessment, the frequency scales with the **risk category** (raw / final / critical distribution point):
- **acute-health chemical** — weekly / weekly / monthly;
- **chronic-health** — monthly / monthly / monthly;
- **aesthetic** — monthly / monthly / quarterly;
- **operational** — weekly / weekly / monthly;
- **protozoan parasites** — monthly on final water;
- **acute-health bacteriological** — as for the prescribed indicators.

Risk-defined monitoring **continues until** the works can show the determinand **no longer poses an unacceptable risk**. Desalination and reclamation plants follow the same logic, with reclamation needing **extra microbiological vigilance** because of its higher contamination risk.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§5.3, Tables 1–3)._`,

  'c-pot-302/m4': `## Response monitoring: incident management
When a result **exceeds a numerical limit** in SANS 241-1, the standard requires **further investigation and corrective action**. The **adverse risk rises as the result deviates further** from the limit, so the **nature and urgency** of the response are guided by the impact of the determinand that failed.

- **Microbiological** — any **acute-health** determinand that exceeds its limit demands **remedial action and non-routine follow-up sampling**, with a resolution implemented in the **shortest possible time**; the increased sampling continues **until results comply**.
- **Chemical** — any **acute- or chronic-health** chemical exceedance likewise triggers remedial action and non-routine follow-up sampling.
- **Physical, operational and aesthetic** — an exceedance does **not necessarily** make the water unfit, but it flags a shortcoming that needs **resampling and corrective action** in treatment or distribution.

The water safety plan must **include or refer to an incident-management protocol** for these failures.

## Calculating compliance
Verification means **calculating compliance against the SANS 241-1 limits**, and SANS 241-2 separates two views:
- **risk-defined compliance** — the prescribed indicators plus every determinand flagged in the risk assessment; and
- **drinking water quality compliance** — all determinands in Tables 1 and 2, calculated **at least annually**.

For any determinand, compliance is simply: \`(number of compliant results ÷ total number of results) × 100%\`. The drinking-water view rolls up into **five figures** — **acute-health microbiological**, **acute-health chemical**, **chronic-health chemical**, **operational** and **aesthetic** compliance. Nitrite and the combined nitrate-plus-nitrite ratio count **only at the point of consumption**.

## Worked example: a compliance calculation
A large system (population over 100 000) collects, say, **1200 E. coli results** over the year — a figure driven by the population-based sampling rule. Suppose **1196 comply** (four detections).
- Compliance: \`1196 ÷ 1200 × 100% = 99.67%\` (compute and record in **LIMS**).
- For a population **over 100 000**, the **Excellent** threshold for acute-health microbiological is **≥ 99%**, so 99.67% rates **Excellent**.

**Sanity-check — and the key lesson:** the annual percentage and the per-incident response are **two different things**. Each of those four detections still triggered **immediate incident management** at the time, regardless of how strong the yearly figure looks. A good annual percentage never excuses ignoring a single acute-health detection.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§6–7, Annexes A–C)._`,

  'c-pot-302/m5': `## Categorising performance
Once compliance is calculated, the distribution system is **categorised by performance** — **Excellent**, **Good** or **Unacceptable** — against two things: the **percentage of samples complying** and the **population served**, split at **100 000 people**. The thresholds tighten with the **risk category**: acute-health determinands demand a higher percentage to reach “Excellent” than operational or aesthetic ones, and the bar is higher for larger populations.

The categories turn a pile of results into a single, comparable verdict on how a system is performing — and a slip from Excellent to Good, or Good to Unacceptable, is a clear signal to act.

## The Water Safety Plan as the umbrella
All of this monitoring and verification feeds the **Water Safety Plan (WSP)** — the standard’s central requirement. A WSP is an **integrated, preventive water-quality management system** covering the whole chain **from catchment to point of delivery**, built on **hazard analysis (HACCP)** and **multiple-barrier** principles. When properly established and maintained, it is what consistently keeps treated water within the SANS 241-1 limits.

The standard is explicit about the mindset it wants: **move away from monitoring to confirm the water is safe, toward monitoring to detect contamination** — on the assumption that the potential for contamination is **always present**.

## Putting it together: the compliance cycle
The pieces form a loop:
1. **Risk assessment** — identify and quantify hazards from catchment to tap.
2. **Monitoring** — run the prescribed programme, plus the risk-defined programme for flagged determinands.
3. **Response** — when a limit is exceeded, investigate and act, with follow-up sampling until compliant.
4. **Verification** — calculate compliance and **categorise performance** at least annually.
5. **Feed back** — results and incidents update the risk assessment and the WSP.

Run continuously, this cycle is what “complying with SANS 241” actually means in practice — not a single annual test, but a standing system of assessment, monitoring and response.

_Source: SANS 241-2:2015, Drinking water — Part 2 (§7.4, 8); Introduction to Water Treatment (Rand Water) — DWS regulation and Blue/Green Drop._`,

  /* POT-303 - Legionella & Building Water Systems */

  'c-pot-303/m1': `## Legionellosis: two diseases, one genus
Most organisms that live and grow in engineered water systems present **no significant health hazard**. *Legionella* is the exception. Of particular concern is **Legionella pneumophila serogroup 1**, which causes **over 90% of the legionellosis outbreaks that occur worldwide**.

**Legionellosis** is the umbrella term for all infections caused by *Legionella* bacteria, and it covers two very different illnesses.

**Legionnaires’ disease** is a serious infection of the respiratory system, first identified in **1976**. It is hard to distinguish from other bacterial pneumonias: **high fever, chills, headache, fatigue and muscle pain**, followed by a **dry cough** and, in most patients, **breathing difficulty**. Some develop **diarrhoea or vomiting**, or become **confused or delirious**. It develops **2 to 10 days after exposure** and can **persist for weeks, or be fatal if not treated properly**. Diagnosed early, it is **treatable with antibiotics**. Survivors of severe infection may suffer **weakness, poor memory and fatigue for months**, with **lung damage persisting even longer**.

**Pontiac fever** is the milder variant, named from a **1968 outbreak in Pontiac, Michigan**. It presents as a **flu-like illness** — headache, fatigue, fever, joint and muscle pain, sometimes nausea, vomiting and coughing. **No deaths have been attributed to Pontiac fever.** It is considered **similar to influenza rather than pneumonia**.

**Only a qualified healthcare professional can diagnose legionellosis.** Anyone with these symptoms should seek immediate attention from a physician. This course teaches water system risk management, not clinical diagnosis.

## Who is susceptible
**Most people exposed to the bacteria do not become ill.** According to the CDC, **healthy people under 20 years of age generally do not become ill**, even if exposed. Healthy people over 20 can catch the disease, but it occurs far more often in the **elderly** and in those with common risk factors.

The age threshold varies between references from **over 40** to **over 65**. Additional risk factors include:
- **smoking**
- **cancer or a suppressed immune system**
- **lung or respiratory disease**, including **chronic obstructive lung disease** such as emphysema
- **liver or kidney failure**
- **heart disease**

This is not a complete list, and **only a qualified medical practitioner can properly assess an individual’s susceptibility**. Data from some regions suggests **men are more likely to contract the disease than women**, and **person-to-person transmission is unlikely**.

## The scale of the problem
Case numbers are hard to pin down, because even when diagnosed the disease is **sometimes not reported**. Larger outbreaks attract publicity and get counted; **sporadic cases may go unreported**.

The **CDC** has estimated that between **8000 and 18 000 people are hospitalised in the United States each year** due to legionellosis. The **EU** estimates occurrence varying up to around **120 cases per million people**, depending on national reporting procedures. Both bodies believe the true figure is higher. Projecting the CDC value across the world population suggests **several hundred thousand cases of Legionnaires’ disease each year**.

Of these, about **20% are acquired during hospitalisation**, and **10 to 20% can be linked to larger outbreaks**. The **mortality rate is 5 to 20%** of those who contract the disease.

Two facts anchor everything that follows: **large outbreaks are uncommon, and the disease is deemed preventable.**

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — Legionella and Legionellosis (the disease, symptoms, susceptibility, Pontiac fever variant)._`,

  'c-pot-303/m2': `## Where Legionella lives
Engineered water systems become contaminated with *Legionella* for an unglamorous reason: **these bacteria are common in many natural waterways**, like **lakes and rivers**. They arrive with the water.

Once inside, they find homes. **Spas, decorative fountains, and even potable hot water systems** may be contaminated, and **all of these systems can provide adequate environmental conditions for the bacteria to survive and grow**.

This reframes the operator’s job. You are not trying to keep *Legionella* out — that battle was lost at the river. You are trying to **deny it the conditions to multiply**, and to **prevent the aerosol that delivers it to a lung**.

## Temperature: the master variable
Warm water is the single most important growth factor, and the numbers are worth memorising:

- **Below 20 °C (68 °F)** — they **seldom grow**, and may lie **dormant**.
- **20 to 50 °C (68–122 °F)** — **growth and multiplication occur**.
- **35 to 45 °C (95–113 °F)** — **optimal growth**.
- **Above 60 °C (140 °F)** — they **do not survive**, and the temperature **kills** them, **if maintained for sufficient contact time**.

Dormant bacteria in cold water **begin to grow when the water temperature rises above 20 °C**. Note the gap between **50 °C** (top of the growth range) and **60 °C** (kill threshold): water sitting in that band does not grow the bacteria, but it kills them only slowly (hours at 50 °C, minutes at 60 °C), and it is exactly where badly-set water heaters sit.

## Stagnation, biofilms and protozoa
*Legionella* survive and grow best under a **combination**: **warm water temperature together with stagnant conditions, deposits and biofilms**. **Stagnation, or water age, reduces biocide residual, reduces exposure of the organisms to the biocide, and promotes deposit formation** — which in turn allows complex biofilms to form and protozoa to grow.

Stagnant zones are familiar: **non-flowing or low-flow areas in a cooling tower basin, a water tank with low flow, or dead leg piping**. There **sediment, sludge, scale and iron deposits collect**, providing **inorganic and organic nutrients**.

But two subtleties defeat the simple story.

**First, stagnation is not the primary factor determining whether biofilm forms.** Biofilms also form on surfaces with **high water flow rates, such as heat exchanger tubes**; flow rate governs the **morphology and composition** of the biofilm, not its existence. On man-made surfaces, biofilms hold **a large majority of the microbial population**, with only a small part floating in the bulk water. The biofilm **facilitates nutrient and gaseous exchange** and **protects microorganisms not only from biocides but from periodic changes in physical conditions like temperature** — especially where surfaces are **scaled or corroded**.

**Second, *Legionella* are aerobic** — the water must contain some oxygen for them to grow. So **anaerobic stagnant areas may be less prone to *Legionella* growth** than areas with reasonable flow and oxygen content, **such as tower fill**. Stagnation alone does not predict risk.

Then there is the protozoan sanctuary. ***Legionella* can live inside specific amoebae and some protozoa as facultative parasites**, able to infest **at least 14 different species**, where they **thrive and multiply**. When conditions turn harsh, **certain protozoa form a cyst**, and ***Legionella* can survive inside those cysts** — which **makes control much more difficult in heavily contaminated water systems**, and may even allow survival **within airborne aerosols**.

The most striking conclusion: **it is now believed that adaptation to live within protozoa is what gives *Legionella* the ability to infect humans.** The organism learned to parasitise a single-celled predator, and in doing so learned to parasitise a human macrophage.

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — the bacteria, occurrence, conditions for growth and proliferation, role of biofilms, role of protozoa._`,

  'c-pot-303/m3': `## Why the aerosol is the danger
Contaminated water only becomes dangerous when it becomes **breathable**. If the water contains *Legionella*, the systems that **produce aerosols, mists or sprays of fine water droplets that can be inhaled and penetrate deep into the lungs pose the greatest risk for infection**.

That single sentence sets the control priority. A tank of contaminated water that never aerosolises is a hazard waiting for a mechanism; a showerhead is the mechanism. Notice too what this means for a cooling tower: **it is the drift — liquid droplets carrying dissolved solids and organisms — not the evaporated vapour, that carries the risk.** The **Cooling Tower** tool’s drift calculation is therefore a Legionella control parameter, not merely a water balance term.

## The systems that generate aerosols
**Cooling towers and evaporative condensers may be the most notorious systems, but they are not the only source** of legionellosis infections. Many others have the right characteristics and have been associated with Legionnaires’ disease:
- **whirlpool spas** that aerate or rapidly agitate the water;
- **hot and cold potable water systems with showerheads** or taps;
- **decorative fountains**;
- and other engineered systems that spray, mist or agitate.

The common feature is not the water’s purpose but its **droplet size and its route to a lung**.

## How building water systems amplify risk
Here is the crucial point for anyone who works upstream in a treatment works. **Water supplied to a building is usually of potable water quality, and the level of *Legionella* contamination is expected to be at a very low level.** The water arriving is not the problem.

**Risk of legionellosis occurring from hot and cold potable water systems is amplified by failures in design and operation.** The building does the amplifying — warm storage, long pipe runs, dead legs, low turnover, deposits, and the aerosol at the outlet.

Some systems feed water **directly to an outlet**; others **store it in tanks before distribution**, and the use of storage tanks may be limited by local regulations. Many health authorities implement *Legionella* control policies precisely because they serve a **highly susceptible population** and recognise that **any water utility may pose a risk to health**.

A compliant SANS 241 result at the works, in other words, does not discharge the duty. The building is a treatment system in its own right — usually an unmanaged one.

_Source: The Nalco Water Handbook, 3rd ed., Ch.20 — sources of risk; Ch.21 — control scheme for hot and cold potable water systems._`,

  'c-pot-303/m4': `## Keep hot water hot and cold water cold
For hot and cold potable water systems, **the main risk reduction programme employed by many countries is control by temperature**, following a simple rule: **“keep hot water hot and cold water cold.”** And crucially, **proof is required to ensure that this simple control process remains active**.

The targets follow directly from the growth curve. The general growth range is **20 to 50 °C**, and temperatures of **25 to 42 °C (77–108 °F) provide an ideal growth environment and should be avoided as far as possible** within hot and cold potable distribution systems.

- **Hot water:** water heaters with storage tanks should **operate above 60 °C (140 °F)**, with hot water distribution **giving a temperature of 51 °C (124 °F) to the point of use or tap**. Storage capacity and rate of recovery should be selected to meet **normal fluctuations in demand**.
- **Cold water:** ideally **below 20 °C (68 °F)** to restrict bacterial activity. **In some countries incoming water is frequently above this temperature** — a live concern in South Africa — and in such cases **secondary disinfection should be considered**. **Climatic conditions may raise water temperature**, and this effect must be considered.

Where **high temperatures cannot be maintained** due to operating peculiarities or design — which happens in large, sprawling distribution systems where attaining the target is impractical without significant capital investment — **chemical disinfection should be considered as a remedial action**, and a **secondary disinfectant may be applied**. Whichever control method is used, **risk assessment is still the starting point**.

## System design: tanks, heaters and dead legs
Temperature control is defeated by bad plumbing. The design faults to hunt for:

**Materials and fittings.** Distribution systems must be **installed by competent people using only approved fittings and materials**. Incorrect materials may contravene water supply regulations and **provide suitable habitat for microbiological activity** — certain materials support growth, for example **rubber sleeves within some flexible fittings**.

**Storage tanks.** Water entering a site is frequently stored in a tank, **which can be a source of contamination**, especially if tanks and other parts of the system are **not enclosed to prevent entry of foreign matter**. Tanks should be **constructed of materials that allow cleaning** and be **readily accessible for inspection and testing**. **Multilinked storage tanks should be avoided** where possible, and **tanks should not allow water to stagnate**. Size tanks to usage — in general, a **24-hour maximum storage**. Fit an **insect and vermin screen**, keep the **lid in good condition and tightly fitting**, keep the **water surface free of deposition**, and keep the **thermal insulation sound**.

**Water heaters.** Size them to meet demand and ensure they can heat their **entire contents** to the desired temperature. They are **prone to thermal stratification, with cooler water at the base** — and those cooler zones **are more likely to support growth** and must be **avoided or prevented**. Heaters become **scaled and contaminated with debris**; they should be accessible for cleaning, and **debris in the base purged to a suitable drain annually**. Alternatively, **point-of-use water heaters with minimal storage and low-temperature feed water are low risk** replacements.

**Accumulators.** If fitted, they should have **diaphragms accessible for cleaning**, since diaphragms have been **associated with supporting bacterial growth**.

**Dead legs.** Dead legs and low-flow zones **create a suitable habitat for *Legionella* to proliferate**. All such areas **should be avoided**, and those identified **removed from the system**.

## Thermal disinfection and flushing
Two standing procedures.

**Thermal disinfection.** If a water heater or any substantial part of the system is **on standby**, the heater and recirculating water temperature should be **raised to 60 °C (140 °F) for at least one hour**, and **during this period each outlet should be flushed for five minutes**. This is a **pasteurisation of the water heater**.

**Flushing.** Where sections remain unused for long periods — the classic case is **an infrequently used shower in a hotel room** — **run good quality water through them to waste for several minutes, at least weekly**, or long enough to flush the **whole pipe length**. Where a section **has not been used or flushed**, a **disinfection procedure should be performed before use**. Where sections will stay unused indefinitely, **isolate them, and consider removing the piping and fixtures completely**.

Tanks should be **cleaned and disinfected if there is visual evidence of deposits, sludge or contamination**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.21 — control scheme for hot and cold potable water systems (system design factors, operational considerations)._`,

  'c-pot-303/m5': `## Assessing the risk
A water management programme begins, as a Water Safety Plan does (POT-301), with **risk assessment**. Here it resolves into three questions:

- **Growth risk** — does this system provide the conditions for *Legionella* to multiply? Warm water in the 20–50 °C band, stagnation, deposits, biofilm, protozoa.
- **Aerosol risk** — can this system produce breathable droplets? Showerheads, spray taps, spas, fountains, cooling tower drift.
- **Human risk** — who is exposed, and how susceptible are they? A hospital, a care home or a hotel carries a very different human risk from a warehouse.

Risk is the product of all three. A system with high growth risk and no aerosol route is a different problem from a well-controlled cooling tower next to a hospital ward intake. **The risk assessment should identify all parts of the system that present a risk. If the risk cannot be eliminated, then a control programme is required.**

Note that some things you cannot change: **operating conditions favourable to growth may be impossible to alter**. But **design factors that produce stagnant conditions or allow collection of deposits may possibly be changed**, and **treatment to minimise biological growth in general also helps minimise the risk from *Legionella***.

## Monitoring and proving control
Proactive management means nothing unless you can **prove it worked**. Monitoring programmes should be devised to ensure the treatment regime and the whole control programme **continue to reduce risk, and that control can be demonstrated**.

Typical tests, carried out **regularly, at least weekly**, and logged in **LIMS**:
- **system pH**
- **enumeration of general bacterial levels**, using for example **dip slides**
- **analysis of free halogen residual**
- **conductivity measurements**

For potable systems, the programme should **detail the control scheme, the tasks, the frequency of each task, and the specific location** — often by asset number — so records clearly identify **what work was done and where**. Record it through **Service Report**. **Water turnover within a tank on a typical day should be monitored annually**, because operational changes quietly alter water usage: a documented example is hospital staff switching to **alcohol gel** for hand hygiene to limit **MRSA**, which **reduced water usage and so increased water age and stagnation**. An infection control measure created a *Legionella* risk.

In South Africa, use **SANS 893-1** (risk management) and **SANS 893-2** (control of *Legionella* in water systems) as the local reference for the risk assessment and the control scheme.

**When control limits are not met**, a defined management process must follow: **undertake the remedial action; prove the action was effective in reducing the risk; and document the event.** This record — called in some countries a **defect/action log or escalation process** — details **all personnel responsible for each action** and all correspondence. Such systems **should be auditable**, and the review must **validate and verify that the programme has been effective**.

## Cooling towers: cleaning and online disinfection
Cooling towers deserve their notoriety, and their own measures.

**Cleaning.** Give specific consideration to the **cleanliness of the tower fill**. If dirty, the **fill should be removed and physically cleaned or replaced**; in some countries fill removal is a **legislative requirement** unless cleanliness can be proven, and the **statutory duty holder must be made aware of that obligation**. **Borescopes** may serve as additional evidence of cleanliness. Where internals cannot be accessed, **in-situ cleaning** may be considered — but **the time to do the cleaning must be fully scheduled, and the process must not be compromised**. **Incomplete cleaning and disinfection programmes because of production pressures constitute a non-compliance in many countries**, and then **supplementary controls — increased monitoring or additional chemical treatment — are required**.

**Online disinfection.** For systems **continuously operated and unable to shut down** — heavy industry, large power stations — **online disinfection (also known as super chlorination) should be carried out every three months, or when results indicate a lack of control**. This typically involves **dosing the system to achieve 5 mg/L free residual oxidant for 5 or 6 hours**, depending on local requirements, **including the addition of a dispersant**. Automated dosing and monitoring are often favoured, and the objective is to **address the balance of risk by applying additional control factors** — typically **increased monitoring of key performance indicators and continuous biocide treatment** — which themselves **require proof of being effective**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.21 — assessment of risk (growth, aerosol and human risk), water management programme, review of control measures, records; SANS 893-1 and SANS 893-2._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 3 — SEWAGE TREATMENT
     ════════════════════════════════════════════════════════════════ */

  /* ───── SEW-101 — Sewage Composition & Treatment Overview ───── */

  'c-sew-101/m1': `## Per-capita loading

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

## Diurnal variation

Flow follows a daily pattern: minimum at 03:00 (about 30 % of average), peak at 09:00–10:00 (180 % of average), second peak at 19:00 (150 %). Load peaks around 11:00 (160 %) — slightly later than flow because morning showers / WCs dump higher-strength water.

Plant design must handle peak hourly flow (typically 2 × Q_avg) and peak hourly load (typically 1.6 × L_avg), not just averages.

## Industrial contributions

Industrial discharge to municipal sewer is regulated by trade-effluent by-laws. Common high-strength contributions:

- Abattoirs: 5–15 kg COD/m³ × variable volume
- Breweries: 2–8 kg COD/m³
- Dairies: 1–5 kg COD/m³
- Tanneries: high SO₄, Cr — needs source control
- Mining: pH (acid mine drainage) — separate treatment usually

Operators should know the top 10 industries discharging into their plant.

## Conservative parameters

Some pollutants pass through biological treatment unchanged: chloride, sulfate, sodium, conductivity, dissolved metals. They concentrate up if water-recycle is practised, and they tell you nothing about plant performance — just about source-water composition.

_Source: Metcalf & Eddy — Wastewater Engineering, 5th ed., Ch 3; WISA 2008 P112 — Plant Operations._`,

  'c-sew-101/m2': `## Pre-treatment

The first line of defence — keeps non-treatable solids out of the rest of the plant:

1. **Coarse screens** (50 mm) — trap rags, plastics, branches
2. **Fine screens** (3–10 mm) — final solids screening, often automatic raked
3. **Grit chambers** — sand, eggshells, coffee grounds (anything denser than 1.5 g/cm³). Aerated grit chambers (2 min HRT, coarse-bubble air) classify by density.
4. **FOG (Fat-Oil-Grease) traps** — skimmed surface scum from primary clarifier or dedicated DAF

Without these, downstream pumps clog, biological treatment chokes, and plant uptime suffers.

## Primary settlement

Rectangular or circular tanks, 1.5–2.5 h HRT, surface overflow rate (SOR) 30–50 m³/m²·d. Removes 50–60 % TSS, 30–35 % BOD by gravity. Primary sludge is 4–6 % solids — pumped to thickening or directly to a digester.

## Secondary biological

Three main configurations:

- **Activated sludge** — most common. Aerated tank with mixed liquor of bacteria, plus a clarifier to settle the biomass. Returns activated sludge (RAS) recirculated to maintain MLSS; waste activated sludge (WAS) removed to control SRT.
- **Trickling filter** — fixed-film: bacteria grow on the media bed, which a rotating distributor wets with settled sewage. Lower energy than aerated AS, less sensitive to load swings.
- **Rotating biological contactor (RBC)** — bacteria grow on slowly rotating discs half-submerged in sewage. Compact, reliable for small works.

Biological stages typically remove 90–95 % of remaining BOD.

## Tertiary polishing

If discharge spec is tight (general limit COD ≤ 75 mg/L, special limit ≤ 30 mg/L), tertiary treatment polishes:

- Sand or membrane filtration (TSS, residual BOD)
- Activated carbon (residual COD)
- UV or chlorine disinfection (faecal coliforms)
- Phosphorus precipitation (FeCl₃, alum) where bio-P insufficient

## Discharge

Final effluent must meet permit conditions — chronic BOD, COD, TSS, NH₃, P limits — before going to receiving water (river / sea / re-use scheme).

_Source: Metcalf & Eddy Ch 5–9; WISA 2008 P112._`,

  'c-sew-101/m3': `## Three discharge regimes in SA

South African wastewater discharge is governed by the National Water Act, with three permit regimes:

### General Authorisation (Government Notice 665 of 6 September 2013)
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

### Special limits
These apply to discharges into the sensitive water resources that the notice lists. Every limit is tighter, including zero faecal coliforms and zero free chlorine.

### Listed activities (NEMA, S. 24)
For works above 2 ML/d, requires an environmental authorisation in addition to WUL.

## Sewer discharge (different rules)

Trade waste discharged into a municipal sewer follows _city by-laws_ — much more lenient, since the works will treat it. A typical municipal trade-effluent by-law sets limits such as these; check your own municipality's by-law:

- pH 6–10
- COD ≤ 5 000 mg/L
- TDS ≤ 3 000 mg/L
- Specific limits on metals, FOG, sulfide

## The cumulative load

A river that already carries 70 mg/L COD from upstream discharges can't accept another 75 mg/L from your works without crossing class I water-quality thresholds. Modern WUL conditions limit _load_ (kg/day), not just concentration. A drought-shrunken river may be receiving 5× its design load even if every plant is at its concentration limit.

_Source: Government Notice 665 of 6 September 2013 — General Authorisations in terms of section 39 of the National Water Act (Table 2.1); municipal trade-effluent by-laws._`,

  'c-sew-101/m4': `## Composite vs grab sampling

For sewage compliance:

- **Composite samples** (24 h, flow-paced) — required for COD, TSS, N, P, BOD.
- **Grab samples** — required for pH, residual Cl, dissolved oxygen, faecal coliforms, E. coli (which decay during a 24 h composite).

The standard composite is 100 mL per 200 m³ flow, so a 5 ML/d plant collects 25 sub-samples spread over 24 h.

## SRT control via WAS

Sludge retention time = total sludge mass in the system / sludge mass wasted per day. Operators control SRT by adjusting WAS pump rate. Targets:

- Conventional AS, no nitrification: 4–6 days
- AS with nitrification: 10–15 days (nitrifiers grow slowly)
- AS with simultaneous N + P removal (BNR): 15–25 days

A plant with too-short SRT loses nitrification (NH₃ rises). Too-long loses bio-P removal and breeds filamentous organisms.

## Storm-event protocols

When influent flow exceeds 3 × Q_avg, the plant cannot biologically treat all of it. Most plants have:

- Storm overflow tanks — store excess for treatment after storm
- Bypass to receiving water — last resort, requires regulator notification

Protocols define when to activate each. The shift operator must know: "if flow > X for > Y hours, divert to the storm tank; only if the storm tank is above Z, bypass to the receiving water and notify".

## Gas and confined spaces

Manholes, sewers, wet wells, pump sumps, covered tanks, and digesters can kill without warning. There are three hazards:

- **Hydrogen sulphide (H₂S)** — a toxic gas from septic sewage and sludge. It smells of rotten eggs at low levels, but it deadens your sense of smell, so the smell can disappear while the gas is at a deadly level. It is heavier than air and collects in low places. Stirring or pumping old sludge can release a lot of it at once.
- **Biogas (methane)** — burns, and explodes when it is mixed with air. Allow no ignition sources where it can collect: no smoking, open flames, welding, or grinding. In marked hazardous areas, use only electrical equipment, tools, and phones that are rated for the area.
- **Too little oxygen** — bacteria and rust use up the oxygen, and other gases push it out. You can collapse before you notice anything. A dust mask or a canister respirator does not supply oxygen.

### Entering a confined space

Never enter alone, and never without a permit.

1. Get a signed entry permit for this job, on this day
2. Isolate and lock out flows, pumps, mixers, and chemical lines
3. Ventilate with fresh air before and during the entry. Never use oxygen
4. Test the air from outside, at several depths, before anyone enters: oxygen, flammable gas, and H₂S. Keep testing while anyone is inside
5. Keep a trained standby person outside the whole time, in contact with the people inside
6. Have a rescue plan, with the rescue equipment ready at the entrance
7. Get out at once if an alarm sounds, the ventilation stops, or anyone feels unwell

**If someone collapses inside, do not go in after them.** Raise the alarm and call the rescue team. Only trained rescuers with breathing apparatus and rescue equipment go in. Would-be rescuers without equipment often become the next casualties.

## Operator's daily routine

- Walk-down in the open air (smell, sight, sound — compressor running, scum on clarifier surface, brown vs grey colour of activated sludge). Never use smell to judge whether a space is safe to enter
- Sample regimen
- Check / log: Plant flow, RAS rate, WAS rate, MLSS, DO, blower pressure, clarifier SBV
- Adjust WAS pump (small increments only; SRT changes lag 3–5 days)
- Hand-over with full briefing

_Source: WISA 2008 P112 — Plant Operations; Metcalf & Eddy Ch 8. The section on gas and confined spaces is general industry safety practice, not taken from these sources._`,

  /* ───── SEW-202 — Sludge Treatment & Nutrient Removal ───── */

  'c-sew-202/m1': `## Two sludge streams

A typical municipal works produces:

- **Primary sludge** — settled solids from the primary clarifier. 4–6 % dry solids, putrescible (turns septic in hours), high VS:TS ratio.
- **Waste activated sludge (WAS)** — biomass wasted to control SRT. 0.8–1.2 % dry solids, less septic (already aerated), 60–70 % VS.

Modern plants thicken WAS first to bring it up to 2–4 % before further processing.

## Thickening

- **Gravity thickener** — primary sludge to 5–8 % DS by simple settling. SOR 25–35 m³/m²·d.
- **Dissolved-Air Flotation (DAF) thickener** — for WAS. Air bubbles attach to floc and float them; thickened sludge skimmed off. 3–5 % DS achievable.
- **Mechanical drum / belt thickeners** — newer, more compact, 4–6 % DS typical with polymer.

## Dewatering

After digestion (or directly, in plants without digesters):

- **Belt-press** — old workhorse. 18–22 % DS cake with polymer. Cheap, dependable, water-hungry.
- **Centrifuge** — 22–28 % DS cake. More energy, high capital, less footprint, smaller polymer dose.
- **Screw-press** — 20–24 % DS, low energy, slow throughput. Good for small works.
- **Filter-press / chamber-press** — 25–35 % DS, batch operation, used for industrial sludges with high inerts.

## Disposal

- **Landfill** — cheapest historically; increasingly restricted (no organic waste allowed in some jurisdictions)
- **Land application / agriculture** — sludge classified under the South African sludge guidelines by microbiological class (A to C), stability class (1 to 3), and pollutant class (a to c); the class, the soil chemistry, and the crop type control the use
- **Incineration** — energy-intensive; common in Europe, rare in SA
- **Beneficial reuse** — composting, pyrolysis to biochar, lime stabilisation for soil amendment

The disposal pathway dictates the dewatering target — agricultural use accepts 18 % cake; landfill needs a much drier one. The national landfill norms (R636 of 2013) ban liquid waste, so confirm the current moisture limit with the landfill before you plan on it.

_Source: WRC TT 261/05 (Guidelines for utilisation and disposal of wastewater sludge); Metcalf & Eddy Ch 14._`,

  'c-sew-202/m2': `## The four-stage degradation

Anaerobic digestion is the controlled decomposition of organic sludge in absence of oxygen, producing biogas (60–65 % CH₄, 35–40 % CO₂):

1. **Hydrolysis** — extracellular enzymes break complex organics into sugars, amino acids, fatty acids. Slow, often rate-limiting.
2. **Acidogenesis** — fermenting bacteria convert sugars to volatile fatty acids (VFA), H₂, CO₂.
3. **Acetogenesis** — VFAs converted to acetate, H₂, CO₂.
4. **Methanogenesis** — methanogens convert acetate or H₂/CO₂ to methane. Strict anaerobes, slow growers, sensitive to upset.

## Operating parameters

| Parameter | Mesophilic | Thermophilic |
|---|---|---|
| Temperature | 35 °C | 55 °C |
| HRT | 20–30 d | 12–18 d |
| VSS destruction | 50–60 % | 55–65 % |
| Pathogen reduction | Class B | Class A |
| Stability | High | Sensitive |

Most SA plants run mesophilic — easier to operate, more forgiving.

## Stability indicators

A healthy digester:

- pH 6.8–7.4 (methanogens fail outside this range)
- Alkalinity 2 000–5 000 mg/L (CaCO₃) — buffers against VFA accumulation
- VFA / alkalinity ratio < 0.3 (early warning if > 0.5)
- Biogas: 60–65 % CH₄. Drop to 50 % = methanogens stressed.

## Why digesters fail

Most acidic upsets follow:
- Hydraulic shock (too much sludge, too fast)
- Toxic load (heavy metals, ammonia > 1 500 mg/L NH₄-N inhibits methanogens)
- Cooling (winter, especially short HRT systems)
- Foaming from foaming organisms (Microthrix, Nocardia)

When VFA climbs above 1 000 mg/L acetate-equivalent, stop sludge feed, raise alkalinity (lime or NaOH dose), wait. Recovery takes 1–4 weeks.

## Biogas yield

Typical yield 0.45–0.60 m³ CH₄ / kg VS destroyed. A 50 ML/d plant with well-run digesters can produce about 2 000 m³/d of biogas — enough to run a 200 kW combined-heat-and-power unit, partially offsetting plant energy.

## Safety around digesters

- **Explosion** — biogas burns, and explodes when it is mixed with air. Allow no ignition sources around the digester, gas holder, gas lines, or flare: no smoking, open flames, welding, or grinding. Use only equipment that is rated for the marked hazardous area. Do not draw sludge off so fast that air is pulled into the gas space.
- **Hydrogen sulphide (H₂S)** — biogas and sludge contain this toxic gas. It deadens your sense of smell, so never rely on smell as a warning. Wear a personal gas detector.
- **Too little oxygen** — biogas pushes the air out of tanks, pits, and gas-handling rooms. A canister respirator does not supply oxygen.
- **Confined-space entry** — a digester is a confined space, also when it has been emptied, because the sludge left behind keeps giving off gas. Enter only with a permit, isolation, ventilation, a gas test before and during the entry, a standby person outside, and a rescue plan. If someone collapses inside, do not go in after them. Raise the alarm and call the rescue team. Only trained rescuers with breathing apparatus and rescue equipment go in.

SEW-101 m4 sets out the entry steps.

_Source: Metcalf & Eddy Ch 14; WRC research projects; Hadron site reports on Pretoria / Joburg digester operation. The safety section is general industry safety practice, not taken from these sources._`,

  'c-sew-202/m3': `## Why BNR

In-river phosphorus is the #1 driver of eutrophication and algal blooms. Ammonia consumes oxygen in the receiving water and is toxic to fish; nitrate feeds more algae. The cheapest place to remove both is the WWTW — biologically, in the activated-sludge stage.

## Modified Ludzack-Ettinger (MLE) — N removal only

Two-zone process:

- **Anoxic zone** at front — receives raw sewage + RAS + internal recycle (NO₃-rich aerated effluent) — denitrification using BOD as electron donor
- **Aerobic zone** at back — nitrification

Internal recycle 200–400 % Q. NO₃ removal 70–80 %. Simple, robust, low chemical cost.

## UCT (University of Cape Town) — N + P removal

Three-zone:

- **Anaerobic zone** at front — raw sewage plus a recycle of mixed liquor from the anoxic zone; PAOs release stored P and take up VFA
- **Anoxic zone** middle — receives the RAS and the nitrate recycle from the aerobic zone, and denitrifies
- **Aerobic zone** at back — nitrification and P uptake by PAOs

The key to UCT is where the RAS goes. In an A2O plant the RAS returns to the anaerobic zone and carries nitrate with it, which stops P release. In UCT the RAS returns to the anoxic zone, where the nitrate is removed first. Only nitrate-free mixed liquor is then recycled to the anaerobic zone.

The **Johannesburg process** solves the same problem another way: the RAS passes through a small pre-anoxic tank, which removes its nitrate before it enters the anaerobic zone.

## 5-stage Bardenpho

Anaerobic → anoxic → aerobic → second anoxic (post-denitrification) → re-aerobic. The second anoxic uses endogenous respiration as electron donor for residual NO₃ removal. Achieves < 5 mg/L total N. Capital-heavy but the benchmark for tight-spec discharge.

## PAOs and the bio-P cycle

In anaerobic conditions, PAOs use stored polyphosphate as energy and accumulate VFA into PHB granules. In subsequent aerobic conditions, they oxidise the PHB and recharge polyphosphate from the surrounding water — taking up _more_ P than they released. Net effect: P concentrates in biomass, leaving the water.

Effluent P typically 0.5–2 mg/L from bio-P alone. To hit < 1 mg/L reliably, supplement with FeCl₃ or alum dosing — often called "polish" P removal.

_Source: Metcalf & Eddy Ch 8; WRC TT 685/16 — _Biological Nutrient Removal_; Wentzel & Ekama (UCT) papers._`,

  'c-sew-202/m4': `## NH₃ effluent target

General limit: 6 mg/L (as N). Special limit: 2 mg/L. Achievable targets:

- 6 mg/L: SRT > 8 d, DO 2 mg/L
- 3 mg/L: SRT > 12 d
- 1 mg/L: SRT > 18 d, alkalinity > 100 mg/L, MLSS > 3 500

Cold weather (T < 12 °C) adds 30 % to required SRT — design winter, not summer.

## NO₃ effluent target

The General Authorisation limits nitrate plus nitrite to 15 mg/L (as N); the special limit is 1.5 mg/L. NO₃ removal needs an anoxic zone with BOD as electron donor. Typical:

- 70 % NO₃ removal: MLE, internal recycle 300 % Q
- 90 % NO₃ removal: 5-stage Bardenpho or external carbon dosing (methanol, glycerol)

NO₃ budget: denitrifying 1 g of NO₃-N has an oxygen equivalent of 2.86 g, and in practice needs about 4 g of BOD. If the BOD:NO₃-N ratio is under 4, supplement carbon.

## Phosphate effluent target

General limit: 10 mg/L ortho-phosphate (as P). Special limit: 1 mg/L (median) and 2.5 mg/L (maximum). Achievable:

- < 5 mg/L: bio-P with anaerobic zone
- < 1 mg/L: bio-P + chemical polish (FeCl₃ at clarifier weir)
- < 0.1 mg/L: tertiary alum + sand filtration

Chemical P removal stoichiometry: 1.5 mol Fe per mol P (operational), which is about 2.7 g Fe, or 7.9 g FeCl₃, per g P removed.

## Operator drill

Read the daily lab report. If:

- NH₃ rises → SRT too short or DO too low → trim WAS down, raise DO target
- NO₃ rises → anoxic zone failing → check internal recycle pump, check for DO bleed into anoxic zone
- P rises → bio-P struggling (NO₃ in anaerobic zone?) → check recycle paths, raise FeCl₃ dose
- All three rise simultaneously → likely hydraulic / load shock — review flow records

Use the Hadron F:M and SRT calculators to convert "we wasted 100 m³ today" into a target SRT trend.

_Source: WRC TT 685/16; Metcalf & Eddy Ch 8; Hadron Effluent Tools._`,

  /* SEW-203 - Biological Treatment & Activated Sludge Process Control */

  'c-sew-203/m1': `## The two essential components
Strip any biological treatment system down and you find the same two parts:

1. **A reactor** — in which organic matter is brought **into contact with the microbial population**.
2. **A clarifier** — in which **biological solids are settled and collected in the sludge blanket**, and thereby **separated from the clarified effluent**, which passes to the receiving waters.

Everything else is variation. **Secondary effluent treatment methods include activated sludge, aerated lagoons, trickling filters, and rotating biological contactors.** They divide into families:

- **Suspended growth (aerobic)** — activated sludge in its many forms (conventional plug flow, continuous flow stirred tank, step aeration, pure oxygen, modified aeration, contact stabilization, extended aeration, oxidation ditch), suspended growth nitrification, aerated lagoons, aerobic digestion.
- **Attached growth (aerobic)** — trickling filters (low rate, high rate, roughing), **rotating biological contactors (RBC)**, and packed bed reactors for nitrification.
- **Combined processes** — trickling filter plus activated sludge, or the reverse.
- **Anoxic processes** — denitrification, in both suspended and attached growth forms.

Biological waste treatment removes organic matter **much as naturally occurring stream biota would** in surface receiving waters — but **there is usually not as much time**. Microorganisms work **most efficiently on dissolved organic matter**, and the **active microorganisms are a relatively small fraction of the total biomass**.

## The microbial community
**Bacteria are the most important group**, because they are **responsible for the structural and functional activity of the activated sludge floc**. All types of bacteria except pathogens make up activated sludge, and the predominant type is set by the **nature of the organic substances, the mode of plant operation, and the environmental conditions**.

Above them sit the grazers, and each tells you something:
- **Free-swimming ciliates** (for example **Paramecium**) must swim after bacteria and **require a great deal of food**, because they expend so much energy swimming.
- **Stalked ciliates** (for example **Vorticella**) attach to something solid and catch food as it passes. Their limited movement means they **require less food**. Vorticella is especially important in the activated sludge process.
- **Rotifers** are aerobic, heterotrophic, multicellular organisms with two sets of rotating cilia on the head. They are very effective at consuming **dispersed and flocculated bacteria and small particles of organic matter**, and **their presence in mixed liquor indicates a highly efficient aerobic biological purification process**.
- **Worms** are characteristic higher life forms appearing in systems with **very high sludge age**.

A microscope is therefore a process instrument, not a curiosity.

## How bacteria grow
Bacteria reproduce by **binary fission**, and the **generation time** can vary from **days to less than 20 minutes**. In a batch culture, the population passes through four phases by **cell number**:

1. **Lag phase** — time required for organisms to **acclimate** to the new environment.
2. **Log growth phase** — cells divide at a rate set by generation time and their ability to process food (constant percentage growth rate).
3. **Stationary phase** — the population remains stationary; **substrate or nutrients are exhausted**, and growth of new cells is offset by death of old ones.
4. **Log death phase** — the **death rate exceeds production** of new cells.

Described by **mass** rather than number, the phases become **log growth** (excess food, growth limited by ability to consume), **stationary** (food and organisms in balance), **declining growth**, and finally **endogenous respiration**. That last phase is where the sludge yield comes from — the subject of module 3.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Secondary Effluent Treatment (general principles, important microorganisms, bacterial growth, Table 23.1)._`,

  'c-sew-203/m2': `## The ten parameters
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

## pH, alkalinity and temperature
**pH of effluent is not always a problem** — but in biological treatment **pH can drop**, mainly because of **nitrate and carbon dioxide generation from BOD and nitrogen**.

Operation of most biological processes is **limited to a pH range of 5 to 9, with an optimum of 6.5 to 7.5**. If the effluent **does not contain enough alkalinity (bicarbonate)**, the biological production of CO₂ and nitrate can **drop pH out of the optimum range**. If it falls below optimum, **caustics, limes or other alkalis can be added as needed**.

**Temperature** works through oxygen. **Oxygen solubility increases as temperature decreases** — so cold water holds more oxygen, while warm water accelerates the biology that consumes it. The two effects pull in opposite directions across the seasons.

## Nutrients and the 100/5/1 rule
Microorganisms are not just carbon. **In general, a ratio of BOD/nitrogen/phosphorus of 100/5/1 is recommended for maintaining the best biological conditions.**

To confirm sufficiency, **maintain a small excess in the final effluent** — approximately **1 or 2 mg/L of nitrogen (as ammonia)** and **soluble orthophosphate on a filtered sample**.

Source selection matters:
- **Phosphorus:** phosphoric acid, and mono-, di- and trisodium phosphate. **Polyphosphates and hexametaphosphate are NOT a readily available source of phosphate for microorganisms, and should not be used.**
- **Nitrogen:** anhydrous or aqueous ammonia, and urea. **Ammonium phosphate can be used**, but it is difficult to meet the different demands for N and P from a single product.

Beyond N and P, many **mineral elements are essential**. For an effluent of 200 mg/L BOD (300 mg/L COD), minimum influent concentrations run: **N 10, P 2, K 1.2, Ca 1.2, Mg 0.8, S 0.7, Na 0.4, Cl 0.4, Fe 0.2, Zn 0.02, Mn 0.01** mg/L. **At higher BOD, minimum requirements increase proportionally.**

Here is the practical divide: **municipal effluents usually contain enough of all micronutrients.** But **many industrial effluents suffer from nutrient deficiency** because of a narrow range of raw materials — chemical and pharmaceutical effluents often carry **very high BOD and COD with low mineral content**. For proper treatment, **K, Ca, Mg, S and Fe should be added as needed, along with N and P**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — biological treatment control parameters, pH and alkalinity, nutrient requirements (Tables 23.3–23.5)._`,

  'c-sew-203/m3': `## Where the sludge comes from
Sludge production is **the net effect of two competing processes**:

1. **Synthesis of new organisms** resulting from assimilation of the organic matter removed; minus
2. **Reduction of the mass of organisms under aeration**, by die-off and oxidation over an extended period — known as **endogenous respiration**.

Net sludge production is therefore **mainly a function of the total BOD treated and the solids retention time (SRT)**, also known as **mean cell residence time (MCRT)**.

The number to carry: **for an activated sludge process where SRT is 5 to 10 days, sludge yield is typically 0.5 to 0.6 kg of dry mass per 1 kg of domestic BOD treated — and lower with longer SRT**, because endogenous respiration has more time to consume the biomass. **Sludge yield is different for different industrial effluents.**

That single relationship explains a real operating tension: **running a longer sludge age makes less sludge to dispose of, but demands a bigger aeration basin and more air.**

## Carbonaceous oxygen demand
The theoretical oxygen requirement starts from the **five-day BOD**, less the organisms wasted from the system per day. If all the BOD₅ were converted to CO₂ and H₂O, the total demand would follow from converting BOD₅ to **BOD_L**. But **a portion of the waste is converted to cell structure and removed from the system**, so the BOD_L of the wasted cells is subtracted:

\`ODC = [Q(S' − S)fC / fBOD] − 1.42 Px\`  (Eq. 23.6)

where **OD_C** is carbonaceous oxygen demand (kg O₂/d), **Q** the influent flow (m³/d), **S′** the influent BOD and **S** the effluent BOD (mg/L), **f_C** the unit conversion factor (1/1000 in metric), **f_BOD** the factor converting BOD₅ to BOD_L (**0.68 for municipal effluent**), and **P_x** the net sludge production as volatile solids (kg/d). The **1.42** is the oxygen needed to oxidise cell mass: **1 g of cells (C₅H₇NO₂) has an oxygen demand of 1.42 g**.

## Nitrogenous oxygen demand and rules of thumb
**When nitrification occurs**, the total oxygen requirement is the carbonaceous demand **plus** the oxygen needed to convert ammonia to nitrate:

\`ODN = 4.57 × Q(N0 − N) × fC\`  (Eq. 23.7)

where **N₀** and **N** are the influent and effluent **total Kjeldahl nitrogen (TKN)** in mg/L, and **4.57** is the conversion factor for the oxygen needed for **complete oxidation of TKN**. Nitrification is not a free add-on — it carries its own, substantial air bill.

For a quick check, use the loading rules of thumb for **total oxygen supplied to a biological plant**:
- **2 to 4 kg O₂ per kg BOD removed** for **low loaded systems** (0.05 kg BOD/kg MLSS);
- **1.5 to 2.5 kg O₂ per kg BOD removed** for **medium loaded systems** (0.1–0.2 kg BOD/kg MLSS).

Note the pattern: the **more lightly loaded the system, the more oxygen per kilogram of BOD** it consumes — because at low loading a larger share of the air goes into endogenous respiration rather than into treating new food. Low sludge production is paid for in air.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — sludge production, oxygen requirements (Eqs. 23.6–23.7)._`,

  'c-sew-203/m4': `## The conventional process
The **conventional activated sludge process** consists of an **aeration tank**, a **secondary clarifier**, a **method of returning sludge** to the aeration tank, and a **means of wasting excess sludge**. **Sludge wasting is accomplished from the recycle or mixed liquor line.**

The flow model is **plug flow with clarifier underflow recycle**. Both the **influent settled effluent and the recycled sludge enter the tank at the head end**, and are **aerated for a period of 4 to 12 hours**. During this period, **absorption, flocculation and oxidation of organic matter occur**, with mixing by diffused or mechanical aeration held constant as the mixed liquor moves down the tank.

Mixed liquor then settles in the **activated sludge clarifier/thickener**, and **sludge is returned at a rate of approximately 25 to 100% of the influent flow rate**.

Some equipment constraints worth knowing: aeration tanks are usually **reinforced concrete, open to the atmosphere**, and **rectangular** so that multiple tanks share common walls. **If total capacity exceeds about 140 m³, the volume should be divided among two or more units capable of independent operation.** For diffused air, **water depth should be 3 to 5 m** so diffusers work efficiently, with **0.3 to 0.6 m of freeboard** above the waterline.

Four control methods are in common use: **solids retention time (SRT)**, **food-to-microorganism ratio (F/M)**, **constant MLSS**, and **return activated sludge control**. The objective throughout is to **keep process parameters within a narrow range**, so that swings in efficiency from **shock loads or upsets are minimised**.

## Solids retention time
**SRT** — also called **MCRT or sludge age** — is calculated by **dividing the total quantity of sludge in the aeration basin and clarifier by the daily sludge losses through waste activated sludge and effluent** (Eq. 23.9):

\`SRT = (solids in aeration basin + solids in clarifier) ÷ (solids leaving in WAS + solids leaving in effluent)\`, in days.

The system can be controlled by holding SRT constant. Both directions of error have a signature:

**SRT too high.** This means **scarce food, a low F/M ratio**. The **sludge floc can be dismantled and pin floc formed**, often accompanied by **solids loss and an increase in effluent turbidity** from the secondary clarifier.

**SRT too low.** A condition called **“young sludge”**: **light, fluffy, buoyant sludge**, also called **straggler floc**, which **settles slowly**. It is witnessed in the clarifier when **fluffy floc particles are pulled over the weirs even though the effluent may be relatively clear**, and in the aeration basin as **white billowy foam**. These conditions are **typical just after startup**.

And the constraint that governs nitrogen: **an SRT lower than five days is not sufficient to grow enough of the slowly growing autotrophic microorganisms that oxidise nitrogen. Consequently, nitrification is not possible at low SRT.** No amount of aeration substitutes for sludge age.

## Food-to-microorganism ratio
**F/M** expresses the **organic loading** of the process, and is **a critical factor in process design and operation, especially in determining aeration basin volume**:

\`F/M = Q0(S0 − Se) ÷ (XA × VA)\`  (Eq. 23.10)

with **Q₀** the influent flow (m³/d), **S₀** and **S_e** the influent and effluent BOD₅ (mg/L), **X_A** the **mixed liquor volatile suspended solids (MLVSS)** in the aeration basin (mg/L), and **V_A** the basin volume (m³). Units are **kg BOD per kg MLVSS per day**.

Two conversions for when the lab data is incomplete, for **domestic effluent**:
- if **only COD is available**, **divide COD by 1.5** to approximate BOD₅;
- **multiply MLSS by 0.75** to approximate MLVSS.

**BOD/COD and MLSS/MLVSS ratios for industrial effluent can vary significantly** with the process, so do not carry these factors across to an industrial works without checking.

**F/M and MLVSS are important design criteria for sizing the aeration basin**, and together with **sludge age** they are the important **operating** criteria. Use the **Effluent Tools** tool to compute and trend them.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — activated sludge process, process equipment, process control concepts (Eqs. 23.9–23.10)._

## Typical targets
These are the usual operating ranges. They hold roughly whether F/M is worked on BOD applied or BOD removed (above); when the plant removes most of the BOD the two differ by only a few per cent, but always say which basis you use.

| Mode | F/M (kg BOD/kg MLVSS·d) |
|---|---|
| Extended aeration | 0.05–0.15 |
| Conventional | 0.2–0.4 |
| High-rate | 0.5–1.5 |

| Process goal | SRT |
|---|---|
| Carbon (BOD) removal only | 4–6 d |
| Nitrification | 10–15 d |
| Biological N + P removal | 15–25 d |
| Extended aeration | 25 d and more |

MLSS is usually 2 500–3 500 mg/L on a conventional plant, 3 500–5 000 mg/L on a BNR plant and 8 000–12 000 mg/L in a membrane bioreactor. **F/M and SRT are two faces of the same number**: a low F/M goes with a long SRT, a high F/M with a short one. SRT is the lever you actually pull — change the WAS rate, and over a few days the whole microbial population shifts to suit.

_Source: Metcalf & Eddy, Wastewater Engineering, Ch. 8; WISA 2008, P112 Plant Operations._`,

  'c-sew-203/m5': `## Sludge volume index
**SVI** is defined as the **volume in millilitres occupied by one gram of activated sludge mixed liquor solids, dry weight, after settling for 30 minutes in a 1000 mL graduated cylinder**:

\`SVI = Vs ÷ MLSS\`  (Eq. 23.11)

where **V_s** is the volume of settled sludge after 30 minutes (mL/L) and **MLSS** is in **g/L**. The sample is taken **at the outlet of the aeration tank**.

For mixed liquor concentrations in the range **1500–3500 mg/L**:
- **SVI 80–120** — **normal, considered good settling**
- **SVI above 120** — **an indication of possible bulking in the clarifier**
- **SVI below 80** — **an indication of very compact and heavy floc**

**The trap.** The Handbook is explicit: **the SVI characteristic of good settling sludge varies with the type of industrial waste and the concentration of mixed liquor solids, and observed values at a given plant should not be compared with those reported for other plants or in the literature.** SVI is a **trend instrument for your works**, not a league table.

Alongside SVI, track **oxygen uptake rate**, **microscopic examination**, **aerator loading**, **detention time** and **mixed liquor DO level**. Oxygen uptake rate follows Eq. 23.12: \`OUR = (DO0 − DO10) × 60 ÷ 10\`, from a short-duration DO test in a standard 300 mL BOD bottle, taken once or twice a shift.

## Worked example: a full process check
A works treats **Q₀ = 5000 m³/d**. Influent BOD₅ **S₀ = 250 mg/L**, effluent **S_e = 20 mg/L**. Aeration basin **V_A = 2000 m³**, **MLSS = 3000 mg/L**. The 30-minute settled volume is **300 mL/L**. Work it with the **Effluent Tools** and **Converters** tools.

**Step 1 — SVI.**
\`SVI = 300 mL/L ÷ 3.0 g/L = 100 mL/g\` → sits in the **80–120 band: good settling**.

**Step 2 — MLVSS.**
\`MLVSS ≈ 0.75 × 3000 = 2250 mg/L\`

**Step 3 — F/M.**
\`F/M = 5000 × (250 − 20) ÷ (2250 × 2000) = 1 150 000 ÷ 4 500 000 = 0.26 kg BOD/(kg MLVSS·d)\`

**Step 4 — BOD load removed.**
\`5000 m³/d × 230 g/m³ = 1 150 000 g/d = 1150 kg BOD/d\`

**Step 5 — aerator loading, on an MLSS basis.**
MLSS inventory = \`3.0 kg/m³ × 2000 m³ = 6000 kg\`
\`1150 ÷ 6000 = 0.19 kg BOD/(kg MLSS·d)\` → a **medium loaded** system (0.1–0.2).

**Step 6 — oxygen demand check.**
Medium loaded rule of thumb, **1.5–2.5 kg O₂ per kg BOD removed**:
\`1150 × 1.5 = 1725\` to \`1150 × 2.5 = 2875 kg O₂/d\`

**Sanity-check:** the picture is internally consistent — an SVI of 100 (good settling), an F/M of 0.26, and an aerator loading of 0.19 that lands squarely in the medium-loaded band the oxygen rule of thumb assumes. Had the aerator loading come out at 0.05, the correct oxygen factor would have been 2–4 kg/kg, not 1.5–2.5, and the air demand estimate would have nearly doubled. **Always confirm which loading band you are in before applying the rule of thumb.**

## Reading the process: pin floc, straggler floc and bulking
The three levers now become three diagnoses.

- **Pin floc.** SVI low, effluent turbid, solids lost over the weirs, SRT well above the recommended range and **F/M low**. The floc has been **dismantled by starvation**. Waste more sludge to bring SRT down.
- **Straggler floc (young sludge).** SVI unhelpful, effluent relatively **clear** yet **light fluffy floc rides over the weirs**, **white billowy foam** in the basin, SRT below range. **Waste less sludge** and let the population build. Expect this after startup.
- **Bulking.** **SVI above 120**, sludge blanket rising in the clarifier, poor compaction. Check **F/M**, **DO**, and the **nutrient balance** — remember that surfactants **cause foaming and decrease oxygen transfer efficiency**, sulfide **depletes oxygen and is toxic to nitrifying bacteria**, and a **nutrient-deficient industrial effluent** starves the floc-formers.

And when ammonia is passing through untreated, check the **sludge age before the aeration**: below **five days**, nitrification is simply not available to you.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — sludge volume index, dissolved oxygen uptake, process control concepts (Eqs. 23.11–23.12)._`,
  'c-sew-203/m7': `## When the SVI says bulking
The settling module showed how to measure the SVI. A plant whose SVI climbs and stays above about 150 mL/g is **bulking**: the floc is held open by **filamentous organisms**, it settles and compacts badly, and the sludge blanket rises in the clarifier. Above about 300 mL/g the clarifier is close to losing solids over the weirs. Bulking is a symptom. The filament that has taken over tells you the cause.

## Causes of bulking
Each condition favours particular filaments. Identify the dominant one and you know where to look:

| Condition | Filaments it favours |
|---|---|
| Low dissolved oxygen (below about 1 mg/L for long periods) | _Sphaerotilus natans_, Type 1701, _Haliscomenobacter hydrossis_ |
| Low F/M (old sludge, long SRT) | _Microthrix parvicella_, Types 0041, 0675, 0092 |
| Septic wastewater or sulphide (septic primary sludge or thickener return) | _Thiothrix_, _Beggiatoa_, Type 021N |
| Nitrogen or phosphorus deficiency | _Thiothrix_, Type 021N |
| Fats, oils and grease | _Nocardia_ (_Gordonia_), _Microthrix parvicella_ — these also cause thick brown foam |
| Low pH (below about 6.5) | Fungi |

## The microscope
Put a drop of mixed liquor on a slide and look at it at about 100× (phase contrast if you have it). Check:

- **Floc structure** — compact and firm, or open and diffuse
- **How many filaments** — a few inside the floc are normal; many bridging between flocs means bulking
- **Which filament dominates** — identify it with the Eikelboom key, then go back to the table above for the cause
- **Protozoa** — stalked ciliates point to good treatment; mostly free-swimming ciliates and flagellates mean young sludge; no protozoa at all suggests a toxic load

## Bulking control
**Fix the cause first:**
- Raise the DO to about 2 mg/L if it has been running low
- Add nitrogen or phosphorus if the 100/5/1 ratio from the control-parameters module is not met, and alkalinity if the pH is low
- Stop septic returns from primary sludge or thickeners
- Control fats, oils, grease and sulphide at the source

**Hold the clarifier while you fix it:**
- A **selector** — a small high-F/M contact zone at the head of the aeration tank — gives floc-formers the advantage over filaments again.
- **Chlorinate the RAS** to kill exposed filaments. Dose on the sludge mass: **2–10 kg Cl₂ per 1 000 kg MLVSS per day**, and make sure the whole sludge inventory passes the dose point at least 3 times a day. Start low and watch the effluent turbidity: if it rises you are damaging the floc as well.

_Source: Jenkins, Richard & Daigger — Manual on the Causes and Control of Activated Sludge Bulking, Foaming and Other Solids Separation Problems; Eikelboom — Process Control of Activated Sludge Plants by Microscopic Investigation._`,
  'c-sew-203/m8': `## Why DO matters
Aerobic bacteria need dissolved oxygen. Below about 2 mg/L, oxygen has to diffuse into the floc and the inside of the floc starts to run short. Below about 0.5 mg/L, anaerobic pockets form inside the floc, and filaments — which cope with low DO better than floc-formers — gain the advantage (see the bulking module).

## DO targets

| Zone | DO target |
|---|---|
| Carbon (BOD) removal only | 1.5–2.0 mg/L |
| Nitrification | about 2.0 mg/L — nitrification slows sharply below about 0.5 mg/L |
| Anoxic zone (denitrification) | < 0.2 mg/L |
| Anaerobic zone (biological P removal) | < 0.1 mg/L |

In a long tank the oxygen demand is highest at the inlet, so DO varies along the length. Plants are designed as plug flow with more air at the head end, rather than trying to hold one DO everywhere.

## Oxygen transfer and the α-factor
Aerator ratings are given for clean water at 20 °C (the standard oxygen transfer rate, SOTR). In mixed liquor the actual rate (AOTR) is lower:

  AOTR = SOTR × α × (β × Cs,T − C) ÷ Cs,20 × 1.024^(T − 20)

- **α (alpha)** — transfer in mixed liquor compared with clean water; typically 0.5–0.85 for diffused air, and lower as MLSS rises
- **β (beta)** — the salinity correction to saturation; typically about 0.95
- **Cs,T** — DO saturation at the basin temperature; **C** — the DO you are holding; **Cs,20** — saturation at 20 °C

The higher the DO you hold, the smaller (β × Cs,T − C) becomes and the more air each kilogram of oxygen costs. That is why running at 4 mg/L "to be safe" wastes power. Modern fine-bubble diffusers in deep tanks (6–9 m) reach standard transfer efficiencies of 25–30 %.

## Blowers and control
Aeration is typically about half of a works' total energy use. DO-based blower control trims air to match demand:

- **Most-open-valve control** — the blower output follows the zone that needs the most air
- **Ammonia-based control** — an ammonia analyser sets the air needed to keep effluent NH₃ on target, and the DO probe trims it for fast changes. Well-tuned plants save 10–25 % of aeration energy against fixed-DO control

## The daily DO sag
DO drops at the morning and evening load peaks, when oxygen demand outruns the blowers. Expect it, and check that the blowers can meet peak-hour demand, not only the 24-hour average.

_Source: Metcalf & Eddy, Wastewater Engineering, Ch. 5 and 8._`,
  'c-sew-203/m9': `## RAS — return activated sludge
The clarifier collects the settled mixed liquor at the bottom. Most of it is pumped back to the head of the aeration tank as **RAS**, to hold the MLSS. Typical RAS rates:

- 50–100 % of the plant flow (Q) for a conventional plant
- 100–150 % of Q for nitrification
- BNR plants also run an **internal mixed-liquor recycle** from the aerobic zone to the anoxic zone, at 100–400 % of Q. That is a separate stream from the RAS

**RAS adjusts MLSS; WAS adjusts SRT.**

## WAS — waste activated sludge
A small part of the returned sludge is wasted to control SRT. The WAS flow is usually 0.5–3 % of plant flow. To set it for a target SRT (ignoring the solids lost in the effluent):

  WAS flow (m³/d) = MLSS × V_aeration ÷ (RAS solids × SRT target)

with MLSS and RAS solids in the same units (mg/L) and V_aeration in m³. Many plants waste in several pulses a day rather than continuously, which keeps the RAS concentration steadier.

## Day-to-day routine
1. **Measure** MLSS at the same time every day
2. **Compare** it with your target (for example 3 000 mg/L)
3. **Adjust:**
   - MLSS rising — increase WAS a little (about 5 %)
   - MLSS falling — reduce WAS
   - MLSS swinging — check the RAS pumps and the clarifier sludge blanket depth

Change WAS in small steps and wait: the plant takes about one SRT to settle at the new value.

## SRT for nitrification
Nitrifiers grow slowly — roughly 0.5 per day at 20 °C, and much slower in a cold winter. To stop them washing out, the SRT must be well above 1 ÷ 0.5 = 2 days. With a safety factor for cold weather, aim for 10–15 days. Below about 10 days in winter, effluent ammonia will rise; above about 25 days the biomass becomes endogenous and pin floc can appear (see Activated sludge process control).

## RAS and nutrient removal
On a BNR plant keep the RAS low in DO and nitrate. RAS that arrives oxygenated or full of nitrate in the anaerobic zone uses up the food the phosphorus-removing organisms need, and biological P removal fails.

_Source: Metcalf & Eddy, Wastewater Engineering, Ch. 8; WRC TT 685/16; WISA 2008, P112 Plant Operations._`,

  /* SEW-204 - Fixed-Film & Natural Treatment Systems */

  'c-sew-204/m1': `## Not a filter at all
Start by discarding the name. **Trickling filters are not a filtering or straining process as the name implies.** The rocks in a rock filter are **25 to 102 mm in diameter — far too large to strain solids**.

What they actually do: **provide large amounts of surface area where microorganisms cling and grow in slime on the rocks as they feed on organic matter**. It is an **attached growth** process, the counterpart to the suspended growth of activated sludge.

A trickling filter is **a bed of coarse material — stones, slats or plastic — over which effluent is discharged from moving spray distributors or fixed nozzles**. Because **excess growths of microorganisms wash from the media and would cause high levels of suspended solids in the plant effluent if not removed**, a **secondary clarifier usually follows** to settle them.

Sometimes the filter is not the whole treatment at all: **trickling or high-rate filters are used as a first stage for high-BOD effluents, followed by an activated sludge system** — a roughing stage that knocks the load down before the biology proper.

## Components and the rotary distributor
Three parts do the work:
- the **distribution system**, which applies effluent to the filter media;
- the **filter media**, which provides surface area for microorganisms to grow; and
- the **under-drain system**, which **supports the media and provides drainage of waste flow to a collection channel, while permitting air circulation up through the media to supply oxygen to the microorganisms**.

That last clause matters more than it looks. The organisms are **aerobic**, and their air arrives **from below**, drawn up through the void spaces. Blind the under-drain and you suffocate the bed.

The **rotary distributor** exists for a specific reason: **to prevent growth of flies that were common in older designs using pipe headers and nozzles**. It needs no motor — **distributors are rotated by reaction of the discharge of water through orifices on the distributor arms**.

## Media, depth and recirculation
**Synthetic media** — **modules of corrugated plastic sheets, redwood slats and plastic rings** — have displaced rock for good reasons:
- **larger surface area for slime growth**: typically **about 90 m² per m³**, against **40 to 60 m² per m³** for 76 mm rocks;
- **greatly increased void ratios for increased airflow**;
- **about 30 times lighter than rock**, so **filters can be much taller without structural problems**.

Consequently, **rock in filters is usually not more than 3 m deep, while synthetic media depths are often 6.1 m or more**, reducing the overall space requirement. **Moulded plastic media use interlocking corrugated sheets that look like a honeycomb**, stacked so they interlock inside the filter structure.

Two operating measures round it out. When **effluent flows are too low to keep the filter wet**, the biological slime dries out and dies. **Recycle filter effluent**: recirculation **reduces odour potential and improves filter efficiency**, giving microbes **another opportunity to consume organics that escaped the first pass**. And to **improve performance or handle strong effluents**, use **two filters in series — a two-stage trickling filter system**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Trickling Filters (principles of operation, media)._`,

  'c-sew-204/m2': `## How an RBC works
A **rotating biological contactor (RBC)**, also called a **bio-disc**, **uses a biological slime of microorganisms which grow on a series of thin discs mounted side-by-side on a shaft**. Like a trickling filter, it is an **attached growth** process.

The **discs are rotated slowly and are partially submerged in effluent**, and are **usually made of lightweight plastic**. **The RBC may be covered to protect the process from low temperatures and to reduce odours.**

On startup, **microbes in the effluent begin to stick to the disc surfaces and grow there until all discs are covered with a 1.6 to 3.2 mm layer of biological slime**. Then the cycle repeats endlessly: **a thin film of effluent and the organisms on the disc get oxygen from air as the disc rotates**, and **this film of effluent then mixes with the rest of the effluent, adding oxygen to the treated and partially treated effluent**. **Excess growth of microbes breaks off from the discs and flows to the clarifier** to be separated.

Rotation does three jobs at once: it **provides fresh media surface for buildup of attached microbial growth**, **brings growth into contact with effluent**, and **aerates effluent and growths in the effluent reservoir**.

The cleanest way to hold the distinction in mind: **the attached growth is like the growth in a trickling filter, except that microbes are passed through the effluent rather than effluent passing over the microbes.**

## Staging and nitrification
**The process can achieve secondary effluent quality or better.** And **by placing several sets of discs in series, it is possible to achieve even higher degrees of treatment, including biological conversion of ammonia to nitrate — nitrification.**

The logic is the same as sludge age in activated sludge (SEW-302 covers this in depth): the slow-growing autotrophs need conditions the fast heterotrophs will not leave them. In a staged RBC, the **first stage** strips the carbonaceous BOD, and by the **later stages** the heterotrophs have run out of food — leaving surface, oxygen and time to the nitrifiers. Staging buys, in space, what sludge age buys in time.

## Loading rates and design
**RBC system design is based on disc surface area and percent BOD and ammonia removal efficiency.**

- **Secondary treatment of municipal effluents:** common loading rates are **0.08 to 0.16 m³/(d·m²) of effective media area**.
- **Nitrification:** **at temperatures above 15 °C, 90% nitrification can be obtained at loadings of 0.06 m³/(d·m²)**.

Read those two numbers together. Nitrifying demands a loading roughly **a third** of the upper secondary rate — which is to say **roughly three times the disc area** for the same flow. Nitrification is never free; on an RBC you pay for it in media, and on an activated sludge plant you pay for it in sludge age and air.

Note also the temperature qualifier: **above 15 °C**. Below it, the same caution applies as for nitrification in activated sludge (see SEW-302) — the autotrophs slow, and the covered RBC that protects the process from low temperatures earns its cover.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Rotating Biological Contactors._`,

  'c-sew-204/m3': `## Activated sludge without the recycle
**Aerated lagoons or ponds evolved from facultative stabilization ponds when surface aerators were installed to overcome odours from organically overloaded ponds.** The aerator was a fix, and the fix became a process.

In an aerated lagoon, **all solids are maintained in suspension**. They are **operated as flow-through activated sludge systems without recycle, usually followed by large settling ponds**. That single difference — **no recycle** — is what separates them from activated sludge. Add **a clarifier with sludge recycle** and **aerated lagoons become very similar to activated sludge systems with respect to operation and control**.

An aerated lagoon is **usually deeper than a facultative pond**. **Mechanical or diffused aerators provide most of the DO required and mix the lagoon contents**, and **turbulence levels should be high enough to ensure uniform DO and suspended solids concentrations throughout**. There is a neat coupling here: **the higher the rate of oxygen transfer to the system, the more intense the mixing in the pond, and subsequently the less pronounced the tendency for sedimentation.** Air is both the oxygen supply and the mixer.

The factors to consider are the familiar ones: **biological solids produced, SRT, BOD removal, pond mixing and temperature effects**.

## Solids retention time and BOD removal
**The basis of operation for an aerated lagoon is SRT.** Typical design values:
- **3 to 6 days** for **low-strength industrial wastes**;
- **10 to 20 days** in **paper mills, refineries and petrochemical plants**, which **generally operate in the extended aeration mode**.

**High-rate aerated lagoons can generate 0.27 to 0.32 kg of suspended solids per kg of BOD₅ removed** — a lower yield than the 0.5–0.6 kg/kg of conventional activated sludge, reflecting the long retention and endogenous respiration.

Performance: **properly designed, operated and maintained, aerated lagoons can produce an effluent low in solids with an effluent BOD₅ of less than 30 mg/L.** But be honest about the solids: **effluent solids concentrations are variable, 20 to 100 mg/L, and are affected by seasonal changes.**

## pH, oxygen and temperature
**In general, aerated lagoons operate most satisfactorily in the pH range of 7.2 to 7.8.** To achieve that, **influent waste pH should be maintained from 6.5 to 8.3**.

**Oxygen required varies from 0.7 to 1.4 times the amount of BOD₅ removed**, based on operating results from a number of industrial and domestic installations. Compute with the **Effluent Tools** tool.

**Temperature** presents two problems: **reduced biological activity and treatment efficiency**, and **formation of ice**.

**Icing effects may be minimised by increasing the depth of the lagoon or by altering the method of operation.** And a striking design lever: **reducing the area by one-half increases effluent temperature**, an action that **corresponds roughly to about a 50% increase in the rate of biological activity**. A smaller, deeper lagoon loses less heat and treats faster — the opposite of the intuition that more surface area means more treatment.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Aerated Lagoons (significant operational control parameters)._`,

  'c-sew-204/m4': `## Classifying a pond
A **stabilization pond**, also called an **oxidation pond**, is **a relatively shallow body of water contained in an earthen basin of controlled shape, designed for treating effluent**.

Ponds are classified on three independent axes:
- the **type of influent** — untreated, screened, settled effluent, or activated sludge effluent;
- the **pond overflow condition** — non-existent, intermittent, or continuous; and
- the **method of oxygenation** — **photosynthesis, atmospheric surface reaeration, or mechanical aerators**.

That third axis is the interesting one. A pond can be oxygenated by **algae**, by the **wind on its surface**, or by a **machine** — and which it is determines almost everything about its behaviour.

**Stabilization ponds have been used singly or in various combinations to treat both domestic and industrial wastes.**

## Aerobic, facultative and anaerobic ponds
By depth and oxygen regime:

- **High-rate aerobic pond** — **0.2 to 0.6 m** deep. Application: **nutrient removal, treatment of soluble organic wastes, conversion of wastes**.
- **Low-rate aerobic pond** — **0.6 to 1.5 m** deep, **designed to maintain aerobic conditions throughout the liquid depth**. Application: **treatment of soluble organic wastes and secondary effluents**.
- **Maturation or tertiary pond** — **similar to low-rate aerobic ponds but very lightly loaded**. Application: **polishing (upgrading) effluents from conventional secondary treatment processes such as trickling filter or activated sludge**.
- **Facultative (aerobic–anaerobic) pond** — **deeper than a high-rate pond**. **Photosynthesis and surface reaeration provide oxygen for aerobic stabilization in the upper layers. Lower layers are facultative. The bottom layer of solids undergoes anaerobic digestion.** Application: **treatment of screened or primary settled effluent and industrial wastes, and secondary effluent polishing**. A variant adds **small mechanical surface aerators** to supply the oxygen.
- **Anaerobic ponds** — **especially effective in bringing about the rapid stabilization of strong organic wastes**. **Usually used in series with aerobic–anaerobic ponds to provide complete treatment.**

**Aerobic–anaerobic (facultative) ponds are the most common type**, used for **domestic effluent and a wide variety of industrial wastes**. **Aerobic ponds are used primarily for treatment of soluble organic wastes and effluents from effluent treatment plants.**

The facultative pond is a whole works in one basin — aerobic at the top, anaerobic at the bottom, a digester under a photosynthetic reactor.

## The limits of ponds, and where they still fit
**Lagoons and stabilization ponds are currently in use in older plants but are out of favour for new construction**, for three reasons:
- **odours from algae blooms**;
- **groundwater contamination concerns, because they are only clay lined**; and
- **large land area requirements**.

**In South Africa and across SADC the picture is different.** Ponds remain a standard choice for small towns and rural works, because land is available, the climate is warm, power is unreliable, and skilled operators are scarce. Icing is not a concern here. The limits still apply: ponds struggle to meet ammonia and suspended-solids limits (algae carry over), they need desludging every few years, and a new pond needs a proper liner.

There is one capability worth preserving. **Seasonal continuous nitrification may be achieved in aerated lagoon systems**, with **the degree depending on design and operating conditions and on effluent temperature**. **Generally, with higher effluent temperatures and lower loadings — increased SRT — higher degrees of nitrification can be achieved.** In a warm climate with land available, that is not a trivial offer.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Stabilization Ponds (Table 23.10), Aerated Lagoons._`,

  'c-sew-204/m5': `## Comparing the options
Set the four processes against the constraints that actually decide a small works:

- **Land.** Ponds need the most by far; RBCs and deep synthetic-media trickling filters the least. Ponds’ **large land area requirements** are a stated reason they have fallen from favour.
- **Energy.** Trickling filters and ponds oxygenate by **natural draught and photosynthesis**; aerated lagoons and activated sludge buy their oxygen. An RBC pays only to turn a shaft slowly.
- **Operator skill.** A trickling filter has no MLSS, no SVI, no wasting decision. An activated sludge plant has all three. On a remote works, a process that cannot be mis-controlled is worth real money.
- **Reliability under shock.** Fixed-film biomass is attached and cannot be washed out; a suspended-growth system can lose its sludge in one hydraulic surge.
- **Effluent quality.** Activated sludge and staged RBCs reach secondary quality or better, including nitrification. Ponds polish but produce **variable solids**.
- **Sludge.** All of them produce it; the aerated lagoon’s **0.27–0.32 kg SS per kg BOD₅ removed** is lower than activated sludge’s **0.5–0.6 kg/kg**.

## The sludge reduction process
Whatever you build, **biological effluent treatment processes always result in generation of a considerable amount of excess sludge that has to be wasted** — **in general 0.5 to 0.6 kg dry sludge per kg BOD treated**.

Here is the number that reframes the whole subject: **the expense for excess sludge treatment has been estimated at 40 to 60% of the total expense of effluent treatment.** More than a third, possibly more than half, of what a works costs to run is spent on the by-product, not the product. **Landfilling may cause secondary pollution problems**, and where **landfilling of sludge is restricted, sludge disintegration methods have an economic benefit**; where **disposal is still relatively inexpensive, they are not readily employed** because of the equipment and operating cost.

The **sludge reduction process** works by returning solubilised sludge to the biology. **Some part of the return sludge thickened in the clarifier is sent to a sludge disintegrator to solubilise it.** The **solubilised sludge, which contains soluble BOD and cell debris, is sent back to the bioreactors, where live microorganisms consume the BOD and cell debris.** The trick is in the carbon balance: **only about 60% of the carbon in disintegrated sludge is converted to new microorganisms, while about 40% turns to carbon dioxide** — so each pass through the loop **destroys** mass, and **net sludge reduction is readily achieved**.

**In principle, all kinds of chemical, mechanical and biological methods that kill microorganisms can be used for disintegration.** **Ozone is most commonly used, at a dosage of 0.02 to 0.10 g O₃ per g TSS**; **ball mill, microwave, ultrasound, electrolysis and alkaline/acid treatments** are alternatives. Biological methods include **thermophilic reactors operated at 60 to 70 °C**, where most organisms in the return sludge die and their debris grows thermophiles that die in turn on recycle — and **anoxic selectors**, on identical logic.

One limit: **about 8% of cell mass is non-biodegradable in aeration basin conditions**, so **inert material can accumulate** in the loop.

## Worked example: RBC area and lagoon oxygen
A small municipality discharges **Q = 2000 m³/d**, influent **BOD₅ = 250 mg/L**, target effluent **25 mg/L**. Summer temperature exceeds 15 °C. Use the **Effluent Tools** and **Converters** tools.

**Option A — RBC.**
- Secondary treatment only, at the upper rate **0.16 m³/(d·m²)**:
  \`A = 2000 ÷ 0.16 = 12 500 m²\` of media
- With **nitrification**, at **0.06 m³/(d·m²)**:
  \`A = 2000 ÷ 0.06 = 33 333 m²\` of media

**Sanity-check:** nitrifying needs about **2.7 times** the media. That ratio, not the absolute number, is the design insight.

**Option B — aerated lagoon.**
- BOD removed: \`2000 m³/d × (250 − 25) g/m³ = 450 000 g/d = 450 kg BOD5/d\`
- Oxygen required, at **0.7 to 1.4 × BOD₅ removed**:
  \`450 × 0.7 = 315\` to \`450 × 1.4 = 630 kg O2/d\`
- Suspended solids generated, at **0.27 to 0.32 kg/kg**:
  \`450 × 0.27 = 122\` to \`450 × 0.32 = 144 kg SS/d\`

**Sanity-check:** the lagoon’s oxygen factor (0.7–1.4) is **well below** the 1.5–2.5 and 2–4 kg O₂/kg BOD rules of thumb for activated sludge from SEW-203. That is not an error — a flow-through lagoon without recycle carries less biomass, so less air goes into endogenous respiration. Compare processes on their own coefficients, never by borrowing one another’s.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Sludge Reduction Process; Aerated Lagoons; Rotating Biological Contactors._`,

  /* ───── SEW-301 — Plant Optimisation & Compliance ───── */

  'c-sew-301/m1': `## What Green Drop measures

Green Drop is the DWS incentive-based audit of wastewater systems: the sewer network, the pump stations, and the treatment works. Each system scores from 0 to 100 % across five key performance areas. The 2022 audit used these:

### A. Capacity management
- The works registered with DWS, and a competent maintenance team
- Registered process controllers and supervisors of the right class on every shift
- Access to engineering, scientific, and maintenance skills

### B. Environmental management
- A wastewater risk abatement plan (W₂RAP) that is in use, not on a shelf
- Operational and compliance monitoring programmes
- Credible laboratory results

### C. Financial management
- An operations and maintenance budget, and proof that it is spent on the works
- The operating cost per m³ and the energy cost known

### D. Technical management
- Design capacity against the flow and load that the works receives
- A recent process audit and a sewer condition assessment
- An asset register that gives condition, remaining life and replacement value
- Evidence that findings are acted on

### E. Effluent and sludge compliance
- Effluent results against the works' authorisation over 12 months
- Sludge classified and managed under the sludge guidelines
- Monthly compliance data submitted to DWS (IRIS), and the works' water use authorised

Effluent and sludge compliance carries the most weight (30 %; capacity and environmental management 15 % each, financial and technical management 20 % each). The detailed criteria change between audit cycles, so read the requirements for the current cycle.

## The Green Drop scorecard

Score bands:
- 90 to 100 % = excellent (Green Drop certification also needs at least 90 % microbiological and chemical effluent compliance)
- 80 to < 90 % = good
- 50 to < 80 % = average
- 31 to < 50 % = poor
- < 31 % = critical state

The 2022 report found 334 of 850 municipal systems (39 %) in a critical state, up from 30 % (248 of 824) in 2013. Only 22 municipal systems earned Green Drop certification. Check the latest Green Drop report for the current figures and for your own system's score.

## Works classes and process controller classes

Regulation 3630 of 30 June 2023 replaced the older classification rules:
- Each **works** is classified from Class A (the largest and most complex) to Class E
- Each **process controller** is classified from Class 0 (trainee) to Class VI
- The class of the works sets the minimum class of process controller and of supervisor on each shift
- Class V and Class VI process controllers must register with WISA as professional process controllers. The compliance date was 30 June 2025

## Recovery roadmap

A failing plant doesn't fix itself. The roadmap:

1. **Process controller competency** — staff every shift at the class that Regulation 3630 requires for your works, and register the staff
2. **Sampling discipline** — fix the lab pipeline first; you can't manage what you can't measure
3. **Maintenance backlog** — focus on aeration system (50 % of energy), filter under-drains, dewatering
4. **Capital upgrade** — only after operations are sound; otherwise upgrade is wasted

_Source: DWS Green Drop National Report 2022; Regulation 3630 of 30 June 2023 (compulsory national standards for process controllers and water services works)._`,

  'c-sew-301/m2': `## Where the energy goes

A typical 50 ML/d plant uses 0.5–1.0 kWh/m³ treated. Of that:

| Process | Share of energy |
|---|---|
| Aeration blowers | 40–55 % |
| Pumping (RAS/WAS, plant feed) | 15–20 % |
| Sludge handling | 15–20 % |
| Mixing, scraping, lighting | 10–15 % |

So aeration is _the_ energy-saving target. Cutting it 30 % cuts plant power bill 15 %.

## Most-Open-Valve (MOV) control

The blower output should track the most-demanded zone. MOV strategy:

1. Identify the air valve that's most open across all aeration zones
2. Adjust blower output (variable-speed drive or inlet guide vane) so that valve sits at 90–95 % open
3. All other valves throttle as needed

Result: blower never delivers more pressure than the most demanding zone needs. Saves 10–25 % vs constant-pressure strategy.

## Ammonia-based control

Even smarter: install a NH₃ analyser on aeration outlet. Set blower output so effluent NH₃ stays at target (e.g. 1 mg/L). Saves further 10–15 % because nitrification only happens when needed, not 24 h continuous.

## Turbo vs lobe blowers

- **Lobe blowers** (Roots-type): cheap, robust, fixed-speed without VSD, efficiency ≈ 50 %. Fine for small works.
- **Multi-stage centrifugal**: efficiency ≈ 65 % at design point, drops sharply off-design.
- **Turbo (high-speed magnetic-bearing)** — newer, 75–80 % efficient, wide turn-down 30–100 %, minimal maintenance. 30–40 % more capital, often pays back in 2–3 years on energy alone.

## Diffuser maintenance

Old / fouled diffusers reduce SOTE from 30 % to 15 %. Half the oxygen, double the air. Symptom: blower output rising over months at constant load. Fix: bring tank empty for diffuser inspection / replacement every 5–8 years.

_Source: EPRI Wastewater Energy Performance database; Eskom-funded WRC studies on aeration energy._`,

  'c-sew-301/m3': `## What's already on the plant

Most plants have more instrumentation than they realise:

- Plant inlet flow (mag flow meter)
- DO probes in aeration
- Sludge depth in clarifier
- pH at clarifier outlet
- Effluent flow
- Sometimes: NH₃, NO₃, TSS, conductivity

These feed into a PLC / SCADA, but the data often dies there — SCADA shows live trends but nobody looks at yesterday's behaviour.

## Soft sensors

Where there's no direct sensor, _calculated_ values fill in:

- **MLSS** from clarifier sludge depth + RAS rate
- **F:M** from inlet flow + influent COD + MLVSS (manual sample)
- **OUR** (oxygen uptake rate) from blower output + DO setpoint + flow
- **SRT** from MLSS × tank volume / WAS pump record

UV-254 absorbance is a great _surrogate_ for COD — instant reading, much cheaper to instrument than continuous COD.

## Daily Service Report

The Hadron Service Report tool turns a plant tour into a structured daily record. Per shift, capture:

- Influent flow + composite COD/BOD/TSS
- Aeration MLSS / DO / pH
- Clarifier sludge depth / RAS rate / WAS rate
- Effluent flow + pH + ammonia / NO₃ / TSS
- Photos of mixed liquor, foam, scum

After 30 days you have a trend dataset. After 90 days you can spot drift before it becomes a non-conformance.

## Phone dashboards

The PLC can push key KPIs to a manager dashboard via MQTT or HTTPS. Manager checks 10 numbers each morning before leaving for the office. Doesn't replace plant visits — but flags the plant that needs a visit.

_Source: WRC TT (digital tools for WWTW); Hadron Service Report module._`,

  'c-sew-301/m4': `## A repeatable plant audit

Every 6–12 months, an audit walk that takes one afternoon:

### Step 1: Mass balances on flow

Compare influent meter to effluent meter. Difference > 10 % = leak (concrete crack, infiltration), unmetered bypass, or meter calibration error. Reconcile.

### Step 2: Mass balance on load

  Influent COD load (kg/d) = Q × COD = effluent COD load + COD in the wasted sludge (1.42 × kg VSS) + COD oxidised (the oxygen consumed, less the oxygen used for nitrification) + COD converted to methane in any digester

If load doesn't balance, your sampling regime has a hole.

### Step 3: Sample integrity

Walk the sampling round. Are samplers calibrated? Are they pulling from a representative point? Are bottles pre-cleaned? Is the LIMS booking-in procedure followed?

### Step 4: Maintenance + calibration register

Open the file. When was the DO probe last calibrated (should be quarterly)? When was the magflow meter last verified (annual)? When were aeration diffusers last inspected (5 yr)? Anything overdue is a finding.

### Step 5: Operator competency review

Talk to each shift operator for 15 min. Can they explain F:M, SRT, alkalinity, why the clarifier is short-circuiting? If not, training plan. Class certification on file?

### Step 6: Risk register

Open the wastewater risk abatement plan (W₂RAP) and its risk register. When was it last reviewed? Are corrective actions for past NCs closed? Are they re-assessed on current data?

## The audit report

Three pages — findings, recommendations, scoring. Distribute to plant manager, asset manager and regulator-facing official. Re-audit in 6 months.

_Source: DWS Green Drop audit framework; WISA Plant Operations Auditor course._`,

  /* SEW-302 - Nutrient Removal: Nitrification, Denitrification & Biological Phosphorus */

  'c-sew-302/m1': `## Phosphorus, nitrogen and eutrophication
In water environments such as **rivers, lakes and oceans, the most stringent nutrient for algal growth is phosphorus**. The conclusion follows directly: **controlling phosphorus in the water environment is the single most effective means to maintain clean water and prevent eutrophication** — that is, algal growth.

**Nitrogen is the next most stringent nutrient**, though with an important caveat: **some algae can fix gaseous nitrogen from the air**. Deny an algal bloom phosphorus and it starves; deny it nitrogen and some species simply take theirs from the atmosphere. That asymmetry is why phosphorus control comes first.

## Why ammonia outranks nitrate
Nitrogen exists in many oxidation states, but they are not equally dangerous.

**Ammonia nitrogen is the most readily utilised form for most organisms that contaminate water.** Worse, **ammonia nitrogen consumes dissolved oxygen and may suffocate fish and higher life forms when it is biologically oxidised** in the receiving water — the nitrification you failed to do at the works simply happens in the river instead, at the fish’s expense.

Both matter, but **controlling ammonia nitrogen is given higher priority than controlling nitrate nitrogen**. Nitrate, once formed, is **less harmful to the water environment**.

## What the biomass removes anyway
Some nutrient removal happens whether you plan it or not. **Microorganisms treating effluent contain 1.7% phosphorus and 8.7% nitrogen.** So **some part of the phosphorus and nitrogen is converted to biomass and eventually removed through sludge wastage** — every kilogram of waste activated sludge carries nutrients out of the plant.

Beyond that, **if SRT and other conditions are properly managed, the majority of ammonia and organic nitrogen can be oxidised to nitrate**, which is less harmful. That is nitrification, and it is achievable in any conventional activated sludge plant with sufficient sludge age.

To go further — to convert nitrate to nitrogen gas, and to strip phosphorus below what cell synthesis takes — **phosphorus and nitrogen removal can be further enhanced biologically using cyclic DO conditions**. That single phrase, *cyclic DO conditions*, is the foundation of everything in this course. You do not add a new chemical. You **vary the oxygen in time and space**, and let the organisms sort themselves out.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nutrient Removal in Activated Sludge._`,

  'c-sew-302/m2': `## The nitrogen pathway
Nitrogen removal is a relay, not a single reaction:

\`NH4+ --O2--> NO2- --O2--> NO3- --BOD--> N2 (gas)\`  (Eq. 23.14)

Read it as three distinct requirements. The first two arrows need **oxygen**. The third arrow needs **BOD, and no free oxygen**. A plant that supplies only aeration can complete the first two steps and will discharge nitrate. A plant that wants nitrogen **gone** must build an environment where the third arrow can happen — an **anoxic zone**.

## The autotrophs and their reactions
**Nitrification occurs by autotrophs in aerobic conditions with consumption of DO.** **All biological processes having oxygen-rich stages and long sludge age can oxidise ammonia nitrogen to nitrate.** Two genera do the work in sequence:

\`2NH4+ + 3O2 --Nitrosomonas--> 2NO2- + 2H2O + 4H+\`  (Eq. 23.15)
\`2NO2- + O2 --Nitrobacter--> 2NO3-\`  (Eq. 23.16)

Look at what Eq. 23.15 produces besides nitrite: **4H⁺**. Nitrification is an **acid-generating** reaction, and that acid is the subject of the next module.

Note also that these are **autotrophs** — they build their cells from inorganic carbon, not from the BOD in the sewage. They are not competing with the heterotrophs for food. They are competing for **oxygen and time**.

## Why nitrification fails: sludge age and temperature
Two failures dominate, and neither is fixed by adding air.

**Sludge age.** The autotrophs grow **slowly**. **Below five days SRT, autotrophs rarely build up to a sufficient level, due to washout** — they are removed from the system faster than they reproduce. This is the same constraint met in SEW-203, seen now from the biology: **nitrification is not possible at low SRT**, and no amount of dissolved oxygen substitutes for sludge age.

**Temperature.** **Autotrophs are more sensitive to temperature** than the heterotrophs around them. **Nitrification can be severely affected below 10 °C (50 °F)** — which in a South African winter is a live risk on an exposed works. The exception: **where MLSS is very high, such as in membrane bioreactor (MBR) processes running around 10 g/L**, the sheer mass of retained autotrophs can carry nitrification through the cold.

A third failure comes from the influent itself. Recall from SEW-203 that **high levels of unionised ammonia inhibit nitrification**, and that **sulfide is toxic for nitrification bacteria**. When ammonia passes through a plant with adequate SRT, temperature and DO, look for an inhibitor before you look for a design fault. Trend the results in **LIMS**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nitrogen Removal (Eqs. 23.14–23.16)._`,

  'c-sew-302/m3': `## Anoxic respiration
**Denitrification occurs in the absence of free oxygen** — the **anoxic** condition. The insight is that oxygen does not have to arrive as O₂. **Most heterotrophs can respire with consumption of combined oxygen in the form of nitrate, nitrite, hypochlorite and so on.**

\`2NO3- + 2H+ → N2 (gas) ↑ + H2O + 2.5 O2\`  (Eq. 23.17)

The \`2.5 O2\` in Eq. 23.17 is not released as gas. It is the oxygen equivalent of the nitrate, which the bacteria use to oxidise BOD. This is why denitrification lowers the aeration demand.

The nitrogen leaves the plant as **gas**, up through the surface of the basin. Nothing is wasted to sludge, nothing is precipitated, nothing needs disposal. It is the cheapest removal in the whole works — provided two conditions are met.

**Condition one: no free oxygen.** If dissolved oxygen is present, the heterotrophs will use it in preference and ignore the nitrate. An anoxic zone that is accidentally aerated does nothing.

**Condition two: carbon.** Which brings us to the ratio.

## The carbon requirement
**Since the combined oxygen in nitrate is utilised during BOD oxidation by heterotrophs, a certain amount of BOD is necessary to reduce nitrate.** The organisms are eating BOD and breathing nitrate; take away the food and the breathing stops.

**Theoretically, the BOD/TKN ratio should be at least 3.4:1 to denitrify all nitrogen.** If the ratio is **lower than 3.4:1**, **nitrogen removal is limited to some extent depending on the BOD deficiency**. In those cases, **a source of carbon such as methanol is added to the denitrification basin**.

This is why municipal sewage denitrifies readily and many industrial effluents do not. Domestic sewage arrives carbon-rich. A nitrogen-bearing industrial stream may arrive with plenty of TKN and almost no biodegradable carbon — and must then **buy** its carbon, by the tanker.

Sequence matters too: put the anoxic zone **where the carbon is**, at the head of the process, and recycle nitrate back to it. Put it at the end, after the heterotrophs have consumed all the BOD, and you must dose methanol to do the same job.

## Alkalinity: what nitrification takes and denitrification returns
Recall Eq. 23.15 produced **4H⁺**. In practice, **pH in the aeration basin often decreases below the optimum range (6.5–7.5), mainly due to formation of nitrates during oxidation of TKN** (ammonia nitrogen plus organic nitrogen) contained in the influent.

**From Eq. 23.15, nitrifying 1 mg of ammonia nitrogen consumes 7.14 mg of alkalinity as CaCO₃. Denitrifying 1 mg of nitrate nitrogen returns 3.57 mg, so the net loss with full denitrification is about 3.6 mg.**

_A caution on this figure: the source for this course gives 3.6 mg, which is the net figure when the nitrate is denitrified. Before sizing an alkali dose, verify against your own plant’s alkalinity balance across the aeration basin rather than relying on a textbook coefficient alone._

The elegant part: **when denitrification is performed, net acid formation by nitrification can be reduced, and pH can be maintained more easily.** Denitrification hands back a share of the alkalinity that nitrification consumed. A plant that nitrifies but does not denitrify pays twice — once in nitrate discharged, and once in the caustic or lime it must buy to hold pH in range.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Nitrogen Removal (Eq. 23.17, BOD/TKN ratio, alkalinity)._`,

  'c-sew-302/m4': `## The cyclic DO strategy
Biological phosphorus removal rests on a piece of ecological engineering. **If sludge containing many kinds of different microorganisms is circulated periodically between low anaerobic and high DO conditions, some species that can adapt well in this cyclic DO condition will have an advantage over other microorganisms.**

You are not dosing anything. You are **changing the rules of the environment** so that the organism you want wins.

**Most heterotrophic microorganisms can make energy only under an oxygen-rich environment.** But **some microorganisms — polyphosphate accumulating organisms (PAO) — can make energy without oxygen, by hydrolysing the polyphosphate accumulated in the cell.** They carry their own energy reserve, in the form of stored phosphorus.

Cycle the sludge, and the PAO thrive where the others merely survive. **During anaerobic conditions, PAO have a clear advantage in survival over other microorganisms.**

## PAO, PHB and luxury uptake
Follow one PAO cell around the loop.

**In the DO-rich (aerobic) zone**, the PAO **accumulate excess phosphorus to prepare for the DO-scarce conditions** ahead. They take up **more phosphorus than they need for growth**. This is **“luxury uptake”** — the mechanism the whole process exploits. **Under aerobic conditions, more phosphorus is accumulated by PAO to prepare for anaerobic conditions.**

**In the DO-scarce (anaerobic) zone**, the PAO **absorb fatty acids from the liquid phase and store them in the form of polyhydroxybutyrate (PHB)**, paying for that uptake by hydrolysing their stored polyphosphate — which releases phosphorus back to the water. The stored **PHB is then used to produce new PAO during the DO-rich conditions**.

So phosphorus is **released** in the anaerobic zone and **taken up in excess** in the aerobic zone. Net removal happens not in the water but in the **sludge**: PAO leave the plant as waste activated sludge, carrying far more phosphorus per cell than an ordinary heterotroph would.

The corollary catches people out: **biological phosphorus removal only removes phosphorus when you waste sludge.** Hold the sludge, and the phosphorus you so carefully packed into it is released straight back when the cells go anaerobic in the clarifier blanket or the thickener.

## What biological phosphorus removal demands of the plant
Three demands follow directly from the mechanism:

- **A genuine anaerobic zone** — not merely anoxic. Nitrate arriving in the anaerobic zone lets heterotrophs respire and consume the fatty acids the PAO need, undermining their advantage.
- **Volatile fatty acids** in the influent for the PAO to store as PHB. Septic, fermented sewage is friendlier to bio-P than fresh, well-aerated sewage.
- **Sludge wasting discipline**, and prompt handling of the wasted sludge, so the phosphorus leaves the plant rather than being released back into a sidestream.

Where those can be met, phosphorus is removed with **no chemical, no extra sludge beyond the biomass itself, and no alkalinity penalty** — which is exactly what the chemical route cannot claim.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Phosphorous Removal (PAO, PHB, luxury uptake)._`,

  'c-sew-302/m5': `## Metal salt precipitation
**Phosphorus can also be removed chemically.** **Addition of chemicals to the secondary clarifier for phosphate precipitation is commonly practised.** A **mineral salt addition involving Fe³⁺ or Al³⁺ combines with the soluble orthophosphate available and precipitates as insoluble metal phosphates.**

It is reliable, fast-acting and indifferent to the state of the biology — which is precisely why it is popular, and why it is over-used. Note also that **the solubility of the metal salts used in phosphorus precipitation is strongly pH dependent**, so dose control and pH control are the same problem.

Dosages for chemical phosphorus removal, and the reactions of the various agents, depend on the wastewater, so set them by jar test. As a starting point, a molar ratio of 1.5 to 2.5 metal to phosphorus is typical. Use the **Dosage Calculator** tool to compute product feed from the chosen dose.

## The alkalinity and sludge penalties
Chemical phosphorus removal is not free, and both penalties land on the biology.

**The alkalinity penalty.** **Adding acid salts of these metals neutralises the alkalinity of the waste and drops pH.** And **reduction in alkalinity sometimes inhibits biological treatment in the activated sludge process.** You are already fighting for alkalinity because nitrification consumes it; ferric or alum dosing takes more of the same reserve. A plant that nitrifies, does not denitrify, **and** dose ferric for phosphorus can find its aeration basin drifting out of the 6.5–7.5 optimum with no obvious single cause.

**The sludge penalty.** **Formation of a substantial amount of insoluble iron or aluminium hydroxide can increase sludge handling and dewatering costs significantly.** The hydroxide is inert bulk — you pay to thicken it, dewater it and haul it.

**The mitigation.** **Where chemical phosphorus removal is intended to take place in activated sludge, tests should be run to see if sodium aluminate can be substituted for the acid metal salts of iron or aluminium.** Sodium aluminate is the alkaline aluminium coagulant — it delivers Al³⁺ without the acid load, sparing the alkalinity the biology needs. **Run the test; do not assume.**

## Worked example: carbon and alkalinity check
A works receives **BOD 250 mg/L** and **TKN 45 mg/L**, with influent alkalinity **200 mg/L as CaCO₃**. It nitrifies. Should it denitrify, and can it? Use the **Effluent Tools** and **Converters** tools.

**Step 1 — carbon check.**
\`BOD ÷ TKN = 250 ÷ 45 = 5.6\`
This is comfortably **above the 3.4:1 minimum**, so the effluent carries enough carbon to denitrify all its nitrogen. **No methanol required.**

**Step 2 — alkalinity consumed if the nitrate is NOT denitrified.**
\`45 mg/L N × 7.14 mg CaCO3 per mg N = 321 mg/L as CaCO3\`
The demand is more than the 200 mg/L available. Without denitrification the plant must add at least \`321 − 200 = 121 mg/L\` of alkalinity, plus a residual of about 50 mg/L, or nitrification stalls as the pH falls.

**Step 3 — alkalinity remaining with full denitrification.**
\`45 mg/L N × 3.57 mg CaCO3 per mg N = 161 mg/L returned\`
\`200 − 321 + 161 = 40 mg/L as CaCO3\`

**Sanity-check and conclusion.** With denitrification, about **40 mg/L** of alkalinity survives — a thin buffer, so the aeration basin pH is still under pressure and the plant should keep lime or caustic available. Without denitrification the plant cannot nitrify fully unless it buys the whole 121 mg/L shortfall as alkali.

Now contrast the industrial case: **BOD 100 mg/L, TKN 40 mg/L**.
\`100 ÷ 40 = 2.5\` — **below 3.4:1**, so nitrogen removal is **limited in proportion to the BOD deficiency**, and **a carbon source such as methanol must be added to the denitrification basin**.

The lesson binds the course together. **Denitrification is not merely a nitrogen polish — it is the alkalinity strategy.** By reducing the net acid formed by nitrification, it holds pH in range, protects the biology, and reduces the alkali bill. Where the carbon is there, take it. Where it is not, decide honestly whether methanol is cheaper than caustic plus a nitrate consent breach.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Phosphorous Removal (chemical), Nitrogen Removal (BOD/TKN ratio, alkalinity)._`,

  /* SEW-303 - Anaerobic Systems, Digestion & Membrane Bioreactors */

  'c-sew-303/m1': `## What digestion achieves
**Anaerobic digestion is one of the oldest processes used for stabilisation and reduction of domestic primary and biological sludges.** Note the scope: **typically it is not used in industrial effluent treatment systems** — it is a municipal sludge process.

**In the process, organic material in sludge is converted biologically to a variety of end products, including methane (CH₄) and carbon dioxide (CO₂), under anaerobic conditions.** It is **carried out in an airtight reactor with sludge introduced and removed on an intermittent basis**.

Two outcomes justify it. **The resulting sludge is well stabilised** — no longer putrescible, safer to handle and dispose of — and **total solids are reduced 45 to 50% by weight**. Recall from SEW-204 that **excess sludge treatment can be 40 to 60% of the total cost of effluent treatment**. Halving the solids halves the largest cost line in the works.

## Standard rate and high rate
**There are two basic types of sludge digestion systems: standard rate and high rate.**

**Standard rate.** **The reactor contents are unmixed and unheated. The detention time is 60 to 90 days.** Simple, tolerant, and enormous.

**High rate.** **The reactor is completely mixed and heated to 29 to 38 °C (85 to 100 °F), resulting in a typical detention time of 15 days or less.**

Mixing and heat buy a **four- to six-fold reduction in reactor volume**. That is the entire economic case for the high-rate digester, and it is why the methane balance in module 4 matters: the heat has to come from somewhere.

## The two-stage system and methane
**The most common configuration is the two-stage system.**

- **The first stage is heated and mixed** — this is where the biology happens.
- **The second stage reactor is not mixed or heated, and is allowed to stratify** to separate **concentrated digested sludge, supernatant liquor, and methane gas**. **Generally a scum layer develops on the surface of the liquor in domestic systems.**

Stage one digests; stage two separates. Splitting the duties lets each be optimised, and gives a quiet vessel in which gas can disengage.

**Methane produced is used to heat the digester, heat buildings, generate electricity, or drive mechanical equipment such as pumps and blowers.** In a well-run works the digester is not merely a cost centre — it is the plant’s power station, and it heats itself first.

## Safety: the gas that pays the bills can also kill
These hazards apply to sludge digesters and to the anaerobic effluent reactors in module 2.

- **Explosion.** Methane burns, and explodes when it is mixed with air. Keep air out of the gas system, and allow **no ignition sources** near it: no smoking, open flames, welding, or grinding. Use only equipment that is rated for the marked **hazardous area**.
- **Hydrogen sulphide (H₂S).** Anaerobic gas also carries this toxic gas, more of it where the effluent is high in sulphate. It **deadens your sense of smell**, so smell is no warning. Wear a personal gas detector.
- **Too little oxygen.** The gas pushes the air out of tanks, pits, and gas rooms. A canister respirator does not supply oxygen.
- **Confined-space entry.** Enter a reactor, digester, or gas holder only with a **permit**, isolation, **ventilation**, a **gas test before and during the entry**, a **standby person** outside, and a **rescue plan**. An emptied vessel is still dangerous, because the sludge left in it keeps giving off gas. **If someone collapses inside, do not go in after them.** Raise the alarm and call the rescue team. Only trained rescuers with breathing apparatus and rescue equipment go in.

SEW-101 m4 sets out the entry steps.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Systems: Anaerobic Sludge Digestion. The safety section is general industry safety practice, not taken from this source._`,

  'c-sew-303/m2': `## Where anaerobic treatment fits
Distinguish this from digestion. **The anaerobic treatment process involves decomposition of organics in effluent to methane and carbon dioxide in the absence of oxygen.** It treats the **wastewater itself**, not the sludge.

**Process kinetics and material balances are similar to aerobic systems, but there are certain basic differences that require consideration.**

**The anaerobic process may be the sole treatment, or it may be ahead of an aerobic treatment system, depending on treated water discharge requirements.** **Typical organic removals are 75 to 95%, depending on design and application** — excellent for a roughing stage, usually insufficient for direct discharge.

## The consequences of slow growth
Everything distinctive about anaerobic treatment traces to one fact: **conversion of organics to methane gas yields little energy.**

Little energy means **the rate of cell growth is slow and the quantity of organic growth is low**. From which: **the rate of treatment and the sludge solids yield are both considerably less than in the activated sludge process.**

**Advantages and disadvantages of the anaerobic treatment process, as compared to aerobic systems, relate directly to the slow growth rate of organisms.** Read them as two sides of one coin:

- **The disadvantage:** **slow growth rates mean that reactor detention times have to be relatively long for high efficiency.** Big vessels, long residence.
- **The advantage:** **slow growth also means that only a small portion of organic material is synthesised into new cells** — therefore **there is a minimal amount of sludge for disposal.**

And a third: instead of paying for air, you **produce a fuel**.

**A sufficient amount of nutrients must be present, just as in aerobic systems** — though the amount required is substantially lower, tracking the lower cell yield.

## The effluents it suits
**The anaerobic treatment process is used for treating effluents that have high organic content.** Among the industries: **meatpacking, breweries, alcohol production, pharmaceutical, various types of food processing, pulp and paper, and oilfield produced water.**

The strengths involved dwarf municipal sewage. **Influent BOD and COD in some effluents are very high, such as alcohol stillage with 40 g/L BOD and 120 g/L COD.** Raw brewery effluent, for comparison, typically carries 2 000–6 000 mg/L COD (EFF-202), and the worked example in m4 uses 3 000 mg/L.

What comes **out** of the anaerobic stage matters just as much. Nalco's Table 23.11 lists the BOD and COD **after anaerobic treatment** of various effluents — the reactor outlet, not the raw stream:

| Effluent | BOD after treatment (mg/L) | COD after treatment (mg/L) |
|---|---|---|
| Sugar | 50–500 | 250–1 500 |
| Dairy | 150–500 | 250–1 200 |
| Maize starch | — | 500–1 500 |
| Potato | 200–300 | 250–1 500 |
| Vegetable | 100 | 700 |
| Wine | 3 500 | — |
| Pulp | 350–900 | 1 400–8 000 |
| Fibre board | 2 500–5 500 | 8 800–14 900 |
| Paper mill | 100–200 | 280–300 |
| Landfill leachate | — | 500–4 000 |
| Brewery | — | 200–350 |
| Distillery | — | 320–400 |

Read it against a discharge limit: the DWS General Limit for COD is 75 mg/L, and every one of these outlets is above it. That is why an anaerobic reactor is so often followed by an aerobic stage — anaerobic takes out the bulk cheaply, aerobic polishes.

Now apply SEW-203’s aerobic arithmetic to a raw stream such as alcohol stillage at 40 000 mg/L BOD: the air demand and the sludge yield are both ruinous. Anaerobic treatment is not a curiosity for these streams — it is the only affordable answer.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Table 23.11)._`,

  'c-sew-303/m3': `## Acidification
Anaerobic degradation runs in three biological stages, performed by three different groups of organisms in sequence. Understanding where COD actually disappears explains every operating fault.

**Stage one — hydrolysis and acidification.** Complex organics are broken to simple **acids: acetic, propionic and butyric**.

The critical point: **in the acidification stage, there is minimal reduction of COD.** Should a large amount of hydrogen be formed, some COD reduction occurs, but **this seldom exceeds 10%**. The COD has been **rearranged, not removed**.

This is why a stalled digester **acidifies**. If acidification proceeds and the later stages do not keep up, acids accumulate, pH falls, and the acid-sensitive methanogens are inhibited — a self-reinforcing failure. Volatile acid and alkalinity monitoring in **LIMS** is the early warning.

## Acetogenesis
**Stage two.** **All acids higher than acetic acid are converted to acetic acid and hydrogen by acetogenic microorganisms.** For propionic acid:

\`C3H6O2 + 2H2O → C2H4O2 + CO2 + 3H2\`  (Eq. 23.18)

**In this reaction, COD reduction does occur, in the form of H₂.** The oxygen demand leaves the liquid as hydrogen gas.

## Methanogenesis
**Stage three.** **Acetic acid and hydrogen are converted to methane by methanogenic organisms — the methane formers.**

From acetic acid:
\`C2H4O2 → CO2 + CH4\`  (Eq. 23.19)
\`CH3COO- + H2O → CH4 + HCO3-\`  (Eq. 23.20)

From hydrogen:
\`HCO3- + 4H2 → CH4 + OH- + 2H2O\`  (Eq. 23.21)

Note Eq. 23.21 produces **hydroxide**. The hydrogen-consuming methanogens **generate alkalinity**, buffering the acids made in stage one. In a healthy reactor the three stages are in balance and the pH holds itself. Knock out the methanogens — by a temperature drop, a toxic slug, or an organic overload — and stage one runs on unchecked. **The acids that accumulate are the symptom; the methanogens are the patient.**

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Eqs. 23.18–23.21)._`,

  'c-sew-303/m4': `## The Monod relationship
**The kinetic relationship commonly employed for anaerobic degradation is the Monod relationship:**

\`ds/dt = Kmax × S × X ÷ (KS + S)\`  (Eq. 23.22)

where **ds/dt** is the **substrate (COD) utilisation rate** in mg/(L·d), **K_max** the **maximum specific substrate utilisation rate** in g COD/(g VSS·d), **S** the **effluent COD concentration** (mg/L), **X** the **biomass concentration** (mg/L), and **K_S** the **half saturation concentration** (mg/L).

Read the structure. When **S is much greater than K_S**, the fraction approaches 1 and the rate is set by **K_max** alone — the reactor is saturated with food and running flat out. When **S is comparable to or below K_S**, the fraction collapses and the rate falls sharply. **K_S is the concentration at which the rate is half its maximum**, and it decides how hard the reactor must work to reach a low effluent COD.

## Temperature coefficients
Now the coefficients, and the reason temperature dominates anaerobic design:

- **35 °C** — K_max 6.67 per day, K_S 164 mg/L
- **25 °C** — K_max 4.65 per day, K_S 930 mg/L
- **20 °C** — K_max 3.85 per day, K_S 2130 mg/L

Between 35 and 20 °C, **K_max falls by about 42%** — unremarkable. But **K_S rises thirteen-fold**, from 164 to 2130 mg/L. And because K_S sits in the denominator, the damage at **low effluent COD** is severe.

Test it. At an effluent **S = 200 mg/L**:
- at **35 °C**: \`6.67 × 200 ÷ (164 + 200) = 6.67 × 0.549 = 3.66\` (per unit biomass)
- at **20 °C**: \`3.85 × 200 ÷ (2130 + 200) = 3.85 × 0.0858 = 0.33\`

**The treatment rate falls by a factor of about eleven** for a 15 °C drop. Not 42% — **eleven times**. This is why the high-rate digester is **heated to 29–38 °C**, and why an unheated anaerobic reactor in a cold month is not slow but effectively stopped.

## Worked example: methane yield and self-heating
**One key yield figure:** **0.45 kg of COD or ultimate BOD_L removed in the process yields 0.16 m³ of methane at standard conditions (0 °C and one atmosphere).** That is approximately **0.36 m³ of methane per kg of COD removed**.

A brewery discharges **Q = 500 m³/d** at **COD = 3000 mg/L**, and the anaerobic reactor achieves **85% removal** (within the stated 75–95%). Use the **Effluent Tools** and **Converters** tools.

- COD removed: \`500 m³/d × 3.0 kg/m³ × 0.85 = 1275 kg COD/d\`
- Methane: \`1275 × 0.36 = 459 m³ CH4 per day\`

**Sanity-check:** cross-check against the source ratio directly — \`1275 ÷ 0.45 × 0.16 = 453 m³/d\`. The two agree within rounding. ✓

**The self-heating question.** **Low BOD and COD effluents may not produce enough gas to heat the reactor. Conversely, high-strength wastes produce excess gas that is used as a source of energy such as heat and electricity.** At 3000 mg/L COD this brewery generates a substantial gas stream and will comfortably heat its own reactor to the 29–38 °C the Monod coefficients demand. Halve the COD to 1500 mg/L and the gas halves — while the heat loss through the reactor wall does not. **There is a strength below which anaerobic treatment cannot pay for its own warmth**, and below that line it slides down the K_S curve into the eleven-fold penalty above.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Anaerobic Treatment (Eq. 23.22, Table 23.12, methane yield)._`,

  'c-sew-303/m5': `## Decoupling biology from settling
**Use of MBR has expanded considerably, from a few systems in the 1980s to several thousand in 2005.** In these systems, **ultrafiltration (UF) or microfiltration (MF) membranes replace sedimentation basins for separation of biomass from water.**

**The membrane can be installed in the bioreactor tank** — submerged — **or in an external tank**, where biomass is continuously separated from water. **These microporous membranes have a pore size range between 0.04 and 0.4 µm and allow for almost complete particle separation from mixed liquor.** **Since solids–liquid separation is performed by a membrane, lower effluent TSS can be achieved compared to a conventional settling basin.**

But the headline benefit is not cleaner effluent. **More importantly, MBR decouples the biological process from the process of settling biomass.**

Consider what that undoes. Everything limiting in SEW-203 — the SVI, the bulking, the pin floc, the straggler floc, the sludge blanket — exists because the **clarifier** must settle what the **aeration basin** grows. Remove the clarifier and the biology is freed. **This allows operation of the biological process at conditions that would be untenable in a conventional system, including high MLSS of 8 to 15 g/L, long SRT, and low hydraulic retention time.** **In conventional systems, such conditions could lead to sludge bulking and poor settleability.**

## The operating envelope
The stated benefits of MBR:
- **MLSS can be increased to 8 to 15 g/L**, versus **1.5 to 8 g/L for conventional systems**;
- **higher MLSS can reduce HRT** — more biomass per litre means less litre needed;
- **lower sludge production**;
- **lower effluent TSS**;
- **lower effluent BOD**;
- **up to 50% footprint reduction**; and
- **higher SRT can produce good nitrification**.

That last point closes a loop from SEW-302. Nitrification fails **below five days SRT** because autotrophs wash out, and it **fails below 10 °C** — **except where MLSS is very high, such as in membrane bioreactor processes running around 10 g/L**. The MBR carries enough retained autotroph mass to nitrify through conditions that would defeat a conventional plant. The membrane is, indirectly, a cold-weather nitrification strategy.

## Flux, fouling and cleaning
Nothing is free, and the MBR pays in **fouling** — particle build-up on the membrane surface.

**The main operating variables used to maintain flow across the membrane surface (flux) are the aeration rate and suction pressure**, the latter being **the driving force that controls the amount of water transported across the membranes, and directly related to flux**. In an **external MBR**, **cross-flow velocity is the main operating variable that controls flux**.

**To further maintain flux, both systems depend on intermittent operation.** **During the off cycle, the membrane surface continues to be scoured by water and air, and solid debris is loosened and removed.** In **hollow fibre** systems, **a periodic back pulse of permeate** helps remove accumulated solids. When that is not enough, **membranes can be taken out of service and cleaned chemically with sodium hypochlorite, caustic, or organic acids**.

**Membranes are constructed of polymeric or ceramic materials**, but **the vast majority are polymeric — polyvinylidene difluoride, polyethylene, and chlorinated polyethylene**. **Membrane geometry is usually either hollow fibre or flat sheet.**

The operator’s summary: an MBR trades a **settling problem** you cannot control for a **fouling problem** you can — with aeration, suction, back pulse and a cleaning schedule. That is usually a good trade, and it is the reason the clarifier is disappearing from new plants.

_Source: The Nalco Water Handbook, 3rd ed., Ch.23 — Membrane Bioreactors (MBR process, fouling, membrane materials)._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 4 — INDUSTRIAL EFFLUENT
     ════════════════════════════════════════════════════════════════ */

  /* ───── EFF-101 — Effluent Characterisation & Standards ───── */

  'c-eff-101/m1': `## The minimum panel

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

## Composite vs grab

- _COD, BOD, TSS, N, P_ — composite (24 h, flow-paced) is honest. Grab samples lie about variable inflow.
- _pH, residual Cl, DO, sulfide_ — grab only (composites change over time)
- _FOG_ — grab from a well-mixed point, straight into a glass bottle (skimming the surface reads too high, and fat sticks to composite tubing)

## Loading vs concentration

Concentration tells you what comes out of the tap. _Load_ (kg/day) tells you what the receiving system has to handle. Concentration × volume = load.

A 10 m³/d tannery effluent at 20 000 mg/L COD imposes the same daily load (200 kg) as a 1 000 m³/d brewery at 200 mg/L. The treatment economics are wildly different.

## What to ask the production floor

A dataset is necessary but not sufficient — also ask:
- What product / batch produces the worst load?
- Is there a campaign / shutdown washdown that spikes flow + COD?
- Is rinse water re-used or once-through?
- Are there any specific spent baths being dumped to drain (chrome, cyanide, paint)?
- Are pH-neutralisation chemicals already on-site?

The answers usually halve the eventual capital cost.

_Source: APHA Standard Methods; DWS WUL guidance._`,

  'c-eff-101/m2': `## Three regulatory routes

Industrial effluent has three possible legal destinations, each with its own limits:

### To municipal sewer (trade-effluent permit)

City by-laws typically allow:

- pH 6–10
- COD ≤ 5 000 mg/L
- TDS ≤ 3 000 mg/L
- Specific limits on metals (Cu 5, Zn 5, Cr 3, Ni 5, Cd 0.5, Pb 5 mg/L typical)
- FOG ≤ 200 mg/L
- Sulfide ≤ 50 mg/L
- T ≤ 40 °C

The works will polish what you discharge. But you pay tariff on COD load.

### To surface water (General Authorisation)

- pH 5.5–9.5
- COD ≤ 75 mg/L
- Suspended solids ≤ 25 mg/L
- NH₃ ≤ 6 mg/L
- Faecal coliforms ≤ 1 000 per 100 mL

The special limits are the tightest — for example COD ≤ 30 mg/L, ammonia ≤ 2 mg/L (as N), and zero faecal coliforms.

### Special standard / Water Use Licence

Site-specific. Tighter than GA. Issued where the receiving river is already stressed.

## Picking your route

Most industrial sites discharge to sewer because sewer limits are 50–100× more lenient than surface-water limits. The trade-effluent tariff is then the operating cost driver — typically R 5–15 per kg COD loaded. A 50 t/month COD reduction saves R 250 000–750 000 a month, which is R 3 million–R 9 million a year.

## Cumulative effects

Increasingly, regulators look at receiving water _quality_ not just permit compliance. A river already at its assimilative capacity may force a permit holder to reduce load even if they're complying with the original permit. Don't assume "we've always discharged this much" — load limits change.

_Source: National Water Act 1998; DWS GA notice 665 of 2013, amendments 2024; municipal trade-effluent by-laws (Joburg, Tshwane, eThekwini)._`,

  'c-eff-101/m3': `## A decision matrix

**First, before anything else:** check for cyanide, sulphide and chrome(VI) (question 5). Keep those streams separate and treat them first. Cyanide or sulphide that meets acid releases a gas that can kill.

Then walk through these questions in sequence:

### 1. Is BOD/COD ratio > 0.5?
- **Yes** → Biological treatment is viable. Aerobic for moderate strength, anaerobic for COD above about 2 000–3 000 mg/L.
- **No** → Recalcitrant organics. Need physical/chemical pre-treatment (DAF, oxidation) before biology, or skip biology entirely.

### 2. Are heavy metals > sewer limits?
- **Yes** → Chemical precipitation first. pH-adjust + lime/caustic to precipitate hydroxides; sulfide polish for ppb residuals. (See EFF-301)
- **No** → Skip the metals stage.

### 3. Is FOG > 200 mg/L?
- **Yes** → Pre-treat. Gravity grease trap (cheap, low-rate), DAF (better, more expensive), or biological FOG digestion (industrial-only).
- **No** → Skip.

### 4. Is pH within 6–10?
- **Yes** → No neutralisation needed.
- **No** → Two-stage neutraliser with auto-pH control. Acid + base feeds, residence time, pH probes.

### 5. Are sulfides / cyanide / chrome(VI) present?
- **Yes** → Specialised pre-treatment. Sulfide → oxidation; CN → alkaline chlorination, never acid; Cr(VI) → reduction with sulfite or bisulfite.

### 6. After all the pre-treatment, can biology handle the residual?
- **Yes** → Activated sludge / anaerobic digester / SBR / MBR
- **No** → Add tertiary polishing: GAC, ozone, RO

## A sample treatment train

Brewery effluent (3 000 mg/L COD, BOD/COD 0.7, pH 5.2, low metals):

1. Equalisation 12 h
2. pH neutralisation to 7.0
3. Anaerobic UASB (80 % COD removal → 600 mg/L COD)
4. Aerobic SBR (80 % polish → 120 mg/L COD)
5. Optional sand filter for TSS
6. Discharge to sewer (120 mg/L is far inside the 5 000 mg/L sewer limit; it would not meet the 75 mg/L limit for discharge to a river)

## Hadron tools that help

- BOD/COD/TSS removal calculator → measure your removal efficiency
- Effluent F:M / SRT / Jar Test → optimise biology
- Acid/Alkali → size the neutraliser
- Coagulants Calc → dose any chemical addition

_Source: Metcalf & Eddy Industrial Wastewater chapters; Hadron Effluent Tools._`,

  /* ───── EFF-201 — Paint Detackification ───── */

  'c-eff-201/m1': `## Why paint booth water is a problem
Overspray — paint that misses the part — can be **20–70 % of all the paint sprayed**. Exhaust fans pull the paint-laden air through a curtain of water (a side-draft booth) or down through a flooded floor (a downdraft booth), and the water scrubs the paint out and carries it to a sump or pit.

Water on its own does not detackify paint. Untreated, the paint:

- Sticks to the sump, the under-booth and the drains — and has to be shovelled out
- Clogs recirculation lines and pumps, so the booth's air balance is lost
- Feeds bacteria (paint is a good growth medium), which cause odour
- Causes foaming that can cut off the airflow through the booth

A **detackifier** takes the tack out of the paint so the particles come together and can be separated from the water. The water is then recycled and the paint sludge sent for disposal.

## Paint chemistries
Different paint types behave differently in the sump:

### Solvent-borne
Resin dissolved in organic solvent. Overspray droplets keep their tack until the solvent evaporates. The hardest on booth water, and run at higher pH and alkalinity (below).

### Water-borne
Resin dispersed in water (latex, acrylic emulsion). Overspray droplets disperse in the sump. Easier to detackify, but can re-disperse if the pH drifts.

### 2K (two-component)
Polyurethane, epoxy. They cure whether or not they are in water, so detackification has to bind the solids before they cure onto surfaces.

### Clear coats and lacquers
Paints with pigments and fillers give the detackifier something to work on. **Clear lacquers have no solids**, so they are the hardest to detackify, and clay or talc treatments do not work on them.

## How much paint reaches the water
Work it out from your own line rather than a rule of thumb:

  paint solids to the water (kg/d) = paint used (kg/d) × solids fraction × overspray fraction

The paint used and its solids content come from the paint shop; the overspray fraction (20–70 %) depends on the spray method and the parts.

## Booth water targets
Test the booth water at least weekly:

| Test | Water-borne paint | Solvent-borne paint |
|---|---|---|
| pH | 7.5–8.5 | 8.0–9.5 |
| Total alkalinity (mg/L) | 200–350 | 250–500 (downdraft); 1 000–2 500 (side-draft) |
| Total hardness (mg/L) | above 50 | 50–150 |

- **Conductivity** — ideally below 8 000 µS/cm. Booths can run above 40 000 µS/cm, but corrosion increases; blow down to bring it back
- **Bacteria** — dip slides weekly; keep counts below 10³–10⁴
- **Paint capture** — aim to capture 90–95 % of the paint solids
- **Sludge** — wet float skimmed straight from the pit is only about 5–8 % solids. After a consolidation unit (Palin or Hydropac) it should be over 20 %, and off a filter unit over 40 %
- **Sludge depth in the pit**, and how sticky the booth floor feels — simple checks that something is drifting

_Source: Paint Detack Treatment Guide (Dober) — overspray, booth types, testing and sludge removal; Nalco Water Handbook Ch 22._`,

  'c-eff-201/m2': `## How detackification works

Two coupled chemical actions:

### Stage 1: Cationic detackifier — kill the tack
Cationic polymer (poly-DADMAC, polyamine, or melamine resin) bonds to the paint resin's anionic surface, neutralising charge and "killing" the surface tack. The droplet stops being sticky.

### Stage 2: Anionic flocculant — form sludge
Anionic polyacrylamide (high MW) bridges multiple detackified particles into large floc. The floc:
- Floats (most water-borne paints) → skimmed off as a sludge mat
- Settles (solvent-borne, dense pigments) → bottom-pumped from sludge cone

Together: tack killed, floc formed, sludge separable.

## Programme types

### Melamine-formaldehyde based
Classical, ~80 % of installations. Cationic primary at 50–250 mg/L. Effective on most paint chemistries; some odour.

### Bentonite + polymer
Clay-based. Bentonite adsorbs solvent; polymer bridges. Used in older systems. Higher sludge volume, lower cost per kg paint.

### All-organic (polymer-only)
Modern systems. Cationic + anionic polymer dose. No bentonite, lower sludge volume, easier disposal.

### Sequential mix
Mixed metering of cationic + anionic into the booth recirc. Two pumps, two storage tanks, dose ratio set by jar test.

## Dose ranges

Typical operating dose:
- Cationic primary: 50–250 mg/L (1–5 L per 1 000 L booth water at 5 % strength stock)
- Anionic floc: 1–5 mg/L (0.1–0.5 L per 1 000 L at 1 % stock)

Always run a fresh jar test for new paint chemistry. Use a 3-jar dose ladder cation × 3-jar dose ladder anion = 9 combinations. Pick the one with cleanest float, no re-dispersion.

_Source: Hadron Paint Detack Treatment Guide, Sections 3–4; AWMA coatings conference papers._`,

  'c-eff-201/m3': `## The four-test daily round

Take these readings every shift:

### 1. pH
Target 7.5–8.5 (most programmes). Drift up = caustic accumulation from caustic-substrate cleaners; drift down = paint resin oxidation, septic.

### 2. Conductivity
Trends matter more than absolute. Steady-state ≈ 1 500–3 500 µS/cm. Sharp rise = chemical overdose or losing make-up control.

### 3. Residual cationic detackifier
Use a cationic-charge titration (Mütek-style streaming-current detector or simple charge-demand titration). Negative = under-dosed, paint will redisperse. > 0 = adequate dose.

### 4. Sludge depth + booth-floor inspection
- Sludge depth in pit: log mm. Skim or pump when > target (200–500 mm depending on pit design).
- Booth floor: with gloves on, press a finger on the grating. The paint should feel firm, not sticky or gummy.

## Settled sludge

Periodic 30-minute settlement test (1 L Imhoff cone or equivalent):
- Healthy: 200–400 mL/L floats; clear water below
- Re-dispersing (cation under-dosed, or so far over-dosed that the charge reverses): cloudy water + slow float. A charge titration tells you which
- Sticky carry-over (over-dosed cation): floats + bottom layer + grease ring

## Make-up control

Booth water evaporates and is dragged out as sludge. Make-up is added to maintain level. The make-up rate sets your overall chemistry concentration:

- Add too much = dilute programme, paint re-disperses
- Add too little = chemicals concentrate, foam forms, sludge over-condenses

Most plants run a level-trigger auto-make-up with periodic blowdown to control TDS.

## Sludge skim / bottom-pump

Every 4–8 h: skim float to dewatering pit. Every shift: log volume removed. Wet float straight from the pit is about 5–8 % DS. A consolidation unit (Palin or Hydropac) should bring it to over 20 %, a belt press to 30–40 %, and a filter unit to over 40 %. If your unit falls below its figure, check the flocculant dose and the air.

_Source: Hadron Paint Detack Treatment Guide, Section 5._`,

  'c-eff-201/m4': `## Sticky booth floor

Symptom: paint solids smear, gummy patches on grating.
Cause: under-dosed cationic detackifier. The droplets aren't being killed before settling.
Fix:
1. Run a cationic-charge titration. Negative reading confirms under-dose.
2. Increase cation dose 25 % at a time, retest after 4 h
3. If problem persists, jar-test against fresh paint chemistry — formulation may have changed at the spray supplier.

## Re-dispersed sludge

Symptom: floc breaks apart, water turns cloudy, no clean float.
Cause: over-dosed cation re-stabilises as positive zeta-potential. Or chemistry ageing.
Fix:
1. Dilute booth water 10–20 %
2. Reduce cation dose
3. Increase anion (often the answer is more bridging, not less cation)

## Foam / surface scum

Symptom: foam on surface, doesn't settle.
Cause: surfactants from substrate cleaners; or air entrainment from over-aerated recirc; or specific paint additive.
Fix:
1. Add a silicone-free defoamer (50–200 mg/L). Silicone causes craters in the paint finish, so clear any new product with the paint shop
2. Reduce surfactant inflow (substrate clean before paint, not during)
3. If from paint, switch to lower-foaming detack chemistry

## Septic odour / black sludge

Symptom: "rotten egg" or rancid smell, ORP negative.
Cause: anaerobic bacteria in pit, sulfide formation. Common after weekend shutdowns.
Safety: the smell is hydrogen sulphide, a toxic gas that deadens your sense of smell, and stirring the sludge releases more of it. Ventilate, use a gas detector, and treat the pit as a confined space (see SEW-101 m4).
Fix:
1. Shock biocide (glutaraldehyde or DBNPA) at 50–100 mg/L
2. Increase recirculation flow / aeration, but only once the area is ventilated, gas-tested and clear of people, because stirring releases H₂S
3. Reduce sludge residence time in pit

## Sludge that won't dewater

Symptom: belt-press cake too soft, won't release from belt; centrifuge spinning sludge instead of compacting.
Cause: programme imbalance — too much polymer, too little floc strength.
Fix:
1. Reduce polymer dose to dewatering aid
2. Switch to a more ionic-strength polymer (anionic for water-borne, cationic for solvent)
3. Pre-condition sludge with FeCl₃ or alum before press

_Source: Hadron Paint Detack Treatment Guide, Section 6; site case-studies._`,

  /* ───── EFF-202 — Food & Beverage Effluent ───── */

  'c-eff-202/m1': `## Brewery (lager / craft / micro)

The cleanest of the F&B effluents in some ways — high carbohydrate, no surfactants beyond CIP. But _huge_ batch peaks (yeast pull, tank wash, line CIP).

- COD: typically 2–6 kg per m³ of effluent (2 000–6 000 mg/L), with peaks to about 8 kg/m³. A modern brewery discharges roughly 3–6 hL of effluent for each hL of beer; older plants discharge 10 hL or more
- BOD: 1.5–5 kg per m³ of effluent
- BOD/COD ratio: 0.6–0.7 (highly biodegradable)
- pH: 4–11 swings hour by hour (CIP cycles)
- TSS: 100–500 mg/L
- N + P: usually adequate ratio for biology

A 100 hL/day micro-brewery discharges about 40 m³/day of effluent that carries 80–240 kg COD/day (up to about 320 at peaks) — the load of a town of about 700 to 2 000 people, at 120 g COD per person a day.

## Dairy

Milk + whey are nutrient-rich, biodegradable, high FOG.

- COD: 1–5 kg per m³ milk processed
- FOG: typically 60–200 mg/L, higher where butter or cheese is made (a source of foaming and blocked lines)
- Lactose-rich → easy biology, but rapid souring if equalised too long
- pH 4–11 swings (alkaline CIP, acid CIP)
- Casein precipitates at pH 4.6 — pre-treat upstream of biology

## Abattoir

The dirtiest. Blood, manure, paunch contents, fat.

- COD: 5–15 kg/m³ effluent
- FOG: 500–2 000 mg/L
- High N (urea, blood proteins → NH₃ in days)
- Suspended solids high
- Strong odour, septic in hours

Screening, fat removal (often DAF) and balancing are normally needed before biological treatment.

## Soft drinks / sugar / confectionery

High BOD from sugar, low N (sugar carries no nitrogen). Need supplemental nitrogen for biological treatment (urea or NH₃ dose).

## Seasonal swings

Most F&B plants run campaign-style — wine in Feb–May, citrus in May–Aug, sugar in Apr–Dec. Designed for peak season; in off-season may need partial-throughput or recycle-loop operation.

_Source: Examples of Food Processing Wastewater Treatment, Part 3, Ch 2, 3 and 5; Brewers Association, Water and Wastewater Treatment/Volume Reduction Manual._`,

  'c-eff-202/m2': `## The four pre-treatment stages

Before any biology, F&B effluent needs:

### 1. Screening
1 mm screen at minimum. Removes hops, paunch, packaging fragments, hair, bones.

### 2. Equalisation tank

The single most important tank in F&B. Without it:
- Biology is shocked by hourly load swings
- pH chemistry can't keep up with CIP cycles
- Pumping system can't size

Sizing: 6–24 h of average flow, enough to even out the daily peaks. Mixing essential (avoid sour pockets). Cover for odour control.

### 3. pH neutralisation

Auto-pH dosing system: HCl (or H₂SO₄) for alkaline, NaOH (or Ca(OH)₂) for acidic. Two-stage with intermediate measurement. pH probe with ATC and weekly calibration.

### 4. FOG removal

Three options:

- **Static skimmers / API separators** — gravity. Cheap. Removes 60–80 % FOG. Slow (HRT 4–8 h).
- **Dissolved-air flotation (DAF)** — microbubbles float emulsified FOG. 90–95 % removal at 5–10 m/h. (See EFF-203.)
- **Induced gas flotation (IGF)** — like DAF but uses inducers, simpler, lower removal.

## When pre-treatment is enough

Sometimes a high-rate aerobic system can handle the residual in one tank, without a separate clarifier. SBR (sequencing batch reactor) is popular — 4 cycles/d × fill / aerate / settle / decant.

For COD > 3 000 mg/L, anaerobic before aerobic almost always pays.

_Source: Hadron F&B Effluent Guide, Sections 2–3._`,

  'c-eff-202/m3': `## Why anaerobic

For COD > 2 000 mg/L:
- Anaerobic produces biogas → energy recovery
- 80–90 % COD removal at modest energy input
- Sludge yield 5–10× lower than aerobic
- Footprint smaller than equivalent aerobic

Below 2 000 mg/L COD, anaerobic struggles — slow kinetics, aerobic wins.

## UASB — upflow anaerobic sludge blanket

The dominant technology for F&B effluents:
- Sludge granules form naturally — pellet of methanogens with high specific activity
- Effluent enters bottom, rises through granular bed, biogas separated at top
- HRT 4–8 h (way faster than CSTR digester)
- Removal: 80–90 % COD
- Granule formation 3–6 months on ramp-up

Operating temperature 30–35 °C (mesophilic). Ramp up slowly — over-feeding kills granules.

**Safety:** the gas from these reactors burns and explodes when it is mixed with air, and it carries toxic hydrogen sulphide. Allow no ignition sources, wear a gas detector, and treat reactors and pits as confined spaces. SEW-303 m1 and SEW-101 m4 set out the rules.

## EGSB — expanded granular sludge blanket

The next-generation UASB:
- Higher upflow velocity (4–10 m/h vs 1–2 m/h UASB)
- Better mass transfer
- Smaller footprint at same load
- More forgiving to load swings

Used at brewery / sugar / paper mill scales.

## Biogas yield and use

Yield: at most about 0.4 m³ CH₄ / kg COD removed at 35 °C; real plants get less. A brewery with 1 000 kg COD/d removed → up to 400 m³ CH₄/d → ~ 4 000 kWh thermal value → 1 500 kWh electrical via CHP.

Most plants flare excess; modern plants run a CHP (combined heat-and-power) and offset 30–60 % of plant energy.

## Trouble-shooting

- VFA accumulation → reduce feed rate, raise alkalinity
- Granule washout → check upflow velocity, gas-solid separator design
- Sour effluent (pH dropping below 6.5) → emergency lime feed, halve feed rate

_Source: Hadron F&B Effluent Guide, Section 4; Lettinga & Hulshoff Pol — UASB design papers; Brewers Association BMP._`,

  'c-eff-202/m4': `## Why aerobic polishing after anaerobic

UASB effluent at 80 % COD removal still carries 400–800 mg/L COD. Aerobic stage cuts this to < 75 mg/L (GA discharge) or < 30 mg/L (special standard).

## SBR (Sequencing Batch Reactor)

A single tank running cycles:
1. Fill (15 min – 2 h)
2. Aerate (4–6 h)
3. Settle (1 h)
4. Decant (30 min)
5. Idle / waste sludge

Whole cycle 6–8 h, so 3–4 cycles per day. Operationally simpler than continuous AS — no clarifier, no RAS pumps. But control system is more complex (timers, level sensors, auto-decant).

## Continuous AS

Standard activated-sludge if flow / load is constant. SRT 8–15 d, MLSS 3 000–4 500 mg/L.

## SRT control for nitrification

F&B effluent is high in N (especially abattoir). To nitrify reliably:
- SRT > 12 d (winter)
- DO > 2 mg/L
- Alkalinity supplementation if low

Without nitrification, effluent NH₃ remains high — fails GA limit of 6 mg/L.

## Final discharge polish

After AS:
- TSS clarifier (if not in SBR)
- Sand filter (residual TSS, BOD)
- Optional UV (microbiological compliance)

For large dairy / brewery, MBR (membrane bioreactor) replaces clarifier + sand filter — gives constant 0.1 NTU, 5 mg/L TSS effluent.

_Source: Hadron F&B Effluent Guide, Section 5; Metcalf & Eddy industrial wastewater chapters._`,

  /* ───── EFF-203 — Dissolved Air Flotation ───── */

  'c-eff-203/m1': `## How DAF works in 30 seconds

1. A side-stream of treated effluent (recycle, typically 5–20 % of feed flow) is pumped through a saturator vessel held at 4–6 bar pressure with compressed air.
2. At 5 bar gauge (6 bar absolute), water can hold about 6 times as much air as at atmospheric pressure.
3. The pressurised, air-saturated recycle is mixed with incoming effluent + chemicals, then released into the DAF tank at 1 bar.
4. The instant pressure drop releases dissolved air as microbubbles of about 20–100 µm.
5. Microbubbles attach to floc + FOG droplets, dramatically reducing apparent density.
6. Particle-bubble agglomerate floats to the surface as a sludge mat.
7. Surface skimmer mechanically removes the float; clarified effluent leaves through a submerged outlet.

## Henry's Law

The amount of air dissolved is proportional to pressure:

  Cs(P) = K × P

where K is the Henry constant for air in water. At 5 bar gauge (6 bar absolute), 6× as much air dissolves as at atmospheric.

## Bubble size and capture

Bubbles of about 20–100 µm give:
- Slow rise (Stokes), allowing contact time with particles
- Adequate buoyancy when attached
- High surface-area-to-volume → good attachment kinetics

Large bubbles rise fast and break the floc. Very small bubbles rise slowly, so the tank must be bigger.

## Particle-bubble agglomeration

Three mechanisms:
1. **Adhesion** — bubbles stick to oily or hydrophobic floc (FOG, bacteria)
2. **Entrapment** — bubbles are caught inside the floc structure
3. **Incorporation** — bubbles are built into floc that is still forming

DAF works best with all three — flocculate first, then float.

_Source: Tetteh, E.K. (2018) Optimisation of dissolved air flotation (DAF) for separating industrial mineral oil from water, MEng dissertation, Durban University of Technology, Ch 2; WRC Handbook Ch B2; Bratby, Coagulation & Flocculation in Water and Wastewater Treatment, Ch 7._`,

  'c-eff-203/m2': `## Hydraulic loading

Surface loading rate (SOR or hydraulic load):

  SOR = (Q + Q_recycle) / A

Typical: 5–15 m/h. Low end for fragile floc (algae); high end for industrial sludge thickening.

Compared with sedimentation (1–3 m/h) DAF is 3–5× more compact.

## Solids loading

  Solids load = mass solids in feed / area of DAF surface

Typical 5–12 kg/m²·h for clarification, 2–6 kg/m²·h for sludge thickening.

## Air-to-solids ratio (A:S)

The single most important sizing number:

  A:S = 1.3 × sₐ × (f × P − 1) × R / (Q × X)

where sₐ = solubility of air in water (about 18.7 mL/L at 20 °C), f = saturator efficiency (about 0.5 for an unpacked saturator, 0.7–0.9 for a packed one), P = absolute saturator pressure (atm), R = recycle flow, Q = feed flow, X = feed solids (mg/L), and 1.3 is the mass of 1 mL of air in mg. The term (f × P − 1) is the air that comes out of solution when the pressure drops back to 1 atm.

Typical:
- Clarification: A:S = 0.005–0.015
- Sludge thickening: A:S = 0.02–0.06
- Difficult sludges (FOG-laden, viscous): up to 0.10

Below the minimum A:S, particles don't all attach a bubble; you get short-circuit failures.

## Recycle ratio

Recycle ratio R = Q_recycle / Q_feed. Typically 5–20 % (WRC: about 10 %). Higher recycle = more air available + a thinner feed, but it also loads the tank with more water.

## Saturator pressure

5–6 bar typical. Higher pressure dissolves more air but burns more energy. Saturator "f" factor — how completely the saturator equilibrates pressure-air-water — depends on internals (random packing, structured packing, baffles); good design gets 80 %.

_Source: Hadron DAF Manual, Section 2; Edzwald — _Dissolved Air Flotation in Water and Wastewater Treatment_, IWA Publishing._`,

  'c-eff-203/m3': `## Daily routine

The DAF operator's morning round:

1. **Saturator pressure** — should sit at design (typically 5–6 bar). Drop = compressor or relief-valve issue.
2. **Saturator level** — sight glass; should be 50–70 % full. Too high = water carries-over to outlet; too low = air carries-through, no microbubbles.
3. **Recycle pump pressure** — confirms recycle flow. Check magflow if available.
4. **Float quality** — looks like a coffee-foam mat; thick, stable, easily skimmable. Watery / non-cohesive = under-dosed coagulant.
5. **Effluent turbidity** — should be < 30 NTU after DAF on chemical-treated effluent. Higher = breakthrough or air loss.
6. **Skimmer speed** — too fast tears up the float; too slow lets it drown. Adjust to remove most of the float without breaking it.
7. **Sludge pit level** — make sure float is being collected and not just being skimmed onto an overflowing trough.

## Float dryness

Good DAF sludge is 2–4 % dry solids. With polymer + favourable chemistry, can reach 5–6 %. Wet float (< 1 % DS) is symptomatic of skimmer too aggressive or air-bubble release insufficient.

## Polymer dose

Most DAF chemistry runs a 2-stage programme:
- Cationic / inorganic primary coagulant (alum, ferric, PAC) at 30–100 mg/L
- Anionic polymer at 0.2–1 mg/L for floc bridging

Inject the primary 1–2 min upstream of the DAF (give time for charge neutralisation); polymer 10–30 sec upstream (immediate before float).

## Compressor / saturator condition

Quarterly: isolate, depressurise, drain and lock out the saturator (it is a pressure vessel), then open the inspection cap and look for biofouling on the packing. Annual: relief-valve test, compressor air-receiver drain, pressure-gauge calibration. Air leaks anywhere in the saturator/release path destroy A:S; find and seal them.

_Source: Hadron DAF Manual, Section 3._`,

  'c-eff-203/m4': `## Sinking sludge / loss of float

Symptom: sludge mat fragments and falls to bottom; effluent gets cloudy.
Causes:
1. A:S ratio too low — increase recycle pressure or recycle rate
2. Saturator running low / no air — refill, check air supply
3. Polymer dose wrong (too low or too high) — re-jar test
4. Inflow surge breaks mat — install / improve flow distributor

## No float at all

Symptom: water comes through cloudy, no skimmable layer.
Causes:
1. Saturator empty (bypassed) — check air feed, level switches
2. Coagulant dose stopped — pump failure, empty tank
3. pH outside coagulant window — auto-pH dosing failed

## Float break-up (over-treated)

Symptom: mat starts to break apart in random patches.
Causes:
1. Polymer overdose — re-stabilises particles
2. Skimmer running too fast — reduce
3. Excess turbulence at outlet — baffle the outlet weir

## Excessive scum carry-over

Symptom: clarified effluent has surface debris.
Causes:
1. Skimmer too slow or running blind — adjust
2. Float ring around outlet weir — install scum baffle / oil-skimmer
3. Sludge trough overflowing back into clarified zone

## Pump cavitation in recycle

Symptom: noisy recycle pump, dropping pressure.
Causes:
1. NPSH starved (level too low in the clear-water tank the pump draws from, or a blocked suction strainer) — restore the level, clean the strainer
2. Air entrainment in pump suction — re-pipe with proper flooded suction

## Maintaining performance

A well-run DAF should hold its operating envelope for years with minimal intervention. The key is daily monitoring and quick response to drift; once any of these fault patterns has run for hours, recovery is slow.

_Source: Hadron DAF Manual, Section 4; Edzwald — DAF for Water Treatment._`,

  /* ───── EFF-301 — Heavy Metals & pH Neutralisation ───── */

  'c-eff-301/m1': `## The principle

Most heavy metals form insoluble hydroxides. Add OH⁻ (lime / caustic / soda ash), pH rises, hydroxide precipitates. Filter / clarify / dewater. Dispose of metal-bearing sludge.

  M²⁺ + 2 OH⁻ → M(OH)₂↓

Each metal has its own minimum solubility pH, set by its Ksp. Above _and below_ that pH the hydroxide redissolves.

## Solubility-vs-pH curves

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

## Cr(VI) — special case

Hexavalent chromium (CrO₄²⁻, Cr₂O₇²⁻) is _soluble_ at any pH and acutely toxic. Two-step:

1. Reduce to Cr(III) at pH 2–3 with sulfite (NaHSO₃, SO₂) or ferrous sulfate (FeSO₄):
   - Cr(VI) + 3 Fe(II) → Cr(III) + 3 Fe(III)
2. Raise pH to 8.5 to precipitate Cr(OH)₃

Safety: sulfite or bisulfite at low pH gives off sulphur dioxide, a toxic gas. Use a closed or extracted tank, ventilate, and keep the sulfite dose under ORP control.

## Other special cases

- **Mercury (Hg)** — hydroxide poor; use sulfide (Na₂S, NaHS, TMT-15)
- **Arsenic** — requires pre-oxidation As(III) → As(V); precipitate with FeCl₃ at pH 6–7
- **Cyanide (CN⁻)** — destroy it by two-stage alkaline chlorination before any other treatment (see the next section)

## Cyanide — destroy it first

**Never let cyanide-bearing waste mix with acid.** Cyanide turns into hydrogen cyanide gas, which can kill within minutes, and the lower the pH, the more of it forms. At pH 10 about 14 % of the cyanide is already hydrogen cyanide, and at pH 9 about 60 %. Keep cyanide waste at pH 10.5 or higher at all times. Keep cyanide streams separate from acid and chromium streams, and destroy the cyanide before the waste goes anywhere else.

1. **Stage 1** — hold the pH at 10.5 or higher (about 11 is usual) and add hypochlorite to convert cyanide to cyanate. If the pH falls under 10, toxic cyanogen chloride gas forms
2. **Stage 2** — only when stage 1 has held its ORP endpoint for the full retention time and a test shows no free cyanide, lower the pH to 8–8.5 and add more hypochlorite to convert the cyanate to carbon dioxide and nitrogen. Cyanide still in the tank would turn into hydrogen cyanide gas as the pH falls
3. Only then send the stream to metals precipitation

Control both stages with pH and ORP probes, and fit a hydrogen cyanide gas detector where cyanide solutions are handled.

## Sludge implications

Hydroxide sludge is voluminous (1.5–2 % DS at clarifier underflow). Volume can be 5–10 % of treated effluent. Dewatering to 30 % cake essential before disposal.

_Source: USEPA — Removal of Heavy Metals from Water; Crites & Tchobanoglous Ch 12._`,

  'c-eff-301/m2': `**Warning: cyanide.** Never send cyanide-bearing waste to this neutraliser. Stage 1 runs at pH 2–3, and acid releases hydrogen cyanide gas from cyanide. Segregate cyanide streams and destroy the cyanide first (see m1).

## Why two stages

Single-stage neutralisation at pH 9.5 fights against itself: at pH 9.5, Cr(VI) is still soluble, and any acid surge can drive metals back into solution. Two-stage gives finer control:

### Stage 1 — pH 2–3 (acid attack)
- Adds HCl or H₂SO₄ to drive pH down
- Sulfite or ferrous sulfate dose for Cr(VI) reduction
- Residence time 20–30 min
- All metals soluble; acidic conditions

### Stage 2 — pH 9–10 (alkaline precipitation)
- NaOH, lime, or soda ash dose
- Polymer dose for floc formation
- Residence time 30–60 min
- Hydroxide precipitates form
- Sludge separates in subsequent clarifier or DAF

## Auto-pH control

Stage-by-stage pH probes drive the chemical pumps. Rules:

- Probes calibrated weekly at minimum (acid environment is harsh on glass)
- Backup probe: install two probes per stage with cross-check alarm
- Dead-band 0.2 pH to prevent hunting
- Slow-response integral term — pH systems oscillate without it

## Lime vs caustic vs soda ash

| Reagent | Cost | Sludge | Notes |
|---|---|---|---|
| NaOH (50 %) | High | Low (Na soluble) | Easy to dose, no scale |
| Ca(OH)₂ (lime, slurry) | Cheap | High (Ca remains) | Dosing system more complex |
| Na₂CO₃ (soda ash) | Medium | Some carbonate | Useful for Pb, Cd |

For highly acidic effluent, lime is cheapest by mass; for clean dose control, NaOH; for specific metal targets (lead), soda ash.

## Storage and feed

- 32 % HCl: HDPE tanks, Hastelloy/Viton seals on pumps
- 50 % NaOH: HDPE or steel-lined, heat-traced (freezing point 12 °C at 50 %)
- Lime slurry: agitated tank, eccentric-rotor pumps to handle solids

_Source: WRC Handbook B6 (chemical neutralisation); Hadron Acid/Alkali Calculator._`,

  'c-eff-301/m3': `## Why polishing matters

Hydroxide precipitation gives 0.05–1 mg/L residual metals. Some discharge permits demand 0.05–0.5 mg/L for specific metals (especially Cr, Cd, Hg). At those levels, two polishing technologies dominate:

## Sulfide precipitation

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

## Chelating ion-exchange resin

Selective resins (Lewatit TP207, Purolite S930+, Dowex M4195) bind specific metals via chelating functional groups:

- Iminodiacetic acid groups → Cu, Ni, Zn, Cd, Pb
- Bispicolylamine → Cu, Ni preferentially
- Aminophosphonic → broader spectrum

Process:
- Polished effluent passes through column at 10–20 BV/h
- Column loads to 30–50 g metal / L resin
- Elute with HCl or H₂SO₄ to recover metal as concentrate
- Re-condition, return to service

Expensive, but the route to choose when you want ppb residuals and metal recovery (chrome plating, copper electrowinning).

## Membrane diffusion (DDD)

For very dilute effluents with minimal organic load, donnan-dialysis membranes can selectively migrate metals to a concentrate stream. Niche application.

_Source: Crites & Tchobanoglous Ch 12; Lewatit / Purolite resin manuals._`,

  'c-eff-301/m4': `## What kind of waste is metal sludge

Metal hydroxide sludge from chemical precipitation is normally a **hazardous waste**. Three sets of rules under the National Environmental Management: Waste Act (NEMWA) apply:

- **Waste Classification and Management Regulations** (GN R634 of 2013, as amended) — the generator must classify the waste within 180 days and keep a safety data sheet for it
- **Norms and Standards for Assessment of Waste for Landfill Disposal** (GN R635 of 2013, as amended) — laboratory tests of total and leachable concentrations place the waste in Type 0 to Type 4. Type 0 waste may not go to landfill until it has been treated
- **Norms and Standards for Disposal of Waste to Landfill** (GN R636 of 2013) — the type decides the landfill: Type 1 goes to a Class A landfill, Type 2 to Class B, Type 3 to Class C, and Type 4 to Class D

Disposal also requires:

- A waste manifest for each load, and a licensed transporter
- A licensed landfill of the right class (few Class A sites exist nationally)
- A realistic budget: hazardous disposal is a large cost, so get current quotes for dewatered cake

## Encapsulation / stabilisation-solidification (S/S)

Mix sludge with cement, fly ash, or proprietary binder. Result: monolithic block with metals locked in cement matrix. After S/S:
- Leachable concentrations in the GN R635 assessment fall
- The waste can move to a lower-risk type (for example from Type 1 to Type 2 or 3), which allows a lower class of landfill
- Disposal cost falls

S/S adds 50–100 % to the mass and has its own cost, so compare the total cost of both routes before you choose.

## Resource recovery

Ideal but rare. Some technologies recover the metal:

- **Ion-exchange + electrowinning** — Cu, Ni from rinse waters recovered as plating-grade metal
- **Hydrometallurgical leaching** — Cr, Zn from sludges (chemical-recycling plants in Europe)
- **Cement kiln co-processing** — sludge fed as cement raw material; metals locked in clinker

For a typical industrial plant in SA, only ion-exchange + electrowinning is locally viable, and only for high-value (Cu, Ni) operations.

## On-site waste minimisation

Better than treatment:
- **Counter-current rinse** — reduces drag-out 80–95 %
- **Closed-loop spray** — captures evaporated metal mist
- **Bath maintenance** — extend bath life 5–10× with carbon filtration, ion-exchange polish
- **Source segregation** — keep cyanide waste, chrome waste, and acid waste in separate streams. Cyanide must never meet acid

These cut metal load to the wastewater plant by 50–90 %, often saving more than the treatment plant ever could.

_Source: NEMWA — GN R634, R635 and R636 of 23 August 2013, as amended 7 November 2024; HASA and CMP local case-studies; Eskom mining-effluent papers._`,

  /* EFF-302 - Tertiary Treatment, Heavy Metal Removal & Sludge Handling */

  'c-eff-302/m1': `## What tertiary treatment adds
Secondary treatment removes BOD and suspended solids. **Tertiary** treatment addresses what is left, and its objectives are specific:
- **disinfection**, through chemical or mechanical means;
- **dechlorination** for water discharge;
- **solids removal**;
- **ammonia reduction**;
- **phosphate reduction**; and
- **organics removal**.

Note the second item. If you chlorinate to disinfect, you must then **remove the chlorine before discharge** — the disinfectant that protects the public is toxic to the receiving water.

## Mechanical disinfection and the residual problem
The goal of disinfection is **killing microorganisms in water to ensure suitability of the water for entry into the environment**. But a kill alone is not sufficient. The process **must not only provide a sufficient kill of microorganisms but also provide a residual effect to maintain control over the microbial population**, controlling and **preventing pathogenic bacteria from growing and recontaminating the water**.

That requirement condemns the mechanical methods to a supporting role. **Mechanical or physical disinfection processes include ultraviolet light, radiation, and heat. While these treatments can kill bacteria, none have a residual effect, and the bacteria can recontaminate water after treatment.** Consequently, **mechanical treatment is often followed by chemical treatment that has disinfection persistence in water**.

## Chlorination and its alternatives
The chemical options are **chloramines, bromine, iodine, hydrogen peroxide, chlorination with chlorine gas or bleach (sodium hypochlorite)**, and in some cases **ozone and chlorine dioxide**.

**Use of ozone and chlorine dioxide is less common because, as gases, they tend to flash off and do not provide long-term microbial control.**

**South African limit.** The General Authorisation limits free chlorine in the discharge to 0.25 mg/L, and the special limit is zero. A chlorinated effluent therefore usually needs dechlorination, or a controlled contact time, before it reaches the river.

Note that the statement about ozone and chlorine dioxide describes effluent disinfection. In drinking water, chlorine dioxide does hold a residual (see DIS-202).

**Chlorination is the most common disinfection practice, due to the extensive knowledge of how it works, industry-wide acceptance of the practice, and overall lower cost.** It is **widely practised in municipal effluent treatment because of regulations requiring disinfection of effluents**.

One elegant special case: **ozone combined with ultraviolet light is used to maintain bacterial control in critical process waters where halogens are undesirable.** The **ozone provides bacterial control, and the ultraviolet light is used to destroy the ozone before the water is used** — disinfection with a deliberately terminated residual. It is not a common effluent practice, but **ultraviolet light is being used to disinfect effluent**, and technology developments may promote further use.

_Source: The Nalco Water Handbook, 3rd ed., Ch.24 — Tertiary Effluent Treatment (disinfection, chlorination)._`,

  'c-eff-302/m2': `## Why phosphate persists
Phosphate is not an unwanted intruder in secondary treatment — it is a **requirement**. **Phosphate is required in secondary effluent treatment plants to maintain healthy biomass for efficient BOD reduction**, and **typically 0.5 mg/L phosphate residual in the aeration basin effluent is required to ensure biomass health**.

**Although this level is sufficiently low for most surface water discharge requirements, there is a general trend in regulations to require lower levels.** Hence a tertiary step.

**Tertiary treatment for phosphate removal involves precipitation of orthophosphate with metallic ions such as aluminium, iron and calcium.** But note the qualifier: **orthophosphate**. **Polyphosphates and organic phosphates do not readily react with metallic ions, and are removed only after conversion to orthophosphate by biological treatment and hydrolysis, followed then by chemical precipitation.** **Small amounts may be removed through absorption on floc solids** formed by the metal precipitation products.

## Aluminium, iron and calcium precipitation
**Aluminium.** Compounds include **alum, sodium aluminate, and the various polyaluminium chloride and sulfate products**.

\`Al3+ + PO4 3- → AlPO4\`  (Eq. 24.4)

**Optimum pH for precipitation of metal phosphate using alum ranges from 5.5 to 6.5, with 6.0 being best.** The operating rule: **adjust the water pH to a value where, once the chemical treatment is added, the final pH is as close to 6.0 as possible. This reduces formation of aluminium hydroxide and maximises aluminium phosphate formation.** The actual alum quantity is affected by **alkalinity and final pH**, and by **sulfate, fluoride and sodium, the quantity and nature of suspended solids, microorganisms, intensity of mixing** and other physical conditions.

**Iron.** **Ferric iron** (Fe³⁺) is most effective at **pH 4.5 to 6**; **ferrous iron** (Fe²⁺) at **pH 7 to 8**.

\`Fe3+ + PO4 3- → FePO4\`  (Eq. 24.5)
\`3Fe2+ + 2PO4 3- → Fe3(PO4)2\`  (Eq. 24.6)

Again, adjust so the **desired final pH is obtained once the treatment chemical is added** — maximising ferric phosphate and **minimising ferric hydroxide**.

**Calcium (lime).** Calcium ions react with orthophosphate **in the presence of hydroxyl ions to form hydroxyapatite**. The **lime dose is largely determined by alkalinity reactions**, similar to lime softening, rather than by phosphate mass balance. Lime precipitation of phosphate needs a **high pH — above about 10** — where it brings phosphate down to about **2–3 mg/L as PO₄** (less than 0.5 mg/L in a hot process). The precipitate is often colloidal, so **filtration is needed** to reach low residuals, and the high-pH water must be neutralised before discharge. (One passage in the handbook's effluent chapter puts the best removal near pH 7 and warns against going above pH 9. That contradicts the handbook's own water-chemistry chapter and normal practice, so do not use it to set a lime plant's pH.)

And the number that decides many plants: **the total amount of lime sludge generated is more than 2.25 times the amount when sodium aluminate is used for phosphate removal.** Compute doses with the **Dosage Calculator** tool, and cost the sludge before choosing.

## Activated carbon for organics
**The principal uses of activated carbon as a tertiary treatment process are removal of objectionable organics from effluent and removal of chlorine residual.** Both **granular activated carbon (GAC)** and **powdered activated carbon** are used.

Its value is specific: **activated carbon removes organics that are not degraded in conventional biological treatment** — the refractory fraction the biology could not touch. And because it also strips chlorine residual, one carbon bed can serve both the **organics removal** and the **dechlorination** objectives from module 1.

_Source: The Nalco Water Handbook, 3rd ed., Ch.5 (phosphate) and Ch.24 — Phosphate Removal (Eqs. 24.4–24.6), Organics Removal._`,

  'c-eff-302/m3': `## The solubility product
Every metal precipitation decision reduces to one number. **K_sp is the solubility product**, and it is **a measure of the tendency of metals to precipitate when the appropriate anion is added to a solution of the metal**. Because **temperature affects the solubility of all solids, K_sp is reported for a specific temperature**.

The rule is simple and it is the whole chapter: **in general, the smaller the solubility product, the less soluble the compound and the more effectively a metal can be removed from solution.**

**Ferric hydroxide is among the least soluble metal hydroxides (K_sp = 1.1 × 10⁻³⁶), and ferric ion is very effectively removed from solution by addition of caustic.**

## Hydroxide, sulfide and carbonate precipitation
Comparing solubility products across anions tells you which reagent to reach for. At room temperature:

- **Sulfides** are the least soluble: **HgS ≈ 10⁻⁵⁰**, **CuS ≈ 10⁻³⁶**, **PbS ≈ 10⁻²⁶**, **ZnS ≈ 10⁻²⁴**, **NiS ≈ 10⁻²²**.
- **Hydroxides** are intermediate: **Cu(OH)₂ ≈ 10⁻²⁰**, **Zn(OH)₂ ≈ 10⁻¹⁷**, **Pb(OH)₂ ≈ 10⁻¹⁵**, **Ni(OH)₂ ≈ 10⁻¹⁵**, **Mn(OH)₂ ≈ 10⁻¹³**.
- **Carbonates** are the most soluble of the three: **PbCO₃ ≈ 10⁻¹³**, **ZnCO₃ ≈ 10⁻¹¹**, **MnCO₃ ≈ 10⁻¹¹**, **CuCO₃ ≈ 10⁻¹⁰**, **NiCO₃ ≈ 10⁻⁹**.

**Their low K_sp makes hydroxide, sulfide and carbonate effective precipitation agents for metal removal.** Where a hydroxide leaves too much metal in solution — nickel and manganese are the usual offenders — a **sulfide** will take it several orders of magnitude lower. Log the residual metals in **LIMS** and trend them against the reagent in use.

## Hexavalent chromium and cyanide
Two species defeat straightforward precipitation, and both require **pretreatment**.

**Hexavalent chromium** must be **reduced to the trivalent state** before it can be precipitated as the hydroxide. The operational caution: **to ensure that a sufficient amount of reductant has been added, analytical testing needs to be done to determine chromium levels in the treated water accurately** — you cannot infer completeness from dose alone.

**Cyanide (CN⁻)** is used in plating processes for **zinc, cadmium, copper, brass, silver and gold**. Beyond its toxicity, **cyanide forms soluble complexes with metals that hinder subsequent removal with precipitation agents** — so it poisons the treatment of everything else in the stream. **Cyanide must be removed from rinse waters in a pretreatment process that typically reduces the level of cyanide below 1 mg/L.**

**Safety:** never let cyanide-bearing waste mix with acid. Cyanide turns into hydrogen cyanide gas, which can kill within minutes, and the lower the pH, the more of it forms: about 14 % of the cyanide at pH 10, and about 60 % at pH 9. Keep cyanide waste at pH 10.5 or higher at all times. In stage one, toxic cyanogen chloride gas forms if the pH falls under 10, so hold the pH before you add the oxidant. Lower the pH for stage two only when stage one has held its ORP endpoint for the full retention time and a test shows no free cyanide.

The standard route is **two-stage alkaline chlorination**:

**Stage one** — pH is adjusted to approximately **11**, and **chlorine gas or sodium hypochlorite oxidises cyanide to cyanate**:
\`Cl2 + NaCN + 2NaOH → NaCNO + 2NaCl + H2O\`  (Eq. 25.17)

**Stage two** — once stage one is complete, pH is lowered to **8 to 9** (about 8.5, by sulfuric acid addition), and more oxidant **further oxidises cyanate to carbon dioxide and nitrogen**:
\`3Cl2 + 4NaOH + 2NaCNO → 2CO2 + N2 + 6NaCl + 2H2O\`  (Eq. 25.18)

**The first stage is monitored and controlled by two independent loops:** caustic addition on a **pH controller**, and chlorine addition on an **ORP probe** calling for oxidant to hold a specified ORP in the tank.

_Source: The Nalco Water Handbook, 3rd ed., Ch.25 — Heavy Metal Removal (solubility products, Table 25.2; cyanide, Eqs. 25.17–25.18)._`,

  'c-eff-302/m4': `## Prevention before end-of-pipe
The most important sentence in the heavy metals chapter is not about chemistry. **The best approach to heavy metal pollution control is a comprehensive programme of prevention practices and point source treatment.**

That programme may include **production modifications, operational changes, material substitution, materials and water conservation, recycling, and end-of-pipe chemical and equipment treatment**. Put another way: **a successful environmental management system requires a mechanical, operational and chemical (MOC) approach in order to meet regulatory compliance.**

Chemistry is one leg of three. A plant that treats metals only at the outfall is solving, at maximum cost and minimum reliability, a problem it created upstream.

## Operational factors
Five operational levers, each of which reduces the metal load before it reaches a treatment chemical:

- **Training and supervision.** Ensures everyone is aware of the company’s regulatory goals, and emphasises that **equipment must be operated as designed in order to minimise waste**.
- **Production planning.** Can **eliminate unnecessary steps, such as cleaning operations, that contribute to overall waste generated**.
- **Raw material substitution.** Where possible, **toxic raw materials and products should be replaced with less hazardous substitutes** — for example, **replacing hexavalent chromium and cyanide in plating and metal finishing operations reduces the toxicity of the waste generated**. Note this eliminates exactly the two species that demanded pretreatment in the previous module.
- **Waste segregation and separation.** Facilities must **handle hazardous and non-hazardous waste separately**, because **mixing wastes complicates removal of the hazardous components**. For example, **cyanide-bearing effluent should be pretreated before mixing with other waste streams**.
- **Loss prevention and housekeeping.** **Maintenance of equipment to minimise spills and leaks** is necessary. And a sharp point: **use chemical analysis, rather than elapsed time or production numbers, to determine when process solutions need replacement** — dumping a bath on a calendar rather than on an assay generates avoidable waste.

## Closed loop recycling
**Closed loop recycling is often linked to mechanical or equipment methods in waste treatment.** The principle: **any equipment treatment process — for example ion exchange or reverse osmosis — that is capable of separating or concentrating metals so that they can be returned to the process is of great value in reducing the amount of metals that are treated in an end-of-pipe treatment.**

The metal that goes back into the plating bath is not a waste at all. It is inventory. **Separation and concentration methods that form a recycle loop** convert a compliance cost into a raw material saving — and shrink the end-of-pipe plant that must be built, operated and sludge-handled forever after.

_Source: The Nalco Water Handbook, 3rd ed., Ch.25 — Metal Removal (MOC approach, operational factors, closed loop recycling)._`,

  'c-eff-302/m5': `## Why thickening pays
Everything upstream in this course produces sludge. **Sludge thickening removes free water from a slurry to reduce volume**, and the arithmetic is unusually generous:

- increasing solids from **1% to 2%** dry solids by weight **reduces sludge volume by 50%**;
- increasing solids from **1% to 10%** **reduces sludge volume by 90%**.

**Thickening reduces the capital and operating costs of subsequent sludge processing** — **digestion, dewatering, or liquid transport by pipeline or truck** — **since these process costs are sensitive to the amount of water that has to be handled.** It also delivers **sludge flow and concentration equalisation**.

Scale decides whether it is a separate unit. **Separate thickening is seldom practised in treatment plants with less than about 160 m³/h capacity**; there, **gravity thickening is accomplished in the primary clarifier, the sludge digestion units, or both**. In larger plants, the **improved control and the higher concentrations attained** justify the additional cost, because the savings downstream are so large.

## Thickening and dewatering methods
**Thickening** methods include **gravity thickening, flotation thickening, the rotary drum thickener, gravity table thickeners and centrifugal thickening**. Primary clarifiers, flotation clarification and digestion processes all thicken incidentally.

Understand the distinction from clarification, because it decides how a unit is judged. **Gravity thickening involves separation of solid particles from the liquid phase by gravity, just like clarification** — but **thickening treats slurries having a relatively high solids concentration and processes them to a higher concentration, and the clarity of the water removed is of secondary importance**. Clarification does the reverse: it treats **dilute slurries to produce clear liquor, with thickening being of secondary importance**. Where **both high effluent clarity and maximum underflow solids** are required, the device should properly be called a **clarifier-thickener**.

**Dewatering is normally the final liquid/solids separation step.** The method is **dictated by the nature of the solids, the final method of sludge disposal, and specific local conditions**, and the goal is a **cake of such density, solids content and strength as to meet subsequent disposal requirements**. The disposal route sets the target:
- **incineration** → extract maximum water, to **minimise auxiliary fuel**;
- **landfill** → **low cake moisture**, to **pass cake drainage tests and minimise hauling costs**;
- **land reclamation** → the cake **may not need dewatering to such a high extent**.

The **nature of the sludge** covers **viscosity, volatile (organic) content, compressibility, and particle size, shape, density and electrical surface charge**. Some of these are design considerations beyond operational control. **Within plant control are: feed solids concentration, accumulation of fines, sludge age, and biological health** — and **a change in feed solids concentration can affect solids capture, cake solids, polymer dosage and sludge throughput** of the dewatering device.

## Worked example: thickening and the chemical choice
A works produces **100 m³/d of sludge at 1% dry solids**. It thickens to **5%**. Use the **Effluent Tools** and **Converters** tools.

**Step 1 — solids mass (unchanged by thickening).**
\`100 m³/d × 1% ≈ 1.0 t/d of dry solids\`

**Step 2 — thickened volume.**
\`V2 = V1 × C1 ÷ C2 = 100 × 1 ÷ 5 = 20 m³/d\`

**Step 3 — volume reduction.**
\`(100 − 20) ÷ 100 = 80% reduction\`

**Sanity-check:** consistent with the handbook’s figures — 1% to 2% gives 50%, and 1% to 10% gives 90%; 1% to 5% lands sensibly between them. **Thickening removes water, not solids**, so the solids mass in Step 1 must be identical before and after; if it is not, the calculation is wrong.

**Now the integration.** Suppose this plant removes phosphorus with **lime** rather than **sodium aluminate**. Recall from module 2 that **lime generates more than 2.25 times the sludge**. The 80% volume reduction so carefully won by thickening is substantially **cancelled by the reagent chosen four process steps upstream**.

That is the lesson of the whole effluent track. **Every chemical decision at the head of the works is a sludge decision at the tail of it** — and the sludge is where the money is spent.

_Source: The Nalco Water Handbook, 3rd ed., Ch.26 — Sludge Thickening, Sludge Dewatering; Ch.24 — Calcium Treatment (lime sludge factor)._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 5 — COOLING WATER
     ════════════════════════════════════════════════════════════════ */

  /* ───── COOL-101 — Cooling Tower Fundamentals ───── */

  'c-cool-101/m1': `## How a cooling tower works

A cooling tower removes heat from a process by exposing recirculating water to ambient air. Heat transfer occurs by:

- **Sensible heat** transfer (water → air, by temperature difference) — small contribution
- **Latent heat** of evaporation — about 90 % of total cooling

Each kg of water that evaporates removes ~ 2 270 kJ from the bulk water (latent heat of vaporisation). Hot water cools, cool water gets pumped back to process.

## The two basic types

### Counterflow
Water falls vertically through the fill; air drawn upward by induced-draft fan. Most efficient — exit air is closest to entering water temperature.

### Crossflow
Water falls vertically, air flows horizontally across. Easier to maintain, less efficient. Common on smaller commercial / HVAC towers.

### Induced vs forced draft
- Induced (fan at top, pulling air through) — more common, prevents recirculation of saturated air
- Forced (fan at bottom, blowing air through) — older / smaller designs, prone to ice in cold climates

## Wet-bulb approach and range

Two key design temperatures:

- **Range** (R) = Temperature drop across tower = T_in − T_out (typically 5–15 °C)
- **Approach** (A) = Cold water temp − wet-bulb temp (typically 3–8 °C)

The lower the approach, the bigger and more expensive the tower. South African design typically targets approach = 5 °C at design wet-bulb (e.g. 22 °C → cold water 27 °C).

## Counterflow vs crossflow fill

Modern counterflow towers use either:
- **Splash fill** — slats that break the falling water into small droplets. Robust, fouling-tolerant.
- **Film fill** — corrugated PVC sheets, water flows as film. 2–3× more efficient, but can plug if water dirty.

Industrial / utility towers usually film fill; chiller plants on dirty water often splash.

_Source: Nalco Water Handbook Ch 18; Cooling Technology Institute (CTI) bulletins._`,

  'c-cool-101/m2': `## The mass balance

For every cooling tower:

  M = E + D + B

where:
- **M** = make-up water (added)
- **E** = evaporation (lost as vapour)
- **D** = drift (lost as entrained droplets in air stream)
- **B** = blowdown (intentionally wasted to control TDS)

## Numbers operators must know

### Evaporation
  E ≈ 1 % of recirculation flow per 5.5 °C of cooling range

This rule of thumb assumes that all the heat leaves by evaporation. The Cooling Tower tool and COOL-202 apply a factor of about 0.85 for the heat that leaves as warm air, so their figure is about 15 % lower.

For a tower with 1 000 m³/h recirc and 10 °C range:
  E ≈ 1 000 × (10/5.5) × 0.01 = 18 m³/h

### Drift
Modern drift eliminators: 0.001–0.005 % of recirc flow. Old towers: 0.05–0.2 %. Drift carries salts at full recirc concentration (so high-cycle operation amplifies salt loss to environment).

### Blowdown
Blowdown is the controllable variable. Set by required cycles of concentration:

  B = E / (cycles − 1)

For 5 cycles: B = 18 / 4 = 4.5 m³/h.

## Cycles of concentration (COC)

COC measures how concentrated the recirc water is relative to make-up:

  COC = TDS_recirc / TDS_makeup
       = Cl_recirc / Cl_makeup
       = Conductivity_recirc / Conductivity_makeup

Chloride is the favourite tracer (conservative, easy to measure, no scaling).

Typical operation:
- 3 cycles: very generous blowdown, low scaling risk
- 5 cycles: target for most installations
- 8+ cycles: aggressive operation, requires advanced chemistry

## Why operators stare at conductivity

Recirc conductivity is the everyday proxy for cycles. Plant has:
- Make-up: 50 mS/m
- Recirc target: 250 mS/m → 5 cycles
- Conductivity-based blowdown valve opens when recirc > 270, closes when < 230

_Source: Nalco Water Handbook Ch 18; Hadron Cooling Tower Calculator._`,

  'c-cool-101/m3': `## Higher cycles = lower water + chemicals

Raising the cycles cuts blowdown sharply, because blowdown = evaporation ÷ (cycles − 1). That reduces:
- Make-up water consumed (assuming same evaporation)
- Chemicals consumed (proportional to blowdown)
- Effluent produced (and tariff if water is purchased)

For a 1 000 m³/h tower at 5 °C range, evaporation is about 9.1 m³/h. Going from 3 to 6 cycles cuts blowdown from 4.5 to 1.8 m³/h — a saving of 2.7 m³/h, 65 m³/d, or about 24 000 m³/y. Blowdown falls by 60 % and make-up by 20 %.

## ... but at a chemistry price

Each doubling of cycles concentrates dissolved species 2×:
- Hardness, alkalinity, chloride, silica, sulfate all double
- LSI (Langelier Saturation Index) climbs sharply
- Silica may exceed 150 mg/L → silicate scale (very hard to remove)

Practical limits:
- LSI < +2.5 with polymer + acid feed
- Total silica < 150 mg/L
- Conductivity < 4 000 µS/cm (Cu/Zn corrosion otherwise)

## LSI / RSI implications

For 50 mg/L Ca, 70 mg/L alkalinity, pH 7.5 make-up:
- 3 cycles: 150 / 210 / pH ~ 8.0 → LSI ~ +0.5 (mild scale risk)
- 5 cycles: 250 / 350 / pH ~ 8.3 → LSI ~ +1.3 (scale risk, polymer essential)
- 8 cycles: 400 / 560 / pH ~ 8.5 → LSI ~ +2.3 (acid-feed mandatory)

Use the Hadron LSI Calculator at each cycle to plot the trajectory.

## Practical economic optimum

Cost optimum sits where:
- Water tariff savings = additional chemical + acid feed + membrane / fouling cost

For most SA installations:
- Municipal water: 5–6 cycles
- Borehole make-up: 4–5 cycles
- Treated effluent reuse: 3–4 cycles

_Source: Nalco Water Handbook Ch 18; CTI water-conservation papers; Hadron LSI Calc._`,

  'c-cool-101/m4': `## A worked example using Hadron Cooling Tower calc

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

## What if cycles climb to 6×?

- New blowdown target = 50 × 6 = 300 mS/m
- Blowdown plus drift = 15.27 / 5 = 3.05 m³/h (saves 2 m³/h vs 4×)
- M = 15.27 + 3.05 = 18.32 m³/h

Annual water saving = 2 × 24 × 365 = 17 520 m³/y. At R 25/m³, that's R 438 000/y.

## The LSI implication

Run the Hadron LSI calc on:
- 4 cycles: Ca 200 mg/L, alk 280 mg/L → LSI ~ +1.0 (manageable with phosphonate)
- 6 cycles: Ca 300 mg/L, alk 420 mg/L → LSI ~ +1.7 (needs phosphonate + acid feed)

The 6× operation makes good economic sense if the chemical programme can hold the calcium in solution. Specify acid-feed (sulfuric or hydrochloric to drop pH 0.3–0.5) plus a phosphonate antiscalant.

## Operator hand-over routine

- Read circulation flow, ΔT, make-up & blowdown conductivities
- Calculate E, B, M, cycles via Hadron Cooling Tower calc
- Compare against design / target
- Trend chemistry (hardness, alkalinity, silica) weekly
- Adjust blowdown setpoint quarterly as season changes wet-bulb

_Source: Hadron Cooling Tower Calculator; Nalco Water Handbook Ch 18._`,

  /* ───── COOL-201 — Scale, Corrosion & Biofouling Control ───── */

  'c-cool-201/m1': `## Why scale is bad

CaCO₃ scale on heat-exchanger tubes:
- 0.5 mm scale = 15–20 % loss of heat-transfer (insulating layer)
- Increases pumping head (rough surface)
- Localised under-deposit corrosion
- Hard to remove; chemical cleaning needed

Four scaling species dominate cooling water:

### CaCO₃ (calcium carbonate)
The classic scale. Forms from saturated Ca + alkalinity at warm temperatures. Predicted by LSI.

### CaSO₄ (calcium sulfate)
Solubility 2 000 mg/L; forms when high-Ca + sulfate together. Less common but harder to remove than CaCO₃.

### Silica (SiO₂, MgSiO₃)
Forms above 150 mg/L. Glass-hard, almost impossible to chemically clean. Requires alkaline cleaning at high temperature.

### Calcium phosphate (Ca₃(PO₄)₂)
Forms from phosphate-based programmes if Ca × PO₄ × pH product exceeds threshold. Avoidable by programme balance.

## The four indices

- **LSI** (Langelier) — the standard, for water with a TDS up to about 10 000 mg/L, which covers almost all cooling towers
- **RSI** (Ryznar) — gives stability category from corrosive to scaling
- **PSI** (Puckorius) — empirical, for cooling water specifically (corrects for high-cycle effects)
- **S&DSI** (Stiff-Davis) — for high-TDS waters (over about 10 000 mg/L)

The app's LSI & RSI Index tool calculates all four: LSI, RSI, PSI and S&DSI. CHEM-201 m2 explains the formulas.

## Threshold inhibitors

Phosphonates and polymers _suspend_ super-saturated species rather than letting them crystallise:

- **HEDP** (1-hydroxyethylidene-1,1-diphosphonic acid) — broad-spectrum, low cost
- **PBTC** (phosphonobutane tricarboxylic acid) — chlorine-stable, high-temperature stability
- **AA-AMPS** (acrylic acid–acrylamido sulfonic acid copolymer) — silica scale specialist

Typical dose 5–15 mg/L active in tower water.

## Dispersants for silt and iron

Polymeric dispersants prevent agglomerated particulates depositing:
- Polyacrylate (low MW, anionic) for sludge dispersion
- Sulfonate copolymers for ferric / iron oxide
- 5–20 mg/L typical

_Source: Nalco Water Handbook Ch 18; AWT Technical Reference; Hadron LSI Calc._`,

  'c-cool-201/m2': `## Three different problems

Most cooling systems have three different metals — mild steel (heat exchanger shells, piping), copper alloys (HX tubes), galvanised steel (tower casing and structure). Each corrodes by a different mechanism:

### Mild steel
General + localised corrosion. Drivers: dissolved O₂, Cl⁻, SO₄, low pH, low alkalinity. Symptom: red rust on suction strainers; thin, sometimes pitted, surface.

### Copper alloys (admiralty brass, 90/10 Cu/Ni)
Selective leaching (dezincification of brass), MIC, pitting under deposits. Drivers: too much free chlorine (it strips the protective film; see m2), NH₃, polysulfide. Symptom: green / blue corrosion product, pinhole leaks.

### Galvanised steel (zinc on steel)
Sacrificial protection until zinc consumed. White rust forms on new galvanising when the pH is above about 8.3, especially in soft, low-alkalinity water. Symptom: white, waxy deposits on the galvanised surfaces.

## Inhibitor types

### Anodic inhibitors
Form passive film at the anode (where iron dissolves). Examples: nitrite, molybdate, orthophosphate, silicate.

Risk: under-dose creates _localised_ corrosion (pitting) rather than uniform — worse than no inhibitor at all.

### Cathodic inhibitors
Form barrier film at the cathode (where O₂ + e⁻ → OH⁻). Examples: zinc, calcium phosphate, polyphosphate.

Lower risk of localised attack; usually combined with anodic for best protection.

### Mixed inhibitors
Most modern programmes:
- **Phosphate-zinc** (anodic + cathodic) — broad-spectrum, classic
- **All-organic** (polymer + phosphonate + tolyltriazole) — phosphate-free, environmentally friendlier
- **Molybdate-based** — replaced the banned chromates; higher cost but excellent for soft water

## Tolyltriazole for copper

Tolyltriazole (TTZ) and benzotriazole (BTZ) form chemisorbed films on Cu/Cu-alloy surfaces. Dose 1–3 mg/L active. Not optional in any system with Cu.

**Chlorine and copper.** Free chlorine strips the azole film, and over about 0.5 mg/L it also starts to break down some phosphonates. But the tower needs at least 0.5 mg/L to control _Legionella_ (m3), and that comes first. So in a system with copper:

- Hold the free chlorine close to 0.5 mg/L, and do not run above 1 mg/L except during a planned shock dose
- Dose steadily in place of large slugs, and keep the azole residual up (halogen-resistant azoles are available)
- At a pH over 7.5, consider bromine
- Check the result on copper coupons

## Programme verification

Mild-steel and copper coupons exposed in side-stream rack for 30–90 days. Mass-loss measurement → corrosion rate (mils per year, mpy; 1 mpy = 25 µm/y). For mild steel:

- < 2 mpy = excellent
- 2–3 mpy = acceptable
- 3 mpy or more = too high: find the cause and review the programme

Copper alloys corrode far more slowly: the target is under 0.2 mpy (5 µm/y). COOL-302 and the **Cooling Tower** tool use the same targets.

_Source: Nalco Water Handbook Ch 18; NACE corrosion handbook; Hadron Service Reports._`,

  'c-cool-201/m3': `## What lives in cooling water

Open recirculating cooling water at 30–45 °C is a perfect bioreactor. Common organisms:

- **Algae** (Chlorella, Cladophora) — green slime on tower fill, sunlit surfaces
- **Bacteria** (heterotrophs, _Pseudomonas_, _Sphaerotilus_) — slime / biofilm on heat exchanger tubes
- **Sulfate-reducing bacteria** (_Desulfovibrio_) — anaerobic in deposit underside; produce H₂S, drive MIC
- **Iron-oxidising bacteria** (_Gallionella_) — orange tubercles, MIC of mild steel
- **Legionella pneumophila** — health risk; aerosol infectious dose < 100 cfu

Biofilm is dramatically harder to inactivate than planktonic cells (1 000× the chlorine dose for same kill).

## Oxidising biocides

- **Free chlorine** — cheap, effective, residual control, depleted by NOM. Maintain 0.5–1 mg/L free; with copper in the system stay near 0.5 (see m2).
- **Bromine** (NaBr + Cl₂ → HOBr) — works at higher pH (HOBr pKa = 8.7 vs HOCl 7.5)
- **Chlorine dioxide** — strong, no THM formation, biofilm penetration. ~ 0.2 mg/L target.
- **Stabilised oxidants** (BCDMH, DBDMH tablets) — slow-release, automated.

## Non-oxidising biocides

For periodic shock or where oxidising biocide ineffective:

- **Isothiazolone** (Kathon) — 2–10 mg/L, broad-spectrum
- **Glutaraldehyde** — 25–100 mg/L, fast-acting on planktonic
- **DBNPA** (2,2-dibromo-3-nitrilopropionamide) — fast kill, short half-life (hours)
- **THPS** (tetrakis hydroxymethyl phosphonium sulfate) — selective for SRB, biofilm-active

## Legionella risk

Cooling towers must be assessed under OHS Act / SANS 893:
- Dip slides or HPC weekly: < 10 000 cfu/mL
- Legionella sample at least quarterly: over 100 cfu/L needs a review, over 1 000 cfu/L immediate action (see CHEM-202 m3)

Risk-mitigation programme:
- Drift eliminators in good condition
- Free residual maintained 0.5+ mg/L
- Periodic shock chlorination (about 5 mg/L free chlorine held for 5–6 h, as in POT-303)
- Tower cleaning annually + after extended shutdown

## Dispersants and clean-out

Biofilm shielded by EPS (extracellular polymeric matrix). Surfactants and polymeric dispersants help biocides reach the cells. Clean-out hits — high-dose biocide + dispersant + acid clean — once or twice per year.

_Source: Nalco Water Handbook Ch 18; HSE L8 ACoP — Legionella; SANS 893; AWT Technical Reference._`,

  'c-cool-201/m4': `## The daily / weekly / monthly cadence

### Daily
- Visual: fill condition, water clarity, foam, scum
- Conductivity (proxy for cycles)
- pH
- Free chlorine residual at distribution point

### Weekly
- Hardness, alkalinity (jar titrations)
- Total iron / manganese (post-corrosion proxy)
- Inhibitor residual (chemical-specific test kit or fluorescent tracer)
- Dip slides or HPC (general bacteria)

### Monthly
- Full water analysis (Cl⁻, SO₄, SiO₂, total Fe, total Mn)
- Corrosion coupon check (exposed for 30–90 days)

### Quarterly
- _Legionella_ sample, at least quarterly. Sample monthly or more often while a system is being brought under control, or if the risk assessment says so
- Heat-exchanger inspection (deposit weight)
- Programme review with chemistry supplier

## Conductivity-based blowdown

The standard control loop:
- Probe in basin or pumped sample line
- PLC / controller compares to setpoint
- Solenoid / motorised blowdown valve opens / closes

Setpoint = makeup_conductivity × target_cycles. Allow ±5 % deadband.

## ORP-based biocide control

Oxidation-Reduction Potential (mV) tracks free oxidant residual. Target 600–700 mV ORP for adequate biocide. Below 500 → dose more; above 750 → reduce.

ORP probe needs cleaning monthly (deposit forms on platinum tip).

## Inhibitor residual via fluorescent tracer

Modern programmes contain a fluorescent tracer (e.g. PTSA, sulfonated naphthol) at ratio matching the active:

- Trace fluorescence with online sensor
- Calculates residual inhibitor in real-time
- Auto-trims pump dose

This is a step-change in control vs traditional weekly residual testing — keeps residual at setpoint despite swings in load and blowdown.

## Audit-ready records

Every test result, every dose change, every cleaning event logged in LIMS / Service Report. Cooling-water records are often the first thing an auditor asks for in a Legionella outbreak investigation.

_Source: Nalco Water Handbook Ch 18; Hadron Service Report; Hadron LIMS (Instruments)._`,

  /* ───── COOL-202 — Cooling System Dynamics ───── */

  'c-cool-202/m1': `## Once-through systems
In a **once-through** system, water is drawn from a source, passed through the heat exchangers once, and returned to the source. Nothing concentrates, because nothing is evaporated — but the **volumes are enormous**, so the character of the source water dominates the problems you see.

The two sources behave differently. **Groundwater** has had a very long contact time with the minerals surrounding it, so it generally carries **higher dissolved minerals** than surface water in the same locality. **Surface water** is lower in dissolved minerals but brings suspended solids, organics and biological life.

## Closed recirculating systems
A **closed** system recirculates the same water with **no evaporation** and effectively no makeup. Because water is not lost, dissolved solids do not concentrate, and a high-quality fill water can be treated once and held. The concerns are corrosion, contamination and leaks — not cycles.

## Open recirculating systems and cooling lakes
The **open recirculating** system — the cooling tower — is where this course lives. Water is cooled by **evaporating a fraction of it**. The vapour leaves pure; every dissolved solid it left behind stays in the circulating water. Concentration is therefore **inevitable**, and if nothing were removed the water would concentrate to brine, causing massive scale and corrosion. Controlled **blowdown** is what prevents that.

A **cooling lake or pond** is a hybrid. Its volume is so large that the condenser water is treated like a once-through system, yet the lake does recycle, with makeup from a river and often **no blowdown other than seepage**. Salts concentrate slowly, more in summer than winter. Its chemistry drifts too: as bicarbonate dissociates and **CO₂ is lost to the atmosphere**, pH climbs; during daylight **algae consume CO₂ by photosynthesis**, pushing pH higher still, while bacterial respiration returns some CO₂ at night. The result is a **diurnal pH cycle** that can rise far enough for calcium carbonate scale to form.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14 — Cooling System Dynamics (system types, Table 14.1)._`,

  'c-cool-202/m2': `## Recirculation rate and the range
**Recirculation rate (R)** is the flow being pumped around the entire cooling loop. Do not take it from the **pump nameplate**: throttling valves, pipe restrictions and head pressure mean actual flow is **seldom more than nameplate and frequently 10–20% less**. A **pump curve** — measuring the pressure increase across the pump and reading flow from the manufacturer’s curve — is far more accurate. The most accurate method of all is a **tracer diagnostic study**.

The **range** (ΔT) is the temperature drop across the tower:
\`ΔT = T1 − T2\`  (Eq. 14.7)
where T₁ is the hot return water and T₂ the cold basin water. The range feeds directly into the evaporation calculation.

## Approach temperature and tower performance
The **approach** is the difference between the **cold basin water temperature and the ambient wet-bulb temperature**. It is the measure of how well the tower is doing its job — the closer the cold water comes to the wet bulb, the better the tower.

For economic reasons, water cooling towers are designed for an approach of **3–6 °C (5–10 °F)**. A widening approach over time means fouled fill, poor air flow, or a distribution problem. Note that a water tower works against the **wet-bulb** temperature, whereas a **dry** cooling tower works against the **dry-bulb**.

## Calculating the evaporation rate
Evaporation is the water lost to atmosphere in cooling. It depends on the amount of water cooled, the heat load, and the ambient air:

\`E = f × R × ΔT × Cp ÷ λ\`  (Eq. 14.8)

where **Cp** = 4.1868 kJ/(kg·°C) and **λ** (latent heat of evaporation) ≈ 2300 kJ/kg at normal temperature and pressure.

**f** is the **evaporation factor** — the decimal fraction of heat rejection that occurs by evaporation. If every joule left as latent heat, f = 1. But **sensible heat loss always occurs**, and can be as much as **20%** of the system heat loss. Ambient conditions matter too: **low air temperature reduces** evaporation, **high air temperature increases** it, **low humidity increases** it and **high humidity decreases** it. In extreme cases f falls as low as **0.5**.

The working rule of thumb is **f = 0.85** — 85% of heat rejection is evaporative. This is an **approximation only**, with real error at low ambient temperature or at the humidity extremes. Where you have a **measured makeup or blowdown rate** and the cycles, calculating from those is better.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.7–14.8._`,

  'c-cool-202/m3': `## Two ways to calculate cycles
**Cycles of concentration** — also called the **concentration ratio (CR)** — is how many times the dissolved solids in the tower have concentrated above the makeup. There are two routes.

**From chemistry (preferred).** Divide the concentration of any conservative ion in the recirculating water by its concentration in the makeup:
\`CR = C_recirc ÷ C_makeup\`  (Eq. 14.9)
Conductivity, calcium, magnesium, chloride and sodium are all usable. A water analysis is easy to obtain, which is why this is the everyday method.

**From flows.** If flows are accurately known:
\`CR = MU ÷ BD\`  (Eq. 14.10)
In practice flows are often unmetered or the meters are out of calibration, so this is the weaker route.

## The economics of cycling up
Cycling up saves water and chemical, but with **diminishing returns**. As CR rises from **1 to about 6**, the makeup demand drops **steeply**. Above about **6 cycles**, the further reduction in makeup is **small**.

There is a hard floor: **the lower limit for the makeup rate is the evaporation rate**. No matter how high you cycle, you must always replace what evaporates. That single fact bounds every water-saving claim anyone makes about a tower.

## Makeup and blowdown
**Makeup (MU)** replaces everything lost. Three equivalent expressions:
\`MU = BD + E\`  (Eq. 14.11)
\`MU = CR × BD\`  (Eq. 14.12)
\`MU = E × CR ÷ (CR − 1)\`  (Eq. 14.13)

**Blowdown (BD)** is the concentrated water leaving the system. Related to the other variables:
\`BD = MU − E\`  (Eq. 14.15)
\`BD = MU ÷ CR\`  (Eq. 14.16)
\`BD = E ÷ (CR − 1)\`  (Eq. 14.17)

Equation 14.17 is the one an operator reaches for: knowing the evaporation and the cycles you want to hold, it gives the blowdown required. Use the **Cooling Tower** tool to compute these together.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.9–14.17, Fig. 14.27._`,

  'c-cool-202/m4': `## Drift and what total blowdown contains
**Total blowdown is not just the valve you open.** It is every route by which concentrated water leaves:

\`BD = BDᴄ + D + L\`  (Eq. 14.14)

- **BDᴄ** is the **controlled blowdown**, calculated to remove solids at the same rate the makeup introduces them.
- **D** is **drift**.
- **L** is **leakage**.

So the blowdown the operator actually valves is **BDᴄ = BD − D − L**. Confusing total with controlled blowdown is one of the commonest errors on a tower.

**Drift** is the fine droplets of water carried out of the tower through the **drift eliminators** in the plenum. Unlike evaporated vapour, drift is **liquid water carrying dissolved solids** — and any organisms in the water. Modern eliminators have improved from 0.005–0.02% down to as low as **0.0005%** of recirculation; the figure is usually in the tower specification. Where the specification cannot be found:
\`D = 0.0001 × R\`  (Eq. 14.18) — an approximation of **0.01% of R**.

## Leakage and its limit on cycles
**Leakage (L)** is circulating water lost through pump or valve leaks, once-through cooling of pump glands, compressor jackets or bearings, or simply because someone uses the cooling line to wash a floor. It is sometimes deliberate, usually accidental.

Leakage is corrosive to good practice. In some plants, **large miscellaneous usage of recirculating cooling water prevents operation above a concentration ratio of 1.2 to 1.5**. That severely limits economical chemical treatment and prevents effective water conservation. Finding and stopping leakage is often the cheapest water saving available.

## System volume, time per cycle and holding time index
**Holding volume (V)** is mostly the basin. Approximate it as the basin volume plus **20–30%** for pipes and equipment, adding more for open box condensers, jacketed vessels or holding tanks. Because systems vary, **this estimate can be very inaccurate** — a tracer study gives volume, blowdown and holding time index together.

**Time per cycle** is the time for water to make one trip around the loop:
\`t = V ÷ R\`  (Eq. 14.19)

**Holding time index (HTI)** is the time for any ion to dilute to **50% of its original concentration** — the **half-life** of a chemical added to the system:
\`HTI = 0.693 × V ÷ BD\`  (Eq. 14.20)

HTI governs treatment. A long HTI means a slug-dosed biocide or inhibitor **persists far longer** than the operator expects; a short one means it is flushed away before it acts.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14, Eqs. 14.14, 14.18–14.20._`,

  'c-cool-202/m5': `## Reading cycles ion by ion
Here is the diagnostic that separates a technician from an operator. Calculate the concentration ratio **for several individual ions**, not just conductivity. In an ideal system, **the CR of every ion is the same** — calcium, magnesium, chloride, sodium, alkalinity all concentrate together.

**Unequal cycles mean something is leaving the water.** If the CR for **calcium and alkalinity are more than 10% below the CR for magnesium**, then **calcium carbonate is probably precipitating** in the cooling system — scaling that no single conductivity reading would have revealed.

Before blaming scale, check the chemical feeds, because dosing skews cycles too:
- **sulfate CR raised** by sulfuric acid dosing, or by SO₂ in the plant atmosphere;
- **alkalinity CR depressed**, because acid destroys alkalinity;
- **chloride CR raised** by chlorination.

Used this way, the ion balance is an early-warning instrument.

## Worked example: a full water balance
A tower runs at **R = 500 m³/h**, hot return **38 °C**, cold basin **30 °C**, system volume **V = 300 m³**, target **CR = 5**, negligible leakage. Work it with the **Cooling Tower** tool.

- Range: \`ΔT = 38 − 30 = 8 °C\`
- Evaporation (f = 0.85): \`E = 0.85 × 500 × 8 × 4.1868 ÷ 2300 = 6.19 m³/h\`
- Total blowdown: \`BD = E ÷ (CR − 1) = 6.19 ÷ 4 = 1.55 m³/h\`
- Makeup: \`MU = BD + E = 7.74 m³/h\`  — cross-check with Eq. 14.13: \`6.19 × 5 ÷ 4 = 7.74\` ✓
- Drift: \`D = 0.0001 × 500 = 0.05 m³/h\`
- Controlled blowdown: \`BDᴄ = 1.55 − 0.05 = 1.50 m³/h\`
- Time per cycle: \`t = 300 ÷ 500 = 0.6 h\`
- Holding time index: \`HTI = 0.693 × 300 ÷ 1.55 = 134 h\`

**Sanity-checks:** evaporation is 1.2% of recirculation — about right for an 8 °C range. Makeup (7.74) exceeds evaporation (6.19), as it always must. And an HTI of 134 hours means a chemical dosed today is still at half strength in five and a half days — plan the biocide schedule accordingly.

## Ambient air and other tower problems
A cooling tower **scrubs the air** it pulls through, handling roughly **900–1800 m³ of air per cubic metre of water**. Whatever is in that air ends up in the water.

In arid regions and dust-storm areas, or in plants with dirt roads, open ore, coal, lime or limestone storage, the airborne solids are **as damaging as silt** and demand **side-stream filtration**. Lime and limestone dust can **dramatically upset a scale control programme**. Acidic or alkaline gases in the plant atmosphere shift tower pH and alkalinity, and will show up in your ion balance long before anyone connects it to the air.

_Source: The Nalco Water Handbook, 3rd ed., Ch.14 — concentration ratio (Table 14.3), ambient air effects._`,

  /* ───── COOL-301 — Optimisation & Cycle Management ───── */

  'c-cool-301/m1': `## How far can you push cycles?

Limits set by chemistry of make-up water + chemistry of programme:

### CaCO₃ scaling
Most common limit. Cycle limit set by LSI < +2.5 (polymer-supported) or +1.5 (no polymer).

### Silica
SiO₂ ceiling 150 mg/L (some chemistry to 180). For makeup with 30 mg/L silica, max cycles = 5.

### Chloride
Chloride pits stainless steel and Cu alloys, and the limit depends on the metal. As a rule of thumb keep recirculating Cl⁻ below about 200 mg/L for 304 stainless steel and 1 000 mg/L for 316, less when hot or under deposits. Only a system without stainless steel can go to about 1 500. Confirm with the equipment maker.

### Calcium × sulfate
Ca × SO₄ < 500 000 (mg/L)² — calcium sulfate solubility limit.

### Conductivity
Above 4 000–5 000 µS/cm, conductivity risks corrosion of Cu, Zn, and galvanised steel. Above 5 000, condenser tube life shortens noticeably.

## Acid feed for cycle bump

Adding acid (typically sulfuric or hydrochloric acid) lowers alkalinity, drops pH, shifts CO₂ equilibrium, allows higher Ca × HCO₃ before LSI exceeded.

Dose: typically 2–10 mg/L acid (as 100 %), driven by pH controller. For each 0.1 unit pH drop, LSI drops 0.1.

But acid feed has risks:
- Localised low-pH spots = corrosion
- Pump failure → pH crashes → severe corrosion
- Operator must understand the chemistry and the alarm response

## Polymer support

Phosphonate + polyacrylate dose at 10–20 mg/L active raises the scaling threshold by 1–2 LSI units. Programmes are typically dosed at 80–150 mg/L of formulated product, which delivers roughly 10–20 mg/L of active.

## When you've gone too far

Symptoms of cycle-overshoot:
- White scale crust on tower fill
- Increasing condenser approach temperature (insulation)
- Pump head climbing (deposits)
- Drop in inhibitor residual at constant feed (over-saturation precipitates inhibitor too)

Pull back 10 % cycles, watch for recovery.

_Source: Nalco Water Handbook Ch 18; Hadron LSI Calc; AWT Technical Reference._`,

  'c-cool-301/m2': `## Why filter the recirc

Cooling water picks up:
- Air-borne dust through fan stack
- Deposits sloughing off heat exchangers
- Sand / silt entering from process leaks
- Biological debris from periodic shock biocide

Without filtration, this material settles in dead zones, breeds biofilm, fouls heat exchangers. Side-stream filtration treats 5–10 % of recirc continuously.

## Hydrocyclone

For coarse grit (> 50 µm, density > 1.5 g/cm³):
- No moving parts, low capital
- Needs pressure drop to work (typically 0.3–1.5 bar)
- Continuous reject stream (~2 % of treated flow)

Cheap and effective for low solids loading.

## Multimedia filter

Same as drinking-water multimedia (anthracite + sand):
- Effective on 5–50 µm particles
- Backwash every 2–4 days
- Higher capital, lower operating pressure
- Removes biological + scale + grit

## Disposable cartridge

For polish (after multimedia or for trace particle):
- 1–10 µm cartridges
- Replace when ΔP > 1 bar
- Used after major cleaning event

## Cyclic operation

Side-stream filtration runs continuously, returning filtered water to basin or to specific HX zones. Backwash to drain (and out as part of blowdown), or in some installations to a recovery tank for solids dewatering.

## Sizing rules-of-thumb

Side-stream flow as % of recirculation:
- Low solids load (clean make-up, indoor system): 2–3 %
- Standard industrial: 5 %
- High solids load (open / dusty / biological): 10 %

For 1 200 m³/h recirc + 5 %, side-stream = 60 m³/h. A 60 m³/h multimedia filter sized at 15 m/h = 4 m² area, single vessel.

_Source: Nalco Water Handbook Ch 18; CTI bulletins on side-stream._`,

  'c-cool-301/m3': `## When is it good enough

Cooling tower blowdown can sometimes feed:
- Another (lower-quality) cooling tower
- A makeup-water RO system
- Dust suppression / irrigation
- A boiler feed pretreatment (rare)

Quality screen — blowdown is acceptable if:
- TDS < 5 000 mg/L
- Hardness manageable for downstream RO antiscalant
- No biocide residual that would damage RO membranes
- For dust suppression or irrigation: spray can carry Legionella, so disinfect and test first, keep people out of the spray, and check that your water-use authorisation allows it
- COD low (no oily / organic carry-over)

## Pre-treatment for second pass

If blowdown feeds RO:
- De-chlorinate (SBS or GAC) to remove residual oxidant
- Antiscalant for the new chemistry
- Check biocide compatibility (some membrane-friendly biocides exist)

## Operator practice

- Auto-divert valve based on conductivity / chemistry
- Storage tank between primary and secondary use to buffer batch chemistry
- Monthly verification analysis at the secondary use point
- Loop check — blowdown reuse should not loop back into the make-up sample without isolation

## Economic case

Typical SA municipal water cost R 25–35/m³. RO permeate from blowdown costs R 8–15/m³. For a facility producing 5 m³/h blowdown × 8 000 h, that's 40 000 m³/y × R 20 = R 800 000/y saving.

But operating complexity rises — three water-chemistry programmes to manage instead of one. Worth it only at scale.

## A real-world example

A typical hybrid scheme polishes cooling-tower blowdown through softening and RO, and returns the permeate as make-up to a second tower. Whether it pays depends on the water tariff, the effluent charge, and the blowdown quality, so run the numbers for your own site.

_Source: Nalco Water Handbook — Reuse chapter; Hadron Sustainability projects._`,

  'c-cool-301/m4': `## A repeatable annual audit

Once a year, formal audit of the chemical programme:

### Cost dimension
- Total chemistry cost / m³ make-up
- Total cost per unit of heat rejected (R per MWh, or R per m³ of make-up)
- Compare cost to industry benchmark

### Performance dimension
- Corrosion rate (coupons): mild steel mpy, copper mpy
- Heat-transfer KPI (approach trending up?)
- Microbiology: HPC, Legionella, ATP rapid test
- Scale inspection (visual + scrape sample to lab)

### Compliance dimension
- HSE / OHS records up to date
- Legionella monitoring per SANS 893
- Effluent permit for blowdown
- Chemical SDS on file + accessible

### Operational dimension
- Daily / weekly / monthly logs complete
- Calibration records on instruments
- Operator training records
- Service reports from chemical supplier

## Output

The audit produces a 3-page report:

1. Findings (good + bad) — with photos, data
2. Recommendations — prioritised by impact + cost
3. Action plan — owners, dates, KPIs

## Continuous improvement KPIs

Track quarter-on-quarter:
- Cycles operated (higher is better, until something fails)
- Mild-steel corrosion rate (lower)
- Chemical cost per m³ recirc (lower, while corrosion holds)
- HPC trend (stable low)

If KPIs all improve simultaneously, you have a great programme. If one improves at the cost of another, programme is being mis-pushed.

## When to switch chemistry suppliers

Red flags: corrosion rate creeping up, biofouling cleaning interval shortening, condenser approach climbing, daily-test complaint queue from the operator. Re-tender; modern chemistry has come a long way and old programmes (old polyphosphate-zinc, no fluorescent tracer) are well past their prime.

_Source: Nalco Water Handbook Ch 18; AWT — Cooling Water Audit Standard._`,

  /* ───── COOL-302 — Cooling System Deposition & Corrosion ───── */

  'c-cool-302/m1': `## Nucleation and crystal growth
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

## Kinetics versus thermodynamics
A solution seeks the lowest energy state, and a solid scale is often lower in energy than the dissolved ions — that is the **thermodynamic** case for scaling. But some minerals form **very slowly** even when energetically favoured. That is the **kinetic** aspect.

The classic illustration: **quartz has a much lower solubility than amorphous silica, yet quartz will never occur in a cooling system** because its rate of formation is so slow. The distinction is not academic. It is the basis of the whole control strategy: **manage system conditions to minimise the thermodynamic driving force, and use inhibitors to slow the kinetic rate** of formation and growth.

## Ageing, adherence and the corrosion link
Scale that precipitates rapidly forms a relatively **porous structure, easily removed with little mechanical effort**. But **ageing changes it**: through dissolution, redeposition and regrowth, scale **hardens and becomes denser**. Older deposits are **more adherent and difficult to remove**, and **ageing is accelerated on heat transfer surfaces**.

Adherence is governed chiefly by **surface roughness**. Consequently **adherent scale forms more readily on corroding surfaces than on non-corroding ones**, and corrosion by-products mix into the forming scale, **increasing the adhesion of the mixture**. Easily corroded metals accumulate **significantly more deposit** than metals that do not corrode.

This is the coupling at the heart of the course: **corrosion breeds deposits, and deposits breed corrosion.** They cannot be managed separately.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 — Cooling Water Deposition (nucleation, crystal growth, phase transitions, adherence)._`,

  'c-cool-302/m2': `## Concentration, pH and CO₂ stripping
Evaporation concentrates sparingly soluble compounds — that is what a tower does. Layered on top of it, **pH has a significant effect**: as pH rises, so does the scaling potential of most common cooling water scales, including **calcium carbonate, calcium and zinc phosphates, zinc hydroxide and magnesium silicate**.

The tower drives its own pH up. Air–water contact **strips CO₂ from carbonate-buffered water**, raising pH and shifting the balance of **bicarbonate (HCO₃⁻) toward carbonate (CO₃²⁻)**. If **concentration ratio and pH are not controlled**, this shift alone can produce scale.

Low pH is no refuge either: **low pH excursions accelerate corrosion**, producing soluble corrosion products that then promote scale formation.

The other drivers to watch:
- **Process leakage** — causes fouling and raises pH, making scale-forming minerals less soluble.
- **Corrosion control chemicals** — cathodic inhibitors such as **phosphate or zinc can themselves scale** when misapplied, precipitating calcium phosphate or zinc compounds.
- **Water quality** — microbial growth and suspended solids increase deposition potential.
- **Operational variability** — poor cycles control, changing makeup composition, poor inhibitor dosage.
- **Inhibitor overdose** — **overdosing some inhibitors causes scale**.

## Temperature and inverse solubility
Most substances dissolve better when hot. Many cooling water scales do the opposite.

- **Inversely soluble** minerals are **less soluble at high temperature**, so they precipitate **in the heat exchangers**.
- **Directly soluble** minerals are less soluble when cold, so they precipitate **in the cooling tower fill**.

Either way the consequence is a loss of efficiency — of **heat transfer** in the exchanger, or of **water and air flow** in the tower. Knowing which type of mineral you carry tells you **where to go looking**.

It is the **skin temperature of the heat transfer surface**, not the bulk water temperature, that governs deposition of some minerals — which is why a fouled, hot-skinned exchanger fouls faster still.

## Ionic strength, ion pairing and coprecipitation
Three effects that the simple indices do not capture:

**Ionic strength.** High TDS made up of ions that **do not precipitate** — sodium, potassium, chloride — **extends the solubility of some scaling salts such as calcium sulfate**. High-TDS systems benefit most. Conversely, **high suspended solids increase scale potential** by adding **nucleation sites**.

**Ion pairing.** Certain ions form soluble pairs that **decrease** the deposition potential of other salts. Add magnesium chloride, and the solubility of Ca²⁺ **increases**, because more soluble **MgCO₃ and Mg(HCO₃)₂ ion pairs** form. The pairing is a weak association, but the effect is real — and it is the **opposite of the common ion effect**.

**Coprecipitation.** An ordinarily soluble mineral is captured by a scale that is precipitating. **Silica precipitates with calcium carbonate, magnesium hydroxide, zinc hydroxide or ferric hydroxide** even when silica sits **below** the level at which SiO₂ precipitation would be expected. Phosphates likewise deposit on precipitating iron hydroxide floc.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 — factors affecting scale formation, ionic strength, ion pairing, coprecipitation, effect of system pH._`,

  'c-cool-302/m3': `## The Langelier and Ryznar indices
A variety of empirical and theoretical indices have been used to predict the probability of mineral scale. The two classics both rest on **pHs**, the pH at which the water would be **saturated** with calcium carbonate.

**Langelier Saturation Index:**
\`LSI = pH − pHs\`  (Eq. 15.3)
- **LSI > 0** → scaling
- **LSI ≤ 0** → non-scaling

**Ryznar Stability Index:**
\`RSI = 2 × pHs − pH\`  (Eq. 15.4)
- **RSI > 6.0** → corrosive
- **RSI < 6.0** → scaling

Note that pHs itself is obtained from the water analysis — calcium, alkalinity, total dissolved solids and temperature — and is normally reported by the laboratory or computed by the **LSI & RSI Index** tool.

## Worked example: when the indices disagree
A cooling water is measured at **pH 8.3**, and the laboratory reports **pHs = 7.5**. Compute both.

- \`LSI = 8.3 − 7.5 = +0.8\` → above zero → **scaling**
- \`RSI = (2 × 7.5) − 8.3 = 15.0 − 8.3 = 6.7\` → above 6.0 → **corrosive**

**The two indices contradict each other on the same water.** The arithmetic is correct in both cases; neither is a mistake. This is not a curiosity — it is the lesson. Treat each index as a **direction of travel**, not a verdict, and never make a treatment decision from an index alone.

**Sanity-check:** both results depend entirely on pHs. Since pHs is derived only from calcium, alkalinity, TDS and temperature, both indices are blind to every other scaling species in the water.

## Why indices mislead on cooling towers
The Nalco Handbook is blunt about this: **simple indices are rules of thumb and should seldom be applied to cooling tower systems.** They are considered largely obsolete alongside modern computer models. The specific failings:

- they **ignore or severely limit temperature effects**;
- they **ignore or severely limit ionic strength effects** — so the calcium sulfate solubility gain in a high-TDS tower is invisible to them;
- they **address only calcium carbonate**, and say nothing about calcium phosphate, zinc compounds, magnesium silicate or silica;
- they **take no account of ion pairing**, the effect that raises calcium solubility in real water.

Use them, by all means — they are cheap and quick, and they will tell you which way a water is leaning. But confirm against your water treatment programme, the exchanger inspections, and the ion balance from COOL-202 before you act.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15, Eqs. 15.3–15.4 and the stated limitations of scaling indices._`,

  'c-cool-302/m4': `## The corrosion cell
Corrosion is electrochemical. **Metal dissolves at the anode, and oxygen is reduced at the cathode**, with electrons flowing between them through the metal and ions through the water. The **anode gains a more positive potential by losing electrons**.

Geometry decides the damage. When a **small anode** is coupled to a **large cathode**, all the current concentrates on a tiny area of metal, and a **deep pit** forms at the anode. A large anode and small cathode spreads the same current thinly as general wastage. This is why **localised attack is far more dangerous than uniform corrosion** at the same overall rate: the metal loss is concentrated where it can perforate a tube.

## Carbon steel
Mild or carbon steel is **one of the most economical materials** for cooling systems, and one of the **most easily corroded in oxygenated water**.

Its behaviour is dominated by **pH and temperature**:
- **significant corrosion at low pH** (acid conditions);
- the corrosion rate **drops as pH rises above 8.5**;
- corrosion **increases again at very high pH** (caustic conditions above pH 12);
- like any chemical reaction, corrosion **increases with temperature** — so **high-heat-flux or high-temperature exchangers suffer greater metal loss than transfer piping**.

Its corrosion products are **brown or orange iron oxides**. These can go either way: they may form a **protective oxide film** that limits further attack, or a **porous, non-protective deposit**. Soluble iron in the water also deposits as non-protective iron oxide. With the right inhibitor and concentration, a **dense passive film** forms on the steel surface — which is why an effective steel inhibitor plus good system control repays itself in exchanger life.

## Copper alloys and galvanic effects
Copper alloys — **admiralty brass** (copper, zinc, tin, and antimony or arsenic) in tower exchangers, **cupro-nickel** in large utility condensers — are **more resistant to oxygenated water than carbon steel**, but they sit **on the borderline between immunity and active corrosion**. **Oxidising agents such as halogens can push copper alloys into the corrosive state**, so **chlorination of cooling water can increase copper corrosion**. Corrosion is also influenced by **dissolved CO₂, chloride and ammonia**, and **precipitation of manganese dioxide can induce localised corrosion**.

Copper produces far fewer corrosion products than steel, because **cupric ions (Cu²⁺) are much more soluble than ferric ions (Fe³⁺)**. But that solubility is itself the hazard: **dissolved copper — from the makeup water or from corrosion — plates onto less noble metals such as steel or aluminium, setting up galvanic corrosion** on those surfaces. A copper problem becomes a steel problem.

Stainless steels resist corrosion through **11% or more chromium** in the alloy.

_Source: The Nalco Water Handbook, 3rd ed., Ch.16 — Cooling System Corrosion (corrosion cell, carbon steel, copper alloys, stainless steel)._`,

  'c-cool-302/m5': `## Under-deposit and microbiologically influenced corrosion
Any deposit on a metal surface — scale, silt, corrosion product or biofilm — creates the conditions for **under-deposit corrosion**. Beneath it, water stagnates, oxygen is depleted relative to the surrounding surface, and the covered patch becomes a small anode against a large cathode. That is the pitting geometry from the previous module, created by the deposit itself.

**Microbiologically influenced corrosion (MIC)** is the biological version. Even the name is contested — some hold that corrosion is **induced** by organisms, others that it is only **influenced** by them — but the outcome is not in doubt: a biofilm establishes differential aeration and local chemistry that drives localised attack beneath it.

The practical rule follows directly from module 1: **deposits and corrosion reinforce one another.** Deposit control is corrosion control.

## Flow velocity and hydrodynamics
Deposition is a **steady-state balance** between scale-forming processes — surface precipitation and particle agglomeration — and scale-removal processes — **shearing and sloughing**. The rate of removal by shear depends directly on **flow velocity**.

Below about **0.6 m/s (2 ft/s)** in exchanger tubes, flow becomes **non-turbulent or laminar**. A **very low velocity boundary layer** of water forms next to the metal. Two consequences follow:
- **less efficient convective heat transfer**, and therefore
- **higher surface temperatures** — which, for inversely soluble minerals, means more scale.

And with little shear, nothing sloughs off. Low flow is thus a scaling problem, a heat transfer problem and, through under-deposit attack, a corrosion problem.

## Monitoring: coupons and acceptable rates
Corrosion is measured with **coupons** — pre-weighed metal specimens exposed in the circulating water, then cleaned and re-weighed to give an average metal loss over the exposure period. Record results in **LIMS** and trend them.

The accepted targets for a properly controlled programme:
- **Carbon steel** — generally considered acceptable below **3 mpy (76 µm/y)**.
- **Copper alloys** — general corrosion rates below **0.2 mpy (5 µm/y)**, achievable **if the surfaces are kept clean**.

Two cautions when reading a coupon. First, it reports an **average** rate over the whole coupon; a low average can still hide **deep localised pitting**, so inspect the coupon surface, do not just read the number. Second, a coupon reports the **past exposure period**, not today — pair it with the continuous indicators (pH, cycles, inhibitor residual, halogen residual) from the **Cooling Tower** tool.

_Source: The Nalco Water Handbook, 3rd ed., Ch.15 (flow velocity and hydrodynamics); Ch.16 (microbiologically influenced corrosion, carbon steel and copper alloy corrosion rates)._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 6 — BOILER WATER
     ════════════════════════════════════════════════════════════════ */

  /* ───── BOIL-101 — Boiler Water Chemistry ───── */

  'c-boil-101/m1': `## The four water-side enemies

A steam boiler runs at high temperature, high pressure, with constant evaporation that concentrates whatever is in the feedwater. Four damage mechanisms dominate:

### Hardness scale
Ca²⁺ + Mg²⁺ entering with feedwater concentrate in boiler water and precipitate as CaCO₃, CaSO₄, MgSiO₃ on the hot tube side. 1 mm of scale can raise tube metal temperature 50–100 °C → tube failure. Hardness in feedwater must approach zero.

### Dissolved oxygen
Causes pitting. Even 50 ppb O₂ causes localised pinhole failures over months. The target out of a deaerator is therefore 7 ppb or less, and a chemical scavenger removes the rest (see BOIL-201 m3).

### Silica
Volatile under high-pressure boiler conditions, carries over with steam, deposits on superheater + turbine blades. Boiler-water silica limits drop with pressure: 150 mg/L below 20 bar, 20 mg/L at about 60 bar, and 2 mg/L or less above 70 bar (see m2).

### Organics
Foam, carry-over of liquid into steam, and decomposition products in superheaters. Modern feedwater specs limit TOC to single ppm.

## Why hardness must approach zero

A 100 t/h boiler that runs all year evaporates 100 × 24 × 365 = 876 000 t of water. If feedwater carries even 5 mg/L hardness:

  876 000 t × 5 g/t = 4 380 kg of hardness entering per year

That's more than 4 t of potential scale per boiler. Either the softener / demin must deliver < 0.5 mg/L hardness, or the chemical programme must hold what gets through in suspension.

## Carry-over

Volatile species (silica, ammonia, organic acids) and entrained droplets cross from boiler water into steam. Steam should be analysed for:
- Silica < spec (depends on pressure)
- Sodium (cation conductivity surrogate)
- Conductivity (carry-over indicator)

_Source: ABMA Recommended Boiler Water Limits; ASME Consensus on Boiler Water Quality; Nalco Water Handbook Ch 11–13._`,

  'c-boil-101/m2': `## Pressure tiers

Limits for boiler water tighten dramatically with pressure. ABMA / ASME guidelines simplified:

### Low-pressure (< 20 bar / 300 psig)

| Parameter | Limit |
|---|---|
| Total alkalinity | ≤ 700 mg/L CaCO₃ (ABMA); ASME ≤ 350 |
| OH alkalinity | 100–500 |
| TDS | ≤ 3 500 |
| Silica | ≤ 150 |
| Feedwater iron | ≤ 0.1 |
| Feedwater hardness | ≤ 0.3 |

Forgiving regime — most industrial process boilers.

### Medium-pressure (20–40 bar / 300–600 psig)

| Parameter | Limit |
|---|---|
| Total alkalinity | ≤ 600 (20–31 bar); ≤ 500 (31–41 bar) |
| TDS | ≤ 3 000 (20–31 bar); ≤ 2 500 (31–41 bar) |
| Silica | ≤ 90 (20–31 bar); ≤ 40 (31–41 bar) |
| Feedwater iron | ≤ 0.05 (20–31 bar); ≤ 0.03 (31–41 bar) |
| Feedwater hardness | ≤ 0.3 (20–31 bar); ≤ 0.2 (31–41 bar) |

Tighter feedwater spec, demin or RO-prepared make-up.

### High-pressure (> 40 bar / 600 psig)

Limits keep tightening as pressure rises:

| Drum pressure | TDS | Total alkalinity | Silica |
|---|---|---|---|
| 41–52 bar | ≤ 2 000 | ≤ 400 | ≤ 30 |
| 52–62 bar | ≤ 1 500 | ≤ 300 | ≤ 20 |
| 62–69 bar | ≤ 1 250 | ≤ 250 | ≤ 8 |

Above 69 bar the limits fall sharply (silica to 2 mg/L or less, with very low dissolved solids), and they depend on the steam purity that the turbine needs. Follow the boiler maker's limits.

Feedwater iron and hardness must be very low at these pressures (iron ≤ 0.025–0.02 mg/L; hardness ≤ 0.2 mg/L at 41–52 bar, falling to ≤ 0.05 mg/L at 62–69 bar). That means demineralised make-up, and volatile or low-solids chemistry at the top of the range.

### Supercritical (> 220 bar)

Polishing demin + condensate polish + AVT (all-volatile treatment) or OT (oxygenated treatment, the usual choice; see BOIL-201 m2). Power-plant operators only.

## pH targets

The right pH depends on the treatment programme as well as on the pressure. These are typical ranges, not set points. Follow the control range that your treatment supplier sets for your programme and your boiler.

- Low pressure: 10.5–11.5 (alkaline phosphate-pH curve)
- Medium pressure: 9.5–10.5 on programmes that run at a lower pH. A phosphate-residual programme with free hydroxide runs higher, at 10.5–11.5 (see BOIL-201 m2)
- High pressure: 9.0–9.5 (AVT)
- Cu-bearing alloy systems: 8.8–9.2 to protect copper

## Why higher pressure is unforgiving

At higher pressure / temperature:
- Solubility limits drop sharply (silica)
- Volatility increases (silica, NH₃)
- Tube heat flux rises (deposit insulation matters more)
- Cleaning and inspection windows shrink (downtime is enormous cost)

_Source: ABMA Recommended Limits; Nalco Water Handbook Ch 12._`,

  'c-boil-101/m3': `## Why sample handling is a high bar

Boiler water is hot (up to 350 °C in HP boilers) and highly alkaline. Sample lines must:

- Cool to < 25 °C before reaching analyser (heat exchanger required)
- Not flash-evaporate (pressure-reduce slowly)
- Use proper materials (316L SS, no copper / brass)

A bad sample (flash-evaporated, hot, contaminated) gives values that may be 50 % wrong.

## The cooled-sample station

A dedicated cooler for boiler-water sampling:

- 1/4" or 3/8" tubing from sample tap
- Stainless-steel tube-in-shell heat exchanger (cooling water on shell side)
- Pressure-reducing orifice or back-pressure regulator
- Continuous flow ~ 500 mL/min
- Sample taken at the cooled outlet

## What to test

- pH (cooled sample, glass electrode)
- Conductivity (specific + cation conductivity)
- Total alkalinity (M / P, by titration)
- Hardness (EDTA titration)
- Silica (molybdate-blue colorimetric)
- Phosphate residual (programme-dependent)
- Iron (where corrosion concern)

## Cation conductivity

Cooled sample passed through a cation-exchange column converts all dissolved salts to their acid form. Measured conductivity then reflects total anion content (Cl⁻, SO₄, NO₃, organic acids) — sensitive way to detect carry-over from condenser leak or organic contamination.

Target < 0.2 µS/cm in HP boiler systems. Climbing trend = leak.

## Storage and hold times

Boiler-water samples for off-line lab analysis:
- HDPE bottles (no metal; glass adds silica to the sample)
- Cooled to < 5 °C
- pH: measure on site at once, because it drifts as the sample stands (see OPS-202 m1)
- Hold time ≤ 24 h for alkalinity
- ≤ 7 d for chloride / sulfate / silica
- Keep silica samples cold but do not freeze them, because frozen silica drops out of solution

_Source: ASME Guide to Steam Sampling; Nalco Water Handbook Ch 11._`,

  /* ───── BOIL-201 — Pretreatment, Internal Treatment & Steam ───── */

  'c-boil-201/m1': `## The pretreatment ladder

Feedwater quality determines internal treatment requirement. Climb the ladder until quality matches boiler pressure tier:

### Softener (Na-form ion-exchange)
Removes Ca + Mg, swaps for Na. Capacity typically 40–60 g of hardness (as CaCO₃) per litre of resin per regeneration, depending on the salt dose. Regenerated with NaCl brine. Effluent hardness < 1 mg/L.

Use when: low-pressure boiler (< 20 bar), abundant brine disposal, raw water hardness < 500 mg/L.

### Dealkaliser (chloride-form ion-exchange)
Removes HCO₃⁻, swaps for Cl⁻. Used after softener. Drops alkalinity (and CO₂ in steam → condensate corrosion).

Use when: medium-pressure boiler with high-alkalinity feedwater; high condensate return rate where CO₂ is a corrosion driver.

### Demineraliser (cation + anion + mixed bed)
Removes everything ionic. Strong-acid cation in H-form + strong-base anion in OH-form. A two-bed plant gives 1–10 µS/cm; a mixed-bed polisher brings that under 0.2 µS/cm.

Use when: HP boiler (> 40 bar), TDS specification < 250 mg/L feedwater.

### RO + EDI (electrodeionisation)
Modern alternative to demin. RO removes 98–99 % of TDS; EDI polishes to < 1 µS/cm continuously without chemical regen.

Use when: HP / supercritical boiler; low waste-stream tolerance; lower OpEx than demin over life.

## The feedwater spec

Three tiers commonly specified:

- **Softened**: hardness < 1, alkalinity unchanged
- **Demin**: conductivity < 5 µS/cm (specific), < 0.2 µS/cm (cation conductivity)
- **Polished demin**: < 0.1 µS/cm (cation conductivity)

A new boiler installation should match feedwater treatment to the boiler pressure with one tier of headroom — it avoids problems later, when the water chemistry drifts.

_Source: Nalco Water Handbook Ch 11–13; Hadron RO Performance calc._`,

  'c-boil-201/m2': `## The internal-treatment programmes

Internal treatment (chemicals dosed _into_ the boiler / feedwater) controls residual hardness, alkalinity, dispersion, and corrosion:

### Phosphate treatment
Classic LP / MP programme:
- Trisodium phosphate (Na₃PO₄) + sodium hydroxide doses
- pH-PO₄ curve held within an envelope (avoids both caustic gouging and acidic conditions)
- Phosphate reacts with residual hardness → calcium phosphate sludge → suspended → blowdown

For low- and medium-pressure boilers the usual programme is a phosphate residual: pH 10.5–11.5 and PO₄ 30–60 mg/L, with free hydroxide present. High-pressure boilers use coordinated phosphate-pH control instead, at much lower phosphate levels, as the next section explains.

That pH range belongs to the phosphate-residual programme only. Other programmes run at a different pH, which is why BOIL-101 m2 also lists a lower range for medium pressure. Follow the control range that your treatment supplier sets for your programme.

### All-volatile treatment (AVT)
HP and supercritical:
- Only volatile species (NH₃ for pH; hydrazine, carbohydrazide or DEHA for O₂ where the programme is a reducing one)
- No solids in boiler water → no carry-over of solids in steam
- Demands polished water (no hardness, near-zero TDS)

### Polymer / chelant (low-pressure, alternative)
- Polymeric dispersant + chelant (EDTA, NTA, polyacrylate)
- No phosphate → simpler chemistry
- Operating cost slightly higher
- Used where phosphate scaling has been a recurring problem

## Coordinated phosphate envelope

Plot PO₄ vs pH; the operating envelope is bounded:

- Above by Na/PO₄ ratio < 3 (avoids free caustic)
- Below by Na/PO₄ ratio > 2.6 (avoids acid phosphate)

Operating outside the envelope = caustic gouging (above) or acidic phosphate attack (below). Both eat tubes.

## AVT(R) vs AVT(O)

- **AVT(R)** — reducing AVT, with a scavenger such as hydrazine or carbohydrazide. Use it where the feedwater system contains copper alloys, which need reducing conditions.
- **AVT(O)** — oxidising AVT, normally with no scavenger. For all-steel systems only. A trace of oxygen, about 5–10 ppb at the economiser inlet (some guidance allows up to 30 ppb), builds a tighter oxide layer and lowers flow-accelerated corrosion.
- **Oxygenated treatment (OT)** — oxygen is dosed on purpose, about 30–150 ppb in once-through units. The usual choice for supercritical boilers. It needs an all-steel system, condensate polishers and extremely pure feedwater.

## Polymer dispersants

Even in phosphate-pH systems, a polyacrylate or sulfonated copolymer at 5–15 mg/L holds suspended scale-precipitate in dispersion until blowdown carries it out. Without the polymer, scale falls onto the tube surface.

_Source: Nalco Water Handbook Ch 11 and 33; EPRI feedwater chemistry guidelines._`,

  'c-boil-201/m3': `## Mechanical removal first

Dissolved oxygen comes in with feedwater. Two-stage removal:

### Tray deaerator
Vertical column with stack of trays. Steam injected at base, feedwater cascades over trays. Steam strips O₂ + CO₂ out of water. Vent at top releases gas.

Performance: O₂ < 7 ppb, CO₂ < 1 ppm in deaerated water.

Sizing: HRT 10–15 min in storage compartment below trays. Steam consumption 1–2 % of feedwater flow.

### Spray deaerator
Vertical column with spray nozzles. Water atomised, contacts steam. More compact than tray, slightly less efficient.

Performance: O₂ 7 ppb or less, the same target as a tray deaerator.

## Chemical scavenger (removes the last traces)

After mechanical deaeration, residual O₂ is reduced chemically:

### Sulfite (Na₂SO₃)
- Reaction: 2 Na₂SO₃ + O₂ → 2 Na₂SO₄
- Stoichiometric: 7.9 g sulfite per g O₂
- Practical control: feed sulfite to the deaerator storage section, and hold a residual of 30–60 mg/L SO₃ in the boiler water (low-pressure boilers)
- Cheap, fast-acting at hot temperatures
- Limit: produces TDS (sulfate) — restricted in HP boilers
- Catalysed by cobalt for faster kinetics

### Hydrazine (N₂H₄)
- Reaction: N₂H₄ + O₂ → 2 H₂O + N₂
- Stoichiometric: 1 g per g O₂
- Volatile (carries to steam), no TDS contribution
- Toxicity / carcinogen — being phased out
- Still used in HP boilers in some regions

### DEHA (diethylhydroxylamine)
- Reaction: similar to hydrazine
- Lower toxicity than hydrazine
- Volatile, helps condensate corrosion (acts as filming agent precursor)
- Common modern replacement

### Carbohydrazide
- Volatile, hydrazine-like reactivity, lower toxicity
- Used in HP / supercritical AVT programmes

## Residual O₂ targets

Measured in the feedwater **before** the scavenger is added:

| Equipment | O₂ leaving it |
|---|---|
| Deaerator | 7 ppb or less, at any boiler pressure |
| Deaerating heater | up to about 40 ppb |
| Hot feed tank only (small low-pressure boilers) | far higher; it depends on the tank temperature |

The scavenger must remove whatever is left, so that no measurable oxygen reaches the boiler. 50 ppb is not a safe target at any pressure. If a deaerator gives more than 7 ppb, check its temperature, pressure, vent and sprays before you raise the scavenger dose.

Units on AVT(O) or oxygenated treatment are the exception: they run with a small, controlled amount of oxygen (see m2).

## ORP-based scavenger control

Modern HP plants use ORP probes on deaerator outlet for closed-loop scavenger control. Target ORP −300 to −400 mV (reducing). Below = over-fed; above = under-fed.

_Source: Nalco Water Handbook Ch 9 and 10; ASME consensus feedwater limits, as given in UFC 3-240-13FN._`,

  'c-boil-201/m4': `## Volatile vs non-volatile alkalinity

Boiler water alkalinity comes from two sources:

- **Non-volatile** — Na₂CO₃, NaOH, Na₃PO₄. Stays in boiler. Builds via concentration cycles.
- **Volatile** — NH₃, amines. Vaporises with steam, distributes to condensate.

The condensate system needs volatile alkalinity for pH protection; the boiler water is fine on non-volatile.

## Neutralising amines

Volatile amines that protect condensate from CO₂-driven corrosion. CO₂ + H₂O → H₂CO₃ → drops condensate pH to 5.5 → corrodes steel pipes.

Amines neutralise H₂CO₃:
  R-NH₂ + H₂CO₃ → R-NH₃⁺ + HCO₃⁻

### Common amines
| Amine | DR (distribution ratio) | Use |
|---|---|---|
| Ammonia | 5–10 | HP, no Cu in system |
| Cyclohexylamine | 4 | LP-MP, broad coverage |
| Morpholine | 0.4 | Concentrates near deaerator (head-end protection) |
| DEAE | 1.7 | Mid-range condensate protection |

The DR (distribution ratio) determines how the amine partitions between steam and condensate. Multi-amine blends (high DR + low DR) protect both head-end and far-end of condensate system.

**Steam that touches food or humidifies rooms:** many amines, and hydrazine, are limited or not allowed there. Ask the supplier for a programme approved for that use, in writing.

## Filming amines

For aggressive conditions or where neutralising amines insufficient:

- Octadecylamine (ODA) — long-chain alkylamine
- Forms hydrophobic film on metal surface
- Physical barrier to water + CO₂ + O₂
- Dose 0.5–2 mg/L
- Used in cyclic / load-following plants where neutralising amine alone insufficient

## Setting amine dose

- Measure condensate pH at multiple points (head, mid, far)
- Target pH 8.5–9.0 across all points
- Mismatched pH (head 9.5, far 7.0) → wrong amine blend
- Adjust by switching the high-DR / low-DR ratio

## Condensate return

Returning condensate halves make-up water demand and dramatically reduces chemical cost. But:
- Risk of contamination from process leak
- Conductivity / cation-conductivity monitoring on returned condensate essential
- Auto-divert to drain when conductivity exceeds setpoint

_Source: Nalco Water Handbook Ch 13–14; Drew — Steam System Operations._`,

  /* ───── BOIL-202 — Mass Balance, Cycles & Blowdown Optimisation ───── */

  'c-boil-202/m1': `## Steam leaves, solids stay
A boiler is a separation device whether you intend it or not. Water is boiled and the vapour discharged at controlled temperature and pressure, and **as vapour leaves the boiling water, the dissolved solids originally in the water are left behind**.

The consequence is inescapable: **the boiler water left behind becomes increasingly concentrated**. Add fresh makeup, boil it, and the solids in that makeup join the ones already there. Left alone, the boiler water would concentrate without limit.

## What blowdown prevents — and what the limits are
Eventually concentration reaches a level where further concentration would **cause scale or deposits to form, or result in problems with steam quality or steam purity**. That highly concentrated water must be removed **to prevent scale deposition or corrosion**. This deliberate removal is **blowdown** — a planned loss of boiler water, replaced by makeup.

How concentrated is too concentrated? **Exact limits are impossible to determine.** Consensus guidelines exist, published by **ASME**, the **ABMA** and **Nalco**, with further references from **EPRI**, **VGB**, **VdTÜV**, the **BSI** and **JIS**. Each approaches the problem differently, so **recommended values differ depending on the source**.

Treat all of them as **suggested guidelines**. The actual boiler specification limits **must be established on an individual basis**, depending on the desired steam purity and the end use of the steam.

## Continuous, surface and bottom blowdown
Blowdown is not one thing, because the boiler holds two kinds of contaminant.

- **Continuous blowdown** is a steady bleed, and its line is **designed to remove soluble species efficiently**. It is **not optimised to remove particulate matter**.
- **Surface blowdown** — typically via a surface skimmer under conductivity control — removes **some particulate**, but it is **not isokinetically designed** to remove two-phase material (liquid plus solids).
- **Intermittent manual blowdown of the mud drum** exists precisely because of those gaps. Suspended material settles, and the bottom blowdown is what clears it.

A boiler is simply **not designed to remove suspended material effectively**; much of the iron reaching steam-generating surfaces **deposits there and never becomes available for removal by blowdown at all**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9 — Boiler Systems (steam generation, blowdown); Ch.11 — boiler iron transport._`,

  'c-boil-202/m2': `## Total makeup and the loss streams
Everything that leaves must be replaced. The top-level balance is:

\`TM = SL + CL + BL\`  (Eq. 9.1)

where **TM** is total makeup, **SL** steam losses, **CL** condensate losses and **BL** boiler water losses. Blowdown sits inside BL — which is why **every kilogram of blowdown is a kilogram of treated makeup you must buy, heat and treat again**.

## Feedwater, condensate and the deaerator
Feedwater is what the boiler actually receives, and it is assembled from three streams:

\`FW = MU + RC + DA − V\`  (Eq. 9.8)

- **MU** — makeup
- **RC** — returned steam condensate
- **DA** — deaerator heating steam
- **V** — deaerator vent loss

Returned condensate is the most valuable water in the plant: it is hot, and it is nearly free of dissolved solids. **The more condensate you return, the lower the feedwater solids, and the higher the cycles the boiler can safely hold.** Every condensate loss is paid for twice — once in fresh makeup, once in the extra blowdown its solids demand.

## Steam and returned condensate
Steam divides into what comes back and what does not:

\`S = RC + NRC\`  (Eq. 9.9)

where **NRC** is non-returned condensate — steam sent to process and lost, vented, or contaminated and discarded.

Reading Eqs. 9.1, 9.8 and 9.9 together gives the operator's picture. Steam goes out; some returns as clean condensate; the rest must be replaced with makeup, whose dissolved solids then concentrate in the boiler and must be blown down. **Blowdown is therefore governed by the quality of your makeup and the fraction of your condensate you get back.** Use the **Boiler / Steam** tool to assemble the balance.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Eqs. 9.1, 9.8, 9.9 (mass balance equations)._`,

  'c-boil-202/m3': `## Percent blowdown and percent makeup
Blowdown and makeup are usually expressed as a **percentage of feedwater**. (They can be calculated as a percentage of steam flow instead; this course uses the **feedwater convention** throughout.)

\`%BD = (100)(BD)/FW\`  (Eq. 9.2)
\`%MU = (100)(MU)/FW\`  (Eq. 9.3)

**Warning:** this differs from the cooling tower convention in COOL-202, where the concentration ratio is built on makeup and blowdown flows. Keep the two straight; the equations look similar and are not interchangeable.

Where flows are unknown — the usual case — the percentages come from chemistry instead:

\`%BD = (100)(TDS_FW)/TDS_BD\`  (Eq. 9.4)
\`%MU = (100)(TDS_FW − TDS_C)/(TDS_MU − TDS_C)\`  (Eq. 9.5)

where subscript C denotes condensate.

## Cycles of concentration
Cycles (COC) are simply the **reciprocal of the percent blowdown**:

\`COC = 100/%BD\`  (Eq. 9.6)

So 5% blowdown is 20 cycles; 4% is 25 cycles. Cycles can equally be read straight off a water analysis:

\`COC = boiler water concentration / feedwater concentration\`  (Eq. 9.7a)

## Calculating blowdown from steam flow
Steam flow is metered in most plants. **Blowdown rate is rarely metered**, most plants meter makeup, and only some meter feedwater. So the practical route is to get cycles from chemistry, then compute the rest:

\`COC = (S + BD)/BD\`  (Eq. 9.7b)
\`BD = S/(COC − 1)\`  (Eq. 9.7c)
\`FW = S + BD\`  (Eq. 9.7d)
\`FW = (S)(COC)/(COC − 1)\`  (Eq. 9.7e)

**Worked check.** A boiler makes **S = 10 000 kg/h** of steam at **COC = 20**:
- \`BD = 10 000 ÷ 19 = 526.3 kg/h\`
- \`FW = 10 000 + 526.3 = 10 526.3 kg/h\` — and Eq. 9.7e agrees: \`10 000 × 20 ÷ 19 = 10 526.3\` ✓
- \`%BD = 100 × 526.3 ÷ 10 526.3 = 5.0%\`, and \`COC = 100 ÷ 5.0 = 20\` ✓

One equation to avoid:
\`BD = FW − S\`  (Eq. 9.7f)
It is valid, but it **results in a higher error, because a relatively small number is calculated from the difference between two larger numbers, taken from two separate meters, both of which may be out of calibration**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Eqs. 9.2–9.7f._`,

  'c-boil-202/m4': `## The feedwater sample
Every chemistry-based blowdown calculation stands on two samples. Get either one wrong and the arithmetic is flawless and meaningless.

**The feedwater sample must be taken after all chemicals have been added to the system.** Sample upstream of the chemical feed and you measure a feedwater that never existed — one carrying fewer solids than the boiler actually receives. Since \`%BD = 100 × TDS_FW / TDS_BD\`, understating TDS_FW **understates the blowdown** you appear to need.

## The boiler water sample
**If conductivity is used to measure dissolved solids, the boiler water sample must first be neutralised before measuring the conductivity.**

The reason is chemical. Boiler water carries **hydrate (O) alkalinity**, and hydroxide is exceptionally conductive. Any hydrate alkalinity present will **greatly increase the conductivity of the sample**. The meter therefore reports a **falsely high TDS_BD**, and in Eq. 9.4 a high denominator produces a **low percent blowdown**.

Follow the consequence through to the plant floor. The sum gives 3% blowdown when the truth is 5%: the boiler water looks more concentrated than it really is. To bring the reading down, the operator (or a blowdown controller working from the same reading) opens the blowdown further. The boiler now blows down more than it needs to and runs at fewer cycles than it safely could. Every extra litre of blowdown throws away hot, treated water, so fuel, water and chemicals are wasted — all from an un-neutralised sample.

Ideally, **both the feedwater and the boiler water samples** are handled with this discipline, and the **Boiler / Steam** tool shows its TDS-based cycles and percent blowdown only after you tick both sample conditions.

## When TDS methods do not apply
There is a case where these equations simply cannot be used. Where the makeup is **demineralised or otherwise of high purity**, the **TDS in the feedwater is too low to measure accurately**, and dividing one unreliable small number by another gives nonsense.

For those systems, cycles are determined by **tracer methods** instead: an inert, soluble, non-volatile, accurately measurable species is fed to the feedwater until it reaches equilibrium, and cycles are derived from the relative tracer concentrations in feedwater and blowdown. The **Boiler / Steam** tool warns you to use the tracer method when feedwater TDS is below 5 mg/L. It does not switch over by itself: open the tracer section of the tool.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9 — sampling requirements for percent blowdown; Ch.33 — tracer determination of cycles._`,

  'c-boil-202/m5': `## Maximum concentration ratio
Cycles are not limited by one number but by **whichever species hits its boiler limit first**. For each species:

\`COC_max = boiler limit ÷ feedwater concentration\`

Compute it for every species you have a limit for — TDS, silica, alkalinity, and so on — and the **lowest answer governs**. That species is your **controlling factor**, and it alone sets the minimum blowdown: \`%BD = 100 ÷ COC_max\`.

This reframes optimisation entirely. You do not raise cycles by deciding to; you raise them by **finding the controlling species and removing it upstream**.

One rule to enforce alongside: maintain an **O (hydrate) alkalinity to SiO₂ ratio of at least 3:1** to inhibit silica deposition. Silica may be carried at higher levels **if there are no condensing turbines in the cycle**.

## Worked example: silica versus TDS
A boiler is fed from hot-lime-softened, ion-exchanged makeup. Boiler limits are **TDS 2000 mg/L** and **silica 30 mg/L**. Compute the maximum cycles each species allows:

- **TDS** — makeup 150, feedwater 75, boiler limit 2000 → COC_max = \`2000 ÷ 75 = 26.7\`
- **SiO₂** — makeup 3, feedwater 1.5, boiler limit 30 → COC_max = \`30 ÷ 1.5 = 20.0\`

**Silica is the controlling factor**, setting the maximum CR at **20**, i.e. \`%BD = 100 ÷ 20 = 5%\`. The water could have been concentrated **26.7 times** on TDS — so there is real incentive to reduce silica.

Now reduce makeup silica from **3 to 2 mg/L**, by adding **dolomitic lime rather than hydrated lime**, or magnesium oxide, in the hot lime softener. Feedwater silica falls proportionally to **1.0 mg/L**:
- silica now allows \`30 ÷ 1.0 = 30\` cycles;
- **TDS becomes the limiting factor** at **26.7** cycles;
- \`%BD = 100 ÷ 26.7 = 3.75%\`.

Blowdown drops from **5% to 3.75%** — a **25% reduction**. Depending on steam production, the availability of blowdown heat recovery and fuel costs, that can mean **sizeable fuel savings**, plus **reduced makeup water costs and blowdown sewer costs**.

**Sanity-check:** the limiting species **changed** when silica was relieved. Always recompute every species after an upstream change; relieving one constraint simply exposes the next.

## The cycles ceiling and blowdown heat recovery
Two closing constraints.

**The ceiling.** Despite whatever the TDS maximum permits, **industrial boilers — as opposed to utility units — should not be operated above 50 cycles of concentration.** Treat 50 as a hard stop regardless of what the arithmetic offers.

**The heat.** Blowdown leaves at boiler temperature and pressure, carrying **valuable heat**. In low-pressure units, or systems not producing large quantities of steam, blowdown is often simply **sewered**. In larger systems it is recovered: **flash tanks extract low-pressure steam** and send it to the **deaerator or lower-pressure processes**, and the **water leaving the flash tank still has considerable heat value** and can **preheat incoming makeup water**.

Where heat recovery exists, the fuel penalty of blowdown is partly recovered — so the fuel saving from reducing blowdown is **largest on boilers with no heat recovery at all**.

_Source: The Nalco Water Handbook, 3rd ed., Ch.9, Table 9.1 and blowdown heat recovery; Ch.11, Table 11.5 (50-cycle limit, silica/alkalinity ratio)._`,

  /* ───── BOIL-301 — Layup, Cleaning & Failure Analysis ───── */

  'c-boil-301/m1': `## Layup philosophy

Whenever a boiler is offline > 24 h, water-side corrosion accelerates dramatically. Air contact + residual water + hot metal = pitting + stress-corrosion cracking. A poor 6-month layup can erase 5 years of careful operation.

## Wet layup

For short-term offline (days to ~ 3 months) or where the boiler will return to service quickly:

- Fill the boiler completely with treated, deaerated water plus scavenger, so that no air space is left
- Maintain pH 9.5–10.5 with NaOH or amine
- Maintain reducing conditions (sulfite 200 mg/L or hydrazine 50 mg/L)
- Periodic recirc (weekly)
- If the boiler cannot be filled completely, keep a nitrogen blanket (about 0.1 bar) over the water surface to exclude O₂

## Dry layup

For extended offline (> 3 months) or where freeze risk:

- Drain completely, dry mechanically (warm air, fans)
- Maintain dryness with desiccant (silica gel) trays
- Cap all openings + N₂ purge. Nitrogen displaces oxygen and gives no warning: sign the boiler, and nobody enters until it is ventilated and the oxygen is tested
- Inspection windows once per quarter

## Long-term storage

For new boilers awaiting commissioning, or extended-shutdown plants:

- Combination: drain, dry, N₂ blanket, monthly inspection
- Surface-treated with vapour-phase corrosion inhibitor (VCI) for steel parts
- Documented procedure with chain of custody

## Re-commissioning

After layup:
- Pre-fill flush (chemistry verification)
- Hydrostatic leak check while cold, before any firing
- Check again for leaks as the pressure comes up during the first warm-up
- Confirm scavenger residual
- Steam-blow re-checked for cleanliness
- All instruments re-calibrated

A 24-hour layup→re-commission protocol is documented in the plant operating manual; deviation requires manager sign-off.

_Source: Nalco Water Handbook Ch 12._`,

  'c-boil-301/m2': `## When to clean

Triggers for an off-line cleaning:

- Deposit weight density (DWD) above about 20–40 g/ft² (215–430 g/m²) below 69 bar, or 12–20 g/ft² (130–215 g/m²) at 69–138 bar → clean before tube failure
- Heat-flux loss > 5 % → economic case for cleaning
- Tube failure → forced cleaning + RCA
- Approaching scheduled outage → opportunistic clean

## Inhibited acid clean

For CaCO₃ / Fe oxide deposits:

### Inhibited HCl
- 5–10 % HCl with corrosion inhibitor (typically aromatic amine + sulfur)
- 65–80 °C
- 4–8 h circulation
- Followed by neutralisation rinse + passivation

### Inhibited formic / citric
- For HP boilers where Cl⁻ is forbidden (stress-corrosion cracking risk)
- Lower acid strength, longer contact time
- More environmentally manageable waste

## Chelant clean

For hardness scale + iron oxide:
- Na₄EDTA at pH 8.5–10
- 90–100 °C
- 6–12 h circulation
- Excellent for Cu / Cu-alloy systems (acid attacks Cu)

## Alkaline boilout (new boiler / heavy oil deposits)

- 2–5 % NaOH + dispersant + surfactant
- 90–100 °C
- 8–24 h
- Removes hydrocarbon residues from manufacturing oils, mill scale conditioning

## Passivation

After acid / chelant clean, surface is highly active and oxidises rapidly:
- Na₂CO₃ + Na₂SO₃ at pH 9.5–10
- Forms protective magnetite layer
- 2–4 h hot circulation
- Critical step — skip and surface re-rusts within hours

## Safety

Acid cleanings are extremely hazardous:
- Hydrogen evolution → explosion risk
- Hot acid spray
- Dissolved metals in waste (Fe, Cu, Zn, sometimes Ni / Cr)
- Specialist contractor strongly recommended
- Plant emergency plan reviewed and rehearsed before start
- Entry into a drum or furnace is confined-space work: permit, gas test, ventilation, and a standby person

_Source: Nalco Water Handbook Ch 12._`,

  'c-boil-301/m3': `## DWD — deposit weight density

Standard inspection metric. Cut a section of tube, weigh deposits per unit area:

- < 20 g/ft² (about 215 g/m²) — light deposits, keep monitoring
- 20–40 g/ft² (215–430 g/m²) — schedule cleaning
- > 40 g/ft² (430 g/m²) — heavy: clean at the next outage and check the tubes for damage

Deposit charts usually use g/ft² (1 g/ft² = 10.76 g/m²). These bands are for boilers below 69 bar. At 69–138 bar, clean from 12–20 g/ft² (130–215 g/m²); above that, use the boiler maker's chart.

DWD measurements at multiple locations (steam-drum, mud-drum, water-tube headers) reveal deposit pattern.

## Caustic gouging

Excess free hydroxide attacks ferritic steel under deposits. Symptoms:
- Local thinning under deposit
- "Caustic well" — hemispherical pit
- Operating boiler outside the phosphate-pH envelope (Na/PO₄ > 3)

Prevention: hold Na/PO₄ ratio < 3, avoid dosing pure NaOH, control coordinated phosphate.

## Hydrogen damage

Corrosion under deposits releases atomic H, which diffuses into steel. Steel becomes brittle, cracks at boiler pressure.

Symptoms:
- Sudden tube rupture without prior thinning
- "Window-tube" failure (clean break)
- Usually follows low-pH conditions under heavy deposits, for example after a condenser leak or acid-cleaning residue. Caustic gouging is the high-pH form of under-deposit attack

Prevention: clean to remove deposits (so water-side corrosion stops), fix root cause of high deposit rate.

## Fatigue (mechanical)

Cyclic stress from start-stop, rapid load swings, scale-induced thermal cycling. Failures show a flat crack with little stretching, often with beach marks, usually at expansions / supports.

Prevention: avoid rapid temperature swings; rationalise startup ramp rate.

## Steam-side oxide

On the steam side of HP / supercritical boilers, surface forms a thick oxide (Fe₃O₄) layer. As it grows it spalls, blocks tube outlets, and produces:
- Uneven heat flux
- "Tube-bulge" failures
- Chemical cleaning required

## A failure-analysis routine

1. Photograph failure in situ
2. Sample failed tube section
3. Metallographic exam (cross-section, microstructure)
4. EDS / XRD of deposits
5. Chemistry record review (last 6 months)
6. Operations record review (start-stops, off-spec excursions)
7. Root cause + corrective action
8. Re-inspect adjacent tubes for similar damage

A complete failure-analysis report is what insurance + regulator demand after a major incident.

_Source: NACE Corrosion Handbook; EPRI Boiler Failure Studies; ASME Section VII._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 7 — REVERSE OSMOSIS & MEMBRANES
     ════════════════════════════════════════════════════════════════ */

  /* ───── RO-101 — Membrane Fundamentals ───── */

  'c-ro-101/m1': `## The size-exclusion ladder

Membrane processes separate by size, from microns down to single ions:

| Process | Pore size | Removes | Driving pressure |
|---|---|---|---|
| Microfiltration (MF) | 0.05–10 µm | Bacteria, particulates | 0.5–2 bar |
| Ultrafiltration (UF) | 0.001–0.05 µm | Viruses, macromolecules | 1–4 bar |
| Nanofiltration (NF) | 0.0001–0.005 µm | Hardness, NOM, divalent ions | 5–15 bar |
| Reverse osmosis (RO) | < 0.0001 µm | Monovalent ions | 10–80 bar |

Each step demands more pressure, more pretreatment, and rejects smaller particles.

## What MF / UF removes

- MF: 6-log removal of bacteria, 2-log virus
- UF: up to about 4-log virus and 6-log Cryptosporidium, because Cryptosporidium is far larger than a virus
- Used as a barrier in drinking water, ahead of RO, or for tertiary wastewater polishing

## What NF removes

- 70–90 % rejection of divalent ions (Ca, Mg, SO₄)
- 30–60 % rejection of monovalent ions (Na, Cl)
- 90 %+ rejection of NOM
- Used for water softening, NOM removal, partial desalination

## What RO removes

- 99 % rejection of all ionic species
- 99.9 % rejection of organics > 100 Da
- Standard for desalination, ultrapure water, water reuse

## Membrane materials

- **Cellulose acetate (CA)** — chlorine-tolerant (1 mg/L OK), hydrolyses outside pH 4–7, lower rejection
- **Polyamide thin-film composite (TFC)** — high rejection (99.5 %+), broader pH range, but chlorine-intolerant (must dechlorinate)

Modern systems are 99 % polyamide.

_Source: AWWA M46 — Reverse Osmosis and Nanofiltration; Hydranautics Engineering Manual._`,

  'c-ro-101/m2': `## Osmotic pressure

Osmosis is the natural flow of water through a semi-permeable membrane from low to high solute concentration. The pressure required to stop that flow is the **osmotic pressure**:

  π ≈ 0.7 bar per 1 000 mg/L NaCl  (at 25 °C)

So a feedwater of 35 000 mg/L (seawater) has osmotic pressure ≈ 25 bar. To force water _backward_ (from high TDS to low), you need pressure exceeding the osmotic pressure.

## Net driving pressure (NDP)

The actual force pushing water through the membrane:

  NDP = (P_feed − ΔP_membrane − P_permeate) − (π_feed − π_permeate)

Typical feed pressures (the NDP is lower, because osmotic pressure and pressure losses come off):
- Brackish water RO: 15–25 bar
- Seawater RO: 50–70 bar
- Wastewater reuse: 15–20 bar

## Recovery vs rejection

Two key performance metrics:

### Recovery (R)
  R = Q_permeate / Q_feed × 100 %

Typical: 75 % for brackish, 35–50 % for seawater.

### Rejection (Ro)
  Ro = (1 − C_permeate / C_feed) × 100 %

For NaCl on a TFC membrane: 99.5 %.

## Why high recovery is hard

As recovery rises, the concentrate (reject) becomes increasingly concentrated. At 75 % recovery, the concentrate is 4× the feed concentration. At 90 %, it's 10×. Scaling species (Ca, SO₄, Si, Ba) hit solubility limits; organic + biological fouling accelerates.

Recovery limit set by:
- Calcium carbonate / sulfate solubility
- Silica solubility
- Membrane element ΔP (bursting)
- Concentration polarisation (boundary layer at membrane surface)

## Thermodynamics in 1 line

You always pay the osmotic-pressure tax. A perfect RO system at 50 % recovery on 35 g/L seawater has minimum specific energy ≈ 1 kWh/m³ permeate. Real systems hit 2.5–3 kWh/m³ at best, 4–6 kWh/m³ typical.

_Source: AWWA M46; Wilf — The Guidebook to Membrane Desalination Technology._`,

  'c-ro-101/m3': `## Membrane chemistry

### Polyamide thin-film composite (TFC)
Modern standard. Three-layer construction:
- Polyester support fabric
- Microporous polysulfone substrate
- Polyamide active layer (~ 0.2 µm thick)

Manufactured by interfacial polymerisation of m-phenylenediamine + trimesoyl chloride at the substrate surface.

Properties:
- 99.5 % NaCl rejection
- pH operating range 2–11 (short cleanings may go outside it, within the maker's limits)
- Temperature 5–45 °C
- Chlorine intolerance — > 0.05 mg/L free Cl irreversibly damages the membrane

### Cellulose acetate (CA)
Older technology, still used in specific applications:
- 90–95 % NaCl rejection
- pH 4–7 (hydrolyses outside)
- Tolerates 1 mg/L free Cl
- Lower flux than TFC, higher operating pressure

## Construction

### Spiral-wound element
The standard for water RO:
- Flat-sheet membrane wrapped around a central permeate tube
- Mesh feed-spacers create channels
- Permeate-spacers conduct permeate inward
- 8" diameter × 40" long elements typical
- 4" elements for small systems

### Hollow-fibre
Most common for MF / UF (high packing density). Less common for RO; mainly seawater niche use.

### Plate-and-frame and tubular
Used for industrial / dirty applications (paper mill effluent, dairy whey UF). High capital, robust.

## Pressure-vessel arrangements

Spiral-wound elements load 4–8 per pressure vessel. Multiple vessels arranged in stages:

- 2:1 — typical brackish water RO at 75 % recovery
- 3:2:1 — high recovery (85 %), brackish
- Single-pass — seawater desalination at 35–50 % recovery
- 2-pass — high purity (e.g. boiler feed): permeate of 1st pass becomes feed of 2nd pass

_Source: Hydranautics Engineering Manual; DuPont WAVE software docs; Pentair / Lewabrane membrane datasheets._`,

  'c-ro-101/m4': `## Reading a membrane datasheet

Every TFC element comes with a published spec sheet. Standard test conditions:

- Feed: 2 000 ppm NaCl
- Pressure: 15.5 bar (225 psi)
- Recovery: 15 %
- Temperature: 25 °C
- pH: 8

At those conditions, the rated flow + rated rejection are listed.

## Real-world derating

At plant conditions, performance differs:

- **Temperature** — flow rises 3 % per °C above 25, drops 3 % per °C below
- **Pressure** — flow proportional to NDP
- **Salinity** — higher feed TDS → higher osmotic pressure → lower flow
- **Fouling** — surface obstruction reduces effective area
- **Age** — membrane compaction reduces flow over time

## Mass-transfer coefficient (MTC)

The element's "permeability constant", normalised to 25 °C and design pressure:

  MTC = J_w / (NDP × A)

where J_w is permeate flow (L/h), A is membrane area (m²). Used in normalisation calculations to compare performance across operating conditions.

## Fouling factor

A "running" reduction applied to design flow:

- Year 1: 1.0 (new)
- Year 2: 0.85
- Year 3: 0.7

Account for this in design — system sized for end-of-life flow, runs faster than design when new.

## Recommendations

When picking a membrane for a new application:

1. Pull datasheets from multiple suppliers (Hydranautics, DuPont/Filmtec, Toray, Lewabrane)
2. Run vendor projection software (RO-Pro, IMSDesign, WAVE) with actual feedwater analysis
3. Compare predicted permeate quality, recovery, energy
4. Verify pretreatment requirements (especially SDI₁₅)
5. Consider availability + shipping (replacements may be needed unexpectedly)

_Source: Hydranautics Engineering Manual; Hadron RO Performance calc._`,

  /* ───── RO-201 — RO System Design & Operation ───── */

  'c-ro-201/m1': `## The 2:1 brackish array

Standard design for 75 % recovery brackish water RO:

- Stage 1: 2 pressure vessels in parallel (e.g. 6 elements each)
- Stage 2: 1 pressure vessel (also 6 elements)
- Concentrate from stage 1 → feed to stage 2

Each stage has less feed flow than the one before it, and slightly lower pressure, because pressure is lost through each stage unless an inter-stage booster pump is fitted. The downstream stage sees concentrated, slower-moving feed; rejection per stage drops; overall system rejection still 99 %.

## Recovery and concentration polarisation

At the membrane surface, the velocity drops and salts accumulate (concentration polarisation). The local concentration is higher than bulk; scaling potential rises.

Design rule: cross-flow velocity > 0.1 m/s at every element. Below that, polarisation factors > 1.2 and scaling kicks in.

## Element ΔP limits

Each element has a maximum allowable ΔP (typically 1.0 bar) and a maximum cumulative ΔP per pressure vessel (typically 3.5 bar). Above these, the element creases / telescopes / breaks.

A bank running at full recovery hits these limits when fouled — clean it (CIP). Spiral-wound RO elements cannot be backwashed.

## Stage ratio

For 75 % recovery, stage ratio (Q_stage1 : Q_stage2) is typically 2:1. For higher recovery (85 %), need a 3-stage array such as 3:2:1 or 4:2:1. Vendor projection software optimises the ratio for membrane area, energy, and end-of-life performance.

## Brackish vs seawater

| Variable | Brackish | Seawater |
|---|---|---|
| Feed TDS | 1 000–10 000 mg/L | 35 000 mg/L |
| Operating pressure | 8–25 bar | 50–80 bar |
| Recovery | 75–85 % | 35–50 % |
| SEC | 0.3–0.8 kWh/m³ | 2.5–4 kWh/m³ |
| Energy recovery | optional | mandatory (PX) |

_Source: Hydranautics IMS Design (online); DuPont WAVE software._`,

  'c-ro-201/m2': `## Why energy recovery for seawater

A seawater RO at 60–70 bar feed pressure, 40 % recovery: 60 % of feed leaves as concentrate at near-feed pressure. That high-pressure concentrate carries 60 % of pumping energy to the drain — 2–3 kWh/m³ permeate equivalent.

Energy recovery devices (ERDs) capture that pressure and apply it back to the feed:

## ERI Pressure Exchanger (PX)

Rotary positive-displacement device:
- High-pressure concentrate enters one end
- Low-pressure feed enters the other
- The two streams swap position via rotating ducts
- Pressure transferred at 95–98 % efficiency

Modern seawater RO with PX: SEC 2.0–2.5 kWh/m³ — ~ half of pre-PX systems.

## Turbine-based ERDs

Older technology. Pelton wheel or reverse-pump on the concentrate, mechanically coupled to the high-pressure feed pump shaft.

Efficiency 75–85 %; simpler, less expensive than PX, but lower energy savings.

## Where ERDs aren't economic

Brackish RO (low pressure, high recovery, so little concentrate) doesn't need ERD — energy recovery would be < 0.1 kWh/m³, not worth capital.

ERDs become economic above ~ 30 bar feed pressure, and pay most at low recovery (seawater, 35–50 %), where most of the pressurised water leaves as concentrate. Otherwise, throttling concentrate is cheap enough.

## SEC (specific energy consumption)

Industry benchmark:

| Application | SEC kWh/m³ permeate |
|---|---|
| Brackish water (1 000 ppm) | 0.3–0.5 |
| Brackish water (5 000 ppm) | 0.6–1.0 |
| Seawater (with PX) | 2.0–3.0 |
| Seawater (no PX) | 4.5–6.0 |
| Wastewater reuse | 0.5–1.5 |

Real plant SEC depends on permeate quality, feed temperature, fouling, and ancillary loads (pumps, controls).

_Source: ERI PX brochures; IDA Desalination Yearbook; Wilf — Membrane Desalination Technology._`,

  'c-ro-201/m3': `## Daily routine

Operator checks every shift:

- **Permeate flow** (per stage)
- **Pressure**: feed, interstage, concentrate, permeate
- **Conductivity**: feed, permeate, concentrate
- **Temperature**: feed
- **pH**: feed
- **Free Cl** — must be zero
- **Turbidity / SDI** of feed (if measured)
- **Antiscalant pump** (visual confirmation of dose)

## Normalisation

Raw plant numbers need to be _normalised_ to a reference temperature and pressure to spot true trends. Three normalised metrics:

### Normalised flow
  Q_n = Q_actual × (NDP_design / NDP_actual) × (TCF_25 / TCF_actual)

TCF = temperature correction factor (1.0 at 25 °C, 1.03 at 26, 0.97 at 24, etc.).

### Normalised salt passage
  SP_n = SP_actual × (Q_actual / Q_ref) × (C_ref / C_actual)

### Normalised ΔP
  ΔP_n = ΔP_actual × (Q_design / Q_actual)²

## The 15 / 15 / 15 rules

Common cleaning triggers:

- Normalised flow drops 15 % vs initial
- Normalised salt passage rises 15 % vs initial
- Normalised ΔP rises 10–15 % vs initial

Any one trigger → CIP (cleaning in place).

## First vs last vessel profiling

Take samples at:
- Each element's permeate (via probe)
- Concentrate at each stage exit

Compare first-stage to last-stage:
- ΔP rising on stage 1 only → particulate fouling
- Salt passage rising on stage 2 only → scaling on tail-end
- Both rising → biofouling (biofilm spreads through all stages)

## When in doubt — autopsy

Pull a stage-2 element after 6+ months service. Cut, photograph, lab-analyse:
- Surface deposits (FTIR, EDS)
- Microbial counts
- Permeability test post-clean

The autopsy report informs cleaning frequency + chemistry.

_Source: Hydranautics TSB-107; DuPont WAVE; Hadron RO Performance Calc._`,

  'c-ro-201/m4': `## Setting up the worked example

The Hadron RO Performance calc takes:

- Feed flow + permeate flow → recovery
- Feed conductivity + permeate conductivity → rejection
- Feed pressure + concentrate pressure → ΔP
- Feed temperature → TCF correction

## Worked example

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

## Compare to vendor-specified normalisation

Vendor projection at 25 °C, 14 bar feed: 7 m³/h permeate, 30 mg/L. Real plant at 22 °C: 6 m³/h, 80 mg/L.

Temperature-corrected expected flow at 22 °C = 7 × 0.91 = 6.37. Real = 6 → 6 % below normalised.
Salt passage actual vs expected = 80 / 30 = 2.7× → 170 % above expected.

This pattern — salt passage far above expected, with only a small loss of flow — does not look like fouling. It points to membrane damage (for example chlorine attack) or to a leaking O-ring or brine seal. Probe each pressure vessel to find the element with high permeate conductivity before you plan any CIP.

## When to call the membrane supplier

When three proper CIPs in a row have not brought the normalised flow back to within about 10 % of its starting value, or the salt passage stays high after a CIP. RO-301 m4 gives the signs that elements are at the end of their life; a supplier autopsy can confirm the cause.

_Source: Hadron RO Performance Calc; Hydranautics IMS Design; DuPont WAVE._`,

  /* ───── RO-202 — Pretreatment & Antiscalant Selection ───── */

  'c-ro-202/m1': `## Why pretreatment is everything

A polyamide membrane is a delicate film. Three things destroy it:

- Particulates (scratch, plug feed channels)
- Chlorine / oxidants (chemical attack on PA film)
- Scale (precipitates onto membrane surface)

Pretreatment removes all three before they reach the membrane.

## The standard pretreatment train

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
- Antiscalant
- HP pump

For wastewater reuse:
- MBR or UF as fine pre-treatment
- Cartridge filter
- pH + antiscalant
- HP pump (lower pressure than seawater, similar to brackish)

## Multimedia filter detail

Standard SA design:
- 1.5–2 m bed depth
- Anthracite (1.0–1.2 mm) + silica sand (0.5–0.7 mm) + sometimes garnet (0.3 mm)
- Underdrain: Leopold or nozzle plate
- Filtration rate 8–12 m/h
- Backwash: air scour, then a fluidised water wash at 36–55 m/h (see EQ-201 m3)
- Typical service interval 24–48 h

## Final guard cartridge

- 5 µm nominal (or 1 µm absolute for sensitive applications)
- Pleated polypropylene or string-wound cellulose
- ΔP at clean: 0.1 bar; replace at 1.0–1.5 bar
- Disposable (not cleaned) — change every 1–4 months

_Source: Hydranautics TSB-107; AWWA M46._`,

  'c-ro-202/m2': `## SDI₁₅ — the membrane fouling proxy

Silt Density Index is the standard measure of particulate fouling potential:

  SDI₁₅ = 100 × (1 − t_initial/t_final) / 15 min

where t is the time to filter 500 mL through a 0.45 µm filter under 2.1 bar feed pressure.

## Targets

- SDI₁₅ < 3 — design target for membrane RO
- SDI₁₅ < 5 — operational maximum
- SDI₁₅ > 5 — pretreatment failing; membranes will foul rapidly

## How to test

1. Filter at 2.1 bar through fresh 0.45 µm membrane
2. Note time for first 500 mL
3. Continue filtering for 15 minutes
4. Note time for last 500 mL (after 15 min)
5. Calculate SDI₁₅

The ratio of times indicates how much the filter clogged during the test — surrogate for membrane fouling rate.

## Modified Fouling Index (MFI)

More rigorous than SDI:
- Measures filtration rate over time
- Identifies fouling type (cake, blocking, intermediate)
- Better predictor of actual membrane fouling
- Used by some specialists; SDI more common operationally

## When SDI rises

Causes:
- Pretreatment performance drift (MMF needs cleaning, cartridge change)
- Source-water turbidity rise (storm, algal bloom)
- Coagulant programme change

Response:
- Check MMF effluent SDI separately from system feed
- Replace cartridge filter
- Increase pretreatment dose
- Worst case: upgrade pretreatment (UF instead of MMF)

## Cleaning vs upgrading

If SDI₁₅ trends upward over months but pretreatment is intact: source water has changed — consider permanent upgrade. If a single excursion: short-term action, find cause, restore.

_Source: ASTM D4189-95 (SDI test method); Hydranautics TSB-107._`,

  'c-ro-202/m3': `## Why antiscalant matters

At 75 % recovery, sparingly soluble salts in the feed concentrate 4× in the reject. CaCO₃, CaSO₄, BaSO₄, SrSO₄, silica all approach or exceed solubility.

Without antiscalant, calcium scale forms on the membrane within days and rejection collapses.

## The chemistry

Antiscalants don't prevent _saturation_ — they prevent _crystallisation_:

- **Threshold inhibition** — small dose (mg/L) stabilises supersaturated solution by adsorbing onto incipient crystal nuclei
- **Dispersion** — keeps any precipitate suspended, away from membrane surface

## Major antiscalant chemistries

### Phosphonates
- HEDP, ATMP, PBTC
- Most cost-effective for CaCO₃, calcium phosphate
- 2–6 mg/L typical
- Risk: form Ca-phosphonate scale at very high concentration; use dilute brine

### Polymers
- Polyacrylates, AA-AMPS copolymers
- Better for silica, iron oxide, heavy metals
- Higher cost; 3–8 mg/L typical
- More forgiving of overfeed

### Blends
- Most commercial products are phosphonate + polymer + dispersant
- Vendor will run feedwater analysis through projection software (Vitec, AquaWorks, Pretreat-Plus)

## Match the product to the water

- **High strontium or barium** → phosphonates and phosphonate blends are the usual choice for sulfate scale. Let the projection software pick the product and the highest safe recovery. Do not use sulfuric acid for pH control here: the extra sulfate makes barium and strontium scale worse. Use hydrochloric acid
- **Very high silica (> 100 mg/L in the concentrate)** → a silica-specific polymer or blend, and limit the recovery
- **Very high iron / Mn** → remove it in the pretreatment first; then a product with a dispersant
- **Effluent reuse with high organics** → confirm with a pilot. Polymers can feed biofilm and can react with leftover coagulant; phosphonates add phosphorus to the concentrate

## Testing dose

Vendor tools predict the minimum dose for your feedwater. Real-world: start at vendor recommendation + 25 % safety, monitor scaling indicators, optimise downward over 6 months.

Operational dose typically 3–6 mg/L. Don't underdose — scaling damage is permanent.

_Source: Nalco Water Handbook Ch 8 (antiscalants, sulfate scale); Avista Technologies — Antiscalant Manual; Hydranautics — Antiscalant Selection Guide._`,

  'c-ro-202/m4': `## Calculating dose

Dose target × feed flow = mass per time. Use the Hadron Coagulants / Dosage calc:

- Plant feed flow: 100 m³/h
- Antiscalant dose: 4 mg/L
- Active strength: 50 % (most antiscalants are sold as 50 % or 100 % active solutions)
- Density: 1.10 kg/L

Daily mass of active = 100 × 24 × 4 = 9.6 kg/d
Daily as-delivered (50 % product) = 9.6 / 0.5 = 19.2 kg/d
Daily volume = 19.2 / 1.10 = 17.5 L/d
Pump rate = 17.5 / 24 = 0.73 L/h = 12.1 mL/min

## Verification

Catch the dosing pump output for 1 minute in a measuring cylinder. Should match calculated mL/min.

## Pump selection

- Diaphragm metering pump for low-flow accuracy (Pulsafeeder, Grundfos)
- Set turn-down range 5–100 % so flow can vary with seasonal feed
- Pump on level switch alarm — empty antiscalant tank should sound alarm before membrane sees clean feed

## Dilution / pre-mix

Many antiscalants are 50–100 % active. Dilute 1:10 with permeate (not raw water — risk of seeding crystals from raw water minerals into the antiscalant tank) for easier metering.

## Storage life

- Most antiscalants stable 12 months from manufacture
- Date-stamp every drum on receipt
- FIFO usage
- Visual: discoloured / precipitated product → reject

## Safety

- Many antiscalants are acidic (often pH 2–4), but it depends on the product: check the SDS
- Skin contact = irritation
- Eye contact = serious
- Required PPE: nitrile gloves + splash goggles for transfers
- SDS in the app's SDS Library (under Safety)

_Source: Hadron Coagulants Calculator; Avista / GE / Hydranautics antiscalant SDS._`,

  /* ───── RO-301 — Performance Monitoring & CIP ───── */

  'c-ro-301/m1': `## Why normalise

Raw RO plant data is misleading. Run pressure changes by flow demand. Temperature swings by season. Feed salinity by source. Without normalising, you can't tell genuine fouling from operational drift.

## The three normalised metrics

### Normalised permeate flow
Adjusts for:
- Temperature (TCF — flow rises with T)
- Net Driving Pressure (NDP)

  Q_n = Q_actual × (NDP_ref / NDP_actual) × (TCF_ref / TCF_actual)

Plot Q_n over time. Falling → membrane fouling.

### Normalised salt passage
Adjusts for:
- Permeate flow (membrane "leaks" more salt at low flow)
- Feed-side salinity (higher feed → higher SP)

  SP_n = SP_actual × (Q_actual / Q_ref) × (C_ref / C_actual)

Plot SP_n over time. Rising → membrane damage or scaling allowing leakage.

### Normalised ΔP
Adjusts for:
- Flow (ΔP scales with Q²)

  ΔP_n = ΔP_actual × (Q_ref / Q_actual)²

Plot ΔP_n over time. Rising → particulate or biological fouling between elements.

## TCF (temperature correction factor)

  TCF = e^(2640 × (1/298 − 1/(273+T)))

At 20 °C: 0.86
At 25 °C: 1.00
At 30 °C: 1.16

So a 20 °C plant runs about 15 % below 25 °C normalised flow on temperature alone. Don't blame fouling for what's just the season.

## Pressure correction

NDP = (P_feed − ΔP/2 − P_perm) − (π_feed_avg − π_perm)

At lower feed pressure, NDP is lower, flow is lower. The normalisation factor brings it back to design.

## Plant data acquisition

Modern RO has SCADA logging:
- Every parameter every minute
- Daily extracts to spreadsheet / database
- Trend plots (per stage)
- 30-day moving average

Without good data acquisition, normalisation is impossible. Old plants with paper logs simply can't normalise — first upgrade to digital before any optimisation.

_Source: Hydranautics IMS Design + TSB-107; DuPont WAVE._`,

  'c-ro-301/m2': `## Reading the fouling pattern

Different fouling types produce distinctive patterns in the three normalised metrics:

### Biofouling
- ΔP_n rises (biofilm thickens between elements)
- Q_n drops (surface obstruction)
- SP_n stable or slowly rising
- Usually starts in the lead elements, where the nutrients arrive first, and then spreads through the system

### Scaling
- ΔP_n stable or slow rise
- Q_n drops sharply
- SP_n rises (defects in scale layer let salt through)
- Worse on tail end (highest concentration)

### Particulate fouling (silt, colloidal)
- ΔP_n rises (cake on lead element)
- Q_n drops
- SP_n stable
- Worse on stage 1 (catches everything first)

### Oxidation damage
- Q_n stable or higher (chlorine attack opens up membrane)
- SP_n rises sharply
- ΔP_n stable
- Often spotted within hours of free-Cl excursion

### Membrane compaction (age)
- Q_n drops gradually over years
- SP_n stable
- ΔP_n stable

## Stage-by-stage diagnosis

Profile each stage to localise:

- Lead-stage flow normal, tail-stage flow low → scaling (concentrating)
- Lead-stage ΔP high → particulate (catches solids first)
- All stages flow drop → biofouling (spreads everywhere)

## Confirmation

- Pull representative element after 6+ months
- Visually inspect (sticky biofilm? hard scale? oily deposits?)
- Lab analysis (FTIR, EDS, viable counts)
- Test cleaning recipes on lab-scale before full plant CIP

_Source: Hydranautics — Biofouling Solutions; DuPont — Membrane Cleaning Guide._`,

  'c-ro-301/m3': `## Before you start

Cleaning chemicals burn skin and eyes. Wear goggles or a face shield, chemical gloves and an apron, have a working eyewash close by, add chemical to water and never the other way round, and never let the acid and alkaline solutions (or acid and anything with chlorine in it) meet. Rinse to neutral between cleans, and send the spent solution to neutralisation.

## CIP categories

Two main cleanings, sometimes combined:

### High-pH (alkaline) clean — for organics and biological fouling
- 0.1–0.2 % NaOH (pH 11–12)
- ± 0.1 % Na₄EDTA (chelant for organic + iron-organic complexes)
- ± 0.05 % SDS or biocide (deep-clean biofilm)
- Temperature 30–35 °C. Do not go higher at this pH unless the membrane maker's table allows it
- 30–60 min recirculation

### Low-pH (acid) clean — for scale
- 0.2 % HCl (pH about 1–2) or 2 % citric acid (pH about 2–3); never below the membrane maker's limit
- Or 1 % oxalic for iron scale
- Temperature 30–35 °C
- 30–60 min recirculation

### Combined clean (biofouling with scale layer)
- High-pH first
- Drain, rinse to neutral
- Low-pH second
- Drain, rinse, return to service

## CIP equipment

A dedicated CIP rig:
- Cleaning solution tank (large enough to fill the pressure vessels and the pipework, with about 20 % spare)
- Heater (steam coil or electric)
- Recirculation pump (sized for membrane manufacturer's recommended flow)
- pH probe + temperature gauge

## Cleaning sequence

1. Take RO offline, isolate from feed
2. Drain feed channel, fill with permeate
3. Heat to 30–35 °C, dose cleaning chemistry
4. Recirculate at low pressure (typically 1.5–4 bar, low enough that almost no permeate is produced)
5. Soak overnight if heavy fouling
6. Drain, rinse with permeate until pH neutral
7. Performance test at design conditions

## Frequency

- Light fouling environment: 2–4 cleanings per year
- Heavy fouling (effluent reuse, surface water): 6–12 per year
- Each clean takes 4–24 h

## When clean doesn't work

If three proper CIPs in a row don't bring the normalised flow back to at least 90 % of its starting value, stop cleaning. Find out what is on the membrane (weigh the elements, or send one for autopsy) and correct the pretreatment or the cleaning recipe. Module m4 gives the end-of-life signs and shows how to replace the elements.

_Source: Hydranautics CIP Guide; DuPont — Membrane Cleaning Bulletin._`,

  'c-ro-301/m4': `## Predicting membrane life

A membrane element typically lasts 3–7 years in brackish water RO. There is no single limit: the real test is whether the plant still makes the quality and the flow you need at a feed pressure the pump can give. As a guide, plan the replacement when, after a proper CIP:

- Normalised flow is still more than 25 % below initial
- Salt passage is still more than 2× initial
- Visible damage (creasing, telescoping, brown deposits not removable)
- Element ΔP > 1.0 bar individual

## End-of-life ΔP signature

The "last-stage ΔP rises first" pattern points to scaling (particles and biofilm start in the lead elements of stage 1):
1. Stage 2 elements see highest concentration
2. Scaling begins there
3. ΔP rises across stage 2
4. Cleaning recovers some but not all
5. Eventually the scaled elements no longer recover; replace them

To see which elements are the problem, take out a lead and a tail element, drain them for 20 minutes and weigh them. A clean 8-inch element weighs about 16 kg. A heavy tail element points to scaling; a heavy lead element points to biofilm or particles.

## Replace a few at a time

You can replace everything at once, one train at a time, or one or two elements per vessel each year. For a partial replacement:

1. Remove the elements that are worst. These are usually the lead ones, which work the hardest; with scaling they are the tail ones
2. Slowly push the remaining elements towards the feed end. Going too fast can roll a brine seal and jam the vessel
3. **Put the new elements in the tail positions.** In the lead position a new element takes too much flow and fouls early
4. Write down the serial number and the position of every element

Do not move scaled or fouled elements into another stage: they take the problem with them. Fix the cause first, or the new elements will fail in the same way.

## Used-element autopsy

Don't throw away a failed element. Send for autopsy:
- Surface: visual + optical microscopy
- Salts: XRD + EDS
- Organics: FTIR
- Bio: viable count + microscopic morphology
- Membrane condition: dye penetration test, lab-scale flow test

The autopsy report tells you _why_ it failed, so you can fix the cause for the next set.

## Disposal

Used membranes are a mix of plastics (polyester, polysulfone, polyamide, polypropylene) in a fibreglass shell, so few recyclers take them:
- Cleaned, dried → low-grade plastic recycle
- Or landfill (general waste) if free of process contaminants
- Some specialist recyclers reclaim membrane elements for industrial filter use (rough applications)

## Replacement specs

When buying:
- Same vendor + spec where possible (avoids re-piping, re-projection)
- If switching vendor: run new projection
- Verify membrane area, geometry, performance ratings
- Check warranty terms

_Source: Hydranautics TSB 126 — Criteria for Replacement of RO Membrane Elements; DuPont FilmTec guidance._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 8 — TREATMENT EQUIPMENT
     ════════════════════════════════════════════════════════════════ */

  /* ───── EQ-101 — Pumps, Mixers & Dosing Systems ───── */

  'c-eq-101/m1': `## Centrifugal pumps

The workhorse of water treatment. A rotating impeller imparts kinetic energy to water; volute converts kinetic to pressure energy. Plot **Q-H curve** — flow versus head — and identify duty point (intersection with system curve).

Characteristics:
- Smooth flow (no pulsation)
- Single duty point per impeller
- Run-out (high flow, low head) and shut-off (zero flow, max head) extremes
- Efficiency drops away from BEP (best efficiency point)

## NPSH and cavitation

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

## Positive-displacement pumps

For accurate dosing, low flow, high pressure:

- **Diaphragm metering** — accurate (1 % volumetric), 5–100 % turn-down, 3–10 bar typical
- **Piston** — higher pressure (up to 100 bar), high accuracy, more wear parts
- **Peristaltic** — squeeze a hose; chemical never touches metal; self-priming, gas-tolerant

PD pumps generate fixed volume per stroke regardless of discharge head — critical for accurate chemical dose.

## Common selection mistakes

- Centrifugal pump for chemistry → flow varies with system head; dose isn't consistent
- Diaphragm pump on a high suction lift → loses prime or cavitates, low or no flow
- Oversized pump → throttled at duty point, wears prematurely
- Wrong material → polymer attack on EPDM O-rings, etc.

_Source: Karassik — _Pump Handbook_; Grundfos / Watson Marlow / ProMinent technical literature._`,

  'c-eq-101/m2': `## Why mix at all

Two distinct mixing jobs in water treatment:

### Rapid mix
Distribute coagulant uniformly into raw water in seconds. High intensity (G ≈ 1 000 s⁻¹), short time (30–60 s).

### Slow / floc mix
Allow destabilised colloids to collide and grow into floc. Lower intensity (G ≈ 30–70 s⁻¹), longer time (15–30 min total in 3 stages).

## G-value (velocity gradient)

  G = √(P / (μ V))

where P = power (W), μ = dynamic viscosity (Pa·s), V = tank volume (m³). Typical:

| Stage | G (s⁻¹) | t (min) | G·t |
|---|---|---|---|
| Rapid mix | 700–1 500 | 0.5–1 | ~30 000 |
| Floc 1 | 70 | 10 | 42 000 |
| Floc 2 | 50 | 10 | 30 000 |
| Floc 3 | 30 | 10 | 18 000 |

Tapered G in floc gives densest, fastest-settling floc.

## Impeller types

- **Axial-flow turbine** (marine prop) — high flow, low pressure; efficient mixing in tall tanks
- **Radial-flow turbine** (Rushton) — high shear, lower flow — for rapid mix
- **Hydrofoil** — modern, very efficient axial flow; low power for given mixing
- **Paddle** — slow flocculator; long arms, low rpm

## Calculating power

For Rushton turbine in turbulent flow:

  P = Np × ρ × n³ × D⁵

where Np = power number (5.5 typical), ρ = water density, n = rev/s, D = impeller diameter.

For paddle:

  P = 0.5 × Cd × ρ × A × v_rel³

where Cd ≈ 1.8, A = paddle area, v_rel = paddle velocity relative to water.

Plug into G equation, solve for impeller speed.

## Vortex prevention

In rapid mix, central vortex pulls air down into water and reduces effective mixing. Prevent with:
- 4 baffles 1/12 of tank diameter
- Off-centre impeller
- Inclined impeller axis

For floc, slow speed avoids vortex naturally.

_Source: WRC Handbook Ch B1.5; AWWA — Mixing in Water Treatment._`,

  'c-eq-101/m3': `## The dosing system layout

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

## Materials of construction

- **Acid (HCl, dilute H₂SO₄)** — PVC, CPVC; PTFE/Viton seals; Hastelloy if needed. Concentrated sulphuric acid attacks many of these: follow the acid supplier's material list
- **Caustic (NaOH)** — HDPE; EPDM seals; not aluminium / brass
- **Hypochlorite (NaOCl)** — HDPE; Viton or Kalrez seals; tank vent
- **Polymer** — HDPE; mild steel acceptable
- **Lime slurry** — abrasion-resistant: Hastelloy, Hardened SS, ceramic-lined

## Calibration cylinders

A vertical clear tube, vented at the top (a sealed one pulls a vacuum and reads false), with a 3-way valve to suction line:
- Switch valve to "calibrate" — pump draws from cylinder, not tank
- Time the drop in cylinder volume → flow rate
- Verify against expected setpoint

## Anti-siphon valve

Stops chemical being siphoned out of the tank into the main when the pump stops. Spring-loaded check valve. Must be installed close to mainline injection point — long discharge line allows siphon despite check valve.

## Back-pressure valve

A dosing pump needs steady pressure to push against, or it over-doses. Fit a back-pressure valve on the discharge line when the injection point is at low pressure, or lower than the tank. Set it about 1 bar above the highest line pressure, and at least 1.5 bar. Fit a pressure-relief valve between the pump and the first isolating valve, piped back to the tank, so that a closed valve cannot burst the line.

## Common dosing mistakes

- **Pump too far from chemical tank** — long suction line gas-locks
- **No calibration cylinder** — operator can't verify dose
- **Anti-siphon valve missing** — chemical drains into mainline overnight
- **Storage tank uncovered** — bacteria + dust contaminate chemistry
- **No leak detection** — invisible drip becomes visible after R 50 000 of chemical lost

## Maintenance schedule

- Weekly: visual check, calibrate cylinder
- Monthly: replace pump tubing (peristaltic)
- Quarterly: replace diaphragm + valves (diaphragm pumps)
- Annual: hydrotest, full pump strip + rebuild

_Source: ProMinent / LMI / Watson Marlow technical manuals; SANS / OHS chemical-handling regulations._`,

  'c-eq-101/m4': `## Worked example: dosing pump calibration

**Plant data:**
- Coagulant target: 35 mg/L
- Plant flow: 500 m³/d
- Product: PAC 18 % w/w active, density 1.2 kg/L

## Calculate target

Daily active = 500 × 35 = 17 500 g = 17.5 kg/d
Daily as-product = 17.5 / 0.18 = 97.2 kg/d
Daily volume = 97.2 / 1.2 = 81 L/d
Hourly = 81 / 24 = 3.4 L/h
Per-minute = 3.4 × 1000 / 60 = 56 mL/min

## Calibrate

1. Switch suction to calibration cylinder
2. Open suction line, pump primed
3. Note start volume (e.g. 500 mL)
4. Run pump for exactly 60 seconds at intended setpoint
5. Note end volume (e.g. 444 mL)
6. Pumped volume = 500 − 444 = 56 mL → matches target

## If calibration is off

If real flow is 50 mL/min when target is 56:
- Increase pump stroke length (or frequency) until calibration matches
- Re-verify after adjustment

## Verifying dose at the works

Confirmation in the plant — increase coagulant by 10 % and watch settled water turbidity:
- Improvement → dose was on the underside; new dose better
- No change → dose is at optimum
- Worsening → over-dose, restabilising

## Build a calibration log

Per pump:
- Date / time
- Operator
- Pump setpoint
- Calibration result (mL/min)
- Difference vs target
- Notes (tubing replaced, etc.)

This log is key to LIMS-tracked maintenance + audit defense.

_Source: Hadron Coagulants Calculator user guide; pump manufacturer manuals._`,

  /* ───── EQ-201 — Filters & Clarifiers ───── */

  'c-eq-201/m1': `## Sedimentation tanks

Three common geometries:

### Rectangular
Long horizontal tank, water enters one end, settles, exits other end:
- Length-to-width 4–6:1
- Surface overflow rate (SOR) 1.5–2.5 m/h
- Detention 2–4 h
- Sludge collected by chain-and-flight scraper to hopper at inlet end

### Circular (clarifier)
Centre-inlet, peripheral overflow:
- Diameter 5–50 m typical
- SOR 1.0–2.0 m/h
- Centre-driven scraper bridge
- Sludge to centre hopper

### Plate / lamella settler
Tilted plates create multiple parallel settling zones:
- Effective SOR 5–10 m/h (3–5× rectangular)
- Footprint 3–5× smaller
- Plate fouling risk; periodic flush

## Sludge-blanket clarifier

Up-flow, with a "fluidised" sludge blanket suspended at mid-depth:
- SOR 3–4 m/h
- Excellent for stable feeds
- Intolerant of swings
- Used in older plants and select industrial

## Surface Overflow Rate (SOR)

The design parameter. Effectively the maximum upflow velocity a particle has to overcome to escape:

  SOR = Q / A

where Q is overflow flow, A is surface area. A particle settling at velocity vs > SOR will be removed; below, it escapes.

Hazen's law: settling velocity is the design driver, not retention time.

## Weir loading

Outlet weirs limit how fast water leaves:
- Typical 200–250 m³/m·d (8–10 m³/h per linear m)
- Higher rates re-entrain settled solids
- V-notch weirs preferred for low loadings

## Sludge-mechanism types

- **Chain-and-flight** — old workhorse, simple, slow speed
- **Travelling bridge** — better cleaning of corner zones
- **Suction-tube** — for shallow / dilute sludges
- **Helical scraper** — modern, energy-efficient, low-RPM

_Source: WRC Handbook Ch B2; Kawamura — Integrated Design and Operation of Water Treatment Facilities._`,

  'c-eq-201/m2': `## Filter design parameters

A rapid sand or multimedia filter has these key dimensions:

### Bed depth
- Single sand: 0.7–1.2 m
- Dual media (anthracite + sand): 0.8–1.4 m total (anthracite 0.5 m + sand 0.3 m)
- Multimedia: 1.0–1.5 m total

### Filtration rate
- Rapid sand: 5–8 m/h
- Dual media: 8–12 m/h
- Multimedia: 12–15 m/h
- Slow sand: 0.1–0.2 m/h

### Effective size + uniformity coefficient
ES = 10th-percentile grain size; UC = 60th / 10th percentile.

| Media | ES (mm) | UC max |
|---|---|---|
| Anthracite | 1.0–1.2 | 1.7 |
| Silica sand | 0.5–0.7 | 1.5 |
| Garnet | 0.25–0.3 | 1.5 |

Lower UC = more uniform = better stratification + cleaner backwash.

## Support gravels

Between filter media and underdrain, graded gravels prevent media migration:

| Layer | Depth | Size |
|---|---|---|
| Top gravel | 100 mm | 1.2–2.5 mm |
| Mid gravel | 100 mm | 2.5–5 mm |
| Bottom gravel | 100 mm | 5–10 mm |
| Underdrain | — | nozzles/blocks |

Modern Leopold underdrains with fine slots eliminate gravel — saves 300 mm of bed depth.

## Underdrain options

- **Nozzle floors** — plastic strainer nozzles (typically 20–50 per m²) in the floor; the most common type in South Africa
- **Leopold blocks** (modular plastic) — even distribution; can be used without gravel
- **False bottom** — perforated plate with gravels; legacy

## Air-scour vs water-only backwash

Modern: air scour first (mud-balls), then water. A sub-fluidised air + water step comes in between only where the filter is designed for it. Air scour uses less wash water than the older water-only systems and cleans the bed better.

_Source: WRC Handbook Ch B3; AWWA M44 — Backwashing Filter Media._`,

  'c-eq-201/m3': `## Backwash phases

Typical sequence on a multimedia filter designed for a fully fluidised wash. The rates below are for that design only. Most South African sand filters use air scour with a gentler water wash instead: air at about 18–36 m/h, then water at 12–30 m/h, with the bed seldom expanded by more than 10 % (WRC Handbook; see POT-202 m2). Always use the rates your filter was designed for.

### Phase 1: Air scour (mud-ball break)
- Air rate 54–90 m/h
- Duration 2–4 min
- Water level just above sand surface
- Breaks up surface mud, dislodges sticky deposits

### Phase 2: Air + water (sub-fluidised wash)
- Only on filters designed for it; on others, go straight to phase 3
- Air 50–60 m/h
- Water 10–15 m/h (well below fluidisation)
- Duration 3–5 min
- Suspends solids without lifting media

### Phase 3: Water-only (fluidised wash)
- Air off
- Water 36–55 m/h (fluidised, expanded 20–30 %)
- Duration 5–8 min
- Carries solids to wash trough

### Phase 4: Drain or rinse
- Drain to set level for refill
- Or rinse top of bed before service

## Backwash water budget

Total backwash water ≈ 1–3 % of plant production. For a 5 ML/d plant: 50–150 m³/d to drain.

## Wash trough geometry

The trough lip must sit clear of the expanded bed; POT-202 m2 gives the dimensions. Spacing such that horizontal travel < 1 m. V-notch or flat lip:
- V-notch — better for low rise rates, more even distribution
- Flat — handles higher rates

The backwash rise rate is 0.6–0.9 m/min at the wash rate given here (36–55 m/h). Too low and solids fall back; too high and media carries over.

## Backwash rate vs media

The rate must fluidise the coarsest grains of every layer without washing out the finest. Most dual and multimedia beds fall within 36–55 m/h at 25 °C, and coarser media needs the top of the range. Use the media supplier's expansion curve, and check the bed expansion during a wash.

## Cold-water adjustment

Backwash rate depends on water density / viscosity:
- 5 °C: 75 % of 25 °C rate (colder water is more viscous)
- 30 °C: 110 % of 25 °C rate

Plants in winter need lower backwash rates or longer durations to compensate.

_Source: WRC Handbook Ch B3.5; AWWA M44._`,

  'c-eq-201/m4': `## Common filter problems

### Mud-balls
Symptom: head loss climbs rapidly, backwash water dirty.
Cause: insufficient air scour, sticky floc cementing media.
Fix: stronger air scour, longer total wash, occasional NaOH wash (chemical cleaning).

### Channelling / short-circuiting
Symptom: turbidity breakthrough at unusually low head loss.
Cause: media migration, side-wall short-circuit, uneven underdrain.
Fix: probe bed for soft spots, double-backwash to redistribute, repair underdrain.

### Air binding (negative head)
Symptom: filtered flow drops, audible bubbles in bed.
Cause: head loss exceeds water column, dissolved gas comes out of solution.
Fix: keep water level high above bed; reduce run length.

### Cracking / wall pull-away
Symptom: visible 5–10 mm gap around filter wall.
Cause: poorly washed, floc-coated media packs together and shrinks away from the wall, and water then short-circuits through the gap.
Fix: restore the design backwash rate and air scour, cut any polymer overdose, and clean or replace badly coated media.

## Clarifier problems

### Short-circuiting
Symptom: tracer test shows quick early peak.
Cause: poor inlet baffling, floor irregularity, density currents.
Fix: install or improve flocculator-clarifier baffle, even distribution wall.

### Sludge build-up
Symptom: sludge depth climbs, scraper bogs down.
Cause: scraper failure, sludge pump unable to keep up.
Fix: increase sludge withdrawal frequency, verify scraper torque, check sludge pump.

### Floating sludge
Symptom: clumps surface in clarifier.
Cause: gases (CO₂, N₂) generated in sludge layer; sludge too old.
Fix: withdraw sludge more often, and stop the sludge going septic (a shorter sludge residence time in the clarifier, or pre-aeration upstream).

### Algae growth on clarifier walls
Symptom: green / brown slime visible.
Cause: sunlight + nutrients.
Fix: cover, periodic clean, light-resistant cover material.

_Source: WRC Handbook Ch B2.6 + B3.6 (trouble-shooting); Hadron site reports._`,

  /* ───── EQ-202 — Instruments & Calibration ───── */

  'c-eq-202/m1': `## pH electrode

Glass-membrane electrode produces a voltage proportional to pH:

  E = E_0 + (R T / F) × ln(a_H+)

at 25 °C, 59.16 mV per pH unit.

Lifespan: 12–18 months in clean water; 6–12 months in dirty / extreme. Drift signs:
- Slow response (> 30 s to stabilise)
- Slope < 90 % (i.e., not 53 mV per pH unit)
- Erratic readings

Calibration: 2-point with pH 4 / 7 / 10 buffers. Slope 92–102 % is healthy. Replace the probe when the slope stays under 90 % after cleaning.

## ORP electrode

Measures redox potential against reference electrode (Ag/AgCl):
- Used for chlorine residual control (cooling water)
- Range −500 to +800 mV
- Calibration with quinhydrone or Zobell solution
- Pt electrode tip — easily fouled, monthly cleaning

## Conductivity

Measures ionic content via electrical conductance between two cells:

- Cell constant K = 1.0 (typical for clean water)
- 0.1 (low conductivity, e.g., RO permeate)
- 10 (high conductivity, e.g., seawater)

  σ (µS/cm) = G × K

Temperature compensation built in (default 2 % / °C).

Calibration: standard solution (e.g., 1 413 µS/cm KCl) at 25 °C. Cell constant verified annually.

## Common faults

- pH probe slow → glass dirty (clean with dilute HCl), or aged (replace)
- pH drift → reference electrode poisoned (KCl bridge contaminated)
- ORP fluctuating → Pt tip oxidised (clean with dilute HNO₃)
- Conductivity low → cell fouled (clean with dilute acid)

_Source: Hach Analytical Procedures; Endress+Hauser Liquid Analytical handbook._`,

  'c-eq-202/m2': `## Turbidity (nephelometry)

90° scatter from incident light:
- Hach 2100 series — bench / online
- Range 0–10 000 NTU
- Calibration: formazin or polymer-bead standards
- Typical accuracy ± 2 % to 100 NTU; ± 5 % above

Online turbidimeters need:
- Constant flow through the cell, at the rate in the instrument manual (typically 200–750 mL/min for a process turbidimeter)
- Bubble trap (air bubbles read as turbidity)
- Periodic vial cleaning (deposit forms over weeks)

## Residual chlorine

Two technologies:

### DPD photometric
- Reagent (DPD) added to sample, develops pink colour, photometric reading
- Hach CL17 / Endress E+H series
- 0.05–5 mg/L range
- Change the reagents monthly (a set lasts about 30 days) and verify the analyser each time; compare it with a DPD grab sample every day

### Amperometric
- Direct electrochemical reading
- No reagent
- More precise at low residual (< 0.1 mg/L)
- Calibrate weekly against a DPD grab sample; compare daily

For most water plants, DPD is adequate. For drinking-water at low residual, amperometric preferred.

## Chlorine dioxide

- Lovibond comparator (manual)
- Online ClO₂ analysers (Hach, Knick) — selective vs free Cl, chlorite, chlorate
- Dual-probe systems for ClO₂ + chlorite (verifies generator efficiency)

## Maintenance schedule

| Instrument | Cleaning | Calibration |
|---|---|---|
| pH, clean water | Weekly | Weekly buffer check; monthly two-point calibration |
| pH, effluent or strong acid | Weekly | Weekly two-point calibration |
| ORP | Monthly | Quarterly |
| Conductivity | Monthly | Quarterly |
| Turbidity | Monthly cell wipe | Quarterly with formazin |
| Cl₂ DPD | Monthly, with the reagent change | Verify monthly, after the reagent change |
| Cl₂ amperometric | Weekly | Weekly with DPD grab |

These are the usual minimums. Calibrate sooner if a check fails, and follow the maker's manual where it asks for more. The daily grab sample for chlorine is a separate check, not a calibration (see m3).

_Source: Hach Analytical Procedures; AWWA M53 — Operational Monitoring._`,

  'c-eq-202/m3': `## Calibration discipline

Calibration is the single biggest factor distinguishing audit-passing from audit-failing plants. The discipline:

### Two-point cal at minimum
For pH: pH 4 + pH 7 (acidic range) or pH 7 + pH 10 (alkaline range). Both buffers fresh, in-spec date.

### Slope check
Healthy probe: slope 92–102 % of theoretical (54–60 mV/pH).
- < 90 % → probe ageing, replace
- > 102 % → probe error, check buffer fresh

### Drift monitoring
After 7 days at field conditions, check the probe in buffer — it should read within ± 0.05 pH. Recalibrate if it does not, and at least once a month.

### Validation against grab sample
Independently of calibration, compare online reading to grab sample analysed in lab:
- Daily for residual Cl
- Weekly for pH, conductivity
- Monthly for turbidity

### Documentation
Log every calibration:
- Date, time, operator
- Buffer batch / standard batch
- As-found reading + as-left reading
- Slope (for pH); offset (for ORP)
- Pass/fail vs acceptance criteria
- Action if fail (re-cal, probe replace)

## Reference standards

Critical: traceability of calibration standards to national reference (NMISA in SA). When you buy buffer or standard:
- Verify CoA
- Note batch + expiry
- Refrigerate if required
- Single-use small bottles preferred (avoid contamination)

## Documentation in LIMS

LIMS → Instruments records each calibration and shows the next due date in red when it is overdue. Its history is your calibration register for the audit.

## Audit defence

When the auditor asks "show me calibration records for instrument X over past 12 months":
- Pull report from LIMS
- 12 months of dated entries with operator signatures
- Slopes within tolerance
- Validation events logged

This is what good vs bad plant looks like.

_Source: ISO/IEC 17025:2017 § 6.5 (SANAS accreditation)._`,

  'c-eq-202/m4': `## Where calibration lives in the app

The app keeps calibration in two places:

- **LIMS → Instruments** holds the calibration record for each instrument. You log each calibration there, and you see its history and its next due date. The due date turns red when it is overdue, and a "Cal overdue" count shows how many instruments are late
- The **Calibration** tile keeps a reminder for each meter, and shows how many days a meter is overdue

Between them you get:

- Per-meter / per-instrument record
- Calibration interval (days)
- Last cal date + result
- Next cal due date
- A warning in red when a calibration is overdue
- Calibration history visible to auditor

## What goes in each record

For every instrument:
- ID + serial number
- Make + model
- Tag location
- Calibration interval
- Last cal: date, operator, slope, action
- Next cal due
- Status: in-tolerance / out-of-tolerance / scheduled / overdue

## Per-meter interval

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

## Logging cal events

In LIMS → Instruments:

1. Open the instrument's record
2. Log the calibration
3. Record at least:
   - As-found reading
   - As-left reading
   - Slope (for pH); offset (for ORP)
   - Pass / fail
   - Notes
4. Save → the calibration history is updated and the next due date moves on

## Overdue alerts

When a calibration is overdue, its next due date shows in red in LIMS → Instruments, and the Calibration tile shows the number of days overdue. The manager reviews the overdue list weekly. Action either:
- Recalibrate (if instrument still in service)
- Decommission (if replaced or removed)
- Justify the delay (rare — needs manager + QA sign-off)

## Auditor review

Audit trail in Hadron LIMS shows:
- All calibration events
- Who performed (signature + role chip)
- When (timestamp)
- Action

This is the kind of digital audit trail SANAS / ISO auditors increasingly expect.

_Source: Hadron LIMS (Instruments) and Calibration reminders; ISO/IEC 17025 calibration requirements._`,

  /* ───── EQ-301 — Maintenance & Troubleshooting ───── */

  'c-eq-301/m1': `## Maintenance philosophies

### Run-to-failure
Operate equipment until it breaks, then fix. Acceptable for non-critical, low-cost items (e.g., spare submersible pump).

### Time-based PM
Service at fixed intervals (e.g., pump rebuild every 4 000 h). Simple to schedule, often over- or under-services.

### Condition-based monitoring (CBM)
Service triggered by measured condition (vibration rising, oil contamination, temperature rising). Optimum: catches failures before they happen, doesn't service unnecessarily.

### Reliability-Centred Maintenance (RCM)
Holistic — analyse each piece of equipment for failure modes, decide for each whether RTF / time / condition-based is best. Time-intensive to implement; gold standard for critical assets.

## Vibration analysis

For rotating equipment (pumps, blowers, fans):
- Accelerometer on bearing housing
- FFT analysis identifies fault frequencies
- Detects unbalance, misalignment, bearing wear, looseness

Trend over 6+ months. Sudden increase → schedule service.

## Oil analysis

For gearboxes, large pumps:
- Sample oil monthly
- Lab analysis: viscosity, water content, particle count, wear metals
- Detects bearing wear (Fe, Cr, Ni rising), seal failure (water rising), oil ageing (viscosity changing)

## Thermography

Infrared camera for:
- Electrical hotspots (loose connections, overload)
- Bearing failure (hot bearing housing)
- Insulation degradation

Quarterly thermography survey on critical motor circuits and gearbox housings.

## PM register + overdue alerts

Log every PM event in the app: use Service Report for maintenance work, and LIMS → Instruments for calibrations. Monthly review by maintenance manager.

_Source: SAE JA-1011 (RCM); ISO 17359 (Condition Monitoring)._`,

  'c-eq-301/m2': `## The "5 Whys" technique

A failure → ask "why" five times. Don't stop at "operator error":

> Pump failed.
> Why? Bearing seized.
> Why? No oil in housing.
> Why? Operator didn't top up.
> Why? Top-up SOP didn't include this pump.
> Why? When the pump was installed, SOP wasn't updated.

The fix sits at the deepest "why" — update SOP procedure for adding new equipment.

## Ishikawa fishbone diagram

Categorise possible causes:
- **Man** — operator error, training, fatigue
- **Method** — SOP wrong, missing
- **Machine** — equipment issue
- **Material** — chemical, water, parts
- **Measurement** — instruments, sampling
- **Environment** — temperature, humidity, ventilation

Each cause asks the 5-Whys. Visual layout shows multiple contributing factors.

## Pareto of failures

80/20 rule applied to maintenance: 20 % of failure modes cause 80 % of downtime. Identify those modes first.

For most water plants:
- Dosing-pump failures (chemistry stops)
- Filter underdrain damage (filter offline)
- Aeration blower issues (biology fails)
- pH probe drift (operating outside coag pH window)

Focusing PM effort on these 4 categories captures most reliability gain.

## RCA documentation

After major failure:
1. Capture facts immediately (photo, sample, data)
2. Quarantine evidence — don't repair / clean until evidence preserved
3. Convene RCA team (ops, maintenance, engineering)
4. 5-Why session (1–2 h)
5. Document findings + corrective + preventive actions
6. Track CAPA closure
7. Review at quarterly maintenance review

## Common RCA mistakes

- Stopping at first plausible cause
- Blaming "operator error" without asking why operator did that
- Not testing the conclusion (does the proposed fix actually prevent recurrence?)
- Not closing the loop — CAPA opened but not verified

_Source: Apollo Root Cause Analysis methodology; Six Sigma DMAIC._`,

  'c-eq-301/m3': `## Pre-built decision trees

For common faults, a decision tree gets the operator to root cause in minutes. The app's Troubleshoot tool (Learn → Troubleshoot) has a decision tree for each of the five faults that follow:

### RO permeate TDS rising
- Q: Salt passage normalised? Yes/No
  - Yes → check feed-side concentration polarisation, check antiscalant, check feed-pump
  - No → membrane damage (oxidation, biofouling), inspect membrane stage by stage

### Cooling tower algae bloom
- Q: Sunlight + warmth + nutrient? Yes
- Q: Biocide dose adequate? Check log + ORP
  - No → boost biocide
  - Yes → check biocide effectiveness (resistance? rotation?)

### Dosing pump no output
- Q: Pump motor running?
  - No → power, control signal, motor failure
  - Yes → suction issue (gas-locked, empty tank, blocked strainer), discharge issue (blocked line), pump internal (diaphragm rupture)

### Chlorinator not dissolving tablets
- Q: Tablet quality OK?
  - No → reject batch
  - Yes → flow rate too low (fluidisation issue), water ageing, calcium buildup on basket

### Coagulation floc carry-over
- Q: pH inside the jar-test window?
  - No → bring the pH back into the window
  - Yes → Q: dose close to today's jar-test optimum?
    - No → re-jar, reset the dose, check the pump with a draw-down test
    - Yes → Q: good floc in the flocculators?
      - No → mixing: rapid-mix energy, paddle speed, polymer dose
      - Yes → sludge blanket high or desludging overdue → desludge; otherwise hydraulic: overload, inlet turbulence, baffles

## How operators use trees

The decision trees are in the app under Learn → Troubleshoot. When a fault occurs:
1. Open Troubleshoot, select the fault
2. Walk the questions in order
3. Capture observations along the way
4. Reach root cause in 5–10 minutes
5. Apply documented fix

If the tree leads nowhere (root cause not in tree) → flag for engineer review, and write the new branch into your plant's own fault-finding notes.

## Continuously evolving

Each new RCA closes a fault → add what you learned to your plant's fault-finding notes. Over years, these notes become institutional knowledge.

_Source: Hadron Troubleshoot tool (Learn → Troubleshoot); WRC Handbook Ch C3 (operational trouble-shooting)._`,

  'c-eq-301/m4': `## Writing a CAPA that survives audit

A good CAPA report is short, specific, and traceable. Sections:

### Problem statement
What happened, when, where, how detected.

> Example: "On 14 Mar 2024 at 14:30, free chlorine residual at distribution exit dropped to 0.05 mg/L (target 0.5 mg/L). Detected by online analyser. Re-sampled at 14:45, confirmed 0.07 mg/L. Disinfection barrier at risk."

### Immediate action
What was done in the first hour.

> "Manually increased dose by 50 %. Notified plant manager and DWS regional office. Issued precautionary boil-water notice for affected zone. Re-sampled hourly until residual > 0.3 mg/L for 4 consecutive samples."

### Root cause
The 5-Why result.

> "Calcium hypochlorite saturator clogged with calcium scale. Operator hadn't noted feed pressure dropping. Saturator clean SOP last performed 6 months prior, although it is due monthly. SOP not on display."

### Corrective action (fix immediate)
Specific actions.

> "Saturator fully cleaned 14 Mar 2024. Monthly clean put on the maintenance schedule. SOP printed and posted on saturator door. Operator trained on the SOP."

### Preventive action (stop recurrence)
Systemic changes.

> "Pressure trend on saturator added to operator daily walk-down. Alarm threshold of 4 bar feed-pressure increase configured. Calcium hardness in saturator water added to monthly test list."

### Verification
Confirmation it worked.

> "Saturator pressure stable 0.5–1 bar over 4 weeks. No further chlorine residual NCs. Boil-water notice lifted on 18 Mar with the agreement of the public-health authority (Provincial Department of Health): the saturator was fixed, 3 consecutive samples from the zone showed no E. coli, and the residual was back in range across the network."

### Closure
Date + responsible person.

## CAPA review

Quarterly: review all open CAPAs. If any has been open > 90 days without progress, escalate. Audit pulls open CAPAs first.

_Source: ISO 9001 § 10.2 (nonconformity and corrective action)._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 9 — OPERATIONS & SAFETY
     ════════════════════════════════════════════════════════════════ */

  /* ───── OPS-101 — Plant Operations Fundamentals ───── */

  'c-ops-101/m1': `## Pre-shift, mid-shift, post-shift

Every shift follows a discipline:

### Pre-shift (15 min)
- Walk the plant — visual + auditory + olfactory
- Read SCADA / control-room overview
- Review hand-over notes from previous shift
- Confirm chemistry tanks have stock, dosing pumps running
- Note any open NCs / CAPAs you might inherit

### Mid-shift
- Process sample round (turbidity, residual Cl, pH at multiple points)
- Log readings + alarms
- Trim chemistry as needed
- Respond to unusual readings

### Post-shift / hand-over (15 min)
- Update logbook with all events
- Brief incoming shift in person if possible
- Counter-sign hand-over with incoming operator
- Highlight anything pending action

## The pre-shift walk-down

Standard SA municipal works walk-down:

1. Raw water inlet — visible turbidity, smell, debris on screens
2. Coagulant tanks — level, no leaks, pump operating
3. Flocculator — gentle mixing, floc forming
4. Clarifier — sludge depth, no carry-over, weirs even
5. Filter bank — head loss readings, turbidity per filter
6. Clear well — chlorine residual, level
7. Final pump — running, no abnormal sound
8. Chemical store — stocks adequate, bunds dry
9. Effluent / waste — flow normal, no spills

15–20 minutes for a small plant; 45–60 for a big one. Catches 80 % of problems before they become incidents.

## Why it matters

The plant talks to operators who listen. A drip from a flange tomorrow becomes a 3-day shutdown next month if ignored. The discipline of walking the plant builds the situational awareness that distinguishes a Class II operator from a Class IV.

_Source: WISA 2008 P112 — Plant Operations; WRC Handbook Ch C2._`,

  'c-ops-101/m2': `## Why the logbook is sacrosanct

A logbook is a legal record of plant operation. In court (and audit), it's the most credible source of what happened. Rules:

- Time-stamped entries — exact time of each event
- Pen, not pencil — never erasable
- Mistakes corrected with single line through, initialled
- Never tear out a page
- Sign every page
- Counter-sign at hand-over
- Pages numbered sequentially — missing page is suspicious

## What goes in

Every shift:
- Operator name + date + shift
- Plant flow + key readings (turbidity, residual Cl, pH)
- Settings changes (coagulant dose, blower output, etc.)
- Alarm events with time
- Sample collections
- Maintenance activities
- Visitors (regulator, supplier, contractor)
- Unusual events (storm, power-cut, equipment fault)

## What stays out

- Personal opinions ("Joe is incompetent")
- Speculation ("I think the dam is contaminated")
- Anything that's not a verified observation

Stick to facts.

## Counter-sign discipline

At hand-over:
- Incoming operator reads previous shift's notes
- Asks any clarifying questions
- Signs as having received hand-over
- Outgoing operator signs as having handed over

No counter-sign = no hand-over completed. Either party can refuse to sign if they disagree with the record (rare, but allowed).

## Digital logbooks

Modern plants use SCADA-integrated logging:
- Auto-records continuous data
- Operator adds free-text annotations
- Alarms time-stamped automatically
- Hand-over via electronic sign-off

Hadron Service Report tool acts as digital logbook.

_Source: WISA P112; ISO/IEC 17025:2017 § 7.5 and 8.4 — records._`,

  'c-ops-101/m3': `## The escalation matrix

A clear-cut tiered list of who-to-call-when:

### Tier 1 — Internal supervision
**Trigger:** Process upset that can be fixed on shift (chemistry trim, filter early backwash, equipment minor fault).
**Action:** Operator handles, logs in book.

### Tier 2 — Plant manager
**Trigger:** Extended chemistry feed failure, exceedance of operational limit, equipment breakdown.
**Action:** Phone within 15 minutes. Manager decides escalation.

### Tier 3 — Engineer / specialist
**Trigger:** Engineering issue (pump failure, chemistry programme upset), recurring fault.
**Action:** Manager calls; can be next-business-day or immediate.

### Tier 4 — Regulator + public-health
**Trigger:** SANS 241 acute-health exceedance (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, boil-water notice scenario, chemical spill, unsafe water leaving plant.
**Action:** Immediate. Tell the plant manager at once. The water services institution then notifies DWS and the Department of Health, and issues any public notice, within the times set in its incident management protocol. Know those times for your plant.

## Escalation evidence

Bring data:
- Sample results with chain-of-custody
- SCADA trends covering the event
- Timeline of operator actions
- Photos / observations

Without evidence, the regulator's first action will be to demand it; meanwhile the public health risk increases.

## Public-health threshold

Acute-health determinands in SANS 241-1:2015 demand zero tolerance:
- E. coli detected in 100 mL
- Nitrate > 11 mg/L (as N)
- Nitrite > 0.9 mg/L (as N)
- Cyanide > 200 µg/L

Microcystin (limit 1 µg/L) is listed under chronic health, but treat any detection in final water as urgent: escalate at once and do not advise boiling (see OPS-301 m2).

These trigger immediate action, regardless of magnitude. A single positive E. coli warrants escalation.

## Don't over- or under-call

Both equally dangerous. Plant manager who under-calls covers up; regulator finds out later, severe consequences. Operator who over-calls (every minor thing escalates) wastes resources and loses credibility.

Discipline: clear thresholds + documented decision = correct call.

_Source: SANS 241-1:2015 Tables 1 and 2; DWS Drinking Water Management Ch 8._`,

  'c-ops-101/m4': `## The Hadron Service Report tool

Designed for the operator on a site visit. Captures everything in one form:

### Site details
- Site name, GPS, contact person
- Visit date / time / technician
- Reason (routine, incident, commissioning)

### Water readings
- pH, conductivity, ORP, residual Cl
- Tank levels, pump pressures
- Flow rates

### Actions taken
- Free-text description of what was done
- Chemicals dosed (product, qty, point of injection)
- Maintenance actions
- Compliance actions (sampling, calibration)

### Photos
- Site photos (snapshots from operator's phone)
- Equipment condition
- Issues to flag

### Sign-off
- Operator signature (digital)
- Client representative signature
- Date / time stamped

## The output

A branded Hadron PDF report:
- Cover with site + date
- Readings table
- Actions list
- Photos
- Signatures

Auto-saves to LIMS for audit trail. Email to client.

## Workflow

Service tech arrives at site → opens Hadron app on phone → presses + New Report → fills form during visit → captures GPS automatically → photos taken in-app → signatures captured → Generate PDF → emailed to client.

Total time: ~ 15 min beyond the actual technical work.

## Why it beats paper

- Legible (no handwriting interpretation)
- Searchable (LIMS database)
- Immediate (client gets PDF within hours)
- Backed up (cloud-based)
- Compliance-ready (timestamps, geolocation, immutable)

_Source: Hadron Service Report module._`,

  /* ───── OPS-201 — Chemical Handling & SDS ───── */

  'c-ops-201/m1': `## The 16-section SDS (Safety Data Sheet)

GHS standardised the format globally:

1. Identification — product name, supplier, emergency phone
2. Hazard identification — pictograms, signal word, H-statements
3. Composition — chemical name, CAS, %
4. First-aid measures — eye, skin, ingestion, inhalation
5. Fire-fighting — extinguishing media, hazardous combustion
6. Accidental release — spill response
7. Handling and storage
8. Exposure controls / PPE — occupational exposure limits (OEL), engineering controls, PPE specs
9. Physical and chemical properties — pH, density, solubility, etc.
10. Stability and reactivity — incompatibilities, decomposition
11. Toxicology — LD50, route-specific effects
12. Ecology — environmental fate
13. Disposal
14. Transport — UN number, packing group
15. Regulatory
16. Other (date, version, references)

## Pictograms

The standard GHS hazard pictograms:

- **Skull and crossbones** — acute toxicity: can poison or kill quickly
- **Corrosion** — burns skin and eyes, attacks metals
- **Flame** — flammable
- **Health hazard** (a person with a star on the chest) — long-term harm such as cancer or organ damage
- **Gas cylinder** — gas under pressure
- **Exclamation mark** — irritant, or harmful
- **Environment** (dead tree and fish) — toxic to aquatic life
- **Exploding bomb** — explosive
- **Flame over circle** — oxidiser: makes other materials burn

## H-statements vs P-statements

- **H-statements** = Hazard ("H314 Causes severe skin burns and eye damage")
- **P-statements** = Precaution ("P280 Wear protective gloves/protective clothing/eye protection")

Read both. Hazards tell you what can happen; precautions tell you what to do.

## Why operators must read the SDS

- New chemical arrives — read SDS first
- Spill response procedure — section 6
- PPE selection — section 8
- Fire emergency — section 5

The SDS is the most accessible, authoritative source. Keep the current SDS for every chemical in the app under Safety → SDS Library. The library starts empty: add the supplier's SDS for each chemical on your site.

_Source: GHS; SANS 10234 (current edition); Regulations for Hazardous Chemical Agents, 2021._`,

  'c-ops-201/m2': `## Acid handling (HCl, H₂SO₄, citric)

PPE:
- Butyl gloves (nitrile fails on prolonged exposure)
- Splash goggles (face shield for transfers)
- Apron / chemical splash suit
- Closed-toe boots

Fume hazard for HCl and H₂SO₄ — work in well-ventilated area. Always add acid TO water (not vice versa) to avoid violent exotherm.

## Caustic handling (NaOH, KOH)

PPE:
- Butyl or neoprene gloves
- Splash goggles (always)
- Long-sleeved chemical suit
- Apron for transfers

NaOH spills are slow-acting on skin (you don't immediately feel burn) but produce deep tissue damage. Wash any contact for 15 minutes minimum.

## Chlorine handling (Cl₂ gas, NaOCl, HTH)

For Cl₂ gas:
- Routine container change: PVC or rubber gloves and a full-face respirator with a chlorine canister (see DIS-203 m3)
- Leak response: self-contained breathing apparatus (SCBA) and a chlorine gas suit
- Buddy system mandatory

For NaOCl liquid:
- Nitrile / butyl gloves
- Splash goggles
- Apron — bleach destroys clothes

For HTH solid:
- N95 mask for dust during decanting
- Goggles
- Gloves

Critical — never mix these:
- **Sodium hypochlorite or HTH + any acid or acidic coagulant** (HCl, H₂SO₄, alum, ferric chloride, ferric sulphate, PAC) — releases chlorine gas. A tanker offloaded into the wrong tank can gas a whole site
- **Hypochlorite + ammonia** — releases toxic chloramine gases
- **Sodium chlorite + acid, or sodium chlorite + hypochlorite** — releases chlorine dioxide, a toxic gas that can explode
- **TCCA + HTH** — the mixture can ignite or explode, even from traces left in a shared scoop or bucket
- **HTH or TCCA + oil, grease, or other organic material** — fire

Bulk delivery controls:
- A separate, labelled, and locked fill point for each chemical
- Different couplings for hypochlorite and for acids or coagulants
- A signed delivery checklist: check the delivery note against the tank label before the hose is connected
- No unsupervised offloading
- Separate bunds, scoops, and dosing lines for incompatible chemicals

## Sodium chlorite handling (chlorine dioxide plants)

PPE:
- Chemical-resistant gloves of the type named in the supplier's SDS
- Splash goggles (face shield for transfers)
- Chemical apron or splash suit

Sodium chlorite has two dangers of its own:
- **It must never meet acid or hypochlorite outside the generator.** Concentrated chlorite mixed with either one releases chlorine dioxide, a toxic gas that can explode. Store it in its own bund, with its own labelled fill point
- **It is a fire hazard when it dries.** Dried chlorite is a strong oxidiser. Flush spills with plenty of water while they are still wet, and keep the rinse water away from acid. Never let it dry on clothing, gloves, rags, wood, or other organic material. Rinse splashed clothes at once

## Solvent handling (cleaning agents, polymer carriers)

Most polymer makeups use a hydrocarbon carrier. PPE:
- Nitrile gloves
- Goggles
- Organic-vapour respirator where ventilation is poor. It does not supply oxygen, so it is no protection in a confined space (see below)

Flammable; bond + ground for transfers.

## Confined spaces and dangerous gas

Tanks, sumps, pits, manholes, and digesters are confined spaces. PPE alone does not make them safe:

- **Too little oxygen** — you can collapse before you notice anything. Dust masks and canister respirators do not supply oxygen
- **Hydrogen sulphide (H₂S)** — toxic gas from sewage and sludge. It deadens your sense of smell, so smell is no warning
- **Biogas (methane)** — burns, and explodes when it is mixed with air. No smoking, flames, welding, or grinding, and only equipment that is rated for the marked hazardous area
- **Chemical vapours** — left behind in a tank, or coming in through a line that is not isolated

Enter only with a signed permit, isolation, ventilation, a gas test before and during the entry, a trained standby person outside, and a rescue plan. If someone collapses inside, do not go in after them. Raise the alarm and call the rescue team. Only trained rescuers with breathing apparatus and rescue equipment go in. SEW-101 m4 sets out the entry steps.

## General principles

- Always know the chemical before opening the drum
- Never decant alone (buddy system)
- Eye-wash + safety shower within 10 m of every chemical handling station
- First-aid kit + SDS at every transfer point
- After-hours visits: the same PPE and the same rules. If you are alone, do not decant; wait for a second person

_Source: SDSes for HCl, NaOH, NaOCl, HTH, TCCA, Cl₂; Chlorine Handling Information Pack; Regulations for Hazardous Chemical Agents, 2021; Hadron SDS Library (under Safety in the app). The sodium chlorite and confined-space sections are general industry safety practice, not taken from these sources: follow your supplier's SDS and your site's entry procedure._`,

  'c-ops-201/m3': `## A typical transfer scenario

Tanker delivers 5 m³ of 50 % NaOH. Operator must transfer to day tank without spilling, splashing, or hurting anyone.

## Pre-transfer checklist

1. Confirm chemical identity from delivery docs (right product, right strength), and check that the fill point label matches. Offloading into the wrong tank can cause a violent reaction or a chlorine gas release
2. Read SDS section 7 (handling)
3. Don PPE: butyl gloves, splash goggles, chemical apron, boots
4. Ensure eye-wash and safety shower available
5. Confirm receiving tank has capacity (level + space)
6. Check transfer hose: integrity, correct material (HDPE), correct fittings
7. Position spill containment (drip tray, spill pad, dyke)
8. For flammable liquids only (solvents, hydrocarbon-based polymers): bond and earth the tanker and the receiving tank against static. Caustic, acids, and hypochlorite do not need it
9. Notify control room

## During transfer

1. Check that the receiving tank vent is open and clear (the incoming liquid pushes air out; a blocked vent pressurises the tank)
2. Connect hose to tanker
3. Connect hose to receiving tank
4. Open valves slowly (no surge)
5. Monitor flow + level
6. If the level rises slower than the delivery rate, or does not rise → suspect a leak or the wrong tank; stop
7. Do not leave transfer unattended

## End of transfer

1. Close tanker valve
2. Drain hose into receiving tank
3. Close receiving valve
4. Flush hose with water (or appropriate flush) into the receiving tank or a collection drum, never to a stormwater drain
5. Disconnect, store hose
6. Close vent if pressure-rated; or leave open for non-pressurised tank
7. Clean up any drips on dyke
8. Sign delivery docs + log in book

## Lockout / Tagout (LOTO)

Where transfer requires equipment maintenance during the operation, lock out the equipment at its energy source:
- Disconnect electrical supply (lock + tag at MCC)
- Bleed pressure
- Tag the lock with operator's name + date
- Verify isolation by attempting to start

Re-energising requires the same operator to remove their lock, in person.

## Common mistakes

- Skipping bonding / earthing on a flammable liquid → static spark, fire or explosion
- Mixing chemistry by transferring without flush
- Closing receiving valve before tanker valve → pressure buildup
- Walking away during transfer

_Source: SDS section 7; OHS Act and General Safety Regulations; your site's chemical offloading procedure._`,

  'c-ops-201/m4': `## Spill response framework

Same framework regardless of chemical.

**People first:** raise the alarm, move everyone upwind, check the SDS and put on the right PPE. For a gas release, or a large or unknown spill, stay out and call the emergency team (see OPS-301 m4).

### 1. Stop the source, if you can do it safely
- Close valve, plug or upright the drum
- Without source isolation, every other action is firefighting

### 2. Contain
- Sand, vermiculite, spill pads, portable dyke
- Stop spread to drains, sewers, surface water

### 3. Neutralise / absorb
- Acid spill → soda ash, lime
- Caustic spill → diluted citric acid or vinegar
- Solvent spill → vermiculite or proprietary absorbent
- Sodium chlorite spill → the exception: flush with plenty of water and keep it wet. No acid, sawdust, rags, or other organic absorbent (see m2)

### 4. Collect
- Solid absorbent into drums
- Liquid via pump or vacuum
- Label drums with date + chemical

### 5. Decontaminate
- Wash spill area with water (final)
- Test pH or residual chemistry
- Document

### 6. Disposal
- Per chemical waste classification
- Hazardous waste manifest if applicable
- Vendor accepts back the recovered material in some cases

### 7. Report
- Internal: manager, OHS officer
- External: for an incident that harms, or may harm, people or the environment, report to the authorities as soon as you know of it and send a written report within 14 days (NEMA section 30). A spill that may reach a water resource also falls under section 20 of the National Water Act
- Document: incident report, RCA, CAPA

## Chlorine release special procedure

Work the chlorine-leak drill in order. DIS-203 m5 covers each step in more depth.

1. **Raise the alarm.** Sound the alarm and call for help.
2. **Evacuate crosswind, then upwind.** Move sideways, at 90° to the wind, then upwind to the assembly point. Check the windsock.
3. **Count heads.** Account for every person on site.
4. **Call the emergency number** on your site plan, and the chlorine supplier's emergency line.
5. **Only trained responders, in SCBA and a chlorine gas suit, go near the leak.** They find it with ammonia vapour and close the container valve. If the valve or the container itself leaks, they fit the emergency kit.
6. **Never spray water on a leaking container.** Wet chlorine eats the metal away, so the hole gets bigger and the leak gets worse.

If someone is down in the gas, do not go in after them. A trained responder in SCBA removes the casualty to clean air.

Ammonia vapour from a squeeze bottle makes white fumes at the leaking joint. Once the leak has stopped, the responders clear the gas before anyone goes back in without SCBA: the extraction runs to the scrubber, and the air is tested. Then report the release, as in step 7 of the framework above.

## Spill kit contents

Standard kit per chemical area:
- Absorbent material (vermiculite or specific to chemistry)
- Containment dykes (rigid plastic / inflatable)
- Plastic drums + labels
- PPE (gloves, apron, goggles, mask)
- pH indicator + neutralisation chemicals
- First-aid kit
- Emergency contact list

Annually: inspect, replace expired items, train staff on use.

The app's **Spill Quick Reference** has a card each for acid, caustic, chlorine/TCCA, and coagulant spills. Read the card before you approach a spill.

_Source: NEMA section 30; National Water Act section 20; OHS Act; Hadron Spill Quick Reference._`,

  /* ───── OPS-202 — Sampling Best Practice & QMS ───── */

  'c-ops-202/m1': `## The four enemies of a good sample

A sample is supposed to represent the bulk water. Four things compromise that:

### Contamination
External substances enter the sample bottle:
- Dirty bottle (re-used without proper clean)
- Hands touching neck of bottle
- Sampling station leaching plasticiser
- Airborne particulates settling during collection

### Change
Composition shifts after sampling:
- Volatiles escape (Cl₂, THM, sulfide)
- pH drifts (CO₂ uptake / loss)
- Bacteria grow (or die)
- Chemical reactions continue

### Loss
Substances disappear:
- Adsorbing onto bottle wall (metals on glass)
- Settling out (solids)
- Volatilising

### Mixing
Sample doesn't represent its source:
- Stagnant water in plumbing flushes into sample
- Composite samples bias to time of collection
- Bottle inverted, mixing layers

## Bottle pre-cleaning

Standard:
- New bottles for chemical analysis: rinse 3× with sample water before fill
- Never rinse sterile bottles, bottles dosed with thiosulphate, or pre-preserved bottles — rinsing washes out the sterility or the preservative
- Re-used bottles: detergent wash + acid rinse + DI rinse + drying + storage in clean bag
- Microbiology: autoclaved sterile + thiosulfate (chlorine neutraliser)
- Trace metals: acid-rinsed plastic (glass can leach or hold metals). For mercury, use the bottle and preservative the lab sends you

## Taking a microbiological sample at a tap

1. Choose a clean tap fed directly from the main. Remove any hose, aerator, or filter
2. Disinfect the outlet: flame a metal tap, or wipe a plastic tap with a chlorine or alcohol swab
3. Open the tap fully and flush for 2 to 3 minutes, then reduce to a steady flow
4. Open the sterile bottle only when you are ready. Do not touch the neck or the inside of the cap, and do not rinse the bottle
5. Fill to the mark and leave an air space so that the laboratory can shake the sample
6. Close the bottle, label it, and put it in the cooler at once
7. Measure free chlorine at the same tap and record it on the chain-of-custody form

## Preservatives

Per analyte:
- pH — none; measure on site at once
- Conductivity, alkalinity — none; keep cold and analyse within 24 h
- Metals — HNO₃ to pH 2, room temp
- COD, total organic — H₂SO₄ to pH 2, refrigerate
- BOD — none, refrigerate, analyse 48 h
- Microbiology — sodium thiosulfate (dechlorinates), refrigerate
- THMs / VOCs — fill with no headspace; sodium thiosulfate in the vial dechlorinates the sample

## Hold time / cool chain

| Analyte | Max hold |
|---|---|
| pH, residual Cl | 15 min |
| BOD | 48 h |
| COD | 7 d |
| Metals | 6 mo |
| Microbiology | 24 h |
| THMs | 14 d |

Refrigerate to 4 °C immediately. Carry samples in cooler with ice packs; verify temperature on receipt at lab.

_Source: APHA Standard Methods Pt 1060; SANS 5667-3 (preservation and handling of water samples); SANS 241-2; ISO/IEC 17025:2017 (SANAS accreditation)._`,

  'c-ops-202/m2': `## What a CoC form does

A Chain-of-Custody form proves the sample's integrity from collection to result. Its job: any link in the chain who handled the sample is identified.

## Required fields

### Sampling event
- Date, time
- Location (GPS or descriptive)
- Sampler (printed name + signature)
- Sample IDs (barcodes)
- Sample type (raw, treated, distribution, effluent)

### Sample details
- Container type (HDPE, glass, sterile)
- Preservative added
- Volume
- Field readings (pH, residual Cl at sampling)

### Analysis requested
- Per sample: list of tests
- Method codes
- Lab name (if external)

### Custody log
- Each handler: name, signature, date, time
- Each transfer: from / to
- Any storage events (e.g., overnight in laboratory fridge)

## Tamper-evident seals

For high-stakes samples (compliance, dispute):
- Heat-shrink tamper seal over bottle neck
- Cable-tie + numbered tag through carrier handle
- Unbroken seal on receipt = sample authentic

## LIMS booking-in

Sample arrives at lab:
- Scan barcode → matched to CoC entry
- Verify temperature on receipt (cold chain)
- Note any non-conformance (broken seal, late arrival, leaking)
- Assign to analyst
- Status = received in LIMS

## Common mistakes

- Field readings not on CoC
- Sampler not signed
- Lab receipt not signed
- CoC photocopy survives but original lost
- Multiple samples on one CoC without unique IDs

## When CoC matters most

- Regulatory dispute
- Court evidence
- Public-health investigation
- ISO 17025 audit

A weak CoC = the result is contestable.

_Source: ISO/IEC 17025:2017 § 7.4 (SANAS accreditation)._`,

  'c-ops-202/m3': `## ISO 17025 sampling clauses

ISO/IEC 17025:2017 covers sampling in three clauses (7.3, 7.4, and 7.8):

### § 7.3 Sampling

If the lab does sampling:
- Has a sampling plan that addresses sample type, sample size, sampling frequency, statistical considerations
- Documented sampling method
- Trained samplers (records on file)

### § 7.4 Sample handling

- Avoid contamination, deterioration, loss
- Documented procedures for receipt, retention, disposal
- Conditions controlled (T, light, humidity)
- Identification system that prevents confusion

### § 7.8 Reporting of results

- Sampling deviations from plan must be documented
- Any factors that influenced result (sample condition, sampling method) reported
- Results traceable to sampling event

## Sampling plan validation

Critical for compliance. The sampling plan must:
- Be documented (written, version-controlled)
- Be technically defensible (sample size, location, frequency justified)
- Be statistically representative (covers spatial + temporal variation)
- Be reviewed periodically (annually or on operational change)

## Documented method

Step-by-step:
- Pre-sample preparation (bottle, preservative, equipment)
- Sampling location identification
- Field readings to record
- Sample collection technique (grab vs composite, how to fill bottle)
- Preservation and transport
- Receipt at lab

The method is referenced on each CoC. Auditors verify the method matches what was actually done.

## Uncertainty contribution from sampling

Total measurement uncertainty combines the laboratory's uncertainty with the sampling uncertainty.

Sampling can dominate. The figures here are illustrative; use your laboratory's own estimates:
- Spatial variation in a distribution network → can reach 20–50 %
- Temporal variation → composite vs grab differences
- Operator-to-operator variation → typically < 10 %

ISO 17025 requires uncertainty estimation; sampling uncertainty is often the missing piece.

## Audit defence

When auditor asks "show me your sampling procedure":
- Pull current sampling plan
- Pull a recent sample's CoC matching the plan
- Show training records of the sampler
- Show uncertainty calculation including sampling

If any link is missing, the sampling result is contestable.

_Source: ISO/IEC 17025:2017 § 7.3, 7.4, 7.8 (SANAS accreditation)._`,

  /* ───── OPS-301 — Emergency Response & Incident Management ───── */

  'c-ops-301/m1': `## Boil-water notice (BWN)

The strongest public-health intervention a water utility can issue. Tells consumers: assume water is unsafe; boil for 1 min before drinking, brushing teeth, food prep.

## Trigger thresholds

A BWN should be considered when:
- E. coli detected in distribution water
- Coliforms in distribution + history of recent operational issues
- Loss of disinfection residual (< 0.1 mg/L) at distribution point
- Catastrophic equipment failure (filter breakthrough, treatment plant offline)
- Cross-connection / back-siphonage event suspected
- Sustained turbidity > 1 NTU at finished water (Crypto risk)

Boiling kills microbes. It does not remove chemicals or cyanotoxins, and it can concentrate them. For chemical contamination or a cyanotoxin detection, issue a do-not-drink advisory instead of a boil-water notice.

## Public-health authority coordination

A BWN is not solely the utility's call. Coordinate with:
- DWS regional office (regulator)
- Provincial Department of Health (public-health authority)
- Local emergency services (large-scale public communication)

Some utilities have pre-approved BWN scripts and authority to issue immediately; others must consult first. Know your authority before the incident.

## Communication channels

- SMS to subscribers
- Local radio + TV
- Social media + website
- Door-to-door for elderly / vulnerable areas
- Notice at major distribution points + clinics

## Lift criteria

A BWN is lifted when:
- Source of contamination identified and corrected
- 3+ consecutive samples showing absence of E. coli
- Disinfection residual restored network-wide
- Public-health authority concurs

Document everything: the trigger, communication times, sample results, lift decision.

## Cost of BWN

A BWN costs:
- Direct: communication + extra sampling
- Indirect: lost public confidence (months to recover)
- Liability: legal exposure if issued late or missed

But the cost of NOT issuing when needed is enormous — outbreak, deaths, criminal liability.

_Source: DWS Drinking Water Management Ch 8; WHO WSP Module 5._`,

  'c-ops-301/m2': `## What a T&O event looks like

Customer complaints flood in: "the water tastes like dirt", "smells like a swimming pool", "metallic". Three common causes:

### Algae bloom (geosmin / MIB)
Eutrophic dam, summer warming, blue-green algae bloom. Geosmin (earthy) and 2-methyl-isoborneol (MIB, musty) are released into water.

### Chlorinous taste (combined chlorine)
Free chlorine that reacts with ammonia or organic nitrogen forms combined chlorine (chloramines), which gives a chlorinous, swimming-pool taste and smell. Dichloramine and trichloramine cause most of it. They form when the chlorine dose is too low to pass breakpoint, not when it is too high.

### Iron / manganese release
Network biofilm cleared by chlorination event releases accumulated Fe/Mn → metallic taste, brown / black discolouration.

## Response — algae bloom

1. Confirm source via lab analysis (geosmin / MIB, microcystin)
2. Do not simply raise KMnO₄, chlorine or ozone ahead of the clarifier: that can burst the cells and release toxin, taste and odour into the water. Remove the cells whole first (coagulation with DAF or settling), and oxidise after that. Change pre-oxidation only with specialist advice
3. Powdered activated carbon at the head of the plant — 5–25 mg/L
4. If GAC tertiary present, replace if exhausted
5. Source-water management: aerate dam, control bloom

## Response — chlorinous taste

1. Measure free and total chlorine at the works outlet and in the network. Combined chlorine is total minus free
2. If combined chlorine is high, check the raw water for ammonia and raise the chlorine dose to pass breakpoint
3. Never reduce the dose below the residual and Ct that disinfection needs
4. Verify pH at the clear well (7.0–8.0)
5. Check NOM levels (consider enhanced coagulation)

## Response — Fe/Mn

1. Sample distribution to confirm
2. Check on-line analysers at plant
3. Flush affected mains (high-velocity)
4. Investigate at-source if recurring
5. Customer compensation / notification

## Communication

- Acknowledge complaints rapidly (within hours)
- Investigate; communicate findings
- Plan timeline for resolution
- If cyanotoxins may be present in the final water, do **not** issue a boil-water notice. Boiling does not destroy cyanotoxins and can concentrate them. Issue a do-not-drink advisory, arrange an alternative supply, and inform the Department of Health and DWS

## Documentation

Every T&O event:
- Capture in LIMS as a non-conformance (NC)
- Root-cause analysis
- Corrective + preventive action
- Closure with verification samples

Recurring events become corrective and preventive action (CAPA) themes — drive permanent solutions (source-water management, GAC tertiary).

_Source: DWS Drinking Water Management Ch 9; AWWA M57 — Algae and Cyanotoxins._`,

  'c-ops-301/m3': `## Single source of truth

During an incident:
- One spokesperson (chief executive, plant manager, communications officer)
- One agreed message
- Agreed channels (SMS, radio, social media, website)
- Agreed lift criteria

Multiple voices = mixed messages = panic + lawsuits.

## Plain-language briefings

Avoid jargon. The public doesn't know what "free chlorine residual" means. Translate:

- "We had a problem with the chlorine pump. Your water might not have been disinfected for 2 hours. We've fixed it. Boil your water for 1 minute before drinking, just to be safe. We'll tell you when it's safe again."

- Not: "Disinfection failure resulted in non-compliance with SANS 241 acute-health limits."

## Daily updates rule

Once an incident is communicated, daily updates until resolved:
- Same time each day
- Same channels
- Even if there's no progress ("we're still working on it; next update tomorrow at 17:00")

Silence breeds rumours. Daily updates build trust.

## Media coordination

- Designate one media spokesperson
- Brief politicians / ward councillors before public announcement
- Avoid speculation
- Get the technical right before the press conference

## Post-incident review

After the incident:
- Public-thank-you to staff who worked through it
- Public-explanation of what happened and the long-term fix
- Regulatory notifications closed
- Internal RCA + CAPA

Public confidence rebuilds slowly. Honest, timely communication during the incident accelerates that recovery.

## Examples

Cape Town's "Day Zero" campaign in 2017–18 used daily updates, clear water-saving measures, and open reporting of dam levels. Silence during a plant failure has the opposite effect: it costs public trust.

_Source: WHO Pandemic Communication Guidelines (general); Cape Town drought communication case-study._`,

  'c-ops-301/m4': `## The first five minutes

A chemical release is the one emergency on a works that can hurt people within seconds. The first actions are the same for every chemical:

1. Raise the alarm
2. Move everyone crosswind, then upwind and uphill, to the assembly point. Check the windsock
3. Account for every person on site
4. Call the emergency number on your site plan
5. Keep people out until a trained responder with the right PPE takes over

Do not go back for a casualty. Only trained rescuers with breathing apparatus and rescue equipment go in. A rescuer without protection becomes the next casualty.

## Chlorine gas

For chlorine, these first actions are the chlorine-leak drill from DIS-203 m5. Work it in order:

1. **Raise the alarm.** Sound the alarm and call for help.
2. **Evacuate crosswind, then upwind.** Move sideways, at 90° to the wind, then upwind to the assembly point. Check the windsock.
3. **Count heads.** Account for every person on site.
4. **Call the emergency number** on your site plan, and the chlorine supplier's emergency line.
5. **Only trained responders, in SCBA and a chlorine gas suit, go near the leak.** They find it with ammonia vapour and close the container valve. If the valve or the container itself leaks, they fit the emergency kit.
6. **Never spray water on a leaking container.** Wet chlorine eats the metal away, so the hole gets bigger and the leak gets worse.

Once a trained responder in SCBA has brought a casualty out to clean air, keep them still and warm, and get medical help.

## Hypochlorite mixed with acid or coagulant

Sodium hypochlorite mixed with an acid or an acidic coagulant (alum, ferric chloride, PAC) releases chlorine gas. It usually happens during a delivery into the wrong tank.

1. Stop the transfer at once
2. Evacuate crosswind, then upwind. Treat it as a chlorine gas release
3. Do not try to neutralise the tank. Leave it to the emergency services and the supplier
4. Ventilate before anyone goes back in, and test the air first

## Bulk acid or caustic spill

1. Stop the source if you can do it safely
2. Contain the spill in the bund. Block drains and stormwater channels
3. Neutralise and collect it as set out in OPS-201 m4
4. Keep the spill out of the works inlet, the sewer, and any watercourse

## Who must be told

- **Internal:** the plant manager and the health and safety officer, at once
- **Emergency services:** for any gas release, any injury, and any spill you cannot contain
- **NEMA section 30:** an incident that harms, or may harm, people or the environment must be reported to the authorities as soon as you know of it, followed by a written report within 14 days
- **National Water Act section 20:** a spill that reaches, or may reach, a water resource must be reported to DWS
- **OHS Act section 24:** report a serious injury or a major incident to the Department of Employment and Labour at once by phone, then give written notice within 7 days (General Administrative Regulations, regulation 8)

Your site emergency plan lists the names and numbers. Know where it is before you need it.

## After the incident

- Record what happened, with times
- Find the root cause, not just the person
- Agree corrective and preventive actions, with an owner and a date for each
- Replace used emergency equipment and spent canisters before the plant restarts normal work
- Run a debrief with the whole shift

_Source: Chlorine Handling Information Pack; DIS-203 m5; OPS-201 m4; NEMA section 30; National Water Act section 20; OHS Act section 24._`,

  /* ════════════════════════════════════════════════════════════════
     TRACK 10 — WATER CHEMISTRY FOUNDATIONS
     ════════════════════════════════════════════════════════════════ */

  /* ───── CHEM-101 — Inorganic Chemistry Basics ───── */

  'c-chem-101/m1': `## Atoms, moles and Avogadro

Every chemical reaction is a counting exercise. The mole (mol) is chemistry's "dozen": 6.022 × 10²³ particles.

  1 mol of any element = atomic mass in grams

So 1 mol of Na = 23 g; 1 mol of Cl = 35.45 g; 1 mol of NaCl = 58.45 g.

For water treatment, mole-thinking matters because:
- Stoichiometry (acid + base) requires mole ratios
- Concentration units convert via molar mass
- Equivalents (eq/L) need valence

## Cations vs anions

- **Cations** — positively charged. In water: Na⁺, K⁺, Ca²⁺, Mg²⁺, NH₄⁺, Fe²⁺, Mn²⁺, H⁺
- **Anions** — negatively charged. In water: Cl⁻, SO₄²⁻, HCO₃⁻, NO₃⁻, NO₂⁻, OH⁻, F⁻, CO₃²⁻

A water sample with 60 mg/L Ca, 15 mg/L Mg, 30 mg/L Na, 40 mg/L SO₄, 50 mg/L Cl, 200 mg/L HCO₃ — at first glance just numbers. Convert to meq/L (concentration ÷ equivalent weight) and verify:

  meq cations = meq anions
  3.0 + 1.2 + 1.3 = 5.5 and 0.8 + 1.4 + 3.3 = 5.5

If they don't balance ± 5 %, sample analysis is wrong. Operators rarely get this wrong; lab errors do.

## Activity vs concentration

In dilute fresh water, _concentration_ ≈ _activity_. In high-TDS water (cooling water, RO concentrate, seawater), the actual chemical "thermodynamic" activity is lower than the concentration suggests, because of ion-shielding.

For most water-treatment calcs in fresh water, use concentration. For high-TDS work, use activity coefficient corrections (Debye-Hückel approximation).

## The periodic table's relevant cells

Most water-treatment chemistry involves:
- H, O, N (water + nutrients)
- Ca, Mg (hardness)
- Na, K (the counter-ions that balance bicarbonate, chloride, and sulfate)
- Cl, S (anions, oxidation states)
- Fe, Mn (oxidisable metals)
- C (alkalinity / NOM)

You don't need to memorise the whole table — just the chemistry that affects water.

_Source: WRC Handbook Ch A3; Stumm & Morgan — Aquatic Chemistry._`,

  'c-chem-101/m2': `## mg/L = ppm (in water)

For dilute aqueous solutions, mg/L ≈ ppm (mass/mass) because water density is 1 kg/L.

This breaks down at high concentration; for 100 g/L solutions, mass-mass and mass-volume diverge. For most water-treatment work, just use mg/L.

## Molarity (M)

  M = mol/L = (mg/L) / (molar mass)

Example: 35 mg/L NaCl = 35 / 58.45 = 0.60 mmol/L = 0.60 × 10⁻³ M.

Useful when you need stoichiometric reasoning (acid-base, oxidation-reduction).

## Equivalents (eq/L)

  eq/L = (mg/L) / (equivalent weight) = M × valence

Equivalent weight = molar mass / valence.

For Ca²⁺: equivalent weight = 40 / 2 = 20. So 80 mg/L Ca²⁺ = 4 meq/L = 2 mmol/L.

Equivalents are the natural unit for ion-exchange capacity, alkalinity titration, and acid-base calcs.

## Percent (% w/v)

  1 % w/v = 1 g per 100 mL = 10 g/L = 10 000 mg/L

So a 32 % w/v solution holds 320 g/L. Commercial acids are sold as % w/w (mass per mass), so you must also use the density.

For a 32 % w/w HCl, density 1.16 kg/L, the active mass is:
  1.16 × 0.32 × 1000 = 371 g/L active HCl
  371 / 36.5 = 10.2 M

## Conversions in practice

Use the Hadron Unit Converter calc to switch between:
- Molarity (M) ↔ ppm (mg/L)
- Normality (N = eq/L) ↔ ppm
- % w/v ↔ ppm

Example: HCl 32 % at density 1.16 → 371 000 mg/L → 10.2 M → 10.2 N (HCl monoprotic).

## Mistakes to avoid

- Forgetting molar mass when converting M to mg/L
- Using mg/L of HCl as "32 mg/L" when product is 32 % (3 orders of magnitude wrong)
- Conflating moles and equivalents for divalent species

_Source: WRC Handbook Ch A3; Hadron Unit Converter calc._`,

  'c-chem-101/m3': `## Major ions in natural waters

Typical SA municipal water profile:

| Ion | Range (mg/L) | Note |
|---|---|---|
| Ca²⁺ | 30–120 | Hardness contributor |
| Mg²⁺ | 5–30 | Hardness contributor |
| Na⁺ | 20–80 | Aesthetic at high level |
| K⁺ | 1–10 | Usually minor |
| HCO₃⁻ | 100–250 | Alkalinity dominant |
| Cl⁻ | 30–100 | Aesthetic at > 300 |
| SO₄²⁻ | 30–100 | Aesthetic at > 250 |
| NO₃⁻ (as N) | 0.5–10 | Health if > 11 (as N) |

These are the "major-ion" set that defines water character.

## Cation–anion balance

Sum of meq of cations should equal sum of meq of anions (electroneutrality):

  Ca²⁺/40 × 2 + Mg²⁺/24 × 2 + Na⁺/23 + K⁺/39 = HCO₃⁻/61 + Cl⁻/35.45 + SO₄²⁻/96 × 2 + NO₃⁻/62

(Each ion's mg/L divided by its molar mass × valence.)

If cation meq ≠ anion meq within ± 5 %, lab made an error or analysis is incomplete.

## TDS calculation from ions

  TDS (mg/L) = sum of major-ion concentrations + silica + minor

For most fresh waters: TDS (mg/L) ≈ 0.6 × EC (µS/cm). Because 1 mS/m = 10 µS/cm, that is about 6 × EC in mS/m. Cation-anion balance verifies the sum.

## Hardness — what it really is

Hardness = sum of multivalent cations expressed as CaCO₃:

  Hardness (mg/L as CaCO₃) = Ca²⁺/40 × 100 + Mg²⁺/24 × 100

Categories:
- < 75 mg/L: soft
- 75–150: moderately hard
- 150–300: hard
- > 300: very hard

## Alkalinity — distinct from pH

Alkalinity = capacity to neutralise acid:

  Total alkalinity (mg/L as CaCO₃) = HCO₃⁻ + 2·CO₃²⁻ + OH⁻ (each in mmol/L) × 50

Most natural water alkalinity is HCO₃⁻. Higher pH waters get CO₃²⁻ contribution.

A water with pH 8.3, alkalinity 200, hardness 150 is well-buffered — adding acid to it produces only modest pH change.

_Source: WRC Handbook Ch A3; Stumm & Morgan Ch 4._`,

  'c-chem-101/m4': `## Real-life conversions

Five exercises operators do every week:

### 1. HCl 32 % to molarity
- Product: 32 % w/w, density 1.16 kg/L
- Active mass per L = 1.16 × 0.32 × 1000 = 371 g/L
- Molar mass HCl = 36.5
- Molarity = 371 / 36.5 = 10.2 M

### 2. Lime kg/day from acid mg/L
- Plant flow: 5 ML/d
- Acid demand (as CaCO₃ equivalent): 50 mg/L
- Daily acid load = 5 000 × 50 = 250 000 g = 250 kg/d as CaCO₃
- Convert to Ca(OH)₂ neutraliser: equivalent weight Ca(OH)₂ = 37; CaCO₃ = 50
- Ratio: 37/50 = 0.74
- Ca(OH)₂ daily = 250 × 0.74 = 185 kg/d
- Adjust for product purity (e.g., 90 %): 185 / 0.9 = 206 kg/d

### 3. TDS estimate from EC
- EC: 80 mS/m at 25 °C
- TDS factor 0.6 (fresh water): TDS = 0.6 × 800 = 480 mg/L
- Confirm with ion balance if available

### 4. Alkalinity to pH change
- Add 50 mg/L HCl as CaCO₃ to water with alk 200, pH 8.0
- Net alkalinity post-acid = 150 mg/L
- Approximate post-pH ≈ 6.8 while the CO₂ stays in solution (closed pipe). It recovers towards 7.5 once the CO₂ strips out in an open tank
- Use Hadron LSI calc for accurate computation

### 5. Polymer dose
- Polymer 1 % w/v stock, density 1.05
- Required field dose: 0.5 mg/L
- Plant flow: 100 m³/h
- Daily mass = 100 × 24 × 0.5 = 1 200 g/d active
- Daily volume of stock = 1 200 / 10 g/L = 120 L/d
- Hourly = 5 L/h pump rate

## Practice habits

Do conversions every shift. The Hadron Unit Converter calc is your friend, but understand the maths underneath. Operators who can't convert without the calc are vulnerable when the calc isn't available.

_Source: WRC Handbook end-of-chapter exercises; Hadron Unit Converter Calc._`,

  /* ───── CHEM-102 — pH, Alkalinity & Hardness ───── */

  'c-chem-102/m1': `## pH in depth

pH is defined as:

  pH = −log a(H⁺)

where a(H⁺) is the _activity_ of H⁺ (close to concentration in dilute solution). Range 0–14:

- pH 0 = 1 M H⁺ (strong acid)
- pH 7 = 10⁻⁷ M H⁺ (neutral, pure water)
- pH 14 = 10⁻¹⁴ M H⁺ (strong base)

Each unit is 10× stronger. pH 5 is 100× more acidic than pH 7.

## Activity and ionic strength

In dilute fresh water, activity ≈ concentration. In high-TDS:
- Activity coefficient < 1
- True activity is lower than concentration measurement
- pH meter reads activity; chemistry uses activity

For routine water work in TDS < 1 000 mg/L, ignore the difference. For RO concentrate, brine, cooling water at high cycles, apply Debye-Hückel correction (or use specialised software).

## Buffer capacity (β)

A buffer resists pH change when acid or base is added. Quantified as:

  β = dC_acid / dpH

The change in acid (mol/L) per unit pH change. Higher β = more buffering.

In water treatment:
- Carbonate system (HCO₃⁻ ⇌ CO₃²⁻) is the natural buffer
- Maximum β at pH = pKa: about 6.4 for H₂CO₃/HCO₃⁻, and about 10.3 for HCO₃⁻/CO₃²⁻
- At alkalinity 100–200 mg/L as CaCO₃, β is significant — adding 10 mg/L HCl barely shifts pH

## pH vs acidity (titratable acidity)

- **pH** — instantaneous H⁺ activity
- **Acidity** — how much OH⁻ you need to neutralise

Two waters can have the same pH but very different titratable acidity if they have different alkalinity. This matters for boilers (where carry-over of CO₂ acidity can corrode condensate piping despite "neutral" pH at production).

## Practical implications

- pH alone tells you nothing about how a water will behave when chemistry is added
- Always know alkalinity and hardness alongside pH
- Buffer capacity dictates how much acid / base you need to dose

_Source: Stumm & Morgan Ch 3; APHA Standard Methods._`,

  'c-chem-102/m2': `## Alkalinity is not pH

A water at pH 7.0 with alkalinity 300 mg/L is _strongly buffered_; adding 50 mg/L HCl drops pH to ~ 6.5. A water at pH 7.0 with alkalinity 30 mg/L is poorly buffered; the same 50 mg/L of HCl uses up all of the alkalinity and drops the pH to about 3.

Alkalinity is the capacity, pH is the state.

## Total alkalinity = sum of acid-neutralising species

  Total alk (mg/L as CaCO₃) = (HCO₃⁻ + 2·CO₃²⁻ + OH⁻) × 50 / 1000 × 1000
                             = (HCO₃⁻ in mmol/L + 2·CO₃²⁻ + OH⁻) × 50

Most natural fresh water:
- pH < 8.3: alkalinity = HCO₃⁻
- pH 8.3–10: HCO₃⁻ + CO₃²⁻
- pH > 10: HCO₃⁻ + CO₃²⁻ + OH⁻

## Phenolphthalein vs total alkalinity

Two-stage titration:
- Phenolphthalein alkalinity (P) = endpoint at pH 8.3 (corresponds to OH⁻ + ½ CO₃²⁻)
- Methyl-orange alkalinity (M) = endpoint at pH 4.5 (corresponds to total alkalinity = OH⁻ + CO₃²⁻ + HCO₃⁻)

Compare P and M to determine ratio:

| Relationship | Meaning |
|---|---|
| P = 0 | Only HCO₃⁻ |
| 2P < M | HCO₃⁻ + CO₃²⁻ |
| 2P = M | Only CO₃²⁻ |
| 2P > M | OH⁻ + CO₃²⁻ |
| P = M | Only OH⁻ |

This is the standard alkalinity relationship table (Standard Methods 2320 B) — useful for diagnosing pH > 8.3 conditions.

## Carbonate-bicarbonate-hydroxide split

For boilers, pool water and high-pH systems, knowing the split matters because OH⁻ alkalinity is corrosive in boilers (caustic gouging) and scaling in pools.

Most fresh water at pH 7.5–8.3 is essentially all HCO₃⁻; that's the simple case.

_Source: APHA 2320; WRC Handbook Ch A3._`,

  'c-chem-102/m3': `## What hardness is

Hardness is the sum of multivalent cations expressed as CaCO₃ equivalents:

  Total hardness = Ca²⁺ + Mg²⁺ (in CaCO₃ units)

In some natural waters, Sr²⁺, Ba²⁺ contribute too, but Ca + Mg dominate.

## Ca / Mg / total split

Ca and Mg can be measured separately:

- **Total hardness** by EDTA at pH 10 (Eriochrome Black T indicator)
- **Ca hardness** by EDTA at pH 12 (Mg precipitates out, Murexide indicator)
- **Mg hardness** = total − Ca

Ratio Ca:Mg in SA waters typically 1.5:1 to 4:1 depending on geology.

## Carbonate vs non-carbonate hardness

- **Carbonate hardness** = the portion of hardness associated with HCO₃⁻ alkalinity. Removed by boiling (CaCO₃ precipitates).
- **Non-carbonate hardness** = associated with Cl⁻, SO₄²⁻. Doesn't go away with boiling.

  Non-carbonate hardness = Total hardness − Total alkalinity (when both expressed as CaCO₃, and hardness > alkalinity)

If alkalinity > hardness, all hardness is carbonate.

## EDTA titration

The standard hardness test:
- Buffer to pH 10 (ammonium hydroxide buffer)
- Add Eriochrome Black T indicator (red in presence of Ca/Mg, blue when removed)
- Titrate with 0.01 M EDTA until colour changes red → blue
- mL EDTA × 1 000 / sample volume = mg/L as CaCO₃

## Hardness categories

- < 75 mg/L: soft (lathers easily, geyser-friendly, but can be corrosive)
- 75–150: moderately hard
- 150–300: hard (typical SA municipal)
- > 300: very hard (geyser scale, soap waste, washing complaints)

These bands are a common classification, in mg/L as CaCO₃. SANS 241-1:2015 sets no limit for hardness.

## Why operators care

- Boilers: hardness must approach zero in feedwater
- Cooling water: cycle limit set by hardness × alkalinity (LSI)
- Drinking water: aesthetic threshold 150–300 mg/L
- Reverse osmosis: scaling potential set by hardness in concentrate

_Source: APHA 2340; WRC Handbook Ch A3._`,

  'c-chem-102/m4': `## Putting it together — LSI

The Langelier Saturation Index integrates pH, alkalinity, hardness, temperature and TDS into a single scaling-corrosion indicator:

  LSI = pH_actual − pH_saturated

where pH_saturated is the pH at which CaCO₃ would precipitate at given Ca, alkalinity, T, TDS:

  pH_s ≈ 9.3 + (TDS term) + (T term) − (Ca log term) − (alkalinity log term)

Hadron LSI calc does the calculation. You provide:
- pH
- Temperature (°C)
- Calcium hardness (mg/L as CaCO₃)
- Total alkalinity (mg/L as CaCO₃)
- Total dissolved solids (mg/L)

Output: LSI value.

## Reading the LSI

| LSI | Meaning |
|---|---|
| < −2 | Strongly corrosive — pipes dissolve |
| −1 to −2 | Mildly corrosive |
| −0.3 to +0.3 | Balanced |
| +1 to +2 | Mildly scaling |
| > +2 | Strongly scaling |

Most municipal water targets ± 0.3.

## Practical use

For a cooling tower at 5 cycles:
- Make-up water LSI: −0.5 (corrosive)
- Concentration ×5 → LSI rises to +1.5 (mildly scaling)
- With phosphonate antiscalant: holds in suspension, no actual scale

For a borehole supplying RO:
- Raw LSI +0.8 (scaling risk)
- After acid feed for pre-treatment: LSI 0 (balanced)
- Concentrate at 75 % recovery: LSI back to +1.5 (antiscalant essential)

## RSI (Ryznar Stability Index)

  RSI = 2 × pH_s − pH_actual

Categories:
- < 5: heavy scale
- 5–6: light scale
- 6–7: balanced
- 7–8: corrosive
- > 8: strong corrosion

LSI and RSI usually point the same way, but they can disagree for water that is close to balance (see COOL-302). RSI gives a more interpretable number for pipe-system design.

## Use case

Whenever a calculation involves cycling, mixing, or temperature-change-with-stable-chemistry, run LSI. The Hadron LSI calc is the fastest way to predict whether your chemistry stays stable, scales, or corrodes.

_Source: Langelier 1936; Hadron LSI Calc; Nalco Water Handbook Ch 2._`,

  /* ───── CHEM-201 — Solubility, Saturation & LSI ───── */

  'c-chem-201/m1': `## Solubility product (Ksp)

For an ionic solid M_a A_b in water:

  M_a A_b ⇌ a M⁺ + b A⁻
  Ksp = [M⁺]^a × [A⁻]^b

Example: CaCO₃ → Ca²⁺ + CO₃²⁻; Ksp ≈ 4.5 × 10⁻⁹.

If [Ca²⁺] × [CO₃²⁻] < Ksp, the solid dissolves. If > Ksp, the solid precipitates. If = Ksp, equilibrium.

## Ion product vs Ksp

The actual product of dissolved ion concentrations (ion product, IP) compared to Ksp:

- IP / Ksp = saturation index
- < 1: undersaturated
- = 1: saturated
- > 1: supersaturated (precipitate forms)

LSI is essentially this comparison expressed as log:

  LSI = log(IP / Ksp_eff)

## Common-ion effect

Adding a common ion suppresses solubility. Example: adding more Ca²⁺ to water saturated with CaCO₃ shifts equilibrium toward precipitation.

In cooling water at 5× cycles, both Ca²⁺ and CO₃²⁻ have concentrated 5× → IP grows as the square (25×) → far more supersaturated than at 1×.

## Activity correction

In high-TDS water, true thermodynamic activity is lower than concentration:

  a_i = γ_i × C_i

where γ is activity coefficient (< 1 for high ionic strength).

For dilute fresh water, γ ≈ 1.0; for cooling water at 5× cycles, γ might be 0.6–0.7.

This is why the Stiff-Davis index (S&DSI) replaces the LSI in seawater, brine and RO concentrate with a TDS over about 10 000 mg/L. Cooling water is normally well below that, so the LSI still applies there.

## Solubility limits in practice

| Salt | Ksp | Practical limit (mg/L) at 25 °C |
|---|---|---|
| CaCO₃ | 4.5 × 10⁻⁹ | 50–80 (LSI dependent) |
| CaSO₄·2H₂O | 4.9 × 10⁻⁵ | 2 100 |
| Mg(OH)₂ | 5.6 × 10⁻¹² | about 14 as Mg (at pH 10) |
| BaSO₄ | 1.1 × 10⁻¹⁰ | 2.5 |
| SiO₂ | — | 150 |

The numbers shift with temperature — CaCO₃ becomes _less_ soluble at higher temperature (unusual for salts), which is why hot-water heaters scale.

_Source: Stumm & Morgan Ch 6; Snoeyink & Jenkins — Water Chemistry._`,

  'c-chem-201/m2': `## Indices side-by-side

Different applications need different indices:

### LSI (Langelier Saturation Index)
For water with a TDS up to about 10 000 mg/L (the limit ASTM uses for RO concentrate). Predicts CaCO₃ scaling.
- LSI > 0: scaling
- LSI < 0: corrosive
- LSI ≈ 0: balanced

### RSI (Ryznar Stability Index)
Empirical, derived from LSI + plant experience:
  RSI = 2pH_s − pH

| RSI | Behaviour |
|---|---|
| < 5 | Heavy scale |
| 5–6 | Light scale |
| 6–7 | Balanced |
| 7–8 | Corrosive |
| > 8 | Strong corrosion |

Some references, including the one used in COOL-302, use a single threshold: RSI under 6 is scale-forming and over 6 is corrosive. Between 6 and 7, treat the index as a guide only.

### PSI (Puckorius Stability Index)
For cooling water specifically. Adjusts LSI for high-cycle effects:
  pH_eq = 1.465 × log(alk) + 4.54
  PSI = 2pH_s − pH_eq

PSI > 6 → corrosive; < 6 → scaling. Used in modern Nalco-style cooling water assessment.

### S&DSI (Stiff-Davis Stability Index)
For water with a TDS over about 10 000 mg/L: seawater, brine, and strong RO concentrate. Activity-coefficient corrected.

  S&DSI = pH − pH_s − activity_correction

### Larson-Skold Index
For pipe corrosion (not CaCO₃ scaling). Based on Cl⁻ + SO₄²⁻ vs HCO₃⁻ ratio. > 1.2 = aggressive.

## Picking the right one

| Application | Index |
|---|---|
| Drinking water | LSI |
| Cooling water | LSI + PSI |
| Boiler | not LSI (use phosphate-pH curve instead) |
| Brackish RO concentrate | LSI up to about 10 000 mg/L TDS, S&DSI above that |
| Seawater RO | S&DSI |
| Mining process water | Larson-Skold for pipes |

The app's LSI & RSI Index tool calculates LSI, RSI, PSI and S&DSI from one water analysis. For S&DSI it works out the activity correction from the TDS. Compare the indices; consistent direction = robust answer. Disagreement between indices = water is in a transition regime, dose carefully.

_Source: AWWA M58 — Internal Corrosion Control; Nalco Water Handbook Ch 2; ASTM D3739 (LSI for RO) and D4582 (S&DSI for RO); Hadron LSI Calc._`,

  'c-chem-201/m3': `## A real cooling-water example

**Make-up water:**
- pH 7.4
- Ca 60 mg/L as CaCO₃
- Mg 25 mg/L
- Total alkalinity 150 mg/L as CaCO₃
- TDS 350 mg/L
- T 25 °C

LSI at 1× cycle: −0.5 (mildly corrosive — needs corrosion inhibitor).

## At 3 cycles

- Ca → 180 mg/L
- Alk → 450 mg/L
- TDS → 1 050 mg/L
- pH (rises with alkalinity concentration) → ~ 8.0

LSI rises to about +0.8 (mildly scaling). Manageable with phosphonate.

The pH values in this example are field estimates. The Puckorius equilibrium formula in m2 gives higher values (about 8.4, 8.75, and 9.05 at 3, 5, and 8 cycles), so always measure the tower pH and use the measured value.

## At 5 cycles

- Ca → 300 mg/L
- Alk → 750 mg/L
- TDS → 1 750 mg/L
- pH → ~ 8.3

LSI ~ +1.5 (scaling). Polymer programme essential. Some operators add acid feed (drop pH 0.3) to keep LSI < 1.

## At 8 cycles

- Ca → 480
- Alk → 1 200
- TDS → 2 800
- pH → ~ 8.5

LSI ~ +2.2 (heavy scale risk). Acid feed mandatory. Still risky for silica and CaSO₄.

## Polymer support strategy

At LSI < +1: phosphonate alone (HEDP, ATMP) — typical 5–15 mg/L
At LSI +1 to +2: phosphonate + polyacrylate (e.g. AA-AMPS) — 10–25 mg/L combined
At LSI > +2: aggressive blend + acid feed; consider higher cycles only with full-time chemistry monitoring

## Acid feed for cycle bump

Adding sulfuric acid (or HCl) reduces alkalinity 1:1 (as CaCO₃ equivalents), drops pH, and lowers LSI:
- Each 0.1 pH drop → 0.1 LSI drop
- Each 50 mg/L alkalinity reduction → ~ 0.2 LSI drop

The two effects add up. To bring a 4-cycle tower from LSI +1.5 down to +0.5, the acid must, for example, take out 50 mg/L of alkalinity (−0.2) and lower the pH by 0.8 (−0.8).

## Trade-off

Acid feed risks localised low pH (corrosion) if pump fails. Use:
- Two pH probes for redundancy
- Safety override on dose
- Backup dose system for critical operations

_Source: Hadron LSI / Cooling Tower calculators; Nalco Water Handbook Ch 18._`,

  /* ───── CHEM-202 — Microbiology Basics ───── */

  'c-chem-202/m1': `## Why coliforms ≠ pathogens

The original water-treatment microbiology was disease-focused — looking for cholera, typhoid, dysentery directly. But these pathogens are hard to detect (low numbers, specialised media, slow).

Coliforms — a much larger group of intestinal bacteria — are present in much higher numbers when faecal contamination occurs, and they're easy to grow on standard media. So the industry settled on coliforms as **indicators**: not the pathogens themselves, but a reliable warning sign.

## The coliform hierarchy

### Total coliforms (TC)
Lactose-fermenting Gram-negative rods. Includes _E. coli_, _Klebsiella_, _Citrobacter_, _Enterobacter_. Found everywhere — soil, plants, surface water, intestinal tract. Detection in finished water = "anything could be wrong" — broad indicator.

### Faecal coliforms (FC)
Sub-set of TC that grows at 44 °C (vs 35 °C TC). More specific to intestinal origin.

### E. coli
Sub-set of FC. Specific to mammalian / bird intestines. Detection = recent faecal contamination.

| Indicator | What it signals |
|---|---|
| TC > 10 cfu/100 mL | Treatment failure or distribution issue |
| FC present | Faecal contamination, recent or via warm-blooded source |
| E. coli present | Recent faecal contamination, public-health risk |

## Limitations of indicators

- Cryptosporidium, viruses, some pathogens don't correlate well with coliform numbers (more chlorine-resistant)
- Modern molecular tests (PCR, viability indicators) emerging but not yet standard
- "Indicator absence" doesn't guarantee "pathogen absence"

## When indicators are enough

For routine drinking-water monitoring, the indicator system works. For incident investigation, supplement with direct pathogen testing (if available).

## Recreational vs drinking water

For natural bathing water (rivers, dams, beaches), guideline levels for faecal indicators are higher than for drinking water, because people swallow far less. Treated pool water is different: like drinking water, it must show no E. coli in 100 mL. For drinking water, zero tolerance for E. coli.

_Source: APHA 9000-9999; SANS 241:2015 § 5; WHO Guidelines._`,

  'c-chem-202/m2': `## What HPC tells you

Heterotrophic Plate Count = total culturable aerobic and facultative anaerobic bacteria at standard incubation. Method APHA 9215, R2A medium, 7 days at 22 °C (or 30 °C). The SANS 241 limit is based on the standard plate count (35–37 °C for 48 hours). R2A counts are higher, so do not compare them directly with the limit.

## What HPC doesn't tell you

- Identity of bacteria (just total count)
- Pathogen presence (HPC organisms are mostly harmless saprophytes)
- Recent faecal contamination (better tracked by E. coli)

## Why operators care

HPC is the **trend** indicator. A water plant whose HPC is consistently below 100 cfu/mL has good biological control. A plant whose HPC drifts upward over months — say 100 → 500 → 1 500 — is biofilm-fouling somewhere.

SANS 241 limit: 1 000 cfu/mL. Many utilities target 100 or below.

## Causes of rising HPC

- Biofilm growth on pipework, tank walls
- Inadequate disinfection (residual too low, too short contact time)
- Contamination from pipe repair, tank cleaning
- Algae bloom releasing biodegradable carbon
- High TOC (organic carbon) feeding bacteria growth

## Reading HPC numbers

Single-event spikes are common (sample contamination, lab variability). Consistent rise over multiple months = real signal.

Track per location: source, post-coag, post-filter, clear well, distribution at 1 km, distribution at 50 km. Identify where HPC rises — that's where biofilm lives.

## What to do

- Boost residual chlorine where HPC rising
- Schedule reservoir / tank cleaning
- Investigate pipe biofilm with pigging or chemical clean
- Reduce TOC at source if possible

## R2A medium

R2A is "low-nutrient" medium — slow-growing oligotrophs (typical drinking-water bacteria) prefer it. Higher-nutrient media (e.g., plate count agar) underestimate HPC because oligotrophs don't grow well.

_Source: APHA 9215; SANS 241:2015 § 5; AWWA M48 — Water Quality Surveillance._`,

  'c-chem-202/m3': `## Legionella in a cooling tower
_Legionella pneumophila_ causes Legionnaires' disease, a pneumonia that kills 5–20 % of those who contract it. This module is the cooling-water view of it. **POT-303 is the full course on Legionella**: its biology, who is at risk, the risk assessment and the water management programme under SANS 893-1 and SANS 893-2. Take POT-303 if you are responsible for a site's Legionella control.

## Why cooling towers
The bacteria grow between about 20 and 50 °C, best at 35–45 °C — the normal temperature of a cooling-tower basin. A tower also makes **aerosol**: drift droplets of 1–5 µm are small enough to reach deep into the lungs, and they can carry hundreds of metres downwind. Warm water, nutrients, biofilm and aerosol together make the cooling tower the classic outbreak source.

## Where it grows in a tower
- Biofilm on the fill and in the basin
- Sediment and sludge at the bottom of the basin
- Dead legs and stagnant piping
- Standby towers and pipework that sit idle, then start up
- Damaged or missing drift eliminators let more of it out

## Monitoring and action levels
Sample at least quarterly for _Legionella_ (more often after a positive result or a change to the system), and keep the routine microbiological checks (dip slides or HPC) going weekly. Typical action levels for a cooling tower, following HSE L8:

| Legionella (cfu/L) | Action |
|---|---|
| 100 or less | Under control — continue routine monitoring |
| More than 100, up to 1 000 | Resample, and review the control measures and the risk assessment |
| More than 1 000 | Resample at once, review and correct the control, and disinfect the system |

Your site's risk assessment may set stricter levels; follow it.

## Control in the tower
- Hold the oxidising biocide residual — for example 0.5–1 mg/L free chlorine (COOL-201 covers biocide choice)
- Add a non-oxidising biocide and a biodispersant to reach biofilm
- Keep the water moving: remove dead legs, and circulate standby towers regularly
- Clean and disinfect the fill, basin and pack at least once a year, and keep the drift eliminators intact
- Shock disinfection when the results call for it — the regime (free chlorine strength and hold time) is set out in POT-303

_Source: SANS 893-1 and SANS 893-2; HSE L8 Approved Code of Practice and HSG274 Part 1 — evaporative cooling systems; The Nalco Water Handbook, 3rd ed., Ch.21._`,

  'c-chem-202/m4': `## How an MPN report looks

For Total Coliforms or E. coli, a typical SANS 241 report includes:

| Sample ID | Location | Date | TC (cfu/100 mL) | E. coli (cfu/100 mL) | Method | Result |
|---|---|---|---|---|---|---|
| HAD-26-0421-001 | Distribution Z3 | 21 Apr 2026 | 0 | 0 | SANS 5221 | PASS |
| HAD-26-0421-002 | Distribution Z4 | 21 Apr 2026 | 12 | 0 | SANS 5221 | OPERATIONAL FAIL (TC > 10) |

## MPN vs CFU

Two enumeration methods:

### Most Probable Number (MPN)
Statistical method based on dilution series + presence/absence reading. Common with IDEXX Quanti-Tray (commercial product) — incubate, count positive wells, look up MPN value from table.

### Colony-Forming Units (CFU)
Direct counting of colonies on filter membrane after incubation. More precise at low counts.

Both report as "X per 100 mL" for water samples.

## IDEXX Quanti-Tray

Commercial system widely used:
- 100 mL sample mixed with reagent
- Poured into a tray with 49 large wells + 48 small wells
- Sealed and incubated 24 h
- Yellow wells = TC; yellow + fluorescent = E. coli (using Colilert reagent)
- Count + look up MPN

Range: 0–2 419 MPN/100 mL. Above that, dilute and re-test.

## Reporting in LIMS

The Hadron LIMS Results module flags:
- Detected E. coli in TC-target sample → red OUT-OF-SPEC chip
- TC > 10 cfu in distribution → orange OPERATIONAL chip (SANS 241 limit)
- HPC > 1 000 → orange chip
- All clear → green PASS chip

Sample-level audit trail tracks who collected, who analysed, who reviewed, who authorised.

## What to report to whom

- Internal: every result in LIMS
- Manager: any abnormal result within hours
- Regulator: SANS 241 acute-health exceedances, within the time set in your incident management protocol
- Public-health authority: same as regulator for E. coli, or for a cyanotoxin detection

_Source: APHA 9221, 9223; IDEXX Quanti-Tray manual; SANS 5221._`,
};

