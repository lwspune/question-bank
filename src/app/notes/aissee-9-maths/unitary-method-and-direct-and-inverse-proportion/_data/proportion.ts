import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_UM_PROPORTION_NOTE: SubtopicNote = {
  subtopicName: "Direct and Inverse Proportion",
  title: "Direct and Inverse Proportion",
  oneLineDefinition:
    "Two quantities are in direct proportion when their ratio stays the same, and in inverse proportion when their product stays the same; the unitary method finds the value of one unit first.",
  whyItMatters:
    "All eight questions of the chapter are on this page. One uses the unitary method on prices, three are about direct proportion (a pole and its shadow, which pairs vary directly, two tables), and four are about inverse proportion (food lasting for more or fewer people, and which pairs vary inversely).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9umpr-unitary",
      name: "The unitary method",
      intuition:
        "If 3 pens cost ₹ 36, you can find the cost of any number of pens by first finding the cost of one pen, ₹ 12. That single step, from many to one and then from one to many, is the unitary method.",
      definition:
        "- **Step 1**: find the value of **one unit** by dividing (cost of 1 = total cost ÷ number of units).\n" +
        "- **Step 2**: multiply by the number of units you want.\n" +
        "- When several items are bought, find **each item's** unit price on its own, then add the costs.\n" +
        "- Keep the units straight: a price per kg is not a price per dozen.",
      formula: {
        label: "Unitary method",
        latex: "\\text{value of } n \\text{ units} = \\frac{\\text{given value}}{\\text{given units}} \\times n",
        symbols: [{ symbol: "n", meaning: "the number of units you want" }],
      },
      authoredExample: {
        prompt: "6 notebooks cost ₹ 270 and 4 pens cost ₹ 60. Find the cost of 10 notebooks and 10 pens.",
        steps: [
          "One notebook: \\(270 \\div 6 = 45\\) rupees. One pen: \\(60 \\div 4 = 15\\) rupees.",
          "10 notebooks: \\(10 \\times 45 = 450\\). 10 pens: \\(10 \\times 15 = 150\\).",
          "Total \\(= 450 + 150 = 600\\) rupees.",
        ],
        answer: "₹ 600",
      },
      selfCheckExample: {
        prompt: "7 metres of cloth cost ₹ 840. Find the cost of 3 metres.",
        steps: ["One metre costs 840 ÷ 7 = 120 rupees. Then 3 × 120."],
        answer: "₹ 360",
      },
      practiceSet: [
        { prompt: "A car runs 60 km on 4 litres of petrol. How far will it run on 9 litres?", answer: "15 km a litre, so 135 km" },
        { prompt: "9 chairs cost ₹ 4,500. Find the cost of 4 chairs.", answer: "₹ 500 each, so ₹ 2,000" },
        { prompt: "3 kg of rice cost ₹ 150 and 2 kg of sugar cost ₹ 90. Find the cost of 5 kg of rice and 5 kg of sugar.", answer: "5 × 50 + 5 × 45 = ₹ 475" },
        { prompt: "A machine fills 240 bottles in 8 minutes. How many bottles does it fill in 5 minutes?", answer: "30 a minute, so 150" },
      ],
      pyqExampleId: "af122d25-8ba6-41b5-87d5-8eb1caaab324",
      traps: [
        {
          title: "Mixing up the units of different items",
          body: "When one item is priced per kg and another per dozen, find each unit price on its own. Never divide a total by the number of all the items together.",
        },
        {
          title: "Multiplying before finding one unit",
          body: "Divide first to get the value of one unit, then multiply. Multiplying the total by the new number of units gives a value far too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9umpr-direct",
      name: "Direct proportion",
      intuition:
        "Buy twice as many pens and you pay twice as much. When one quantity doubles and the other doubles too, always in the same ratio, they are in direct proportion. Dividing one by the other always gives the same number.",
      definition:
        "- x and y are in **direct proportion** when **y ÷ x stays the same** for every pair: if x is doubled, y is doubled; if x is halved, y is halved.\n" +
        "- So \\(\\frac{x_1}{y_1} = \\frac{x_2}{y_2}\\).\n" +
        "- To test a table, divide y by x for **every** column. One different answer is enough to say they are **not** in direct proportion.\n" +
        "- Examples: cost and number of items, distance and petrol used (at a fixed speed), fees collected and number of students, height of an object and its shadow at the same time of day.\n" +
        "- Both quantities going up is **not** enough: they must go up in the **same ratio**.",
      formula: {
        label: "Direct proportion",
        latex: "\\frac{x_1}{y_1} = \\frac{x_2}{y_2}",
        symbols: [
          { symbol: "x₁, y₁", meaning: "the first pair of values" },
          { symbol: "x₂, y₂", meaning: "the second pair of values" },
        ],
      },
      authoredExample: {
        prompt: "A 6 m high flagpole casts a shadow 4 m long. At the same time, a building casts a shadow 18 m long. Find the height of the building.",
        steps: [
          "Height and shadow are in direct proportion: \\(\\frac{6}{4} = \\frac{h}{18}\\).",
          "\\(h = \\frac{6 \\times 18}{4} = 27\\) m.",
        ],
        answer: "27 m",
      },
      selfCheckExample: {
        prompt: "In a table, x takes the values 2, 5, 8 and y takes the values 10, 25, 40. Are x and y in direct proportion?",
        steps: ["y ÷ x is 5 every time."],
        answer: "Yes, y = 5x",
      },
      practiceSet: [
        { prompt: "x and y are in direct proportion, and y = 12 when x = 3. Find y when x = 7.", answer: "y ÷ x = 4, so y = 28" },
        { prompt: "In a table, x takes the values 1, 2, 3 and y takes the values 4, 8, 13. Are x and y in direct proportion?", answer: "No, 13 ÷ 3 is not 4" },
        { prompt: "Are the number of eggs bought and the cost paid in direct proportion?", answer: "Yes, twice the eggs cost twice as much" },
        { prompt: "A tap fills 50 litres in 2 minutes. How many litres does it fill in 7 minutes?", answer: "175 litres" },
      ],
      pyqExampleId: "51eca0dd-da22-4b41-9c43-060d8196f5a8",
      traps: [
        {
          title: "Checking only the first column of a table",
          body: "A table may fit for three columns and break in the fourth. Divide y by x in every column before saying the values are in direct proportion.",
        },
        {
          title: "Calling every 'both go up' pair direct",
          body: "A person's age and height both go up, but not in a fixed ratio, so they are not in direct proportion.",
        },
        {
          title: "Putting the pairs the wrong way round",
          body: "Keep height over shadow on both sides: 6/4 = h/18, not 6/4 = 18/h.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9umpr-inverse",
      name: "Inverse proportion",
      intuition:
        "A store of food that feeds 10 people for 6 days holds 60 'person-days' of food. Feed 20 people and it lasts only 3 days. When one quantity goes up and the other goes down so that their product stays the same, they are in inverse proportion.",
      definition:
        "- x and y are in **inverse proportion** when **x × y stays the same**: if x is doubled, y is halved.\n" +
        "- So \\(x_1 y_1 = x_2 y_2\\).\n" +
        "- Examples: **speed and time** for a fixed distance, **workers and days** for a fixed job, **people and days** a food store lasts.\n" +
        "- **Food questions**: total food = people × days. New days = total food ÷ new number of people.\n" +
        "- If people **join**, add them to get the new number; if people **leave**, take them away. Use the **new total**, not the number who joined or left.",
      formula: {
        label: "Inverse proportion",
        latex: "x_1 y_1 = x_2 y_2",
        symbols: [
          { symbol: "x₁, y₁", meaning: "the first pair of values, for example people and days" },
          { symbol: "x₂, y₂", meaning: "the second pair of values" },
        ],
      },
      authoredExample: {
        prompt: "A hostel has food for 150 students for 36 days. 30 students leave on the first day. How long will the food last now?",
        steps: [
          "The food is \\(150 \\times 36 = 5400\\) student-days.",
          "Students now: \\(150 - 30 = 120\\).",
          "Days \\(= 5400 \\div 120 = 45\\).",
        ],
        answer: "45 days",
      },
      selfCheckExample: {
        prompt: "6 workers finish a job in 12 days. How many days will 9 workers take, working at the same rate?",
        steps: ["The job is 6 × 12 = 72 worker-days. Then 72 ÷ 9."],
        answer: "8 days",
      },
      practiceSet: [
        { prompt: "A car takes 4 hours to cover a distance at 60 km/h. How long will it take at 80 km/h?", answer: "240 ÷ 80 = 3 hours" },
        { prompt: "A store has food for 50 soldiers for 24 days. How long will it last for 60 soldiers?", answer: "1200 ÷ 60 = 20 days" },
        { prompt: "Which pair varies inversely: number of workers and time for a fixed job, or number of books and their cost?", answer: "Workers and time" },
        { prompt: "x and y are in inverse proportion, and y = 15 when x = 4. Find y when x = 10.", answer: "xy = 60, so y = 6" },
      ],
      pyqExampleId: "9ec3d3c0-b2ff-4bcb-a90b-ded300f3a911",
      traps: [
        {
          title: "Using direct proportion when the food runs out faster",
          body: "More people make the food last fewer days. Multiply people by days for the total, then divide; never set up people ÷ days as equal ratios.",
        },
        {
          title: "Dividing by the number who joined",
          body: "If 25 join a camp of 100, divide the total food by the new number, 125, not by 25.",
        },
        {
          title: "Calling speed and distance inverse",
          body: "At a fixed time, a faster speed covers more distance, so speed and distance are direct. It is speed and time, for a fixed distance, that are inverse.",
        },
      ],
    },
  ],
};
