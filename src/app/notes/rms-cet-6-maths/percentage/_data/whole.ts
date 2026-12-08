import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PC_WHOLE_NOTE: SubtopicNote = {
  subtopicName: "Finding the Whole and Percentage Change",
  title: "Finding the Whole and Percentage Change",
  oneLineDefinition:
    "When a percent of a number is known, the whole number is the part divided by the percent and multiplied by 100; an increase and a decrease by the same percent do not cancel out.",
  whyItMatters:
    "Four of the ten questions are on this page, two EASY and two MODERATE. Three give a part and its percent and ask for the whole (75% of a number is 15, 8% of a number is 128, the white balls are 95% of a basket), and one raises a number by 10% and then lowers it by 10%.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6pcwh-whole",
      name: "Finding the whole from a part",
      intuition:
        "If 8% of a number is 128, then 1% of it is 128 ÷ 8 = 16, and the whole, which is 100%, is 16 × 100 = 1600. Going through 1% is the safe way to work backwards from any percent.",
      definition:
        "- If **x% of N = P**, then **N = P × 100 ÷ x**.\n" +
        "- The same steps through 1%: divide the part by its percent to get 1%, then multiply by 100.\n" +
        "- When the question gives the **other part**, find its percent first: if 5% of the balls are red, the white balls are 100% − 5% = **95%** of them.\n" +
        "- Check the answer by taking the percent of it: 8% of 1600 must give back 128.",
      formula: {
        label: "The whole from a part",
        latex: "N = \\frac{P \\times 100}{x}",
        symbols: [
          { symbol: "P", meaning: "the part you are given" },
          { symbol: "x", meaning: "the percent that part is of the whole" },
          { symbol: "N", meaning: "the whole number you want" },
        ],
      },
      authoredExample: {
        prompt: "In a class, 60% of the students are girls and there are 16 boys. How many students are in the class?",
        steps: [
          "The boys are 100% − 60% = 40% of the class.",
          "So 40% of the class is 16, and 1% is \\(16 \\div 40 = 0.4\\).",
          "The whole class is \\(0.4 \\times 100 = 40\\). Check: 40% of 40 is 16.",
        ],
        answer: "40 students",
      },
      selfCheckExample: {
        prompt: "25% of a number is 30. Find the number.",
        steps: ["25% is a quarter, so the number is 4 × 30."],
        answer: "120",
      },
      practiceSet: [
        { prompt: "12% of a number is 36. Find the number.", answer: "300" },
        { prompt: "60% of a sum of money is Rs 90. Find the whole sum.", answer: "Rs 150" },
        { prompt: "In a box of pens, 20% are red and the other 64 are blue. How many pens are in the box?", answer: "64 is 80% of the box, so there are 80 pens" },
        { prompt: "A man spends 90% of his pocket money and saves Rs 50. How much pocket money does he get?", answer: "Rs 50 is 10% of it, so Rs 500" },
      ],
      pyqExampleId: "7e4c4048-38e5-489d-aa51-c1473a0f709e",
      traps: [
        {
          title: "Taking the percent of the part instead of working back",
          body: "If 8% of a number is 128, the number is NOT 8% of 128. Work back: 128 × 100 ÷ 8 = 1600.",
        },
        {
          title: "Using the wrong part's percent",
          body: "If 5% of the balls are red and the question gives the white balls, the white balls are 95% of the total, not 5%.",
        },
        {
          title: "Not checking the answer",
          body: "Take the percent of your answer: it must give back the part in the question. 75% of 20 is 15, so 20 is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6pcwh-change",
      name: "Increasing and decreasing by a percent",
      intuition:
        "A 10% rise on 100 gives 110. A 10% fall is then taken from 110, not from 100, so it removes 11 and leaves 99. The second percent works on the new number, which is why a rise and a fall by the same percent leave you a little lower than where you began.",
      definition:
        "- **Increase by x%**: new value = old value × (100 + x) ÷ 100.\n" +
        "- **Decrease by x%**: new value = old value × (100 − x) ÷ 100.\n" +
        "- In two changes one after the other, the **second percent is taken of the new value**.\n" +
        "- An **increase and a decrease by the same x%** always end **below** the start, by x × x ÷ 100 per cent. For 10% that is a fall of 1%.\n" +
        "- Start with **100** when no number is given: the answer then reads straight off as a percent.",
      formula: {
        label: "Percent change",
        latex: "\\text{new} = \\text{old} \\times \\frac{100 \\pm x}{100}",
        symbols: [
          { symbol: "x", meaning: "the percent of increase (+) or decrease (−)" },
        ],
      },
      authoredExample: {
        prompt: "A price of Rs 200 is first increased by 20% and then decreased by 20%. What is the final price?",
        steps: [
          "After the increase: \\(200 \\times \\frac{120}{100} = 240\\).",
          "The decrease is 20% of 240, which is 48: \\(240 - 48 = 192\\).",
          "The final price is Rs 8 less than at the start, a fall of 4%.",
        ],
        answer: "Rs 192",
      },
      selfCheckExample: {
        prompt: "A number is increased by 50%. It is now 90. What was the number?",
        steps: ["The new number is 150% of the old, so the old number is 90 × 100 ÷ 150."],
        answer: "60",
      },
      practiceSet: [
        { prompt: "Increase 80 by 25%.", answer: "100" },
        { prompt: "Decrease 500 by 30%.", answer: "350" },
        { prompt: "A number is first increased by 20% and then decreased by 20%. What is the net change?", answer: "A decrease of 4%" },
        { prompt: "A shop raises a price of Rs 100 by 10% and then lowers the new price by 10%. What is the final price?", answer: "Rs 99" },
      ],
      pyqExampleId: "d00b4d4d-3d51-46f8-ae2b-5d20684e7ee2",
      traps: [
        {
          title: "Thinking a rise and a fall by the same percent cancel",
          body: "They never cancel. A 10% rise and then a 10% fall leave 99 out of every 100: a fall of 1%.",
        },
        {
          title: "Taking the second percent of the starting number",
          body: "The second change is taken of the NEW value. After a 10% rise, 100 has become 110, and 10% of 110 is 11, not 10.",
        },
      ],
    },
  ],
};
