import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_ASSOCIATIONS_NOTE: SubtopicNote = {
  subtopicName: "Associations, Education and the Bombay Reformers",
  title: "Associations, Education and the Bombay Reformers",
  oneLineDefinition:
    "The first political associations of Maharashtra, from the Bombay Association to the Servants of India Society, the early Bombay reformers, and the first university graduates.",
  whyItMatters:
    "Thirteen questions in the bank. Three are about two men of early Bombay, Nana Shankarshet and Balshastri Jambhekar, and the associations come with a year or a founder. Learn each association with its year and the person behind it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhas-associations",
      name: "Political associations",
      intuition:
        "Before the Congress, educated Indians in Bombay and Pune formed associations to petition the government. MPSC asks which came first and who led each.",
      definition:
        "- The **Bombay Association (1852)** was the first political organisation in Maharashtra.\n" +
        "- The **Poona Sarvajanik Sabha** (सार्वजनिक सभा) was founded in **1870**. Its leading founder was **Ganesh Vasudev Joshi**, called **Sarvajanik Kaka**, who attended the **Delhi Durbar of 1877** dressed in **khadi**.\n" +
        "- The **Deccan Sabha (1896)**, of Ranade and Gokhale's moderates, was formed to give **political education** to the people.\n" +
        "- Gokhale's **Servants of India Society** (भारत सेवक समाज, 1905) trained public workers such as **Srinivasa Shastri**, **Hriday Nath Kunzru**, **Thakkar Bappa**, **N. M. Joshi** and **Kakasaheb Limaye**.",
      table: {
        columns: ["Association", "Year", "Key person or aim"],
        rows: [
          { cells: ["Bombay Association", "1852", "First political organisation in Maharashtra"], pyqExampleId: "09efefe0-db0b-4250-b158-848aeb974a9c" },
          { cells: ["Poona Sarvajanik Sabha", "1870", "Ganesh Vasudev Joshi"], pyqExampleId: "41bfded6-25a7-4abc-b386-a5bc85627cbc" },
          { cells: ["Deccan Sabha", "1896", "Political education of the people"], pyqExampleId: "489b2e59-927b-45cf-9eea-990525f2ffe7" },
          { cells: ["Servants of India Society", "1905", "Gokhale; Srinivasa Shastri, Kunzru, N. M. Joshi"], pyqExampleId: "f99efa37-35b1-4dcf-ba84-76cf14b31882" },
        ],
      },
      pyqExampleId: "09efefe0-db0b-4250-b158-848aeb974a9c",
      selfCheckExample: {
        prompt: "Who attended the Delhi Durbar of 1877 dressed in khadi, and which association did he lead?",
        steps: [
          "The man was Ganesh Vasudev Joshi, known as Sarvajanik Kaka.",
          "He was the leading founder of the Poona Sarvajanik Sabha.",
        ],
        answer: "Ganesh Vasudev Joshi; the Poona Sarvajanik Sabha.",
      },
      practiceSet: [
        { prompt: "Which was the first political organisation in Maharashtra, founded in 1852?", answer: "The Bombay Association" },
        { prompt: "Which association of 1896 aimed at the political education of the people?", answer: "The Deccan Sabha" },
        { prompt: "What is the Servants of India Society called in Marathi?", answer: "Bharat Sevak Samaj" },
      ],
      traps: [
        {
          title: "Bombay Association came before the Sarvajanik Sabha",
          body: "The **Bombay Association (1852)** is the first. The **Sarvajanik Sabha (1870)** and the **Bombay Presidency Association (1885)** came later.",
        },
        {
          title: "Chiplunkar was not trained by Gokhale's society",
          body: "The Servants of India Society produced **Shastri, Kunzru, Thakkar Bappa, N. M. Joshi and Limaye**. **Vishnushastri Chiplunkar** died in 1882, long before it was founded.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhas-bombay",
      name: "The early Bombay reformers",
      intuition:
        "Three men of early nineteenth-century Bombay come up again and again: Shankarshet the city builder, Jambhekar the first Marathi journalist, and Bhau Daji the doctor-reformer.",
      definition:
        "- **Jagannath (Nana) Shankarshet**: called the **maker of modern Bombay**; among the **first Fellows of the University of Bombay (1857)**; the **first Indian nominated to the Bombay Legislative Council** (1861). Governor **John Malcolm** used his influence to win Bombay's Hindus over to ending **sati**.\n" +
        "- **Balshastri Jambhekar**: the **first Marathi journalist**, founder of **Darpan (1832)**, tutor to the **prince of Akkalkot**, and director of the **Colaba Observatory**.\n" +
        "- **Dr. Bhau Daji Lad**: a supporter of **widow remarriage** and female education.",
      table: {
        columns: ["Person", "Known for"],
        rows: [
          { cells: ["Jagannath Shankarshet", "Maker of modern Bombay; first Indian in the Bombay Legislative Council"], pyqExampleId: "edd4705b-c3dd-4b7e-878c-aa81e240d063" },
          { cells: ["Jagannath Shankarshet", "Helped Malcolm end sati in Bombay"], pyqExampleId: "e20a969a-80c8-4537-bf0e-1eac630c0b29" },
          { cells: ["Balshastri Jambhekar", "First Marathi journalist; Darpan"], pyqExampleId: "c786ad78-f26a-4182-9065-ac453b780b01" },
          { cells: ["Bhau Daji Lad", "Widow remarriage"], pyqExampleId: "606e13b9-eb73-467f-9054-d884d6ad48b4" },
        ],
      },
      pyqExampleId: "edd4705b-c3dd-4b7e-878c-aa81e240d063",
      selfCheckExample: {
        prompt: "Which Bombay leader was the first journalist in Marathi and also tutor to the prince of Akkalkot?",
        steps: [
          "The first Marathi newspaper, Darpan, was started by Balshastri Jambhekar.",
          "Jambhekar also taught the prince of Akkalkot and ran the Colaba Observatory.",
        ],
        answer: "Balshastri Jambhekar.",
      },
      practiceSet: [
        { prompt: "Who is called the maker of modern Bombay?", answer: "Jagannath (Nana) Shankarshet" },
        { prompt: "Which Governor of Bombay used Shankarshet's help to end sati?", answer: "Sir John Malcolm" },
        { prompt: "Which reform did Dr. Bhau Daji Lad support?", answer: "Widow remarriage" },
      ],
      traps: [
        {
          title: "Shankarshet did not found the New English School",
          body: "The **New English School** in Pune was started by **Chiplunkar, Tilak and Agarkar**. A statement giving it to **Shankarshet** is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhas-education",
      name: "Universities and firsts",
      intuition:
        "MPSC asks a handful of Maharashtra firsts: the first graduates, the newer regional university and one fort's nickname.",
      definition:
        "- The **first graduates** of the University of Bombay (**1862**) included **M. G. Ranade**, **R. G. Bhandarkar**, **B. M. Wagle** and **V. A. Modak**.\n" +
        "- **Pune University** was set up in **1949** as a regional university.\n" +
        "- The British called **Raigad** fort the **Eastern Gibraltar**.",
      table: {
        columns: ["First", "Detail"],
        rows: [
          { cells: ["First graduates, Bombay University, 1862", "Ranade, Bhandarkar, Wagle, Modak"], pyqExampleId: "cd3aa3ae-9260-4751-b9ac-5290dcdc3dbb" },
          { cells: ["Regional university, 1949", "Pune"], pyqExampleId: "3b88a1dd-eca8-4516-9831-2bc8f5352028" },
          { cells: ["Eastern Gibraltar", "Raigad fort"], pyqExampleId: "b6a466a4-b796-49b9-9c66-e5142994e5bf" },
        ],
      },
      pyqExampleId: "3b88a1dd-eca8-4516-9831-2bc8f5352028",
      selfCheckExample: {
        prompt: "Which fort did the British call the Eastern Gibraltar?",
        steps: [
          "Gibraltar was Britain's strongest fortress.",
          "They compared Raigad, Shivaji's capital, to it.",
        ],
        answer: "Raigad.",
      },
      practiceSet: [
        { prompt: "In which year did the University of Bombay produce its first graduates?", answer: "1862" },
        { prompt: "Which regional university was set up in 1949?", answer: "Pune University" },
        { prompt: "Name one of the first graduates of the University of Bombay.", answer: "Any one of: M. G. Ranade, R. G. Bhandarkar, B. M. Wagle, V. A. Modak" },
      ],
      traps: [
        {
          title: "All four were first graduates",
          body: "Ranade, Bhandarkar, Wagle and Modak all graduated in **1862**. An option keeping only Ranade is too short.",
        },
      ],
    },
  ],
};
