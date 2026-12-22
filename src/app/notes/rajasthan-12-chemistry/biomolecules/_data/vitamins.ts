import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_BM_VITAMINS_NOTE: SubtopicNote = {
  subtopicName: "Vitamins",
  title: "Vitamins: Water and Fat Soluble, and Their Deficiency Diseases",
  oneLineDefinition:
    "Vitamins are organic food factors the body needs in tiny amounts; vitamins A, D, E and K are fat soluble and can be kept in store, vitamin C and the B group are water soluble and have to come in the diet regularly, and the lack of each brings its own disease, such as scurvy without vitamin C.",
  whyItMatters:
    "2 questions, both one-mark blanks and both with the answer vitamin C: the 2025 paper asked which vitamins besides the B group are water soluble, and the 2026 paper which vitamin is lacking in scurvy. Learn the two solubility groups and the vitamin and disease table, and a blank here is a free mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcbm-fat-water",
      name: "Fat soluble and water soluble vitamins",
      intuition:
        "Fat soluble vitamins are like money in a savings account: the body keeps a stock of them in the liver and in fat tissue. Water soluble vitamins are like cash in a leaky pocket: they wash out in urine, so you have to top them up every day.",
      definition:
        "- **Vitamins** are organic compounds required in the diet in small amounts for specific biological functions; their lack causes specific diseases. Most cannot be made in our body, but plants make almost all of them, and gut bacteria make some.\n" +
        "- **Fat soluble vitamins:** A, D, E and K. They dissolve in fats and oils but not in water, and are **stored in the liver and adipose (fat storing) tissue**.\n" +
        "- **Water soluble vitamins:** the B group and C. They are readily excreted in urine and cannot be stored, so they **must be supplied regularly in the diet**. The exception is vitamin B₁₂, which can be stored.",
      table: {
        columns: ["Group", "Vitamins", "Stored in the body?"],
        rows: [
          { cells: ["Fat soluble", "A, D, E and K", "Yes, in the liver and adipose tissue"] },
          { cells: ["Water soluble", "B group (B₁, B₂, B₆, B₁₂) and C", "No, they leave in urine; B₁₂ is the one that is stored"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must vitamin C be taken in food every day, while a store of vitamin A can last for a while?",
        steps: [
          "Vitamin C is water soluble. It dissolves in body fluids and is readily excreted in urine, so the body cannot store it.",
          "So the diet has to supply it regularly.",
          "Vitamin A is fat soluble. It is stored in the liver and adipose tissue, so the body can draw on that store.",
        ],
        answer: "Vitamin C is water soluble and is lost in urine; vitamin A is fat soluble and is stored in the liver and fat tissue.",
      },
      practiceSet: [
        { prompt: "Name the one water soluble vitamin that can be stored in the body.", answer: "Vitamin B₁₂" },
        { prompt: "Where in the body are fat soluble vitamins stored?", answer: "In the liver and adipose (fat storing) tissue" },
        { prompt: "Is vitamin K fat soluble or water soluble?", answer: "Fat soluble" },
      ],
      pyqExampleId: "59beeeb0-0075-4b91-9126-dbf242a7f682",
      traps: [
        {
          title: "Vitamin D put with the water soluble group",
          body: "The water soluble vitamins are only the B group and C. A, D, E and K all dissolve in fat.",
        },
        {
          title: "Forgetting vitamin B₁₂",
          body: "Water soluble vitamins are not stored, with one exception: B₁₂. Say so when an answer is about storage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcbm-lack-disease",
      name: "Each vitamin's sources and its deficiency disease",
      intuition:
        "Link each vitamin to the part of the body that suffers first when it is missing: vitamin A to the eyes, D to the bones, C to the gums, K to blood clotting. One picture per vitamin is easier to keep than a list of names.",
      definition:
        "- Each vitamin has its own sources and its own **deficiency disease**; the table follows the NCERT list.\n" +
        "- The B vitamins have chemical names: **B₁ thiamine, B₂ riboflavin, B₆ pyridoxine**. Vitamin C is **ascorbic acid**.\n" +
        "- A missing vitamin C shows as **scurvy**, with bleeding gums; citrus fruits and amla prevent it.",
      table: {
        columns: ["Vitamin", "Sources", "Deficiency disease"],
        rows: [
          { cells: ["A", "Fish liver oil, carrots, butter, milk", "Xerophthalmia (hardening of the cornea) and night blindness"] },
          { cells: ["B₁ (thiamine)", "Yeast, milk, green vegetables, cereals", "Beri beri (loss of appetite, retarded growth)"] },
          { cells: ["B₂ (riboflavin)", "Milk, egg white, liver, kidney", "Cheilosis (fissures at the corners of the mouth and lips), digestive disorders, burning of the skin"] },
          { cells: ["B₆ (pyridoxine)", "Yeast, milk, egg yolk, cereals, grams", "Convulsions"] },
          { cells: ["B₁₂", "Meat, fish, egg, curd", "Pernicious anaemia (red blood cells short of haemoglobin)"] },
          { cells: ["C (ascorbic acid)", "Citrus fruits, amla, green leafy vegetables", "Scurvy (bleeding gums)"] },
          { cells: ["D", "Exposure to sunlight, fish, egg yolk", "Rickets in children, osteomalacia in adults"] },
          { cells: ["E", "Vegetable oils such as wheat germ oil and sunflower oil", "Fragile red blood cells and muscular weakness"] },
          { cells: ["K", "Green leafy vegetables", "Blood takes longer to clot"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child's leg bones are soft and bent. Name the vitamin that is lacking, the disease, and two sources of that vitamin.",
        steps: [
          "Bone deformities in children are rickets.",
          "Rickets is caused by a lack of vitamin D.",
          "Vitamin D comes from exposure to sunlight, and from fish and egg yolk.",
        ],
        answer: "Vitamin D; rickets; sunlight and egg yolk (or fish).",
      },
      practiceSet: [
        { prompt: "Name the disease caused by a lack of vitamin B₁.", answer: "Beri beri" },
        { prompt: "Write the chemical name of vitamin B₆.", answer: "Pyridoxine" },
        { prompt: "A lack of which vitamin makes blood take longer to clot?", answer: "Vitamin K" },
      ],
      pyqExampleId: "2c644287-4c8c-4933-94a3-ac828526f0ed",
      traps: [
        {
          title: "Thiamine and riboflavin swapped",
          body: "B₁ is thiamine (beri beri); B₂ is riboflavin (cheilosis). Write the number and the name together so neither slips.",
        },
        {
          title: "Clotting time said to fall",
          body: "Without vitamin K the blood clotting time INCREASES: blood takes longer to clot, not less.",
        },
        {
          title: "Night blindness given to vitamin D",
          body: "Eye diseases (night blindness, xerophthalmia) belong to vitamin A. Vitamin D is about bones: rickets and osteomalacia.",
        },
      ],
    },
  ],
};
