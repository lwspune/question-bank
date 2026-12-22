import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Amine Names: Alkanamines, the N Locant and Diamines",
  oneLineDefinition:
    "IUPAC names a primary amine by changing the last e of the alkane to amine (methanamine), marks a group on the nitrogen with N, and keeps the e before diamine, as in ethane-1,2-diamine.",
  whyItMatters:
    "2 questions, one from 2025 and one from 2026. The 2025 MCQ asks which structure is ethane-1,2-diamine, and the 2026 short answer asks the structures and IUPAC names of two isomeric amines of formula C₄H₁₁N.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcam-iupac-rules",
      name: "IUPAC names: the e, the number and the N",
      intuition:
        "Find the carbon chain that carries the nitrogen and name it as the alkane, with amine in place of the last letter e. A carbon group sitting on the nitrogen is not part of that chain, so it is labelled N instead of getting a number.",
      definition:
        "- **Primary amine:** the alkane name loses its last e and takes **amine**: CH₃NH₂ is methanamine, CH₃CH₂CH₂NH₂ is propan-1-amine.\n" +
        "- **Position number:** number the chain from the end nearer the NH₂ group: CH₃CH(NH₂)CH₂CH₃ is butan-2-amine.\n" +
        "- **Secondary and tertiary amines:** the longest group gives the parent name; every other group on the nitrogen is an **N-** prefix: CH₃NHCH₂CH₂CH₃ is N-methylpropan-1-amine.\n" +
        "- **Two NH₂ groups:** the e of the alkane stays and **diamine** is added, with a number for each NH₂ carbon: H₂NCH₂CH₂CH₂NH₂ is propane-1,3-diamine.\n" +
        "- **Common names:** the alkyl group and amine are written as one word (methylamine, trimethylamine). C₆H₅NH₂ is aniline, which IUPAC also accepts (benzenamine).",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH₂NH₂", "Ethylamine", "Ethanamine"] },
          { cells: ["CH₃NHCH₂CH₃", "Ethylmethylamine", "N-Methylethanamine"] },
          { cells: ["(CH₃)₃N", "Trimethylamine", "N,N-Dimethylmethanamine"] },
          { cells: ["CH₂=CHCH₂NH₂", "Allylamine", "Prop-2-en-1-amine"] },
          { cells: ["H₂N(CH₂)₆NH₂", "Hexamethylenediamine", "Hexane-1,6-diamine"] },
          { cells: ["C₆H₅NH₂", "Aniline", "Aniline or benzenamine"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃CH₂CH₂CH₂CH₂NH₂.", answer: "Pentan-1-amine" },
        { prompt: "Write the structure of N,N-diethylethanamine.", answer: "(CH₃CH₂)₃N, the amine commonly called triethylamine" },
        { prompt: "Give the IUPAC name of CH₃CH₂CH(NH₂)CH₂CH₃.", answer: "Pentan-3-amine" },
      ],
      pyqExampleId: "5f960032-7417-422c-8722-9f990bb02cbf",
      traps: [
        {
          title: "Writing butan-1,4-diamine",
          body: "Before amine the e of the alkane is dropped (butanamine), but before diamine it stays: butane-1,4-diamine is right, butan-1,4-diamine is not.",
        },
        {
          title: "Calling CH₃NHCH₂CH₃ a propanamine",
          body: "The methyl group sits on the nitrogen, not on the chain. The chain is two carbons long, so the name is N-methylethanamine.",
        },
        {
          title: "Picking an NH in the chain for a diamine",
          body: "An alkane-diamine has two separate NH₂ groups, each on the carbon its number names. A structure with an NH inside the chain is a secondary amine, not a diamine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcam-isomers",
      name: "Writing all the amines of one formula",
      intuition:
        "Isomers of one amine formula come from two choices: how the carbons are shared out (all on one side of the nitrogen, or split between two or three groups on it) and where the nitrogen sits on the chain. Write primary amines first, then secondary, then tertiary, and you will not miss one.",
      definition:
        "- A saturated open-chain amine has the formula CₙH₂ₙ₊₃N.\n" +
        "- **Primary isomers:** all the carbons are on one side of NH₂; move the NH₂ along the chain, then branch the chain.\n" +
        "- **Secondary isomers:** share the carbons between two groups on NH.\n" +
        "- **Tertiary isomers:** share the carbons between three groups on N.\n" +
        "- Name each structure as you write it: a primary amine by the number of its NH₂ carbon, the others with N- prefixes.",
      formula: {
        label: "Formula of a saturated amine",
        latex: "\\text{C}_n\\text{H}_{2n+3}\\text{N}",
        symbols: [{ symbol: "\\(n\\)", meaning: "number of carbon atoms" }],
      },
      authoredExample: {
        prompt:
          "Write the structures and IUPAC names of all the amines of molecular formula C₃H₉N, and say whether each is primary, secondary or tertiary.",
        steps: [
          "Check the formula: \\(n = 3\\) gives \\(\\text{C}_3\\text{H}_{2(3)+3}\\text{N} = \\text{C}_3\\text{H}_9\\text{N}\\), a saturated amine.",
          "Primary, NH₂ at the end of the chain: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2\\), propan-1-amine.",
          "Primary, NH₂ on the middle carbon: \\(\\text{CH}_3\\text{CH(NH}_2\\text{)CH}_3\\), propan-2-amine.",
          "Secondary, carbons shared 2 and 1: \\(\\text{CH}_3\\text{CH}_2\\text{NHCH}_3\\), N-methylethanamine.",
          "Tertiary, carbons shared 1, 1 and 1: \\((\\text{CH}_3)_3\\text{N}\\), N,N-dimethylmethanamine.",
        ],
        answer:
          "Four isomers: propan-1-amine and propan-2-amine (primary), N-methylethanamine (secondary), N,N-dimethylmethanamine (tertiary)",
      },
      selfCheckExample: {
        prompt: "Which of C₂H₇N and C₂H₆N is the formula of a saturated amine? Write its isomers with their IUPAC names.",
        steps: [
          "For \\(n = 2\\): \\(2n + 3 = 7\\), so the formula is \\(\\text{C}_2\\text{H}_7\\text{N}\\).",
          "Both carbons on one side: \\(\\text{CH}_3\\text{CH}_2\\text{NH}_2\\), ethanamine (primary).",
          "One carbon on each side: \\(\\text{CH}_3\\text{NHCH}_3\\), N-methylmethanamine (secondary).",
        ],
        answer: "C₂H₇N: ethanamine and N-methylmethanamine",
      },
      practiceSet: [
        { prompt: "What is the molecular formula of a saturated amine with six carbon atoms?", answer: "C₆H₁₅N" },
        { prompt: "Give the IUPAC name of (CH₃)₂NCH₂CH₂CH₃.", answer: "N,N-Dimethylpropan-1-amine (a tertiary amine)" },
        { prompt: "Is (CH₃)₂CHNHCH₃ primary, secondary or tertiary? Give its IUPAC name.", answer: "Secondary; N-methylpropan-2-amine" },
      ],
      pyqExampleId: "d100730e-2145-4ce0-afdb-43d427b954b3",
      traps: [
        {
          title: "Turning a chain round and calling it new",
          body: "CH₃CH₂CH₂NH₂ and H₂NCH₂CH₂CH₃ are the same molecule written from opposite ends. Count it once.",
        },
        {
          title: "Structures without names",
          body: "When a question asks for structures and IUPAC names, give a condensed formula and its name for each isomer. One without the other earns only part of the mark.",
        },
      ],
    },
  ],
};
