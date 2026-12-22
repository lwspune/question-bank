import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_CONDITIONS_NOTE: SubtopicNote = {
  subtopicName: "Conditions for Growth",
  title: "Conditions for Growth: Water, Nutrients, Temperature, Oxygen, Light",
  oneLineDefinition:
    "The environmental and physiological conditions a plant needs to grow, and the one job the book gives each of them.",
  whyItMatters:
    "1 question, from the 21 April 2026 Shift II paper: pick the incorrect statement from four lines about water, microelements, temperature and oxygen. Each line is one sentence of the book, so knowing each condition's job is the whole page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-conditions",
      name: "What each condition does",
      intuition:
        "Think of a seed in a pot. Without water its cells go limp; without minerals it turns yellow; in a cold room or a hot one it hardly grows; with no air in the soil its roots cannot respire; in the dark it cannot make food. Each condition does one clear job.",
      definition:
        "Growth needs **water, nutrients, temperature, oxygen, the carbon to nitrogen ratio, gravity, light and growth hormones**. The book explains the chief ones:\n\n" +
        "- **Water** is the essential part of protoplasm, keeps the cell **turgid** and is the medium for biochemical reactions.\n" +
        "- **Microelements and macroelements** are both needed for proper growth.\n" +
        "- The **optimum temperature** lies between **25 and 35 °C**.\n" +
        "- **Oxygen** is needed for **respiration** and the release of energy.\n" +
        "- **Light** is needed for seed germination and photosynthesis.\n" +
        "- **Gravity** decides the direction in which shoot and root grow.",
      table: {
        columns: ["Condition", "Its role in growth"],
        rows: [
          { cells: ["Water", "Keeps cells turgid; medium for reactions"] },
          { cells: ["Micro and macro elements", "Nutrients needed for proper growth"] },
          { cells: ["Temperature", "Optimum range 25 to 35 °C"] },
          { cells: ["Oxygen", "Respiration and release of energy"] },
          { cells: ["Light", "Seed germination and photosynthesis"] },
          { cells: ["Gravity", "Direction of growth of shoot and root"] },
        ],
      },
      pyqExampleId: "e05d124c-7141-4437-88a4-a4787276f9bc",
      selfCheckExample: {
        prompt: "A seedling's roots sit in waterlogged soil with no air spaces, and it stops growing though water and minerals are plenty. Which condition is missing, and why does it matter?",
        steps: [
          "Waterlogging pushes air out of the soil, so the roots get no oxygen.",
          "Without oxygen the root cells cannot respire and release energy for growth.",
        ],
        answer: "Oxygen; it is needed for respiration and the release of energy.",
      },
      practiceSet: [
        { prompt: "What is the optimum temperature range for plant growth?", answer: "25 to 35 °C" },
        { prompt: "Which condition decides whether a root grows down and a shoot grows up?", answer: "Gravitational force" },
        { prompt: "Which condition keeps the cell turgid?", answer: "Water" },
        { prompt: "Are microelements needed for proper growth?", answer: "Yes. Both micro and macro elements are needed" },
      ],
      traps: [
        {
          title: "Micro does not mean optional",
          body: "Microelements are needed only in **traces**, so a hurried student accepts that a plant grows well without them. It does not: without them the plant shows deficiency symptoms. Small amount, still essential.",
        },
      ],
    },
  ],
};
