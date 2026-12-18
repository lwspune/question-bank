import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and Determination of Molar Mass",
  title: "Colligative Properties and Molar Mass",
  oneLineDefinition:
    "The four colligative properties (relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, osmotic pressure), the formula for each, how each gives the molar mass of a solute, and isotonic solutions and reverse osmosis.",
  whyItMatters:
    "50 questions, the biggest page of the chapter, all from UP Board papers: 10 in 2023, 15 in 2024, 9 in 2025 and 16 in 2026. Every year the board asks a molar mass from a colligative property: from the lowering of vapour pressure (2024, 2025, and the expression in 2026), from the elevation of boiling point (2023), from the depression of freezing point (2023, and twice in 2026) and of a protein from its osmotic pressure (2024, and three times in 2026). Ethylene glycol in water for the depression and the freezing point came in 2024 and 2026; the osmotic pressure of a urea or glucose solution in 2023 and 2025; the definitions of Kb, Kf and osmotic pressure, isotonic solutions and reverse osmosis in long answers. Nine are one-mark MCQs, two of them assertion-reason items in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcso-rlvp",
      name: "The four colligative properties; lowering of vapour pressure and molar mass",
      intuition:
        "Four properties of a dilute solution care only about how many solute particles are present, not what they are. All four grow from one root: a solute that cannot evaporate pulls the solvent's vapour pressure down. Divide that drop by the pure solvent's value and you get the solute's mole fraction, and from there you can work back to the solute's molar mass.",
      definition:
        "- **Colligative properties:** properties that depend only on how many solute particles there are compared with all the particles present, whatever those particles are. NCERT lists four: relative lowering of vapour pressure, depression of freezing point, elevation of boiling point and osmotic pressure.\n" +
        "- **Relative lowering of vapour pressure** = \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2 = \\dfrac{n_2}{n_1 + n_2}\\) (Raoult). It has no unit.\n" +
        "- **Molar mass, one step a line:**\n" +
        "- For a dilute solution \\(n_2 \\ll n_1\\), so \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\dfrac{n_2}{n_1}\\).\n" +
        "- Put \\(n_2 = \\dfrac{w_2}{M_2}\\) and \\(n_1 = \\dfrac{w_1}{M_1}\\): \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\dfrac{w_2 \\times M_1}{M_2 \\times w_1}\\).\n" +
        "- So \\(M_2 = \\dfrac{w_2 \\times M_1 \\times p_1^{\\circ}}{w_1 \\times (p_1^{\\circ} - p_1)}\\).\n" +
        "- Only these four are colligative properties. Surface tension and density are not on the list.",
      formula: {
        label: "Relative lowering of vapour pressure",
        latex: "\\frac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\frac{n_2}{n_1 + n_2} \\approx \\frac{w_2 \\times M_1}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_1\\)", meaning: "vapour pressure of the pure solvent and of the solution" },
          { symbol: "\\(w_1, M_1\\)", meaning: "mass and molar mass of the solvent" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "Pure toluene (molar mass 92 g mol⁻¹) has a vapour pressure of 0.400 bar at a certain temperature. When 3.0 g of a non-volatile solute is dissolved in 92 g of toluene, the vapour pressure falls to 0.392 bar. Calculate the molar mass of the solute.",
        steps: [
          "Given: \\(p_1^{\\circ} = 0.400\\) bar, \\(p_1 = 0.392\\) bar, \\(w_2 = 3.0\\) g, \\(w_1 = 92\\) g, \\(M_1 = 92\\) g mol⁻¹.",
          "Formula: \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\dfrac{w_2 \\times M_1}{M_2 \\times w_1}\\).",
          "Substitution: \\(\\dfrac{0.400 - 0.392}{0.400} = \\dfrac{3.0 \\times 92}{M_2 \\times 92}\\), so \\(0.02 = \\dfrac{3.0}{M_2}\\).",
          "\\(M_2 = \\dfrac{3.0}{0.02} = 150\\) g mol⁻¹.",
        ],
        answer: "150 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A pure solvent has a vapour pressure of 60.0 kPa. A solution of a non-volatile solute in it has a solute mole fraction of 0.05. Find the vapour pressure of the solution.",
        steps: ["Relative lowering = \\(x_2\\) = 0.05.", "\\(p_1 = 60.0 \\times (1 - 0.05)\\)."],
        answer: "57.0 kPa",
      },
      practiceSet: [
        { prompt: "List the four colligative properties.", answer: "Osmotic pressure, relative lowering of vapour pressure, depression of freezing point and elevation of boiling point" },
        { prompt: "A solution has 0.1 mol of a non-volatile solute in 4.9 mol of water. What is the relative lowering of vapour pressure?", answer: "\\(\\dfrac{0.1}{0.1 + 4.9} = 0.02\\)" },
        { prompt: "How many moles of a non-volatile solute must be dissolved in 9 mol of water to bring its vapour pressure down to 90% of the pure value?", answer: "\\(0.10 = \\dfrac{n_2}{9 + n_2}\\), so \\(n_2 = 1\\) mol" },
      ],
      pyqExampleId: "fdbbc844-9199-4f5a-9db5-4a321638b316",
      traps: [
        {
          title: "Dividing the lowering by the wrong pressure",
          body: "The relative lowering is \\(\\dfrac{p^{\\circ} - p}{p^{\\circ}}\\), divided by the PURE solvent's vapour pressure. An MCQ option with \\(p\\) in the denominator is a trap.",
        },
        {
          title: "A percentage fall read as the solution's pressure",
          body: "'Reduced to 80%' means \\(p = 0.80\\,p^{\\circ}\\), so the relative lowering is 0.20, not 0.80.",
        },
        {
          title: "Not saying the solution is dilute",
          body: "Replacing \\(n_1 + n_2\\) by \\(n_1\\) is allowed only because \\(n_2 \\ll n_1\\). Write that line in a derivation; it carries a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-boiling",
      name: "Elevation of boiling point",
      intuition:
        "A liquid boils when its vapour pressure reaches the outside pressure. A solute has pulled the vapour pressure down at every temperature, so the solution has to be heated a little more before it boils. How much more depends on the molality and on a constant that belongs to the solvent alone.",
      definition:
        "- Water boils at 373.15 K because there its vapour pressure is 1.013 bar (1 atmosphere). The solute keeps the vapour pressure below 1.013 bar at that temperature, so the solution must be heated past the solvent's boiling point \\(T_b^{\\circ}\\) to a higher \\(T_b\\). The rise \\(\\Delta T_b = T_b - T_b^{\\circ}\\) is the elevation of boiling point. 1 mol of sucrose in 1000 g of water boils at 373.52 K.\n" +
        "- In a dilute solution the rise is proportional to the molality: \\(\\Delta T_b = K_b\\,m\\). NCERT gives \\(K_b\\) three names: **boiling point elevation constant**, **molal elevation constant**, **ebullioscopic constant**. It is the elevation for a 1 molal solution, unit K kg mol⁻¹: water 0.52, benzene 2.53, chloroform 3.63, ethanol 1.20.\n" +
        "- **Molar mass:** \\(m = \\dfrac{w_2 \\times 1000}{M_2 \\times w_1}\\), so \\(M_2 = \\dfrac{1000 \\times w_2 \\times K_b}{\\Delta T_b \\times w_1}\\).\n" +
        "- \\(K_b = \\dfrac{R \\times M_1 \\times T_b^2}{1000 \\times \\Delta_{\\text{vap}}H}\\): it depends on the solvent only.\n" +
        "- **Why salt water boils higher and freezes lower:** the dissolved ions lower the vapour pressure, so the solution must be heated more to boil and cooled more before its vapour pressure meets that of ice.\n" +
        "- **Molar elevation constant** (asked in 2023): the elevation for 1 mol of solute in 100 g of solvent, ten times \\(K_b\\). The present NCERT book does not use it.",
      formula: {
        label: "Elevation of boiling point",
        latex: "\\Delta T_b = K_b\\,m, \\qquad M_2 = \\frac{1000 \\times w_2 \\times K_b}{\\Delta T_b \\times w_1}",
      },
      authoredExample: {
        prompt: "2.5 g of a non-volatile solute dissolved in 125 g of chloroform raises its boiling point by 0.363 K. \\(K_b\\) for chloroform is 3.63 K kg mol⁻¹. Calculate the molar mass of the solute.",
        steps: [
          "Given: \\(w_2 = 2.5\\) g, \\(w_1 = 125\\) g, \\(\\Delta T_b = 0.363\\) K, \\(K_b = 3.63\\) K kg mol⁻¹.",
          "Formula: \\(M_2 = \\dfrac{1000 \\times w_2 \\times K_b}{\\Delta T_b \\times w_1}\\).",
          "Substitution: \\(M_2 = \\dfrac{1000 \\times 2.5 \\times 3.63}{0.363 \\times 125} = \\dfrac{9075}{45.375}\\).",
          "\\(M_2 = 200\\) g mol⁻¹.",
        ],
        answer: "200 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "Find the boiling point of a 0.25 m aqueous solution of urea. (\\(K_b\\) for water = 0.52 K kg mol⁻¹; water boils at 373.15 K)",
        steps: ["\\(\\Delta T_b = K_b\\,m = 0.52 \\times 0.25 = 0.13\\) K.", "\\(T_b = 373.15 + 0.13\\)."],
        answer: "373.28 K",
      },
      practiceSet: [
        { prompt: "\\(K_b\\) for ethanol is 1.20 K kg mol⁻¹. By how much does a 0.5 m solution of a non-volatile solute in ethanol boil above pure ethanol?", answer: "\\(1.20 \\times 0.5 = 0.60\\) K" },
        { prompt: "More solute is added to a dilute solution. What happens to \\(K_b\\)?", answer: "Nothing: \\(K_b\\) depends only on the solvent; \\(\\Delta T_b\\) grows with the molality" },
        { prompt: "How is the molar elevation constant related to the molal elevation constant?", answer: "It is ten times \\(K_b\\), since 1 mol in 100 g of solvent is ten times as concentrated as 1 mol in 1000 g" },
      ],
      pyqExampleId: "969d9962-d930-49db-b994-30b0053af2c7",
      traps: [
        {
          title: "Stopping at the elevation",
          body: "When the paper asks for the boiling point, add \\(\\Delta T_b\\) to the solvent's boiling point and give the unit K.",
        },
        {
          title: "Defining Kb without '1 molal'",
          body: "\\(K_b\\) is the elevation for a solution of molality 1 (1 mol of solute in 1 kg of solvent). A definition that leaves out the 1 kg is incomplete.",
        },
        {
          title: "Equal percentages are not equal particles",
          body: "For 1% solutions, compare particles per gram: ions per formula unit divided by molar mass. A salt with more ions but a much larger molar mass can give fewer particles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-freezing",
      name: "Depression of freezing point",
      intuition:
        "Freezing happens when the liquid and the solid have equal vapour pressures. With a solute dissolved, the liquid's vapour pressure is smaller, so you must cool further before the two agree. Ethylene glycol in a car radiator uses exactly this to stop the water freezing in winter.",
      definition:
        "- At the freezing point the liquid and the solid solvent have the same vapour pressure. The solute holds the liquid's vapour pressure down, so that match comes only at a lower temperature. The fall \\(\\Delta T_f = T_f^{\\circ} - T_f\\) is the depression of freezing point.\n" +
        "- In a dilute solution the fall is proportional to the molality: \\(\\Delta T_f = K_f\\,m\\). NCERT gives \\(K_f\\) three names: **freezing point depression constant**, **molal depression constant**, **cryoscopic constant**. Unit K kg mol⁻¹: water 1.86, benzene 5.12 (freezes at 278.6 K), acetic acid 3.90.\n" +
        "- **Molar mass:** \\(M_2 = \\dfrac{K_f \\times w_2 \\times 1000}{\\Delta T_f \\times w_1}\\); for a given mass of solute in a given mass of solvent, \\(\\Delta T_f\\) is inversely proportional to \\(M_2\\).\n" +
        "- \\(K_f = \\dfrac{R \\times M_1 \\times T_f^2}{1000 \\times \\Delta_{\\text{fus}}H}\\), where \\(T_f\\) is the freezing point of the pure solvent in kelvin.\n" +
        "- A 35% (v/v) solution of ethylene glycol, used as an antifreeze in cars, lowers the freezing point of water to 255.4 K.",
      formula: {
        label: "Depression of freezing point",
        latex: "\\Delta T_f = K_f\\,m, \\qquad M_2 = \\frac{K_f \\times w_2 \\times 1000}{\\Delta T_f \\times w_1}",
      },
      authoredExample: {
        prompt: "3.0 g of urea (molar mass 60 g mol⁻¹) goes into 200 g of water. At what temperature does the solution freeze? (Take \\(K_f\\) of water as 1.86 K kg mol⁻¹; pure water freezes at 273.15 K)",
        steps: [
          "Given: \\(w_2 = 3.0\\) g, \\(M_2 = 60\\) g mol⁻¹, \\(w_1 = 200\\) g = 0.200 kg.",
          "Molality: \\(m = \\dfrac{3.0/60}{0.200} = \\dfrac{0.05}{0.200} = 0.25\\) mol kg⁻¹.",
          "Formula: \\(\\Delta T_f = K_f\\,m = 1.86 \\times 0.25 = 0.465\\) K.",
          "\\(T_f = 273.15 - 0.465 = 272.685\\) K.",
        ],
        answer: "About 272.69 K (a depression of 0.465 K)",
      },
      selfCheckExample: {
        prompt: "By how much is the freezing point of acetic acid lowered in a 0.4 m solution of a non-volatile non-electrolyte? (\\(K_f\\) for acetic acid = 3.90 K kg mol⁻¹)",
        steps: ["\\(\\Delta T_f = K_f\\,m = 3.90 \\times 0.4\\)."],
        answer: "1.56 K",
      },
      practiceSet: [
        { prompt: "On which properties of the solvent does \\(K_f\\) depend?", answer: "The solvent's enthalpy of fusion, its freezing point in kelvin and its molar mass (R is a constant)" },
        { prompt: "Why is ethylene glycol added to the water in a car radiator?", answer: "It lowers the freezing point of the water (a 35% v/v solution freezes at 255.4 K), so the water does not freeze in winter" },
        { prompt: "A solution freezes at −0.5 °C. What is \\(\\Delta T_f\\) in kelvin?", answer: "0.5 K: a temperature difference is the same in °C and in K" },
      ],
      pyqExampleId: "70f59aac-0797-47e9-96aa-c791180aefff",
      traps: [
        {
          title: "Giving the depression as the freezing point",
          body: "\\(\\Delta T_f\\) is a fall. Subtract it from the solvent's freezing point (273.15 K for water). An aqueous solution never freezes above 273.15 K.",
        },
        {
          title: "No Kf printed in the paper",
          body: "If the question gives no \\(K_f\\) for water, write the value you are taking from the NCERT table before you use it, so the examiner sees where the number came from.",
        },
        {
          title: "Using water's Kf for another solvent",
          body: "Benzene, acetic acid and water each have their own \\(K_f\\). Read which solvent the question names.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-osmotic",
      name: "Osmosis and osmotic pressure",
      intuition:
        "Put a membrane with tiny holes between water and a sugar solution. Water molecules slip through the holes, sugar molecules cannot, so water flows into the solution. The extra push on the solution that just stops this flow is its osmotic pressure. It behaves like a gas law: more particles per litre and a higher temperature mean a bigger push.",
      definition:
        "- **Semipermeable membrane:** lets small solvent molecules through but hinders bigger solute molecules.\n" +
        "- **Osmosis:** the flow of solvent through a semipermeable membrane from pure solvent (or a dilute solution) into a solution (or a more concentrated one). Solvent always flows from lower to higher concentration.\n" +
        "- **Osmotic pressure (π):** the extra pressure that has to be put on a solution to stop osmosis, that is, to stop solvent passing through the membrane into it. It depends on the number of solute molecules, not their identity, so it is a colligative property.\n" +
        "- For dilute solutions \\(\\pi = CRT\\), with C the MOLARITY. Some papers call R here the solution constant, S; it is the gas constant, 0.0821 L atm K⁻¹ mol⁻¹ or 0.083 L bar K⁻¹ mol⁻¹.\n" +
        "- Osmosis at home: a limp carrot turns firm again in water, and salted meat keeps because bacteria on it lose water and die.\n" +
        "- **Assertion-reason, the four codes as UP Board prints them (2026):** (A) Both assertion and reason are true and the reason is the correct explanation of assertion. (B) Both assertion and reason are true but the reason is not the correct explanation of assertion. (C) Assertion is correct but reason is wrong. (D) Assertion is wrong but reason is correct.",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi = CRT = \\frac{n_2}{V}RT",
        symbols: [
          { symbol: "\\(C\\)", meaning: "molarity, moles of solute per litre of solution" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
          { symbol: "\\(R\\)", meaning: "gas constant (the solution constant S)" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the osmotic pressure of a 3.6% (w/v) aqueous glucose solution at 17 °C. (Molar mass of glucose 180 g mol⁻¹, R = 0.0821 L atm K⁻¹ mol⁻¹)",
        steps: [
          "3.6% (w/v) means 3.6 g in 100 mL, that is 36 g per litre.",
          "Molarity: \\(C = \\dfrac{36}{180} = 0.2\\) mol L⁻¹; \\(T = 17 + 273 = 290\\) K.",
          "Formula: \\(\\pi = CRT\\).",
          "Substitution: \\(\\pi = 0.2 \\times 0.0821 \\times 290 = 4.76\\) atm.",
        ],
        answer: "About 4.76 atm",
      },
      selfCheckExample: {
        prompt: "Find the osmotic pressure of a 0.05 M urea solution at 400 K. (R = 0.083 L bar K⁻¹ mol⁻¹)",
        steps: ["\\(\\pi = CRT = 0.05 \\times 0.083 \\times 400\\)."],
        answer: "1.66 bar",
      },
      practiceSet: [
        { prompt: "Which has the higher osmotic pressure at the same temperature: 0.1 M glucose or 0.1 M sucrose?", answer: "Neither: both are non-electrolytes at the same molarity, so their osmotic pressures are equal" },
        { prompt: "A raw mango shrivels in concentrated salt solution. Name the process and say which way the water moves.", answer: "Osmosis: water moves out of the mango into the more concentrated salt solution" },
        { prompt: "In \\(\\pi = CRT\\), is C the molarity or the molality?", answer: "The molarity" },
      ],
      pyqExampleId: "35560247-15b9-482e-b9c8-8d00c43d7ecb",
      traps: [
        {
          title: "Temperature in °C or volume in mL",
          body: "Change °C to kelvin (add 273) and mL to litres before substituting. 27 in place of 300 makes the answer about eleven times too small.",
        },
        {
          title: "Picking (B) when the reason is the explanation",
          body: "In an assertion-reason item, test the reason with 'because': if 'assertion, because reason' is a correct explanation, the code is (A), not (B).",
        },
        {
          title: "Molality in the osmotic pressure formula",
          body: "Osmotic pressure uses MOLARITY. The other three colligative properties use molality.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-osmotic-molar",
      name: "Molar mass from osmotic pressure",
      intuition:
        "Proteins and polymers have huge molar masses, so a few grams give only a tiny number of moles. That tiny amount barely moves the boiling or freezing point, but it still produces an osmotic pressure large enough to measure, and at room temperature, which a protein can survive.",
      definition:
        "- **Derivation, one step a line:**\n" +
        "- For a dilute solution \\(\\pi = CRT = \\dfrac{n_2}{V}RT\\), V in litres.\n" +
        "- With \\(w_2\\) g of solute of molar mass \\(M_2\\): \\(n_2 = \\dfrac{w_2}{M_2}\\), so \\(\\pi V = \\dfrac{w_2 RT}{M_2}\\).\n" +
        "- Hence \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\).\n" +
        "- **Why this method for proteins and polymers:** the pressure is measured around room temperature; it uses molarity, not molality; its size is large even for very dilute solutions; proteins and other biomolecules are generally unstable when heated, and polymers dissolve poorly.",
      formula: {
        label: "Molar mass from osmotic pressure",
        latex: "M_2 = \\frac{w_2\\,R\\,T}{\\pi\\,V}",
        symbols: [
          { symbol: "\\(w_2\\)", meaning: "mass of solute in grams" },
          { symbol: "\\(V\\)", meaning: "volume of solution in litres" },
          { symbol: "\\(\\pi\\)", meaning: "osmotic pressure, in the pressure unit of R" },
        ],
      },
      authoredExample: {
        prompt: "A 150 mL aqueous solution holds 0.75 g of a synthetic polymer and shows an osmotic pressure of 1.66 × 10⁻³ bar at 310 K. Using R = 0.083 L bar K⁻¹ mol⁻¹, work out the polymer's molar mass.",
        steps: [
          "Given: \\(w_2 = 0.75\\) g, \\(V = 150\\) mL = 0.150 L, \\(T = 310\\) K, \\(\\pi = 1.66 \\times 10^{-3}\\) bar.",
          "Formula: \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\).",
          "Substitution: \\(M_2 = \\dfrac{0.75 \\times 0.083 \\times 310}{1.66 \\times 10^{-3} \\times 0.150} = \\dfrac{19.30}{2.49 \\times 10^{-4}}\\).",
          "\\(M_2 = 7.75 \\times 10^{4}\\) g mol⁻¹.",
        ],
        answer: "7.75 × 10⁴ g mol⁻¹ (77 500 g mol⁻¹)",
      },
      selfCheckExample: {
        prompt: "A 0.5 L solution has an osmotic pressure of 0.0415 bar at 250 K. How many moles of solute does it contain? (R = 0.083 L bar K⁻¹ mol⁻¹)",
        steps: ["\\(n_2 = \\dfrac{\\pi V}{RT} = \\dfrac{0.0415 \\times 0.5}{0.083 \\times 250} = \\dfrac{0.02075}{20.75}\\)."],
        answer: "1.0 × 10⁻³ mol",
      },
      practiceSet: [
        { prompt: "Give two reasons why osmotic pressure is the preferred method for the molar mass of a protein.", answer: "Any two: it is measured at room temperature (proteins are not stable when heated); its value is large even for very dilute solutions; it uses molarity" },
        { prompt: "In \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\), the volume is given as 400 cm³. What value goes in?", answer: "0.400 L" },
      ],
      pyqExampleId: "9f039e01-860b-4985-ac32-fad2c5aac0e2",
      traps: [
        {
          title: "Mixing the units of R and π",
          body: "With R = 0.083 L bar K⁻¹ mol⁻¹, π must be in bar; with 0.0821 L atm K⁻¹ mol⁻¹, π must be in atm. A mismatch gives a wrong answer with no warning.",
        },
        {
          title: "A protein with a tiny molar mass",
          body: "A protein's molar mass runs to tens of thousands of grams per mole. If your answer is small, look for a power of ten lost in π or in the volume.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcso-isotonic",
      name: "Isotonic solutions and reverse osmosis",
      intuition:
        "Two solutions with the same osmotic pressure push equally, so no solvent crosses the membrane between them. Your red blood cells and 0.9% saline are such a pair, which is why a saline drip is safe. Push on a solution harder than its osmotic pressure and the flow turns round: pure water is squeezed out of sea water.",
      definition:
        "- **Isotonic solutions:** two solutions with the same osmotic pressure at a given temperature; separated by a semipermeable membrane, no osmosis occurs between them.\n" +
        "- The fluid inside blood cells is isotonic with 0.9% (mass/volume) sodium chloride solution, **normal saline**, which is safe to inject intravenously. Above 0.9% the solution is **hypertonic** (cells lose water and shrink); below 0.9% it is **hypotonic** (cells take in water and swell).\n" +
        "- **Reverse osmosis:** push on the solution side with more than its osmotic pressure and the flow turns round: pure solvent leaves the solution through the membrane. Used in desalination of sea water; a workable membrane is a film of cellulose acetate, permeable to water but not to the impurities and ions in sea water.\n" +
        "- In the same solvent, isotonic solutions hold the same concentration of solute particles, so their other colligative effects match too (the 2026 assertion-reason item on boiling points).",
      table: {
        columns: ["Term", "Meaning", "Example or use"],
        rows: [
          { cells: ["Semipermeable membrane", "Lets solvent molecules through, hinders solute molecules", "Natural: pig's bladder, parchment. Synthetic: cellophane"] },
          {
            cells: ["Isotonic", "Equal osmotic pressures at one temperature, so no net flow of solvent across a membrane","Fluid in blood cells and 0.9% (mass/volume) NaCl, normal saline"],
            noteAmber: "Board 2026 asked what an isotonic solution is, with an example.",
            pyqExampleId: "aea67871-f6c1-47aa-91d3-2c197b5a53cc",
          },
          { cells: ["Hypertonic", "Higher osmotic pressure than the cell fluid", "Over 0.9% NaCl: blood cells lose water and shrink"] },
          { cells: ["Hypotonic", "Lower osmotic pressure than the cell fluid", "Under 0.9% NaCl: blood cells take in water and swell"] },
          { cells: ["Reverse osmosis", "Pressure above the osmotic pressure on the solution side drives pure solvent out", "Desalination of sea water through a cellulose acetate film"] },
        ],
      },
      selfCheckExample: {
        prompt: "Red blood cells are placed in a 2% (mass/volume) NaCl solution. What happens and why?",
        steps: [
          "2% is more than 0.9%, so the solution is hypertonic.",
          "Water flows out of the cells by osmosis, and they shrink.",
        ],
        answer: "The cells shrink, because the hypertonic solution draws water out of them",
      },
      practiceSet: [
        { prompt: "Name the membrane material commonly used for reverse osmosis of sea water.", answer: "A film of cellulose acetate on a suitable support" },
        { prompt: "In reverse osmosis, on which side is the pressure applied and how large must it be?", answer: "On the solution side, larger than the osmotic pressure of the solution" },
      ],
      pyqExampleId: "aea67871-f6c1-47aa-91d3-2c197b5a53cc",
      traps: [
        {
          title: "Equal grams taken as isotonic",
          body: "Equal osmotic pressure needs equal numbers of solute particles in each litre. The same mass of glucose and of sucrose gives different numbers of moles, so those two solutions are not isotonic.",
        },
        {
          title: "Reverse osmosis pressure on the wrong side",
          body: "The pressure goes on the SOLUTION side and must EXCEED the osmotic pressure; only then does pure solvent come out of the solution.",
        },
      ],
    },
  ],
};
