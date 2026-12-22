import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_UU_ANCIENT_NOTE: SubtopicNote = {
  subtopicName: "Cities in Ancient India",
  title: "Cities in Ancient India",
  oneLineDefinition:
    "India had cities long before the British: the planned towns of the Harappan civilisation and, later, Pataliputra, the capital of the Mauryas, described by the Greek visitor Megasthenes.",
  whyItMatters:
    "1 question: a 2026 MCQ asked who came to the court of Chandragupta Maurya.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxuu-pataliputra",
      name: "Pataliputra and its foreign visitors",
      intuition:
        "Old travellers' diaries are like time machines. A Greek who lived at the Mauryan court wrote down what Pataliputra looked like, so we still know about a city of more than two thousand years ago.",
      definition:
        "- **Harappan cities** such as Harappa and Mohenjo-daro were among the first cities of India. They were **planned**, with straight streets and covered drains.\n" +
        "- **Pataliputra** (today's Patna) was the capital of **Magadha** and of the **Maurya empire** under Chandragupta Maurya.\n" +
        "- **Megasthenes**, a Greek, was sent as ambassador by **Seleucus Nicator** and lived at the court of **Chandragupta Maurya**. In his book **Indica** he described Pataliputra and its government.\n" +
        "- **Fa-Hien**, a Chinese Buddhist pilgrim, came much later, in the time of the Gupta king **Chandragupta II**. Do not mix the two Chandraguptas.",
      table: {
        columns: ["Visitor", "Came from", "Whose court or time"],
        rows: [
          {
            cells: ["Megasthenes", "Greece, sent by Seleucus Nicator", "Chandragupta Maurya"],
            noteAmber: "Board 2026 asked who came to the court of Chandragupta Maurya: Megasthenes.",
          },
          { cells: ["Fa-Hien", "China, a Buddhist pilgrim", "Chandragupta II of the Gupta dynasty"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the book Indica important for the history of Pataliputra?",
        steps: [
          "It was written by Megasthenes, who lived at the Mauryan court.",
          "He saw the city himself and described it and its government.",
        ],
        answer: "It is an eyewitness account of the Mauryan capital.",
      },
      practiceSet: [
        { prompt: "What is the modern name of Pataliputra?", answer: "Patna" },
        { prompt: "Name the book written by Megasthenes.", answer: "Indica" },
        { prompt: "Name two early planned cities of the Harappan civilisation.", answer: "Harappa and Mohenjo-daro" },
      ],
      pyqExampleId: "e1988aa3-e118-4531-8693-ca4f41f45426",
      traps: [
        {
          title: "Seleucus as the visitor",
          body: "Seleucus Nicator sent the ambassador; he did not live at the court himself. The one who came and stayed was Megasthenes.",
        },
        {
          title: "Fa-Hien and the wrong Chandragupta",
          body: "Fa-Hien came in the time of Chandragupta II, a Gupta king, not Chandragupta Maurya.",
        },
        {
          title: "Cities began with the British",
          body: "India had planned cities from Harappan times. Colonial cities were a later stage, not the first.",
        },
      ],
    },
  ],
};
