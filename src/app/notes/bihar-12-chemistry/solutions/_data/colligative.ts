import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and Determination of Molar Mass",
  title: "Colligative Properties: Vapour Pressure, Boiling Point, Osmosis",
  oneLineDefinition:
    "Colligative properties depend only on the number of solute particles: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure, each of which can give a solute's molar mass.",
  whyItMatters:
    "12 questions, the biggest page of the chapter: four from 2023, three each from 2024 and 2025 and two from 2026. Short answers ask isotonic solutions and the molal elevation constant (2023), Raoult's law of relative lowering (2024) and elevation of boiling point (2025). The MCQs ask what passes through a semipermeable membrane, the osmotic pressure equation, what isotonic solutions share, which property is not colligative, the name of Kb, and which solution boils highest or has the lowest vapour pressure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcso-rlvp",
      name: "Relative lowering of vapour pressure",
      intuition:
        "Solute particles that cannot evaporate sit at the surface and block some of the solvent molecules from escaping. So the vapour pressure drops, and the fraction it drops by equals the fraction of particles that are solute.",
      definition:
        "- **Colligative properties** depend on the NUMBER of solute particles, not on their nature. There are four: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure. Vapour pressure itself is not one of them.\n" +
        "- **Raoult's law for a non-volatile solute:** the relative lowering of vapour pressure equals the mole fraction of the solute: \\(\\dfrac{p^{\\circ} - p}{p^{\\circ}} = x_2 = \\dfrac{n_2}{n_1 + n_2}\\).\n" +
        "- For a dilute solution, \\(\\dfrac{p^{\\circ} - p}{p^{\\circ}} = \\dfrac{w_2 \\times M_1}{M_2 \\times w_1}\\), which gives the molar mass \\(M_2\\).\n" +
        "- At equal concentration, an electrolyte gives more particles (urea 1, NaCl 2, BaCl₂ 3, Na₃PO₄ 4), so it lowers the vapour pressure more.",
      formula: {
        label: "Relative lowering of vapour pressure",
        latex: "\\frac{p^{\\circ} - p}{p^{\\circ}} = \\frac{n_2}{n_1 + n_2} \\approx \\frac{w_2 \\times M_1}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(p^{\\circ}, p\\)", meaning: "vapour pressure of the pure solvent and of the solution" },
          { symbol: "\\(w_1, M_1\\)", meaning: "mass and molar mass of the solvent" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "The vapour pressure of pure water at a certain temperature is 24.0 mm Hg. 12 g of a non-volatile solute dissolved in 180 g of water lowers it to 23.76 mm Hg. Find the molar mass of the solute.",
        steps: [
          "Given: \\(p^{\\circ} = 24.0\\), \\(p = 23.76\\) mm Hg, \\(w_2 = 12\\) g, \\(w_1 = 180\\) g, \\(M_1 = 18\\) g mol⁻¹.",
          "Relative lowering = \\(\\dfrac{24.0 - 23.76}{24.0} = 0.01\\).",
          "\\(0.01 = \\dfrac{12 \\times 18}{M_2 \\times 180}\\), so \\(M_2 = \\dfrac{12 \\times 18}{0.01 \\times 180}\\).",
          "\\(M_2 = 120\\) g mol⁻¹.",
        ],
        answer: "120 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A solution contains 0.2 mol of a non-volatile solute and 9.8 mol of water. Find the relative lowering of vapour pressure.",
        steps: ["\\(x_2 = \\dfrac{0.2}{0.2 + 9.8}\\)."],
        answer: "0.02",
      },
      practiceSet: [
        { prompt: "Name the four colligative properties.", answer: "Relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure" },
        { prompt: "Which lowers the vapour pressure of water more at the same molality, glucose or K₂SO₄?", answer: "K₂SO₄: it gives 3 ions per formula unit" },
        { prompt: "Is the vapour pressure of a solution a colligative property?", answer: "No: only the relative LOWERING of vapour pressure is" },
      ],
      pyqExampleId: "c1cd12e4-be36-43e5-870f-687ddd490958",
      traps: [
        {
          title: "Vapour pressure as colligative",
          body: "The vapour pressure depends on the solvent's nature. Only its relative LOWERING is colligative.",
        },
        {
          title: "Comparing salts by formula alone",
          body: "Count the ions: Na₃PO₄ gives 4, BaCl₂ and Na₂SO₄ give 3, NaCl gives 2, urea and glucose give 1. More particles, bigger effect.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcso-boiling",
      name: "Elevation of boiling point and depression of freezing point",
      intuition:
        "A liquid boils when its vapour pressure reaches the outside pressure. With a solute holding the vapour pressure down, the solution needs a higher temperature before it boils. For the same reason it must be cooled further before it freezes.",
      definition:
        "- **Elevation of boiling point:** \\(\\Delta T_b = T_b - T_b^{\\circ}\\). For a dilute solution, \\(\\Delta T_b = K_b\\,m\\).\n" +
        "- **Molal elevation constant \\(K_b\\)** (ebullioscopic constant): the elevation in boiling point produced by a 1 molal solution, that is, 1 mol of non-volatile solute in 1 kg of solvent. Unit K kg mol⁻¹; water 0.52.\n" +
        "- The elevation is related to **molality**, not molarity.\n" +
        "- **Depression of freezing point:** \\(\\Delta T_f = T_f^{\\circ} - T_f = K_f\\,m\\), where \\(K_f\\) is the molal depression (cryoscopic) constant; water 1.86 K kg mol⁻¹.\n" +
        "- **Molar mass:** \\(M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}\\) (the same with \\(K_f\\) and \\(\\Delta T_f\\)).",
      formula: {
        label: "Boiling point and freezing point",
        latex: "\\Delta T_b = K_b\\,m, \\qquad \\Delta T_f = K_f\\,m, \\qquad m = \\frac{w_2 \\times 1000}{M_2 \\times w_1}",
      },
      authoredExample: {
        prompt: "1.8 g of a non-volatile solute dissolved in 60 g of water raises the boiling point by 0.26 K. Find the molar mass of the solute. (\\(K_b\\) for water = 0.52 K kg mol⁻¹)",
        steps: [
          "Given: \\(w_2 = 1.8\\) g, \\(w_1 = 60\\) g, \\(\\Delta T_b = 0.26\\) K, \\(K_b = 0.52\\) K kg mol⁻¹.",
          "Formula: \\(M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}\\).",
          "Substitution: \\(M_2 = \\dfrac{1000 \\times 0.52 \\times 1.8}{0.26 \\times 60} = \\dfrac{936}{15.6}\\).",
          "\\(M_2 = 60\\) g mol⁻¹.",
        ],
        answer: "60 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "Find the freezing point of a 0.5 m aqueous solution of a non-electrolyte. (\\(K_f\\) = 1.86 K kg mol⁻¹; water freezes at 273.15 K)",
        steps: ["\\(\\Delta T_f = 1.86 \\times 0.5 = 0.93\\) K.", "\\(T_f = 273.15 - 0.93\\)."],
        answer: "272.22 K",
      },
      practiceSet: [
        { prompt: "What is the cryoscopic constant also called?", answer: "The molal depression constant, \\(K_f\\)" },
        { prompt: "By how much does a 0.2 m solution of sucrose in water boil above 373.15 K? (\\(K_b\\) = 0.52 K kg mol⁻¹)", answer: "\\(0.52 \\times 0.2 = 0.104\\) K" },
        { prompt: "Does \\(K_b\\) depend on the solute?", answer: "No: it depends only on the solvent" },
      ],
      pyqExampleId: "1f9cccc3-3254-4443-9077-7c66797e9285",
      traps: [
        {
          title: "Cryoscopic for boiling",
          body: "Ebullioscopic (\\(K_b\\)) goes with BOILING; cryoscopic (\\(K_f\\)) goes with FREEZING. MCQs swap the names.",
        },
        {
          title: "Kb defined without 1 kg",
          body: "\\(K_b\\) is the elevation for 1 mol of solute in 1 kg of solvent (a 1 molal solution). Leave out the 1 kg and the definition loses its mark.",
        },
        {
          title: "Equal percentages, equal particles",
          body: "For 1% solutions, compare ions ÷ molar mass: NaCl gives \\(\\dfrac{2}{58.5}\\) per gram, far more than glucose's \\(\\dfrac{1}{180}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcso-osmotic",
      name: "Osmosis, osmotic pressure and isotonic solutions",
      intuition:
        "A semipermeable membrane lets solvent molecules through but holds solute back. Solvent then flows from the dilute side to the concentrated side, and the pressure needed to stop that flow is the osmotic pressure.",
      definition:
        "- **Semipermeable membrane:** lets only solvent molecules pass, not solute molecules or ions.\n" +
        "- **Osmosis:** the flow of solvent through a semipermeable membrane from pure solvent (or a dilute solution) into a more concentrated solution.\n" +
        "- **Osmotic pressure (π):** the extra pressure that must be applied to the solution to stop osmosis. Van't Hoff: \\(\\pi = CRT\\), so \\(\\dfrac{\\pi}{C} = RT\\).\n" +
        "- **Isotonic solutions:** have the same osmotic pressure at a given temperature, and so the same molar concentration of particles; no osmosis occurs between them. 0.9% NaCl (normal saline) is isotonic with blood.\n" +
        "- **Hypertonic:** higher osmotic pressure (cells shrink in it); **hypotonic:** lower (cells swell).\n" +
        "- **Reverse osmosis:** a pressure larger than π pushes pure solvent out of the solution; used to desalinate sea water.",
      formula: {
        label: "Van't Hoff equation",
        latex: "\\pi = CRT = \\frac{n_2 RT}{V}",
        symbols: [
          { symbol: "\\(C\\)", meaning: "molar concentration of solute, mol L⁻¹" },
          { symbol: "\\(R\\)", meaning: "gas constant, 0.0821 L atm K⁻¹ mol⁻¹" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
        ],
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of a 0.05 M solution of glucose at 300 K. (R = 0.0821 L atm K⁻¹ mol⁻¹)",
        steps: [
          "Given: \\(C = 0.05\\) mol L⁻¹, \\(T = 300\\) K.",
          "Formula: \\(\\pi = CRT\\).",
          "\\(\\pi = 0.05 \\times 0.0821 \\times 300 = 1.23\\) atm.",
        ],
        answer: "About 1.23 atm",
      },
      selfCheckExample: {
        prompt: "A 0.1 M urea solution and a glucose solution are isotonic at the same temperature. What is the molarity of the glucose solution?",
        steps: ["Isotonic means equal π, so equal \\(C\\) (both are non-electrolytes)."],
        answer: "0.1 M",
      },
      practiceSet: [
        { prompt: "What passes through a semipermeable membrane in osmosis?", answer: "Solvent molecules only" },
        { prompt: "What happens to red blood cells placed in a hypertonic salt solution?", answer: "Water flows out of them and they shrink" },
        { prompt: "What is reverse osmosis used for?", answer: "Getting fresh water from sea water (desalination)" },
      ],
      pyqExampleId: "b7adc58e-1290-4a26-b261-4086616a6309",
      traps: [
        {
          title: "π = RT/C",
          body: "Osmotic pressure RISES with concentration: \\(\\pi = CRT\\). Options with C in the denominator are wrong.",
        },
        {
          title: "Isotonic means equal vapour pressure",
          body: "Isotonic means equal OSMOTIC pressure (equal concentration of particles) at the same temperature.",
        },
        {
          title: "Solute crossing the membrane",
          body: "Only SOLVENT crosses a semipermeable membrane. Ions and solute molecules are held back.",
        },
      ],
    },
  ],
};
