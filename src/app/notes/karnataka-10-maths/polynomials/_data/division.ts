import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PO_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Division Algorithm for Polynomials",
  title: "Division Algorithm for Polynomials",
  oneLineDefinition:
    "Dividing p(x) by g(x) gives a quotient q(x) and a remainder r(x) with p(x) = g(x) × q(x) + r(x), where r(x) is 0 or of lower degree than g(x).",
  whyItMatters:
    "3 questions, all three-mark questions from 2023 and 2024: a long division for the quotient and remainder in both years, and in 2024 an OR asking for the divisor g(x) from p(x), the quotient and the remainder. The present NCERT book has dropped the division algorithm, and in 2025 and 2026 the same question slot asked for the zeroes of a quadratic instead.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpo-long-division",
      name: "Long division of polynomials",
      intuition:
        "It works like long division of numbers. Divide the leading term of what is left by the leading term of the divisor, multiply back, subtract, and repeat. Stop when what is left has a smaller degree than the divisor: that is the remainder.",
      definition:
        "- Write both polynomials in descending powers of x. Put \\(0x^k\\) for any missing power.\n" +
        "- **Step 1:** leading term of the dividend ÷ leading term of the divisor gives the first term of the quotient.\n" +
        "- **Step 2:** multiply the divisor by it and subtract, changing every sign of the line you take away.\n" +
        "- **Step 3:** repeat with what is left, until its degree is less than the degree of the divisor.\n" +
        "- **Check:** \\(g(x) \\times q(x) + r(x)\\) must give back \\(p(x)\\).\n" +
        "- **Finding g(x):** \\(g(x) = \\dfrac{p(x) - r(x)}{q(x)}\\). Subtract the remainder first, then divide; this division must come out exact.\n" +
        "- The 2023 and 2024 papers asked this. The present NCERT book leaves it out, so practise one or two and move on.",
      formula: {
        label: "Division algorithm",
        latex: "p(x) = g(x) \\times q(x) + r(x), \\quad r(x) = 0 \\text{ or } \\deg r(x) < \\deg g(x)",
      },
      authoredExample: {
        prompt: "Divide \\(p(x) = 2x^3 - x^2 + 6x - 8\\) by \\(g(x) = x^2 + 2\\) and find the quotient and remainder.",
        steps: [
          "\\(g(x)\\) has no x term: think of it as \\(x^2 + 0x + 2\\).",
          "\\(2x^3 \\div x^2 = 2x\\). \\(2x(x^2 + 2) = 2x^3 + 4x\\). Subtract: \\(-x^2 + 2x - 8\\).",
          "\\(-x^2 \\div x^2 = -1\\). \\(-1(x^2 + 2) = -x^2 - 2\\). Subtract: \\(2x - 6\\).",
          "\\(2x - 6\\) has degree 1, less than 2, so stop.",
          "Check: \\((x^2 + 2)(2x - 1) + (2x - 6) = 2x^3 - x^2 + 4x - 2 + 2x - 6 = 2x^3 - x^2 + 6x - 8\\).",
        ],
        answer: "\\(q(x) = 2x - 1\\), \\(r(x) = 2x - 6\\)",
      },
      selfCheckExample: {
        prompt: "Divide \\(x^3 - 6x^2 + 11x - 6\\) by \\(x - 1\\).",
        steps: [
          "\\(x^2(x - 1) = x^3 - x^2\\). Subtract: \\(-5x^2 + 11x - 6\\).",
          "\\(-5x(x - 1) = -5x^2 + 5x\\). Subtract: \\(6x - 6\\).",
          "\\(6(x - 1) = 6x - 6\\). Subtract: 0.",
        ],
        answer: "\\(q(x) = x^2 - 5x + 6\\), \\(r(x) = 0\\)",
      },
      practiceSet: [
        { prompt: "On dividing \\(x^3 - x^2 + 5x - 1\\) by \\(g(x)\\), the quotient is \\(x - 1\\) and the remainder is \\(3x + 1\\). Find \\(g(x)\\).", answer: "\\(p(x) - r(x) = x^3 - x^2 + 2x - 2\\); dividing by \\(x - 1\\) gives \\(g(x) = x^2 + 2\\)" },
        { prompt: "Divide \\(x^4 - 1\\) by \\(x^2 + 1\\).", answer: "Write \\(x^4 + 0x^3 + 0x^2 + 0x - 1\\); \\(q(x) = x^2 - 1\\), \\(r(x) = 0\\)" },
      ],
      pyqExampleId: "f28088fe-b721-4b62-95c4-cded4d298df3",
      traps: [
        {
          title: "Not changing every sign",
          body: "When you subtract 2x³ + 4x, each sign flips: −2x³ − 4x. Changing only the first sign is the commonest slip in this question.",
        },
        {
          title: "Leaving out a missing power",
          body: "In x³ + 7 there is no x² or x term. Write x³ + 0x² + 0x + 7 so the columns line up while you subtract.",
        },
        {
          title: "Stopping too early or too late",
          body: "Stop as soon as the degree of what is left is less than the degree of the divisor. Dividing a remainder like 4x − 2 by a quadratic again is wrong.",
        },
      ],
    },
  ],
};
