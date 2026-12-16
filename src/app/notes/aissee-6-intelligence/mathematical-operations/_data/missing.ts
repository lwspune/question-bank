import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_MO_MISSING_NOTE: SubtopicNote = {
  subtopicName: "Missing Numbers",
  title: "Missing Numbers",
  oneLineDefinition:
    "In a missing-number figure the same rule joins the numbers in every part of the picture; find the rule from a complete part, check it on another, then use it on the part with the question mark.",
  whyItMatters:
    "Eight of the fifteen questions, all MODERATE. Four join two numbers to make a third (a difference, a product halved or divided by 3, twice the difference minus 3), and four use a wheel, crossing lines, a circle cut into slices or a 3 by 3 grid, where numbers that face or match each other share a rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6momi-groups",
      name: "Two numbers make a third",
      intuition:
        "Each little figure has two numbers that make a third by one rule. Take the first figure and try the simple operations: add, subtract, multiply, divide. If none works on its own, try a small change after it, like halving or taking away 3. The rule you keep must work on every complete figure.",
      definition:
        "- Try \\(a + b\\), \\(a - b\\), \\(a \\times b\\) and \\(a \\div b\\) first.\n" +
        "- Then try a **small change** after it: halve, divide by 3, double, add or take away 1, 2 or 3.\n" +
        "- If the numbers are **squares** (16, 25, 36), try their **square roots** (4, 5, 6).\n" +
        "- A rule counts only if it works on **every** complete figure.",
      formula: {
        label: "Rules to try",
        latex: "a + b, \\quad a - b, \\quad a \\times b, \\quad \\frac{a \\times b}{2}, \\quad 2(a - b) - 3",
        symbols: [{ symbol: "a, b", meaning: "the two numbers that make the third" }],
      },
      authoredExample: {
        prompt: "In each figure two numbers give a third: 3 and 5 give 16; 4 and 6 give 25; 2 and 7 give ?",
        steps: [
          "Add? \\(3 + 5 = 8\\), not 16. Multiply? \\(3 \\times 5 = 15\\), one less than 16.",
          "Test multiply then add 1 on the second figure: \\(4 \\times 6 + 1 = 25\\). It works.",
          "So \\(2 \\times 7 + 1 = 15\\).",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "In each figure two numbers give a third: 8 and 3 give 5; 12 and 4 give 8; 15 and 6 give ?",
        steps: ["The third number is the difference: \\(15 - 6\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "4 and 6 give 12; 5 and 8 give 20; 3 and 10 give ?", answer: "15", method: "Multiply, then halve." },
        { prompt: "10 and 2 give 5; 18 and 3 give 6; 28 and 4 give ?", answer: "7", method: "Divide the first by the second." },
        { prompt: "1 and 2 give 5; 2 and 3 give 13; 3 and 4 give ?", answer: "25", method: "Add the squares: \\(9 + 16\\)." },
        { prompt: "9 and 16 give 7; 25 and 36 give 11; 49 and 64 give ?", answer: "15", method: "Add the square roots: \\(7 + 8\\)." },
      ],
      pyqExampleId: "9d67eb36-f2ab-48a1-84d0-5855d12f5d5f",
      traps: [
        {
          title: "Checking the rule on one figure only",
          body: "A rule that fits the first figure may fail on the second. Multiply-and-halve gives 6 from 3 and 4 and 15 from 6 and 5, so it is safe to use on 7 and 2.",
        },
        {
          title: "Stopping at plain add or multiply",
          body: "Often the rule has a second step. From 10 and 15 the bottom number 7 is twice the difference (10) minus 3, not the difference itself.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6momi-shapes",
      name: "Wheels, crossing lines and grids",
      intuition:
        "Here the numbers sit around a picture. The rule usually links numbers that face each other (across the centre), or numbers in the same row or column, or the numbers in one slice. Find which numbers belong together first, then the rule between them.",
      definition:
        "- **Wheel with a centre:** opposite numbers often **add up** to the centre number.\n" +
        "- **Crossing lines:** each number goes with the one at the **other end** of its line (for example its square).\n" +
        "- **Grid:** one row (or column) is often a **multiple** of another, such as 5 times the row above.\n" +
        "- **Circle cut into slices:** the inner number comes from the **two outer numbers** in the same slice (often their difference).",
      table: {
        columns: ["Picture", "Numbers that go together", "Usual rule"],
        rows: [
          { cells: ["Wheel with a centre", "opposite outer numbers", "they add up to the centre"] },
          { cells: ["Crossing lines", "the two ends of one line", "one is the square of the other"] },
          { cells: ["3 by 3 grid", "a row with the row above it", "each number times the same number"] },
          { cells: ["Circle in slices", "the outer pair and the inner number of one slice", "inner = difference of the outer pair"] },
        ],
        caption: "Check the rule on two complete pairs, rows or slices before using it.",
      },
      selfCheckExample: {
        prompt: "A wheel has 8 in the centre. Opposite outer numbers are 2 and 6, 1 and 7, and 3 and ?. Find the missing number.",
        steps: ["Opposite pairs add to the centre: 2 + 6 = 8 and 1 + 7 = 8, so 3 + ? = 8."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Four lines cross at a point. The ends of each line are 3 and 9, 5 and 25, 7 and 49, and 8 and ?. Find the missing number.", answer: "64 (each end is the square of the other)" },
        { prompt: "A grid has rows 4, 9, 2 and 8, 18, 4 and 12, 27, ?. Find the missing number.", answer: "6 (the third row is 3 times the first)" },
        { prompt: "In each slice of a circle the inner number is the difference of the two outer numbers. One slice has outer numbers 30 and 22. What is its inner number?", answer: "8" },
        { prompt: "A wheel has 10 in the centre and opposite outer numbers add up to it. One outer number is 4. What number is opposite it?", answer: "6" },
      ],
      pyqExampleId: "c2f468de-f62a-4e31-a5a3-c16de620598f",
      traps: [
        {
          title: "Pairing neighbours instead of opposites",
          body: "In a wheel, numbers next to each other usually do not follow the rule. Pair each number with the one straight across the centre.",
        },
        {
          title: "Reading a grid only one way",
          body: "If the rows do not show a rule, try the columns, or compare each row with the top row. In a grid with 2, 6, 4 over 10, 30, 20, each number in the second row is 5 times the one above it.",
        },
      ],
    },
  ],
};
