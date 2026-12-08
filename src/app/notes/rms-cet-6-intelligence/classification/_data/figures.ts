import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CL_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Odd One Out: Letters, Numbers and Figures",
  title: "Odd One Out: Letters, Numbers and Figures",
  oneLineDefinition:
    "For letter groups, compare the gaps between letters in the alphabet; for numbers, check even and odd, primes and squares; for figures, check the number of parts, which part is shaded and whether the inside matches the outside.",
  whyItMatters:
    "Seven of the fifteen questions, four EASY and three MODERATE. Two are letter groups, one is a set of numbers and four are figures: shaded quarters, a shape inside a shape, overlapping black shapes and shapes in a grid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6clfi-letters",
      name: "Odd letter groups and numbers",
      intuition:
        "Write the alphabet position over each letter: then a letter group becomes a set of gaps. Three groups will have the same gaps. For numbers, try the simplest properties first: even or odd, prime, square, a multiple of something.",
      definition:
        "- Turn letters into **positions** (A 1, E 5, J 10, O 15, T 20) and write the **gaps**.\n" +
        "- The odd group has **different gaps**, or a skipped letter where the others have none.\n" +
        "- For numbers, test in this order: **even or odd**, **prime**, **square or cube**, **multiple of 3, 5, 7**, **digit sum**.",
      table: {
        columns: ["Groups", "Shared pattern", "Odd one"],
        rows: [
          { cells: ["BCD, FGH, JKL, MOP", "three letters in a row", "MOP"] },
          { cells: ["AC, EG, IK, MP", "skip one letter", "MP"] },
          { cells: ["4, 9, 16, 20", "squares", "20"] },
          { cells: ["11, 13, 17, 21", "primes", "21"] },
        ],
        caption: "Check the pattern on all four before choosing.",
      },
      selfCheckExample: {
        prompt: "Find the odd one: BD, FH, JL, NQ.",
        steps: ["B to D, F to H, J to L each skip one letter; N to Q skips two."],
        answer: "NQ",
      },
      practiceSet: [
        { prompt: "Find the odd one: ABC, DEF, GHJ, KLM.", answer: "GHJ (I is skipped)" },
        { prompt: "Find the odd one: 25, 36, 49, 60.", answer: "60 (not a square)" },
        { prompt: "Find the odd one: 15, 21, 27, 32.", answer: "32 (even; the rest are odd multiples of 3)" },
        { prompt: "Find the odd one: AZ, BY, CX, DV.", answer: "DV (D pairs with W)" },
      ],
      pyqExampleId: "abece782-a793-4307-8dbb-c03451884e35",
      traps: [
        {
          title: "Trusting the look of the letters",
          body: "Groups can look alike and still differ by one skipped letter; write the positions.",
        },
        {
          title: "Stopping at the first difference",
          body: "29 is odd and also prime; check that the property you chose leaves exactly one number out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6clfi-figures",
      name: "Odd figures",
      intuition:
        "Look at the figures one feature at a time: how many parts, which part is shaded, whether the inner shape copies the outer one, whether the figure looks the same turned half round. Three figures will agree on the feature that matters.",
      definition:
        "- Count the **parts** and the **shapes** in each figure.\n" +
        "- Check **which part is shaded** and whether the parts are **equal**.\n" +
        "- Check whether an **inner shape matches** the outer one.\n" +
        "- Check **symmetry**: does it look the same when turned half round or flipped?\n" +
        "- Change one feature at a time until three figures agree and one does not.",
      table: {
        columns: ["Feature", "What to look at"],
        rows: [
          { cells: ["Number", "how many shapes, lines or parts"] },
          { cells: ["Shading", "which part is dark, and how much"] },
          { cells: ["Inside and outside", "is the inner shape a smaller copy?"] },
          { cells: ["Turn", "same after a half turn or a flip?"] },
          { cells: ["Overlap", "do shapes cross and leave a gap?"] },
        ],
        caption: "One feature separates the odd figure; the others are distractions.",
      },
      selfCheckExample: {
        prompt: "Three squares are each cut into 4 equal parts with one part shaded; the fourth square is cut into 3 parts. Which is odd?",
        steps: ["Count the parts."],
        answer: "The square cut into 3 parts",
      },
      practiceSet: [
        { prompt: "A circle in a circle, a triangle in a triangle, a star in a star and a square in a circle. Which is odd?", answer: "The square in a circle" },
        { prompt: "Three figures have 4 dots and one has 5. Which is odd?", answer: "The one with 5 dots" },
        { prompt: "Three arrows point up, right and down; each has 2 heads, but the fourth has 1. Which is odd?", answer: "The arrow with 1 head" },
        { prompt: "Three figures look the same when turned half round and one does not. Which is odd?", answer: "The one that changes" },
      ],
      pyqExampleId: "d1ab912f-df02-41fe-a9cc-d4b2583f9e7d",
      traps: [
        {
          title: "Looking at size or position only",
          body: "Figures often differ in size or where they sit; that is rarely the rule. Count parts and check shading first.",
        },
      ],
    },
  ],
};
