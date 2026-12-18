import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classification of Amines: Primary, Secondary and Tertiary",
  oneLineDefinition:
    "Primary, secondary and tertiary amines decided by how many hydrogen atoms of ammonia are replaced, simple and mixed amines, and counting the isomeric amines of one molecular formula.",
  whyItMatters:
    "3 questions, all one-mark MCQs: pick the secondary amine from four general formulas (2024), say what kind of amine (CH₃)₃N is (2025), and count the primary amines of one molecular formula (2025). The same skill sits inside bigger answers: the 2026 paper asked for three amines to be classified as part of a 4-mark question on Hinsberg's test.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-classes",
      name: "Primary, secondary and tertiary amines",
      intuition:
        "Take ammonia, NH₃, and swap its hydrogen atoms for carbon groups one by one. One swap gives a primary amine, two a secondary amine, three a tertiary amine. So to classify, look at the nitrogen and count how many carbon groups hang on it. It does not matter what kind of carbon carries the nitrogen.",
      definition:
        "- **Amines** are derivatives of ammonia in which one, two or all three hydrogen atoms are replaced by **alkyl and/or aryl groups**.\n" +
        "- **Primary (1°):** one hydrogen replaced: **RNH₂** or **ArNH₂**.\n" +
        "- **Secondary (2°):** two replaced: **R-NH-R′**. The two groups may be the same or different.\n" +
        "- **Tertiary (3°):** all three replaced: **R₃N**. No hydrogen is left on nitrogen.\n" +
        "- **Simple** amine: all the groups on nitrogen are the same. **Mixed** amine: the groups are different.\n" +
        "- An aryl group on nitrogen counts like any other group: C₆H₅NH₂ is primary, C₆H₅NHCH₃ is secondary.",
      formula: {
        label: "The three classes",
        latex: "\\text{R-NH}_2\\ (1^\\circ) \\qquad \\text{R-NH-R}'\\ (2^\\circ) \\qquad \\text{R-N(R}')\\text{-R}''\\ (3^\\circ)",
        symbols: [
          { symbol: "\\(\\text{R}, \\text{R}', \\text{R}''\\)", meaning: "alkyl or aryl groups on the nitrogen, alike or different" },
        ],
      },
      authoredExample: {
        prompt: "Classify (CH₃)₂CHNH₂, C₆H₅CH₂NHCH₃ and C₆H₅N(C₂H₅)₂ as primary, secondary or tertiary amines, and say which of them are mixed amines.",
        steps: [
          "\\((\\text{CH}_3)_2\\text{CHNH}_2\\): the nitrogen carries one carbon group (isopropyl) and two hydrogens. It is primary, even though the nitrogen is on a secondary carbon.",
          "\\(\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NHCH}_3\\): a benzyl group and a methyl group on the nitrogen, one hydrogen left. It is secondary, and mixed because the two groups differ.",
          "\\(\\text{C}_6\\text{H}_5\\text{N(C}_2\\text{H}_5)_2\\): a phenyl and two ethyl groups, no hydrogen on nitrogen. It is tertiary, and mixed.",
        ],
        answer: "Propan-2-amine is primary; N-methylphenylmethanamine is a mixed secondary amine; N,N-diethylaniline is a mixed tertiary amine",
      },
      selfCheckExample: {
        prompt: "Which one of these is a tertiary amine: CH₃CH₂NH₂, (C₂H₅)₂NH, C₆H₅NHCH₃, (CH₃)₂NCH₂CH₂CH₃?",
        steps: [
          "Count the hydrogen atoms left on each nitrogen: two, one, one and none.",
          "A tertiary amine has none.",
        ],
        answer: "(CH₃)₂NCH₂CH₂CH₃, N,N-dimethylpropan-1-amine",
      },
      practiceSet: [
        { prompt: "Is aniline, C₆H₅NH₂, a primary, secondary or tertiary amine?", answer: "Primary (an aromatic primary amine): one aryl group on nitrogen" },
        { prompt: "Is CH₃NHC₂H₅ a simple or a mixed amine, and of which class?", answer: "A mixed secondary amine" },
        { prompt: "How many hydrogen atoms of ammonia are replaced in a tertiary amine?", answer: "All three" },
      ],
      pyqExampleId: "4cb9a9dc-cc1c-43b0-b428-80d16f0b45e3",
      traps: [
        {
          title: "Classifying an amine like an alcohol",
          body: "For alcohols you look at the carbon that carries -OH. For amines you look at the nitrogen. (CH₃)₃C-NH₂ has a tertiary carbon but only one group on nitrogen, so it is a primary amine.",
        },
        {
          title: "Not counting the benzene ring",
          body: "A phenyl group on nitrogen is one of its groups. C₆H₅-NH-C₂H₅ is secondary, not primary.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-isomer-count",
      name: "Counting isomeric amines of one formula",
      intuition:
        "To list every amine of a formula, share out the carbon atoms. For primary amines, put all the carbons in one group and count how many different shapes that group can take. For secondary amines, split the carbons between two groups; for tertiary, between three. Then write each structure and name it, so you can spot a repeat.",
      definition:
        "- Isomeric amines have the **same molecular formula** but different structures.\n" +
        "- **Primary isomers:** one alkyl group carries all the carbons. Count the different alkyl groups of that size.\n" +
        "- **Secondary isomers:** split the carbons into two groups on nitrogen (for 5 carbons: 1 + 4 and 2 + 3), then count the shapes of each group.\n" +
        "- **Tertiary isomers:** split the carbons into three groups on nitrogen.\n" +
        "- Count **structures**, not mirror images: a chain written from its other end is the same compound.",
      formula: {
        label: "How to share the carbons",
        latex: "\\text{C}_n\\text{H}_{2n+3}\\text{N}:\\quad 1^\\circ = \\text{one group of } n \\text{ C},\\ \\ 2^\\circ = \\text{two groups},\\ \\ 3^\\circ = \\text{three groups}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of carbon atoms in the saturated amine" },
        ],
      },
      authoredExample: {
        prompt: "How many secondary amines have the formula C₅H₁₃N? Write their IUPAC names.",
        steps: [
          "Split the five carbons into two groups on nitrogen: methyl + butyl, or ethyl + propyl.",
          "Methyl with each of the four butyl groups: N-methylbutan-1-amine, N-methylbutan-2-amine, N,2-dimethylpropan-1-amine, N,2-dimethylpropan-2-amine.",
          "Ethyl with each of the two propyl groups: N-ethylpropan-1-amine, N-ethylpropan-2-amine.",
          "Total: six secondary amines (four with a methyl group, two with an ethyl group).",
        ],
        answer: "Six secondary amines",
      },
      selfCheckExample: {
        prompt: "How many primary amines have the formula C₃H₉N? Name them.",
        steps: [
          "All three carbons are in one propyl group.",
          "There are two propyl groups: CH₃CH₂CH₂- and (CH₃)₂CH-.",
        ],
        answer: "Two: propan-1-amine and propan-2-amine",
      },
      practiceSet: [
        { prompt: "How many tertiary amines have the formula C₃H₉N? Name it.", answer: "One: N,N-dimethylmethanamine (trimethylamine)" },
        { prompt: "How many secondary amines have the formula C₃H₉N? Name it.", answer: "One: N-methylethanamine" },
        { prompt: "How many amines in all have the formula C₂H₇N?", answer: "Two: ethanamine (primary) and N-methylmethanamine (secondary)" },
      ],
      pyqExampleId: "5af409c7-73e2-4a39-a1f1-e2c8844c4e7e",
      traps: [
        {
          title: "Counting one chain twice",
          body: "CH₃CH₂CH₂NH₂ and H₂NCH₂CH₂CH₃ are the same compound written in opposite directions. Name every structure you draw: two drawings with the same name are one isomer.",
        },
      ],
    },
  ],
};
