import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MH_BOMBAY_NOTE: SubtopicNote = {
  subtopicName: "Bombay, the Freedom Struggle and Samyukta Maharashtra",
  title: "Bombay, the Freedom Struggle and Samyukta Maharashtra",
  oneLineDefinition:
    "Jagannath Shankar Sheth, Bombay's salt satyagraha at Vile Parle, the Vidarbha question, and the new state of Maharashtra on 1 May 1960.",
  whyItMatters:
    "Nine questions in the bank. Two are about Jagannath (Nana) Shankar Sheth, and three about the making of the new state. Learn each person by his title and each event with its place and date.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmhbo-bombay",
      name: "Bombay's builders and the salt satyagraha",
      intuition:
        "Jagannath Shankar Sheth, called the architect of Mumbai (मुंबईचे शिल्पकार), built its institutions; a century later Bombay's suburbs opened the salt satyagraha.",
      definition:
        "- **Jagannath Shankar Sheth** (Nana Shankarshet) is called the **architect of Mumbai**; **Acharya Atre** called him the **uncrowned emperor of Mumbai**. He knew Marathi, English and Sanskrit, and **Elphinstone College** owes much to him.\n" +
        "- Gandhi began Civil Disobedience (सविनय कायदेभंग) on **6 April 1930**; on the **same day** it began in Maharashtra at **Vile Parle**, a suburb of Bombay.\n" +
        "- Under British rule Bombay's salt markets (मीठाच्या पेठा) were at **Bhendi Bazar** and **Wadala**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Jagannath Shankar Sheth", "Architect of Mumbai; uncrowned emperor of Mumbai"], pyqExampleId: "36e477de-88f4-4b25-aab2-b3f659b8e770" },
          { cells: ["Salt satyagraha in Bombay, 6 April 1930", "Vile Parle"], pyqExampleId: "73ace20a-b303-479c-8ff0-0a8fbf046aa8" },
          { cells: ["Salt markets", "Bhendi Bazar and Wadala"], pyqExampleId: "4b1baaf2-c359-42b8-bdc4-6c292bc70bbe" },
        ],
      },
      pyqExampleId: "73ace20a-b303-479c-8ff0-0a8fbf046aa8",
      selfCheckExample: {
        prompt: "Who called Jagannath Shankar Sheth the uncrowned emperor of Mumbai?",
        steps: [
          "The phrase comes from a Marathi writer and journalist of the Samyukta Maharashtra years.",
          "It was Acharya P. K. Atre.",
        ],
        answer: "Acharya Atre.",
      },
      practiceSet: [
        { prompt: "Where in Bombay did Civil Disobedience begin on 6 April 1930?", answer: "Vile Parle" },
        { prompt: "Who is called the architect of Mumbai?", answer: "Jagannath Shankar Sheth (Nana Shankarshet)" },
        { prompt: "Name the two salt markets of British Bombay.", answer: "Bhendi Bazar and Wadala" },
      ],
      traps: [
        {
          title: "Vile Parle opened it, Wadala came later",
          body: "**Wadala** was the scene of a later salt raid. On the **opening day, 6 April 1930**, Bombay began at **Vile Parle**.",
        },
        {
          title: "Sheth, not Dadabhai Naoroji",
          body: "**Dadabhai Naoroji** is the Grand Old Man of India. The **architect of Mumbai** and its **uncrowned emperor** is **Jagannath Shankar Sheth**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmhbo-samyukta",
      name: "Vidarbha and the new state",
      intuition:
        "The new state of Maharashtra with Mumbai (मुंबईसह नवमहाराष्ट्र) came on 1 May 1960, after a debate over whether Vidarbha should join it.",
      definition:
        "- **Bapuji Aney** was firmly for **Mahavidarbha** (महाविदर्भ) as a **separate state**, and did not agree with **Dhananjayrao Gadgil's** idea of a **sub-province** for it.\n" +
        "- On **1 May 1960** the new state had **26 districts** and **229 talukas**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Bapuji Aney", "A separate Mahavidarbha state"], pyqExampleId: "4f64502e-c32d-4bfc-97bb-f39d25e6d7e9" },
          { cells: ["Maharashtra, 1 May 1960", "26 districts, 229 talukas"], pyqExampleId: "b5b6c890-7edd-4769-aa0d-c5598d60c9a6" },
        ],
      },
      pyqExampleId: "4f64502e-c32d-4bfc-97bb-f39d25e6d7e9",
      selfCheckExample: {
        prompt: "How many districts did Maharashtra have when it was formed on 1 May 1960?",
        steps: [
          "The new state joined western Maharashtra, Marathwada, Vidarbha and Mumbai.",
          "Together they made 26 districts and 229 talukas.",
        ],
        answer: "26 districts.",
      },
      practiceSet: [
        { prompt: "How many talukas did Maharashtra have on 1 May 1960?", answer: "229" },
        { prompt: "Which leader wanted Mahavidarbha as a separate state?", answer: "Bapuji Aney" },
        { prompt: "Whose idea was a sub-province for Mahavidarbha?", answer: "Dhananjayrao Gadgil's" },
      ],
      traps: [
        {
          title: "26 districts and 229 talukas",
          body: "The options pair **26** or **28** districts with **229** or **239** talukas. The new state had **26 districts** and **229 talukas**.",
        },
        {
          title: "Aney wanted a state, not a sub-province",
          body: "The **sub-province** idea was **Dhananjayrao Gadgil's**. **Bapuji Aney** rejected it and wanted **Mahavidarbha** as a **separate state**.",
        },
      ],
    },
  ],
};
