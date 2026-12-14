import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PI_EDUCATION_NOTE: SubtopicNote = {
  subtopicName: "Education Commissions and Policy",
  title: "Education Commissions and Policy",
  oneLineDefinition:
    "The education commissions after 1947, from Radhakrishnan to Kothari, the committee on women's education, and the National Education Policy of 1968.",
  whyItMatters:
    "Four questions in the bank. Two pair a commission with its year or its advice. Learn each commission with its year, its chairman and its one recommendation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspied-commissions",
      name: "The education commissions",
      intuition:
        "Each commission after 1947 took one level of education, from the university down to the school.",
      definition:
        "- **University Education Commission**, **1948-49**, chaired by **Dr. S. Radhakrishnan**. It said a **university degree** need not be needed for the **administrative services**.\n" +
        "- **Secondary Education Commission**, **1952**, chaired by **A. L. Mudaliar**.\n" +
        "- The **NCERT** was set up in **1961**.\n" +
        "- **Education Commission**, **1964-66**, chaired by **Dr. D. S. Kothari**.\n" +
        "- The **National Committee on Women's Education** (स्त्रीशिक्षण) of the late 1950s was chaired by **Durgabai Deshmukh**.\n" +
        "- The **Hunter Commission** is much older, **1882**.",
      table: {
        columns: ["Commission or body", "Year"],
        rows: [
          { cells: ["Radhakrishnan Commission", "1949"], pyqExampleId: "aa9c7692-1fa3-45a4-9fca-a9dbbb8de143" },
          { cells: ["Mudaliar Commission", "1952"], pyqExampleId: "aa9c7692-1fa3-45a4-9fca-a9dbbb8de143" },
          { cells: ["NCERT set up", "1961"], pyqExampleId: "aa9c7692-1fa3-45a4-9fca-a9dbbb8de143" },
          { cells: ["Kothari Commission", "1964"], pyqExampleId: "aa9c7692-1fa3-45a4-9fca-a9dbbb8de143" },
          { cells: ["Women's education committee", "Durgabai Deshmukh, chair"], pyqExampleId: "2e18e86f-24bc-4b4f-9811-099fc7c8a251" },
        ],
      },
      pyqExampleId: "96418ae6-5dde-4612-8c44-9b6657685336",
      selfCheckExample: {
        prompt: "Which commission said a university degree need not be needed for the administrative services?",
        steps: [
          "The advice is about universities, so look for the university commission.",
          "That is the University Education Commission of 1948-49 under Dr. S. Radhakrishnan.",
        ],
        answer: "The Radhakrishnan Commission.",
      },
      practiceSet: [
        { prompt: "In which year was the NCERT set up?", answer: "1961" },
        { prompt: "Who chaired the Secondary Education Commission of 1952?", answer: "A. L. Mudaliar" },
        { prompt: "Who chaired the national committee on women's education?", answer: "Durgabai Deshmukh" },
      ],
      traps: [
        {
          title: "Radhakrishnan for universities, Kothari for the whole system",
          body: "**Kothari** reported in **1964-66** on education as a whole. The **university** commission, with the advice on degrees, is **Radhakrishnan's**.",
        },
        {
          title: "Deshmukh, not Bhagwat",
          body: "**Durgabai Bhagwat** was a writer. The committee on **women's education** was chaired by **Durgabai Deshmukh**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspied-policy",
      name: "The National Education Policy of 1968",
      intuition:
        "The first National Education Policy (राष्ट्रीय शैक्षणिक धोरण) of 1968 turned the Kothari Commission's report into policy.",
      definition:
        "- **Free and compulsory education** for children up to **14 years**.\n" +
        "- A **higher status** and **better pay** for teachers.\n" +
        "- The **three-language formula**.\n" +
        "- The Kothari Commission asked for **6%** of national income to go to education, not 10%.",
      table: {
        columns: ["Point", "In the 1968 policy?"],
        rows: [
          { cells: ["Free and compulsory education to 14", "Yes"], pyqExampleId: "6f750dce-3b2f-4ea6-8ca5-096591ac5d25" },
          { cells: ["Higher status and pay for teachers", "Yes"], pyqExampleId: "6f750dce-3b2f-4ea6-8ca5-096591ac5d25" },
          { cells: ["10% of national income on education", "No: the figure was 6%"], pyqExampleId: "6f750dce-3b2f-4ea6-8ca5-096591ac5d25" },
        ],
      },
      pyqExampleId: "6f750dce-3b2f-4ea6-8ca5-096591ac5d25",
      selfCheckExample: {
        prompt: "What share of national income did the Kothari Commission want spent on education?",
        steps: [
          "The 1968 policy rested on the Kothari Commission's report.",
          "Its figure for spending on education was 6% of national income.",
        ],
        answer: "6%.",
      },
      practiceSet: [
        { prompt: "Up to what age did the 1968 policy want free and compulsory education?", answer: "14 years" },
        { prompt: "On which commission's report was the 1968 policy based?", answer: "The Kothari Commission" },
        { prompt: "Name the language rule in the 1968 policy.", answer: "The three-language formula" },
      ],
      traps: [
        {
          title: "6%, not 10%",
          body: "A statement offers **10%** of national income. The Kothari figure was **6%**, so that statement is wrong.",
        },
        {
          title: "1968, not 1986",
          body: "The policy built on **Kothari** is the **1968** one. The **1986** policy came eighteen years later.",
        },
      ],
    },
  ],
};
