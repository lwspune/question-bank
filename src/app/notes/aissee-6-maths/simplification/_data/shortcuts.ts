import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SI_SHORTCUTS_NOTE: SubtopicNote = {
  subtopicName: "Shortcuts and Square Roots",
  title: "Shortcuts and Square Roots",
  oneLineDefinition:
    "Splitting a number, taking out a common factor and using a² − b² = (a − b)(a + b) turn long multiplications into easy ones, and square roots are best worked out before anything else.",
  whyItMatters:
    "Four of the 11 questions are on this page, all EASY. One splits 127 × 15 into two easier products, one uses a² − b² on 106 × 106 − 94 × 94, and two simplify square roots (a product of three root fractions, and the root of 1089 ÷ 121).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6sish-split",
      name: "Splitting, common factors and a² − b²",
      intuition:
        "57 × 24 + 57 × 76 looks like two long multiplications, but both have 57 in them: it is 57 lots of 24 and 57 lots of 76, so 57 lots of 100, which is 5700. Spotting the shared number saves all the work.",
      definition:
        "- **Splitting**: \\(a \\times (b + c) = a \\times b + a \\times c\\). So \\(108 \\times 25 = 100 \\times 25 + 8 \\times 25\\).\n" +
        "- **Common factor**: \\(a \\times b + a \\times c = a \\times (b + c)\\) and \\(a \\times b - a \\times c = a \\times (b - c)\\). Look for two numbers that add up to 100 or 1000.\n" +
        "- **Difference of squares**: \\(a \\times a - b \\times b = (a - b)(a + b)\\).\n" +
        "- Split a number by its place values: 108 = 100 + 8.",
      formula: {
        label: "Two shortcuts",
        latex: "a(b + c) = ab + ac \\qquad a^2 - b^2 = (a - b)(a + b)",
        symbols: [
          { symbol: "a, b, c", meaning: "any numbers" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(57 \\times 24 + 57 \\times 76\\).",
        steps: [
          "Both products have 57: \\(57 \\times (24 + 76)\\).",
          "\\(24 + 76 = 100\\), so the answer is \\(57 \\times 100 = 5700\\).",
        ],
        answer: "5700",
      },
      selfCheckExample: {
        prompt: "Find \\(55 \\times 55 - 45 \\times 45\\).",
        steps: ["\\((55 - 45)(55 + 45) = 10 \\times 100\\)."],
        answer: "1000",
      },
      practiceSet: [
        { prompt: "Find \\(46 \\times 15 + 46 \\times 85\\).", answer: "46 × 100 = 4600" },
        { prompt: "Fill in the blank: \\(108 \\times 25 = (100 \\times 25) + (\\_\\_ \\times 25)\\).", answer: "8" },
        { prompt: "Find \\(72 \\times 72 - 28 \\times 28\\).", answer: "44 × 100 = 4400" },
        { prompt: "Find \\(85 \\times 47 - 85 \\times 37\\).", answer: "85 × 10 = 850" },
      ],
      pyqExampleId: "fce666b4-da4c-4773-be8b-665bd193eb65",
      traps: [
        {
          title: "Squaring the difference",
          body: "55 × 55 − 45 × 45 is (55 − 45) × (55 + 45) = 1000, not (55 − 45) × (55 − 45) = 100.",
        },
        {
          title: "Splitting into parts that do not add back",
          body: "108 is 100 + 8, not 100 + 80. The two parts must add up to the number you split.",
        },
        {
          title: "Taking out a factor that is not in both",
          body: "In 93 × 63 − 93 × 37 the shared factor is 93, giving 93 × 26 = 2418. A number that appears in only one product cannot be taken out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6sish-roots",
      name: "Square roots in a sum",
      intuition:
        "The square root asks the question backwards: which number, multiplied by itself, makes this? 14 × 14 = 196, so the square root of 196 is 14. Knowing the squares up to 20 by heart makes these questions quick.",
      definition:
        "- The **square root** of a number (written √) is the number that, multiplied by itself, gives it: √196 = 14 because 14 × 14 = 196.\n" +
        "- **Work out every square root first**, then multiply, divide and cancel.\n" +
        "- The root of a division: √(a ÷ b) = √a ÷ √b. You can also divide first and then take the root: √(1600 ÷ 100) = √16 = 4.\n" +
        "- A square number ends in 0, 1, 4, 5, 6 or 9, never in 2, 3, 7 or 8.",
      table: {
        columns: ["Number", "Its square"],
        rows: [
          { cells: ["11", "121"] },
          { cells: ["12", "144"] },
          { cells: ["13", "169"] },
          { cells: ["14", "196"] },
          { cells: ["15", "225"] },
          { cells: ["16", "256"] },
          { cells: ["17", "289"] },
          { cells: ["18", "324"] },
          { cells: ["19", "361"] },
          { cells: ["20", "400"] },
          { cells: ["25", "625"] },
          { cells: ["30", "900"] },
        ],
        caption: "Read the table both ways: the square of 17 is 289, and the square root of 289 is 17.",
      },
      selfCheckExample: {
        prompt: "Find √324.",
        steps: ["Which number times itself gives 324? 18 × 18 = 324."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "Find √(1600 ÷ 100).", answer: "√16 = 4" },
        { prompt: "Find √169 × √4.", answer: "13 × 2 = 26" },
        { prompt: "Find (√400 ÷ 4) × (√81 ÷ 3).", answer: "5 × 3 = 15" },
        { prompt: "Find √(2025 ÷ 81).", answer: "2025 ÷ 81 = 25, and √25 = 5" },
      ],
      pyqExampleId: "c6369090-c8f9-4476-867d-ae95e20d0e9e",
      traps: [
        {
          title: "Halving instead of taking the root",
          body: "The square root of 196 is 14, not 98. A square root is a number times ITSELF, not a number times 2.",
        },
        {
          title: "Cancelling before taking the roots",
          body: "In (√625 ÷ 5), first find √625 = 25, then divide: 25 ÷ 5 = 5. Cancelling 625 with 5 under and outside the root mixes two different things.",
        },
      ],
    },
  ],
};
