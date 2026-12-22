import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_PHOTOSYNTHESIS_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Photosynthesis and Stomata",
  oneLineDefinition:
    "Green plants make carbohydrates from carbon dioxide and water using sunlight and chlorophyll; they take in carbon dioxide through stomata, tiny pores opened and closed by guard cells.",
  whyItMatters:
    "2 questions. In 2023 the paper showed an open and a closed stoma and asked which allows more gas exchange, with the names of the guard cell and pore. In 2025 it asked the events of photosynthesis in the right order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktslp-photo-steps",
      name: "What happens in photosynthesis",
      intuition:
        "A leaf is a solar-powered kitchen. Chlorophyll catches the light, the light energy is turned into chemical energy, water is split, and that energy is used to build sugar from carbon dioxide.",
      definition:
        "- **Autotrophs** make their own food. Their carbon and energy needs are met by **photosynthesis**.\n" +
        "- Raw materials: **carbon dioxide** and **water**. Needed: **sunlight** and **chlorophyll** (in the chloroplasts, the green dots in leaf cells).\n" +
        "- **The events, in order:**\n" +
        "- (1) Absorption of light energy by chlorophyll.\n" +
        "- (2) Conversion of light energy to chemical energy, and splitting of water molecules into hydrogen and oxygen.\n" +
        "- (3) Reduction of carbon dioxide to carbohydrates.\n" +
        "- These steps need not follow one another at once: desert plants take in carbon dioxide at night and use the light energy absorbed in the day.\n" +
        "- Carbohydrates not used at once are stored as **starch**, the plant's energy reserve.",
      formula: {
        label: "Overall equation of photosynthesis",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{sunlight}]{\\text{chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Two healthy potted plants, both kept in the dark first, are put under separate air-tight bell jars in sunlight. A watch glass of potassium hydroxide is placed beside one plant only. Later a leaf from each is tested with iodine. Which leaf shows starch, and what does the result prove?",
        steps: [
          "Keeping the plants in the dark first uses up the starch already in their leaves.",
          "Potassium hydroxide absorbs carbon dioxide, so the plant beside it has no carbon dioxide in its jar.",
          "The other plant still has carbon dioxide and light, so it makes starch; its leaf turns blue-black with iodine.",
          "The leaf from the jar with potassium hydroxide shows little or no starch.",
        ],
        answer: "Only the leaf from the jar without potassium hydroxide shows starch: carbon dioxide is needed for photosynthesis",
      },
      practiceSet: [
        { prompt: "In which cell organelles is chlorophyll found?", answer: "Chloroplasts" },
        { prompt: "In what form do plants store carbohydrates they do not use at once?", answer: "Starch" },
        { prompt: "When do desert plants take in carbon dioxide?", answer: "At night" },
      ],
      pyqExampleId: "a5ec6a2c-392a-45be-9b36-45bec4c8ac2d",
      traps: [
        {
          title: "Splitting of water put first",
          body: "Light must be absorbed and turned into chemical energy before water can be split. The first event is always the absorption of light by chlorophyll.",
        },
        {
          title: "Oxygen said to come from carbon dioxide",
          body: "The oxygen given out comes from the splitting of water molecules. Carbon dioxide is reduced to carbohydrate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-stomata",
      name: "Stomata and guard cells",
      intuition:
        "A stoma is a door in the leaf skin with two bean-shaped guards. When the guards fill with water they bend apart and the door opens; when they lose water the door shuts.",
      definition:
        "- **Stomata** are tiny pores on the surface of leaves. Massive amounts of gas exchange for photosynthesis take place through them.\n" +
        "- Each pore is bordered by two **guard cells**. The guard cells **swell** when water flows into them, and the pore **opens**. When they **shrink**, the pore **closes**.\n" +
        "- Large amounts of water can also be lost through open stomata, so the plant closes them when it does not need carbon dioxide.",
      table: {
        columns: ["State", "Guard cells", "Gas exchange"],
        rows: [
          { cells: ["Open stomatal pore", "Swollen, full of water", "Large: carbon dioxide in, oxygen and water vapour out"] },
          { cells: ["Closed stomatal pore", "Shrunk, lost water", "Very little; water loss is cut"] },
        ],
      },
      practiceSet: [
        { prompt: "What makes guard cells swell?", answer: "Water flowing into them" },
        { prompt: "Why does a plant close its stomata when it does not need carbon dioxide?", answer: "To stop losing large amounts of water through them" },
        { prompt: "Name the gas a leaf takes in through its stomata for photosynthesis.", answer: "Carbon dioxide" },
      ],
      pyqExampleId: "d3cf4b88-69af-48d0-98c4-46f8f042a26b",
      traps: [
        {
          title: "Guard cell and pore named the other way round",
          body: "The guard cells are the two bean-shaped cells. The stomatal pore is the gap between them. Read the label line in the figure to see which it points to.",
        },
        {
          title: "The function of the guard cell left vague",
          body: "Say exactly what guard cells do: they open and close the pore by swelling with water and shrinking.",
        },
      ],
    },
  ],
};
