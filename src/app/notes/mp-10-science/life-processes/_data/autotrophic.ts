import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_AUTOTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Photosynthesis and Stomata",
  oneLineDefinition:
    "Green plants make glucose from carbon dioxide and water, using sunlight caught by chlorophyll, and take in the carbon dioxide through stomata that guard cells open and close.",
  whyItMatters:
    "4 questions. The balanced equation of photosynthesis is a 2-mark answer asked in 2023 and again in 2024, and 2026 asked as a true or false whether chlorophyll is essential. The labelled diagram of an open and a closed stomatal pore was the 2024 long answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslp-photosynthesis",
      name: "Photosynthesis and its equation",
      intuition:
        "A leaf is a small food factory. Its raw materials are cheap and everywhere (carbon dioxide from the air, water from the soil), its power supply is sunlight, and chlorophyll is the machine that catches the light. The product is glucose, and oxygen is let out as a by-product.",
      definition:
        "- **Autotrophic nutrition:** the organism makes its own food from simple inorganic substances. Green plants do this by **photosynthesis**.\n" +
        "- **Raw materials:** carbon dioxide and water. **Needed:** sunlight and chlorophyll (in the chloroplasts). **Products:** glucose (a carbohydrate) and oxygen.\n" +
        "- The three events: (1) chlorophyll **absorbs light energy**; (2) light energy becomes chemical energy and water is **split** into hydrogen and oxygen; (3) carbon dioxide is **reduced** to carbohydrate.\n" +
        "- Extra glucose is stored in the plant as **starch**, a reserve of energy.\n" +
        "- Chlorophyll is essential: the white part of a variegated leaf has none, and it makes no starch.",
      formula: {
        label: "Photosynthesis (as the book writes it)",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{chlorophyll}]{\\text{sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{CO}_2\\)", meaning: "carbon dioxide, taken in through the stomata" },
          { symbol: "\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)", meaning: "glucose, the food made" },
          { symbol: "\\(\\text{O}_2\\)", meaning: "oxygen, given out" },
        ],
      },
      authoredExample: {
        prompt: "A potted plant with variegated leaves (green and white patches) is kept in the dark for three days, then placed in sunlight for six hours. One leaf is boiled in alcohol and dipped in iodine solution. Which parts turn blue-black, and what does this show?",
        steps: [
          "Three days in the dark use up the starch already in the leaves, so any starch found later was made in the sunlight.",
          "Boiling in alcohol removes the green colour so that the iodine colour can be seen.",
          "Iodine turns blue-black where there is starch. Only the parts that were green turn blue-black; the white patches stay pale.",
          "The white patches have no chlorophyll, so they made no starch.",
        ],
        answer: "Only the green parts turn blue-black: chlorophyll is essential for photosynthesis",
      },
      selfCheckExample: {
        prompt: "In the equation of photosynthesis, which substances are the raw materials, which are the products, and what is written over and under the arrow?",
        steps: [
          "Raw materials (left side): carbon dioxide and water.",
          "Products (right side): glucose, oxygen and some water.",
          "Over and under the arrow: the two conditions, sunlight and chlorophyll.",
        ],
        answer: "Raw materials CO₂ and H₂O; products glucose, O₂ and H₂O; conditions sunlight and chlorophyll",
      },
      practiceSet: [
        { prompt: "In what form do plants store extra glucose?", answer: "Starch" },
        { prompt: "Which pigment absorbs light energy for photosynthesis?", answer: "Chlorophyll" },
        { prompt: "Which gas does a leaf give out in sunlight?", answer: "Oxygen" },
        { prompt: "True or false: the white part of a variegated leaf makes starch.", answer: "False: it has no chlorophyll" },
      ],
      pyqExampleId: "ef263ca6-7677-438b-bebc-c981b98d9c0a",
      traps: [
        {
          title: "Leaving the conditions off the arrow",
          body: "\"Write the equation of photosynthesis\" wants sunlight and chlorophyll written on the arrow. A bare arrow loses part of the marks.",
        },
        {
          title: "Oxygen as a raw material",
          body: "Oxygen is a PRODUCT of photosynthesis. The raw materials are carbon dioxide and water.",
        },
        {
          title: "Oxygen thought to come from carbon dioxide",
          body: "The oxygen given out comes from the splitting of water. Carbon dioxide is reduced to carbohydrate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-stomata",
      name: "Stomata and guard cells",
      intuition:
        "Each stoma is a door in the leaf skin with two bean-shaped guards. When the guards are full of water they bow apart and the door opens; when they lose water they go limp and the door shuts. Shutting saves water on a hot day.",
      definition:
        "- **Stomata:** tiny pores on the surface of a leaf. Gases are exchanged through them: carbon dioxide goes in for photosynthesis.\n" +
        "- Each pore lies between two kidney-shaped **guard cells**, which have chloroplasts.\n" +
        "- **Opening:** water flows into the guard cells, they swell and the pore opens.\n" +
        "- **Closing:** the guard cells lose water and shrink, and the pore closes. The plant closes its stomata when it does not need carbon dioxide, so that it loses less water.\n" +
        "- Draw two sketches side by side and label in each: guard cells, stomatal pore, chloroplast, nucleus and the epidermal cells around them.",
      table: {
        columns: ["Point", "Open stomatal pore", "Closed stomatal pore"],
        rows: [
          { cells: ["Water in guard cells", "Water flows in", "Water flows out"] },
          { cells: ["Shape of guard cells", "Swollen and curved apart", "Shrunken and close together"] },
          { cells: ["Pore", "Wide open", "Shut"] },
          { cells: ["What it allows", "Carbon dioxide in, oxygen and water vapour out", "Saves water"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the cells that open and close a stoma.", answer: "Guard cells" },
        { prompt: "What makes a stomatal pore open?", answer: "Water flowing into the guard cells, which swell" },
        { prompt: "Which gas enters a leaf through the stomata for photosynthesis?", answer: "Carbon dioxide" },
      ],
      pyqExampleId: "0c6f35a9-2bd2-4edf-80a7-67a28cc43c49",
      traps: [
        {
          title: "Swelling closes the pore",
          body: "It is the other way round: guard cells that SWELL open the pore, and guard cells that SHRINK close it.",
        },
        {
          title: "One sketch for two states",
          body: "The question asks for both an open and a closed pore. Two labelled sketches are needed, each with guard cells, pore and chloroplasts named.",
        },
      ],
    },
  ],
};
