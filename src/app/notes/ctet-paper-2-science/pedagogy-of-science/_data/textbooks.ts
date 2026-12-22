import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_TEXTBOOKS_NOTE: SubtopicNote = {
  subtopicName: "Text Material and Aids",
  title: "Text Material and Aids",
  oneLineDefinition:
    "The science textbook is one resource among many: its extended-learning projects and stories of scientists enrich learning, and teachers add models, charts and local materials.",
  whyItMatters:
    "2 questions, both from Paper II: one from August 2023 and one from 8 February 2026. The papers ask what the 'Extended learning' activities in NCERT science textbooks are for, and why science textbooks include biographies of scientists.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spste-textbooks",
      name: "What textbook features are for",
      intuition:
        "A textbook is a starting point, not the whole journey. Its projects send children out to find things, and its stories show the people behind the science.",
      definition:
        "- NCERT science textbooks end chapters with **'Extended learning' activities and projects**. They **add to children's knowledge and skills**, ask them to **collect information and draw conclusions on their own**, and connect them with **experts, teachers and society**. They are meant to enrich learning, **not to be a basis for evaluating** students.\n" +
        "- **Biographies of scientists** belong in science textbooks: they show science as a **human activity**, with curiosity, failure and persistence, and help learners relate to scientists.\n" +
        "- Biographies do **not** show a **universal scientific method**: there is no single method that all scientists follow.\n" +
        "- Besides the textbook, a teacher uses **aids**: models, charts, low-cost materials from the locality, and the children's own surroundings.",
      table: {
        columns: ["Textbook feature", "What it is for", "What it is not for"],
        rows: [
          {
            cells: ["Extended learning activities and projects", "Enrich learning; children find out and conclude for themselves", "Not a basis for evaluating students"],
            pyqExampleId: "09b02188-5521-4558-893e-d66cec799a95",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["Biographies of scientists", "Show science as human work: curiosity, failure, persistence", "Not proof of one universal method"] },
          { cells: ["Models, charts and local materials", "Make ideas concrete and let every child try activities", "Not a replacement for children's own investigation"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher tells her class how Marie Curie worked for years in a poorly equipped shed to separate radium. What does the story help learners see?",
        steps: [
          "The story is about a person's long effort, not about a method.",
          "It shows science as human work, built on curiosity and persistence.",
        ],
        answer: "Science is a human activity that needs curiosity and persistence",
      },
      practiceSet: [
        { prompt: "Are the 'Extended learning' projects in NCERT science books meant for marking students?", answer: "No. They enrich learning." },
        { prompt: "Name one thing children do in an 'Extended learning' project.", answer: "Any one of: collect information, draw their own conclusions, talk to experts or people in society." },
        { prompt: "Name one quality of scientists that biographies can show learners.", answer: "Any one of: curiosity, persistence, coping with failure." },
        { prompt: "Name two aids, besides the textbook, that a science teacher can use.", answer: "Any two of: models, charts, low-cost local materials, the children's surroundings." },
      ],
      pyqExampleId: "7edba73b-f509-4ba4-9163-1faf34fd1a29",
      traps: [
        {
          title: "Enrichment is not evaluation",
          body: "When asked what is not correct about extended-learning activities, pick the option that makes them a basis for evaluation.",
        },
        {
          title: "A true Assertion, a false Reason",
          body: "Biographies should be in textbooks, but not because they teach a universal scientific method. No such single method exists, so such a Reason is false.",
        },
      ],
    },
  ],
};
