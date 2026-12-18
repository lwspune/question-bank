import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EC_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem: Structure and Function",
  title: "Ecosystem: Structure and Function",
  oneLineDefinition:
    "An ecosystem is a functional unit of nature in which organisms interact with each other and with their physical environment; its structure is species composition and stratification, its functions productivity, decomposition, energy flow and nutrient cycling.",
  whyItMatters:
    "12 UP Board questions, in 2024, 2025 and 2026. The components of an ecosystem, biotic and abiotic, are asked as long answers five times, once for a water ecosystem. The board also asks the term for green plants, examples of artificial ecosystems, the biosphere, and the importance of humans in an ecosystem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbec-structure",
      name: "Structure and functions of an ecosystem",
      intuition:
        "A pond is a whole ecosystem in miniature: sunlight in, food made, eaten and broken down, and the same nutrients used again and again.",
      definition:
        "- An **ecosystem** is a **functional unit of nature**, where living organisms interact among themselves and with the surrounding physical environment. It ranges from a small pond to a large forest or a sea; the whole biosphere can be seen as a global ecosystem.\n" +
        "- Ecosystems are divided into **terrestrial** (forest, grassland, desert) and **aquatic** (pond, lake, wetland, river, estuary). Crop fields and an aquarium are **man-made** ecosystems.\n" +
        "- Interaction of biotic and abiotic components gives each ecosystem a characteristic **physical structure**. Identifying and listing its plant and animal species gives its **species composition**.\n" +
        "- **Stratification** is the **vertical distribution** of different species occupying different levels: in a forest, trees occupy the top layer, shrubs the second, and herbs and grasses the bottom layers.\n" +
        "- The components **function as a unit** through four aspects: **productivity, decomposition, energy flow and nutrient cycling**.\n" +
        "- A **pond** performs all these functions: autotrophs turn inorganic into organic material using the sun's radiant energy, heterotrophs consume the autotrophs, and dead matter is decomposed and mineralised for reuse. Energy moves **one way**, towards higher trophic levels, and is lost as heat.",
      table: {
        columns: ["Part of a pond ecosystem", "What it includes"],
        rows: [
          {
            cells: ["Abiotic component", "Water with dissolved inorganic and organic substances, and the rich soil deposit at the bottom"],
          },
          { cells: ["Autotrophs", "Phytoplankton, some algae, and floating, submerged and marginal plants"] },
          { cells: ["Consumers", "Zooplankton, free swimming and bottom dwelling forms"] },
          {
            cells: ["Decomposers", "Fungi, bacteria and flagellates, abundant at the bottom"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a forest, trees form the top layer, shrubs the next and grasses the lowest. Name this structural feature and one other structural feature of an ecosystem.",
        steps: [
          "The vertical distribution of species at different levels is stratification.",
          "The other structural feature is species composition, the list of plant and animal species present.",
        ],
        answer: "Stratification; species composition",
      },
      practiceSet: [
        { prompt: "Name the four functional aspects of an ecosystem.", answer: "Productivity, decomposition, energy flow and nutrient cycling" },
        { prompt: "Give two examples of man-made ecosystems.", answer: "Crop fields and an aquarium" },
      ],
      pyqExampleId: "337ed5b3-e89c-4665-89a9-fdca369d12e6",
      traps: [
        {
          title: "Stratification is structure, not function",
          body: "Stratification and species composition describe the structure of an ecosystem. Productivity, decomposition, energy flow and nutrient cycling are its functions.",
        },
        {
          title: "Energy flows one way",
          body: "Nutrients are used again and again, but energy moves only towards higher trophic levels and is lost as heat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbec-components",
      name: "Biotic and abiotic components, the biosphere and the place of humans",
      intuition:
        "Take any ecosystem apart and you find the same parts: non-living things (water, minerals, sunlight, climate) and three kinds of living things, the makers of food, the eaters, and the recyclers. Put all the ecosystems of the earth together and you get the biosphere.",
      definition:
        "- **Abiotic components**: **inorganic substances** (water, carbon dioxide, minerals such as nitrogen and phosphorus), **organic compounds** (proteins, carbohydrates, humus) and **climatic factors** (light, temperature, rainfall, humidity).\n" +
        "- **Biotic components**: **producers** (autotrophs: **green plants** in ecosystem terms, and phytoplankton in water), **consumers** (heterotrophs: primary consumers or herbivores, secondary and tertiary consumers or carnivores) and **decomposers** (bacteria and fungi).\n" +
        "- **Artificial (man-made) ecosystems**: crop fields, gardens and an aquarium.\n" +
        "- The **biosphere** is the part of the earth (land, water and the lower atmosphere) in which life exists. It is the **largest ecosystem**: all the ecosystems of the earth together.\n" +
        "- **Humans** are consumers in every ecosystem and also its biggest modifiers: they build artificial ecosystems, use ecosystem services, and decide by conservation or pollution whether ecosystems stay healthy.",
      table: {
        columns: ["Component", "Includes", "Example"],
        rows: [
          { cells: ["Producers", "Autotrophs", "Green plants, phytoplankton"] },
          { cells: ["Primary consumers", "Herbivores", "Grasshopper, cow, zooplankton"] },
          { cells: ["Secondary consumers", "Carnivores eating herbivores", "Frog, lizard, small fish"] },
          { cells: ["Decomposers", "Break down dead matter", "Bacteria, fungi"] },
          { cells: ["Abiotic", "Non-living parts", "Water, minerals, light, temperature"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a pond, list one producer, one primary consumer and one decomposer, and one abiotic component.",
        steps: [
          "Producers make food by photosynthesis: phytoplankton or submerged plants.",
          "Primary consumers eat producers: zooplankton. Decomposers break down dead matter: bacteria and fungi. Water or dissolved minerals are abiotic.",
        ],
        answer: "Producer: phytoplankton; primary consumer: zooplankton; decomposer: bacteria or fungi; abiotic: water or minerals",
      },
      practiceSet: [
        { prompt: "What is the largest ecosystem on earth?", answer: "The biosphere" },
        { prompt: "Name two artificial ecosystems.", answer: "Crop fields and an aquarium (or a garden)" },
        { prompt: "What are the three biotic components of an ecosystem?", answer: "Producers, consumers and decomposers" },
      ],
      pyqExampleId: "c24a4d2a-8634-4b60-bcb5-105fe50e5d87",
      traps: [
        {
          title: "Producers are autotrophs",
          body: "In ecosystem terms green plants are producers because they make food from inorganic substances. Herbivores are primary consumers, not producers.",
        },
        {
          title: "Decomposers are biotic",
          body: "Bacteria and fungi that break down dead matter are living components. Humus, the product, is an organic but non-living part.",
        },
      ],
    },
  ],
};
