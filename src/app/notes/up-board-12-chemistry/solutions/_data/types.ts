import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Solutions",
  title: "Types of Solutions: Solute, Solvent and the Nine Kinds",
  oneLineDefinition:
    "A solution is a homogeneous mixture; the solvent, the part there in the largest amount, fixes its state, so a binary solution can be gaseous, liquid or solid, nine kinds in all.",
  whyItMatters:
    "2 questions, both one-mark MCQs in the 2025 papers: pick the gaseous solution (camphor in nitrogen) and pick the solid solution whose solute is a gas (hydrogen in palladium). Both are read straight off the table of nine types, so learn one example for each row.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcso-nine-types",
      name: "The solvent decides the type: nine binary solutions",
      intuition:
        "Ask one question first: which component is there in the largest amount? That one is the solvent, and its state (gas, liquid or solid) is the state of the whole solution. Everything else is a solute. A gas can be the solute in a solid, and a solid can be the solute in a gas, so do not judge the type by the solute.",
      definition:
        "- **Solution:** a homogeneous mixture of two or more components, uniform in composition and properties throughout.\n" +
        "- **Solvent:** the component present in the largest quantity; it determines the physical state of the solution.\n" +
        "- **Solute:** each of the other components.\n" +
        "- **Binary solution:** a solution of just two components.\n" +
        "- Solute and solvent can each be a gas, a liquid or a solid, so there are 3 × 3 = 9 kinds, grouped by the solvent into gaseous, liquid and solid solutions.",
      table: {
        columns: ["Solvent (so the type is)", "Solute", "NCERT example"],
        rows: [
          { cells: ["Gas (gaseous solution)", "Gas", "Mixture of oxygen and nitrogen gases"] },
          { cells: ["Gas (gaseous solution)", "Liquid", "Chloroform mixed with nitrogen gas"] },
          {
            cells: ["Gas (gaseous solution)", "Solid", "Camphor in nitrogen gas"],
            noteAmber: "The 2025 paper asked for an example of a gaseous solution: this one.",
          },
          { cells: ["Liquid (liquid solution)", "Gas", "Oxygen dissolved in water"] },
          { cells: ["Liquid (liquid solution)", "Liquid", "Ethanol dissolved in water"] },
          { cells: ["Liquid (liquid solution)", "Solid", "Glucose dissolved in water"] },
          {
            cells: ["Solid (solid solution)", "Gas", "Solution of hydrogen in palladium"],
            noteAmber: "Board 2025 asked for a solid solution in which the solute is a gas.",
            pyqExampleId: "fa118464-3594-40ac-8a03-ad2863a7f090",
          },
          { cells: ["Solid (solid solution)", "Liquid", "Amalgam of mercury with sodium"] },
          { cells: ["Solid (solid solution)", "Solid", "Copper dissolved in gold"] },
        ],
      },
      selfCheckExample: {
        prompt: "Chloroform vapour is mixed with a large amount of nitrogen gas. Name the solvent, the solute and the type of solution.",
        steps: [
          "Nitrogen is present in the largest amount, so nitrogen is the solvent.",
          "Chloroform is the solute; it is a liquid.",
          "The solvent is a gas, so the solution is a gaseous solution.",
        ],
        answer: "Solvent nitrogen, solute chloroform (a liquid): a gaseous solution.",
      },
      practiceSet: [
        { prompt: "Copper dissolved in gold is which type of solution?", answer: "A solid solution with a solid solute (copper) in a solid solvent (gold)" },
        { prompt: "Which component decides the physical state of a solution?", answer: "The solvent, the component present in the largest quantity" },
        { prompt: "Name a liquid solution that has a solid dissolved in it.", answer: "Glucose dissolved in water" },
      ],
      pyqExampleId: "fa118464-3594-40ac-8a03-ad2863a7f090",
      traps: [
        {
          title: "Judging the type by the solute",
          body: "Hydrogen in palladium has a gas as solute, but palladium (a solid) is the solvent, so it is a SOLID solution. The type always follows the solvent.",
        },
        {
          title: "Mixing up the two gaseous and solid examples",
          body: "Camphor in nitrogen is gaseous (solid in gas); hydrogen in palladium is solid (gas in solid). In an MCQ, find the solvent of each option before choosing.",
        },
      ],
    },
  ],
};
