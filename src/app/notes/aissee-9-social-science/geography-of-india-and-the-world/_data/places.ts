import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GW_PLACES_NOTE: SubtopicNote = {
  subtopicName: "Places of India and the World",
  title: "Places of India and the World",
  oneLineDefinition:
    "The Himalayas have three ranges, India has a hot desert in the Thar and a cold desert in Ladakh, and the world's great deserts and grasslands each have a name and a continent.",
  whyItMatters:
    "All five questions of the chapter are on this page. Three are about India (the three Himalayan ranges, the Thar desert, and the Gangri glacier of Ladakh) and two about the world (where the Sahara is, and the grasslands of South Africa).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9gwpl-india",
      name: "Mountains and deserts of India",
      intuition:
        "Walk north from the plains into the Himalayas and the ranges rise in three steps: low hills first, then the middle ranges with hill stations, then the snowy peaks. India's deserts come in two kinds too: the hot, sandy Thar and the cold, high Ladakh.",
      definition:
        "- The Himalayas have **three parallel ranges**.\n" +
        "- **Himadri** (Great Himalayas): the **highest** and most rugged, always under snow. **Mount Everest** and Kanchenjunga are here.\n" +
        "- **Himachal** (Lesser Himalayas): the middle range with a **milder climate** and hill stations such as Shimla and Mussoorie.\n" +
        "- **Shivaliks**: the outermost and **lowest** range.\n" +
        "- The **Thar** in Rajasthan is the **Great Indian Desert**, a hot desert.\n" +
        "- **Ladakh** is a **cold desert** high in the Himalayas. Its capital is **Leh**, and it has several glaciers, such as the **Gangri** glacier.",
      table: {
        columns: ["Range", "Feature"],
        rows: [
          { cells: ["Himadri (Great Himalayas)", "Highest, most rugged, snow covered; has Mount Everest"] },
          { cells: ["Himachal (Lesser Himalayas)", "Middle range; milder climate; hill stations"] },
          { cells: ["Shivaliks", "Outermost and lowest range"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which range of the Himalayas are hill stations like Shimla and Mussoorie?",
        steps: ["The middle range, with its milder climate, is the Himachal."],
        answer: "The Himachal (Lesser Himalayas)",
      },
      practiceSet: [
        { prompt: "Which is the highest range of the Himalayas?", answer: "The Himadri (Great Himalayas)" },
        { prompt: "What kind of desert is Ladakh?", answer: "A cold desert" },
        { prompt: "What is the capital of Ladakh?", answer: "Leh" },
        { prompt: "In which state is most of the Great Indian Desert?", answer: "Rajasthan" },
      ],
      pyqExampleId: "555b50ef-b837-4bcf-b294-081afdae91b7",
      traps: [
        {
          title: "Everest is in the Himadri",
          body: "Mount Everest is in the Himadri, the highest range. The Himachal is the middle range.",
        },
        {
          title: "Two kinds of desert",
          body: "The Thar is a hot, sandy desert. Ladakh is a cold desert with glaciers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9gwpl-world",
      name: "Deserts and grasslands of the world",
      intuition:
        "Grasslands have different local names on each continent, like the same thing called by many names. Learn each name with its continent, the way you learn a capital with its country.",
      definition:
        "- The **Sahara** in northern **Africa** is the world's largest **hot desert**. (The icy **Antarctic** is a cold desert and is bigger still.)\n" +
        "- Other deserts: the **Kalahari** (southern Africa), the **Thar** (India), the **Gobi** (a cold desert in Asia) and the **Atacama** (South America).\n" +
        "- **Temperate grasslands**: the **Prairies** of North America, the **Pampas** of South America, the **Velds** of South Africa, the **Downs** of Australia and the **Steppes** of Central Asia.\n" +
        "- The tropical grasslands of Africa are the **Savanna**.",
      table: {
        columns: ["Grassland", "Where"],
        rows: [
          { cells: ["Prairies", "North America"] },
          { cells: ["Pampas", "South America (Argentina)"] },
          { cells: ["Velds", "South Africa"] },
          { cells: ["Downs", "Australia"] },
          { cells: ["Steppes", "Central Asia"] },
          { cells: ["Savanna", "Africa (tropical)"] },
        ],
      },
      selfCheckExample: {
        prompt: "What are the temperate grasslands of North America called?",
        steps: ["The grasslands of North America are the Prairies."],
        answer: "The Prairies",
      },
      practiceSet: [
        { prompt: "What are the temperate grasslands of Australia called?", answer: "The Downs" },
        { prompt: "In which continent are the Pampas?", answer: "South America" },
        { prompt: "Name a cold desert of Asia.", answer: "The Gobi" },
        { prompt: "What are the tropical grasslands of Africa called?", answer: "The Savanna" },
      ],
      pyqExampleId: "8f4baa6f-a856-4a26-9cca-fc92613332f9",
      traps: [
        {
          title: "Velds are South African",
          body: "Velds are in South Africa, Downs in Australia, Pampas in South America and Prairies in North America.",
        },
        {
          title: "The Sahara is in Africa",
          body: "The Sahara covers much of northern Africa. It is not in Asia or the Americas.",
        },
      ],
    },
  ],
};
