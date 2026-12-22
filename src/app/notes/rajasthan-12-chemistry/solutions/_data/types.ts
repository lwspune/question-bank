import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Solutions",
  title: "Kinds of Solution: Naming the Solute and the Solvent",
  oneLineDefinition:
    "A solution is a homogeneous mixture of two or more components; the component present in the largest amount is usually the solvent, it fixes the state of the solution, and every other component is a solute.",
  whyItMatters:
    "1 question, a 2026 Section A one-line answer: name the solute and the solvent in the gaseous solution of chloroform in nitrogen gas. The mark goes to the student who knows that the bigger part, here the gas, is the solvent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcso-solvent-decides",
      name: "Which component is the solvent, and the kind of solution it makes",
      intuition:
        "Pour a few drops of a liquid into a large jar of gas and the drops turn to vapour that spreads all through the jar. Most of what is in the jar is still gas, so the mixture behaves like a gas. Whatever there is most of sets the state; that is the solvent.",
      definition:
        "- **Solution:** a homogeneous mixture of two or more components, so any sample taken from any part has the same make-up and the same properties.\n" +
        "- **Solvent:** usually the component present in the largest quantity. Its physical state is the state of the solution.\n" +
        "- **Solute:** any component present in a smaller quantity than the solvent.\n" +
        "- A **binary solution** has two components. The solvent can be a gas, a liquid or a solid, and so can the solute, which gives nine kinds.\n" +
        "- **How to answer:** first find the component present in the larger amount and call it the solvent, then name the kind as 'solute in solvent'.",
      table: {
        columns: ["Mixture", "Solvent", "Solute", "Kind of solution"],
        rows: [
          { cells: ["Air (oxygen spread through nitrogen)", "Nitrogen gas", "Oxygen gas", "Gaseous: gas in gas"] },
          { cells: ["Camphor vapour in nitrogen gas", "Nitrogen gas", "Camphor (a solid)", "Gaseous: solid in gas"] },
          { cells: ["Oxygen held in pond water", "Water", "Oxygen gas", "Liquid: gas in liquid"] },
          { cells: ["Ethanol stirred into water", "Water", "Ethanol", "Liquid: liquid in liquid"] },
          { cells: ["Glucose stirred into water", "Water", "Glucose", "Liquid: solid in liquid"] },
          { cells: ["Hydrogen taken up by palladium", "Palladium", "Hydrogen gas", "Solid: gas in solid"] },
          { cells: ["Sodium amalgam", "Sodium", "Mercury", "Solid: liquid in solid"] },
          { cells: ["Copper in a gold ornament", "Gold", "Copper", "Solid: solid in solid"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the solvent and the kind of solution when hydrogen gas is taken up by palladium metal.", answer: "Palladium is the solvent; it is a solid solution of a gas in a solid" },
        { prompt: "Is muddy water a solution? Give a reason.", answer: "No. The mud settles and different parts have different compositions, so the mixture is not homogeneous" },
        { prompt: "Oxygen is a gas. Why is oxygen dissolved in water called a liquid solution?", answer: "Water, the solvent, is a liquid, and the solvent fixes the state of the solution" },
      ],
      pyqExampleId: "b5be5baa-be2c-484e-a354-972ada55c2a7",
      traps: [
        {
          title: "Calling the liquid the solvent out of habit",
          body: "Water is a solvent so often that students name the liquid as the solvent every time. In a gaseous solution the gas is present in the larger amount, so the gas is the solvent and the liquid vapour is the solute.",
        },
        {
          title: "Taking the state from the solute",
          body: "The SOLVENT decides the state. Hydrogen in palladium is a solid solution even though hydrogen is a gas.",
        },
        {
          title: "A definition with no 'homogeneous'",
          body: "'A mixture of two substances' is not enough for the mark. Say 'homogeneous mixture', that is, the same composition all through.",
        },
      ],
    },
  ],
};
