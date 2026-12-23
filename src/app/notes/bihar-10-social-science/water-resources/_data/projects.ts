import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_WR_PROJECTS_NOTE: SubtopicNote = {
  subtopicName: "Multi-purpose River Projects",
  title: "Dams and Multi-purpose River Projects",
  oneLineDefinition:
    "A dam stores a river's water, and a multi-purpose project uses that stored water for many jobs at once: irrigation, electricity, water supply, flood control, navigation, recreation and fish breeding.",
  whyItMatters:
    "5 questions, all one-mark MCQs that pair a dam or lake with its river or region: the biggest river valley project of South India (2024), the Tsangpo, the Aswan Dam and the largest artificial lake (2025), and the river of Hirakud Dam (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxwr-dam-uses",
      name: "What a dam is and why projects are multi-purpose",
      intuition:
        "Once a river is held back behind a wall, the same lake can water fields, turn turbines, fill city taps and hold back a flood. Using it for all these jobs together is what makes the project multi-purpose.",
      definition:
        "- A **dam** is a barrier across flowing water that blocks, directs or slows the flow, usually making a **reservoir** or lake behind it.\n" +
        "- Dams were once built mainly for **irrigation**. Today they also give **electricity, water for homes and industry, flood control, recreation, inland navigation and fish breeding**. So they are called **multi-purpose projects**.\n" +
        "- **Jawaharlal Nehru** called dams the **temples of modern India**, because they would join farming and the village economy with fast growth of industry and cities.\n" +
        "- **Bhakra Nangal** (Sutlej-Beas basin): water used for both **hydel power and irrigation**.\n" +
        "- **Hirakud** (on the **Mahanadi**, in **Odisha**): joins **conservation of water with flood control**.\n" +
        "- Water was managed in India long ago too: the **Bhopal Lake** of the 11th century was one of the largest artificial lakes of its time, and **Iltutmish** built the Hauz Khas tank in Delhi in the 14th century.",
      formula: {
        label: "One reservoir, many uses",
        latex: "\\text{dam} \\rightarrow \\text{reservoir} \\rightarrow \\text{irrigation} + \\text{power} + \\text{flood control} + \\text{water supply}",
      },
      authoredExample: {
        prompt: "Why is the Bhakra Nangal project called a multi-purpose project?",
        steps: [
          "A multi-purpose project uses its stored water for more than one purpose.",
          "The water of Bhakra Nangal in the Sutlej-Beas basin is used both to make hydel power and to irrigate fields.",
        ],
        answer: "Because its water serves more than one purpose: hydel power and irrigation",
      },
      selfCheckExample: {
        prompt: "Name four uses of the water stored behind a modern dam.",
        steps: [
          "Irrigation of fields and electricity from hydel power.",
          "Flood control and water supply for homes and industry (navigation, fish breeding and recreation also count).",
        ],
        answer: "Irrigation, electricity, flood control, water supply",
      },
      practiceSet: [
        { prompt: "Who called dams the temples of modern India?", answer: "Jawaharlal Nehru" },
        { prompt: "Which project in the Mahanadi basin joins water conservation with flood control?", answer: "Hirakud" },
        { prompt: "What is the lake formed behind a dam called?", answer: "A reservoir" },
      ],
      pyqExampleId: "a92a5ad2-d363-478a-acec-25a143d4c269",
      traps: [
        {
          title: "Hirakud on the Tungabhadra or Krishna",
          body: "Hirakud is on the Mahanadi in Odisha. Tungabhadra and Krishna are rivers of the south.",
        },
        {
          title: "A dam is only for irrigation",
          body: "That was the old purpose. Modern dams also give power, drinking water, flood control, navigation and fish breeding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxwr-project-list",
      name: "Major river valley projects and their rivers",
      intuition:
        "Every dam MCQ is a matching game: dam, river, state. Learn them as triples, the way you learn a friend's name, school and town together.",
      definition:
        "- Each project is known by its **dam, its river and its state**. An MCQ gives one of the three and asks for another.\n" +
        "- The **Tungabhadra project** on the Tungabhadra river is a joint project of **Karnataka and Andhra Pradesh**, the one the paper takes as the biggest river valley project of South India.\n" +
        "- Bihar's own rivers have projects too: the **Kosi project** and the **Gandak project**, both built with **Nepal**.\n" +
        "- Many reservoirs have their own names: **Govind Sagar** is the lake of the Bhakra dam, **Govind Ballabh Pant Sagar** the lake of the Rihand dam. Govind Ballabh Pant Sagar is the largest artificial lake in India (a paper may print it as Pant Sagar).",
      table: {
        columns: ["Project", "River", "State or states"],
        rows: [
          { cells: ["Tungabhadra", "Tungabhadra", "Karnataka and Andhra Pradesh"], noteAmber: "Board 2024 asked the biggest river valley project of South India.", pyqExampleId: "6cc2587e-4bae-4566-8c7a-8b1d4211af40" },
          { cells: ["Hirakud", "Mahanadi", "Odisha"] },
          { cells: ["Bhakra Nangal", "Sutlej", "Himachal Pradesh and Punjab"] },
          { cells: ["Sardar Sarovar", "Narmada", "Gujarat"] },
          { cells: ["Chambal", "Chambal", "Rajasthan and Madhya Pradesh"] },
          { cells: ["Rihand", "Rihand", "Uttar Pradesh"] },
          { cells: ["Damodar Valley", "Damodar", "Jharkhand and West Bengal"] },
          { cells: ["Kosi", "Kosi", "Bihar, with Nepal"] },
          { cells: ["Nagarjuna Sagar", "Krishna", "Telangana and Andhra Pradesh"] },
        ],
        caption: "Learn each row as a triple. A wrong option is usually a real dam placed on the wrong river.",
      },
      selfCheckExample: {
        prompt: "On which river is the Rihand dam built, and in which state is it?",
        steps: [
          "The Rihand dam is on the Rihand river.",
          "It stands in Uttar Pradesh, and its lake is Govind Ballabh Pant Sagar.",
        ],
        answer: "Rihand river, Uttar Pradesh",
      },
      practiceSet: [
        { prompt: "On which river is the Bhakra dam built?", answer: "Sutlej" },
        { prompt: "With which country is the Kosi project linked?", answer: "Nepal" },
        { prompt: "Which two states share the Chambal project?", answer: "Rajasthan and Madhya Pradesh" },
      ],
      pyqExampleId: "6cc2587e-4bae-4566-8c7a-8b1d4211af40",
      traps: [
        {
          title: "Chambal or Hirakud as a southern project",
          body: "Chambal is in Rajasthan and Madhya Pradesh, and Hirakud in Odisha. Neither is in South India; Tungabhadra is.",
        },
        {
          title: "Damodar placed in Bihar",
          body: "The Damodar Valley project is in Jharkhand and West Bengal. Bihar's projects are on the Kosi and the Gandak.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxwr-world-rivers",
      name: "Rivers with other names, and dams abroad",
      intuition:
        "A river crosses borders and picks up a new name in each country, the way a person may be called by a pet name at home and a full name at school. The MCQ checks whether you know both.",
      definition:
        "- The **Brahmaputra** rises in Tibet, where it is called the **Tsangpo**. In Bangladesh it is called the **Jamuna**.\n" +
        "- The **Aswan High Dam** is built on the **Nile** in **Egypt**.\n" +
        "- The **Three Gorges Dam** is on the **Yangtze** in **China**.\n" +
        "- The **Hoover Dam** is on the **Colorado** river in the **USA**.",
      table: {
        columns: ["River or dam", "Other name or river", "Country"],
        rows: [
          { cells: ["Brahmaputra", "Tsangpo", "Tibet (China)"], noteAmber: "Board 2025 asked the Brahmaputra's name in Tibet.", pyqExampleId: "09aa25bb-1179-41e1-beff-b9a5b994e075" },
          { cells: ["Brahmaputra", "Jamuna", "Bangladesh"] },
          { cells: ["Aswan High Dam", "Nile", "Egypt"], noteAmber: "Board 2025 asked the river of the Aswan Dam.", pyqExampleId: "16025676-41f6-4230-8749-e8251ba2a6b0" },
          { cells: ["Three Gorges Dam", "Yangtze", "China"] },
          { cells: ["Hoover Dam", "Colorado", "USA"] },
        ],
        caption: "Tsangpo is the Tibetan name and Jamuna the Bangladeshi name of the same river.",
      },
      selfCheckExample: {
        prompt: "By what name is the Brahmaputra known in Bangladesh?",
        steps: [
          "The Brahmaputra flows from Tibet through India into Bangladesh.",
          "In Bangladesh it is called the Jamuna.",
        ],
        answer: "Jamuna",
      },
      practiceSet: [
        { prompt: "On which river is the Three Gorges Dam built?", answer: "Yangtze" },
        { prompt: "In which country is the Aswan High Dam?", answer: "Egypt" },
        { prompt: "In which country does the Brahmaputra rise?", answer: "Tibet (China)" },
      ],
      pyqExampleId: "09aa25bb-1179-41e1-beff-b9a5b994e075",
      traps: [
        {
          title: "Jamuna for the Tibetan name",
          body: "Jamuna is the Brahmaputra's name in Bangladesh. In Tibet it is the Tsangpo. Do not confuse it with the Yamuna of India either.",
        },
        {
          title: "Yangtze for the Brahmaputra",
          body: "The Yangtze is a separate river of China, with the Three Gorges Dam on it. It is not another name of the Brahmaputra.",
        },
      ],
    },
  ],
};
