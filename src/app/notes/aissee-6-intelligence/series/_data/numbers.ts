import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SE_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Series",
  title: "Number Series",
  oneLineDefinition:
    "A number series grows by a rule: the same gap each time, gaps that grow in a pattern, multiplying, or square numbers. Find the rule from the terms you have and use it for the missing one.",
  whyItMatters:
    "Eleven of the twenty-six questions, eight EASY and three MODERATE. Six are about gaps (equal, alternating or growing, one of them counting stars in a picture), three multiply each term (times 3, double plus 1, double plus a growing number) and two are built on square numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6senu-gaps",
      name: "Equal and growing gaps",
      intuition:
        "Write the gap between each pair of neighbours under the series. If the gaps are all the same, keep adding that gap. If the gaps themselves change in a pattern (3, 5, 7, 9 or +2, +4, +2, +4), carry that pattern on one more step.",
      definition:
        "- Find the **gaps**: each term minus the one before it.\n" +
        "- **Equal gaps:** add (or take away) the same number every time.\n" +
        "- **Growing gaps:** the gaps go up by a fixed amount (2, 4, 6, 8).\n" +
        "- **Alternating gaps:** two gaps take turns (+2, +4, +2, +4).\n" +
        "- For a **missing middle term**, check that your answer also leads correctly to the term after it.",
      formula: {
        label: "Next term from the gap",
        latex: "\\text{next term} = \\text{last term} + \\text{next gap}",
        symbols: [
          { symbol: "next gap", meaning: "the gap the pattern of gaps gives next (minus for a falling series)" },
        ],
      },
      authoredExample: {
        prompt: "4, 7, 12, 19, 28, ?",
        steps: [
          "Gaps: \\(7 - 4 = 3\\), \\(12 - 7 = 5\\), \\(19 - 12 = 7\\), \\(28 - 19 = 9\\).",
          "The gaps are odd numbers going up by 2, so the next gap is 11.",
          "\\(28 + 11 = 39\\).",
        ],
        answer: "39",
      },
      selfCheckExample: {
        prompt: "90, 81, 72, 63, ?",
        steps: ["Each term is 9 less than the one before: \\(63 - 9\\)."],
        answer: "54",
      },
      practiceSet: [
        { prompt: "7, 15, 23, 31, ?", answer: "39", method: "Gap +8 each time." },
        { prompt: "3, 4, 6, 9, 13, ?", answer: "18", method: "Gaps 1, 2, 3, 4, so the next gap is 5." },
        { prompt: "50, 45, 41, 38, ?", answer: "36", method: "Gaps −5, −4, −3, so the next is −2." },
        { prompt: "2, 5, 7, 10, 12, ?", answer: "15", method: "Gaps take turns: +3, +2, +3, +2, +3." },
      ],
      pyqExampleId: "911508f2-5572-43b2-b86b-84b24ef236b4",
      traps: [
        {
          title: "Missing a pattern that takes turns",
          body: "In 11, 13, 17, 19, 23, 25 the gaps are +2, +4, +2, +4, +2. The next gap is +4, giving 29, not +2.",
        },
        {
          title: "Not checking the term after a blank",
          body: "When the blank is in the middle, your answer must also lead to the next term. In 5, 10, 20, 35, ?, 80 the answer 55 works because 55 + 25 = 80.",
        },
        {
          title: "Subtracting the wrong way round",
          body: "Always take each term minus the one before it. In a falling series the gaps are minus numbers, so the next term is smaller.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6senu-times",
      name: "Multiplying each term",
      intuition:
        "When the numbers grow very fast, adding is probably not the rule. Try dividing each term by the one before. If you get the same number each time, it is a times series. If each term is a little more than double, try double plus 1.",
      definition:
        "- Divide a term by the one before it: the **same answer** each time means multiply by that number.\n" +
        "- If a term is **just over** a multiple of the one before, try \\(\\times 2 + 1\\), \\(\\times 3 + 1\\) and so on.\n" +
        "- The number added can **grow** too: \\(\\times 2 + 1\\), \\(\\times 2 + 2\\), \\(\\times 2 + 3\\).\n" +
        "- The multiplier can grow: \\(\\times 2\\), \\(\\times 3\\), \\(\\times 4\\).\n" +
        "- A series that halves each time is a times series going down (\\(\\div 2\\)).",
      formula: {
        label: "Times series",
        latex: "\\text{next term} = \\text{last term} \\times k + c",
        symbols: [
          { symbol: "k", meaning: "the number you multiply by" },
          { symbol: "c", meaning: "the number added after multiplying (it may be 0, or grow by 1 each step)" },
        ],
      },
      authoredExample: {
        prompt: "3, 5, 9, 17, 33, ?",
        steps: [
          "The gaps 2, 4, 8, 16 double, so think of multiplying.",
          "\\(3 \\times 2 - 1 = 5\\), \\(5 \\times 2 - 1 = 9\\), \\(9 \\times 2 - 1 = 17\\), \\(17 \\times 2 - 1 = 33\\).",
          "Next: \\(33 \\times 2 - 1 = 65\\).",
        ],
        answer: "65",
      },
      selfCheckExample: {
        prompt: "5, 10, 20, 40, ?",
        steps: ["Each term is double the one before."],
        answer: "80",
      },
      practiceSet: [
        { prompt: "2, 6, 18, 54, ?", answer: "162", method: "Multiply by 3." },
        { prompt: "64, 32, 16, 8, ?", answer: "4", method: "Halve each time." },
        { prompt: "1, 4, 13, 40, ?", answer: "121", method: "Multiply by 3, then add 1." },
        { prompt: "1, 2, 6, 24, ?", answer: "120", method: "Multiply by 2, 3, 4, then 5." },
      ],
      pyqExampleId: "6a055874-dc57-46da-9895-9fb0c0d165fe",
      traps: [
        {
          title: "Adding when the series multiplies",
          body: "In 4, 12, 36, 108 the gaps are 8, 24, 72, which do not repeat. Each gap is 3 times the last, a sign that every term is 3 times the one before.",
        },
        {
          title: "Missing a growing extra number",
          body: "In 3, 7, 16, 35, 74 each term is double the last plus 1, then plus 2, plus 3, plus 4. The next adds 5: 74 × 2 + 5 = 153.",
        },
        {
          title: "Adding before multiplying",
          body: "Double plus 1 on 12 is 12 × 2 + 1 = 25. Adding 1 first and then doubling gives 26, a different rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6senu-squares",
      name: "Square numbers in a series",
      intuition:
        "Square numbers are 1, 4, 9, 16, 25, 36 (a number times itself). Many series are these squares, or each square with 1 added or taken away. A clue: the gaps between squares are the odd numbers 3, 5, 7, 9.",
      definition:
        "- **Squares:** \\(1^2 = 1\\), \\(2^2 = 4\\), \\(3^2 = 9\\), \\(4^2 = 16\\), \\(5^2 = 25\\), \\(6^2 = 36\\), \\(7^2 = 49\\), \\(8^2 = 64\\), \\(9^2 = 81\\), \\(10^2 = 100\\).\n" +
        "- If each term is **one more or one less** than a square, the series is squares plus or minus 1.\n" +
        "- **Odd-number gaps** (3, 5, 7, 9) are a sign of squares.\n" +
        "- **Cubes** (a number times itself three times) are 1, 8, 27, 64, 125.",
      formula: {
        label: "Square numbers",
        latex: "n^2:\\; 1, 4, 9, 16, 25, 36, 49, 64, 81, 100",
        symbols: [{ symbol: "n²", meaning: "n times n" }],
      },
      authoredExample: {
        prompt: "3, 8, 15, 24, 35, ?",
        steps: [
          "Each term is one less than a square: \\(4 - 1\\), \\(9 - 1\\), \\(16 - 1\\), \\(25 - 1\\), \\(36 - 1\\).",
          "The next square is \\(7^2 = 49\\), so the next term is \\(49 - 1 = 48\\).",
        ],
        answer: "48",
      },
      selfCheckExample: {
        prompt: "1, 4, 9, 16, ?",
        steps: ["These are the squares of 1, 2, 3 and 4."],
        answer: "\\(5^2 = 25\\)",
      },
      practiceSet: [
        { prompt: "5, 10, 17, 26, ?", answer: "37", method: "Squares of 2, 3, 4, 5 plus 1; next is 36 + 1." },
        { prompt: "36, 49, 64, ?", answer: "81", method: "Squares of 6, 7, 8, 9." },
        { prompt: "1, 8, 27, 64, ?", answer: "125", method: "Cubes of 1 to 5." },
        { prompt: "0, 3, 8, 15, ?", answer: "24", method: "One less than 1, 4, 9, 16, 25." },
      ],
      pyqExampleId: "39a05acd-f438-45f9-9a17-eb1add08b362",
      traps: [
        {
          title: "Not noticing the squares",
          body: "10, 17, 26, 37, 50 looks like growing gaps, and it is (7, 9, 11, 13), but it is quicker to see each term as a square plus 1.",
        },
        {
          title: "Starting the squares from the wrong number",
          body: "Match the first term to its square. In 3, 8, 15 the 3 is 4 − 1, so the squares start from 2 × 2, not 1 × 1.",
        },
      ],
    },
  ],
};
