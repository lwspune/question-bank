import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Analogy",
  title: "Number Analogy",
  oneLineDefinition:
    "In a number analogy two numbers are joined by a rule, such as divide by 7 or square and add 2, and the same rule is applied to a third number.",
  whyItMatters:
    "Fourteen questions in the bank, thirteen EASY and one MODERATE, five of them from the 2025 shifts. Every one is settled by trying rules in a fixed order: a plain multiple or divisor first, then a second step, then the squares and cubes. A student who keeps that order rarely needs more than three tries.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrannu-operation",
      name: "One operation: a fixed multiple or divisor",
      intuition:
        "Most CHSL number pairs are joined by one multiplication or division. Divide the bigger number by the smaller in both given pairs. If you get the same answer twice, that is the rule.",
      definition:
        "The order to try rules in:\n" +
        "1. **Ratio**: divide the larger number by the smaller, in both pairs. The same whole number twice (9 and 9) is the rule.\n" +
        "2. **A fraction ratio**: if the quotient is not whole, reduce the pair as a fraction. 36 and 60 share 12, so the pair is 3 to 5.\n" +
        "3. **A second step**: if no ratio repeats, try a multiple plus or minus a small number (next card).\n" +
        "4. **Squares and cubes**: if the second number is near a square or a cube of the first (card three).\n" +
        "- Read which way the question runs. If it gives the second number and asks for the first, undo the rule: divide where the pair multiplies.",
      formula: {
        label: "A fixed ratio",
        latex: "\\frac{b_1}{a_1} = \\frac{b_2}{a_2} = r \\qquad \\Rightarrow \\qquad b = r \\times a",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the first and second number of a pair" },
          { symbol: "r", meaning: "the ratio, the same in both given pairs" },
        ],
      },
      authoredExample: {
        prompt:
          "135 is related to 15, and 252 is related to 28. Following the same logic, to which number is 171 related?",
        steps: [
          "\\(135 \\div 15 = 9\\) and \\(252 \\div 28 = 9\\). The same ratio twice: the second number is the first divided by 9.",
          "\\(171 \\div 9 = 19\\).",
        ],
        answer: "19",
      },
      selfCheckExample: {
        prompt:
          "36 is related to 60, and 51 is related to 85. Following the same logic, to which number is 69 related?",
        steps: [
          "\\(60 \\div 36\\) is not whole. As fractions, \\(\\frac{36}{60} = \\frac{3}{5}\\) and \\(\\frac{51}{85} = \\frac{3}{5}\\): the second number is \\(\\frac{5}{3}\\) of the first.",
          "\\(69 \\times \\frac{5}{3} = 23 \\times 5 = 115\\).",
        ],
        answer: "115",
      },
      practiceSet: [
        {
          prompt: "112 is related to 16, and 196 is related to 28. To which number is 154 related?",
          answer: "22",
          method: "Both pairs divide by 7.",
        },
        { prompt: "18 : 54 :: 23 : ?", answer: "69", method: "Multiply by 3." },
        { prompt: "250 : 125 :: 318 : ?", answer: "159", method: "Halve." },
        {
          prompt: "40 is related to 60, and 64 is related to 96. To which number is 50 related?",
          answer: "75",
          method: "The ratio is 2 to 3.",
        },
      ],
      pyqExampleId: "12b20b0e-603c-4ab0-9cd9-5efe208c951e",
      traps: [
        {
          title: "Taking the rule from one pair",
          body:
            "48 to 96 could be 'double' or 'add 48'. Only the second given pair tells you which. Test every rule on both pairs before using it.",
        },
        {
          title: "Running the rule the wrong way",
          body:
            "When the question names the second number and asks for the first, multiplying again gives a printed wrong option. Undo the rule instead: if the pair multiplies by \\(\\frac{3}{2}\\), divide by \\(\\frac{3}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrannu-twostep",
      name: "Two steps: a multiple plus a fixed number",
      intuition:
        "When no ratio repeats, the rule is often 'multiply, then add or take away a small number', such as three times plus one. Two given pairs are enough to find both numbers without guessing.",
      definition:
        "- For a rule \\(b = k \\times a + c\\), the multiplier is the change in b over the change in a, using the two given pairs.\n" +
        "- Then c is what is left: \\(c = b_1 - k \\times a_1\\).\n" +
        "- Check the rule on the second pair, then apply it.\n" +
        "- **Digit sums**: a row may join 234 to 9 because \\(2 + 3 + 4 = 9\\). That is allowed only when the question prints **no NOTE**. When the NOTE says the numbers must not be broken into digits, never use a digit rule.",
      formula: {
        label: "Finding k and c from two pairs",
        latex: "k = \\frac{b_2 - b_1}{a_2 - a_1} \\qquad c = b_1 - k\\,a_1",
        symbols: [
          { symbol: "\\(a_1, b_1\\)", meaning: "the first given pair" },
          { symbol: "\\(a_2, b_2\\)", meaning: "the second given pair" },
        ],
      },
      authoredExample: {
        prompt:
          "8 is related to 37, and 13 is related to 57. Following the same logic, to which number is 21 related?",
        steps: [
          "No ratio: \\(37 \\div 8\\) and \\(57 \\div 13\\) are not whole.",
          "\\(k = \\frac{57 - 37}{13 - 8} = \\frac{20}{5} = 4\\), and \\(c = 37 - 4 \\times 8 = 5\\). The rule is four times plus 5.",
          "Check: \\(4 \\times 13 + 5 = 57\\). Then \\(4 \\times 21 + 5 = 89\\).",
        ],
        answer: "89",
      },
      selfCheckExample: {
        prompt:
          "6 is related to 23, and 11 is related to 48. Following the same logic, to which number is 9 related?",
        steps: [
          "\\(k = \\frac{48 - 23}{11 - 6} = 5\\) and \\(c = 23 - 30 = -7\\). The rule is five times minus 7.",
          "\\(5 \\times 9 - 7 = 38\\).",
        ],
        answer: "38",
      },
      practiceSet: [
        {
          prompt: "With no NOTE printed, 512 : 8 :: 623 : ?",
          answer: "11",
          method: "The digit sum: \\(6 + 2 + 3 = 11\\).",
        },
        {
          prompt: "10 is related to 32, and 15 is related to 47. To which number is 20 related?",
          answer: "62",
          method: "Three times plus 2.",
        },
        { prompt: "A rule is \\(b = 2a - 3\\). To which number is 25 related?", answer: "47" },
        { prompt: "4 is related to 9, and 7 is related to 15. Find the rule.", answer: "\\(b = 2a + 1\\)" },
      ],
      pyqExampleId: "e9bcc072-3688-4173-8783-a9fc5f87b5b8",
      traps: [
        {
          title: "A straight rule fits any two pairs",
          body:
            "The k-and-c rule can always be made to pass through two pairs, so a fit proves little. If k comes out large next to the numbers, test squares and cubes first: 3 to 11 and 6 to 38 give k = 9, which predicts 29 for 5, but the real rule is the square plus 2, which gives 27.",
        },
        {
          title: "Digit tricks under the NOTE",
          body:
            "Many CHSL number analogies print a NOTE that forbids splitting a number into its digits. Under that NOTE, a digit sum or a digit product is never the rule, even when it fits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslrannu-powers",
      name: "Squares, cubes and their neighbours",
      intuition:
        "If the second number is much bigger than the first, it is usually a square or a cube of the first, or of a number next to it. Knowing these by sight turns a long search into one glance.",
      definition:
        "Rules CHSL has used:\n" +
        "- The **cube** or the **square** of the number itself, or its **square root**.\n" +
        "- The square or cube of the **next or previous number**: \\((n + 1)^2\\), \\((n - 1)^3\\).\n" +
        "- A square or cube **plus or minus a small number**: \\(n^2 + 2\\), \\(n^3 - 1\\).\n" +
        "- Both numbers built from one hidden number: 10 is \\(3^2 + 1\\) and 26 is \\(3^3 - 1\\).\n" +
        "- Speed move: if the second number is just off a value in the table (63, 120, 217), look at the square or cube one step away.",
      table: {
        columns: ["n", "n²", "n³"],
        rows: [
          { cells: ["2", "4", "8"] },
          { cells: ["3", "9", "27"] },
          { cells: ["4", "16", "64"] },
          { cells: ["5", "25", "125"] },
          { cells: ["6", "36", "216"] },
          { cells: ["7", "49", "343"] },
          { cells: ["8", "64", "512"] },
          { cells: ["9", "81", "729"] },
          { cells: ["10", "100", "1000"] },
          { cells: ["11", "121", "1331"] },
          { cells: ["12", "144", "1728"] },
          { cells: ["13", "169", "2197"] },
          { cells: ["14", "196", "2744"] },
          { cells: ["15", "225", "3375"] },
          { cells: ["16", "256", "4096"] },
          { cells: ["17", "289", "4913"] },
          { cells: ["18", "324", "5832"] },
          { cells: ["19", "361", "6859"] },
          { cells: ["20", "400", "8000"] },
          { cells: ["21", "441", "9261"] },
          { cells: ["22", "484", "10648"] },
          { cells: ["23", "529", "12167"] },
          { cells: ["24", "576", "13824"] },
          { cells: ["25", "625", "15625"] },
        ],
        caption: "Squares up to 25 and cubes up to 12 cover every number this chapter asks about.",
      },
      selfCheckExample: {
        prompt:
          "8 is related to 63, and 11 is related to 120. Following the same logic, to which number is 14 related?",
        steps: [
          "63 is one less than 64, which is \\(8^2\\). 120 is one less than 121, which is \\(11^2\\). The rule is the square minus 1.",
          "\\(14^2 - 1 = 196 - 1 = 195\\).",
        ],
        answer: "195",
      },
      practiceSet: [
        { prompt: "8 : 512 :: 11 : ?", answer: "1331", method: "The cube." },
        { prompt: "What is the square root of 441?", answer: "21" },
        {
          prompt: "13 is related to 168, and 9 is related to 80. To which number is 15 related?",
          answer: "224",
          method: "The square minus 1.",
        },
        {
          prompt: "4 is related to 125, and 2 is related to 27. To which number is 6 related?",
          answer: "343",
          method: "The cube of the next number: \\(5^3\\), \\(3^3\\), so \\(7^3\\).",
        },
      ],
      pyqExampleId: "3e2b2c76-2973-4f2a-b885-4ce18d7f844e",
      traps: [
        {
          title: "Missing a near square",
          body:
            "99 is not a square, but it is \\(100 - 1\\); 50 is \\(49 + 1\\). When a number is not in the table, look one or two above and below it before giving up on squares.",
        },
        {
          title: "64 is both a square and a cube",
          body:
            "64 is \\(8^2\\) and \\(4^3\\), and 4096 is \\(64^2\\) and \\(16^3\\). Decide which reading is meant from the second given pair, not the first.",
        },
      ],
    },
  ],
};
