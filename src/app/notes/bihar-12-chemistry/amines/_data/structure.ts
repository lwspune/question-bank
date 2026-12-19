import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Amines",
  title: "Structure and General Formula of Amines",
  oneLineDefinition:
    "An amine is ammonia with one or more H replaced by alkyl or aryl groups; nitrogen is sp³ with a lone pair, the molecule is pyramidal, and saturated aliphatic amines have the formula CₙH₂ₙ₊₃N.",
  whyItMatters:
    "1 question, a 2025 MCQ: the general formula of an amine. The lone pair described here is also what makes amines basic, which the reactions page builds on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-formula",
      name: "Shape and general formula",
      intuition:
        "Start from NH₃ and swap hydrogens for alkyl groups. Each swap adds CH₂ units but keeps one nitrogen with its lone pair, so the formula grows like an alkane with an extra NH.",
      definition:
        "- Nitrogen in an amine is **sp³** hybridised: three bonds and one **lone pair**, so the shape is **pyramidal**. The C-N-C angle in trimethylamine is about 108°.\n" +
        "- Saturated aliphatic amines: CₙH₂ₙ₊₁NH₂, that is **CₙH₂ₙ₊₃N**. Methylamine CH₅N, ethylamine C₂H₇N.\n" +
        "- Primary, secondary and tertiary amines with the same carbon count share this formula and are isomers of each other.\n" +
        "- In aniline the lone pair is spread into the benzene ring, which is why aryl amines are weak bases.",
      table: {
        columns: ["Amine", "Formula", "CₙH₂ₙ₊₃N check"],
        rows: [
          { cells: ["Methylamine", "CH₃NH₂ = CH₅N", "n = 1, H = 5"] },
          { cells: ["Ethylamine", "C₂H₅NH₂ = C₂H₇N", "n = 2, H = 7"] },
          { cells: ["Trimethylamine", "(CH₃)₃N = C₃H₉N", "n = 3, H = 9"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the hybridisation of nitrogen in methylamine?", answer: "sp³" },
        { prompt: "What is the molecular formula of propylamine?", answer: "C₃H₉N" },
        { prompt: "Name a secondary amine that is an isomer of ethylamine.", answer: "Dimethylamine, (CH₃)₂NH" },
      ],
      pyqExampleId: "e95a93b3-a040-436b-bad8-c0a3b82c2a28",
      traps: [
        {
          title: "Using the alkane formula with N added",
          body: "CₙH₂ₙ₊₂N is wrong: the NH₂ group brings an extra hydrogen. Saturated amines are CₙH₂ₙ₊₃N.",
        },
        {
          title: "Calling amines planar",
          body: "The lone pair takes one corner of a tetrahedron, so an amine is pyramidal like NH₃, not flat.",
        },
      ],
    },
  ],
};
