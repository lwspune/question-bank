import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Water",
  title: "Properties of Water: Why Water Is the Elixir of Life",
  oneLineDefinition:
    "The properties of water that make it the medium of life in plants: best solvent, neutral, high specific heat, cohesion, adhesion and surface tension, all from hydrogen bonds.",
  whyItMatters:
    "Two questions: the 2026 board paper asked the properties of water, and the exercise MCQ asks the cause of surface tension (cohesion).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-properties",
      name: "Properties of water",
      intuition:
        "Water makes up 90 to 95% of a plant cell. Almost everything special about it comes from one thing: its molecules hold on to each other by hydrogen bonds.",
      definition:
        "Water is the **elixir of life**: it forms 90 to 95% of most plant cells and keeps cells turgid and in shape. Lack of water is the main limit on plant productivity.\n\n" +
        "- It is a **liquid** at room temperature and the **best solvent** for most solutes, so it is the best **transporting medium** for minerals and food.\n" +
        "- Pure water is **inert** with **neutral pH**, the best aqueous medium for all biochemical reactions.\n" +
        "- It is an essential **raw material for photosynthesis**.\n" +
        "- It has high **specific heat**, high **heat of vaporization** and high **heat of fusion**, so it acts as a **thermal buffer**.\n" +
        "- It has strong **cohesive** (water to water) and **adhesive** (water to other surfaces) forces and high **surface tension**, so it rises easily in capillaries.\n\n" +
        "These properties are due to **hydrogen bonds** between water molecules.",
      table: {
        columns: ["Property", "Use to the plant"],
        rows: [
          { cells: ["Best solvent", "Carries minerals and food"] },
          { cells: ["High specific heat", "Thermal buffer"] },
          { cells: ["Cohesion and surface tension", "Water rises in capillaries"], pyqExampleId: "c5ba1d18-18f8-4b76-b5e7-c5948a1f1467" },
          { cells: ["Neutral, inert", "Medium for biochemical reactions"] },
        ],
      },
      pyqExampleId: "59ed0e8a-7862-470a-b0e6-ea808147f330",
      selfCheckExample: {
        prompt: "Why does a plant's leaf temperature not rise sharply on a hot afternoon?",
        steps: ["Water has a high specific heat and a high heat of vaporization.", "It absorbs heat and carries it away as it evaporates."],
        answer: "Water acts as a thermal buffer.",
      },
      practiceSet: [
        { prompt: "Surface tension is due to ...", answer: "Cohesion" },
        { prompt: "Which bonds give water its special properties?", answer: "Hydrogen bonds" },
        { prompt: "Name the attraction between water molecules and the xylem wall.", answer: "Adhesion (adhesive force)" },
      ],
      traps: [
        {
          title: "Cohesion like, adhesion unlike",
          body: "**Cohesion** is attraction between **like** molecules (water to water). **Adhesion** is attraction between **unlike** molecules (water to the wall).",
        },
      ],
    },
  ],
};
