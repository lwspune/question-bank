import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_DUTIES_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Duties",
  title: "Fundamental Duties",
  oneLineDefinition:
    "Where the Fundamental Duties came from, the committee and amendments that added them, where they sit in the Constitution, and which duties are on the list.",
  whyItMatters:
    "Twelve questions in the bank, eight of them on origin and placing: the 42nd Amendment, the 86th, Article 51A and the Swaran Singh Committee.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicdu-origin",
      name: "How the duties were added",
      intuition: "Fundamental Duties (मूलभूत कर्तव्ये) arrived in two steps: ten in 1976, one more in 2002.",
      definition:
        "- Not in the original Constitution. The **Swaran Singh Committee (1976)** recommended them.\n" +
        "- The **42nd Amendment (1976)** added **ten** duties as **Part IV-A, Article 51A**.\n" +
        "- The **86th Amendment (2002)** added the eleventh, **51A(k)**: a parent or guardian to give a child of 6 to 14 the chance of education. There are now **eleven**.\n" +
        "- The idea came from the **USSR**; among democracies, **Japan's** Constitution also lists duties.\n" +
        "- No provision lets a court **directly enforce** them.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["42nd added the duties; 86th added the eleventh", "Both correct"], pyqExampleId: "1c443700-be21-4602-a0d9-ef44c546af4e" },
          { cells: ["Not correct: eleven; 42nd in 1976; Article 51; no direct enforcement", "They are in Article 51"], pyqExampleId: "364f7640-75ca-4cd6-b259-e82caa77f618" },
          { cells: ["Not original; ten added in 1976; eleventh in 2002", "All three correct"], pyqExampleId: "e27fe088-2409-46f7-aad9-59df5fcf3198" },
          { cells: ["Amendment that added the duties", "42nd"], pyqExampleId: "c3c5a2cb-9a93-4c68-b1b1-357982d1f4b9" },
          { cells: ["Committee that recommended them", "Swaran Singh Committee"], pyqExampleId: "b706f0ac-3487-4107-8788-b22ce7d99c81" },
          { cells: ["Article and Part", "Article 51A, Part IV-A"], pyqExampleId: "5dc16d9d-cdf9-4f77-80c6-9cd973f1327c" },
          { cells: ["Amendment that added duty 51A(k)", "86th (2002)"], pyqExampleId: "1303b972-3cad-4fa7-83a4-f24f327c9562" },
          { cells: ["Other democratic constitution with a list of duties", "Japan"], pyqExampleId: "499fe3fa-a70b-4884-a9b7-df4096530a38" },
        ],
      },
      pyqExampleId: "b706f0ac-3487-4107-8788-b22ce7d99c81",
      selfCheckExample: {
        prompt: "How many Fundamental Duties did the 42nd Amendment add?",
        steps: ["There are eleven duties today.", "One of them came later, in 2002."],
        answer: "Ten.",
      },
      practiceSet: [{ prompt: "In which Part of the Constitution are the Fundamental Duties?", answer: "Part IV-A" }],
      traps: [
        {
          title: "51A, not 51",
          body: "Article **51** is a Directive Principle on international peace. The duties are **Article 51A**.",
        },
        {
          title: "Not the 44th",
          body: "The duties came with the **42nd** Amendment (1976). The 44th (1978) undid parts of the 42nd.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicdu-list",
      name: "What the duties ask",
      intuition: "Each duty begins 'to ...': read the list once and an odd one out stands out.",
      definition:
        "- (a) Abide by the **Constitution**, respect the flag and the anthem.\n" +
        "- (b) Cherish the ideals of the freedom struggle.\n" +
        "- (c) **Uphold and protect the sovereignty, unity and integrity of India.**\n" +
        "- (d) **Defend the country** and render national service when called.\n" +
        "- (e) Promote harmony; renounce practices derogatory to women.\n" +
        "- (f) Value the composite culture. (g) Protect the environment.\n" +
        "- (h) Develop a **scientific temper**. (i) **Safeguard public property**.\n" +
        "- (j) **Strive towards excellence**. (k) A parent to give a child of 6 to 14 the chance of education.\n" +
        "- **Voting** is a right, and **free legal aid** is a Directive Principle (39A); neither is a duty.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not a Fundamental Duty", "To vote in general elections"], pyqExampleId: "10ea02a6-84ea-49d0-86c8-3d1788d9d8ab" },
          { cells: ["Contains 'to uphold and protect the sovereignty, unity and integrity of India'", "Fundamental Duties"], pyqExampleId: "cac55ca8-be36-4235-a763-e580df105aac" },
          { cells: ["Not a Fundamental Duty", "Promote equal justice and free legal aid"], pyqExampleId: "9d7b5407-fac8-48e3-8329-937ba97f5ef3" },
          { cells: ["Education 6 to 14 a right; parent's role a duty; care below six a principle", "All three correct"], pyqExampleId: "d407d371-4933-420a-a5e4-7d6dae0815d8" },
        ],
      },
      pyqExampleId: "9d7b5407-fac8-48e3-8329-937ba97f5ef3",
      selfCheckExample: {
        prompt: "Is protecting forests and wildlife a Fundamental Duty?",
        steps: ["Duty (g) covers the natural environment.", "It names forests, lakes, rivers and wildlife."],
        answer: "Yes.",
      },
      practiceSet: [{ prompt: "Which duty was added by the 86th Amendment?", answer: "A parent to give a child of 6 to 14 the chance of education" }],
      traps: [
        {
          title: "Voting is not a duty",
          body: "The list asks you to defend the country and safeguard public property, but **not to vote**.",
        },
        {
          title: "Same words, different place",
          body: "'Unity and integrity' is also in the Preamble, but the exact phrase **'uphold and protect the sovereignty, unity and integrity'** is duty (c).",
        },
      ],
    },
  ],
};
