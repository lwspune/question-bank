import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_VITAMINS_NOTE: SubtopicNote = {
  subtopicName: "Vitamins",
  title: "Vitamins: Fat Soluble, Water Soluble and Their Deficiency Diseases",
  oneLineDefinition:
    "Vitamins are organic compounds needed in small amounts in the diet whose deficiency causes specific diseases; A, D, E and K dissolve in fat and are stored, while the B group and C dissolve in water and must be taken regularly.",
  whyItMatters:
    "4 questions, all one-mark MCQs, one in every paper: cheilosis and vitamin B₂ (2024), the incorrect statement about vitamins (2025), the vitamin a doctor treats with sunlight, fish and egg yolk (2026 Exam 1), and a match the column of vitamins A, D, B₁₂ and K with their diseases (2026 Exam 2). The table of deficiency diseases wins three of the four.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-vitamin-groups",
      name: "What vitamins are and how they are grouped",
      intuition:
        "Sort vitamins by what they dissolve in. The fat-soluble ones hide in body fat and the liver, so a store builds up. The water-soluble ones wash out in urine, so the body has no store and needs a fresh supply every day.",
      definition:
        "- **Vitamins** are organic compounds required in small amounts in the diet; their deficiency causes specific diseases. Most cannot be made in our body, but plants can make almost all of them, so they are essential food factors. Gut bacteria make some of them.\n" +
        "- The name came from **vital + amine**, because the first ones found had amino groups. Later work showed **most vitamins contain no amino group**, so the final 'e' was dropped.\n" +
        "- **Fat soluble: A, D, E and K.** Soluble in fats and oils, insoluble in water; stored in the liver and adipose (fat storing) tissue.\n" +
        "- **Water soluble: the B group and C.** Readily excreted in urine and cannot be stored, **except vitamin B₁₂**, so they must be supplied regularly in the diet.\n" +
        "- **Excess of vitamins is also harmful**: vitamin pills should not be taken without a doctor's advice.",
      table: {
        columns: ["Group", "Vitamins", "Stored in the body?"],
        rows: [
          { cells: ["Fat soluble", "A, D, E, K", "Yes, in the liver and adipose tissue"] },
          { cells: ["Water soluble", "B group and C", "No, lost in urine (vitamin B₁₂ is the exception)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must vitamin C be taken in the diet every day while vitamin A need not be?",
        steps: [
          "Vitamin C is water soluble. It is readily excreted in urine, so the body cannot store it.",
          "Vitamin A is fat soluble. It is stored in the liver and adipose tissue and released as needed.",
          "So a regular supply of vitamin C is needed, but the store of vitamin A carries the body through days without it.",
        ],
        answer: "Vitamin C is water soluble and lost in urine; vitamin A is fat soluble and stored in the liver and fat tissue.",
      },
      practiceSet: [
        { prompt: "Which water-soluble vitamin can be stored in the body?", answer: "Vitamin B₁₂" },
        { prompt: "Name the four fat-soluble vitamins.", answer: "A, D, E and K" },
        { prompt: "Where are fat-soluble vitamins stored?", answer: "In the liver and adipose (fat storing) tissue" },
      ],
      pyqExampleId: "610c1536-dacd-4df6-a33d-d8ff49c5ec96",
      traps: [
        {
          title: "Believing the name 'vital amine'",
          body: "The name is history, not chemistry. Most vitamins have no amino group, so a statement saying most vitamins contain amino groups is the incorrect one.",
        },
        {
          title: "More vitamins are always better",
          body: "Excess vitamin intake is harmful. In an 'incorrect statement' MCQ, 'excess vitamin intake is harmful' is a TRUE statement and is not the answer.",
        },
        {
          title: "Putting vitamin C in the fat-soluble group",
          body: "Only A, D, E and K are fat soluble. Vitamin C and the whole B group are water soluble.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacbm-deficiency-diseases",
      name: "Sources and deficiency diseases of the main vitamins",
      intuition:
        "Learn the table as pairs that tell a small story: night vision and vitamin A, bleeding gums and vitamin C, bent bones and vitamin D, slow clotting and vitamin K. The board gives you either the disease or the sources and asks for the vitamin, or asks you to match them.",
      definition:
        "- Each vitamin's deficiency causes a **specific disease**; the board asks the vitamin from its disease or from its sources.\n" +
        "- **Vitamin D** comes from exposure to **sunlight**, fish and egg yolk. Its lack causes **rickets** (bone deformities) in children and **osteomalacia** (soft bones and joint pain) in adults.\n" +
        "- **Vitamin B₂ (riboflavin)** lack causes **cheilosis** (cracks at the corners of the mouth and lips), digestive disorders and a burning feeling of the skin.\n" +
        "- **Vitamin K** lack causes **increased blood clotting time**: blood takes longer to clot.",
      table: {
        columns: ["Vitamin", "Sources", "Deficiency disease"],
        rows: [
          { cells: ["A", "Fish liver oil, carrots, butter, milk", "Xerophthalmia (hardening of the cornea), night blindness"] },
          { cells: ["B₁ (thiamine)", "Yeast, milk, green vegetables, cereals", "Beri beri (loss of appetite, retarded growth)"] },
          {
            cells: ["B₂ (riboflavin)", "Milk, egg white, liver, kidney", "Cheilosis, digestive disorders, burning sensation of the skin"],
            noteAmber: "Board 2024 MCQ: cheilosis is caused by a lack of vitamin B₂.",
            pyqExampleId: "d637b4ff-100f-4fe3-a383-b74af3b6f2bc",
          },
          { cells: ["B₆ (pyridoxine)", "Yeast, milk, egg yolk, cereals, grams", "Convulsions"] },
          { cells: ["B₁₂", "Meat, fish, egg, curd", "Pernicious anaemia (red blood cells short of haemoglobin)"] },
          { cells: ["C (ascorbic acid)", "Citrus fruits, amla, green leafy vegetables", "Scurvy (bleeding gums)"] },
          { cells: ["D", "Sunlight, fish, egg yolk", "Rickets in children, osteomalacia in adults"] },
          { cells: ["E", "Vegetable oils such as wheat germ oil and sunflower oil", "Fragile red blood cells, muscular weakness"] },
          {
            cells: ["K", "Green leafy vegetables", "Increased blood clotting time"],
            noteAmber: "Board 2026 (Exam 2) match the column paired vitamins A, D, B₁₂ and K with xerophthalmia, rickets, pernicious anaemia and increased clotting time.",
            pyqExampleId: "5bfc960d-648d-457a-821c-79d107d40fb9",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A boy's gums bleed easily and his sister cannot see well in dim light. Name the vitamin each one lacks and give one food source of each.",
        steps: [
          "Bleeding gums are the sign of scurvy, caused by a lack of vitamin C. A source: citrus fruits or amla.",
          "Poor sight in dim light is night blindness, caused by a lack of vitamin A. A source: carrots or fish liver oil.",
        ],
        answer: "Boy: vitamin C (citrus fruits, amla). Sister: vitamin A (carrots, fish liver oil).",
      },
      practiceSet: [
        { prompt: "Deficiency of which vitamin causes beri beri?", answer: "Vitamin B₁ (thiamine)" },
        { prompt: "Lack of vitamin B₆ causes which condition?", answer: "Convulsions" },
        { prompt: "Name one source of vitamin E.", answer: "A vegetable oil such as wheat germ oil or sunflower oil" },
      ],
      pyqExampleId: "c29f8840-b9c6-4efc-a57b-0421d62c0435",
      traps: [
        {
          title: "Vitamin B₁ for cheilosis",
          body: "B₁ (thiamine) lack causes beri beri. Cheilosis, the cracking at the corners of the mouth, is the sign of B₂ (riboflavin) lack.",
        },
        {
          title: "Vitamin K and 'decreased' clotting time",
          body: "Without vitamin K blood clots slowly, so the clotting TIME increases. An option saying the clotting time decreases is wrong.",
        },
        {
          title: "Sunlight pointing to vitamin A",
          body: "The skin makes vitamin D in sunlight, and fish and egg yolk are its food sources. Vitamin A comes from carrots, fish liver oil, butter and milk.",
        },
        {
          title: "Rickets in adults",
          body: "Lack of vitamin D gives rickets in children and osteomalacia in adults. For an adult patient, the disease is osteomalacia; the vitamin is still D.",
        },
      ],
    },
  ],
};
