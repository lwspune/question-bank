import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_PLANT_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Plants",
  title: "Xylem, Phloem and the Rise of Water",
  oneLineDefinition:
    "A plant has two transport tissues: xylem carries water and minerals up from the roots, and phloem carries food made in the leaves to every part, up or down.",
  whyItMatters:
    "5 questions. Three MCQs, in 2024, 2025 and 2026, ask the same thing: which tissue carries water. Short answers asked the difference between xylem and phloem (2025) and how water and mineral salts travel up a plant (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-two-pipelines",
      name: "Xylem and phloem compared",
      intuition:
        "A plant runs two pipelines side by side. One is a water main that only flows up, from roots to leaves. The other is a food delivery line that runs both ways, from the leaves to wherever food is needed or stored.",
      definition:
        "- **Xylem** carries **water and minerals** from the roots to the stem, leaves and every other part. Its conducting parts are **vessels and tracheids**, made of dead cells.\n" +
        "- **Phloem** carries **food**: sugars made in the leaves, and also amino acids and other substances. This is called **translocation**. Its parts are **sieve tubes** helped by **companion cells**, which are living.\n" +
        "- Phloem moves food **both upward and downward**: to roots, fruits, seeds and growing parts.\n" +
        "- Phloem uses energy: sucrose is loaded into it using energy from ATP.\n" +
        "- For a \"difference\" answer, draw a two-column table and give at least three points, each with both sides.",
      table: {
        columns: ["Point", "Xylem", "Phloem"],
        rows: [
          { cells: ["Carries", "Water and minerals", "Food (sugars, amino acids)"] },
          { cells: ["Direction", "Upward only, roots to leaves", "Upward and downward"] },
          { cells: ["Main parts", "Vessels and tracheids", "Sieve tubes and companion cells"] },
          { cells: ["Cells", "Mostly dead", "Living"] },
          { cells: ["Name of the movement", "Ascent of water (transpiration pull)", "Translocation"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the movement of food in phloem called?", answer: "Translocation" },
        { prompt: "Name the two kinds of cells through which food moves in phloem.", answer: "Sieve tubes and companion cells" },
        { prompt: "Which tissue carries minerals from the soil?", answer: "Xylem" },
      ],
      pyqExampleId: "def9b502-ca6e-4e24-b1d9-4b1dbe073db9",
      traps: [
        {
          title: "Xylem carrying food",
          body: "Food and amino acids move in PHLOEM. Xylem carries water and minerals. In the board MCQs, food and amino acids are the usual wrong options.",
        },
        {
          title: "Sieve tube as the water tissue",
          body: "Sieve tubes are part of phloem, so they carry food. Root hairs only take water in from the soil; they do not conduct it up the plant.",
        },
        {
          title: "A difference with one side only",
          body: "Writing \"xylem carries water\" without the matching phloem point earns nothing for that point. Each row of the answer must name both tissues.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-water-rise",
      name: "How water and minerals rise",
      intuition:
        "Water is pushed from below and pulled from above. At the roots, minerals soaked up from the soil draw water in and push it up a little. At the leaves, water evaporating through the stomata sucks the whole thread of water up the xylem, like a drink pulled up a straw.",
      definition:
        "- Xylem vessels and tracheids of the root, stem and leaves join into **one continuous system** of tubes.\n" +
        "- **At the root:** root cells take in ions (minerals) from the soil. This makes a difference in concentration between the root and the soil, so water moves into the root and on into the xylem. Water is pushed up steadily: **root pressure**.\n" +
        "- Root pressure alone cannot lift water to the top of a tall tree.\n" +
        "- **At the leaves:** water evaporates through the stomata. This loss of water vapour from the aerial parts is **transpiration**. It pulls water up from the xylem below: **transpiration pull** (suction).\n" +
        "- Transpiration pull is the **main force in the daytime**, when the stomata are open. **Root pressure matters more at night.**\n" +
        "- Transpiration also helps the plant absorb water and minerals, and keeps it cool.",
      table: {
        columns: ["Force", "Where it starts", "When it matters most"],
        rows: [
          { cells: ["Root pressure", "Roots taking in ions from the soil", "At night"] },
          { cells: ["Transpiration pull", "Water evaporating from the leaves", "In the day, when stomata are open"] },
        ],
      },
      selfCheckExample: {
        prompt: "On a hot, sunny afternoon the stomata of a mango tree are wide open. Which force lifts most of the water to its top leaves, and why?",
        steps: [
          "Open stomata let a lot of water vapour escape: transpiration is fast.",
          "The water lost from the leaves pulls the column of water up through the xylem.",
          "Root pressure alone is too weak for a tall tree.",
        ],
        answer: "Transpiration pull, because fast evaporation from the open stomata sucks water up the xylem",
      },
      practiceSet: [
        { prompt: "What is the loss of water vapour from the leaves called?", answer: "Transpiration" },
        { prompt: "Which force moves water up a plant mainly at night?", answer: "Root pressure" },
        { prompt: "Give one use of transpiration to the plant, apart from lifting water.", answer: "It keeps the plant cool (temperature control)" },
      ],
      pyqExampleId: "58063e0d-b8ad-40d5-96bc-42246ae876f6",
      traps: [
        {
          title: "Root pressure for a tall tree",
          body: "Root pressure helps, but it cannot lift water to the top of a tall tree. In the day the main force is transpiration pull.",
        },
        {
          title: "Leaving out how water enters the root",
          body: "\"How are water and mineral salts transported\" wants the root step too: root cells take in ions, and water follows into the xylem. An answer that starts at the leaves is incomplete.",
        },
      ],
    },
  ],
};
