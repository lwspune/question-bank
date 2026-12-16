import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NV_GRIDS_NOTE: SubtopicNote = {
  subtopicName: "Grids, Dice and Fractions",
  title: "Grids, Dice and Fractions",
  oneLineDefinition:
    "A figure grid follows one rule along every row, two views of a die tell you which faces sit opposite each other, and a fraction can be shown as part of a circle.",
  whyItMatters:
    "Four of the fifteen questions, one EASY and three MODERATE, and each needs its picture. Two complete a 3 by 3 grid of shaded shapes, one finds the face opposite another from two views of a die, and one picks the part of a circle that shows 35 out of 70.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nvgr-grid",
      name: "Completing a figure grid",
      intuition:
        "In a 3 by 3 grid each row is a little story told in three pictures, and every row tells the same story with a different shape. Read a complete row, say the rule in words, then use it to draw the missing picture in the last row.",
      definition:
        "- Read a **full row** and find what happens from the 1st picture to the 2nd to the 3rd.\n" +
        "- Check the **same rule** on the other full row.\n" +
        "- Common rules: the 3rd picture **adds together** the shaded parts of the first two; the 2nd shades the **opposite parts** of the 1st; the 3rd is **left plain**.\n" +
        "- The missing picture keeps its row's **shape** (a square row gets a square).",
      table: {
        columns: ["Rule along a row", "What it looks like"],
        rows: [
          { cells: ["Add the shading", "the 3rd picture is shaded wherever the 1st or the 2nd is"] },
          { cells: ["Opposite parts", "the 2nd picture shades the parts the 1st left white"] },
          { cells: ["Plain at the end", "the 3rd picture has the lines but no shading"] },
          { cells: ["Turn", "the shaded part moves by a quarter turn each step"] },
        ],
        caption: "Find the rule on two complete rows before you choose.",
      },
      selfCheckExample: {
        prompt: "In a row, the 1st square has its top half shaded and the 2nd square has its bottom half shaded. The rule is that the 3rd adds the shading of the first two. What does the 3rd square look like?",
        steps: ["Top half plus bottom half is the whole square."],
        answer: "A fully shaded square",
      },
      practiceSet: [
        { prompt: "In a row, the 1st circle has its left half shaded. The rule is that the 2nd shades the opposite parts. What does the 2nd circle look like?", answer: "A circle with its right half shaded" },
        { prompt: "In a row, the 1st square has its top left quarter shaded and the 2nd has its bottom right quarter shaded. The 3rd adds the shading. Which quarters are shaded in the 3rd?", answer: "Top left and bottom right" },
        { prompt: "In each row of a grid the 3rd picture is left plain. The last row is made of diamonds. What is the missing 3rd picture?", answer: "A plain diamond with no shading" },
        { prompt: "In a row, a shaded quarter moves a quarter turn clockwise each step. It starts at the top left. Where is it in the 3rd picture?", answer: "Bottom right" },
      ],
      pyqExampleId: "bb2a549b-3543-4710-a9a1-8cbba1659e6e",
      traps: [
        {
          title: "Using the rule from one row only",
          body: "A rule that fits the top row but not the middle row is not the grid's rule. Test it on both complete rows.",
        },
        {
          title: "Getting the shape wrong",
          body: "The missing picture belongs to its row. A row of squares needs a square, even if a circle in the options has the right shading.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nvgr-dice",
      name: "Opposite faces of a die",
      intuition:
        "A die has six faces. Each face touches four others and is opposite one. When two pictures of the same die show the same number on top, the four side faces go round that top face like a ring, and the faces two steps apart on the ring are opposite each other.",
      definition:
        "- Faces seen **together** in one picture are **never opposite**.\n" +
        "- If both pictures show the **same top face**, the other four numbers are the **side faces**; the sixth number is at the bottom.\n" +
        "- Put the side faces in a **ring** in the order the pictures show them; faces **two steps apart** are opposite.\n" +
        "- Do **not** assume opposite faces add to 7 unless the question says it is a standard die.",
      formula: {
        label: "Opposite face",
        latex: "\\text{opposite face} = \\text{the face two steps round the ring}",
        symbols: [{ symbol: "ring", meaning: "the four side faces in order round the top face" }],
      },
      authoredExample: {
        prompt: "Two pictures of the same die both show 1 on top. The first shows 2 and 3 on the sides, the second shows 4 and 5, each read from left to right. Which number is opposite 2?",
        steps: [
          "1 is on top in both, so 2, 3, 4 and 5 are the four side faces, and 6 is at the bottom.",
          "Going round: 2 then 3, and 4 then 5, so the ring is 2, 3, 4, 5.",
          "Two steps from 2 is 4, so 4 is opposite 2 (and 3 is opposite 5).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "In one picture of a die, the faces 1, 2 and 3 are seen together. Can 1 be opposite 2?",
        steps: ["Faces seen together share an edge, so they cannot be opposite."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "The four side faces of a die, in order round it, are 2, 5, 3, 6. Which number is opposite 5?", answer: "6" },
        { prompt: "The four side faces of a die, in order round it, are 1, 2, 3, 4. Which number is opposite 1?", answer: "3" },
        { prompt: "A die shows 4, 5 and 6 together in one picture. Which of 5, 6 or 1 can be opposite 4?", answer: "1" },
        { prompt: "On a die, 1 is opposite 4 and 2 is opposite 6. Which number is opposite 3?", answer: "5", method: "The only pair left is 3 and 5." },
      ],
      pyqExampleId: "d66b5535-adf2-4968-aa57-7885a689ceb9",
      traps: [
        {
          title: "Assuming opposite faces add to 7",
          body: "That is true only for a standard die. A die in a puzzle may have 1 opposite 5, so work it out from the pictures.",
        },
        {
          title: "Choosing a face that was seen next to it",
          body: "Two numbers shown in the same picture touch each other, so neither can be the other's opposite. Rule those out first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nvgr-fraction",
      name: "A fraction as part of a circle",
      intuition:
        "Turn the numbers into a simple fraction first: 20 out of 40 is a half, 10 out of 40 is a quarter. Then pick the circle with exactly that part shaded. A half is a semicircle, a quarter is one corner slice, three quarters is a circle with one slice missing.",
      definition:
        "- **Fraction = part ÷ whole**, then simplify (cut both by the same number).\n" +
        "- **Half** of a circle is a semicircle (180°); a **quarter** is a slice with a square corner (90°); **three quarters** is 270°.\n" +
        "- The whole circle is 360°, so a fraction of the circle is that fraction of 360°.",
      formula: {
        label: "Part of a circle",
        latex: "\\text{angle} = \\frac{\\text{part}}{\\text{whole}} \\times 360^\\circ",
        symbols: [
          { symbol: "part", meaning: "how many have the feature" },
          { symbol: "whole", meaning: "how many there are in all" },
        ],
      },
      authoredExample: {
        prompt: "12 out of 48 students wear glasses. What part of a circle shows them?",
        steps: [
          "\\(\\frac{12}{48} = \\frac{1}{4}\\): divide both by 12.",
          "A quarter of the circle is \\(\\frac{1}{4} \\times 360^\\circ = 90^\\circ\\), one slice with a square corner.",
        ],
        answer: "A quarter of the circle",
      },
      selfCheckExample: {
        prompt: "30 out of 40 children like cricket. What part of a circle shows them?",
        steps: ["\\(\\frac{30}{40} = \\frac{3}{4}\\)."],
        answer: "Three quarters of the circle",
      },
      practiceSet: [
        { prompt: "25 out of 100 people walk to work. What part of a circle shows them?", answer: "A quarter" },
        { prompt: "How many degrees of a circle show a half?", answer: "180°" },
        { prompt: "How many degrees of a circle show a quarter?", answer: "90°" },
        { prompt: "60 out of 60 players passed a test. What part of a circle shows them?", answer: "The whole circle" },
      ],
      pyqExampleId: "7e97c496-fbc9-4ecc-a728-308b3f30787a",
      traps: [
        {
          title: "Choosing a shape that only looks about right",
          body: "Match the exact fraction. A semicircle is exactly a half; a circle with one square-corner slice missing is three quarters, not a half.",
        },
        {
          title: "Not simplifying first",
          body: "Simplify the fraction before looking at the circles. 50 out of 100 is the same as 1 out of 2, a half.",
        },
      ],
    },
  ],
};
