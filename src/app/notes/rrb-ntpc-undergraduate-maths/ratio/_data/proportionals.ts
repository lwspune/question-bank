import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RA_PROPORTIONALS_NOTE: SubtopicNote = {
  subtopicName: "Fourth, Third and Mean Proportionals",
  title: "Fourth, Third and Mean Proportionals",
  oneLineDefinition:
    "When numbers are in proportion, the missing one comes from a single product: the fourth proportional to a, b, c is bc ÷ a, the third proportional to a, b is b² ÷ a, and the mean proportional of a and b is √(ab).",
  whyItMatters:
    "Forty-four questions in the bank, the biggest group in this chapter: 33 EASY and 11 MODERATE. Seven ask for a fourth proportional, sixteen for a third, sixteen for a mean, and five chain two of them. Each is one line once you know which term is missing, so this page is the fastest way to bank marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurapp-fourth",
      name: "The fourth proportional",
      intuition:
        "Four numbers a, b, c, d are in proportion when a is to b as c is to d. Know three of them and the fourth is fixed, because the two fractions must be equal.",
      definition:
        "- **Fourth proportional to a, b and c**, taken in that order: a : b = c : d, so \\(ad = bc\\) and \\(d = \\frac{bc}{a}\\).\n" +
        "- **Fast route:** the multiplier from a to b is \\(\\frac{b}{a}\\); apply it to c. For 14, 21 and 38 the multiplier is 1.5, so d = 57.\n" +
        "- **The order matters:** the fourth proportional to 3, 5 and 9 is 15, but to 5, 3 and 9 it is 5.4.\n" +
        "- **Terms in a ratio or in x:** write them as 3k, 4k, 9k (or in x) and simplify; one k cancels, leaving a short equation.",
      formula: {
        label: "Fourth proportional",
        latex: "a : b = c : d \\Rightarrow d = \\frac{bc}{a}",
      },
      authoredExample: {
        prompt: "Find the fourth proportional to 14, 21 and 38.",
        steps: [
          "\\(14 : 21 = 38 : d\\), so \\(d = \\frac{21 \\times 38}{14} = \\frac{798}{14} = 57\\).",
          "Fast route: \\(\\frac{21}{14} = 1.5\\), and \\(38 \\times 1.5 = 57\\).",
          "Check: \\(\\frac{14}{21} = \\frac{2}{3}\\) and \\(\\frac{38}{57} = \\frac{2}{3}\\).",
        ],
        answer: "57",
      },
      selfCheckExample: {
        prompt: "The fourth proportional to 3k, 4k and 9k is 72. Find k.",
        steps: ["\\(\\frac{4k \\times 9k}{3k} = 12k\\).", "\\(12k = 72\\), so \\(k = 6\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Find the fourth proportional to 6, 15 and 22.", answer: "55" },
        { prompt: "Find the fourth proportional to 0.4, 1.8 and 3.", answer: "13.5" },
        { prompt: "Find x if 9 : 12 = x : 20.", answer: "15" },
        { prompt: "Find the fourth proportional to 5, 3 and 9.", answer: "5.4" },
      ],
      pyqExampleId: "7f8eb17c-a1ae-4ccc-9967-22c0a98ac917",
      traps: [
        {
          title: "Changing the order of the terms",
          body:
            "The fourth proportional to a, b and c is \\(\\frac{bc}{a}\\): divide by the FIRST number. Dividing by the second gives \\(\\frac{ac}{b}\\), a different number that the options often carry.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurapp-third",
      name: "The third proportional and continued proportion",
      intuition:
        "Three numbers are in continued proportion when the first is to the second as the second is to the third. The middle number is used twice, so the same multiplier takes you from the first to the second and from the second to the third.",
      definition:
        "- **a, b, c in continued proportion:** a : b = b : c, so \\(b^2 = ac\\).\n" +
        "- **Third proportional to a and b**, in that order: \\(c = \\frac{b^2}{a}\\).\n" +
        "- **First term from the other two:** \\(a = \\frac{b^2}{c}\\).\n" +
        "- **Fast route:** find the multiplier \\(\\frac{b}{a}\\) and apply it once more to b. From 8 to 12 the multiplier is 1.5, so the third proportional is 18.\n" +
        "- **Decimals:** square with care. \\(0.3^2 = 0.09\\), not 0.9: the square has twice as many decimal places.\n" +
        "- **A number taken from both terms** so that a given value becomes the third proportional: write \\((b - x)^2 = c(a - x)\\) and solve, or test the options, which is faster.",
      formula: {
        label: "Third proportional",
        latex: "a : b = b : c \\Rightarrow b^2 = ac, \\quad c = \\frac{b^2}{a}",
      },
      authoredExample: {
        prompt: "Find the third proportional to 12 and 30.",
        steps: [
          "\\(12 : 30 = 30 : c\\), so \\(c = \\frac{30^2}{12} = \\frac{900}{12} = 75\\).",
          "Fast route: \\(\\frac{30}{12} = 2.5\\), and \\(30 \\times 2.5 = 75\\).",
        ],
        answer: "75",
      },
      selfCheckExample: {
        prompt: "The third proportional to two numbers is 50 and the second number is 20. Find the first number.",
        steps: ["\\(a = \\frac{b^2}{c} = \\frac{400}{50} = 8\\).", "Check: \\(8 : 20 = 20 : 50\\), both \\(2 : 5\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Find the third proportional to 9 and 15.", answer: "25" },
        { prompt: "Find the third proportional to 0.6 and 1.2.", answer: "2.4" },
        { prompt: "Rods of 10 cm, 15 cm and x cm are in continued proportion. Find x.", answer: "22.5 cm" },
        { prompt: "Find the third proportional to \\(a\\) and \\(ab\\), where \\(a \\neq 0\\).", answer: "\\(ab^2\\)" },
      ],
      pyqExampleId: "7a67c586-3cc4-4fe4-aed0-4e6b28d06fed",
      traps: [
        {
          title: "Taking the next number in the pattern",
          body:
            "The third proportional to 6 and 9 is 13.5 (multiply by 1.5 again), not 12 (adding 3 again). A proportion repeats the multiplier, never the gap.",
        },
        {
          title: "Squaring the wrong term",
          body:
            "Square the SECOND number and divide by the first. For 12 and 30 that is \\(\\frac{900}{12} = 75\\); squaring the first gives \\(\\frac{144}{30} = 4.8\\), which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurapp-mean",
      name: "The mean proportional",
      intuition:
        "The mean proportional of a and b is the middle term x that makes a : x = x : b. It sits between them by multiplying, not by adding, so it is the square root of their product.",
      definition:
        "- **Mean proportional of a and b:** \\(x = \\sqrt{ab}\\), taken positive. It is also called the geometric mean.\n" +
        "- **One term missing:** if the mean proportional m and one number a are known, the other is \\(\\frac{m^2}{a}\\).\n" +
        "- **Decimals:** split into perfect squares. \\(\\sqrt{0.04 \\times 0.81} = 0.2 \\times 0.9 = 0.18\\).\n" +
        "- **Surds and algebra:** multiply first, then take the root. \\((a + b)(a - b) = a^2 - b^2\\) is the product to look for.\n" +
        "- **Two numbers from their mean proportional:** ab is the square of the mean proportional. With the difference known, \\((a + b)^2 = (a - b)^2 + 4ab\\); with the sum known, \\((a - b)^2 = (a + b)^2 - 4ab\\).",
      formula: {
        label: "Mean proportional",
        latex: "x = \\sqrt{ab} \\qquad (a + b)^2 = (a - b)^2 + 4ab",
      },
      authoredExample: {
        prompt: "Find the mean proportional between 12 and 75.",
        steps: [
          "\\(12 \\times 75 = 900\\), and \\(\\sqrt{900} = 30\\).",
          "Check: \\(12 : 30 = 30 : 75\\), both \\(2 : 5\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "The mean proportional between 20 and a number is 30. Find the number.",
        steps: ["The number \\(= \\frac{30^2}{20} = \\frac{900}{20} = 45\\)."],
        answer: "45",
      },
      practiceSet: [
        { prompt: "Find the mean proportional between 0.09 and 0.64.", answer: "0.24" },
        { prompt: "Find the mean proportional between 8 and 32.", answer: "16" },
        { prompt: "Two positive numbers have a mean proportional of 12 and a sum of 26. Find their difference.", answer: "10 (the numbers are 18 and 8)" },
        { prompt: "Find the mean proportional between \\(3 + \\sqrt{5}\\) and \\(3 - \\sqrt{5}\\).", answer: "2 (the product is \\(9 - 5 = 4\\))" },
      ],
      pyqExampleId: "fce51853-141c-4405-a2d3-c51787b9bcb4",
      traps: [
        {
          title: "Taking the average",
          body:
            "The mean proportional of 12 and 75 is \\(\\sqrt{900} = 30\\), not their average 43.5. Proportional means multiply, so take the root of the product.",
        },
        {
          title: "Losing a decimal place in the root",
          body:
            "\\(\\sqrt{0.0004} = 0.02\\), not 0.2. The square root halves the number of decimal places, so 4 places become 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurapp-chain",
      name: "Two proportionals in one question",
      intuition:
        "Some questions feed the answer of one proportional into the next, or set two of them equal. Work them in order, one line each, and carry the exact value forward.",
      definition:
        "- Find the first proportional fully, as a number.\n" +
        "- Use it as a term of the second and apply that rule (fourth \\(\\frac{bc}{a}\\), third \\(\\frac{b^2}{a}\\), mean \\(\\sqrt{ab}\\)).\n" +
        "- **When two proportionals are set equal** and one has an unknown, work out the known one as a number, then solve the short equation for the unknown.\n" +
        "- **A ratio of two proportionals:** work out each, then cancel. Keep a fraction as a fraction until the end.",
      authoredExample: {
        prompt: "The third proportional to 3 and 9 is p, and q is the mean proportional between p and 3. Find q.",
        steps: [
          "\\(p = \\frac{9^2}{3} = 27\\).",
          "\\(q = \\sqrt{27 \\times 3} = \\sqrt{81} = 9\\).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt: "The fourth proportional to 2, 5 and 8 is m. Find the third proportional to 10 and m.",
        steps: ["\\(m = \\frac{5 \\times 8}{2} = 20\\).", "Third proportional to 10 and 20 \\(= \\frac{400}{10} = 40\\)."],
        answer: "40",
      },
      practiceSet: [
        { prompt: "The mean proportional between 4 and 9 is k. Find the fourth proportional to 2, k and 5.", answer: "15 (k = 6)" },
        { prompt: "Find the ratio of the third proportional to 2 and 6 to the mean proportional between 9 and 16.", answer: "3 : 2 (18 against 12)" },
        { prompt: "The third proportional to 50 and 20 equals the fourth proportional to 4, x and 2x. Find the positive value of x.", answer: "4 (8 = x² ÷ 2)" },
      ],
      pyqExampleId: "15756c5b-eb6c-49c3-b438-635d4681013a",
      traps: [
        {
          title: "Rounding the first answer",
          body:
            "A first answer such as \\(\\frac{100}{3}\\) must be carried as a fraction. Rounding it to 33.3 before the second step changes the final ratio and lands between two options.",
        },
      ],
    },
  ],
};
