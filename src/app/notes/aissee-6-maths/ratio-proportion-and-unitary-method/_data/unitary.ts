import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_RP_UNITARY_NOTE: SubtopicNote = {
  subtopicName: "Unitary Method",
  title: "Unitary Method",
  oneLineDefinition:
    "In the unitary method you first find the value of ONE item, then multiply to get the value of as many as you need, or divide to find how many you can get.",
  whyItMatters:
    "Fourteen of the 24 questions are on this page, twelve EASY and two MODERATE. Six find a cost or a part for a new number by first finding one, four find how many can be bought or packed, and four share a total equally or add up equal amounts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6rpun-one",
      name: "Find one, then many",
      intuition:
        "If 8 pencils cost ₹ 40, one pencil costs ₹ 5. Now any number is easy: 3 pencils cost ₹ 15 and 11 pencils cost ₹ 55. Going through ONE is what makes the method work for any numbers.",
      definition:
        "- **Step 1**: value of one = total value ÷ number of items.\n" +
        "- **Step 2**: value of many = value of one × number wanted.\n" +
        "- Change **dozens** to items first: 1 dozen = 12, so 8 dozen = 96.\n" +
        "- The same works for work done in time: if \\(\\frac{3}{5}\\) of a job takes 3 hours, then \\(\\frac{1}{5}\\) takes 1 hour.",
      formula: {
        label: "Unitary method",
        latex: "\\text{value of } n \\text{ items} = \\frac{\\text{total value}}{\\text{number of items}} \\times n",
        symbols: [
          { symbol: "n", meaning: "the number of items wanted" },
        ],
      },
      authoredExample: {
        prompt: "If 14 pens cost ₹ 238, find the cost of 9 pens.",
        steps: [
          "One pen: \\(238 \\div 14 = 17\\) rupees.",
          "Nine pens: \\(9 \\times 17 = 153\\) rupees.",
        ],
        answer: "₹ 153",
      },
      selfCheckExample: {
        prompt: "If 3 dozen eggs cost ₹ 216, find the cost of 10 eggs.",
        steps: ["3 dozen is 36 eggs, so one egg costs 216 ÷ 36 = ₹ 6."],
        answer: "₹ 60",
      },
      practiceSet: [
        { prompt: "If 25 chairs cost ₹ 8,750, find the cost of 4 chairs.", answer: "₹ 350 each, so ₹ 1,400" },
        { prompt: "Ravi paints \\(\\frac{3}{8}\\) of a wall in 3 hours. What part of the wall does he paint in 1 hour?", answer: "\\(\\frac{1}{8}\\)" },
        { prompt: "If 15 kg of rice costs ₹ 675, find the cost of 8 kg.", answer: "₹ 45 a kg, so ₹ 360" },
        { prompt: "If 2 dozen bananas cost ₹ 96, find the cost of 30 bananas.", answer: "24 bananas at ₹ 4 each, so ₹ 120" },
      ],
      pyqExampleId: "bcbc3cce-88f3-4f1e-af39-6d401eaeb6e3",
      traps: [
        {
          title: "Forgetting to change dozens",
          body: "The cost of 8 dozen oranges is the cost of 96 oranges. Multiply the price of one orange by 96, not by 8.",
        },
        {
          title: "Dividing the wrong way",
          body: "The price of one is the total cost ÷ the number of items (₹ 40 for 8 pencils is 40 ÷ 8 = ₹ 5), not items ÷ cost.",
        },
        {
          title: "Stopping at the value of one",
          body: "Finding the price of one item is only step 1. The question asks for the number it names, so multiply by that number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6rpun-howmany",
      name: "How many can you get",
      intuition:
        "Erasers cost ₹ 3.50 each and you have ₹ 98. Each eraser uses up ₹ 3.50 of your money, so the number you can buy is how many times 3.50 goes into 98: 28 erasers.",
      definition:
        "- **Number you can buy = money ÷ price of one.** Find the price of one first if it is not given.\n" +
        "- **Number of boxes = total items ÷ items in one box.**\n" +
        "- Put both amounts in the **same unit** first: 1 l = 1000 ml, 1 m = 100 cm.\n" +
        "- When the question asks for the **least number** of packs and the division is not exact, **round up**: a part-filled pack is still one pack.\n" +
        "- Check by multiplying back: number × size of one should give the total.",
      formula: {
        label: "How many",
        latex: "\\text{number} = \\frac{\\text{total amount}}{\\text{amount for one}}",
        symbols: [
          { symbol: "total amount", meaning: "the money, items or liquid you have" },
          { symbol: "amount for one", meaning: "the price or size of one item, in the same unit" },
        ],
      },
      authoredExample: {
        prompt: "12 erasers cost ₹ 42. How many erasers can be bought for ₹ 98?",
        steps: [
          "One eraser: \\(42 \\div 12 = 3.50\\) rupees.",
          "Number for ₹ 98: \\(98 \\div 3.50 = 28\\).",
          "Check: \\(28 \\times 3.50 = 98\\).",
        ],
        answer: "28 erasers",
      },
      selfCheckExample: {
        prompt: "A school has 1,350 books to pack in boxes of 45 books each. How many boxes are needed?",
        steps: ["Divide the books by the books in one box: 1350 ÷ 45."],
        answer: "30",
      },
      practiceSet: [
        { prompt: "A jug holds 1.5 l of water. How many glasses of 250 ml can it fill?", answer: "1500 ÷ 250 = 6" },
        { prompt: "Pencils cost ₹ 4.50 each. How many pencils can be bought for ₹ 81?", answer: "18" },
        { prompt: "26 children each need 300 ml of milk. Milk comes in 2 l packets. What is the least number of packets needed?", answer: "7800 ml = 7.8 l, and 7.8 ÷ 2 = 3.9, so 4 packets" },
        { prompt: "A rope 9.6 m long is cut into pieces 1.2 m long. How many pieces are there?", answer: "8" },
      ],
      pyqExampleId: "b31013fd-0b33-436e-828d-1f4c882e32a7",
      traps: [
        {
          title: "Dividing different units",
          body: "250 ml glasses from a 1.5 l jug: change 1.5 l to 1500 ml first. 1.5 ÷ 250 is meaningless.",
        },
        {
          title: "Rounding down when the least number is asked",
          body: "If 3.9 packets' worth of milk is needed, 3 packets are not enough. The least number of packets is 4.",
        },
        {
          title: "Dividing the price by the money",
          body: "How many for ₹ 98 at ₹ 3.50 each is 98 ÷ 3.50 = 28, not 3.50 ÷ 98.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6rpun-share",
      name: "Equal shares and totals",
      intuition:
        "Four friends buy snacks for ₹ 60, ₹ 45, ₹ 35 and ₹ 20 and split the bill equally. First the whole bill: ₹ 160. Then each pays 160 ÷ 4 = ₹ 40. Sharing equally is the unitary method run backwards from the total.",
      definition:
        "- **Each share = total ÷ number of people (or items).** If the total is made of several bills, **add them all first**.\n" +
        "- **Total = value of one × how many.** Two dozen biscuits at 5 g each weigh 24 × 5 = 120 g.\n" +
        "- **\"Thrice as much\"** means 3 times as much; **\"five times as much\"** means 5 times as much.\n" +
        "- When the question asks for the total of both, add the first amount to the bigger one.",
      formula: {
        label: "Equal share",
        latex: "\\text{each share} = \\frac{\\text{total}}{\\text{number of shares}}",
        symbols: [
          { symbol: "total", meaning: "everything added together" },
          { symbol: "number of shares", meaning: "how many people or pieces share it" },
        ],
      },
      authoredExample: {
        prompt: "A ribbon 52.5 m long is cut into 15 equal pieces. How long is each piece?",
        steps: [
          "Each piece \\(= 52.5 \\div 15\\).",
          "\\(52.5 \\div 15 = 3.5\\) m. Check: \\(3.5 \\times 15 = 52.5\\).",
        ],
        answer: "3.5 m",
      },
      selfCheckExample: {
        prompt: "A bucket holds 12 litres. A drum holds five times as much. How much do the bucket and the drum hold together?",
        steps: ["The drum holds 5 × 12 = 60 litres; add the bucket's 12 litres."],
        answer: "72 litres",
      },
      practiceSet: [
        { prompt: "Three friends pay ₹ 125.50, ₹ 84.50 and ₹ 150 for a meal and then share the bill equally. How much is each person's share?", answer: "₹ 360 ÷ 3 = ₹ 120" },
        { prompt: "Each sweet weighs 15 g. What is the weight of 3 dozen sweets?", answer: "36 × 15 = 540 g" },
        { prompt: "A bag of 9.6 kg of flour is shared equally among 8 families. How much does each family get?", answer: "1.2 kg" },
        { prompt: "A small box holds 40 pencils and a big box holds four times as many. How many pencils are in one small box and one big box together?", answer: "40 + 160 = 200" },
      ],
      pyqExampleId: "6316331e-b32a-4c61-beed-91598c9047e8",
      traps: [
        {
          title: "Giving only the bigger amount",
          body: "A tank holds 50 l and another holds thrice as much. Together they hold 50 + 150 = 200 l, not 150 l.",
        },
        {
          title: "Dividing before adding",
          body: "When several bills are shared, add every bill first and divide the total once. Dividing one bill and forgetting the rest gives a wrong share.",
        },
        {
          title: "Taking a dozen as 10",
          body: "A dozen is 12. Two dozen items are 24 items, so 24 biscuits at 4 g weigh 96 g.",
        },
      ],
    },
  ],
};
