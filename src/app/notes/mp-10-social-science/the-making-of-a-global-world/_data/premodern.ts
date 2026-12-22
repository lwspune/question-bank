import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GW_PREMODERN_NOTE: SubtopicNote = {
  subtopicName: "The Pre-modern World",
  title: "The Pre-modern World: Silk Routes, New Foods and Conquest",
  oneLineDefinition:
    "Long before today's globalisation, traders, travellers and preachers linked Asia, Europe and Africa through the silk routes, and from the sixteenth century sea voyages joined America to the rest of the world.",
  whyItMatters:
    "5 questions, four of them two-mark answers. The silk routes came up twice (the goods they carried in 2023, two points about them in 2025), and a one-sentence part in 2025 asked what mainly connected countries in the past. The other two asked which foods our ancestors did not have (2023) and what it means that the world shrank in the sixteenth century (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgw-silk",
      name: "Silk routes and early trade links",
      intuition:
        "Think of the silk routes as the old highways of the world. Camels, carts and ships moved goods along them, and with the goods went people, beliefs and ideas.",
      definition:
        "- From ancient times **travellers, traders, priests and pilgrims** crossed vast distances. They carried goods, money, skills, ideas and even germs. **Trade** was the main link between distant lands.\n" +
        "- As early as **3000 BCE** a coastal trade linked the **Indus valley** civilisations with present-day **West Asia**.\n" +
        "- **Cowries** (seashells used as money) from the **Maldives** reached China and East Africa.\n" +
        "- The **silk routes** were several routes, over land and by sea, linking Asia with Europe and northern Africa. They existed **before the Christian Era** and thrived almost till the **fifteenth century**.\n" +
        "- The name comes from the **Chinese silk** carried west along them.\n" +
        "- **Trade and culture went together.** Early Christian missionaries travelled these routes to Asia, and early Muslim preachers a few centuries later. Buddhism spread from eastern India in several directions through the meeting points of the routes.",
      table: {
        columns: ["Who or what travelled", "Which way it went"],
        rows: [
          {
            cells: ["Chinese silk", "Westward from China"],
            noteAmber: "Board 2023 asked which items were traded through the silk routes.",
            pyqExampleId: "5676e76a-8276-4a64-b5fd-54f391d06e01",
          },
          { cells: ["Chinese pottery", "Westward, along the same routes"] },
          { cells: ["Textiles and spices", "From India and Southeast Asia to other lands"] },
          { cells: ["Gold and silver (precious metals)", "From Europe to Asia, in return"] },
          { cells: ["Christian missionaries, later Muslim preachers", "Along the routes to Asia"] },
          { cells: ["Buddhism", "From eastern India in several directions"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do we call the silk routes a cultural link and not only a trade link? Give two reasons.",
        steps: [
          "Point 1: Religions travelled with the traders. Christian missionaries and later Muslim preachers went along these routes to Asia.",
          "Point 2: Buddhism spread from eastern India in several directions through the meeting points of the routes.",
        ],
        answer: "Faiths and ideas moved along the routes together with goods, so the routes linked cultures as well as markets.",
      },
      practiceSet: [
        { prompt: "Name the seashells from the Maldives that were used as money.", answer: "Cowries" },
        { prompt: "Up to about which century did the silk routes thrive?", answer: "Almost till the fifteenth century" },
        { prompt: "With which region did a coastal trade link the Indus valley as early as 3000 BCE?", answer: "Present-day West Asia" },
      ],
      pyqExampleId: "d1f1391c-f56b-418b-a257-9f7f1ff0c925",
      traps: [
        {
          title: "Silk as the only cargo",
          body: "The routes are named after silk, but Chinese pottery, Indian and Southeast Asian textiles and spices, and gold and silver moved on them too. An answer that lists silk alone loses a mark.",
        },
        {
          title: "One single road",
          body: "Historians have found several silk routes, over land and by sea. Write \"routes\", not one road.",
        },
        {
          title: "Gold flowing the wrong way",
          body: "Precious metals flowed FROM Europe TO Asia, as payment for Asian goods.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgw-shrink",
      name: "New foods and the shrinking world",
      intuition:
        "When a sea trip that once seemed impossible becomes a regular voyage, faraway lands start to feel near. That is what \"the world shrank\" means: the distance stayed the same, but the links grew.",
      definition:
        "- **Food travelled too.** Noodles may have gone west from China to become spaghetti, or Arab traders may have taken pasta to Sicily in the fifth century.\n" +
        "- **Potatoes, soya, groundnuts, maize, tomatoes, chillies and sweet potatoes** were not known to our ancestors until about **five centuries ago**. They reached Europe and Asia only after **Christopher Columbus** reached the Americas. Many came from America's original inhabitants, the American Indians.\n" +
        "- The potato helped Europe's poor eat better and live longer. When disease destroyed **Ireland's potato crop** in the mid-1840s, hundreds of thousands died of starvation.\n" +
        "- **The world shrank in the sixteenth century.** European sailors found a **sea route to Asia** and crossed the **western ocean to America**. Goods, people, crops, silver and diseases now moved between continents.\n" +
        "- Silver from mines in present-day **Peru and Mexico** added to Europe's wealth and paid for its trade with Asia.\n" +
        "- The strongest weapon of the Spanish conquerors was **germs** such as **smallpox**. America's people had been cut off for so long that they had no immunity, so smallpox killed whole communities and opened the way to conquest.\n" +
        "- From the fifteenth century China cut back its overseas contacts. With the Americas rising in importance, **Europe became the centre of world trade**.",
      table: {
        columns: ["Change in the sixteenth century", "What it led to"],
        rows: [
          { cells: ["European sailors found a sea route to Asia", "Europeans entered the busy Indian Ocean trade and turned some of it towards Europe"] },
          { cells: ["Europeans crossed the ocean to America", "America's land, crops and minerals began to change trade and lives everywhere"] },
          {
            cells: ["New crops came from America", "Potato, maize, tomato, chilli and others reached Europe and Asia"],
            noteAmber: "Board 2023 asked which foods our ancestors did not have about five centuries ago.",
            pyqExampleId: "4fbd948e-c784-4480-a13d-bbe38bb256c0",
          },
          { cells: ["Silver came from Peru and Mexico", "Europe grew richer and paid for its trade with Asia"] },
          { cells: ["The Spanish carried smallpox germs", "America's people died in large numbers, which made conquest easy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain in two points how disease helped the Spanish conquer America.",
        steps: [
          "Point 1: The Spanish carried germs such as smallpox, to which they themselves were mostly immune.",
          "Point 2: America's people had been cut off from the rest of the world for a very long time and had no immunity. Smallpox spread deep into the land, even ahead of the Europeans, and killed whole communities.",
        ],
        answer: "Smallpox weakened and wiped out American communities before any fighting, which paved the way for conquest.",
      },
      practiceSet: [
        { prompt: "Which disease proved the deadliest killer of America's original people?", answer: "Smallpox" },
        { prompt: "From which present-day countries did silver reach Europe in the sixteenth century?", answer: "Peru and Mexico" },
        { prompt: "Which crop failed in Ireland in the mid-1840s, causing a famine?", answer: "The potato" },
      ],
      pyqExampleId: "f4bf41f7-1ca5-43a8-823f-7c658e549ab5",
      traps: [
        {
          title: "Rice or wheat on the list",
          body: "The foods our ancestors did not have came from America: potatoes, soya, groundnuts, maize, tomatoes, chillies and sweet potatoes. Rice and wheat do not belong on that list.",
        },
        {
          title: "Shrinking means smaller land",
          body: "The world \"shrank\" because the links grew: sea routes to Asia and America joined distant lands by trade and travel. The land itself did not change.",
        },
        {
          title: "Guns won America",
          body: "The book says the most powerful weapon of the Spanish was not a gun at all but germs such as smallpox.",
        },
      ],
    },
  ],
};
