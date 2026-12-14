import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_CONGRESS_NOTE: SubtopicNote = {
  subtopicName: "Founding and Early Sessions of the Congress",
  title: "Founding and Early Sessions of the Congress",
  oneLineDefinition:
    "How the Indian National Congress began in Bombay in 1885, the places and presidents of its early sessions, its British friends in London, and its early moderate leaders.",
  whyItMatters:
    "Fifteen questions in the bank, and five of them ask about the first five sessions: where each met and who presided. One table of sessions answers all five, so learn it row by row.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmco-founding",
      name: "The founding of the Congress",
      intuition:
        "The Congress (भारतीय राष्ट्रीय काँग्रेस) met first in Bombay on 28 December 1885, brought together by a retired British official, A. O. Hume, and a circle of Indian leaders.",
      definition:
        "- The **first session** met in **Bombay** on **28 December 1885** under **W. C. Bonnerjee**, the first president.\n" +
        "- Bonnerjee named its aims as building **national feeling** and a **sense of unity** among Indians.\n" +
        "- British sympathisers present included **A. O. Hume**, **Henry Cotton** and **William Wedderburn**.\n" +
        "- On **27 July 1889** a **British Committee** of the Congress was set up in **London**, with **Hume**, **William Digby**, **Dadabhai Naoroji**, **W. C. Bonnerjee**, **Wedderburn** and **W. S. Caine**.\n" +
        "- At the **1889** session two women from Maharashtra attended as delegates: **Pandita Ramabai** and **Kashibai Kanitkar**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["First session", "Bombay, 28 December 1885, W. C. Bonnerjee"], pyqExampleId: "598046b5-ab41-4018-833e-46f44345a1d4" },
          { cells: ["British friends at the first session", "Hume, Henry Cotton, Wedderburn"], pyqExampleId: "8414fd28-7798-4e10-bb87-809ce27623b4" },
          { cells: ["British Committee, London, 1889", "Hume, Digby, Dadabhai, Bonnerjee, Wedderburn, Caine"], pyqExampleId: "f62a7c66-c6c9-403c-82db-dd9ed20a8ae2" },
          { cells: ["Women delegates, 1889", "Pandita Ramabai, Kashibai Kanitkar"], pyqExampleId: "ddb760fa-fb4e-4392-9dd9-ddca39688eec" },
        ],
      },
      pyqExampleId: "598046b5-ab41-4018-833e-46f44345a1d4",
      selfCheckExample: {
        prompt: "Which two women from Maharashtra attended the 1889 Congress session as delegates?",
        steps: [
          "The 1889 session met in Bombay.",
          "Pandita Ramabai and Kashibai Kanitkar attended it as delegates.",
        ],
        answer: "Pandita Ramabai and Kashibai Kanitkar.",
      },
      practiceSet: [
        { prompt: "On which date did the first session of the Congress meet?", answer: "28 December 1885" },
        { prompt: "In which city was the British Committee of the Congress set up in 1889?", answer: "London" },
        { prompt: "Which two aims did W. C. Bonnerjee name for the Congress?", answer: "National feeling and a sense of unity" },
      ],
      traps: [
        {
          title: "Philip Spratt belongs to the 1920s",
          body: "**Philip Spratt** came to India as a communist organiser in the **1920s**, so he cannot be on the **1889** British Committee. **Hume, Digby, Wedderburn and Caine** were.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmco-sessions",
      name: "The early sessions and their presidents",
      intuition:
        "MPSC matches session to place to president. The first five are the core: Bombay, Calcutta, Madras, Allahabad, Bombay.",
      definition:
        "- Four sessions met in **Bombay**: the **1st (1885)**, **5th (1889)**, **20th (1904)** and **31st (1915)**.\n" +
        "- For the **Allahabad** session of **1888** British officials tried to deny the Congress any venue.\n" +
        "- **Badruddin Tyabji** (Madras, 1887) was the **first Muslim president**.",
      table: {
        columns: ["Session", "Year and place", "President"],
        rows: [
          { cells: ["1st", "1885, Bombay", "W. C. Bonnerjee"], pyqExampleId: "224cad90-9d74-49db-adca-d19868bc7528" },
          { cells: ["2nd", "1886, Calcutta", "Dadabhai Naoroji"] },
          { cells: ["3rd", "1887, Madras", "Badruddin Tyabji"], pyqExampleId: "bc7dbb5e-3a81-40c7-a46f-0b487ed6ec96" },
          { cells: ["4th", "1888, Allahabad", "George Yule"], pyqExampleId: "129fd05c-96c1-4920-b7b0-94d791d504e3" },
          { cells: ["5th", "1889, Bombay", "William Wedderburn"], pyqExampleId: "17caa72a-bc3b-4994-86dc-2ee930725a3e" },
          { cells: ["7th", "1891, Nagpur", "P. Anandacharlu"], pyqExampleId: "f408ee96-f011-4933-80e7-c3c735067f61" },
          { cells: ["11th", "1895, Pune", "Surendranath Banerjea"] },
          { cells: ["13th", "1897, Amravati", "C. Sankaran Nair"] },
        ],
      },
      pyqExampleId: "17caa72a-bc3b-4994-86dc-2ee930725a3e",
      selfCheckExample: {
        prompt: "Where was the fourth session of the Congress held, and who presided?",
        steps: [
          "The fourth session met in 1888 at Allahabad.",
          "Its president was George Yule.",
        ],
        answer: "Allahabad, under George Yule.",
      },
      practiceSet: [
        { prompt: "Who presided over the 1887 Madras session?", answer: "Badruddin Tyabji" },
        { prompt: "Which four sessions of the Congress met in Bombay?", answer: "1885, 1889, 1904 and 1915" },
        { prompt: "Who presided over the 1895 session at Pune?", answer: "Surendranath Banerjea" },
        { prompt: "For which session did British officials try to deny a venue?", answer: "Allahabad, 1888" },
      ],
      traps: [
        {
          title: "Dadabhai is 1886, Tyabji 1887, Yule 1888",
          body: "The three presidents after Bonnerjee come in this order: **Dadabhai (Calcutta)**, **Tyabji (Madras)**, **Yule (Allahabad)**. The matches shuffle them.",
        },
        {
          title: "Wedderburn presided in 1889",
          body: "**Wedderburn** was the president of the **1889 Bombay** session. **Hume** founded the Congress but never presided.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmco-moderates",
      name: "The early leaders",
      intuition:
        "The early Congress was led by moderates (मवाळ) from every province. MPSC asks who was a moderate, where a president came from, and what Gokhale did before he led.",
      definition:
        "- **Dinshaw Wacha** was a **moderate** leader of the Congress.\n" +
        "- Presidents by province: **Rahimtulla Sayani**, **Bombay**; **Mazharul Haque**, **Bihar**; **A. Rasul**, **Bengal**; **Nawab Syed Muhammad Bahadur**, **Madras**.\n" +
        "- **G. K. Gokhale** was **secretary of the Sarvajanik Sabha (1887)**, edited its **quarterly**, and was elected **secretary of the Congress (1895)**.",
      table: {
        columns: ["Leader", "Detail"],
        rows: [
          { cells: ["Rahimtulla Sayani", "Bombay"], pyqExampleId: "7b907381-f6ed-4faa-ada7-a0faba153e2a" },
          { cells: ["Mazharul Haque", "Bihar"] },
          { cells: ["Dinshaw Wacha", "Moderate leader"], pyqExampleId: "a952fcb5-864a-4e85-a3c9-2022eea4db87" },
          { cells: ["G. K. Gokhale", "Sarvajanik Sabha secretary 1887; Congress secretary 1895"], pyqExampleId: "7fe590c6-5620-45ce-9f03-c0d9876d131e" },
        ],
      },
      pyqExampleId: "a952fcb5-864a-4e85-a3c9-2022eea4db87",
      selfCheckExample: {
        prompt: "In which year was Gokhale elected secretary of the Congress?",
        steps: [
          "Gokhale first served the Poona Sarvajanik Sabha as secretary in 1887.",
          "He was elected secretary of the Congress in 1895.",
        ],
        answer: "1895.",
      },
      practiceSet: [
        { prompt: "From which province was Congress president Mazharul Haque?", answer: "Bihar" },
        { prompt: "Name a moderate leader of the early Congress from Bombay.", answer: "Dinshaw Wacha" },
        { prompt: "Which quarterly did Gokhale edit?", answer: "The Poona Sarvajanik Sabha's quarterly" },
      ],
      traps: [
        {
          title: "Bipin Chandra Pal was an extremist",
          body: "**Bipin Chandra Pal** belongs to Lal-Bal-Pal, the extremists. The moderate in the list is **Dinshaw Wacha**.",
        },
      ],
    },
  ],
};
