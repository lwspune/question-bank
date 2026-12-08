import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_RP_UNITARY_NOTE: SubtopicNote = {
  subtopicName: "Unitary Method",
  title: "Unitary Method",
  oneLineDefinition:
    "In the unitary method you first find the value of ONE item (or one minute, one unit) and then multiply to get the value of as many as you need.",
  whyItMatters:
    "Four of the thirteen questions are on this page, all EASY: letters typed in 6 minutes from letters typed in half an hour, how many bananas Rs 25 buys, the weight of 16 containers from 8, and the total weight of 3 melons and 10 apples.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6rpun-one",
      name: "Find one, then many",
      intuition:
        "If 8 bananas cost Rs 40, one banana costs Rs 5. Now any question is easy: 3 bananas cost Rs 15, and Rs 25 buys 5 bananas. Going through ONE is what makes the method work for any numbers.",
      definition:
        "- **Step 1**: value of one = total value ÷ number of items.\n" +
        "- **Step 2**: value of many = value of one × number wanted. Or **number you can get = money ÷ price of one**.\n" +
        "- Change units first: half an hour = 30 minutes.\n" +
        "- If the new number is a simple multiple (16 is twice 8), just multiply by that.",
      formula: {
        label: "Unitary method",
        latex: "\\text{value of } n = \\frac{\\text{total value}}{\\text{items}} \\times n",
        symbols: [
          { symbol: "n", meaning: "the number of items wanted" },
        ],
      },
      authoredExample: {
        prompt: "A machine makes 360 bottles in 1 hour. How many bottles does it make in 10 minutes?",
        steps: [
          "1 hour = 60 minutes, so in one minute it makes \\(360 \\div 60 = 6\\) bottles.",
          "In 10 minutes: \\(6 \\times 10 = 60\\).",
        ],
        answer: "60 bottles",
      },
      selfCheckExample: {
        prompt: "5 pens cost Rs 60. What do 8 pens cost?",
        steps: ["One pen costs 60 ÷ 5 = Rs 12; 8 pens cost 8 × 12."],
        answer: "Rs 96",
      },
      practiceSet: [
        { prompt: "12 eggs cost Rs 72. How many eggs can you buy for Rs 30?", answer: "5" },
        { prompt: "A car goes 150 km on 10 litres of petrol. How far does it go on 4 litres?", answer: "60 km" },
        { prompt: "6 bags of rice weigh 150 kg. What do 18 bags weigh?", answer: "450 kg" },
        { prompt: "A typist types 900 words in 15 minutes. How many words in 4 minutes?", answer: "240" },
      ],
      pyqExampleId: "ab6674d2-4cdc-4afb-95d3-2854d98f25aa",
      traps: [
        {
          title: "Mixing hours and minutes",
          body: "540 letters in half an hour is 540 in 30 minutes, so 18 a minute and 108 in 6 minutes.",
        },
        {
          title: "Dividing the wrong way",
          body: "The price of one is total cost ÷ number of items (40 ÷ 8 = 5), not items ÷ cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6rpun-total",
      name: "Totals from the value of one",
      intuition:
        "When the question already gives the weight or price of one of each thing, just multiply each by how many there are and add the results.",
      definition:
        "- **Total = (number of the first kind × value of one) + (number of the second kind × value of one)**.\n" +
        "- Keep every value in the same unit (grams with grams).\n" +
        "- 1 kg = 1000 g, so a total in grams can be turned into kg by dividing by 1000.",
      formula: {
        label: "Total of two kinds",
        latex: "\\text{Total} = n_1 v_1 + n_2 v_2",
        symbols: [
          { symbol: "n₁, n₂", meaning: "how many of each kind" },
          { symbol: "v₁, v₂", meaning: "the value (weight, price) of one of each kind" },
        ],
      },
      authoredExample: {
        prompt: "A notebook costs Rs 30 and a pen Rs 12. Find the cost of 4 notebooks and 5 pens.",
        steps: [
          "Notebooks: \\(4 \\times 30 = 120\\). Pens: \\(5 \\times 12 = 60\\).",
          "Total: \\(120 + 60 = 180\\).",
        ],
        answer: "Rs 180",
      },
      selfCheckExample: {
        prompt: "A brick weighs 3 kg and a stone 5 kg. Find the weight of 2 bricks and 4 stones.",
        steps: ["6 kg + 20 kg."],
        answer: "26 kg",
      },
      practiceSet: [
        { prompt: "An orange weighs 150 g and a banana 100 g. Find the weight of 4 oranges and 6 bananas in kg.", answer: "1.2 kg" },
        { prompt: "A chair costs Rs 500 and a table Rs 1500. Find the cost of 4 chairs and 1 table.", answer: "Rs 3500" },
        { prompt: "A ticket for a child is Rs 40 and for an adult Rs 80. Find the cost for 3 children and 2 adults.", answer: "Rs 280" },
        { prompt: "How many grams are there in 2.5 kg?", answer: "2500 g" },
      ],
      pyqExampleId: "8b7157b4-062e-4d66-b012-f6202f6a3770",
      traps: [
        {
          title: "Multiplying the counts by the wrong item",
          body: "3 melons at 500 g and 10 apples at 50 g: pair each count with its own item's weight, 1500 g + 500 g = 2000 g.",
        },
      ],
    },
  ],
};
