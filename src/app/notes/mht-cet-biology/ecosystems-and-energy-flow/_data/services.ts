import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_SERVICES_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem Services",
  title: "Ecosystem Services: The Four Categories and the Main Services",
  oneLineDefinition:
    "What ecosystem services are, the four categories of the Millennium Ecosystem Assessment 2005 with their examples, and why fixing carbon dioxide, releasing oxygen and pollination are the main services.",
  whyItMatters:
    "6 questions, all EASY: one from 2025 and five from the 2026 shifts. Three ask the categories: the meaning of the term (23 April Shift II), how many categories the 2005 report names (10 May Shift I) and which category waste decomposition belongs to (24 April Shift II). Three ask the main services: fixing CO₂ and releasing O₂ (21 April Shift I), photosynthesis by photoautotrophs (25 April Shift II) and pollination for crops and fruits (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeese-categories",
      name: "The four categories of ecosystem services",
      intuition:
        "A healthy forest works for us free of charge. It gives us things we can carry away, like timber and medicine. It quietly keeps order, cleaning water and controlling pests. It feeds the mind, through rest and learning. And underneath it all it keeps the machinery running: soil, nutrients, pollination. Those are the four kinds.",
      definition:
        "What they are:\n" +
        "- Healthy ecosystems are the base of many economic, environmental and aesthetic goods and services. The products of ecosystem processes are **ecosystem services**: for example, a healthy forest purifies air and water and mitigates droughts and floods.\n" +
        "- The **Millennium Ecosystem Assessment report, 2005** defines ecosystem services as the **benefits people obtain from ecosystems** and names **four categories**: supporting, provisioning, regulating and cultural.\n" +
        "- The value of these services is hard to put a price on, but it is clearly very high.",
      table: {
        columns: ["Category", "Examples in the book"],
        rows: [
          { cells: ["Supporting", "Nutrient cycling, primary production, soil formation, habitat provision, pollination"] },
          {
            cells: ["Provisioning", "Food including seafood, raw materials (timber, skins, fuel wood), genetic resources, water, medicinal and ornamental resources"],
          },
          {
            cells: ["Regulating", "Carbon sequestration, predation regulating prey, waste decomposition and detoxification, purification of water and air, pest control"],
          },
          {
            cells: ["Cultural", "Spiritual and historical value, recreation, science and education, therapeutics such as animal assisted therapy"],
            pyqExampleId: "83264bf1-1dd6-48da-9de5-e0e4391c2dc1",
          },
        ],
      },
      pyqExampleId: "16d6f641-9b7f-4291-8580-08062d2873f7",
      selfCheckExample: {
        prompt: "A hospital uses trained dogs to calm its patients, and a village sells feathers and orchids from its forest. Name the category of ecosystem service in each case.",
        steps: [
          "Animal assisted therapy is listed under therapeutics.",
          "Feathers and orchids are ornamental resources, taken away as goods.",
        ],
        answer: "The therapy dogs are a cultural service; feathers and orchids are a provisioning service.",
      },
      practiceSet: [
        { prompt: "Which report of 2005 defined ecosystem services?", answer: "The Millennium Ecosystem Assessment report" },
        { prompt: "To which category does carbon sequestration belong?", answer: "Regulating services" },
        { prompt: "To which category does soil formation belong?", answer: "Supporting services" },
        { prompt: "Give two raw materials counted as provisioning services.", answer: "Any two of timber, skins and fuel wood" },
      ],
      traps: [
        {
          title: "Waste decomposition is regulating",
          body: "**Nutrient cycling** is a supporting service, but **waste decomposition and detoxification** is listed under **regulating**. Supporting services is the option a hurried student picks.",
        },
        {
          title: "Services are benefits, not harm",
          body: "Ecosystem services are the **benefits people obtain** from ecosystems. Harmful effects, pollutants and artificial inputs are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeese-main",
      name: "The main ecological services",
      intuition:
        "Of everything nature does for us, one job keeps every breathing thing alive: green plants pull carbon dioxide out of the air and give back oxygen. Close behind is pollination, without which flowers would not set fruit and fields would not give crops.",
      definition:
        "The most important services:\n" +
        "- **Fixing atmospheric CO₂ and releasing O₂** is the most important service of an ecosystem. **Photosynthesis by photoautotrophs** sequesters carbon from the air and gives out O₂ as a by product.\n" +
        "- The O₂ released **purifies the air** and is used in **respiration by all aerobes**.\n" +
        "- **Pollination** of plants by wind, water or living agents is another important service: without it there would be **no crops and no fruits**.\n\n" +
        "Other services of a healthy forest:\n" +
        "- It purifies air and water and mitigates droughts and floods.",
      table: {
        columns: ["Service", "Why it matters"],
        rows: [
          {
            cells: ["Fixing CO₂ and releasing O₂ by photosynthesis", "The most important service: carbon is taken from the air and O₂ is given for all aerobes"],
            noteAmber: "21 April Shift I set this against waste decomposition, purification of air and water and genetic resources.",
            pyqExampleId: "c77ad230-10ef-4e61-bb56-567a84e0051b",
          },
          {
            cells: ["Pollination by wind, water or living agents", "Needed for crop production and fruit formation"],
            pyqExampleId: "d9ca2828-cbe1-4446-98f6-31d7c8a87d2c",
          },
          { cells: ["Purifying air and water", "Done by healthy forests"] },
          { cells: ["Mitigating droughts and floods", "Done by healthy forests"] },
        ],
      },
      pyqExampleId: "f1129d05-8183-41ba-9887-374014a1161b",
      selfCheckExample: {
        prompt: "The bees vanish from a mango orchard for a whole flowering season. Which ecosystem service is lost, and what happens to the harvest?",
        steps: [
          "Bees carry pollen between flowers: they are biotic agents of pollination.",
          "Without pollination the flowers do not form fruit.",
        ],
        answer: "Pollination is lost, so few or no mangoes form.",
      },
      practiceSet: [
        { prompt: "Which gas is given out as a by product when photoautotrophs sequester carbon?", answer: "Oxygen" },
        { prompt: "Besides respiration, what does the released oxygen do?", answer: "It purifies the air" },
        { prompt: "Name the three kinds of agents that bring about pollination.", answer: "Wind, water and living (biotic) agents" },
        { prompt: "Name two services a healthy forest gives besides oxygen.", answer: "Any two of purifying air, purifying water and mitigating droughts and floods" },
      ],
      traps: [
        {
          title: "Photosynthesis, not respiration",
          body: "Respiration by aerobes **uses** oxygen; it is not the service. The most important service is **photosynthesis by photoautotrophs**, which fixes CO₂ and releases O₂.",
        },
        {
          title: "Photoautotrophs, not chemoautotrophs",
          body: "The book credits the service to **photo**autotrophs using sunlight. Food made by chemoautotrophs and predation controlling prey are other options set to catch a quick reader.",
        },
      ],
    },
  ],
};
