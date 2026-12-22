import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_AUTOTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Autotrophic Nutrition: Photosynthesis and Stomata",
  oneLineDefinition:
    "Green plants are autotrophs: using sunlight caught by chlorophyll, they turn carbon dioxide from the air and water from the soil into glucose, and give out oxygen.",
  whyItMatters:
    "4 questions. The 2024 long answer was set here both ways: the events of photosynthesis with a labelled leaf section, or the opening and closing of stomata with a diagram of an open and a closed pore. The same year an MCQ asked which cells open and close the pore, and in 2026 a short answer gave the photosynthesis equation and asked for the name and formula of the missing product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslp-light-to-sugar",
      name: "Photosynthesis in three events",
      intuition:
        "Think of a leaf as a small solar kitchen. Sunlight is the fuel, water and carbon dioxide are the raw materials, and chlorophyll is the cook. The meal it makes is glucose, and oxygen is let out as a by-product.",
      definition:
        "- **Autotrophs** (green plants) make their own food from simple raw materials. The process is **photosynthesis**.\n" +
        "- **Raw materials:** carbon dioxide (from the air, through the stomata) and water (from the soil, through the roots). **Conditions:** sunlight and chlorophyll.\n" +
        "- **Event 1:** chlorophyll absorbs light energy.\n" +
        "- **Event 2:** light energy is changed into chemical energy, and water molecules are split into hydrogen and oxygen.\n" +
        "- **Event 3:** carbon dioxide is reduced to carbohydrates.\n" +
        "- The three events need not follow one another at once. Desert plants take in carbon dioxide at night and use the light energy trapped by day.\n" +
        "- Glucose not used at once is stored as **starch**, the plant's energy reserve.",
      formula: {
        label: "Equation of photosynthesis",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{chlorophyll}]{\\text{sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)", meaning: "glucose, the food made" },
          { symbol: "\\(\\text{O}_2\\)", meaning: "oxygen, given out as a by-product" },
        ],
      },
      authoredExample: {
        prompt: "A cactus keeps its stomata shut through the hot day and opens them only at night. Explain how it can still make food.",
        steps: [
          "Keeping the stomata shut by day saves water in the desert heat.",
          "At night the stomata open and the plant takes in carbon dioxide.",
          "It stores the carbon dioxide as an intermediate substance.",
          "By day chlorophyll absorbs sunlight, and that energy is used on the stored intermediate to make carbohydrate.",
        ],
        answer: "The events of photosynthesis need not happen together: carbon dioxide is taken in at night and used with the light energy trapped during the day",
      },
      selfCheckExample: {
        prompt: "A croton plant with green and white patches on its leaves is kept in the dark for three days, then in sunlight for six hours. A leaf is boiled in alcohol and tested with iodine. Which part turns blue-black, and what does that prove?",
        steps: [
          "The days in the dark use up the starch already in the leaf.",
          "In sunlight only the green parts, which have chlorophyll, can make food, and the extra food is stored as starch.",
          "Iodine turns starch blue-black, so only the parts that were green turn blue-black.",
        ],
        answer: "Only the green patches turn blue-black, so chlorophyll is needed for photosynthesis",
      },
      practiceSet: [
        { prompt: "Name the pigment that absorbs light energy in a leaf.", answer: "Chlorophyll" },
        { prompt: "In photosynthesis, which substance is split into hydrogen and oxygen?", answer: "Water" },
        { prompt: "Is carbon dioxide oxidised or reduced in photosynthesis?", answer: "Reduced, to carbohydrate" },
        { prompt: "In what form does a plant store the food it does not use at once?", answer: "Starch" },
      ],
      pyqExampleId: "490596d0-0984-45c9-b6cf-451caca32a86",
      traps: [
        {
          title: "Oxygen thought to come from carbon dioxide",
          body: "The oxygen a plant gives out comes from the splitting of WATER in the second event. Carbon dioxide is the substance that is reduced to make glucose.",
        },
        {
          title: "Equation with no conditions",
          body: "Write sunlight and chlorophyll on the arrow. An equation with a bare arrow loses a mark, because those two are what make the reaction run.",
        },
        {
          title: "Leaf section drawn with no labels",
          body: "For the cross-section of a leaf, the marks are in the labels: cuticle, upper epidermis, palisade cells with chloroplasts, spongy cells, vascular bundle, lower epidermis, stoma and guard cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslp-guard-cell-pore",
      name: "Guard cells and the stomatal pore",
      intuition:
        "Hold two long balloons side by side and pump water into both: they puff up, bow outwards and leave a gap between them. Let the water out and they sag together, closing the gap. The two guard cells round a stoma behave the same way.",
      definition:
        "- **Stomata** are tiny pores on the surface of a leaf. A huge amount of gas exchange for photosynthesis happens through them.\n" +
        "- Each pore is surrounded by two **guard cells**, which open and close it.\n" +
        "- **Opening:** water flows into the guard cells, they swell, and the pore opens.\n" +
        "- **Closing:** the guard cells lose water and shrink, and the pore closes.\n" +
        "- Much water can be lost through open stomata, so the plant closes them when it does not need carbon dioxide for photosynthesis.",
      table: {
        columns: ["Point", "Open stoma", "Closed stoma"],
        rows: [
          { cells: ["Water in the guard cells", "Water flows in", "Water flows out"] },
          { cells: ["Shape of the guard cells", "Swollen", "Shrunken"] },
          { cells: ["The pore", "Wide", "A narrow slit, shut"] },
          { cells: ["Effect", "Carbon dioxide enters for photosynthesis", "Loss of water is cut down"] },
        ],
      },
      practiceSet: [
        { prompt: "What makes a guard cell swell?", answer: "Water flowing into it" },
        { prompt: "Why does a plant close its stomata when it does not need carbon dioxide?", answer: "To cut down the loss of water through the pores" },
        { prompt: "Through which pores does carbon dioxide enter a leaf?", answer: "The stomata" },
      ],
      pyqExampleId: "8f35b763-daf8-40e5-bb1a-8705922f6776",
      traps: [
        {
          title: "Chloroplasts named as the door",
          body: "Guard cells do contain chloroplasts, but the job of opening and closing the pore belongs to the GUARD CELLS themselves. Xylem and phloem are inside the vein, not at the pore.",
        },
        {
          title: "Swelling and shrinking reversed",
          body: "Swollen guard cells mean an OPEN pore; shrunken guard cells mean a closed one. Write it the other way round and the whole answer is wrong.",
        },
      ],
    },
  ],
};
