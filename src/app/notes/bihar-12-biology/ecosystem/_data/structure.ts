import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EC_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem: Structure and Function",
  title: "Ecosystem: Structure and Function",
  oneLineDefinition:
    "An ecosystem is a unit of nature where living things (producers, consumers, decomposers) and non-living things (water, minerals, climate) act on each other; its structure is its species composition and stratification.",
  whyItMatters:
    "2 questions, both from Bihar Board papers: a 2025 MCQ asking which item in a list is a biotic component, and a 2026 written answer asking you to explain the various components of an ecosystem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbec-sorting",
      name: "Sorting an ecosystem into living and non-living parts",
      intuition:
        "Ask one question of each item: is it alive? Light, rain and dissolved salts are not, so they are abiotic. Anything that grows, eats or rots dead matter is biotic, and it falls into one of three jobs: making food, eating it, or breaking down the dead.",
      definition:
        "- The **abiotic** part is everything non-living: inorganic substances (water, carbon dioxide, oxygen, mineral salts of nitrogen and phosphorus), organic matter that is no longer alive (humus, dead remains) and **climatic factors** (light, temperature, rainfall, humidity).\n" +
        "- The **biotic** part is everything living, in three groups by the job it does.\n" +
        "- **Producers** (autotrophs) make food from simple inorganic materials using sunlight: herbaceous and woody plants on land; phytoplankton, algae and higher plants in water.\n" +
        "- **Consumers** (heterotrophs) depend on producers directly or indirectly: herbivores, then carnivores.\n" +
        "- **Decomposers**, mainly **fungi and bacteria**, break dead organic matter down into inorganic substances.",
      table: {
        columns: ["Item", "Living or not", "Group"],
        rows: [
          { cells: ["Sunlight, temperature, rainfall", "Non-living", "Abiotic: climatic factors"] },
          { cells: ["Water, carbon dioxide, mineral salts", "Non-living", "Abiotic: inorganic substances"] },
          { cells: ["Mango tree, Hydrilla, phytoplankton", "Living", "Biotic: producers"] },
          { cells: ["Deer, frog, kingfisher", "Living", "Biotic: consumers"] },
          { cells: ["Mushroom fungus, soil bacteria", "Living", "Biotic: decomposers"] },
        ],
      },
      selfCheckExample: {
        prompt: "From this list pick the two biotic components: humidity, a paddy plant, nitrate salts, a soil bacterium.",
        steps: [
          "Humidity is a climatic factor and nitrate salts are inorganic substances: both are abiotic.",
          "The paddy plant is a producer and the soil bacterium is a decomposer: both are living.",
        ],
        answer: "The paddy plant and the soil bacterium",
      },
      practiceSet: [
        { prompt: "Name the three groups into which the biotic part of an ecosystem is divided.", answer: "Producers, consumers and decomposers" },
        { prompt: "Is temperature a biotic or an abiotic component?", answer: "Abiotic (a climatic factor)" },
        { prompt: "Name two decomposers.", answer: "Fungi and bacteria" },
      ],
      pyqExampleId: "667c1fb5-b145-4ec3-a217-723b7ca20c8f",
      traps: [
        {
          title: "Water and air are abiotic",
          body: "Water, air and sunlight are needed by every organism, but they are not alive. In an MCQ the living option (a producer, a consumer, a decomposer) is the biotic one.",
        },
        {
          title: "Humus is not a living part",
          body: "Humus is organic, but it is dead matter, so it belongs with the abiotic part. The fungi and bacteria working on it are biotic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-unit",
      name: "Writing the long answer: components that work as one unit",
      intuition:
        "Think of a pond. Water and the mud at the bottom are its non-living base. Tiny green plankton make food, small animals and fish eat it, and bacteria at the bottom turn the dead back into salts. Every part depends on the others, so the pond runs as one unit.",
      definition:
        "- Open with the definition: an ecosystem is a unit in which the **biotic** and **abiotic** components act on each other and work together.\n" +
        "- Write the **abiotic** part under three headings: inorganic substances, organic substances, climatic factors.\n" +
        "- Write the **biotic** part under three headings: producers, consumers (primary, secondary, tertiary) and decomposers, each with an example.\n" +
        "- Add the **structure**: identifying and listing the species gives the **species composition**; the vertical distribution of species in layers is **stratification** (in a forest, trees at the top, shrubs below, herbs and grasses at the bottom).\n" +
        "- End with the **functions** that make the parts one unit: **productivity, decomposition, energy flow and nutrient cycling**.\n" +
        "- A **pond** makes a good worked example: water with dissolved substances and bottom soil (abiotic); phytoplankton, algae and floating, submerged and marginal plants (producers); zooplankton and free swimming and bottom dwelling forms (consumers); fungi, bacteria and flagellates at the bottom (decomposers).",
      table: {
        columns: ["Heading in your answer", "What to write under it"],
        rows: [
          { cells: ["Abiotic components", "Inorganic substances, organic substances and climatic factors, with one example each"] },
          { cells: ["Producers", "Green plants on land; phytoplankton and algae in water"] },
          { cells: ["Consumers", "Primary (herbivores), secondary (primary carnivores) and tertiary consumers"] },
          { cells: ["Decomposers", "Fungi and bacteria that return nutrients to the soil"] },
          { cells: ["Structure", "Species composition and stratification"] },
          { cells: ["Functions", "Productivity, decomposition, energy flow and nutrient cycling"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a sal forest the tall sal trees form the top layer, bushes the middle layer and grasses the ground layer. What is this arrangement called, and is it part of the structure or the function of the ecosystem?",
        steps: [
          "Species arranged at different heights is the vertical distribution of species.",
          "That is stratification, and it describes how the ecosystem is built.",
        ],
        answer: "Stratification; it is part of the structure",
      },
      practiceSet: [
        { prompt: "Name the four functions through which the components of an ecosystem work as a unit.", answer: "Productivity, decomposition, energy flow and nutrient cycling" },
        { prompt: "Name the producers of a pond.", answer: "Phytoplankton, some algae, and floating, submerged and marginal plants" },
        { prompt: "What does listing all the plant and animal species of an ecosystem give?", answer: "Its species composition" },
      ],
      pyqExampleId: "d66d0342-6ed8-4731-834a-6ebbd5c90294",
      traps: [
        {
          title: "Give an example under every heading",
          body: "A long answer that lists producers, consumers and decomposers with no example for each loses marks. Name one organism under every heading, and one item under each abiotic heading.",
        },
        {
          title: "Stratification is structure, energy flow is function",
          body: "Species composition and stratification describe how an ecosystem is built. Productivity, decomposition, energy flow and nutrient cycling are what it does.",
        },
      ],
    },
  ],
};
