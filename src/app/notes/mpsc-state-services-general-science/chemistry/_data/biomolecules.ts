import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_BIOMOLECULES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates and Fats",
  title: "Carbohydrates and Fats",
  oneLineDefinition:
    "Mono-, di-, tri- and polysaccharides, what sucrose gives on hydrolysis, fats and oils as lipids, and the iodine value.",
  whyItMatters:
    "Five questions in the bank, three of them on sugars. Learn one example of each kind of saccharide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschbm-carbs",
      name: "Sugars",
      intuition: "Sugars are counted by how many simple units are joined: one, two, three or many.",
      definition:
        "- **Monosaccharide**: glucose, fructose. **Disaccharide**: sucrose. **Trisaccharide**: raffinose. **Polysaccharide**: starch, cellulose.\n" +
        "- Sucrose hydrolyses to **equal amounts of glucose and fructose**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Sucrose on hydrolysis yields", "Glucose and fructose"], pyqExampleId: "34847878-ee0b-4f2f-a5a5-86a1987dc679" },
          { cells: ["A disaccharide among glucose, fructose, sucrose, cellulose", "Sucrose"], pyqExampleId: "c37a8f98-7858-4909-afb2-19b8dad2b18e" },
          { cells: ["Match mono-, di-, tri-, polysaccharide", "Glucose, sucrose, raffinose, starch"], pyqExampleId: "9aa50636-d089-4c04-af70-a448ecb07ff4" },
        ],
      },
      pyqExampleId: "9aa50636-d089-4c04-af70-a448ecb07ff4",
      selfCheckExample: {
        prompt: "Lactose, the sugar in milk, is made of one glucose and one galactose unit. What kind of saccharide is it?",
        steps: ["Count the simple sugar units.", "Two units make a disaccharide."],
        answer: "A disaccharide.",
      },
      practiceSet: [{ prompt: "Name a trisaccharide.", answer: "Raffinose" }],
      traps: [
        {
          title: "No ribose from sucrose",
          body: "Ribose is the sugar of RNA. Sucrose splits into **glucose and fructose** only.",
        },
        {
          title: "Cellulose is many units",
          body: "Glucose and fructose are single units and cellulose is a polysaccharide. Only **sucrose** is a disaccharide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschbm-fats",
      name: "Fats and oils",
      intuition: "Fats and oils are lipids; the more double bonds an oil has, the more iodine it takes up.",
      definition:
        "- Fats and oils are **lipids**: esters of glycerol and fatty acids.\n" +
        "- The **iodine value** measures **unsaturation** (double bonds). Saponification value measures molecule size; acid value, free fatty acids.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Fats and oils belong to", "Lipids"], pyqExampleId: "c65f7ca4-310e-42a5-8db7-9c0cd752b890" },
          { cells: ["Estimates unsaturation in oils and fats", "Iodine value"], pyqExampleId: "bbcc154d-f658-4065-8282-8e81d0625c1d" },
        ],
      },
      pyqExampleId: "bbcc154d-f658-4065-8282-8e81d0625c1d",
      selfCheckExample: {
        prompt: "Oil A has more double bonds than oil B. Which has the higher iodine value?",
        steps: ["Iodine adds across double bonds.", "More double bonds take up more iodine."],
        answer: "Oil A.",
      },
      practiceSet: [{ prompt: "Which value measures free fatty acids in an oil?", answer: "Acid value" }],
      traps: [
        {
          title: "Iodine, not saponification",
          body: "Saponification value tells the size of the fat molecules. **Iodine value** tells how unsaturated they are.",
        },
        {
          title: "Fats are not carbohydrates",
          body: "Fats and oils contain C, H and O like sugars, but they are **lipids**, not carbohydrates or terpenes.",
        },
      ],
    },
  ],
};
