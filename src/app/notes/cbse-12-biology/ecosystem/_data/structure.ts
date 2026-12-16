import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EC_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem: Structure and Function",
  title: "Ecosystem: Structure and Function",
  oneLineDefinition:
    "An ecosystem is a functional unit of nature in which organisms interact with each other and with their physical environment; its structure is species composition and stratification, its functions productivity, decomposition, energy flow and nutrient cycling.",
  whyItMatters:
    "6 questions, 4 of them from the 2026 board paper. The board asks which aspects are functions of an ecosystem, what stratification is, and the abiotic parts, producers and decomposers of a pond.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbec-structure",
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
            pyqExampleId: "79f83549-a237-4b7b-b6b2-696e97be4ebd",
            noteAmber: "Board 2026: two abiotic components of a pond.",
          },
          { cells: ["Autotrophs", "Phytoplankton, some algae, and floating, submerged and marginal plants"] },
          { cells: ["Consumers", "Zooplankton, free swimming and bottom dwelling forms"] },
          {
            cells: ["Decomposers", "Fungi, bacteria and flagellates, abundant at the bottom"],
            pyqExampleId: "45f2b167-89a3-4889-b0d7-78431440b7a8",
            noteAmber: "Board 2026: the roles of producers and decomposers in a pond.",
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
      pyqExampleId: "1f1c0aee-6d61-4009-a40f-5eb4e03ecc74",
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
  ],
};
