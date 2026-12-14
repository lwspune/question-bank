import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_SR_BENGAL_NOTE: SubtopicNote = {
  subtopicName: "Reform in Bengal and Aligarh",
  title: "Reform in Bengal and Aligarh",
  oneLineDefinition:
    "Derozio's Young Bengal, Ishwarchandra Vidyasagar, the Brahmo writers who took up the tea-garden coolies, and Sir Syed Ahmad Khan at Aligarh.",
  whyItMatters:
    "Five questions in the bank, and two of them name a person from clues. Learn each reformer with his institution and his cause, and each writer with his paper or book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscssrbe-bengal",
      name: "Young Bengal, Vidyasagar and the Brahmo writers",
      intuition:
        "Bengal met English education first, and its first generation of English educated men took reason, rationalism (बुद्धीप्रामाण्यवाद), as their watchword.",
      definition:
        "- **Henry Vivian Derozio**, a teacher at **Hindu College, Calcutta**, led the **Young Bengal** group. They judged every custom by **reason**.\n" +
        "- **Ishwarchandra Vidyasagar** was a great **Sanskrit** scholar who still took up western thought. He was in the **Tattvabodhini Sabha** (तत्वबोधिनी सभा), began western learning at the **Sanskrit College**, and used the **ancient scriptures** to argue for widow remarriage (विधवा पुनर्विवाह). The **Hindu Widows' Remarriage Act** followed in **1856**.\n" +
        "- Brahmo writers took up the **tea-garden coolies of Assam**: **Ramkumar Vidyaratna** wrote **Kuli Kahini**, **Dwarkanath Ganguly** wrote English articles in the **Bengalee**, **Krishna Kumar Mitra** edited the Bengali paper **Sanjivani**, and **Shivnath Shastri** was a **Brahmo missionary**.\n" +
        "- The **British Indian Association** of Calcutta was founded in **1851** and petitioned Parliament when the Charter came up for renewal in **1853**.",
      table: {
        columns: ["Person", "Known for"],
        rows: [
          { cells: ["Young Bengal (Derozio)", "Reason as the watchword"], pyqExampleId: "21544f10-512f-42a3-944a-530705d66c7f" },
          { cells: ["Ishwarchandra Vidyasagar", "Sanskrit College, Tattvabodhini Sabha, widow remarriage from the scriptures"], pyqExampleId: "f3c61ce7-fb8d-4d4c-bd24-dc6cecee28c5" },
          { cells: ["Ramkumar Vidyaratna", "Kuli Kahini"], pyqExampleId: "d1fda31a-ae21-4ee1-b387-34f7967c9d99" },
          { cells: ["Krishna Kumar Mitra", "Editor of Sanjivani"], pyqExampleId: "d1fda31a-ae21-4ee1-b387-34f7967c9d99" },
          { cells: ["Shivnath Shastri", "Brahmo missionary"], pyqExampleId: "d1fda31a-ae21-4ee1-b387-34f7967c9d99" },
          { cells: ["Dwarkanath Ganguly", "English articles in the Bengalee"], pyqExampleId: "d1fda31a-ae21-4ee1-b387-34f7967c9d99" },
        ],
      },
      pyqExampleId: "f3c61ce7-fb8d-4d4c-bd24-dc6cecee28c5",
      selfCheckExample: {
        prompt: "A Sanskrit scholar who took up western thought, joined the Tattvabodhini Sabha and argued for widow remarriage from the scriptures. Who?",
        steps: [
          "Keshavchandra Sen was a Brahmo leader, not a Sanskrit College scholar.",
          "The Sanskrit College, the Tattvabodhini Sabha and the scriptural case for widow remarriage all point to one man.",
        ],
        answer: "Ishwarchandra Vidyasagar.",
      },
      practiceSet: [
        { prompt: "What was the watchword of the first generation of English educated Bengalis?", answer: "Rationalism (reason)" },
        { prompt: "Who wrote Kuli Kahini?", answer: "Pandit Ramkumar Vidyaratna" },
        { prompt: "Which Bengali paper did Krishna Kumar Mitra edit?", answer: "Sanjivani" },
      ],
      traps: [
        {
          title: "Rationalism, not nationalism",
          body: "**Nationalism** and **westernization** are in the options. Young Bengal's watchword was **reason**: rationalism (बुद्धीप्रामाण्यवाद).",
        },
        {
          title: "Vidyasagar, not Ranade",
          body: "**Justice Ranade** also backed widow remarriage, but the **Sanskrit College** and the **Tattvabodhini Sabha** are Bengal clues. The answer is **Vidyasagar**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscssrbe-aligarh",
      name: "Sir Syed Ahmad Khan and Aligarh",
      intuition:
        "Sir Syed Ahmad Khan wanted Muslims to take up western learning, stayed loyal to the British, and kept away from the Congress.",
      definition:
        "- The British honoured him with the **Star of India**.\n" +
        "- In **1864** he set up a society to translate western books, which the paper calls the **Translation Society** (ट्रान्सलेशन सोसायटी); it is better known as the **Scientific Society**.\n" +
        "- In **1875** he founded the **Mohammedan Anglo-Oriental** school at **Aligarh**, which grew into the **Aligarh Muslim University** (1920).\n" +
        "- He **opposed** the Congress and its nationalism.",
      table: {
        columns: ["Clue", "Points to"],
        rows: [
          { cells: ["Translation Society, 1864", "Sir Syed Ahmad Khan"], pyqExampleId: "d9f01f4b-0022-4fd3-a63a-17216e48d3ca" },
          { cells: ["Mohammedan Anglo-Oriental school, Aligarh", "Sir Syed Ahmad Khan"], pyqExampleId: "d9f01f4b-0022-4fd3-a63a-17216e48d3ca" },
          { cells: ["Opposed the Congress", "Sir Syed Ahmad Khan"], pyqExampleId: "d9f01f4b-0022-4fd3-a63a-17216e48d3ca" },
        ],
      },
      pyqExampleId: "d9f01f4b-0022-4fd3-a63a-17216e48d3ca",
      selfCheckExample: {
        prompt: "Which institution at Aligarh did Sir Syed Ahmad Khan found, and what did it become?",
        steps: [
          "He opened the Mohammedan Anglo-Oriental school at Aligarh in 1875.",
          "It grew into a college and, in 1920, the Aligarh Muslim University.",
        ],
        answer: "The Mohammedan Anglo-Oriental school, later the Aligarh Muslim University.",
      },
      practiceSet: [
        { prompt: "In which year did Sir Syed Ahmad Khan set up his translation society?", answer: "1864" },
        { prompt: "Did Sir Syed Ahmad Khan support or oppose the Congress?", answer: "He opposed it" },
        { prompt: "Which university grew out of the Mohammedan Anglo-Oriental school?", answer: "The Aligarh Muslim University" },
      ],
      traps: [
        {
          title: "Tyabji was a Congress president",
          body: "**Badruddin Tyabji** presided over the **Congress** in **1887**. The man who **opposed** the Congress is **Sir Syed Ahmad Khan**.",
        },
        {
          title: "Iqbal and Jinnah came later",
          body: "**Muhammad Iqbal** and **M. A. Jinnah** belong to the twentieth century. The **1864** society and the **Aligarh** school are **Sir Syed's**.",
        },
      ],
    },
  ],
};
