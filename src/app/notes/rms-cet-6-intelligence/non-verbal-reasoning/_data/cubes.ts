import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NV_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cubes, Counting and Folding",
  title: "Cubes, Counting and Folding",
  oneLineDefinition:
    "Two faces that touch can never be opposite on a cube; triangles made by lines from one point to a base can be counted as pairs of lines; a folded part of a transparent sheet lands as a mirror image across the fold.",
  whyItMatters:
    "Five of the fifteen questions, all MODERATE. Two are about cubes (opposite numbers from two views, the box made from a sheet), one counts the triangles in a figure, and two fold a transparent sheet with a design along a dotted line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6nvcu-dice",
      name: "Opposite faces of a cube",
      intuition:
        "Every face of a cube touches four others and faces one. So if you can list four faces that touch a number, the sixth number is the one opposite it.",
      definition:
        "- A face **touches 4** faces and is **opposite 1**.\n" +
        "- From two views, list every face seen **next to** a number; the face **not on the list** is opposite.\n" +
        "- In a **net** (the flat sheet), two faces with **one face between them in a row** are opposite.\n" +
        "- On a normal die opposite faces **add to 7**, but use this only if the question says it is a normal die.",
      formula: {
        label: "Opposite face",
        latex: "\\text{opposite} = \\text{the one face never seen next to it}",
        symbols: [
          { symbol: "next to", meaning: "sharing an edge in some view" },
        ],
      },
      authoredExample: {
        prompt: "A net has the faces 1, 2, 3, 4 in a row, with 5 above 2 and 6 below 2. Which face is opposite 1?",
        steps: [
          "In the row, 1 and 3 have one face (2) between them, so they are opposite; so are 2 and 4.",
          "5 and 6 are opposite each other.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "In two views of a cube, 6 is seen next to 1, 2, 3 and 5. Which number is opposite 6?",
        steps: ["Only 4 is never next to 6."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "A cube shows 3 next to 1, 2, 5 and 6. What is opposite 3?", answer: "4" },
        { prompt: "In a net with four faces in a row, which faces are opposite?", answer: "The 1st and 3rd, and the 2nd and 4th" },
        { prompt: "On a normal die, what is opposite 2?", answer: "5" },
        { prompt: "On a normal die, 4 is on top. What is at the bottom?", answer: "3" },
      ],
      pyqExampleId: "c59f36e6-d1b8-4502-9b68-351fe0bc062d",
      traps: [
        {
          title: "Calling two touching faces opposite",
          body: "If two numbers appear side by side in any view, they cannot be opposite.",
        },
        {
          title: "Using the add-to-7 rule on any cube",
          body: "A numbered cube in a puzzle is not always a normal die; work from the views.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nvcu-count",
      name: "Counting triangles",
      intuition:
        "If several lines run from one top point down to a base, any two of them together with the base make a triangle. So the count is just the number of ways to pick two of the lines.",
      definition:
        "- Lines from **one point** to a base, meeting it at **n points**: \\(\\frac{n \\times (n - 1)}{2}\\) triangles.\n" +
        "- That is the same as \\(1 + 2 + \\cdots + (n - 1)\\).\n" +
        "- In other figures, count **small** triangles first, then those made of **two, three or more** parts.\n" +
        "- A square with both diagonals has **8** triangles: 4 small and 4 made of two halves.",
      formula: {
        label: "Fan of lines",
        latex: "\\text{triangles} = \\frac{n(n - 1)}{2}",
        symbols: [
          { symbol: "n", meaning: "the points where the lines meet the base" },
        ],
      },
      authoredExample: {
        prompt: "Four lines are drawn from the top of a figure to its base, meeting the base at 4 points. How many triangles are there?",
        steps: [
          "Any two of the 4 lines and the base make a triangle.",
          "\\(\\frac{4 \\times 3}{2} = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "A triangle has one line from its top to its base. How many triangles are there?",
        steps: ["The base is met at 3 points."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Six lines from one top point meet the base at 6 points. How many triangles?", answer: "15" },
        { prompt: "How many triangles are in a square with both diagonals drawn?", answer: "8" },
        { prompt: "A rectangle is split by one upright line. How many rectangles are there?", answer: "3" },
        { prompt: "A triangle has 2 lines from its top to its base. How many triangles?", answer: "6" },
      ],
      pyqExampleId: "68b78ae6-8a66-4f30-97fd-765d10df06bc",
      traps: [
        {
          title: "Counting only the small triangles",
          body: "Neighbouring small triangles join into bigger ones; the whole figure is a triangle too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nvcu-fold",
      name: "Folding a transparent sheet",
      intuition:
        "When a transparent sheet is folded, the folded half turns over like a page. Whatever was on it lands as a mirror image across the fold line, and you see both halves through the sheet.",
      definition:
        "- Find the **fold line** and which half moves (the arrow shows it).\n" +
        "- Each mark on the moving half lands the **same distance from the fold**, on the other side.\n" +
        "- The moving half is **flipped**, not slid: its left-right or top-bottom order reverses.\n" +
        "- A mark **on the fold line** stays where it is.\n" +
        "- The result shows both halves together, since the sheet is transparent.",
      formula: {
        label: "Where a mark lands",
        latex: "\\text{distance from fold before} = \\text{distance after}",
        symbols: [
          { symbol: "fold", meaning: "the dotted line the sheet turns over" },
        ],
      },
      authoredExample: {
        prompt: "A sheet has a dot near its bottom-left corner. It is folded along the middle line, bottom half up. Where is the dot now?",
        steps: [
          "The bottom half turns over onto the top half.",
          "The dot keeps its distance from the fold and its left side.",
        ],
        answer: "Near the top-left corner",
      },
      selfCheckExample: {
        prompt: "A sheet is folded along its upright middle line, right half over the left. A mark near the top-right goes where?",
        steps: ["It flips across the fold."],
        answer: "Near the top-left",
      },
      practiceSet: [
        { prompt: "A line runs from the bottom-left to the top-right corner. The sheet is folded bottom half up. What shape do you see?", answer: "A V with its point at the middle of the fold" },
        { prompt: "A mark lies on the fold line itself. Where is it after folding?", answer: "In the same place" },
        { prompt: "A sheet is folded in half and in half again, then one hole is punched away from the folds. How many holes when opened?", answer: "4" },
        { prompt: "A square is folded along a diagonal. Where does a corner not on that diagonal go?", answer: "Onto the opposite corner across the diagonal" },
      ],
      traps: [
        {
          title: "Sliding the half instead of flipping it",
          body: "A slanting line on the folded half slants the other way after the fold.",
        },
      ],
    },
  ],
};
