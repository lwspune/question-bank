import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_SWARAJISTS_NOTE: SubtopicNote = {
  subtopicName: "Swarajists, Simon Commission and the Nehru Report",
  title: "Swarajists, Simon Commission and the Nehru Report",
  oneLineDefinition:
    "The Swaraj Party in the councils, the Simon Commission, the Nehru Report, the Lahore demand for complete independence, and the events of 1928 to 1933 in order.",
  whyItMatters:
    "Seven questions in the bank. Four name the Nehru Report, and two ask you to put events of 1928 to 1933 in order. Learn the years from the Simon Commission to the White Paper as one line.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmsr-swaraj",
      name: "The Swaraj Party",
      intuition:
        "After Non-Cooperation was called off, C. R. Das and Motilal Nehru formed the Swaraj Party (स्वराज पक्ष) in 1923 to fight elections and oppose the government from inside the councils.",
      definition:
        "- **Vithalbhai Patel** was elected **President of the Central Legislative Assembly**.\n" +
        "- **C. R. Das** was elected **Mayor of Calcutta**.\n" +
        "- **C. Rajagopalachari**, who opposed entering the councils, kept to **constructive work** such as the uplift of Harijans.\n" +
        "- **Madan Mohan Malaviya** and **Lala Lajpat Rai** **criticised the Swarajists**.",
      table: {
        columns: ["Leader", "Role"],
        rows: [
          { cells: ["Vithalbhai Patel", "President, Central Legislative Assembly"], pyqExampleId: "9d79b855-4a15-40cd-9bc1-e64bc8b214fb" },
          { cells: ["C. R. Das", "Mayor of Calcutta"], pyqExampleId: "9d79b855-4a15-40cd-9bc1-e64bc8b214fb" },
          { cells: ["C. Rajagopalachari", "Constructive work, uplift of Harijans"], pyqExampleId: "9d79b855-4a15-40cd-9bc1-e64bc8b214fb" },
          { cells: ["Malaviya and Lajpat Rai", "Criticised the Swarajists"], pyqExampleId: "9d79b855-4a15-40cd-9bc1-e64bc8b214fb" },
        ],
      },
      pyqExampleId: "9d79b855-4a15-40cd-9bc1-e64bc8b214fb",
      selfCheckExample: {
        prompt: "Who were the no-changers of the 1920s, and what did they do instead of entering the councils?",
        steps: [
          "The Swarajists wanted to enter the councils; leaders such as Rajagopalachari wanted no change in Gandhi's programme.",
          "These no-changers kept to constructive work: khadi, Hindu-Muslim unity and the uplift of Harijans.",
        ],
        answer: "Leaders like C. Rajagopalachari; they kept to constructive work.",
      },
      practiceSet: [
        { prompt: "Who was elected President of the Central Legislative Assembly in the Swarajist years?", answer: "Vithalbhai Patel" },
        { prompt: "Which two leaders formed the Swaraj Party in 1923?", answer: "C. R. Das and Motilal Nehru" },
        { prompt: "Which Swarajist leader was elected Mayor of Calcutta?", answer: "C. R. Das" },
      ],
      traps: [
        {
          title: "Vithalbhai, not Vallabhbhai",
          body: "The President of the **Central Legislative Assembly** was **Vithalbhai Patel**, the elder brother of **Vallabhbhai Patel**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmsr-nehru",
      name: "Simon Commission and the Nehru Report",
      intuition:
        "The all-British Simon Commission (सायमन कमिशन) of 1927 provoked Indians to draft a constitution of their own: the Nehru Report (नेहरू रिपोर्ट) of 1928.",
      definition:
        "- The **Nehru Report (1928)**, drafted by a committee under **Motilal Nehru**, set **Dominion Status** as India's goal.\n" +
        "- At **Calcutta, December 1928**, the Congress gave the government **one year** to accept it.\n" +
        "- In **March 1929** the Muslim League preferred **Jinnah's Fourteen Points** (चौदा कलमी कार्यक्रम) to the report.\n" +
        "- At **Lahore, December 1929**, the Congress demanded **complete independence** (संपूर्ण स्वातंत्र्य).\n" +
        "- Then: the **salt satyagraha** and **Dharasana**, **1930**; the **Poona Pact**, **1932**; the **White Paper**, **1933**.\n" +
        "- **Jawaharlal Nehru** headed national planning before and after independence and presided over the **Indian Science Congress**, but the **Nehru Report was Motilal's**.",
      table: {
        columns: ["Date", "Event"],
        rows: [
          { cells: ["1928", "Nehru Report: Dominion Status"], pyqExampleId: "00977095-8647-44da-b142-76a3b6fa5dde" },
          { cells: ["December 1928", "Congress gives a year to accept the report"], pyqExampleId: "813641fb-fbd1-4e22-9bc5-38daad78cf5b" },
          { cells: ["March 1929", "Jinnah's Fourteen Points"] },
          { cells: ["December 1929", "Complete independence demanded at Lahore"] },
          { cells: ["1932", "Poona Pact"], pyqExampleId: "f25acb14-7249-4506-ae79-a1c6d5711637" },
          { cells: ["1933", "White Paper"], pyqExampleId: "f25acb14-7249-4506-ae79-a1c6d5711637" },
        ],
      },
      pyqExampleId: "00977095-8647-44da-b142-76a3b6fa5dde",
      selfCheckExample: {
        prompt: "Which came first: the Poona Pact or the Dharasana satyagraha?",
        steps: [
          "The Dharasana satyagraha was part of the salt campaign of 1930.",
          "The Poona Pact between Gandhi and Ambedkar came in 1932.",
        ],
        answer: "The Dharasana satyagraha (1930).",
      },
      practiceSet: [
        { prompt: "What goal did the Nehru Report set for India?", answer: "Dominion Status" },
        { prompt: "At which session did the Congress demand complete independence?", answer: "Lahore, December 1929" },
        { prompt: "Whose committee drafted the Nehru Report: Motilal Nehru's or Jawaharlal Nehru's?", answer: "Motilal Nehru's" },
      ],
      traps: [
        {
          title: "The Nehru Report was Motilal's",
          body: "A statement that **Jawaharlal Nehru authored the Nehru Report** is false: the committee was **Motilal Nehru's**. The other statements about Jawaharlal (planning, Science Congress) are true.",
        },
        {
          title: "Dominion Status, not complete independence",
          body: "The **Nehru Report** asked for **Dominion Status**. **Complete independence** came a year later, at **Lahore (1929)**.",
        },
      ],
    },
  ],
};
