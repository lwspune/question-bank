import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CC_SATURATED_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Saturated and Unsaturated Carbon Compounds",
  oneLineDefinition:
    "A carbon compound with only single bonds between its carbon atoms is saturated (the alkanes); one with a double or triple bond is unsaturated (alkenes and alkynes), and the unsaturated ones are more reactive.",
  whyItMatters:
    "1 question, a one-mark MCQ of 2025: pick the saturated hydrocarbon from four two-carbon and six-carbon formulas. Learn the general formula of each family so you can spot the single-bonded one at a glance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtscc-saturation",
      name: "Alkanes, alkenes and alkynes",
      intuition:
        "A saturated compound has every carbon bond already used for single links, so nothing more can be added. A double or triple bond is a spare link that can open up and take on extra atoms.",
      definition:
        "- **Hydrocarbon:** a compound of carbon and hydrogen only.\n" +
        "- **Saturated:** carbon atoms joined by **single bonds** only. These are the **alkanes**, general formula CₙH₂ₙ₊₂.\n" +
        "- **Unsaturated:** at least one **double bond** (alkenes, CₙH₂ₙ) or **triple bond** (alkynes, CₙH₂ₙ₋₂) between carbon atoms.\n" +
        "- Unsaturated compounds are **more reactive**. With hydrogen and a nickel or palladium catalyst they add hydrogen and become saturated (**hydrogenation**, used to turn vegetable oils into fats).\n" +
        "- Saturated hydrocarbons generally burn with a **clean flame**; unsaturated ones give a **yellow flame with lots of black smoke**.\n" +
        "- Carbon can also form **rings**, saturated or unsaturated. Benzene is a ring of carbons with alternate double bonds, so it is unsaturated.",
      table: {
        columns: ["Family", "Bond between carbons", "General formula", "Examples"],
        rows: [
          { cells: ["Alkane (saturated)", "Single", "CₙH₂ₙ₊₂", "Propane C₃H₈, butane C₄H₁₀"] },
          { cells: ["Alkene (unsaturated)", "Double", "CₙH₂ₙ", "Propene C₃H₆, butene C₄H₈"] },
          { cells: ["Alkyne (unsaturated)", "Triple", "CₙH₂ₙ₋₂", "Propyne C₃H₄, butyne C₄H₆"] },
        ],
      },
      practiceSet: [
        { prompt: "Is C₃H₄ saturated or unsaturated?", answer: "Unsaturated: it fits CₙH₂ₙ₋₂, propyne, with a triple bond" },
        { prompt: "Which catalyst is used to add hydrogen to vegetable oils?", answer: "Nickel (or palladium)" },
        { prompt: "What kind of flame does a saturated hydrocarbon generally give?", answer: "A clean flame (unsaturated ones give a yellow, smoky flame)" },
      ],
      pyqExampleId: "bab3f766-123f-41c2-8650-6ca1b5767662",
      traps: [
        {
          title: "Judging by the look of the formula",
          body: "Test the formula: a chain hydrocarbon is saturated only if it fits CₙH₂ₙ₊₂. Compare the hydrogens with twice the carbons plus two; fewer hydrogens mean a double or triple bond.",
        },
        {
          title: "Benzene as saturated",
          body: "Benzene is a ring of carbon atoms with alternate DOUBLE bonds, so it is unsaturated, though it has no open chain.",
        },
      ],
    },
  ],
};
