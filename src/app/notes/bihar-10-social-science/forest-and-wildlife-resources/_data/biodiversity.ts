import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FW_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and its Depletion",
  title: "Biodiversity, Forests and Hot Spots",
  oneLineDefinition:
    "Biodiversity is the variety of plants, animals and micro-organisms living together in a web of dependence; forests hold most of it, and the richest places that are losing it fastest are called biodiversity hot spots.",
  whyItMatters:
    "2 questions, both short written answers: a 2025 note on the environmental importance of forests, and the 2026 question on the conditions that make a region a hot spot. Learn five clear points on forests and the two hot spot conditions exactly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxfw-forest-value",
      name: "Why forests matter for the environment",
      intuition:
        "Stand in a forest after rain. The air is fresh, the soil under your feet is soft and dark, and the stream still runs clear. The trees are cleaning the air, holding the soil, feeding the ground with leaves and sheltering birds, all at once.",
      definition:
        "- We share the Earth with millions of living beings, from bacteria and lichens to banyan trees, elephants and blue whales. Together we form a **complex web**, and we depend on it for **air, water and soil**.\n" +
        "- **Biodiversity** is this rich variety of wild and cultivated species, different in form and work but linked to one another.\n" +
        "- **India** is one of the world's **richest countries in biodiversity**.\n" +
        "**Environmental importance of forests:**\n" +
        "- **Air:** they give oxygen and take in carbon dioxide, which checks global warming.\n" +
        "- **Soil:** roots bind the soil and stop erosion; fallen leaves add **humus**.\n" +
        "- **Water:** they help bring rain, recharge groundwater and slow down floods.\n" +
        "- **Wildlife:** they are the home of most plants and animals, so they keep **biodiversity**.\n" +
        "- **Climate:** they keep the local climate moderate and check the spread of deserts.",
      authoredExample: {
        prompt: "How do forests protect the soil? Give two ways.",
        steps: [
          "The roots of trees hold the soil together, so rain and wind cannot wash or blow it away.",
          "Leaves that fall and rot add humus, which makes the soil fertile.",
        ],
        answer: "Roots stop soil erosion, and fallen leaves add humus to the soil",
      },
      selfCheckExample: {
        prompt: "A hill loses its forest. Name two changes that will follow.",
        steps: [
          "With no roots to hold it, the soil on the slopes is washed away in the rains.",
          "Rain water runs off quickly, so floods come faster and less water soaks into the ground.",
        ],
        answer: "Soil erosion, and quicker floods with less groundwater recharge",
      },
      practiceSet: [
        { prompt: "Which gas do forests take in from the air?", answer: "Carbon dioxide" },
        { prompt: "What do fallen leaves add to forest soil?", answer: "Humus" },
        { prompt: "Name the three life-support systems that conservation of forests preserves.", answer: "Water, air and soil" },
      ],
      pyqExampleId: "5b832556-ef4c-4e40-b15c-d65b43ebf6d3",
      traps: [
        {
          title: "Only economic uses in an environmental answer",
          body: "Timber, fuel and medicine are economic uses. An environmental note asks about air, soil, water, climate and wildlife.",
        },
        {
          title: "Points that repeat each other",
          body: "\"Forests give oxygen\" and \"forests clean the air\" are one point. Write points on different things: air, soil, water, wildlife, climate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxfw-hotspots",
      name: "Biodiversity hot spots and why species vanish",
      intuition:
        "A hot spot is a region that is both very rich and in great danger, like a treasure house with its walls falling down. It has many plants found nowhere else, and it has already lost most of its natural cover.",
      definition:
        "**A region is a biodiversity hot spot when both conditions hold:**\n" +
        "- It has **at least 1,500 species of plants that are endemic**, found naturally nowhere else.\n" +
        "- It has **lost at least 70 per cent** of its original natural vegetation, so its life is under threat.\n" +
        "- Hot spots in India: the **Western Ghats**, the **Himalaya** and the **north-east (Indo-Burma)** region, and the Nicobar Islands.\n" +
        "**Why species vanish (depletion of biodiversity):**\n" +
        "- **Habitat loss** as forests are cleared for farms, mines, dams and towns.\n" +
        "- **Hunting and poaching** for skins, bones and trade.\n" +
        "- **Over-use** of forest produce, **pollution** and **forest fires**.\n" +
        "- **Growing human population**, which presses on every resource.",
      authoredExample: {
        prompt: "Why is a region rich in species not always called a hot spot?",
        steps: [
          "A hot spot must have many endemic plant species.",
          "It must also have lost most of its natural vegetation, so that its species are in danger.",
          "A rich region whose forests are still largely whole fails the second condition.",
        ],
        answer: "Because a hot spot must also be under threat, having lost most of its natural vegetation",
      },
      selfCheckExample: {
        prompt: "Name two hot spot regions of India.",
        steps: [
          "One lies along the western edge of the peninsula: the Western Ghats.",
          "Another lies in the north-east and the eastern Himalaya.",
        ],
        answer: "The Western Ghats and the north-east (eastern Himalaya)",
      },
      practiceSet: [
        { prompt: "What is an endemic species?", answer: "A species found naturally in only one area and nowhere else" },
        { prompt: "Give two causes of the loss of biodiversity.", answer: "Habitat loss and poaching (or over-use, pollution, forest fires)" },
        { prompt: "What is biodiversity?", answer: "The variety of plants, animals and micro-organisms living in an area" },
      ],
      pyqExampleId: "b76b7ee1-35b8-467e-bab8-1ac34005c2a0",
      traps: [
        {
          title: "Only one condition for a hot spot",
          body: "Richness alone is not enough. A hot spot needs both many endemic plants and a large loss of its natural vegetation.",
        },
        {
          title: "Counting all species instead of endemic ones",
          body: "The plant count is of endemic species, those found nowhere else, not of every plant in the region.",
        },
      ],
    },
  ],
};
