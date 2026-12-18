import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_EN_CAREERS_NOTE: SubtopicNote = {
  subtopicName: "Entertainment and Professional Opportunities",
  title: "Entertainment and Professional Opportunities: Drama and Cinema",
  oneLineDefinition:
    "Students of history can work in drama and cinema as art directors, consultants and helpers to script and dialogue writers, because both need the arts, architecture, culture and language of a period.",
  whyItMatters:
    "This page has 2 questions, both from the book's exercise: a short note on entertainment and professional opportunities, and why expertise in history is important in the film industry. Learn two points for drama and two for cinema.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshen-careers",
      name: "Careers for history students in drama and cinema",
      intuition:
        "A play or film about the past must look and sound right. The people who know what a fort, a costume or a sentence looked like in that age are students of history.",
      definition:
        "The students of history can avail of many professional opportunities in the fields of **drama and movies**.\n\n" +
        "**Drama:**\n" +
        "- (1) **Accurate stage backdrops** need deep knowledge of the **history of arts and architecture** of the period. Experts can work as **art directors or consultants**.\n" +
        "- (2) **Script writers and dialogue writers** need the help of experts in **languages and the history of languages**, and in the **cultural history** of the period.\n\n" +
        "**Cinema:**\n" +
        "- (1) **Art directors** create backdrop designs of **atmosphere, costumes and jewellery, make-up and hair styles** suited to the times of the movie. Scholars of history can work as **art directors or as consultants to the art director**.\n" +
        "- (2) Writing **movie dialogues** needs knowledge of the **culture and language as spoken in the period**. Experts in these fields find many professional opportunities.",
      table: {
        columns: ["Field", "Work", "Knowledge needed"],
        rows: [
          { cells: ["Drama", "Stage backdrops (art director or consultant)", "History of arts and architecture of the period"] },
          { cells: ["Drama", "Script and dialogue writing", "Languages, history of languages, cultural history"] },
          { cells: ["Cinema", "Art direction: atmosphere, costumes, jewellery, make-up, hair styles", "The times of the movie's theme"], pyqExampleId: "367d44eb-89a6-4f87-8082-30682ca0cfba" },
          { cells: ["Cinema", "Movie dialogues", "Culture and language as spoken in the period"] },
        ],
      },
      pyqExampleId: "d2fb23e0-8f02-4c47-8556-1b6105b72561",
      selfCheckExample: {
        prompt: "A theatre group is staging a play set in an old royal palace. Which kind of expert should design the stage backdrop, and what must that expert know?",
        steps: [
          "Accurate stage backdrops need deep knowledge of the history of arts and architecture of the period.",
          "Such experts can work as art directors or consultants.",
        ],
        answer: "An art director or consultant who knows the history of arts and architecture of that period.",
      },
      practiceSet: [
        { prompt: "In which two fields does the book give professional opportunities for history students?", answer: "Drama and movies (cinema)" },
        { prompt: "Name three things an art director of a movie designs.", answer: "Any three: atmosphere, costumes and jewellery, make-up, hair styles" },
        { prompt: "What knowledge do writers of movie dialogues need?", answer: "The culture and language as spoken in the period concerned" },
      ],
      traps: [
        {
          title: "Two fields, two points each",
          body: "The short note is marked on **drama** and **cinema** separately. Give the backdrop point and the writing point for **each**; a note on films alone is half an answer.",
        },
      ],
    },
  ],
};
