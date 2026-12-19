import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_EMULSIONS_NOTE: SubtopicNote = {
  subtopicName: "Emulsions",
  title: "Emulsions: Oil in Water, Water in Oil, Emulsifiers",
  oneLineDefinition:
    "An emulsion is one liquid dispersed in another it does not mix with; milk is oil (fat) in water, butter and cold cream are water in oil; an emulsifier such as soap stabilises it.",
  whyItMatters:
    "3 questions, all MCQs: one each from 2024, 2025 and 2026. The 2024 one asks what milk is, and 2025 and 2026 both ask which substance is an emulsifier (soap both times).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-emulsions",
      name: "Types of emulsion and emulsifiers",
      intuition:
        "Oil and water shaken together separate again. A soap molecule has an oil-loving tail and a water-loving head, so it sits between the two liquids and stops the droplets joining up.",
      definition:
        "- **Oil in water (O/W):** oil is the dispersed phase, water the medium. Milk (fat in water), vanishing cream.\n" +
        "- **Water in oil (W/O):** water dispersed in oil. Butter, cold cream, cod liver oil.\n" +
        "- **Emulsifier (emulsifying agent):** stabilises the emulsion by forming a film round the droplets. O/W: soaps, detergents, proteins (casein in milk), gums. W/O: heavy metal salts of fatty acids, long-chain alcohols.\n" +
        "- Soap cleans by emulsifying grease into water.",
      table: {
        columns: ["Type", "Examples", "Emulsifier"],
        rows: [
          { cells: ["Oil in water", "Milk, vanishing cream", "Soap, casein, gum"] },
          { cells: ["Water in oil", "Butter, cold cream", "Long-chain alcohols, metal soaps"] },
        ],
      },
      practiceSet: [
        { prompt: "Which protein stabilises milk?", answer: "Casein" },
        { prompt: "Is cold cream an oil-in-water or a water-in-oil emulsion?", answer: "Water in oil" },
        { prompt: "How does soap remove grease from cloth?", answer: "It emulsifies the grease so water can carry it away" },
      ],
      pyqExampleId: "03848fce-6d99-4b5c-9f78-c05fb1a0e8b5",
      traps: [
        {
          title: "Milk as water in fat",
          body: "Milk is FAT dispersed in WATER (oil in water). Butter is the water-in-oil one.",
        },
        {
          title: "Oil or salt as the emulsifier",
          body: "Oil is one of the two liquids, and salt does nothing to hold them together. The emulsifier is soap (or a detergent).",
        },
      ],
    },
  ],
};
