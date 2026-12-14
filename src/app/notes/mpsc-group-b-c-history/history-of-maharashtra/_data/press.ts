import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_PRESS_NOTE: SubtopicNote = {
  subtopicName: "Newspapers, Literature and Drama",
  title: "Newspapers, Literature and Drama",
  oneLineDefinition:
    "The first newspapers of Bombay and the Marathi press, the papers of Khadilkar and Sane Guruji, the plays the British banned, and the Marathi novels MPSC matches to their authors.",
  whyItMatters:
    "Fourteen questions in the bank, and five are four-pair matches of a paper, play or novel with its maker. One wrong pair costs the mark, so learn each title with its author, and the papers with their year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhpr-early",
      name: "The early press",
      intuition:
        "Bombay's English papers came first; Marathi journalism began with Jambhekar's Darpan and grew into a reform press in Pune and Bombay.",
      definition:
        "- The **Bombay Herald (1789)** was the first newspaper in the Bombay Presidency.\n" +
        "- **Darpan** (दर्पण, 1832), Balshastri Jambhekar's paper, was the **first Marathi newspaper**.\n" +
        "- **Rast Goftar**, the Gujarati reform paper, was started by **Dadabhai Naoroji**.\n" +
        "- **Dnyan Sindhu** was run by **Tatya Chhatre**.\n" +
        "- **Dnyan Prakash (1849, Pune)** was edited by **Krishnaji Trimbak Ranade**.\n" +
        "- **Native Opinion** was **Vishwanath Narayan Mandlik's** paper.\n" +
        "- **Kesari** carried the article **Stri Shikshanachi Disha** on female education.",
      table: {
        columns: ["Paper", "Year", "Founder or editor"],
        rows: [
          { cells: ["Bombay Herald", "1789", "First paper of the Bombay Presidency"], pyqExampleId: "f30dd876-2b3d-4e39-9adf-2298c4518411" },
          { cells: ["Darpan", "1832", "Balshastri Jambhekar"], pyqExampleId: "d66007a9-6219-448a-a720-2c2e26a9ae0d" },
          { cells: ["Rast Goftar", "1851", "Dadabhai Naoroji"], pyqExampleId: "a00dc1e4-f030-4b7d-af40-3878373b2875" },
          { cells: ["Dnyan Prakash", "1849", "Krishnaji Trimbak Ranade"] },
          { cells: ["Native Opinion", "1864", "V. N. Mandlik"] },
        ],
      },
      pyqExampleId: "a00dc1e4-f030-4b7d-af40-3878373b2875",
      selfCheckExample: {
        prompt: "Which was the first newspaper of the Bombay Presidency, and which was the first Marathi newspaper?",
        steps: [
          "The Bombay Herald began in 1789, the first in the Presidency.",
          "The first Marathi paper was Jambhekar's Darpan, 1832.",
        ],
        answer: "The Bombay Herald; Darpan.",
      },
      practiceSet: [
        { prompt: "Who started Rast Goftar?", answer: "Dadabhai Naoroji" },
        { prompt: "Whose paper was Native Opinion?", answer: "Vishwanath Narayan Mandlik's" },
        { prompt: "In which paper did the article Stri Shikshanachi Disha appear?", answer: "Kesari" },
      ],
      traps: [
        {
          title: "Bombay Herald, not Bombay Courier or Gazette",
          body: "The **first** paper of the Presidency was the **Bombay Herald (1789)**. The Courier and the Gazette came after it.",
        },
        {
          title: "Darpan, not Kesari",
          body: "**Kesari (1881)** is the famous one, but the **first Marathi newspaper** is **Darpan (1832)**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhpr-later",
      name: "Papers of the national movement",
      intuition:
        "From the 1890s every leader in Maharashtra had a paper. MPSC asks which subjects a paper covered and who started a set of periodicals.",
      definition:
        "- **K. P. Khadilkar** started **Navakal (1925)**; besides politics it covered **trade** and **market prices**.\n" +
        "- **Sane Guruji** started **Vidyarthi**, **Congress** and **Sadhana**.\n" +
        "- **Gurakhi** (Bombay, 1899): **L. N. Joshi**.\n" +
        "- **Bhala** (Pune, 1906): **Bhopatkar**.\n" +
        "- **Hari Kishore** (Yavatmal, 1907): **Gir**.\n" +
        "- **Deshsevak** (Nagpur, 1909): **A. B. Kolhatkar**.",
      table: {
        columns: ["Paper", "Year and place", "Founder"],
        rows: [
          { cells: ["Gurakhi", "1899, Bombay", "L. N. Joshi"], pyqExampleId: "ae604c7c-232c-408a-accf-f78d31a1b9cb" },
          { cells: ["Bhala", "1906, Pune", "Bhopatkar"] },
          { cells: ["Hari Kishore", "1907, Yavatmal", "Gir"] },
          { cells: ["Deshsevak", "1909, Nagpur", "A. B. Kolhatkar"] },
          { cells: ["Navakal", "1925", "K. P. Khadilkar"], pyqExampleId: "74d9aa3e-8e87-42ab-9f34-1e9457c0e06d" },
          { cells: ["Vidyarthi, Congress, Sadhana", "Sadhana: 1948, Pune", "Sane Guruji"], pyqExampleId: "7fcd4108-1623-49df-9ebd-3a072373d3a3" },
        ],
      },
      pyqExampleId: "7fcd4108-1623-49df-9ebd-3a072373d3a3",
      selfCheckExample: {
        prompt: "Besides politics, which two subjects did Khadilkar's Navakal cover?",
        steps: [
          "Navakal was started by K. P. Khadilkar in 1925.",
          "Besides politics it dealt with trade and market prices.",
        ],
        answer: "Trade and market prices.",
      },
      practiceSet: [
        { prompt: "Who started the periodicals Vidyarthi, Congress and Sadhana?", answer: "Sane Guruji" },
        { prompt: "Who founded Bhala in Pune in 1906?", answer: "Bhopatkar" },
        { prompt: "In which city was Deshsevak started in 1909?", answer: "Nagpur" },
      ],
      traps: [
        {
          title: "Navakal did not cover cinema or education",
          body: "Navakal's subjects besides politics were **trade** and **market prices**. **Education** and **cinema** are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhpr-drama",
      name: "Banned plays and Marathi novels",
      intuition:
        "Marathi theatre carried the national message in disguise, and the British banned the plays that went too far. MPSC also matches modern novels to their authors.",
      definition:
        "Plays the British proscribed:\n" +
        "- **Kichakvadh**: **K. P. Khadilkar**.\n" +
        "- **Swadeshi**: **Ganesh Ballal Fansalkar**.\n" +
        "- **Vanga Bhanga**: **Vasudeo Purushottam Sathe**.\n" +
        "- **Bhimrao**: **Laxman Narayan Joshi**.\n" +
        "- **Maharana Pratap Singh**: **Ananta Vaman Barve**.\n" +
        "- **Swadeshichi Chalval**: **Ismail Yusuf**.\n\n" +
        "Novels:\n" +
        "- **Rathachakra**: **S. N. Pendse**.\n" +
        "- **Shitu**: **G. N. Dandekar**.\n" +
        "- **Kosla**: **Bhalchandra Nemade**.\n" +
        "- **Chakra**: **Jayawant Dalvi**.\n\n" +
        "The Dalit poet **Namdeo Dhasal** said, \"Poetry is my politics.\"",
      table: {
        columns: ["Work", "Author"],
        rows: [
          { cells: ["Kichakvadh", "K. P. Khadilkar"], pyqExampleId: "3c46d14f-69da-44f4-9bc0-e7a140390551" },
          { cells: ["Vanga Bhanga", "V. P. Sathe"], pyqExampleId: "e9b20e24-4a91-4ad9-8fa8-c071ca425579" },
          { cells: ["Bhimrao", "L. N. Joshi"] },
          { cells: ["Rathachakra", "S. N. Pendse"], pyqExampleId: "d1eb8a29-91ac-4ebd-abba-eca3b522c8c8" },
          { cells: ["Kosla", "Bhalchandra Nemade"] },
          { cells: ["\"Poetry is my politics\"", "Namdeo Dhasal"], pyqExampleId: "4b10582e-17fd-4ab9-9641-040a9a1ae3a3" },
        ],
      },
      pyqExampleId: "d1eb8a29-91ac-4ebd-abba-eca3b522c8c8",
      selfCheckExample: {
        prompt: "Who wrote the novel Kosla, and who wrote Rathachakra?",
        steps: [
          "Kosla (1963) is Bhalchandra Nemade's novel.",
          "Rathachakra is by S. N. Pendse.",
        ],
        answer: "Bhalchandra Nemade; S. N. Pendse.",
      },
      practiceSet: [
        { prompt: "Who wrote the banned play Kichakvadh?", answer: "K. P. Khadilkar" },
        { prompt: "Who wrote the novel Shitu?", answer: "G. N. Dandekar" },
        { prompt: "Which poet said \"Poetry is my politics\"?", answer: "Namdeo Dhasal" },
        { prompt: "Who wrote the play Swadeshichi Chalval?", answer: "Ismail Yusuf" },
      ],
      traps: [
        {
          title: "Chakra is Dalvi, Rathachakra is Pendse",
          body: "The two titles look alike. **Chakra** is **Jayawant Dalvi's**; **Rathachakra** is **S. N. Pendse's**.",
        },
      ],
    },
  ],
};
