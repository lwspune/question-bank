import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AV_TOTAL_NOTE: SubtopicNote = {
  subtopicName: "Average and Total",
  title: "Average and Total",
  oneLineDefinition:
    "The average of some numbers is their total divided by how many there are, so the total is always the average multiplied by the count.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Three find a plain average (runs in four matches, the weights of five friends, the first ten counting numbers), three join two groups or take the same amount off every result, and four find a missing number from a given average.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6avto-mean",
      name: "Finding an average",
      intuition:
        "The average is what each value would be if the total were shared out equally. If three friends have 10, 12 and 14 marbles and pool them, there are 36 marbles; shared equally, each gets 12. So 12 is their average.",
      definition:
        "- **Average = sum of the numbers ÷ how many numbers there are.**\n" +
        "- The average always lies **between the smallest and the largest** number.\n" +
        "- A **zero** is still a number: a score of 0 adds nothing to the sum but still counts in the count.\n" +
        "- For counting numbers in a row starting at 1, the average is **(first + last) ÷ 2**.",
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
        prompt: "A student scored 8, 0 and 10 marks in three quizzes. Find the average score.",
        steps: ["The sum is 18 and there are 3 quizzes, the zero included: 18 ÷ 3."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "A shop sold 20, 25, 30 and 25 pens on four days. Find the average number of pens sold a day.", answer: "25" },
        { prompt: "Find the average of the first five counting numbers.", answer: "3" },
        { prompt: "Find the average of the counting numbers from 1 to 20.", answer: "(1 + 20) ÷ 2 = 10.5" },
        { prompt: "Find the average of 7, 9, 11, 13 and 15.", answer: "55 ÷ 5 = 11" },
      ],
      pyqExampleId: "833f6e4c-fa7d-4bb5-a287-8701b6c1b7ea",
      traps: [
        {
          title: "Leaving a zero out of the count",
          body: "Scores of 35, 0, 6 and 98 are four scores. Divide their sum 139 by 4, not by 3.",
        },
        {
          title: "Dividing by the wrong count",
          body: "Count the numbers you added. Five weights are divided by 5, not by the largest weight or the number of options.",
        },
        {
          title: "An average outside the numbers",
          body: "An average can never be smaller than the smallest number or larger than the largest. If yours is, the sum or the division is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6avto-groups",
      name: "Two groups, and changing every number",
      intuition:
        "Two groups join into one big group, so their totals join too. Work out each group's total, add the totals, and share the new total over everyone. And if every number goes up by 2, the total goes up by 2 for each number, so the average also goes up by exactly 2.",
      definition:
        "- **Average of two groups together = (total of group 1 + total of group 2) ÷ (count 1 + count 2).**\n" +
        "- Each group's total is **its average × its count**.\n" +
        "- Do **not** just average the two averages unless the groups have the same count.\n" +
        "- **Add** (or take away) the same number from every value: the average goes up (or down) by that number.\n" +
        "- **Multiply** every value by the same number: the average is multiplied by that number.",
      formula: {
        label: "Average of two groups",
        latex: "\\text{Average} = \\frac{a_1 n_1 + a_2 n_2}{n_1 + n_2}",
        symbols: [
          { symbol: "a₁, a₂", meaning: "the averages of the two groups" },
          { symbol: "n₁, n₂", meaning: "how many are in each group" },
        ],
      },
      authoredExample: {
        prompt: "The average age of 4 brothers is 10 years and the average age of their 6 cousins is 15 years. Find the average age of all 10 children.",
        steps: [
          "Brothers' total: \\(4 \\times 10 = 40\\) years. Cousins' total: \\(6 \\times 15 = 90\\) years.",
          "All 10 children: \\(40 + 90 = 130\\) years.",
          "Average \\(= 130 \\div 10 = 13\\) years.",
        ],
        answer: "13 years",
      },
      selfCheckExample: {
        prompt: "The average of 8 numbers is 30. If 4 is added to each number, what is the new average?",
        steps: ["Adding 4 to every number adds 4 to the average."],
        answer: "34",
      },
      practiceSet: [
        { prompt: "The average of 3 numbers is 10 and the average of another 3 numbers is 14. Find the average of all 6 numbers.", answer: "(30 + 42) ÷ 6 = 12" },
        { prompt: "The average of 2 numbers is 30 and the average of 3 other numbers is 40. Find the average of all 5 numbers.", answer: "(60 + 120) ÷ 5 = 36" },
        { prompt: "The average of 10 numbers is 25. If 5 is taken away from each number, what is the new average?", answer: "20" },
        { prompt: "The average of 6 numbers is 9. If every number is doubled, what is the new average?", answer: "18" },
      ],
      pyqExampleId: "d636afae-7236-409a-be0a-5fbeca18f297",
      traps: [
        {
          title: "Averaging the two averages of different-sized groups",
          body: "When the groups have different counts, add the totals first. Average 30 over 2 numbers and 40 over 3 numbers is (60 + 120) ÷ 5 = 36, not 35.",
        },
        {
          title: "Dividing by one group's count",
          body: "After adding the two totals, divide by everyone in both groups together, not by the size of one group.",
        },
        {
          title: "Changing the average by the change times the count",
          body: "Adding 3 to each of 20 numbers adds 3 to the average, not 60. The total goes up by 60, but it is shared over the same 20 numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6avto-back",
      name: "Working back from the average",
      intuition:
        "If the average of 5 numbers is 20, then together they must add to 5 × 20 = 100. Knowing the total lets you find any number that is missing: take away the numbers you know.",
      definition:
        "- **Total = average × count.**\n" +
        "- **Missing number = total − the sum of the numbers you know.**\n" +
        "- When the unknown appears more than once, as in \\(x\\) and \\((x + 3)\\), add them as \\(2x + 3\\) first, then solve for \\(x\\).\n" +
        "- Check: put your answer back, add all the numbers and divide by the count. You should get the average you were given.",
      formula: {
        label: "Total from the average",
        latex: "\\text{Total} = \\text{Average} \\times \\text{count}",
        symbols: [
          { symbol: "Average", meaning: "the average given in the question" },
          { symbol: "count", meaning: "how many numbers there are" },
        ],
      },
      authoredExample: {
        prompt: "The average of 9, 11, \\(m\\) and \\((m + 2)\\) is 12. Find \\(m\\).",
        steps: [
          "Four numbers with average 12 add to \\(4 \\times 12 = 48\\).",
          "So \\(9 + 11 + m + (m + 2) = 48\\), which is \\(2m + 22 = 48\\).",
          "Then \\(2m = 26\\) and \\(m = 13\\). Check: \\(9 + 11 + 13 + 15 = 48\\).",
        ],
        answer: "\\(m = 13\\)",
      },
      selfCheckExample: {
        prompt: "The average of 4 numbers is 15. Three of them are 12, 18 and 10. Find the fourth number.",
        steps: ["Total \\(= 4 \\times 15 = 60\\); the three known numbers add to 40."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "The average of 3 numbers is 9. Two of them are 7 and 8. Find the third.", answer: "27 − 15 = 12" },
        { prompt: "The average of two numbers is 25. One of them is 18. Find the other.", answer: "50 − 18 = 32" },
        { prompt: "The average of 6, 10, y and (y + 4) is 9. Find y.", answer: "2y + 20 = 36, so y = 8" },
        { prompt: "The average weight of 6 boxes is 8 kg. What is their total weight?", answer: "48 kg" },
      ],
      pyqExampleId: "64c2aad2-e48d-418f-b821-389be31df524",
      traps: [
        {
          title: "Taking the average itself as the missing number",
          body: "The missing number is the total minus the known numbers, not the average. With average 20 over 5 numbers and four of them adding to 75, the fifth is 25.",
        },
        {
          title: "Counting an unknown pair as one number",
          body: "In a list like 12, 15, k and (k + 5), the two unknowns are two separate numbers. Count both when you multiply the average by the count.",
        },
        {
          title: "Stopping at 2x",
          body: "When the unknowns add up to 2x + 4 = 24, the answer is x = 10, not 20. Take away the extra number first, then halve.",
        },
      ],
    },
  ],
};
