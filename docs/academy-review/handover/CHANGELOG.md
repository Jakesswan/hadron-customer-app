# Change log

Every content change in this package, grouped by the finding ID in the review. "Before" is the text in the export of 7 December 2026.

## H1

### OPS-301 / m2 — body

_Why:_ Removes the wrong statement that chloramines form preferentially above pH 8.

**Before**

```
### Chlorination of NOM
High NOM + free Cl produces chlorinous / swimming-pool taste. Especially at pH > 8 where chloramines form preferentially.
```

**After**

```
### Chlorinous taste (combined chlorine)
Free chlorine that reacts with ammonia or organic nitrogen forms combined chlorine (chloramines), which gives a chlorinous, swimming-pool taste and smell. Dichloramine and trichloramine cause most of it. They form when the chlorine dose is too low to pass breakpoint, not when it is too high.
```

### OPS-301 / m2 — body

_Why:_ "Lower chlorine dose" could cut disinfection below Ct. Breakpoint is the correct response.

**Before**

```
## Response — chloramination by-product

1. Lower chlorine dose
2. Verify pH at clear well (< 8 ideal)
3. Consider switch to ClO₂ or chloramine
4. Check NOM levels (consider enhanced coagulation)
```

**After**

```
## Response — chlorinous taste

1. Measure free and total chlorine at the works outlet and in the network. Combined chlorine is total minus free
2. If combined chlorine is high, check the raw water for ammonia and raise the chlorine dose to pass breakpoint
3. Never reduce the dose below the residual and Ct that disinfection needs
4. Verify pH at the clear well (7.0–8.0)
5. Check NOM levels (consider enhanced coagulation)
```

### OPS-301 / m2 — body

_Why:_ Unsafe advice corrected. US EPA cyanotoxin advisory template: do not boil.

**Before**

```
- If health risk possible (cyanotoxin), trigger BWN
```

**After**

```
- If cyanotoxins may be present in the final water, do **not** issue a boil-water notice. Boiling does not destroy cyanotoxins and can concentrate them. Issue a do-not-drink advisory, arrange an alternative supply, and inform the Department of Health and DWS
```

### OPS-301 / m1 — body (insert after "- Sustained turbidity > 1 NTU at finished water (Crypto risk")

_Why:_ Supports H1.

**After**

```
Boiling kills microbes. It does not remove chemicals or cyanotoxins, and it can concentrate them. For chemical contamination or a cyanotoxin detection, issue a do-not-drink advisory instead of a boil-water notice.
```

## H2

### DIS-202 / m4 — body

_Why:_ 5 mg/L N with 4 mg/L Cl₂ was a 0.8:1 ratio, against the module's own 4–5:1 target.

**Before**

```
Plant typically pre-doses ammonia (5 mg/L NH₃-N) and free Cl (4 mg/L) sequentially to the clear-well outlet. A short contact zone (~5 min) is enough to form monochloramine.
```

**After**

```
For a chlorine dose of 4 mg/L (as Cl₂), the plant doses 0.8 to 1.0 mg/L of ammonia (as N). That gives a Cl₂:N mass ratio of 4:1 to 5:1. The two are dosed one after the other at the clear-well outlet. A short contact zone (~5 min) is enough to form monochloramine.

SANS 241-1:2015 limits monochloramine to 3 mg/L, which reads as 4.1 mg/L as Cl₂ on a DPD total chlorine test, and ammonia to 1.5 mg/L as N. Excess ammonia also feeds nitrification in the network, so never overdose it.
```

## H3

### EFF-301 / m1 — module outline

**Before**

```
Ni / Cd / Pb minima
```

**After**

```
Ni / Cd / Pb minima
Cyanide: destroy it first, never acidify
```

### EFF-301 / m1 — body

**Before**

```
- **Cyanide (CN⁻)** — alkaline chlorination at pH > 10 oxidises CN⁻ → CNO⁻ → CO₂ + N₂
```

**After**

```
- **Cyanide (CN⁻)** — destroy it by two-stage alkaline chlorination before any other treatment (see the next section)
```

### EFF-301 / m1 — body (insert before "## Sludge implications")

_Why:_ Safety addition. Set-points agree with EFF-302 m3 (Nalco Ch.25).

**After**

```
## Cyanide — destroy it first

**Never let cyanide-bearing waste mix with acid.** Below about pH 9, cyanide turns into hydrogen cyanide gas, which can kill within minutes. Keep cyanide streams separate from acid and chromium streams, and destroy the cyanide before the waste goes anywhere else.

1. **Stage 1** — hold the pH at 10 or higher (about 11 is usual) and add hypochlorite to convert cyanide to cyanate. If the pH falls under 10, toxic cyanogen chloride gas forms
2. **Stage 2** — lower the pH to 8–8.5 and add more hypochlorite to convert the cyanate to carbon dioxide and nitrogen
3. Only then send the stream to metals precipitation

Control both stages with pH and ORP probes, and fit a hydrogen cyanide gas detector where cyanide solutions are handled.
```

### EFF-301 / m2 — module outline

**Before**

```
Stage 1 pH 4 (Cr reduction), Stage 2 pH 9.5
```

**After**

```
Stage 1 pH 2–3 (Cr reduction), Stage 2 pH 9–10
```

### EFF-301 / m2 — body (insert before "## Why two stages")

_Why:_ Safety addition.

**After**

```
**Warning: cyanide.** Never send cyanide-bearing waste to this neutraliser. Stage 1 runs at pH 2–3, and acid releases hydrogen cyanide gas from cyanide. Segregate cyanide streams and destroy the cyanide first (see m1).
```

### EFF-301 / m4 — body

**Before**

```
- **Source segregation** — chrome-bearing waste separate from cyanide / acidic; can't combine
```

**After**

```
- **Source segregation** — keep cyanide waste, chrome waste, and acid waste in separate streams. Cyanide must never meet acid
```

### EFF-302 / m3 — body (insert after "**Cyanide (CN⁻)** is used in plating processes for")

_Why:_ Safety addition.

**After**

```
**Safety:** never let cyanide-bearing waste mix with acid. Below about pH 9, cyanide turns into hydrogen cyanide gas, which can kill within minutes. In stage one, toxic cyanogen chloride gas forms if the pH falls under 10, so hold the pH before you add the oxidant.
```

## H4

### OPS-201 / m2 — body

_Why:_ Addition: the most likely chlorine-gas scenario on a works was missing.

**Before**

```
Critical: HTH + acid produce Cl₂ gas. Never mix.
```

**After**

```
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
```

### OPS-201 / m3 — body

**Before**

```
1. Confirm chemical identity from delivery docs (right product, right strength)
```

**After**

```
1. Confirm chemical identity from delivery docs (right product, right strength), and check that the fill point label matches. Offloading into the wrong tank can cause a violent reaction or a chlorine gas release
```

## H5

### DIS-201 / m5 — module outline

**Before**

```
SCBA, butyl gloves, splash goggles
```

**After**

```
PPE for each task: gloves, respirator, SCBA
```

### DIS-201 / m5 — module outline

**Before**

```
Cl₂ leak: ammonia rag → fan to safe area
```

**After**

```
Cl₂ leak: ammonia vapour test → scrubber or ventilation
```

### DIS-201 / m5 — module outline

**Before**

```
Chlorinator maintenance under positive lockout
```

**After**

```
Chlorinator maintenance under lock-out
```

### DIS-201 / m5 — body

**Before**

```
## The killer chemical

Cl₂ gas is among the most dangerous chemicals routinely used in municipal water. At 30 ppm in air, it's immediately incapacitating; at 1 000 ppm, fatal in minutes. Treat every cylinder, every line, every fitting as a live hand-grenade until proven safe.
```

**After**

```
## A gas that can kill

Cl₂ gas is among the most dangerous chemicals routinely used in municipal water. The level that is immediately dangerous to life or health is 10 ppm. At 30 ppm it causes coughing and chest pain within minutes, and at 1 000 ppm it is fatal after a few breaths. Treat every cylinder, line, and fitting as dangerous until you have proven it safe.
```

### DIS-201 / m5 — body

_Why:_ Exposure limits read from a web copy of RHCA 2021 Annexure 2 Table 2 — confirm against the Gazette (see confirm list).

**Before**

```
- **Eyeball + nose** — yellow-green vapour above 3 ppm; sweet bleach smell at 0.05 ppm. Don't rely on this; you may not smell it before it disables you.
- **Ammonia rag** — wave a rag soaked in household ammonia near a suspected leak; white smoke (NH₄Cl) confirms Cl₂.
- **Fixed gas detector** — every Cl₂ store should have one (NDIR or electrochemical). Alarm at 1 ppm, evacuation at 3 ppm.
```

**After**

```
- **Sight and smell** — you cannot see chlorine at dangerous concentrations; the yellow-green colour shows only in a very large release. Most people smell it well under 1 ppm, but the nose tires quickly. Do not rely on either.
- **Ammonia vapour** — hold a squeeze bottle of strong ammonia solution near the suspected leak and puff vapour at the joint; white fumes (NH₄Cl) confirm Cl₂. Never put liquid ammonia solution on the fitting — it corrodes it.
- **Fixed gas detector** — every Cl₂ store should have one (electrochemical sensor). Set the alarms from the occupational exposure limits in the Regulations for Hazardous Chemical Agents, 2021: 0.2 ppm over 8 hours and 0.8 ppm short-term. Set the first alarm no higher than the short-term limit, and treat every alarm as an instruction to leave the room.
```

### DIS-201 / m5 — body

**Before**

```
6. **Notify** — facility manager, emergency services, regulator (Section 24 NEMA notification within 24 h)
```

**After**

```
6. **Notify** — facility manager and emergency services at once. A release that harms, or may harm, people or the environment is an incident under NEMA section 30: report it to the authorities as soon as you know of it, and send a written report within 14 days. Report an injury or a major release to the Department of Employment and Labour inspector under section 24 of the OHS Act
```

### DIS-201 / m5 — body

_Why:_ Chlorine cannot be seen at dangerous concentrations.

**Before**

```
3. **Identify leak** — listen for hiss, look for vapour
```

**After**

```
3. **Identify leak** — listen for a hiss, look for frost on the fitting, and confirm with ammonia vapour
```

### DIS-201 / m5 — body (insert before "## Cylinder management")

_Why:_ The outline promised this section; the body had none.

**After**

```
## Chlorinator maintenance

Before you open any part of the chlorinator or the gas line:
1. Close the container valve and let the ejector run until the vacuum line is empty
2. Lock out and tag the container valve and the booster pump
3. Ammonia-test the joint before you loosen it
4. Wear the cylinder change-out PPE
5. Fit new gaskets, and ammonia-test again when you put the system back in service
```

### DIS-201 / m5 — body

_Why:_ The "annual hydrotest by SANS/DOL" claim could not be confirmed.

**Before**

```
- Annual hydrotest required by SANS / DOL
```

**After**

```
- Periodic pressure testing of cylinders and drums is the gas supplier's duty. Accept only containers that carry a current test stamp
```

### DIS-201 / m5 — body

**Before**

```
Chlorine Institute Pamphlet 1; OHS Act HCS regulations._
```

**After**

```
Chlorine Institute Pamphlet 1; Regulations for Hazardous Chemical Agents, 2021; NEMA section 30._
```

## H6

### OPS-201 / m2 — module outline

**Before**

```
Cl₂: SCBA + butyl
```

**After**

```
Cl₂: full-face respirator for routine work, SCBA for leaks
```

### OPS-201 / m2 — body

_Why:_ Aligned with DIS-203 m3 and m5 (Chlorine Handling Information Pack).

**Before**

```
For Cl₂ gas:
- SCBA (self-contained breathing apparatus) for any work near cylinders
- Butyl gloves + chemical suit
- Buddy system mandatory
```

**After**

```
For Cl₂ gas:
- Routine container change: PVC or rubber gloves and a full-face respirator with a chlorine canister (see DIS-203 m3)
- Leak response: self-contained breathing apparatus (SCBA) and a chlorine gas suit
- Buddy system mandatory
```

### DIS-201 / m5 — body

_Why:_ One PPE rule in DIS-201, DIS-203 and OPS-201 (Chlorine Handling Information Pack §§11–12).

**Before**

```
- **Routine inspection** — long sleeves, splash goggles, latex gloves
- **Cylinder change-out / valve work** — full SCBA + butyl gloves + chemical apron
- **Spill / leak response** — Level A suit + SCBA + spotter

A "B-pack" (butyl rubber suit + filter mask) is _not_ adequate for a confirmed leak — only escape, not entry.
```

**After**

```
- **Routine inspection** — long sleeves, splash goggles, PVC or rubber gloves
- **Cylinder change-out / valve work** — PVC or rubber gloves and a full-face respirator with a chlorine canister, as set out in DIS-203 m3. A second person stands by outside the store
- **Spill / leak response** — self-contained breathing apparatus (SCBA), a chlorine gas suit, and a standby person

A canister respirator is for routine work and for escape. It is _not_ adequate for entering a confirmed leak — use SCBA.
```

## H7

### POT-204 / m1 — body (insert after "It is not advisory. SANS 241 is referenced in the")

_Why:_ Temporary line until the course is re-based on the current edition (decision for Jaco).

**After**

```
_This course uses SANS 241:2015. A revised edition has been reported; check which edition your water services authority applies._
```

## H8

### DIS-202 / m1 — module outline

**Before**

```
By-products: chlorite (ClO₂⁻) ≤ 1 mg/L SANS
```

**After**

```
By-products: chlorite and chlorate (WHO provisional 0.7 mg/L each)
```

### DIS-202 / m1 — body

**Before**

```
SANS 241 cap = 1 mg/L (combined ClO₂ + ClO₂⁻ + ClO₃⁻ ≤ 1 mg/L sum is the operational target).
```

**After**

```
SANS 241-1:2015 does not list chlorite; the WHO provisional guideline of 0.7 mg/L applies (see DIS-302). Many plants also hold the sum of ClO₂, chlorite, and chlorate under 1 mg/L as an operational target.
```

### DIS-301 / m1 — module outline

**Before**

```
SANS 241 limit 100 µg/L (Total THMs)
```

**After**

```
SANS 241 limits for the four THMs, and the ratio rule
```

### DIS-301 / m1 — body

_Why:_ Verified against SANS 241-1:2015 Table 2.

**Before**

```
Sum = Total THMs (TTHM). SANS 241 limit: 100 µg/L. Formed when free Cl reacts with NOM.
```

**After**

```
Sum = Total THMs (TTHM). SANS 241-1:2015 has no TTHM limit. It sets four limits: chloroform 300 µg/L, bromoform 100 µg/L, dibromochloromethane 100 µg/L, and bromodichloromethane 60 µg/L. The sum of each result divided by its limit must not exceed 1. Formed when free Cl reacts with NOM.
```

### DIS-301 / m1 — body

**Before**

```
Sum = HAA5. WHO guideline 60 µg/L; SANS does not yet regulate HAA but it's coming.
```

**After**

```
Sum = HAA5. The USEPA limit is 60 µg/L. SANS 241-1:2015 sets no HAA limit.
```

### DIS-301 / m1 — body

**Before**

```
Chlorite (ClO₂⁻), chlorate (ClO₃⁻). SANS 241: combined ≤ 1.0 mg/L.
```

**After**

```
Chlorite (ClO₂⁻), chlorate (ClO₃⁻). SANS 241-1:2015 does not list them; the WHO provisional guideline of 0.7 mg/L for each applies. DIS-302 covers their control in detail.
```

### DIS-301 / m1 — body

**Before**

```
SANS adopted the 100 µg/L limit reflecting this.
```

**After**

```
The SANS 241 limits for the individual THMs reflect the same concern.
```

### DIS-301 / m1 — body

**Before**

```
SANS 241:2015 Annex C;
```

**After**

```
SANS 241-1:2015 Table 2 and clause 4.3.6;
```

### DIS-301 / m2 — body

**Before**

```
Take TTHM samples there quarterly. The Locational Running Annual Average (LRAA) is the regulatory metric — average of four quarterly results.
```

**After**

```
Take THM samples there at the frequency in your SANS 241 monitoring programme. A running annual average at each location (the USEPA's LRAA) shows the trend, but SANS 241 compliance is judged on each result against the limits in m1.
```

### DIS-301 / m3 — body

_Why:_ USEPA Stage 1 D/DBP rule table: 25 % and 35 % apply to alkalinity of 60–120 mg/L.

**Before**

```
For raw TOC 2–4 mg/L, low-alkalinity, target 25 % TOC removal. For TOC 4–8 + low alkalinity, 35 %.
```

**After**

```
For raw TOC 2–4 mg/L and alkalinity under 60 mg/L, the USEPA target is 35 % TOC removal. For TOC 4–8 mg/L at the same alkalinity, it is 45 %.
```

### DIS-301 / m4 — module outline

**Before**

```
Quarterly THM at distribution extremes
```

**After**

```
THM sampling at distribution extremes
```

### DIS-301 / m4 — module outline

**Before**

```
Locational running annual average (LRAA)
```

**After**

```
The ratio rule and the running annual average
```

### DIS-301 / m4 — body

**Before**

```
SANS 241-2 requires distribution-system sampling for TTHM at locations representative of maximum residence time:
```

**After**

```
Sample THMs in the distribution system where the residence time is longest. Good locations are:
```

### DIS-301 / m4 — body

_Why:_ Consistent with POT-302 m3.

**Before**

```
Population served sets sampling frequency:
- < 10 000 — quarterly TTHM at one rep point
- 10 000–100 000 — quarterly at four points
- > 100 000 — monthly at multiple points + quarterly LRAA
```

**After**

```
THMs are chronic-health determinands. Where your risk assessment includes them, SANS 241-2 risk-defined monitoring is monthly at the raw water, the final water, and critical distribution points (see POT-302).

The population-based quarterly tables that are often quoted are USEPA rules, not SANS 241.
```

### DIS-301 / m4 — body

**Before**

```
## LRAA calculation

LRAA = mean(Q1, Q2, Q3, Q4 results at that location) updated each quarter. Compliance is per location, not network-wide. A location running 95 µg/L LRAA is compliant; one running 105 µg/L is not, even if the network mean is below 100.
```

**After**

```
## Checking a result against SANS 241

Divide each THM result by its limit and add the four ratios. Example: chloroform 120 µg/L, bromodichloromethane 30 µg/L, dibromochloromethane 20 µg/L, and bromoform 5 µg/L.

  120/300 + 30/60 + 20/100 + 5/100 = 0.40 + 0.50 + 0.20 + 0.05 = 1.15

Each compound is under its own limit, but the sum of the ratios is over 1, so the sample fails.

Track a running annual average at each location as well (the USEPA's LRAA). It shows the trend, and it keeps the focus on each location, not on the network average.
```

### DIS-301 / m4 — body

**Before**

```
_Source: SANS 241-2:2015 § 7; APHA 6232; USEPA Stage 2 D/DBP Rule._
```

**After**

```
_Source: SANS 241-1:2015 Table 2; SANS 241-2:2015; APHA 6232; USEPA Stage 2 D/DBP Rule (LRAA)._
```

## H9

### OPS-101 / m3 — body

**Before**

```
**Trigger:** SANS 241 acute-health exceedance (E. coli, NO₃, microcystin), boil-water notice scenario, chemical spill, unsafe water leaving plant.
```

**After**

```
**Trigger:** SANS 241 acute-health exceedance (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, boil-water notice scenario, chemical spill, unsafe water leaving plant.
```

### OPS-101 / m3 — body

_Why:_ The 1-hour and 24-hour periods had no source and conflicted with CHEM-202 m4.

**Before**

```
**Action:** Immediate. DWS regional office + provincial DoH within 1 hour. Boil-water notice within 24 hours.
```

**After**

```
**Action:** Immediate. Tell the plant manager at once. The water services institution then notifies DWS and the Department of Health, and issues any public notice, within the times set in its incident management protocol. Know those times for your plant.
```

### OPS-101 / m3 — body

_Why:_ Cyanide limit is 200 µg/L in SANS 241-1:2015 Table 2; microcystin is chronic health.

**Before**

```
Acute-risk parameters demand zero-tolerance:
- E. coli > 0 cfu/100 mL
- NO₃ > 11 mg/L (as N)
- NO₂ > 0.9 mg/L
- Cyanide > 0.07 mg/L
- Microcystin > 1 µg/L
```

**After**

```
Acute-health determinands in SANS 241-1:2015 demand zero tolerance:
- E. coli detected in 100 mL
- Nitrate > 11 mg/L (as N)
- Nitrite > 0.9 mg/L (as N)
- Cyanide > 200 µg/L

Microcystin (limit 1 µg/L) is listed under chronic health, but treat any detection in final water as urgent: escalate at once and do not advise boiling (see OPS-301 m2).
```

### OPS-101 / m3 — body

**Before**

```
_Source: SANS 241:2015 § 4 (action thresholds); DWS Drinking Water Management Ch 8._
```

**After**

```
_Source: SANS 241-1:2015 Tables 1 and 2; DWS Drinking Water Management Ch 8._
```

### POT-101 / m4 — body

**Before**

```
exceedance of SANS 241 acute-risk parameter (E. coli, NO₃, microcystin) or water unfit for consumption; immediate notification and consideration of a boil-water notice
```

**After**

```
exceedance of a SANS 241 acute-health limit (E. coli, nitrate, nitrite, cyanide), a cyanotoxin detection, or water unfit for consumption; immediate notification and consideration of a public notice (a boil-water notice for microbial risk; a do-not-drink advisory for chemicals and cyanotoxins)
```

### CHEM-202 / m4 — body

_Why:_ Aligned with OPS-101 m3.

**Before**

```
- Regulator: SANS 241 acute-health exceedances within 24 h
```

**After**

```
- Regulator: SANS 241 acute-health exceedances, within the time set in your incident management protocol
```

### CHEM-202 / m4 — body

**Before**

```
- Public-health authority: same as regulator for E. coli or microcystin
```

**After**

```
- Public-health authority: same as regulator for E. coli, or for a cyanotoxin detection
```

## H10

### SEW-101 / m2 — body

**Before**

```
(general standard COD ≤ 75, special standard ≤ 25)
```

**After**

```
(general limit COD ≤ 75 mg/L, special limit ≤ 30 mg/L)
```

### SEW-101 / m2 — body

**Before**

```
- UV or chlorine disinfection (E. coli)
```

**After**

```
- UV or chlorine disinfection (faecal coliforms)
```

### SEW-101 / m3 — body

_Why:_ Verified against GN 665 Table 2.1.

**Before**

```
### General Authorisation (2013, 2024 update)
"GA" applies to any works that meets the standard limits, no individual permit needed. Limits include:

| Parameter | GA limit | Special standard |
|---|---|---|
| pH | 5.5–9.5 | 5.5–9.5 |
| COD | 75 mg/L | 30 mg/L |
| Suspended solids | 25 mg/L | 10 mg/L |
| NH₃ (free + saline) | 6 mg/L | 1 mg/L |
| Total P (as P) | 10 mg/L | 1 mg/L |
| Faecal coliforms | 1 000 cfu/100 mL | 0 cfu/100 mL |
| E. coli | 1 000 cfu/100 mL | nil |

A works that fails any GA limit must apply for a Water Use Licence (WUL) with site-specific limits.
```

**After**

```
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
```

### SEW-101 / m3 — body

_Why:_ Named catchments removed: could not be confirmed against the notice.

**Before**

```
### Special standard
For sensitive catchments — Hartbeespoort, Vaal Barrage upstream, Mhlatuze. Tighter limits, plus extra parameters (bacterial, dissolved oxygen, residual chlorine).
```

**After**

```
### Special limits
These apply to discharges into the sensitive water resources that the notice lists. Every limit is tighter, including zero faecal coliforms and zero free chlorine.
```

### SEW-202 / m4 — body

**Before**

```
GA limit: 6 mg/L. Special standard: 1 mg/L. Achievable targets:
```

**After**

```
General limit: 6 mg/L (as N). Special limit: 2 mg/L. Achievable targets:
```

### SEW-202 / m4 — body

_Why:_ GN 665 Table 2.1.

**Before**

```
GA does not regulate NO₃ directly, but Special standards may set 10–20 mg/L.
```

**After**

```
The General Authorisation limits nitrate plus nitrite to 15 mg/L (as N); the special limit is 1.5 mg/L.
```

### SEW-202 / m4 — body

**Before**

```
## Total P effluent target

GA: 10 mg/L. Special standard: 1 mg/L. Achievable:
```

**After**

```
## Phosphate effluent target

General limit: 10 mg/L ortho-phosphate (as P). Special limit: 1 mg/L (median) and 2.5 mg/L (maximum). Achievable:
```

### EFF-101 / m2 — body

**Before**

```
- E. coli ≤ 1 000 cfu/100 mL
```

**After**

```
- Faecal coliforms ≤ 1 000 per 100 mL
```

### EFF-101 / m3 — body

**Before**

```
6. Discharge to sewer (within 5 000 limit, well below 75 GA limit)
```

**After**

```
6. Discharge to sewer (120 mg/L is far inside the 5 000 mg/L sewer limit; it would not meet the 75 mg/L limit for discharge to a river)
```

## H11

### SEW-301 / m1 — module outline

**Before**

```
Process control
Effluent quality
Capacity
Compliance management
```

**After**

```
The five key performance areas
Score bands
Works classes and process controller classes
Recovery roadmap
```

### SEW-301 / m1 — body (whole module rewritten)

_Why:_ Whole module rewritten. KPA names, score bands and 2022 figures checked against the Green Drop 2022 report; KPA sub-criteria are summarised — confirm against the current audit requirements.

**After:** whole module body replaced — see `fixed-content.json`.

## H12

### EFF-301 / m4 — module outline

**Before**

```
HW01 hazardous waste classification
```

**After**

```
Hazardous waste classification (GN R634, R635, R636)
```

### EFF-301 / m4 — body

_Why:_ HW01/HW02 and "NEMWA Schedule 1" are not South African terms. Checked against GN R634 and R636; R634 was amended in November 2024, so confirm the current classification wording.

**Before**

```
Metal hydroxide sludge from chemical precipitation is a **hazardous waste** under SA waste classification (NEMWA). Type HW01 if total metal concentration is "significant" (typically > 1 % combined metals). Disposal requires:

- Manifest tracking (NEMWA Schedule 1 procedures)
- Disposal at a class A or B hazardous landfill (limited number nationally)
- Cost typically R 5 000–15 000 per ton dewatered cake
```

**After**

```
Metal hydroxide sludge from chemical precipitation is normally a **hazardous waste**. Three sets of rules under the National Environmental Management: Waste Act (NEMWA) apply:

- **Waste Classification and Management Regulations** (GN R634 of 2013, as amended) — the generator must classify the waste within 180 days and keep a safety data sheet for it
- **Norms and Standards for Assessment of Waste for Landfill Disposal** (GN R635 of 2013) — laboratory tests of total and leachable concentrations place the waste in Type 0 to Type 4. Type 0 waste may not go to landfill until it has been treated
- **Norms and Standards for Disposal of Waste to Landfill** (GN R636 of 2013) — the type decides the landfill: Type 1 goes to a Class A landfill, Type 2 to Class B, Type 3 to Class C, and Type 4 to Class D

Disposal also requires:

- A waste manifest for each load, and a licensed transporter
- A licensed landfill of the right class (few Class A sites exist nationally)
- A realistic budget: hazardous disposal is a large cost, so get current quotes for dewatered cake
```

### EFF-301 / m4 — body

**Before**

```
- Leaching tests (TCLP) fall below thresholds
- Waste reclassifies from HW01 to HW02 (lower-class)
- Disposal cost roughly halved
```

**After**

```
- Leachable concentrations in the GN R635 assessment fall
- The waste can move to a lower-risk type (for example from Type 1 to Type 2 or 3), which allows a lower class of landfill
- Disposal cost falls
```

### EFF-301 / m4 — body

**Before**

```
S/S adds 50–100 % mass + costs R 1 000–3 000/t but dramatically reduces disposal cost.
```

**After**

```
S/S adds 50–100 % to the mass and has its own cost, so compare the total cost of both routes before you choose.
```

### EFF-301 / m4 — body

**Before**

```
_Source: NEMWA classification; HASA and CMP local case-studies; Eskom mining-effluent papers._
```

**After**

```
_Source: NEMWA — GN R634, R635 and R636 of 23 August 2013; HASA and CMP local case-studies; Eskom mining-effluent papers._
```

## H13

### SEW-302 / m3 — body

_Why:_ 4 H⁺ per 2 N = 200 mg CaCO₃ per 28 mg N = 7.14. The 3.6 figure is the net value WITH denitrification.

**Before**

```
**In theory, 1 mg of nitrogen can consume 3,6 mg of alkalinity as CaCO₃, if it is not denitrified.**
```

**After**

```
**From Eq. 23.15, nitrifying 1 mg of ammonia nitrogen consumes 7.14 mg of alkalinity as CaCO₃. Denitrifying 1 mg of nitrate nitrogen returns 3.57 mg, so the net loss with full denitrification is about 3.6 mg.**
```

### SEW-302 / m3 — body

**Before**

```
references differ on the alkalinity demand of nitrification, and the value above is as stated in the source for this course.
```

**After**

```
the source for this course gives 3.6 mg, which is the net figure when the nitrate is denitrified.
```

### SEW-302 / m5 — body

**Before**

```
**Step 2 — alkalinity consumed if nitrogen is NOT denitrified.**
```

**After**

```
**Step 2 — alkalinity consumed if the nitrate is NOT denitrified.**
```

### SEW-302 / m5 — body

**Before**

```
`45 mg/L N × 3,6 mg CaCO3 per mg N = 162 mg/L as CaCO3`
```

**After**

```
`45 mg/L N × 7.14 mg CaCO3 per mg N = 321 mg/L as CaCO3`
The demand is more than the 200 mg/L available. Without denitrification the plant must add at least `321 − 200 = 121 mg/L` of alkalinity, plus a residual of about 50 mg/L, or nitrification stalls as the pH falls.
```

### SEW-302 / m5 — body

**Before**

```
**Step 3 — alkalinity remaining.**
```

**After**

```
**Step 3 — alkalinity remaining with full denitrification.**
```

### SEW-302 / m5 — body

**Before**

```
`200 − 162 = 38 mg/L as CaCO3`
```

**After**

```
`45 mg/L N × 3.57 mg CaCO3 per mg N = 161 mg/L returned`
`200 − 321 + 161 = 40 mg/L as CaCO3`
```

### SEW-302 / m5 — body

**Before**

```
Only **38 mg/L** of alkalinity survives — a thin buffer, and the aeration basin pH will be under real pressure, drifting toward the bottom of the 5–9 operating range and out of the 6,5–7,5 optimum. The plant would need caustic or lime.
```

**After**

```
With denitrification, about **40 mg/L** of alkalinity survives — a thin buffer, so the aeration basin pH is still under pressure and the plant should keep lime or caustic available. Without denitrification the plant cannot nitrify fully unless it buys the whole 121 mg/L shortfall as alkali.
```

## H14

### BOIL-301 / m1 — body

**Before**

```
- Drain to ½ level, then refill with treated water + scavenger
```

**After**

```
- Fill the boiler completely with treated, deaerated water plus scavenger, so that no air space is left
```

### BOIL-301 / m1 — body

_Why:_ ASME PTC 39 covers steam traps, not lay-up.

**Before**

```
_Source: Nalco Water Handbook Ch 12; ASME PTC 39 — Steam Generator Layup._
```

**After**

```
_Source: Nalco Water Handbook Ch 12._
```

### BOIL-301 / m2 — body

_Why:_ The figures match the g/ft² scale used on deposit charts; as g/m² they were about 11 times too low. CONFIRM against the Nalco chapter (see confirm list).

**Before**

```
- Deposit weight density (DWD) > 30 g/m² (HP) or > 60 g/m² (LP) → clean before tube failure
```

**After**

```
- Deposit weight density (DWD) > 30 g/ft² (HP) or > 60 g/ft² (LP), which is about 320 and 650 g/m² → clean before tube failure
```

### BOIL-301 / m2 — body

_Why:_ NACE RP0590 covers deaerator cracking, not boiler cleaning.

**Before**

```
_Source: Nalco Water Handbook Ch 12; NACE / ASME RP-0590 — Boiler Cleaning._
```

**After**

```
_Source: Nalco Water Handbook Ch 12._
```

### BOIL-301 / m3 — module outline

**Before**

```
DWD g/m² and cleaning trigger
```

**After**

```
DWD (g/ft² and g/m²) and cleaning trigger
```

### BOIL-301 / m3 — body

_Why:_ See the note on the m2 change. CONFIRM against the Nalco chapter.

**Before**

```
- < 15 g/m² — clean
- 15–30 g/m² — light deposits
- 30–60 g/m² — moderate, schedule cleaning
- > 60 g/m² — heavy, immediate cleaning + tube damage check
```

**After**

```
- < 15 g/ft² (about 160 g/m²) — clean
- 15–30 g/ft² (160–320 g/m²) — light deposits
- 30–60 g/ft² (320–650 g/m²) — moderate, schedule cleaning
- > 60 g/ft² (650 g/m²) — heavy, immediate cleaning + tube damage check

Deposit charts usually use g/ft² (1 g/ft² = 10.8 g/m²). These bands suit low and medium pressure; high-pressure boilers need cleaning at lower deposit weights, so use the boiler maker's chart.
```

### BOIL-301 / m3 — body

**Before**

```
- Often associated with prior caustic gouging
```

**After**

```
- Usually follows low-pH conditions under heavy deposits, for example after a condenser leak or acid-cleaning residue. Caustic gouging is the high-pH form of under-deposit attack
```

## H15

### BOIL-101 / m1 — body

_Why:_ The old figure contradicted the m2 table.

**Before**

```
Silica limits drop with pressure: ≤ 20 mg/L at 20 bar, ≤ 0.5 mg/L at 100 bar.
```

**After**

```
Boiler-water silica limits drop with pressure: 150 mg/L below 20 bar, 20 mg/L at about 60 bar, and 2 mg/L or less above 70 bar (see m2).
```

### BOIL-101 / m1 — body

**Before**

```
In a 100 t/h boiler operating 24 × 365 = 800 000 t/y water evaporated. If feedwater carries even 5 mg/L hardness:

  800 000 × 5 = 4 000 kg hardness deposited per year

That's 4 t of scale per boiler.
```

**After**

```
A 100 t/h boiler that runs all year evaporates 100 × 24 × 365 = 876 000 t of water. If feedwater carries even 5 mg/L hardness:

  876 000 t × 5 g/t = 4 380 kg of hardness entering per year

That's more than 4 t of potential scale per boiler.
```

### BOIL-101 / m2 — body

**Before**

```
Forgiving regime — 90 % of industrial process boilers.
```

**After**

```
Forgiving regime — most industrial process boilers.
```

### BOIL-101 / m2 — body

**Before**

```
| TDS | ≤ 2 500 |
```

**After**

```
| TDS | ≤ 3 000 (20–31 bar); ≤ 2 500 (31–41 bar) |
```

### BOIL-101 / m2 — body

**Before**

```
| Silica | ≤ 90 |
```

**After**

```
| Silica | ≤ 90 (20–31 bar); ≤ 40 (31–41 bar) |
```

### BOIL-101 / m2 — body

_Why:_ ABMA maximum TDS and alkalinity, and ASME silica limits, checked against published copies of the tables. The old ">40 bar" row was far too tight for 40–70 bar.

**Before**

```
| Parameter | Limit |
|---|---|
| Total alkalinity | < 50 |
| TDS | ≤ 250 |
| Silica | ≤ 0.5 |
| Iron | ≤ 0.02 |
| Hardness | < 0.05 |

Polished water (mixed-bed demin), all-volatile chemistry, oxygen scavenger ppb dose.
```

**After**

```
Limits keep tightening as pressure rises:

| Drum pressure | TDS | Total alkalinity | Silica |
|---|---|---|---|
| 41–52 bar | ≤ 2 000 | ≤ 400 | ≤ 30 |
| 52–62 bar | ≤ 1 500 | ≤ 300 | ≤ 20 |
| 62–69 bar | ≤ 1 250 | ≤ 250 | ≤ 8 |

Above 69 bar the limits fall sharply (silica to 2 mg/L or less, with very low dissolved solids), and they depend on the steam purity that the turbine needs. Follow the boiler maker's limits.

Feedwater iron and hardness must be near zero at these pressures (iron ≤ 0.02 mg/L, hardness < 0.05 mg/L). That means demineralised make-up, and volatile or low-solids chemistry at the top of the range.
```

## H16

### OPS-301 / m3 — body

_Why:_ Idiom and unsourced comparison removed.

**Before**

```
Cape Town's "Day Zero" 2017–18 communication was textbook: daily updates, clear water-saving measures, transparency about dam levels. By contrast, several SA towns have lost public trust through silence during plant failures.
```

**After**

```
Cape Town's "Day Zero" campaign in 2017–18 used daily updates, clear water-saving measures, and open reporting of dam levels. Silence during a plant failure has the opposite effect: it costs public trust.
```

### DIS-202 / m4 — module summary

**Before**

```
Why huge cities (Sydney, Pretoria) chloraminate — and the nitrification risk that comes with it.
```

**After**

```
Why utilities with long networks chloraminate — and the nitrification risk that comes with it.
```

### DIS-202 / m4 — body

**Before**

```
In Pretoria's 14 000 km network, chloramine maintains 0.5 mg/L at the far end where free Cl would be < 0.1.
```

**After**

```
In a network with travel times of several days, chloramine can still hold a residual at the far end, where free chlorine would have decayed away.
```

### DIS-202 / m4 — body

**Before**

```
Some utilities (Cape Town, Johannesburg) run free Cl in winter, chloramine in summer (when warmer water + algal NOM elevates THM risk).
```

**After**

```
Some utilities run free chlorine in winter and chloramine in summer, when warmer water and algal NOM raise the THM risk.
```

### POT-202 / m2 — body

_Why:_ Unsourced market claim softened.

**Before**

```
The Leopold underdrain is the de-facto SA standard.
```

**After**

```
The Leopold-type block underdrain is widely used in South Africa.
```

### SEW-101 / m3 — body

**Before**

```
much more lenient, since the works will treat it. Typical Joburg / CoT sewer permit:
```

**After**

```
much more lenient, since the works will treat it. A typical municipal trade-effluent by-law sets limits such as these; check your own municipality's by-law:
```

### COOL-301 / m3 — body

_Why:_ The named example could not be confirmed and has been removed.

**Before**

```
Rand Water's Roodeplaat Plant operates a hybrid: cooling-tower blowdown polishes through softening + RO, providing make-up to a second tower at half the cost of fresh water. CapEx paid back in 3 years; ongoing OpEx ~ 60 % of fresh-water alternative.
```

**After**

```
A typical hybrid scheme polishes cooling-tower blowdown through softening and RO, and returns the permeate as make-up to a second tower. Whether it pays depends on the water tariff, the effluent charge, and the blowdown quality, so run the numbers for your own site.
```

### CHEM-202 / m3 — body

_Why:_ The named South African outbreaks could not be confirmed and have been removed.

**Before**

```
Legionella outbreaks in SA have been associated with cooling towers in malls (Sandton 2011), hospitals (KZN 2018), and a tabakery in Cape Town. Each became a major public-health investigation; the affected cooling tower was decommissioned or rebuilt.
```

**After**

```
Outbreaks worldwide have been traced to cooling towers, hospital hot-water systems, and spa pools. Each becomes a major public-health investigation, and the system involved is shut down, disinfected, and often rebuilt. POT-303 covers Legionella control in depth.
```

## M1

### POT-101 / m3 — body

**Before**

```
a chlorinator can't develop a residual in a turbidity > 1 NTU because chlorine demand never satisfies.
```

**After**

```
and chlorine disinfection is unreliable above about 1 NTU, because particles shield organisms and keep consuming chlorine.
```

### POT-101 / m5 — quiz Q5 question

**Before**

```
Why can a chlorinator not develop a free residual at high turbidity?
```

**After**

```
Why is chlorine disinfection unreliable at high turbidity?
```

### POT-101 / m5 — quiz Q5 option A

**Before**

```
Particles exert continuous chlorine demand that is never satisfied
```

**After**

```
Particles shield organisms and keep consuming chlorine
```

### POT-101 / m5 — quiz Q5 explanation

**Before**

```
Suspended particles keep consuming chlorine and shield pathogens, so a stable free residual only forms once turbidity is about 1 NTU or less.
```

**After**

```
Suspended particles shield pathogens and keep consuming chlorine, so disinfection is only reliable once turbidity is about 1 NTU or less.
```

## M2

### POT-101 / m3 — body

_Why:_ Aligned with DIS-101 m2 (USEPA baffling factors).

**Before**

```
Baffled clear wells get a t10/T ratio of 0.7+; unbaffled ones drop to 0.3
```

**After**

```
Well-baffled clear wells get a t10/T ratio of about 0.7; unbaffled ones drop to about 0.1
```

## M3

### POT-101 / m4 — module summary

_Why:_ The 80 % figure had no source.

**Before**

```
A short, repeatable routine that catches 80 % of plant problems before the public ever sees them.
```

**After**

```
A short, repeatable routine that catches most plant problems before the public ever sees them.
```

### POT-101 / m5 — quiz Q8 question

**Before**

```
Which routine catches roughly 80% of plant problems before the public is affected?
```

**After**

```
Which routine catches most plant problems before the public is affected?
```

## M4

### POT-201 / m2 — body

_Why:_ Standard sludge-production factors; from memory — confirm (see confirm list).

**Before**

```
about 1.4 kg dry solids per kg coagulant added.
```

**After**

```
about 0.44 kg of dry solids per kg of alum, or about 2.9 kg per kg of iron dosed, on top of the suspended solids removed from the raw water.
```

## M5

### POT-201 / m4 — body

_Why:_ 700 × 30 = 21 000.

**Before**

```
| Rapid mix | 700–1000 s⁻¹ | 30–60 s | 30 000 – 60 000 |
```

**After**

```
| Rapid mix | 700–1000 s⁻¹ | 30–60 s | 21 000 – 60 000 |
```

## M6

### POT-201 / m5 — body

**Before**

```
it floats them on millimetre-scale microbubbles
```

**After**

```
it floats them on microbubbles of 10 to 100 µm
```

### POT-201 / m5 — body

**Before**

```
(saturator, recycle pump, fine bubble diffusers)
```

**After**

```
(saturator, recycle pump, release nozzles)
```

## M7

### POT-201 / m6 — body

**Before**

```
- Target dose (from jar test): 35 mg/L of polyaluminium chloride
```

**After**

```
- Target dose (from jar test): 35 mg/L of polyaluminium chloride, as active
```

### POT-201 / m6 — body

_Why:_ The calculation uses mass per mass, so the basis is w/w.

**Before**

```
- Product strength (active PACL₃): 18 % w/v
```

**After**

```
- Product strength (active): 18 % w/w
```

### POT-201 / m6 — body

**Before**

```
Monthly = 17.5 × 30 = 525 kg/d (active).
```

**After**

```
Monthly = 17.5 × 30 = 525 kg/month (active).
```

### POT-201 / m6 — body

**Before**

```
The 18 % strength means 18 g of active per 100 g of product, so:
```

**After**

```
The 18 % w/w strength means 18 g of active per 100 g of product, so:
```

### EQ-101 / m4 — body

_Why:_ Same basis as POT-201 m6.

**Before**

```
- Product: PAC 18 % active, density 1.2 kg/L
```

**After**

```
- Product: PAC 18 % w/w active, density 1.2 kg/L
```

## M8

### POT-202 / m1 — body

_Why:_ SANS 241 sets no log-removal requirement.

**Before**

```
where SANS 241 demands ≥ 3-log removal.
```

**After**

```
which SANS 241 requires to be not detected in 10 L. Design guidance such as the USEPA rules credits well-run filtration with 2 to 3 logs of removal.
```

## M9

### POT-202 / m3 — body

**Before**

```
Plants that care about _Cryptosporidium_ (Stage 2 D/DBP rule territory) run **filter-to-waste**
```

**After**

```
Plants that must control _Cryptosporidium_ run **filter-to-waste**
```

### POT-202 / m3 — body

_Why:_ SANS 241-1:2015 has two turbidity limits. The revised edition reportedly sets a single 1 NTU limit (see H7).

**Before**

```
USEPA Surface Water Treatment Rule says combined-filter-effluent turbidity must be ≤ 0.3 NTU in 95 % of monthly readings. Stage 2 D/DBP tightens individual filters to ≤ 0.15 NTU at end of ripening. SANS 241:2015 sets a single 1.0 NTU limit but expects operational targets well below — most South African utilities run a 0.3 NTU rolling target.
```

**After**

```
The USEPA surface water treatment rules require combined-filter-effluent turbidity of ≤ 0.3 NTU in 95 % of monthly readings, and the Long Term 2 rule gives extra _Cryptosporidium_ credit for ≤ 0.15 NTU. SANS 241-1:2015 sets an operational limit of 1 NTU and an aesthetic limit of 5 NTU, but good practice is well below both — many utilities run a 0.3 NTU target.
```

### POT-202 / m3 — body

**Before**

```
USEPA SWTR / Stage 2 D/DBP Rule._
```

**After**

```
USEPA surface water treatment rules (IESWTR, LT2ESWTR); SANS 241-1:2015._
```

## M10

### POT-202 / m2 — body

_Why:_ 0.2–0.5 m/min (12–30 m/h) contradicted the wash rate used elsewhere in the course.

**Before**

```
Rise rate (linear velocity over the trough) is typically 0.2–0.5 m/min — too low and solids settle back; too high and media migrates over the lip.
```

**After**

```
The backwash rise rate is typically 0.6–0.9 m/min (36–55 m/h) — too low and solids settle back; too high and media washes over the lip.
```

### POT-202 / m5 — body

_Why:_ 35 m/h of water with air would fluidise the bed and lose media. General practice — confirm against the underdrain supplier manual.

**Before**

```
2. Air + water 45 + 35 m/h × 3 min — sub-fluidised wash
```

**After**

```
2. Air + water (air about 55 m/h, water 10–15 m/h) × 3 min — sub-fluidised wash
```

### EQ-201 / m3 — body

**Before**

```
Rise rate over the lip = 0.2–0.4 m/min. Below = solids fall back; above = media carry-over.
```

**After**

```
The backwash rise rate is 0.8–0.9 m/min at the wash rate given here (50–55 m/h). Too low and solids fall back; too high and media carries over.
```

## M12

### POT-303 / m1 — body

**Before**

```
The **CDC** states that between
```

**After**

```
The **CDC** has estimated that between
```

### POT-303 / m2 — body

**Before**

```
water sitting in that band is neither growing bacteria nor killing them, and it is exactly where badly-set water heaters live.
```

**After**

```
water sitting in that band does not grow the bacteria, but it kills them only slowly (hours at 50 °C, minutes at 60 °C), and it is exactly where badly-set water heaters sit.
```

### POT-303 / m5 — body (insert after "For potable systems, the programme should")

_Why:_ South African reference added, as in COOL-201 and CHEM-202.

**After**

```
In South Africa, use **SANS 893-1** (risk management) and **SANS 893-2** (control of *Legionella* in water systems) as the local reference for the risk assessment and the control scheme.
```

### POT-303 / m5 — body

**Before**

```
review of control measures, records._
```

**After**

```
review of control measures, records; SANS 893-1 and SANS 893-2._
```

## M13

### DIS-101 / m1 — body

**Before**

```
USEPA, WHO and SANS treatment goals are expressed as _log reductions_:
```

**After**

```
USEPA and WHO treatment goals are expressed as _log reductions_ (SANS 241 sets no log targets; it requires that the organisms are not detected):
```

### DIS-101 / m1 — body

_Why:_ E. coli is far less resistant to chlorine than Cryptosporidium, Giardia and many viruses.

**Before**

```
Indicator organisms (E. coli, total coliforms, somatic coliphages) are easy to detect, found at higher numbers than the pathogens, and behave _at least as resistantly_ to treatment as the worst-case pathogen they represent. Find them in finished water and you have a problem.
```

**After**

```
Indicator organisms (E. coli, total coliforms, somatic coliphages) are easy to detect and are found at higher numbers than the pathogens. E. coli shows faecal contamination. Its absence does not prove that resistant pathogens such as _Cryptosporidium_ are absent, because chlorine kills E. coli far more easily. Find indicators in finished water and you have a problem.
```

## M14

### DIS-101 / m2 — body

_Why:_ USEPA SWTR Ct tables at 10 °C. Free chlorine values confirmed against a published copy of the tables.

**Before**

```
| Free chlorine | 174 | 250 |
| Monochloramine | 1 850 | 1 900 |
| ClO₂ | 23 | 26 |
```

**After**

```
| Free chlorine (1 mg/L residual) | 112 | 162 |
| Monochloramine | 1 850 | 1 850 |
| ClO₂ | 23 | 23 |
```

### DIS-101 / m2 — body

**Before**

```
Notice how ClO₂ is ~8× more effective than free chlorine; ozone is 100× better still. But the Ct for chloramine is 10× worse than free Cl — that's why chloramine isn't a primary disinfectant.
```

**After**

```
Notice how ClO₂ needs about one-fifth of the Ct of free chlorine at pH 7, and ozone about one-eightieth. The Ct for chloramine is more than 10× higher than for free chlorine — that's why chloramine isn't a primary disinfectant.
```

### DIS-101 / m2 — body

**Before**

```
A perfectly baffled clear well has t10 / t_theoretical ≈ 0.7. An unbaffled tank can drop to 0.1.
```

**After**

```
A well-baffled clear well has t10 / t_theoretical ≈ 0.7; only ideal plug flow, as in a pipeline, reaches 1.0. An unbaffled tank can drop to 0.1.
```

### DIS-101 / m2 — body

**Before**

```
| Superior (perforated baffle inlet, longitudinal baffles) | 0.7 |
```

**After**

```
| Superior (perforated baffle inlet, longitudinal baffles) | 0.7 |
| Perfect (plug flow, as in a pipeline) | 1.0 |
```

## M15

### DIS-101 / m3 — body

_Why:_ Aligned with DIS-201 m1 (80–100×).

**Before**

```
at low pH, mostly HOCl (50× stronger); at high pH, mostly OCl⁻ (weaker). Leaves a residual that protects the network downstream — the only disinfectant in this list that does.
```

**After**

```
at low pH, mostly HOCl (80–100× stronger); at high pH, mostly OCl⁻ (weaker). Leaves a lasting residual that protects the network downstream. Chloramine and ClO₂ also leave a residual; ozone and UV do not.
```

### DIS-101 / m3 — body

_Why:_ H8: no SANS 241 limit of 1 mg/L combined exists.

**Before**

```
kills _Cryptosporidium_ at moderate Ct. By-products: chlorite (ClO₂⁻) and chlorate (ClO₃⁻), regulated to ≤ 1 mg/L combined.
```

**After**

```
inactivates _Cryptosporidium_, but only at a high Ct (several hundred mg·min/L at 10 °C). By-products: chlorite (ClO₂⁻) and chlorate (ClO₃⁻). SANS 241-1:2015 does not list them, so the WHO provisional guideline of 0.7 mg/L for each applies (see DIS-302).
```

### DIS-101 / m3 — body

**Before**

```
Strongest oxidant in routine use — 100× faster than free chlorine for Giardia. Beautiful for taste-and-odour (geosmin / MIB), micropollutants and colour.
```

**After**

```
Strongest oxidant in routine use — it needs about one-eightieth of the Ct of free chlorine for Giardia. Very effective for taste-and-odour (geosmin / MIB), micropollutants and colour.
```

### DIS-101 / m3 — body

_Why:_ SANS 241-1:2015 does not list bromate.

**Before**

```
regulated to 10 µg/L
```

**After**

```
WHO guideline 10 µg/L
```

### DIS-101 / m4 — body (insert before "| Disinfectant | CapEx (rel.) | OpEx (rel.) |")

**After**

```
The cost multiples in this table are indicative only. They vary with plant size, power cost, and chemical supply.
```

## M16

### DIS-201 / m1 — body

**Before**

```
so each kg of Cl₂ dissolved yields effectively 1 mol HOCl + 1 mol HCl.
```

**After**

```
so each mole of Cl₂ dissolved yields 1 mol HOCl + 1 mol HCl.
```

### DIS-201 / m1 — body

_Why:_ Doubling per 10 °C over a 20 °C difference is 4×.

**Before**

```
winter water (5 °C) needs roughly 2× the Ct of summer water (25 °C)
```

**After**

```
winter water (5 °C) needs roughly 4× the Ct of summer water (25 °C)
```

## M17

### DIS-201 / m3 — body

_Why:_ Aligned with DIS-203 m1.

**Before**

```
Delivered in 50 kg or 1 t cylinders.
```

**After**

```
Delivered in 68 kg cylinders or one-tonne drums.
```

### DIS-201 / m3 — body

**Before**

```
heavily regulated (OHS Act Hazardous Chemical Substances)
```

**After**

```
heavily regulated (OHS Act: Regulations for Hazardous Chemical Agents, 2021, and the Major Hazard Installation Regulations for large stores)
```

### DIS-201 / m3 — body

**Before**

```
Excellent for small / remote works — non-decomposing, easy to bag.
```

**After**

```
Excellent for small / remote works — stable in dry storage and easy to handle. It is a strong oxidiser: keep it dry and away from acids, oil, and organic material, and never mix it with TCCA.
```

### DIS-201 / m3 — body

_Why:_ Aligned with DIS-204.

**Before**

```
Cons: cyanuric-acid build-up (operational concern in pools); not generally used in municipal drinking-water.
```

**After**

```
Cons: cyanuric acid builds up where water recirculates (pools). Suitable for small drinking-water systems within the limits in DIS-204.
```

### DIS-201 / m5 — body

**Before**

```
- 50 kg cylinders: changed every few weeks; rotate stock first-in-first-out
```

**After**

```
- 68 kg cylinders: changed every few weeks; rotate stock first-in-first-out
```

## M18

### DIS-201 / m6 — module summary

**Before**

```
Use the Chlorine (TCCA) calc to design dose, monthly consumption and pump rate.
```

**After**

```
Design the dose, monthly consumption and pump rate for a plant on HTH, then check the result in the chlorine calculator.
```

### DIS-201 / m6 — module outline

**Before**

```
Run TCCA calc → kg/day, kg/month
```

**After**

```
Calculate kg/day and kg/month, then check with the calculator
```

### DIS-201 / m6 — body

**Before**

```
Monthly = 4 × 30 = 120 kg/d (active).
```

**After**

```
Monthly = 4 × 30 = 120 kg/month (active).
```

## M19

### DIS-202 / m1 — body

**Before**

```
- NaClO₂ + Cl₂ (gas) → 2 ClO₂ + NaCl
```

**After**

```
- 2 NaClO₂ + Cl₂ (gas) → 2 ClO₂ + 2 NaCl
```

### DIS-202 / m1 — body

**Before**

```
- NaClO₂ + H₂SO₄ → ClO₂ + Na₂SO₄ + by-products
```

**After**

```
- 4 NaClO₂ + 2 H₂SO₄ → 2 ClO₂ + 2 Na₂SO₄ + HClO₃ + HCl + H₂O
```

## M20

### DIS-202 / m2 — body

_Why:_ A drum that lasts 2 to 5 days cannot be re-stocked monthly.

**Before**

```
Both should be re-stocked monthly, never let either run dry
```

**After**

```
Keep at least two weeks of both in stock, and never let either run dry
```

## M21

### DIS-202 / m3 — body

**Before**

```
| Virus (rotavirus, norovirus) | 30 mJ/cm² |
```

**After**

```
| Virus (rotavirus, norovirus) | 30 mJ/cm² |
| Adenovirus | 186 mJ/cm² (4-log) |
```

### DIS-202 / m3 — body

**Before**

```
USEPA validated minimum: 40 mJ/cm² for combined bacterial + viral target.
```

**After**

```
A validated dose of 40 mJ/cm² is the common design minimum (DVGW, ÖNORM, and NSF/ANSI 55 Class A). USEPA sets the dose by target organism: 4-log virus credit needs 186 mJ/cm², because adenovirus resists UV.
```

## M22

### DIS-203 / m4 — body

_Why:_ 1 % of 68 kg is 0.68 kg/h, which contradicted the 1.3 kg/h figure. Check the 1.3 kg/h against the pack.

**Before**

```
(guideline: no more than ~1 % of contents per hour at 18–20 °C)
```

**After**

```
(at 18–20 °C; the safe rate falls in cold weather)
```

## M23

### DIS-204 / m1 — body

_Why:_ Aligned with DIS-201 m3.

**Before**

```
where liquid bleach can lose half its strength in six months.
```

**After**

```
where liquid bleach loses about 5 % of its strength a month at 20 °C, and more in heat.
```

### DIS-204 / m2 — body

**Before**

```
(about half-strength in six months)
```

**After**

```
(it loses about 5 % of its strength a month at 20 °C, and more in heat)
```

### DIS-204 / m3 — body (insert after "Every dose of SDIC or TCCA adds a little **CYA**")

_Why:_ Addition. WHO guideline values from memory — confirm (see confirm list).

**After**

```
Those figures are for pools and other water that recirculates. In drinking water the product passes through once, so CYA does not build up, but the dose is capped. The WHO guideline values are **50 mg/L for sodium dichloroisocyanurate** and **40 mg/L for cyanuric acid**. Use only a product certified for drinking water (for example to NSF/ANSI 60), and stay within the maximum use level on its certificate.
```

## M24

### SEW-101 / m2 — body

**Before**

```
fixed-film: bacteria grow on rotating distributor over a media bed.
```

**After**

```
fixed-film: bacteria grow on the media bed, which a rotating distributor wets with settled sewage.
```

## M25

### SEW-201 / m1 — body

**Before**

```
Even slower than AOB; the rate-limiting step in nitrification.
```

**After**

```
Normally faster than AOB, so ammonia oxidation is the rate-limiting step and nitrite seldom builds up.
```

### SEW-201 / m1 — body

_Why:_ The equation was endogenous respiration, labelled as carbonaceous oxidation. The outline item "Endogenous respiration" now has a section.

**Before**

```
## Carbonaceous oxidation

  C₅H₇NO₂ (cell biomass) + 5 O₂ → 5 CO₂ + 2 H₂O + NH₃ + energy

Heterotrophs use 1.42 kg O₂ per kg biomass synthesised. New cells form at yield ~0.6 kg VSS per kg BOD removed.
```

**After**

```
## Carbonaceous oxidation

Heterotrophs oxidise part of the organic matter to CO₂ and water for energy, and build the rest into new cells:

  organic matter + O₂ + nutrients → CO₂ + H₂O + new cells

New cells form at a yield of about 0.6 kg VSS per kg BOD removed.

## Endogenous respiration

When food runs short, the cells oxidise their own mass:

  C₅H₇NO₂ (cell biomass) + 5 O₂ → 5 CO₂ + 2 H₂O + NH₃ + energy

Oxidising 1 kg of biomass takes 1.42 kg of O₂. Old sludge (long SRT) uses more oxygen this way and produces less waste sludge.
```

## M26

### SEW-201 / m2 — body (insert after "F:M = (kg BOD applied per day) / (kg MLVSS in the aeration t")

_Why:_ Reconciles the two F:M definitions without changing SEW-203.

**After**

```
Some references, including the one used in SEW-203, base F:M on the BOD removed (S₀ − Sₑ) instead of the BOD applied. The two differ by a few per cent when removal is high. Always say which basis you use.
```

### SEW-201 / m3 — module outline

**Before**

```
< 80 = pin-floc, dispersed
```

**After**

```
< 80 = pin-floc (old sludge)
```

### SEW-201 / m3 — body

_Why:_ Aligned with SEW-203 m4 (excess SRT gives pin floc).

**Before**

```
| < 80 mL/g | Pin-floc / dispersed — F:M too high or sludge too young |
```

**After**

```
| < 80 mL/g | Pin-floc — sludge too old, F:M too low. Settles fast but leaves a turbid supernatant |
```

### SEW-201 / m3 — body

_Why:_ Dose basis from memory (Jenkins) — confirm.

**Before**

```
- Chlorination of RAS at 2–5 mg/L to selectively kill filaments (RAS-Cl₂)
```

**After**

```
- Chlorination of RAS to selectively kill filaments (RAS-Cl₂). Dose on sludge mass: 2–10 kg Cl₂ per 1 000 kg MLVSS a day. Start low and watch the effluent turbidity
```

## M27

### SEW-201 / m4 — body

**Before**

```
Best-in-class plants run this with 50 % less energy than fixed-DO control.
```

**After**

```
Well-tuned plants save 10–25 % of aeration energy against fixed-DO control.
```

### SEW-201 / m5 — body

**Before**

```
- Up to 250 % Q for BNR
```

**After**

```
- BNR plants also run an internal mixed-liquor recycle from the aerobic zone to the anoxic zone, at 100–400 % of Q. That is a separate stream from the RAS
```

## M28

### SEW-202 / m1 — body

_Why:_ Class A/B biosolids is the US EPA scheme.

**Before**

```
class A or B biosolids per WRC TT 261/05; controlled by sludge category, soil chemistry, crop type
```

**After**

```
sludge classified under the South African sludge guidelines by microbiological class (A to C), stability class (1 to 3), and pollutant class (a to c); the class, the soil chemistry, and the crop type control the use
```

### SEW-202 / m2 — body

_Why:_ 20 % conflicted with the 50–60 % in the same module.

**Before**

```
A 50 ML/d plant with 20 % VSS destruction in digesters can produce 2 000 m³/d biogas
```

**After**

```
A 50 ML/d plant with well-run digesters can produce about 2 000 m³/d of biogas
```

## M29

### SEW-202 / m3 — body

_Why:_ The original text described A2O. The Johannesburg process was in the outline but not the body.

**Before**

```
- **Anaerobic zone** at front — RAS + raw sewage; PAOs release stored P, take up VFA
- **Anoxic zone** middle — receives nitrate from aerobic recirc, denitrifies
- **Aerobic zone** at back — nitrification + P uptake by stressed PAOs

UCT manages the problem of NO₃ contamination in the anaerobic P-release zone (which kills bio-P) by clever recirculation paths.
```

**After**

```
- **Anaerobic zone** at front — raw sewage plus a recycle of mixed liquor from the anoxic zone; PAOs release stored P and take up VFA
- **Anoxic zone** middle — receives the RAS and the nitrate recycle from the aerobic zone, and denitrifies
- **Aerobic zone** at back — nitrification and P uptake by PAOs

The key to UCT is where the RAS goes. In an A2O plant the RAS returns to the anaerobic zone and carries nitrate with it, which stops P release. In UCT the RAS returns to the anoxic zone, where the nitrate is removed first. Only nitrate-free mixed liquor is then recycled to the anaerobic zone.

The **Johannesburg process** solves the same problem another way: the RAS passes through a small pre-anoxic tank, which removes its nitrate before it enters the anaerobic zone.
```

## M30

### SEW-202 / m4 — body

_Why:_ 1.5 × 55.85 ÷ 30.97 = 2.7 g Fe; 1.5 × 162.2 ÷ 30.97 = 7.9 g FeCl₃.

**Before**

```
or about 2.7 g FeCl₃ per g P removed.
```

**After**

```
which is about 2.7 g Fe, or 7.9 g FeCl₃, per g P removed.
```

## M31

### SEW-203 / m3 — body

**Before**

```
The **1,42** arises because **one mole of cells is equal to 1,42 times the concentration of cells**.
```

**After**

```
The **1.42** is the oxygen needed to oxidise cell mass: **1 g of cells (C₅H₇NO₂) has an oxygen demand of 1.42 g**.
```

### SEW-203 / m4 — body

**Before**

```
**If total capacity exceeds 142 m³,
```

**After**

```
**If total capacity exceeds about 140 m³,
```

### SEW-203 / m4 — body

**Before**

```
**water depth should be 3 to 4,9 m**
```

**After**

```
**water depth should be 3 to 5 m**
```

### SEW-203 / m4 — body

**Before**

```
**0,3 to 0,61 m of freeboard**
```

**After**

```
**0.3 to 0.6 m of freeboard**
```

### SEW-204 / m1 — body

_Why:_ 2.5 ÷ 0.028 = 89 m²/m³: the source figures were per cubic foot.

**Before**

```
typically **2,5 m² per 0,028 m³**, against **1,1 to 1,7 m²** for 76 mm rocks;
```

**After**

```
typically **about 90 m² per m³**, against **40 to 60 m² per m³** for 76 mm rocks;
```

### SEW-204 / m6 — quiz Q4 explanation

**Before**

```
Synthetic media give roughly 2,5 m² per 0,028 m³ versus 1,1–1,7 m² for rock
```

**After**

```
Synthetic media give roughly 90 m² per m³ versus 40–60 m² per m³ for rock
```

## M32

### SEW-204 / m2 — body

**Before**

```
(recall SEW-302)
```

**After**

```
(SEW-302 covers this in depth)
```

### SEW-204 / m2 — body

**Before**

```
Below it, the same caution from SEW-302 applies
```

**After**

```
Below it, the same caution applies as for nitrification in activated sludge (see SEW-302)
```

### SEW-204 / m4 — module summary

**Before**

```
and why they are out of favour.
```

**After**

```
their limits, and where they still fit.
```

### SEW-204 / m4 — module outline

**Before**

```
Why ponds are out of favour
```

**After**

```
The limits of ponds, and where they still fit
```

### SEW-204 / m4 — body

**Before**

```
## Why ponds are out of favour
```

**After**

```
## The limits of ponds, and where they still fit
```

### SEW-204 / m4 — body (insert after "- **large land area requirements**.")

_Why:_ The source describes the US context. Local context added.

**After**

```
**In South Africa and across SADC the picture is different.** Ponds remain a standard choice for small towns and rural works, because land is available, the climate is warm, power is unreliable, and skilled operators are scarce. Icing is not a concern here. The limits still apply: ponds struggle to meet ammonia and suspended-solids limits (algae carry over), they need desludging every few years, and a new pond needs a proper liner.
```

## M33

### SEW-301 — course header

**Before**

```
- Optimise blower turn-down to halve aeration energy
```

**After**

```
- Optimise blower control to cut aeration energy by 10–25 %
```

### SEW-301 / m2 — module summary

**Before**

```
DO control + blower turn-down typically halves it.
```

**After**

```
DO control and blower turn-down typically cut it by 10–25 %.
```

### SEW-301 / m4 — body

_Why:_ The balance omitted the COD that is oxidised, which is the largest term in an aerobic plant.

**Before**

```
Influent COD load (kg/d) = Q × COD = effluent load + sludge wasted (×COD content) + biogas (× C content)
```

**After**

```
Influent COD load (kg/d) = Q × COD = effluent COD load + COD in the wasted sludge (1.42 × kg VSS) + COD oxidised (the oxygen consumed, less the oxygen used for nitrification) + COD converted to methane in any digester
```

### SEW-301 / m4 — body

**Before**

```
Open the WSP / risk register.
```

**After**

```
Open the wastewater risk abatement plan (W₂RAP) and its risk register.
```

## M34

### SEW-302 / m3 — body (insert after "+ 2.5 O2`  (Eq. 23.17)")

**After**

```
The `2.5 O2` in Eq. 23.17 is not released as gas. It is the oxygen equivalent of the nitrate, which the bacteria use to oxidise BOD. This is why denitrification lowers the aeration demand.
```

### SEW-302 / m5 — body

_Why:_ Leftover book reference removed; starting dose ratio added (general practice).

**Before**

```
are treated in the tertiary treatment chapter; use the **dosage** tool to compute product feed from the chosen dose.
```

**After**

```
depend on the wastewater, so set them by jar test. As a starting point, a molar ratio of 1.5 to 2.5 metal to phosphorus is typical. Use the **dosage** tool to compute product feed from the chosen dose.
```

## M35

### SEW-303 / m2 — body

_Why:_ The original figures contradicted m4 and SEW-101. The rest of this list still needs a check against the source table (see hold list).

**Before**

```
- **brewery** — COD 200–350 mg/L; **distillery** — COD 320–400 mg/L
```

**After**

```
- **brewery** — COD 2 000–6 000 mg/L (the worked example in m4 uses 3 000 mg/L)
```

## M36

### EFF-101 / m2 — body

_Why:_ Aligned with SEW-101 m3.

**Before**

```
- TDS ≤ 4 000 mg/L
```

**After**

```
- TDS ≤ 3 000 mg/L
```

### EFF-101 / m2 — body

**Before**

```
Tightest limits — your effluent must approach drinking-water quality.
```

**After**

```
Tightest limits — for example COD ≤ 30 mg/L, ammonia ≤ 2 mg/L (as N), and zero faecal coliforms.
```

### EFF-101 / m2 — body

_Why:_ 50 000 kg × R 5–15 per kg is a monthly figure.

**Before**

```
A 50 t/month COD reduction saves R 250 000–750 000/y.
```

**After**

```
A 50 t/month COD reduction saves R 250 000–750 000 a month, which is R 3 million–R 9 million a year.
```

### EFF-101 / m3 — body

_Why:_ Aligned with EFF-202 m3.

**Before**

```
anaerobic for COD > 3 000 mg/L.
```

**After**

```
anaerobic for COD above about 2 000–3 000 mg/L.
```

## M37

### EFF-201 / m1 — body

**Before**

```
- pH 7.0–9.0 typical
```

**After**

```
- pH 7.5–8.5 typical
```

### EFF-201 / m2 — body

_Why:_ 50 mg/L in 1 000 L is 50 g, which is 1 L of 5 % stock.

**Before**

```
(2–10 L per 1 000 L booth water at 5 % strength stock)
```

**After**

```
(1–5 L per 1 000 L booth water at 5 % strength stock)
```

### EFF-201 / m2 — body

**Before**

```
(0.5–2.5 L per 1 000 L at 1 % stock)
```

**After**

```
(0.1–0.5 L per 1 000 L at 1 % stock)
```

### EFF-201 / m3 — module outline

**Before**

```
pH 7.5–9
```

**After**

```
pH 7.5–8.5
```

## M38

### EFF-202 / m1 — module outline

**Before**

```
Brewery: COD 2–8 kg/HL beer
```

**After**

```
Brewery: COD 2–8 kg per m³ of effluent
```

### EFF-202 / m1 — body

**Before**

```
- COD: 2–8 kg per HL beer produced
```

**After**

```
- COD: 2–8 kg per m³ of effluent (2 000–8 000 mg/L). A brewery discharges roughly 3–6 hL of effluent for each hL of beer
```

### EFF-202 / m1 — body

**Before**

```
- BOD: 1.5–5 kg/HL
```

**After**

```
- BOD: 1.5–5 kg per m³ of effluent
```

### EFF-202 / m1 — body

_Why:_ Unit corrected to match SEW-101 (kg per m³ of effluent) and the arithmetic reworked. Confirm the range against the F&B Effluent Guide.

**Before**

```
A 100 hL/day micro-brewery makes 200–800 kg COD/day — equivalent to a town of 1 500 people.
```

**After**

```
A 100 hL/day micro-brewery discharges about 40 m³/day of effluent that carries 80–320 kg COD/day — the load of a town of about 700 to 2 700 people, at 120 g COD per person a day.
```

## M39

### EFF-203 / m2 — body

_Why:_ Metcalf & Eddy form for recycle-flow DAF; from memory — confirm.

**Before**

```
  A:S = (R × P × Cs × f) / (Q × X)

where R = recycle rate, P = saturation pressure, Cs = saturation concentration of air, f = saturator efficiency (0.7–0.8), Q = feed flow, X = feed solids.
```

**After**

```
  A:S = 1.3 × sₐ × (f × P − 1) × R / (Q × X)

where sₐ = solubility of air in water (about 18.7 mL/L at 20 °C), f = saturator efficiency (0.7–0.8), P = absolute saturator pressure (atm), R = recycle flow, Q = feed flow, X = feed solids (mg/L), and 1.3 is the mass of 1 mL of air in mg. The term (f × P − 1) is the air that comes out of solution when the pressure drops back to 1 atm.
```

## M40

### EFF-301 / m1 — body

**Before**

```
The textbook trick: at pH 9.5, you get adequate removal of most metals simultaneously.
```

**After**

```
These are theoretical minimum values for a single metal in clean water. Complexing agents such as ammonia, cyanide, and EDTA hold far more metal in solution, so confirm the target pH with a jar test.

A common compromise: at pH 9.5, you get adequate removal of most metals simultaneously.
```

## M41

### EFF-302 / m1 — body (insert after "they tend to flash off and do not provide long-term microbia")

_Why:_ GN 665 Table 2.1 free chlorine limit added; apparent conflict with the disinfection track explained.

**After**

```
**South African limit.** The General Authorisation limits free chlorine in the discharge to 0.25 mg/L, and the special limit is zero. A chlorinated effluent therefore usually needs dechlorination, or a controlled contact time, before it reaches the river.

Note that the statement about ozone and chlorine dioxide describes effluent disinfection. In drinking water, chlorine dioxide does hold a residual (see DIS-202).
```

### EFF-302 / m5 — body

**Before**

```
less than about 158 m³/h capacity
```

**After**

```
less than about 160 m³/h capacity
```

### EFF-302 / m5 — body

_Why:_ 100 m³ of sludge at 1 % holds about 1 t of dry solids.

**Before**

```
`100 m³/d × 1% ≈ 1,0 m³/d of dry solids equivalent`
```

**After**

```
`100 m³/d × 1% ≈ 1.0 t/d of dry solids`
```

## M42

### COOL-101 / m3 — module outline

**Before**

```
Doubling cycles halves blowdown
```

**After**

```
Higher cycles cut blowdown: B = E ÷ (C − 1)
```

### COOL-101 / m3 — body

**Before**

```
Doubling cycles halves blowdown, which halves:
```

**After**

```
Raising the cycles cuts blowdown sharply, because blowdown = evaporation ÷ (cycles − 1). That reduces:
```

### COOL-101 / m3 — body

_Why:_ 9 m³/h was the evaporation, not the saving.

**Before**

```
For a 1 000 m³/h tower at 5 °C range, going from 3 to 6 cycles saves ≈ 9 m³/h of water — 78 m³/d, 28 000 m³/y.
```

**After**

```
For a 1 000 m³/h tower at 5 °C range, evaporation is about 9.1 m³/h. Going from 3 to 6 cycles cuts blowdown from 4.5 to 1.8 m³/h — a saving of 2.7 m³/h, 65 m³/d, or about 24 000 m³/y. Blowdown falls by 60 % and make-up by 20 %.
```

## M43

### COOL-101 / m2 — body (insert after "E ≈ 1 % of recirculation flow per 5.5 °C of cooling range")

_Why:_ Reconciles COOL-101 with COOL-202 without recalculating the worked examples. Agent: confirm which formula the Cooling Tower tool uses.

**After**

```
This rule of thumb assumes that all the heat leaves by evaporation. The Cooling Tower tool and COOL-202 apply a factor of about 0.85 for the heat that leaves as warm air, so their figure is about 15 % lower.
```

### COOL-101 / m4 — body

**Before**

```
- Blowdown B = E / (cycles − 1) = 15.27 / 3 = 5.09 m³/h
```

**After**

```
- Blowdown plus drift = E / (cycles − 1) = 15.27 / 3 = 5.09 m³/h, so controlled blowdown B = 5.09 − 0.24 = 4.85 m³/h
```

### COOL-101 / m4 — body

_Why:_ Drift was counted twice. Drift is part of the E ÷ (C − 1) loss, as in COOL-202.

**Before**

```
- Make-up M = E + D + B = 20.6 m³/h
```

**After**

```
- Make-up M = E + D + B = 15.27 + 0.24 + 4.85 = 20.36 m³/h
```

### COOL-101 / m4 — body

**Before**

```
- B = 15.27 / 5 = 3.05 m³/h (saves 2 m³/h vs 4×)
```

**After**

```
- Blowdown plus drift = 15.27 / 5 = 3.05 m³/h (saves 2 m³/h vs 4×)
```

### COOL-101 / m4 — body

**Before**

```
- M = 18.56 m³/h
```

**After**

```
- M = 15.27 + 3.05 = 18.32 m³/h
```

## M44

### COOL-201 / m2 — body

**Before**

```
galvanised steel (cooling tower fill)
```

**After**

```
galvanised steel (tower casing and structure)
```

### COOL-201 / m2 — body

_Why:_ White rust is a high-pH problem. General practice — confirm.

**Before**

```
Drivers: low pH, soft water, high TDS. Symptom: white-rust streaks on tower fill.
```

**After**

```
White rust forms on new galvanising when the pH is above about 8.3, especially in soft, low-alkalinity water. Symptom: white, waxy deposits on the galvanised surfaces.
```

### COOL-201 / m2 — body

**Before**

```
Mass-loss measurement → corrosion rate (mils per year, mpy):
```

**After**

```
Mass-loss measurement → corrosion rate (mils per year, mpy; 1 mpy = 25 µm/y). For mild steel:
```

### COOL-201 / m2 — body

**Before**

```
- > 5 mpy = unacceptable, programme review
```

**After**

```
- > 5 mpy = unacceptable, programme review

Copper alloys corrode far more slowly: the target is under 0.2 mpy (5 µm/y), as in COOL-302.
```

### COOL-201 / m3 — body

_Why:_ Aligned with POT-303 m5.

**Before**

```
- Periodic shock chlorination (5–10 mg/L for 4 h)
```

**After**

```
- Periodic shock chlorination (about 5 mg/L free chlorine held for 5–6 h, as in POT-303)
```

## M45

### COOL-301 / m1 — body

_Why:_ Two doses for the same programme were both called "active".

**Before**

```
Programmes are typically priced at 80–150 mg/L active total dose.
```

**After**

```
Programmes are typically dosed at 80–150 mg/L of formulated product, which delivers roughly 10–20 mg/L of active.
```

### COOL-301 / m2 — body

_Why:_ From memory — confirm against the supplier data.

**Before**

```
- High pressure drop (4–6 bar)
```

**After**

```
- Needs pressure drop to work (typically 0.3–1.5 bar)
```

## M46

### COOL-202 / m6 — quiz Q10 explanation

_Why:_ The old check line gave 1.45 %, not the 1.2 % in the answer.

**Before**

```
Sanity-check: evaporation is typically around 1% of recirculation per 5,5 °C of range.
```

**After**

```
Sanity-check: the rule of thumb of 1% of recirculation per 5.5 °C of range gives about 7.3 m³/h with no allowance for sensible heat; the factor f = 0.85 brings that down to 6.2 m³/h.
```

### CHEM-102 / m4 — body

_Why:_ One set of RSI bands (CHEM-201 m2), which matches the standard Ryznar interpretation.

**Before**

```
- < 4: heavy scale
- 4–5: moderate scale
- 5–6: balanced
- 6–7: corrosive
- > 7: heavy corrosion
```

**After**

```
- < 5: heavy scale
- 5–6: light scale
- 6–7: balanced
- 7–8: corrosive
- > 8: strong corrosion
```

### CHEM-102 / m4 — body

**Before**

```
LSI and RSI agree on direction (scaling vs corroding) but RSI gives a more interpretable number for pipe-system design.
```

**After**

```
LSI and RSI usually point the same way, but they can disagree for water that is close to balance (see COOL-302). RSI gives a more interpretable number for pipe-system design.
```

### CHEM-201 / m2 — body (insert after "| > 8 | Strong corrosion |")

**After**

```
Some references, including the one used in COOL-302, use a single threshold: RSI under 6 is scale-forming and over 6 is corrosive. Between 6 and 7, treat the index as a guide only.
```

## M47

### BOIL-201 / m2 — body

**Before**

```
### Phosphate-pH (coordinated phosphate)
```

**After**

```
### Phosphate treatment
```

### BOIL-201 / m2 — body

_Why:_ Phosphate-residual and coordinated phosphate programmes were merged into one.

**Before**

```
Operating range: pH 10.5–11.2, PO₄ 30–60 mg/L.
```

**After**

```
For low- and medium-pressure boilers the usual programme is a phosphate residual: pH 10.5–11.5 and PO₄ 30–60 mg/L, with free hydroxide present. High-pressure boilers use coordinated phosphate-pH control instead, at much lower phosphate levels, as the next section explains.
```

## M48

### BOIL-201 / m1 — body

_Why:_ From memory — confirm against the resin data sheet.

**Before**

```
Capacity 60–120 g hardness / L resin per regen.
```

**After**

```
Capacity typically 40–60 g of hardness (as CaCO₃) per litre of resin per regeneration, depending on the salt dose.
```

### BOIL-201 / m1 — body

**Before**

```
Mixed bed polish to 1–10 µS/cm conductivity.
```

**After**

```
A two-bed plant gives 1–10 µS/cm; a mixed-bed polisher brings that under 0.2 µS/cm.
```

### BOIL-201 / m3 — body

**Before**

```
- Practical dose: 30–60 mg/L SO₃ in deaerator
```

**After**

```
- Practical control: feed sulfite to the deaerator storage section, and hold a residual of 30–60 mg/L SO₃ in the boiler water (low-pressure boilers)
```

## M49

### RO-101 / m2 — body

_Why:_ These are feed pressures, not net driving pressures.

**Before**

```
Typical operation:
- Brackish water RO: 15–25 bar NDP
- Seawater RO: 50–70 bar NDP
- Wastewater reuse: 15–20 bar NDP
```

**After**

```
Typical feed pressures (the NDP is lower, because osmotic pressure and pressure losses come off):
- Brackish water RO: 15–25 bar
- Seawater RO: 50–70 bar
- Wastewater reuse: 15–20 bar
```

### RO-201 / m2 — body

**Before**

```
A seawater RO at 80 bar NDP, 40 % recovery
```

**After**

```
A seawater RO at 60–70 bar feed pressure, 40 % recovery
```

## M50

### RO-201 / m1 — body

**Before**

```
Each stage has decreasing flow but increasing pressure (pumped between stages by booster, or pressure progressed through).
```

**After**

```
Each stage has less feed flow than the one before it, and slightly lower pressure, because pressure is lost through each stage unless an inter-stage booster pump is fitted.
```

### RO-201 / m1 — body

**Before**

```
hits these limits when fouled — backwash or clean.
```

**After**

```
hits these limits when fouled — clean it (CIP). Spiral-wound RO elements cannot be backwashed.
```

### RO-201 / m1 — body

_Why:_ Aligned with RO-101 m3.

**Before**

```
need 3-stage 4:2:1 or similar.
```

**After**

```
need a 3-stage array such as 3:2:1 or 4:2:1.
```

## M51

### RO-201 / m3 — body

_Why:_ The old form was inverted. This is the RO-301 m1 form.

**Before**

```
  SP_n = SP_actual × (J_design / J_actual)
```

**After**

```
  SP_n = SP_actual × (Q_actual / Q_ref) × (C_ref / C_actual)
```

## M52

### RO-201 / m4 — body

_Why:_ Aligned with the diagnostic table in RO-301 m2.

**Before**

```
Both numbers indicate fouling (likely biological — high salt passage with moderate flow loss). Plan a high-pH CIP.
```

**After**

```
This pattern — salt passage far above expected, with only a small loss of flow — does not look like fouling. It points to membrane damage (for example chlorine attack) or to a leaking O-ring or brine seal. Probe each pressure vessel to find the element with high permeate conductivity before you plan any CIP.
```

## M53

### RO-202 / m1 — body

_Why:_ POT-202 gives 36–55 m/h for the same duty.

**Before**

```
- Backwash with air + water, 5–8 m/h backwash rate
```

**After**

```
- Backwash with air + water, at a water rate of 30–50 m/h
```

### RO-202 / m4 — body

_Why:_ The calculation divides by 0.5.

**Before**

```
- Active strength: 100 % (most antiscalants
```

**After**

```
- Active strength: 50 % (most antiscalants
```

## M54

### RO-301 / m1 — body

_Why:_ Sign was inverted: as written it gave 1.16 at 20 °C, against 0.85 in the lesson's own table.

**Before**

```
  TCF = e^(2640 × (1/(273+T) − 1/298))
```

**After**

```
  TCF = e^(2640 × (1/298 − 1/(273+T)))
```

## M55

### RO-301 / m2 — body

**Before**

```
- Worse on stages near concentrate (slower flow, more nutrients)
```

**After**

```
- Usually starts in the lead elements, where the nutrients arrive first, and then spreads through the system
```

### RO-301 / m3 — body

_Why:_ Membrane supplier guidance, from memory — confirm against the element data sheet.

**Before**

```
- 0.5 % HCl or 1 % citric acid (pH 2)
```

**After**

```
- 0.2 % HCl or 2 % citric acid (pH about 2; never below the membrane maker's limit)
```

### RO-301 / m3 — body

**Before**

```
- Cleaning solution tank (10–20 % of pressure-vessel volume)
```

**After**

```
- Cleaning solution tank (large enough to fill the pressure vessels and the pipework, with about 20 % spare)
```

### RO-301 / m3 — body

**Before**

```
4. Recirculate at low pressure (typically 4–7 bar)
```

**After**

```
4. Recirculate at low pressure (typically 1.5–4 bar, low enough that almost no permeate is produced)
```

### RO-301 / m4 — body

_Why:_ Aligned with RO-201 m1.

**Before**

```
- Element ΔP > 1.5 bar individual
```

**After**

```
- Element ΔP > 1.0 bar individual
```

## M56

### EQ-101 / m3 — body (insert after "Prevents siphon-back when pump stops. Spring-loaded check va")

_Why:_ The course outcome promised back-pressure valves, but no module taught them. General dosing practice — confirm set-points against the pump supplier guidance.

**After**

```
## Back-pressure valve

A dosing pump needs steady pressure to push against, or it over-doses. Fit a back-pressure valve on the discharge line when the injection point is at low pressure, or lower than the tank. Set it about 1 bar above the highest line pressure, and at least 1.5 bar. Fit a pressure-relief valve between the pump and the first isolating valve, piped back to the tank, so that a closed valve cannot burst the line.
```

## M57

### EQ-201 — course header

_Why:_ Ratholing is not covered in the body.

**Before**

```
- Trouble-shoot short-circuiting and ratholing
```

**After**

```
- Trouble-shoot short-circuiting and sludge problems
```

### EQ-201 / m3 — module outline

**Before**

```
Backwash rise rate 25–50 m/h
```

**After**

```
Backwash rate 50–55 m/h
```

### EQ-201 / m3 — body

_Why:_ One home for the dimension (POT-202).

**Before**

```
Trough at 0.4–0.6 m above expanded bed surface.
```

**After**

```
The trough lip must sit clear of the expanded bed; POT-202 m2 gives the dimensions.
```

### EQ-201 / m3 — body

**Before**

```
(more dense water)
```

**After**

```
(colder water is more viscous)
```

### EQ-201 / m4 — body

**Before**

```
Fix: more frequent sludge withdrawal, consider mechanical aeration, raise temperature.
```

**After**

```
Fix: withdraw sludge more often, and stop the sludge going septic (a shorter sludge residence time in the clarifier, or pre-aeration upstream).
```

## M58

### EQ-202 / m2 — module outline

**Before**

```
CL17 amperometric
```

**After**

```
DPD colorimetric (CL17 type) vs amperometric
```

### EQ-202 / m2 — body

_Why:_ From memory — confirm against the instrument manual.

**Before**

```
- Constant flow (10–30 mL/min through cell)
```

**After**

```
- Constant flow through the cell, at the rate in the instrument manual (typically 200–750 mL/min for a process turbidimeter)
```

### EQ-202 / m2 — body

**Before**

```
- Reagent change weekly, calibration monthly
```

**After**

```
- Reagent change monthly; check weekly against a DPD grab sample
```

### EQ-202 / m2 — body

_Why:_ One calibration rule in m2, m3 and m4.

**Before**

```
| pH | Weekly | Daily zero, monthly slope |
```

**After**

```
| pH | Weekly | Weekly buffer check; monthly two-point calibration |
```

### EQ-202 / m3 — body

**Before**

```
After 7 days at field conditions, recalibrate — probe should return to within ± 0.05 pH of calibration buffer reading.
```

**After**

```
After 7 days at field conditions, check the probe in buffer — it should read within ± 0.05 pH. Recalibrate if it does not, and at least once a month.
```

### EQ-202 / m4 — body

**Before**

```
| pH probe | 90 d (recal); 7 d (zero check) |
```

**After**

```
| pH probe | 30 d (two-point calibration); 7 d (buffer check) |
```

## M59

### EQ-301 / m4 — body

_Why:_ A low residual is an operational alert, not a SANS 241 exceedance.

**Before**

```
SANS 241 acute risk."
```

**After**

```
Disinfection barrier at risk."
```

## M60

### OPS-201 — course title

_Why:_ MSDS is the superseded term.

**Before**

```
Chemical Handling & MSDS
```

**After**

```
Chemical Handling & SDS
```

### OPS-201 — course header

**Before**

```
- OSHA HazCom 2012 / GHS
```

**After**

```
- Regulations for Hazardous Chemical Agents, 2021 (OHS Act)
- SANS 10234 (GHS classification and labelling)
```

### OPS-201 / m1 — body

**Before**

```
8. Exposure controls / PPE — TLV, engineering controls, PPE specs
```

**After**

```
8. Exposure controls / PPE — occupational exposure limits (OEL), engineering controls, PPE specs
```

### OPS-201 / m1 — body

_Why:_ Emoji stand-ins removed; replace with real pictogram images when the renderer supports images.

**Before**

```
- 💀 Skull (acute toxicity)
- 🧪 Test tube and hand (corrosion)
- 🔥 Flame (flammable)
- ⚠️ Health hazard (chronic toxicity)
- 🎈 Gas cylinder (gas under pressure)
- ❗ Exclamation (irritant)
- 🌳 Environment (aquatic toxicity)
- 💥 Bomb (explosive)
- ⭕ Flame over circle (oxidiser)
```

**After**

```
- **Skull and crossbones** — acute toxicity: can poison or kill quickly
- **Corrosion** — burns skin and eyes, attacks metals
- **Flame** — flammable
- **Health hazard** (a person with a star on the chest) — long-term harm such as cancer or organ damage
- **Gas cylinder** — gas under pressure
- **Exclamation mark** — irritant, or harmful
- **Environment** (dead tree and fish) — toxic to aquatic life
- **Exploding bomb** — explosive
- **Flame over circle** — oxidiser: makes other materials burn
```

### OPS-201 / m1 — body

**Before**

```
_Source: GHS rev 7 (2017); SANS 10234:2008 (GHS adoption)._
```

**After**

```
_Source: GHS; SANS 10234 (current edition); Regulations for Hazardous Chemical Agents, 2021._
```

### OPS-201 / m2 — body

_Why:_ OHS Act section 11 covers listed work, not PPE.

**Before**

```
_Source: SDSes for HCl, NaOH, NaOCl, HTH, Cl₂; OHS Act § 11; Hadron MSDS Library._
```

**After**

```
_Source: SDSes for HCl, NaOH, NaOCl, HTH, TCCA, Cl₂; Chlorine Handling Information Pack; Regulations for Hazardous Chemical Agents, 2021; Hadron MSDS Library._
```

## M61

### OPS-201 / m3 — body

**Before**

```
8. Bond and earth the tanker + receiving tank (static buildup risk)
```

**After**

```
8. For flammable liquids only (solvents, hydrocarbon-based polymers): bond and earth the tanker and the receiving tank against static. Caustic, acids, and hypochlorite do not need it
```

### OPS-201 / m3 — body

**Before**

```
1. Open receiving tank vent (NaOH is hygroscopic; sealed tank pressurises)
```

**After**

```
1. Check that the receiving tank vent is open and clear (the incoming liquid pushes air out; a blocked vent pressurises the tank)
```

### OPS-201 / m3 — body

**Before**

```
6. If level rises faster than expected → leak somewhere; stop
```

**After**

```
6. If the level rises slower than the delivery rate, or does not rise → suspect a leak or the wrong tank; stop
```

### OPS-201 / m3 — body

**Before**

```
- Skipping bonding / earthing → static spark, fire/explosion (hydrocarbons + oxidisers)
```

**After**

```
- Skipping bonding / earthing on a flammable liquid → static spark, fire or explosion
```

### OPS-201 / m3 — body

_Why:_ OHS Act section 19 covers health and safety committees.

**Before**

```
_Source: SDS section 7; OHS Act § 19; Hadron Chemical Handling SOP._
```

**After**

```
_Source: SDS section 7; OHS Act and General Safety Regulations; Hadron Chemical Handling SOP._
```

### OPS-201 / m4 — module outline

**Before**

```
Chlorine release — ammonia rag, evacuate
```

**After**

```
Chlorine release — evacuate, SCBA, ammonia vapour test
```

### OPS-201 / m4 — body

**Before**

```
- External: regulator (NEMA Section 30 within 24 h for major incidents)
```

**After**

```
- External: for an incident that harms, or may harm, people or the environment, report to the authorities as soon as you know of it and send a written report within 14 days (NEMA section 30). A spill that may reach a water resource also falls under section 20 of the National Water Act
```

### OPS-201 / m4 — body

**Before**

```
4. Use ammonia rag to confirm vapour direction
```

**After**

```
4. Find the leak with ammonia vapour from a squeeze bottle: white fumes show the leaking joint. Read the wind direction from the windsock, never from the gas
```

### OPS-201 / m4 — body

**Before**

```
_Source: NEMA Section 30; OHS Act; Hadron Spill Response Library._
```

**After**

```
_Source: NEMA section 30; National Water Act section 20; OHS Act; Hadron Spill Response Library._
```

## M62

### OPS-202 / m1 — body

**Before**

```
- New bottles: rinse 3× with sample water before fill
```

**After**

```
- New bottles for chemical analysis: rinse 3× with sample water before fill
- Never rinse sterile bottles, bottles dosed with thiosulphate, or pre-preserved bottles — rinsing washes out the sterility or the preservative
```

### OPS-202 / m1 — body

**Before**

```
- THMs / VOCs — fill no headspace, sodium thiosulfate, dichlorinate
```

**After**

```
- THMs / VOCs — fill with no headspace; sodium thiosulfate in the vial dechlorinates the sample
```

### OPS-202 / m3 — module summary

**Before**

```
§ 7.7 reporting
```

**After**

```
§ 7.8 reporting
```

### OPS-202 / m3 — body

**Before**

```
ISO/IEC 17025:2017 covers sampling in three clauses:
```

**After**

```
ISO/IEC 17025:2017 covers sampling in three clauses (7.3, 7.4, and 7.8):
```

### OPS-202 / m3 — body

_Why:_ Clause 7.7 is "Ensuring the validity of results"; reporting is 7.8.

**Before**

```
### § 7.7 Reporting
```

**After**

```
### § 7.8 Reporting of results
```

### OPS-202 / m3 — body

**Before**

```
_Source: ISO/IEC 17025:2017 § 7.3, 7.4, 7.7; SANAS R47._
```

**After**

```
_Source: ISO/IEC 17025:2017 § 7.3, 7.4, 7.8; SANAS R47._
```

## M63

### OPS-301 — course header

_Why:_ Outcome now has a module behind it: see new module OPS-301 m4.

**Before**

```
- Run a chemical leak response
```

**After**

```
- Run a chemical leak response (module m4)
```

## M64

### CHEM-101 / m2 — body

_Why:_ The original had the conversion inverted.

**Before**

```
  % w/v = g per 100 mL = 10 × g/L = 10 000 × mg/L (approximately)
```

**After**

```
  1 % w/v = 1 g per 100 mL = 10 g/L = 10 000 mg/L
```

### CHEM-101 / m2 — body

**Before**

```
So 32 % HCl is 320 g/L (approximately, allowing for density).
```

**After**

```
So a 32 % w/v solution holds 320 g/L. Commercial acids are sold as % w/w (mass per mass), so you must also use the density.
```

### CHEM-101 / m2 — body

**Before**

```
For a 32 % HCl, density 1.16 kg/L, the active mass is:
```

**After**

```
For a 32 % w/w HCl, density 1.16 kg/L, the active mass is:
```

### CHEM-101 / m3 — body

_Why:_ The conversion factor is 10, not 100.

**Before**

```
TDS ≈ 0.6 × EC (mS/m × 100).
```

**After**

```
TDS (mg/L) ≈ 0.6 × EC (µS/cm). Because 1 mS/m = 10 µS/cm, that is about 6 × EC in mS/m.
```

## M65

### CHEM-101 / m4 — body

_Why:_ pH = 6.35 + log(3.0 ÷ 1.09) = 6.8 for a closed system.

**Before**

```
- Approximate post-pH = 7.4–7.6 (carbonate buffer)
```

**After**

```
- Approximate post-pH ≈ 6.8 while the CO₂ stays in solution (closed pipe). It recovers towards 7.5 once the CO₂ strips out in an open tank
```

### CHEM-102 / m2 — body

_Why:_ 5 mg/L on 30 mg/L alkalinity is the same proportion as 50 on 300, so it gives the same pH. The example now uses the same dose in both waters.

**Before**

```
adding 5 mg/L HCl drops pH to 5.5.
```

**After**

```
the same 50 mg/L of HCl uses up all of the alkalinity and drops the pH to about 3.
```

## M66

### CHEM-102 / m1 — body

**Before**

```
- Maximum β at pH = pKa (≈ 6.4 for HCO₃⁻ → CO₃²⁻ around pH 6.4)
```

**After**

```
- Maximum β at pH = pKa: about 6.4 for H₂CO₃/HCO₃⁻, and about 10.3 for HCO₃⁻/CO₃²⁻
```

### CHEM-102 / m3 — body

**Before**

```
## Hardness categories (SANS 241)
```

**After**

```
## Hardness categories
```

### CHEM-102 / m3 — body

**Before**

```
- < 75 mg/L: soft (poor lather, geyser-friendly)
```

**After**

```
- < 75 mg/L: soft (lathers easily, geyser-friendly, but can be corrosive)
```

### CHEM-102 / m3 — body (insert after "- > 300: very hard")

**After**

```
These bands are a common classification, in mg/L as CaCO₃. SANS 241-1:2015 sets no limit for hardness.
```

## M67

### CHEM-201 / m3 — body

_Why:_ LSI of −0.5 only follows if calcium is expressed as CaCO₃.

**Before**

```
- Ca 60 mg/L
```

**After**

```
- Ca 60 mg/L as CaCO₃
```

### CHEM-201 / m3 — body (insert after "LSI rises to about +0.8 (mildly scaling).")

**After**

```
The pH values in this example are field estimates. The Puckorius equilibrium formula in m2 gives higher values (about 8.4, 8.75, and 9.05 at 3, 5, and 8 cycles), so always measure the tower pH and use the measured value.
```

## M68

### CHEM-202 / m1 — body

**Before**

```
For recreational water (pools, beaches), faecal coliform / Enterococcus thresholds are higher (e.g., 1 000 cfu/100 mL) reflecting different exposure routes.
```

**After**

```
For natural bathing water (rivers, dams, beaches), guideline levels for faecal indicators are higher than for drinking water, because people swallow far less. Treated pool water is different: like drinking water, it must show no E. coli in 100 mL.
```

### CHEM-202 / m2 — body

**Before**

```
Method APHA 9215, R2A medium, 7 days at 22 °C (or 30 °C).
```

**After**

```
Method APHA 9215, R2A medium, 7 days at 22 °C (or 30 °C). The SANS 241 limit is based on the standard plate count (35–37 °C for 48 hours). R2A counts are higher, so do not compare them directly with the limit.
```

### CHEM-202 / m4 — body

**Before**

```
- Poured into a tray with 49 small wells + 48 large wells
```

**After**

```
- Poured into a tray with 49 large wells + 48 small wells
```

## L1

### POT-101 / m2 — body

**Before**

```
- **Manganese** above 0.1 mg/L stains everything black, and fails SANS 241
```

**After**

```
- **Manganese** above 0.1 mg/L stains everything black. That is the SANS 241 aesthetic limit; the chronic-health limit is 0.4 mg/L
```

## L2

### POT-201 / m2 — body

**Before**

```
Dose 5–60 mg/L as Al₂(SO₄)₃·18H₂O.
```

**After**

```
Dose 5–60 mg/L as product (commercial alum is close to Al₂(SO₄)₃·14H₂O).
```

### POT-201 / m2 — body

**Before**

```
(Module 7 of WRC Ch B7 is dedicated to it)
```

**After**

```
(the WRC Handbook has a chapter on it)
```

## L3

### POT-202 / m1 — module outline

**Before**

```
Anthracite-silica-garnet (1.0 / 0.5 / 0.25 mm)
```

**After**

```
Anthracite-silica-garnet (1.0 / 0.5 / 0.3 mm)
```

## L4

### POT-204 / m3 — body

_Why:_ SANS 241-1:2015 Table 2 footnote c.

**Before**

```
- **Monochloramine** — chronic health, **≤ 3 mg/L**.
```

**After**

```
- **Monochloramine** — chronic health, **≤ 3 mg/L**, which reads as 4,1 mg/L as Cl₂ on a DPD total chlorine test.
```

### POT-204 / m4 — body

**Before**

```
In South Africa, **fluoride, arsenic and nitrate** are the chemicals most likely to cause widespread health problems
```

**After**

```
The standard names **fluoride, arsenic and nitrite** as the chemicals most likely to cause widespread health problems (clause 4.3.5)
```

## L6

### DIS-201 / m1 — module summary

**Before**

```
why pH 7.2 is the disinfection sweet spot
```

**After**

```
why pH 7.0–7.5 is the disinfection sweet spot
```

## L7

### DIS-202 / m2 — body

**Before**

```
(above this, ClO₂ explosive in air)
```

**After**

```
(stronger solutions release ClO₂ gas, which can explode at over about 10 % by volume in air; follow the generator supplier's limit)
```

## L8

### DIS-203 / m5 — body

**Before**

```
Renew canisters and cartridges whenever they are damaged or you can smell chlorine through them.
```

**After**

```
Renew canisters and cartridges by the manufacturer's expiry date, after any use in a leak, and whenever they are damaged. If you smell chlorine through a canister, it has failed: leave the area at once.
```

## L9

### DIS-301 / m2 — body

_Why:_ The equation mixed two published models.

**Before**

```
Empirical correlations like Amy's model:

  TTHM (µg/L) ≈ 0.0412 × (TOC)^1.098 × (Cl₂ dose)^0.152 × (T)^1.388 × (pH-2.6)^1.601 × (Br⁻)^0.068 × (time)^0.265

Don't memorise the formula — use the trend: TOC, T and pH dominate, contact time matters, bromide modifies the species mix.
```

**After**

```
Published empirical models, such as those of Amy and co-workers for the USEPA, predict TTHM from TOC, chlorine dose, temperature, pH, bromide, and time. Each model has its own units and limits, so use the published form if you need a number. For operations, use the trend: TOC, temperature and pH dominate, contact time matters, and bromide changes the species mix.
```

### DIS-301 / m4 — body

**Before**

```
- Use 60 mL vials with no headspace
- Pre-add 4 mg sodium thiosulfate to dechlorinate (stops further THM formation in the bottle)
```

**After**

```
- Use the vials that your laboratory supplies (usually 40 mL glass with a PTFE-lined septum), filled with no headspace
- The vial contains sodium thiosulfate to dechlorinate the sample (stops further THM formation in the bottle)
```

## L10

### DIS-302 / m3 — body

**Before**

```
_SANS 241:2015 is the governing South African standard and should be consulted for the exact local limits; this course uses the WHO provisional values as the working reference._
```

**After**

```
_SANS 241-1:2015 does not list chlorite or chlorate. Clause 4.3.6 refers determinands that it does not list to the WHO guidelines, so the WHO provisional values apply._
```

### DIS-302 / m6 — quiz Q6 explanation

**Before**

```
SANS 241:2015 should be consulted for the exact South African limits.
```

**After**

```
SANS 241-1:2015 does not list either, so the WHO values apply (clause 4.3.6).
```

## L11

### SEW-101 / m2 — body

**Before**

```
Aerated grit chambers (2 min HRT, fine bubble) classify by density.
```

**After**

```
Aerated grit chambers (2 min HRT, coarse-bubble air) classify by density.
```

### SEW-101 / m3 — module summary

**Before**

```
the dis charge licence
```

**After**

```
the discharge licence
```

### SEW-101 / m3 — body

**Before**

```
_Source: Drinking Water Management (DWS 2024); General Authorisation in terms of the National Water Act, 2013 amendment 2024._
```

**After**

```
_Source: Government Notice 665 of 6 September 2013 — General Authorisations in terms of section 39 of the National Water Act (Table 2.1); municipal trade-effluent by-laws._
```

## L12

### SEW-202 / m2 — module outline

**Before**

```
Biogas: 60–65 % CH₄, ~0.5 m³/kg VSS destroyed
```

**After**

```
Biogas: 60–65 % CH₄, 0.45–0.60 m³ CH₄/kg VS destroyed
```

## L14

### SEW-202 / m4 — body

**Before**

```
NO₃ budget: 1 g of NO₃-N reduces ~ 2.86 g BOD (assuming reasonable C:N stoichiometry). If BOD:NO₃ ratio < 4, supplement carbon.
```

**After**

```
NO₃ budget: denitrifying 1 g of NO₃-N has an oxygen equivalent of 2.86 g, and in practice needs about 4 g of BOD. If the BOD:NO₃-N ratio is under 4, supplement carbon.
```

## L18

### COOL-101 / m3 — body

_Why:_ Not relevant to cooling water control.

**Before**

```

- Bromide → ppm range, drives BrO₃ formation under chlorination
```

**After**

```
(deleted)
```

### COOL-301 / m1 — body

**Before**

```
Adding acid (typically H₂SO₄ 32 % or HCl)
```

**After**

```
Adding acid (typically sulfuric or hydrochloric acid)
```

### COOL-301 / m4 — module outline

**Before**

```
Cost per cooled MJ
```

**After**

```
Cost per unit of heat rejected
```

### COOL-301 / m4 — body

**Before**

```
- Total cost per cooled MJ (kg fuel / unit refrigeration)
```

**After**

```
- Total cost per unit of heat rejected (R per MWh, or R per m³ of make-up)
```

## L19

### BOIL-101 / m3 — module summary

_Why:_ The body says no copper or brass.

**Before**

```
copper coil
```

**After**

```
stainless-steel coil
```

## L20

### BOIL-301 / m1 — body

**Before**

```
- N₂ blanket (1–2 psig) over the water surface to exclude O₂
```

**After**

```
- If the boiler cannot be filled completely, keep a nitrogen blanket (about 0.1 bar) over the water surface to exclude O₂
```

### BOIL-301 / m1 — body

**Before**

```
- Hot pressure test
```

**After**

```
- Leak check at operating pressure during the first warm-up
```

## L21

### RO-202 / m1 — body

**Before**

```
2. **Cartridge filter** — 5 µm absolute.
```

**After**

```
2. **Cartridge filter** — 5 µm nominal.
```

### RO-202 / m1 — body

**Before**

```
- Chlorination (booster, high enough to maintain network pressure)
```

**After**

```
- Chlorination of the intake to control biological growth, followed by dechlorination before the membranes
```

### RO-202 / m4 — body

**Before**

```
- Antiscalants are mildly acidic (pH 2–4 typical)
```

**After**

```
- Many antiscalants are acidic (often pH 2–4), but it depends on the product: check the SDS
```

## L22

### EQ-202 / m1 — body

_Why:_ Aligned with m3.

**Before**

```
Slope 90–105 % is healthy. Probe replacement when slope < 90 % despite cleaning.
```

**After**

```
Slope 92–102 % is healthy. Replace the probe when the slope stays under 90 % after cleaning.
```

## L23

### OPS-202 / m3 — body

**Before**

```
Total measurement uncertainty = lab uncertainty + sampling uncertainty.

Sampling can dominate:
- Spatial heterogeneity in distribution network → 20–50 % uncertainty
- Temporal variation → composite vs grab differences
- Operator-to-operator variation → typically < 10 %
```

**After**

```
Total measurement uncertainty combines the laboratory's uncertainty with the sampling uncertainty.

Sampling can dominate. The figures here are illustrative; use your laboratory's own estimates:
- Spatial variation in a distribution network → can reach 20–50 %
- Temporal variation → composite vs grab differences
- Operator-to-operator variation → typically < 10 %
```

## L24

### CHEM-101 / m1 — body

**Before**

```
- Na, K (alkalinity contributors)
```

**After**

```
- Na, K (the counter-ions that balance bicarbonate, chloride, and sulfate)
```

## L27

### DIS-301 / m3 — body (insert before "## Switch primary disinfectant")

_Why:_ The outline promised this section; the body had none.

**After**

```
## Move the chlorine point

Chlorinate after the precursors have been removed. Moving the first chlorine dose from the raw water to after clarification or filtration cuts THM formation, because less NOM is left to react. If you need pre-oxidation for iron, manganese, or algae, use permanganate or ClO₂ in place of chlorine.
```

## L28

### DIS-204 / m3 — body

**Before**

```
`2 mg/L × 50,000 L = 100,000 mg = 100 g`
```

**After**

```
`2 mg/L × 50 000 L = 100 000 mg = 100 g`
```

### DIS-204 / m6 — quiz Q7 explanation

**Before**

```
2 mg/L × 50,000 L
```

**After**

```
2 mg/L × 50 000 L
```

## C7

### EQ-301 / m4 — body

_Why:_ US medical-device regulation removed.

**Before**

```
_Source: ISO 9001 § 10.2; FDA 21 CFR Part 820 §820.100._
```

**After**

```
_Source: ISO 9001 § 10.2 (nonconformity and corrective action)._
```

### POT-204 / m1 — body (insert after "_This course uses SANS 241:2015.")

**After**

```
_The limits in this course are South African. If you work in another country, check your national drinking-water standard._
```

### SEW-101 / m3 — body (insert after "must hold a Water Use Licence (WUL) with site-specific limit")

**After**

```
_These limits are South African. If you work in another country, check your national discharge standard._
```

## C10

### OPS-301 / m2 — body

_Why:_ PAC is reserved for polyaluminium chloride.

**Before**

```
3. Powdered activated carbon (PAC) at the head of the plant — 5–25 mg/L
```

**After**

```
3. Powdered activated carbon at the head of the plant — 5–25 mg/L
```

### EFF-302 / m2 — body

_Why:_ PAC is reserved for polyaluminium chloride.

**Before**

```
**powdered activated carbon (PAC)**
```

**After**

```
**powdered activated carbon**
```

## A-prereq

### DIS-301 — course header

_Why:_ POT-301 (water safety plans) is not what DIS-301 builds on.

**Before**

```
| Prerequisites | DIS-201, POT-301 |
```

**After**

```
| Prerequisites | DIS-201 |
```

### EFF-302 — course header

_Why:_ EFF-201 (paint detackification) is unrelated to this course.

**Before**

```
| Prerequisites | EFF-201 |
```

**After**

```
| Prerequisites | EFF-101, EFF-301 |
```

### COOL-201 — course header

_Why:_ The course builds on water chemistry (alkalinity, hardness, LSI), not on potable treatment.

**Before**

```
| Prerequisites | COOL-101, POT-101 |
```

**After**

```
| Prerequisites | COOL-101, CHEM-102 |
```

### BOIL-101 — course header

_Why:_ The course builds on water chemistry, not on potable treatment.

**Before**

```
| Prerequisites | POT-101 |
```

**After**

```
| Prerequisites | CHEM-101 |
```

### RO-101 — course header

_Why:_ The course builds on water chemistry, not on potable treatment.

**Before**

```
| Prerequisites | POT-101 |
```

**After**

```
| Prerequisites | CHEM-101 |
```

### EQ-201 — course header

**Before**

```
| Prerequisites | POT-201, POT-202 |
```

**After**

```
| Prerequisites | EQ-101, POT-201, POT-202 |
```

### CHEM-202 — course header

**Before**

```
| Prerequisites | none |
```

**After**

```
| Prerequisites | CHEM-101 |
```

### POT-201 — course header

_Why:_ CHEM-101 was a prerequisite for nothing.

**Before**

```
| Prerequisites | POT-101 |
```

**After**

```
| Prerequisites | POT-101, CHEM-101 |
```

### POT-301 — course header

_Why:_ A higher-numbered course was a prerequisite for a lower-numbered one.

**Before**

```
| Prerequisites | POT-204, POT-302 |
```

**After**

```
| Prerequisites | POT-204 |
```

## A-safety

### BOIL-301 / m2 — body

**Before**

```
- Plant emergency plan reviewed and rehearsed before start
```

**After**

```
- Plant emergency plan reviewed and rehearsed before start
- Entry into a drum or furnace is confined-space work: permit, gas test, ventilation, and a standby person
```

## A-tools

### COOL-201 — course header

_Why:_ The course teaches LSI and RSI in m1 but did not link the tool.

**Before**

```
| Linked app tools | Cooling Tower; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm) |
```

**After**

```
| Linked app tools | Cooling Tower; LSI / RSI Index; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Unit Converters (M ↔ N ↔ ppm) |
```

### BOIL-101 — course header

_Why:_ The course does not use LSI/RSI; it should link the Boiler / Steam tool.

**Before**

```
| Linked app tools | LSI / RSI Index; Unit Converters (M ↔ N ↔ ppm) |
```

**After**

```
| Linked app tools | Boiler / Steam; Unit Converters (M ↔ N ↔ ppm) |
```

### EFF-302 — course header

_Why:_ The course teaches pH adjustment for precipitation.

**Before**

```
Dosage Calculator (Cl, ClO₂, Coagulants, Skid); LIMS |
```

**After**

```
Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Acid / Alkali Neutralisation; LIMS |
```

### SEW-302 — course header

_Why:_ The course teaches alkalinity and pH correction.

**Before**

```
LIMS; Dosage Calculator (Cl, ClO₂, Coagulants, Skid) |
```

**After**

```
LIMS; Dosage Calculator (Cl, ClO₂, Coagulants, Skid); Acid / Alkali Neutralisation |
```

## A1

### DIS-203 / m1 — body (insert after "Knowing what exposure feels like helps you catch a leak earl")

_Why:_ Addition A1. Exposure limits: confirm against the Gazette.

**After**

```
### Exposure limits

- **Occupational exposure limits:** the Regulations for Hazardous Chemical Agents, 2021 set 0.2 ppm averaged over 8 hours and 0.8 ppm for short-term exposure
- **Immediately dangerous to life or health (IDLH):** 10 ppm. From this level, only self-contained breathing apparatus protects you
- Most people smell chlorine well under 1 ppm, but the nose tires quickly. Never use smell to judge whether the air is safe
```

### DIS-203 / m1 — body (insert after "A chlorine installation is a regulated facility.")

_Why:_ Addition A1.

**After**

```
Exposure to chlorine at work falls under the **Regulations for Hazardous Chemical Agents, 2021**. A bulk store that could affect the public may also be a major hazard installation under the **Major Hazard Installation Regulations**, which require a risk assessment and an emergency plan. Ask your health and safety officer whether your store is registered.
```

### DIS-203 / m2 — body

_Why:_ Addition A1.

**Before**

```
so a leak cannot trap you away from your gear
```

**After**

```
so a leak cannot trap you away from your gear
- a **fixed chlorine detector** with an audible alarm is fitted in a store that holds drums or several cylinders. Set the first alarm no higher than the short-term exposure limit, and treat every alarm as an instruction to leave
- a large store has a **caustic scrubber**, or an equivalent emergency system, that starts on the detector alarm
```

## A2

### OPS-202 / m1 — body (insert before "## Preservatives")

_Why:_ Addition A2. General sampling practice; SANS 5667 added to the source line.

**After**

```
## Taking a microbiological sample at a tap

1. Choose a clean tap fed directly from the main. Remove any hose, aerator, or filter
2. Disinfect the outlet: flame a metal tap, or wipe a plastic tap with a chlorine or alcohol swab
3. Open the tap fully and flush for 2 to 3 minutes, then reduce to a steady flow
4. Open the sterile bottle only when you are ready. Do not touch the neck or the inside of the cap, and do not rinse the bottle
5. Fill to the mark and leave an air space so that the laboratory can shake the sample
6. Close the bottle, label it, and put it in the cooler at once
7. Measure free chlorine at the same tap and record it on the chain-of-custody form
```

### OPS-202 / m1 — body

**Before**

```
_Source: APHA Standard Methods Pt 1060; SANS 241-2; SANAS R47._
```

**After**

```
_Source: APHA Standard Methods Pt 1060; SANS 5667 (water sampling); SANS 241-2; SANAS R47._
```

## Q4

### DIS-301 / m1 — body

**Before**

```
Becoming a hot topic in chloraminated networks.
```

**After**

```
A growing concern in chloraminated networks.
```

### POT-202 / m1 — body

**Before**

```
A different beast — 0.5–1.0 m
```

**After**

```
A different process — 0.5–1.0 m
```

### POT-202 / m1 — body

**Before**

```
Brilliant for small
```

**After**

```
Well suited to small
```

### SEW-202 / m3 — module summary

**Before**

```
The dance of anoxic + aerobic + anaerobic zones for combined N and P removal.
```

**After**

```
How anoxic, aerobic, and anaerobic zones work together for combined N and P removal.
```

### BOIL-201 / m1 — body

**Before**

```
— saves grief in 5 years when chemistry creeps.
```

**After**

```
— it avoids problems later, when the water chemistry drifts.
```

### BOIL-201 / m3 — module summary

**Before**

```
Mechanical removal then chemical mop-up.
```

**After**

```
Mechanical removal, then chemical removal of the last traces.
```

### BOIL-201 / m3 — body

**Before**

```
## Chemical scavenger (the mop-up)
```

**After**

```
## Chemical scavenger (removes the last traces)
```

### BOIL-201 / m4 — body

**Before**

```
→ eats steel pipes.
```

**After**

```
→ corrodes steel pipes.
```

### EQ-101 — course header

**Before**

```
and the do-not-mess-this-up basics of chemical dosing.
```

**After**

```
and the essential rules of chemical dosing.
```

### CHEM-101 — course header

**Before**

```
and the periodic table's greatest hits for water treatment.
```

**After**

```
and the elements that matter most in water treatment.
```

## Q5

### OPS-301 / m2 — body

**Before**

```
- Capture in LIMS as NC
```

**After**

```
- Capture in LIMS as a non-conformance (NC)
```

### OPS-301 / m2 — body

**Before**

```
Recurring events become CAPA themes
```

**After**

```
Recurring events become corrective and preventive action (CAPA) themes
```

## Format clean-up (C5 and C10)

Applied to every lesson body, summary, outline and quiz after the patches: 43 internal tool IDs replaced with display names, 358 decimal commas changed to decimal points, and 1 comma-thousands changed to a space.

| Module | Tool names | Decimal commas | Thousands |
|---|---|---|---|
| BOIL-202/m2 | 1 | 0 | 0 |
| BOIL-202/m3 | 0 | 8 | 0 |
| BOIL-202/m4 | 2 | 0 | 0 |
| BOIL-202/m5 | 0 | 11 | 0 |
| BOIL-202/m6 | 0 | 16 | 0 |
| COOL-202/m2 | 0 | 3 | 0 |
| COOL-202/m3 | 1 | 0 | 0 |
| COOL-202/m4 | 0 | 8 | 0 |
| COOL-202/m5 | 1 | 20 | 0 |
| COOL-202/m6 | 0 | 20 | 0 |
| COOL-302/m3 | 1 | 13 | 0 |
| COOL-302/m4 | 0 | 1 | 0 |
| COOL-302/m5 | 2 | 2 | 0 |
| COOL-302/m6 | 0 | 18 | 0 |
| DIS-203/m4 | 2 | 0 | 0 |
| DIS-204/m3 | 2 | 0 | 0 |
| DIS-302/m5 | 4 | 0 | 0 |
| EFF-302/m2 | 1 | 7 | 0 |
| EFF-302/m3 | 1 | 2 | 0 |
| EFF-302/m5 | 2 | 1 | 0 |
| EFF-302/m6 | 0 | 17 | 0 |
| POT-203/m3 | 2 | 0 | 0 |
| POT-203/m6 | 0 | 0 | 1 |
| POT-204/m1 | 0 | 1 | 0 |
| POT-204/m3 | 0 | 5 | 0 |
| POT-204/m5 | 2 | 10 | 0 |
| POT-204/m6 | 0 | 9 | 0 |
| POT-301/m5 | 2 | 0 | 0 |
| POT-302/m4 | 1 | 2 | 0 |
| POT-303/m3 | 1 | 0 | 0 |
| POT-303/m5 | 2 | 0 | 0 |
| SEW-203/m2 | 0 | 11 | 0 |
| SEW-203/m3 | 0 | 9 | 0 |
| SEW-203/m4 | 1 | 2 | 0 |
| SEW-203/m5 | 2 | 16 | 0 |
| SEW-203/m6 | 0 | 19 | 0 |
| SEW-204/m1 | 0 | 1 | 0 |
| SEW-204/m2 | 0 | 5 | 0 |
| SEW-204/m3 | 1 | 10 | 0 |
| SEW-204/m4 | 0 | 4 | 0 |
| SEW-204/m5 | 2 | 25 | 0 |
| SEW-204/m6 | 0 | 21 | 0 |
| SEW-302/m1 | 0 | 2 | 0 |
| SEW-302/m2 | 1 | 0 | 0 |
| SEW-302/m3 | 0 | 4 | 0 |
| SEW-302/m5 | 3 | 6 | 0 |
| SEW-302/m6 | 0 | 12 | 0 |
| SEW-303/m3 | 1 | 0 | 0 |
| SEW-303/m4 | 2 | 19 | 0 |
| SEW-303/m5 | 0 | 3 | 0 |
| SEW-303/m6 | 0 | 15 | 0 |
