import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_ACIDS_NOTE: SubtopicNote = {
  subtopicName: "Acids, Bases and Salts",
  title: "Acids, Bases and Salts",
  oneLineDefinition:
    "Natural acids and their sources, mineral acids, the pH of blood and of a strong acid, soap and turmeric, baking and washing soda, liming soil, drying agents and chlorinated water.",
  whyItMatters:
    "Ten questions in the bank, three of them on which everyday things are acidic or basic. Learn the table of natural acids first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschac-acids",
      name: "Acids, bases and pH",
      intuition: "Acids (आम्ल) give hydrogen ions, bases take them, and pH counts how many there are on a log scale.",
      definition:
        "- Natural acids: vinegar **acetic**, oranges and lemons **citric**, tamarind **tartaric**, tomatoes **oxalic**, curd **lactic**, ant and nettle stings **methanoic**.\n" +
        "- **Mineral acids** are inorganic: sulphuric, nitric, hydrochloric. Oxalic acid is organic.\n" +
        "- \\(\\text{pH} = -\\log_{10}[\\mathrm{H^+}]\\). **Blood**, at about 7.4, is slightly **basic**.\n" +
        "- **Soap is basic**: it turns a yellow turmeric stain reddish brown.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect pair among natural acids", "Nettle sting: sulphuric acid"], pyqExampleId: "79fdca7e-bae6-4846-82fe-da324b0e141f" },
          { cells: ["Mineral acids among oxalic, sulphuric, nitric, hydrochloric", "Sulphuric, nitric, hydrochloric"], pyqExampleId: "0f1d1f41-db95-4da5-8e13-95a3a1a94ad0" },
          { cells: ["Not acidic among bananas, blood, milk, tomatoes", "Blood"], pyqExampleId: "0c5bc3a4-711a-46e5-9477-6dc9acb0d03f" },
          { cells: ["pH of 0.10 M HCl", "\\(-\\log_{10}(1.0 \\times 10^{-1})\\)"], pyqExampleId: "83a36f65-154a-4d10-a822-c7f760b900b4" },
          { cells: ["Curry stain turns reddish brown with soap because", "Soap is basic"], pyqExampleId: "c185f1d9-6baa-4f46-b8e6-49c001e25d99" },
        ],
      },
      pyqExampleId: "79fdca7e-bae6-4846-82fe-da324b0e141f",
      selfCheckExample: {
        prompt: "What is the pH of pure water at room temperature?",
        steps: ["Pure water is neutral.", "Its hydrogen ion concentration is \\(10^{-7}\\) M."],
        answer: "7.",
      },
      practiceSet: [
        { prompt: "Which acid is in vinegar?", answer: "Acetic acid" },
        { prompt: "Is oxalic acid a mineral acid?", answer: "No, it is organic" },
      ],
      traps: [
        {
          title: "Nettles sting like ants",
          body: "Both an ant sting and a nettle sting carry **methanoic (formic) acid**. Sulphuric acid is the wrong pair.",
        },
        {
          title: "Blood is slightly basic",
          body: "Bananas, milk and tomatoes are acidic. **Blood**, at pH about 7.4, is the one that is **not** acidic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschac-salts",
      name: "Salts and household chemicals",
      intuition: "The common sodas, lime and chlorine are salts and bases put to work in the kitchen, the field and the water tank.",
      definition:
        "- **Baking soda** is sodium hydrogen carbonate, \\(\\mathrm{NaHCO_3}\\). **Washing soda** is sodium carbonate, \\(\\mathrm{Na_2CO_3}\\).\n" +
        "- Soil made acidic by fertilisers is treated with **lime** (lime water, चुन्याची निवळी).\n" +
        "- A **hygroscopic** substance takes up moisture, so it is a good **drying agent**.\n" +
        "- **Chlorine** is added to water to **kill germs**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Baking soda is sodium carbonate; washing soda is sodium hydrogen carbonate", "Neither is correct"], pyqExampleId: "e161d29c-b069-42cc-bc9e-2a63430b7579" },
          { cells: ["Neutralises soil acidity from fertilisers", "Lime water only"], pyqExampleId: "d7244891-3580-4253-957c-189f983fa22f" },
          { cells: ["A hygroscopic substance is a good", "Drying agent"], pyqExampleId: "85dfacbb-b4ac-475a-9c63-442cb305ffe4" },
          { cells: ["Water is treated with chlorine to", "Kill germs"], pyqExampleId: "8cf6ce2a-25c4-477e-91bf-de09aafa708b" },
        ],
      },
      pyqExampleId: "e161d29c-b069-42cc-bc9e-2a63430b7579",
      selfCheckExample: {
        prompt: "Which soda is used to soften hard water and to make glass?",
        steps: ["Baking soda is used in cooking.", "Sodium carbonate is the one used in cleaning, glass and soap."],
        answer: "Washing soda (sodium carbonate).",
      },
      practiceSet: [{ prompt: "What is the formula of baking soda?", answer: "\\(\\mathrm{NaHCO_3}\\)" }],
      traps: [
        {
          title: "The two sodas are swapped",
          body: "**Baking** soda is the **hydrogen** carbonate; **washing** soda is the carbonate. Both statements swap them, so neither is correct.",
        },
        {
          title: "Lime, not potash",
          body: "Potash is a potassium fertiliser and ammonium compounds add acidity. **Lime** neutralises acidic soil.",
        },
      ],
    },
  ],
};
