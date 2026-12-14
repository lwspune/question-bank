import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_ACCOUNTING_NOTE: SubtopicNote = {
  subtopicName: "Accounting Basics",
  title: "Accounting Basics",
  oneLineDefinition:
    "What accounting means, why records are kept, the main principles of accounting and the kinds of audit programme.",
  whyItMatters:
    "Four questions in the bank: on the meaning, benefits and principles of accounting and on audit programmes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieac-basics",
      name: "Meaning, benefits and principles",
      intuition: "Accounting is more than recording: it identifies, records, classifies and summarises transactions.",
      definition:
        "- **Accounting**: **identifying, recording, classifying and summarising** financial transactions.\n" +
        "- Benefits: records serve later **reference** and as **evidence**, and remove the need to rely on **memory**. Keeping accounts helps control transactions, not the reverse.\n" +
        "- Principles include **accrual**, **materiality**, **economic entity** and **monetary unit**.\n" +
        "- An **audit programme** may be **fixed or flexible**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Type of an audit programme", "Fixed or flexible"], pyqExampleId: "e152977b-fafd-4688-8452-2ec4c92c4d13" },
          { cells: ["Benefits of accounting", "Reference, evidence, no reliance on memory"], pyqExampleId: "65228e27-cb7d-481d-9cf7-a5820d5bd7c0" },
          { cells: ["What accounting means", "Identifying, recording, classifying, summarising"], pyqExampleId: "429bec06-23ea-4617-a368-8371ddf47e58" },
          { cells: ["Principles of accounting among four", "All four"], pyqExampleId: "1a0dab81-9d42-45a8-b9d0-ca5d38051377" },
        ],
      },
      pyqExampleId: "429bec06-23ea-4617-a368-8371ddf47e58",
      selfCheckExample: {
        prompt: "Is 'only recording transactions' a full definition of accounting?",
        steps: ["Recording is one step.", "Classifying and summarising follow."],
        answer: "No; accounting identifies, records, classifies and summarises transactions.",
      },
      practiceSet: [{ prompt: "Name two principles of accounting.", answer: "Any two of accrual, materiality, economic entity and monetary unit" }],
      traps: [
        {
          title: "Control is gained",
          body: "Accounting **helps** control transactions; 'transactions cannot be controlled' is the false item.",
        },
        {
          title: "More than bookkeeping",
          body: "Options with 'only recording' or 'only reports' are each a part, not the whole.",
        },
      ],
    },
  ],
};
