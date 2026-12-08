import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SQ_SQUARES_NOTE: SubtopicNote = {
  subtopicName: "Squares and Square Roots",
  title: "Squares and Square Roots",
  oneLineDefinition:
    "A square is a number times itself; its last digit depends only on the last digit of the number, which tells you at a glance whether a number can be a perfect square and what its root may end in.",
  whyItMatters:
    "All nine questions of the chapter are on this page: six test the last digit of a square or the number of digits in a root, and three find a square root, the nearest perfect square, or a Pythagorean triplet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9sqsq-digits",
      name: "Last digits of squares and digits of roots",
      intuition:
        "Multiply 37 by itself and only the 7 × 7 = 49 decides the last digit: 1369 ends in 9. So the last digit of any square comes from a short table, and some last digits never appear at all.",
      definition:
        "- A perfect square **never ends in 2, 3, 7 or 8**, and never in an odd number of zeros.\n" +
        "- The last digit of a square depends only on the last digit of the number (table below).\n" +
        "- Going back: a square ending in 1 has a root ending in 1 or 9; ending in 4, root 2 or 8; ending in 9, root 3 or 7; ending in 6, root 4 or 6; ending in 5, root 5.\n" +
        "- A perfect square with **n digits** has a root with **n ÷ 2 digits** if n is even, **(n + 1) ÷ 2** if n is odd.",
      table: {
        columns: ["Number ends in", "Its square ends in"],
        rows: [
          { cells: ["0", "0"] },
          { cells: ["1 or 9", "1"] },
          { cells: ["2 or 8", "4"] },
          { cells: ["3 or 7", "9"] },
          { cells: ["4 or 6", "6"] },
          { cells: ["5", "5"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the last digit of the square of 2347?",
        steps: ["It ends in 7, and \\(7^2 = 49\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Which of 625, 437, 784, 961 is not a perfect square?", answer: "437 (no square ends in 7)" },
        { prompt: "What can the last digit of the square root of 1521 be?", answer: "1 or 9 (it is 39)" },
        { prompt: "How many digits has the square root of 15625?", answer: "(5 + 1) ÷ 2 = 3 (it is 125)" },
        { prompt: "What is the last digit of 58²?", answer: "4" },
      ],
      pyqExampleId: "efeab94a-7ee9-4938-a4b3-9beb5d82105c",
      traps: [
        {
          title: "Trusting a possible last digit",
          body: "Ending in 1, 4, 5, 6, 9 or 0 makes a number POSSIBLY a square, not surely one. 41 ends in 1 but lies between 36 and 49.",
        },
        {
          title: "One answer for the root's last digit",
          body: "A square ending in 4 can come from a root ending in 2 or in 8 (12² = 144, 18² = 324). Both are possible until you work it out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9sqsq-roots",
      name: "Square roots, the nearest square and Pythagorean triplets",
      intuition:
        "To see how far a number is from a perfect square, trap it between two squares you know: 200 sits between 14² = 196 and 15² = 225. Take away 4 and it is a square; add 25 and it is the next one. Triplets like 3, 4, 5 are whole-number right triangles, and there is a rule that makes as many as you like.",
      definition:
        "- **√(a × a) = a**, so √(4.7 × 4.7) = 4.7.\n" +
        "- **Least number to subtract** to make a perfect square: the number minus the largest square below it.\n" +
        "- **Least number to add**: the next square above it minus the number.\n" +
        "- **Pythagorean triplet** a, b, c: a² + b² = c². For any m > 1, **2m, m² − 1, m² + 1** is a triplet.\n" +
        "- To find a missing side, **c² − b² = (c − b)(c + b)** saves big squaring.",
      formula: {
        label: "Triplet from m",
        latex: "(2m)^2 + (m^2 - 1)^2 = (m^2 + 1)^2",
        symbols: [
          { symbol: "m", meaning: "any whole number greater than 1" },
        ],
      },
      authoredExample: {
        prompt: "Find a Pythagorean triplet whose smallest member is 10.",
        steps: [
          "Take \\(2m = 10\\), so \\(m = 5\\).",
          "\\(m^2 - 1 = 24\\) and \\(m^2 + 1 = 26\\). Check: \\(100 + 576 = 676 = 26^2\\).",
        ],
        answer: "10, 24, 26",
      },
      selfCheckExample: {
        prompt: "What least number must be added to 520 to make a perfect square?",
        steps: ["\\(22^2 = 484\\), \\(23^2 = 529\\); \\(529 - 520\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "What least number must be subtracted from 1000 to get a perfect square?", answer: "1000 − 961 = 39" },
        { prompt: "Find x if (x, 24, 25) is a Pythagorean triplet.", answer: "x² = 1 × 49, x = 7" },
        { prompt: "Find √(0.9 × 0.9).", answer: "0.9" },
        { prompt: "Find a Pythagorean triplet with smallest member 12.", answer: "m = 6: 12, 35, 37" },
      ],
      pyqExampleId: "0580b959-6661-4094-b20b-a7669f4c007a",
      traps: [
        {
          title: "Going to the square above when asked to subtract",
          body: "Subtracting makes the number smaller, so use the square BELOW it. For 300 that is 289, so subtract 11; 324 would mean adding 24.",
        },
        {
          title: "Squaring when the root is asked",
          body: "√(2.5 × 2.5) is 2.5 itself, not 6.25. A square root undoes the squaring.",
        },
      ],
    },
  ],
};
