import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_PROPORTIONALS_NOTE: SubtopicNote = {
  subtopicName: "Fourth, Third and Mean Proportionals",
  title: "Fourth, Third and Mean Proportionals",
  oneLineDefinition:
    "Four numbers are in proportion when the first is to the second as the third is to the fourth, so the product of the outer two equals the product of the inner two.",
  whyItMatters:
    "Nineteen questions in the bank, sixteen EASY and three MODERATE. Ten of them ask for a mean proportional, almost always a perfect square in disguise, and seven solve one or two proportions for a missing term. One rule, outer product equals inner product, settles every row on this page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrapr-fourth",
      name: "Proportion and the fourth proportional",
      intuition:
        "a : b :: c : d says the two ratios are the same size. Write both as fractions, cross-multiply, and the missing term is a single division. Reducing the known ratio first often makes even that division easy.",
      definition:
        "- \\(a : b :: c : d\\) means \\(\\frac{a}{b} = \\frac{c}{d}\\), so \\(ad = bc\\): **product of the extremes (a, d) equals product of the means (b, c)**.\n" +
        "- The **fourth proportional** to a, b and c is the d that completes the proportion: \\(d = \\frac{bc}{a}\\). Keep the order: a, b, c are used in the order given.\n" +
        "- **Fast route**: reduce \\(a : b\\) first. In 6 : 42 :: 2.3 : x, 6 : 42 is 1 : 7, so \\(x = 7 \\times 2.3 = 16.1\\) with no long division.\n" +
        "- When a question asks for \\(x : y\\) from two proportions, find x and y, then clear decimals (multiply both by 10) and cancel the common factor fully.",
      formula: {
        label: "Proportion and fourth proportional",
        latex: "a : b :: c : d \\;\\Rightarrow\\; ad = bc \\qquad d = \\frac{bc}{a}",
      },
      authoredExample: {
        prompt: "If 5 : 40 :: 3.2 : x, find x.",
        steps: [
          "Full method: \\(5x = 40 \\times 3.2 = 128\\), so \\(x = \\frac{128}{5} = 25.6\\).",
          "Fast route: 5 : 40 is 1 : 8, so x is 8 times 3.2, which is 25.6.",
          "Check: \\(\\frac{3.2}{25.6} = \\frac{1}{8}\\).",
        ],
        answer: "25.6",
      },
      selfCheckExample: {
        prompt: "Find the fourth proportional to 6, 15 and 22.",
        steps: ["\\(d = \\frac{15 \\times 22}{6} = \\frac{330}{6} = 55\\).", "Check: \\(6 : 15 = 2 : 5\\) and \\(22 : 55 = 2 : 5\\)."],
        answer: "55",
      },
      practiceSet: [
        { prompt: "If 4 : 18 :: 6 : x, find x.", answer: "27" },
        { prompt: "Find the fourth proportional to 3, 7 and 12.", answer: "28" },
        { prompt: "If 2.5 : x :: 5 : 14, find x.", answer: "7" },
        { prompt: "If 6 : 30 :: 1.5 : x and 2 : 10 :: 3 : y, find x : y.", answer: "1 : 2 (x = 7.5, y = 15)" },
      ],
      pyqExampleId: "00a63044-da49-4312-a741-3090182b557f",
      traps: [
        {
          title: "Mixing up the order of the terms",
          body:
            "The fourth proportional to a, b and c is \\(\\frac{bc}{a}\\), with a in the denominator. Dividing by c instead gives a different number that is often among the options.",
        },
        {
          title: "Leaving the final ratio half cancelled",
          body:
            "16.1 : 14 becomes 161 : 140 after clearing the decimal, and both still share 7, so the answer is 23 : 20. Keep cancelling until the two numbers have no common factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrapr-third",
      name: "Third proportional",
      intuition:
        "Three numbers a, b, c are in continued proportion when each step multiplies by the same factor: a to b, then b to c. The third proportional is the next number in that chain, so it is b times the step b over a.",
      definition:
        "- The **third proportional** to a and b is the c with \\(a : b = b : c\\).\n" +
        "- So \\(ac = b^2\\) and \\(c = \\frac{b^2}{a}\\). The second number is squared, the first divides.\n" +
        "- **Fast route**: find the step \\(\\frac{b}{a}\\) and multiply b by it. For 8 and 12 the step is 1.5, so the third proportional is \\(12 \\times 1.5 = 18\\).\n" +
        "- Given both the mean proportional m and the third proportional t of a and b: \\(ab = m^2\\) and \\(\\frac{b^2}{a} = t\\). Multiply the two and a cancels: \\(b^3 = m^2 t\\).",
      formula: {
        label: "Third proportional",
        latex: "a : b = b : c \\;\\Rightarrow\\; c = \\frac{b^2}{a}",
      },
      authoredExample: {
        prompt: "Find the third proportional to 9 and 15.",
        steps: [
          "Full method: \\(c = \\frac{15^2}{9} = \\frac{225}{9} = 25\\).",
          "Fast route: the step is \\(\\frac{15}{9} = \\frac{5}{3}\\), and \\(15 \\times \\frac{5}{3} = 25\\).",
          "Check: \\(9 : 15 = 3 : 5\\) and \\(15 : 25 = 3 : 5\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "Find the third proportional to 0.8 and 2.",
        steps: ["\\(c = \\frac{2^2}{0.8} = \\frac{4}{0.8} = 5\\).", "Check: the step is 2.5 each time, \\(0.8 \\to 2 \\to 5\\)."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Find the third proportional to 4 and 10.", answer: "25" },
        { prompt: "Find the third proportional to 12 and 18.", answer: "27" },
        { prompt: "x is the third proportional to 5 and 15. Find x.", answer: "45" },
        {
          prompt: "The mean proportional of two numbers is 4 and their third proportional is 32. Find the two numbers.",
          answer: "2 and 8 (\\(b^3 = 16 \\times 32 = 512\\))",
        },
      ],
      pyqExampleId: "8dad5bf1-d14f-41db-bd9f-929a6147dd82",
      traps: [
        {
          title: "Squaring the first number",
          body:
            "The third proportional to a and b is \\(\\frac{b^2}{a}\\), not \\(\\frac{a^2}{b}\\). For 4 and 6 it is 9; squaring the 4 instead gives \\(\\frac{16}{6}\\), which is not even a whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrapr-mean",
      name: "Mean proportional",
      intuition:
        "The mean proportional sits between two numbers so that the same factor takes you from the first to it and from it to the second. That makes it the square root of their product, not their ordinary average.",
      definition:
        "- The **mean proportional** of a and b is the x with \\(a : x = x : b\\), so \\(x^2 = ab\\) and \\(x = \\sqrt{ab}\\).\n" +
        "- **Continued proportion** a : b :: b : c means the same thing: \\(b^2 = ac\\). Given one of the three with a link between the others, put the link into \\(b^2 = ac\\).\n" +
        "- **Fast route**: do not multiply out. Split each number into a square times a leftover: \\(12 = 4 \\times 3\\), \\(75 = 25 \\times 3\\), so \\(\\sqrt{12 \\times 75} = 2 \\times 5 \\times 3 = 30\\).\n" +
        "- With decimals, move the point to make one number whole: \\(0.2 \\times 45 = 2 \\times 4.5 = 9\\), so the mean proportional is 3.\n" +
        "- When x is the unknown end, \\(x = \\frac{m^2}{b}\\): mean proportional 14 with 49 gives \\(x = \\frac{196}{49} = 4\\).",
      formula: {
        label: "Mean proportional",
        latex: "a : x = x : b \\;\\Rightarrow\\; x = \\sqrt{ab}",
      },
      authoredExample: {
        prompt: "Find the mean proportional between 12 and 75.",
        steps: [
          "Full method: \\(12 \\times 75 = 900\\), and \\(\\sqrt{900} = 30\\).",
          "Fast route: \\(12 = 4 \\times 3\\) and \\(75 = 25 \\times 3\\), so the root is \\(2 \\times 5 \\times 3 = 30\\).",
          "Check: \\(12 : 30 = 2 : 5\\) and \\(30 : 75 = 2 : 5\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "4, x and 25 are in continued proportion. Find the positive value of x.",
        steps: ["\\(x^2 = 4 \\times 25 = 100\\), so \\(x = 10\\).", "Check: \\(4 : 10 = 10 : 25 = 2 : 5\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Find the mean proportional between 8 and 50.", answer: "20" },
        { prompt: "The mean proportional between x and 49 is 21. Find x.", answer: "9" },
        { prompt: "Find the mean proportional between 0.4 and 90.", answer: "6" },
        { prompt: "Find the mean proportional between 27 and 75.", answer: "45" },
      ],
      pyqExampleId: "3330d728-fe2d-4d9d-bf03-6cb5ecc126bf",
      traps: [
        {
          title: "Taking the ordinary average",
          body:
            "The mean proportional of 4 and 16 is \\(\\sqrt{64} = 8\\), not \\(\\frac{4 + 16}{2} = 10\\). The ordinary average adds; the mean proportional multiplies and takes the square root.",
        },
        {
          title: "Keeping the negative root",
          body:
            "\\(x^2 = 144\\) has the roots 12 and \\(-12\\). When the question asks for the positive value, or the numbers are lengths, speeds or money, only 12 counts.",
        },
        {
          title: "Changing the mean proportional and keeping the old pair",
          body:
            "If the mean proportional is raised by a percentage, square the NEW value before dividing: raised from 20 to 25 and paired with 10, the other number is \\(\\frac{625}{10} = 62.5\\).",
        },
      ],
    },
  ],
};
