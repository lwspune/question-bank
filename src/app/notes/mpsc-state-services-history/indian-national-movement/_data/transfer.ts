import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_TRANSFER_NOTE: SubtopicNote = {
  subtopicName: "Cripps, Pakistan and the Transfer of Power",
  title: "Cripps, Pakistan and the Transfer of Power",
  oneLineDefinition:
    "Jinnah and the Pakistan idea, the August Offer, the Cripps Mission, the Rajaji formula and Simla, the Cabinet Mission and the Indian Independence Act.",
  whyItMatters:
    "Eight questions in the bank. Three name the Cripps proposal or Cripps himself, and one asks you to order four events from 1940 to 1945. Learn the offers in order: August 1940, Cripps 1942, Rajaji 1944, Simla 1945, the Cabinet Mission 1946.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmtr-league",
      name: "Jinnah, the League and the Pakistan idea",
      intuition:
        "Jinnah began as the Congressman Sarojini Naidu called the ambassador of Hindu-Muslim unity. By 1940 the League had passed the Pakistan Resolution (पाकिस्तानचा ठराव).",
      definition:
        "- **Sarojini Naidu** called **Jinnah** the **ambassador of Hindu-Muslim unity**.\n" +
        "- The name **Pakistan** was coined in **1933** by **Choudhary Rahmat Ali**, a Cambridge student, in his pamphlet **Now or Never**. **Iqbal** spoke of a Muslim state in 1930 but did not use the name.\n" +
        "- **1940**: the Pakistan Resolution at **Lahore**. **1942**: the Congress rejects Rajaji's proposal. **1944**: the **Rajaji formula** (राजाजींचे सूत्र). **1945**: the **Simla Conference** (सिमला परिषद).",
      table: {
        columns: ["Fact", "Who or when"],
        rows: [
          { cells: ["Ambassador of Hindu-Muslim unity", "Sarojini Naidu, of Jinnah"], pyqExampleId: "82661121-3c22-4e8b-9e9c-9507a6ed91cd" },
          { cells: ["Coined the word Pakistan", "Rahmat Ali, 1933"], pyqExampleId: "41cb605e-4183-4af3-a08b-a7e807309d5f" },
          { cells: ["Pakistan Resolution", "March 1940"], pyqExampleId: "265112b8-841e-4125-9d90-44f8eafa2f5e" },
          { cells: ["Rajaji formula", "1944"], pyqExampleId: "265112b8-841e-4125-9d90-44f8eafa2f5e" },
          { cells: ["Simla Conference", "1945"] },
        ],
      },
      pyqExampleId: "41cb605e-4183-4af3-a08b-a7e807309d5f",
      selfCheckExample: {
        prompt: "Put in order: the Simla Conference, the Pakistan Resolution, the Rajaji formula.",
        steps: [
          "The Pakistan Resolution was passed at Lahore in 1940.",
          "The Rajaji formula came in 1944, and the Simla Conference in 1945.",
        ],
        answer: "Pakistan Resolution, Rajaji formula, Simla Conference.",
      },
      practiceSet: [
        { prompt: "Who called Jinnah the ambassador of Hindu-Muslim unity?", answer: "Sarojini Naidu" },
        { prompt: "In which year was the Simla Conference held?", answer: "1945" },
        { prompt: "In which pamphlet did Rahmat Ali first use the word Pakistan?", answer: "Now or Never (1933)" },
      ],
      traps: [
        {
          title: "Iqbal did not coin Pakistan",
          body: "**Iqbal** proposed a Muslim state in **1930**, and **Jinnah** led the demand, but the word **Pakistan** was **Rahmat Ali's** (printed as Rehmat Khan in one option).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmtr-cripps",
      name: "The August Offer and the Cripps Mission",
      intuition:
        "To win India's help in the war, Britain made the August Offer (ऑगस्ट प्रस्ताव) of 1940 and the Cripps proposal (क्रिप्स प्रस्ताव) of 1942. The Congress turned both down.",
      definition:
        "- The **August Offer** was made by the Viceroy **Linlithgow** on **8 August 1940**. It made **Dominion Status** the goal, promised that Indians would frame their own constitution **after the war**, and promised **more Indians in the Viceroy's Executive Council**.\n" +
        "- **Sir Stafford Cripps** came in **March 1942**. The **Congress Working Committee** rejected his proposal on **11 April 1942**, and the **Muslim League** rejected it too.\n" +
        "- **Jawaharlal Nehru**, Cripps' friend, said it was sad beyond measure that Cripps had let himself become the **devil's advocate**.",
      table: {
        columns: ["Event", "Fact"],
        rows: [
          { cells: ["August Offer, 8 August 1940", "Linlithgow: Dominion Status, more Indians on the Council"], pyqExampleId: "f2473ba8-7e93-4ac0-8715-5fb112967d71" },
          { cells: ["Cripps proposal rejected", "Congress Working Committee, 11 April 1942"], pyqExampleId: "18d933f3-1b9a-40d1-8a6b-1b4000dd7145" },
          { cells: ["Cripps as the devil's advocate", "Jawaharlal Nehru"] },
        ],
      },
      pyqExampleId: "f2473ba8-7e93-4ac0-8715-5fb112967d71",
      selfCheckExample: {
        prompt: "Which party accepted the Cripps proposal of 1942: the Congress or the Muslim League?",
        steps: [
          "The Congress Working Committee rejected it on 11 April 1942.",
          "The Muslim League rejected it too, because it did not concede Pakistan outright.",
        ],
        answer: "Neither; both rejected it.",
      },
      practiceSet: [
        { prompt: "Which Viceroy made the August Offer of 1940?", answer: "Lord Linlithgow" },
        { prompt: "On what date did the Congress Working Committee reject the Cripps proposal?", answer: "11 April 1942" },
        { prompt: "Which leader said Cripps had become the devil's advocate?", answer: "Jawaharlal Nehru" },
      ],
      traps: [
        {
          title: "The League did not accept Cripps either",
          body: "A statement that the **Muslim League accepted the Cripps proposal** is false. **Both** the Congress and the League rejected it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmtr-transfer",
      name: "The Cabinet Mission and the Independence Act",
      intuition:
        "The Cabinet Mission (कॅबिनेट मिशन) of 1946 set up one Constituent Assembly (संविधान सभा), and the Indian Independence Act of July 1947 ended British rule.",
      definition:
        "- The **Cabinet Mission (1946)** **rejected** the demand for **two Constituent Assemblies** and proposed one.\n" +
        "- The **Constituent Assembly** was formed in **1946** under its plan and first met on **9 December 1946**.\n" +
        "- The British Parliament sanctioned the **Indian Independence Act** on **18 July 1947**; India and Pakistan became free on **15 August 1947**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Two Constituent Assemblies", "Rejected by the Cabinet Mission"], pyqExampleId: "17f6488e-e83f-4b2c-afcc-97fd5c3464c4" },
          { cells: ["Indian Independence Act", "Sanctioned 18 July 1947"], pyqExampleId: "e713d340-fa7c-475d-925e-139ac504f739" },
        ],
      },
      pyqExampleId: "17f6488e-e83f-4b2c-afcc-97fd5c3464c4",
      selfCheckExample: {
        prompt: "When did the Indian Independence Act receive sanction, and when did it take effect?",
        steps: [
          "The British Parliament sanctioned the Act on 18 July 1947.",
          "It set 15 August 1947 as the day India and Pakistan became free.",
        ],
        answer: "Sanctioned on 18 July 1947; in effect from 15 August 1947.",
      },
      practiceSet: [
        { prompt: "Did the Cabinet Mission accept the demand for two Constituent Assemblies?", answer: "No: it rejected it" },
        { prompt: "On what date did the Constituent Assembly first meet?", answer: "9 December 1946" },
        { prompt: "Which Act did the British Parliament sanction on 18 July 1947?", answer: "The Indian Independence Act" },
      ],
      traps: [
        {
          title: "There was no Indian Partition Act",
          body: "The Act of **18 July 1947** was the **Indian Independence Act**. A **Partition Act**, a **Draft Constitution Act** or a **Constitutional Amendment Act** are invented names.",
        },
      ],
    },
  ],
};
