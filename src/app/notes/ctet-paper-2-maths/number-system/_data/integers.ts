import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_NS_INTEGERS_NOTE: SubtopicNote = {
  subtopicName: "Negative Numbers and Integers",
  title: "Negative Numbers and Integers",
  oneLineDefinition:
    "Negative numbers sit to the left of zero on the number line, so multiplying by a negative number turns an order around, and a negative number or a fraction between 0 and 1 behaves differently from 2 or 3 when it is squared or cubed.",
  whyItMatters:
    "2 questions: one from December 2024 (14 Dec) and one from 8 February 2026. One asks what happens to numbers in ascending order when each is multiplied by a negative fraction; the other asks which statements about a number, its square, its cube and the square root of a prime are true.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mnsin-order",
      name: "Order of integers and a negative multiplier",
      intuition:
        "On the number line, bigger means further to the right. Multiplying by a negative number is like holding a mirror at zero: the numbers swap sides, so the order flips.",
      definition:
        "- Of two numbers on the number line, the one on the **right** is greater: \\(-1 > -6\\), and every positive number is greater than every negative number.\n" +
        "- Adding or subtracting the **same** number to each number keeps the order.\n" +
        "- Multiplying or dividing each number by the same **positive** number keeps the order.\n" +
        "- Multiplying or dividing each number by the same **negative** number **reverses** the order: ascending becomes descending.\n" +
        "- The number of terms stays the same, but the mean changes: it is multiplied by the same number.",
      formula: {
        label: "A negative multiplier reverses an inequality",
        latex: "a < b \\text{ and } c < 0 \\;\\Rightarrow\\; a \\times c > b \\times c",
      },
      authoredExample: {
        prompt:
          "The numbers \\(1 < 4 < 7\\) are each multiplied by \\(-3\\). Write the new numbers in order and find their mean.",
        steps: [
          "The new numbers are \\(-3\\), \\(-12\\) and \\(-21\\).",
          "On the number line \\(-3\\) is furthest right, so \\(-3 > -12 > -21\\): the ascending order has become descending.",
          "The old mean is \\((1 + 4 + 7) \\div 3 = 4\\). The new mean is \\((-3 - 12 - 21) \\div 3 = -12\\), which is \\(4 \\times (-3)\\).",
        ],
        answer: "\\(-3 > -12 > -21\\); the mean changes from 4 to \\(-12\\)",
      },
      selfCheckExample: {
        prompt: "We know \\(-8 < -2\\). Divide both numbers by \\(-2\\). Which is greater now?",
        steps: [
          "\\(-8 \\div (-2) = 4\\) and \\(-2 \\div (-2) = 1\\).",
          "\\(4 > 1\\), so the order has reversed.",
        ],
        answer: "4 is greater than 1: the order is reversed",
      },
      practiceSet: [
        { prompt: "Arrange \\(-7, 3, -1, 0\\) in ascending order.", answer: "\\(-7 < -1 < 0 < 3\\)" },
        { prompt: "Given \\(5 < 9\\), which sign goes between \\(5 \\times (-1)\\) and \\(9 \\times (-1)\\)?", answer: "\\(-5 > -9\\)" },
        { prompt: "The numbers 2, 6 and 10 have mean 6. Each is multiplied by \\(-3\\). What is the new mean?", answer: "\\(-18\\)", method: "The new numbers are \\(-6, -18, -30\\)." },
        { prompt: "Add 4 to each side of \\(-3 < 2\\). Does the order change?", answer: "No: \\(1 < 6\\)." },
      ],
      pyqExampleId: "6f5fa5c3-cffa-4d12-b2dd-d27f0a07e7d4",
      traps: [
        {
          title: "A negative multiplier flips the order",
          body: "Ascending numbers multiplied by a negative number come out in descending order. Only the count of terms stays the same.",
        },
        {
          title: "The mean does not stay the same",
          body: "If every number is multiplied by \\(c\\), the mean is multiplied by \\(c\\) too. An option saying the mean is unchanged is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnsin-powers",
      name: "A number, its square and its cube",
      intuition:
        "Squaring 3 makes it bigger, but squaring a half makes it smaller. Before you accept 'always' or 'never', try one number from each part of the number line.",
      definition:
        "- For a number **greater than 1**: \\(x < x^2 < x^3\\), as with 2, 4, 8.\n" +
        "- For **0 and 1**: the number, its square and its cube are equal.\n" +
        "- For a number **between 0 and 1**: \\(x > x^2 > x^3\\), as with \\(\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}\\).\n" +
        "- For a **negative** number: the square is positive, so it is greater than the number. The cube stays negative: \\(-2 > (-2)^3 = -8\\), but \\(-\\frac{1}{2} < \\left(-\\frac{1}{2}\\right)^3 = -\\frac{1}{8}\\).\n" +
        "- The **square root of a prime** number (\\(\\sqrt{2}, \\sqrt{3}, \\sqrt{5}\\)) cannot be written as \\(\\frac{p}{q}\\): it is **irrational**. The square root of a perfect square, like \\(\\sqrt{49} = 7\\), is rational.\n" +
        "- To test a statement, try four numbers: 2, \\(\\frac{1}{2}\\), \\(-\\frac{1}{2}\\) and \\(-2\\). One number that fails is enough to make the statement false.",
      formula: {
        label: "A number between 0 and 1",
        latex: "0 < x < 1 \\;\\Rightarrow\\; x^3 < x^2 < x",
      },
      authoredExample: {
        prompt:
          "Which is true? P: the cube of a number is always greater than its square. Q: the square of a negative number is always greater than the number.",
        steps: [
          "Test P with 2: \\(2^3 = 8 > 2^2 = 4\\), true here.",
          "Test P with \\(\\frac{1}{2}\\): \\(\\frac{1}{8} < \\frac{1}{4}\\), so P fails. P is false.",
          "For Q, the square of a negative number is positive, and a positive number is greater than any negative number. Q is true for every negative number.",
        ],
        answer: "Q only",
      },
      selfCheckExample: {
        prompt: "Arrange \\(0.3\\), \\((0.3)^2\\) and \\((0.3)^3\\) from the largest to the smallest.",
        steps: [
          "\\((0.3)^2 = 0.09\\) and \\((0.3)^3 = 0.027\\).",
          "0.3 lies between 0 and 1, so the powers get smaller.",
        ],
        answer: "\\(0.3 > 0.09 > 0.027\\)",
      },
      practiceSet: [
        { prompt: "Which is greater: \\(-3\\) or \\((-3)^3\\)?", answer: "\\(-3\\), because \\((-3)^3 = -27\\)." },
        { prompt: "Which is greater: \\(-\\frac{1}{3}\\) or \\(\\left(-\\frac{1}{3}\\right)^3\\)?", answer: "\\(\\left(-\\frac{1}{3}\\right)^3 = -\\frac{1}{27}\\), which is greater than \\(-\\frac{1}{3}\\)." },
        { prompt: "Is \\(\\sqrt{7}\\) rational or irrational?", answer: "Irrational, because 7 is a prime number." },
        { prompt: "For which numbers is \\(x^2 = x\\)?", answer: "0 and 1" },
      ],
      pyqExampleId: "bb5c62a9-cfc8-41d6-ae44-973c9c956dfc",
      traps: [
        {
          title: "Try a fraction and a negative number",
          body: "Statements like 'a number never exceeds its square' hold for 2 and 3 but fail for \\(\\frac{1}{2}\\). Always test a number between 0 and 1 and a negative number before you accept 'always' or 'never'.",
        },
        {
          title: "Negative numbers and their cubes",
          body: "\\(-2\\) exceeds its cube \\(-8\\), but \\(-\\frac{1}{2}\\) does not exceed its cube \\(-\\frac{1}{8}\\). So 'all negative numbers exceed their cubes' is false.",
        },
      ],
    },
  ],
};
