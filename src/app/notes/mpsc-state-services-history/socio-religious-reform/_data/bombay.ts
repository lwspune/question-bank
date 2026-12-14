import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_SR_BOMBAY_NOTE: SubtopicNote = {
  subtopicName: "The Reformers of Bombay and Pune",
  title: "The Reformers of Bombay and Pune",
  oneLineDefinition:
    "Balshastri Jambhekar, Dadoba Pandurang and the Paramahansa Mandali, the widow remarriage campaign of Vishnushastri Pandit and R. G. Bhandarkar, and Pandita Ramabai.",
  whyItMatters:
    "Ten questions in the bank, the largest share of the chapter. Two describe a reformer in four clues and ask for the name. Learn each reformer with his body, his book and the one act he is remembered for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscssrbo-early",
      name: "Jambhekar, Dadoba and the Paramahansa Mandali",
      intuition:
        "The first reformers of Bombay were teachers and writers, and the first reform bodies met in secret.",
      definition:
        "- **Balshastri Jambhekar** started **Darpan** in **1832**, the first Marathi newspaper. He shaped education in Maharashtra, prepared **textbooks** on many subjects and wrote **Shunyalabdhi** (शून्यलब्धी) on mathematics in Marathi. **Keshavrao Bhavalkar** wrote his life.\n" +
        "- **Dadoba Pandurang Tarkhadkar** founded the **Manav Dharma Sabha** (मानव धर्म सभा) at **Surat** in **1844** and the **Paramahansa Mandali** (परमहंस मंडळी) at **Bombay** in **1849**. He wrote **Dharmavivechan** and a Marathi grammar.\n" +
        "- The Paramahansa Mandali met in secret. A new member ate **bread baked by a Christian** and drank **water from a Muslim**, to show that he had given up caste.\n" +
        "- The **Prarthana Samaj** followed in **1867** at Bombay, led by **Atmaram Pandurang**, Dadoba's younger brother; **Ranade** and **Bhandarkar** joined it.",
      table: {
        columns: ["Reformer", "Known for"],
        rows: [
          { cells: ["Balshastri Jambhekar", "Textbooks; Shunyalabdhi on mathematics"], pyqExampleId: "fd8e5553-d549-4928-b574-d5f9bfa36a74" },
          { cells: ["Dadoba Pandurang Tarkhadkar", "Manav Dharma Sabha, Surat; Paramahansa Mandali, Bombay"], pyqExampleId: "75b259e5-5f9e-4b7a-a04d-1aad0c66d651" },
          { cells: ["Atmaram Pandurang Tarkhadkar", "Prarthana Samaj, 1867"], pyqExampleId: "75b259e5-5f9e-4b7a-a04d-1aad0c66d651" },
        ],
      },
      pyqExampleId: "75b259e5-5f9e-4b7a-a04d-1aad0c66d651",
      selfCheckExample: {
        prompt: "Who founded the Manav Dharma Sabha at Surat and the Paramahansa Mandali at Bombay?",
        steps: [
          "His younger brother Atmaram led the later Prarthana Samaj, so the two names are set side by side in the options.",
          "The Surat sabha of 1844 and the Bombay mandali of 1849 were founded by the elder brother.",
        ],
        answer: "Dadoba Pandurang Tarkhadkar.",
      },
      practiceSet: [
        { prompt: "Which book on mathematics did Balshastri Jambhekar write in Marathi?", answer: "Shunyalabdhi" },
        { prompt: "Where did Dadoba Pandurang found the Manav Dharma Sabha?", answer: "Surat, in 1844" },
        { prompt: "What did a new member of the Paramahansa Mandali eat and drink?", answer: "Bread baked by a Christian and water from a Muslim" },
      ],
      traps: [
        {
          title: "Dadoba, not his brother Atmaram",
          body: "Both brothers are **Pandurang Tarkhadkar**. **Dadoba** founded the **Manav Dharma Sabha** and the **Paramahansa Mandali**; **Atmaram** led the **Prarthana Samaj**.",
        },
        {
          title: "The bread-and-water rite is the Mandali's",
          body: "Options offer the **Brahmo**, **Arya**, **Prarthana** and **Satyashodhak** Samajs. The rite of Christian bread and Muslim water belongs to the **Paramahansa Mandali**, the body before the Prarthana Samaj.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscssrbo-widows",
      name: "Widow remarriage: Vishnushastri Pandit and Bhandarkar",
      intuition:
        "In Maharashtra the widow remarriage campaign was led by Sanskrit scholars, who argued from the same books their opponents quoted.",
      definition:
        "- **Vishnushastri Pandit**, a **Sanskrit** scholar, **resigned** from government service in **1864** to give his whole time to reform, above all **widow remarriage**. He wrote against child marriage and the shaving of widows' heads.\n" +
        "- **R. G. Bhandarkar**, the Sanskrit scholar of the **Prarthana Samaj**, practised what he preached. He backed **women's education**, married his children only when they were **old enough to choose**, and agreed to the **remarriage of his widowed daughter**. The **Bhandarkar Oriental Research Institute** at Pune bears his name.",
      table: {
        columns: ["Reformer", "The clue"],
        rows: [
          { cells: ["Vishnushastri Pandit", "Resigned government service in 1864 for reform"], pyqExampleId: "c20de228-417b-4212-8a8c-5acdd7d3aad3" },
          { cells: ["R. G. Bhandarkar", "Remarried his widowed daughter"], pyqExampleId: "f7f1de7a-a3ac-452e-8b5c-82fd16505d78" },
        ],
      },
      pyqExampleId: "c20de228-417b-4212-8a8c-5acdd7d3aad3",
      selfCheckExample: {
        prompt: "Which reformer agreed to the remarriage of his widowed daughter and married his children only when they could choose?",
        steps: [
          "The clues are about a reformer who practised what he preached in his own family.",
          "This is the Prarthana Samaj scholar R. G. Bhandarkar.",
        ],
        answer: "R. G. Bhandarkar.",
      },
      practiceSet: [
        { prompt: "In which year did Vishnushastri Pandit resign government service?", answer: "1864" },
        { prompt: "Which institute at Pune is named after R. G. Bhandarkar?", answer: "The Bhandarkar Oriental Research Institute" },
        { prompt: "What was the main cause Vishnushastri Pandit worked for?", answer: "Widow remarriage" },
      ],
      traps: [
        {
          title: "Not Jambhekar or Telang in 1864",
          body: "**Balshastri Jambhekar** died in **1846**, and **K. T. Telang** was a boy in 1864. The scholar who resigned that year is **Vishnushastri Pandit**.",
        },
        {
          title: "Bhandarkar, not Ranade",
          body: "**Justice Ranade** preached widow remarriage, but after his first wife died he married a **child bride**. The reformer who practised it in his own family is **Bhandarkar**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscssrbo-ramabai",
      name: "Pandita Ramabai and the women's bodies",
      intuition:
        "Pandita Ramabai built homes and schools for widows, paid for by friends abroad and guided by Pune's reformers.",
      definition:
        "- **Pandita Ramabai** founded the **Arya Mahila Samaj** (आर्य महिला समाज) at **Pune** in **1882**.\n" +
        "- In **1889** she opened the **Sharada Sadan**, a home and school for widows. The **Ramabai Association** of **Boston** paid for it.\n" +
        "- With the Association's leave she named an **advisory board** (सल्लागार मंडळ): **Justice M. G. Ranade**, **Dr. R. G. Bhandarkar** and **Justice K. T. Telang**.\n" +
        "- Her later home, the **Mukti Mission**, is at **Kedgaon**.\n" +
        "- The **Bharat Stree Mahamandal** was founded in **1910** by **Sarala Devi Chaudhurani**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Ramabai's advisory board", "Ranade, Bhandarkar, Telang"], pyqExampleId: "3f2824be-a67b-4485-be68-3f11583819bd" },
          { cells: ["Arya Mahila Samaj", "Pandita Ramabai, Pune, 1882"] },
          { cells: ["Bharat Stree Mahamandal", "Sarala Devi Chaudhurani, 1910"] },
        ],
      },
      pyqExampleId: "3f2824be-a67b-4485-be68-3f11583819bd",
      selfCheckExample: {
        prompt: "Who sat on Pandita Ramabai's advisory board?",
        steps: [
          "The board was named with the leave of the Ramabai Association.",
          "Its members were the Pune and Bombay reformers Ranade, Bhandarkar and Telang.",
        ],
        answer: "Justice M. G. Ranade, Dr. R. G. Bhandarkar and Justice K. T. Telang.",
      },
      practiceSet: [
        { prompt: "Where and when did Pandita Ramabai found the Arya Mahila Samaj?", answer: "Pune, 1882" },
        { prompt: "Who founded the Bharat Stree Mahamandal?", answer: "Sarala Devi Chaudhurani, in 1910" },
        { prompt: "Which body in Boston paid for the Sharada Sadan?", answer: "The Ramabai Association" },
      ],
      traps: [
        {
          title: "Three names, not two",
          body: "Options stop at two names. The board had **Ranade**, **Bhandarkar** and **Telang**; **Bapu Hari Shinde** was not on it.",
        },
        {
          title: "Arya Mahila Samaj, not Arya Samaj",
          body: "The **Arya Samaj** is Dayanand Saraswati's. The **Arya Mahila Samaj** of Pune is **Pandita Ramabai's**.",
        },
      ],
    },
  ],
};
