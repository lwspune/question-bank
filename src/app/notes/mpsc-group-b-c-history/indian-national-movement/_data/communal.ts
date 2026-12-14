import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_COMMUNAL_NOTE: SubtopicNote = {
  subtopicName: "Communal Politics, Parties and Historians",
  title: "Communal Politics, Parties and Historians",
  oneLineDefinition:
    "The statements and speeches behind communal politics, the Hindu Mahasabha and the Khaksars, Jinnah's early nationalism, and the schools of historians who wrote about the movement.",
  whyItMatters:
    "Ten questions in the bank. Three are about schools of historians and their books, two of them the same match of four schools with four writers, which is the easiest mark on this page. Then learn who said what about Hindus and Muslims.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmcm-communal",
      name: "Communal politics",
      intuition:
        "MPSC asks who said what: each communal statement has one speaker, and the matches list four of them together.",
      definition:
        "- **Sir Syed Ahmed Khan**: Hindus and Muslims are **two nations**.\n" +
        "- **Principal Beck** (of Aligarh): urged a policy of **divide and rule**, keeping Muslims away from Hindus.\n" +
        "- **Muhammad Ali Jinnah**: once praised by **Sarojini Naidu** as **the ambassador of Hindu-Muslim unity**, he told the legislature he was **a nationalist first, a nationalist later and a nationalist last**. Later he called Gandhi's Civil Disobedience a move to keep Muslims under Hindu domination.\n" +
        "- **V. D. Savarkar**: India is the nation of those who see it as their **motherland**.\n" +
        "- **Muhammad Iqbal**'s presidential address to the **Muslim League** at **Allahabad (December 1930)** laid the idea of **Pakistan**.",
      table: {
        columns: ["Speaker", "Statement"],
        rows: [
          { cells: ["Sir Syed Ahmed Khan", "Two nations"], pyqExampleId: "8ac55dde-71d0-4e9e-b30f-3a8c55be74d2" },
          { cells: ["Muhammad Iqbal", "Allahabad address, 1930"], pyqExampleId: "def885b3-2520-4d90-a175-e836f721ca51" },
          { cells: ["Muhammad Ali Jinnah", "Ambassador of Hindu-Muslim unity; a nationalist first"], pyqExampleId: "44f7c496-1c24-4797-ba57-0da28f2b4d5d" },
        ],
      },
      pyqExampleId: "44f7c496-1c24-4797-ba57-0da28f2b4d5d",
      selfCheckExample: {
        prompt: "Whose address to the Muslim League at Allahabad in 1930 laid the idea of Pakistan?",
        steps: [
          "The Muslim League met at Allahabad in December 1930.",
          "Its president, the poet Muhammad Iqbal, proposed a Muslim state in the north-west.",
        ],
        answer: "Muhammad Iqbal.",
      },
      practiceSet: [
        { prompt: "Whom did Sarojini Naidu call the ambassador of Hindu-Muslim unity?", answer: "Muhammad Ali Jinnah" },
        { prompt: "Who first spoke of Hindus and Muslims as two nations?", answer: "Sir Syed Ahmed Khan" },
        { prompt: "Which Aligarh principal urged a policy of divide and rule?", answer: "Principal Beck" },
      ],
      traps: [
        {
          title: "Iqbal, not Jinnah or Rahmat Ali, at Allahabad",
          body: "The **1930 Allahabad** address was **Iqbal's**. **Rahmat Ali** coined the word Pakistan later; **Jinnah** took up the demand in 1940.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmcm-parties",
      name: "The Hindu Mahasabha and the Khaksars",
      intuition:
        "Communal bodies grew on both sides in the 1910s to 1930s. MPSC asks their founding facts and their sessions.",
      definition:
        "- The **Hindu Mahasabha** was formed at **Haridwar** in **1915** under **Maharaja Manindra Chandra Nandy** of **Kasimbazar**. **Dr. B. S. Moonje** was its president; in **1923** Moonje and **Dr. Hedgewar** started its **Nagpur** branch.\n" +
        "- Its **December 1938** session, under **Savarkar**, met at **Nagpur**, not Pune.\n" +
        "- The **Khaksars** were a **militant organisation of Muslims**, founded by **Allama Mashriqi**.",
      table: {
        columns: ["Body", "Fact"],
        rows: [
          { cells: ["Hindu Mahasabha", "Haridwar, 1915; Moonje president; Nagpur branch 1923"], pyqExampleId: "292ba8a5-d630-46ab-abb2-95259d4b6e3c" },
          { cells: ["Khaksars", "Militant Muslim organisation, Allama Mashriqi"], pyqExampleId: "5f7757ff-a7d7-44cd-a85a-4586b0766a01" },
        ],
      },
      pyqExampleId: "292ba8a5-d630-46ab-abb2-95259d4b6e3c",
      selfCheckExample: {
        prompt: "Where and in which year was the Hindu Mahasabha formed?",
        steps: [
          "It was announced by the Maharaja of Kasimbazar.",
          "The meeting was at Haridwar in 1915.",
        ],
        answer: "Haridwar, 1915.",
      },
      practiceSet: [
        { prompt: "Who founded the Khaksars?", answer: "Allama Mashriqi" },
        { prompt: "Where did the Hindu Mahasabha's December 1938 session meet?", answer: "Nagpur" },
      ],
      traps: [
        {
          title: "The 1938 session was at Nagpur",
          body: "A statement placing the **1938** Hindu Mahasabha session at **Pune** is the false one. It met at **Nagpur**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmcm-historians",
      name: "Historians of the national movement",
      intuition:
        "Four schools wrote the history of the movement, each with one name MPSC remembers.",
      definition:
        "- **Imperialist school**: **Valentine Chirol**, who also called Tilak the **Father of Indian Unrest**.\n" +
        "- **Cambridge school**: **Anil Seal**, author of **The Emergence of Indian Nationalism**.\n" +
        "- **Nationalist school**: **R. C. Majumdar**.\n" +
        "- **Marxist school**: **R. P. Dutt**.\n" +
        "- Other books: **Amiya Kumar Bagchi**, **Private Investment in India**; **S. Gopal**, **British Policy in India**.",
      table: {
        columns: ["School", "Historian"],
        rows: [
          { cells: ["Imperialist", "Valentine Chirol"], pyqExampleId: "5fae6cd9-0e72-433a-8aad-7b81e5b2446c" },
          { cells: ["Cambridge", "Anil Seal"], pyqExampleId: "ae753833-72e4-4a51-a0b0-e57feab538ca" },
          { cells: ["Nationalist", "R. C. Majumdar"] },
          { cells: ["Marxist", "R. P. Dutt"] },
          { cells: ["Private Investment in India", "Amiya Kumar Bagchi"], pyqExampleId: "664b416d-1346-4d52-90a2-1e395c34c6e9" },
        ],
      },
      pyqExampleId: "5fae6cd9-0e72-433a-8aad-7b81e5b2446c",
      selfCheckExample: {
        prompt: "Who wrote The Emergence of Indian Nationalism, and to which school did he belong?",
        steps: [
          "The book is by Anil Seal.",
          "Seal is the leading name of the Cambridge school.",
        ],
        answer: "Anil Seal, the Cambridge school.",
      },
      practiceSet: [
        { prompt: "Which historian represents the Marxist school?", answer: "R. P. Dutt" },
        { prompt: "Who called Tilak the Father of Indian Unrest?", answer: "Valentine Chirol" },
        { prompt: "Who wrote British Policy in India?", answer: "S. Gopal" },
      ],
      traps: [
        {
          title: "Seal wrote Emergence, Gopal wrote British Policy",
          body: "The book pairs swap these two. **The Emergence of Indian Nationalism** is **Anil Seal's**; **British Policy in India** is **S. Gopal's**.",
        },
      ],
    },
  ],
};
