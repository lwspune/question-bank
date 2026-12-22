import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_OE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem and its Components",
  title: "Ecosystem and its Components",
  oneLineDefinition:
    "An ecosystem is the living things of an area together with the non-living things around them; green plants produce food, animals consume it, and bacteria and fungi decompose the dead.",
  whyItMatters:
    "3 questions. Two are short written answers: what environment is (2024) and the functions of producers (2026). One is a 2026 MCQ asking which organism is a decomposer. Learn the two kinds of components and the three roles, each with an example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsoe-living-nonliving",
      name: "Environment and the parts of an ecosystem",
      intuition:
        "Look at a pond: fish, frogs, water plants and tiny algae live there, but so do the water, the mud, the sunlight and the warmth. Take away any of these and the pond's life changes.",
      definition:
        "- **Environment:** everything around an organism that affects its life, both living and non-living.\n" +
        "- **Biotic components:** the living things, plants, animals and micro-organisms.\n" +
        "- **Abiotic components:** the non-living things, such as air, water, soil, light and temperature.\n" +
        "- **Ecosystem:** all the organisms of an area together with the abiotic parts, all acting on one another. Forests, ponds and lakes are **natural** ecosystems; gardens and crop fields are **artificial** (man-made) ones.\n" +
        "- A short answer on \"environment\" defines it and names both kinds of components with examples.",
      table: {
        columns: ["Component", "Meaning", "Examples"],
        rows: [
          { cells: ["Biotic", "Living", "Plants, animals, bacteria, fungi"] },
          { cells: ["Abiotic", "Non-living", "Air, water, soil, sunlight, temperature"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two abiotic components of a pond.", answer: "Any two of water, soil (mud), sunlight and temperature" },
        { prompt: "Is a crop field a natural or an artificial ecosystem?", answer: "Artificial (man-made)" },
        { prompt: "What is an ecosystem?", answer: "All the living things of an area together with the non-living things around them, acting on one another" },
      ],
      pyqExampleId: "072beac1-592f-4e16-9e65-a827a7e38582",
      traps: [
        {
          title: "Environment as only the living world",
          body: "Environment includes the NON-LIVING parts too: air, water, soil, light and temperature. Name both kinds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsoe-roles",
      name: "Producers, consumers and decomposers",
      intuition:
        "An ecosystem runs like a kitchen with three jobs: someone cooks (plants), someone eats (animals) and someone clears and recycles the leftovers (microbes).",
      definition:
        "- **Producers:** green plants and blue-green algae, which make food from carbon dioxide and water using sunlight (photosynthesis).\n" +
        "- **Functions of producers:** they bring the sun's energy into the ecosystem as chemical energy in food; every consumer depends on them directly or through a food chain; they give out oxygen.\n" +
        "- **Consumers:** organisms that eat others, directly or indirectly. They may be herbivores, carnivores, omnivores or parasites.\n" +
        "- **Decomposers:** **bacteria and fungi**. They break down dead remains and wastes into simple substances that go back into the soil, to be used again by plants.",
      table: {
        columns: ["Role", "What it does", "Example"],
        rows: [
          { cells: ["Producer", "Makes food by photosynthesis", "Grass, algae, trees"] },
          { cells: ["Consumer", "Eats plants or animals", "Deer, lion, roundworm (parasite)"] },
          { cells: ["Decomposer", "Breaks down dead remains", "Bacteria, fungi"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two groups of organisms that act as decomposers.", answer: "Bacteria and fungi" },
        { prompt: "What would happen to dead plants and animals if there were no decomposers?", answer: "They would pile up and the soil would not get its nutrients back" },
        { prompt: "Which gas do producers release into the air?", answer: "Oxygen" },
      ],
      pyqExampleId: "a11dee9f-8c1f-4997-9028-72fc7b063ccc",
      traps: [
        {
          title: "Algae as decomposers",
          body: "Algae are green and make their own food, so they are PRODUCERS. Decomposers are bacteria and fungi.",
        },
        {
          title: "Amarbel as a decomposer",
          body: "Amarbel (Cuscuta) lives on another plant and takes its food: it is a PARASITE, a kind of consumer, not a decomposer.",
        },
      ],
    },
  ],
};
