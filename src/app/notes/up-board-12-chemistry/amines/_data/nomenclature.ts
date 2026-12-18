import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Naming Amines: Common and IUPAC Names",
  oneLineDefinition:
    "Common names (alkylamine), IUPAC names (alkanamine), the locant N for groups on nitrogen, diamines, and the names of aniline and its derivatives.",
  whyItMatters:
    "2 questions, both one-mark MCQs in 2025: the IUPAC name of an unsaturated secondary amine, and the number of primary amines of one formula, which needs every structure written and named. Names also carry marks across the chapter: a \"write the structures and names of A, B and C\" answer in the 4-mark and 5-mark questions loses marks for a missing or wrong name.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-iupac",
      name: "IUPAC names of aliphatic amines",
      intuition:
        "An IUPAC amine name is built like a sentence. First the groups on nitrogen, each with the label N. Then the longest carbon chain joined to nitrogen, as the parent alkane. Then the number of the carbon that carries the nitrogen. Then the ending \"amine\", which takes the place of the final \"e\" of the alkane.",
      definition:
        "- **Common names:** the alkyl group plus \"amine\", written as one word (methylamine). Two or three equal groups take **di** or **tri** (trimethylamine).\n" +
        "- **IUPAC, primary amines:** named as **alkanamines**: replace the final \"e\" of the alkane by \"amine\". CH₃NH₂ is **methanamine**.\n" +
        "- Number the chain from the end nearer the nitrogen and give that locant: CH₃CH(NH₂)CH₃ is **propan-2-amine**.\n" +
        "- **Secondary and tertiary amines:** take the longest chain on nitrogen as the parent; every other group on nitrogen gets the locant **N**. CH₃NHCH₂CH₃ is **N-methylethanamine**; (CH₃CH₂)₃N is **N,N-diethylethanamine**.\n" +
        "- **Two or more amino groups:** keep the \"e\" of the alkane and add di, tri: H₂N-CH₂-CH₂-NH₂ is **ethane-1,2-diamine**.\n" +
        "- A double bond keeps its own locant: CH₂=CH-CH₂-NH₂ is **prop-2-en-1-amine** (allylamine).",
      formula: {
        label: "Order of parts in an IUPAC amine name",
        latex: "\\underbrace{\\text{N-alkyl}}_{\\text{groups on N}}\\ +\\ \\underbrace{\\text{alkan}}_{\\text{longest chain}}\\ +\\ \\underbrace{\\text{-}x\\text{-}}_{\\text{locant of N}}\\ +\\ \\text{amine}",
        symbols: [
          { symbol: "\\(\\text{N}\\)", meaning: "the locant for a group attached to the nitrogen atom" },
          { symbol: "\\(x\\)", meaning: "the number of the chain carbon that carries the nitrogen" },
        ],
      },
      authoredExample: {
        prompt: "Write the IUPAC name of CH₃CH₂CH₂-N(CH₃)-CH₂CH₃ and classify the amine.",
        steps: [
          "Three groups sit on the nitrogen: propyl, methyl and ethyl, so it is a tertiary amine.",
          "The longest chain on nitrogen is the propyl chain: the parent is propan-1-amine.",
          "The other two groups are on nitrogen: N-ethyl and N-methyl, written in alphabetical order.",
        ],
        answer: "N-Ethyl-N-methylpropan-1-amine, a tertiary (mixed) amine",
      },
      selfCheckExample: {
        prompt: "Give the IUPAC names of (CH₃)₂CHNH₂ and CH₃NHCH₂CH₂CH₃.",
        steps: [
          "(CH₃)₂CHNH₂: a three-carbon chain with the nitrogen on the middle carbon, so propan-2-amine.",
          "CH₃NHCH₂CH₂CH₃: the longer chain on nitrogen is the propyl chain; the methyl group is on nitrogen, so N-methylpropan-1-amine.",
        ],
        answer: "Propan-2-amine and N-methylpropan-1-amine",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of H₂N-(CH₂)₆-NH₂.", answer: "Hexane-1,6-diamine (hexamethylenediamine)" },
        { prompt: "Give the IUPAC name of (CH₃)₃N.", answer: "N,N-Dimethylmethanamine" },
        { prompt: "Give the IUPAC name of CH₃CH₂CH₂CH₂N(C₂H₅)₂.", answer: "N,N-Diethylbutan-1-amine" },
      ],
      pyqExampleId: "49d50ad2-df4c-4db6-a70b-6c3bd62ca155",
      traps: [
        {
          title: "Counting a group on nitrogen into the chain",
          body: "In CH₃-NH-CH₂CH₃ the chain does not run through the nitrogen. The parent is ethanamine and the methyl group is N-methyl. \"Propanamine\" is wrong.",
        },
        {
          title: "Dropping the \"e\" in a diamine",
          body: "With one amino group the \"e\" goes (ethanamine). With two or more it stays (ethane-1,2-diamine, hexane-1,6-diamine).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-arylamines",
      name: "Naming aniline and other arylamines",
      intuition:
        "In an arylamine the -NH₂ group sits right on the benzene ring. The simplest one has a common name, aniline, that IUPAC also accepts. Its IUPAC name follows the alkane rule: the \"e\" of benzene becomes \"amine\". Groups on the ring get numbers; groups on the nitrogen get N.",
      definition:
        "- **Arylamines:** the -NH₂ group is **directly attached** to the benzene ring. C₆H₅NH₂ is the simplest.\n" +
        "- C₆H₅NH₂ is **aniline**, an accepted IUPAC name; in the IUPAC system it is **benzenamine** (\"e\" of benzene replaced by \"amine\").\n" +
        "- A group on the ring takes a number, C-1 being the carbon with nitrogen: o-toluidine is **2-methylaniline**; p-bromoaniline is **4-bromobenzenamine** or 4-bromoaniline.\n" +
        "- A group on the nitrogen takes N: **N,N-dimethylaniline** is N,N-dimethylbenzenamine.\n" +
        "- C₆H₅CH₂NH₂ (benzylamine) is **not** an arylamine: its nitrogen is on a CH₂ group. Its IUPAC name is **phenylmethanamine**.",
      formula: {
        label: "Aniline in the two systems",
        latex: "\\text{C}_6\\text{H}_5\\text{NH}_2:\\ \\text{aniline (common, also IUPAC)} = \\text{benzenamine (IUPAC)}",
      },
      authoredExample: {
        prompt: "Write the IUPAC names of p-toluidine, CH₃-C₆H₄-NH₂ (para), and of C₆H₅-NH-CH₃.",
        steps: [
          "p-Toluidine: the nitrogen carbon is C-1, so the methyl group at the para position is on C-4. Name: 4-methylaniline (4-methylbenzenamine).",
          "C₆H₅-NH-CH₃: the methyl group is on the nitrogen, not on the ring, so it takes N. Name: N-methylaniline (N-methylbenzenamine).",
        ],
        answer: "4-Methylaniline and N-methylaniline",
      },
      selfCheckExample: {
        prompt: "Is benzylamine, C₆H₅CH₂NH₂, an arylamine? Give its IUPAC name.",
        steps: [
          "In an arylamine the nitrogen must be bonded directly to a ring carbon.",
          "In benzylamine the nitrogen is bonded to the CH₂ carbon, which is outside the ring.",
        ],
        answer: "No: it is an aliphatic primary amine with a phenyl group, phenylmethanamine",
      },
      practiceSet: [
        { prompt: "Give the common name of 2-methylaniline.", answer: "o-Toluidine" },
        { prompt: "Write the IUPAC name of C₆H₅N(CH₃)₂.", answer: "N,N-Dimethylbenzenamine (N,N-dimethylaniline)" },
        { prompt: "Give the IUPAC name of p-bromoaniline.", answer: "4-Bromobenzenamine (4-bromoaniline)" },
      ],
      traps: [
        {
          title: "Calling benzylamine an aromatic amine",
          body: "Benzylamine has a benzene ring but its nitrogen sits on CH₂. It behaves like an aliphatic amine: it is a stronger base than aniline and gives no stable diazonium salt.",
        },
      ],
    },
  ],
};
