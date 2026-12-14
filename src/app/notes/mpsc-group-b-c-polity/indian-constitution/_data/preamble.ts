import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_PREAMBLE_NOTE: SubtopicNote = {
  subtopicName: "The Preamble",
  title: "The Preamble",
  oneLineDefinition:
    "The words of the Preamble and their order, the three words added in 1976, and the court cases on whether it is part of the Constitution and can be amended.",
  whyItMatters:
    "Ten questions in the bank, five on its words and five on its legal status. The Berubari and Kesavananda Bharati cases settle most of the second kind.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicpr-words",
      name: "What the Preamble says",
      intuition: "The Preamble (सरनामा) reads as a promise: who gives the Constitution, what kind of state, and four goals in a fixed order.",
      definition:
        "- It opens with **'We, the people of India'**, like the US Preamble's 'We the People'.\n" +
        "- India is a **Sovereign Socialist Secular Democratic Republic**.\n" +
        "- The goals, in order: **Justice** (social, economic, political), **Liberty**, **Equality**, **Fraternity**.\n" +
        "- The **42nd Amendment (1976)** added **Socialist, Secular and Integrity** ('unity and integrity of the Nation'). 'Unity' was there from the start.\n" +
        "- **Economic justice** is promised in the Preamble and spelt out in the **Directive Principles**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Added to the Preamble later: unity or integrity of the Nation", "Only integrity"], pyqExampleId: "7fe6b50c-c489-4fc5-b691-3b7f7f9cccd6" },
          { cells: ["Mentioned first in the Preamble", "Justice"], pyqExampleId: "050e5870-c309-4f62-8781-b5db7a1bfacc" },
          { cells: ["Two parts that provide for economic justice", "Preamble and Directive Principles"], pyqExampleId: "f0aa2e0d-a8f3-485f-a773-6f41a1b44f72" },
          { cells: ["Amendment that added 'Socialist' and 'Secular'", "42nd"], pyqExampleId: "f3dcc679-97cd-4ed4-ac45-da3e1be3e140" },
          { cells: ["Other country whose Preamble begins 'We the people'", "United States"], pyqExampleId: "059c920d-6a2d-4326-9154-f2217cb7a341" },
        ],
      },
      pyqExampleId: "f3dcc679-97cd-4ed4-ac45-da3e1be3e140",
      selfCheckExample: {
        prompt: "Which three kinds of justice does the Preamble promise?",
        steps: ["Justice is the first goal named.", "It is qualified by three adjectives."],
        answer: "Social, economic and political.",
      },
      practiceSet: [{ prompt: "Which goal comes last in the Preamble?", answer: "Fraternity" }],
      traps: [
        {
          title: "Unity was always there",
          body: "The original text said 'unity of the Nation'. The 42nd Amendment added only **'and integrity'**.",
        },
        {
          title: "Justice before Liberty",
          body: "The order is **Justice, Liberty, Equality, Fraternity**. Liberty is not first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicpr-status",
      name: "Is it part of the Constitution?",
      intuition: "The Supreme Court changed its mind once: no in 1960, yes in 1973, and it has been amended once.",
      definition:
        "- **Berubari case (1960)**: the Preamble is **not** part of the Constitution.\n" +
        "- **Kesavananda Bharati case (1973)**: it **is** part of the Constitution and can be amended under Article 368, but not its basic structure. This case first raised whether it could be amended.\n" +
        "- It has been amended **only once**, by the 42nd Amendment (1976).\n" +
        "- It is **not enforceable** in a court, but it **helps interpret** the Constitution where the language is unclear.\n" +
        "- It was **enacted by the Constituent Assembly** like the rest of the Constitution.\n" +
        "- It has been called the **soul of the Constitution**; Ambedkar's 'heart and soul' was Article 32.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Berubari said part; Kesavananda said not part; amended twice", "None of these is true"], pyqExampleId: "bc77e210-898b-4f64-ab53-f92d47a609f1" },
          { cells: ["Described as the soul of the Indian Constitution", "The Preamble"], pyqExampleId: "680386a5-92fb-43c9-b3b9-fc789c552328" },
          { cells: ["Part of the Constitution but not enforceable; cannot be amended", "Only the first"], pyqExampleId: "74554c1a-af2b-4056-9726-afd7fca25055" },
          { cells: ["States the objects and aids interpretation; was not enacted by the Assembly", "Only the first"], pyqExampleId: "50a37512-a399-4c97-a092-90e8f2391824" },
          { cells: ["Amendment question first in Kesavananda; amended only once, in 1976", "Both correct"], pyqExampleId: "52e8fe84-72fb-4e88-85e5-d286a30cfe38" },
        ],
      },
      pyqExampleId: "52e8fe84-72fb-4e88-85e5-d286a30cfe38",
      selfCheckExample: {
        prompt: "Can a citizen go to court to enforce a word of the Preamble?",
        steps: ["The Preamble states aims, not rights.", "Courts use it only to read other provisions."],
        answer: "No, it is not enforceable.",
      },
      practiceSet: [{ prompt: "In which case did the Supreme Court hold that the Preamble is part of the Constitution?", answer: "Kesavananda Bharati (1973)" }],
      traps: [
        {
          title: "Berubari said no",
          body: "**Berubari (1960)** held it is **not** part of the Constitution; **Kesavananda (1973)** held it **is**. The paper swaps them.",
        },
        {
          title: "It can be amended",
          body: "The Preamble was amended in 1976, so 'it cannot be amended' is false. Only its basic structure is protected.",
        },
      ],
    },
  ],
};
