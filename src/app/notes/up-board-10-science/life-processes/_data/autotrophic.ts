import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_AUTOTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Autotrophic Nutrition and Photosynthesis",
  oneLineDefinition:
    "Green plants make their own food: chlorophyll traps sunlight, water is split and carbon dioxide taken in through the stomata is reduced to glucose, giving off oxygen.",
  whyItMatters:
    "12 questions. The difference between autotrophic and heterotrophic nutrition with examples is a long answer asked three times in 2025. Photosynthesis is the rest: notes on photosynthesis and chlorophyll (2026), completing its equation (2026), and MCQs on its events, requirements and equation, and on chlorophyll and guard cells (2025, 2026). A note on stomata came in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-modes",
      name: "Autotrophic and heterotrophic nutrition",
      intuition:
        "A plant is a kitchen that cooks its own food from air, water and sunlight. An animal has no kitchen: it must eat food that something else made.",
      definition:
        "- **Autotrophic nutrition:** the organism makes its own food from simple inorganic substances (carbon dioxide and water), using sunlight and chlorophyll. Autotrophs are the **producers**.\n" +
        "- **Heterotrophic nutrition:** the organism cannot make its own food and takes ready-made food from other organisms. Heterotrophs are **consumers** or decomposers.",
      table: {
        columns: ["Autotrophic", "Heterotrophic"],
        rows: [
          { cells: ["Makes its own food", "Depends on other organisms for food"] },
          { cells: ["Raw materials: CO₂ and water", "Takes in complex organic food"] },
          { cells: ["Needs sunlight and chlorophyll", "Needs neither"] },
          { cells: ["Producers in a food chain", "Consumers or decomposers"] },
          { cells: ["Green plants, some bacteria (cyanobacteria)", "Animals, humans, fungi, Cuscuta"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are green plants called producers?", answer: "They make food from inorganic substances, which other organisms then use" },
        { prompt: "Is a mushroom an autotroph or a heterotroph?", answer: "Heterotroph: it has no chlorophyll" },
        { prompt: "Name the raw materials of autotrophic nutrition.", answer: "Carbon dioxide and water" },
      ],
      pyqExampleId: "f6f80b8b-1240-425c-aa94-8588f1174085",
      traps: [
        {
          title: "Differences without examples",
          body: "\"Differentiate with examples\" wants at least one example of each, such as green plants and humans. A table with no examples loses marks.",
        },
        {
          title: "Unmatched rows",
          body: "Write each difference as a pair on the same feature (needs chlorophyll / does not). Two separate lists of facts are not a comparison.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslp-photosynthesis",
      name: "Photosynthesis",
      intuition:
        "A leaf is a solar-powered factory. Chlorophyll catches the light, the energy splits water, and the hydrogen from water is used to turn carbon dioxide into sugar. The oxygen from water is the leftover, released into the air.",
      definition:
        "- **Photosynthesis:** green plants make carbohydrates from carbon dioxide and water in the presence of sunlight and chlorophyll, releasing oxygen. It happens in the **chloroplasts**.\n" +
        "- **Requirements:** carbon dioxide (enters through stomata), water (absorbed by roots), sunlight and chlorophyll.\n" +
        "- **Three events:** (1) chlorophyll absorbs light energy; (2) light energy is converted to chemical energy and water molecules split into hydrogen and oxygen; (3) carbon dioxide is reduced to carbohydrates.\n" +
        "- **Chlorophyll** is the green pigment in chloroplasts. A variegated leaf (green and white) tested with iodine makes starch only in its green parts, which shows chlorophyll is needed.\n" +
        "- Extra glucose is stored as **starch**.",
      formula: {
        label: "Photosynthesis",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{Chlorophyll}]{\\text{Sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Count the oxygen atoms on each side of the photosynthesis equation to check it balances.",
        steps: [
          "Left: 6CO₂ gives 12 oxygen atoms and 12H₂O gives 12, so 24 in all.",
          "Right: C₆H₁₂O₆ has 6, 6O₂ has 12 and 6H₂O has 6, so 24 in all.",
          "Carbon (6 = 6) and hydrogen (24 = 12 + 12) also match, so the equation balances.",
        ],
        answer: "24 oxygen atoms on each side: balanced",
      },
      practiceSet: [
        { prompt: "Where in the cell does photosynthesis take place?", answer: "In the chloroplasts" },
        { prompt: "From which raw material does the oxygen released in photosynthesis come?", answer: "Water" },
        { prompt: "In what form do plants store extra glucose?", answer: "Starch" },
      ],
      pyqExampleId: "db1f83e3-2f7f-49e9-85d7-5ba57f6276f3",
      traps: [
        {
          title: "Mitochondria in place of chloroplasts",
          body: "Photosynthesis needs CHLOROPLASTS. Mitochondria are where respiration is completed; the MCQ on requirements swaps them.",
        },
        {
          title: "Photosynthesis and respiration mixed up",
          body: "Glucose + oxygen → carbon dioxide + water + energy is RESPIRATION, the reverse of photosynthesis. Photosynthesis needs sunlight and chlorophyll over the arrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-stomata",
      name: "Stomata",
      intuition:
        "Stomata are the leaf's doors. They open to let carbon dioxide in, and close when the plant needs to save water, because water vapour escapes through the same doors.",
      definition:
        "- **Stomata:** tiny pores in the epidermis of leaves. Each pore is surrounded by two kidney-shaped **guard cells**.\n" +
        "- **Opening and closing:** water flowing into the guard cells makes them swell and the pore opens; when they lose water they shrink and the pore closes. The plant closes them when it does not need carbon dioxide, to save water.",
      table: {
        columns: ["Function", "How"],
        rows: [
          { cells: ["Exchange of gases", "CO₂ enters for photosynthesis; O₂ leaves; respiration gases also pass"] },
          { cells: ["Transpiration", "Water is lost as vapour, which pulls water up and cools the plant"] },
        ],
      },
      practiceSet: [
        { prompt: "Which cells control the opening of stomata?", answer: "Guard cells" },
        { prompt: "What makes the stomatal pore open?", answer: "Water flowing into the guard cells, which swell" },
        { prompt: "Why do plants close their stomata?", answer: "To reduce loss of water when carbon dioxide is not needed" },
      ],
      pyqExampleId: "5a89f211-4c6d-429f-ab80-506974cc881b",
      traps: [
        {
          title: "Guard cells in animals",
          body: "Guard cells belong to stomata in leaves. The MCQ lists lung, liver and heart as traps.",
        },
        {
          title: "Swelling shuts the pore",
          body: "It is the other way round: swollen guard cells OPEN the pore; shrunken ones close it.",
        },
      ],
    },
  ],
};
