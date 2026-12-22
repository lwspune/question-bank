import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_DISTANT_NOTE: SubtopicNote = {
  subtopicName: "Contacts with Distant Lands, Culture and Science",
  title: "Contacts with Distant Lands, Culture and Science",
  oneLineDefinition:
    "Traders by land and sea linked early India with Rome, West Asia and later Europe, and the objects they left (coins, fine pottery, jars) and the Tamil poems of the time tell us about this world.",
  whyItMatters:
    "6 questions: one from the July 2024 paper, two from 14 December 2024, one from 7 February 2026 and two from 8 February 2026. The papers set matching items on Barygaza, shrenis, grihapatis, adimai, Arikamedu, punch-marked coins, Northern Black Polished Ware, amphorae and Arretine ware, and ask about the Muvendar of the Tamil region, who wrote Manimekalai, and the port of Masulipatnam in the seventeenth century.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhidi-trade",
      name: "Traders, ports and the objects they left",
      intuition:
        "A Roman jar on the Tamil coast, an Italian plate in a Puducherry pit, a coin stamped with symbols: each object is a clue that goods and people travelled far.",
      definition:
        "- **Punch-marked coins**, the earliest coins, were made of metal (mostly silver or copper) and **stamped with symbols** using dies.\n" +
        "- **Northern Black Polished Ware (NBPW)** is an **extremely fine**, glossy pottery with a black finish, found in northern India.\n" +
        "- **Amphorae** are **tall double-handled jars** that carried liquids such as wine or oil. **Arretine ware** is **stamped red-glazed pottery**, named after a city in Italy.\n" +
        "- **Arikamedu**, near present-day Puducherry, was a **coastal settlement** where ships unloaded goods from distant lands between about 2200 and 1900 years ago. Amphorae, Arretine ware and Roman lamps and glass have been found there.\n" +
        "- **Barygaza** was the Greek sailors' name for the port of **Bharuch** in Gujarat.\n" +
        "- **Shrenis** were **associations of crafts persons and merchants**. **Grihapatis** were **independent farmers**, mostly smaller landowners. In the Tamil region, landless labourers, including slaves, were called **kadaisiyar and adimai**.\n" +
        "- In the seventeenth century **Masulipatnam**, on the delta of the **Krishna**, was the most important port on the Andhra coast. The Dutch (from Holland) and English East India Companies both tried to control it. Competition among the **Golconda nobles**, **Persian merchants**, **Telugu Komati Chettis** and **European traders** made it populous and prosperous, and **Mir Jumla** played the Dutch and the English off against each other.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Punch-marked coins", "The earliest coins, stamped with symbols"] },
          {
            cells: ["Northern Black Polished Ware", "Extremely fine, glossy pottery"],
            pyqExampleId: "d67ed189-6d40-4f8e-b937-ed4fbe370753",
            noteAmber: "Paper II, 14 December 2024: NBPW is extremely fine pottery; amphorae are tall double-handled jars.",
          },
          { cells: ["Amphorae", "Tall double-handled jars for wine or oil"] },
          { cells: ["Arretine ware", "Stamped red-glazed pottery from Italy"] },
          { cells: ["Arikamedu", "Coastal settlement near Puducherry"] },
          { cells: ["Barygaza", "The Greek name for Bharuch"] },
          { cells: ["Shrenis", "Associations of crafts persons and merchants"] },
          { cells: ["Grihapatis", "Independent farmers"] },
          { cells: ["Adimai", "Landless labourers, including slaves"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "At a dig in north India, an archaeologist finds a small silver coin stamped with symbols and a piece of very fine, glossy black pottery. Name each object.",
        steps: [
          "The earliest coins of the subcontinent were stamped with symbols: punch-marked coins.",
          "Extremely fine, glossy pottery with a black finish from northern India is Northern Black Polished Ware.",
        ],
        answer: "A punch-marked coin and a piece of Northern Black Polished Ware",
      },
      practiceSet: [
        { prompt: "Near which present-day town was the coastal settlement of Arikamedu?", answer: "Puducherry" },
        { prompt: "On which coast was Masulipatnam the most important port in the seventeenth century?", answer: "The Andhra coast" },
        { prompt: "On the delta of which river did Masulipatnam lie?", answer: "The Krishna" },
        { prompt: "From which country did the Dutch traders come?", answer: "Holland (the Netherlands)" },
      ],
      pyqExampleId: "560689d4-be8d-4c18-8e80-0b58fce5e307",
      traps: [
        {
          title: "Two kinds of pottery, two different clues",
          body: "Stamped and glazed means Arretine ware. Extremely fine and glossy means Northern Black Polished Ware. Matching items swap these two on purpose.",
        },
        {
          title: "The Dutch came from Holland",
          body: "In a statement set on Masulipatnam, a line saying the Dutch came from Denmark or Spain is the false one.",
        },
        {
          title: "Grihapatis farmed, shrenis made and traded",
          body: "Do not match grihapatis with crafts. They were independent farmers; the craft and merchant associations were shrenis.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhidi-tamil",
      name: "The Tamil region: Muvendar and the epics",
      intuition:
        "Tamil poems composed over two thousand years ago remember chiefs, ports and the lives of merchants. They are our window into the far south of that time.",
      definition:
        "- The **Sangam** poems are a collection of Tamil poems, composed about 2300 years ago. They were compiled and collected in assemblies (sangams) held in the city of **Madurai**.\n" +
        "- The poems mention the **Muvendar**, a Tamil word meaning **three chiefs**, used for the heads of three ruling families: the **Cholas, Cheras and Pandyas**.\n" +
        "- **Each chief had two centres of power**: one **inland** and one on the **coast**. Of these, **Puhar** (Kaveripattinam), the port of the Cholas, and **Madurai**, the capital of the Pandyas, were the most important.\n" +
        "- Two famous Tamil **epics**: **Silappadikaram**, composed by **Ilango**, the story of the merchant **Kovalan** and his wife **Kannagi**; and **Manimekalai**, composed by **Sattanar** about 1400 years ago, the story of the daughter of **Kovalan and Madhavi**.",
      table: {
        columns: ["Name", "What it is", "Remember"],
        rows: [
          { cells: ["Sangam poems", "Early Tamil poems", "Compiled in assemblies at Madurai"] },
          {
            cells: ["Muvendar", "Three chiefs", "Cholas, Cheras and Pandyas"],
            pyqExampleId: "32bfcb4b-667a-4642-ab04-0c51f76f3c55",
            noteAmber: "Paper II, 7 February 2026: each chief had TWO centres of power, not three.",
          },
          { cells: ["Silappadikaram", "Tamil epic", "Composed by Ilango; Kovalan and Kannagi"] },
          { cells: ["Manimekalai", "Tamil epic", "Composed by Sattanar; the daughter of Kovalan and Madhavi"] },
          { cells: ["Puhar", "Port of the Cholas", "Also called Kaveripattinam"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A quiz card reads: 'The Muvendar were three Tamil chiefs, the Mauryas, Cholas and Pandyas, each ruling from three cities.' Correct it.",
        steps: [
          "The three ruling families of the Muvendar were the Cholas, Cheras and Pandyas; the Mauryas ruled from Magadha in the north.",
          "Each chief had two centres of power, one inland and one on the coast.",
        ],
        answer: "Cholas, Cheras and Pandyas, each with two centres of power",
      },
      practiceSet: [
        { prompt: "What does the Tamil word Muvendar mean?", answer: "Three chiefs" },
        { prompt: "Whose story does Silappadikaram tell?", answer: "The merchant Kovalan and his wife Kannagi" },
        { prompt: "Which city was the capital of the Pandyas?", answer: "Madurai" },
        { prompt: "How many centres of power did each Muvendar chief have?", answer: "Two: one inland, one on the coast" },
      ],
      pyqExampleId: "80ba35b2-2867-4c1a-9bdb-8dfcaf8db58c",
      traps: [
        {
          title: "Two epics, two poets",
          body: "Ilango wrote Silappadikaram; Sattanar wrote Manimekalai. Madhavi is a character in the story, not a poet, and Kalidasa wrote in Sanskrit.",
        },
        {
          title: "Two centres, not three",
          body: "Three chiefs, but two centres of power each. A statement mixing the two numbers is the wrong one.",
        },
      ],
    },
  ],
};
