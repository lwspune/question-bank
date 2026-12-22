import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Carbon Compounds",
  title: "Combustion and the Flame of Carbon Compounds",
  oneLineDefinition:
    "Carbon compounds burn in oxygen to give carbon dioxide, water, heat and light; with enough air the flame is clean and blue, and with too little air the burning is incomplete and leaves soot.",
  whyItMatters:
    "2 questions, both one-mark objective parts: a 2025 true or false on which hydrocarbons give a clean flame, and a 2026 MCQ on why a cooking vessel turns black on the outside. The book's other reactions here (oxidation, addition, substitution) were not asked in 2023 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtscc-combustion",
      name: "Combustion, complete and incomplete",
      intuition:
        "Cooking gas, kerosene and coal are all carbon fuels. Burning joins their carbon and hydrogen with oxygen and lets out the energy stored in them. Give the fire too little air and some carbon escapes unburnt, as black soot.",
      definition:
        "- **Combustion:** carbon and its compounds burn in oxygen to give **carbon dioxide and water**, with **heat and light**. This is why most fuels are carbon compounds.\n" +
        "- **Complete combustion** needs a good supply of air. A gas or kerosene stove has inlets for air so that an oxygen-rich mixture burns with a clean blue flame.\n" +
        "- **Incomplete combustion:** with too little air, some carbon is left unburnt and is deposited as **soot**.\n" +
        "- If the bottoms of cooking vessels get blackened, the air holes of the stove are blocked and **fuel is being wasted**.\n" +
        "- Coal and petroleum also contain some nitrogen and sulphur. Burning them gives oxides of sulphur and nitrogen, which pollute the air.",
      formula: {
        label: "Complete combustion of a hydrocarbon",
        latex: "\\text{hydrocarbon} + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{heat and light}",
      },
      authoredExample: {
        prompt: "Write the balanced equation for the complete combustion of butane, C₄H₁₀.",
        steps: [
          "Four carbons give 4CO₂ and ten hydrogens give 5H₂O.",
          "Oxygen atoms on the right: 4 × 2 + 5 × 1 = 13. That needs 6½ O₂, so double everything to clear the half.",
          "\\(2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\rightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}\\) + heat and light.",
          "Check: C 8 = 8; H 20 = 20; O 26 = 16 + 10.",
        ],
        answer: "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O + heat and light",
      },
      practiceSet: [
        { prompt: "Balance: C₂H₆ + O₂ → CO₂ + H₂O.", answer: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O" },
        { prompt: "Why does a kitchen gas stove have inlets for air?", answer: "So the gas mixes with enough oxygen to burn completely with a clean blue flame" },
        { prompt: "Which two substances form when a hydrocarbon burns completely?", answer: "Carbon dioxide and water" },
      ],
      pyqExampleId: "987b60cb-006c-4839-a8b8-efdbc0ee15aa",
      traps: [
        {
          title: "Blaming the food or a damp fuel",
          body: "A black layer on the OUTSIDE of a pot is soot from fuel that is not burning completely. The fix is to clean the stove's air holes, not to cook longer.",
        },
        {
          title: "Heat and light left out",
          body: "A combustion equation in a written answer should end with \"+ heat and light\". The energy given out is the reason we burn fuels.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscc-flames",
      name: "Clean flame or sooty flame",
      intuition:
        "The colour of a flame tells you how well a fuel is burning. Blue and clean means the carbon is all turning into carbon dioxide. Yellow and smoky means bits of carbon are glowing and escaping as smoke.",
      definition:
        "- **Saturated hydrocarbons** generally give a **clean flame**.\n" +
        "- **Unsaturated** carbon compounds give a **yellow flame with lots of black smoke**. A metal plate held over such a flame gets a sooty layer.\n" +
        "- Air matters too: if the air supply is limited, even a saturated hydrocarbon burns incompletely and gives a sooty flame.",
      table: {
        columns: ["What is burning", "Flame", "Why"],
        rows: [
          { cells: ["Saturated hydrocarbon with enough air", "Clean, blue", "Complete combustion"] },
          { cells: ["Unsaturated carbon compound", "Yellow, with lots of black smoke", "Not all the carbon burns, so soot forms"] },
          { cells: ["Saturated hydrocarbon with too little air", "Sooty", "Incomplete combustion"] },
        ],
      },
      practiceSet: [
        { prompt: "A stove burning a saturated fuel gives a yellow, smoky flame. What has gone wrong?", answer: "The air supply is limited, so the fuel burns incompletely" },
        { prompt: "What colour is the flame of a gas stove burning an oxygen-rich mixture?", answer: "Blue" },
        { prompt: "Name the pollutants formed when coal burns, because of the nitrogen and sulphur in it.", answer: "Oxides of sulphur and oxides of nitrogen" },
      ],
      pyqExampleId: "74643c23-aa61-42e2-83d1-f0de6db89db1",
      traps: [
        {
          title: "Saturated always burns clean",
          body: "Saturated hydrocarbons burn clean only with enough air. Block the air and they too give a sooty flame.",
        },
        {
          title: "Clean and sooty swapped",
          body: "Remember the pair: SATURATED, clean flame; UNSATURATED, yellow and smoky. A true or false item often swaps the two words.",
        },
      ],
    },
  ],
};
