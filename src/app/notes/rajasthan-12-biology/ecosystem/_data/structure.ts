import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EC_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem: Structure and Function",
  title: "Ecosystem: Structure and Function",
  oneLineDefinition:
    "An ecosystem is a working unit of nature made of living producers, consumers and decomposers acting with their non-living surroundings; a pond is the book's simple example.",
  whyItMatters:
    "1 question, a 2026 MCQ: what green plants are called in ecology. The same 2026 paper also asked the nature of an aquatic ecosystem with an example, as the second half of its pyramid of numbers question, so learn the pond's four parts and what it does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbec-pond",
      name: "Producers, consumers, decomposers and the pond as an ecosystem",
      intuition:
        "Look at a village pond. Sunlight falls on the water, tiny green plants make food, small animals eat them, bigger animals eat those, and microbes at the bottom rot whatever dies. Nothing is wasted, and the whole pond keeps itself going.",
      definition:
        "- An **ecosystem** is a **functional unit of nature**: its living members interact with one another and with the physical surroundings. A pond, a forest and a sea are all ecosystems; ecologists treat the **whole biosphere** as one global ecosystem.\n" +
        "- **Structure** comes from two things. The list of plant and animal species present is its **species composition**. Species living at different heights form layers, called **stratification**: in a forest, trees make the top layer, shrubs the middle and herbs and grasses the lowest.\n" +
        "- The parts work together through four **functions**: **productivity, decomposition, energy flow and nutrient cycling**.\n" +
        "- **Green plants** make their own food by photosynthesis, so in ecology they are the **producers**. Animals that eat plants are **primary consumers**; animals that eat those are **secondary consumers**.\n" +
        "- **The pond, part by part.** Non-living (abiotic): the water with its dissolved inorganic and organic matter and the rich soil at the bottom; sunlight, the daily cycle of temperature, day length and climate set how fast the pond works. Producers: phytoplankton, some algae and floating, submerged and edge plants. Consumers: zooplankton and animals that swim freely or live on the bottom. Decomposers: fungi, bacteria and flagellates, most of them at the bottom.\n" +
        "- **What the pond does.** Producers use the sun's energy to turn inorganic matter into organic matter; consumers eat the producers; dead matter is decomposed and mineralised so the producers can use the nutrients again. Energy passes **one way**, up to higher trophic levels, and leaves as heat.",
      table: {
        columns: ["Part of a pond", "What belongs to it", "Its job"],
        rows: [
          {
            cells: ["Abiotic part", "Water, dissolved substances, bottom soil, sunlight, temperature", "Supplies raw materials and sets the rate of work"],
          },
          {
            cells: ["Producers", "Phytoplankton, algae, floating, submerged and edge plants", "Make organic food using sunlight"],
          },
          {
            cells: ["Consumers", "Zooplankton, free swimming and bottom living animals", "Eat producers or other consumers"],
          },
          {
            cells: ["Decomposers", "Fungi, bacteria, flagellates", "Break dead matter down and return nutrients"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A school tank holds Hydrilla, water fleas that graze on algae, and bacteria in the mud at the bottom. Give the ecological role of each.",
        steps: [
          "Hydrilla is a green, submerged plant that makes its own food: a producer.",
          "Water fleas eat algae, which are producers, so they are primary consumers.",
          "Bacteria in the mud break down dead matter: decomposers.",
        ],
        answer: "Hydrilla: producer; water fleas: primary consumers; bacteria: decomposers",
      },
      practiceSet: [
        { prompt: "Name the four functions through which the parts of an ecosystem work as a unit.", answer: "Productivity, decomposition, energy flow and nutrient cycling" },
        { prompt: "Which layer of a forest do shrubs occupy?", answer: "The second layer, below the trees and above the herbs and grasses" },
        { prompt: "Where in a pond are decomposers most common?", answer: "At the bottom of the pond" },
      ],
      pyqExampleId: "03706e97-9fbc-49de-a9d4-3cc0d873c324",
      traps: [
        {
          title: "Green plants are producers, not primary consumers",
          body: "A primary consumer eats plants. Green plants make food by photosynthesis, so ecology calls them producers, the first trophic level.",
        },
        {
          title: "Structure and function are different lists",
          body: "Species composition and stratification describe structure. Productivity, decomposition, energy flow and nutrient cycling are functions; do not mix them in a long answer.",
        },
        {
          title: "Name the abiotic part too",
          body: "An answer on an aquatic ecosystem that lists only living members is incomplete. Write the water, its dissolved matter, the bottom soil and the climatic factors as the abiotic part.",
        },
      ],
    },
  ],
};
