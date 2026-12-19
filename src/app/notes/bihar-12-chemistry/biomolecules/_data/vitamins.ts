import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_VITAMINS_NOTE: SubtopicNote = {
  subtopicName: "Vitamins",
  title: "Vitamins: Names, Solubility and Deficiency Diseases",
  oneLineDefinition:
    "Vitamins A, D, E and K dissolve in fat and are stored in the body; the B group and C dissolve in water and must be taken regularly; each vitamin has a chemical name and a deficiency disease to learn.",
  whyItMatters:
    "7 questions, all MCQs and the busiest page of the chapter: three from 2023, one from 2024, one from 2025 and two from 2026. They ask which vitamins dissolve in water (2023 and 2025), the chemical names of vitamin A and riboflavin, the vitamin for blood clotting, the result of vitamin E deficiency, and the metal in vitamin B₁₂.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-vitamin-names",
      name: "Chemical names and solubility",
      intuition:
        "Split the vitamins into two groups and the MCQs get easy: A, D, E, K (remember 'ADEK') dissolve in fat; B and C dissolve in water and are washed out in urine, so the diet must keep supplying them.",
      definition:
        "- **Fat soluble:** A, D, E, K; stored in liver and fat tissue.\n" +
        "- **Water soluble:** B group and C; not stored (except B₁₂).\n" +
        "- Chemical names: A retinol, B₁ thiamine, B₂ riboflavin, B₆ pyridoxine, B₁₂ cyanocobalamin, C ascorbic acid, D calciferol, E tocopherol, K phylloquinone.\n" +
        "- **Vitamin B₁₂** contains **cobalt** (chlorophyll has magnesium, haemoglobin iron).",
      table: {
        columns: ["Vitamin", "Chemical name", "Soluble in"],
        rows: [
          { cells: ["A", "Retinol", "Fat"] },
          { cells: ["B₁", "Thiamine", "Water"] },
          { cells: ["B₂", "Riboflavin", "Water"] },
          { cells: ["B₁₂", "Cyanocobalamin (has Co)", "Water"] },
          { cells: ["C", "Ascorbic acid", "Water"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the chemical name of vitamin C?", answer: "Ascorbic acid" },
        { prompt: "Is vitamin D soluble in water or in fat?", answer: "Fat" },
        { prompt: "Which vitamin is called thiamine?", answer: "Vitamin B₁" },
      ],
      pyqExampleId: "9b548ca0-82c5-4e24-ad41-6d000a14f386",
      traps: [
        {
          title: "Vitamin A or D as water soluble",
          body: "A, D, E and K are FAT soluble. Only the B group and C dissolve in water.",
        },
        {
          title: "Iron in vitamin B₁₂",
          body: "Vitamin B₁₂ is a cobalt complex. Iron is the metal of haemoglobin.",
        },
        {
          title: "Riboflavin as B₁",
          body: "Riboflavin is B₂. B₁ is thiamine and B₆ is pyridoxine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcbm-vitamin-deficiency",
      name: "Sources and deficiency diseases",
      intuition:
        "Pair every vitamin with one disease. The board asks the pair in either direction: the disease of a vitamin, or the vitamin behind a disease.",
      definition:
        "- **A:** night blindness, xerophthalmia (hardening of the cornea).\n" +
        "- **B₁:** beri-beri. **B₂:** cheilosis (cracked lips). **B₁₂:** pernicious anaemia.\n" +
        "- **C:** scurvy (bleeding gums).\n" +
        "- **D:** rickets in children, osteomalacia in adults.\n" +
        "- **E:** fragile red blood cells, muscular weakness, loss of fertility (sterility).\n" +
        "- **K:** blood takes longer to clot (it is needed to make prothrombin).",
      table: {
        columns: ["Vitamin", "Source", "Deficiency disease"],
        rows: [
          { cells: ["A", "Fish liver oil, carrots", "Night blindness"] },
          { cells: ["B₁", "Yeast, cereals", "Beri-beri"] },
          { cells: ["C", "Citrus fruits, amla", "Scurvy"] },
          { cells: ["D", "Sunlight, fish, egg yolk", "Rickets"] },
          { cells: ["E", "Vegetable oils", "Muscular weakness, loss of fertility"] },
        ],
      },
      practiceSet: [
        { prompt: "Which vitamin's lack causes scurvy?", answer: "Vitamin C" },
        { prompt: "Which disease does a lack of vitamin D cause in children?", answer: "Rickets" },
        { prompt: "Which vitamin's lack causes night blindness?", answer: "Vitamin A" },
      ],
      pyqExampleId: "8644c66d-021a-4b7b-bdb9-7a3b011aa2ed",
      traps: [
        {
          title: "Vitamin E and blood clotting",
          body: "Clotting needs vitamin K. Vitamin E's lack causes muscular weakness and loss of fertility.",
        },
        {
          title: "Beri-beri from vitamin C",
          body: "Beri-beri is a lack of vitamin B₁. A lack of vitamin C causes scurvy.",
        },
      ],
    },
  ],
};
