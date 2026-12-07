# Brief for the reviewing agent — Hadron Academy content review

## Context

Hadron Academy is the training section of the Hadron Group Customer App (app.hadrongrp.com), a water-treatment
company in South Africa. The audience is water and wastewater plant operators, lab/QC staff and process
technicians in South Africa and the wider African market, from new operators to advanced.

The files in this folder are a complete export of the Academy: every track, course, module outline, lesson body
and quiz question, exactly as the app currently has them. Start with [README.md](README.md) (counts, file list and
gaps already found automatically), then [00-course-catalogue.md](00-course-catalogue.md), then the track files.

## What to do

Review the content and produce recommendations in three groups.

### 1. Fixes (errors in what exists)

- **Technical accuracy:** wrong chemistry, formulas, units, dose ranges, limits or worked-example arithmetic.
  Check calculations yourself.
- **Standards:** South African standards are the default. Check figures quoted from SANS 241:2015, the DWS
  General/Special discharge limits, SANS 10241 and similar against what the standard actually says. Flag any figure
  you cannot confirm, and say whether it is wrong or only unverified.
- **Quizzes:** wrong or ambiguous correct answer, more than one defensible answer, explanation that contradicts the
  lesson, questions on material the lessons never teach.
- **Consistency:** a figure stated differently in two courses; module outline (the bullet "sections") promising
  topics the lesson body does not cover; durations wildly out of line with body length.
- **Safety:** anything that could lead an operator to an unsafe action (chlorine gas, acids, confined spaces, etc.).

### 2. Gaps and additions

- Missing topics an SA operator needs, per track. Say whether each is a new course or a deepening of an existing one.
- Courses without a quiz (listed in README.md) — propose which ones most need one.
- Prerequisite chain problems (missing, circular, or Advanced courses reachable without the Foundation they assume).
- Where an existing app tool (listed in the catalogue) could be linked but is not.

### 3. Quality and teaching

- Clarity for operators whose first language may not be English: jargon, sentence length, undefined acronyms.
- Practical value: enough worked examples, checklists and "what to do when" content versus theory.
- Duplication between courses that should be merged or cross-referenced.

## Constraints to respect in suggestions

- Course codes: 1xx Foundation, 2xx Intermediate, 3xx Advanced, per track prefix (POT, DIS, …).
- Lesson bodies can only use: `##` and `###` headings, paragraphs, `-` bullets, `1.` numbered lists, `**bold**`,
  `_italic_`, `` `code` ``. No tables, images or links. In these export files the body headings appear demoted
  (`#####`/`######`) so they nest under the module; that is an export artefact, not a content problem.
- Quiz questions: multiple choice, exactly one correct answer, with an explanation. The pass mark is 70%.

## Output format

Give one prioritised list. For each item:

- **Where:** course code / module id (e.g. `POT-201 / m3`), and quiz question number if relevant
- **Type:** Fix · Addition · Quality
- **Priority:** High (wrong or unsafe) · Medium · Low
- **Problem:** what is wrong or missing, quoting the current text briefly where useful
- **Recommendation:** the specific change, with replacement text or the corrected figure where you can
- **Source/confidence:** the standard or reference you rely on, or "unverified" if you are not sure

Finish with a short summary: the top 10 changes to make first, and the new courses you would add, in order.
