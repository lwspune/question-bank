import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_AVERAGES_NOTE: SubtopicNote = {
  subtopicName: "Averages",
  title: "Averages",
  oneLineDefinition:
    "An average is a total shared out equally, so most average questions are solved by turning each average back into a total.",
  whyItMatters:
    "9 questions, from eight of the 20 shifts. Four turn averages into totals (new members joining, a misread mark, a sum shared among children, the largest of three numbers), two use the averages of number patterns (natural numbers, their squares and cubes, consecutive odd and even numbers), and three ask about the mean itself: its properties, the geometric mean and the coefficient of variation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrav-totals",
      name: "From averages to totals",
      intuition:
        "Average times count is the total. Totals can be added and subtracted; averages cannot. So change every average into a total, do the sum, and divide once at the end.",
      definition:
        "- **Total = average × number of items.**\n" +
        "- **Members join:** old total + total of the newcomers = new average × new count.\n" +
        "- **A misread value:** correct total = wrong total + (correct value − wrong value). The count does not change.\n" +
        "- **A sum shared out:** the number of people times each share is the same however the sum is shared, which gives one equation for each way.\n" +
        "- **Part of a group:** the average of two of three numbers gives their total, and the third is what is left.",
      formula: {
        label: "Average and combined average",
        latex: "\\bar{x} = \\frac{\\text{Sum}}{n} \\qquad n_1 \\bar{x}_1 + n_2 \\bar{x}_2 = (n_1 + n_2)\\,\\bar{x}",
      },
      authoredExample: {
        prompt:
          "The average weight of a class is 50 kg. When 5 new students with an average weight of 44 kg join, the average falls to 48 kg. How many students were there at first?",
        steps: [
          "Let there be \\(n\\) students. Their total is \\(50n\\), and the newcomers add \\(5 \\times 44 = 220\\).",
          "\\(50n + 220 = 48(n+5) = 48n + 240\\), so \\(2n = 20\\) and \\(n = 10\\).",
          "Check: \\(500 + 220 = 720\\), and \\(720 \\div 15 = 48\\).",
        ],
        answer: "10 students",
      },
      selfCheckExample: {
        prompt: "The average of 8 marks is 60. One mark was entered as 35 instead of 75. What is the correct average?",
        steps: [
          "Wrong total \\(= 8 \\times 60 = 480\\). The total was 40 too low, so the correct total is 520.",
          "Correct average \\(= 520 \\div 8 = 65\\).",
        ],
        answer: "65",
      },
      practiceSet: [
        { prompt: "The average of 5 numbers is 18. A sixth number raises the average to 20. What is the sixth number?", answer: "30", method: "\\(120 - 90\\)." },
        { prompt: "A sum is shared equally among some people. With 4 fewer people each would get ₹10 more; with 6 more people each would get ₹10 less. What is the sum?", answer: "₹1,200", method: "24 people get ₹50 each." },
        { prompt: "The average of two numbers is 12 and a third number is 30. What is the average of all three?", answer: "18" },
        { prompt: "The average age of 20 students is 15 years. With the teacher included, the average rises by 1 year. How old is the teacher?", answer: "36 years", method: "\\(21 \\times 16 - 20 \\times 15\\)." },
      ],
      pyqExampleId: "87b34bbf-2efe-436e-bb5e-6df45bcd6bb4",
      traps: [
        {
          title: "Averaging the averages",
          body:
            "Ten students averaging 50 and 5 averaging 44 do not average 47. Weight each average by its count: \\(\\frac{500 + 220}{15} = 48\\).",
        },
        {
          title: "Changing the count for a correction",
          body:
            "A misread mark changes the total, not the number of students. Divide the corrected total by the same count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrav-patterns",
      name: "Averages of number patterns",
      intuition:
        "Numbers that are evenly spaced average to their middle term. For squares and cubes, the standard sums do the work.",
      definition:
        "- **Evenly spaced numbers** (consecutive numbers, consecutive odd or even numbers, the first few multiples of a number): average = (first + last) ÷ 2, the middle term.\n" +
        "- **First \\(n\\) natural numbers:** sum \\(\\frac{n(n+1)}{2}\\), average \\(\\frac{n+1}{2}\\).\n" +
        "- **Their squares:** sum \\(\\frac{n(n+1)(2n+1)}{6}\\).\n" +
        "- **Their cubes:** sum \\(\\left(\\frac{n(n+1)}{2}\\right)^2\\).\n" +
        "- **Consecutive odd numbers:** write them as \\(a, a+2, a+4, \\dots\\) so that one letter carries the whole question.",
      formula: {
        label: "Sums of natural numbers, squares and cubes",
        latex: "\\sum k = \\frac{n(n+1)}{2} \\qquad \\sum k^2 = \\frac{n(n+1)(2n+1)}{6} \\qquad \\sum k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2",
      },
      authoredExample: {
        prompt: "Find the average of the squares of the first 6 natural numbers.",
        steps: [
          "Sum \\(= \\frac{6 \\times 7 \\times 13}{6} = 91\\). Directly: \\(1 + 4 + 9 + 16 + 25 + 36 = 91\\).",
          "Average \\(= \\frac{91}{6} = 15\\frac{1}{6}\\).",
        ],
        answer: "\\(15\\frac{1}{6}\\)",
      },
      selfCheckExample: {
        prompt: "The average of five consecutive even numbers is 36. What is the largest of them?",
        steps: [
          "Five evenly spaced numbers average to the middle one, so the middle number is 36.",
          "The numbers are 32, 34, 36, 38 and 40.",
        ],
        answer: "40",
      },
      practiceSet: [
        { prompt: "What is the average of the first 40 natural numbers?", answer: "20.5" },
        { prompt: "What is the average of the cubes of the first 4 natural numbers?", answer: "25", method: "Sum 100." },
        { prompt: "What is the average of the first 6 multiples of 7?", answer: "24.5" },
        { prompt: "Four consecutive odd numbers have an average of 20. What is the smallest?", answer: "17" },
      ],
      pyqExampleId: "0a0e0b1c-3ee5-4949-a233-1caa8a83ef6b",
      traps: [
        {
          title: "Using the sum of numbers for the sum of squares",
          body:
            "\\(\\frac{n(n+1)}{2}\\) adds the numbers themselves. Squares need \\(\\frac{n(n+1)(2n+1)}{6}\\), and cubes need the square of \\(\\frac{n(n+1)}{2}\\).",
        },
        {
          title: "Expecting consecutive odd numbers to average to an odd number",
          body:
            "With an even count there is no middle term: 17, 19, 21 and 23 average to 20. Write the numbers in one letter rather than guessing the middle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrav-measures",
      name: "The mean, the geometric mean and the coefficient of variation",
      intuition:
        "The arithmetic mean always sits between the smallest and the largest value and moves with every shift or scaling of the data. The geometric mean and the coefficient of variation answer different questions: a typical rate, and how spread out the data are for their size.",
      definition:
        "- **Between the extremes:** the mean is never below the smallest value or above the largest. It equals them only when all values are equal, and then it equals that common value.\n" +
        "- **Shifts and scales:** add \\(c\\) to every value and the mean rises by \\(c\\); multiply or divide every value by \\(c\\) and the mean is multiplied or divided by \\(c\\).\n" +
        "- **Geometric mean** of \\(n\\) positive numbers: the \\(n\\)th root of their product.\n" +
        "- **Coefficient of variation (CV):** standard deviation ÷ mean × 100. A lower CV means more consistent data.\n" +
        "- For positive numbers, the arithmetic mean is at least the geometric mean.",
      formula: {
        label: "Geometric mean and coefficient of variation",
        latex: "GM = \\sqrt[n]{x_1 x_2 \\cdots x_n} \\qquad CV = \\frac{\\sigma}{\\bar{x}} \\times 100",
        symbols: [{ symbol: "σ", meaning: "standard deviation" }],
      },
      authoredExample: {
        prompt:
          "Arrange in increasing order of coefficient of variation: P (mean 20, σ 4), Q (mean 25, σ 4.5), R (mean 40, σ 9), S (mean 50, σ 8).",
        steps: [
          "P: \\(4 \\div 20 = 20\\%\\). Q: \\(4.5 \\div 25 = 18\\%\\).",
          "R: \\(9 \\div 40 = 22.5\\%\\). S: \\(8 \\div 50 = 16\\%\\).",
          "R has the largest σ but S, with σ 8, is the most consistent: the mean matters.",
        ],
        answer: "S, Q, P, R",
      },
      selfCheckExample: {
        prompt: "Find the geometric mean of 4, 6 and 9.",
        steps: [
          "Product \\(= 4 \\times 6 \\times 9 = 216\\).",
          "Cube root of 216 is 6, since \\(6^3 = 216\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Find the geometric mean of 2 and 32.", answer: "8" },
        { prompt: "The mean of a data set is 30. Every value is divided by 3. What is the new mean?", answer: "10" },
        { prompt: "A data set has mean 40 and standard deviation 6. What is its coefficient of variation?", answer: "15%" },
        { prompt: "Find the geometric mean of 2, 4 and 8.", answer: "4", method: "The cube root of 64." },
      ],
      pyqExampleId: "53e5c5d4-cfda-4487-a7cb-967fe6ca36c6",
      traps: [
        {
          title: "Comparing spread by σ alone",
          body:
            "A set with a larger standard deviation can still be the more consistent one if its mean is much larger. Compare CVs, not σ.",
        },
        {
          title: "Taking the arithmetic mean for the geometric",
          body:
            "The geometric mean of 4 and 9 is \\(\\sqrt{36} = 6\\), not 6.5. Multiply and take the root.",
        },
      ],
    },
  ],
};
