import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_JU_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Courts, Writs and Lok Adalats",
  title: "Courts, Writs and Lok Adalats",
  oneLineDefinition:
    "The High Court's jurisdiction and its judges' qualifications, District Judges, the Supreme Court's advisory power, writs under Article 226, the writ of prohibition, and Lok Adalats.",
  whyItMatters:
    "Eight questions in the bank: four on the courts and their judges, four on writs and Lok Adalats.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsjuco-courts",
      name: "Courts and judges",
      intuition: "A High Court (उच्च न्यायालय) has original, appellate and supervisory powers; only the Supreme Court (सर्वोच्च न्यायालय) advises the President.",
      definition:
        "- **High Court jurisdiction**: **original** (in a few matters), **appellate** and **supervisory** (Article 227). **Advisory** jurisdiction belongs to the **Supreme Court** under **Article 143**.\n" +
        "- **High Court judge** (Article 217): ten years in a **judicial office** in India, or ten years as a **High Court advocate**. A **distinguished jurist** qualifies only for the **Supreme Court** (Article 124).\n" +
        "- **District Judges** (जिल्हा न्यायाधीश): appointed, posted and promoted by the **Governor** in consultation with the **High Court** (Article 233); neither the Chief Justice nor the Chief Minister appoints or transfers them.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Main jurisdiction of the High Court", "Original, appellate, supervisory"], pyqExampleId: "82a56e1d-0e46-4448-b94f-fe7bb39c0f7a" },
          { cells: ["Wrongly listed criterion for a High Court judge", "A distinguished jurist"], pyqExampleId: "b1a7950c-385c-49ca-a470-024a3d2c65e8" },
          { cells: ["Chief Justice appoints, Chief Minister transfers District Judges", "Neither"], pyqExampleId: "862e6aee-f1b5-4472-b3d7-58fb201e93be" },
          { cells: ["Article under which the President seeks the Supreme Court's advice", "Article 143"], pyqExampleId: "22126c14-53b9-404c-8287-d8caeb97966c" },
        ],
      },
      pyqExampleId: "b1a7950c-385c-49ca-a470-024a3d2c65e8",
      selfCheckExample: {
        prompt: "Who appoints a District Judge?",
        steps: ["Article 233 governs district judges.", "The appointing authority consults the High Court."],
        answer: "The Governor.",
      },
      practiceSet: [{ prompt: "Which article gives the Supreme Court advisory jurisdiction?", answer: "Article 143" }],
      traps: [
        {
          title: "Jurist is for the Supreme Court",
          body: "A **distinguished jurist** can join the **Supreme Court**, not a High Court.",
        },
        {
          title: "No advice from a High Court",
          body: "**Advisory** jurisdiction is the decoy in any list of High Court powers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsjuco-remedies",
      name: "Writs and Lok Adalats",
      intuition: "Writs enforce rights through the courts; a Lok Adalat settles disputes by agreement.",
      definition:
        "- **Article 226**: every **High Court** may issue writs and directions, including for **Fundamental Rights**. (Article 32 is the Supreme Court's.)\n" +
        "- **Prohibition** (प्रतिषेध): issued by a higher court to a **lower court or tribunal** to stop it exceeding its jurisdiction; it lies against **judicial and quasi-judicial** bodies, not purely administrative ones.\n" +
        "- **Lok Adalat** (लोक अदालत): **statutory** under the **Legal Services Authorities Act, 1987**; its award is **final and binding** and is deemed a **civil court decree**. Members need not be judges only. The first camp was held in **Gujarat** in **1982**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article empowering High Courts to enforce Fundamental Rights", "Article 226"], pyqExampleId: "466a40f3-4425-4907-8847-e9bbc667ebbc" },
          { cells: ["Prohibition: higher to lower court; against administrators; against judicial bodies", "First and third"], pyqExampleId: "dbc61d64-5727-4b57-b0eb-2daa7e9f37f2" },
          { cells: ["Incorrect about Lok Adalats", "Only serving or retired judges can sit"], pyqExampleId: "1aaafeeb-bd2d-4b3c-b40d-878f5cd4261c" },
          { cells: ["State of the first Lok Adalat camp, 1982", "Gujarat"], pyqExampleId: "9c89e558-2696-46b0-861a-1157a1d4d3bb" },
        ],
      },
      pyqExampleId: "1aaafeeb-bd2d-4b3c-b40d-878f5cd4261c",
      selfCheckExample: {
        prompt: "Can a writ of prohibition be issued to a purely administrative body?",
        steps: ["Prohibition controls jurisdiction.", "It is aimed at bodies that decide like courts."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Under which Act do Lok Adalats have statutory status?", answer: "The Legal Services Authorities Act, 1987" }],
      traps: [
        {
          title: "Not judges only",
          body: "Lok Adalats may include **lawyers and social workers** as well as judicial officers.",
        },
        {
          title: "226, not 32",
          body: "**Article 226** is the High Courts' writ power; Article 32 is the Supreme Court's.",
        },
      ],
    },
  ],
};
