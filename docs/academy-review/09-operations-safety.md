# Track: Operations & Safety (`track-ops`)

_Plant ops, MSDS, sampling, response_

4 courses.

- [OPS-101 — Plant Operations Fundamentals](#ops-101-plant-operations-fundamentals)
- [OPS-201 — Chemical Handling & SDS](#ops-201-chemical-handling-sds)
- [OPS-202 — Sampling Best Practice & QMS](#ops-202-sampling-best-practice-qms)
- [OPS-301 — Emergency Response & Incident Management](#ops-301-emergency-response-incident-management)

---

## OPS-101 Plant Operations Fundamentals

| Field | Value |
|---|---|
| Course id | `c-ops-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | none |
| Linked app tools | Service Report; LIMS |

**Summary:** The shift, the logbook, the hand-over and the calls operators make all day. Adapted from WISA P112.

**Learning outcomes:**

- Run a shift hand-over
- Keep a logbook that survives an audit
- Make the right escalation call
- Use the daily Service Report tool

**Sources cited:**

- WISA 2008 P112 — Plant Operations
- WRC Handbook — Ch C2

### OPS-101 / m1: The shift (40 min)

_Module summary:_ Pre-shift, mid-shift, post-shift routines.

_Outline:_

- Pre-shift walk-down
- Mid-shift sample round
- Post-shift logbook + hand-over

#### Lesson body (277 words)

##### Pre-shift, mid-shift, post-shift

Every shift follows a discipline:

###### Pre-shift (15 min)
- Walk the plant — visual + auditory + olfactory
- Read SCADA / control-room overview
- Review hand-over notes from previous shift
- Confirm chemistry tanks have stock, dosing pumps running
- Note any open NCs / CAPAs you might inherit

###### Mid-shift
- Process sample round (turbidity, residual Cl, pH at multiple points)
- Log readings + alarms
- Trim chemistry as needed
- Respond to unusual readings

###### Post-shift / hand-over (15 min)
- Update logbook with all events
- Brief incoming shift in person if possible
- Counter-sign hand-over with incoming operator
- Highlight anything pending action

##### The pre-shift walk-down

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

##### Why it matters

The plant talks to operators who listen. A drip from a flange tomorrow becomes a 3-day shutdown next month if ignored. The discipline of walking the plant builds the situational awareness that distinguishes a Class II operator from a Class IV.

_Source: WISA 2008 P112 — Plant Operations; WRC Handbook Ch C2._

---

### OPS-101 / m2: Logbook discipline (40 min)

_Module summary:_ A logbook is a legal record. How to keep one that works for you.

_Outline:_

- Time-stamped entries
- Sample results, settings changes, alarms
- Counter-signed handovers

#### Lesson body (252 words)

##### Why the logbook is sacrosanct

A logbook is a legal record of plant operation. In court (and audit), it's the most credible source of what happened. Rules:

- Time-stamped entries — exact time of each event
- Pen, not pencil — never erasable
- Mistakes corrected with single line through, initialled
- Never tear out a page
- Sign every page
- Counter-sign at hand-over
- Pages numbered sequentially — missing page is suspicious

##### What goes in

Every shift:
- Operator name + date + shift
- Plant flow + key readings (turbidity, residual Cl, pH)
- Settings changes (coagulant dose, blower output, etc.)
- Alarm events with time
- Sample collections
- Maintenance activities
- Visitors (regulator, supplier, contractor)
- Unusual events (storm, power-cut, equipment fault)

##### What stays out

- Personal opinions ("Joe is incompetent")
- Speculation ("I think the dam is contaminated")
- Anything that's not a verified observation

Stick to facts.

##### Counter-sign discipline

At hand-over:
- Incoming operator reads previous shift's notes
- Asks any clarifying questions
- Signs as having received hand-over
- Outgoing operator signs as having handed over

No counter-sign = no hand-over completed. Either party can refuse to sign if they disagree with the record (rare, but allowed).

##### Digital logbooks

Modern plants use SCADA-integrated logging:
- Auto-records continuous data
- Operator adds free-text annotations
- Alarms time-stamped automatically
- Hand-over via electronic sign-off

Hadron Service Report tool acts as digital logbook.

_Source: WISA P112; SANAS R47 — Records and Documentation._

---

### OPS-101 / m3: Escalation (30 min)

_Module summary:_ Who do you phone when, and what evidence do you bring.

_Outline:_

- Plant alarm matrix
- Manager / engineer / regulator
- Public-health threshold escalation

#### Lesson body (334 words)

##### The escalation matrix

A clear-cut tiered list of who-to-call-when:

###### Tier 1 — Internal supervision
**Trigger:** Process upset that can be fixed on shift (chemistry trim, filter early backwash, equipment minor fault).
**Action:** Operator handles, logs in book.

###### Tier 2 — Plant manager
**Trigger:** Extended chemistry feed failure, exceedance of operational limit, equipment breakdown.
**Action:** Phone within 15 minutes. Manager decides escalation.

###### Tier 3 — Engineer / specialist
**Trigger:** Engineering issue (pump failure, chemistry programme upset), recurring fault.
**Action:** Manager calls; can be next-business-day or immediate.

###### Tier 4 — Regulator + public-health
**Trigger:** SANS 241 acute-health exceedance (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, boil-water notice scenario, chemical spill, unsafe water leaving plant.
**Action:** Immediate. Tell the plant manager at once. The water services institution then notifies DWS and the Department of Health, and issues any public notice, within the times set in its incident management protocol. Know those times for your plant.

##### Escalation evidence

Bring data:
- Sample results with chain-of-custody
- SCADA trends covering the event
- Timeline of operator actions
- Photos / observations

Without evidence, the regulator's first action will be to demand it; meanwhile the public health risk increases.

##### Public-health threshold

Acute-health determinands in SANS 241-1:2015 demand zero tolerance:
- E. coli detected in 100 mL
- Nitrate > 11 mg/L (as N)
- Nitrite > 0.9 mg/L (as N)
- Cyanide > 200 µg/L

Microcystin (limit 1 µg/L) is listed under chronic health, but treat any detection in final water as urgent: escalate at once and do not advise boiling (see OPS-301 m2).

These trigger immediate action, regardless of magnitude. A single positive E. coli warrants escalation.

##### Don't over- or under-call

Both equally dangerous. Plant manager who under-calls covers up; regulator finds out later, severe consequences. Operator who over-calls (every minor thing escalates) wastes resources and loses credibility.

Discipline: clear thresholds + documented decision = correct call.

_Source: SANS 241-1:2015 Tables 1 and 2; DWS Drinking Water Management Ch 8._

---

### OPS-101 / m4: Service Report tool (30 min)

_Module summary:_ How to use the Hadron Service Report on a real site visit.

_Outline:_

- Capture readings, photos, signatures
- Generate PDF for client
- Sync to LIMS

#### Lesson body (233 words)

##### The Hadron Service Report tool

Designed for the operator on a site visit. Captures everything in one form:

###### Site details
- Site name, GPS, contact person
- Visit date / time / technician
- Reason (routine, incident, commissioning)

###### Water readings
- pH, conductivity, ORP, residual Cl
- Tank levels, pump pressures
- Flow rates

###### Actions taken
- Free-text description of what was done
- Chemicals dosed (product, qty, point of injection)
- Maintenance actions
- Compliance actions (sampling, calibration)

###### Photos
- Site photos (snapshots from operator's phone)
- Equipment condition
- Issues to flag

###### Sign-off
- Operator signature (digital)
- Client representative signature
- Date / time stamped

##### The output

A branded Hadron PDF report:
- Cover with site + date
- Readings table
- Actions list
- Photos
- Signatures

Auto-saves to LIMS for audit trail. Email to client.

##### Workflow

Service tech arrives at site → opens Hadron app on phone → presses + New Report → fills form during visit → captures GPS automatically → photos taken in-app → signatures captured → Generate PDF → emailed to client.

Total time: ~ 15 min beyond the actual technical work.

##### Why it beats paper

- Legible (no handwriting interpretation)
- Searchable (LIMS database)
- Immediate (client gets PDF within hours)
- Backed up (cloud-based)
- Compliance-ready (timestamps, geolocation, immutable)

_Source: Hadron Service Report module._

---

## OPS-201 Chemical Handling & SDS

| Field | Value |
|---|---|
| Course id | `c-ops-201` |
| Level | Intermediate |
| Duration | 4 hrs |
| Prerequisites | OPS-101 |
| Linked app tools | Service Report |

**Summary:** Acid, caustic, chlorine, polymer — the actual handling of hazardous water-treatment chemicals on a plant.

**Learning outcomes:**

- Read a GHS-format SDS quickly
- Specify PPE per chemical
- Plan a transfer / decant safely
- Run a spill response

**Sources cited:**

- Chlorine Handling Information Pack
- Regulations for Hazardous Chemical Agents, 2021 (OHS Act)
- SANS 10234 (GHS classification and labelling)
- Hadron MSDS Library

### OPS-201 / m1: GHS & SDS (45 min)

_Module summary:_ The 16 sections, the pictograms, the H/P phrases.

_Outline:_

- Sections 1–16
- Pictograms
- H-statements vs P-statements

#### Lesson body (312 words)

##### The 16-section SDS (Safety Data Sheet)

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

##### Pictograms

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

##### H-statements vs P-statements

- **H-statements** = Hazard ("H314 Causes severe skin burns and eye damage")
- **P-statements** = Precaution ("P280 Wear protective gloves/protective clothing/eye protection")

Read both. Hazards tell you what can happen; precautions tell you what to do.

##### Why operators must read the SDS

- New chemical arrives — read SDS first
- Spill response procedure — section 6
- PPE selection — section 8
- Fire emergency — section 5

The SDS is the most accessible, authoritative source. Hadron LIMS Documents holds all SDSes per chemical.

_Source: GHS; SANS 10234 (current edition); Regulations for Hazardous Chemical Agents, 2021._

---

### OPS-201 / m2: PPE per chemical class (45 min)

_Module summary:_ Acid, caustic, oxidiser, organic — different gloves, suits and respirators.

_Outline:_

- Acid: butyl gloves, splash goggles
- Caustic: butyl + apron
- Cl₂: full-face respirator for routine work, SCBA for leaks
- Solvents: nitrile / Viton

#### Lesson body (418 words)

##### Acid handling (HCl, H₂SO₄, citric)

PPE:
- Butyl gloves (nitrile fails on prolonged exposure)
- Splash goggles (face shield for transfers)
- Apron / chemical splash suit
- Closed-toe boots

Fume hazard for HCl and H₂SO₄ — work in well-ventilated area. Always add acid TO water (not vice versa) to avoid violent exotherm.

##### Caustic handling (NaOH, KOH)

PPE:
- Butyl or neoprene gloves
- Splash goggles (always)
- Long-sleeved chemical suit
- Apron for transfers

NaOH spills are slow-acting on skin (you don't immediately feel burn) but produce deep tissue damage. Wash any contact for 15 minutes minimum.

##### Chlorine handling (Cl₂ gas, NaOCl, HTH)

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
- **TCCA + HTH** — the mixture can ignite or explode, even from traces left in a shared scoop or bucket
- **HTH or TCCA + oil, grease, or other organic material** — fire

Bulk delivery controls:
- A separate, labelled, and locked fill point for each chemical
- Different couplings for hypochlorite and for acids or coagulants
- A signed delivery checklist: check the delivery note against the tank label before the hose is connected
- No unsupervised offloading
- Separate bunds, scoops, and dosing lines for incompatible chemicals

##### Solvent handling (cleaning agents, polymer carriers)

Most polymer makeups use a hydrocarbon carrier. PPE:
- Nitrile gloves
- Goggles
- Vapour mask if confined

Flammable; bond + ground for transfers.

##### General principles

- Always know the chemical before opening the drum
- Never decant alone (buddy system)
- Eye-wash + safety shower within 10 m of every chemical handling station
- First-aid kit + SDS at every transfer point
- After-hours visits: full PPE always (no shortcuts when alone)

_Source: SDSes for HCl, NaOH, NaOCl, HTH, TCCA, Cl₂; Chlorine Handling Information Pack; Regulations for Hazardous Chemical Agents, 2021; Hadron MSDS Library._

---

### OPS-201 / m3: Transfer & decant (45 min)

_Module summary:_ How to move 1 m³ of NaOH from delivery tanker to day-tank without injury.

_Outline:_

- Bonded earthing
- Vented vs sealed transfer
- Lock-out / tag-out

#### Lesson body (393 words)

##### A typical transfer scenario

Tanker delivers 5 m³ of 50 % NaOH. Operator must transfer to day tank without spilling, splashing, or hurting anyone.

##### Pre-transfer checklist

1. Confirm chemical identity from delivery docs (right product, right strength), and check that the fill point label matches. Offloading into the wrong tank can cause a violent reaction or a chlorine gas release
2. Read SDS section 7 (handling)
3. Don PPE: butyl gloves, splash goggles, chemical apron, boots
4. Ensure eye-wash and safety shower available
5. Confirm receiving tank has capacity (level + space)
6. Check transfer hose: integrity, correct material (HDPE), correct fittings
7. Position spill containment (drip tray, spill pad, dyke)
8. For flammable liquids only (solvents, hydrocarbon-based polymers): bond and earth the tanker and the receiving tank against static. Caustic, acids, and hypochlorite do not need it
9. Notify control room

##### During transfer

1. Check that the receiving tank vent is open and clear (the incoming liquid pushes air out; a blocked vent pressurises the tank)
2. Connect hose to tanker
3. Connect hose to receiving tank
4. Open valves slowly (no surge)
5. Monitor flow + level
6. If the level rises slower than the delivery rate, or does not rise → suspect a leak or the wrong tank; stop
7. Do not leave transfer unattended

##### End of transfer

1. Close tanker valve
2. Drain hose into receiving tank
3. Close receiving valve
4. Flush hose with water (or appropriate flush) to drain
5. Disconnect, store hose
6. Close vent if pressure-rated; or leave open for non-pressurised tank
7. Clean up any drips on dyke
8. Sign delivery docs + log in book

##### Lockout / Tagout (LOTO)

Where transfer requires equipment maintenance during the operation, lock out the equipment at its energy source:
- Disconnect electrical supply (lock + tag at MCC)
- Bleed pressure
- Tag the lock with operator's name + date
- Verify isolation by attempting to start

Re-energising requires the same operator to remove their lock, in person.

##### Common mistakes

- Skipping bonding / earthing on a flammable liquid → static spark, fire or explosion
- Mixing chemistry by transferring without flush
- Closing receiving valve before tanker valve → pressure buildup
- Walking away during transfer

_Source: SDS section 7; OHS Act and General Safety Regulations; Hadron Chemical Handling SOP._

---

### OPS-201 / m4: Spill response (45 min)

_Module summary:_ Containment, neutralisation, disposal, paperwork.

_Outline:_

- Acid spill — soda ash dam, neutralise
- Chlorine release — evacuate, SCBA, ammonia vapour test
- Reporting + post-incident review

#### Lesson body (356 words)

##### Spill response framework

Same framework regardless of chemical:

###### 1. Stop the source
- Close valve, plug drum, right the tanker
- Without source isolation, every other action is firefighting

###### 2. Contain
- Sand, vermiculite, spill pads, portable dyke
- Stop spread to drains, sewers, surface water

###### 3. Neutralise / absorb
- Acid spill → soda ash, lime
- Caustic spill → diluted citric acid or vinegar
- Solvent spill → vermiculite or proprietary absorbent

###### 4. Collect
- Solid absorbent into drums
- Liquid via pump or vacuum
- Label drums with date + chemical

###### 5. Decontaminate
- Wash spill area with water (final)
- Test pH or residual chemistry
- Document

###### 6. Disposal
- Per chemical waste classification
- Hazardous waste manifest if applicable
- Vendor accepts back the recovered material in some cases

###### 7. Report
- Internal: manager, OHS officer
- External: for an incident that harms, or may harm, people or the environment, report to the authorities as soon as you know of it and send a written report within 14 days (NEMA section 30). A spill that may reach a water resource also falls under section 20 of the National Water Act
- Document: incident report, RCA, CAPA

##### Chlorine release special procedure

1. Sound alarm — evacuate immediately
2. Identify upwind position
3. Don PPE (SCBA only) before re-entry
4. Find the leak with ammonia vapour from a squeeze bottle: white fumes show the leaking joint. Read the wind direction from the windsock, never from the gas
5. Stop or contain leak (only with SCBA)
6. Ventilate / scrub
7. Notify regulator + emergency services

Never approach a chlorine leak without SCBA.

##### Spill kit contents

Standard kit per chemical area:
- Absorbent material (vermiculite or specific to chemistry)
- Containment dykes (rigid plastic / inflatable)
- Plastic drums + labels
- PPE (gloves, apron, goggles, mask)
- pH indicator + neutralisation chemicals
- First-aid kit
- Emergency contact list

Annually: inspect, replace expired items, train staff on use.

_Source: NEMA section 30; National Water Act section 20; OHS Act; Hadron Spill Response Library._

---

## OPS-202 Sampling Best Practice & QMS

| Field | Value |
|---|---|
| Course id | `c-ops-202` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | OPS-101 |
| Linked app tools | LIMS; Service Report |

**Summary:** Sampling defects ruin downstream analysis. ISO 17025 / SANAS requirements for sample integrity.

**Learning outcomes:**

- Pick the right bottle, preservative and hold-time
- Build a chain-of-custody form
- Apply ISO 17025 § 7 to sample handling
- Audit a sample-collection run

**Sources cited:**

- ISO/IEC 17025:2017
- SANAS R 47
- APHA Standard Methods Pt 1060

### OPS-202 / m1: Sample integrity (45 min)

_Module summary:_ The four enemies of a good sample: contamination, change, loss, mixing.

_Outline:_

- Bottle pre-cleaning
- Preservatives by determinand
- Cold-chain at 4 °C

#### Lesson body (480 words)

##### The four enemies of a good sample

A sample is supposed to represent the bulk water. Four things compromise that:

###### Contamination
External substances enter the sample bottle:
- Dirty bottle (re-used without proper clean)
- Hands touching neck of bottle
- Sampling station leaching plasticiser
- Airborne particulates settling during collection

###### Change
Composition shifts after sampling:
- Volatiles escape (Cl₂, THM, sulfide)
- pH drifts (CO₂ uptake / loss)
- Bacteria grow (or die)
- Chemical reactions continue

###### Loss
Substances disappear:
- Adsorbing onto bottle wall (Hg on glass)
- Settling out (solids)
- Volatilising

###### Mixing
Sample doesn't represent its source:
- Stagnant water in plumbing flushes into sample
- Composite samples bias to time of collection
- Bottle inverted, mixing layers

##### Bottle pre-cleaning

Standard:
- New bottles for chemical analysis: rinse 3× with sample water before fill
- Never rinse sterile bottles, bottles dosed with thiosulphate, or pre-preserved bottles — rinsing washes out the sterility or the preservative
- Re-used bottles: detergent wash + acid rinse + DI rinse + drying + storage in clean bag
- Microbiology: autoclaved sterile + thiosulfate (chlorine neutraliser)
- Trace metals: acid-rinsed, plastic only (glass leaches)

##### Taking a microbiological sample at a tap

1. Choose a clean tap fed directly from the main. Remove any hose, aerator, or filter
2. Disinfect the outlet: flame a metal tap, or wipe a plastic tap with a chlorine or alcohol swab
3. Open the tap fully and flush for 2 to 3 minutes, then reduce to a steady flow
4. Open the sterile bottle only when you are ready. Do not touch the neck or the inside of the cap, and do not rinse the bottle
5. Fill to the mark and leave an air space so that the laboratory can shake the sample
6. Close the bottle, label it, and put it in the cooler at once
7. Measure free chlorine at the same tap and record it on the chain-of-custody form

##### Preservatives

Per analyte:
- pH, conductivity, alkalinity — none, immediate analysis
- Metals — HNO₃ to pH 2, room temp
- COD, total organic — H₂SO₄ to pH 2, refrigerate
- BOD — none, refrigerate, analyse 48 h
- Microbiology — sodium thiosulfate (dechlorinates), refrigerate
- THMs / VOCs — fill with no headspace; sodium thiosulfate in the vial dechlorinates the sample

##### Hold time / cool chain

| Analyte | Max hold |
|---|---|
| pH, residual Cl | 15 min |
| BOD | 48 h |
| COD | 7 d |
| Metals | 6 mo |
| Microbiology | 24 h |
| THMs | 14 d |

Refrigerate to 4 °C immediately. Carry samples in cooler with ice packs; verify temperature on receipt at lab.

_Source: APHA Standard Methods Pt 1060; SANS 5667 (water sampling); SANS 241-2; SANAS R47._

---

### OPS-202 / m2: Chain of custody (45 min)

_Module summary:_ Who, what, when, where — every step.

_Outline:_

- CoC form fields
- Tamper-evident seals
- LIMS booking-in

#### Lesson body (264 words)

##### What a CoC form does

A Chain-of-Custody form proves the sample's integrity from collection to result. Its job: any link in the chain who handled the sample is identified.

##### Required fields

###### Sampling event
- Date, time
- Location (GPS or descriptive)
- Sampler (printed name + signature)
- Sample IDs (barcodes)
- Sample type (raw, treated, distribution, effluent)

###### Sample details
- Container type (HDPE, glass, sterile)
- Preservative added
- Volume
- Field readings (pH, residual Cl at sampling)

###### Analysis requested
- Per sample: list of tests
- Method codes
- Lab name (if external)

###### Custody log
- Each handler: name, signature, date, time
- Each transfer: from / to
- Any storage events (e.g., overnight in laboratory fridge)

##### Tamper-evident seals

For high-stakes samples (compliance, dispute):
- Heat-shrink tamper seal over bottle neck
- Cable-tie + numbered tag through carrier handle
- Unbroken seal on receipt = sample authentic

##### LIMS booking-in

Sample arrives at lab:
- Scan barcode → matched to CoC entry
- Verify temperature on receipt (cold chain)
- Note any non-conformance (broken seal, late arrival, leaking)
- Assign to analyst
- Status = received in LIMS

##### Common mistakes

- Field readings not on CoC
- Sampler not signed
- Lab receipt not signed
- CoC photocopy survives but original lost
- Multiple samples on one CoC without unique IDs

##### When CoC matters most

- Regulatory dispute
- Court evidence
- Public-health investigation
- ISO 17025 audit

A weak CoC = the result is contestable.

_Source: SANAS R47; ISO 17025 § 7.4._

---

### OPS-202 / m3: ISO 17025 sampling clauses (45 min)

_Module summary:_ § 7.3 sampling, § 7.4 handling, § 7.8 reporting.

_Outline:_

- Sampling plan validation
- Documented method
- Uncertainty contribution from sampling

#### Lesson body (333 words)

##### ISO 17025 sampling clauses

ISO/IEC 17025:2017 covers sampling in three clauses (7.3, 7.4, and 7.8):

###### § 7.3 Sampling

If the lab does sampling:
- Has a sampling plan that addresses sample type, sample size, sampling frequency, statistical considerations
- Documented sampling method
- Trained samplers (records on file)

###### § 7.4 Sample handling

- Avoid contamination, deterioration, loss
- Documented procedures for receipt, retention, disposal
- Conditions controlled (T, light, humidity)
- Identification system that prevents confusion

###### § 7.8 Reporting of results

- Sampling deviations from plan must be documented
- Any factors that influenced result (sample condition, sampling method) reported
- Results traceable to sampling event

##### Sampling plan validation

Critical for compliance. The sampling plan must:
- Be documented (written, version-controlled)
- Be technically defensible (sample size, location, frequency justified)
- Be statistically representative (covers spatial + temporal variation)
- Be reviewed periodically (annually or on operational change)

##### Documented method

Step-by-step:
- Pre-sample preparation (bottle, preservative, equipment)
- Sampling location identification
- Field readings to record
- Sample collection technique (grab vs composite, how to fill bottle)
- Preservation and transport
- Receipt at lab

The method is referenced on each CoC. Auditors verify the method matches what was actually done.

##### Uncertainty contribution from sampling

Total measurement uncertainty combines the laboratory's uncertainty with the sampling uncertainty.

Sampling can dominate. The figures here are illustrative; use your laboratory's own estimates:
- Spatial variation in a distribution network → can reach 20–50 %
- Temporal variation → composite vs grab differences
- Operator-to-operator variation → typically < 10 %

ISO 17025 requires uncertainty estimation; sampling uncertainty is often the missing piece.

##### Audit defence

When auditor asks "show me your sampling procedure":
- Pull current sampling plan
- Pull a recent sample's CoC matching the plan
- Show training records of the sampler
- Show uncertainty calculation including sampling

If any link is missing, the sampling result is contestable.

_Source: ISO/IEC 17025:2017 § 7.3, 7.4, 7.8; SANAS R47._

---

## OPS-301 Emergency Response & Incident Management

| Field | Value |
|---|---|
| Course id | `c-ops-301` |
| Level | Advanced |
| Duration | 3 hrs 45 min |
| Prerequisites | OPS-201 |
| Linked app tools | LIMS; Service Report |

**Summary:** Boil-water notices, taste-and-odour events, chemical leak, plant downtime — coordinated response.

**Learning outcomes:**

- Trigger and communicate a boil-water notice
- Manage a T&O event end-to-end
- Run a chemical leak response (module m4)
- Brief media and the public

**Sources cited:**

- DWS Drinking Water Management (2024)
- WHO WSP training manual

### OPS-301 / m1: Boil-water notices (45 min)

_Module summary:_ When to issue, how to communicate, how to lift.

_Outline:_

- Trigger thresholds
- Public-health authority coordination
- Lift-criteria sampling

#### Lesson body (308 words)

##### Boil-water notice (BWN)

The strongest public-health intervention a water utility can issue. Tells consumers: assume water is unsafe; boil for 1 min before drinking, brushing teeth, food prep.

##### Trigger thresholds

A BWN should be considered when:
- E. coli detected in distribution water
- Coliforms in distribution + history of recent operational issues
- Loss of disinfection residual (< 0.1 mg/L) at distribution point
- Catastrophic equipment failure (filter breakthrough, treatment plant offline)
- Cross-connection / back-siphonage event suspected
- Sustained turbidity > 1 NTU at finished water (Crypto risk)

Boiling kills microbes. It does not remove chemicals or cyanotoxins, and it can concentrate them. For chemical contamination or a cyanotoxin detection, issue a do-not-drink advisory instead of a boil-water notice.

##### Public-health authority coordination

A BWN is not solely the utility's call. Coordinate with:
- DWS regional office (regulator)
- Provincial Department of Health (public-health authority)
- Local emergency services (large-scale public communication)

Some utilities have pre-approved BWN scripts and authority to issue immediately; others must consult first. Know your authority before the incident.

##### Communication channels

- SMS to subscribers
- Local radio + TV
- Social media + website
- Door-to-door for elderly / vulnerable areas
- Notice at major distribution points + clinics

##### Lift criteria

A BWN is lifted when:
- Source of contamination identified and corrected
- 3+ consecutive samples showing absence of E. coli
- Disinfection residual restored network-wide
- Public-health authority concurs

Document everything: the trigger, communication times, sample results, lift decision.

##### Cost of BWN

A BWN costs:
- Direct: communication + extra sampling
- Indirect: lost public confidence (months to recover)
- Liability: legal exposure if issued late or missed

But the cost of NOT issuing when needed is enormous — outbreak, deaths, criminal liability.

_Source: DWS Drinking Water Management Ch 8; WHO WSP Module 5._

---

### OPS-301 / m2: T&O events (45 min)

_Module summary:_ Algae bloom, geosmin/MIB, post-fire ash.

_Outline:_

- Powdered AC dosing
- GAC swap
- Source-water management

#### Lesson body (388 words)

##### What a T&O event looks like

Customer complaints flood in: "the water tastes like dirt", "smells like a swimming pool", "metallic". Three common causes:

###### Algae bloom (geosmin / MIB)
Eutrophic dam, summer warming, blue-green algae bloom. Geosmin (earthy) and 2-methyl-isoborneol (MIB, musty) are released into water.

###### Chlorinous taste (combined chlorine)
Free chlorine that reacts with ammonia or organic nitrogen forms combined chlorine (chloramines), which gives a chlorinous, swimming-pool taste and smell. Dichloramine and trichloramine cause most of it. They form when the chlorine dose is too low to pass breakpoint, not when it is too high.

###### Iron / manganese release
Network biofilm cleared by chlorination event releases accumulated Fe/Mn → metallic taste, brown / black discolouration.

##### Response — algae bloom

1. Confirm source via lab analysis (geosmin / MIB, microcystin)
2. Increase pre-oxidation (KMnO₄ or O₃ if available)
3. Powdered activated carbon at the head of the plant — 5–25 mg/L
4. If GAC tertiary present, replace if exhausted
5. Source-water management: aerate dam, control bloom

##### Response — chlorinous taste

1. Measure free and total chlorine at the works outlet and in the network. Combined chlorine is total minus free
2. If combined chlorine is high, check the raw water for ammonia and raise the chlorine dose to pass breakpoint
3. Never reduce the dose below the residual and Ct that disinfection needs
4. Verify pH at the clear well (7.0–8.0)
5. Check NOM levels (consider enhanced coagulation)

##### Response — Fe/Mn

1. Sample distribution to confirm
2. Check on-line analysers at plant
3. Flush affected mains (high-velocity)
4. Investigate at-source if recurring
5. Customer compensation / notification

##### Communication

- Acknowledge complaints rapidly (within hours)
- Investigate; communicate findings
- Plan timeline for resolution
- If cyanotoxins may be present in the final water, do **not** issue a boil-water notice. Boiling does not destroy cyanotoxins and can concentrate them. Issue a do-not-drink advisory, arrange an alternative supply, and inform the Department of Health and DWS

##### Documentation

Every T&O event:
- Capture in LIMS as a non-conformance (NC)
- Root-cause analysis
- Corrective + preventive action
- Closure with verification samples

Recurring events become corrective and preventive action (CAPA) themes — drive permanent solutions (source-water management, GAC tertiary).

_Source: DWS Drinking Water Management Ch 9; AWWA M57 — Algae and Cyanotoxins._

---

### OPS-301 / m3: Communication (45 min)

_Module summary:_ Media, councillors and the public during an incident.

_Outline:_

- Single source of truth
- Plain-language briefings
- Daily updates rule

#### Lesson body (273 words)

##### Single source of truth

During an incident:
- One spokesperson (chief executive, plant manager, communications officer)
- One agreed message
- Agreed channels (SMS, radio, social media, website)
- Agreed lift criteria

Multiple voices = mixed messages = panic + lawsuits.

##### Plain-language briefings

Avoid jargon. The public doesn't know what "free chlorine residual" means. Translate:

- "We had a problem with the chlorine pump. Your water might not have been disinfected for 2 hours. We've fixed it. Boil your water for 1 minute before drinking, just to be safe. We'll tell you when it's safe again."

- Not: "Disinfection failure resulted in non-compliance with SANS 241 acute-health limits."

##### Daily updates rule

Once an incident is communicated, daily updates until resolved:
- Same time each day
- Same channels
- Even if there's no progress ("we're still working on it; next update tomorrow at 17:00")

Silence breeds rumours. Daily updates build trust.

##### Media coordination

- Designate one media spokesperson
- Brief politicians / ward councillors before public announcement
- Avoid speculation
- Get the technical right before the press conference

##### Post-incident review

After the incident:
- Public-thank-you to staff who worked through it
- Public-explanation of what happened and the long-term fix
- Regulatory notifications closed
- Internal RCA + CAPA

Public confidence rebuilds slowly. Honest, timely communication during the incident accelerates that recovery.

##### Examples

Cape Town's "Day Zero" campaign in 2017–18 used daily updates, clear water-saving measures, and open reporting of dam levels. Silence during a plant failure has the opposite effect: it costs public trust.

_Source: WHO Pandemic Communication Guidelines (general); Cape Town drought communication case-study._

---

### OPS-301 / m4: Chemical leak response (45 min)

_Module summary:_ What to do in the first minutes of a chemical release, and who must be told.

_Outline:_

- First five minutes: alarm, evacuate, account for people
- Chlorine gas, hypochlorite and acid, bulk spills
- Reporting duties and the post-incident review

#### Lesson body (529 words)

##### The first five minutes

A chemical release is the one emergency on a works that can hurt people within seconds. The first actions are the same for every chemical:

1. Raise the alarm
2. Move everyone upwind and uphill, to the assembly point. Check the windsock
3. Account for every person on site
4. Call the emergency number on your site plan
5. Keep people out until a trained responder with the right PPE takes over

Do not go back for a casualty without breathing apparatus. A rescuer without protection becomes the next casualty.

##### Chlorine gas

Follow the steps in DIS-203 m5:
- Only trained responders enter, with self-contained breathing apparatus (SCBA) and a chlorine gas suit
- Find the leak with ammonia vapour from a squeeze bottle. White fumes show the leaking joint
- Close the container valve if you can reach it safely. If the valve or the container itself leaks, fit the emergency kit
- Never put water on a chlorine leak. Wet chlorine is corrosive and makes the hole bigger
- Move a casualty to fresh air, keep them still and warm, and get medical help

##### Hypochlorite mixed with acid or coagulant

Sodium hypochlorite mixed with an acid or an acidic coagulant (alum, ferric chloride, PAC) releases chlorine gas. It usually happens during a delivery into the wrong tank.

1. Stop the transfer at once
2. Evacuate upwind. Treat it as a chlorine gas release
3. Do not try to neutralise the tank. Leave it to the emergency services and the supplier
4. Ventilate before anyone goes back in, and test the air first

##### Bulk acid or caustic spill

1. Stop the source if you can do it safely
2. Contain the spill in the bund. Block drains and stormwater channels
3. Neutralise and collect it as set out in OPS-201 m4
4. Keep the spill out of the works inlet, the sewer, and any watercourse

##### Who must be told

- **Internal:** the plant manager and the health and safety officer, at once
- **Emergency services:** for any gas release, any injury, and any spill you cannot contain
- **NEMA section 30:** an incident that harms, or may harm, people or the environment must be reported to the authorities as soon as you know of it, followed by a written report within 14 days
- **National Water Act section 20:** a spill that reaches, or may reach, a water resource must be reported to DWS
- **OHS Act section 24:** an injury or a major release must be reported to the Department of Employment and Labour inspector

Your site emergency plan lists the names and numbers. Know where it is before you need it.

##### After the incident

- Record what happened, with times
- Find the root cause, not just the person
- Agree corrective and preventive actions, with an owner and a date for each
- Replace used emergency equipment and spent canisters before the plant restarts normal work
- Run a debrief with the whole shift

_Source: Chlorine Handling Information Pack; DIS-203 m5; OPS-201 m4; NEMA section 30; National Water Act section 20; OHS Act section 24._

---

