import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_OE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem and its Components",
  title: "Ecosystem and its Components",
  oneLineDefinition:
    "An ecosystem is all the living things of an area together with the non-living things around them; its living part is made of producers, consumers and decomposers.",
  whyItMatters:
    "3 questions, all one mark. The 2023 paper asked for one example of an abiotic component and the 2024 paper for one example of a consumer. A 2025 MCQ asked which organisms fix up the solar energy and make it available to heterotrophs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsoe-biotic-abiotic",
      name: "Biotic and abiotic components",
      intuition:
        "Walk round a pond. The fish, frogs, water plants and tiny insects are alive. The water, the mud, the sunlight and the warmth are not alive, but every living thing there depends on them. Both parts together, working on each other, make the pond an ecosystem.",
      definition:
        "- **Ecosystem:** all the interacting organisms of an area together with the non-living constituents of the environment.\n" +
        "- **Biotic components:** the living organisms: plants, animals and microorganisms.\n" +
        "- **Abiotic components:** the physical factors, such as temperature, rainfall, wind, soil and minerals.\n" +
        "- **Natural ecosystems:** forests, ponds and lakes. **Human-made (artificial) ecosystems:** gardens, crop-fields and an aquarium.",
      table: {
        columns: ["Part", "What it is", "Examples"],
        rows: [
          { cells: ["Biotic", "The living members", "Grass, trees, frogs, insects, birds, bacteria"] },
          { cells: ["Abiotic", "The non-living physical factors", "Temperature, rainfall, wind, soil, minerals"] },
          { cells: ["Natural ecosystem", "Formed without human help", "Forest, pond, lake"] },
          { cells: ["Artificial ecosystem", "Made and looked after by people", "Garden, crop-field, aquarium"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a crop-field a natural or an artificial ecosystem?", answer: "Artificial (human-made)" },
        { prompt: "Which of these is a biotic component: soil, rainfall, earthworm?", answer: "Earthworm" },
        { prompt: "Why is a garden called an ecosystem?", answer: "Its plants and animals interact with each other and with the non-living parts such as soil and water" },
      ],
      pyqExampleId: "875a3e3f-157a-48ab-8c1a-960e0e7b478c",
      traps: [
        {
          title: "Giving a living thing as abiotic",
          body: "Abiotic means non-living. Grass or bacteria cannot be an example; write soil, water, temperature or rainfall.",
        },
        {
          title: "Calling an aquarium natural",
          body: "An aquarium is set up and cleaned by people, so it is a human-made ecosystem, like a garden.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsoe-who-feeds",
      name: "Producers, consumers and decomposers",
      intuition:
        "Sort living things by how they get food. Green plants make their own food from sunlight. Animals eat plants or other animals. Bacteria and fungi live on dead remains and break them down. Every ecosystem needs all three groups.",
      definition:
        "- **Producers:** all green plants and certain bacteria that make food (sugar and starch) by photosynthesis. They fix up the solar energy and make it available to the heterotrophs (consumers).\n" +
        "- **Consumers:** organisms that eat food made by producers, directly or by eating other consumers: herbivores, carnivores, omnivores and parasites.\n" +
        "- **Decomposers:** bacteria and fungi that break down dead remains and wastes into simple substances, which go into the soil and are used again by plants.",
      table: {
        columns: ["Group", "How it gets food", "Examples"],
        rows: [
          { cells: ["Producers", "Make food by photosynthesis", "Grass, wheat, mango tree"] },
          {
            cells: ["Consumers", "Eat producers or other consumers", "Goat, eagle, crow, tapeworm"],
            pyqExampleId: "ce108e16-551b-4eea-a73e-536bb4b51056",
            noteAmber: "Board 2024 asked for one example of a consumer: any animal will do.",
          },
          { cells: ["Decomposers", "Break down dead remains and wastes", "Bacteria, fungi"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two kinds of microorganisms that act as decomposers.", answer: "Bacteria and fungi" },
        { prompt: "Give one example each of a herbivore and a carnivore.", answer: "Herbivore: cow (or rabbit); carnivore: tiger (or eagle)" },
        { prompt: "What would happen to the soil if there were no decomposers?", answer: "Dead remains would pile up and the soil would not get its nutrients back" },
      ],
      pyqExampleId: "5b044f72-5792-4536-8cf9-bbe99d77f8e9",
      traps: [
        {
          title: "Calling producers consumers of sunlight",
          body: "Plants use sunlight but are producers, not consumers. Only organisms that eat ready food are consumers.",
        },
        {
          title: "Leaving out parasites and omnivores",
          body: "Consumers are of four kinds in the book: herbivores, carnivores, omnivores and parasites. A list with only the first two is incomplete.",
        },
      ],
    },
  ],
};
