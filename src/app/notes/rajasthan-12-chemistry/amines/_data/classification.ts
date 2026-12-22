import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Primary, Secondary and Tertiary Amines",
  oneLineDefinition:
    "An amine is primary, secondary or tertiary according to how many hydrogen atoms of ammonia have been replaced by alkyl or aryl groups: one, two or all three.",
  whyItMatters:
    "1 question, a 2026 MCQ asking which of four amines is the tertiary one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcam-degree",
      name: "Count the hydrogens replaced on nitrogen",
      intuition:
        "Start from ammonia, NH₃, and ask how many of its three hydrogens have been swapped for carbon groups. Look only at the nitrogen. How big or branched the carbon group is does not matter, and neither does the kind of carbon the nitrogen sits on.",
      definition:
        "- **Primary (1°):** one H of NH₃ replaced, RNH₂ or ArNH₂.\n" +
        "- **Secondary (2°):** two H replaced, R₂NH or RNHR′.\n" +
        "- **Tertiary (3°):** all three H replaced, R₃N.\n" +
        "- **Simple** amines carry identical groups on nitrogen; **mixed** amines carry different groups.\n" +
        "- In an **arylamine** the NH₂ group sits directly on a benzene ring, as in aniline. With only alkyl groups the amine is **aliphatic**.\n" +
        "- The class is decided at the **nitrogen**. For alcohols it is decided at the carbon that carries OH, so do not mix the two rules.",
      table: {
        columns: ["Amine", "H atoms left on N", "Class"],
        rows: [
          { cells: ["CH₃CH₂CH₂NH₂", "2", "Primary"] },
          { cells: ["(CH₃)₃CNH₂ (tert-butylamine)", "2", "Primary"] },
          { cells: ["CH₃NHCH₃", "1", "Secondary, simple"] },
          { cells: ["C₆H₅NHCH₃ (N-methylaniline)", "1", "Secondary, mixed"] },
          { cells: ["(C₂H₅)₃N", "0", "Tertiary, simple"] },
          { cells: ["C₆H₅N(CH₃)₂ (N,N-dimethylaniline)", "0", "Tertiary, mixed"] },
        ],
      },
      practiceSet: [
        { prompt: "Classify benzylamine, C₆H₅CH₂NH₂, as primary, secondary or tertiary.", answer: "Primary: one H of ammonia is replaced (by the benzyl group)" },
        {
          prompt: "Is (CH₃CH₂)₂NCH₃ a simple or a mixed amine, and which class is it?",
          answer: "Tertiary and mixed: two ethyl groups and one methyl group on nitrogen",
        },
        { prompt: "How many hydrogen atoms stay on the nitrogen of a secondary amine?", answer: "One" },
      ],
      pyqExampleId: "c304495b-72d8-42d8-adce-57d5c4261e4d",
      traps: [
        {
          title: "Reading tert- in a name as tertiary",
          body: "(CH₃)₃CNH₂ has its NH₂ on a tertiary carbon, but the nitrogen still carries two hydrogens. It is a primary amine.",
        },
        {
          title: "Calling benzylamine an arylamine",
          body: "In C₆H₅CH₂NH₂ a CH₂ group sits between the ring and the nitrogen. The NH₂ is not on the ring, so it is an aliphatic primary amine.",
        },
      ],
    },
  ],
};
