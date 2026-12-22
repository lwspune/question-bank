import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Solutions",
  title: "What a Solution Is: Solvent, Solute and the Nine Kinds",
  oneLineDefinition:
    "A solution is a homogeneous mixture of two or more components; the component present in the largest amount is the solvent and fixes the state, so solutions can be gaseous, liquid or solid.",
  whyItMatters:
    "2 questions: a 2-mark definition of a solution (2023) and a 2025 MCQ asking what a homogeneous mixture of two or more components is called. Both are won by one exact sentence: homogeneous mixture, two or more components, uniform composition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcso-homogeneous-mixture",
      name: "Solution, solvent, solute and the kinds of solution",
      intuition:
        "Stir sugar into water and you can no longer see where the sugar is: every spoonful tastes the same. That sameness all through is what makes a mixture a solution. Sand in water settles, so it is not one.",
      definition:
        "- **Solution:** a homogeneous mixture of two or more components. Homogeneous means its composition and properties are uniform throughout.\n" +
        "- **Solvent:** generally the component present in the largest quantity. It decides the physical state of the solution.\n" +
        "- **Solute:** each component other than the solvent.\n" +
        "- A **binary solution** has just two components. Each may be a solid, a liquid or a gas, which gives the nine kinds in the table.\n" +
        "- **For a 2-mark definition**, write the definition of a solution, then name the solvent and the solute.",
      table: {
        columns: ["Kind of solution", "Solute in solvent", "Common example"],
        rows: [
          { cells: ["Gaseous", "Gas in gas", "Oxygen and nitrogen gases mixed"] },
          { cells: ["Gaseous", "Liquid in gas", "Chloroform mixed with nitrogen gas"] },
          { cells: ["Gaseous", "Solid in gas", "Camphor in nitrogen gas"] },
          { cells: ["Liquid", "Gas in liquid", "Oxygen dissolved in water"] },
          { cells: ["Liquid", "Liquid in liquid", "Ethanol dissolved in water"] },
          { cells: ["Liquid", "Solid in liquid", "Glucose dissolved in water"] },
          { cells: ["Solid", "Gas in solid", "Hydrogen in palladium"] },
          { cells: ["Solid", "Liquid in solid", "Amalgam of mercury with sodium"] },
          { cells: ["Solid", "Solid in solid", "Copper dissolved in gold"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a mixture of chalk powder and water a solution? Give a reason.", answer: "No. The chalk settles, so the mixture is not homogeneous" },
        { prompt: "In camphor in nitrogen gas, which component is the solvent and what kind of solution is it?", answer: "Nitrogen is the solvent, so it is a gaseous solution (a solid in a gas)" },
        { prompt: "What is a binary solution?", answer: "A solution made of only two components" },
      ],
      pyqExampleId: "21a69b35-787c-4f88-9d62-c1666adcfc58",
      traps: [
        {
          title: "Leaving out 'homogeneous'",
          body: "A definition that says only 'a mixture of two substances' loses the mark. The word that makes it a solution is HOMOGENEOUS: the same composition all through.",
        },
        {
          title: "Picking 'solvent' for the whole mixture",
          body: "The solvent is only ONE component of the solution. The homogeneous mixture itself is the solution, so in the objective question choose 'solution', not 'solvent' or 'solute'.",
        },
        {
          title: "Deciding the state from the solute",
          body: "The SOLVENT fixes the state. Oxygen in water is a liquid solution even though oxygen is a gas.",
        },
      ],
    },
  ],
};
