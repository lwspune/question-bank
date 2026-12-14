import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PI_POLITICS_NOTE: SubtopicNote = {
  subtopicName: "Foreign Policy and Politics",
  title: "Foreign Policy and Politics",
  oneLineDefinition:
    "Panchsheel and India's first dealings with the People's Republic of China, and a few facts of party politics: Vajpayee's terms and the CPI(M).",
  whyItMatters:
    "Six questions in the bank, two of them on Panchsheel. Learn the five Panchsheel principles word for word and the dates of each party split.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspipo-foreign",
      name: "Panchsheel and China",
      intuition:
        "Panchsheel (पंचशील), the five principles of peaceful relations, was first written into India's 1954 agreement with China.",
      definition:
        "- **Panchsheel** was agreed in **1954** by Prime Minister **Jawaharlal Nehru** and Premier **Zhou Enlai** of China.\n" +
        "- The five principles: **mutual respect for each other's territorial integrity and sovereignty**, **mutual non-aggression**, **mutual non-interference** in internal affairs, **equality and mutual benefit**, and **peaceful coexistence**.\n" +
        "- India recognised the **People's Republic of China** on **30 December 1949**; **Burma** had done so first.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Panchsheel, 1954", "Nehru and Zhou Enlai"], pyqExampleId: "c5389755-8976-41ba-9a7d-f0e65817ddf5" },
          { cells: ["Non-interference, peaceful coexistence", "Both are Panchsheel principles"], pyqExampleId: "86a3d6eb-8305-44d8-87a8-83245ae32228" },
          { cells: ["India recognised the People's Republic", "30 December 1949, after Burma"] },
        ],
      },
      pyqExampleId: "c5389755-8976-41ba-9a7d-f0e65817ddf5",
      selfCheckExample: {
        prompt: "Which two Prime Ministers agreed the Panchsheel principles?",
        steps: [
          "The agreement was made in 1954 between India and China.",
          "India's Prime Minister was Nehru, and China's Premier was Zhou Enlai, not Mao.",
        ],
        answer: "Jawaharlal Nehru and Zhou Enlai.",
      },
      practiceSet: [
        { prompt: "In which year was Panchsheel agreed?", answer: "1954" },
        { prompt: "Name any three of the five Panchsheel principles.", answer: "Any three of mutual respect for territorial integrity and sovereignty, non-aggression, non-interference, equality and mutual benefit, peaceful coexistence" },
        { prompt: "Which country recognised the People's Republic of China before India?", answer: "Burma" },
      ],
      traps: [
        {
          title: "Zhou Enlai, not Mao",
          body: "**Mao Zedong** led the Communist Party; China's **Premier** in 1954 was **Zhou Enlai**. **Sun Yat-sen** had died in 1925.",
        },
        {
          title: "All three are principles",
          body: "When every option is a real Panchsheel principle, the answer to which is not one is **none of the above**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspipo-politics",
      name: "Parties and Prime Ministers",
      intuition:
        "The politics questions want one exact number: a term, a count of elections or the year of a split.",
      definition:
        "- **Atal Bihari Vajpayee** was Prime Minister **three times** between **1996 and 2004** (1996, 1998 and 1999). He sat in the **Lok Sabha ten times** and the **Rajya Sabha twice**.\n" +
        "- The **Communist Party of India (Marxist)** was formed in **1964**, when the Communist Party of India split.\n" +
        "- **Dr. Ambedkar** resigned as Law Minister in **1951** when the **Hindu Code Bill** was held back.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Vajpayee as Prime Minister", "Three times, 1996 to 2004"], pyqExampleId: "2405ac89-fb2f-423a-b9b9-47562fa40bfd" },
          { cells: ["Vajpayee in Parliament", "Lok Sabha ten times, Rajya Sabha twice"], pyqExampleId: "2405ac89-fb2f-423a-b9b9-47562fa40bfd" },
          { cells: ["CPI(M) formed", "1964"], pyqExampleId: "502b2002-44e4-468f-85fd-d7de98d777d2" },
        ],
      },
      pyqExampleId: "2405ac89-fb2f-423a-b9b9-47562fa40bfd",
      selfCheckExample: {
        prompt: "How many times was Vajpayee a member of the Lok Sabha and of the Rajya Sabha?",
        steps: [
          "The paper offers eight and three.",
          "He was elected to the Lok Sabha ten times and sat in the Rajya Sabha twice.",
        ],
        answer: "Lok Sabha ten times, Rajya Sabha twice.",
      },
      practiceSet: [
        { prompt: "In which year was the CPI(M) formed?", answer: "1964" },
        { prompt: "In which three years did Vajpayee become Prime Minister?", answer: "1996, 1998 and 1999" },
        { prompt: "Over which bill did Dr. Ambedkar resign in 1951?", answer: "The Hindu Code Bill" },
      ],
      traps: [
        {
          title: "Eight and three is wrong",
          body: "The statement says **eight** Lok Sabha terms and **three** Rajya Sabha. The true count is **ten** and **two**, so only the Prime Minister statement stands.",
        },
        {
          title: "1964, not 1946 or 1956",
          body: "The options reshuffle the digits. The **CPI(M)** split away in **1964**.",
        },
      ],
    },
  ],
};
