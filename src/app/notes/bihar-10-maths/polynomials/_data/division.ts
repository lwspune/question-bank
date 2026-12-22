import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PO_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Division Algorithm for Polynomials",
  title: "Division Algorithm, Quotients and Factors",
  oneLineDefinition:
    "Long division of p(x) by g(x) gives a quotient q(x) and a remainder r(x) such that p(x) = g(x) q(x) + r(x), where r(x) is zero or of lower degree than g(x).",
  whyItMatters:
    "8 questions. Three are Section B written answers on long division: x⁴ − 2x³ − x + 2 by x² − 3x + 2 (2024), x³ + 1 by x + 1 (2025), and the remainder when x² + 2x − 3 is divided by x − 2 (2026). The other five are Section A MCQs: the degree of the quotient (two in 2024, one in 2025) and the link between a zero and a factor (two in 2024). The present NCERT book has dropped the division algorithm, but Bihar asked it in every paper from 2024 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpo-long-division",
      name: "Long division of polynomials",
      intuition:
        "It is the long division you did with numbers. Divide the first terms, multiply back, subtract, and repeat until what is left has a smaller degree than the divisor.",
      definition:
        "- Arrange the **dividend** and the **divisor** in **descending powers** of x. Fill each missing power with a **0 term**: \\(x^3 - 8\\) becomes \\(x^3 + 0x^2 + 0x - 8\\).\n" +
        "- Divide the **first term** of the dividend by the **first term** of the divisor. This gives the first term of the quotient.\n" +
        "- Multiply the whole divisor by it, write the product below and **subtract** (change every sign, then add).\n" +
        "- Repeat with the new line. **Stop** when what is left has a smaller degree than the divisor: that line is the remainder.\n" +
        "- **Check:** divisor × quotient + remainder must give back the dividend. For a divisor \\(x - a\\), the remainder also equals \\(p(a)\\).\n" +
        "- If the remainder is 0, the divisor is a **factor** of the dividend.\n" +
        "- **Still asked:** the present NCERT book leaves this section out, but each Bihar paper of 2024 to 2026 set a written question on it.",
      formula: {
        label: "Division algorithm",
        latex: "p(x) = g(x)\\,q(x) + r(x), \\quad r(x) = 0 \\ \\text{or} \\ \\deg r(x) < \\deg g(x)",
        symbols: [
          { symbol: "\\(p(x)\\)", meaning: "the dividend" },
          { symbol: "\\(g(x)\\)", meaning: "the divisor" },
          { symbol: "\\(q(x)\\)", meaning: "the quotient" },
          { symbol: "\\(r(x)\\)", meaning: "the remainder" },
        ],
      },
      authoredExample: {
        prompt: "Divide \\(2x^3 - 3x^2 + 4x + 5\\) by \\(x - 2\\), and write the quotient and the remainder.",
        steps: [
          "\\(2x^3 \\div x = 2x^2\\). \\(2x^2(x - 2) = 2x^3 - 4x^2\\). Subtract: \\(x^2 + 4x + 5\\).",
          "\\(x^2 \\div x = x\\). \\(x(x - 2) = x^2 - 2x\\). Subtract: \\(6x + 5\\).",
          "\\(6x \\div x = 6\\). \\(6(x - 2) = 6x - 12\\). Subtract: \\(17\\). Its degree 0 is less than 1, so stop.",
          "Check: \\((x - 2)(2x^2 + x + 6) + 17 = 2x^3 - 3x^2 + 4x - 12 + 17 = 2x^3 - 3x^2 + 4x + 5\\).",
        ],
        answer: "Quotient \\(2x^2 + x + 6\\), remainder \\(17\\)",
      },
      selfCheckExample: {
        prompt: "Divide \\(x^3 - 27\\) by \\(x - 3\\).",
        steps: [
          "Write \\(x^3 + 0x^2 + 0x - 27\\).",
          "\\(x^2(x - 3) = x^3 - 3x^2\\). Subtract: \\(3x^2 + 0x - 27\\).",
          "\\(3x(x - 3) = 3x^2 - 9x\\). Subtract: \\(9x - 27\\).",
          "\\(9(x - 3) = 9x - 27\\). Subtract: 0.",
        ],
        answer: "Quotient \\(x^2 + 3x + 9\\), remainder \\(0\\)",
      },
      practiceSet: [
        { prompt: "Divide \\(x^2 + 5x + 9\\) by \\(x + 2\\).", answer: "Quotient \\(x + 3\\), remainder \\(3\\)" },
        { prompt: "Divide \\(x^4 + x^2 + 1\\) by \\(x^2 + x + 1\\).", answer: "Quotient \\(x^2 - x + 1\\), remainder \\(0\\)" },
        { prompt: "Find the remainder when \\(x^3 + 4x^2 - x + 3\\) is divided by \\(x - 1\\).", answer: "\\(7\\)" },
      ],
      pyqExampleId: "bcf02964-b407-4523-810d-424ecc597b85",
      traps: [
        {
          title: "Not changing every sign when subtracting",
          body: "Taking \\(3x^2 - 6x\\) away from \\(3x^2 + x\\) leaves \\(7x\\), not \\(-5x\\). Change both signs, then add.",
        },
        {
          title: "Leaving no place for a missing power",
          body: "Write \\(x^4 - 5x + 2\\) as \\(x^4 + 0x^3 + 0x^2 - 5x + 2\\). Without the 0 terms, unlike powers end up in the same column.",
        },
        {
          title: "Stopping one step early",
          body: "Keep dividing while what is left has a degree equal to or more than the divisor's. With the divisor \\(x^2 + 1\\), a leftover \\(3x^2 - x\\) must be divided once more; a leftover \\(4x - 1\\) is the remainder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-quotient-degree",
      name: "Degree of the quotient and the remainder",
      intuition:
        "The degrees follow a simple rule, so a one-mark MCQ on them needs no division at all.",
      definition:
        "- If \\(p(x)\\) has degree \\(m\\) and \\(g(x)\\) has degree \\(n\\), with \\(m \\ge n\\), the **quotient** has degree \\(m - n\\).\n" +
        "- The **remainder** is 0 or has a degree **less than** \\(n\\). Dividing by a linear divisor leaves a constant remainder.\n" +
        "- Degrees **subtract** in division, just as they **add** in multiplication.\n" +
        "- Read each degree from the **highest power**, wherever it is printed: in \\(5 - x^2\\) the degree is 2.",
      formula: {
        label: "Degrees in a division",
        latex: "\\deg q(x) = \\deg p(x) - \\deg g(x), \\qquad \\deg r(x) < \\deg g(x)",
      },
      authoredExample: {
        prompt: "\\(p(x) = 8x^9 - x^2 + 7\\) is divided by \\(g(x) = x^7 + 2x\\). Find the degree of the quotient, and the greatest degree the remainder can have.",
        steps: [
          "\\(\\deg p(x) = 9\\) and \\(\\deg g(x) = 7\\).",
          "Degree of the quotient \\(= 9 - 7 = 2\\).",
          "The remainder is 0 or has a degree less than 7, so its degree is at most 6.",
        ],
        answer: "Quotient of degree 2; remainder of degree at most 6",
      },
      selfCheckExample: {
        prompt: "A polynomial of degree 7 is divided by \\(1 - 2x^2\\). What is the degree of the quotient?",
        steps: [
          "The divisor \\(1 - 2x^2\\) has degree 2 (its highest power is printed last).",
          "Degree of the quotient \\(= 7 - 2 = 5\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "What is the degree of the quotient when a cubic polynomial is divided by a linear polynomial?", answer: "2" },
        { prompt: "A polynomial is divided by \\(x^2 - 5\\). What can the degree of a non-zero remainder be?", answer: "0 or 1" },
        { prompt: "\\(x^8 - 1\\) is divided by \\(x^2 + x\\). Find the degree of the quotient.", answer: "6" },
      ],
      pyqExampleId: "90daa862-40d3-4fd2-bab3-3bc9714d9fe6",
      traps: [
        {
          title: "Dividing the degrees",
          body: "Degree 6 divided by degree 2 gives a quotient of degree \\(6 - 2 = 4\\), not \\(6 \\div 2 = 3\\).",
        },
        {
          title: "Reading the degree from the first printed term",
          body: "In \\(3 - x^2\\) the degree is 2. A divisor's degree comes from its highest power, not from the term printed first.",
        },
        {
          title: "Adding the degrees",
          body: "Multiplying adds the degrees; dividing subtracts them. Dividing degree 9 by degree 3 gives a quotient of degree 6, never 12.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-zero-factor",
      name: "Zeroes and factors",
      intuition:
        "A zero and a factor are two views of one fact. If k makes the polynomial 0, then x − k divides it exactly, and the other way round.",
      definition:
        "- If \\(p(k) = 0\\), then \\((x - k)\\) is a **factor** of \\(p(x)\\): dividing by it leaves the remainder 0.\n" +
        "- If \\((x - k)\\) is a factor, then \\(k\\) is a zero. For a factor \\((x + k)\\), the zero is \\(-k\\).\n" +
        "- For a factor \\((ax + b)\\), the zero is \\(-\\dfrac{b}{a}\\).\n" +
        "- **An unknown coefficient:** if \\((x + 4)\\) is a factor, put \\(x = -4\\), set the value equal to 0 and solve.\n" +
        "- **One factor of a quadratic known:** divide by it, or split the middle term, to get the other factor.",
      formula: {
        label: "Factor and zero",
        latex: "(x - k) \\text{ is a factor of } p(x) \\;\\Leftrightarrow\\; p(k) = 0",
      },
      authoredExample: {
        prompt: "If \\((x - 2)\\) is a factor of \\(3x^2 + kx - 10\\), find \\(k\\) and the other factor.",
        steps: [
          "\\((x - 2)\\) is a factor, so \\(x = 2\\) is a zero: \\(3(2)^2 + 2k - 10 = 0\\).",
          "\\(12 + 2k - 10 = 0\\), so \\(2k = -2\\) and \\(k = -1\\).",
          "\\(3x^2 - x - 10 = 3x^2 - 6x + 5x - 10 = 3x(x - 2) + 5(x - 2) = (x - 2)(3x + 5)\\).",
        ],
        answer: "\\(k = -1\\); the other factor is \\(3x + 5\\)",
      },
      selfCheckExample: {
        prompt: "One zero of \\(p(x)\\) is \\(\\dfrac{2}{5}\\). Write a factor of \\(p(x)\\) with whole-number coefficients.",
        steps: [
          "The zero \\(\\dfrac{2}{5}\\) gives the factor \\(x - \\dfrac{2}{5}\\).",
          "Multiplying by 5 does not change the zero: \\(5x - 2\\).",
        ],
        answer: "\\(5x - 2\\)",
      },
      practiceSet: [
        { prompt: "If \\((x + 1)\\) is a factor of \\(x^2 + mx + 6\\), find \\(m\\).", answer: "\\(m = 7\\)" },
        { prompt: "If 5 is a zero of \\(q(x)\\), write one factor of \\(q(x)\\).", answer: "\\(x - 5\\)" },
        { prompt: "Is \\((x - 4)\\) a factor of \\(x^2 - 3x - 4\\)? Give a reason.", answer: "Yes: the value at \\(x = 4\\) is \\(16 - 12 - 4 = 0\\)" },
      ],
      pyqExampleId: "a0ab6e4b-6376-4226-a785-942bc6be49bd",
      traps: [
        {
          title: "Putting in the wrong sign",
          body: "For the factor \\((x + 5)\\) put \\(x = -5\\), not \\(x = 5\\).",
        },
        {
          title: "Choosing a reciprocal as a factor",
          body: "Bihar's 2024 MCQ offered reciprocals of linear expressions as options. A factor must be a polynomial that divides exactly, and \\(\\dfrac{1}{x - 6}\\) is not a polynomial.",
        },
        {
          title: "Setting the value equal to the wrong number",
          body: "If \\((x - 1)\\) is a factor of \\(x^2 + bx - 4\\), then \\(1 + b - 4 = 0\\), so \\(b = 3\\). The value at the zero must be 0, nothing else.",
        },
      ],
    },
  ],
};
