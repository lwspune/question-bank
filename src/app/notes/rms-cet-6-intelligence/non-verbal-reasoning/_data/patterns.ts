import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NV_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Pattern Completion and Embedded Figures",
  title: "Pattern Completion and Embedded Figures",
  oneLineDefinition:
    "A square pattern with a missing quarter is completed so that it matches the quarters around it, usually by symmetry; a hidden shape is found by looking for the same shape, the same size and the same way up inside a bigger figure.",
  whyItMatters:
    "Five of the fifteen questions, all MODERATE. Three complete a square pattern with one part missing, and two ask which figure contains a given shape: a trapezium and a swastika.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nvpa-complete",
      name: "Completing a pattern",
      intuition:
        "Most completion patterns are symmetric: the four quarters are copies of one another, turned or reflected. Look at the quarter next to the gap and the one opposite it, and the missing quarter has to continue every line that runs into it.",
      definition:
        "- Check how the filled quarters relate: **copies**, **mirror images** or **turned** a quarter each time.\n" +
        "- Every line or curve that **reaches the edge** of the gap must **continue** into it.\n" +
        "- Count the small details: dots, shaded squares, small triangles in corners.\n" +
        "- Rule out options that break one detail, until one is left.",
      table: {
        columns: ["Check", "What to look for"],
        rows: [
          { cells: ["Symmetry", "is the missing quarter a copy or a mirror of its neighbour?"] },
          { cells: ["Lines at the edge", "does each line carry on across the gap?"] },
          { cells: ["Corner details", "triangles, dots and black squares in the right corners"] },
          { cells: ["Length", "does a diagonal stop short or reach the corner?"] },
        ],
        caption: "Options often differ in one small detail; compare them with each other as well.",
      },
      selfCheckExample: {
        prompt: "In a square pattern each quarter has a black dot in its outer corner. What must the missing quarter have?",
        steps: ["Copy the rule into the gap."],
        answer: "A black dot in its outer corner",
      },
      practiceSet: [
        { prompt: "Three quarters of a pattern show a circle cut by a diagonal. What should the fourth show?", answer: "Part of the same circle cut by the diagonal, joining the others" },
        { prompt: "Two options differ only in whether a line reaches the corner. How do you choose?", answer: "Follow the line in the filled quarters; match its length" },
        { prompt: "Each quarter turns a quarter turn from the last. How do you find the missing one?", answer: "Turn the quarter before it one more quarter turn" },
        { prompt: "The top two quarters are mirror images. What is the bottom-left likely to be?", answer: "The mirror image of the bottom-right" },
      ],
      pyqExampleId: "527b24d7-97dc-4256-9b9f-b81b79d73709",
      traps: [
        {
          title: "Matching the big shapes only",
          body: "Wrong options usually copy the big shapes and change a small detail, such as a line that stops short.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nvpa-embedded",
      name: "Finding a hidden shape",
      intuition:
        "The given shape is drawn inside one of the options, often with extra lines around it to hide it. Trace its outline with your eye: it must be there whole, the same size and the same way round.",
      definition:
        "- The hidden shape must appear **whole**: every line of it, joined the same way.\n" +
        "- It is the **same size** and usually the **same way up**.\n" +
        "- Extra lines around it do not matter.\n" +
        "- Check the **direction of bends**: a shape whose arms bend the other way is a mirror image, not a match.",
      formula: {
        label: "Match",
        latex: "\\text{same shape} + \\text{same size} + \\text{same way round}",
        symbols: [
          { symbol: "way round", meaning: "not flipped or turned" },
        ],
      },
      authoredExample: {
        prompt: "Which figure contains a square half as wide as the whole figure: a circle with a cross in it, a big square cut into four by a plus sign, a triangle, or a star?",
        steps: [
          "A plus sign through the middle of a square cuts it into four equal smaller squares.",
          "The circle, triangle and star have no four square corners.",
        ],
        answer: "The square cut into four",
      },
      selfCheckExample: {
        prompt: "Is a triangle hidden in a square with both diagonals drawn?",
        steps: ["Each diagonal with two sides makes one."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is a trapezium hidden in a row of triangles pointing up and down?", answer: "Yes: two up triangles with the down triangle between them" },
        { prompt: "An option has the shape but flipped. Is it a match?", answer: "No, unless the question allows turning" },
        { prompt: "An option has the shape with extra lines through it. Is it a match?", answer: "Yes, if every line of the shape is there" },
        { prompt: "Is a rectangle hidden in a square divided by one line through its middle?", answer: "Yes: each half is a rectangle" },
      ],
      pyqExampleId: "d28f3b63-f155-4322-beaa-507a0aca57d6",
      traps: [
        {
          title: "Accepting a mirror image",
          body: "A shape with its arms bent the other way looks close but is a different shape.",
        },
      ],
    },
  ],
};
