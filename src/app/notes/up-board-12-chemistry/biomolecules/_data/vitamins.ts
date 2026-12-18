import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_VITAMINS_NOTE: SubtopicNote = {
  subtopicName: "Vitamins",
  title: "Vitamins: Classification, Sources and Deficiency Diseases",
  oneLineDefinition:
    "What vitamins are, how they split into fat-soluble and water-soluble groups, the chemical names of the B vitamins and vitamin C, and the sources and deficiency disease of each vitamin in NCERT's table.",
  whyItMatters:
    "17 questions, from the 2024, 2025 and 2026 papers (nine in 2024, four in 2025, four in 2026), and six of them are one-mark MCQs. In 2024 a whole 5-mark OR question asked the sources and deficiency diseases of vitamins A, C, D, E and K. The 2025 and 2026 papers asked how vitamins are classified, which vitamin clots blood, the chemical names of the water-soluble vitamins, and a matching MCQ of vitamins with diseases. One table answers almost all of it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcbm-vitclass",
      name: "Fat-soluble and water-soluble vitamins, with chemical names",
      intuition:
        "Where a vitamin can be kept depends on what it dissolves in. One that dissolves in fat can wait in the liver and in fat tissue until it is needed. One that dissolves in water is washed out in the urine, so the body has no store and needs a fresh supply from food every day.",
      definition:
        "- **Vitamins** are organic compounds needed in **small amounts** in the diet for normal growth and health; their **deficiency causes specific diseases**.\n" +
        "- Most cannot be made in our body, though plants can make almost all of them, so they are called **essential food factors**. Gut bacteria make some. Too much of a vitamin is also harmful.\n" +
        "- The name comes from **vital + amine**, since the first ones found had amino groups; most do not, so the final \"e\" was dropped.\n" +
        "- **Classification is by solubility.** **Fat-soluble: A, D, E and K.** They dissolve in fats and oils, not in water, and are **stored in the liver and adipose (fat-storing) tissues**.\n" +
        "- **Water-soluble: the B group and C.** They are **readily excreted in urine** and **cannot be stored** in the body, **except vitamin B₁₂**, so they must be supplied regularly in the diet.\n" +
        "- **Chemical names:** B₁ thiamine, B₂ riboflavin, B₆ pyridoxine, B₁₂ cyanocobalamin, C ascorbic acid.\n" +
        "- **Vitamin K** is the vitamin needed for the clotting of blood.",
      table: {
        columns: ["Vitamin", "Group", "Chemical name or key fact"],
        rows: [
          { cells: ["A, D, E", "Fat soluble", "Stored in the liver and adipose tissue"] },
          {
            cells: ["K", "Fat soluble", "Needed for the clotting of blood"],
            noteAmber: "2025 asked how vitamins are classified and which vitamin coagulates blood.",
            pyqExampleId: "e9af8c94-47c1-488c-87f2-8a383dce50df",
          },
          {
            cells: ["B₁", "Water soluble", "Thiamine"],
            noteAmber: "A 2026 MCQ asked the chemical name of vitamin B₁ (options riboflavin, thiamine, ascorbic acid, pyridoxine).",
            pyqExampleId: "a691cfa4-d8e9-4198-acf3-ceeea2c99b4b",
          },
          { cells: ["B₂", "Water soluble", "Riboflavin"] },
          { cells: ["B₆", "Water soluble", "Pyridoxine"] },
          { cells: ["B₁₂", "Water soluble", "Cyanocobalamin; the one water-soluble vitamin the body can store"] },
          {
            cells: ["C", "Water soluble", "Ascorbic acid"],
            noteAmber: "A 2025 MCQ: ascorbic acid is a vitamin, not an enzyme, protein or hormone.",
            pyqExampleId: "0e0cc220-34d4-40ea-9420-e54c769836a2",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why must vitamin C be taken in food regularly, while vitamin A need not be eaten every day?",
        steps: [
          "Vitamin C is water soluble: it is readily excreted in urine and cannot be stored.",
          "Vitamin A is fat soluble: it is stored in the liver and adipose tissue and drawn on when needed.",
        ],
        answer: "Vitamin C is water soluble and not stored; vitamin A is fat soluble and stored",
      },
      practiceSet: [
        { prompt: "Which water-soluble vitamin can be stored in the body?", answer: "Vitamin B₁₂" },
        { prompt: "Why are vitamins called essential food factors?", answer: "Most of them cannot be synthesised in our body, so they must come from food" },
        { prompt: "Give the chemical names of vitamins B₂ and B₆.", answer: "Riboflavin and pyridoxine" },
      ],
      pyqExampleId: "a4dd09d3-f422-42bd-ae48-ab64de415ba8",
      traps: [
        {
          title: "State the basis of classification",
          body: "Begin with \"on the basis of solubility in water or fat\", then the two groups with members. Listing vitamins without the basis loses a mark.",
        },
        {
          title: "Remember the B₁₂ exception",
          body: "Water-soluble vitamins are not stored, except vitamin B₁₂. Add the exception whenever you classify vitamins in full.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-deficiency",
      name: "Sources and deficiency diseases",
      intuition:
        "Each vitamin does one job the body cannot do without, so each shortage shows up as its own illness: eyes for A, gums for C, bones for D, blood clotting for K. Learn the table row by row, vitamin with source with disease, because the paper names one and asks for the others.",
      definition:
        "- **Vitamin A:** xerophthalmia (hardening of the cornea of the eye) and night blindness.\n" +
        "- **Vitamin B₁:** beri-beri (loss of appetite, retarded growth).\n" +
        "- **Vitamin B₂:** cheilosis (fissuring at the corners of the mouth and lips), digestive disorders and burning sensation of the skin.\n" +
        "- **Vitamin B₆:** convulsions.\n" +
        "- **Vitamin B₁₂:** pernicious anaemia (RBCs deficient in haemoglobin).\n" +
        "- **Vitamin C:** scurvy (bleeding gums).\n" +
        "- **Vitamin D:** rickets (bone deformities in children) and osteomalacia (soft bones and joint pain in adults).\n" +
        "- **Vitamin E:** increased fragility of RBCs and muscular weakness.\n" +
        "- **Vitamin K:** increased blood clotting time.",
      table: {
        columns: ["Vitamin", "Sources", "Deficiency disease"],
        rows: [
          {
            cells: ["A", "Fish liver oil, carrots, butter, milk", "Xerophthalmia, night blindness"],
            noteAmber: "Two 2024 MCQs asked the vitamin whose lack causes night blindness.",
            pyqExampleId: "0e238c9b-ad0a-4458-a38c-c430b1023c1a",
          },
          { cells: ["B₁ (thiamine)", "Yeast, milk, green vegetables, cereals", "Beri-beri"] },
          { cells: ["B₂ (riboflavin)", "Milk, egg white, liver, kidney", "Cheilosis, digestive disorders, burning sensation of the skin"] },
          { cells: ["B₆ (pyridoxine)", "Yeast, milk, egg yolk, cereals, grams", "Convulsions"] },
          { cells: ["B₁₂", "Meat, fish, egg, curd", "Pernicious anaemia"] },
          {
            cells: ["C (ascorbic acid)", "Citrus fruits, amla, green leafy vegetables", "Scurvy (bleeding gums)"],
            noteAmber: "A 2025 MCQ asked which vitamin's lack causes scurvy.",
            pyqExampleId: "7721ecca-97cd-4808-912f-f6f6faecbd54",
          },
          {
            cells: ["D", "Exposure to sunlight, fish, egg yolk", "Rickets (children), osteomalacia (adults)"],
            noteAmber: "2024 asked the sources and deficiency disease of vitamin D.",
            pyqExampleId: "d2d6cc9f-f4cc-4713-808f-7641eb5740a3",
          },
          {
            cells: ["E", "Vegetable oils such as wheat germ oil and sunflower oil", "Increased fragility of RBCs, muscular weakness"],
            noteAmber: "2024 asked the sources and deficiency disease of vitamin E.",
            pyqExampleId: "e16d07f4-33d0-4e19-b53a-ccbab3ca19f4",
          },
          {
            cells: ["K", "Green leafy vegetables", "Increased blood clotting time"],
            noteAmber: "2024 asked the sources and deficiency disease of vitamin K.",
            pyqExampleId: "c099de70-3c2b-4af9-ba8c-94f976379c93",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A patient has fissures at the corners of the mouth and lips. Which vitamin is lacking, what is the condition called, and give two sources of the vitamin.",
        steps: [
          "Fissuring at the corners of the mouth and lips is cheilosis.",
          "Cheilosis is caused by a lack of vitamin B₂ (riboflavin).",
          "Sources from NCERT's table: milk, egg white, liver, kidney.",
        ],
        answer: "Vitamin B₂ (riboflavin); cheilosis; milk and egg white",
      },
      practiceSet: [
        { prompt: "Deficiency of vitamin B₆ causes which disease?", answer: "Convulsions" },
        { prompt: "What is osteomalacia, and the lack of which vitamin causes it?", answer: "Soft bones and joint pain in adults; vitamin D" },
        { prompt: "Give two sources of vitamin C.", answer: "Citrus fruits and amla (green leafy vegetables also)" },
      ],
      pyqExampleId: "e9caf83d-f3cf-46f4-bbfb-92d84e137cc5",
      traps: [
        {
          title: "Name the B vitamin exactly",
          body: "Beri-beri is B₁, cheilosis B₂, convulsions B₆, pernicious anaemia B₁₂. \"Vitamin B\" alone is not an answer when the options list several B vitamins.",
        },
        {
          title: "Clotting time goes up",
          body: "Lack of vitamin K increases the blood clotting time. Fragile RBCs and muscular weakness belong to vitamin E, not K.",
        },
        {
          title: "Give the source and the disease",
          body: "\"State the source and the disease\" is two marks of facts per vitamin. Name at least two sources and the disease with its sign, such as scurvy (bleeding gums).",
        },
      ],
    },
  ],
};
