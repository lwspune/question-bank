import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_STEPWISE_NOTE: SubtopicNote = {
  subtopicName: "Utility of Stepwise Oxidation",
  title: "Utility of Stepwise Oxidation",
  oneLineDefinition:
    "What cellular respiration is and why the cell oxidises food in many small steps instead of burning it at once, and how the respiratory quotient tells you which food is being respired.",
  whyItMatters:
    "5 questions, all from the 2026 shifts and all EASY. Three are on the respiratory quotient (two ask its definition, one asks the substrate when less CO₂ comes out than O₂ goes in); two ask what cellular respiration is and which process adds CO₂ to the air. Five quick marks: learn the RQ fraction the right way up and the RQ of each kind of food.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrast-why-steps",
      name: "Cellular respiration and why it goes in steps",
      intuition:
        "Burning sugar in a flame releases all its energy in a moment, as heat and light, and almost none of it could be stored. A cell does the same oxidation in many small steps, each run by its own enzyme. Each step lets out a little energy, small enough to be caught and stored in ATP.",
      definition:
        "What the CET means by these terms:\n" +
        "- **Cellular respiration** is the oxidation of food inside the cell, with the energy set free trapped as **ATP**. It is a chemical process.\n" +
        "- **Breathing** is only the movement of air in and out, and **external respiration** is the exchange of gases at the lungs. Neither oxidises food.\n" +
        "- **Stepwise oxidation** releases energy in small amounts, controlled by enzymes, so much of it is stored in ATP instead of being lost as heat.\n" +
        "- The intermediates formed along the way can be drawn off to build other molecules.\n" +
        "- Respiration **releases CO₂** to the atmosphere; **photosynthesis** and **carboxylation** take CO₂ in.",
      table: {
        columns: ["Point", "Burning in a flame", "Respiration in a cell"],
        rows: [
          { cells: ["Speed", "All at once", "In many small steps"] },
          { cells: ["Control", "None", "Each step run by its own enzyme"] },
          { cells: ["Where the energy goes", "Lost as heat and light", "Much of it stored in ATP"] },
          {
            cells: ["Gas given out", "CO₂", "CO₂, added to the atmosphere"],
            noteAmber: "23 April 2026, Shift II offered photosynthesis, respiration, carboxylation and nitrification.",
            pyqExampleId: "c2a406b6-b1bb-455a-93b4-de78eea6aa92",
          },
          { cells: ["Side products for building", "None", "Intermediates can be used to make other molecules"] },
        ],
      },
      pyqExampleId: "dbc0a45c-2a6e-42e2-90df-e29b7f216877",
      selfCheckExample: {
        prompt: "A matchstick can burn a spoonful of sugar in seconds, while a cell takes many steps to oxidise the same sugar. Give two gains the cell gets from its slow way.",
        steps: [
          "Energy comes out a little at a time, so it can be caught and stored in ATP instead of being lost as heat.",
          "The compounds formed between the steps can be pulled out to build other molecules.",
        ],
        answer: "More of the energy is stored as ATP, and the intermediates are available for building other molecules.",
      },
      practiceSet: [
        { prompt: "Which process takes CO₂ out of the air: photosynthesis or respiration?", answer: "Photosynthesis" },
        { prompt: "Is breathing a physical process or a chemical one?", answer: "A physical process (movement of air)" },
        { prompt: "In which molecule is the energy of stepwise oxidation stored?", answer: "ATP" },
        { prompt: "What controls each step of stepwise oxidation?", answer: "Its own enzyme" },
      ],
      traps: [
        {
          title: "Breathing is not cellular respiration",
          body: "**Breathing** and **external respiration** move or exchange gases. The oxidation of food with ATP formed is **cellular respiration**, the answer the CET wants.",
        },
        {
          title: "Respiration gives CO₂; carboxylation takes it",
          body: "**Carboxylation** adds CO₂ to a compound, as in photosynthesis, so it removes CO₂ from the air. **Respiration** is the process that adds it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrast-rq",
      name: "Respiratory quotient",
      intuition:
        "Different foods need different amounts of oxygen to burn. Carbohydrates already carry a lot of oxygen, so the CO₂ out equals the O₂ in. Fats carry very little, so they need extra oxygen, and less CO₂ comes out than O₂ goes in. Organic acids carry plenty, so more CO₂ comes out. Dividing one gas by the other tells you which food is being respired.",
      definition:
        "Respiratory quotient (R.Q.):\n" +
        "- **R.Q. = volume of CO₂ released ÷ volume of O₂ consumed**, in the same time.\n" +
        "- **Carbohydrates**: R.Q. = **1**. Glucose: 6 CO₂ ÷ 6 O₂.\n" +
        "- **Fats**: R.Q. **less than 1**, about **0.7**. Tripalmitin: 102 CO₂ ÷ 145 O₂.\n" +
        "- **Proteins**: R.Q. about **0.9**.\n" +
        "- **Organic acids**: R.Q. **more than 1** (malic acid 1.33, oxalic acid 4).\n" +
        "- **Anaerobic respiration**: CO₂ is released and no O₂ is used, so R.Q. is **infinite**.",
      formula: {
        label: "Respiratory quotient",
        latex: "\\text{R.Q.} = \\dfrac{\\text{volume of CO}_2 \\text{ released}}{\\text{volume of O}_2 \\text{ consumed}}",
        symbols: [
          { symbol: "R.Q. = 1", meaning: "carbohydrate" },
          { symbol: "R.Q. < 1", meaning: "fat (about 0.7) or protein (about 0.9)" },
          { symbol: "R.Q. > 1", meaning: "organic acid" },
        ],
      },
      authoredExample: {
        prompt: "Malic acid is respired: \\(\\text{C}_4\\text{H}_6\\text{O}_5 + 3\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 3\\text{H}_2\\text{O}\\). Find its R.Q. and say whether it is above or below 1.",
        steps: [
          "CO₂ released: 4 molecules. O₂ consumed: 3 molecules.",
          "R.Q. \\(= 4 \\div 3 \\approx 1.33\\).",
          "That is more than 1, as expected for an organic acid, which carries much of its own oxygen.",
        ],
        answer: "R.Q. ≈ 1.33, more than 1.",
      },
      pyqExampleId: "5e94ffd4-814c-42cc-b700-f9d0d0f0da07",
      selfCheckExample: {
        prompt: "Germinating seeds take in 50 mL of oxygen and give out 45 mL of carbon dioxide in an hour. Find the R.Q. and name the kind of food they are most likely using.",
        steps: [
          "R.Q. \\(= 45 \\div 50 = 0.9\\).",
          "An R.Q. of about 0.9 fits protein.",
        ],
        answer: "R.Q. = 0.9; protein.",
      },
      practiceSet: [
        { prompt: "Find the R.Q. of oxalic acid from \\(2(\\text{COOH})_2 + \\text{O}_2 \\rightarrow 4\\text{CO}_2 + 2\\text{H}_2\\text{O}\\).", answer: "4", method: "\\(4 \\div 1\\)" },
        { prompt: "A tissue releases 60 mL of CO₂ and consumes 60 mL of O₂. What is its R.Q., and what is it respiring?", answer: "1; carbohydrate", method: "\\(60 \\div 60\\)" },
        { prompt: "Find the R.Q. of tripalmitin, which releases 102 CO₂ for every 145 O₂ it uses.", answer: "About 0.7", method: "\\(102 \\div 145 \\approx 0.70\\)" },
        { prompt: "What is the R.Q. of glucose in aerobic respiration?", answer: "1", method: "\\(6 \\div 6\\)" },
      ],
      traps: [
        {
          title: "CO₂ goes on top",
          body: "Every option set offers the fraction upside down. R.Q. is **CO₂ released ÷ O₂ consumed**. Read both words too: CO₂ is *released*, O₂ is *consumed*.",
        },
        {
          title: "Below 1 is fat, above 1 is an organic acid",
          body: "Less CO₂ out than O₂ in means R.Q. **below 1**, which points to **fats**, not to a sugar such as glucose, fructose or galactose (all R.Q. 1).",
        },
      ],
    },
  ],
};
