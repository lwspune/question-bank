import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_REFORM_NOTE: SubtopicNote = {
  subtopicName: "Religious Reform and Public Debates",
  title: "Religious Reform and Public Debates",
  oneLineDefinition:
    "In the nineteenth century printed tracts and newspapers carried arguments about religion and reform to a wide public, in the languages people spoke.",
  whyItMatters:
    "10 questions, 9 of them from board papers. 2023 asked about print and religious reform, the popularity of newspapers and three women writers. 2024 used the Poona newspaper passage and asked who published the Sambad Kaumudi. 2026 added a Luther quote and a matching item.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-religious-debates",
      name: "Print and the religious debates",
      intuition:
        "Once a tract could be printed quickly in the common language, both sides could answer each other and ordinary people could follow.",
      definition:
        "- Reformers and the Hindu orthodoxy argued over **widow immolation, monotheism, Brahmanical priesthood and idolatry**.\n" +
        "- **Rammohun Roy:** Sambad Kaumudi (from **1821**); the orthodox answered with **Samachar Chandrika**.\n" +
        "- From **1822**: two Persian papers, **Jam-i-Jahan Nama** and **Shamsul Akhbar**, and the Gujarati **Bombay Samachar**.\n" +
        "- The **ulama** used cheap **lithographic** presses for Persian and Urdu translations of holy texts and religious papers. **Deoband** (founded **1867**) issued thousands of **fatwas** (rulings).\n" +
        "- Hindu texts: first printed Ramcharitmanas (Calcutta, **1810**); the **Naval Kishore Press** (Lucknow) and **Shri Venkateshwar Press** (Bombay) from the 1880s.",
      formula: {
        label: "A debate answer",
        latex: "\\text{issues} \\rightarrow \\text{papers on each side} \\rightarrow \\text{common language} \\rightarrow \\text{wider public joins}",
      },
      authoredExample: {
        prompt: "How did print help Muslim groups in the nineteenth century? (3 marks)",
        steps: [
          "The ulama feared conversion and changes to personal law after the fall of Muslim dynasties.",
          "They used cheap lithographic presses to print Persian and Urdu translations of holy scriptures, newspapers and tracts.",
          "The Deoband Seminary issued thousands of fatwas telling Muslims how to live, and different sects used Urdu print to argue their views.",
        ],
        answer: "Print let them guide followers and argue against opponents widely",
      },
      selfCheckExample: {
        prompt: "What is a fatwa?",
        steps: ["A legal opinion on Islamic law, usually given by a mufti, where the law is unclear."],
        answer: "A legal pronouncement on Islamic law",
      },
      practiceSet: [
        { prompt: "Why were debates printed in the spoken language?", answer: "To reach a wider audience" },
        { prompt: "Which paper did the Hindu orthodoxy start against Rammohun Roy?", answer: "Samachar Chandrika" },
        { prompt: "Name a Gujarati newspaper that began in 1822.", answer: "Bombay Samachar" },
      ],
      pyqExampleId: "98c5ea5c-9aa5-43b3-b05a-bd35b5e10d8e",
      traps: [
        {
          title: "Samachar Chandrika taken as Roy's paper",
          body: "Roy ran the Sambad Kaumudi. The Chandrika opposed him.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-newspaper-reach",
      name: "Why newspapers grew popular",
      intuition:
        "A newspaper gave people news of places far away, a space to argue and a voice against the government.",
      definition:
        "- Papers carried reform debates and new ideas in Indian languages.\n" +
        "- They conveyed news from place to place and helped create **pan-Indian identities**.\n" +
        "- They examined government policy and reported misrule.\n" +
        "- Cheap religious texts were also **read out** to people who could not read.",
      table: {
        columns: ["Reason for popularity", "Point"],
        rows: [
          {
            cells: ["Debate on reform", "New ideas reached the public and people could take part"],
            noteAmber: "Board 2023 asked why newspapers became popular.",
            pyqExampleId: "2a79e40f-cf87-48a1-83eb-a8a0766f80bf",
          },
          {
            cells: ["Duty of a native paper", "Examine policy, study issues and gather information"],
            noteAmber: "Board 2024 asked for two responsibilities from a passage.",
            pyqExampleId: "bf03e2ad-7747-415e-9e9f-8ff94e6b3c72",
          },
          { cells: ["National links", "News joined communities across India"] },
        ],
      },
      practiceSet: [
        { prompt: "How did print join different parts of India?", answer: "Newspapers carried news from one place to another" },
        { prompt: "How did people who could not read learn religious texts?", answer: "The printed books were read aloud to groups" },
      ],
      pyqExampleId: "2a79e40f-cf87-48a1-83eb-a8a0766f80bf",
      traps: [
        {
          title: "Newspapers said only to divide people",
          body: "They carried conflicting views but also connected communities across India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-women-writers",
      name: "Three writers on women's lives",
      intuition:
        "Women began to print their own accounts of confinement and injustice. Learn the three names together.",
      definition:
        "- **Kailashbashini Debi** (from the 1860s) wrote of women kept at home, in ignorance, doing hard work.\n" +
        "- In the 1880s **Tarabai Shinde** and **Pandita Ramabai** wrote angrily about upper caste Hindu women, especially widows.\n" +
        "- The common theme of all three: **the experiences of women**.",
      table: {
        columns: ["Writer", "Focus"],
        rows: [
          {
            cells: ["Kailashbashini Debi, Tarabai Shinde, Pandita Ramabai", "Highlighted women's experiences"],
            noteAmber: "Board 2023 asked what their writings had in common.",
            pyqExampleId: "abaa62ab-699d-4c18-8b5d-a198579b9fd9",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which of the three wrote in Bengali?", answer: "Kailashbashini Debi" },
      ],
      pyqExampleId: "abaa62ab-699d-4c18-8b5d-a198579b9fd9",
      traps: [
        {
          title: "These writers linked with national freedom",
          body: "The question on the three is about women's experiences, not the freedom movement.",
        },
      ],
    },
  ],
};
