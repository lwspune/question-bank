import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AV_TOTAL_NOTE: SubtopicNote = {
  subtopicName: "Average and Total",
  title: "Average and Total",
  oneLineDefinition:
    "The average of some numbers is their total divided by how many there are, so the total is always the average multiplied by the count.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three find an average (three ages, three cricket scores, two groups of four numbers taken together) and three work back from it: the fifth of five numbers, the other of two numbers, and the largest of seven consecutive numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6avto-mean",
      name: "Finding an average",
      intuition:
        "The average is what each number would be if the total were shared out equally. If three friends have 10, 12 and 14 marbles and pool them, there are 36 marbles; shared equally, each gets 12. So 12 is their average.",
      definition:
        "- **Average = sum of the numbers ÷ how many numbers there are.**\n" +
        "- The average always lies **between the smallest and the largest** number.\n" +
        "- To find the average of **two groups together**, add the two TOTALS and divide by the total count. Do not just average the two averages unless the groups are the same size.",
      formula: {
        label: "Average",
        latex: "\\text{Average} = \\frac{\\text{sum of the numbers}}{\\text{count of the numbers}}",
        symbols: [
          { symbol: "sum", meaning: "all the numbers added together" },
          { symbol: "count", meaning: "how many numbers there are" },
        ],
      },
      authoredExample: {
        prompt: "The heights of four plants are 12 cm, 15 cm, 9 cm and 16 cm. Find their average height.",
        steps: [
          "Sum: \\(12 + 15 + 9 + 16 = 52\\) cm.",
          "Count: 4 plants. Average \\(= 52 \\div 4 = 13\\) cm.",
        ],
        answer: "13 cm",
      },
      selfCheckExample: {
        prompt: "Find the average of 8, 10 and 12.",
        steps: ["The sum is 30 and there are 3 numbers: 30 ÷ 3."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "A shop sold 20, 25, 30 and 25 pens on four days. Find the average number of pens sold a day.", answer: "25" },
        { prompt: "Find the average of the first five counting numbers.", answer: "3" },
        { prompt: "The average of 3 numbers is 10 and the average of another 3 numbers is 14. Find the average of all 6 numbers.", answer: "(30 + 42) ÷ 6 = 12" },
        { prompt: "The average of 2 numbers is 30 and the average of 3 other numbers is 40. Find the average of all 5 numbers.", answer: "(60 + 120) ÷ 5 = 36" },
      ],
      pyqExampleId: "b3382f6d-877c-465d-88b7-4f2eccd8c8ef",
      traps: [
        {
          title: "Averaging two averages of different-sized groups",
          body: "When the groups have different counts, add the totals first. Average 30 over 2 numbers and 40 over 3 numbers is (60 + 120) ÷ 5 = 36, not 35.",
        },
        {
          title: "Dividing by the wrong count",
          body: "Count the numbers you added. Three match scores are divided by 3, not by the number of options or the biggest score.",
        },
        {
          title: "An average outside the numbers",
          body: "An average can never be smaller than the smallest number or larger than the largest. If yours is, the sum or the division is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6avto-back",
      name: "Working back from the average",
      intuition:
        "If the average of 5 numbers is 20, then together they must add to 5 × 20 = 100. Knowing the total lets you find any one number that is missing: take away the numbers you know.",
      definition:
        "- **Total = average × count.**\n" +
        "- **Missing number = total − the sum of the numbers you know.**\n" +
        "- If two numbers have average m, their sum is 2m, so when one is a the other is **2m − a**.\n" +
        "- For an **odd count of consecutive numbers**, the average is the **middle** number: 7 consecutive numbers with average 20 are 17, 18, 19, 20, 21, 22, 23.",
      formula: {
        label: "Total from the average",
        latex: "\\text{Total} = \\text{Average} \\times \\text{count}",
        symbols: [
          { symbol: "Average", meaning: "the average given in the question" },
          { symbol: "count", meaning: "how many numbers there are" },
        ],
      },
      authoredExample: {
        prompt: "The average of 4 numbers is 15. Three of them are 12, 18 and 10. Find the fourth number.",
        steps: [
          "Total of all four: \\(4 \\times 15 = 60\\).",
          "The three known numbers add to \\(12 + 18 + 10 = 40\\).",
          "The fourth number is \\(60 - 40 = 20\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "The average of 5 consecutive numbers is 12. What is the smallest of them?",
        steps: ["The middle number is 12, so the numbers are 10, 11, 12, 13, 14."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "The average of 3 numbers is 9. Two of them are 7 and 8. Find the third.", answer: "27 − 15 = 12" },
        { prompt: "The average of two numbers is 25. One of them is 18. Find the other.", answer: "50 − 18 = 32" },
        { prompt: "The average of 5 consecutive numbers is 30. Find the largest.", answer: "32" },
        { prompt: "The average weight of 6 boxes is 8 kg. What is their total weight?", answer: "48 kg" },
      ],
      pyqExampleId: "131cf37b-ff07-4d54-a2f1-da69dbd6c576",
      traps: [
        {
          title: "Taking the average itself as the missing number",
          body: "The missing number is the total minus the known numbers, not the average. With average 20 over 5 numbers and four of them adding to 75, the fifth is 25.",
        },
        {
          title: "Forgetting to double for two numbers",
          body: "If the average of two numbers is ab, their sum is 2ab. When one is a, the other is 2ab − a, not ab − a.",
        },
        {
          title: "Starting consecutive numbers at the average",
          body: "For 7 consecutive numbers the average is the 4th one, in the middle. Average 20 gives 17 to 23, so the largest is 23, not 26.",
        },
      ],
    },
  ],
};
