import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_VITAMINS_NOTE: SubtopicNote = {
  subtopicName: "Vitamins",
  title: "Vitamins: Chemical Names, Sources and Deficiency Diseases",
  oneLineDefinition:
    "Vitamins are organic compounds needed in small amounts in the diet; A, D, E and K dissolve in fat and are stored, the B group and C dissolve in water and must be eaten regularly, and each has its sources and a deficiency disease.",
  whyItMatters:
    "4 questions, one a year from 2023 to 2026. The chemical name of vitamin B₂ was asked in 2023 and again in 2026, a 2024 match the column paired vitamin D with rickets and vitamin B₁₂ with cobalt, and a 2025 written question asked four main sources of vitamin A.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-vitamin-groups",
      name: "Fat soluble and water soluble vitamins, with their chemical names",
      intuition:
        "Where a vitamin dissolves decides whether the body can save it. Fat-soluble vitamins hide in the liver and fat tissue like money in a locker; water-soluble ones leave in the urine each day, so the diet has to keep paying them in.",
      definition:
        "- **Vitamins:** organic compounds needed in small amounts in the diet, whose lack causes specific diseases. Most cannot be made in our body.\n" +
        "- **Fat soluble:** vitamins A, D, E and K. They dissolve in fats and oils, not in water, and are stored in the liver and adipose (fat-storing) tissue.\n" +
        "- **Water soluble:** the B group and vitamin C. They are readily excreted in urine and cannot be stored (except vitamin B₁₂), so they must be supplied regularly.\n" +
        "- **Chemical names:** B₁ thiamine, B₂ riboflavin, B₆ pyridoxine, B₁₂ cyanocobalamin (a cobalt complex), C ascorbic acid.\n" +
        "- Excess vitamins are also harmful; vitamin pills should be taken only on a doctor's advice.",
      table: {
        columns: ["Vitamin", "Chemical name", "Dissolves in"],
        rows: [
          { cells: ["B₁", "Thiamine", "Water"] },
          { cells: ["B₂", "Riboflavin", "Water"] },
          { cells: ["B₆", "Pyridoxine", "Water"] },
          { cells: ["B₁₂", "Cyanocobalamin (contains cobalt)", "Water, yet stored in the body"] },
          { cells: ["C", "Ascorbic acid", "Water"] },
        ],
        caption: "Vitamins A, D, E and K dissolve in fat.",
      },
      selfCheckExample: {
        prompt: "Why must vitamin C be taken in the diet regularly, while a store of vitamin A can last the body some time?",
        steps: [
          "Vitamin C is water soluble.",
          "Water-soluble vitamins are readily excreted in urine and cannot be stored in the body.",
          "Vitamin A is fat soluble, so it is stored in the liver and adipose tissue and drawn on when needed.",
        ],
        answer: "Vitamin C dissolves in water and is lost in urine; vitamin A dissolves in fat and is stored in the liver and fat tissue.",
      },
      practiceSet: [
        { prompt: "What is the chemical name of vitamin B₆?", answer: "Pyridoxine" },
        { prompt: "Which vitamin is called ascorbic acid?", answer: "Vitamin C" },
        { prompt: "Which water-soluble vitamin can be stored in the body?", answer: "Vitamin B₁₂" },
      ],
      pyqExampleId: "c8e3a250-95f1-4372-9e44-4ce492330293",
      traps: [
        {
          title: "Mixing up the B numbers",
          body: "B₁ is thiamine, B₂ is riboflavin and B₆ is pyridoxine. Riboflavin, asked twice by the board, is B₂.",
        },
        {
          title: "Vitamin D or K taken as water soluble",
          body: "A, D, E and K are FAT soluble and are stored. Only the B group and C dissolve in water, and of those only B₁₂ is stored.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcbm-vitamin-diseases",
      name: "Sources and deficiency diseases",
      intuition:
        "Learn each vitamin as a row of three: the vitamin, two foods that carry it, and the disease its lack causes. The board asks the row in any direction: a vitamin's sources, a vitamin's disease, or the vitamin behind a disease.",
      definition:
        "- **A:** fish liver oil, carrots, butter, milk. Lack: xerophthalmia (hardening of the cornea) and night blindness.\n" +
        "- **B₁:** yeast, milk, green vegetables, cereals. Lack: beri beri. **B₂:** milk, egg white, liver, kidney. Lack: cheilosis (cracks at the corners of the mouth and lips).\n" +
        "- **B₆:** yeast, milk, egg yolk, cereals, grams. Lack: convulsions. **B₁₂:** meat, fish, egg, curd. Lack: pernicious anaemia.\n" +
        "- **C:** citrus fruits, amla, green leafy vegetables. Lack: scurvy (bleeding gums).\n" +
        "- **D:** sunlight, fish, egg yolk. Lack: rickets in children, osteomalacia in adults.\n" +
        "- **E:** vegetable oils such as wheat germ oil and sunflower oil. Lack: fragile red blood cells and muscular weakness. **K:** green leafy vegetables. Lack: longer blood clotting time.",
      table: {
        columns: ["Vitamin", "Sources", "Deficiency disease"],
        rows: [
          { cells: ["A", "Fish liver oil, carrots, butter, milk", "Xerophthalmia, night blindness"] },
          { cells: ["B₁", "Yeast, milk, green vegetables, cereals", "Beri beri"] },
          { cells: ["B₂", "Milk, egg white, liver, kidney", "Cheilosis"] },
          { cells: ["B₁₂", "Meat, fish, egg, curd", "Pernicious anaemia"] },
          { cells: ["C", "Citrus fruits, amla, green leafy vegetables", "Scurvy"] },
          {
            cells: ["D", "Sunlight, fish, egg yolk", "Rickets, osteomalacia"],
            noteAmber: "Board 2024 match the column: vitamin D pairs with rickets, and vitamin B₁₂ with cobalt.",
            pyqExampleId: "6e94b001-c646-4540-9f74-e27ddebef832",
          },
          { cells: ["E", "Wheat germ oil, sunflower oil", "Fragile red blood cells, muscular weakness"] },
          { cells: ["K", "Green leafy vegetables", "Longer blood clotting time"] },
        ],
      },
      selfCheckExample: {
        prompt: "One child has bleeding gums; another has bone deformities. Name the vitamin each child lacks and one food that supplies it.",
        steps: [
          "Bleeding gums is scurvy, caused by a lack of vitamin C; amla or citrus fruits supply it.",
          "Bone deformities in a child is rickets, caused by a lack of vitamin D; fish or egg yolk supply it, and sunlight helps the body make it.",
        ],
        answer: "First child: vitamin C (amla). Second child: vitamin D (fish or egg yolk, with sunlight).",
      },
      practiceSet: [
        { prompt: "The lack of which vitamin causes pernicious anaemia?", answer: "Vitamin B₁₂" },
        { prompt: "What does a lack of vitamin B₆ cause?", answer: "Convulsions" },
        { prompt: "Name two sources of vitamin C.", answer: "Citrus fruits and amla" },
      ],
      pyqExampleId: "2c550f86-cf9c-4000-96ae-b8ea384a5809",
      traps: [
        {
          title: "Vitamin E behind slow clotting",
          body: "Blood takes longer to clot when vitamin K is lacking. A lack of vitamin E gives fragile red blood cells and muscular weakness.",
        },
        {
          title: "Iron in vitamin B₁₂",
          body: "Vitamin B₁₂ is a complex of cobalt. Iron is the metal of haemoglobin, so in a match the column B₁₂ pairs with cobalt.",
        },
        {
          title: "Writing diseases when sources are asked",
          body: "A 'sources' question wants foods, and a 'deficiency' question wants a disease. Keep the two columns apart: a disease written under sources earns nothing.",
        },
      ],
    },
  ],
};
