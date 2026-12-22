import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Amines",
  title: "Structure of Amines: sp³ Nitrogen and a Pyramidal Shape",
  oneLineDefinition:
    "The nitrogen of an amine is sp³ hybridised: three of its orbitals bond to carbon or hydrogen and the fourth holds an unshared pair, so the molecule is pyramidal with bond angles a little under 109.5°.",
  whyItMatters:
    "2 questions, both objective parts of the 2026 paper: an MCQ on the hybridisation of nitrogen in an amine, and a blank on the shape of trimethylamine.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcam-sp3-pyramid",
      name: "Four sp³ orbitals, three bonds and one unshared pair",
      intuition:
        "Count everything round the nitrogen: three bonds and one pair of electrons that is not shared, four groups in all. Four groups need four sp³ orbitals, pointing roughly to the corners of a tetrahedron. A shape is named by the atoms you can see, and with one corner taken by the pair, the three atoms and the nitrogen make a pyramid.",
      definition:
        "- Nitrogen in an amine is **trivalent**, just as in ammonia, and keeps **one unshared pair** of electrons.\n" +
        "- Its orbitals are **sp³ hybridised**. Three of them overlap with orbitals of carbon or hydrogen, depending on the amine; the fourth holds the unshared pair.\n" +
        "- The geometry is **pyramidal**.\n" +
        "- The unshared pair crowds the bonding pairs, so the angle C-N-E (E is carbon or hydrogen) is **less than 109.5°**. In trimethylamine it is **108°**.\n" +
        "- The same unshared pair later makes amines bases and nucleophiles.",
      table: {
        columns: ["Amine", "Round the nitrogen", "Hybridisation", "Shape"],
        rows: [
          { cells: ["CH₃NH₂ (methanamine)", "One CH₃, two H, one unshared pair", "sp³", "Pyramidal"] },
          { cells: ["(CH₃)₂NH (N-methylmethanamine)", "Two CH₃, one H, one unshared pair", "sp³", "Pyramidal"] },
          {
            cells: ["(CH₃)₃N (trimethylamine)", "Three CH₃, one unshared pair", "sp³", "Pyramidal, C-N-C angle 108°"],
            noteAmber: "Board 2026 asked the shape of this molecule as a blank",
            pyqExampleId: "e29c9edf-9e5c-4bef-ad52-48bad4b92ec7",
          },
          { cells: ["NH₃ (ammonia, for comparison)", "Three H, one unshared pair", "sp³", "Pyramidal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ethanamine has three groups bonded to its nitrogen. Is the molecule planar round the nitrogen or pyramidal? Give the reason.",
        steps: [
          "Nitrogen has three bonds (one to carbon, two to hydrogen) and one unshared pair: four groups.",
          "Four groups use four sp³ orbitals, and one of them holds the pair.",
          "The three atoms and the nitrogen therefore make a pyramid, not a flat triangle.",
        ],
        answer: "Pyramidal: nitrogen is sp³ hybridised and one sp³ orbital holds the unshared pair",
      },
      practiceSet: [
        { prompt: "Fill in the blank: the nitrogen atom of ethanamine is ________ hybridised.", answer: "sp³" },
        {
          prompt: "In N-methylmethanamine, how many sp³ orbitals of nitrogen form bonds, and what does the remaining one hold?",
          answer: "Three form bonds (two to carbon, one to hydrogen); the fourth holds the unshared pair",
        },
        {
          prompt: "Why is the C-N-C bond angle in an amine smaller than 109.5°?",
          answer: "The unshared pair on nitrogen pushes the bonding pairs closer together",
        },
      ],
      pyqExampleId: "e29c9edf-9e5c-4bef-ad52-48bad4b92ec7",
      traps: [
        {
          title: "Three groups, so sp²",
          body: "Count the unshared pair as well. Three bonds plus one pair make four groups round nitrogen, so it is sp³, not sp².",
        },
        {
          title: "Calling the shape tetrahedral",
          body: "The four sp³ orbitals point roughly to the corners of a tetrahedron, but a shape is named by its atoms. One corner holds only the pair, so the molecule is pyramidal.",
        },
        {
          title: "Writing exactly 109.5° for the angle",
          body: "109.5° is the angle of a perfect tetrahedron. The unshared pair squeezes the bonds, so an amine's angle is a little less.",
        },
      ],
    },
  ],
};
