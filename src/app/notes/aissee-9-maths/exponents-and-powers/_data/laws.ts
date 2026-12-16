import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_EX_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Laws of Exponents",
  title: "Laws of Exponents",
  oneLineDefinition:
    "A power such as 2⁵ means 2 multiplied by itself 5 times, and a few laws (add the powers when multiplying, subtract when dividing, multiply for a power of a power) simplify any product of powers.",
  whyItMatters:
    "Four of the chapter's 12 questions are on this page: one simplifies a chain of powers and roots, two use negative powers (a sum of three negative powers, and the number that turns one negative power into another), and one writes a small decimal in standard form.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9exla-rules",
      name: "The laws of exponents",
      intuition:
        "2³ × 2⁴ is (2 × 2 × 2) × (2 × 2 × 2 × 2): seven 2s multiplied, so 2⁷. Dividing cancels 2s from the top and bottom, so the powers subtract. Every law comes from simply counting how many times the base is multiplied.",
      definition:
        "- **Multiply, same base**: add the powers. aᵐ × aⁿ = aᵐ⁺ⁿ.\n" +
        "- **Divide, same base**: subtract the powers. aᵐ ÷ aⁿ = aᵐ⁻ⁿ.\n" +
        "- **Power of a power**: multiply the powers. (aᵐ)ⁿ = aᵐⁿ.\n" +
        "- **Same power, different bases**: aᵐ × bᵐ = (ab)ᵐ.\n" +
        "- **Any non-zero number to the power 0 is 1**: a⁰ = 1.\n" +
        "- In a chain of × and ÷, work **from left to right**.",
      formula: {
        label: "Laws of exponents",
        latex: "a^m \\times a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn} \\qquad a^m b^m = (ab)^m \\qquad a^0 = 1",
        symbols: [
          { symbol: "a, b", meaning: "the bases (non-zero numbers)" },
          { symbol: "m, n", meaning: "the powers (exponents)" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\((2^3)^2 \\div 2^4 \\times 5^2\\).",
        steps: [
          "Power of a power: \\((2^3)^2 = 2^6\\).",
          "Left to right: \\(2^6 \\div 2^4 = 2^2 = 4\\), then \\(4 \\times 5^2 = 4 \\times 25 = 100\\).",
        ],
        answer: "100",
      },
      selfCheckExample: {
        prompt: "Find m if \\(7^5 \\times 7^m = 7^8\\).",
        steps: ["Same base, so the powers add: \\(5 + m = 8\\)."],
        answer: "m = 3",
      },
      practiceSet: [
        { prompt: "Simplify \\(3^4 \\times 3^2 \\div 3^5\\).", answer: "\\(3^{4 + 2 - 5} = 3\\)" },
        { prompt: "Simplify \\((5^2)^3 \\div 5^4\\).", answer: "\\(5^{6 - 4} = 25\\)" },
        { prompt: "Find the value of \\(2^5 \\times 5^5\\).", answer: "\\(10^5 = 100000\\)" },
        { prompt: "Find the value of \\(9^0 + 4^0\\).", answer: "1 + 1 = 2" },
      ],
      pyqExampleId: "9c6d8ae3-b304-41f6-a3a4-b837e0ee75a0",
      traps: [
        {
          title: "Multiplying the powers when the bases are multiplied",
          body: "2³ × 2⁴ is 2⁷ (add 3 and 4), not 2¹². Multiply the powers only for a power of a power, such as (2³)⁴ = 2¹².",
        },
        {
          title: "Joining different bases",
          body: "2³ × 3² cannot be written as 6⁵. The laws for adding powers need the SAME base; (ab)ᵐ needs the SAME power.",
        },
        {
          title: "Taking a⁰ as 0",
          body: "Any non-zero number to the power 0 is 1, so 9⁰ = 1, not 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9exla-negative",
      name: "Negative powers",
      intuition:
        "Count down the powers of 2: 8, 4, 2, 1, and each step halves. Keep halving and you get 1/2, 1/4, 1/8. So 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8. A negative power does not make a number negative; it turns it into a fraction.",
      definition:
        "- **a⁻ⁿ = 1 ÷ aⁿ**: a negative power is the reciprocal of the positive power.\n" +
        "- A fraction to a negative power **flips**: (a/b)⁻ⁿ = (b/a)ⁿ. So (1/5)⁻² = 5² = 25.\n" +
        "- A **negative base** to an **even** power is positive, to an **odd** power negative: (−2)³ = −8, (−2)⁴ = 16.\n" +
        "- \"By what number should x be multiplied to give y?\" The answer is **y ÷ x**.",
      formula: {
        label: "Negative powers",
        latex: "a^{-n} = \\frac{1}{a^n} \\qquad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{n}",
        symbols: [
          { symbol: "a, b", meaning: "non-zero numbers" },
          { symbol: "n", meaning: "the power" },
        ],
      },
      authoredExample: {
        prompt: "Find the value of \\(\\left(\\frac{1}{3}\\right)^{-2} + \\left(\\frac{1}{2}\\right)^{-3} - 5^0\\).",
        steps: [
          "Flip each fraction: \\(\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9\\) and \\(\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8\\).",
          "\\(5^0 = 1\\).",
          "So the value is \\(9 + 8 - 1 = 16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "Write \\(2^{-4}\\) as a fraction.",
        steps: ["\\(2^{-4} = \\frac{1}{2^4}\\)."],
        answer: "1/16",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\left(\\frac{3}{4}\\right)^{-2}\\).", answer: "\\(\\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9}\\)" },
        { prompt: "By what number should \\(3^{-2}\\) be multiplied to give \\(3^{-5}\\)?", answer: "\\(3^{-5} \\div 3^{-2} = 3^{-3} = \\frac{1}{27}\\)" },
        { prompt: "Find the value of \\((-2)^{-3}\\).", answer: "\\(\\frac{1}{(-2)^3} = -\\frac{1}{8}\\)" },
        { prompt: "Simplify \\(5^{-2} \\times 5^4\\).", answer: "\\(5^2 = 25\\)" },
      ],
      pyqExampleId: "5153c0cf-f9c8-4e80-82e6-82a40e48fcf0",
      traps: [
        {
          title: "Reading a negative power as a negative number",
          body: "2⁻³ is 1/8, a small positive number. It is not −8 and not −6.",
        },
        {
          title: "Losing the sign of a negative base",
          body: "An odd power keeps a minus sign: (−3)⁻³ = −1/27. An even power removes it: (−3)⁻² = 1/9.",
        },
        {
          title: "Dividing the wrong way round",
          body: "The number that turns x into y is y ÷ x, not x ÷ y. Check by multiplying x by your answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9exla-standard",
      name: "Standard form",
      intuition:
        "Very large and very small numbers are hard to read with all their zeros. Standard form writes them as a number between 1 and 10 times a power of 10. The power of 10 tells you how many places the decimal point moved.",
      definition:
        "- **Standard form**: k × 10ⁿ, where **1 ≤ k < 10**.\n" +
        "- For a **large** number, the point moves left, and n is **positive**: 3450000 = 3.45 × 10⁶.\n" +
        "- For a **small** decimal, the point moves right, and n is **negative**: 0.00072 = 7.2 × 10⁻⁴.\n" +
        "- n is the number of places the decimal point moved.",
      formula: {
        label: "Standard form",
        latex: "k \\times 10^{n}, \\qquad 1 \\le k < 10",
        symbols: [
          { symbol: "k", meaning: "a number from 1 up to (not including) 10" },
          { symbol: "n", meaning: "a whole number: positive for large numbers, negative for small ones" },
        ],
      },
      authoredExample: {
        prompt: "Write 0.00072 and 3450000 in standard form.",
        steps: [
          "0.00072: move the point 4 places right to get 7.2, so it is \\(7.2 \\times 10^{-4}\\).",
          "3450000: move the point 6 places left to get 3.45, so it is \\(3.45 \\times 10^{6}\\).",
        ],
        answer: "\\(7.2 \\times 10^{-4}\\) and \\(3.45 \\times 10^{6}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(5.6 \\times 10^{-3}\\) as an ordinary decimal.",
        steps: ["Move the point 3 places to the left."],
        answer: "0.0056",
      },
      practiceSet: [
        { prompt: "Write 0.0009 in standard form.", answer: "\\(9 \\times 10^{-4}\\)" },
        { prompt: "Write 72000000 in standard form.", answer: "\\(7.2 \\times 10^{7}\\)" },
        { prompt: "Write \\(3.05 \\times 10^{4}\\) as an ordinary number.", answer: "30500" },
        { prompt: "Which of these is in standard form: \\(45 \\times 10^{-3}\\) or \\(4.5 \\times 10^{-2}\\)?", answer: "\\(4.5 \\times 10^{-2}\\), since 45 is not between 1 and 10" },
      ],
      pyqExampleId: "90bd4a09-b981-4ec1-b728-d05f62064b21",
      traps: [
        {
          title: "Leaving more than one digit before the point",
          body: "72 × 10⁻⁶ has the right value but is not standard form. The front number must be at least 1 and less than 10: 7.2 × 10⁻⁵.",
        },
        {
          title: "Getting the sign of the power wrong",
          body: "A number smaller than 1 always has a negative power of 10 in standard form. A positive power gives a big number.",
        },
        {
          title: "Miscounting the places",
          body: "Count the places the point moves to sit just after the first non-zero digit. For 0.0009 that is 4 places, so 10⁻⁴.",
        },
      ],
    },
  ],
};
