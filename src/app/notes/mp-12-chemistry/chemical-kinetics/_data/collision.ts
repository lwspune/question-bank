import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_COLLISION_NOTE: SubtopicNote = {
  subtopicName: "Collision Theory of Chemical Reactions",
  title: "Collision Theory, Effective Collisions and Molecularity",
  oneLineDefinition:
    "Collision theory says molecules react only when they collide with enough energy (the threshold energy) and the right orientation; the number of species that must collide at once in an elementary step is its molecularity.",
  whyItMatters:
    "1 question, from 2024: the definition of the molecularity of a chemical reaction, set as the OR to the definition of the rate of reaction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcck-collision",
      name: "Collisions and the molecularity of a reaction",
      intuition:
        "Picture reactant molecules as hard balls flying about. Most bumps do nothing; only a hit that is hard enough and lined up the right way breaks old bonds and makes new ones. Count how many balls must meet in that one hit, and you have the molecularity.",
      definition:
        "- **Collision theory** (Trautz and Lewis) is based on the kinetic theory of gases: molecules are hard spheres and react when they collide.\n" +
        "- **Collision frequency (Z):** the number of collisions per second per unit volume of the reaction mixture.\n" +
        "- For \\(\\text{A} + \\text{B} \\rightarrow\\) products: Rate \\(= Z_{AB}\\,e^{-E_a/RT}\\).\n" +
        "- **Effective collisions:** collisions with enough energy (the **threshold energy**) and the **proper orientation**. Only these form products.\n" +
        "- The **probability or steric factor P** allows for orientation: Rate \\(= P\\,Z_{AB}\\,e^{-E_a/RT}\\).\n" +
        "- **Molecularity:** the number of reacting species (atoms, ions or molecules) that must collide at the same time in an elementary reaction. It is 1, 2 or 3.",
      table: {
        columns: ["Molecularity", "Species that collide", "Example"],
        rows: [
          { cells: ["Unimolecular", "One", "NH₄NO₂ → N₂ + 2H₂O"], noteAmber: "Board 2024 asked the definition of molecularity." },
          { cells: ["Bimolecular", "Two", "2HI → H₂ + I₂"] },
          { cells: ["Termolecular", "Three", "2NO + O₂ → 2NO₂"] },
        ],
      },
      practiceSet: [
        { prompt: "What two conditions make a collision effective?", answer: "Energy at least equal to the threshold energy, and the proper orientation of the molecules" },
        { prompt: "What does the steric factor P account for?", answer: "The need for the colliding molecules to be properly oriented" },
        { prompt: "Why are reactions of molecularity three rare and slow?", answer: "Three species seldom collide at the same instant" },
      ],
      pyqExampleId: "c4d001e5-f5c5-49a0-b252-5295a64a710f",
      traps: [
        {
          title: "Every collision gives products",
          body: "Only effective collisions react: enough energy AND the right orientation. Molecules that hit the wrong way simply bounce back.",
        },
        {
          title: "A definition without 'at the same time'",
          body: "Molecularity counts species colliding SIMULTANEOUSLY in an elementary step. Leave out either word and the definition is incomplete.",
        },
      ],
    },
  ],
};
