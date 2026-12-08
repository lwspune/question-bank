import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MO_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Missing Numbers and Number Puzzles",
  title: "Missing Numbers and Number Puzzles",
  oneLineDefinition:
    "A missing number follows one rule that works for every row or figure; a digit puzzle is solved by looking at the digits of each number, place by place.",
  whyItMatters:
    "Six of the fifteen questions, two EASY and four MODERATE. Three find a missing number in a table, a matrix or three figures, and three are digit puzzles: the highest digit sum, swapping first and last digits, and how many times 2 is written from 100 to 200.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6mopu-missing",
      name: "Finding the rule for a missing number",
      intuition:
        "Every complete row or figure obeys the same rule. Guess a simple rule from one complete row (multiply, add, subtract, square), test it on another complete row, and only then use it on the row with the gap.",
      definition:
        "- Try the simple rules first: **a × b**, **a + b**, **a − b**, **a × b + c**, **squares**.\n" +
        "- A rule is right only if it fits **every complete row or figure**.\n" +
        "- Try rows first; if no rule fits, try **columns**.\n" +
        "- In a figure, note which number is left, right, top and bottom, since the rule uses them in one fixed way.",
      formula: {
        label: "Test before you use",
        latex: "\\text{rule fits row 1 and row 2} \\Rightarrow \\text{apply to the gap}",
        symbols: [
          { symbol: "rule", meaning: "the same operations on the same positions" },
        ],
      },
      authoredExample: {
        prompt: "The rows are (2, 3, 10), (4, 5, 24) and (6, 1, ?). Find the missing number.",
        steps: [
          "Try \\(2 \\times 3 = 6\\), and 10 is 4 more. Then \\(4 \\times 5 = 20\\), and 24 is 4 more.",
          "Rule: first × second + 4. So \\(6 \\times 1 + 4 = 10\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "3 goes to 9, 5 goes to 25. What does 7 go to?",
        steps: ["Squares."],
        answer: "49",
      },
      practiceSet: [
        { prompt: "Rows (4, 6, 24), (3, 7, 21), (5, 8, ?). Find the missing number.", answer: "40" },
        { prompt: "Find the next number: 2, 6, 12, 20, 30, ?", answer: "42 (1×2, 2×3, 3×4, ...)" },
        { prompt: "Rows (10, 4, 6), (15, 7, 8), (20, 9, ?). Find the missing number.", answer: "11 (first − second)" },
        { prompt: "Rows (2, 3, 13), (4, 1, 17), (3, 3, ?). Find the missing number.", answer: "18 (sum of squares)" },
      ],
      pyqExampleId: "a7577da1-2be9-4007-8eac-34ce0b5d9d02",
      traps: [
        {
          title: "Trusting a rule that fits one row",
          body: "Many rules fit a single row. Test the rule on a second complete row before using it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6mopu-digits",
      name: "Digit puzzles",
      intuition:
        "Questions about digits are about places. To count how often a digit is written, count it in the units place and the tens place separately, then add any extra in the hundreds place.",
      definition:
        "- **Digit sum**: add the digits (589 gives 5 + 8 + 9 = 22).\n" +
        "- **Swapping digits**: rewrite every number first, then compare.\n" +
        "- **Counting a digit in a range**: count it in each place separately; a number like 55 counts **twice**.\n" +
        "- Check both **ends** of the range.",
      formula: {
        label: "Counting a digit",
        latex: "\\text{total} = \\text{units place} + \\text{tens place} + \\text{hundreds place}",
        symbols: [
          { symbol: "place", meaning: "how often the digit stands in that place" },
        ],
      },
      authoredExample: {
        prompt: "How many times is the digit 5 written from 1 to 60?",
        steps: [
          "Units place: 5, 15, 25, 35, 45, 55, which is 6.",
          "Tens place: 50 to 59, which is 10.",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "What is the digit sum of 497?",
        steps: ["4 + 9 + 7."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "How many times is 3 written from 1 to 40?", answer: "14" },
        { prompt: "Reverse the digits of 382, 519 and 764. Which original number gives the largest?", answer: "519 (becomes 915)" },
        { prompt: "Which has the larger digit sum, 708 or 596?", answer: "596 (20 against 15)" },
        { prompt: "How many two-digit numbers have a digit sum of 4?", answer: "4 (13, 22, 31, 40)" },
      ],
      pyqExampleId: "112981c3-72c7-4868-8925-a0c2872b04e4",
      traps: [
        {
          title: "Counting 55 once",
          body: "55 has the digit 5 twice: once in the units count and once in the tens count.",
        },
        {
          title: "Comparing before rewriting",
          body: "When digits are swapped, write every new number first; the largest original is not always the largest after the swap.",
        },
      ],
    },
  ],
};
