import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Respiration: Releasing Energy from Glucose",
  oneLineDefinition:
    "Respiration breaks glucose down inside cells to release energy, which is stored as ATP; with oxygen the breakdown is complete, and without it yeast makes ethanol and muscles make lactic acid.",
  whyItMatters:
    "10 questions. Short answers asked what glycolysis is (2024), to define respiration (2025) and what fermentation is, with its equation (2026). The MCQs ask the energy currency (2025), the cellular fuel and where fermentation happens (2026), the respiratory organ of fish (2026), and the organs and a disease of the human respiratory system (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslp-glucose-pathways",
      name: "Breaking glucose down, with and without oxygen",
      intuition:
        "Every route starts the same way: glucose, a six-carbon sugar, is cut into two three-carbon pieces called pyruvate. What happens to pyruvate then depends on oxygen. With plenty of oxygen it is burnt right down to carbon dioxide and water, giving lots of energy; without oxygen it is only half used.",
      definition:
        "- **Respiration:** the breakdown of food (glucose) in the cells, with or without oxygen, to release energy.\n" +
        "- **Step 1, glycolysis:** in the **cytoplasm**, glucose (6 carbon) is broken into two molecules of **pyruvate** (3 carbon). It needs no oxygen and gives a little energy.\n" +
        "- **Aerobic respiration:** with oxygen, in the **mitochondria**, pyruvate is broken into carbon dioxide and water. Much more energy is released.\n" +
        "- **Anaerobic respiration in yeast (fermentation):** without oxygen, pyruvate becomes **ethanol** and carbon dioxide.\n" +
        "- **Lack of oxygen in muscles:** pyruvate becomes **lactic acid**. Lactic acid building up after sudden hard work causes **cramps**.",
      formula: {
        label: "Aerobic respiration (overall)",
        latex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\xrightarrow{\\text{mitochondria}} 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energy}",
        symbols: [
          { symbol: "\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)", meaning: "glucose, the fuel" },
          { symbol: "\\(\\text{O}_2\\)", meaning: "oxygen, taken in by breathing" },
          { symbol: "\\(\\text{CO}_2\\)", meaning: "carbon dioxide, breathed out" },
        ],
      },
      authoredExample: {
        prompt: "A boy runs fast up a long flight of stairs and gets a cramp in his leg muscles. Explain the cramp in terms of respiration.",
        steps: [
          "Sudden hard work makes the muscles need energy faster than oxygen can reach them.",
          "Glucose is still broken into pyruvate in the cytoplasm.",
          "With too little oxygen, pyruvate is turned into lactic acid instead of carbon dioxide and water.",
          "Lactic acid builds up in the muscle and causes the cramp.",
        ],
        answer: "Lack of oxygen makes the muscle cells form lactic acid, whose build-up causes the cramp",
      },
      selfCheckExample: {
        prompt: "Fill in the table in words: for aerobic respiration and for yeast, give where pyruvate is broken down and what it gives.",
        steps: [
          "Aerobic: in the mitochondria; pyruvate gives carbon dioxide and water, and a lot of energy.",
          "Yeast: in the cytoplasm, with no oxygen; pyruvate gives ethanol and carbon dioxide, and less energy.",
        ],
        answer: "Aerobic: mitochondria, CO₂ + water; yeast: cytoplasm, ethanol + CO₂",
      },
      practiceSet: [
        { prompt: "Where in the cell does glycolysis take place?", answer: "In the cytoplasm" },
        { prompt: "Which acid builds up in tired muscles?", answer: "Lactic acid" },
        { prompt: "Which releases more energy: aerobic or anaerobic respiration?", answer: "Aerobic respiration" },
        { prompt: "Name the alcohol that yeast makes without oxygen.", answer: "Ethanol" },
      ],
      pyqExampleId: "28b69b1d-6cbc-4ece-81a1-228945e73795",
      traps: [
        {
          title: "Fermentation needs oxygen",
          body: "Fermentation is ANAEROBIC: it happens without oxygen. Its products are ethanol and carbon dioxide, not water.",
        },
        {
          title: "Glycolysis in the mitochondria",
          body: "Glycolysis, the first step, happens in the CYTOPLASM. Only the aerobic breakdown of pyruvate happens in the mitochondria.",
        },
        {
          title: "Respiration confused with breathing",
          body: "Breathing only moves air in and out. Respiration is the breakdown of glucose in the cells. A definition must say \"food broken down in cells to release energy\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-atp-fuel",
      name: "ATP, the energy currency, and glucose, the fuel",
      intuition:
        "Glucose is like a big note of money that is hard to spend in small shops. The cell changes it into small coins, ATP, which it can spend anywhere: making muscles move, building proteins, sending nerve signals.",
      definition:
        "- **Glucose** is the **cellular fuel**: it is the food broken down in respiration.\n" +
        "- The energy released is used at once to make **ATP** (adenosine triphosphate) from **ADP** and inorganic phosphate.\n" +
        "- When the cell needs energy, ATP is broken with water and releases a fixed amount of energy. So ATP is the **energy currency** of the cell.\n" +
        "- ATP powers muscle contraction, protein making and the passing of nerve impulses.",
      table: {
        columns: ["Molecule", "What it is", "Its role"],
        rows: [
          { cells: ["Glucose", "A six-carbon sugar", "The fuel broken down in respiration"] },
          { cells: ["Pyruvate", "A three-carbon molecule", "Formed from glucose in the cytoplasm"] },
          { cells: ["ADP", "Adenosine diphosphate", "Turned into ATP using energy from respiration"] },
          { cells: ["ATP", "Adenosine triphosphate", "Energy currency: spent to drive the cell's work"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the full form of ATP?", answer: "Adenosine triphosphate" },
        { prompt: "ATP is made from which molecule and phosphate?", answer: "ADP" },
        { prompt: "Give one job in the body that uses ATP.", answer: "Muscle contraction (or making proteins, or nerve impulses)" },
      ],
      pyqExampleId: "b9c21088-8418-46cf-a7ca-7d3c3b112b1a",
      traps: [
        {
          title: "ADP as the energy currency",
          body: "ADP is the molecule ATP is made FROM. The energy currency is ATP. \"DTP\" is not a molecule of this chapter at all.",
        },
        {
          title: "Fat or protein as the cellular fuel",
          body: "The fuel named in this chapter is glucose. Fats and proteins can give energy too, but the answer to \"cellular fuel\" is glucose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-breathing-organs",
      name: "Respiratory organs in humans and fish",
      intuition:
        "Respiration in the cells needs oxygen brought in and carbon dioxide taken away. Land animals breathe air into lungs; fish pass water over gills. Since water holds far less oxygen than air, a fish must breathe much faster.",
      definition:
        "- The exchange of gases, taking oxygen in from outside for the cells and removing carbon dioxide, is part of respiration. Inhalation and exhalation are only the two steps of breathing.\n" +
        "- **Human respiratory system:** nostrils → nasal cavity → pharynx → larynx → trachea (windpipe) → bronchi → bronchioles → **alveoli** in the lungs.\n" +
        "- Fine hairs and mucus in the nose filter the air. **Rings of cartilage** keep the air passage from collapsing.\n" +
        "- The alveoli are tiny balloon-like sacs with a rich supply of blood vessels. Spread out, their surface would cover about 80 m², which makes gas exchange fast.\n" +
        "- Oxygen is carried by **haemoglobin** in the red blood cells.\n" +
        "- **Fish** take in oxygen dissolved in water through their **gills**.\n" +
        "- **Pneumonia** is an infection of the lungs, so it is a disease of the respiratory system.",
      table: {
        columns: ["Organism", "Breathing organ", "Medium"],
        rows: [
          { cells: ["Human beings", "Lungs (alveoli)", "Air"] },
          { cells: ["Fish", "Gills", "Water with dissolved oxygen"] },
          { cells: ["Plants", "Stomata, lenticels and the surface of roots", "Air"] },
        ],
      },
      practiceSet: [
        { prompt: "What stops the windpipe from collapsing?", answer: "Rings of cartilage" },
        { prompt: "In which tiny sacs of the lungs are gases exchanged?", answer: "The alveoli" },
        { prompt: "Which pigment carries oxygen in human blood?", answer: "Haemoglobin" },
        { prompt: "Why does a fish breathe faster than a land animal?", answer: "Water holds much less oxygen than air" },
      ],
      pyqExampleId: "4759d3da-ad37-45db-964d-829210a72da2",
      traps: [
        {
          title: "Trachea as the breathing organ of fish",
          body: "The trachea is the human windpipe. Fish have no lungs and no trachea: they breathe through gills.",
        },
        {
          title: "Inhalation given for the whole exchange",
          body: "Inhalation is only breathing in. Taking oxygen to the cells AND removing carbon dioxide together is respiration.",
        },
        {
          title: "Diseases of other systems",
          body: "Diabetes is a hormone disorder, diarrhoea affects the gut and malaria is spread by mosquitoes into the blood. Only pneumonia, a lung infection, belongs to the respiratory system.",
        },
      ],
    },
  ],
};
