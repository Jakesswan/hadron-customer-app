# Response to the Academy handover — from Claude Code

Date: 7 December 2026
Applies to: `handover/HANDOVER.md` (7 December 2026)
State: applied and tested on the local server, on branch `dev/local-preview`. **Not committed, not released.**

## Summary

| Part | Result |
|---|---|
| A1–A6 content | Applied. All 179 changed modules checked field by field against `fixed-content.json`; OPS-301 m4 added (course now 3 hrs 45 min); DIS-101 m5 is a 10-question quiz; hidden POT-101 m5 body removed |
| A2 prerequisites | Applied. Prerequisites in the app are **display-only links**, not locks, so no learner can lose access |
| Part C diff | Clean. Every difference from `expected-export/` is one of the listed exceptions (OPS-301 m4 and duration, DIS-101 m5 quiz, POT-101 m5 body). Your expected copy also kept the old OPS-201 title in its contents list |
| B1 tables | Done. All 35 modules show tables on desktop and phone; wide tables scroll sideways inside their box |
| B2 shuffle | Done. New random order per attempt and per retry, marked by option identity. Over 1 600 placements the correct answer landed in positions 1–4: 383 / 418 / 404 / 395 |
| B3 tool claims | Report below — **5 statements need rewording** |
| B4 formats | Report below |
| B5 images | Scoped below; not built |
| B6 export | Re-run (this folder) |
| B7 version note | The app has no change-log file: releases are recorded in commit messages (`v179: …`). The line goes in the next release commit |
| B8 glossary | Not built — waiting for Jaco |

## B3 — statements about app tools

| # | Where | Verdict | What the app actually has |
|---|---|---|---|
| 1 | EQ-301 m3 | **Partly** | Learn → **Troubleshoot** ("Decision Trees") has **4** trees, not 5: RO permeate TDS rising, cooling tower algae bloom, dosing pump no output, chlorinator not dissolving tablets |
| 2 | EQ-202 m3, m4; COOL-201 m4 | **Partly** | No "Calibration module/sub-app/dashboard". Calibration *records* are in **LIMS → Instruments** (log calibration, history, next-due red when overdue, "Cal overdue" KPI). Separately, a **Calibration** tile keeps meter reminders ("N days overdue" in red). Neither uses the word "expired" |
| 3 | OPS-201 m1 | **False** | LIMS Documents holds SOPs, QMS documents, forms, policies, work instructions and methods — no SDS type. SDSs go in Safety → **MSDS Library** |
| 4 | CHEM-202 m4 | True | LIMS → **Results** flags out-of-spec values (chip, toast and KPI) |
| 5 | OPS-201 m2–m4 | **Partly** | **MSDS Library** exists (starts empty; the user adds each SDS). **Spill Quick Reference** exists (4 cards: acid, caustic, chlorine/TCCA, coagulants), not a "library". **No "Chemical Handling SOP"** — the SOPs are Jar Test, Coliform Test, Membrane CIP, pH probe calibration, conductivity meter calibration |
| 6 | DIS-201 m6 | **Partly** | The TCCA calculator gives kg/day and kg/month at a fixed 90 % TCCA. **There is no HTH version** in the dosage calculators (HTH appears only in Pool Water) |
| 7 | DIS-202 m1, m2 | Name only | It is Dosage Calculator → **"ClO₂ Skid Sizing"** |
| 8 | POT-201 m6; EQ-101 m4 | True | Dosage Calculator → **Coagulants**: kg/day, kg/month, L/h and mL/min |
| 9 | CHEM-201 m2; COOL-201 m1 | **False** | The tool gives **LSI and RSI only**. No Puckorius or Stiff-Davis |
| 10 | BOIL-202 m4 | **Partly** | The two-checkbox gate is real: TDS-based cycles and %BD appear only once both sample conditions are ticked. Below 5 mg/L feedwater TDS it shows a warning to use the tracer method. It does **not** route there automatically — the tracer method is a separate section the user opens |
| 11 | COOL-101 m2 | True | Evaporation uses a 0.85 factor (editable 0.5–1.0 in settings). **The new sentence can stay** |
| 12 | SEW-202 m4 | True | Effluent Tools has **"F:M · MLSS · SVI₃₀"** and **"Sludge Age / SRT"** |

Display names: all match the app except **"Unit Converters"** (the tile says **"Converters"**) and **"LSI / RSI Index"** (the tile says **"LSI & RSI Index"**).

## B4 — other formats

| Format | Result |
|---|---|
| Block quotes `> ` (EQ-301 m2, m4) | Now render as quote blocks |
| `> 1 500 mg/L` in COOL-301 m1 | This means "greater than", not a quote. The renderer leaves a `>` followed by a number as plain text. **Suggest rewording to "Above 1 500 mg/L"** so it can't be misread |
| Nested bullets (SEW-201 m5, EQ-202 m4, EQ-301 m3) | Now render as sub-lists |
| Lists straight after a paragraph | Already rendered correctly |
| Formula lines indented two spaces (87 blocks) | Previously merged into the paragraph. Now each keeps its own line, in a formula box |
| Subscripts with `_` (pH_s, Q_feed, K_max …) | Previously turned into italics and garbled about 50 lines in 19 modules. Now shown as written |
| `*italic*` with single stars (POT-303 and 14 lines elsewhere) | Was never supported, so bold text around it showed raw `**`. Now renders |

**Content typo to fix:** POT-201 m4 source line ends `Facilities__._` — one underscore too many, so it shows a stray `_`.

## B5 — images in lessons (scope only)

Add `![caption](path)` support to the lesson renderer, an `academy-img/` folder, and offline caching of those files. About half a day of app work once the artwork exists; the artwork (hazard pictograms, process layouts, breakpoint curve) is the larger task. Image files add to the app's offline download size.

## Found in passing (outside the Academy)

In LIMS, "Out-of-spec" result chips and "urgent" priority chips used a style that had no colour defined, so they showed grey instead of red. Fixed in the same change: they now show red, in light and dark mode.

## Still waiting for Jaco

Part D items D1–D9, the 16 figures to confirm before go-live, the OPS-301 certificate question, and the B8 glossary.
