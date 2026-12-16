import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PC_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Problems",
  title: "Percentage Problems",
  oneLineDefinition:
    "A percentage is a number out of 100, so x% of a quantity is x/100 of it; most problems either find a part, find the whole from a part, or compare two amounts.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three find a part or the whole (students not good at a subject, a metal in an alloy, the whole school from the number of girls), and three compare or chain percentages (how much less one income is, the educated share of a city, a salary after three payments).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9pcpr-part",
      name: "A part and the whole",
      intuition:
        "Per cent means out of 100. If 30% of a class wear glasses, then 30 out of every 100 do. For a class of 40, that is 30/100 of 40 = 12 children. Turn the sentence round and you can find the whole: if 12 children are 30%, then 1% is 12 ÷ 30 and 100% is 40.",
      definition:
        "- **x% of A** = \\(\\frac{x}{100} \\times A\\).\n" +
        "- **A as a percentage of B** = \\(\\frac{A}{B} \\times 100\\). B is the whole, the thing after \"of\".\n" +
        "- **Whole from a part**: if p% of the whole is N, the whole is \\(N \\times \\frac{100}{p}\\).\n" +
        "- **The rest**: if 65% are boys, the girls are 100% − 65% = 35%. Use the rest when the question asks about the others.\n" +
        "- In a mixture, the whole is everything mixed together: 3 kg of sand in 3 + 9 = 12 kg is 25%.",
      formula: {
        label: "Part, whole and percentage",
        latex: "\\text{part} = \\frac{p}{100} \\times \\text{whole}, \\qquad p = \\frac{\\text{part}}{\\text{whole}} \\times 100, \\qquad \\text{whole} = \\text{part} \\times \\frac{100}{p}",
        symbols: [{ symbol: "p", meaning: "the percentage" }],
      },
      authoredExample: {
        prompt: "In a village, 35% of the people own a bicycle. 260 people do not own one. How many people live in the village?",
        steps: [
          "People without a bicycle: \\(100\\% - 35\\% = 65\\%\\).",
          "So 65% of the village is 260.",
          "Whole \\(= 260 \\times \\frac{100}{65} = 400\\).",
        ],
        answer: "400 people",
      },
      selfCheckExample: {
        prompt: "A fruit basket has 9 mangoes and 21 apples. What percentage of the fruit are mangoes?",
        steps: ["9 out of 30 fruits: 9/30 × 100."],
        answer: "30%",
      },
      practiceSet: [
        { prompt: "Find 45% of 80.", answer: "36" },
        { prompt: "In a class of 40, 85% passed. How many failed?", answer: "15% of 40 = 6" },
        { prompt: "12 is 15% of what number?", answer: "12 × 100 ÷ 15 = 80" },
        { prompt: "5 litres of juice are mixed with 15 litres of water. What percentage of the mixture is juice?", answer: "5/20 × 100 = 25%" },
      ],
      pyqExampleId: "afb91435-06d5-498a-b1ac-1103e04f2901",
      traps: [
        {
          title: "Answering with the part given instead of the part asked",
          body: "If the question gives the boys' percentage and asks about the girls, take the boys' percentage from 100% first.",
        },
        {
          title: "Dividing by one part instead of the whole",
          body: "In a mixture of 4 kg and 16 kg, the first part is 4 out of 20 kg, which is 20%, not 4 out of 16.",
        },
        {
          title: "Multiplying by the percentage when the whole is wanted",
          body: "If 20% of a number is 50, the number is 50 × 100 ÷ 20 = 250, not 20% of 50.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9pcpr-change",
      name: "Percent more or less, and percentages in steps",
      intuition:
        "Start with 100. That one trick makes most of these easy. If A earns 25% more than B, then B earns 100 and A earns 125. If a price falls by 10% and the new price falls by another 10%, then 100 becomes 90 and then 81, not 80.",
      definition:
        "- **Percent more or less** is always worked out on the amount you **compare with** (the one after \"than\").\n" +
        "- If A is r% more than B, then B is less than A by \\(\\frac{r}{100 + r} \\times 100\\%\\). Take B = 100 to see it.\n" +
        "- **Percent of what is left**: after spending a% you keep (100 − a)%. Then b% of **that** is taken, not b% of the start. Keep: \\(\\frac{100 - a}{100} \\times \\frac{100 - b}{100}\\) of the start.\n" +
        "- **Two groups together**: give each group a number that fits the ratio (2 : 3 becomes 200 and 300), find each group's part, add the parts and divide by the total.",
      formula: {
        label: "Percent less, and what is left after two cuts",
        latex: "\\text{less by } \\frac{r}{100 + r} \\times 100\\%, \\qquad \\text{left} = \\text{start} \\times \\frac{100 - a}{100} \\times \\frac{100 - b}{100}",
        symbols: [
          { symbol: "r", meaning: "the percentage by which one amount is more than the other" },
          { symbol: "a, b", meaning: "the two percentages taken away one after the other" },
        ],
      },
      authoredExample: {
        prompt: "A man spends 20% of his income on rent. Of the rest, he spends 25% on food. He is left with ₹ 18,000. Find his income.",
        steps: [
          "After rent he keeps 80% of his income. After food he keeps 75% of that.",
          "So he keeps \\(\\frac{80}{100} \\times \\frac{75}{100} = \\frac{60}{100}\\), which is 60% of his income.",
          "60% of the income is ₹ 18,000, so the income is \\(18000 \\times \\frac{100}{60} = 30000\\) rupees.",
        ],
        answer: "₹ 30,000",
      },
      selfCheckExample: {
        prompt: "The price of a book is 25% more than the price of a pen. By what percent is the pen's price less than the book's?",
        steps: ["Pen 100, book 125. The pen is 25 less out of 125."],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "Ravi's height is 20% more than Sohan's. By what percent is Sohan's height less than Ravi's?", answer: "20 ÷ 120 × 100 = 16⅔%" },
        { prompt: "A price of ₹ 500 is cut by 10%, and the new price is cut by another 10%. Find the final price.", answer: "500 × 0.9 × 0.9 = ₹ 405" },
        { prompt: "In a school, boys and girls are in the ratio 1 : 1. 40% of the boys and 60% of the girls play chess. What percentage of all the students play chess?", answer: "Take 100 each: 40 + 60 = 100 of 200, so 50%" },
        { prompt: "A tank is 40% full. 50% of the water in it is used. What percentage of the tank is now full?", answer: "50% of 40% = 20%" },
      ],
      pyqExampleId: "f1b19097-e708-4020-b28f-11e8bba02c2c",
      traps: [
        {
          title: "Thinking more by 50% means less by 50%",
          body: "If A is 50% more than B, take B = 100 and A = 150. B is 50 less out of 150, which is 33⅓% less, not 50%.",
        },
        {
          title: "Adding percentages taken in steps",
          body: "A 10% cut followed by a 20% cut on what is left is not a 30% cut. 100 becomes 90, then 72: a 28% cut.",
        },
        {
          title: "Averaging the two groups' percentages",
          body: "When the groups have different sizes, the plain average of their percentages is wrong. Give each group its number from the ratio and add the actual counts.",
        },
      ],
    },
  ],
};
