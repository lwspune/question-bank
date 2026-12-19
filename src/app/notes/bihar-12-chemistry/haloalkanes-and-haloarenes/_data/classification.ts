import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_HA_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classifying Halogen Compounds: Alkyl, Allylic, Vinylic, Aryl",
  oneLineDefinition:
    "Halogen compounds are sorted by the number of halogen atoms (mono, di, tri) and by the carbon the halogen sits on: sp³ (alkyl, allylic, benzylic) or sp² (vinylic, aryl).",
  whyItMatters:
    "1 question, a 2023 MCQ: pick the vinyl halide from four formulas. The answer turns on whether the halogen is ON a doubly bonded carbon or next to one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcha-types",
      name: "Alkyl, allylic, benzylic, vinylic and aryl halides",
      intuition:
        "Look at the carbon holding the halogen. If it is a plain single-bonded carbon, the halide is alkyl; if it sits right next to a double bond or a ring, allylic or benzylic; if it is itself part of a double bond or a ring, vinylic or aryl.",
      definition:
        "- **By number of halogens:** monohalogen (CH₃Cl), dihalogen (CH₂Cl₂), trihalogen (CHCl₃), tetrahalogen (CCl₄) derivatives.\n" +
        "- **Alkyl halide:** X on an sp³ carbon; primary, secondary or tertiary by how many carbons that carbon carries.\n" +
        "- **Allylic halide:** X on the sp³ carbon NEXT to a C=C (CH₂=CH-CH₂X).\n" +
        "- **Benzylic halide:** X on the sp³ carbon next to a benzene ring (C₆H₅CH₂X).\n" +
        "- **Vinylic halide:** X directly ON an sp² carbon of a C=C (CH₂=CHX).\n" +
        "- **Aryl halide:** X directly on a benzene ring carbon (C₆H₅X).",
      table: {
        columns: ["Type", "Carbon holding X", "Example"],
        rows: [
          { cells: ["Primary alkyl", "sp³, bonded to one C", "CH₃CH₂Br"] },
          { cells: ["Tertiary alkyl", "sp³, bonded to three C", "(CH₃)₃CBr"] },
          { cells: ["Allylic", "sp³, next to C=C", "CH₂=CHCH₂Cl"] },
          { cells: ["Benzylic", "sp³, next to a ring", "C₆H₅CH₂Cl"] },
          { cells: ["Vinylic", "sp² of C=C", "CH₂=CHCl"] },
          { cells: ["Aryl", "sp² of a benzene ring", "C₆H₅Cl"] },
        ],
      },
      practiceSet: [
        { prompt: "Classify C₆H₅CH₂Br.", answer: "Benzylic halide" },
        { prompt: "Classify CH₂=CH-CH₂Br.", answer: "Allylic halide" },
        { prompt: "What kind of derivative is chloroform?", answer: "A trihalogen derivative" },
      ],
      pyqExampleId: "612dfd99-db0b-4747-ba80-f976d694419f",
      traps: [
        {
          title: "Allylic called vinylic",
          body: "Vinylic means X is ON the double-bonded carbon. X on the carbon NEXT to the double bond is allylic.",
        },
      ],
    },
  ],
};
