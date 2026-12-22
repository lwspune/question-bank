import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_AUTOTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Photosynthesis: How Green Plants Make Food",
  oneLineDefinition:
    "In photosynthesis a green plant uses sunlight, caught by chlorophyll, to turn carbon dioxide and water into glucose, and the oxygen it gives out comes from the water.",
  whyItMatters:
    "3 questions. The 2025 long answer asked what photosynthesis is, with a diagram. Two MCQs test the formula: the chemical formula of glucose (2024) and the source of the oxygen given out (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslp-photo-equation",
      name: "Photosynthesis and its equation",
      intuition:
        "Carbon dioxide from the air and water from the soil are cheap raw materials. Sunlight is the fuel, and chlorophyll is the solar panel that traps it. What comes out is glucose, a store of energy the plant can use later, with oxygen left over.",
      definition:
        "- **Photosynthesis:** the process by which green plants make carbohydrate (glucose) from carbon dioxide and water, in the presence of sunlight and chlorophyll, giving out oxygen.\n" +
        "- It is the **autotrophic** mode of nutrition.\n" +
        "- It happens in three events: (1) chlorophyll **absorbs light energy**; (2) light energy is changed to chemical energy and **water is split** into hydrogen and oxygen; (3) **carbon dioxide is reduced** to carbohydrate.\n" +
        "- Carbon dioxide enters the leaf through the **stomata**; water comes up from the roots through the **xylem**.\n" +
        "- Glucose is \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\). Extra glucose is stored as **starch**.\n" +
        "- In the long answer, draw a leaf section and label the chloroplasts, stomata and vein, with arrows for sunlight, carbon dioxide going in and oxygen coming out.",
      formula: {
        label: "Photosynthesis",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{chlorophyll}]{\\text{sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{CO}_2\\)", meaning: "carbon dioxide, from the air" },
          { symbol: "\\(\\text{H}_2\\text{O}\\)", meaning: "water, from the soil" },
          { symbol: "\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)", meaning: "glucose, the food made" },
          { symbol: "\\(\\text{O}_2\\)", meaning: "oxygen, given out" },
        ],
      },
      authoredExample: {
        prompt: "Two destarched potted plants are kept in sunlight, each under its own glass jar. Beside one plant a watch glass of potassium hydroxide is placed inside the jar. After some hours a leaf from each plant is tested with iodine. What will you see, and what does it prove?",
        steps: [
          "Destarching (keeping the plants in the dark) removes the old starch, so any starch found was made during the test.",
          "Potassium hydroxide absorbs carbon dioxide, so the air in that jar has none.",
          "The leaf from the jar without potassium hydroxide turns blue-black with iodine: it made starch.",
          "The leaf from the jar with potassium hydroxide does not turn blue-black: without carbon dioxide it made no starch.",
        ],
        answer: "Only the plant that had carbon dioxide made starch: carbon dioxide is needed for photosynthesis",
      },
      selfCheckExample: {
        prompt: "A destarched plant has one leaf covered on both sides with a strip of black paper across its middle. After a sunny day the leaf is tested with iodine. Which part stays pale, and why?",
        steps: [
          "The black paper stops light reaching the middle strip of the leaf.",
          "Without light, chlorophyll there has no energy to absorb, so no glucose and no starch is made.",
          "The uncovered parts get light, make starch and turn blue-black with iodine.",
        ],
        answer: "The covered strip stays pale: light is needed for photosynthesis",
      },
      practiceSet: [
        { prompt: "Which chemical absorbs carbon dioxide in a closed jar?", answer: "Potassium hydroxide" },
        { prompt: "Through which pores does carbon dioxide enter a leaf?", answer: "Stomata" },
        { prompt: "In what form is extra glucose stored in a plant?", answer: "Starch" },
        { prompt: "Which part of a plant cell holds chlorophyll?", answer: "Chloroplast" },
      ],
      pyqExampleId: "3f6de6ee-f12d-4593-9559-dbea30528d3c",
      traps: [
        {
          title: "Glucose mixed up with ethanol or benzene",
          body: "Glucose is \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\). \\(\\text{C}_2\\text{H}_5\\text{OH}\\) is ethanol (made in fermentation) and \\(\\text{C}_6\\text{H}_6\\) is benzene. An MCQ can put all three side by side.",
        },
        {
          title: "A bare arrow in the equation",
          body: "Write sunlight above the arrow and chlorophyll below it. Without the two conditions the equation is incomplete.",
        },
        {
          title: "No diagram in the long answer",
          body: "\"Describe with a suitable diagram\" gives marks for the labelled figure. Draw it, label chloroplast, stoma and vein, and show sunlight, carbon dioxide and oxygen with arrows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-raw-materials",
      name: "Where each substance comes from and goes",
      intuition:
        "Follow each ingredient. Carbon dioxide walks in through the leaf pores; water climbs up from the roots. Light splits the water. The hydrogen joins the carbon dioxide to build sugar, and the oxygen of the water is left over and leaves through the pores.",
      definition:
        "- The **oxygen** given out in photosynthesis comes from the **splitting of water**, not from carbon dioxide.\n" +
        "- **Carbon dioxide** supplies the carbon of glucose: it is **reduced** to carbohydrate.\n" +
        "- **Sunlight** supplies the energy, and **chlorophyll** absorbs it.\n" +
        "- The steps need not follow one another at once. **Desert plants** take in carbon dioxide at night, when their stomata are open, and use it in the day when light is available.",
      table: {
        columns: ["Substance", "How it gets in or out", "What happens to it"],
        rows: [
          { cells: ["Carbon dioxide", "Enters through the stomata", "Reduced to glucose"] },
          { cells: ["Water", "Comes up from the roots through the xylem", "Split into hydrogen and oxygen"] },
          { cells: ["Sunlight", "Absorbed by chlorophyll", "Gives the energy for the process"] },
          { cells: ["Oxygen", "Leaves through the stomata", "Given out as a by-product, from water"] },
        ],
      },
      practiceSet: [
        { prompt: "Which substance supplies the carbon of glucose in photosynthesis?", answer: "Carbon dioxide" },
        { prompt: "What does chlorophyll do in photosynthesis?", answer: "It absorbs light energy" },
        { prompt: "When do desert plants take in carbon dioxide?", answer: "At night" },
      ],
      pyqExampleId: "9aeab928-fc1a-4f81-943b-817cb53bd9a2",
      traps: [
        {
          title: "Oxygen from carbon dioxide",
          body: "Carbon dioxide has oxygen in it, so it looks like the source. It is not: the oxygen given out comes from water. Carbon dioxide is reduced and stays in the sugar.",
        },
        {
          title: "Chlorophyll or sunlight as the source",
          body: "Chlorophyll is a pigment that catches light, and sunlight is energy. Neither is a substance that is used up to give oxygen.",
        },
      ],
    },
  ],
};
