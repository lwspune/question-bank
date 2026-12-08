import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PC_OF_NOTE: SubtopicNote = {
  subtopicName: "Percent of a Quantity",
  title: "Percent of a Quantity",
  oneLineDefinition:
    "Per cent means out of 100, so a percent of a quantity is that fraction of it, and one quantity as a percent of another is the fraction multiplied by 100.",
  whyItMatters:
    "Six of the ten questions are on this page, four EASY and two MODERATE. Four ask for a percent of a quantity (125% of an hour, 7.5% of Rs 2000, two-fifths of one per cent of 100, a percent of a percent) and two ask what percent one number is of another, as in marks scored out of a total.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6pcof-quantity",
      name: "Finding a percent of a quantity",
      intuition:
        "Per cent means for every hundred. 25% of something is 25 parts out of every 100 parts of it, which is the same as one quarter. So to find a percent of a quantity, write the percent as a fraction with 100 below it and multiply.",
      definition:
        "- **x% = x/100.** 50% is a half, 25% a quarter, 10% a tenth, 1% a hundredth.\n" +
        "- **x% of a quantity = (x/100) × the quantity.**\n" +
        "- A percent can be **more than 100**: 125% of a number is bigger than the number.\n" +
        "- A percent can be **less than 1**: 0.5% of 200 is 1.\n" +
        "- For a percent of a percent, work from the inside out: first find the inner one, then take the outer percent of that answer.\n" +
        "- Change the units first if the answer is wanted in other units: one hour is 60 minutes.",
      formula: {
        label: "Percent of a quantity",
        latex: "x\\% = \\frac{x}{100} \\qquad x\\% \\text{ of } Q = \\frac{x}{100} \\times Q",
        symbols: [
          { symbol: "x", meaning: "the percent" },
          { symbol: "Q", meaning: "the quantity you take the percent of" },
        ],
      },
      authoredExample: {
        prompt: "Find 35% of 240 kg.",
        steps: [
          "Write the percent as a fraction: \\(35\\% = \\frac{35}{100}\\).",
          "Multiply: \\(\\frac{35}{100} \\times 240 = \\frac{35 \\times 240}{100} = \\frac{8400}{100} = 84\\).",
        ],
        answer: "84 kg",
      },
      selfCheckExample: {
        prompt: "Find 20% of 450.",
        steps: ["20% is one fifth, and one fifth of 450 is 90."],
        answer: "90",
      },
      practiceSet: [
        { prompt: "Find 150% of 60 minutes.", answer: "90 minutes" },
        { prompt: "Find 4% of Rs 2500.", answer: "Rs 100" },
        { prompt: "Find 0.5% of 400.", answer: "2" },
        { prompt: "Find 10% of 50% of 800.", answer: "50% of 800 is 400, and 10% of 400 is 40" },
      ],
      pyqExampleId: "67cad094-3a41-4dcd-bb7e-ca45be32e4eb",
      traps: [
        {
          title: "Reading a small percent as a whole number",
          body: "0.02% is two hundredths of one per cent, so it is 0.02/100 = 0.0002 as a fraction. 0.02% of 900 is 0.18, not 18.",
        },
        {
          title: "Thinking a percent cannot pass 100",
          body: "125% of 60 minutes is 75 minutes, more than the whole hour. Any percent over 100 gives more than the quantity you started with.",
        },
        {
          title: "Forgetting to change hours to minutes",
          body: "When the options are in minutes, turn one hour into 60 minutes before taking the percent.",
        },
        {
          title: "Reading a fraction-percent as a fraction",
          body: "Two-fifths of one per cent is (2/5) ÷ 100, not 2/5. Two-fifths of one per cent of 100 is 0.4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6pcof-express",
      name: "Writing one quantity as a percent of another",
      intuition:
        "To say what percent 39 is of 60, ask: if 60 were made into 100, what would 39 become? Write 39 out of 60 as a fraction and multiply by 100. Marks in a test are the usual example.",
      definition:
        "- **Percent = (part ÷ whole) × 100.**\n" +
        "- The **whole** is the total, the number you compare against: the maximum marks, the full price, the whole class.\n" +
        "- Both quantities must be in the **same units** before you divide.\n" +
        "- If a fraction has 100 below it, the number on top is already the percent: 65/100 is 65%.",
      formula: {
        label: "One quantity as a percent of another",
        latex: "\\text{percent} = \\frac{\\text{part}}{\\text{whole}} \\times 100",
        symbols: [
          { symbol: "part", meaning: "the quantity being described (marks scored, pass marks)" },
          { symbol: "whole", meaning: "the total it is compared with (maximum marks)" },
        ],
      },
      authoredExample: {
        prompt: "Ravi scored 42 marks out of 50. What percent of the marks did he score?",
        steps: [
          "Part = 42, whole = 50.",
          "\\(\\frac{42}{50} \\times 100 = 42 \\times 2 = 84\\).",
        ],
        answer: "84%",
      },
      selfCheckExample: {
        prompt: "What percent of 80 is 20?",
        steps: ["\\(\\frac{20}{80} = \\frac{1}{4}\\), and one quarter is 25%."],
        answer: "25%",
      },
      practiceSet: [
        { prompt: "Sita scored 18 marks out of 25. What percent is that?", answer: "72%" },
        { prompt: "What percent of one metre is 35 cm?", answer: "35%, because one metre is 100 cm" },
        { prompt: "A student needs 36 marks out of 90 to pass. What is the pass mark as a percent?", answer: "40%" },
        { prompt: "A student scored 30 out of 75 and failed by 6 marks. What percent are the pass marks?", answer: "Pass marks are 30 + 6 = 36, and 36 out of 75 is 48%" },
      ],
      pyqExampleId: "ec4b8434-14da-4e4c-b101-aa28bc219992",
      traps: [
        {
          title: "Dividing the wrong way round",
          body: "The total goes BELOW the line. 39 marks out of 60 is 39/60 × 100 = 65%, never 60/39 × 100.",
        },
        {
          title: "Using the marks scored as the pass mark",
          body: "When a student fails by 15 marks, the pass mark is the marks scored PLUS 15. A boy who scores 25 and fails by 15 needed 40.",
        },
        {
          title: "Mixing units",
          body: "Change both quantities to the same unit first: 35 cm of a metre is 35 out of 100 cm, which is 35%, not 35 out of 1.",
        },
      ],
    },
  ],
};
