import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AC_DANCE_NOTE: SubtopicNote = {
  subtopicName: "Dance and Painting",
  title: "Dance and Painting",
  oneLineDefinition:
    "The classical dances with their pieces and their great dancers, and the Warli painter Jivya Soma Mashe and his awards.",
  whyItMatters:
    "Three questions in the bank. Two are on classical dance, one on Warli painting. Learn each dancer with her dance and each award with its year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsacda-dance",
      name: "The classical dances and their dancers",
      intuition:
        "A dance question names a piece or a dancer and asks for the dance form (नृत्यप्रकार).",
      definition:
        "- The **Thillana** is a lively, rhythmic piece that closes a **Bharatanatyam** recital.\n" +
        "- **Padma Subrahmanyam** and **Mrinalini Sarabhai** are **Bharatanatyam** dancers.\n" +
        "- **Sitara Devi** danced **Kathak**.\n" +
        "- **Indrani Rahman** danced **Odissi**.",
      table: {
        columns: ["Piece or dancer", "Dance form"],
        rows: [
          { cells: ["Thillana", "Bharatanatyam"], pyqExampleId: "320786a9-2f7f-4d82-b477-69c3341332c4" },
          { cells: ["Padma Subrahmanyam", "Bharatanatyam"], pyqExampleId: "af8a0148-511f-44aa-94e4-b4391ea663e3" },
          { cells: ["Mrinalini Sarabhai", "Bharatanatyam"], pyqExampleId: "af8a0148-511f-44aa-94e4-b4391ea663e3" },
          { cells: ["Sitara Devi", "Kathak"], pyqExampleId: "af8a0148-511f-44aa-94e4-b4391ea663e3" },
          { cells: ["Indrani Rahman", "Odissi"], pyqExampleId: "af8a0148-511f-44aa-94e4-b4391ea663e3" },
        ],
      },
      pyqExampleId: "af8a0148-511f-44aa-94e4-b4391ea663e3",
      selfCheckExample: {
        prompt: "Which pair is wrong: Bharatanatyam and Padma Subrahmanyam, or Kuchipudi and Mrinalini Sarabhai?",
        steps: [
          "Padma Subrahmanyam is a Bharatanatyam dancer, so the first pair is right.",
          "Mrinalini Sarabhai is also known for Bharatanatyam, not Kuchipudi.",
        ],
        answer: "Kuchipudi and Mrinalini Sarabhai.",
      },
      practiceSet: [
        { prompt: "The Thillana belongs to which dance?", answer: "Bharatanatyam" },
        { prompt: "Which dance did Sitara Devi perform?", answer: "Kathak" },
        { prompt: "Which dance is Indrani Rahman known for?", answer: "Odissi" },
      ],
      traps: [
        {
          title: "Thillana is not Kathak's tarana",
          body: "**Kathak** and Hindustani music have the **tarana**. The **Thillana** is the closing piece of **Bharatanatyam**.",
        },
        {
          title: "Mrinalini Sarabhai is Bharatanatyam",
          body: "Options pair her with **Kuchipudi**. She is known for **Bharatanatyam**, so that pair is the wrong one.",
        },
        {
          title: "Indrani Rahman is Odissi",
          body: "She also learnt other dances, but the paper pairs **Indrani Rahman** with **Odissi**, and that pair is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsacda-warli",
      name: "Warli painting and Jivya Soma Mashe",
      intuition:
        "Warli painting (वारली चित्रकला), the art of the Warli tribe of Thane and Palghar, reached the world through Jivya Soma Mashe.",
      definition:
        "- **Jivya Soma Mashe** made Warli painting known far beyond its villages.\n" +
        "- He received the **National Award for tribal art**, the **Shilp Guru** award (2002) and the **Padma Shri** (2011).\n" +
        "- He did **not** receive the **Padma Bhushan**.",
      table: {
        columns: ["Award", "Received?"],
        rows: [
          { cells: ["National Award for tribal art", "Yes"], pyqExampleId: "25f26940-f7a0-4edc-9f93-f6cf0aa9ed13" },
          { cells: ["Shilp Guru, 2002", "Yes"], pyqExampleId: "25f26940-f7a0-4edc-9f93-f6cf0aa9ed13" },
          { cells: ["Padma Shri, 2011", "Yes"], pyqExampleId: "25f26940-f7a0-4edc-9f93-f6cf0aa9ed13" },
          { cells: ["Padma Bhushan", "No"], pyqExampleId: "25f26940-f7a0-4edc-9f93-f6cf0aa9ed13" },
        ],
      },
      pyqExampleId: "25f26940-f7a0-4edc-9f93-f6cf0aa9ed13",
      selfCheckExample: {
        prompt: "Which of the Padma Bhushan, the Padma Shri and the Shilp Guru award did Jivya Soma Mashe receive?",
        steps: [
          "He received the Shilp Guru award in 2002 and the Padma Shri in 2011.",
          "He did not receive the Padma Bhushan.",
        ],
        answer: "The Padma Shri and the Shilp Guru award.",
      },
      practiceSet: [
        { prompt: "Which painting style is Jivya Soma Mashe known for?", answer: "Warli painting" },
        { prompt: "In which year did he receive the Padma Shri?", answer: "2011" },
        { prompt: "Which tribe gives Warli painting its name?", answer: "The Warli tribe" },
      ],
      traps: [
        {
          title: "Padma Shri, not Padma Bhushan",
          body: "The two Padma awards are offered together. Mashe received the **Padma Shri**; the **Padma Bhushan** is the wrong one.",
        },
        {
          title: "Three awards, not one",
          body: "Options stop at one award. He received **three** of the four listed: the national award, **Shilp Guru** and **Padma Shri**.",
        },
      ],
    },
  ],
};
