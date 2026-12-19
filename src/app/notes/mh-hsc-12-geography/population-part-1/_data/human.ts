import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Human Factors Affecting Population Distribution",
  title: "Human Factors: Agriculture, Mining, Transport, Towns and Policy",
  oneLineDefinition:
    "The factors people create themselves, agriculture, mining, transport, urbanisation and government policy, and how each gathers or scatters population.",
  whyItMatters:
    "Nine questions, five from board papers: the long answer on human factors in March 2024, June 2024 and 2025, an odd-one-out on mineral regions (2025) and a choice on transport (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-economic-factors",
      name: "Agriculture and mining",
      intuition:
        "Wherever there is work, people follow. Better farming feeds more mouths, and a rich mine pulls workers in even to a harsh place.",
      definition:
        "- **Agriculture:** fertilisers and irrigation raise farm output, so an area can support **more people**. The type of farming, the crops and the method of cultivation also affect distribution. The rice lands of monsoon Asia match its crowded areas.\n" +
        "- **Mining:** good mineral deposits attract **industries**; mining and industry create **jobs**, so skilled and semi-skilled workers move in. Examples: the **Katanga copper belt** in Zambia, the **Chota Nagpur Plateau** in India, the coal and iron fields of **Western Europe**, **Manchuria** in China, the **Appalachians** in the USA.\n" +
        "- **Precious minerals** are mined even in harsh lands: **gold** in the Australian desert, **mineral oil** in the deserts of South-West Asia.",
      table: {
        columns: ["Region", "Mineral that draws people"],
        rows: [
          { cells: ["Katanga, Zambia", "Copper"] },
          { cells: ["Chota Nagpur Plateau, India", "Minerals (coal, iron ore)"] },
          { cells: ["Appalachians, USA", "Coal and iron"] },
          { cells: ["Australian desert", "Gold"], pyqExampleId: "789d80bc-9f99-4934-a5df-7ebbcfeb7d48", noteAmber: "Board 2025 asked which region does NOT belong (the Prairies)." },
          { cells: ["Deserts of South-West Asia", "Mineral oil"] },
        ],
      },
      pyqExampleId: "2be50997-5b69-46a7-8bae-e9d4a3d658af",
      selfCheckExample: {
        prompt: "Why is a gold-mining area in a desert densely populated?",
        steps: ["Gold is very valuable, so it is mined despite the harsh conditions.", "Mining creates jobs, and workers settle near the mines."],
        answer: "The valuable mineral brings jobs, and jobs bring people, even into a desert.",
      },
      practiceSet: [
        { prompt: "How do fertilisers and irrigation affect population?", answer: "They raise farm output, so the area can support more people" },
        { prompt: "Name a copper mining region of Africa that is densely populated.", answer: "The Katanga copper belt in Zambia" },
      ],
      traps: [
        {
          title: "Grassland is not a mining region",
          body: "In an odd-one-out on mineral regions, the **Prairie grasslands** of North America do not belong: they are a farming region, not a mineral one.",
        },
        {
          title: "Examples carry the marks",
          body: "A long answer on human factors earns its marks from **named examples** for each factor (Katanga, Chota Nagpur, Greater Mumbai, Siberia, Tokyo). Bare headings score low.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-transport-towns-policy",
      name: "Transport, urbanisation and government policy",
      intuition:
        "A new highway brings houses along it within a few years. Towns offer jobs and schools, and governments can push people into or out of a region.",
      definition:
        "- **Transportation:** easy access by road draws people; difficult, costly access keeps a region sparse. The book's satellite images of **Ambegaon Budruk (Pune)** show built-up land spreading along a highway between 2005 and 2019. Sea transport made **port cities** grow; the **Suez Canal** increased trade. So the coasts of India and the USA are crowded.\n" +
        "- **Urbanisation:** industries create towns, and services follow. Cities give jobs, schools, hospitals and transport. Some areas form a continuous urban belt, for example **Greater Mumbai**.\n" +
        "- **Government policy:** a government may **promote or reduce** population in an area. It promoted settlement in parts of **Siberia** with incentives; **Japan** pays people to leave **Tokyo**, where about a third of Japan lives.\n" +
        "- Other factors: distance from the coast, natural harbours, energy, navigable rivers, culture, migration and technology.",
      table: {
        columns: ["Human factor", "Effect", "Example"],
        rows: [
          { cells: ["Transportation", "Easy access raises density", "Ambegaon Budruk (Pune) along a highway"], pyqExampleId: "38cf6911-f3ab-4885-b29a-add1e8bc2482" },
          { cells: ["Urbanisation", "Jobs and services draw people", "Greater Mumbai urban belt"] },
          { cells: ["Policy to settle", "Population promoted", "Siberia"] },
          { cells: ["Policy to spread out", "Population reduced", "Incentives to leave Tokyo"] },
        ],
      },
      pyqExampleId: "6d0d5a5d-377b-4c5f-8a4a-b1c6924985f4",
      selfCheckExample: {
        prompt: "Climate, soils, transportation, relief: which one is a human factor of population distribution?",
        steps: ["Climate, soils and relief are given by nature.", "Transportation is built by people."],
        answer: "Transportation.",
      },
      practiceSet: [
        { prompt: "Why is the Japanese government giving people incentives to leave Tokyo?", answer: "About one third of Japan's population lives in Tokyo" },
        { prompt: "Name a region where a government promoted settlement with incentives.", answer: "Parts of Siberia" },
      ],
      traps: [
        {
          title: "Physical or human?",
          body: "Relief, climate, water and soil are **physical**. Agriculture, mining, transport, urbanisation and policy are **human**. Mixing the two lists is the commonest slip in a choose-the-factor question.",
        },
      ],
    },
  ],
};
