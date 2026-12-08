import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_UM_PROPORTION_NOTE: SubtopicNote = {
  subtopicName: "Unitary Method and Proportion",
  title: "Unitary Method and Proportion",
  oneLineDefinition:
    "In direct proportion two quantities grow together and their ratio stays fixed; in inverse proportion one grows as the other shrinks and their product stays fixed; the unitary method finds the value of one unit first.",
  whyItMatters:
    "All seven questions of the chapter are on this page: three use direct proportion or a rate (a day's wages, a rise in temperature per hour, what stays constant), and four are inverse proportion (workers and days, people and food, boxes and mangoes per box).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9umpr-direct",
      name: "Unitary method and direct proportion",
      intuition:
        "If 4 pens cost Rs 48, one pen costs Rs 12, and 7 pens cost Rs 84. Finding the value of ONE first is the unitary method. More pens, more money, in the same ratio: that is direct proportion, so cost ÷ pens stays 12 whatever you buy.",
      definition:
        "- **Direct proportion**: x and y increase or decrease together in the same ratio, so **x ÷ y stays constant**.\n" +
        "- **Unitary method**: find the value for **one unit**, then multiply.\n" +
        "- A **rate** is a unitary value: rupees per day, km per hour, degrees per hour.\n" +
        "- Temperature **changes**: a change of 1 °C is a change of **1.8 °F** (the +32 is only for readings, not for changes).",
      formula: {
        label: "Direct proportion",
        latex: "\\frac{x_1}{y_1} = \\frac{x_2}{y_2}",
        symbols: [
          { symbol: "x, y", meaning: "two quantities that grow together" },
        ],
      },
      authoredExample: {
        prompt: "A machine fills 840 bottles in 12 minutes. How long will it take to fill 1330 bottles?",
        steps: [
          "Bottles per minute \\(= 840 \\div 12 = 70\\).",
          "Time \\(= 1330 \\div 70 = 19\\) minutes.",
        ],
        answer: "19 minutes",
      },
      selfCheckExample: {
        prompt: "A city cools from 30 °C to 18 °C in 4 hours. What is the fall per hour in °F?",
        steps: ["\\(12 \\div 4 = 3\\ ^\\circ\\)C per hour, and \\(3 \\times 1.8\\)."],
        answer: "5.4 °F per hour",
      },
      practiceSet: [
        { prompt: "A worker earns Rs 1200 for 8 days. How much for 15 days?", answer: "Rs 150 a day, so Rs 2250" },
        { prompt: "A car uses 6 litres for 90 km. How far will it go on 10 litres?", answer: "150 km" },
        { prompt: "If x and y are in direct proportion and x = 4 when y = 10, find y when x = 6.", answer: "15" },
        { prompt: "A tap fills 45 litres in 3 minutes. How many minutes for 120 litres?", answer: "8" },
      ],
      pyqExampleId: "6a988f3a-9595-4620-8cab-5716d1aa5649",
      traps: [
        {
          title: "Adding 32 to a change",
          body: "A rise of 10 °C is a rise of 18 °F. The +32 turns a READING into °F (10 °C is 50 °F); it does not belong in a difference.",
        },
        {
          title: "Thinking x − y stays the same",
          body: "In direct proportion the RATIO stays fixed. When 2 pens cost Rs 10 and 4 cost Rs 20, the difference changed but 10 ÷ 2 = 20 ÷ 4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9umpr-inverse",
      name: "Inverse proportion",
      intuition:
        "A wall takes 4 workers 6 days: 24 worker-days of work. Put on 8 workers and they share the same 24 worker-days, so it takes 3 days. More workers, fewer days: that is inverse proportion, and the product of the two never changes.",
      definition:
        "- **Inverse proportion**: when x increases, y decreases in the same ratio, so **x × y stays constant**.\n" +
        "- Workers × days = **total work** (worker-days); people × days = **total food** (person-days); boxes × items per box = **total items**.\n" +
        "- Find the fixed total first, then divide by the new value.",
      formula: {
        label: "Inverse proportion",
        latex: "x_1 \\times y_1 = x_2 \\times y_2",
        symbols: [
          { symbol: "x, y", meaning: "two quantities where one rises as the other falls" },
        ],
      },
      authoredExample: {
        prompt: "A camp of 60 people has food for 15 days. 15 more people join. How long will the food last now?",
        steps: [
          "Total food \\(= 60 \\times 15 = 900\\) person-days.",
          "Now there are 75 people: \\(900 \\div 75 = 12\\) days.",
        ],
        answer: "12 days",
      },
      selfCheckExample: {
        prompt: "12 workers build a road in 10 days. How many days will 8 workers take?",
        steps: ["\\(12 \\times 10 = 120\\) worker-days, and \\(120 \\div 8\\)."],
        answer: "15 days",
      },
      practiceSet: [
        { prompt: "Oranges fill 30 boxes of 16 each. How many boxes if each holds 24?", answer: "480 ÷ 24 = 20" },
        { prompt: "A car at 60 km/h takes 5 hours. How long at 75 km/h?", answer: "300 ÷ 75 = 4 hours" },
        { prompt: "10 pumps empty a tank in 9 hours. How many pumps empty it in 6 hours?", answer: "15" },
        { prompt: "Food for 50 hostel students lasts 30 days. 10 students leave. How long does it last now?", answer: "1500 ÷ 40 = 37.5 days" },
      ],
      pyqExampleId: "ec1be9d4-576f-4ca4-bad9-89038bc7308d",
      traps: [
        {
          title: "Multiplying when you should divide",
          body: "Fewer workers need MORE days, not fewer. Check your answer moves the right way before you mark it.",
        },
        {
          title: "Using the number who left",
          body: "If 30 of 90 people leave, divide by the 60 who remain, not by 30.",
        },
      ],
    },
  ],
};
