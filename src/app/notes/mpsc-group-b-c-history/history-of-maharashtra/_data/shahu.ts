import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_SHAHU_NOTE: SubtopicNote = {
  subtopicName: "Shahu Maharaj and the Non-Brahmin Movement",
  title: "Shahu Maharaj and the Non-Brahmin Movement",
  oneLineDefinition:
    "Rajarshi Shahu Maharaj's reforms in Kolhapur, Baroda's compulsory education, the Satyashodhak Samaj after Phule, its jalsas, and the papers and leaders of the non-Brahmin movement.",
  whyItMatters:
    "Ten questions in the bank, and six of them name Shahu Maharaj in the question. Learn his reforms as a list, then the people he appointed and the papers he paid for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhsh-reforms",
      name: "Shahu Maharaj's reforms",
      intuition:
        "Shahu Maharaj (ruled Kolhapur 1894 to 1922) used the powers of a ruler to do what reformers could only ask for: free schooling, hostels open to all castes and laws for the weakest.",
      definition:
        "- He made **primary education compulsory and free** in Kolhapur.\n" +
        "- Kolhapur was the **first state in India** to open **hostels for students of all castes and religions**.\n" +
        "- He **legalised widow remarriage** (1917), **patronised arts and artists**, and set up the **Shahupuri** market for traders.\n" +
        "- By an order of **27 July 1918** he ended the daily roll call (हजेरी) imposed on the **Mahar, Mang, Ramoshi and Berad** communities.\n" +
        "- In the neighbouring state of **Baroda**, **Sayajirao Gaikwad III** made primary education compulsory in **1893**: the **first princely state** to do so.",
      table: {
        columns: ["Reform", "Detail"],
        rows: [
          { cells: ["Free and compulsory primary education", "Kolhapur"], pyqExampleId: "1b2d090c-1034-4838-88bd-8828f766886a" },
          { cells: ["Hostels for all castes", "First in India, Kolhapur"], pyqExampleId: "d5904d88-7e4c-4a54-8c82-c9466ad3a54b" },
          { cells: ["Roll call ended, 27 July 1918", "Mahar, Mang, Ramoshi, Berad"], pyqExampleId: "d6c2e27a-d134-4f5f-8421-229bfb87e1b1" },
          { cells: ["First state with compulsory primary education", "Baroda, 1893"], pyqExampleId: "5ffb7cc1-b52a-4657-a8ad-f016e9b18fe5" },
        ],
      },
      pyqExampleId: "1b2d090c-1034-4838-88bd-8828f766886a",
      selfCheckExample: {
        prompt: "Which princely state was the first to make primary education compulsory, and under which ruler?",
        steps: [
          "Baroda made primary education compulsory in 1893.",
          "Its ruler was Sayajirao Gaikwad III.",
        ],
        answer: "Baroda, under Sayajirao Gaikwad III.",
      },
      practiceSet: [
        { prompt: "In which state were hostels for students of all castes first opened?", answer: "Kolhapur" },
        { prompt: "Which market did Shahu Maharaj set up for traders in Kolhapur?", answer: "Shahupuri" },
        { prompt: "Which four communities were freed from the daily roll call in 1918?", answer: "Mahar, Mang, Ramoshi and Berad" },
      ],
      traps: [
        {
          title: "Baroda alone, not Kolhapur and Baroda",
          body: "Kolhapur also made schooling compulsory, but the **first** princely state to do it was **Baroda**. The pair options are wrong.",
        },
        {
          title: "The roll-call order named four communities",
          body: "The 1918 order freed the **Mahar, Mang, Ramoshi and Berad**. Lists naming Pardhi, Kolhati or Garudi are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhsh-satyashodhak",
      name: "The Satyashodhak Samaj and the non-Brahmin movement",
      intuition:
        "After Phule's death Shahu Maharaj revived his Satyashodhak Samaj (सत्यशोधक समाज), gave the non-Brahmins their own religious head and paid for their newspapers.",
      definition:
        "- In **1911** Shahu Maharaj opened a **Kolhapur branch of the Satyashodhak Samaj** and made **Bhaskarrao Jadhav** its president.\n" +
        "- After the **Vedokta dispute** he set up the seat of **Kshatra Jagadguru** and appointed **Sadashivrao Benadikar** to it.\n" +
        "- He helped fund the non-Brahmin papers **Vijayi Maratha**, **Tarun Maratha**, **Kaivari** and **Tej**.\n" +
        "- **Satyashodhak jalsas** (सत्यशोधक जलसा), touring song troupes, carried the message; **Bhaurao Patole**, **Ramchandra Ghatge** and **Jotirao Falke** were jalsa artists.\n" +
        "- The **Deccan Rayat Samaj** was started on the initiative of **Annasaheb Latthe**, **Walchand Kothari** and **Mukundrao Patil**.",
      table: {
        columns: ["Person or body", "Link"],
        rows: [
          { cells: ["Bhaskarrao Jadhav", "President, Kolhapur Satyashodhak Samaj, 1911"], pyqExampleId: "79267c9e-1eb2-4b0f-8398-f7032ab5d997" },
          { cells: ["Sadashivrao Benadikar", "Kshatra Jagadguru"], pyqExampleId: "d87e8264-d956-484e-9351-8d38b77bba03" },
          { cells: ["Vijayi Maratha, Tarun Maratha, Kaivari, Tej", "Papers Shahu helped fund"], pyqExampleId: "b487b03f-397d-4718-a1ee-6e74d5f307d6" },
          { cells: ["Patole, Ghatge, Falke", "Satyashodhak jalsa artists"], pyqExampleId: "785481e7-1cef-4960-a7ba-9ac29f267a68" },
          { cells: ["Latthe, Walchand Kothari, Mukundrao Patil", "Deccan Rayat Samaj"], pyqExampleId: "56db5519-7aad-43c1-b4c9-8566d62b8ac5" },
        ],
      },
      pyqExampleId: "d87e8264-d956-484e-9351-8d38b77bba03",
      selfCheckExample: {
        prompt: "Whom did Shahu Maharaj make president of the Kolhapur Satyashodhak Samaj in 1911?",
        steps: [
          "Shahu Maharaj opened a Kolhapur branch of the Satyashodhak Samaj in 1911.",
          "He appointed Bhaskarrao Jadhav as its president.",
        ],
        answer: "Bhaskarrao Jadhav.",
      },
      practiceSet: [
        { prompt: "Whom did Shahu Maharaj appoint as Kshatra Jagadguru?", answer: "Sadashivrao Benadikar" },
        { prompt: "Name one non-Brahmin paper that Shahu Maharaj helped fund.", answer: "Any one of: Vijayi Maratha, Tarun Maratha, Kaivari, Tej" },
        { prompt: "Who founded the Satyashodhak Samaj in 1873?", answer: "Jotirao Phule" },
      ],
      traps: [
        {
          title: "Honaji Bala was no jalsa artist",
          body: "**Honaji Bala** was a **lavani poet of the Peshwa period**, dead long before 1873, so he cannot belong to the Satyashodhak jalsa.",
        },
        {
          title: "Shahu funded all four papers",
          body: "Vijayi Maratha, Tarun Maratha, Kaivari and Tej: **all four**. An option keeping only one or two is short.",
        },
      ],
    },
  ],
};
