import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem: Structure and Function",
  title: "Ecosystem: Structure and Function",
  oneLineDefinition:
    "An ecosystem is nature's working unit: producers, consumers and decomposers living together with the water, soil, light and air around them, and a pond shows all its parts at once.",
  whyItMatters:
    "6 questions, the most of any page in this chapter. Three were one-mark objective parts (consumers in 2023, producers in 2024, herbivores as primary consumers in 2025); the written ones asked the two components of an ecosystem (2025), the pond ecosystem (2023) and three abiotic factors (2023).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbec-components",
      name: "Biotic and abiotic components: producers, consumers and decomposers",
      intuition:
        "Split any patch of nature into two heaps. One heap holds everything alive, from grass to tigers to bacteria. The other holds everything that is not alive but that life needs: sunlight, rain, soil and air. An ecosystem is the two heaps working together.",
      definition:
        "- An **ecosystem** is a **functional unit of nature** in which living organisms interact among themselves and with their physical surroundings. It may be as small as a pond or as large as a sea; the **biosphere** is the global ecosystem.\n" +
        "- **Terrestrial** ecosystems include forest, grassland and desert; **aquatic** ones include pond, lake, wetland, river and estuary. A crop field or an aquarium is a **man-made** ecosystem.\n" +
        "- The **abiotic components** are the non-living inorganic materials: air, water and soil, with light and temperature.\n" +
        "- The **biotic components** are the living members, in three groups. **Producers** (green plants, autotrophs) make food from inorganic matter by photosynthesis. **Consumers** (heterotrophs) are animals that depend on plants **directly or indirectly** for food. **Decomposers** (bacteria and fungi) break down dead matter.\n" +
        "- Consumers are ranked by what they eat. **Primary consumers** eat plants, so they are **herbivores**. **Secondary consumers** eat the herbivores; they are carnivores. **Tertiary consumers** eat those carnivores.\n" +
        "- **Structure** is described by **species composition** (which plants and animals are present) and **stratification** (the vertical layering of species: trees on top, shrubs below, herbs and grasses at the bottom of a forest).",
      table: {
        columns: ["Component", "Members", "What it does"],
        rows: [
          { cells: ["Abiotic", "Air, water, soil, light, temperature", "Gives raw materials and conditions for life"] },
          { cells: ["Producers", "Green plants, phytoplankton", "Fix solar energy as food"] },
          { cells: ["Consumers", "Herbivores, carnivores, omnivores", "Eat plants directly or other animals"] },
          { cells: ["Decomposers", "Bacteria, fungi", "Break dead matter into simple substances"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a maize field near Indore there are maize plants, grasshoppers eating the leaves, frogs eating the grasshoppers and fungi on fallen stalks. Name the role of each.",
        steps: [
          "Maize is green and makes its own food: a producer.",
          "Grasshoppers eat the plant directly: primary consumers (herbivores).",
          "Frogs eat the grasshoppers: secondary consumers.",
          "Fungi break down dead stalks: decomposers.",
        ],
        answer: "Maize: producer; grasshopper: primary consumer; frog: secondary consumer; fungi: decomposers",
      },
      practiceSet: [
        { prompt: "What are animals that eat plants called in an ecosystem?", answer: "Primary consumers (herbivores)" },
        { prompt: "Give one example each of a terrestrial and an aquatic ecosystem.", answer: "Terrestrial: a forest or grassland; aquatic: a lake or river" },
        { prompt: "Name the two main structural features of an ecosystem.", answer: "Species composition and stratification" },
      ],
      pyqExampleId: "7e1a1671-6bc1-4c40-a865-8b869869514a",
      traps: [
        {
          title: "Producers fill the blank for green plants",
          body: "A one-mark blank asking what green plants are called wants 'producers'. Writing 'autotrophs' may be accepted, but 'primary consumers' is wrong: those are the animals that eat the plants.",
        },
        {
          title: "Consumers, not decomposers, depend on plants for food",
          body: "Animals that feed on plants directly or through other animals are consumers. Decomposers live on dead matter, and saprophytes are a kind of decomposer, so neither fits that definition.",
        },
        {
          title: "Primary consumers are herbivores",
          body: "The option 'carnivorous' tempts a hurried student. A primary consumer eats the producer, so it is herbivorous; the carnivore that eats it is the secondary consumer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbec-pondunit",
      name: "The pond as a self-sustaining ecosystem",
      intuition:
        "A village pond needs nothing from outside except sunlight. Algae trap the light, water fleas graze on them, fish eat the fleas, and bacteria in the mud recycle every dead body back into minerals for the algae.",
      definition:
        "- A **pond** is a **shallow water body** in which all four basic parts of an ecosystem are easy to see, so NCERT uses it as the example of an aquatic ecosystem.\n" +
        "- **Abiotic part**: the water with dissolved **inorganic and organic substances**, and the **rich soil deposit at the bottom**. The **solar input**, the cycle of temperature, **day length** and other climatic conditions regulate how fast the whole pond works.\n" +
        "- **Producers** (autotrophs): **phytoplankton**, some **algae**, and **floating, submerged and marginal plants** found at the edges.\n" +
        "- **Consumers** (heterotrophs): **zooplankton**, and the **free-swimming** and **bottom-dwelling** animals.\n" +
        "- **Decomposers**: **fungi, bacteria and flagellates**, especially plentiful at the **bottom** of the pond.\n" +
        "- **How it works**: producers turn inorganic matter into organic matter using the sun's radiant energy; heterotrophs eat the autotrophs; dead organic matter is decomposed to release minerals that the producers use again. Energy moves **one way**, towards the higher trophic levels, and is lost to the surroundings as heat.\n" +
        "- So a pond shows all four functions of an ecosystem: **productivity, decomposition, energy flow and nutrient cycling**.",
      table: {
        columns: ["Part", "Examples in a pond", "Where found"],
        rows: [
          { cells: ["Producers", "Phytoplankton, Spirogyra, Hydrilla, lotus, reeds", "Surface, under water and at the margins"] },
          { cells: ["Consumers", "Zooplankton, insect larvae, fish, frogs", "Open water and the bottom"] },
          { cells: ["Decomposers", "Bacteria, fungi, flagellates", "Mostly in the bottom mud"] },
          { cells: ["Abiotic", "Water, dissolved salts, bottom soil, sunlight", "Throughout the pond"] },
        ],
      },
      selfCheckExample: {
        prompt: "A fish tank has Vallisneria, snails, guppies and a little mud with bacteria. Which part of a pond does each stand for, and which group keeps the minerals coming back?",
        steps: [
          "Vallisneria is a submerged green plant: producer.",
          "Snails and guppies eat plants or smaller animals: consumers.",
          "Bacteria in the mud decompose dead matter: decomposers.",
          "Decomposers release minerals from dead matter, so they keep the minerals coming back.",
        ],
        answer: "Vallisneria producer, snails and guppies consumers, bacteria decomposers; the decomposers recycle the minerals",
      },
      practiceSet: [
        { prompt: "Which factors regulate the rate of function of a whole pond?", answer: "Solar input, the cycle of temperature, day length and other climatic conditions" },
        { prompt: "Name the decomposers of a pond and where they are most plentiful.", answer: "Fungi, bacteria and flagellates, most plentiful at the bottom" },
        { prompt: "In which direction does energy move in a pond?", answer: "One way, from the producers to higher trophic levels, with loss as heat" },
      ],
      pyqExampleId: "fd0d6fab-0386-454f-9d67-c543e1ff369b",
      traps: [
        {
          title: "Four parts, not three",
          body: "An answer on the pond that lists producers, consumers and decomposers but forgets the water, dissolved matter, bottom soil and climate has missed a quarter of the marks. Write the abiotic part first.",
        },
        {
          title: "End with the functions",
          body: "Close a long answer on the pond by saying that it shows productivity, decomposition, energy flow and nutrient cycling. Without that line it reads as a list, not an ecosystem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbec-abiotic",
      name: "The main abiotic factors: temperature, water, light and soil",
      intuition:
        "Why does a cactus grow in Jaisalmer and not in a Kerala swamp? The living things are not the reason. Heat, rain, light and the kind of soil decide who can live where.",
      definition:
        "- The 2023 paper asked for three main abiotic factors. This part (organism and its environment) sat in the older NCERT book's chapter on Organisms and Populations; the present book has dropped it, so give it a short answer from these four points.\n" +
        "- **Temperature**: the most important factor. It changes the **speed of enzyme action** and so the metabolism of every organism. Organisms that bear a **wide range** of temperature are **eurythermal**; most bear only a **narrow range** and are **stenothermal**.\n" +
        "- **Water**: life cannot exist without it. Its **availability** and its **salinity** decide who lives in a place. Organisms that bear a wide range of salinity are **euryhaline**; others are **stenohaline**.\n" +
        "- **Light**: plants need sunlight for **photosynthesis**. Many plants need a set **day length (photoperiod)** to flower, and light also controls the timing of many animal activities.\n" +
        "- **Soil**: its **composition, grain size, pH, minerals and water-holding capacity** decide which plants grow there, and so which animals can live there.",
      table: {
        columns: ["Factor", "How it acts", "Terms to write"],
        rows: [
          { cells: ["Temperature", "Changes the speed of enzymes and metabolism", "Eurythermal, stenothermal"] },
          { cells: ["Water", "Availability and salinity limit where organisms live", "Euryhaline, stenohaline"] },
          { cells: ["Light", "Drives photosynthesis and sets flowering time", "Photoperiod"] },
          { cells: ["Soil", "Its pH, minerals and water holding decide the vegetation", "Water-holding capacity"] },
        ],
      },
      selfCheckExample: {
        prompt: "A marine fish dies when moved to a freshwater tank, while a salmon survives in both. Which abiotic factor is at work, and what term fits the salmon?",
        steps: [
          "Sea water and fresh water differ in salt content, so the factor is the salinity of water.",
          "The salmon bears a wide range of salinity, so it is euryhaline; the marine fish is stenohaline.",
        ],
        answer: "Salinity of water; the salmon is euryhaline",
      },
      practiceSet: [
        { prompt: "What is an organism that bears only a narrow range of temperature called?", answer: "Stenothermal" },
        { prompt: "Name two properties of soil that decide its vegetation.", answer: "Any two: composition, grain size, pH, minerals, water-holding capacity" },
      ],
      pyqExampleId: "27330f9d-7a51-4e8c-9f07-a66b50bf3bbc",
      traps: [
        {
          title: "Abiotic means non-living",
          body: "Do not list producers or decomposers as abiotic factors. Temperature, water, light and soil are the four to choose from.",
        },
        {
          title: "Say how each factor acts",
          body: "Naming three factors in a list earns little. Add one line each on what the factor does, such as temperature changing enzyme speed.",
        },
      ],
    },
  ],
};
