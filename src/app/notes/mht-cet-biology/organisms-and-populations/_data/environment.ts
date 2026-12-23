import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OP_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Organisms and the Environment",
  title: "Organisms and the Environment: Levels, Biomes and Niche",
  oneLineDefinition:
    "The four levels of ecological organisation from organism up to biome, what a biome is, and the niche of a species with its three kinds: spatial, trophic and multidimensional.",
  whyItMatters:
    "7 questions, one from a 2025 shift and six from 2026, two of them MODERATE. Three ask the levels: their order from the most complex down, the basic unit, and which level a climate zone with its vegetation and fauna makes. Four ask the niche: that it is species specific, the name for an organism's position on an environmental gradient, which statements about it hold, and why birds of one habitat differ in their niches.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbopen-levels",
      name: "Organism, population, community, biome",
      intuition:
        "Think of nesting boxes. One frog is the smallest box. All the frogs of a lake fill the next box. The frogs with the fish, reeds and insects of that lake fill a bigger one. A whole climate belt, with all its forests or grasslands and their animals, is the biggest box of all.",
      definition:
        "- **Ecology** studies how organisms interact with each other and with their physical (abiotic) surroundings. Reiter first used the word; **E. Haeckel (1865)** gave it substance.\n" +
        "- The book's ecological hierarchy has **four levels**, in **increasing** complexity: **organism, population, community, biome**.\n" +
        "- The **individual organism** is the **basic unit** of the hierarchy.\n" +
        "- A **population** is organisms of the **same kind** in one geographical area. A **community** is several populations of **different species** in one area, interacting with each other.\n" +
        "- A **biome** is a **large regional terrestrial unit** marked out by a **climatic zone**, with its major **vegetation** (plant communities) and the **fauna** that goes with it. There are six major groups of land biomes, such as desert, grassland, tropical forest and tundra.\n" +
        "- Biomes form because the **annual temperature and precipitation** differ from place to place; local variation inside a biome makes many habitats.",
      table: {
        columns: ["Level", "What it holds", "Example"],
        rows: [
          {
            cells: ["Organism", "One individual; the basic unit", "A single neem tree"],
            pyqExampleId: "728dfac9-ad9d-4382-afc6-66cd00fdfabd",
          },
          { cells: ["Population", "Individuals of one kind in an area", "All the spotted deer of a sanctuary"] },
          { cells: ["Community", "Populations of different species living together", "The trees, birds, insects and fungi of one forest"] },
          {
            cells: ["Biome", "A climatic zone with its vegetation and fauna", "Tundra; tropical rain forest"],
            pyqExampleId: "859ef243-6e2e-4040-bb16-f1d07fc59404",
          },
        ],
        caption: "Read the table downwards for increasing complexity and upwards for decreasing complexity.",
      },
      pyqExampleId: "8030d8f4-3de4-49f6-8812-2200419dfe72",
      selfCheckExample: {
        prompt: "Put these in increasing order of complexity: community, organism, biome, population.",
        steps: [
          "Start from the single individual, the basic unit.",
          "Many individuals of one kind come next, then many species together, then the climate belt.",
        ],
        answer: "Organism, population, community, biome.",
      },
      practiceSet: [
        { prompt: "Which level of the ecological hierarchy is its basic unit?", answer: "The individual organism" },
        { prompt: "What is the name for several populations of different species interacting in one area?", answer: "A community" },
        { prompt: "Which two climate factors decide where the major biomes form?", answer: "Annual temperature and annual precipitation" },
        { prompt: "Who gave substance to the term ecology, and in which year?", answer: "E. Haeckel, in 1865" },
      ],
      traps: [
        {
          title: "Decreasing order starts with the biome",
          body: "For **decreasing** complexity the order is **biome, community, population, organism**. The option that puts population before community is the slip: a community is made of populations, so it is the bigger level.",
        },
        {
          title: "A climate zone with its vegetation is a biome",
          body: "\"A large regional terrestrial unit delimited by a climatic zone\" is the **biome**. A **community** lives in one area and is not defined by a climate belt.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopen-niche",
      name: "Habitat and niche, and the three kinds of niche",
      intuition:
        "Two kinds of fish can live in the same pond, so they share a home. One grazes on algae near the surface and the other hunts snails on the mud, so their ways of making a living differ. The home is the habitat; the way of living is the niche, and no two species have exactly the same one.",
      definition:
        "- A **habitat** is the place, with its conditions, where a species lives. A habitat holds **many niches** and supports **many species** at a time; it is **not species specific**.\n" +
        "- A **niche** is the **functional role** of an organism in its environment: its food, shelter, and its part in the **flow of energy** from one organism to another. The term was first used by **J. Grinnell (1917)**.\n" +
        "- A niche is **species specific**: it supports a **single species** at a time, and no two species can share the same niche. When a niche falls **vacant**, other organisms soon fill it.\n" +
        "\nThree kinds of niche:\n" +
        "- **Spatial (habitat) niche:** the physical space the organism occupies.\n" +
        "- **Trophic niche:** its trophic level in the food chain.\n" +
        "- **Multidimensional (hypervolume) niche:** many biotic and abiotic factors taken together. Put another way, it is the **position of an organism in the environmental gradient**.\n" +
        "- The **fundamental niche** is the niche with no competitors at all, which hardly happens in nature. The **realised niche**, with competitors present, is the more realistic one.\n" +
        "- In the sea, whether an animal's body fluids match the water (**osmoconformer**) or are kept different (**osmoregulator**) is taught on the Adaptation page: most **marine** animals are osmoconformers; freshwater and land animals osmoregulate.",
      table: {
        columns: ["Kind of niche", "Based on", "Key words in the stem"],
        rows: [
          { cells: ["Spatial (habitat) niche", "The physical space occupied", "Space, where it lives"] },
          { cells: ["Trophic niche", "The trophic level in a food chain", "Food chain, feeding level"] },
          {
            cells: ["Multidimensional (hypervolume) niche", "Many biotic and abiotic factors at once", "Environmental gradient, hypervolume"],
          },
          {
            cells: ["Niche in general", "The species' functional role", "Species specific, energy flow"],
            pyqExampleId: "0cf39a7d-014f-4d66-8b20-ee9ffd620589",
          },
        ],
      },
      pyqExampleId: "e0b4a631-950d-41b2-a067-11661ad41df8",
      selfCheckExample: {
        prompt: "A species is described by the space it takes up, its food level and the temperature, moisture and pH it can bear, all taken together. Which kind of niche is this?",
        steps: [
          "One factor alone would be a spatial or a trophic niche.",
          "Many factors together make a space of many dimensions.",
        ],
        answer: "The multidimensional (hypervolume) niche.",
      },
      practiceSet: [
        { prompt: "Which kind of niche is based on the trophic level of an organism in a food chain?", answer: "The trophic niche" },
        { prompt: "Does a niche support many species at a time or a single species?", answer: "A single species" },
        { prompt: "Who first used the term niche?", answer: "J. Grinnell, in 1917" },
        { prompt: "What is the niche of a species in the absence of all competitors called?", answer: "The fundamental niche" },
      ],
      traps: [
        {
          title: "The niche IS species specific",
          body: "The habitat is shared; the niche is not. A statement saying a niche \"is not species specific\" is the false one, however neutral it sounds.",
        },
        {
          title: "Environmental gradient means multidimensional",
          body: "\"Position of an organism in the environmental gradient\" is the **multidimensional** niche. The **habitat (spatial)** niche is only the physical space, and the **trophic** niche only the food level.",
        },
        {
          title: "Marine animals mostly conform",
          body: "Most sea animals are **osmoconformers**, because their body fluids and sea water are already iso-osmotic. Calling them mostly osmoregulators is the false statement.",
        },
      ],
    },
  ],
};
