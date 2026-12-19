import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Solutions",
  title: "Types of Solutions: Solid, Liquid and Gaseous",
  oneLineDefinition:
    "A solution is a uniform mixture of two or more substances; the solvent decides its physical state, so there are gaseous, liquid and solid solutions, nine kinds in all.",
  whyItMatters:
    "1 question, a 2023 short answer: give an example of a solution of a gas in a solid. It is a quick mark if you can pair each of the nine solute and solvent combinations with one everyday example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcso-nine-kinds",
      name: "The nine kinds of solution with examples",
      intuition:
        "Whatever is present in the larger amount is the solvent, and its state decides whether the solution is a gas, a liquid or a solid. Each of the three can carry a gas, a liquid or a solid dissolved in it, which gives nine pairs.",
      definition:
        "- **Solution:** a homogeneous mixture of two or more components; its composition and properties are the same all through.\n" +
        "- **Solvent:** the component present in the largest amount; it fixes the physical state of the solution.\n" +
        "- **Solute:** any other component.\n" +
        "- A **binary solution** has two components.",
      table: {
        columns: ["Solution", "Solute", "Example"],
        rows: [
          { cells: ["Gaseous", "Gas", "Mixture of oxygen and nitrogen"] },
          { cells: ["Gaseous", "Liquid", "Chloroform mixed with nitrogen gas"] },
          { cells: ["Gaseous", "Solid", "Camphor in nitrogen gas"] },
          { cells: ["Liquid", "Gas", "Oxygen dissolved in water"] },
          { cells: ["Liquid", "Liquid", "Ethanol dissolved in water"] },
          { cells: ["Liquid", "Solid", "Glucose dissolved in water"] },
          { cells: ["Solid", "Gas", "Hydrogen in palladium"], pyqExampleId: "537cbd5e-43c2-4523-85ad-ecedc7934ef3", noteAmber: "Board 2023 asked for an example of this kind." },
          { cells: ["Solid", "Liquid", "Amalgam of mercury with sodium"] },
          { cells: ["Solid", "Solid", "Copper dissolved in gold"] },
        ],
      },
      practiceSet: [
        { prompt: "Give an example of a solid solution in which the solute is a liquid.", answer: "An amalgam of mercury with sodium" },
        { prompt: "Which component decides the physical state of a solution?", answer: "The solvent, the component present in the largest amount" },
        { prompt: "Name the type of solution: oxygen dissolved in water.", answer: "A liquid solution with a gaseous solute" },
      ],
      pyqExampleId: "537cbd5e-43c2-4523-85ad-ecedc7934ef3",
      traps: [
        {
          title: "Calling the smaller component the solvent",
          body: "The solvent is the component present in the LARGER amount. In 22-carat gold, gold is the solvent and copper the solute.",
        },
        {
          title: "Air as a gas in a liquid",
          body: "Air is a GASEOUS solution: oxygen and other gases in nitrogen. Oxygen in water is the gas-in-liquid kind.",
        },
      ],
    },
  ],
};
