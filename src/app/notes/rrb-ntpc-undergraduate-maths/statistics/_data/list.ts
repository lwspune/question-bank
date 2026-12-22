import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ST_LIST_NOTE: SubtopicNote = {
  subtopicName: "Mean, Median and Mode of Ungrouped Data",
  title: "Mean, Median and Mode of Ungrouped Data",
  oneLineDefinition:
    "Given a plain list of numbers: the mode is the value that occurs most often, the median is the middle value once the list is sorted, and the mean is the total divided by how many values there are.",
  whyItMatters:
    "Fourteen questions in the bank hand over a plain list, thirteen EASY and one MODERATE. Eight ask for the mode, four for the median (one of them with the values written in terms of x) and two for the mean. None needs a formula beyond adding and dividing: the marks go to the student who counts or sorts without slipping, and an 18-number list leaves plenty of room to slip.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrustls-mode",
      name: "Mode by counting",
      intuition:
        "The mode is simply the most popular value. Nothing is added or sorted: you only count how many times each value turns up and pick the winner.",
      definition:
        "- Go through the list once and keep a tally next to each value you meet.\n" +
        "- The value with the biggest tally is the mode. Check that the tallies add up to the number of values, so nothing was missed.\n" +
        "- If two values tie for the biggest tally, the data has two modes. If every value occurs once, there is no mode.\n" +
        "- **Fast route:** in a four-option question, count only the four option values. The option with the most appearances is the mode.\n" +
        "- **When it breaks:** if two options tie for the top count, the fast route cannot choose. Then count the whole list, because the stem may expect a value you have not checked.",
      formula: {
        label: "Mode",
        latex: "\\text{Mode} = \\text{the value with the highest frequency}",
      },
      authoredExample: {
        prompt:
          "The shoe sizes of 15 customers in a shop are 7, 8, 6, 9, 8, 7, 10, 8, 6, 7, 8, 9, 5, 8, 7. Find the mode.",
        options: ["7", "8", "9", "6"],
        steps: [
          "Count only the option values. Size 7 appears in places 1, 6, 10 and 15: four times.",
          "Size 8 appears in places 2, 5, 8, 11 and 14: five times.",
          "Size 9 appears twice and size 6 twice.",
          "Check the full tally: 5 once, 6 twice, 7 four times, 8 five times, 9 twice, 10 once, and \\(1 + 2 + 4 + 5 + 2 + 1 = 15\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Find the mode of 31, 36, 34, 31, 38, 36, 31, 39, 34, 36, 31, 37.",
        steps: [
          "31 appears four times, 36 three times and 34 twice.",
          "38, 39 and 37 appear once each, and \\(4 + 3 + 2 + 1 + 1 + 1 = 12\\) values in all.",
        ],
        answer: "31",
      },
      practiceSet: [
        { prompt: "Find the mode of 4, 6, 4, 9, 6, 4, 2.", answer: "4", method: "4 appears three times, 6 twice." },
        {
          prompt: "The goals scored by a team in 12 matches are 1, 0, 2, 1, 3, 1, 0, 2, 1, 4, 2, 0. Find the mode.",
          answer: "1",
          method: "1 appears four times; 0 and 2 three times each.",
        },
        {
          prompt: "Find the mode or modes of 15, 18, 15, 20, 18, 22.",
          answer: "15 and 18",
          method: "Both appear twice and nothing appears more, so there are two modes.",
        },
        {
          prompt: "Find the mode of 62, 65, 61, 65, 68, 62, 65, 70, 61, 69, 65, 62.",
          answer: "65",
          method: "65 appears four times, 62 three times, 61 twice.",
        },
      ],
      pyqExampleId: "558aebb5-5912-4ada-a3dd-2edcdef31a03",
      traps: [
        {
          title: "Stopping at the first repeat",
          body: "The first value you see twice is not the mode unless nothing turns up more often. In a list of 18 numbers, several values usually repeat; finish the count before you choose.",
        },
        {
          title: "Losing a value in a long list",
          body: "In an unsorted list of 15 or more numbers it is easy to miss one copy of a value. Make the tallies add up to the number of values before you trust them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrustls-median",
      name: "Median by sorting",
      intuition:
        "Line the values up from smallest to largest and stand in the middle of the line. Half the values sit on each side of the median, so one very large or very small value does not drag it.",
      definition:
        "- Sort the values first. The median comes from the sorted list, never from the list as printed.\n" +
        "- With an odd number of values n, the median is the value in place \\(\\frac{n + 1}{2}\\): the 5th of 9, the 8th of 15.\n" +
        "- With an even number of values, take the two middle values (places \\(\\frac{n}{2}\\) and \\(\\frac{n}{2} + 1\\)) and find their mean. The result need not be one of the values in the list.\n" +
        "- **Values written with x:** if every value is a positive multiple of x, sort by the multiplier. For \\(x > 0\\), a bigger denominator means a smaller value: \\(\\frac{x}{4}\\) is less than \\(\\frac{x}{3}\\).\n" +
        "- **Fast route:** you need only the middle. Cross out the smallest and largest value together, pair after pair, until one value (or two) is left.\n" +
        "- **Fast route:** test the options. A value is the median of an odd-sized list when exactly as many values lie below it as above it.",
      formula: {
        label: "Place of the median",
        latex:
          "n \\text{ odd: the } \\tfrac{n + 1}{2}\\text{th value} \\qquad n \\text{ even: the mean of the } \\tfrac{n}{2}\\text{th and } \\left(\\tfrac{n}{2} + 1\\right)\\text{th values}",
        symbols: [{ symbol: "n", meaning: "the number of values, counted in the sorted list" }],
      },
      authoredExample: {
        prompt: "The rainfall (in mm) on 9 days was 14, 3, 22, 9, 0, 17, 6, 11, 25. Find the median rainfall.",
        steps: [
          "Sort: 0, 3, 6, 9, 11, 14, 17, 22, 25.",
          "There are 9 values, an odd count, so the median is in place \\(\\frac{9 + 1}{2} = 5\\).",
          "The 5th sorted value is 11.",
          "Check: four values (0, 3, 6, 9) lie below 11 and four (14, 17, 22, 25) above it.",
        ],
        answer: "11 mm",
      },
      selfCheckExample: {
        prompt: "Find the median of 58, 71, 64, 49, 80, 66.",
        steps: [
          "Sort: 49, 58, 64, 66, 71, 80. There are 6 values, an even count.",
          "The middle pair is the 3rd and 4th: 64 and 66.",
          "Median \\(= \\frac{64 + 66}{2} = 65\\).",
        ],
        answer: "65",
      },
      practiceSet: [
        { prompt: "Find the median of 8, 3, 12, 5, 10.", answer: "8", method: "Sorted: 3, 5, 8, 10, 12; the 3rd value." },
        {
          prompt: "Find the median of 21, 14, 30, 17, 26, 19, 23, 28.",
          answer: "22",
          method: "Sorted: 14, 17, 19, 21, 23, 26, 28, 30; \\(\\frac{21 + 23}{2}\\).",
        },
        {
          prompt: "The heights (in cm) of 7 plants are 42, 37, 45, 40, 51, 38, 44. Find the median height.",
          answer: "42 cm",
          method: "Sorted: 37, 38, 40, 42, 44, 45, 51; the 4th value.",
        },
        {
          prompt:
            "The median of \\(\\frac{x}{2}\\), \\(\\frac{x}{6}\\), x, \\(\\frac{x}{3}\\) and \\(\\frac{3x}{4}\\), where \\(x > 0\\), is 9. Find x.",
          answer: "18",
          method: "Sorted: \\(\\frac{x}{6}, \\frac{x}{3}, \\frac{x}{2}, \\frac{3x}{4}, x\\); the middle one is \\(\\frac{x}{2} = 9\\).",
        },
      ],
      pyqExampleId: "4d035564-569a-42ba-bfae-4643814b1c32",
      traps: [
        {
          title: "Taking the middle number before sorting",
          body: "In the list 14, 3, 22, 9, 0, 17, 6, 11, 25 the fifth number as printed is 0, but the median is 11. The middle place only means something after the list is sorted.",
        },
        {
          title: "Choosing one middle value from an even count",
          body: "Six values have no single middle. The median is the mean of the 3rd and 4th sorted values, which is why an answer such as 40.5 can be right even though no value in the list is 40.5.",
        },
        {
          title: "Sorting fractions of x by the denominator",
          body: "For a positive x, \\(\\frac{x}{3}\\) is larger than \\(\\frac{x}{4}\\). Writing each value as a decimal multiple of x (0.33x, 0.25x) keeps the order right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrustls-mean",
      name: "Mean of a list",
      intuition:
        "The mean shares the total out equally. Add all the values and divide by how many there are, and every value is replaced by the same fair share.",
      definition:
        "- Mean \\(= \\) sum of the values \\(\\div\\) number of values.\n" +
        "- Turned round: sum \\(= \\) mean \\(\\times\\) number of values. This finds a missing value when the mean is given.\n" +
        "- **Fast route (assumed mean):** guess a value near the middle, write how far each value is above or below it, add those gaps with their signs, and divide by the count. Mean \\(= \\) guess \\(+\\) average gap. Small gaps are quicker to add than large values.\n" +
        "- **Fast route:** for numbers in equal steps (1 to 10, or 5, 10, 15, 20), the mean is the mean of the first and last.\n" +
        "- **When it breaks:** the equal-steps shortcut needs every gap to be the same. For 2, 3, 5, 9 it gives 5.5, but the mean is 4.75.",
      formula: {
        label: "Mean and assumed mean",
        latex: "\\bar{x} = \\frac{\\sum x}{n} \\qquad \\bar{x} = A + \\frac{\\sum (x - A)}{n}",
        symbols: [
          { symbol: "\\(\\bar{x}\\)", meaning: "the mean" },
          { symbol: "n", meaning: "the number of values" },
          { symbol: "A", meaning: "the guessed value the gaps are measured from" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean of 47, 52, 38, 61, 55, 47.",
        steps: [
          "Guess 50. The gaps from 50 are \\(-3, +2, -12, +11, +5, -3\\).",
          "Add them: \\(-3 + 2 - 12 + 11 + 5 - 3 = 0\\).",
          "So the mean is \\(50 + \\frac{0}{6} = 50\\).",
          "Check: the sum is 300, and \\(300 \\div 6 = 50\\).",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "The marks of 8 students are 64, 71, 58, 80, 69, 75, 62, 77. Find the mean mark.",
        steps: [
          "Guess 70. The gaps are \\(-6, +1, -12, +10, -1, +5, -8, +7\\), which add to \\(-4\\).",
          "Mean \\(= 70 + \\frac{-4}{8} = 69.5\\).",
          "Check: the sum is 556, and \\(556 \\div 8 = 69.5\\).",
        ],
        answer: "69.5",
      },
      practiceSet: [
        { prompt: "Find the mean of 12, 18, 25, 31, 34.", answer: "24", method: "Sum 120, divided by 5." },
        {
          prompt: "A stall sold goods worth ₹1,250, ₹1,400, ₹1,175 and ₹1,375 on four days. Find the mean daily sale.",
          answer: "₹1,300",
          method: "Gaps from 1,300: \\(-50, +100, -125, +75\\), which add to 0.",
        },
        {
          prompt: "The mean of five numbers is 18. Four of them are 15, 22, 11 and 20. Find the fifth number.",
          answer: "22",
          method: "Sum \\(= 18 \\times 5 = 90\\); \\(90 - 68 = 22\\).",
        },
        { prompt: "Find the mean of the first 10 natural numbers.", answer: "5.5", method: "Equal steps: \\(\\frac{1 + 10}{2}\\)." },
      ],
      pyqExampleId: "14294a8a-5ce4-4603-a4c7-5f28e0584e05",
      traps: [
        {
          title: "Dividing by the wrong count",
          body: "Count the values again before you divide. Ten values divided by 9 or 11 lands close to the right answer, and the options are usually built to sit right there.",
        },
        {
          title: "Adding the gaps without their signs",
          body: "In the assumed-mean method a value below the guess has a negative gap. Adding 3, 2, 12, 11, 5 and 3 as if all were positive gives 36 instead of 0, and a mean of 56 instead of 50.",
        },
      ],
    },
  ],
};
