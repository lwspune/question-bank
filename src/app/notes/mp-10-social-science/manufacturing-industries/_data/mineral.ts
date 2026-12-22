import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MI_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral-based Industries",
  title: "Mineral-based Industries: Steel to Electronics",
  oneLineDefinition:
    "Mineral-based industries use minerals and metals as raw material: iron and steel, aluminium, chemicals, fertilisers, cement, automobiles and electronics.",
  whyItMatters:
    "4 questions. In 2023 an MCQ asked which industry makes telephones and computers, and a match question paired the automobile industry with Gurugram. In 2024 the paper asked what the motor vehicle industry is, and its map question asked for Katni, Koraput, Marmagao and Bilaspur.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmi-metal-cement",
      name: "Steel, aluminium, chemicals, fertilisers and cement",
      intuition:
        "Almost every machine around you started as rock dug out of the ground. Iron ore became steel, bauxite became aluminium, limestone became cement. These industries take bulky minerals and turn them into the materials every other factory needs.",
      definition:
        "- **Mineral-based industries** use **minerals and metals** as raw materials.\n" +
        "- **Iron and steel** is the **basic industry**: all other industries (heavy, medium and light) depend on it for their machinery. It is a **heavy industry** because its raw materials and goods are heavy and bulky. Steel production and use are taken as an **index of a country's development**. The **Chhotanagpur plateau** has the most iron and steel plants.\n" +
        "- **Aluminium smelting** is the **second most important metallurgical industry**. Aluminium is light, does not corrode, conducts heat, is malleable and becomes strong when mixed with other metals. It is used for aircraft, utensils and wires.\n" +
        "- **Chemical industry:** inorganic chemicals (sulphuric acid, nitric acid, alkalies, soda ash, caustic soda) and organic chemicals (petrochemicals). It is **its own largest consumer**.\n" +
        "- **Fertiliser industry:** nitrogenous (mainly urea), phosphatic, DAP and complex NPK fertilisers. **Potash is entirely imported.**\n" +
        "- **Cement industry:** needs limestone, silica and gypsum, plus coal, electric power and rail transport.",
      table: {
        columns: ["Industry", "Raw material or products", "Fact to remember"],
        rows: [
          { cells: ["Iron and steel", "Iron ore, coking coal and limestone (about 4 : 2 : 1), some manganese", "Basic and heavy industry; most plants on the Chhotanagpur plateau"] },
          {
            cells: ["Aluminium smelting", "Bauxite, a bulky dark reddish rock", "Located where electricity is regular and raw material is assured at low cost"],
            noteAmber: "Board 2024 asked for Koraput, Katni and Bilaspur on the map. All three are bauxite areas you meet in the Minerals and Energy Resources chapter.",
          },
          { cells: ["Chemicals", "Inorganic chemicals such as sulphuric acid and soda ash; organic ones such as petrochemicals", "Organic chemical plants are near oil refineries or petrochemical plants"] },
          { cells: ["Fertilisers", "Urea, phosphatic fertilisers, DAP and complex NPK fertilisers", "Gujarat, Tamil Nadu, Uttar Pradesh, Punjab and Kerala make about half; potash is all imported"] },
          { cells: ["Cement", "Limestone, silica and gypsum", "First plant in Chennai in 1904; Gujarat plants reach markets in the Gulf countries"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is iron and steel called a basic industry?", answer: "All other industries depend on it for their machinery" },
        { prompt: "Which raw material is used in aluminium smelting?", answer: "Bauxite" },
        { prompt: "Where and when was the first cement plant of India set up?", answer: "In Chennai, in 1904" },
      ],
      pyqExampleId: "336594d2-bc02-4b78-87c1-92baea1f6b83",
      traps: [
        {
          title: "The steel ratio in the wrong order",
          body: "Iron ore, coking coal and limestone are needed in the ratio of about 4 : 2 : 1. Iron ore is the largest share and limestone the smallest.",
        },
        {
          title: "Potash made in India",
          body: "India has no commercially usable potash. All of it is imported, while nitrogenous and phosphatic fertilisers are made here.",
        },
        {
          title: "Two location factors for aluminium",
          body: "Name both: a regular supply of electricity and an assured source of raw material at minimum cost. One alone is half the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxmi-auto-electronics",
      name: "The automobile and electronics industries",
      intuition:
        "Two of the newest industries in the chapter are the ones you see every day: the bus you ride and the phone in your pocket. Both grew fast after India opened its market, and both are found in big cities.",
      definition:
        "- The **automobile industry** makes trucks, buses, cars, motorcycles, scooters, three-wheelers and multi-utility vehicles for **quick transport of goods and passengers**.\n" +
        "- After **liberalisation**, new and modern models raised the demand for vehicles, and the industry grew well.\n" +
        "- It is located around **Delhi, Gurugram, Mumbai, Pune, Chennai, Kolkata, Lucknow, Indore, Hyderabad, Jamshedpur and Bengaluru**.\n" +
        "- The **electronics industry** makes products from transistor sets to **television, telephones, cellular telecom, telephone exchanges, radars and computers**.\n" +
        "- **Bengaluru** is the **electronic capital of India**. The IT industry is concentrated at Bengaluru, Noida, Mumbai, Chennai, Hyderabad and Pune. Its biggest effect has been on **employment**.",
      table: {
        columns: ["Industry", "What it makes", "Main centres"],
        rows: [
          { cells: ["Automobile", "Trucks, buses, cars, motorcycles, scooters, three-wheelers", "Delhi, Gurugram, Mumbai, Pune, Chennai, Indore, Jamshedpur, Bengaluru"] },
          {
            cells: ["Electronics", "Television, telephones, cellular telecom, radars, computers", "Bengaluru (the electronic capital), Mumbai, Delhi, Hyderabad, Pune, Chennai"],
            noteAmber: "Board 2023 asked in an MCQ which industry makes telephones and computers.",
            pyqExampleId: "29428c2e-5ca3-4d2e-a4c7-6ff4fa1b64e4",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which city is called the electronic capital of India?", answer: "Bengaluru" },
        { prompt: "Name one centre of the automobile industry in Madhya Pradesh.", answer: "Indore" },
        { prompt: "What led to the growth of the automobile industry after liberalisation?", answer: "New and modern models raised the demand for vehicles" },
      ],
      pyqExampleId: "e3b7fb68-17a2-4b97-996f-7c17c0501249",
      traps: [
        {
          title: "Information Technology for telephones and computers",
          body: "In the MCQ the hurried pick is Information Technology. The industry your textbook names for television, telephones and computers is the electronics industry.",
        },
        {
          title: "A definition with no centres",
          body: "For a short answer on the automobile industry, say what it makes and why, then name three or four centres such as Pune, Chennai and Indore.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmi-map-words",
      name: "Answering a map question in words",
      intuition:
        "The paper asks you to show places on an outline map. When you revise, you cannot draw, so learn each place as three facts: its state, where it lies in that state, and why it is famous. Those three facts guide your dot on the map.",
      definition:
        "For each place in a map question, learn:\n" +
        "- **The state** it is in.\n" +
        "- **Where it lies:** coast or inland, near which big city or river, which part of the state.\n" +
        "- **What it is known for** in this chapter or a nearby one: a steel plant, a jute mill, a mineral, a port.\n" +
        "Mark the dot, write the name beside it, and keep the spelling exactly as printed in the question.",
      formula: {
        label: "Three facts for every place",
        latex: "\\text{state} + \\text{position} + \\text{known for}",
      },
      authoredExample: {
        prompt: "Describe in words where these lie: (i) Bhilai (ii) Bengaluru.",
        steps: [
          "Bhilai: in Chhattisgarh; known for a public sector steel plant.",
          "Bengaluru: in Karnataka, in the south of India; known as the electronic capital of India and a major IT centre.",
        ],
        answer: "Bhilai: Chhattisgarh, steel plant. Bengaluru: Karnataka, electronic capital",
      },
      practiceSet: [
        { prompt: "Describe in words where Rishra lies.", answer: "In West Bengal, on the Hugli river near Kolkata; the first jute mill of India was set up there in 1855" },
        { prompt: "Which plateau region has the largest number of iron and steel plants in India?", answer: "The Chhotanagpur plateau region" },
        { prompt: "Name the river along which most jute mills of West Bengal lie.", answer: "The Hugli" },
      ],
      traps: [
        {
          title: "A dot with no name",
          body: "A dot on the outline map earns the mark only with the place's name written beside it. Write every name clearly.",
        },
      ],
    },
  ],
};
