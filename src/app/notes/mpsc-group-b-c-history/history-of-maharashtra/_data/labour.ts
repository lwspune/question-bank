import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_LABOUR_NOTE: SubtopicNote = {
  subtopicName: "Labour, Peasant and Co-operative Movements",
  title: "Labour, Peasant and Co-operative Movements",
  oneLineDefinition:
    "Bombay's first labour leaders and the Bombay Mill Hands Association, the Deccan riots of 1875 and the commission that followed, the Kisan Sabha, and the co-operative leaders of Maharashtra.",
  whyItMatters:
    "Fifteen questions in the bank. Three are about one man, Narayan Meghaji Lokhande, and four ask about the Deccan riots of 1875. Learn Lokhande's list first, then the riots with their date and place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhlb-labour",
      name: "The labour movement in Bombay",
      intuition:
        "Bombay's cotton mills made it India's first industrial city, and its mill workers formed the first labour organisations (कामगार संघटना) in the country.",
      definition:
        "- In **1875** **Sorabji Shapurji Bengalee** led the first effort to organise workers.\n" +
        "- **Narayan Meghaji Lokhande** is called the **father of the trade union movement** in India. He raised the workers' problems in the paper **Deenbandhu**, founded the **Bombay Mill Hands Association** (1884) and received the title **Rao Bahadur** from the British Government.\n" +
        "- His supporters in founding the association included **Raghu Bhikaji**, **Genu Babaji**, **Narayan Surkaji**, **Vitthalrao Korgaonkar**, **Krishnaji Arjun Keluskar**, **Ramchandra Shinde** and **Narayan Pawar**.\n" +
        "- In **1909** the **Kamgar Hitvardhak Sabha** was formed to give workers education and legal advice, by **Sitaram Bole**, **Harishchandra Talcherkar** and **Bhivaji Nare**.",
      table: {
        columns: ["Person or body", "Year", "Fact"],
        rows: [
          { cells: ["Sorabji Shapurji Bengalee", "1875", "First effort to organise workers"], pyqExampleId: "bf915921-07a2-46d0-b2bb-4df0282edbf2" },
          { cells: ["N. M. Lokhande", "1884", "Bombay Mill Hands Association; Deenbandhu; Rao Bahadur"], pyqExampleId: "ef6222ce-3f7a-4af8-b883-bf03d05b82ce" },
          { cells: ["Kamgar Hitvardhak Sabha", "1909", "Bole, Talcherkar, Nare"], pyqExampleId: "b65d88d4-541a-46b9-9635-32122b23d53a" },
        ],
      },
      pyqExampleId: "ef6222ce-3f7a-4af8-b883-bf03d05b82ce",
      selfCheckExample: {
        prompt: "In which newspaper did Narayan Meghaji Lokhande raise the problems of mill workers?",
        steps: [
          "Lokhande was the labour leader of Bombay's mill workers.",
          "He used the paper Deenbandhu to put their problems before the public.",
        ],
        answer: "Deenbandhu.",
      },
      practiceSet: [
        { prompt: "Who is called the father of the trade union movement in India?", answer: "Narayan Meghaji Lokhande" },
        { prompt: "Which title did the British Government give Lokhande?", answer: "Rao Bahadur" },
        { prompt: "In which year was the Kamgar Hitvardhak Sabha formed?", answer: "1909" },
      ],
      traps: [
        {
          title: "Lokhande did not found the Maharashtra Labour Union",
          body: "Lokhande's list is the **labour movement**, the **Bombay Mill Hands Association** and **Rao Bahadur**. The **Maharashtra Labour Union** is the false statement.",
        },
        {
          title: "Sorabji Shapurji in 1875, Lokhande in 1884",
          body: "The **1875** effort to unite workers was led by **Sorabji Shapurji Bengalee**. **Lokhande** came a decade later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhlb-peasant",
      name: "The Deccan riots and the Kisan Sabha",
      intuition:
        "In 1875 the Deccan's indebted peasants turned on the moneylenders, burning the bonds that held them. The government sent a commission and then passed a relief Act.",
      definition:
        "- The **Deccan riots** began on **12 May 1875** at **Supe** village in **Baramati** taluka of **Pune** district.\n" +
        "- They spread to places such as **Bhimadi, Shirur, Parner, Nagar**, **Indapur, Haveli, Baglan, Satara** and **Shrigonda, Karjat, Solapur, Ratnagiri**.\n" +
        "- The Bombay Government appointed the **Deccan Riots Commission** (1875) to inquire; the **Deccan Agriculturists' Relief Act (1879)** followed.\n" +
        "- The **first conference of the Kisan Sabha** in Maharashtra was held at **Titwala** in **1945**.",
      table: {
        columns: ["Event", "Detail"],
        rows: [
          { cells: ["Deccan riots begin, 12 May 1875", "Supe, Pune district"], pyqExampleId: "8b5ddf8e-f980-4fcb-8639-3c70661990fd" },
          { cells: ["Inquiry", "Deccan Riots Commission"], pyqExampleId: "9cea3d2d-356c-4fbc-87bd-ac4842e4bbaf" },
          { cells: ["Areas of the riots", "Shirur, Parner, Nagar, Indapur, Satara, Karjat and others"], pyqExampleId: "380664e0-a6eb-4993-a59b-d8e73dce5480" },
          { cells: ["First Kisan Sabha conference", "Titwala, 1945"], pyqExampleId: "f9b81c1b-1ffc-4044-9314-548a7a3e091a" },
        ],
      },
      pyqExampleId: "e811db6a-353b-41bb-bc30-12c87bb5d47d",
      selfCheckExample: {
        prompt: "Which commission did the Bombay Government appoint after the peasant unrest of 1875?",
        steps: [
          "The unrest was the Deccan riots of 1875.",
          "The government's inquiry was the Deccan Riots Commission.",
        ],
        answer: "The Deccan Riots Commission.",
      },
      practiceSet: [
        { prompt: "On which date did the Deccan riots begin?", answer: "12 May 1875" },
        { prompt: "At which village did the Deccan riots begin?", answer: "Supe (Pune district)" },
        { prompt: "Where was the first conference of the Kisan Sabha held?", answer: "Titwala, 1945" },
      ],
      traps: [
        {
          title: "Supe, not Pune or Baramati",
          body: "Supe is **in** Baramati taluka of Pune district, so both appear as options. The village where the riots began is **Supe**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhlb-coop",
      name: "The co-operative movement",
      intuition:
        "Maharashtra built its rural economy on co-operatives (सहकारी चळवळ): sugar factories, banks and dairies run by the farmers themselves.",
      definition:
        "- Leaders of the co-operative movement include **Vitthalrao Vikhe Patil** (the first co-operative sugar factory, at Pravara), **Bhausaheb Hire**, **Vaikunthbhai Mehta**, **Dr. Dhananjayrao Gadgil**, **Vasantdada Patil**, **Yashwantrao Mohite**, **Bhausaheb Thorat** and **G. K. Devdhar**.\n" +
        "- In Bombay, co-operative dairy work began at **Aarey**.",
      table: {
        columns: ["Person", "Link"],
        rows: [
          { cells: ["Vitthalrao Vikhe Patil", "First co-operative sugar factory, Pravara"], pyqExampleId: "26fccf3f-11ec-41f6-be5a-4acb2b6f2355" },
          { cells: ["Vaikunthbhai Mehta, D. R. Gadgil", "Co-operative leaders and thinkers"] },
          { cells: ["Aarey", "Co-operative dairy in Bombay"], pyqExampleId: "cab3ea73-eb0b-4ae3-bedf-a53f99c4dbbb" },
        ],
      },
      pyqExampleId: "26fccf3f-11ec-41f6-be5a-4acb2b6f2355",
      selfCheckExample: {
        prompt: "Where did co-operative dairy work begin in Bombay?",
        steps: [
          "Bombay's milk scheme set up its dairy colony in the suburbs.",
          "Co-operative dairy work began at Aarey.",
        ],
        answer: "Aarey.",
      },
      practiceSet: [
        { prompt: "Who set up the first co-operative sugar factory, at Pravara?", answer: "Vitthalrao Vikhe Patil" },
        { prompt: "Which Pune economist is named with Vaikunthbhai Mehta among the leaders of the co-operative movement?", answer: "Dr. Dhananjayrao Gadgil" },
        { prompt: "Name two leaders of the co-operative movement in Maharashtra.", answer: "Any two of: Vikhe Patil, Bhausaheb Hire, Vaikunthbhai Mehta, D. R. Gadgil, Vasantdada Patil, Yashwantrao Mohite, Bhausaheb Thorat, G. K. Devdhar" },
      ],
      traps: [
        {
          title: "All four pairs were co-operative leaders",
          body: "Hire and Vikhe Patil, Mehta and Gadgil, Vasantdada and Mohite, Thorat and Devdhar: **all four pairs** belong to the movement.",
        },
      ],
    },
  ],
};
