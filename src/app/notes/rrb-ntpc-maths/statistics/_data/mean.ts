import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean and Spread About the Mean",
  title: "Mean and Spread About the Mean",
  oneLineDefinition:
    "The mean is the total of all the values divided by how many there are; mean deviation and standard deviation measure how far the values sit from it.",
  whyItMatters:
    "Eighteen questions in the bank, the biggest page of the chapter. Ten of them give the mean and hide one or two frequencies in the table, four ask for the mean of a table directly, and four ask how spread out the data is. Fifteen are MODERATE, mostly because of the multiplying, so the fast route on this page (deviations from the mean add to zero) is worth learning well.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbstme-direct",
      name: "Mean of a list or a frequency table",
      intuition:
        "A frequency tells you how many times a value repeats. So instead of writing a value 15 times and adding, multiply it by 15. Add all these products and divide by the total number of values, not by the number of columns.",
      definition:
        "- For a list: mean \\(=\\) sum of the values \\(\\div\\) number of values.\n" +
        "- For a table of values \\(x\\) with frequencies \\(f\\): mean \\(= \\dfrac{\\sum fx}{\\sum f}\\).\n" +
        "- For classes such as 20-30, use the **class mark**, the middle of the class: \\(\\frac{20 + 30}{2} = 25\\).\n" +
        "- **Speed move (step deviation):** when the class marks go up in equal steps \\(h\\), pick a middle class mark \\(A\\), write \\(u = \\frac{x - A}{h}\\) (small numbers like \\(-2, -1, 0, 1\\)), and use mean \\(= A + h \\times \\frac{\\sum fu}{\\sum f}\\). It works only when every step is the same size.\n" +
        "- **Speed move (option check):** the mean must lie between the smallest and the largest value. And if \\(\\sum f\\) times an option gives exactly \\(\\sum fx\\), that option is the answer.",
      formula: {
        label: "Mean of a frequency table",
        latex: "\\bar{x} = \\frac{\\sum f x}{\\sum f} \\qquad \\bar{x} = A + h \\times \\frac{\\sum f u}{\\sum f}, \\; u = \\frac{x - A}{h}",
        symbols: [
          { symbol: "\\(f\\)", meaning: "frequency of a value or class" },
          { symbol: "\\(x\\)", meaning: "the value, or the class mark of a class" },
          { symbol: "\\(A\\)", meaning: "assumed mean, a class mark near the middle" },
          { symbol: "\\(h\\)", meaning: "the equal step between class marks" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the mean of this distribution.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 |\n|---|---|---|---|---|\n| Frequency | 3 | 5 | 8 | 4 |",
        steps: [
          "Class marks: 5, 15, 25, 35. Total frequency: \\(3 + 5 + 8 + 4 = 20\\).",
          "Long way: \\(\\sum fx = 15 + 75 + 200 + 140 = 430\\), and \\(430 \\div 20 = 21.5\\).",
          "Quick way: take \\(A = 25\\), \\(h = 10\\). Then \\(u = -2, -1, 0, 1\\) and \\(\\sum fu = -6 - 5 + 0 + 4 = -7\\).",
          "Mean \\(= 25 + 10 \\times \\frac{-7}{20} = 25 - 3.5 = 21.5\\).",
        ],
        answer: "21.5",
      },
      selfCheckExample: {
        prompt: "The values 12, 15 and 20 occur 5, 3 and 2 times. Find their mean.",
        steps: [
          "\\(\\sum f = 5 + 3 + 2 = 10\\).",
          "\\(\\sum fx = 60 + 45 + 40 = 145\\).",
          "Mean \\(= 145 \\div 10 = 14.5\\).",
        ],
        answer: "14.5",
      },
      practiceSet: [
        { prompt: "Find the mean of 4, 9, 11, 16 and 20.", answer: "\\(60 \\div 5 = 12\\)" },
        {
          prompt: "Marks of 10, 20 and 30 were scored by 2, 5 and 3 students. Find the mean mark.",
          answer: "\\(210 \\div 10 = 21\\)",
        },
        {
          prompt: "The classes 0-6, 6-12 and 12-18 have frequencies 4, 2 and 6. Find the mean.",
          answer: "Class marks 3, 9, 15: \\(120 \\div 12 = 10\\)",
        },
        {
          prompt:
            "Taking 60 as the assumed mean, find the mean of the classes 10-30, 30-50, 50-70 and 70-90 with frequencies 1, 4, 3 and 2.",
          answer: "\\(u = -2, -1, 0, 1\\), \\(\\sum fu = -4\\), mean \\(= 60 + 20 \\times \\frac{-4}{10} = 52\\)",
        },
      ],
      pyqExampleId: "745536a7-95bf-48f5-91dc-ca518a8a6288",
      traps: [
        {
          title: "Using a class limit instead of the class mark",
          body:
            "In a grouped table, the value that is multiplied by the frequency is the middle of the class. For the class 40-48 that is 44, not 40 and not 48.",
        },
        {
          title: "Dividing by the number of columns",
          body:
            "The mean of a table is \\(\\sum fx\\) divided by \\(\\sum f\\), the total frequency. Dividing by the number of values or classes in the table gives an answer far too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstme-missing",
      name: "A missing frequency from a given mean",
      intuition:
        "If you know the mean, the values above it must balance the values below it. The distance of each value from the mean, times its frequency, adds to exactly zero. That one fact turns a heavy multiplication into a few small ones.",
      definition:
        "- Write the class marks.\n" +
        "- **Long way:** \\(\\sum fx = \\bar{x} \\times \\sum f\\). Remember that \\(\\sum f\\) also contains the unknown.\n" +
        "- **Fast way:** write each class mark's distance from the given mean, \\(d = x - \\bar{x}\\), and solve \\(\\sum f d = 0\\). The class whose mark equals the mean drops out, and the numbers stay small.\n" +
        "- **Two unknowns:** the printed total frequency gives the second equation, \\(x + y = \\) total minus the known frequencies. Subtract a multiple of it to remove one unknown.\n" +
        "- Check: put the answer back and see that \\(\\sum fd\\) is zero.\n\n" +
        "The fast way is always safe, because it is the same equation as the long way with \\(\\bar{x} \\times \\sum f\\) taken away from both sides.",
      formula: {
        label: "Balance about the mean",
        latex: "\\sum f (x - \\bar{x}) = 0",
      },
      authoredExample: {
        prompt:
          "The mean of this distribution is 20. Find k.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 |\n|---|---|---|---|---|\n| Frequency | 6 | k | 10 | 4 |",
        steps: [
          "Class marks: 5, 15, 25, 35. Distances from 20: \\(-15, -5, 5, 15\\).",
          "\\(6(-15) + k(-5) + 10(5) + 4(15) = -90 - 5k + 50 + 60 = 20 - 5k\\).",
          "Set it to zero: \\(5k = 20\\), so \\(k = 4\\).",
          "Long-way check: \\(\\sum fx = 30 + 60 + 250 + 140 = 480\\) and \\(\\sum f = 24\\); \\(480 \\div 24 = 20\\).",
        ],
        answer: "k = 4",
      },
      selfCheckExample: {
        prompt: "The values 2, 4, 6 and 8 have frequencies 3, p, 5 and 2, and the mean is 5. Find p.",
        steps: [
          "Distances from 5: \\(-3, -1, 1, 3\\).",
          "\\(3(-3) + p(-1) + 5(1) + 2(3) = -9 - p + 5 + 6 = 2 - p\\).",
          "So \\(p = 2\\). Check: \\(\\sum fx = 60\\), \\(\\sum f = 12\\), mean 5.",
        ],
        answer: "p = 2",
      },
      practiceSet: [
        {
          prompt: "The values 10, 20 and 30 have frequencies 4, 5 and k, and the mean is 20. Find k.",
          answer: "\\(-40 + 0 + 10k = 0\\), so \\(k = 4\\)",
        },
        {
          prompt: "The values 5, 10, 15 and 20 have frequencies 2, 3, m and 1, and the mean is 12. Find m.",
          answer: "Distances \\(-7, -2, 3, 8\\): \\(3m - 12 = 0\\), so \\(m = 4\\)",
        },
        {
          prompt:
            "The classes 0-10, 10-20 and 20-30 have frequencies a, 6 and b. The total frequency is 20 and the mean is 16. Find a and b.",
          answer: "\\(a + b = 14\\) and \\(5a + 25b = 230\\), so \\(b = 8\\), \\(a = 6\\)",
        },
      ],
      pyqExampleId: "6e60feae-b9ce-47f3-a772-b67fb8ee0adf",
      traps: [
        {
          title: "Leaving the unknown out of the total frequency",
          body:
            "When X is a frequency, the total is the known frequencies plus X. Writing the mean times the known total alone gives a wrong equation and a wrong X.",
        },
        {
          title: "Taking distances from the wrong number",
          body:
            "The balance rule \\(\\sum f d = 0\\) holds only for distances from the true mean. Distances from any other number, such as the middle class mark, do not add to zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstme-spread",
      name: "Mean deviation, variance and standard deviation",
      intuition:
        "Two classes can have the same mean and still be very different: in one every student scores near the mean, in the other the marks are scattered. The spread measures how far, on average, values sit from the mean.",
      definition:
        "- **Mean deviation** about the mean: drop the signs of the distances from the mean, add them, and divide by the count.\n" +
        "- **Variance:** square the distances from the mean, add them, and divide by the count. The shortcut form is the mean of the squares minus the square of the mean.\n" +
        "- **Standard deviation** is the square root of the variance.\n" +
        "- **Speed move:** for \\(n\\) consecutive integers the variance is \\(\\frac{n^2 - 1}{12}\\). For \\(n\\) terms in an arithmetic progression with common difference \\(d\\), the standard deviation is \\(d\\sqrt{\\frac{n^2 - 1}{12}}\\). This holds only for equal steps.\n" +
        "- Adding the same number to every value does not change the spread. Multiplying every value by \\(k\\) multiplies the standard deviation by \\(k\\) (its size, if \\(k\\) is negative) and the variance by \\(k^2\\).",
      formula: {
        label: "Measures of spread",
        latex:
          "\\text{MD} = \\frac{\\sum |x - \\bar{x}|}{n} \\qquad \\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n} = \\frac{\\sum x^2}{n} - \\bar{x}^2 \\qquad \\sigma_{\\text{AP}} = d\\sqrt{\\frac{n^2 - 1}{12}}",
        symbols: [
          { symbol: "\\(\\sigma\\)", meaning: "standard deviation" },
          { symbol: "\\(\\sigma^2\\)", meaning: "variance" },
          { symbol: "\\(d\\)", meaning: "common difference of the progression" },
        ],
      },
      authoredExample: {
        prompt: "For the data 4, 7, 9, 12, 13, find the mean deviation about the mean and the variance.",
        steps: [
          "Sum \\(= 45\\), so the mean is \\(45 \\div 5 = 9\\).",
          "Distances without sign: 5, 2, 0, 3, 4. Their sum is 14, so the mean deviation is \\(14 \\div 5 = 2.8\\).",
          "Squares of the distances: 25, 4, 0, 9, 16. Their sum is 54, so the variance is \\(54 \\div 5 = 10.8\\).",
        ],
        answer: "Mean deviation 2.8, variance 10.8",
      },
      selfCheckExample: {
        prompt: "Find the standard deviation of 2, 4, 6, 8 and 10.",
        steps: [
          "These are 5 terms with common difference 2.",
          "\\(\\sigma = 2\\sqrt{\\frac{25 - 1}{12}} = 2\\sqrt{2}\\).",
          "Check: the mean is 6, the squared distances 16, 4, 0, 4, 16 add to 40, and \\(\\sqrt{40 \\div 5} = \\sqrt{8} = 2\\sqrt{2}\\).",
        ],
        answer: "\\(2\\sqrt{2} \\approx 2.83\\)",
      },
      practiceSet: [
        {
          prompt: "Find the mean deviation about the mean of 3, 5, 8, 10 and 14.",
          answer: "Mean 8, distances 5, 3, 0, 2, 6: \\(16 \\div 5 = 3.2\\)",
        },
        {
          prompt: "Find the variance of the nine numbers 1, 2, 3, 4, 5, 6, 7, 8, 9.",
          answer: "\\(\\frac{81 - 1}{12} = \\frac{20}{3} \\approx 6.67\\)",
        },
        {
          prompt: "The standard deviation of a set of marks is 4. Every mark is increased by 5. What is the new standard deviation?",
          answer: "4 (adding a number does not change the spread)",
        },
        {
          prompt: "The standard deviation of a set of values is 3. Every value is doubled. What is the new variance?",
          answer: "The standard deviation becomes 6, so the variance is 36",
        },
      ],
      pyqExampleId: "804252ba-35c9-4ca7-ae6a-b706b4409db8",
      traps: [
        {
          title: "Keeping the signs in the mean deviation",
          body:
            "Distances above and below the mean always cancel to zero. The mean deviation uses their sizes only, with every sign dropped.",
        },
        {
          title: "Giving the variance when the standard deviation is asked",
          body:
            "The variance is the square of the standard deviation. If the question asks for the standard deviation, take the square root as the last step; both numbers are often among the options.",
        },
        {
          title: "Changing the spread when a number is added",
          body:
            "Adding 5 to every value moves the mean up by 5 but leaves every distance from the mean the same. The standard deviation and variance do not change.",
        },
      ],
    },
  ],
};
