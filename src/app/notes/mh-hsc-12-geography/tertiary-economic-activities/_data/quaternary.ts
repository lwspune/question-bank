import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_TE_QUATERNARY_NOTE: SubtopicNote = {
  subtopicName: "Quaternary and Quinary Activities",
  title: "Quaternary and Quinary Activities",
  oneLineDefinition:
    "The specialised services split off from the tertiary sector: thinking and research in the quaternary, and top decision-making in the quinary.",
  whyItMatters:
    "Two questions, one from a board paper: the odd one out among research, training, teaching and hunting (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgte-quaternary-quinary",
      name: "Quaternary and quinary activities",
      intuition:
        "A teacher or researcher works with ideas; a judge or minister makes the final decisions. The first is quaternary, the second quinary.",
      definition:
        "Tertiary services are so varied that some specialised ones are now grouped as **quaternary** (fourth) and **quinary** (fifth) activities.\n\n" +
        "- **Quaternary**: the task is to **think, research and develop ideas**: education, information, research and development. Financial planners, tax consultants, software developers, statisticians, teachers, professors, accountants.\n" +
        "- **Quinary**: work of an **administrative** character, the **highest level of decision-making and policy-making**. Senior business executives, government officials, scientists, judges.\n\n" +
        "The ladder (Fig. 6.5): **primary** produces raw materials, **secondary** transforms them, **tertiary** provides services, **quaternary** researches and teaches, **quinary** takes decisions and makes policy.",
      table: {
        columns: ["Basis", "Quaternary", "Quinary"],
        rows: [
          { cells: ["Nature of work", "Research, training, teaching", "Decision taking, policy making"] },
          { cells: ["Examples", "Teachers, software developers, accountants", "Judges, senior executives, government officials"], pyqExampleId: "00720c8d-a177-4a47-9dba-86f5f79c2eab" },
        ],
      },
      pyqExampleId: "6d42d28e-0062-4e81-982d-dc4e1d353410",
      selfCheckExample: {
        prompt: "Is a software developer in quaternary or quinary activity?",
        steps: ["Does the work develop ideas or take top-level decisions?"],
        answer: "Quaternary.",
      },
      practiceSet: [
        { prompt: "Which activity involves the highest level of policy making?", answer: "Quinary" },
        { prompt: "Name two quaternary occupations.", answer: "Any two of financial planners, tax consultants, software developers, statisticians, teachers and accountants" },
        { prompt: "What does the secondary level do on the ladder of activities?", answer: "It transforms raw materials into goods" },
      ],
      traps: [
        {
          title: "Scientists are quinary in the book",
          body: "The book places **scientists** with judges and senior officials among **quinary** activities, though research in general is quaternary. Follow the book's list.",
        },
      ],
    },
  ],
};
