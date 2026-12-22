import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Solutions",
  title: "Kinds of Solution: Which Component Decides the State",
  oneLineDefinition:
    "A solution is a homogeneous mixture of two or more components; the solvent, usually the component present in the larger amount, sets its physical state, so a binary solution can be gaseous, liquid or solid.",
  whyItMatters:
    "1 question, a 2025 Part A MCQ that named a solid dissolved in a gas and asked which kind of solution it is. One mark, won by a single habit: look at the solvent's state first, then match the pair to the table below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacso-nine-kinds",
      name: "Solvent, solute and the nine binary solutions",
      intuition:
        "Air in a closed room is a gas whatever is floating in it, and sea water is a liquid however much salt it carries. The component there is most of, the solvent, decides what the whole mixture looks like. Every other component is a solute.",
      definition:
        "- **Solution:** a homogeneous mixture of two or more components, with the same composition and properties all through.\n" +
        "- **Solvent:** generally the component present in the largest quantity. Its physical state becomes the state of the solution.\n" +
        "- **Solute:** any component present other than the solvent.\n" +
        "- A **binary solution** has two components. With the solute and the solvent each a gas, a liquid or a solid, there are nine kinds.\n" +
        "- **Quick method for the MCQ:** first name the solvent and its state, which gives gaseous, liquid or solid solution; then check the solute's state against the table.",
      table: {
        columns: ["State of the solution", "Solute", "Solvent", "Example from the book"],
        rows: [
          { cells: ["Gaseous solution", "Gas", "Gas", "A mixture of oxygen and nitrogen gases"] },
          { cells: ["Gaseous solution", "Liquid", "Gas", "Chloroform mixed with nitrogen gas"] },
          { cells: ["Gaseous solution", "Solid", "Gas", "Camphor in nitrogen gas"], pyqExampleId: "76516570-0248-4264-b710-bbf36924fa12", noteAmber: "Board 2025 asked which kind of solution this pair forms." },
          { cells: ["Liquid solution", "Gas", "Liquid", "Oxygen dissolved in water"] },
          { cells: ["Liquid solution", "Liquid", "Liquid", "Ethanol dissolved in water"] },
          { cells: ["Liquid solution", "Solid", "Liquid", "Glucose dissolved in water"] },
          { cells: ["Solid solution", "Gas", "Solid", "Solution of hydrogen in palladium"] },
          { cells: ["Solid solution", "Liquid", "Solid", "Amalgam of mercury with sodium"] },
          { cells: ["Solid solution", "Solid", "Solid", "Copper dissolved in gold"] },
        ],
      },
      practiceSet: [
        { prompt: "Hydrogen gas is absorbed by palladium metal. Which kind of solution is formed?", answer: "A solid solution: the solvent palladium is a solid and the solute hydrogen is a gas" },
        { prompt: "Oxygen is a gas, yet oxygen dissolved in water is called a liquid solution. Why?", answer: "Water is the solvent, and the solvent's state decides the state of the solution" },
        { prompt: "Give one example of a liquid dissolved in a solid.", answer: "An amalgam of mercury with sodium" },
      ],
      pyqExampleId: "76516570-0248-4264-b710-bbf36924fa12",
      traps: [
        {
          title: "Choosing by the solute's state",
          body: "A hurried student sees a solid solute and ticks 'solid solution'. The solvent fixes the state: a solid spread through a gas makes a GASEOUS solution.",
        },
        {
          title: "Aqueous as a fourth kind",
          body: "'Aqueous solution' only says the solvent is water. It is one kind of liquid solution, not a separate state, so it is the wrong pick when a gas is the solvent.",
        },
        {
          title: "Calling any mixture a solution",
          body: "Chalk shaken in water settles on standing, so it is not homogeneous and not a solution. The word homogeneous must appear in a definition.",
        },
      ],
    },
  ],
};
