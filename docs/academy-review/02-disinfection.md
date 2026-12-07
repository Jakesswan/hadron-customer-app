# Track: Disinfection (`track-disinfection`)

_Chlorine, ClO₂, UV, ozone & DBPs_

7 courses.

- [DIS-101 — Disinfection Fundamentals](#dis-101-disinfection-fundamentals)
- [DIS-201 — Chlorine Chemistry & Practice](#dis-201-chlorine-chemistry-practice)
- [DIS-202 — Chlorine Dioxide & Alternative Disinfectants](#dis-202-chlorine-dioxide-alternative-disinfectants)
- [DIS-203 — Gas Chlorine: Handling, Storage & Emergency Response](#dis-203-gas-chlorine-handling-storage-emergency-response)
- [DIS-204 — Solid Chlorine Donors: SDIC & TCCA in Practice](#dis-204-solid-chlorine-donors-sdic-tcca-in-practice)
- [DIS-301 — Disinfection By-products & Compliance](#dis-301-disinfection-by-products-compliance)
- [DIS-302 — Chlorite & Chlorate Control in ClO₂ and Hypochlorite Systems](#dis-302-chlorite-chlorate-control-in-clo-and-hypochlorite-systems)

---

## DIS-101 Disinfection Fundamentals

| Field | Value |
|---|---|
| Course id | `c-dis-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | POT-101 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Pool Water |

**Summary:** Pathogen biology, log-reduction targets, the Ct concept and the four primary disinfectants compared.

**Learning outcomes:**

- Define log-reduction and Ct
- Compare Cl₂, ClO₂, UV, O₃ on the four key axes
- Read a Ct table for Giardia / virus inactivation
- Pick a primary disinfectant for a given source

**Sources cited:**

- Basic Chemistry of Chlorination (USEPA)
- WRC Handbook — Ch B4
- WHO Guidelines 4th ed.

### DIS-101 / m1: Pathogens & log-reduction (30 min)

_Module summary:_ Bacteria vs viruses vs protozoa vs spores — what each is, and what disinfectant levels they tolerate.

_Outline:_

- E.coli, faecal coliforms, somatic coliphages
- Viruses: rotavirus, hepatitis A, norovirus
- Protozoa: Giardia, Cryptosporidium
- Log-reduction targets (3-log virus, etc.)

#### Lesson body (290 words)

##### Pathogens by class

Drinking-water pathogens fall into four functional groups, each with different disinfectant tolerances:

- **Bacteria** — most are easy to kill (E. coli, Salmonella, Vibrio, Shigella, Campylobacter). Free chlorine 0.3 mg/L for 5 min hits them all. Indicator: total coliforms / E. coli.
- **Viruses** — small, harder to inactivate than vegetative bacteria but still vulnerable to free Cl. Examples: rotavirus, norovirus, hepatitis A. Surrogate indicator: somatic coliphages.
- **Protozoa** — _Giardia lamblia_ (cysts), _Cryptosporidium parvum_ (oocysts). Cryptosporidium is essentially _chlorine-resistant_ at any practical Ct — needs UV, ozone, or membrane filtration.
- **Spores** — bacterial endospores (Clostridium, Bacillus). Robust against everything except prolonged ozonation, autoclaving or chlorine dioxide.

##### Log-reduction targets

USEPA and WHO treatment goals are expressed as _log reductions_ (SANS 241 sets no log targets; it requires that the organisms are not detected):

| Organism | Log target | What this means |
|---|---|---|
| Giardia | 3-log | 99.9 % removal |
| Virus | 4-log | 99.99 % removal |
| Cryptosporidium | 2–3-log | 99–99.9 % |

A multi-barrier train (coag + filter + disinfect) earns credit at each step. Conventional clarification + filtration earns ~2.5-log Giardia and 2-log virus before disinfection even starts.

##### Why indicator organisms

You cannot test for every pathogen on every sample. Indicator organisms (E. coli, total coliforms, somatic coliphages) are easy to detect and are found at higher numbers than the pathogens. E. coli shows faecal contamination. Its absence does not prove that resistant pathogens such as _Cryptosporidium_ are absent, because chlorine kills E. coli far more easily. Find indicators in finished water and you have a problem.

_Source: USEPA SWTR / LT2ESWTR; Basic Chemistry of Chlorination (USEPA, uploaded); WHO Guidelines 4th ed. Ch 11._

---

### DIS-101 / m2: The Ct concept (40 min)

_Module summary:_ Concentration × time. The single most useful number in disinfection design.

_Outline:_

- Ct = C × t (mg/L · min)
- Ct tables for Giardia at various pH/T
- Hydraulic retention time vs t10 vs theoretical t
- Baffling factors

#### Lesson body (324 words)

##### The Ct concept

The cornerstone of disinfection design:

  Ct = C × t

where C is residual disinfectant concentration (mg/L) and t is contact time (min). Ct has units mg·min/L. The required Ct for a given log-removal of a given pathogen at a given pH and temperature is tabulated in the USEPA Surface Water Treatment Rule.

##### Sample Ct values

For 3-log Giardia inactivation:

| Disinfectant | pH 7, 10 °C | pH 8, 10 °C |
|---|---|---|
| Free chlorine (1 mg/L residual) | 112 | 162 |
| Monochloramine | 1 850 | 1 850 |
| ClO₂ | 23 | 23 |
| Ozone | 1.43 | 1.43 |

Notice how ClO₂ needs about one-fifth of the Ct of free chlorine at pH 7, and ozone about one-eightieth. The Ct for chloramine is more than 10× higher than for free chlorine — that's why chloramine isn't a primary disinfectant.

##### Hydraulic retention vs t10

The "t" in Ct is _not_ tank volume / flow. It's the time the _earliest_ disinfectant-water has to react before reaching the outlet — the **t10**, the 10th-percentile residence time from a tracer test. A well-baffled clear well has t10 / t_theoretical ≈ 0.7; only ideal plug flow, as in a pipeline, reaches 1.0. An unbaffled tank can drop to 0.1.

##### Baffling factors (BF)

USEPA tabulates BF based on inlet/outlet design and number of baffles:

| Baffling | BF |
|---|---|
| Unbaffled (open tank) | 0.1 |
| Poor (single internal baffle) | 0.3 |
| Average (intermediate baffling) | 0.5 |
| Superior (perforated baffle inlet, longitudinal baffles) | 0.7 |
| Perfect (plug flow, as in a pipeline) | 1.0 |

Effective contact time = HRT × BF. Most plants underestimate this — your "60 min HRT clear well" might give only 30 min effective contact time.

_Source: USEPA SWTR Disinfection Profiling and Benchmarking Guidance Manual; Basic Chemistry of Chlorination Ch 4._

---

### DIS-101 / m3: The big four compared (45 min)

_Module summary:_ Cl₂ / ClO₂ / UV / O₃ — strengths, weaknesses and where each one lives in a real plant.

_Outline:_

- Free chlorine — cheap, residual, DBPs
- ClO₂ — better for pH > 8, no THMs, but DBPs (chlorite/chlorate)
- UV — fast, no residual, low DBP
- Ozone — strongest oxidant, no residual, high cost

#### Lesson body (332 words)

##### Free chlorine

Cheapest, most universal, most familiar. Forms HOCl in water (the active disinfectant). pKa = 7.5 — at low pH, mostly HOCl (80–100× stronger); at high pH, mostly OCl⁻ (weaker). Leaves a lasting residual that protects the network downstream. Chloramine and ClO₂ also leave a residual; ozone and UV do not. Side-effect: produces THMs and HAAs from NOM.

##### Chlorine dioxide (ClO₂)

True oxidant, not a chlorinating agent — does not produce THMs. Effective at high pH, doesn't form chloramines, inactivates _Cryptosporidium_, but only at a high Ct (several hundred mg·min/L at 10 °C). By-products: chlorite (ClO₂⁻) and chlorate (ClO₃⁻). SANS 241-1:2015 does not list them, so the WHO provisional guideline of 0.7 mg/L for each applies (see DIS-302). Generated on-site (won't store). Capital cost higher than chlorine.

##### UV (ultraviolet)

Photochemical — inactivates DNA without leaving any residual. Spectacular for _Cryptosporidium_ (3-log at 12 mJ/cm²). No DBPs. Operating cost is mainly lamp replacement. Limitation: only works while the water is in the reactor — no protection downstream. Almost always followed by free chlorine for residual.

##### Ozone (O₃)

Strongest oxidant in routine use — it needs about one-eightieth of the Ct of free chlorine for Giardia. Very effective for taste-and-odour (geosmin / MIB), micropollutants and colour. Generated on-site from oxygen. By-products: bromate (BrO₃⁻) where bromide is present in raw water — WHO guideline 10 µg/L. Highest capital + energy cost; followed by chlorine for residual.

##### The decision matrix

| Driver | Pick |
|---|---|
| Cheapest, simplest | Free chlorine |
| High pH (> 8), no THMs | ClO₂ |
| Cryptosporidium concern | UV (or ozone) |
| Taste & odour, micropollutants | Ozone |
| Long network, residual needed | Always end with free Cl or chloramine |

##### Combinations

Most modern plants run a _primary_ disinfectant (UV or ozone) for pathogen kill + a _secondary_ disinfectant (free chlorine or chloramine) for residual.

_Source: WRC Handbook Ch B4; Nalco Water Handbook Ch 9; WHO Guidelines._

---

### DIS-101 / m4: Picking the primary (30 min)

_Module summary:_ A short decision tree for green-fields and retrofits.

_Outline:_

- Source quality & residual requirement
- Capital vs operating cost
- Operator competency required
- Regulatory acceptance

#### Lesson body (324 words)

##### Source-quality screen

Before choosing primary disinfectant, ask:

- **Microbiological load** — borehole vs surface vs reuse. Surface and reuse demand multi-barrier treatment.
- **NOM (TOC) level** — high TOC → THM risk → consider ClO₂ or ozone over free Cl
- **Bromide** — > 0.05 mg/L raw → ozone may produce excess bromate
- **Cryptosporidium risk** — agricultural / informal-settlement upstream → UV or ozone needed
- **pH of finished water** — > 8 → free Cl loses potency, ClO₂ stays effective

##### Capital vs operating cost (typical)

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

##### Operator competency required

- Free Cl gas — high (cylinder management, leak response)
- NaOCl liquid — low
- ClO₂ generator — medium-high (acid/chlorite handling, residual chlorite testing)
- UV — low (lamp swap and quartz cleaning)
- Ozone — high (high-voltage equipment, off-gas destruction, leak monitoring)

##### Regulatory acceptance

In SA, all five are accepted. Internationally, some jurisdictions discourage chloramine (taste, kidney-dialysis interaction) or ozone (bromate). Always verify with the regulator before specifying.

##### The pragmatic choice

For most South African municipal works treating surface water:

- Small (< 5 ML/d): _free chlorine from NaOCl or HTH_, sometimes preceded by pre-chlorination at the head of the plant
- Medium (5–50 ML/d): _free chlorine_ ± UV for Crypto
- Large (> 50 ML/d): _UV or ozone_ + _chloramine in the network_ to limit DBPs

_Source: WRC Handbook Ch B4.7 (selection); DWS Drinking Water Management Ch 9._

---

### DIS-101 / m5: Knowledge check (15 min)

_Module summary:_ 10 MCQ on Ct, log-reduction and disinfectant trade-offs.

_Outline:_

- 10 MCQ assessment

#### Quiz (10 questions, pass mark 70%)

**Q1.** What does a 3-log reduction of a pathogen mean?

- A. 90 % of the organisms are removed or inactivated
- B. 99 % of the organisms are removed or inactivated
- C. 99.9 % of the organisms are removed or inactivated  ✅ (correct)
- D. 99.99 % of the organisms are removed or inactivated

_Explanation:_ Each log is a factor of 10. One log is 90 %, two logs 99 %, three logs 99.9 %, and four logs 99.99 %.

**Q2.** What is Ct?

- A. Residual disinfectant concentration × effective contact time, in mg·min/L  ✅ (correct)
- B. Disinfectant dose × contact tank volume, in mg·L
- C. Chlorine demand ÷ plant flow rate, in mg per minute
- D. Contact time ÷ residual concentration, in min·L/mg

_Explanation:_ Ct is the residual concentration C (mg/L) multiplied by the effective contact time t (min). It is the basis of disinfection design.

**Q3.** Which time do you use for "t" when you calculate Ct?

- A. The theoretical retention time: tank volume ÷ flow
- B. The t10: the time in which the first 10 % of the water passes through  ✅ (correct)
- C. The time for all of the water to leave the tank
- D. The number of hours a day that the dosing pump runs

_Explanation:_ Some water short-circuits through the tank. The t10 from a tracer test, or the retention time × the baffling factor, gives the contact time you can rely on.

**Q4.** A 600 m³ contact tank treats 300 m³/h. Baffling is poor (factor 0.3) and the free chlorine residual is 1.0 mg/L. What is the Ct?

- A. 120 mg·min/L
- B. 60 mg·min/L
- C. 12 mg·min/L
- D. 36 mg·min/L  ✅ (correct)

_Explanation:_ Retention time = 600 ÷ 300 = 2 h = 120 min. Effective time = 120 × 0.3 = 36 min. Ct = 1.0 × 36 = 36 mg·min/L.

**Q5.** A final water sample shows no E. coli. Why does that not prove that Cryptosporidium is absent?

- A. E. coli grows too slowly to show up in a laboratory test
- B. Chlorine kills E. coli far more easily than it kills Cryptosporidium  ✅ (correct)
- C. Cryptosporidium is a virus and E. coli is a bacterium
- D. E. coli only occurs in groundwater, not in surface water

_Explanation:_ E. coli is an indicator of faecal contamination and dies quickly in chlorine. Cryptosporidium oocysts resist chlorine, so they can survive where E. coli does not.

**Q6.** Which of these leaves no disinfectant residual in the distribution network?

- A. Free chlorine
- B. Monochloramine
- C. Chlorine dioxide
- D. UV light  ✅ (correct)

_Explanation:_ UV and ozone disinfect at the works but leave nothing in the water to protect the network. That is why they are followed by chlorine or chloramine.

**Q7.** At 10 °C and pH 7, which disinfectant needs the highest Ct for 3-log Giardia inactivation?

- A. Monochloramine  ✅ (correct)
- B. Free chlorine
- C. Chlorine dioxide
- D. Ozone

_Explanation:_ Monochloramine needs a Ct of about 1 850 mg·min/L, against 112 for free chlorine, 23 for chlorine dioxide, and 1.43 for ozone.

**Q8.** Why is ozone a poor choice for raw water that contains bromide?

- A. It forms trihalomethanes
- B. It leaves too high a residual in the network
- C. It forms bromate  ✅ (correct)
- D. It raises the pH of the water

_Explanation:_ Ozone oxidises bromide to bromate, a by-product with a WHO guideline of 10 µg/L. Ozone does not form THMs and leaves no lasting residual.

**Q9.** What happens to free chlorine disinfection when the pH rises from 7 to 8?

- A. It gets stronger, because more hypochlorous acid forms
- B. It stops completely, because chlorine cannot dissolve
- C. It does not change, because Ct does not depend on pH
- D. It gets weaker, because more of the chlorine is hypochlorite ion  ✅ (correct)

_Explanation:_ At higher pH more of the free chlorine is the hypochlorite ion (OCl⁻), which is far weaker than hypochlorous acid (HOCl). The required Ct rises.

**Q10.** Which statement about SANS 241 and pathogens is correct?

- A. SANS 241 requires a 3-log reduction of Giardia at every works
- B. SANS 241 requires that the organisms are not detected; log targets come from USEPA and WHO  ✅ (correct)
- C. SANS 241 sets a Ct value for each disinfectant
- D. SANS 241 does not cover microbiological quality

_Explanation:_ SANS 241 sets limits such as "E. coli not detected in 100 mL". Log-reduction targets and Ct tables come from the USEPA and WHO, and are used to design the treatment that meets those limits.

---

## DIS-201 Chlorine Chemistry & Practice

| Field | Value |
|---|---|
| Course id | `c-dis-201` |
| Level | Intermediate |
| Duration | 5 hrs |
| Prerequisites | DIS-101 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Pool Water; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Free vs combined chlorine, breakpoint, gas vs hypo vs TCCA, dosing skids, and the safety case for each form.

**Learning outcomes:**

- Calculate breakpoint dose from raw NH₃-N
- Run a free / total / combined Cl test correctly
- Choose between gas, hypo and TCCA on cost + safety
- Apply the OHS chlorine handling procedures

**Sources cited:**

- Basic Chemistry of Chlorination (USEPA)
- WHO Chlorine Safety Handling Pack
- Hadron Chlorine Calculator

### DIS-201 / m1: Aqueous chlorine chemistry (45 min)

_Module summary:_ HOCl ↔ OCl⁻, the pH-driven dissociation curve, and why pH 7.0–7.5 is the disinfection sweet spot.

_Outline:_

- Cl₂ + H₂O → HOCl + HCl
- HOCl/OCl⁻ pKa ≈ 7.5
- HOCl is 80–100× more germicidal than OCl⁻
- Implication for dose at high pH

#### Lesson body (297 words)

##### Cl₂ in water

When chlorine gas dissolves in water it hydrolyses almost completely:

  Cl₂ + H₂O ⇌ HOCl + HCl

The hydrochloric acid ionises immediately, so each mole of Cl₂ dissolved yields 1 mol HOCl + 1 mol HCl.

##### The HOCl ⇌ OCl⁻ equilibrium

HOCl is a weak acid:

  HOCl ⇌ H⁺ + OCl⁻       pKa = 7.5

The fraction of HOCl vs OCl⁻ depends sharply on pH:

| pH | % HOCl | % OCl⁻ |
|---|---|---|
| 6 | 97 | 3 |
| 7 | 76 | 24 |
| 7.5 | 50 | 50 |
| 8 | 24 | 76 |
| 9 | 3 | 97 |

##### Why pH matters so much

HOCl is the active disinfectant. OCl⁻ is ~80–100× weaker. So at pH 6 you get full disinfection power; at pH 9 you have to dose roughly an order of magnitude more chlorine for the same Ct. This is why the **target operational pH is 7.0–7.5** — close to maximum HOCl, with enough alkalinity that the post-chlorination pH doesn't drop sharply.

##### The temperature side-effect

Disinfection rate also doubles for every 10 °C — winter water (5 °C) needs roughly 4× the Ct of summer water (25 °C). The USEPA Ct tables build in temperature corrections.

##### Practical consequence for the operator

Two same-residual readings at different pH values do _not_ mean the same disinfection. Free Cl 0.5 mg/L at pH 7 is dramatically more effective than 0.5 mg/L at pH 8.5. If your plant is dosing lime late and the pH at chlorination is ~9, you are wasting chlorine. Re-sequence: chlorinate _before_ lime, and let the lime adjust pH at the clear-well outlet.

_Source: Basic Chemistry of Chlorination (USEPA, uploaded), Ch 1-2; Nalco Water Handbook Ch 9._

---

### DIS-201 / m2: Free, combined & breakpoint (40 min)

_Module summary:_ How chloramines form, why the curve looks the way it does, and where breakpoint sits.

_Outline:_

- Mono- → di- → trichloramine
- The breakpoint dip and the breakpoint dose
- Cl₂ : NH₃-N ≈ 7.6 : 1 stoichiometric
- Practical 8–10 : 1 with chlorine demand

#### Lesson body (300 words)

##### Chlorine demand vs free residual

Add chlorine to water and three things happen, in this order:

1. **Reducing agents consumed first** — Fe²⁺, Mn²⁺, sulfide, NOM. They react with chlorine to form chloride.
2. **Ammonia reacts next** — forms chloramines.
3. **Free chlorine residual** — appears only after demand is satisfied.

The total chlorine demand is the dose required to reach a measurable free residual.

##### Mono-, di-, tri-chloramine

In presence of ammonia (NH₃), chlorine forms chloramines progressively:

  NH₃ + HOCl → NH₂Cl + H₂O    (monochloramine)
  NH₂Cl + HOCl → NHCl₂ + H₂O   (dichloramine)
  NHCl₂ + HOCl → NCl₃ + H₂O    (trichloramine)

The Cl:N mass ratio tells you which species dominates:
- 3:1 to 5:1 → mostly monochloramine
- 5:1 to 7.6:1 → dichloramine forms
- > 7.6:1 stoichiometric — di- and trichloramine break down to N₂ + Cl⁻

##### The breakpoint dip

Plot residual chlorine against dose. At first, residual climbs as chloramines form. Past Cl:N ≈ 5:1, the curve _dips_ — chloramines decompose faster than new ones form. The minimum (the **breakpoint**) is at Cl:N ≈ 7.6:1 stoichiometric, but practical breakpoint is typically 8–10:1 because of natural organics that consume extra Cl.

Beyond the breakpoint, every extra mg of Cl appears as free residual.

##### Operator consequence

To get a free chlorine residual on water containing ammonia, you must dose past the breakpoint. Dose curves are taught in every textbook and re-discovered every shift by every operator who's ever asked "why does my residual disappear at noon?". Run a chlorine demand curve on raw water once a quarter (16 jars at increasing dose, measure residual after 30 min). The dose corresponding to the first 0.2 mg/L free Cl after the dip is your breakpoint.

_Source: Basic Chemistry of Chlorination (USEPA, uploaded) Ch 3; WRC Handbook Ch B4.3._

---

### DIS-201 / m3: Forms of chlorine (45 min)

_Module summary:_ Cl₂ gas, NaOCl liquid (10–15 %), Ca(OCl)₂ HTH, TCCA / DCCA tabs.

_Outline:_

- Cl₂ gas — cheapest, most regulated
- NaOCl — easy, decomposes (5 % loss/month)
- Ca(OCl)₂ 65–70 % — granular, dust
- TCCA 90 % — slow-dissolve, stabilised

#### Lesson body (363 words)

##### Cl₂ gas

The cheapest form per kg active. Delivered in 68 kg cylinders or one-tonne drums. Pure Cl₂, vacuum-fed through a chlorinator into water (under negative pressure, so any leak draws air _in_, not Cl₂ out). 1 kg Cl₂ = 1 kg active.

Pros: cheapest, very accurate dose control, decades of operator experience.
Cons: heavily regulated (OHS Act: Regulations for Hazardous Chemical Agents, 2021, and the Major Hazard Installation Regulations for large stores), needs SCBA, bunded scrubber tower, off-site emergency response plan. Increasingly avoided on new builds.

##### Sodium hypochlorite (NaOCl)

Liquid bleach. Available in industrial strengths (10–15 % w/v active Cl). Pumped via diaphragm metering pump. Decomposes in storage — about 5 % loss per month at 20 °C, 15 % at 35 °C. Stored in vented HDPE / FRP tanks.

Pros: easy to handle, no respiratory hazard, can be made on-site by chlor-alkali (where economical).
Cons: needs ~7× the volume of Cl₂ gas for same active mass. Decomposes — buy fresh, use within 60 days. Generates chlorate as a decomposition product (chronic-health by-product).

##### Calcium hypochlorite (Ca(OCl)₂, HTH)

Granular or briquette, 65–70 % active Cl. Excellent for small / remote works — stable in dry storage and easy to handle. It is a strong oxidiser: keep it dry and away from acids, oil, and organic material, and never mix it with TCCA. Dissolved on-site in a saturator or batch tank. Leaves calcium scale; check feed lines monthly.

Pros: stable, long shelf life, simple infrastructure.
Cons: dust hazard during decanting, calcium accumulation in feed system.

##### TCCA / DCCA tabs

Trichloroisocyanuric acid (90 % active) — slow-dissolve tablets. The granular / tab form is _stabilised_: the cyanurate moiety holds chlorine and releases it slowly. Heavy use in pool / spa / small water schemes.

Pros: extreme stability, slow dose, robust to power-failure.
Cons: cyanuric acid builds up where water recirculates (pools). Suitable for small drinking-water systems within the limits in DIS-204.

##### Picking a form

Small remote works → HTH. Medium municipal → NaOCl. Large municipal with experienced operators → Cl₂ gas (still cheapest by mass). Pool / spa → TCCA.

_Source: Chlorine Handling Information Pack (uploaded); WRC Handbook Ch B4.4._

---

### DIS-201 / m4: Dosing skids & on-line control (45 min)

_Module summary:_ Pump types, sample line design, residual analysers, contact tank baffling.

_Outline:_

- Diaphragm vs peristaltic dosing pumps
- DPD analysers (Hach CL17, etc.) — care & calibration
- Compound-loop control (residual + flow)
- Contact tank baffling factor 0.3–0.7

#### Lesson body (252 words)

##### The dosing pump

Three contenders in chlorine service:

- **Diaphragm metering pump** (Pulsafeeder, Grundfos, ProMinent, LMI) — most common. Stroke / frequency control, accurate at 5–100 % turn-down, typical 3–10 bar discharge. Diaphragm life 2–5 yr.
- **Peristaltic pump** (Watson-Marlow) — squeeze a tube; chlorine never touches metal. Self-priming, robust to gas-locking. Tubing replacement every 6–12 months. Lower discharge pressure (typically < 4 bar).
- **Solenoid metering** — cheap, less precise; small-scale only.

For Cl₂ gas service, the chlorinator (vacuum regulator + rotameter + injector) is _the_ pump — there's no positive-pressure pump on Cl₂ gas.

##### Sample line for residual control

The on-line analyser (DPD photometric or amperometric) lives on a sample line tapped after the chlorine contact tank. Sample line design rules:

- Minimum-distance, no dead legs (avoid biofilm growth)
- Constant flow, throttled to manufacturer spec (e.g. 500 mL/min)
- Sample temperature controlled if possible (heat-tracing or cooling)
- Calibrated against grab samples at least monthly

##### Compound-loop control

Modern plants run **compound-loop** dosing: feedforward on plant flow + feedback on residual analyser. Flow change → immediate dose change. Residual deviation → trim adjustment. This keeps residual stable at ± 0.05 mg/L despite flow swings.

##### Contact tank

Standard design: long, narrow, baffled. Length-to-width 40:1 minimum, 5+ longitudinal baffles. Typical sizing: 30–60 min HRT × baffling factor 0.7. Inlet far end, outlet other end, no short-circuits. Sample tap 3 m before outlet (at point of compliance).

_Source: WRC Handbook Ch B4.5; Hach DPD analyser manual; Hadron Service Reports._

---

### DIS-201 / m5: Chlorine safety in practice (45 min)

_Module summary:_ PPE, leak detection, emergency response, decommissioning a leaking cylinder.

_Outline:_

- PPE for each task: gloves, respirator, SCBA
- Cl₂ leak: ammonia vapour test → scrubber or ventilation
- Chlorinator maintenance under lock-out
- Spill response per the Chlorine Safety Pack

#### Lesson body (604 words)

##### A gas that can kill

Cl₂ gas is among the most dangerous chemicals routinely used in municipal water. The level that is immediately dangerous to life or health is 10 ppm. At 30 ppm it causes coughing and chest pain within minutes, and at 1 000 ppm it is fatal after a few breaths. Treat every cylinder, line, and fitting as dangerous until you have proven it safe.

##### PPE per task

- **Routine inspection** — long sleeves, splash goggles, PVC or rubber gloves
- **Cylinder change-out / valve work** — PVC or rubber gloves and a full-face respirator with a chlorine canister, as set out in DIS-203 m3. A second person stands by outside the store
- **Spill / leak response** — self-contained breathing apparatus (SCBA), a chlorine gas suit, and a standby person

A canister respirator is for routine work and for escape. It is _not_ adequate for entering a confirmed leak — use SCBA.

##### Leak detection

- **Sight and smell** — you cannot see chlorine at dangerous concentrations; the yellow-green colour shows only in a very large release. Most people smell it well under 1 ppm, but the nose tires quickly. Do not rely on either.
- **Ammonia vapour** — hold a squeeze bottle of strong ammonia solution near the suspected leak and puff vapour at the joint; white fumes (NH₄Cl) confirm Cl₂. Never put liquid ammonia solution on the fitting — it corrodes it.
- **Fixed gas detector** — every Cl₂ store should have one (electrochemical sensor). Set the alarms from the occupational exposure limits in the Regulations for Hazardous Chemical Agents, 2021: 0.2 ppm over 8 hours and 0.8 ppm short-term. Set the first alarm no higher than the short-term limit, and treat every alarm as an instruction to leave the room.

##### Spill / release response

1. **Evacuate** — sound alarm, clear area to upwind position
2. **Don PPE** — only trained responders, only with SCBA
3. **Identify leak** — listen for a hiss, look for frost on the fitting, and confirm with ammonia vapour
4. **Stop or contain** — close inlet valve if accessible; drop a salvage / emergency capping kit; shut off feed
5. **Ventilate / scrub** — fan vapour to scrubber tower (lime/caustic absorber) or evacuate to dilute
6. **Notify** — facility manager and emergency services at once. A release that harms, or may harm, people or the environment is an incident under NEMA section 30: report it to the authorities as soon as you know of it, and send a written report within 14 days. Report an injury or a major release to the Department of Employment and Labour inspector under section 24 of the OHS Act

##### Chlorinator maintenance

Before you open any part of the chlorinator or the gas line:
1. Close the container valve and let the ejector run until the vacuum line is empty
2. Lock out and tag the container valve and the booster pump
3. Ammonia-test the joint before you loosen it
4. Wear the cylinder change-out PPE
5. Fit new gaskets, and ammonia-test again when you put the system back in service

##### Cylinder management

- Store secured upright, capped when not in use
- 68 kg cylinders: changed every few weeks; rotate stock first-in-first-out
- Empty cylinders returned with all valves closed and caps fitted
- Date-stamp every cylinder on arrival
- Periodic pressure testing of cylinders and drums is the gas supplier's duty. Accept only containers that carry a current test stamp

_Source: Chlorine Handling Information Pack (uploaded), full document; Chlorine Institute Pamphlet 1; Regulations for Hazardous Chemical Agents, 2021; NEMA section 30._

---

### DIS-201 / m6: Worked example: 2 ML/d plant (25 min)

_Module summary:_ Design the dose, monthly consumption and pump rate for a plant on HTH, then check the result in the chlorine calculator.

_Outline:_

- Pull plant size, target free Cl, demand
- Calculate kg/day and kg/month, then check with the calculator
- Sanity-check residual at far end of system

#### Lesson body (283 words)

##### The plant

- Plant flow: 2 ML/d = 2 000 m³/d = 83.3 m³/h
- Water: SANS 241 borehole, low NH₃, low NOM. Demand: 1.5 mg/L
- Free Cl target: 0.5 mg/L at point of compliance (after contact tank)
- Chemical: Calcium hypochlorite (HTH), 65 % active

##### Stoichiometric calc

Total Cl needed = demand + target residual
            = 1.5 + 0.5 = 2.0 mg/L

Daily active chlorine:
  2 000 m³ × 2.0 g/m³ = 4 000 g/d = 4 kg/d (active)

Monthly = 4 × 30 = 120 kg/month (active).

##### Convert to product

HTH 65 % means 0.65 kg active per kg HTH.
  Daily HTH mass = 4 / 0.65 = 6.15 kg/d
  Monthly HTH mass = 184.6 kg/month

A 25 kg HTH bag therefore lasts about 4 days at 1.5 mg/L demand.

##### Saturator solution

Dissolve daily HTH in a saturator (200 L) to 30 g/L:
  200 L × 30 g/L = 6 000 g = 6 kg active. Roughly 1.5 days' supply per fresh batch.

Pump rate from saturator:
  Daily volume out of saturator = 4 kg active ÷ 30 g/L = 133 L/d
  Hourly = 133 ÷ 24 = 5.6 L/h
  → set dosing pump at 5.6 L/h ≈ 93 mL/min

##### Sanity check at far end of system

Take a residual sample at the furthest network point (typically 4–8 h hydraulic age). If residual there is < 0.2 mg/L, demand has caught up — increase plant dose. If > 1 mg/L there too, you can ease back at the plant. The Hadron Chlorine (TCCA) calculator gives the kg/day directly; HTH version differs only in product strength.

_Source: Hadron Chlorine Calculator user guide; WRC Handbook Ch B4.6._

---

## DIS-202 Chlorine Dioxide & Alternative Disinfectants

| Field | Value |
|---|---|
| Course id | `c-dis-202` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | DIS-201 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm) |

**Summary:** When chlorine isn't enough — ClO₂, ozone, UV and chloramination. Includes generator chemistry and skid sizing.

**Learning outcomes:**

- Compare ClO₂ generation routes (NaClO₂ + Cl₂ vs HCl vs H₂SO₄)
- Size a ClO₂ skid to a plant flow
- Specify a UV reactor on UVT and dose target
- Pick chloramination over free Cl in a long network

**Sources cited:**

- WRC Handbook — Ch B4
- Hadron ClO₂ Skid Calculator
- IUVA — UV Disinfection Guidelines

### DIS-202 / m1: ClO₂ chemistry & generation (45 min)

_Module summary:_ ClO₂ is a true oxidant rather than a chlorinating agent. Generator chemistry decides skid layout.

_Outline:_

- ClO₂ vs Cl₂ — selectivity
- 5 NaClO₂ + 4 HCl → 4 ClO₂ + 5 NaCl + 2 H₂O
- By-products: chlorite and chlorate (WHO provisional 0.7 mg/L each)
- Chlorate management at high pH

#### Lesson body (296 words)

##### Why ClO₂ is different

Chlorine dioxide is a true oxidant — it accepts electrons from microbial cell components without _chlorinating_ anything. The key consequence: **no THMs, no HAAs**. Where source water has high NOM and free Cl produces unacceptable THM, ClO₂ is the textbook answer.

##### Generation chemistry

ClO₂ is too unstable to ship — generated on-site from sodium chlorite (NaClO₂):

  5 NaClO₂ + 4 HCl → 4 ClO₂ + 5 NaCl + 2 H₂O

This is the most common route — chlorite + hydrochloric acid. Other industrial routes:
- 2 NaClO₂ + Cl₂ (gas) → 2 ClO₂ + 2 NaCl    (chlorine-chlorite, used at large municipal scale)
- 4 NaClO₂ + 2 H₂SO₄ → 2 ClO₂ + 2 Na₂SO₄ + HClO₃ + HCl + H₂O    (sulfuric-acid route, simpler chemistry)

Yield matters: HCl route gives 80–95 % conversion, requiring residual-chlorite testing.

##### By-products: chlorite and chlorate

ClO₂ partially decays to:
- **Chlorite (ClO₂⁻)** — half of all chemical reactions of ClO₂ produce this. SANS 241-1:2015 does not list chlorite; the WHO provisional guideline of 0.7 mg/L applies (see DIS-302). Many plants also hold the sum of ClO₂, chlorite, and chlorate under 1 mg/L as an operational target.
- **Chlorate (ClO₃⁻)** — forms via UV photolysis or at high pH. WHO provisional guideline 0.7 mg/L.

The operator must monitor both. A DPD-based residual analyser doesn't distinguish — use a dedicated ClO₂ analyser (Lovibond, Hach) and a chlorite test kit.

##### When ClO₂ wins

- High NOM raw water → THM precursor reduction
- pH > 8 finished water → ClO₂ holds potency where free Cl fades
- Iron / manganese / sulfide oxidation
- Odour / taste removal (much better than free Cl)

_Source: WRC Handbook Ch B4.4; Nalco Water Handbook Ch 9; Hadron ClO₂ Skid Calculator._

---

### DIS-202 / m2: Skid design & sizing (50 min)

_Module summary:_ Pump, tank, dilution-water flow and refill interval — using the Hadron Skid calc.

_Outline:_

- Stock strength (typical 2500 ppm)
- Pump turn-down & calibration
- Tank size from refill interval × consumption
- Recommended skid for plant flow band

#### Lesson body (283 words)

##### The skid components

A typical 2 ML/d ClO₂ skid:

- **Stock tanks** — 25 % NaClO₂ solution, 30 % HCl, both stored in HDPE bunds. Day tanks size to 2–3 days' supply.
- **Generator vessel** — small reactor (1–10 L) with mixing baffle; reaction completes in seconds.
- **Dilution / quench** — dilution water flow chosen so ClO₂ concentration is 2 000–3 000 ppm (stronger solutions release ClO₂ gas, which can explode at over about 10 % by volume in air; follow the generator supplier's limit).
- **Dosing pumps** — calibrated to chlorite : acid stoichiometric ratio.
- **ClO₂ analyser + dosing trim loop** — closed-loop residual control.
- **Sample line** — to plant water.

##### Sizing the skid

Hadron's ClO₂ Skid calculator does this:

- Plant flow × dose ppm × hours = daily mass ClO₂
- Stock strength (e.g. 2 500 ppm) → daily L of generated ClO₂ solution
- Tank size = daily L × refill interval (days)
- Pump turn-down: minimum dose / maximum dose ratio

##### Refill intervals

Typical:
- 25 % NaClO₂ — 25 kg drum lasts 3–5 days at 2 ML/d
- 30 % HCl — 25 L drum lasts ~2 days at 2 ML/d

Keep at least two weeks of both in stock, and never let either run dry — generator stalls produce un-reacted feed in finished water (chlorite or HCl into product).

##### Pump calibration

Daily routine: catch the generator output for one minute, measure ClO₂ concentration with analyser. Confirm matches the calculated stock strength (typically 2 500 ppm). If output drifts, suspect pump tubing wear, blockage, or feed-tank dilution.

_Source: Hadron ClO₂ Skid Calculator + Hadron skid datasheet; WRC Handbook Ch B4.4._

---

### DIS-202 / m3: UV disinfection (40 min)

_Module summary:_ Low-pressure vs medium-pressure lamps, UVT, fouling, and validated dose.

_Outline:_

- Wavelength 254 nm — DNA dimerisation
- UVT (transmittance) and dose mJ/cm²
- Validated dose 40 mJ/cm² typical
- Quartz sleeve fouling & wiper systems

#### Lesson body (396 words)

##### How UV inactivates pathogens

UV-C light (254 nm) is absorbed by nucleic acids in microbial DNA, forming thymine dimers that prevent replication. The cell isn't killed — it's _sterilised_. For drinking water this is enough; the cell can't reproduce so it can't infect.

##### Lamp types

- **Low-pressure (LP)** — single sharp emission line at 254 nm, electrical efficiency ≈ 35 %, lamp life 9 000–12 000 h. Compact reactor, low power. _Standard for drinking water._
- **Low-pressure high-output (LPHO)** — same wavelength, higher intensity. Lower lamp count for same UV output. Lamp life 8 000–10 000 h.
- **Medium-pressure (MP)** — broad-spectrum 200–300 nm, much hotter, very high intensity. Lamp life 6 000–8 000 h, electrical efficiency ≈ 12 %. Used for large flows and where ozone-like effects on micropollutants are wanted.

##### UVT (ultraviolet transmittance)

Measures % of UV reaching 1 cm into the water. Pure water 99 %; clean filtered drinking water 90–95 %; partially clarified water 70–80 %; raw river water can be < 50 %. UVT is the operating-cost driver: at 60 % UVT, you need 3–4× the lamp count of 90 % UVT.

##### Validated dose

UV dose (mJ/cm² = mWs/cm²) is the energy delivered to a unit cross-section of water. The reactor manufacturer publishes a _validated_ dose at a stated flow + UVT — this is the dose the regulator will credit.

| Target | Dose |
|---|---|
| Bacteria (E. coli, Salmonella) | 6–10 mJ/cm² |
| Virus (rotavirus, norovirus) | 30 mJ/cm² |
| Adenovirus | 186 mJ/cm² (4-log) |
| Cryptosporidium oocysts | 12 mJ/cm² (3-log) |
| Giardia cysts | 12 mJ/cm² (3-log) |

A validated dose of 40 mJ/cm² is the common design minimum (DVGW, ÖNORM, and NSF/ANSI 55 Class A). USEPA sets the dose by target organism: 4-log virus credit needs 186 mJ/cm², because adenovirus resists UV.

##### Quartz sleeves and fouling

The lamp sits inside a quartz sleeve to keep it dry. Hard water deposits calcium carbonate / iron oxide on the sleeve surface, blocking UV. Auto-wiper systems (mechanical or chemical) clean the sleeves on schedule. Without a wiper, manual cleaning every 1–3 months. Lamp ageing reduces UV output by ~20 % over rated life — control system trims dose with a UV intensity sensor.

_Source: IUVA UV Disinfection Guidelines; WRC Handbook Ch B4.4; Trojan / Wedeco / NeoTech reactor manuals._

---

### DIS-202 / m4: Chloramination & long networks (40 min)

_Module summary:_ Why utilities with long networks chloraminate — and the nitrification risk that comes with it.

_Outline:_

- Mono- vs di-chloramine
- Cl : NH₃-N 4–5 : 1 monochloramine target
- Nitrification in dead-ends
- Switching free / chloramine seasonally

#### Lesson body (358 words)

##### Why chloramination at all

Chloramines are weaker disinfectants than free Cl (Ct for Giardia is 10× higher), so why use them? Two reasons:

1. **Persistence in long networks** — chloramine residual decays much slower than free Cl. In a network with travel times of several days, chloramine can still hold a residual at the far end, where free chlorine would have decayed away.
2. **No THMs in the network** — chloramines don't react further with NOM, so DBP formation effectively stops at the works.

##### Mono- vs di-chloramine

The operator wants **monochloramine** (NH₂Cl). To stay there:

- Cl:N mass ratio = 4–5:1
- pH 7.5–8.5 (mono- favoured at higher pH)
- Avoid breakpoint dosing — past 7.6:1 Cl:N, di- and trichloramine form, both of which produce taste-and-odour and decay back to ammonia in the network

##### Practical dose

For a chlorine dose of 4 mg/L (as Cl₂), the plant doses 0.8 to 1.0 mg/L of ammonia (as N). That gives a Cl₂:N mass ratio of 4:1 to 5:1. The two are dosed one after the other at the clear-well outlet. A short contact zone (~5 min) is enough to form monochloramine.

SANS 241-1:2015 limits monochloramine to 3 mg/L, which reads as 4.1 mg/L as Cl₂ on a DPD total chlorine test, and ammonia to 1.5 mg/L as N. Excess ammonia also feeds nitrification in the network, so never overdose it.

##### Nitrification in dead-ends

The classic chloramine network problem: in long dead-end mains, the ammonia portion of monochloramine slowly hydrolyses, releasing free NH₃. AOB (ammonia-oxidising bacteria) then bloom on pipe biofilm, consuming the chloramine residual entirely. Symptoms: ammonia disappearing, nitrite rising, residual collapsing.

Solutions:
- Boost chlorination at strategic points
- Periodic break-point switch (3 weeks/year) to free Cl to flush biofilm
- Avoid extended dead-ends in network design

##### Switching seasonally

Some utilities run free chlorine in winter and chloramine in summer, when warmer water and algal NOM raise the THM risk. The switch needs a documented procedure — rapid switching causes massive coloured-water complaints from biofilm slough.

_Source: Drinking Water Management (DWS 2024) Ch 9; Nalco Water Handbook Ch 9; AWWA M56 — Nitrification Prevention._

---

## DIS-203 Gas Chlorine: Handling, Storage & Emergency Response

| Field | Value |
|---|---|
| Course id | `c-dis-203` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | DIS-101 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm); Service Report |

**Summary:** Chlorine gas disinfects most of South Africa’s drinking water — and it is the most dangerous chemical on the average works. This course turns the supplier code of practice into operator competence: how to store, connect, draw and inspect cylinders and one-tonne drums safely, how to read the faults the gas system throws at you, and exactly what to do in the first minutes of a leak. Every step is grounded in the Chlorine Handling Information Pack and the WRC handling guidance, with a worked supply-sizing example you can repeat on your own plant.

**Learning outcomes:**

- Identify chlorine’s key physical, chemical and health hazards and explain why each one drives a specific handling precaution
- Apply correct storage, segregation and container-orientation rules for cylinders and one-tonne drums
- Connect and disconnect a chlorine container safely, leak-testing every joint with ammonia vapour
- Calculate a plant’s chlorine withdrawal rate and decide how many containers must be in service to stay within safe limits
- Diagnose common gas-supply faults — leaks, suck-back, liquefaction and ferric-chloride fouling — and state the control for each
- Execute the correct incident-response and first-aid steps for a chlorine leak

**Sources cited:**

- Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd
- Operation of Water Treatment Works (WRC), Chapter B4: Disinfection — Handling of chlorine compounds
- Hadron Group Chlorine Training Manual — Safety, Storage and Handling Guidelines

### DIS-203 / m1: Know your hazard (25 min)

_Module summary:_ Chlorine’s properties, health effects and the legal frame — why this chemical demands respect.

_Outline:_

- Chlorine’s physical and chemical properties
- Health effects and routes of exposure
- The legal and code-of-practice framework

#### Lesson body (565 words)

##### Chlorine's physical and chemical properties
Chlorine for water treatment is supplied as **liquefied gas under pressure** in steel cylinders (typically 68 kg) and one-tonne drums. Its UN number is `UN1017` and its CAS number is `7782-50-5`. A handful of properties decide almost everything about how you handle it.

Chlorine gas is **denser than air**, so a leak does not rise and blow away — it sinks and collects in low-lying spots, pits and basements. This is the single most important reason subsurface storage and below-grade chlorine rooms are forbidden.

Dry chlorine gas is chemically reactive but **not especially corrosive** to the right metals. The moment it meets water — including humidity in the air or moisture left in a pipe — it forms **hydrochloric acid**, which attacks steel and brass. Keeping moisture out of the system is therefore a handling priority, not a nicety.

Chlorine is **not flammable**, but it is a strong **oxidiser**: it makes other materials burn far more fiercely. It is only slightly soluble in water, and it **liquefies** readily under modest pressure or cold — which matters when you route and size gas lines.

##### Health effects and routes of exposure
Chlorine is highly toxic. Released into the air it can cause severe injury or death through inhalation and contact, and even low concentrations are a powerful irritant.

- **Eyes:** burning, watering (lacrimation) and, at worst, corrosive damage; escaping compressed liquid can freeze the tissue.
- **Skin:** corrosive damage, and frostbite from contact with the cold liquid.
- **Lungs:** the gas irritates the airways. A person breathing it in feels their throat tighten and panics with a sense of suffocation, much like drowning. Severe exposure can stop breathing and turn the victim blue.

Knowing what exposure feels like helps you catch a leak early — a faint chlorine smell or stinging eyes is your cue to act, not to wait and see.

###### Exposure limits

- **Occupational exposure limits:** the Regulations for Hazardous Chemical Agents, 2021 set 0.2 ppm averaged over 8 hours and 0.8 ppm for short-term exposure
- **Immediately dangerous to life or health (IDLH):** 10 ppm. From this level, only self-contained breathing apparatus protects you
- Most people smell chlorine well under 1 ppm, but the nose tires quickly. Never use smell to judge whether the air is safe

##### The legal and code-of-practice framework
A chlorine installation is a regulated facility. Storage, equipment and handling must comply with the **Occupational Health and Safety Act**, and transport of containers follows the dangerous-goods provisions of the **National Road Traffic Act, 1996 (Act 93 of 1996)**.

Exposure to chlorine at work falls under the **Regulations for Hazardous Chemical Agents, 2021**. A bulk store that could affect the public may also be a major hazard installation under the **Major Hazard Installation Regulations**, which require a risk assessment and an emergency plan. Ask your health and safety officer whether your store is registered.

Every facility must run an ongoing, documented safety programme: regular inspections, annual servicing of equipment by qualified people, operator training, and — for sites near people or animals — an early-warning gas-detection system. Your supplier's code of practice and the chlorine wallcharts are the reference you keep on the wall and actually read.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§1–2, 5–6; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._

---

### DIS-203 / m2: Storing chlorine safely (30 min)

_Module summary:_ Storage rules, container orientation and temperature, and the site safety systems that make a fast response possible.

_Outline:_

- Storage rules and incompatible materials
- Container orientation, temperature and the supply room
- Signage, gas detection and emergency-equipment access

#### Lesson body (463 words)

##### Storage rules and incompatible materials
Store chlorine containers — **full or empty** — in a clean, well-ventilated area. Keep the space free of rubbish, and never put chlorine in subsurface rooms or near elevators, gangways or building ventilation intakes, where a leak could be drawn through the site.

Segregate chlorine from all other compressed-gas cylinders, and keep it well clear of incompatible materials:
- turpentine, ether and hydrocarbons such as oil
- other flammable materials and finely divided metals
- **anhydrous ammonia**

Because chlorine is an oxidiser, storing it beside fuels or organics turns a small problem into a fire. Run the store on a **first-in, first-out** basis, keep full and empty containers separated, and arrange them so daily inspection and removal need a minimum of handling. Leak-test both full and "empty" containers — an "empty" drum still holds chlorine.

##### Container orientation, temperature and the supply room
**Cylinders are stored and used upright; one-tonne portable tanks lie on their sides.** Orientation decides whether the valve draws gas or liquid, so it is not optional.

Temperature controls how the gas behaves. Storage should never exceed **55 °C (130 °F)** — heat makes the chlorine expand and can rupture the container. At the other extreme, below about **10 °C** the flow turns sluggish and erratic. The practical sweet spot is **18–25 °C**, with the container kept slightly cooler than the chlorinator so chlorine does not re-condense in the dosing equipment. Keep containers out of direct sunlight and away from any heat source.

##### Signage, gas detection and emergency-equipment access
A compliant chlorine facility is set up so a person can act fast and safely:
- the approved **symbolic safety signs**, emergency procedures and chlorine **wallcharts** are displayed
- a **wind sock** is fitted in a conspicuous position, so anyone responding to a leak can read the wind at a glance
- **self-contained breathing apparatus (BA) sets** are placed for easy access
- personal protective equipment lives in a clearly marked, **locked cabinet near the plant — but never inside a room that contains chlorine**, so a leak cannot trap you away from your gear
- a **fixed chlorine detector** with an audible alarm is fitted in a store that holds drums or several cylinders. Set the first alarm no higher than the short-term exposure limit, and treat every alarm as an instruction to leave
- a large store has a **caustic scrubber**, or an equivalent emergency system, that starts on the detector alarm

These details look like box-ticking until the day there is a leak; then they are the difference between a controlled response and a casualty.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§2, 7, 9; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._

---

### DIS-203 / m3: Connecting & disconnecting containers (30 min)

_Module summary:_ The disciplined routine for changing a container — tools, the connect/disconnect sequence, and the valve.

_Outline:_

- Tools, PPE and pre-connection checks
- The connect and disconnect sequence
- Valve anatomy and freeing a stuck valve

#### Lesson body (355 words)

##### Tools, PPE and pre-connection checks
Changing a chlorine container is a routine job done with discipline. Lay out the correct kit before you start:
- **PVC/rubber gloves** and a **full-face respirator**
- an **ammonia squeeze bottle** for leak testing
- the **correct chlorine valve spanner**, a **"32" spanner**, and new **lead washers**

Before connecting, inspect the **serpentine** (the flexible "pigtail" linking the container to the manifold) for sharp burrs, cracks or holes, and check the threads on both the serpentine nut and the valve outlet. A new lead washer is fitted **every** time — never reuse an old one.

##### The connect and disconnect sequence
Work in the right order so chlorine is never released to a joint you have not yet checked.

To **connect**:
1. Fit a new lead washer into the serpentine and seat the nut level with the valve outlet.
2. Tighten the nut clockwise by hand to a solid seat, then lock it with the valve spanner.
3. Open the chlorinator/manifold valves **first**, following your plant procedure.
4. Open the container valve by turning the spindle **anti-clockwise**.
5. Leak-test every connection by squirting **ammonia vapour** from the squeeze bottle. **Never squirt liquid ammonia solution onto the equipment** — it corrodes the fittings.

To **disconnect**: close the container valve clockwise, wait about a minute, close the system valve, loosen the serpentine nut, and ammonia-test as you go.

##### Valve anatomy and freeing a stuck valve
The container valve is mostly **brass**, with a **Monel** stem, **PTFE** packing, a **lead** outlet-cap gasket, and a **fusible plug** that melts to relieve pressure if the container overheats. Treat it gently — it is the seal between you and the gas.

If a valve is stuck, **never strike the valve body with a hammer**. Use the chlorine valve spanner, hold it, and strike the **side of the spanner** with the palm of your gloved hand, turning **anti-clockwise** to open. Repeat if needed. If it still will not move, stop and tell your supervisor — forcing it risks shearing the valve and a full release.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§11–12._

---

### DIS-203 / m4: Leak detection, withdrawal rate & process faults (35 min)

_Module summary:_ Finding a leak with ammonia, sizing the supply within withdrawal limits, and the classic gas-system faults.

_Outline:_

- Finding a leak with ammonia
- Withdrawal rate and sizing the supply (worked example)
- Suck-back, liquefaction, frosting and ferric chloride

#### Lesson body (473 words)

##### Finding a leak with ammonia
Chlorine reacts with **ammonia vapour** to make a dense **white cloud of ammonium chloride** — the standard, reliable way to pinpoint a leak. Work the system methodically with the ammonia squeeze bottle:
1. start at the **container valve**
2. check the **serpentine** for cracks or holes
3. test the **main-line chlorine valve**
4. check the **chlorinator and flow meters**
5. follow the main line to the **catch pot**, testing every flange and gasket
6. continue to the end of the system

The moment you find the source, **close the container valve** and follow your maintenance and disconnection procedure. Use only **ammonia vapour** — never the liquid — and remember chlorine is only slightly soluble, so it will not simply wash away.

##### Withdrawal rate and sizing the supply (worked example)
You cannot pull gas out of a container as fast as you like. Drawing too hard cools the container, **frosts** the pipework and makes the flow erratic. The maximum withdrawal rates are about **1.3 kg/h from a 68 kg cylinder** and **9.0 kg/h from a one-tonne drum** (at 18–20 °C; the safe rate falls in cold weather).

**Worked example.** A works dosing chlorine uses **50 kg/day**. How many 68 kg cylinders must be online?
- Convert to an hourly rate: `50 kg/day ÷ 24 h = 2.1 kg/h` (use the **Unit Converters** and **Dosage Calculator** tools).
- Each cylinder safely delivers `1.3 kg/h`.
- Cylinders needed: `2.1 ÷ 1.3 = 1.6 → round up to 2`.

So **two cylinders must be manifolded** (2 × 1.3 = 2.6 kg/h ≥ 2.1 kg/h). **Sanity-check:** drawing all 2.1 kg/h from one cylinder exceeds 1.3 kg/h, which would frost the cylinder and starve the dose — exactly the symptom that tells you a manifold is undersized.

##### Suck-back, liquefaction, frosting and ferric chloride
Several classic faults follow from the same physics:
- **Suck-back (reverse flow):** if chlorine flow stops — supply runs empty, the wrong valve is shut, or an injector seat fails — water can be drawn back into the line, forming acid and a dark-red **ferric chloride** sludge that has caused serious accidents. Prevent it with **non-return valves, flow interlocks, vacuum breakers** or a **barometric loop** (useful only at atmospheric pressure, extending more than **11 m** above the liquid).
- **Liquefaction:** gas re-condenses where a line runs colder than the pressure-temperature equilibrium; a **pressure-reducing valve** prevents it.
- **Frosting:** harmless in itself, but a clear sign you are exceeding the withdrawal rate.
- **Moist chlorine:** moisture entering during connections forms ferric chloride — a yellow powder that turns brown and viscous, plugging lines and crippling vaporisers. Minimise moisture every time you break a joint.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§5, 12–13; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._

---

### DIS-203 / m5: Emergency response & first aid (40 min)

_Module summary:_ The incident drill, evacuation and responder PPE, first aid by exposure type, and emergency kits, the action plan and fire.

_Outline:_

- The chlorine-incident drill
- Evacuation and responder PPE
- First aid by exposure type
- Emergency kits, the action plan and fire

#### Lesson body (560 words)

##### The chlorine-incident drill
Any escape of chlorine to the atmosphere is an **incident**. Work the steps in order and do not improvise:
1. **Call for assistance** and alert the people who must be notified.
2. Fetch safety equipment from a **clean area free of chlorine**, and have an **assistant stand by outside** the contaminated zone.
3. **Close the container valve** to stop the source, confirming it is shut.
4. Read the **wind direction** and begin evacuating.
5. If near buildings or a vehicle, **breathe through a wet cloth**, close vents and **switch off air-conditioning** so gas is not drawn inside.
6. **Ammonia-test** to confirm where the leak is; if it is not under control, seal the container with the **Emergency Kit** and hand over to the professionals.

##### Evacuation and responder PPE
Move people **sideways — 90° to the wind — and then upwind**, and keep going until the chlorine smell is gone. Do **not** assume an upper floor or rooftop is safe: local air currents carry the gas, and height alone is no protection. Where levels are high, those without protection breathe through a wet cloth with **slow, shallow** breaths while they leave.

A responder who enters the gas must wear the right protection or they become the next casualty. The minimum kit is a **self-contained breathing apparatus (BA) set**, a **chlorine gas suit**, a **full-face mask and respirator**, **safety boots** and **PVC gloves**. Renew canisters and cartridges by the manufacturer's expiry date, after any use in a leak, and whenever they are damaged. If you smell chlorine through a canister, it has failed: leave the area at once.

##### First aid by exposure type
Protect yourself first (BA set or full-face mask), remove the casualty from the danger area, and reassure them — exposure causes real panic. Give **nothing by mouth** to anyone unconscious or convulsing.
- **Skin (no frostbite):** flush with copious running water for 20 minutes. **If frostbitten** by liquid chlorine, get medical help — do **not** rub or flush.
- **Eyes:** flush at low pressure for 15–20 minutes with the lids held apart; attempt **no** chemical neutralisation. If the tissue is frozen, seek medical attention.
- **Mild inhalation:** move to clean air, keep the person upright, warm and quiet, and have them breathe slowly and shallowly, resisting the urge to cough.
- **Severe inhalation:** if breathing has stopped, secure the airway and begin **artificial respiration**, continuing until a doctor or emergency service arrives.

##### Emergency kits, the action plan and fire
Keep **Emergency Kit "A" (cylinders) or "B" (tanks)** ready, stored cool and dry, away from sunlight **and away from the chlorine installation** so a leak cannot block access. Inspect it every six months: replace cracked gaskets, check threads, remove rust using no penetrating oil, and confirm the kit is complete.

A **displayed emergency action plan** must name the key people to notify, give step-by-step actions for staff near the leak, and set out the first-aid procedure. In a **fire**, remember chlorine does not burn but **intensifies** other fires as an oxidiser; **water** is the preferred medium (responders wear BA sets because it releases some gas), and the priority is to evacuate and tell the fire department exactly what is stored and where.

_Source: Chlorine Handling Information Pack, Chlorine Tech Services (Pty) Ltd, §§3, 5–8; Hadron Group Chlorine Training Manual — Emergency Response Procedures._

---

### DIS-203 / m6: Knowledge check (15 min)

_Module summary:_ 10 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 10 interactive MCQ spanning the prior modules

#### Quiz (10 questions, pass mark 70%)

**Q1.** Compared with air, chlorine gas is:

- A. Denser than air, so it collects in low-lying and subsurface areas  ✅ (correct)
- B. Lighter than air, so a leak rises and disperses quickly
- C. The same density as air
- D. Lighter or denser depending on humidity

_Explanation:_ Chlorine is heavier than air and pools in low spots and pits — which is exactly why subsurface chlorine storage is prohibited. Assuming a leak will rise and clear is dangerous.

**Q2.** Why is keeping moisture out of a chlorine system so important?

- A. Dry chlorine is the corrosive form and moisture neutralises it
- B. Moisture makes chlorine flammable
- C. Moisture has no real effect on chlorine equipment
- D. Dry chlorine is only mildly corrosive, but with water it forms hydrochloric acid that attacks metal  ✅ (correct)

_Explanation:_ Dry chlorine gas is reactive but not very corrosive; once it meets water or humidity it forms hydrochloric acid, which corrodes steel and brass — hence the emphasis on moisture control at every joint.

**Q3.** Chlorine containers should be stored at a temperature that does not exceed:

- A. 25 °C
- B. 40 °C
- C. 55 °C (130 °F)  ✅ (correct)
- D. 100 °C

_Explanation:_ The storage limit is 55 °C. Chlorine expands as it heats, and an over-pressured container can rupture, so stores are kept cool and out of direct sunlight.

**Q4.** How are chlorine containers correctly oriented in storage and use?

- A. Both cylinders and tanks upright
- B. Cylinders upright, one-tonne portable tanks on their sides  ✅ (correct)
- C. Cylinders on their sides, one-tonne tanks upright
- D. Orientation does not matter

_Explanation:_ Cylinders stand upright and one-tonne tanks lie on their sides so the valve draws gas rather than liquid — orientation directly controls what comes out of the valve.

**Q5.** The correct way to test for a chlorine leak at a joint is to:

- A. Hold ammonia vapour from a squeeze bottle near the joint and watch for a white cloud  ✅ (correct)
- B. Squirt liquid ammonia solution directly onto the fitting
- C. Pass a lit match along the pipe
- D. Wipe the joint with a dry rag

_Explanation:_ Ammonia vapour reacts with chlorine to form a white ammonium-chloride cloud, pinpointing the leak. Liquid ammonia must never be squirted on equipment because it corrodes the fittings.

**Q6.** A container valve is stuck. You should:

- A. Strike the valve body directly with a hammer
- B. Heat the valve with a flame to loosen it
- C. Force it hard in the clockwise direction
- D. Use the valve spanner and strike the side of the spanner with your palm, turning anti-clockwise  ✅ (correct)

_Explanation:_ Never hammer the valve itself. Use the spanner, palm-strike its side and turn anti-clockwise to open; if it still won’t free, stop and call your supervisor rather than risk shearing the valve.

**Q7.** A works uses 50 kg/day of chlorine. If each 68 kg cylinder is limited to 1.3 kg/h, the minimum number of cylinders that must be manifolded is:

- A. 1
- B. 2  ✅ (correct)
- C. 3
- D. 4

_Explanation:_ 50 kg/day ÷ 24 h ≈ 2.1 kg/h. Each cylinder safely delivers 1.3 kg/h, so two are needed (2 × 1.3 = 2.6 kg/h ≥ 2.1). Drawing it all from one cylinder would exceed the limit and frost the cylinder.

**Q8.** Suck-back (reverse flow) into a chlorine container is best described and prevented as:

- A. Over-pressure from heat; prevented by cooling the cylinder
- B. Frosting of the pipe; prevented by lagging
- C. Liquid drawn back when chlorine flow stops; prevented by non-return valves, vacuum breakers or a barometric loop  ✅ (correct)
- D. Low storage temperature; prevented by sunlight

_Explanation:_ When flow ceases — empty supply, wrong valve shut, or a failed injector seat — liquid can be sucked back, forming corrosive ferric chloride. Non-return valves, flow interlocks, vacuum breakers or a barometric loop prevent it.

**Q9.** There is a chlorine leak and the wind is blowing. You evacuate people:

- A. Sideways at 90° to the wind, then upwind, until the chlorine smell is gone  ✅ (correct)
- B. Downwind, directly away from the container
- C. To the lowest indoor level available
- D. Onto the roof, which is always the safest place

_Explanation:_ Move across the wind (90°) and then upwind to get out of the plume. Going downwind keeps people in the gas, and height alone is not safe because local air currents carry chlorine.

**Q10.** A casualty has severe chlorine inhalation and has stopped breathing. The correct response is to:

- A. Give them water to drink straight away
- B. Rub their chest and limbs vigorously to revive them
- C. Wait beside them for the ambulance without intervening
- D. Don a BA set or full-face mask, remove them from the area, secure the airway and start artificial respiration  ✅ (correct)

_Explanation:_ Protect yourself first so you don’t become a second casualty, then remove the casualty, open the airway and begin artificial respiration until help arrives. Nothing is given by mouth to an unconscious person.

---

## DIS-204 Solid Chlorine Donors: SDIC & TCCA in Practice

| Field | Value |
|---|---|
| Course id | `c-dis-204` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | DIS-201 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Pool Water; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Chlorine does not only arrive as a gas or a liquid. Sodium dichloroisocyanurate (SDIC) and trichloroisocyanuric acid (TCCA) are dry, stabilised chlorine donors widely used for pool sanitation, small and package plants, and point-of-use disinfection. This course explains what they are, how they release free chlorine, where they fit against calcium hypochlorite and liquid chlorine, and how to dose them — then drills the storage, segregation and emergency rules that keep these powerful oxidisers safe. It is grounded in the Hadron chlorine manual, with a worked dosing example you can reuse on any tank.

**Learning outcomes:**

- Describe the chemistry of SDIC and TCCA and state the available-chlorine content and pH behaviour of each
- Explain how cyanuric acid stabilises chlorine and the consequence of letting it accumulate
- Select between SDIC, TCCA, calcium hypochlorite and liquid chlorine for a given disinfection duty
- Calculate the mass of solid chlorine needed to reach a target free-chlorine residual
- Apply correct storage, segregation and dosing-equipment rules for solid chlorine donors
- Respond correctly to a solid-chlorine spill, exposure or fire

**Sources cited:**

- Hadron Group Chlorine Training Manual — SDIC and TCCA Technical Overview, Comparison, and Safety, Storage & Handling Guidelines
- Operation of Water Treatment Works (WRC), Chapter B4: Disinfection — Handling of chlorine compounds

### DIS-204 / m1: What SDIC and TCCA are (30 min)

_Module summary:_ The chemistry of the two isocyanurate chlorines — strength, pH, and what “stabilised” means.

_Outline:_

- The two isocyanurates: dichlor and trichlor
- How they release chlorine
- Stabilised chlorine and cyanuric acid

#### Lesson body (424 words)

##### The two isocyanurates: dichlor and trichlor
Solid chlorine donors give operators a dry, stable alternative to chlorine gas and hypochlorite. Two dominate.

**Sodium dichloroisocyanurate (SDIC)**, or **“dichlor”**, is a granular (sometimes tablet) compound of chlorine bound to **cyanuric acid** with sodium. It carries about **56–60% available chlorine** and is **nearly pH-neutral** in water, so it shifts water balance very little. SDIC granules dissolve fast and completely.

**Trichloroisocyanuric acid (TCCA)**, or **“trichlor”**, is the more concentrated of the two at about **90% available chlorine**. It comes as slow-dissolving tablets or pucks (often 3-inch) for feeders and floaters. Unlike SDIC, TCCA is **acidic** — its solution pH is around **2.5–3** — so continued use pulls pH and alkalinity down.

Both are **organic** (cyanurate-based) and classed as **stabilised** chlorine. As dry solids they store extremely well: TCCA tablets keep roughly **98% of their potency after three years** in proper storage, where liquid bleach loses about 5 % of its strength a month at 20 °C, and more in heat.

##### How they release chlorine
Available chlorine is the figure that matters: it tells you how much active chlorine each kilogram delivers. When SDIC or TCCA dissolves, the chlorine in the molecule is released into the water as **hypochlorous acid** (`HOCl`) — the same free-chlorine species you get from gas or hypochlorite, and the agent that actually does the work.

That free chlorine **oxidises and destroys** bacteria, viruses, fungi and algae by attacking their cell walls and proteins. Holding a proper free-chlorine residual is what keeps water disinfected and stops algae blooming. The practical difference between the products is not _what_ they release but _how fast_: SDIC dumps its chlorine quickly, TCCA trickles it out slowly.

##### Stabilised chlorine and cyanuric acid
The “stabilised” label comes from the **cyanuric acid (CYA)** in the molecule. CYA behaves like a **sunscreen for chlorine**: it shields free chlorine from the sun’s UV, which otherwise destroys an unstabilised residual rapidly. In an outdoor pool or open tank, stabilised chlorine therefore lasts far longer between doses than cal-hypo or liquid bleach.

There is a catch, covered later: CYA does not evaporate, so it accumulates every time you dose. A moderate level helps; too much works against you. For potable supply, remember that isocyanurates also add CYA to the water — a consideration that keeps gas chlorine and hypochlorite the usual choice on large municipal works, with SDIC and TCCA favoured for pools, small or package systems, and point-of-use disinfection.

_Source: Hadron Group Chlorine Training Manual — SDIC and TCCA Technical Overview, §1.1–1.3._

---

### DIS-204 / m2: Choosing a solid chlorine source (35 min)

_Module summary:_ SDIC vs TCCA, and how both compare with calcium hypochlorite and liquid chlorine.

_Outline:_

- SDIC versus TCCA
- Compared with calcium hypochlorite and liquid chlorine
- Matching the product to the job

#### Lesson body (339 words)

##### SDIC versus TCCA
The choice between the two solid donors comes down to **speed of release and pH**.
- **SDIC (dichlor):** ~56–60% available chlorine, fast and complete dissolving, **pH-neutral**. Good for quick adjustments and daily dosing without residue or water-balance upset.
- **TCCA (trichlor):** ~90% available chlorine, slow-dissolving tablets, **acidic (~pH 2.8)**. Built for steady, hands-off feed through a floater or erosion chlorinator.

Higher strength means less product for the same effect: roughly **100 kg of TCCA carries the chlorine of ~140 kg of 65% cal-hypo**.

##### Compared with calcium hypochlorite and liquid chlorine
Operators also meet two **unstabilised** chlorines:
- **Calcium hypochlorite (cal-hypo):** typically **65% (up to 70%) available chlorine**, **alkaline** (raises pH and alkalinity), and it **adds calcium hardness** — so it can scale surfaces and equipment. It is a strong oxidiser that is especially hazardous in storage if contaminated, and it is the usual choice for fast **shock** dosing.
- **Liquid sodium hypochlorite (bleach):** cheap up front and easy to pump, but **unstabilised**, with a **short shelf life** (it loses about 5 % of its strength a month at 20 °C, and more in heat) and the spill and corrosion problems of a bulk liquid.

The trade-off in side-products is the key idea: cal-hypo leaves **calcium** behind, SDIC/TCCA leave **cyanuric acid**. Both accumulate because neither evaporates — so the operator chooses which one they would rather manage.

##### Matching the product to the job
A simple way to position the four:
- **Shock / rapid lift:** cal-hypo (or SDIC granules for a smaller, gentler boost).
- **Steady maintenance, outdoor, low supervision:** TCCA tablets in a feeder — the stabiliser and slow release shine here.
- **Daily dosing with minimal pH impact:** SDIC granules.
- **Large municipal potable works:** gas chlorine or hypochlorite, where CYA carryover is undesirable.

There is no single “best” product; there is the right product for the duty, the water chemistry and how often someone can attend the plant.

_Source: Hadron Group Chlorine Training Manual — Comparison with Other Chlorine Options, §2.1–2.2._

---

### DIS-204 / m3: Dosing solid chlorine correctly (40 min)

_Module summary:_ Feeders and floaters, a worked dosing calculation, and keeping cyanuric acid in check.

_Outline:_

- Feeders, floaters and manual dosing
- Worked example: dosing to a target residual
- Managing cyanuric acid and the residual

#### Lesson body (435 words)

##### Feeders, floaters and manual dosing
Match the dosing method to the product.
- **TCCA tablets** go into an **erosion chlorinator, tablet feeder or floater**, where water passing over the tablet dissolves it slowly for a constant feed — ideal where no one attends daily.
- **SDIC granules** are dosed **manually** or through a powder-capable system, dissolving quickly for an immediate, residue-free boost.
- **Cal-hypo** is reserved for **shock**, dosed separately.

A hard rule: **dedicate a feeder to one product**. Never load a second chlorine type into a feeder that has held another — residues of incompatible chemicals are exactly what cause violent reactions.

##### Worked example: dosing to a target residual
The available-chlorine figure lets you size a dose. Suppose you must lift free chlorine by **2 mg/L** in a **50 m³** tank.
- Chlorine required: `2 mg/L × 50 000 L = 100 000 mg = 100 g` of available chlorine (use **Unit Converters** for the units).
- With **SDIC at 56%**: `100 g ÷ 0.56 ≈ 179 g` of product.
- With **TCCA at 90%**: `100 g ÷ 0.90 ≈ 111 g` of product.

Run the same sum in the **Dosage Calculator** tool to confirm. **Sanity-check:** TCCA needs noticeably less product than SDIC for the identical chlorine demand — exactly what its higher strength predicts. Remember this lift sits _on top of_ the water’s chlorine demand, so the real dose to hit a target residual is higher; always confirm with a measured residual after contact.

##### Managing cyanuric acid and the residual
Every dose of SDIC or TCCA adds a little **CYA**, and it never leaves on its own. A moderate level (around **30–50 ppm**) protects the residual; let it climb to roughly **80–100 ppm** and you hit **over-stabilisation** — the chlorine is “locked” and loses kill power even though a test still shows chlorine present.

Those figures are for pools and other water that recirculates. In drinking water the product passes through once, so CYA does not build up, but the dose is capped. The WHO guideline values are **50 mg/L for sodium dichloroisocyanurate** and **40 mg/L for cyanuric acid**. Use only a product certified for drinking water (for example to NSF/ANSI 60), and stay within the maximum use level on its certificate.

Control it by **partial dilution** (drain and refill some water) or by switching to an **unstabilised** chlorine for a spell. Monitor the trio together: **free chlorine, pH and CYA**. A residual that will not hold despite steady dosing, alongside high CYA, is the classic over-stabilisation signature.

_Source: Hadron Group Chlorine Training Manual — Technical Overview and Comparison, §1.2–2.1._

---

### DIS-204 / m4: Storage and the incompatibility hazard (35 min)

_Module summary:_ How to store solid chlorine, the cardinal mixing rules, and why mixing is so dangerous.

_Outline:_

- Store it dry, cool and segregated
- The cardinal rules: never mix, add chemical to water
- Why mixing is so dangerous

#### Lesson body (361 words)

##### Store it dry, cool and segregated
Solid chlorine is forgiving in storage _if_ you keep it dry and apart.
- Keep it **cool, dry and well-ventilated**, out of direct sun and away from any heat source.
- Store in **original, labelled containers**, tightly closed — absorbed moisture makes the product clump or set into a “brick”.
- Keep the area **clean and free of combustibles**, and store chlorine **away from flammables and organics** (fuels, oils, fertiliser, leaves).
- **Lock** the store against unauthorised or curious access, and run it **first-in, first-out**.

##### The cardinal rules: never mix, add chemical to water
A few rules prevent almost every serious solid-chlorine accident:
1. **Never mix different chemicals.** Add chlorine, acid and algaecide **separately** to the water, never together in one bucket. Above all, **never mix or store SDIC/TCCA with calcium hypochlorite** — the combination can cause a **fire or explosion**.
2. **Add chemical to water, never water to chemical.** If you pre-dissolve granules, fill the bucket with water first, then add the product while stirring. Dumping water onto chlorine can react violently and spatter.
3. **Use clean, dry, dedicated scoops** — one per product, never interchanged. Moisture or another chemical’s residue on a scoop is enough to start trouble.
4. **Wash hands after handling**, even if you wore gloves.

##### Why mixing is so dangerous
All chlorine donors are **strong oxidisers**. Bring an oxidiser into contact with an incompatible chemical, an organic, or even moisture and it can react fast and exothermically — enough to ignite. **Cal-hypo** is the worst offender: a strong (Class 3) oxidiser that has caused pool-room fires after contact with a trace of oil, soda or another chlorine product, which is why it must never sit near trichlor.

Heat and contamination are the triggers: organic chlorines can **decompose and release gas** if heated, and **no flames or smoking** belong anywhere near the store. Chlorine itself does not burn — but as an oxidiser it makes everything around it burn far more fiercely.

_Source: Hadron Group Chlorine Training Manual — Safety, Storage and Handling Guidelines, §4.1–4.2; Operation of Water Treatment Works (WRC), Chapter B4 — Handling of chlorine compounds._

---

### DIS-204 / m5: Spills, exposure and emergency response (35 min)

_Module summary:_ Cleaning a dry spill, first aid by exposure type, and handling fire and large spills.

_Outline:_

- Cleaning up a dry spill
- First aid by exposure type
- Fire and large spills

#### Lesson body (352 words)

##### Cleaning up a dry spill
A scattered bucket of granules is a routine, manageable event if you work in order:
1. **Clear people** from the area, especially anyone without protection.
2. Put on **PPE** — at least gloves and goggles, plus a dust mask.
3. **Sweep** the material gently into a **clean, sealable plastic container**, using a dedicated clean scoop or broom.
4. **Do not add water** to the spill and **do not vacuum** — a vacuum motor can ignite chlorine dust unless it is explosion-proof.
5. **Ventilate** to clear the chlorine odour. Clean, uncontaminated product may go back in its bucket; anything dirty is disposed of as chemical waste.

##### First aid by exposure type
Protect yourself first, then treat. Give **nothing by mouth** to anyone unconscious or convulsing.
- **Eyes:** flush immediately with water for at least **15 minutes**, holding the lids open, then seek medical attention.
- **Skin:** remove contaminated clothing and flush with plenty of water; wash with soap and water. Granules left on skin can burn.
- **Inhalation:** move the person to **fresh air**. A mild whiff usually clears with fresh air; if breathing is difficult, get medical help.
- **Ingestion:** **do not induce vomiting**; rinse the mouth and seek medical attention or call a poison centre.

Keep the **safety data sheet** and a poison-centre number accessible — medical staff will ask what was involved.

##### Fire and large spills
For a **large spill** — say a drum tips in a wet area and starts fuming chlorine gas — **evacuate** and call the **fire department**; do **not** let anyone without proper gear walk into the cloud.

In a **fire**, remember chlorine **does not burn** but, as an oxidiser, **intensifies** any fire. **Water** is the preferred medium because it cools and dilutes (it also releases some gas, so responders wear self-contained breathing apparatus). Do not put a dry-chemical extinguisher straight onto burning chlorine product. The order of priority is always **people first, chemicals second**: evacuate, then tell the fire service exactly what is stored and where.

_Source: Hadron Group Chlorine Training Manual — Emergency Response Procedures, §4.3._

---

### DIS-204 / m6: Knowledge check (15 min)

_Module summary:_ 10 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 10 interactive MCQ spanning the prior modules

#### Quiz (10 questions, pass mark 70%)

**Q1.** Roughly how much available chlorine do TCCA and SDIC contain?

- A. TCCA ~90%, SDIC ~56–60%  ✅ (correct)
- B. TCCA ~30%, SDIC ~15%
- C. Both about 100%
- D. TCCA ~56%, SDIC ~90%

_Explanation:_ TCCA (trichlor) is about 90% available chlorine and SDIC (dichlor) about 56–60%, so TCCA is the more concentrated of the two and a little goes a long way.

**Q2.** When dissolved in water, how do dichlor (SDIC) and trichlor (TCCA) affect pH?

- A. Both strongly raise pH
- B. SDIC is nearly neutral; TCCA is acidic (~pH 2.8) and lowers pH slightly  ✅ (correct)
- C. SDIC is acidic; TCCA is neutral
- D. Neither has any effect on pH

_Explanation:_ SDIC is close to pH-neutral in water, while TCCA is acidic (solution pH around 2.5–3) and pulls pH and alkalinity down with continued use.

**Q3.** What does the cyanuric acid in SDIC and TCCA do?

- A. It increases calcium hardness
- B. It acts like a sunscreen, protecting free chlorine from UV breakdown  ✅ (correct)
- C. It makes the chlorine dissolve faster
- D. It neutralises acidity in the water

_Explanation:_ Cyanuric acid (CYA) shields free chlorine from the sun’s UV, so “stabilised” chlorine lasts far longer in an outdoor pool or open tank than unstabilised cal-hypo or liquid bleach.

**Q4.** What happens if cyanuric acid is allowed to build up too high (around 80–100 ppm)?

- A. The chlorine dissolves more slowly
- B. Nothing — more CYA is always better
- C. Chlorine’s ability to kill germs and algae drops (“over-stabilisation”); the fix is partial dilution  ✅ (correct)
- D. The water turns acidic

_Explanation:_ Above roughly 80–100 ppm CYA, chlorine becomes “locked” and loses effectiveness. Because CYA does not evaporate, it is controlled by partially draining and refilling, or by using unstabilised chlorine for a while. Around 30–50 ppm is ideal.

**Q5.** Compared with SDIC/TCCA, what does calcium hypochlorite add to the water over time?

- A. Cyanuric acid
- B. Sodium
- C. Calcium hardness, which can cause scaling  ✅ (correct)
- D. Nothing measurable

_Explanation:_ Cal-hypo is a calcium compound, so it raises calcium hardness and can scale surfaces and equipment; SDIC and TCCA instead add cyanuric acid as their side-product.

**Q6.** Which product form suits slow, continuous “maintenance” dosing through a feeder or floater?

- A. SDIC granules
- B. Liquid sodium hypochlorite
- C. Calcium hypochlorite shock powder
- D. TCCA tablets/pucks  ✅ (correct)

_Explanation:_ Slow-dissolving TCCA tablets are designed for erosion feeders and floaters, giving a steady feed; SDIC granules dissolve fast and suit quick or daily dosing instead.

**Q7.** You need to lift free chlorine by 2 mg/L in a 50 m³ tank. Using SDIC at 56% available chlorine, roughly how much SDIC is required (ignoring chlorine demand)?

- A. About 100 g
- B. About 179 g  ✅ (correct)
- C. About 111 g
- D. About 50 g

_Explanation:_ Chlorine needed = 2 mg/L × 50 000 L = 100 g of available chlorine; at 56% strength, 100 ÷ 0.56 ≈ 179 g of SDIC. TCCA at 90% would need only ≈111 g — the higher strength means less product.

**Q8.** Why must SDIC/TCCA never be mixed or stored together with calcium hypochlorite?

- A. It wastes product
- B. The colours clash
- C. Mixing incompatible chlorine products can cause a fire or explosion  ✅ (correct)
- D. It raises the pH too much

_Explanation:_ These are strong oxidisers; mixing them with cal-hypo or other incompatible chemicals can react violently and start a fire or explosion, so products are added one at a time and stored apart.

**Q9.** When pre-dissolving granular chlorine in a bucket, the correct method is to:

- A. Pour water onto the chlorine
- B. Mix it with cal-hypo first
- C. Use any scoop that is handy
- D. Add the chlorine to a bucket already filled with water, stirring  ✅ (correct)

_Explanation:_ Always add chemical to water, never water to chemical — dumping water onto chlorine can react violently and spatter. Use a clean, dry, product-dedicated scoop, never one shared with another chemical.

**Q10.** A dry spill of chlorine granules should be:

- A. Hosed down with water immediately
- B. Vacuumed up quickly
- C. Swept into a clean, sealable plastic container, without adding water or vacuuming, then ventilated  ✅ (correct)
- D. Left to disperse on its own

_Explanation:_ Clear people and put on PPE, then sweep the spill into a clean sealable plastic container — do not add water (it can react) and do not vacuum (the motor can ignite chlorine dust), and ventilate the area afterwards.

---

## DIS-301 Disinfection By-products & Compliance

| Field | Value |
|---|---|
| Course id | `c-dis-301` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | DIS-201 |
| Linked app tools | LIMS; Dosage Calculator (Cl, ClO₂, Coagulants, Skid) |

**Summary:** THMs, HAAs, chlorite, chlorate, NDMA — what they are, how to predict them, how the regulator measures them.

**Learning outcomes:**

- List the SANS 241 DBP limits
- Predict THM formation from precursor + dose + contact time
- Implement enhanced coagulation to cut DBP precursors
- Audit a sampling regime against SANS 241-2

**Sources cited:**

- SANS 241-2:2015 (sampling & analytical methods)
- USEPA — Stage 2 D/DBP Rule
- WRC research reports on NOM removal

### DIS-301 / m1: DBP families (45 min)

_Module summary:_ THMs, HAAs, chlorite, chlorate, NDMA, bromate — chemistry and regulated limits.

_Outline:_

- THM₄: chloroform, BDCM, DBCM, bromoform
- HAA₅, chlorite, chlorate, bromate
- SANS 241 limits for the four THMs, and the ratio rule

#### Lesson body (266 words)

##### The four families of DBPs

Disinfection necessarily creates by-products. The four major families:

###### Trihalomethanes (THMs)
Chloroform (CHCl₃), bromodichloromethane (CHCl₂Br), dibromochloromethane (CHClBr₂), bromoform (CHBr₃). Sum = Total THMs (TTHM). SANS 241-1:2015 has no TTHM limit. It sets four limits: chloroform 300 µg/L, bromoform 100 µg/L, dibromochloromethane 100 µg/L, and bromodichloromethane 60 µg/L. The sum of each result divided by its limit must not exceed 1. Formed when free Cl reacts with NOM.

###### Haloacetic acids (HAAs)
Five regulated species: monochloroacetic, dichloroacetic, trichloroacetic, monobromoacetic, dibromoacetic. Sum = HAA5. The USEPA limit is 60 µg/L. SANS 241-1:2015 sets no HAA limit.

###### Inorganic by-products from ClO₂
Chlorite (ClO₂⁻), chlorate (ClO₃⁻). SANS 241-1:2015 does not list them; the WHO provisional guideline of 0.7 mg/L for each applies. DIS-302 covers their control in detail.

###### N-nitrosamines
NDMA (N-nitrosodimethylamine) — formed from chloramination of certain organic precursors. WHO provisional 100 ng/L. A growing concern in chloraminated networks.

##### Brominated DBPs

If raw water contains bromide (typical estuarine / agricultural inputs), bromine substitutes onto the THM/HAA molecules. The brominated species are 10–100× more carcinogenic per mass than chlorinated. Even a modest bromide rise dramatically shifts toxicology.

##### Why DBP control matters

USEPA's Stage 2 D/DBP rule found that long-term exposure to TTHM correlates with bladder cancer. The SANS 241 limits for the individual THMs reflect the same concern. The compliance challenge is that TTHM forms _continuously in the network_, so the highest concentration is at the network extremes where contact time is longest.

_Source: USEPA Stage 2 D/DBP Rule; SANS 241-1:2015 Table 2 and clause 4.3.6; Nalco Water Handbook Ch 9._

---

### DIS-301 / m2: Predicting THM formation (40 min)

_Module summary:_ NOM (TOC, UV-254) × Cl₂ dose × pH × time × bromide → THM µg/L.

_Outline:_

- Linear NOM-vs-THM correlations
- SUVA as a precursor proxy
- Bromide swap to brominated THMs

#### Lesson body (283 words)

##### The driver variables

Total THM formation predictably depends on:

- **NOM concentration** — measured as TOC (total organic carbon) or UV-254 absorbance. Higher TOC = more THM precursors.
- **Chlorine dose** — higher dose produces more THM, but the relationship plateaus.
- **Contact time** — TTHMs form continuously over days. The longest hydraulic age in the network sets compliance.
- **pH** — higher pH increases THM yield and shifts toward the more brominated forms.
- **Temperature** — THM formation roughly doubles per 10 °C rise.
- **Bromide** — drives the chlorinated → brominated shift.

##### The SUVA proxy

SUVA = (UV-254 / TOC) × 100. A SUVA > 4 L/(mg·m) indicates aromatic, hydrophobic NOM that is highly reactive with chlorine. SUVA < 2 indicates non-reactive NOM. Use SUVA to predict whether your raw water is THM-prone — raw waters from upper-catchment dams with peat or fynbos drainage often have SUVA 4–6.

##### Predicting the value

Published empirical models, such as those of Amy and co-workers for the USEPA, predict TTHM from TOC, chlorine dose, temperature, pH, bromide, and time. Each model has its own units and limits, so use the published form if you need a number. For operations, use the trend: TOC, temperature and pH dominate, contact time matters, and bromide changes the species mix.

##### Worst-case sampling location

Find the longest hydraulic-age point in your network. Take THM samples there at the frequency in your SANS 241 monitoring programme. A running annual average at each location (the USEPA's LRAA) shows the trend, but SANS 241 compliance is judged on each result against the limits in m1.

_Source: Amy et al., USEPA — Disinfection By-products Information Collection Rule; Nalco Water Handbook._

---

### DIS-301 / m3: Mitigation strategy (45 min)

_Module summary:_ Enhanced coagulation, GAC, switching to ClO₂ or chloramine, contact-tank shortening.

_Outline:_

- Enhanced coagulation: TOC removal targets
- GAC + sand sandwich filters
- Move chlorine point downstream
- Reduce CT in the clear well

#### Lesson body (335 words)

##### Enhanced coagulation

The cheapest THM mitigation is to remove the precursors before chlorination. Enhanced coagulation:

- Higher coagulant dose (1.5–2.5× sweep dose)
- Slightly lower coagulation pH (6.0–6.5 for alum; 5.5–6.0 for ferric)
- TOC removal target tied to raw-water TOC and alkalinity (USEPA Stage 1 D/DBP Step 1 table)

For raw TOC 2–4 mg/L and alkalinity under 60 mg/L, the USEPA target is 35 % TOC removal. For TOC 4–8 mg/L at the same alkalinity, it is 45 %. Achievable with ferric or PAC + acid; alum struggles below pH 6.

##### GAC adsorption

Granular activated carbon polishes residual TOC. Two configurations:

- **GAC sandwich** — replaces top 15 % of sand depth in a multimedia filter. Cheap retrofit, life 6–18 months, easy to switch back.
- **Post-filter GAC contactor** — a separate vessel after the sand filter, EBCT 10–20 min, virgin GAC life 12–36 months, on-site or off-site reactivation.

GAC removes 30–70 % of TOC depending on pore-size match.

##### Move the chlorine point

Chlorinate after the precursors have been removed. Moving the first chlorine dose from the raw water to after clarification or filtration cuts THM formation, because less NOM is left to react. If you need pre-oxidation for iron, manganese, or algae, use permanganate or ClO₂ in place of chlorine.

##### Switch primary disinfectant

If TTHM still exceeds, change the primary:

- **Chloramine network** — use free Cl for primary disinfection (short contact in clear well), then add ammonia at clear-well outlet to form chloramine for the network. THM formation effectively halts at the works.
- **ClO₂** — no THM formation at all from primary disinfection.

##### Reduce contact time

The clear well is the single biggest place TTHM forms. Many older clear wells provide 2–4 h HRT, far more than needed for Ct compliance. A shorter, properly-baffled tank (1 h HRT, BF 0.7) gives the same Ct with much less THM yield.

_Source: USEPA Stage 1 D/DBP Rule § 141.135; WRC research projects on enhanced coagulation; Hadron Service Reports._

---

### DIS-301 / m4: Compliance sampling (40 min)

_Module summary:_ Where to sample, how often, and how to defend the result in a hearing.

_Outline:_

- THM sampling at distribution extremes
- The ratio rule and the running annual average
- Hold time, headspace, dechlorination at sampling

#### Lesson body (351 words)

##### Where to sample

Sample THMs in the distribution system where the residence time is longest. Good locations are:

- Far end of distribution (longest hydraulic age)
- Storage tank outlet (long contact)
- Dead-end zones (high age + biofilm)
- Network pressure-zone interfaces

For a network served by a 5-ML/d works with a 24 h tankage + 48 h pipe age, the worst point is usually 60–80 km of pipe from the works.

##### Frequency

THMs are chronic-health determinands. Where your risk assessment includes them, SANS 241-2 risk-defined monitoring is monthly at the raw water, the final water, and critical distribution points (see POT-302).

The population-based quarterly tables that are often quoted are USEPA rules, not SANS 241.

##### Sample handling

THMs are volatile. Sample collection rules:

- Use the vials that your laboratory supplies (usually 40 mL glass with a PTFE-lined septum), filled with no headspace
- The vial contains sodium thiosulfate to dechlorinate the sample (stops further THM formation in the bottle)
- Cap tightly, no air bubble
- Cool 4 °C, hold ≤ 14 days before analysis
- Analyse by GC-ECD or GC-MS per APHA 6232 / EPA 524.2

##### Checking a result against SANS 241

Divide each THM result by its limit and add the four ratios. Example: chloroform 120 µg/L, bromodichloromethane 30 µg/L, dibromochloromethane 20 µg/L, and bromoform 5 µg/L.

  120/300 + 30/60 + 20/100 + 5/100 = 0.40 + 0.50 + 0.20 + 0.05 = 1.15

Each compound is under its own limit, but the sum of the ratios is over 1, so the sample fails.

Track a running annual average at each location as well (the USEPA's LRAA). It shows the trend, and it keeps the focus on each location, not on the network average.

##### Audit defence

For an exceedance to stand up to challenge or appeal: chain-of-custody complete, sample integrity documented (no headspace verified, dechlorination dose noted), method accreditation valid, lab QC samples passed, calibration records on hand. Anything weaker and the exceedance can be challenged.

_Source: SANS 241-1:2015 Table 2; SANS 241-2:2015; APHA 6232; USEPA Stage 2 D/DBP Rule (LRAA)._

---

## DIS-302 Chlorite & Chlorate Control in ClO₂ and Hypochlorite Systems

| Field | Value |
|---|---|
| Course id | `c-dis-302` |
| Level | Advanced |
| Duration | 4 hrs |
| Prerequisites | DIS-202, DIS-301 |
| Linked app tools | Dosage Calculator (Cl, ClO₂, Coagulants, Skid); LIMS; Unit Converters (M ↔ N ↔ ppm) |

**Summary:** Chlorine dioxide buys you freedom from trihalomethanes — but it hands you two regulated inorganic by-products instead: chlorite and chlorate. Chlorate also follows aged sodium hypochlorite into supply on plants that have no ClO₂ at all. This Advanced course shows where both anions come from, the WHO provisional guideline values and the health effects behind them, and the operator levers that keep them in check — with the hard truth that chlorate, once formed, has no cheap cure, so prevention is everything. It includes a worked dose-to-chlorite example and a disciplined response to an exceedance that never sacrifices disinfection.

**Learning outcomes:**

- Distinguish the by-products of chlorine dioxide from those of free chlorine and explain why ClO₂ produces no THMs but does produce chlorite and chlorate
- Trace how chlorite and chlorate form, both at the ClO₂ generator and from ageing sodium hypochlorite
- State the WHO provisional guideline values for chlorite and chlorate and the health effects that justify them
- Specify the operator levers that prevent and remove chlorite and chlorate, and explain why chlorate must be controlled by prevention
- Calculate the chlorite expected from a given ClO₂ dose and check it against the guideline value
- Respond to a chlorite or chlorate exceedance without compromising disinfection

**Sources cited:**

- Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO background document, January 2017)
- EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite

### DIS-302 / m1: The ClO₂ by-product family (35 min)

_Module summary:_ Why ClO₂ avoids THMs but produces chlorite and chlorate, and how chlorate also links to hypochlorite.

_Outline:_

- Why ClO₂ has a different by-product profile
- Chlorite: the inevitable by-product
- Chlorate and the hypochlorite link

#### Lesson body (342 words)

##### Why ClO₂ has a different by-product profile
Chlorine dioxide earns its place largely because of a single advantage over free chlorine: it **does not form trihalomethanes (THMs)**. ClO₂ does not react with ammonia and reacts with organics by oxidation rather than chlorine substitution, so the organic-DBP burden that drives chlorine compliance is largely absent.

The trade-off is a different family of by-products. ClO₂ produces **chlorite** (`ClO2-`) and **chlorate** (`ClO3-`), two inorganic oxyanions, plus small amounts of lower chlorinated organics. These are the by-products an Advanced operator on a ClO₂ plant must understand and control — they are governed by their own guideline values and cannot be removed as cheaply as you might hope.

##### Chlorite: the inevitable by-product
Chlorite is unavoidable wherever ClO₂ is used. When ClO₂ reacts in water, **about 50–70% of it appears immediately as chlorite** (with chloride). In other words, the moment ClO₂ does its disinfecting work, most of it has already become chlorite. Chlorite is itself a **strong oxidiser**, and it is the dominant inorganic by-product of ClO₂ disinfection.

Because the conversion is so high, chlorite cannot be designed away — only limited, by dose discipline, and removed, which a later module covers. It is also bounded by mass balance: chlorite can never exceed the ClO₂ actually applied, a useful sanity check on any result.

##### Chlorate and the hypochlorite link
Chlorate sits in a chain: **hypochlorite → chlorite → chlorate → (ultimately) perchlorate**. It arises two ways on a treatment works:
- from **chlorine dioxide**, through disproportionation and sunlight-driven photolysis; and
- from **sodium hypochlorite**, which slowly decomposes — especially when warm — forming chlorite, chlorate and eventually perchlorate.

This is the key idea for chlorate: it is **not unique to ClO₂ plants**. Any works dosing aged or warm liquid hypochlorite can carry chlorate into supply, even with no ClO₂ anywhere. Solid calcium hypochlorite decomposes far more slowly, so it is the lower-risk source.

_Source: EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2; Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §1.4–1.5._

---

### DIS-302 / m2: How chlorite and chlorate form (40 min)

_Module summary:_ Disproportionation and photolysis, the role of generator tuning, and chlorate from ageing hypochlorite.

_Outline:_

- ClO₂ disproportionation and photolysis
- Generator performance and free-chlorine reactions
- Chlorate from sodium hypochlorite

#### Lesson body (320 words)

##### ClO₂ disproportionation and photolysis
Chlorine dioxide is stable in pure, dark water but breaks down in real water by two routes.

**Disproportionation.** In the presence of hydroxide ions it splits into chlorite and chlorate:
`2ClO2 + 2OH- → ClO2- + ClO3- + H2O`.
The reaction speeds up with **alkalinity (basicity)** and is **catalysed by transition metals** such as iron and copper, and by hypobromite and hypochlorite ions. ClO₂ is also reduced to chlorite and chloride by reaction with **total organic carbon**.

**Photolysis.** ClO₂ is **photoreactive**: sunlight drives it to chlorate, chlorite and chloride, particularly in alkaline solution, and chlorate formation tends to be **higher at low pH**. Open contact tanks and sunlit channels therefore quietly raise chlorate.

##### Generator performance and free-chlorine reactions
How the ClO₂ is made matters as much as how it is used. **As much as 35% of the chlorate found in a distribution system can be attributed to the type and tuning of the ClO₂ generator** — a poorly optimised generator carries unreacted chlorate feedstock straight through.

There is also a trap when ClO₂ and chlorine are used together: **if chlorite is present and not removed, it reacts with applied free chlorine to form chlorate** and chloride. Adding chlorine downstream of an uncontrolled chlorite residual simply converts one regulated by-product into another.

##### Chlorate from sodium hypochlorite
On hypochlorite plants the chlorate problem is a **storage problem**. As a hypochlorite solution ages — faster when warm — it decomposes through chlorite to chlorate, and its **available chlorine falls**. That drop forces the operator to **dose more product to hold the residual**, and the extra product brings extra chlorate into the water. Purchased hypochlorite is typically 12–15% strength; topping an old batch with fresh solution **accelerates** chlorate formation rather than diluting it.

_Source: EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2; Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §1.5, 2.2, 4._

---

### DIS-302 / m3: The limits and the health basis (35 min)

_Module summary:_ The WHO provisional guideline values, the health effects behind them, and the disinfection-first principle.

_Outline:_

- The guideline values
- Why they matter: health effects
- The disinfection-first principle

#### Lesson body (301 words)

##### The guideline values
The numbers an operator works to:
- **Chlorite — 0.7 mg/L** (WHO provisional guideline value).
- **Chlorate — 0.7 mg/L** (WHO provisional guideline value).
- **Chlorine dioxide — no guideline value.** Any ClO₂ left at the tap is reduced to chlorite on ingestion, so the chlorite value covers it. The ClO₂ **taste-and-odour threshold is about 0.2–0.4 mg/L**.

Both by-product values are **provisional**, set by JECFA from acceptable daily intakes (chlorite ADI 0–0.03 mg/kg bw; chlorate ADI 0–0.01 mg/kg bw). _SANS 241-1:2015 does not list chlorite or chlorate. Clause 4.3.6 refers determinands that it does not list to the WHO guidelines, so the WHO provisional values apply._

##### Why they matter: health effects
The limits exist because both anions are biologically active oxidisers.
- **Chlorite** causes **oxidative stress in red blood cells** — methaemoglobinaemia and haemolytic anaemia at sufficient dose. People with **G6PD deficiency** are more vulnerable. The guideline derives from reduced organ weight and red-cell effects in toxicity studies.
- **Chlorate** most sensitively affects the **thyroid**, by reducing iodide uptake — a particular concern for **iodine-deficient pregnant women** and a flagged **neurodevelopmental** uncertainty. Its mechanism is shared with perchlorate, nitrate and thiocyanate. At high acute doses chlorate, like chlorite, is a red-cell oxidant.

##### The disinfection-first principle
There is a hard rule attached to these provisional values: **difficulties in meeting them must never be a reason to compromise adequate disinfection**. The values are provisional precisely because aged hypochlorite or ClO₂ can push chlorate or chlorite past them, and WHO is explicit that microbial safety comes first. The operator’s task is therefore to **control by-products by prevention and removal**, not by under-dosing the disinfectant.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §5.1–5.3; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §3 (Health Effects)._

---

### DIS-302 / m4: Controlling chlorite and chlorate (45 min)

_Module summary:_ Prevent at the generator, remove chlorite, manage hypochlorite, and why chlorate is prevention-only.

_Outline:_

- Prevent at the generator
- Remove chlorite
- Manage hypochlorite to limit chlorate
- Why chlorate is special

#### Lesson body (350 words)

##### Prevent at the generator
The cheapest chlorate is the chlorate you never make. On a ClO₂ plant:
- **Optimise and tune the generator.** With up to a third of distribution chlorate tied to generator performance, correct chemical ratios and good conversion efficiency are the first lever.
- **Minimise unreacted feedstock** — excess chlorine or chlorate carried through the generator ends up in the water.
- **Apply only the ClO₂ dose you need.** Since 50–70% becomes chlorite, every unnecessary milligram of ClO₂ is unnecessary chlorite.
- **Limit sunlight exposure** on contact tanks and channels to curb photolytic chlorate.

##### Remove chlorite
Chlorite, unlike chlorate, **can be removed**. Effective reductants are **ferrous iron** (Fe²⁺), **sulfur-based reducing agents** such as sulfite, and **activated carbon**, each reducing chlorite toward chloride. Removal matters most when **ClO₂ is used as a pre-oxidant** ahead of the main train.

Sequence matters: **reduce the chlorite before adding any free chlorine**, or the leftover chlorite will convert to chlorate. Chemical reduction can take ClO₂ and chlorite effectively to **<0.1 mg/L**, though it is normal to leave a **few tenths of a mg/L of ClO₂ residual** for distribution protection.

##### Manage hypochlorite to limit chlorate
Where hypochlorite is the disinfectant, chlorate is controlled in the **store**:
- buy and **use stock fresh** (ideally within about a month);
- keep it **cool and out of sunlight**;
- **dilute** concentrated solution to slow the conversion to chlorate;
- **never top up an old batch with new solution** — it accelerates decomposition;
- run **first-in, first-out**, and prefer **solid calcium hypochlorite** where chlorate is critical.

##### Why chlorate is special
Chlorate has **no low-cost removal once formed**. Granular activated carbon does **not** work — chlorate is only reversibly adsorbed and bleeds back off. Anion exchange and reverse osmosis can remove it but are **high-cost**. The practical conclusion is blunt: for chlorate, **prevention is the only affordable control** — prevent its addition from hypochlorite and its formation at the ClO₂ generator.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §2.2, 4; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2._

---

### DIS-302 / m5: Monitoring, worked example & non-conformance (40 min)

_Module summary:_ What to monitor, a worked dose-to-chlorite calculation, and the response to an exceedance.

_Outline:_

- What to monitor and how
- Worked example: ClO₂ dose versus chlorite formed
- When you exceed a limit

#### Lesson body (350 words)

##### What to monitor and how
A ClO₂ by-product programme tracks three things together:
- **ClO₂ residual**, measured **on-site**, to confirm disinfection and to see how much oxidant is left to decay into by-products.
- **Chlorite and chlorate**, determined by **laboratory analysis** as the two oxyanions, and logged against their guideline values in the **LIMS** record.
- **Generator performance**, since its tuning drives a large share of chlorate.

Trend the applied **ClO₂ dose against the resulting chlorite and chlorate**: a rising dose, an ageing hypochlorite batch, or a drifting generator will all show as climbing by-products before a limit is breached.

##### Worked example: ClO₂ dose versus chlorite formed
Estimate the chlorite a dose will create before you commit to it. Suppose a works applies **ClO₂ at 1.0 mg/L**, and field experience puts the conversion at about **60%**.
- Expected chlorite: `1.0 mg/L × 0.60 = 0.6 mg/L` (use **Dosage Calculator** and **Unit Converters**).
- Compare with the guideline value: **0.6 mg/L against 0.7 mg/L** — already close.

At the top of the 50–70% range the same dose gives `1.0 × 0.70 = 0.7 mg/L`, sitting **on the limit**. **Sanity-check:** chlorite can never exceed the applied ClO₂ (1.0 mg/L), so any computed value above that is an error. The lesson is that even a modest ClO₂ dose can take chlorite to its guideline value, so dose discipline and chlorite removal are not optional.

##### When you exceed a limit
If chlorite or chlorate breaches its value, the response is governed by the disinfection-first principle:
1. **Do not cut the disinfectant** to chase the number — microbial safety comes first.
2. **Find the source:** generator tuning, an aged or warm hypochlorite batch, an over-high ClO₂ dose, or chlorite meeting free chlorine downstream.
3. **Act on it:** retune the generator, refresh hypochlorite stock, trim the dose, or add chlorite removal ahead of chlorination.
4. **Record the non-conformance and corrective action** through the **LIMS** CAPA trail, and verify with repeat sampling.

_Source: Chlorine Dioxide, Chlorate and Chlorite in Drinking-water (WHO, 2017), §4–5; EPA / ATSDR Toxicological Profile for Chlorine Dioxide and Chlorite, §6.3.2._

---

### DIS-302 / m6: Knowledge check (15 min)

_Module summary:_ 11 interactive multi-choice questions covering modules m1–m5. 70% to pass.

_Outline:_

- 11 interactive MCQ spanning the prior modules

#### Quiz (11 questions, pass mark 70%)

**Q1.** Compared with free chlorine, chlorine dioxide (ClO₂):

- A. Forms no THMs, but does form chlorite and chlorate  ✅ (correct)
- B. Forms more trihalomethanes (THMs)
- C. Forms no disinfection by-products at all
- D. Forms only bromate

_Explanation:_ A key advantage of ClO₂ is that it does not form THMs; the trade-off is that it produces the inorganic by-products chlorite and chlorate (plus some lower chlorinated organics).

**Q2.** Roughly what fraction of the ClO₂ that reacts in water appears immediately as chlorite?

- A. About 5%
- B. Essentially 100%
- C. About 50–70%  ✅ (correct)
- D. None — chlorite forms only from chlorine

_Explanation:_ About 50–70% of reacted ClO₂ converts straight to chlorite (and chloride), which is why chlorite is described as an inevitable by-product of ClO₂ disinfection.

**Q3.** Chlorate in treated water can arise from:

- A. Only chlorine dioxide
- B. Only sodium hypochlorite
- C. Both chlorine dioxide and ageing sodium hypochlorite  ✅ (correct)
- D. Neither — chlorate does not occur in treated water

_Explanation:_ Chlorate comes from ClO₂ (disproportionation and photolysis) and from the slow decomposition of sodium hypochlorite, so a works using either disinfectant must watch it.

**Q4.** As a sodium hypochlorite solution ages and loses available chlorine, chlorate in the treated water tends to:

- A. Fall, because there is less chlorine
- B. Stay exactly the same
- C. Disappear entirely
- D. Rise, because more product must be dosed to hold the residual  ✅ (correct)

_Explanation:_ Ageing hypochlorite both contains more chlorate and forces a higher dose to maintain disinfection, so more chlorate reaches the water. Solid calcium hypochlorite decomposes much more slowly, making it lower-risk for chlorate.

**Q5.** Up to roughly what share of the chlorate in a distribution system can be attributed to the chlorine dioxide generator’s type and tuning?

- A. About 1%
- B. About 35%  ✅ (correct)
- C. About 90%
- D. None

_Explanation:_ As much as 35% of distribution-system chlorate can be traced to generator type and performance, which is why optimising and tuning the generator is a primary control lever.

**Q6.** What are the WHO provisional guideline values for chlorite and chlorate in drinking water?

- A. 0.1 mg/L each
- B. 0.7 mg/L each  ✅ (correct)
- C. 5 mg/L each
- D. There is no guideline value for either

_Explanation:_ The WHO provisional guideline value is 0.7 mg/L for both chlorite and chlorate. No separate value is set for ClO₂ itself, since it reduces to chlorite on ingestion. SANS 241-1:2015 does not list either, so the WHO values apply (clause 4.3.6).

**Q7.** Which health concern is most associated with chlorate specifically?

- A. Effects on the thyroid via reduced iodide uptake  ✅ (correct)
- B. Dental fluorosis
- C. Improved oxygen transport
- D. Kidney stones

_Explanation:_ Chlorate’s most sensitive effect is on the thyroid (reduced iodide transport), a particular concern for iodine-deficient pregnant women; chlorite, by contrast, is linked more to oxidative red-cell effects such as methaemoglobinaemia.

**Q8.** Once chlorate has formed in water, why is it so hard to deal with?

- A. It evaporates and spreads
- B. It is removed easily by sand filtration
- C. It converts back to ClO₂
- D. There is no low-cost removal — GAC does not work, so control relies on prevention  ✅ (correct)

_Explanation:_ Chlorate has no cheap removal once formed (it is only reversibly adsorbed on GAC; anion exchange and RO are high-cost), so it must be controlled by preventing its addition from hypochlorite and its formation from ClO₂.

**Q9.** To stop residual chlorite turning into chlorate, the operator should:

- A. Add more free chlorine on top of the chlorite
- B. Raise the pH sharply
- C. Remove the chlorite (e.g. with ferrous iron or a sulfur reducing agent) before adding free chlorine  ✅ (correct)
- D. Do nothing — chlorite is inert

_Explanation:_ Unremoved chlorite reacts with applied free chlorine to form chlorate, so chlorite is reduced — using ferrous iron, a sulfur reducing agent or activated carbon — before any free chlorine is added.

**Q10.** A works applies ClO₂ at 1.0 mg/L. Assuming about 60% converts to chlorite, the expected chlorite concentration is roughly:

- A. 0.06 mg/L
- B. 0.6 mg/L  ✅ (correct)
- C. 1.6 mg/L
- D. 6 mg/L

_Explanation:_ 1.0 mg/L × 0.60 ≈ 0.6 mg/L of chlorite — already close to the 0.7 mg/L guideline value, showing how even a modest ClO₂ dose demands dose discipline and chlorite removal. Sanity-check: chlorite can never exceed the applied ClO₂.

**Q11.** The chlorite and chlorate guideline values are “provisional”, and difficulties in meeting them mean an operator should:

- A. Cut the disinfectant dose until the by-product passes, even if disinfection suffers
- B. Ignore the limits entirely
- C. Never compromise effective disinfection — control by-products by prevention instead  ✅ (correct)
- D. Switch off chlorination at night

_Explanation:_ WHO is explicit that meeting the by-product guideline must never come at the cost of adequate disinfection; the values are provisional for exactly this reason, and by-products are controlled by prevention and removal rather than by under-dosing.

---

