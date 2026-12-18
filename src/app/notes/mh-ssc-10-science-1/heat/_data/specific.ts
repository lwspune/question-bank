import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_HT_SPECIFIC_NOTE: SubtopicNote = {
  subtopicName: "Specific Heat Capacity",
  title: "Specific Heat Capacity and the Heat Q = m × c × ΔT",
  oneLineDefinition:
    "Specific heat is the heat needed to raise the temperature of unit mass of an object by 1 °C; different substances have different specific heats, and the heat taken in or given out is Q = m × c × ΔT.",
  whyItMatters:
    "12 questions, nine of them from board papers. The board asked 1 calorie in joule (2018), the heat to warm 5 kg of water from 20 °C to 100 °C (2020, 2025), the iron, copper and lead spheres on wax (2023), the definition and units of specific heat (2023, 2025), the use of a calorimeter (2024) and the principle used to measure specific heat (2025). The textbook adds the experiment, a fill in the blank and comparing the specific heats of two objects.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ht-specheat",
      name: "Specific heat and the wax experiment",
      intuition:
        "Give the same heat to equal masses of water and iron and the iron gets much hotter. Each substance needs its own amount of heat to warm up by one degree, and that amount is its specific heat.",
      definition:
        "- **Experiment:** spheres of **iron, copper and lead of equal mass** are kept in boiling water, so all reach **100 °C**, and are put at once on a thick slab of **wax**.\n" +
        "- The sphere that absorbed more heat gives more heat to the wax, melts more wax and goes deeper. **Iron goes deepest**, **lead the least**, copper in between.\n" +
        "- So for an equal rise in temperature, the three spheres absorbed different amounts of heat. This property is the **specific heat capacity**.\n" +
        "- **Specific heat:** the amount of heat energy required to raise the temperature of a **unit mass** of an object by **1 °C**. Symbol **c**.\n" +
        "- **SI unit:** J/kg °C. **CGS unit:** cal/g °C.\n" +
        "- Book values (cal/g °C): water 1.0, paraffin 0.54, kerosene 0.52, aluminium 0.215, iron 0.110, copper 0.095, silver 0.056, mercury 0.033.",
      table: {
        columns: ["Sphere (equal mass, 100 °C)", "Depth in wax", "Specific heat"],
        rows: [
          {
            cells: ["Iron", "Deepest", "Highest of the three"],
            pyqExampleId: "49b7d44c-0345-48a1-a173-e2b7be1319ce",
            noteAmber: "Board 2023 asked which has the maximum and which the minimum specific heat, with a reason.",
          },
          { cells: ["Copper", "In between", "In between"] },
          {
            cells: ["Lead", "Least", "Lowest of the three"],
            pyqExampleId: "0f7b2d30-d1c9-4d4a-966c-f6f6ddfe98f1",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Equal masses of water and kerosene get the same heat. Which one shows the larger rise in temperature, and why?",
        steps: [
          "Specific heat of water is 1.0 cal/g °C and of kerosene 0.52 cal/g °C.",
          "With the same heat and mass, the substance with the smaller specific heat warms more.",
        ],
        answer: "Kerosene, because its specific heat is smaller",
      },
      practiceSet: [
        { prompt: "Why must the three spheres in the wax experiment have equal masses?", answer: "So that the depth in wax depends only on the specific heat of each metal" },
        { prompt: "Which substance in the book's table has the highest specific heat?", answer: "Water, 1.0 cal/g °C" },
      ],
      pyqExampleId: "3e11a8db-b4ef-47c1-8673-fb9f0355a283",
      traps: [
        {
          title: "Specific heat without 'unit mass' and '1 °C'",
          body: "The definition needs both: the heat to raise unit mass by 1 °C. Leaving either out loses the mark.",
        },
        {
          title: "The deepest sphere has the lowest specific heat",
          body: "The deepest sphere gave the most heat to the wax, so it has the highest specific heat (iron).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ht-mct",
      name: "Heat taken in or given out: Q = m × c × ΔT",
      intuition:
        "Heat needed grows with three things: how much stuff there is, what it is made of, and how many degrees you want to warm it.",
      definition:
        "- An object of mass m and specific heat c, whose temperature rises by \\(\\Delta T\\), absorbs heat \\(m \\times c \\times \\Delta T\\). If its temperature falls by \\(\\Delta T\\), it loses the same amount.\n" +
        "- Units must match: m in kg with c in kcal/kg °C (or J/kg °C), or m in g with c in cal/g °C.\n" +
        "- For water, c = 1 kcal/kg °C = 1 cal/g °C. In joule, take c = 4200 J/kg °C when the question gives it. **1 cal = 4.18 J**.\n" +
        "- With equal heat and equal mass, \\(c \\propto \\dfrac{1}{\\Delta T}\\): the object that warms less has the larger specific heat.",
      formula: {
        label: "Heat absorbed or lost",
        latex: "Q = m \\times c \\times \\Delta T",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass of the object" },
          { symbol: "\\(c\\)", meaning: "specific heat" },
          { symbol: "\\(\\Delta T\\)", meaning: "rise or fall in temperature" },
        ],
      },
      authoredExample: {
        prompt: "How much heat is needed to raise the temperature of 3 kg of water from 25 °C to 40 °C? (c = 1 kcal/kg °C)",
        steps: [
          "Given: \\(m = 3\\ \\text{kg}\\), \\(c = 1\\ \\text{kcal/kg}\\,^\\circ\\text{C}\\), \\(\\Delta T = 40 - 25 = 15\\,^\\circ\\text{C}\\).",
          "Formula: \\(Q = m \\times c \\times \\Delta T\\).",
          "Substitution: \\(Q = 3 \\times 1 \\times 15\\).",
          "\\(Q = 45\\ \\text{kcal}\\).",
        ],
        answer: "45 kcal",
      },
      selfCheckExample: {
        prompt: "An aluminium block of mass 500 g is heated through 12 °C. How much heat does it absorb? (specific heat of aluminium = 0.215 cal/g °C)",
        steps: [
          "\\(Q = m \\times c \\times \\Delta T = 500 \\times 0.215 \\times 12\\).",
          "\\(Q = 1290\\ \\text{cal}\\).",
        ],
        answer: "1290 cal",
      },
      practiceSet: [
        { prompt: "How much heat raises 200 g of kerosene by 10 °C? (c = 0.52 cal/g °C)", answer: "\\(200 \\times 0.52 \\times 10 = 1040\\ \\text{cal}\\)" },
        { prompt: "Express 50 kcal in joule. (1 cal = 4.18 J)", answer: "\\(50000 \\times 4.18 = 209000\\ \\text{J}\\)" },
        { prompt: "Equal masses of water and iron get the same heat. Which warms more?", answer: "Iron, because its specific heat is smaller" },
      ],
      pyqExampleId: "a55e1bbb-47e1-407a-9853-71e1b88628cc",
      traps: [
        {
          title: "Mixing grams with kcal/kg",
          body: "With c in kcal/kg °C the mass must be in kg; with c in cal/g °C, in g. Mixing them gives an answer 1000 times wrong.",
        },
        {
          title: "Using the final temperature for ΔT",
          body: "ΔT is the change in temperature, final minus initial, not the final temperature itself.",
        },
        {
          title: "1 cal as 4.2 J or 4.184 J",
          body: "The book's value is 1 cal = 4.18 J. Use it unless the question gives another.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ht-calorimeter",
      name: "Measuring specific heat: mixing method and calorimeter",
      intuition:
        "Drop a hot metal piece into water and wait. The heat the metal loses is exactly the heat the water and the vessel gain, so measuring their temperatures tells you the metal's specific heat.",
      definition:
        "- The specific heat of an object is measured by the **mixing method**, using a **calorimeter**.\n" +
        "- A hot solid is put in water in the calorimeter. Heat is exchanged till the solid, the water and the calorimeter reach the **same temperature**.\n" +
        "- **Principle of heat exchange:** heat lost by the solid = heat gained by the water + heat gained by the calorimeter: \\(Q = Q_1 + Q_2\\).\n" +
        "- If the specific heats of water and the calorimeter are known, the specific heat of the solid can be calculated.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Use of a calorimeter", "To measure the specific heat of an object by the mixing method"],
            pyqExampleId: "cdd83fe2-d7ec-48cd-88cf-13836ebf6576",
            noteAmber: "Board 2024 asked the use of a calorimeter.",
          },
          {
            cells: ["Principle used", "Principle of heat exchange: heat lost by the hot object = heat gained by the cold object"],
            pyqExampleId: "16cb514a-1c3c-4853-9e1f-0b8b51447d6a",
            noteAmber: "Board 2025 asked to name and state this principle.",
          },
          { cells: ["Heat equation", "Heat lost by the solid = heat gained by water + heat gained by calorimeter"] },
        ],
      },
      practiceSet: [
        { prompt: "Which three bodies share heat when a hot solid is dropped into water in a calorimeter?", answer: "The solid, the water and the calorimeter" },
        { prompt: "What must be known to find the specific heat of a solid by the mixing method?", answer: "The specific heats of water and of the calorimeter, and all masses and temperatures" },
      ],
      pyqExampleId: "cdd83fe2-d7ec-48cd-88cf-13836ebf6576",
      traps: [
        {
          title: "Leaving out the calorimeter",
          body: "The calorimeter also gains heat. Heat lost by the solid equals the heat gained by the water plus the calorimeter.",
        },
      ],
    },
  ],
};
