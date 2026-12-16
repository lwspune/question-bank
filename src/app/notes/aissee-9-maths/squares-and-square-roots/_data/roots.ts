import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SQ_ROOTS_NOTE: SubtopicNote = {
  subtopicName: "Square Roots",
  title: "Square Roots",
  oneLineDefinition:
    "The square root of a number is the number that squares to it; roots of fractions and decimals come from the roots of their parts, and roots of whole numbers come from pairing prime factors.",
  whyItMatters:
    "Five of the chapter's 14 questions are here. Three take the root of a decimal or of a sum written as a fraction, and two solve for an unknown inside a root by squaring both sides or by spotting a square.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9sqro-decimals",
      name: "Square roots of fractions and decimals",
      intuition:
        "A fraction's root is the root of its top over the root of its bottom: √(9⁄16) = 3⁄4, because (3⁄4)² = 9⁄16. A decimal is a fraction over 100, 10,000 and so on, so its root has half as many decimal places: √0.09 = 0.3.",
      definition:
        "- **Fraction**: \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\).\n" +
        "- **Mixed number or a sum**: first turn it into one fraction. \\(2\\frac{1}{4} = \\frac{9}{4}\\), so its root is \\(\\frac{3}{2}\\).\n" +
        "- **Decimal**: the number of decimal places must be even; the root has half as many. 0.0049 has 4 places, so its root 0.07 has 2.\n" +
        "- **Check** by squaring the answer: 0.07 × 0.07 = 0.0049.\n" +
        "- The root of a sum is not the sum of the roots.",
      formula: {
        label: "Roots of fractions",
        latex: "\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\qquad \\sqrt{0.0144} = \\sqrt{\\frac{144}{10000}} = \\frac{12}{100} = 0.12",
        symbols: [
          { symbol: "a, b", meaning: "perfect squares, b not zero" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(\\sqrt{0.000144} + \\sqrt{2\\frac{14}{25}}\\).",
        steps: [
          "0.000144 has 6 decimal places and \\(\\sqrt{144} = 12\\), so its root has 3 places: 0.012.",
          "\\(2\\frac{14}{25} = \\frac{64}{25}\\), so its root is \\(\\frac{8}{5} = 1.6\\).",
          "Sum \\(= 0.012 + 1.6 = 1.612\\).",
        ],
        answer: "1.612",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sqrt{1.44}\\).",
        steps: ["\\(1.44 = \\frac{144}{100}\\), and \\(\\sqrt{144} = 12\\)."],
        answer: "1.2",
      },
      practiceSet: [
        { prompt: "Find \\(\\sqrt{0.0049}\\).", answer: "0.07" },
        { prompt: "Find \\(\\sqrt{\\frac{169}{196}}\\).", answer: "\\(\\frac{13}{14}\\)" },
        { prompt: "Find \\(\\sqrt{3\\frac{1}{16}}\\).", answer: "\\(\\sqrt{\\frac{49}{16}} = \\frac{7}{4}\\)" },
        { prompt: "Find \\(\\frac{\\sqrt{0.81} + \\sqrt{0.25}}{\\sqrt{0.81} - \\sqrt{0.25}}\\).", answer: "\\(\\frac{0.9 + 0.5}{0.9 - 0.5} = \\frac{1.4}{0.4} = 3.5\\)" },
      ],
      pyqExampleId: "d869d933-be25-437b-ad12-60555fef24f9",
      traps: [
        {
          title: "Halving the wrong count of decimal places",
          body: "0.0004 has 4 decimal places, so its root has 2: √0.0004 = 0.02, not 0.002. Square your answer to check.",
        },
        {
          title: "Taking the root of each part of a sum",
          body: "√(9 + 16) = √25 = 5, not 3 + 4 = 7. Add first, then take the root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sqro-factors",
      name: "Roots by prime factors, and unknowns inside a root",
      intuition:
        "Write a square as primes and they pair up: 324 = 2 × 2 × 3 × 3 × 3 × 3. Take one prime from each pair and multiply: 2 × 3 × 3 = 18, so √324 = 18. When an unknown sits inside a root, squaring both sides frees it.",
      definition:
        "- **Prime factor method**: split into primes, group them in pairs, take one from each pair.\n" +
        "- A prime left without a partner means the number is **not a perfect square**.\n" +
        "- **Product rule**: \\(\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}\\), so √(4 × 9) = 2 × 3.\n" +
        "- **Unknown inside a root**: if √(k × x) = m, square both sides: k × x = m², so x = m² ÷ k.\n" +
        "- Letter-code questions: turn each letter into its number first, then take the root.",
      formula: {
        label: "Freeing an unknown",
        latex: "\\sqrt{k x} = m \\Rightarrow k x = m^2 \\Rightarrow x = \\frac{m^2}{k}",
        symbols: [
          { symbol: "k, m", meaning: "known numbers, k not zero" },
          { symbol: "x", meaning: "the unknown" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(\\sqrt{12 \\times 27}\\) by prime factors.",
        steps: [
          "\\(12 = 2^2 \\times 3\\) and \\(27 = 3^3\\), so \\(12 \\times 27 = 2^2 \\times 3^4\\).",
          "One from each pair: \\(2 \\times 3 \\times 3 = 18\\).",
          "Check: \\(18^2 = 324 = 12 \\times 27\\).",
        ],
        answer: "18",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sqrt{784}\\) by prime factors.",
        steps: ["\\(784 = 2^4 \\times 7^2\\), so take \\(2 \\times 2 \\times 7\\)."],
        answer: "28",
      },
      practiceSet: [
        { prompt: "Find \\(\\sqrt{8 \\times 18}\\).", answer: "\\(\\sqrt{144} = 12\\)" },
        { prompt: "If \\(\\sqrt{20x} = 10\\), find \\(x\\).", answer: "\\(20x = 100\\), so \\(x = 5\\)" },
        { prompt: "Find \\(\\sqrt{1764}\\) by prime factors.", answer: "\\(1764 = 2^2 \\times 3^2 \\times 7^2\\), so 42" },
        { prompt: "If \\(\\sqrt{6 \\times 24 \\times x} = 36\\), find \\(x\\).", answer: "\\(144x = 1296\\), so \\(x = 9\\)" },
      ],
      pyqExampleId: "d9752e3e-4897-4da9-9db3-e06a25aa7bf3",
      traps: [
        {
          title: "Squaring only one side",
          body: "From √(5x) = 10, squaring gives 5x = 100, so x = 20. Writing 5x = 10 squares nothing and gives x = 2.",
        },
        {
          title: "Calling a number with a lonely prime a square",
          body: "72 = 2 × 2 × 2 × 3 × 3: one 2 has no partner, so 72 is not a perfect square and √72 is not a whole number.",
        },
      ],
    },
  ],
};
