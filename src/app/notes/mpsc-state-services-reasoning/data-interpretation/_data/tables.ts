import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DI_TABLES_NOTE: SubtopicNote = {
  subtopicName: "Tables, Graphs and Charts",
  title: "Tables, Graphs and Charts",
  oneLineDefinition:
    "Read the headings and units first, work with sums before averages, turn pie shares and graph ratios into amounts, and accept an explanation only if it fits every number.",
  whyItMatters:
    "Five questions in the bank: one reads a population table, one asks which comment a table of results supports, and three read a line graph, a pie chart or a choice of graphs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsdita-table",
      name: "Reading tables",
      intuition:
        "A table (सारणी) holds more numbers than the question needs. Find the rows and columns asked about, note the units, and add before you divide.",
      definition:
        "1. Read the headings and units first: lakhs, crores, per cent.\n" +
        "2. **Average over years** = sum ÷ number of years. For a ratio of two averages over the same years, the counts cancel, so compare the sums.\n" +
        "3. **Percentage change** = (new − old) ÷ old × 100.\n" +
        "4. Estimate first to strike out far-off options; round only at the end.",
      authoredExample: {
        prompt: "Shop P sold 12, 15 and 18 (₹ lakh) in three years; shop Q sold 10, 14 and 12. Find the ratio of P's average sales to Q's.",
        steps: [
          "Sums: P = 45, Q = 36.",
          "Same number of years, so the ratio of averages is 45 : 36.",
        ],
        answer: "5 : 4",
      },
      selfCheckExample: {
        prompt: "Sales rise from 40 to 50. What is the percentage rise?",
        steps: ["10 ÷ 40 × 100."],
        answer: "25%",
      },
      practiceSet: [
        { prompt: "Output in four years is 20, 25, 30 and 25 units. Find the average.", answer: "25", method: "100 ÷ 4." },
      ],
      pyqExampleId: "22a4a0be-4649-4956-8d49-a1fad62e7006",
      traps: [
        {
          title: "Ignoring the units",
          body: "A table in lakhs and an option in thousands can look different and be the same. Read the unit line before you calculate.",
        },
        {
          title: "Ratio of one year for a ratio of averages",
          body: "A question about averages over all years needs every year's figure. One year's ratio is a distractor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsdita-chart",
      name: "Graphs, pie charts and what data shows",
      intuition:
        "A pie chart gives shares, a ratio graph gives one amount in terms of another, and a comment on data must fit all of it. Turn each picture into numbers before you judge.",
      definition:
        "1. **Pie chart:** a share of p% is p/100 of the total, drawn as p × 3.6 degrees.\n" +
        "2. **Graph of a ratio** (export ÷ import): one actual amount is needed to get the other.\n" +
        "3. **Choosing a graph:** a quantity that grows as a square bends upward; one that grows by a fixed amount each step is a straight line.\n" +
        "4. **Explaining data:** a comment is plausible only if it fits every figure. Compare like with like, such as one rate with another.\n" +
        "- Before comparing two groups, note what else differs between them, such as class size.",
      authoredExample: {
        prompt: "A pie chart gives one state 15% of 2,40,000 cases. How many cases is that, and what angle does its slice take?",
        steps: [
          "15/100 × 2,40,000 = 36,000.",
          "15 × 3.6 = 54.",
        ],
        answer: "36,000 cases, 54°",
      },
      selfCheckExample: {
        prompt: "A company's export to import ratio is 1.5 and its import is ₹ 200 crore. Find its export.",
        steps: ["Export = 1.5 × 200."],
        answer: "₹ 300 crore",
      },
      practiceSet: [
        { prompt: "Is the area of a square, plotted against its side, a straight line or a curve?", answer: "A curve bending upward", method: "Area is side squared." },
      ],
      pyqExampleId: "5b86179c-c6b8-4a93-9405-023c11ab87aa",
      traps: [
        {
          title: "Reading a ratio as an amount",
          body: "A ratio graph rising does not mean exports rose. Without one actual amount, the other cannot be found.",
        },
        {
          title: "A comment that fits one row",
          body: "A school may lead on one result and still not lead on the next. Check the comment against every row and column it speaks of.",
        },
      ],
    },
  ],
};
