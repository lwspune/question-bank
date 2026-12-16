import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PC_PERCENT_NOTE: SubtopicNote = {
  subtopicName: "Writing as a Percentage",
  title: "Writing as a Percentage",
  oneLineDefinition:
    "To write one amount as a percentage of another, divide the part by the whole and multiply by 100; a rise in price is the increase divided by the old price, times 100.",
  whyItMatters:
    "Six of the 13 questions are on this page, two EASY and four MODERATE. Four write one amount as a percentage of another (marks out of 400, savings out of earnings, 6 hours out of 4 days, runs made by running), one finds the percentage rise in the price of petrol, and one compares two test scores as percentages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6pcpe-percent",
      name: "One amount as a percentage of another",
      intuition:
        "A percentage tells you how many out of 100. If you got 45 out of 50, that is 90 out of 100, so 90%. Dividing the part by the whole and multiplying by 100 turns any \"out of\" into \"out of 100\".",
      definition:
        "- **Percentage = part ÷ whole × 100.**\n" +
        "- The **whole** is the amount the question compares with: savings out of **earnings**, marks out of the **total marks**.\n" +
        "- Put both amounts in the **same unit** first: 4 days = 96 hours, 2 hours = 120 minutes.\n" +
        "- If the part is not given, find it first: savings = earnings − spending; runs by running = total runs − runs from fours and sixes.\n" +
        "- A boundary is 4 runs and a six is 6 runs.",
      formula: {
        label: "Percentage",
        latex: "\\text{Percentage} = \\frac{\\text{part}}{\\text{whole}} \\times 100",
        symbols: [
          { symbol: "part", meaning: "the amount you are asked about" },
          { symbol: "whole", meaning: "the amount it is compared with, in the same unit" },
        ],
      },
      authoredExample: {
        prompt: "A shopkeeper had 80 mangoes and sold 68 of them. What percentage of the mangoes is left?",
        steps: [
          "Left: \\(80 - 68 = 12\\) mangoes.",
          "Percentage left \\(= \\frac{12}{80} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      selfCheckExample: {
        prompt: "What percent of 2 hours is 30 minutes?",
        steps: ["2 hours = 120 minutes; 30 ÷ 120 × 100."],
        answer: "25%",
      },
      practiceSet: [
        { prompt: "Sita scored 42 marks out of 50. What is her percentage?", answer: "84%" },
        { prompt: "What percent of 1 day is 3 hours?", answer: "3 ÷ 24 × 100 = 12.5%" },
        { prompt: "A batsman scored 200 runs, including 10 boundaries of 4 and 5 sixes. What percent of his runs did he make by running?", answer: "200 − 70 = 130, so 65%" },
        { prompt: "A family earns ₹ 40,000 a month and saves ₹ 6,000. What percentage of its earnings does it save?", answer: "15%" },
      ],
      pyqExampleId: "7a5b86e0-1023-41f0-b9a4-3338ebbd379b",
      traps: [
        {
          title: "Dividing by the wrong whole",
          body: "Savings are a percentage of what is earned. Earning ₹ 500 and saving ₹ 100 is 100 ÷ 500 = 20%, not 100 ÷ 400 (the spending) = 25%.",
        },
        {
          title: "Mixing units",
          body: "6 hours out of 4 days is 6 out of 96 hours, which is 6¼%. Using 6 ÷ 4 compares hours with days.",
        },
        {
          title: "Answering the other part",
          body: "If 45 of 60 seats are filled, 75% are filled and 25% are empty. Read whether the question asks about the part used or the part left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pcpe-change",
      name: "Percentage rise and comparing scores",
      intuition:
        "A pen that cost ₹ 10 now costs ₹ 15. It went up by ₹ 5, which is half of the old price, so 50%. A rise is always measured against where the price started.",
      definition:
        "- **Increase = new value − old value.**\n" +
        "- **Percentage increase = increase ÷ old value × 100.** Divide by the **old** value, never the new one.\n" +
        "- A percentage increase can be **more than 100%**: a price that more than doubles has gone up by more than 100%.\n" +
        "- To compare two test scores out of the same total, write each as a percentage, then **subtract** the percentages.",
      formula: {
        label: "Percentage increase",
        latex: "\\text{Increase \\%} = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100",
        symbols: [
          { symbol: "old", meaning: "the value before the change" },
          { symbol: "new", meaning: "the value after the change" },
        ],
      },
      authoredExample: {
        prompt: "The price of a book rose from ₹ 40 to ₹ 50. Find the percentage increase.",
        steps: [
          "Increase \\(= 50 - 40 = 10\\) rupees.",
          "Percentage increase \\(= \\frac{10}{40} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "A town's population grew from 2,000 to 2,600. Find the percentage increase.",
        steps: ["The increase is 600; 600 ÷ 2000 × 100."],
        answer: "30%",
      },
      practiceSet: [
        { prompt: "A price goes up from ₹ 20 to ₹ 70. By what percentage has it gone up?", answer: "50 ÷ 20 × 100 = 250%" },
        { prompt: "Ravi scored 14 out of 20 in one test and 17 out of 20 in another. How many per cent more did he score in the second test?", answer: "70% and 85%, so 15% more" },
        { prompt: "The price of rice rose from ₹ 50 to ₹ 60 a kg. Find the percentage increase.", answer: "20%" },
        { prompt: "A plant grew from 30 cm to 75 cm. Find the percentage increase in its height.", answer: "45 ÷ 30 × 100 = 150%" },
      ],
      pyqExampleId: "8ce16bf8-a675-4e50-b481-707a4fea7ecd",
      traps: [
        {
          title: "Dividing by the new value",
          body: "From ₹ 60 to ₹ 75 is a rise of 15 ÷ 60 = 25%. Dividing by 75 gives 20%, which is wrong.",
        },
        {
          title: "Giving the new price as a percentage",
          body: "₹ 10 rising to ₹ 45 makes the new price 450% of the old one, but the RISE is 350%. Use the increase, not the new price.",
        },
        {
          title: "Subtracting marks instead of percentages",
          body: "To compare 30 out of 50 with 36 out of 50 as percentages, change both to percentages first (60% and 72%), then subtract: 12%.",
        },
      ],
    },
  ],
};
