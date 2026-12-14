import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AN_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Literature, Art, Coins and Trade",
  title: "Literature, Art, Coins and Trade",
  oneLineDefinition:
    "Sanskrit plays and their authors, scholars and their books, the Sangam poets, Gandhara art, Greek coins and what Pliny wrote of India's exports.",
  whyItMatters:
    "Eight questions in the bank. Two match authors with their books, and one asks which art influenced Gandhara. Learn each work with its author and each foreign writer with his book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsancu-books",
      name: "Authors and their works",
      intuition:
        "Most literature questions are a match: a book on one side, its author on the other. Learn the pairs as one table.",
      definition:
        "- **Harshacharita**, **Banabhatta**; **Malati Madhava**, **Bhavabhuti**; **Malavikagnimitra**, **Kalidasa**; **Mudrarakshasa**, **Vishakhadatta**.\n" +
        "- **Varahamihira**, **Panchasiddhantika**; **Vagbhata**, **Ashtanga Sangraha**; **Ishvara Krishna**, **Samkhya Karika**; **Prashastapada**, the **Vaisheshika** system.\n" +
        "- The earliest Sanskrit plays, palm-leaf fragments found at **Turfan** near the Gobi desert, are by **Ashvaghosha**.\n" +
        "- Poets of Sangam literature (संगम साहित्य): **Tolkappiyar**, **Thiruvalluvar**, **Ilango Adigal** and **Sittalai Sattanar**.",
      table: {
        columns: ["Work", "Author"],
        rows: [
          { cells: ["Malati Madhava", "Bhavabhuti"], pyqExampleId: "d87acb2e-b4f0-4016-8f47-ea38a894d054" },
          { cells: ["Mudrarakshasa", "Vishakhadatta"], pyqExampleId: "d87acb2e-b4f0-4016-8f47-ea38a894d054" },
          { cells: ["Panchasiddhantika", "Varahamihira"], pyqExampleId: "108e4c8a-cbd9-4278-bb5f-298f436b7e70" },
          { cells: ["Samkhya Karika", "Ishvara Krishna"], pyqExampleId: "108e4c8a-cbd9-4278-bb5f-298f436b7e70" },
          { cells: ["Plays found at Turfan", "Ashvaghosha"], pyqExampleId: "c99f919c-bda9-4ee6-aa41-6b15c07756fd" },
        ],
      },
      pyqExampleId: "d87acb2e-b4f0-4016-8f47-ea38a894d054",
      selfCheckExample: {
        prompt: "Which medical work did Vagbhata write?",
        steps: [
          "Vagbhata is one of the great names of Ayurveda, after Charaka and Sushruta.",
          "His compendium is the Ashtanga Sangraha.",
        ],
        answer: "The Ashtanga Sangraha.",
      },
      practiceSet: [
        { prompt: "Who wrote the Mudrarakshasa?", answer: "Vishakhadatta" },
        { prompt: "Whose plays survive as palm-leaf fragments found at Turfan?", answer: "Ashvaghosha's" },
        { prompt: "Name two poets of Sangam literature.", answer: "Any two of Tolkappiyar, Thiruvalluvar, Ilango Adigal, Sittalai Sattanar" },
      ],
      traps: [
        {
          title: "Turfan is Ashvaghosha, not Bhasa",
          body: "**Bhasa** and **Kalidasa** come to mind first for early drama, but the **fragments found at Turfan** are **Ashvaghosha's**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsancu-trade",
      name: "Art, coins and foreign accounts",
      intuition:
        "Contact with the Greek and Roman world shaped Indian art and coins, and Greek and Roman writers left records of India's trade.",
      definition:
        "- **Gandhara art** (गांधार कलाशैली) drew on **Greek (Unani)** and **Roman** art.\n" +
        "- Indians **imitated Greek coins**: Indian **punch-marked** coins were of uncertain weight and size, while Greek coins were of fixed weight and attractive.\n" +
        "- **Pliny** wrote the **Natural History** in the first century AD, with references to **exports from India**.\n" +
        "- **Herodotus** wrote in the fifth century BC, **Megasthenes** wrote the **Indica**, and the **Periplus** is an anonymous sailors' guide, not an author.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Gandhara art", "Greek (Unani) and Roman influence"], pyqExampleId: "7d17cfbb-a7cf-45fa-8ae5-0cb73aa26d75" },
          { cells: ["Natural History", "Pliny; India's exports"], pyqExampleId: "50a9c7f6-2674-4b3e-a077-2cacdc0e799a" },
          { cells: ["Indica", "Megasthenes"] },
        ],
      },
      pyqExampleId: "50a9c7f6-2674-4b3e-a077-2cacdc0e799a",
      selfCheckExample: {
        prompt: "Why did Indian rulers copy Greek coins?",
        steps: [
          "Indian punch-marked coins varied in weight and size.",
          "Greek coins had a fixed weight and fine designs, so they were trusted and attractive.",
        ],
        answer: "Greek coins were of fixed weight and attractive, unlike the uneven punch-marked coins.",
      },
      practiceSet: [
        { prompt: "Which two arts influenced Gandhara art?", answer: "Greek (Unani) and Roman" },
        { prompt: "Who wrote the Natural History, which mentions India's exports?", answer: "Pliny" },
        { prompt: "What were India's earliest coins called?", answer: "Punch-marked coins" },
      ],
      traps: [
        {
          title: "Gandhara is Greek and Roman, not Chinese",
          body: "Options add **Chinese** or **Persian** art. Gandhara's models were **Greek (Unani)** and **Roman**.",
        },
        {
          title: "The Periplus has no named author",
          body: "**Pliny** wrote the **Natural History**. The **Periplus of the Erythraean Sea** is an anonymous guide, so it cannot be the writer in the blank.",
        },
      ],
    },
  ],
};
