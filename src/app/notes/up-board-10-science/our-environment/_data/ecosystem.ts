import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_OE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem and its Components",
  title: "The Ecosystem and Its Components",
  oneLineDefinition:
    "An ecosystem is all the living things of an area together with the non-living parts of their surroundings, interacting with one another; its living part is made of producers, consumers and decomposers.",
  whyItMatters:
    "12 questions. The MCQs pick out a natural or an artificial ecosystem, a biotic component or a physical factor. The short notes and long answers are consumers, decomposers, producers versus consumers, and the components of a pond ecosystem.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsoe-ecosystem",
      name: "Ecosystem: biotic and abiotic components",
      intuition:
        "A pond is a small world: water, mud, sunlight and dissolved gases, plus the algae, fish, frogs and bacteria that live in it. None of the living things could last without the non-living ones, or without each other. That whole working unit is an ecosystem.",
      definition:
        "- **Ecosystem:** all the living organisms of an area (**biotic** components) together with the non-living (**abiotic**) components of their environment, interacting with one another.\n" +
        "- **Abiotic (physical) factors:** temperature, rainfall, wind, light, soil, water, minerals.\n" +
        "- **Biotic components:** producers, consumers and decomposers.\n" +
        "- **Natural ecosystems** look after themselves: forest, pond, lake, grassland, desert, river.\n" +
        "- **Artificial (man-made) ecosystems** are made and kept by humans: garden, crop field, aquarium.\n" +
        "- **Pond ecosystem:** abiotic: water, sunlight, dissolved gases, minerals, mud. Producers: phytoplankton, Hydrilla, lotus. Consumers: insects, small fish, frogs, big fish. Decomposers: bacteria and fungi in the mud.",
      formula: {
        label: "Ecosystem",
        latex: "\\text{Ecosystem} = \\text{biotic (producers, consumers, decomposers)} + \\text{abiotic (light, temperature, water, soil)}",
      },
      authoredExample: {
        prompt: "Sort these into biotic and abiotic: sunlight, frog, soil, algae, rainfall, mushroom.",
        steps: [
          "Biotic means living: frog, algae (a producer) and mushroom (a decomposer).",
          "Abiotic means non-living: sunlight, soil and rainfall.",
        ],
        answer: "Biotic: frog, algae, mushroom. Abiotic: sunlight, soil, rainfall",
      },
      practiceSet: [
        { prompt: "Is an aquarium a natural or an artificial ecosystem?", answer: "Artificial" },
        { prompt: "Name two abiotic components of an ecosystem.", answer: "Temperature and water (or light, soil, minerals)" },
        { prompt: "Name a producer in a pond ecosystem.", answer: "Phytoplankton (or Hydrilla, lotus)" },
      ],
      pyqExampleId: "602c90cb-dfa5-43fe-a142-00f22212a3e7",
      traps: [
        {
          title: "A farm as natural",
          body: "A crop field is planted and kept by people, so it is artificial, like a garden or an aquarium.",
        },
        {
          title: "Plants listed as abiotic",
          body: "Plants and microbes are living, so they are biotic. Abiotic factors are things like temperature, air and minerals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsoe-producers-consumers",
      name: "Producers, consumers and decomposers",
      intuition:
        "Every ecosystem has three jobs to fill: someone must make food from sunlight, someone eats it, and someone cleans up the dead and turns them back into raw materials. Plants, animals and microbes share out those jobs.",
      definition:
        "- **Producers:** green plants and blue-green algae that make their own food by **photosynthesis**. They are **autotrophs** and form the **first trophic level**.\n" +
        "- **Consumers:** organisms that depend on producers directly or indirectly. They are **heterotrophs**: **herbivores** (cow, deer, grasshopper), **carnivores** (frog, snake, lion), **omnivores** (humans, crow) and **parasites** (lice, Cuscuta).\n" +
        "- **Decomposers:** bacteria and fungi that break down **dead remains and wastes** into simple substances. These go back to the soil and are used again by plants, so decomposers **recycle nutrients** and clean the environment.\n" +
        "- **Detergents** that are not biodegradable stay in water and harm aquatic life, because decomposers cannot break them down.",
      table: {
        columns: ["Feature", "Producers", "Consumers"],
        rows: [
          { cells: ["Food", "Make their own", "Depend on others"] },
          { cells: ["Type", "Autotrophs", "Heterotrophs"] },
          { cells: ["Energy", "Turn solar energy into chemical energy", "Use the chemical energy in food"] },
          { cells: ["Trophic level", "First", "Second and higher"] },
          { cells: ["Examples", "Green plants, blue-green algae", "Deer, frog, lion, humans"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two decomposers.", answer: "Bacteria and fungi" },
        { prompt: "What would happen if there were no decomposers?", answer: "Dead bodies and wastes would pile up and nutrients would not return to the soil" },
        { prompt: "Give an example of an omnivore.", answer: "Human beings (or crow)" },
      ],
      pyqExampleId: "e0838206-3c31-4161-ac3b-80fd9532a29c",
      traps: [
        {
          title: "Decomposers as consumers",
          body: "Decomposers feed on dead remains, not living organisms, and return nutrients to the soil. Keep them as a third group.",
        },
      ],
    },
  ],
};
