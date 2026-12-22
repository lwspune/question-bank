import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_CARBONYLS_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Metal Carbonyls",
  title: "Metal Carbonyls: Structures and Synergic Bonding",
  oneLineDefinition:
    "Homoleptic metal carbonyls such as Ni(CO)₄, Fe(CO)₅ and Cr(CO)₆ carry only CO ligands, with the metal in the zero oxidation state; their metal-carbon bond is a σ bond from CO to the metal plus a π bond from the metal back to CO, and the two strengthen each other.",
  whyItMatters:
    "1 question: a 2025 one-mark part asking the central metal atom in tetracarbonylnickel(0). Know the metal, its zero oxidation state and the shape of each common carbonyl.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-carbonyl",
      name: "Homoleptic carbonyls and the synergic bond",
      intuition:
        "Carbon monoxide is a neutral molecule and the common carbonyls are neutral too, so the metal carries no charge. The bond holds well because electrons flow both ways: CO hands a pair to the metal, and the metal hands some electron density back into CO.",
      definition:
        "- **Homoleptic carbonyls** contain carbonyl ligands only and are formed by most transition metals.\n" +
        "- CO binds through **carbon**. CO is neutral, so in a neutral carbonyl the **metal is in the zero oxidation state**.\n" +
        "- **σ bond:** the lone pair on carbon is donated into a vacant metal orbital.\n" +
        "- **π bond:** a pair of electrons from a filled metal d orbital is donated back into the vacant antibonding π* orbital of CO.\n" +
        "- **Synergic bonding:** each bond strengthens the other, so the metal-carbon bond has both σ and π character and the carbonyl is stable.",
      table: {
        columns: ["Carbonyl", "IUPAC name", "Structure"],
        rows: [
          { cells: ["[Ni(CO)₄]", "Tetracarbonylnickel(0)", "Tetrahedral"], noteAmber: "Board 2025 asked the central metal atom of this carbonyl." },
          { cells: ["[Fe(CO)₅]", "Pentacarbonyliron(0)", "Trigonal bipyramidal"] },
          { cells: ["[Cr(CO)₆]", "Hexacarbonylchromium(0)", "Octahedral"] },
          { cells: ["[Mn₂(CO)₁₀]", "Decacarbonyldimanganese(0)", "Two square pyramidal Mn(CO)₅ units joined by a Mn-Mn bond"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the oxidation state of chromium in hexacarbonylchromium(0)?", answer: "Zero" },
        { prompt: "What is the shape of pentacarbonyliron(0)?", answer: "Trigonal bipyramidal" },
        { prompt: "Into which orbital of CO does the metal donate electrons in the π part of the bond?", answer: "The vacant antibonding π* orbital of CO" },
      ],
      pyqExampleId: "0f13ab02-742b-464e-b69c-2e2a9a4d9dd9",
      traps: [
        {
          title: "CO bonded through oxygen",
          body: "In a metal carbonyl the carbon atom gives its lone pair to the metal. Write M-C-O, not M-O-C.",
        },
        {
          title: "Coordination number taken as the oxidation state",
          body: "Five CO ligands give iron a coordination number of 5, but CO is neutral, so iron is still in the zero oxidation state.",
        },
      ],
    },
  ],
};
