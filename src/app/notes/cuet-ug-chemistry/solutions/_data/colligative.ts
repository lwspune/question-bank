import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_SO_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties and the van't Hoff Factor",
  title: "Colligative Properties and the van't Hoff Factor",
  oneLineDefinition:
    "Properties that depend only on how many solute particles there are: osmotic pressure and its uses, the rise in boiling point and fall in freezing point, and the van't Hoff factor for solutes that split up or join together.",
  whyItMatters:
    "This page has 9 of the chapter's 19 questions, four of them in 2026. Five are on osmosis and osmotic pressure (what equal osmotic pressure means, a numerical, statements on reverse osmosis and edema, osmosis in plants, a match list), one is on the elevation of boiling point, and three are on the van't Hoff factor: for a weak acid, for a salt, and for a solute that associates.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcso-osmotic",
      name: "Osmotic pressure",
      intuition:
        "Solvent flows through a semipermeable membrane from the pure solvent (or the dilute side) into the more concentrated solution. The extra pressure you must put on the solution to stop that flow is its osmotic pressure. It behaves like the pressure of an ideal gas made of the solute particles.",
      definition:
        "- \\(\\pi = CRT = \\dfrac{n}{V}RT\\), so \\(\\pi V = nRT\\): with the same \\(\\pi\\), T and V, two solutions hold the same number of moles of SOLUTE.\n" +
        "- C in mol L\\(^{-1}\\), \\(R = 0.0821\\ \\text{L atm K}^{-1}\\text{mol}^{-1}\\), T in kelvin, so \\(\\pi\\) comes out in atm.\n" +
        "- Molar mass from it: \\(M = \\dfrac{wRT}{\\pi V}\\). It is the method of choice for proteins and polymers: it works at room temperature and gives a measurable pressure even for very dilute solutions.\n" +
        "- For an electrolyte multiply by the van't Hoff factor: \\(\\pi = iCRT\\).",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi = CRT = \\frac{n}{V}RT, \\qquad M = \\frac{wRT}{\\pi V}",
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of a 0.1 M glucose solution at 27 °C (R = 0.0821 L atm K⁻¹ mol⁻¹).",
        steps: ["T = 300 K. \\(\\pi = CRT = 0.1 \\times 0.0821 \\times 300 = 2.46\\ \\text{atm}\\)."],
        answer: "2.46 atm",
      },
      selfCheckExample: {
        prompt: "2 g of a protein in 100 mL of solution gives an osmotic pressure of 0.0246 atm at 300 K. Find its molar mass.",
        steps: ["\\(M = \\dfrac{wRT}{\\pi V} = \\dfrac{2 \\times 0.0821 \\times 300}{0.0246 \\times 0.1} \\approx 2.0 \\times 10^{4}\\ \\text{g mol}^{-1}\\)."],
        answer: "About 20,000 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "What unit must T be in for π = CRT?", answer: "Kelvin" },
        { prompt: "Why is osmotic pressure used for the molar mass of proteins?", answer: "It works at room temperature and gives a measurable value for very dilute solutions" },
        { prompt: "Two solutions have the same osmotic pressure. What are they called?", answer: "Isotonic" },
        { prompt: "How does π change if the molar concentration is halved at the same temperature?", answer: "It halves" },
      ],
      pyqExampleId: "be6c6261-c86d-481c-817d-58ad74e703e1",
      traps: [
        {
          title: "Celsius into kelvin",
          body: "π = CRT needs T in kelvin: 27 °C is 300 K. Putting 27 into the formula gives a value about eleven times too small.",
        },
        {
          title: "Millilitres into litres",
          body: "With R = 0.0821 L atm K⁻¹ mol⁻¹ the volume must be in litres: 100 mL is 0.1 L. Leaving it as 100 makes the answer 1000 times off.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcso-osmosis-uses",
      name: "Osmosis and reverse osmosis in daily life",
      intuition:
        "Wherever a membrane separates two solutions of different strength, water moves towards the stronger one. Living things use this all the time; pushing harder than the osmotic pressure reverses the flow, which is how sea water is made drinkable.",
      definition:
        "- **Osmosis**: solvent flows from the dilute side (low solute) to the concentrated side through a semipermeable membrane.\n" +
        "- **Reverse osmosis**: a pressure LARGER than the osmotic pressure on the concentrated (solution) side drives pure solvent out of it; used to desalinate sea water. The membrane is often cellulose acetate, which lets water through but not impurities.\n" +
        "- A cell in a hypertonic solution loses water and shrinks; in a hypotonic solution it gains water and swells.",
      table: {
        columns: ["Effect", "What happens"],
        rows: [
          { cells: ["Water rising in plants", "Root cells hold a stronger solution than soil water, so water enters by osmosis"] },
          { cells: ["Edema", "Swelling from water held in body tissues by osmosis"] },
          { cells: ["Salting meat, sugaring fruit", "Bacteria lose water by osmosis and die, so the food keeps"] },
          { cells: ["Raw mango in salt water", "It shrivels as water leaves it"] },
          { cells: ["Wilted flowers in fresh water", "They revive as water enters"] },
          { cells: ["Desalination", "Reverse osmosis through a cellulose acetate membrane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Red blood cells are put in a strong salt solution. What happens to them, and why?",
        steps: ["The salt solution is hypertonic to the cell contents, so water leaves the cells by osmosis."],
        answer: "They shrink",
      },
      practiceSet: [
        { prompt: "What pressure must be applied, and on which side, for reverse osmosis?", answer: "More than the osmotic pressure, on the solution side" },
        { prompt: "Which membrane material is common in reverse osmosis plants?", answer: "Cellulose acetate" },
        { prompt: "Why do people who eat a lot of salt get puffy?", answer: "Water is held in tissues by osmosis (edema)" },
        { prompt: "Why does salted meat keep without going bad?", answer: "Bacteria on it lose water by osmosis and die" },
      ],
      pyqExampleId: "3e1f96ad-ba6a-4e97-bdea-df4fec66b51f",
      traps: [
        {
          title: "Osmosis runs dilute to concentrated",
          body: "The SOLVENT moves towards the side with more solute. Reverse osmosis is the opposite flow and needs an outside push above the osmotic pressure.",
        },
        {
          title: "Hypertonic outside: the cell shrinks",
          body: "Water leaves a cell placed in a stronger (hypertonic) solution and enters one placed in a weaker (hypotonic) solution. Reversing the two is the usual slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcso-boiling-freezing",
      name: "Elevation of boiling point and depression of freezing point",
      intuition:
        "A non-volatile solute lowers the solvent's vapour pressure. The solution then has to be heated further before its vapour pressure reaches the outside pressure, so it boils higher; and it has to be cooled further before it freezes. Both shifts grow with the number of solute particles.",
      definition:
        "- \\(\\Delta T_b = K_b\\,m\\) and \\(\\Delta T_f = K_f\\,m\\), with m the molality.\n" +
        "- The solution always boils HIGHER and freezes LOWER than the pure solvent.\n" +
        "- \\(K_b\\) (ebullioscopic) and \\(K_f\\) (cryoscopic) constants belong to the solvent; unit K kg mol\\(^{-1}\\). For water \\(K_f = 1.86\\), \\(K_b = 0.52\\).\n" +
        "- Molar mass: \\(M = \\dfrac{1000\\,K\\,w}{\\Delta T\\,W}\\) (w g solute, W g solvent).\n" +
        "- For an electrolyte multiply by i: \\(\\Delta T = iKm\\).",
      formula: {
        label: "Boiling and freezing point",
        latex: "\\Delta T_b = iK_b m, \\qquad \\Delta T_f = iK_f m",
      },
      authoredExample: {
        prompt: "A 0.4 molal solution of a non-electrolyte is made in water (K_f = 1.86 K kg mol⁻¹). Find its freezing point.",
        steps: ["\\(\\Delta T_f = 1.86 \\times 0.4 = 0.744\\ \\text{K}\\).", "Freezing point \\(= 0 - 0.744 = -0.744\\ ^{\\circ}\\text{C}\\)."],
        answer: "−0.744 °C",
      },
      selfCheckExample: {
        prompt: "Which lowers the freezing point of water more: 0.1 m urea or 0.1 m NaCl?",
        steps: ["Urea does not ionise (i = 1); NaCl gives two ions (i = 2), so its depression is about twice as large."],
        answer: "0.1 m NaCl",
      },
      practiceSet: [
        { prompt: "What is the unit of K_b?", answer: "K kg mol⁻¹" },
        { prompt: "Is the elevation of boiling point proportional to molarity or to molality?", answer: "Molality" },
        { prompt: "Why is salt spread on icy roads?", answer: "It lowers the freezing point of water" },
        { prompt: "Does a non-volatile solute raise or lower the vapour pressure of the solvent?", answer: "Lowers it" },
      ],
      pyqExampleId: "86495842-5c8f-4b1d-9922-e483f9c34b71",
      traps: [
        {
          title: "Boiling point always goes UP",
          body: "A statement that a solution boils lower than its pure solvent is false for a non-volatile solute: the lowered vapour pressure means more heating is needed.",
        },
        {
          title: "Molality, not molarity",
          body: "\\(\\Delta T = Km\\) uses moles per kilogram of solvent. Using molarity is a common wrong step in the sums.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcso-vant-hoff",
      name: "The van't Hoff factor and abnormal molar masses",
      intuition:
        "Colligative properties count particles. A salt that splits into ions makes more particles than formula units, so its effect is larger; molecules that pair up make fewer, so it is smaller. The van't Hoff factor i is that ratio of particles actually present to formula units dissolved.",
      definition:
        "- \\(i = \\dfrac{\\text{observed colligative property}}{\\text{calculated colligative property}} = \\dfrac{\\text{normal molar mass}}{\\text{observed molar mass}}\\).\n" +
        "- Complete dissociation: i = number of ions per formula unit. A complex ion stays whole: \\(\\text{K}_4[\\text{Fe(CN)}_6]\\) gives 5 ions.\n" +
        "- Partial dissociation into n ions (degree \\(\\alpha\\)): \\(i = 1 + (n - 1)\\alpha\\), so a weak electrolyte has \\(1 < i < n\\).\n" +
        "- Association of n molecules into one (degree \\(\\alpha\\)): \\(i = 1 - \\alpha + \\dfrac{\\alpha}{n}\\), so \\(i < 1\\) (acetic acid pairs up in benzene).\n" +
        "- i > 1: dissociation, observed molar mass lower than normal. i < 1: association, observed molar mass higher.",
      formula: {
        label: "van't Hoff factor",
        latex: "i = 1 + (n - 1)\\alpha \\;\\text{(dissociation)}, \\qquad i = 1 - \\alpha + \\frac{\\alpha}{n} \\;\\text{(association)}",
      },
      authoredExample: {
        prompt: "A solute dimerises (n = 2) in benzene, and 60% of it is associated. Find i.",
        steps: ["\\(i = 1 - 0.6 + \\dfrac{0.6}{2} = 0.4 + 0.3 = 0.7\\)."],
        answer: "0.7",
      },
      selfCheckExample: {
        prompt: "A salt AB is 40% dissociated in water. Find i.",
        steps: ["It gives n = 2 ions: \\(i = 1 + (2 - 1)(0.4) = 1.4\\)."],
        answer: "1.4",
      },
      practiceSet: [
        { prompt: "What is i for MgCl₂ on complete dissociation?", answer: "3" },
        { prompt: "What is i for K₄[Fe(CN)₆] on complete dissociation?", answer: "5" },
        { prompt: "Acetic acid associates in benzene. Is i more or less than 1?", answer: "Less than 1" },
        { prompt: "If i > 1, is the observed molar mass higher or lower than the normal one?", answer: "Lower" },
      ],
      pyqExampleId: "87b3eaa6-6739-4809-8f44-09041ee371b5",
      traps: [
        {
          title: "The complex ion counts as ONE",
          body: "In \\(\\text{K}_3[\\text{Fe(CN)}_6]\\) the bracket stays together: 3 K⁺ and one complex ion make i = 4, not 10.",
        },
        {
          title: "Weak acid in water: between 1 and 2",
          body: "Acetic acid ionises only partly in water, so 1 < i < 2. Less than 1 is its pairing in benzene, a different solvent.",
        },
        {
          title: "Two formulas, two directions",
          body: "Dissociation raises i above 1; association drops it below 1. Using the dissociation formula for an association question gives an impossible n.",
        },
      ],
    },
  ],
};
