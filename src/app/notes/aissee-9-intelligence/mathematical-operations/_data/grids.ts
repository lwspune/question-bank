import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MA_GRIDS_NOTE: SubtopicNote = {
  subtopicName: "Number Grids and Wheels",
  title: "Number Grids and Wheels",
  oneLineDefinition:
    "In a number grid every row (or column) follows the same rule, and in a wheel the numbers going round follow one pattern; find the rule from the complete rows or the known numbers and use it to fill the gap.",
  whyItMatters:
    "Six of the twenty questions, all MODERATE. Four are grids or tables (a row's third number from its first two, squares and square roots, a square minus its place, letters that skip one), and two are wheels whose numbers go round as products of odd numbers or as one less than a cube.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9magr-rows",
      name: "Rows and columns",
      intuition:
        "A grid always has at least one complete row. Try the simple links on it first: add, multiply, square, take a square root. Once one link works, test it on a second complete row. Only a rule that fits every complete row can fill the gap.",
      definition:
        "- Look for a rule **across each row** first, then **down each column**.\n" +
        "- Try in this order: **sum**, **difference**, **product**, **squares** (\\(a^2 + b^2\\)), **square roots** (\\(\\sqrt{a} \\times \\sqrt{b}\\)).\n" +
        "- In a two-row table, the lower number often comes from the upper one: \\(n^2 + 1\\), \\(n^2 - n\\), or \\(n^2\\) minus its place.\n" +
        "- **Letters** in a grid usually skip a fixed number: A, C, E skip one letter each time.",
      formula: {
        label: "Squares and roots to spot",
        latex: "\\sqrt{25} = 5, \\; \\sqrt{144} = 12, \\; \\sqrt{225} = 15, \\; \\sqrt{289} = 17, \\; \\sqrt{324} = 18",
      },
      authoredExample: {
        prompt: "Rows of a grid: 2, 3, 13; 4, 1, 17; 5, 2, ?. Find the missing number.",
        steps: [
          "Row 1: \\(2 + 3 = 5\\) and \\(2 \\times 3 = 6\\) do not give 13, but \\(2^2 + 3^2 = 4 + 9 = 13\\).",
          "Row 2 checks: \\(4^2 + 1^2 = 16 + 1 = 17\\).",
          "Row 3: \\(5^2 + 2^2 = 25 + 4 = 29\\).",
        ],
        answer: "29",
      },
      selfCheckExample: {
        prompt: "Top row 2, 4, 6, 8; bottom row 5, 17, 37, ?. Find the missing number.",
        steps: ["Each bottom number is the top number squared plus 1: \\(4 + 1\\), \\(16 + 1\\), \\(36 + 1\\), so \\(64 + 1\\)."],
        answer: "65",
      },
      practiceSet: [
        { prompt: "Rows of a grid: 3, 4, 12; 5, 2, 10; 6, 7, ?. Find the missing number.", answer: "42", method: "The third number is the product of the first two." },
        { prompt: "Rows of a grid: 16, 9, 12; 36, 4, 12; 25, 49, ?. Find the missing number.", answer: "35", method: "Multiply the square roots: \\(5 \\times 7\\)." },
        { prompt: "Rows of a grid: B2, D4, F6; H8, J10, ?. Find the missing term.", answer: "L12", method: "The letters skip one; each number is its letter's place." },
        { prompt: "Top row 1, 2, 3, 4; bottom row 0, 2, 6, ?. Find the missing number.", answer: "12", method: "\\(n^2 - n\\): \\(16 - 4\\)." },
      ],
      pyqExampleId: "22e84d59-3d09-4b97-94e5-cd2244122062",
      traps: [
        {
          title: "Trusting a rule from one row",
          body: "2 and 3 give 6 by multiplying, but if the next row is 4, 1, 17, multiplying fails there. Test every complete row before you use a rule.",
        },
        {
          title: "Missing the square roots",
          body: "When a row holds 25 and 144, think of 5 and 12 at once. Their product, 60, may be the third number.",
        },
        {
          title: "Forgetting a change that grows",
          body: "If the bottom numbers are \\(4^2 - 1\\), \\(6^2 - 2\\), \\(8^2 - 3\\), the amount taken away grows by 1 each time. Taking away 1 every time gives the wrong next number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9magr-wheels",
      name: "Numbers going round",
      intuition:
        "A wheel is a series bent into a circle. Find where it starts, usually the smallest number, read the numbers in order (clockwise or anticlockwise), and treat them like a series: each is a square, a cube or a product of two neighbours, a little changed.",
      definition:
        "- Start at the **smallest** number and read round in the direction that makes the numbers grow.\n" +
        "- Check the common patterns: \\(n^2\\), \\(n^3\\), \\(n^2 \\pm 1\\), \\(n^3 \\pm 1\\), \\(n(n + 1)\\), \\(n(n + 2)\\).\n" +
        "- Products of **consecutive odd numbers**: \\(1 \\times 3 = 3\\), \\(3 \\times 5 = 15\\), \\(5 \\times 7 = 35\\).\n" +
        "- Use a number **after** the gap to check your rule.",
      formula: {
        label: "Wheel patterns",
        latex: "n^2 - 1, \\quad n^3 - 1, \\quad n(n + 1), \\quad (2n - 1)(2n + 1)",
      },
      authoredExample: {
        prompt: "Going round a wheel: 2, 6, 12, 20, ?, 42. Find the missing number.",
        steps: [
          "\\(2 = 1 \\times 2\\), \\(6 = 2 \\times 3\\), \\(12 = 3 \\times 4\\), \\(20 = 4 \\times 5\\): each is \\(n(n + 1)\\).",
          "The next is \\(5 \\times 6 = 30\\). Check with the number after the gap: \\(6 \\times 7 = 42\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "Going round a wheel: 2, 9, 28, ?, 126. Find the missing number.",
        steps: ["Each number is a cube plus 1: \\(1 + 1\\), \\(8 + 1\\), \\(27 + 1\\), so \\(64 + 1\\). Check: \\(125 + 1 = 126\\)."],
        answer: "65",
      },
      practiceSet: [
        { prompt: "Going round a wheel: 1, 4, 9, 16, ?. Find the missing number.", answer: "25", method: "The squares." },
        { prompt: "Going round a wheel: 3, 8, 15, 24, ?. Find the missing number.", answer: "35", method: "\\(n^2 - 1\\): \\(36 - 1\\)." },
        { prompt: "Going round a wheel: 8, 24, 48, ?, 120. Find the missing number.", answer: "80", method: "\\(2 \\times 4\\), \\(4 \\times 6\\), \\(6 \\times 8\\), \\(8 \\times 10\\)." },
        { prompt: "Going round a wheel: 1, 8, 27, ?, 125. Find the missing number.", answer: "64", method: "The cubes." },
      ],
      pyqExampleId: "6bd185f1-2aba-4ee2-bfef-af74b52c199b",
      traps: [
        {
          title: "Reading round the wrong way",
          body: "Start at the smallest number and go the way the numbers grow. Read the other way, the pattern seems to break.",
        },
        {
          title: "Taking a product for a square",
          body: "15 and 35 are not squares, but \\(3 \\times 5\\) and \\(5 \\times 7\\). When the numbers sit just below a square, try a product of two neighbours.",
        },
      ],
    },
  ],
};
