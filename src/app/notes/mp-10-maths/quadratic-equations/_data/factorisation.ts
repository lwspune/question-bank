import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Solving by Factorisation, and an Integer Word Problem",
  oneLineDefinition:
    "Split the middle term so the quadratic becomes a product of two linear factors, then put each factor equal to 0 to get the roots.",
  whyItMatters:
    "4 questions, all written answers. Three ask for the roots of a given equation (2024, 2025 and 2026; the 2026 one has a fraction as its constant term and two equal roots). The fourth, in 2025, is a word problem on two consecutive positive integers whose squares add up to a given number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmqe-split-middle",
      name: "Splitting the middle term",
      intuition:
        "When a product of two numbers is 0, at least one of them is 0. Splitting the middle term rewrites the quadratic as a product of two brackets, and each bracket then hands you one root.",
      definition:
        "- Write the equation in standard form \\(ax^2 + bx + c = 0\\).\n" +
        "- Multiply \\(a\\) by \\(c\\). Find two numbers whose **product is \\(ac\\)** and whose **sum is \\(b\\)**.\n" +
        "- Write \\(bx\\) as the sum of two terms using those numbers, and group the four terms in pairs.\n" +
        "- Take the common factor out of each pair. The same bracket must appear in both pairs.\n" +
        "- Put each factor equal to 0 and solve. The two values are the roots.\n" +
        "- Put one root back into the equation as a quick check.",
      formula: {
        label: "Two numbers with product ac and sum b",
        latex: "ax^2 + bx + c = (px + q)(rx + s) = 0 \\;\\Rightarrow\\; x = -\\dfrac{q}{p} \\text{ or } x = -\\dfrac{s}{r}",
      },
      authoredExample: {
        prompt: "Find the roots of \\(3x^2 - 10x + 8 = 0\\) by factorisation.",
        steps: [
          "\\(ac = 3 \\times 8 = 24\\) and \\(b = -10\\). The numbers are \\(-6\\) and \\(-4\\).",
          "\\(3x^2 - 6x - 4x + 8 = 0\\).",
          "\\(3x(x - 2) - 4(x - 2) = 0\\), so \\((3x - 4)(x - 2) = 0\\).",
          "\\(3x - 4 = 0\\) or \\(x - 2 = 0\\).",
        ],
        answer: "\\(x = \\dfrac{4}{3}\\) or \\(x = 2\\)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(5x^2 - 13x - 6 = 0\\) by factorisation.",
        steps: [
          "\\(ac = -30\\) and \\(b = -13\\). The numbers are \\(-15\\) and \\(2\\).",
          "\\(5x^2 - 15x + 2x - 6 = 5x(x - 3) + 2(x - 3)\\).",
          "\\((5x + 2)(x - 3) = 0\\).",
        ],
        answer: "\\(x = -\\dfrac{2}{5}\\) or \\(x = 3\\)",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(x^2 - 9x + 20 = 0\\).", answer: "4 and 5" },
        { prompt: "Find the roots of \\(2x^2 + 7x + 3 = 0\\).", answer: "\\(-\\dfrac{1}{2}\\) and \\(-3\\)" },
        { prompt: "Find the roots of \\(3x^2 + x - 10 = 0\\).", answer: "\\(\\dfrac{5}{3}\\) and \\(-2\\)" },
      ],
      pyqExampleId: "dccdd31b-a465-4dba-a168-9ee66372e535",
      traps: [
        {
          title: "Product c instead of ac",
          body: "When \\(a\\) is not 1, the two numbers must multiply to \\(ac\\), not to \\(c\\). For \\(3x^2 - 10x + 8 = 0\\) they multiply to 24.",
        },
        {
          title: "Brackets that do not match",
          body: "If the two pairs give different brackets, the split is wrong. Check the product and the sum of your two numbers again before going on.",
        },
        {
          title: "Root with the wrong sign",
          body: "The factor \\((x - 2)\\) gives \\(x = 2\\), not \\(x = -2\\). Put each factor equal to 0 and solve it; do not just copy the number in the bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmqe-clear-fractions",
      name: "Fractions in the equation, and equal roots",
      intuition:
        "A fraction hides the split. Multiply the whole equation by the LCM of the denominators first. Sometimes what you get is a perfect square, and then the two roots are the same number.",
      definition:
        "- Multiply **every** term by the LCM of the denominators. The right side stays 0.\n" +
        "- Then split the middle term as usual.\n" +
        "- If the result is \\((px - q)^2 = 0\\), both factors are the same, so the equation has **two equal roots**, each \\(\\dfrac{q}{p}\\).\n" +
        "- Spot a perfect square: the first and last terms are squares, and the middle term is twice the product of their square roots.\n" +
        "- Write both roots in the answer, or say \"two equal roots, each ...\".",
      formula: {
        label: "Perfect square",
        latex: "p^2x^2 - 2pqx + q^2 = (px - q)^2",
      },
      authoredExample: {
        prompt: "Find the roots of \\(x^2 - \\dfrac{2}{3}x + \\dfrac{1}{9} = 0\\).",
        steps: [
          "Multiply every term by 9: \\(9x^2 - 6x + 1 = 0\\).",
          "\\(9x^2 = (3x)^2\\), \\(1 = 1^2\\) and \\(6x = 2 \\times 3x \\times 1\\), so it is a perfect square.",
          "\\((3x - 1)^2 = 0\\), that is \\((3x - 1)(3x - 1) = 0\\).",
        ],
        answer: "\\(x = \\dfrac{1}{3}, \\dfrac{1}{3}\\) (two equal roots)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(x^2 - \\dfrac{5}{6}x + \\dfrac{1}{6} = 0\\).",
        steps: [
          "Multiply every term by 6: \\(6x^2 - 5x + 1 = 0\\).",
          "\\(ac = 6\\), \\(b = -5\\): the numbers are \\(-3\\) and \\(-2\\).",
          "\\(6x^2 - 3x - 2x + 1 = 3x(2x - 1) - 1(2x - 1) = (3x - 1)(2x - 1)\\).",
        ],
        answer: "\\(x = \\dfrac{1}{3}\\) or \\(x = \\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(x^2 + \\dfrac{3}{2}x - 1 = 0\\).", answer: "\\(\\dfrac{1}{2}\\) and \\(-2\\)" },
        { prompt: "Find the roots of \\(25x^2 - 10x + 1 = 0\\).", answer: "\\(\\dfrac{1}{5}, \\dfrac{1}{5}\\) (two equal roots)" },
        { prompt: "Find the roots of \\(3x^2 + 2x + \\dfrac{1}{3} = 0\\).", answer: "\\(-\\dfrac{1}{3}, -\\dfrac{1}{3}\\) (two equal roots)" },
      ],
      pyqExampleId: "fc719040-3da6-4431-a283-f69be63b513e",
      traps: [
        {
          title: "Multiplying only the fraction",
          body: "When you clear a fraction, multiply every term, the \\(x^2\\) term and the \\(x\\) term too. Multiplying only the fraction changes the equation.",
        },
        {
          title: "One root for a perfect square",
          body: "\\((3x - 1)^2 = 0\\) still has two roots; they are equal. Write \\(x = \\dfrac{1}{3}, \\dfrac{1}{3}\\) or say \"two equal roots\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmqe-integer-word",
      name: "Word problems that lead to a quadratic",
      intuition:
        "A word problem hides one unknown in two quantities, such as two numbers that follow each other. Write both in terms of one letter, put them into the fact you are given, and a quadratic appears.",
      definition:
        "- Let the unknown be \\(x\\) and write it down in words: \"let the smaller integer be \\(x\\)\".\n" +
        "- **Consecutive integers:** \\(x\\) and \\(x + 1\\). **Consecutive odd or even integers:** \\(x\\) and \\(x + 2\\).\n" +
        "- **Rectangle:** write the length in terms of the breadth; area = length × breadth.\n" +
        "- **Right triangle:** (base)² + (height)² = (hypotenuse)².\n" +
        "- Bring the equation to standard form and factorise.\n" +
        "- **Reject** a value the question does not allow (a negative length, or a negative number when the question says positive), and say why.\n" +
        "- Answer every quantity asked for, and check it in the words of the question.",
      formula: {
        label: "Two consecutive integers",
        latex: "x \\text{ and } x + 1, \\qquad (x + 1)^2 = x^2 + 2x + 1",
      },
      authoredExample: {
        prompt: "The product of two consecutive positive odd integers is 143. Find the integers.",
        steps: [
          "Let the integers be \\(x\\) and \\(x + 2\\). Then \\(x(x + 2) = 143\\).",
          "\\(x^2 + 2x - 143 = 0\\).",
          "\\(x^2 + 13x - 11x - 143 = 0\\), so \\((x + 13)(x - 11) = 0\\).",
          "\\(x\\) is positive, so \\(x = 11\\) and \\(x = -13\\) is rejected.",
          "Check: \\(11 \\times 13 = 143\\).",
        ],
        answer: "11 and 13",
      },
      selfCheckExample: {
        prompt: "The length of a rectangular plot is 5 m more than its breadth, and its area is 84 m². Find its length and breadth.",
        steps: [
          "Let the breadth be \\(x\\) m. Then \\(x(x + 5) = 84\\).",
          "\\(x^2 + 5x - 84 = 0\\), so \\((x + 12)(x - 7) = 0\\).",
          "A breadth cannot be negative, so \\(x = 7\\).",
          "Check: \\(7 \\times 12 = 84\\).",
        ],
        answer: "Breadth 7 m, length 12 m",
      },
      practiceSet: [
        { prompt: "The sum of a positive number and its square is 156. Find the number.", answer: "12" },
        { prompt: "The product of two consecutive positive even integers is 168. Find them.", answer: "12 and 14" },
        { prompt: "The hypotenuse of a right triangle is 17 cm and one of the other sides is 7 cm longer than the third. Find those two sides.", answer: "8 cm and 15 cm" },
      ],
      pyqExampleId: "290e588a-c43f-46bc-848c-0887ac54df82",
      traps: [
        {
          title: "Keeping the negative root",
          body: "If the question says positive integers, or asks for a length, a negative root cannot be the answer. Write one line saying why you reject it.",
        },
        {
          title: "Answering only x",
          body: "When the question asks for two integers, or a length and a breadth, give both. Stopping at \\(x\\) loses the last mark.",
        },
        {
          title: "Squaring a bracket wrongly",
          body: "\\((x + 3)^2 = x^2 + 6x + 9\\), not \\(x^2 + 9\\). The middle term \\(2 \\times 3 \\times x\\) is the one most often lost.",
        },
      ],
    },
  ],
};
