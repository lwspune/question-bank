import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_BIOGAS_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Energy Generation",
  title: "Biogas: The Three Steps from Dung to Methane",
  oneLineDefinition:
    "How bacteria in a digester turn cattle dung and other wastes into biogas, step by step, and what the gas is made of.",
  whyItMatters:
    "1 question, from 2026 (25 April, Shift I): the correct order of the three steps of biogas formation. The wrong options shuffle the same three words, so learn the order and what each step makes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-biogas",
      name: "Biogas: composition, plant and the three steps",
      intuition:
        "Big molecules must be cut small before bacteria can make gas from them. So one team of bacteria chops, a second team turns the pieces into acids, and only the last team, the methanogens, makes the fuel.",
      definition:
        "**Biogas** is a renewable fuel made by microbial fermentation. It is a mixture of **methane (50% to 60%)**, **CO₂ (30% to 40%)**, H₂S (0% to 3%) and traces of CO, N₂ and H₂. It is highly inflammable and burns with a **blue flame without smoke**.\n" +
        "- Raw material: plant, animal, domestic, farm, municipal and forest wastes; **cattle dung**, rich in cellulose, is the most common.\n" +
        "- Common plant models: **KVIC** and **IARI**. A plant has a **digester** (partly buried, of brick and cement or steel), a **gas holder** above it and a side **charge pit** for the dung.\n\n" +
        "Anaerobic digestion runs in three steps:\n" +
        "- **Hydrolysis (solubilization):** dung mixed with an **equal amount of water** makes a slurry. Hydrolytic bacteria such as *Clostridium* and *Pseudomonas* break carbohydrates to simple sugars, proteins to amino acids and lipids to fatty acids.\n" +
        "- **Acidogenesis:** acidogenic bacteria turn these into **formic acid, acetic acid, H₂ and CO₂**.\n" +
        "- **Methanogenesis:** methanogens such as **Methanobacterium** and **Methanococcus** turn acetate, H₂ and CO₂ into **methane**, CO₂ and water, for example \\(\\text{CH}_3\\text{COOH} \\rightarrow \\text{CH}_4 + \\text{CO}_2\\) and \\(\\text{CO}_2 + 4\\text{H}_2 \\rightarrow \\text{CH}_4 + 2\\text{H}_2\\text{O}\\).\n\n" +
        "The leftover sludge is used as **fertilizer**, and a biogas plant also improves village sanitation.",
      table: {
        columns: ["Step", "Bacteria", "What it makes"],
        rows: [
          { cells: ["1. Hydrolysis (solubilization)", "*Clostridium*, *Pseudomonas*", "Sugars, amino acids, fatty acids"] },
          { cells: ["2. Acidogenesis", "Acidogenic bacteria", "Formic acid, acetic acid, H₂, CO₂"] },
          { cells: ["3. Methanogenesis", "*Methanobacterium*, *Methanococcus*", "Methane, CO₂, water"] },
        ],
      },
      pyqExampleId: "e64be07b-5326-4cbd-abe8-b2af457a246f",
      selfCheckExample: {
        prompt: "Name the bacteria that work in the first step of biogas formation, and say what they make from proteins and from lipids.",
        steps: [
          "The first step is hydrolysis, done by hydrolytic bacteria such as *Clostridium* and *Pseudomonas*.",
          "Proteins are broken to amino acids.",
          "Lipids are broken to fatty acids.",
        ],
        answer: "*Clostridium* and *Pseudomonas*; amino acids from proteins and fatty acids from lipids.",
      },
      practiceSet: [
        { prompt: "Which gas makes up 50% to 60% of biogas?", answer: "Methane" },
        { prompt: "Name the two common models of biogas plant in India.", answer: "KVIC and IARI" },
        { prompt: "In what proportion is cattle dung mixed with water for the slurry?", answer: "Equal proportion" },
        { prompt: "What is the sludge left in the digester used for?", answer: "As a fertilizer" },
      ],
      traps: [
        {
          title: "Solubilization is the first step",
          body: "Solubilization is another name for **hydrolysis**, so it comes **first**. An option that opens with solubilization but puts methanogenesis second has the right first word and the wrong order.",
        },
        {
          title: "Methane comes last",
          body: "Acids must exist before methanogens can work, so the order is hydrolysis, then **acidogenesis**, then **methanogenesis**.",
        },
      ],
    },
  ],
};
