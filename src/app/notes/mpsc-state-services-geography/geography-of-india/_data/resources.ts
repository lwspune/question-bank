import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Minerals, Energy, Industry and Transport",
  title: "Minerals, Energy, Industry and Transport",
  oneLineDefinition:
    "The rock systems and the minerals they hold, Mumbai High and two refineries, India's first hydel plant, silk, livestock and factory towns, and ports, trains and highways.",
  whyItMatters:
    "Fifteen questions in the bank, six of them on rocks, minerals, coal and oil. The industry and transport questions each name one place for one product.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgirs-minerals",
      name: "Rock systems, minerals and oil",
      intuition:
        "Each rock system has its own mineral: iron and manganese in the Dharwar, coal in the Gondwana.",
      definition:
        "- **Dharwar** rocks hold India's **iron ore and manganese**; **Gondwana** rocks hold nearly all its **coal**; **Cuddapah** rocks also occur in the Penganga and Godavari valleys.\n" +
        "- Dharwar series: **Champion**, Kolar and Raichur; **Chilpi**, Balaghat and Jabalpur; **Raialo**, Delhi and Alwar; **Iron-ore series**, Singhbhum and Bonai.\n" +
        "- **Mumbai High** oil, struck by ONGC in 1974, lies in **Miocene** rocks.\n" +
        "- The **Noonmati** refinery at Guwahati, Assam, was built with **Romanian** help; the **Koyali** refinery gets its crude from **Ankleshwar**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Cuddapah in Penganga-Godavari; Dharwar iron; Gondwana coal", "All true"], pyqExampleId: "531a33e4-1c1e-4352-8eda-2db3e5c0f79e" },
          { cells: ["Champion; Chilpi series", "Kolar, Raichur; Balaghat, Jabalpur"], pyqExampleId: "7847c999-cd5f-44c8-8e62-998c63e6b6e6" },
          { cells: ["Raialo; Iron-ore series", "Delhi, Alwar; Singhbhum, Bonai"], pyqExampleId: "7847c999-cd5f-44c8-8e62-998c63e6b6e6" },
          { cells: ["Age of Mumbai High oil", "Miocene"], pyqExampleId: "0812e990-79c9-4218-b815-da4601a48022" },
          { cells: ["Noonmati: Romanian help, in Assam; Koyali crude from Ankleshwar", "All true"], pyqExampleId: "a6cddbf4-13a6-4a8c-a2bc-5ba546ef21d0" },
        ],
      },
      pyqExampleId: "7847c999-cd5f-44c8-8e62-998c63e6b6e6",
      selfCheckExample: {
        prompt: "In which rock system is most of India's coal?",
        steps: ["Coal formed from the forests of the Gondwana period.", "Those rocks fill the Damodar, Mahanadi and Godavari valleys."],
        answer: "The Gondwana system.",
      },
      practiceSet: [
        { prompt: "Which refinery gets its crude oil from Ankleshwar?", answer: "Koyali" },
        { prompt: "Where is the Champion series found?", answer: "Kolar and Raichur" },
      ],
      traps: [
        {
          title: "Miocene, not Eocene",
          body: "All four options are geological epochs. Mumbai High's oil is in **Miocene** limestone.",
        },
        {
          title: "Champion is Kolar, Chilpi is Balaghat",
          body: "Options swap these two. **Champion** goes with Kolar and Raichur (gold country); **Chilpi** with Balaghat and Jabalpur.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgirs-industry",
      name: "Energy, livestock and industry",
      intuition:
        "Each question pairs a place with the one thing it is known for.",
      definition:
        "- India's first hydroelectric plant, of **130 kW**, was set up at Sidrapong near **Darjeeling**, West Bengal.\n" +
        "- India has a monopoly of **Muga** silk, which comes from **Assam**.\n" +
        "- Livestock: India has the **most cattle** in the world and about **half** the world's buffaloes; buffaloes give about **half** its milk; the low-yielding Indian cow is called the **tea-cup cow**.\n" +
        "- Factories: **Sindri**, fertiliser; **Chittaranjan**, locomotives; **Perambur**, railway coaches; **Pimpri**, penicillin.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First small hydel plant (130 kW)", "Near Darjeeling, West Bengal"], pyqExampleId: "e099ca9d-af41-4b07-8582-4da1f9659390" },
          { cells: ["Muga silk", "Assam"], pyqExampleId: "482cacf3-18cf-4ce0-aeb9-ab3c832ae5f9" },
          { cells: ["Incorrect livestock statement", "None"], pyqExampleId: "b223fd4f-b125-4f2d-a70e-99a016212a2f" },
          { cells: ["Sindri; Chittaranjan", "Fertiliser; locomotives"], pyqExampleId: "f472e8c3-f8a3-4ce9-8542-32a6eafbdf24" },
          { cells: ["Perambur; Pimpri", "Railway coaches; penicillin"], pyqExampleId: "f472e8c3-f8a3-4ce9-8542-32a6eafbdf24" },
        ],
      },
      pyqExampleId: "f472e8c3-f8a3-4ce9-8542-32a6eafbdf24",
      selfCheckExample: {
        prompt: "What is made at Chittaranjan?",
        steps: ["Chittaranjan in West Bengal has the Chittaranjan Locomotive Works.", "Coaches are made at Perambur, not here."],
        answer: "Railway locomotives.",
      },
      practiceSet: [
        { prompt: "Which state produces Muga silk?", answer: "Assam" },
        { prompt: "What is made at Pimpri?", answer: "Penicillin" },
      ],
      traps: [
        {
          title: "Locomotives at Chittaranjan, coaches at Perambur",
          body: "Option A swaps them. **Chittaranjan** makes engines; **Perambur** (Chennai) makes coaches.",
        },
        {
          title: "Every livestock statement is true",
          body: "The tea-cup cow and the 50 percent figures sound like traps, but all four are true. The answer is **None**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgirs-transport",
      name: "Ports, trains and highways",
      intuition:
        "A port question asks for a rank; a train or highway question asks which end points or cities lie on the route.",
      definition:
        "- **Ennore** (now Kamarajar Port), north of Chennai, is India's **12th** major port and the **6th** on the east coast.\n" +
        "- **Kochi** is the Queen of the Arabian Sea.\n" +
        "- The **Vivek Express**, Dibrugarh to Kanyakumari (about 4,270 km), runs the longest route in India.\n" +
        "- The **Golden Quadrilateral** joins Delhi, Mumbai, Chennai and Kolkata; Bengaluru and Agra lie on it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Ennore's rank: India; east coast", "12th; 6th"], pyqExampleId: "173fac5f-f379-4814-9a8d-fd75a1a9733c" },
          { cells: ["Queen of the Arabian Sea", "Kochi"], pyqExampleId: "0c85852e-d08c-449f-b7b5-053116772e72" },
          { cells: ["Longest train route", "Vivek Express, Dibrugarh to Kanyakumari"], pyqExampleId: "06d682db-d563-4d42-a40b-39c7215bdd29" },
          { cells: ["Cities on the Golden Quadrilateral", "Bengaluru, Chennai, Kolkata, Agra"], pyqExampleId: "f4d3bbe7-edf0-4164-af52-a1bf8cc3f7ed" },
        ],
      },
      pyqExampleId: "06d682db-d563-4d42-a40b-39c7215bdd29",
      selfCheckExample: {
        prompt: "Which four metros does the Golden Quadrilateral join?",
        steps: ["It is a four-sided ring of highways.", "Its corners are the four largest metros."],
        answer: "Delhi, Mumbai, Chennai and Kolkata.",
      },
      practiceSet: [
        { prompt: "Which city is the Queen of the Arabian Sea?", answer: "Kochi" },
        { prompt: "Which train runs the longest route in India?", answer: "The Vivek Express" },
      ],
      traps: [
        {
          title: "Vivek, not Himsagar",
          body: "The Himsagar Express (Jammu Tawi to Kanyakumari) is long, but the **Vivek Express** from Dibrugarh runs farther.",
        },
        {
          title: "12 and 6, in that order",
          body: "Option A gives 6 and 12. Ennore is **12th** in India and **6th** on the east coast.",
        },
      ],
    },
  ],
};
