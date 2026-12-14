import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MH_RURAL_NOTE: SubtopicNote = {
  subtopicName: "The Non-Brahmin Movement and Rural Maharashtra",
  title: "The Non-Brahmin Movement and Rural Maharashtra",
  oneLineDefinition:
    "The non-Brahmin party and its leaders and papers, the Gram Joshi bill, the khoti system of the Konkan, the Bhils of Khandesh in 1857, and the princely state of Kolhapur.",
  whyItMatters:
    "Seven questions in the bank. Three are about Kolhapur and its ruler Shahu Maharaj, and two about the non-Brahmin movement. Learn each leader with his paper or post, and each system with its region.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmhnb-nonbrahmin",
      name: "The non-Brahmin movement",
      intuition:
        "In the 1920s the non-Brahmin party (ब्राह्मणेतर पक्ष) carried Phule's challenge into the legislature and the press.",
      definition:
        "- In **1926** **Rao Bahadur C. K. Bole** moved a bill in the **Bombay Legislative Assembly**: the **Gram Joshi** could not claim his fee unless he was invited to perform the ritual.\n" +
        "- **Vitthal Ramji Shinde** presided over the **Valve Taluka Shetkari Parishad** at **Borgaon**.\n" +
        "- **Khasesaheb Pawar** presided over the fourth session of the **Bombay Provincial Non-Brahmin Party**.\n" +
        "- **Dinkarrao Javalkar** ran the weekly **Tej**; **Shripatrao Shinde** ran **Vijayi Maratha**.",
      table: {
        columns: ["Leader", "Work"],
        rows: [
          { cells: ["C. K. Bole", "Gram Joshi bill, 1926"], pyqExampleId: "d3344515-6010-4427-9f6a-93aeea96ef40" },
          { cells: ["Vitthal Ramji Shinde", "Valve Taluka Shetkari Parishad, Borgaon"], pyqExampleId: "c099d7bb-9552-45df-84e3-72e8781ad257" },
          { cells: ["Dinkarrao Javalkar", "Weekly Tej"], pyqExampleId: "c099d7bb-9552-45df-84e3-72e8781ad257" },
          { cells: ["Shripatrao Shinde", "Vijayi Maratha"], pyqExampleId: "c099d7bb-9552-45df-84e3-72e8781ad257" },
        ],
      },
      pyqExampleId: "c099d7bb-9552-45df-84e3-72e8781ad257",
      selfCheckExample: {
        prompt: "What did C. K. Bole's bill of 1926 say about the Gram Joshi?",
        steps: [
          "The village priest, the Gram Joshi, claimed a fee on rituals even when no one had called him.",
          "Bole's bill said he could claim no fee unless he had been invited to perform the ritual.",
        ],
        answer: "He could not claim his fee unless invited to perform the ritual.",
      },
      practiceSet: [
        { prompt: "Which paper did Shripatrao Shinde run?", answer: "Vijayi Maratha" },
        { prompt: "Who moved the Gram Joshi bill in 1926?", answer: "Rao Bahadur C. K. Bole" },
        { prompt: "Which weekly did Dinkarrao Javalkar run?", answer: "Tej" },
      ],
      traps: [
        {
          title: "Bole, not Jayakar",
          body: "**Barrister Jayakar** and **Bhaskarrao Jadhav** sat in the same legislature, but the **Gram Joshi** bill was **C. K. Bole's**.",
        },
        {
          title: "Tej is Javalkar's, Vijayi Maratha is Shripatrao Shinde's",
          body: "The two non-Brahmin papers are swapped in the options. **Tej**, **Dinkarrao Javalkar**; **Vijayi Maratha**, **Shripatrao Shinde**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmhnb-rural",
      name: "Khoti, the Bhils and Kolhapur",
      intuition:
        "Rural Maharashtra had its own systems and revolts: the khoti system (खोती पद्धत) of the Konkan, the Bhil rising of Khandesh, and Kolhapur's people's movement.",
      definition:
        "- The **khoti** system, in which **khots** collected revenue from the villages they held, was found in the **Konkan**.\n" +
        "- In **1857** the Bhils (भिल्ल) of the **Satpura** took heart from the rising in the north; **Bhagoji Naik** and **Kajising Naik** joined the revolt, and Kajising's men burnt government treasuries and post offices.\n" +
        "- **Dinkarrao Javalkar**, **Madhavrao Bagal** and **Dadasaheb Surve** were tied to **Kolhapur**; **Kashinath Rao Vaidya** was a leader of **Hyderabad State**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Khoti system", "Konkan"], pyqExampleId: "90457904-d7b4-46dd-92ce-21f60a87e124" },
          { cells: ["Bhagoji Naik, Kajising Naik", "Bhil rising, Khandesh, 1857"], pyqExampleId: "e17e9b7f-190c-4526-a397-3386ede4db83" },
          { cells: ["Kashinath Rao Vaidya", "Hyderabad, not Kolhapur"], pyqExampleId: "4bdb2f67-79d5-4d8d-bd8f-b6cb4ae9e4b0" },
        ],
      },
      pyqExampleId: "90457904-d7b4-46dd-92ce-21f60a87e124",
      selfCheckExample: {
        prompt: "Which two Bhil leaders of Khandesh joined the revolt of 1857?",
        steps: [
          "The Bhils of the Satpura hills rose when news of the northern rising reached them.",
          "Their leaders were Bhagoji Naik and Kajising Naik.",
        ],
        answer: "Bhagoji Naik and Kajising Naik.",
      },
      practiceSet: [
        { prompt: "In which region of Maharashtra was the khoti system found?", answer: "The Konkan" },
        { prompt: "Which of these was not linked with Kolhapur: Madhavrao Bagal or Kashinath Rao Vaidya?", answer: "Kashinath Rao Vaidya" },
        { prompt: "What did Kajising Naik's men burn in 1857?", answer: "Government treasuries and post offices" },
      ],
      traps: [
        {
          title: "Khoti is the Konkan",
          body: "Options offer **Marathwada**, **Khandesh** and **Vidarbha**. The **khoti** revenue system belongs to the **Konkan**.",
        },
        {
          title: "Vaidya is the odd one out",
          body: "**Javalkar**, **Bagal** and **Surve** all worked in **Kolhapur**. **Kashinath Rao Vaidya** belongs to the **Hyderabad State** movement.",
        },
      ],
    },
  ],
};
