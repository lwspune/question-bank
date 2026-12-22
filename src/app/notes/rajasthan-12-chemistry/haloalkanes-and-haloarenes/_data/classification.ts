import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_HA_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classifying Halides by the Carbon That Holds the Halogen",
  oneLineDefinition:
    "A halide is sorted by the carbon its halogen sits on: an sp³ carbon makes it an alkyl, allylic or benzylic halide, an sp² carbon makes it a vinylic or aryl halide, and an alkyl halide is further primary, secondary or tertiary.",
  whyItMatters:
    "2 questions, both one-line objective parts: the 2025 paper asked the hybridisation of the carbon joined to the halogen in a benzylic halide (an MCQ), and the 2026 paper asked the formula of allyl bromide as a fill in the blank. The 2020 paper set the same idea inside its SN1 and SN2 question, asking the hybridisation in benzyl chloride and allyl chloride.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcha-carbon-type",
      name: "sp³ and sp² halides: alkyl, allylic, benzylic, vinylic, aryl",
      intuition:
        "Find the one carbon that carries the halogen and ignore the rest of the molecule for a moment. If that carbon has only single bonds, it is sp³. If it is itself part of a C=C or of a benzene ring, it is sp². Then look at its neighbour: a C=C next door makes the halide allylic, a ring next door makes it benzylic. A double bond or ring nearby does not change the carbon that holds the halogen.",
      definition:
        "- **Number of halogens:** mono, di, tri or poly halogen compounds.\n" +
        "- **Halogen on an sp³ carbon:** alkyl halides (haloalkanes, R-X), allylic halides (the carbon holding X is next to a C=C) and benzylic halides (the carbon holding X is joined to a benzene ring).\n" +
        "- **Halogen on an sp² carbon:** vinylic halides (X on a carbon of the C=C itself) and aryl halides (haloarenes, X directly on a ring carbon).\n" +
        "- **Primary, secondary, tertiary:** the carbon holding X is joined to one, two or three other carbons. This applies to alkyl, allylic and benzylic halides.\n" +
        "- **Allyl bromide** is \\(\\text{CH}_2{=}\\text{CH}{-}\\text{CH}_2\\text{Br}\\) (3-bromoprop-1-ene): the Br is on the CH₂ carbon beside the double bond.",
      table: {
        columns: ["Class", "Carbon holding X", "Example"],
        rows: [
          { cells: ["Alkyl halide", "sp³, no C=C or ring next to it", "2-Bromobutane, CH₃CHBrCH₂CH₃"] },
          {
            cells: ["Allylic halide", "sp³, next to a C=C", "Allyl bromide, CH₂=CH-CH₂Br"],
            pyqExampleId: "233c80cb-f198-4314-bb18-6b25fd3ad019",
            noteAmber: "Board 2026 asked the chemical formula of allyl bromide as a fill in the blank.",
          },
          { cells: ["Benzylic halide", "sp³, joined to a benzene ring", "1-Chloro-1-phenylethane, C₆H₅CH(Cl)CH₃"] },
          { cells: ["Vinylic halide", "sp², part of the C=C", "2-Bromopropene, CH₂=CBr-CH₃"] },
          { cells: ["Aryl halide", "sp², a ring carbon", "4-Chlorotoluene, CH₃C₆H₄Cl"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Classify the halogen in each compound and give the hybridisation of the carbon holding it: (a) CH₃CH=CHCl (b) CH₂=CHCH₂CH₂I (c) C₆H₅CH₂CH₂Br.",
        steps: [
          "(a) Cl is on a carbon of the C=C itself: a vinylic halide, sp².",
          "(b) I is on carbon 4. The carbon next to the C=C is carbon 3, so the iodide is not allylic: a primary alkyl halide, sp³.",
          "(c) Br is on the second CH₂ out from the ring, not on the CH₂ joined to the ring: a primary alkyl halide, sp³.",
        ],
        answer: "(a) vinylic, sp² (b) alkyl, sp³ (c) alkyl, sp³",
      },
      practiceSet: [
        { prompt: "State the hybridisation of the carbon bonded to bromine in bromobenzene.", answer: "sp²: it is an aryl halide" },
        { prompt: "Is benzyl chloride, C₆H₅CH₂Cl, a primary, secondary or tertiary halide?", answer: "Primary: the CH₂ carbon holding Cl is joined to one other carbon, the ring carbon" },
        { prompt: "Give the IUPAC name of allyl chloride.", answer: "3-Chloroprop-1-ene, CH₂=CH-CH₂Cl" },
        { prompt: "Name the class of halide in which the halogen is on a carbon of a C=C double bond.", answer: "A vinylic halide" },
      ],
      pyqExampleId: "354c555c-fec3-4f8e-a8b2-2e805b7907ae",
      traps: [
        {
          title: "Benzylic and allylic called sp²",
          body: "A ring or a C=C NEXT to the carbon does not make that carbon sp². In benzylic and allylic halides the halogen is on an sp³ CH₂ or CH carbon. Only vinylic and aryl halides carry X on an sp² carbon.",
        },
        {
          title: "Allyl bromide written as vinyl bromide",
          body: "Allyl bromide is CH₂=CH-CH₂Br, three carbons with Br on the end CH₂. CH₂=CHBr is vinyl bromide, a different class.",
        },
      ],
    },
  ],
};
