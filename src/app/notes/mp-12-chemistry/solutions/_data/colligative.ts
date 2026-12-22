import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and Determination of Molar Mass",
  title: "Colligative Properties and Finding the Molar Mass",
  oneLineDefinition:
    "Colligative properties depend only on the number of solute particles, not on their nature: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure, and each one gives a solute's molar mass.",
  whyItMatters:
    "9 questions, the biggest page of the chapter: three from 2023 and two from each of 2024, 2025 and 2026. The 4-mark questions ask you to define a property and derive the molar-mass formula from it: osmotic pressure and depression of freezing point in 2024, elevation of boiling point and relative lowering of vapour pressure in 2025. Two 2023 numericals ask the boiling point of a glucose solution and the molar mass of a solid from the lowering of benzene's vapour pressure, and the one-mark parts ask the osmotic pressure formula (2023), the name of osmotic pressure and the word 'colligative' (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcso-relative-lowering-derive",
      name: "Relative lowering of vapour pressure: derivation of molar mass",
      intuition:
        "Each colligative property is a knock-on effect of one fact: a non-volatile solute lowers the solvent's vapour pressure. Count the particles and you know the size of every effect, whatever the particles are made of.",
      definition:
        "- **Colligative properties** (Latin co, together; ligare, to bind) depend on the number of solute particles, not their nature. All four are linked to the lowering of vapour pressure.\n" +
        "- **Relative lowering of vapour pressure:** the ratio \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}}\\) for a non-volatile solute.\n" +
        "- **Derivation (a 4-mark answer, one step a line):**\n" +
        "- Raoult's law: \\(p_1 = x_1 p_1^{\\circ}\\), so \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = 1 - x_1 = x_2\\).\n" +
        "- \\(x_2 = \\dfrac{n_2}{n_1 + n_2}\\). For a dilute solution \\(n_2 \\ll n_1\\), so \\(x_2 \\approx \\dfrac{n_2}{n_1}\\).\n" +
        "- Put \\(n_2 = \\dfrac{w_2}{M_2}\\) and \\(n_1 = \\dfrac{w_1}{M_1}\\): \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\dfrac{w_2 M_1}{M_2 w_1}\\).\n" +
        "- Rearrange: \\(M_2 = \\dfrac{w_2 \\times M_1 \\times p_1^{\\circ}}{w_1 \\times (p_1^{\\circ} - p_1)}\\).",
      formula: {
        label: "Relative lowering equals the solute's mole fraction",
        latex: "\\frac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2, \\qquad M_2 = \\frac{w_2 M_1 p_1^{\\circ}}{w_1 (p_1^{\\circ} - p_1)}",
        symbols: [
          { symbol: "\\(x_2\\)", meaning: "mole fraction of the solute" },
          { symbol: "\\(w_1, M_1\\)", meaning: "mass and molar mass of the solvent" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "A solution holds 0.3 mol of a non-volatile solute in 14.7 mol of a solvent whose pure vapour pressure is 40 kPa. Find the relative lowering and the vapour pressure of the solution.",
        steps: [
          "Given: \\(n_2 = 0.3\\) mol, \\(n_1 = 14.7\\) mol, \\(p_1^{\\circ} = 40\\) kPa.",
          "Relative lowering \\(= x_2 = \\dfrac{0.3}{0.3 + 14.7} = \\dfrac{0.3}{15} = 0.02\\).",
          "Lowering \\(= 0.02 \\times 40 = 0.8\\) kPa.",
          "\\(p_1 = 40 - 0.8 = 39.2\\) kPa.",
        ],
        answer: "Relative lowering 0.02; vapour pressure 39.2 kPa",
      },
      selfCheckExample: {
        prompt: "Which one is not a colligative property: osmotic pressure, vapour pressure, depression of freezing point?",
        steps: ["The vapour pressure itself depends on the nature of the liquid; only its relative LOWERING is colligative."],
        answer: "Vapour pressure",
      },
      practiceSet: [
        { prompt: "List the four colligative properties of a dilute solution of a non-volatile solute.", answer: "Relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure" },
        { prompt: "Relative lowering of vapour pressure is equal to the mole fraction of which component?", answer: "The solute" },
        { prompt: "Which step of the derivation needs the solution to be dilute?", answer: "Replacing \\(\\dfrac{n_2}{n_1 + n_2}\\) by \\(\\dfrac{n_2}{n_1}\\), which holds only when \\(n_2\\) is much smaller than \\(n_1\\)" },
      ],
      pyqExampleId: "f6ac8136-56bf-4da8-8fe2-8f91010d7d5c",
      traps: [
        {
          title: "Skipping the dilute-solution step",
          body: "Say WHY \\(n_2\\) drops out of the denominator: the solution is dilute, so \\(n_2 \\ll n_1\\). A derivation that drops it silently loses a step mark.",
        },
        {
          title: "A definition without the ratio",
          body: "Relative lowering is the lowering DIVIDED BY the pure solvent's vapour pressure. Writing only \\(p_1^{\\circ} - p_1\\) defines the lowering, not the relative lowering.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcso-boiling-elevation",
      name: "Elevation of boiling point and the molal elevation constant",
      intuition:
        "A liquid boils when its vapour pressure reaches the outside pressure. A solute pulls the vapour pressure down, so the solution must be heated a little further before it catches up. That extra rise in temperature is the elevation of boiling point.",
      definition:
        "- **Elevation of boiling point:** the boiling point of a solution of a non-volatile solute is higher than that of the pure solvent; \\(\\Delta T_b = T_b - T_b^{\\circ}\\).\n" +
        "- For a dilute solution \\(\\Delta T_b \\propto m\\), so \\(\\Delta T_b = K_b m\\).\n" +
        "- \\(K_b\\) is the **boiling point elevation constant, molal elevation constant or ebullioscopic constant**; unit K kg mol⁻¹. Water 0.52, benzene 2.53.\n" +
        "- **Derivation:** \\(m = \\dfrac{w_2/M_2}{w_1/1000} = \\dfrac{1000\\,w_2}{M_2 w_1}\\), so \\(\\Delta T_b = \\dfrac{1000\\,K_b w_2}{M_2 w_1}\\) and \\(M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}\\).",
      formula: {
        label: "Elevation of boiling point",
        latex: "\\Delta T_b = K_b m, \\qquad M_2 = \\frac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}",
        symbols: [
          { symbol: "\\(K_b\\)", meaning: "molal elevation constant of the solvent, K kg mol⁻¹" },
          { symbol: "\\(m\\)", meaning: "molality of the solution" },
          { symbol: "\\(w_1\\)", meaning: "mass of the solvent in grams" },
        ],
      },
      authoredExample: {
        prompt: "6.0 g of urea (molar mass 60 g mol⁻¹) is dissolved in 200 g of water. Find the boiling point of the solution at 1.013 bar. \\(K_b\\) for water = 0.52 K kg mol⁻¹; water boils at 373.15 K.",
        steps: [
          "Given: \\(w_2 = 6.0\\) g, \\(M_2 = 60\\) g mol⁻¹, \\(w_1 = 200\\) g = 0.200 kg, \\(K_b = 0.52\\) K kg mol⁻¹.",
          "Moles of urea \\(= \\dfrac{6.0}{60} = 0.1\\) mol; \\(m = \\dfrac{0.1}{0.200} = 0.5\\) mol kg⁻¹.",
          "\\(\\Delta T_b = K_b m = 0.52 \\times 0.5 = 0.26\\) K.",
          "Boiling point \\(= 373.15 + 0.26 = 373.41\\) K.",
        ],
        answer: "373.41 K",
      },
      selfCheckExample: {
        prompt: "1.5 g of a non-volatile solute in 50 g of benzene raises its boiling point by 0.506 K. \\(K_b\\) for benzene = 2.53 K kg mol⁻¹. Find the molar mass of the solute.",
        steps: ["\\(M_2 = \\dfrac{1000 \\times 2.53 \\times 1.5}{0.506 \\times 50} = \\dfrac{3795}{25.3}\\)."],
        answer: "150 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "Define the molal elevation constant.", answer: "The elevation of boiling point produced when one mole of a non-volatile solute is dissolved in one kilogram of solvent (a 1 molal solution)" },
        { prompt: "Why does a solution of a non-volatile solute boil above the boiling point of the pure solvent?", answer: "Its vapour pressure is lower, so it must be heated more before its vapour pressure equals the outside pressure" },
        { prompt: "Write the unit of \\(K_b\\).", answer: "K kg mol⁻¹" },
      ],
      pyqExampleId: "8aaecbca-a264-4861-95e0-35cc0cb05ea7",
      traps: [
        {
          title: "Ebullioscopic and cryoscopic swapped",
          body: "Ebullioscopic belongs to BOILING (\\(K_b\\)); cryoscopic belongs to FREEZING (\\(K_f\\)).",
        },
        {
          title: "The 1000 left out",
          body: "With \\(w_1\\) in grams, the molality is \\(\\dfrac{1000\\,w_2}{M_2 w_1}\\). Without the 1000 the molar mass comes out a thousand times wrong.",
        },
        {
          title: "Reporting ΔTb as the boiling point",
          body: "\\(\\Delta T_b\\) is the RISE. When the question asks at what temperature the solution boils, add it to the solvent's boiling point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcso-freezing-depression",
      name: "Depression of freezing point and the cryoscopic constant",
      intuition:
        "A liquid freezes when its vapour pressure equals that of its solid. The solution's vapour pressure is already lower, so it has to be cooled further before the two match. That is why an antifreeze such as ethylene glycol keeps a car's cooling water liquid in winter.",
      definition:
        "- **Depression in freezing point:** the lowering of the freezing point of a solvent when a non-volatile solute is dissolved in it; \\(\\Delta T_f = T_f^{\\circ} - T_f\\).\n" +
        "- For a dilute solution \\(\\Delta T_f \\propto m\\), so \\(\\Delta T_f = K_f m\\).\n" +
        "- \\(K_f\\) is the **freezing point depression constant, molal depression constant or cryoscopic constant**; unit K kg mol⁻¹. Water 1.86, benzene 5.12.\n" +
        "- **Derivation:** put \\(m = \\dfrac{1000\\,w_2}{M_2 w_1}\\) in \\(\\Delta T_f = K_f m\\): \\(\\Delta T_f = \\dfrac{1000\\,K_f w_2}{M_2 w_1}\\), so \\(M_2 = \\dfrac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}\\).",
      formula: {
        label: "Depression of freezing point",
        latex: "\\Delta T_f = K_f m, \\qquad M_2 = \\frac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}",
        symbols: [
          { symbol: "\\(K_f\\)", meaning: "molal depression constant of the solvent, K kg mol⁻¹" },
          { symbol: "\\(T_f^{\\circ}, T_f\\)", meaning: "freezing points of the pure solvent and of the solution" },
        ],
      },
      authoredExample: {
        prompt: "31 g of ethylene glycol (molar mass 62 g mol⁻¹) is dissolved in 500 g of water. Find the freezing point of the solution. \\(K_f\\) for water = 1.86 K kg mol⁻¹; water freezes at 273.15 K.",
        steps: [
          "Given: \\(w_2 = 31\\) g, \\(M_2 = 62\\) g mol⁻¹, \\(w_1 = 500\\) g = 0.500 kg, \\(K_f = 1.86\\) K kg mol⁻¹.",
          "Moles of glycol \\(= \\dfrac{31}{62} = 0.5\\) mol; \\(m = \\dfrac{0.5}{0.500} = 1.0\\) mol kg⁻¹.",
          "\\(\\Delta T_f = K_f m = 1.86 \\times 1.0 = 1.86\\) K.",
          "Freezing point \\(= 273.15 - 1.86 = 271.29\\) K.",
        ],
        answer: "271.29 K",
      },
      selfCheckExample: {
        prompt: "0.90 g of a non-volatile solute in 40 g of benzene lowers its freezing point by 0.64 K. \\(K_f\\) for benzene = 5.12 K kg mol⁻¹. Find the molar mass of the solute.",
        steps: ["\\(M_2 = \\dfrac{1000 \\times 5.12 \\times 0.90}{0.64 \\times 40} = \\dfrac{4608}{25.6}\\)."],
        answer: "180 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "Define the cryoscopic constant.", answer: "The depression of freezing point produced when one mole of a non-volatile solute is dissolved in one kilogram of solvent" },
        { prompt: "Does a solution of a non-volatile solute freeze above or below the pure solvent?", answer: "Below: its freezing point is lowered" },
        { prompt: "Which is larger for water, \\(K_b\\) or \\(K_f\\)?", answer: "\\(K_f\\) (1.86 against 0.52 K kg mol⁻¹)" },
      ],
      pyqExampleId: "42acacc7-96ac-4b4a-84fa-81497edd373d",
      traps: [
        {
          title: "A negative depression",
          body: "Write \\(\\Delta T_f = T_f^{\\circ} - T_f\\), pure solvent FIRST. The other order gives a negative number.",
        },
        {
          title: "Using Kb in a freezing numerical",
          body: "Water's \\(K_f\\) is 1.86 K kg mol⁻¹; 0.52 is its \\(K_b\\). Read which constant the question gives before you substitute.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcso-osmosis-pressure",
      name: "Osmosis, osmotic pressure and molar mass",
      intuition:
        "A semipermeable membrane lets solvent molecules through but not solute particles. Solvent flows from the pure side into the solution, as if trying to dilute it. Push on the solution side just hard enough and the flow stops: that push is the osmotic pressure.",
      definition:
        "- **Osmosis:** the flow of solvent through a semipermeable membrane from pure solvent (or a dilute solution) into a solution (or a more concentrated one).\n" +
        "- **Osmotic pressure (π):** the excess pressure that must be applied to the solution to prevent osmosis, that is to just stop the solvent from flowing in.\n" +
        "- For a dilute solution \\(\\pi = CRT = \\dfrac{n_2}{V}RT\\), with \\(R = 0.083\\) L bar mol⁻¹ K⁻¹ and V in litres.\n" +
        "- **Derivation:** put \\(n_2 = \\dfrac{w_2}{M_2}\\): \\(\\pi = \\dfrac{w_2 RT}{M_2 V}\\), so \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\).\n" +
        "- Best method for proteins and polymers: it works at room temperature, uses molarity, and π is large even for very dilute solutions.\n" +
        "- **Isotonic:** same osmotic pressure at a given temperature (blood cells and 0.9% normal saline). More concentrated is hypertonic (cells shrink), less is hypotonic (cells swell).\n" +
        "- **Reverse osmosis:** a pressure larger than π on the solution side pushes pure solvent out through the membrane; it is used to desalinate sea water.",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi = CRT = \\frac{n_2 RT}{V}, \\qquad M_2 = \\frac{w_2 RT}{\\pi V}",
        symbols: [
          { symbol: "\\(\\pi\\)", meaning: "osmotic pressure" },
          { symbol: "\\(C\\)", meaning: "molarity of the solution" },
          { symbol: "\\(V\\)", meaning: "volume of the solution in litres" },
        ],
      },
      authoredExample: {
        prompt: "3.42 g of sucrose (molar mass 342 g mol⁻¹) is dissolved in water to make 500 mL of solution. Find its osmotic pressure at 300 K. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: [
          "Given: \\(w_2 = 3.42\\) g, \\(M_2 = 342\\) g mol⁻¹, \\(V = 0.500\\) L, \\(T = 300\\) K.",
          "Moles of sucrose \\(= \\dfrac{3.42}{342} = 0.01\\) mol; \\(C = \\dfrac{0.01}{0.500} = 0.02\\) mol L⁻¹.",
          "\\(\\pi = CRT = 0.02 \\times 0.083 \\times 300\\).",
          "\\(\\pi = 0.498\\) bar.",
        ],
        answer: "0.498 bar (about 0.5 bar)",
      },
      selfCheckExample: {
        prompt: "1.2 g of a polymer dissolved to make 0.5 L of solution has an osmotic pressure of 0.0249 bar at 300 K. Find its molar mass. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: ["\\(M_2 = \\dfrac{w_2 RT}{\\pi V} = \\dfrac{1.2 \\times 0.083 \\times 300}{0.0249 \\times 0.5} = \\dfrac{29.88}{0.01245}\\)."],
        answer: "2400 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "What are isotonic solutions?", answer: "Solutions having the same osmotic pressure at a given temperature" },
        { prompt: "What is reverse osmosis? Give one use.", answer: "Pure solvent is forced out of a solution through a semipermeable membrane by a pressure larger than its osmotic pressure; used to desalinate sea water" },
        { prompt: "Why is the osmotic pressure method preferred for finding the molar mass of a protein?", answer: "It is measured at room temperature, so the protein is not damaged by heat, and π is large even for a very dilute solution" },
      ],
      pyqExampleId: "89ea2128-c25b-4ae3-9de6-412b0777a1ac",
      traps: [
        {
          title: "Volume in millilitres",
          body: "With R = 0.083 L bar mol⁻¹ K⁻¹, V must be in LITRES and T in kelvin. Using mL or °C gives a wrong π.",
        },
        {
          title: "Solute crossing the membrane",
          body: "Only SOLVENT molecules pass through a semipermeable membrane. The solute stays behind; that is what makes osmosis happen.",
        },
        {
          title: "Osmotic pressure called vapour pressure",
          body: "The pressure that just stops solvent flowing into a solution is the OSMOTIC pressure. Vapour pressure is the pressure of a liquid's own vapour.",
        },
      ],
    },
  ],
};
