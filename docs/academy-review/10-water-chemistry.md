# Track: Water Chemistry (`track-chemistry`)

_pH, alkalinity, hardness, microbiology_

4 courses.

- [CHEM-101 — Inorganic Chemistry Basics](#chem-101-inorganic-chemistry-basics)
- [CHEM-102 — pH, Alkalinity & Hardness](#chem-102-ph-alkalinity-hardness)
- [CHEM-201 — Solubility, Saturation & LSI](#chem-201-solubility-saturation-lsi)
- [CHEM-202 — Microbiology Basics](#chem-202-microbiology-basics)

---

## CHEM-101 Inorganic Chemistry Basics

| Field | Value |
|---|---|
| Course id | `c-chem-101` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | none |
| Linked app tools | Unit Converters (M ↔ N ↔ ppm); Acid / Alkali Neutralisation |

**Summary:** The chemistry every operator needs — moles, balances, ions in water and the elements that matter most in water treatment.

**Learning outcomes:**

- Convert mg/L ↔ meq/L ↔ mmol/L
- Balance a precipitation or neutralisation reaction
- Identify the major cations and anions in natural water
- Use the unit converter calc fluently

**Sources cited:**

- WRC Handbook — Ch A3
- Stumm & Morgan — Aquatic Chemistry

### CHEM-101 / m1: Atoms, moles & ions (45 min)

_Module summary:_ A 45-minute refresher pitched at someone who hasn't opened a chem text in 20 years.

_Outline:_

- Atomic mass, moles, Avogadro
- Cations vs anions
- Activity vs concentration

#### Lesson body (300 words)

##### Atoms, moles and Avogadro

Every chemical reaction is a counting exercise. The mole (mol) is chemistry's "dozen": 6.022 × 10²³ particles.

  1 mol of any element = atomic mass in grams

So 1 mol of Na = 23 g; 1 mol of Cl = 35.45 g; 1 mol of NaCl = 58.45 g.

For water treatment, mole-thinking matters because:
- Stoichiometry (acid + base) requires mole ratios
- Concentration units convert via molar mass
- Equivalents (eq/L) need valence

##### Cations vs anions

- **Cations** — positively charged. In water: Na⁺, K⁺, Ca²⁺, Mg²⁺, NH₄⁺, Fe²⁺, Mn²⁺, H⁺
- **Anions** — negatively charged. In water: Cl⁻, SO₄²⁻, HCO₃⁻, NO₃⁻, NO₂⁻, OH⁻, F⁻, CO₃²⁻

A water sample with 100 mg/L Ca, 25 mg/L Mg, 50 mg/L Na, 20 mg/L SO₄, 50 mg/L Cl, 250 mg/L HCO₃ — at first glance just numbers. Convert to meq/L (concentration ÷ equivalent weight) and verify:

  meq cations = meq anions

If they don't balance ± 5 %, sample analysis is wrong. Operators rarely get this wrong; lab errors do.

##### Activity vs concentration

In dilute fresh water, _concentration_ ≈ _activity_. In high-TDS water (cooling water, RO concentrate, seawater), the actual chemical "thermodynamic" activity is lower than the concentration suggests, because of ion-shielding.

For most water-treatment calcs in fresh water, use concentration. For high-TDS work, use activity coefficient corrections (Debye-Hückel approximation).

##### The periodic table's relevant cells

Most water-treatment chemistry involves:
- H, O, N (water + nutrients)
- Ca, Mg (hardness)
- Na, K (the counter-ions that balance bicarbonate, chloride, and sulfate)
- Cl, S (anions, oxidation states)
- Fe, Mn (oxidisable metals)
- C (alkalinity / NOM)

You don't need to memorise the whole table — just the chemistry that affects water.

_Source: WRC Handbook Ch A3; Stumm & Morgan — _Aquatic Chemistry__.

---

### CHEM-101 / m2: Concentration units (45 min)

_Module summary:_ mg/L, ppm, mol/L, eq/L, %w/v — and how to flip between them.

_Outline:_

- mg/L = ppm for dilute aqueous
- M = mol/L = mg/L ÷ MW
- Equivalents and valence n
- Use Hadron Converter calc

#### Lesson body (302 words)

##### mg/L = ppm (in water)

For dilute aqueous solutions, mg/L ≈ ppm (mass/mass) because water density is 1 kg/L.

This breaks down at high concentration; for 100 g/L solutions, mass-mass and mass-volume diverge. For most water-treatment work, just use mg/L.

##### Molarity (M)

  M = mol/L = (mg/L) / (molar mass)

Example: 35 mg/L NaCl = 35 / 58.45 = 0.60 mmol/L = 0.60 × 10⁻³ M.

Useful when you need stoichiometric reasoning (acid-base, oxidation-reduction).

##### Equivalents (eq/L)

  eq/L = (mg/L) / (equivalent weight) = M × valence

Equivalent weight = molar mass / valence.

For Ca²⁺: equivalent weight = 40 / 2 = 20. So 80 mg/L Ca²⁺ = 4 meq/L = 2 mmol/L.

Equivalents are the natural unit for ion-exchange capacity, alkalinity titration, and acid-base calcs.

##### Percent (% w/v)

  1 % w/v = 1 g per 100 mL = 10 g/L = 10 000 mg/L

So a 32 % w/v solution holds 320 g/L. Commercial acids are sold as % w/w (mass per mass), so you must also use the density.

For a 32 % w/w HCl, density 1.16 kg/L, the active mass is:
  1.16 × 0.32 × 1000 = 371 g/L active HCl
  371 / 36.5 = 10.2 M

##### Conversions in practice

Use the Hadron Unit Converter calc to switch between:
- Molarity (M) ↔ ppm (mg/L)
- Normality (N = eq/L) ↔ ppm
- % w/v ↔ ppm

Example: HCl 32 % at density 1.16 → 371 000 mg/L → 10.2 M → 10.2 N (HCl monoprotic).

##### Mistakes to avoid

- Forgetting molar mass when converting M to mg/L
- Using mg/L of HCl as "32 mg/L" when product is 32 % (3 orders of magnitude wrong)
- Conflating moles and equivalents for divalent species

_Source: WRC Handbook Ch A3; Hadron Unit Converter calc._

---

### CHEM-101 / m3: Major ions in water (45 min)

_Module summary:_ Ca, Mg, Na, K | HCO₃, SO₄, Cl, NO₃ — typical ranges and what they tell you.

_Outline:_

- Cation–anion balance
- TDS calculation from ions
- Hardness, alkalinity in disguise

#### Lesson body (329 words)

##### Major ions in natural waters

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
| NO₃⁻ | 0.5–10 | Health if > 11 |

These are the "major-ion" set that defines water character.

##### Cation–anion balance

Sum of meq of cations should equal sum of meq of anions (electroneutrality):

  Ca²⁺/40 × 2 + Mg²⁺/24 × 2 + Na⁺/23 + K⁺/39 = HCO₃⁻/61 + Cl⁻/35.45 + SO₄²⁻/48 × 2 + NO₃⁻/62

(Each ion's mg/L divided by its molar mass × valence.)

If cation meq ≠ anion meq within ± 5 %, lab made an error or analysis is incomplete.

##### TDS calculation from ions

  TDS (mg/L) = sum of major-ion concentrations + silica + minor

For most fresh waters: TDS (mg/L) ≈ 0.6 × EC (µS/cm). Because 1 mS/m = 10 µS/cm, that is about 6 × EC in mS/m. Cation-anion balance verifies the sum.

##### Hardness — what it really is

Hardness = sum of multivalent cations expressed as CaCO₃:

  Hardness (mg/L as CaCO₃) = Ca²⁺/40 × 100 + Mg²⁺/24 × 100

Categories:
- < 75 mg/L: soft
- 75–150: moderately hard
- 150–300: hard
- > 300: very hard

##### Alkalinity — distinct from pH

Alkalinity = capacity to neutralise acid:

  Total alkalinity (mg/L as CaCO₃) = HCO₃⁻ + 2·CO₃²⁻ + OH⁻ (each in mmol/L) × 50

Most natural water alkalinity is HCO₃⁻. Higher pH waters get CO₃²⁻ contribution.

A water with pH 8.3, alkalinity 200, hardness 150 is well-buffered — adding acid to it produces only modest pH change.

_Source: WRC Handbook Ch A3; Stumm & Morgan Ch 4._

---

### CHEM-101 / m4: Worked examples (25 min)

_Module summary:_ Five real-life conversions and balances.

_Outline:_

- HCl 32 % to molarity
- Lime kg/day from acid mg/L
- TDS estimate from EC

#### Lesson body (329 words)

##### Real-life conversions

Five exercises operators do every week:

###### 1. HCl 32 % to molarity
- Product: 32 % w/w, density 1.16 kg/L
- Active mass per L = 1.16 × 0.32 × 1000 = 371 g/L
- Molar mass HCl = 36.5
- Molarity = 371 / 36.5 = 10.2 M

###### 2. Lime kg/day from acid mg/L
- Plant flow: 5 ML/d
- Acid demand (as CaCO₃ equivalent): 50 mg/L
- Daily acid load = 5 000 × 50 = 250 000 g = 250 kg/d as CaCO₃
- Convert to Ca(OH)₂ neutraliser: equivalent weight Ca(OH)₂ = 37; CaCO₃ = 50
- Ratio: 37/50 = 0.74
- Ca(OH)₂ daily = 250 × 0.74 = 185 kg/d
- Adjust for product purity (e.g., 90 %): 185 / 0.9 = 206 kg/d

###### 3. TDS estimate from EC
- EC: 80 mS/m at 25 °C
- TDS factor 0.6 (fresh water): TDS = 0.6 × 800 = 480 mg/L
- Confirm with ion balance if available

###### 4. Alkalinity to pH change
- Add 50 mg/L HCl as CaCO₃ to water with alk 200, pH 8.0
- Net alkalinity post-acid = 150 mg/L
- Approximate post-pH ≈ 6.8 while the CO₂ stays in solution (closed pipe). It recovers towards 7.5 once the CO₂ strips out in an open tank
- Use Hadron LSI calc for accurate computation

###### 5. Polymer dose
- Polymer 1 % w/v stock, density 1.05
- Required field dose: 0.5 mg/L
- Plant flow: 100 m³/h
- Daily mass = 100 × 24 × 0.5 = 1 200 g/d active
- Daily volume of stock = 1 200 / 10 g/L = 120 L/d
- Hourly = 5 L/h pump rate

##### Practice habits

Do conversions every shift. The Hadron Unit Converter calc is your friend, but understand the maths underneath. Operators who can't convert without the calc are vulnerable when the calc isn't available.

_Source: WRC Handbook end-of-chapter exercises; Hadron Unit Converter Calc._

---

## CHEM-102 pH, Alkalinity & Hardness

| Field | Value |
|---|---|
| Course id | `c-chem-102` |
| Level | Foundation |
| Duration | 3 hrs |
| Prerequisites | CHEM-101 |
| Linked app tools | LSI / RSI Index; Acid / Alkali Neutralisation |

**Summary:** The "ABC" trio of water chemistry — what each one is, how they interact, and how to titrate them.

**Learning outcomes:**

- Define pH, alkalinity, hardness rigorously
- Run a 4.5 / 8.3 alkalinity titration
- Run an EDTA hardness titration
- Predict carbonate buffering capacity

**Sources cited:**

- APHA Standard Methods
- WRC Handbook — Ch A3

### CHEM-102 / m1: pH in depth (40 min)

_Module summary:_ Activity, the H₂O auto-ionisation, and the difference between pH and acidity.

_Outline:_

- pH = -log a(H⁺)
- Buffer capacity β
- pH vs acidity (titratable)

#### Lesson body (322 words)

##### pH in depth

pH is defined as:

  pH = −log a(H⁺)

where a(H⁺) is the _activity_ of H⁺ (close to concentration in dilute solution). Range 0–14:

- pH 0 = 1 M H⁺ (strong acid)
- pH 7 = 10⁻⁷ M H⁺ (neutral, pure water)
- pH 14 = 10⁻¹⁴ M H⁺ (strong base)

Each unit is 10× stronger. pH 5 is 100× more acidic than pH 7.

##### Activity and ionic strength

In dilute fresh water, activity ≈ concentration. In high-TDS:
- Activity coefficient < 1
- True activity is lower than concentration measurement
- pH meter reads activity; chemistry uses activity

For routine water work in TDS < 1 000 mg/L, ignore the difference. For RO concentrate, brine, cooling water at high cycles, apply Debye-Hückel correction (or use specialised software).

##### Buffer capacity (β)

A buffer resists pH change when acid or base is added. Quantified as:

  β = dC_acid / dpH

The change in acid (mol/L) per unit pH change. Higher β = more buffering.

In water treatment:
- Carbonate system (HCO₃⁻ ⇌ CO₃²⁻) is the natural buffer
- Maximum β at pH = pKa: about 6.4 for H₂CO₃/HCO₃⁻, and about 10.3 for HCO₃⁻/CO₃²⁻
- At alkalinity 100–200 mg/L as CaCO₃, β is significant — adding 10 mg/L HCl barely shifts pH

##### pH vs acidity (titratable acidity)

- **pH** — instantaneous H⁺ activity
- **Acidity** — how much OH⁻ you need to neutralise

Two waters can have the same pH but very different titratable acidity if they have different alkalinity. This matters for boilers (where carry-over of CO₂ acidity can corrode condensate piping despite "neutral" pH at production).

##### Practical implications

- pH alone tells you nothing about how a water will behave when chemistry is added
- Always know alkalinity and hardness alongside pH
- Buffer capacity dictates how much acid / base you need to dose

_Source: Stumm & Morgan Ch 3; APHA Standard Methods._

---

### CHEM-102 / m2: Alkalinity (45 min)

_Module summary:_ The "ability to neutralise acid" — a mass balance, not a single species.

_Outline:_

- Total alkalinity = HCO₃⁻ + 2·CO₃²⁻ + OH⁻
- Phenolphthalein vs total alkalinity
- Carbonate-bicarbonate-hydroxide split

#### Lesson body (285 words)

##### Alkalinity is not pH

A water at pH 7.0 with alkalinity 300 mg/L is _strongly buffered_; adding 50 mg/L HCl drops pH to ~ 6.5. A water at pH 7.0 with alkalinity 30 mg/L is poorly buffered; the same 50 mg/L of HCl uses up all of the alkalinity and drops the pH to about 3.

Alkalinity is the capacity, pH is the state.

##### Total alkalinity = sum of acid-neutralising species

  Total alk (mg/L as CaCO₃) = (HCO₃⁻ + 2·CO₃²⁻ + OH⁻) × 50 / 1000 × 1000
                             = (HCO₃⁻ in mmol/L + 2·CO₃²⁻ + OH⁻) × 50

Most natural fresh water:
- pH < 8.3: alkalinity = HCO₃⁻
- pH 8.3–10: HCO₃⁻ + CO₃²⁻
- pH > 10: HCO₃⁻ + CO₃²⁻ + OH⁻

##### Phenolphthalein vs total alkalinity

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

This is the classic "Walker test" pattern — useful for diagnosing pH > 8.3 conditions.

##### Carbonate-bicarbonate-hydroxide split

For boilers, pool water and high-pH systems, knowing the split matters because OH⁻ alkalinity is corrosive in boilers (caustic gouging) and scaling in pools.

Most fresh water at pH 7.5–8.3 is essentially all HCO₃⁻; that's the simple case.

_Source: APHA 2320; WRC Handbook Ch A3._

---

### CHEM-102 / m3: Hardness (45 min)

_Module summary:_ Calcium + magnesium expressed as CaCO₃.

_Outline:_

- Total / Ca / Mg hardness
- EDTA titration with EBT indicator
- Carbonate vs non-carbonate

#### Lesson body (309 words)

##### What hardness is

Hardness is the sum of multivalent cations expressed as CaCO₃ equivalents:

  Total hardness = Ca²⁺ + Mg²⁺ (in CaCO₃ units)

In some natural waters, Sr²⁺, Ba²⁺ contribute too, but Ca + Mg dominate.

##### Ca / Mg / total split

Ca and Mg can be measured separately:

- **Total hardness** by EDTA at pH 10 (Eriochrome Black T indicator)
- **Ca hardness** by EDTA at pH 12 (Mg precipitates out, Murexide indicator)
- **Mg hardness** = total − Ca

Ratio Ca:Mg in SA waters typically 1.5:1 to 4:1 depending on geology.

##### Carbonate vs non-carbonate hardness

- **Carbonate hardness** = the portion of hardness associated with HCO₃⁻ alkalinity. Removed by boiling (CaCO₃ precipitates).
- **Non-carbonate hardness** = associated with Cl⁻, SO₄²⁻. Doesn't go away with boiling.

  Non-carbonate hardness = Total hardness − Total alkalinity (when both expressed as CaCO₃, and hardness > alkalinity)

If alkalinity > hardness, all hardness is carbonate.

##### EDTA titration

The standard hardness test:
- Buffer to pH 10 (ammonium hydroxide buffer)
- Add Eriochrome Black T indicator (red in presence of Ca/Mg, blue when removed)
- Titrate with 0.01 M EDTA until colour changes red → blue
- mL EDTA × 1 000 / sample volume = mg/L as CaCO₃

##### Hardness categories

- < 75 mg/L: soft (lathers easily, geyser-friendly, but can be corrosive)
- 75–150: moderately hard
- 150–300: hard (typical SA municipal)
- > 300: very hard (geyser scale, soap waste, washing complaints)

These bands are a common classification, in mg/L as CaCO₃. SANS 241-1:2015 sets no limit for hardness.

##### Why operators care

- Boilers: hardness must approach zero in feedwater
- Cooling water: cycle limit set by hardness × alkalinity (LSI)
- Drinking water: aesthetic threshold 150–300 mg/L
- Reverse osmosis: scaling potential set by hardness in concentrate

_Source: APHA 2340; WRC Handbook Ch A3._

---

### CHEM-102 / m4: Putting it together — LSI (30 min)

_Module summary:_ Use the Hadron LSI calculator to predict scaling vs corrosion.

_Outline:_

- LSI from pH, T, Ca, alk, TDS
- Negative = corrosive, positive = scaling
- Practical cycle limits

#### Lesson body (322 words)

##### Putting it together — LSI

The Langelier Saturation Index integrates pH, alkalinity, hardness, temperature and TDS into a single scaling-corrosion indicator:

  LSI = pH_actual − pH_saturated

where pH_saturated is the pH at which CaCO₃ would precipitate at given Ca, alkalinity, T, TDS:

  pH_s ≈ 9.3 + (Ca log term) + (alkalinity log term) + (T term) + (TDS term)

Hadron LSI calc does the calculation. You provide:
- pH
- Temperature (°C)
- Calcium hardness (mg/L as CaCO₃)
- Total alkalinity (mg/L as CaCO₃)
- Total dissolved solids (mg/L)

Output: LSI value.

##### Reading the LSI

| LSI | Meaning |
|---|---|
| < −2 | Strongly corrosive — pipes dissolve |
| −1 to −2 | Mildly corrosive |
| −0.3 to +0.3 | Balanced |
| +1 to +2 | Mildly scaling |
| > +2 | Strongly scaling |

Most municipal water targets ± 0.3.

##### Practical use

For a cooling tower at 5 cycles:
- Make-up water LSI: −0.5 (corrosive)
- Concentration ×5 → LSI rises to +1.5 (mildly scaling)
- With phosphonate antiscalant: holds in suspension, no actual scale

For a borehole supplying RO:
- Raw LSI +0.8 (scaling risk)
- After acid feed for pre-treatment: LSI 0 (balanced)
- Concentrate at 75 % recovery: LSI back to +1.5 (antiscalant essential)

##### RSI (Ryznar Stability Index)

  RSI = 2 × pH_s − pH_actual

Categories:
- < 5: heavy scale
- 5–6: light scale
- 6–7: balanced
- 7–8: corrosive
- > 8: strong corrosion

LSI and RSI usually point the same way, but they can disagree for water that is close to balance (see COOL-302). RSI gives a more interpretable number for pipe-system design.

##### Use case

Whenever a calculation involves cycling, mixing, or temperature-change-with-stable-chemistry, run LSI. The Hadron LSI calc is the fastest way to predict whether your chemistry stays stable, scales, or corrodes.

_Source: Langelier 1936; Hadron LSI Calc; Nalco Water Handbook Ch 2._

---

## CHEM-201 Solubility, Saturation & LSI

| Field | Value |
|---|---|
| Course id | `c-chem-201` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | CHEM-102 |
| Linked app tools | LSI / RSI Index; Cooling Tower |

**Summary:** Going beyond the index — actual ion-product calculations, solubility products, and what a Stiff-Davis or Puckorius adds.

**Learning outcomes:**

- Calculate ion product vs Ksp
- Apply Stiff-Davis for high-TDS waters
- Apply Puckorius for cooling
- Pick the right index for the application

**Sources cited:**

- Stumm & Morgan
- Nalco Water Handbook

### CHEM-201 / m1: Solubility & Ksp (45 min)

_Module summary:_ Ion product vs solubility product — when precipitation actually starts.

_Outline:_

- CaCO₃ Ksp ≈ 4.5 × 10⁻⁹
- Common-ion effect
- Activity correction

#### Lesson body (320 words)

##### Solubility product (Ksp)

For an ionic solid M_a A_b in water:

  M_a A_b ⇌ a M⁺ + b A⁻
  Ksp = [M⁺]^a × [A⁻]^b

Example: CaCO₃ → Ca²⁺ + CO₃²⁻; Ksp ≈ 4.5 × 10⁻⁹.

If [Ca²⁺] × [CO₃²⁻] < Ksp, the solid dissolves. If > Ksp, the solid precipitates. If = Ksp, equilibrium.

##### Ion product vs Ksp

The actual product of dissolved ion concentrations (ion product, IP) compared to Ksp:

- IP / Ksp = saturation index
- < 1: undersaturated
- = 1: saturated
- > 1: supersaturated (precipitate forms)

LSI is essentially this comparison expressed as log:

  LSI = log(IP / Ksp_eff)

##### Common-ion effect

Adding a common ion suppresses solubility. Example: adding more Ca²⁺ to water saturated with CaCO₃ shifts equilibrium toward precipitation.

In cooling water at 5× cycles, both Ca²⁺ and CO₃²⁻ have concentrated 5× → IP grows as the square (25×) → far more supersaturated than at 1×.

##### Activity correction

In high-TDS water, true thermodynamic activity is lower than concentration:

  a_i = γ_i × C_i

where γ is activity coefficient (< 1 for high ionic strength).

For dilute fresh water, γ ≈ 1.0; for cooling water at 5× cycles, γ might be 0.6–0.7.

This is why high-TDS solubility indices (S&DSI, Stiff-Davis) replace the simple LSI in cooling and brine systems.

##### Solubility limits in practice

| Salt | Ksp | Practical limit (mg/L) at 25 °C |
|---|---|---|
| CaCO₃ | 4.5 × 10⁻⁹ | 50–80 (LSI dependent) |
| CaSO₄·2H₂O | 4.9 × 10⁻⁵ | 2 100 |
| Mg(OH)₂ | 5.6 × 10⁻¹² | 1.4 (at pH 10) |
| BaSO₄ | 1.1 × 10⁻¹⁰ | 2.5 |
| SiO₂ | — | 150 |

The numbers shift with temperature — CaCO₃ becomes _less_ soluble at higher temperature (unusual for salts), which is why hot-water heaters scale.

_Source: Stumm & Morgan Ch 6; Snoeyink & Jenkins — _Water Chemistry__.

---

### CHEM-201 / m2: Indices side-by-side (45 min)

_Module summary:_ LSI, RSI, Puckorius (PSI), Stiff-Davis (S&DSI), Larson-Skold.

_Outline:_

- LSI for fresh water 0–500 mg/L TDS
- S&DSI for high-salinity
- PSI for cooling — practical

#### Lesson body (302 words)

##### Indices side-by-side

Different applications need different indices:

###### LSI (Langelier Saturation Index)
For fresh water with TDS < 500 mg/L. Predicts CaCO₃ scaling.
- LSI > 0: scaling
- LSI < 0: corrosive
- LSI ≈ 0: balanced

###### RSI (Ryznar Stability Index)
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

###### PSI (Puckorius Stability Index)
For cooling water specifically. Adjusts LSI for high-cycle effects:
  pH_eq = 1.465 × log(alk) + 4.54
  PSI = 2pH_s − pH_eq

PSI > 6 → corrosive; < 6 → scaling. Used in modern Nalco-style cooling water assessment.

###### S&DSI (Stiff-Davis Stability Index)
For high-TDS water (> 4 000 mg/L), seawater, brine. Activity-coefficient corrected.

  S&DSI = pH − pH_s − activity_correction

###### Larson-Skold Index
For pipe corrosion (not CaCO₃ scaling). Based on Cl⁻ + SO₄²⁻ vs HCO₃⁻ ratio. > 1.2 = aggressive.

##### Picking the right one

| Application | Index |
|---|---|
| Drinking water | LSI |
| Cooling water | LSI + PSI |
| Boiler | not LSI (use phosphate-pH curve instead) |
| Seawater RO | S&DSI |
| Mining process water | Larson-Skold for pipes |

The Hadron LSI calc gives all four. Compare them; consistent direction = robust answer. Disagreement between indices = water is in a transition regime, dose carefully.

_Source: AWWA M58 — Internal Corrosion Control; Nalco Water Handbook Ch 2; Hadron LSI Calc._

---

### CHEM-201 / m3: Practical cooling-water example (45 min)

_Module summary:_ Run cycles of concentration from 3× to 8× and watch the indices move.

_Outline:_

- LSI vs cycles
- Polymer support strategy
- Acid feed for cycle bump

#### Lesson body (358 words)

##### A real cooling-water example

**Make-up water:**
- pH 7.4
- Ca 60 mg/L as CaCO₃
- Mg 25 mg/L
- Total alkalinity 150 mg/L as CaCO₃
- TDS 350 mg/L
- T 25 °C

LSI at 1× cycle: −0.5 (mildly corrosive — needs corrosion inhibitor).

##### At 3 cycles

- Ca → 180 mg/L
- Alk → 450 mg/L
- TDS → 1 050 mg/L
- pH (rises with alkalinity concentration) → ~ 8.0

LSI rises to about +0.8 (mildly scaling). Manageable with phosphonate.

The pH values in this example are field estimates. The Puckorius equilibrium formula in m2 gives higher values (about 8.4, 8.75, and 9.05 at 3, 5, and 8 cycles), so always measure the tower pH and use the measured value.

##### At 5 cycles

- Ca → 300 mg/L
- Alk → 750 mg/L
- TDS → 1 750 mg/L
- pH → ~ 8.3

LSI ~ +1.5 (scaling). Polymer programme essential. Some operators add acid feed (drop pH 0.3) to keep LSI < 1.

##### At 8 cycles

- Ca → 480
- Alk → 1 200
- TDS → 2 800
- pH → ~ 8.5

LSI ~ +2.2 (heavy scale risk). Acid feed mandatory. Still risky for silica and CaSO₄.

##### Polymer support strategy

At LSI < +1: phosphonate alone (HEDP, ATMP) — typical 5–15 mg/L
At LSI +1 to +2: phosphonate + polyacrylate (e.g. AA-AMPS) — 10–25 mg/L combined
At LSI > +2: aggressive blend + acid feed; consider higher cycles only with full-time chemistry monitoring

##### Acid feed for cycle bump

Adding sulfuric acid (or HCl) reduces alkalinity 1:1 (as CaCO₃ equivalents), drops pH, and lowers LSI:
- Each 0.1 pH drop → 0.1 LSI drop
- Each 50 mg/L alkalinity reduction → ~ 0.2 LSI drop

A 4-cycle tower at LSI +1.5 can hold +0.5 LSI with 50 mg/L acid feed (as CaCO₃ equiv).

##### Trade-off

Acid feed risks localised low pH (corrosion) if pump fails. Use:
- Two pH probes for redundancy
- Safety override on dose
- Backup dose system for critical operations

_Source: Hadron LSI / Cooling Tower calculators; Nalco Water Handbook Ch 18._

---

## CHEM-202 Microbiology Basics

| Field | Value |
|---|---|
| Course id | `c-chem-202` |
| Level | Intermediate |
| Duration | 3 hrs |
| Prerequisites | CHEM-101 |
| Linked app tools | LIMS; Dosage Calculator (Cl, ClO₂, Coagulants, Skid) |

**Summary:** Bacteria, virus and protozoa for the water-plant operator — enough to read a micro report and act on it.

**Learning outcomes:**

- Distinguish coliforms, faecal coliforms, E. coli
- Understand HPC and what it means
- Recognise Legionella risk in cooling
- Read an MPN report

**Sources cited:**

- APHA Standard Methods Pt 9000
- WHO Guidelines for Drinking-water Quality

### CHEM-202 / m1: Indicator organisms (45 min)

_Module summary:_ Why coliforms ≠ pathogens but still drive the water industry.

_Outline:_

- Total coliforms vs faecal vs E. coli
- Limitations of indicators
- Recreational vs drinking

#### Lesson body (316 words)

##### Why coliforms ≠ pathogens

The original water-treatment microbiology was disease-focused — looking for cholera, typhoid, dysentery directly. But these pathogens are hard to detect (low numbers, specialised media, slow).

Coliforms — a much larger group of intestinal bacteria — are present in much higher numbers when faecal contamination occurs, and they're easy to grow on standard media. So the industry settled on coliforms as **indicators**: not the pathogens themselves, but a reliable warning sign.

##### The coliform hierarchy

###### Total coliforms (TC)
Lactose-fermenting Gram-negative rods. Includes _E. coli_, _Klebsiella_, _Citrobacter_, _Enterobacter_. Found everywhere — soil, plants, surface water, intestinal tract. Detection in finished water = "anything could be wrong" — broad indicator.

###### Faecal coliforms (FC)
Sub-set of TC that grows at 44 °C (vs 35 °C TC). More specific to intestinal origin.

###### E. coli
Sub-set of FC. Specific to mammalian / bird intestines. Detection = recent faecal contamination.

| Indicator | What it signals |
|---|---|
| TC > 10 cfu/100 mL | Treatment failure or distribution issue |
| FC present | Faecal contamination, recent or via warm-blooded source |
| E. coli present | Recent faecal contamination, public-health risk |

##### Limitations of indicators

- Cryptosporidium, viruses, some pathogens don't correlate well with coliform numbers (more chlorine-resistant)
- Modern molecular tests (PCR, viability indicators) emerging but not yet standard
- "Indicator absence" doesn't guarantee "pathogen absence"

##### When indicators are enough

For routine drinking-water monitoring, the indicator system works. For incident investigation, supplement with direct pathogen testing (if available).

##### Recreational vs drinking water

For natural bathing water (rivers, dams, beaches), guideline levels for faecal indicators are higher than for drinking water, because people swallow far less. Treated pool water is different: like drinking water, it must show no E. coli in 100 mL. For drinking water, zero tolerance for E. coli.

_Source: APHA 9000-9999; SANS 241:2015 § 5; WHO Guidelines._

---

### CHEM-202 / m2: Heterotrophic plate count (30 min)

_Module summary:_ A general "biomass" indicator, not a health risk per se.

_Outline:_

- HPC method (R2A, plate count)
- Trends matter more than absolute
- SANS 241 limit 1000 cfu/mL

#### Lesson body (309 words)

##### What HPC tells you

Heterotrophic Plate Count = total culturable aerobic and facultative anaerobic bacteria at standard incubation. Method APHA 9215, R2A medium, 7 days at 22 °C (or 30 °C). The SANS 241 limit is based on the standard plate count (35–37 °C for 48 hours). R2A counts are higher, so do not compare them directly with the limit.

##### What HPC doesn't tell you

- Identity of bacteria (just total count)
- Pathogen presence (HPC organisms are mostly harmless saprophytes)
- Recent faecal contamination (better tracked by E. coli)

##### Why operators care

HPC is the **trend** indicator. A water plant whose HPC is consistently below 100 cfu/mL has good biological control. A plant whose HPC drifts upward over months — say 100 → 500 → 1 500 — is biofilm-fouling somewhere.

SANS 241 limit: 1 000 cfu/mL. Many utilities target 100 or below.

##### Causes of rising HPC

- Biofilm growth on pipework, tank walls
- Inadequate disinfection (residual too low, too short contact time)
- Contamination from pipe repair, tank cleaning
- Algae bloom releasing biodegradable carbon
- High TOC (organic carbon) feeding bacteria growth

##### Reading HPC numbers

Single-event spikes are common (sample contamination, lab variability). Consistent rise over multiple months = real signal.

Track per location: source, post-coag, post-filter, clear well, distribution at 1 km, distribution at 50 km. Identify where HPC rises — that's where biofilm lives.

##### What to do

- Boost residual chlorine where HPC rising
- Schedule reservoir / tank cleaning
- Investigate pipe biofilm with pigging or chemical clean
- Reduce TOC at source if possible

##### R2A medium

R2A is "low-nutrient" medium — slow-growing oligotrophs (typical drinking-water bacteria) prefer it. Higher-nutrient media (e.g., plate count agar) underestimate HPC because oligotrophs don't grow well.

_Source: APHA 9215; SANS 241:2015 § 5; AWWA M48 — Water Quality Surveillance._

---

### CHEM-202 / m3: Legionella & cooling (45 min)

_Module summary:_ Legionella pneumophila — what kills it, and the inspection regime.

_Outline:_

- Aerosol generation in cooling towers
- 35 °C bath the danger zone
- Risk assessment per OSHA / HSE L8

#### Lesson body (292 words)

##### Legionella — the cooling-tower bacterium

_Legionella pneumophila_ causes Legionnaires' disease — pneumonia with 10–25 % mortality in untreated cases. The bacterium grows in warm water, especially in:
- Cooling towers (35–45 °C)
- Hot-water systems (35–55 °C)
- Spa and pool plumbing
- Decorative fountains

##### Aerosol generation = transmission

Inhalation of small droplets (1–5 µm) carrying Legionella infects the alveoli. Cooling towers naturally generate aerosols via drift. Estimated infectious dose: < 100 cfu inhaled.

##### High-risk zones

- 35 °C tower bath water
- Stagnant zones in piping
- Biofilm on tower fill
- Sediment at tank bottom
- Inactive piping after layoffs

##### Risk assessment per OHS / SANS 893

SANS 893 (similar to UK HSE L8) requires:
- Annual written risk assessment
- Routine monitoring (Legionella culture or PCR, monthly to quarterly)
- Documented control programme
- Trained competent person
- Action plan if Legionella > thresholds

Action thresholds:
- < 100 cfu/L: routine monitoring continues
- 100–1 000 cfu/L: enhanced monitoring + biocide review
- 1 000–10 000 cfu/L: shock biocide + investigation
- > 10 000 cfu/L: shock biocide + immediate notification + suspect source

##### Prevention

- Maintain free chlorine residual 0.5+ mg/L or equivalent biocide
- Eliminate stagnation (deadlegs, intermittent operation)
- Annual mechanical clean of cooling tower fill + basin
- Drift eliminator in good condition
- Monthly biocide rotation (oxidising + non-oxidising)
- Periodic shock chlorination (5–10 mg/L for 4 h)

##### Outbreak history

Outbreaks worldwide have been traced to cooling towers, hospital hot-water systems, and spa pools. Each becomes a major public-health investigation, and the system involved is shut down, disinfected, and often rebuilt. POT-303 covers Legionella control in depth.

_Source: SANS 893; OHS Act § 11; HSE L8 ACoP (UK)._

---

### CHEM-202 / m4: Reading a micro report (30 min)

_Module summary:_ MPN, CFU, IDEXX Quanti-Tray.

_Outline:_

- MPN tables
- CFU per 100 mL or per mL
- How to flag in LIMS

#### Lesson body (330 words)

##### How an MPN report looks

For Total Coliforms or E. coli, a typical SANS 241 report includes:

| Sample ID | Location | Date | TC (cfu/100 mL) | E. coli (cfu/100 mL) | Method | Result |
|---|---|---|---|---|---|---|
| HAD-26-0421-001 | Distribution Z3 | 21 Apr 2026 | 0 | 0 | SANS 5221 | PASS |
| HAD-26-0421-002 | Distribution Z4 | 21 Apr 2026 | 12 | 0 | SANS 5221 | OPERATIONAL FAIL (TC > 10) |

##### MPN vs CFU

Two enumeration methods:

###### Most Probable Number (MPN)
Statistical method based on dilution series + presence/absence reading. Common with IDEXX Quanti-Tray (commercial product) — incubate, count positive wells, look up MPN value from table.

###### Colony-Forming Units (CFU)
Direct counting of colonies on filter membrane after incubation. More precise at low counts.

Both report as "X per 100 mL" for water samples.

##### IDEXX Quanti-Tray

Commercial system widely used:
- 100 mL sample mixed with reagent
- Poured into a tray with 49 large wells + 48 small wells
- Sealed and incubated 24 h
- Yellow wells = TC; yellow + fluorescent = E. coli (using Colilert reagent)
- Count + look up MPN

Range: 0–2 419 MPN/100 mL. Above that, dilute and re-test.

##### Reporting in LIMS

The Hadron LIMS Results module flags:
- Detected E. coli in TC-target sample → red OUT-OF-SPEC chip
- TC > 10 cfu in distribution → orange OPERATIONAL chip (SANS 241 limit)
- HPC > 1 000 → orange chip
- All clear → green PASS chip

Sample-level audit trail tracks who collected, who analysed, who reviewed, who authorised.

##### What to report to whom

- Internal: every result in LIMS
- Manager: any abnormal result within hours
- Regulator: SANS 241 acute-health exceedances, within the time set in your incident management protocol
- Public-health authority: same as regulator for E. coli, or for a cyanotoxin detection

_Source: APHA 9221, 9223; IDEXX Quanti-Tray manual; SANS 5221._

---

