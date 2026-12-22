import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_CARBONYLS_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Metal Carbonyls",
  title: "Metal Carbonyls: Shapes, Bridges and the Synergic Bond",
  oneLineDefinition:
    "A metal carbonyl carries CO ligands bound through carbon, with the metal in the zero oxidation state; each common carbonyl has a fixed shape, and its metal-carbon bond is a σ bond from CO to the metal plus a π back bond from the metal to CO.",
  whyItMatters:
    "2 questions: a 2025 Part A MCQ on the shape of pentacarbonyliron(0) and a 2026 written answer asking the name and structure of [Co₂(CO)₈] and its number of bridging CO groups. A 2026 Exam 2 bonding question also asked the structure of octacarbonyldicobalt(0).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kaccc-carbonyl-structures",
      name: "Structures of the common carbonyls and synergic bonding",
      intuition:
        "Carbon monoxide is a neutral molecule, so a carbonyl made only of a metal and CO carries no charge, and the metal is at zero. The carbonyls are stable because electrons flow both ways: carbon hands its lone pair to the metal, and the metal pushes some of its d electron density back into an empty orbital of CO. In the two-metal carbonyls, some CO groups sit between the two metals as bridges.",
      definition:
        "- **Homoleptic carbonyls** contain CO ligands only; most transition metals form them.\n" +
        "- **σ part:** the lone pair on the carbon of CO is donated into a vacant orbital of the metal.\n" +
        "- **π part:** a pair of electrons from a filled metal d orbital is donated into the vacant antibonding π* orbital of CO.\n" +
        "- **Synergic bonding:** the two parts strengthen each other, so the metal-carbon bond has both σ and π character and the carbonyl is stable.\n" +
        "- **Terminal CO** is bound to one metal; **bridging CO** is shared by two metals.",
      table: {
        columns: ["Carbonyl and IUPAC name", "How the CO groups sit", "Shape"],
        rows: [
          { cells: ["\\([\\text{Ni}(\\text{CO})_4]\\), tetracarbonylnickel(0)", "Four terminal CO", "Tetrahedral"] },
          {
            cells: ["\\([\\text{Fe}(\\text{CO})_5]\\), pentacarbonyliron(0)", "Five terminal CO", "Trigonal bipyramidal"],
            noteAmber: "Board 2025 asked this shape. Square pyramidal is the trap option: that is each half of the manganese carbonyl.",
            pyqExampleId: "dbadbfc6-e08e-4965-8b2d-5df067a9d971",
          },
          { cells: ["\\([\\text{Cr}(\\text{CO})_6]\\), hexacarbonylchromium(0)", "Six terminal CO", "Octahedral"] },
          { cells: ["\\([\\text{Mn}_2(\\text{CO})_{10}]\\), decacarbonyldimanganese(0)", "All ten terminal, five on each Mn", "Two square pyramidal Mn(CO)₅ units joined by a Mn-Mn bond"] },
          { cells: ["\\([\\text{Co}_2(\\text{CO})_8]\\), octacarbonyldicobalt(0)", "Two bridging CO and three terminal CO on each Co", "A Co-Co bond bridged by two CO groups"] },
        ],
      },
      practiceSet: [
        { prompt: "Which of \\([\\text{Ni}(\\text{CO})_4]\\), \\([\\text{Fe}(\\text{CO})_5]\\) and \\([\\text{Cr}(\\text{CO})_6]\\) is tetrahedral?", answer: "\\([\\text{Ni}(\\text{CO})_4]\\)" },
        { prompt: "Name the two parts of the metal-carbon bond in a metal carbonyl.", answer: "A σ bond from carbon to the metal and a π back bond from a metal d orbital into the π* orbital of CO" },
        { prompt: "Write the IUPAC name of \\([\\text{Cr}(\\text{CO})_6]\\).", answer: "Hexacarbonylchromium(0)" },
      ],
      pyqExampleId: "8212ffd6-74b6-4fe0-8145-103c81571bbb",
      traps: [
        {
          title: "Counting every CO as a bridge",
          body: "Not every CO in a two-metal carbonyl is a bridge, and some such carbonyls have none: all ten CO groups of the manganese carbonyl are terminal. Count bridging and terminal groups separately.",
        },
        {
          title: "Losing the zero in the name",
          body: "A neutral carbonyl's name ends in (0): pentacarbonyliron(0), hexacarbonylchromium(0). Leaving out the (0) or giving the metal a charge costs the naming mark.",
        },
        {
          title: "Reversing the back bond",
          body: "The π electrons go FROM the metal's filled d orbital INTO the empty π* orbital of CO. The σ electrons go the other way, from CO to the metal.",
        },
      ],
    },
  ],
};
