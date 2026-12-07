# Hadron Academy — content fixes: handover to Claude Code

Date: 7 December 2026
From: the Hadron Academy project (subject-matter review)
For: the Claude Code agent that maintains `academy.js` and `academy-content.js`
Source: the export in `docs/academy-review/` generated on 7 December 2026, and the review "Hadron Academy content review"

## What this package is

This package holds the corrected Academy content, ready to apply. It implements the review's findings: all 16 high-priority fixes, 67 of the 68 medium fixes (two of them in part), and 21 of the 28 low ones.

Apply Part A (content) first. It needs no decisions. Part B is app work. Part C is how to prove the result. Part D lists what is **not** applied and is waiting for Jaco. Do not act on Part D without his go-ahead.

| Measure | Count |
|---|---|
| Content patches (each traceable to a finding) | 360 |
| Modules with changed content | 179 of 250 |
| Lesson bodies replaced | 163 |
| Quiz questions edited | 38 |
| Course header changes (title, prerequisites, tools, outcomes, sources) | 20, in 15 courses |
| New module | 1 (OPS-301 m4) |
| New quiz | 1 (DIS-101 m5, 10 questions) |
| Format clean-up | 43 tool IDs, 358 decimal commas, 1 comma-thousand |

## Files

| File | Use |
|---|---|
| `HANDOVER.md` | This brief |
| `fixed-content.json` | The corrected content. One entry for each changed course and module |
| `new-content.json` | The new module and the new quiz |
| `expected-export/*.md` | What the export files must look like after you apply `fixed-content.json`. Use for the diff in Part C |
| `CHANGELOG.md` | Every change as before and after, grouped by finding ID, with the reason |
| `FINDING-INDEX.md` | Finding ID → course and module |
| `patches.json` | The same patches as data |
| `durations-proposal.csv` | Proposed module times. **Not approved — see Part D** |
| `glossary.md` | Definitions for a future Academy glossary. See B8 |

## Part A — apply the content

### A1. Lesson bodies, summaries, outlines, and module titles

`fixed-content.json` has this shape:

```
courses → <course code> → modules → <module id> →
  changed:  which fields changed: "title", "summary", "outline", "body", "quiz"
  body:     the complete new lesson body
  summary, outline: the complete new value, present only when changed
  quiz_questions_changed: complete question objects, present only when changed
  findings: the finding IDs behind the change
```

Rules:

1. Replace each field whole. Do not find-and-replace inside the JavaScript source: the bodies contain characters that need escaping.
2. Bodies are in the app's own format, with `## ` and `### ` headings. The export shows these demoted to `#####` and `######`; that is an export artefact.
3. Change only the fields named in `changed`. Leave every other field of the module as it is, including its duration.
4. Keep the source footer line at the end of each body. It is part of the new text.
5. For `quiz_questions_changed`, match the question by `n` (its number in the quiz) and replace the question text, the options, the correct answer, and the explanation. `correct` is a letter in the order given here.

### A2. Course headers

Each course entry may also have:

- `title` — `old` and `new`. Only OPS-201 changes: "Chemical Handling & MSDS" becomes "Chemical Handling & SDS".
- `header_changes` — a list of `find` and `replace` strings as they appear in the export's course header. Map each to the matching field of the course object.

The header changes are:

| Course | Field | Change |
|---|---|---|
| OPS-201 | Sources | "OSHA HazCom 2012 / GHS" → "Regulations for Hazardous Chemical Agents, 2021 (OHS Act)" and "SANS 10234 (GHS classification and labelling)" |
| OPS-301 | Outcome | "Run a chemical leak response" → "Run a chemical leak response (module m4)" |
| SEW-301 | Outcome | "Optimise blower turn-down to halve aeration energy" → "Optimise blower control to cut aeration energy by 10–25 %" |
| EQ-201 | Outcome | "…short-circuiting and ratholing" → "…short-circuiting and sludge problems" |
| EQ-101 | Summary | "…the do-not-mess-this-up basics of chemical dosing." → "…the essential rules of chemical dosing." |
| CHEM-101 | Summary | "…the periodic table's greatest hits for water treatment." → "…the elements that matter most in water treatment." |
| DIS-301 | Prerequisites | DIS-201, POT-301 → DIS-201 |
| EFF-302 | Prerequisites | EFF-201 → EFF-101, EFF-301 |
| COOL-201 | Prerequisites | COOL-101, POT-101 → COOL-101, CHEM-102 |
| BOIL-101 | Prerequisites | POT-101 → CHEM-101 |
| RO-101 | Prerequisites | POT-101 → CHEM-101 |
| EQ-201 | Prerequisites | POT-201, POT-202 → EQ-101, POT-201, POT-202 |
| CHEM-202 | Prerequisites | none → CHEM-101 |
| POT-201 | Prerequisites | POT-101 → POT-101, CHEM-101 |
| POT-301 | Prerequisites | POT-204, POT-302 → POT-204 |
| COOL-201 | Linked tools | add LSI / RSI Index |
| BOIL-101 | Linked tools | replace LSI / RSI Index with Boiler / Steam |
| EFF-302 | Linked tools | add Acid / Alkali Neutralisation |
| SEW-302 | Linked tools | add Acid / Alkali Neutralisation |

**Before you change prerequisites,** check how the app enforces them. If a prerequisite locks a course, a learner who is part-way through COOL-201, BOIL-101, RO-101, EQ-201, CHEM-202, or POT-201 must not lose access. If the app cannot protect them, apply the prerequisite changes as advisory text only and tell Jaco.

### A3. New module: OPS-301 m4 "Chemical leak response"

`new-content.json` → `new_modules[0]` holds the id, title, minutes (45), summary, outline, and body. Add it as the fourth module of OPS-301, after m3. The course outcome "Run a chemical leak response" had no module behind it. Add 45 minutes to the course duration.

### A4. New quiz: DIS-101 m5

`new-content.json` → `new_quizzes[0]`. DIS-101 m5 "Knowledge check" is a lesson that lists 10 open questions with no answers, while its summary promises 10 multiple-choice questions. Convert it to a quiz module with the 10 questions supplied, and delete the old lesson body. Keep the title and the summary.

### A5. POT-101 m5

Delete the hidden lesson body on this quiz module. The app never shows it, and it says "Ten short questions" where the quiz has 8.

### A6. Format clean-up already inside the content

`fixed-content.json` already includes these three bulk changes. Do not apply them a second time.

- Internal tool IDs in bold (`**lims**`, `**servicereport**`, `**converters**`, `**dosage**`, `**effluent**`, `**coolingtower**`, `**boiler**`, `**waterindex**`) are replaced with the display names: LIMS, Service Report, Unit Converters, Dosage Calculator, Effluent Tools, Cooling Tower, Boiler / Steam, LSI / RSI Index.
- Decimal commas are decimal points (`7,14` → `7.14`) in the 11 newer courses that used commas.
- A comma for thousands is a space (`4,000` → `4 000`).

## Part B — app changes

| ID | Task | Detail | Done when |
|---|---|---|---|
| B1 | Render tables in lesson bodies | 35 modules contain pipe tables, including the Ct tables and the discharge limits. Add GitHub-style table support to the lesson renderer: header row, body rows, and inline bold, italic, and code inside cells. On a phone, let a wide table scroll sideways. The modules are listed after this table | Every module in the list shows its tables as tables on desktop and on a phone |
| B2 | Shuffle quiz options | B is the correct answer in half of all questions. Shuffle the options each time a question is shown, and track the correct option by identity, not by position. No explanation refers to an option by its letter, so shuffling is safe | The correct answer lands in each position about equally over repeated attempts; marking is still right |
| B3 | Check tool names and tool claims | Lesson text now uses the tool display names. Confirm that they match the names in the app. Then check each statement in the list that follows this table against the app, and report any that are untrue. Do not rewrite lesson text yourself: send the list back to the Academy project | A short report: statement, true or false |
| B4 | Check three other formats | Block quotes (`> `) in COOL-301 m1 and EQ-301 m2 and m4. Nested bullets in SEW-201 m5, EQ-202 m4, and EQ-301 m3. Lists that start on the line directly after a paragraph, with no blank line (155 modules). Formula lines that start with two spaces | Each either renders as intended, or you report what the renderer does with it |
| B5 | Images in lessons (later) | Hazard pictograms (OPS-201 m1), process layouts, and the breakpoint curve need pictures. Not needed for this release | Scoped and estimated; no build yet |
| B6 | Re-run the export | After Part A, regenerate `docs/academy-review/` and run the check in Part C | The diff is clean |
| B7 | Version note | Add a line to the app's change log: "Academy content corrected after technical review, December 2026" | Present |
| B8 | Glossary (optional) | `glossary.md` defines the abbreviations that lessons use. If the Academy can take a static page, add it and link it from the Academy home screen | Ask Jaco before building |

### B1 — modules that contain tables

- Potable: POT-201 m3, m4
- Disinfection: DIS-101 m1, m2, m3, m4; DIS-201 m1; DIS-202 m3
- Sewage: SEW-101 m1, m3; SEW-201 m2, m3, m4; SEW-202 m2; SEW-301 m2
- Effluent: EFF-301 m1, m2, m3
- Boilers: BOIL-101 m2; BOIL-201 m4
- RO: RO-101 m1; RO-201 m1, m2
- Equipment: EQ-101 m2; EQ-201 m2; EQ-202 m2, m4
- Operations: OPS-202 m1
- Chemistry: CHEM-101 m3; CHEM-102 m2, m4; CHEM-201 m1, m2; CHEM-202 m1, m4

No fix in this package adds a table to a module that had none.

### B3 — statements about app tools to verify

| Where | Statement in the lesson |
|---|---|
| EQ-301 m3 | A "Hadron Troubleshoot" module or app holds decision trees for five plant faults |
| EQ-202 m3, m4; COOL-201 m4 | A "Hadron Calibration module", a "Calibration sub-app", a "Calibration dashboard", and a "LIMS Calibration module" record calibrations and show expired ones in red |
| OPS-201 m1 | "Hadron LIMS Documents" holds every SDS |
| CHEM-202 m4 | A "Hadron LIMS Results module" flags results |
| OPS-201 m2, m3, m4 | A "Hadron MSDS Library", a "Chemical Handling SOP", and a "Spill Response Library" exist |
| DIS-201 m6 | A "Hadron Chlorine (TCCA) calculator" gives kg a day; an HTH version differs only in product strength |
| DIS-202 m1, m2 | A "Hadron ClO₂ Skid Calculator" exists |
| POT-201 m6; EQ-101 m4 | A "Hadron Coagulants Calculator" gives kg a day, L/h, and mL/min |
| CHEM-201 m2; COOL-201 m1 | The LSI calculator gives all four indices: LSI, RSI, Puckorius, and Stiff-Davis |
| BOIL-202 m4 | The Boiler / Steam tool "should refuse to display TDS-derived results" until two conditions are met, and "routes you to the tracer method automatically" |
| COOL-101 m2 (new sentence) | The Cooling Tower tool applies a factor of about 0.85 to the evaporation estimate. If the tool uses 1 % per 5.5 °C with no factor, report it: one new sentence in COOL-101 m2 must then change |
| SEW-202 m4 | "Hadron F:M and SRT calculators" exist (Effluent Tools) |

## Part C — how to verify

1. Apply Part A.
2. Re-run the export script. If the script clears `docs/academy-review/` before it writes, move this `handover/` folder out first, so that `expected-export/` survives.
3. Diff each regenerated track file against the file of the same name in `expected-export/`.

The diff must be empty except for:

- OPS-301: the new module m4, and the course duration.
- DIS-101 m5: now a quiz.
- POT-101 m5: the hidden body is gone.
- The "Lesson body (N words)" lines, if your word count differs from mine by a word or two.
- `00-course-catalogue.md` and the README counts, which this package does not regenerate.

Then check:

4. The app builds and its tests pass.
5. Open these modules in the app and read them once: OPS-301 m2, DIS-201 m5, DIS-202 m4, OPS-201 m2, EFF-301 m1 and m2, SEW-101 m3, SEW-301 m1, SEW-302 m5, BOIL-101 m2. These carry the safety and legal-limit fixes.
6. Take the DIS-101 quiz and one edited quiz (POT-101). Confirm that marking and explanations are right.
7. Certificates: a learner who had completed OPS-301 before this change now has one unfinished module (m4). Decide with Jaco whether existing certificates stand.

## Part D — not applied: waiting for Jaco

Do not implement these until Jaco decides.

| # | Item | Why it waits |
|---|---|---|
| D1 | Re-base POT-204 and POT-302 on the current SANS 241 edition (H7) | The project has only the 2015 text. A revised edition is reported. POT-204 m1 now carries a one-line notice. The Academy project will rewrite the two courses once Jaco adds the current standard |
| D2 | Module and course durations (C1) | `durations-proposal.csv` sets time from content: words ÷ 120, plus 2 minutes for each quiz question, rounded up to 5 minutes. Module minutes fall from 166 hours to 27 hours in total. The catalogue claims 211 hours. This changes what customers see, so it is Jaco's call. The alternative is to build the lessons up |
| D3 | Merge SEW-203 into SEW-201; refocus EQ-201 on equipment; one home for Legionella (C9) | Structural. The contradictions between these courses are fixed in this package; the merges need new authoring |
| D4 | Move CHEM-202 to another track, or rename the track (L26) | Catalogue decision |
| D5 | POT-302 m5: add the Excellent / Good / Unacceptable thresholds (M11) | Needs the text of SANS 241-2, which is not in the project |
| D6 | SEW-303 m2: the list of effluent strengths (M35) | One line is corrected. The rest needs a check against the Nalco table |
| D7 | EFF-302 m2: lime phosphate removal "about pH 7, not over 9" (M41) | Reads wrong against practice, but it quotes the source. Needs a check against the Nalco chapter |
| D8 | Sources marked "(uploaded)" that are not in the project (C6) | Jaco to add the DAF manual, the Leopold manual, Basic Chemistry of Chlorination, the Paint Detack Guide, and the F&B Effluent Guide, or the citations come out |
| D9 | Passages that may sit too close to the Nalco Water Handbook (C8) | Jaco to confirm permission, or the Academy project will paraphrase |

### Applied, but confirm before go-live

These figures are in the corrected text. Each is better supported than what it replaced, but I could not check it against the primary source. Jaco or the Academy project should confirm them.

| # | Where | What the text now says | Basis |
|---|---|---|---|
| 1 | DIS-201 m5; DIS-203 m1 | Chlorine exposure limits: 0.2 ppm over 8 hours, 0.8 ppm short-term | A web copy of the Regulations for Hazardous Chemical Agents, 2021, Annexure 2 Table 2. Column layout unclear. Check the Gazette |
| 2 | DIS-201 m5; OPS-201 m4; OPS-301 m4 | NEMA section 30: report as soon as you know of the incident, written report within 14 days. OHS Act section 24: report to the inspector. National Water Act section 20: spills that may reach a water resource | Section numbers confirmed; the reporting periods are from memory |
| 3 | BOIL-301 m2, m3 | Deposit weights are in g/ft², with g/m² in brackets | The old figures were about 11 times too low as g/m². Check the Nalco chapter |
| 4 | BOIL-101 m2 | Boiler water limits by pressure band, to 69 bar | ABMA and ASME tables, checked against published copies |
| 5 | DIS-101 m2 | Ct for 3-log Giardia at 10 °C: free chlorine 112 and 162; monochloramine 1 850; chlorine dioxide 23 | Free chlorine confirmed against the USEPA tables; the other two from memory |
| 6 | DIS-204 m3 | WHO guideline values: 50 mg/L sodium dichloroisocyanurate, 40 mg/L cyanuric acid | From memory |
| 7 | SEW-301 m1 | Green Drop key performance areas, score bands, and 2022 figures | Names, bands, and the 334 of 850 figure checked; the bullet points under each area are a summary |
| 8 | EFF-301 m4 | Waste classification under GN R634, R635, and R636 of 2013 | Checked against the notices. R634 was amended in November 2024: confirm the current wording |
| 9 | POT-201 m2 | Sludge yield: 0.44 kg per kg alum, 2.9 kg per kg iron | From memory |
| 10 | SEW-201 m3 | RAS chlorination: 2–10 kg Cl₂ per 1 000 kg MLVSS a day | From memory |
| 11 | DIS-202 m3 | 40 mJ/cm² attributed to DVGW, ÖNORM, and NSF/ANSI 55; 186 mJ/cm² for 4-log virus credit | From memory |
| 12 | EFF-203 m2 | Air-to-solids formula with the (f × P − 1) term | From memory (Metcalf & Eddy) |
| 13 | EFF-202 m1; SEW-303 m2 | Brewery effluent: 2–8 kg COD per m³ of effluent | Aligned with SEW-101. Check the F&B Effluent Guide |
| 14 | BOIL-201 m1; COOL-301 m2; RO-301 m3; EQ-202 m2; EQ-101 m3; POT-202 m5; COOL-201 m2 | Softener capacity; hydrocyclone pressure drop; CIP strength, pressure, and tank size; turbidimeter flow; back-pressure valve setting; air and water backwash rates; cause of white rust | General practice. Check against supplier data |
| 15 | POT-303 m5; OPS-202 m1 | References to SANS 893-1 and 893-2, and to SANS 5667 | Standards named, not quoted |
| 16 | OPS-202 (unchanged) | "SANAS R47"; CHEM-102 m2 "Walker test" | Still unverified. Left as they were |

## Part E — still to be written by the Academy project

Claude Code has nothing to do here yet. These need new, source-grounded authoring and will arrive as separate handovers.

1. Quizzes for 11 courses, in this order: OPS-201, OPS-301, DIS-201, DIS-301, EFF-301, SEW-101, SEW-301, POT-201, POT-202, CHEM-101, CHEM-102.
2. Rewritten wrong options, of similar length to the right one, for the quizzes in POT-303, SEW-204, SEW-203, SEW-303, and BOIL-202.
3. Additions to existing courses: ponds in southern Africa (SEW-204), the wastewater risk abatement plan (SEW-301), the sludge guidelines (SEW-202), effluent dechlorination (SEW-101 or EFF-302), a worked phosphate-removal example (EFF-302), fire-tube boilers and the Pressure Equipment Regulations (BOIL-201), power failure and load-shedding (OPS-301), CIP safety (RO-301), and flow meters (EQ-202).
4. Ten new courses, in this order: OPS-203, OPS-102, DIS-205, POT-205, POT-206, COOL-203, RO-302, EFF-303, POT-207, OPS-103.
5. Small items left out of this package: L13, L15, L16, L17 (wording), and the teaching recommendations Q1 to Q3 and Q6 to Q8.
