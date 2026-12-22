import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and Determination of Molar Mass",
  title: "Colligative Properties and the Molar Mass of a Solute",
  oneLineDefinition:
    "Colligative properties depend only on the number of solute particles, not on their nature: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure, and each one gives the molar mass of a solute.",
  whyItMatters:
    "7 questions, the largest page of the chapter. Five are 3-mark Part VII problems: the same molar mass from the freezing point of a benzene solution in 2024 and 2026 Exam 1, with the masses doubled in 2026 Exam 2, an osmotic pressure in pascals for a polymer (2025) and the mass of solute that lowers octane's vapour pressure to a set share (2026). 2024 also asked reverse osmosis with a use, and a 2026 MCQ compared the vapour pressures of water and two sucrose solutions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacso-lowering-solute",
      name: "Relative lowering of vapour pressure",
      intuition:
        "Solute particles that never evaporate take up places at the surface of the liquid. Fewer solvent molecules sit there to escape, so the vapour pressure falls. Twice the particles, twice the fall, whatever the particles are made of.",
      definition:
        "- **Colligative properties** (from Latin co, together, and ligare, to bind) depend on the number of solute particles irrespective of their nature relative to the total number of particles in the solution. There are four: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure.\n" +
        "- **Raoult's law, non-volatile solute:** only the solvent makes vapour, so \\(p_1 = x_1 p_1^{\\circ}\\).\n" +
        "- Since \\(x_1 = 1 - x_2\\): \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2 = \\dfrac{n_2}{n_1 + n_2}\\). The relative lowering equals the mole fraction of the SOLUTE.\n" +
        "- **Dilute solution** (\\(n_2 \\ll n_1\\)): \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} \\approx \\dfrac{n_2}{n_1} = \\dfrac{w_2 M_1}{M_2 w_1}\\), which gives \\(M_2\\).\n" +
        "- **When the lowering is large** (vapour pressure cut to 80%, say), keep \\(\\dfrac{n_2}{n_1 + n_2}\\) and solve for \\(n_2\\); the dilute form then gives a noticeably different answer.\n" +
        "- The more solute particles in the same solvent, the lower the vapour pressure: pure solvent is highest.",
      formula: {
        label: "Relative lowering of vapour pressure",
        latex: "\\frac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2 = \\frac{n_2}{n_1 + n_2} \\approx \\frac{w_2 M_1}{M_2 w_1}",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_1\\)", meaning: "vapour pressure of the pure solvent and of the solution" },
          { symbol: "\\(n_1, n_2\\)", meaning: "moles of solvent and of solute" },
          { symbol: "\\(w_1, M_1\\)", meaning: "mass and molar mass of the solvent" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "45 g of glucose (molar mass 180 g mol⁻¹) is dissolved in 85.5 g of water. At the temperature of the experiment pure water has a vapour pressure of 3.20 kPa. Find the vapour pressure of the solution.",
        steps: [
          "Given: \\(w_2 = 45\\) g, \\(M_2 = 180\\) g mol⁻¹, \\(w_1 = 85.5\\) g, \\(M_1 = 18\\) g mol⁻¹, \\(p_1^{\\circ} = 3.20\\) kPa.",
          "\\(n_2 = \\dfrac{45}{180} = 0.25\\) mol; \\(n_1 = \\dfrac{85.5}{18} = 4.75\\) mol.",
          "\\(x_2 = \\dfrac{0.25}{0.25 + 4.75} = \\dfrac{0.25}{5.00} = 0.05\\).",
          "\\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = 0.05\\), so \\(p_1 = 3.20 \\times (1 - 0.05) = 3.20 \\times 0.95\\).",
          "\\(p_1 = 3.04\\) kPa.",
        ],
        answer: "3.04 kPa",
      },
      selfCheckExample: {
        prompt: "5.0 g of a non-volatile solute dissolved in 156 g of benzene (molar mass 78 g mol⁻¹) gives a relative lowering of vapour pressure of 0.0125. Treating the solution as dilute, find the molar mass of the solute.",
        steps: ["\\(M_2 = \\dfrac{w_2 M_1}{w_1 \\times 0.0125} = \\dfrac{5.0 \\times 78}{156 \\times 0.0125} = \\dfrac{390}{1.95}\\)."],
        answer: "200 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "Name the four colligative properties.", answer: "Relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure" },
        { prompt: "The relative lowering of vapour pressure equals the mole fraction of which component?", answer: "The solute" },
        { prompt: "Equal numbers of moles of urea and of glucose are dissolved in equal masses of water. Which solution has the lower vapour pressure?", answer: "Neither: the number of solute particles is the same, so the lowering is the same" },
      ],
      pyqExampleId: "cfa09991-0870-437c-9db5-a47ff04ed7d9",
      traps: [
        {
          title: "The solvent's share as the lowering",
          body: "The relative lowering equals \\(x_2\\), the mole fraction of the SOLUTE. Setting it equal to \\(x_1\\) gives a number close to 1 and a wrong answer.",
        },
        {
          title: "Reading 'reduced to' as 'reduced by'",
          body: "A vapour pressure reduced TO a percentage leaves that percentage; the relative lowering is 100% minus it. Reduced BY a percentage gives the lowering directly.",
        },
        {
          title: "The dilute formula on a strong solution",
          body: "\\(\\dfrac{n_2}{n_1}\\) is good only when the solution is dilute. If the lowering is a fifth or so, use \\(\\dfrac{n_2}{n_1 + n_2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacso-freezing-kf",
      name: "Depression of freezing point and molar mass",
      intuition:
        "A liquid freezes when its vapour pressure equals that of its solid. A solute has already pulled the liquid's vapour pressure down, so it must be cooled further before the two match. That is why ethylene glycol, an antifreeze, keeps the cooling water of a car engine from freezing.",
      definition:
        "- **Depression of freezing point:** \\(\\Delta T_f = T_f^{\\circ} - T_f\\), the fall in freezing point when a non-volatile solute is dissolved.\n" +
        "- For a dilute solution \\(\\Delta T_f = K_f m\\). \\(K_f\\) is the **freezing point depression constant**, molal depression constant or cryoscopic constant; unit K kg mol⁻¹. Water 1.86, benzene 5.12, acetic acid 3.90.\n" +
        "- **Molar mass:** put \\(m = \\dfrac{w_2 \\times 1000}{M_2 \\times w_1}\\) (\\(w_1\\) in grams): \\(\\Delta T_f = \\dfrac{K_f \\times w_2 \\times 1000}{M_2 \\times w_1}\\), so \\(M_2 = \\dfrac{K_f \\times w_2 \\times 1000}{\\Delta T_f \\times w_1}\\).\n" +
        "- **The boiling point twin:** a solution boils higher; \\(\\Delta T_b = K_b m\\), with \\(K_b\\) the molal elevation (ebullioscopic) constant, water 0.52 K kg mol⁻¹. The molar mass formula has the same shape with \\(K_b\\) and \\(\\Delta T_b\\).\n" +
        "- **Board layout for 3 marks:** formula, the values with units, the arithmetic, the answer in g mol⁻¹.",
      formula: {
        label: "Molar mass from depression of freezing point",
        latex: "\\Delta T_f = K_f m, \\qquad M_2 = \\frac{K_f \\times w_2 \\times 1000}{\\Delta T_f \\times w_1}",
        symbols: [
          { symbol: "\\(K_f\\)", meaning: "freezing point depression constant of the solvent, K kg mol⁻¹" },
          { symbol: "\\(w_2\\)", meaning: "mass of the solute in grams" },
          { symbol: "\\(w_1\\)", meaning: "mass of the solvent in grams" },
        ],
      },
      authoredExample: {
        prompt: "1.5 g of a non-electrolyte dissolved in 60 g of acetic acid lowers its freezing point by 0.65 K. \\(K_f\\) for acetic acid is 3.90 K kg mol⁻¹. Find the molar mass of the solute.",
        steps: [
          "Given: \\(w_2 = 1.5\\) g, \\(w_1 = 60\\) g, \\(\\Delta T_f = 0.65\\) K, \\(K_f = 3.90\\) K kg mol⁻¹.",
          "Formula: \\(M_2 = \\dfrac{K_f \\times w_2 \\times 1000}{\\Delta T_f \\times w_1}\\).",
          "\\(M_2 = \\dfrac{3.90 \\times 1.5 \\times 1000}{0.65 \\times 60} = \\dfrac{5850}{39}\\).",
          "\\(M_2 = 150\\ \\text{g mol}^{-1}\\).",
        ],
        answer: "150 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "3.0 g of urea (molar mass 60 g mol⁻¹) is dissolved in 250 g of water. Find the freezing point of the solution. \\(K_f\\) for water = 1.86 K kg mol⁻¹; water freezes at 273.15 K.",
        steps: [
          "\\(m = \\dfrac{3.0/60}{0.250} = \\dfrac{0.05}{0.250} = 0.2\\) mol kg⁻¹.",
          "\\(\\Delta T_f = 1.86 \\times 0.2 = 0.372\\) K; freezing point \\(= 273.15 - 0.372\\).",
        ],
        answer: "About 272.78 K",
      },
      practiceSet: [
        { prompt: "Write the unit of the cryoscopic constant.", answer: "K kg mol⁻¹" },
        { prompt: "Find the elevation of boiling point of a 0.4 m aqueous solution of a non-volatile non-electrolyte. \\(K_b\\) for water = 0.52 K kg mol⁻¹.", answer: "\\(\\Delta T_b = 0.52 \\times 0.4 = 0.208\\) K" },
        { prompt: "Why does a solution of a non-volatile solute freeze below the pure solvent?", answer: "Its vapour pressure is lower, so it must be cooled further before it equals the vapour pressure of the solid solvent" },
      ],
      pyqExampleId: "db689509-61c5-4fd6-a73f-a6db8d675ef7",
      traps: [
        {
          title: "The 1000 left out",
          body: "With the solvent's mass in grams, the formula carries a factor 1000. Leaving it out makes the molar mass a thousand times too small.",
        },
        {
          title: "Cryoscopic and ebullioscopic swapped",
          body: "Cryoscopic goes with FREEZING (\\(K_f\\)); ebullioscopic goes with BOILING (\\(K_b\\)). Use the constant the problem actually gives.",
        },
        {
          title: "Solute and solvent masses swapped",
          body: "The solute's mass goes on top beside \\(K_f\\); the solvent's mass goes below beside \\(\\Delta T_f\\). Label each value before you substitute.",
        },
        {
          title: "The fall reported as the freezing point",
          body: "\\(\\Delta T_f\\) is only the DROP. When asked at what temperature the solution freezes, subtract it from the solvent's freezing point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacso-osmosis-pi",
      name: "Osmosis, osmotic pressure and reverse osmosis",
      intuition:
        "A semipermeable membrane is a sieve that lets small solvent molecules through but holds back the solute. Solvent flows into the solution side, as if to dilute it. The extra push on the solution that just stops this flow is the osmotic pressure; push harder still and the flow runs backwards.",
      definition:
        "- **Osmosis:** the flow of solvent through a semipermeable membrane from the pure solvent to the solution.\n" +
        "- **Osmotic pressure (π):** the excess pressure that must be applied to the solution to prevent osmosis, that is, to stop the passage of solvent molecules through the membrane.\n" +
        "- For a dilute solution \\(\\pi = CRT = \\dfrac{n_2}{V}RT\\); with \\(n_2 = \\dfrac{w_2}{M_2}\\), \\(M_2 = \\dfrac{w_2 RT}{\\pi V}\\). V is in litres and T in kelvin.\n" +
        "- **Units:** with R = 0.083 L bar mol⁻¹ K⁻¹, π comes out in bar; 1 bar = 10⁵ Pa.\n" +
        "- Widely used for the molar masses of proteins and polymers: it is measured at room temperature and π is large even for very dilute solutions.\n" +
        "- **Isotonic** solutions have the same osmotic pressure at a given temperature, such as blood cell fluid and 0.9% (w/V) sodium chloride (normal saline).\n" +
        "- **Reverse osmosis:** when a pressure LARGER than the osmotic pressure is applied to the solution side, pure solvent flows out of the solution through the membrane. Use: desalination of sea water.",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi = CRT = \\frac{n_2 RT}{V}, \\qquad M_2 = \\frac{w_2 RT}{\\pi V}",
        symbols: [
          { symbol: "\\(\\pi\\)", meaning: "osmotic pressure" },
          { symbol: "\\(C\\)", meaning: "molar concentration of the solute" },
          { symbol: "\\(V\\)", meaning: "volume of the solution in litres" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
        ],
      },
      authoredExample: {
        prompt: "2.0 g of a protein of molar mass 60000 g mol⁻¹ is dissolved in water to make 250 mL of solution at 300 K. Find its osmotic pressure in pascals. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: [
          "Given: \\(w_2 = 2.0\\) g, \\(M_2 = 60000\\) g mol⁻¹, \\(V = 0.250\\) L, \\(T = 300\\) K.",
          "\\(n_2 = \\dfrac{2.0}{60000} = 3.33 \\times 10^{-5}\\) mol; \\(C = \\dfrac{3.33 \\times 10^{-5}}{0.250} = 1.33 \\times 10^{-4}\\) mol L⁻¹.",
          "\\(\\pi = CRT = 1.33 \\times 10^{-4} \\times 0.083 \\times 300 = 3.32 \\times 10^{-3}\\) bar.",
          "In pascals: \\(3.32 \\times 10^{-3} \\times 10^{5} = 332\\) Pa.",
        ],
        answer: "About 332 Pa",
      },
      selfCheckExample: {
        prompt: "0.50 g of a polymer dissolved to make 100 mL of solution has an osmotic pressure of 0.0083 bar at 300 K. Find its molar mass. (R = 0.083 L bar mol⁻¹ K⁻¹)",
        steps: ["\\(M_2 = \\dfrac{w_2 RT}{\\pi V} = \\dfrac{0.50 \\times 0.083 \\times 300}{0.0083 \\times 0.100} = \\dfrac{12.45}{0.00083}\\)."],
        answer: "15000 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "What are isotonic solutions?", answer: "Solutions having the same osmotic pressure at a given temperature" },
        { prompt: "Red blood cells are placed in a salt solution stronger than 0.9% (w/V). What happens to them, and what is such a solution called?", answer: "Water flows out of the cells and they shrink; the solution is hypertonic" },
        { prompt: "Why is osmotic pressure preferred over other colligative properties for finding the molar mass of a protein?", answer: "It is measured at room temperature, so the protein is not harmed by heat, and its value is large even for a very dilute solution" },
      ],
      pyqExampleId: "5f17d4ae-bd45-47f5-b015-437e224a1a4f",
      traps: [
        {
          title: "Celsius or millilitres in the formula",
          body: "T must be in kelvin (add 273) and V in litres. A temperature left in °C or a volume in mL gives a wrong π.",
        },
        {
          title: "An answer in bar when pascals are asked",
          body: "R decides the unit of π. With R in L bar mol⁻¹ K⁻¹, π is in bar; multiply by 10⁵ for pascals, or use R in Pa L K⁻¹ mol⁻¹ from the start.",
        },
        {
          title: "Reverse osmosis at the osmotic pressure",
          body: "A pressure EQUAL to π only stops osmosis. Reverse osmosis needs a pressure GREATER than π on the solution side.",
        },
      ],
    },
  ],
};
