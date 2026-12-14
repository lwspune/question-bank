import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OP_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Organisms and the Environment",
  title: "Organisms and the Environment: Habitat and Niche",
  oneLineDefinition:
    "The levels of ecological organisation, biomes, and the difference between a habitat (where an organism lives) and a niche (the role it plays there).",
  whyItMatters:
    "Two exercise MCQs: which factor of an ecosystem includes plants, animals and microorganisms, and what an assemblage of different species living together is called. The habitat against niche table is a ready distinction answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbop-habitat-niche",
      name: "Levels of organisation, habitat and niche",
      intuition:
        "A habitat is an address; a niche is a job. Many birds share one tree (the same habitat), but one eats insects, one eats fruit and one eats both, so each has its own niche and they compete less.",
      definition:
        "Levels and terms:\n" +
        "- **Ecology** is the study of interactions among organisms and between organisms and their abiotic environment. The term was introduced by **E. Haeckel (1865)**.\n" +
        "- The ecological hierarchy: **organism, population, community, biome**. The individual organism is the basic unit.\n" +
        "- **Population:** organisms of the same kind in a geographical area. **Community:** several populations of **different species** in an area, interacting with one another.\n" +
        "- The **biotic** factors are plants, animals and microorganisms (including pathogens, parasites and predators); the **abiotic** factors are temperature, water, light and soil.\n" +
        "- **Biomes** (desert, grassland, tropical forest, tundra) form because of annual variation in temperature and precipitation.\n\n" +
        "Habitat and niche:\n" +
        "- **Habitat:** the place where a species lives, with the environmental conditions it must adapt to.\n" +
        "- **Niche:** the **functional role** of an organism in its environment, such as its diet and shelter. The term was used by **J. Grinnell (1917)**.\n" +
        "- Types of niche: **spatial (habitat)**, **trophic** and **multidimensional (hypervolume)**.\n" +
        "- **Fundamental niche:** the niche with no competitors (rare in nature). **Realised niche:** the niche in the presence of competition.",
      table: {
        columns: ["Basis", "Habitat", "Niche"],
        rows: [
          { cells: ["Meaning", "An area where a species lives", "How an organism lives: its role in the environment"] },
          { cells: ["Contains", "Many niches", "No such parts"] },
          { cells: ["Supports", "Many species at a time", "A single species at a time"] },
          { cells: ["Species specific", "No", "Yes"] },
          { cells: ["Shows", "The effect of temperature, rainfall and other abiotic factors on its population", "The impact of the organism on the habitat"] },
          { cells: ["In simple words", "The postal address", "The profession"] },
        ],
      },
      pyqExampleId: "b7587a7c-0318-4180-b2a3-ed485b5ee976",
      selfCheckExample: {
        prompt: "Two kinds of birds live in the same tree; one eats only insects and the other only fruit. Do they share a habitat, a niche, or both?",
        steps: [
          "They live in the same place, so they share a habitat.",
          "They feed differently, so their roles differ.",
        ],
        answer: "They share a habitat but have different niches, which reduces competition between them.",
      },
      practiceSet: [
        { prompt: "Who introduced the term ecology, and when?", answer: "E. Haeckel, in 1865" },
        { prompt: "What is a community?", answer: "Several populations of different species living in an area and interacting with one another" },
        { prompt: "Who first used the term niche?", answer: "J. Grinnell (1917)" },
        { prompt: "Name the three types of niche.", answer: "Spatial (habitat), trophic, and multidimensional (hypervolume)" },
        { prompt: "Which factors of an ecosystem include plants, animals and microorganisms?", answer: "Biotic factors" },
      ],
      traps: [
        {
          title: "Population is one species, community is many",
          body: "An assemblage of **different** species interacting in one habitat is a **community**. A **population** has individuals of one species only.",
        },
        {
          title: "Niche is a role, not a place",
          body: "Write niche as the **functional role** (what it eats, how it lives). Calling it a small place mixes it up with a microhabitat.",
        },
      ],
    },
  ],
};
