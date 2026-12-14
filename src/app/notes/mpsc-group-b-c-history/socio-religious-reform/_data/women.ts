import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_SR_WOMEN_NOTE: SubtopicNote = {
  subtopicName: "Women Reformers and Women's Institutions",
  title: "Women Reformers and Women's Institutions",
  oneLineDefinition:
    "Pandita Ramabai and her sadans, Ramabai Ranade, Maharshi Karve and his institutions, the Seva Sadan, the All India Women's Conference and Sister Subbalakshmi.",
  whyItMatters:
    "Ten questions in the bank. Four are about Maharshi Karve, including one that asks his four institutions in order of founding, and two about Pandita Ramabai. Learn each reformer's institutions with their years, because MPSC asks them as a set to arrange or to tick.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgsrwo-ramabai",
      name: "Pandita Ramabai and Ramabai Ranade",
      intuition:
        "Two Ramabais, two different lives. Pandita Ramabai, a Sanskrit scholar, built homes for widows and became a Christian. Ramabai Ranade, the wife of Justice Ranade, worked inside Hindu society through clubs and the Seva Sadan. MPSC sets one as the trap for the other.",
      definition:
        "**Pandita Ramabai**:\n" +
        "- Founded the **Arya Mahila Samaj** (आर्य महिला समाज) at **Pune** in **1882**.\n" +
        "- Opened the **Sharada Sadan** (शारदा सदन), a home and school for widows, in **Bombay** in **1889**; it later moved to Pune.\n" +
        "- Built the **Mukti Sadan** at **Kedgaon**, with the **Kripa Sadan**, the **Sadanand Sadan** and the **Batmi Sadan** beside it.\n" +
        "- Wrote **The High-Caste Hindu Woman** (1887).\n\n" +
        "**Ramabai Ranade**:\n" +
        "- Founded the **Hindu Ladies Social Club** in Bombay to teach women to speak in public, and worked in the Arya Mahila Samaj.\n" +
        "- Led the **Seva Sadan** in **Pune** from **1909**.",
      table: {
        columns: ["Reformer", "Institution", "Place"],
        rows: [
          { cells: ["Pandita Ramabai", "Arya Mahila Samaj (1882)", "Pune"], pyqExampleId: "507cf106-2bfa-449b-8131-0a037595eb47" },
          { cells: ["Pandita Ramabai", "Sharada Sadan (1889)", "Bombay, later Pune"] },
          { cells: ["Pandita Ramabai", "Mukti Sadan, Kripa Sadan, Sadanand Sadan, Batmi Sadan", "Kedgaon"], pyqExampleId: "4fd1e034-67c1-4c37-97b6-dafce5a71991" },
          { cells: ["Ramabai Ranade", "Hindu Ladies Social Club", "Bombay"] },
          { cells: ["Ramabai Ranade", "Seva Sadan (from 1909)", "Pune"] },
        ],
      },
      pyqExampleId: "507cf106-2bfa-449b-8131-0a037595eb47",
      selfCheckExample: {
        prompt: "Which reformer founded the Sharada Sadan, and for whom was it meant?",
        steps: [
          "Pandita Ramabai opened the Sharada Sadan in Bombay in 1889.",
          "It was a home and school for widows, so that they could study and earn a living.",
        ],
        answer: "Pandita Ramabai; it was meant for widows.",
      },
      practiceSet: [
        { prompt: "At which village did Pandita Ramabai build the Mukti Sadan?", answer: "Kedgaon" },
        { prompt: "Which club did Ramabai Ranade found in Bombay?", answer: "The Hindu Ladies Social Club" },
        { prompt: "Which book did Pandita Ramabai write in 1887?", answer: "The High-Caste Hindu Woman" },
        { prompt: "In which city did Pandita Ramabai found the Arya Mahila Samaj in 1882?", answer: "Pune" },
      ],
      traps: [
        {
          title: "Arya Mahila Samaj is Pandita Ramabai's",
          body: "The **Arya Mahila Samaj** was founded by **Pandita Ramabai**. Ramabai Ranade worked in it later, and Tarabai Shinde and Anandibai Joshi had no part in founding it.",
        },
        {
          title: "Pandita Ramabai built all four sadans at Kedgaon",
          body: "**Mukti, Kripa, Sadanand and Batmi Sadan** were all Pandita Ramabai's. An option that leaves out one of them is short.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrwo-karve",
      name: "Maharshi Karve and his institutions",
      intuition:
        "Karve's life is a chain of institutions, each a step further than the last: a society for widow remarriage, a home for widows, a band of workers, a university. MPSC asks them in order.",
      definition:
        "- **Dhondo Keshav Karve** married a widow, **Godubai**, in **1893**; **Gopal Ganesh Agarkar** was present.\n" +
        "In order of founding:\n" +
        "- **Vidhava Vivahottejak Mandali** (society to promote widow remarriage), **1893**.\n" +
        "- **Anath Balikashram** (home for widows and orphan girls), **1896**, at Hingne near Pune.\n" +
        "- **Nishkam Karma Math** (a band of selfless workers), **1910**.\n" +
        "- **Indian Women's University** (महिला विद्यापीठ), **1916**, Pune. A gift from **Vithaldas Thackersey** renamed it after his mother: the **Shreemati Nathibai Damodar Thackersey (SNDT) Women's University**.\n" +
        "- Karve received the **Bharat Ratna** in **1958**.",
      table: {
        columns: ["Institution", "Year"],
        rows: [
          { cells: ["Vidhava Vivahottejak Mandali", "1893"], pyqExampleId: "9afc2d8a-82d4-488a-aae3-982302ea73c8" },
          { cells: ["Anath Balikashram, Hingne", "1896"] },
          { cells: ["Nishkam Karma Math", "1910"] },
          { cells: ["Indian Women's University, Pune", "1916"] },
        ],
      },
      pyqExampleId: "5eab47cf-35bb-4b6e-9729-f45b66e130fa",
      selfCheckExample: {
        prompt: "Arrange Karve's institutions in order of founding: Nishkam Karma Math, Indian Women's University, Anath Balikashram, Vidhava Vivahottejak Mandali.",
        steps: [
          "Vidhava Vivahottejak Mandali, 1893.",
          "Anath Balikashram, 1896.",
          "Nishkam Karma Math, 1910.",
          "Indian Women's University, 1916.",
        ],
        answer: "Vidhava Vivahottejak Mandali, Anath Balikashram, Nishkam Karma Math, Indian Women's University.",
      },
      practiceSet: [
        { prompt: "In which year did Maharshi Karve found the Indian Women's University?", answer: "1916" },
        { prompt: "After whom is the SNDT Women's University named?", answer: "Nathibai Damodar Thackersey, the mother of Vithaldas Thackersey" },
        { prompt: "Whom did Dhondo Keshav Karve marry in 1893?", answer: "Godubai, a widow" },
        { prompt: "In which year did Maharshi Karve receive the Bharat Ratna?", answer: "1958" },
      ],
      traps: [
        {
          title: "Karve founded the university; Thackersey gave it a name",
          body: "**Maharshi Karve** founded the women's university in **1916**. **Vithaldas Thackersey's** gift later renamed it after his mother, Nathibai. Neither Thackersey founded it.",
        },
        {
          title: "Nishkam Karma Math came before the university",
          body: "The **Nishkam Karma Math (1910)** is the third institution, the **university (1916)** the last. Ordering questions swap these two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrwo-groups",
      name: "Seva Sadan, the AIWC and Sister Subbalakshmi",
      intuition:
        "By the twentieth century women's work had become organised: a society to train women of every community, and an all-India conference. One pioneer from Madras is asked as an identify-the-person question.",
      definition:
        "- The **Seva Sadan** was founded in **Bombay** in **1908** by **Behramji Malabari** and **Dayaram Gidumal**, to educate women of **every community** (Hindu, Muslim and Parsi), give them **medical help** and teach them **crafts**. Its Pune branch was led by Ramabai Ranade.\n" +
        "- The **All India Women's Conference** met for the first time at **Pune** in **1927**; **Maharani Chimnabai Gaekwad** of Baroda presided.\n" +
        "- **Sister R. S. Subbalakshmi** was the first Hindu widow in Madras to take a B.A. (**1911**), in the face of threats of excommunication. She did not become a Christian, but was known as 'Sister'.",
      table: {
        columns: ["Body or person", "Year", "Remember for"],
        rows: [
          { cells: ["Seva Sadan, Bombay", "1908", "Malabari and Gidumal; women of every community"], pyqExampleId: "3fba98ec-8346-45c3-b2b9-5f200656f1d0" },
          { cells: ["All India Women's Conference, first session", "1927", "Pune; Maharani Chimnabai Gaekwad presided"], pyqExampleId: "95316abf-6ba1-4155-b893-87515bfea090" },
          { cells: ["Sister Subbalakshmi", "1911", "First Hindu widow in Madras to take a B.A."], pyqExampleId: "da23d2be-71fd-4a04-9f65-3cd9e6eb0e7a" },
        ],
      },
      pyqExampleId: "95316abf-6ba1-4155-b893-87515bfea090",
      selfCheckExample: {
        prompt: "Who founded the Seva Sadan in Bombay in 1908?",
        steps: [
          "The Seva Sadan was set up to educate women of every community and give them medical help.",
          "Its founders were Behramji Malabari and Dayaram Gidumal.",
        ],
        answer: "Behramji Malabari and Dayaram Gidumal.",
      },
      practiceSet: [
        { prompt: "In which city did the All India Women's Conference hold its first session in 1927?", answer: "Pune" },
        { prompt: "Who was the first Hindu widow in Madras to take a B.A.?", answer: "Sister R. S. Subbalakshmi (1911)" },
        { prompt: "Who presided over the first session of the All India Women's Conference?", answer: "Maharani Chimnabai Gaekwad of Baroda" },
      ],
      traps: [
        {
          title: "The Seva Sadan did not campaign for remarriage",
          body: "The **Seva Sadan** educated women, gave medical help and taught crafts. **Widow remarriage** was Karve's and the Prarthana Samaj circle's cause, and is the wrong statement in its list.",
        },
      ],
    },
  ],
};
