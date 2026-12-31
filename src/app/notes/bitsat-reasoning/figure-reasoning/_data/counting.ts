import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting and Completing Figures",
  title: "Counting and Completing Figures",
  oneLineDefinition:
    "Counting triangles in a figure, filling a missing part and fitting pieces together.",
  whyItMatters:
    "7 questions, 2 of them EASY. A written count in a fixed order beats a quick look.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-count",
      name: "Counting triangles in order",
      intuition:
        "Counting by eye misses the big triangles. Break the figure into blocks, count each block, then look for triangles that cross blocks.",
      definition:
        "- **Order**: smallest triangles first, then those made of two parts, then three and more.\n" +
        "- **Lines from one corner**: a triangle cut by lines into \\(k\\) parts along its base has \\(\\dfrac{k(k+1)}{2}\\) triangles.\n" +
        "- **Square with both diagonals**: 4 small and 4 half square triangles, 8 in all.\n" +
        "- **Split into blocks**: count each block, add, then check the joining lines.\n" +
        "- **Label points**: name the corners if the figure is crowded.",
      visualizationSlug: "ssc-triangle-count",
      formula: {
        label: "Triangle split into k parts from one corner",
        latex: "\\text{Count}=\\dfrac{k(k+1)}{2}",
      },
      authoredExample: {
        prompt: "A square has both diagonals and also both lines joining the middle points of opposite sides. How many triangles are there?",
        steps: [
          "The four lines meet at the centre and make 8 smallest triangles.",
          "Two of them side by side make a triangle with a full side as its base and its point at the centre: 4 such triangles.",
          "The diagonals alone give 4 half square triangles.",
          "\\(8+4+4=16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "A triangle has 4 lines drawn from its top corner to the base. How many triangles are there?",
        steps: [
          "The base is cut into 5 parts.",
          "\\(\\dfrac{5\\times6}{2}=15\\).",
        ],
        answer: "15",
      },
      practiceSet: [
        { prompt: "A base cut into 3 parts from the top corner: triangles?", answer: "6" },
        { prompt: "A rectangle with one diagonal: triangles?", answer: "2" },
        { prompt: "A rectangle with both diagonals: triangles?", answer: "8" },
        { prompt: "A base cut into 6 parts from the top corner: triangles?", answer: "21" },
      ],
      pyqExampleId: "e1f7d7fc-c088-4a24-bf0a-e2ad58d680fb",
      traps: [
        {
          title: "Missing the large ones",
          body: "Options below the right count usually come from counting only small triangles. After the small ones, look along every long line.",
        },
        {
          title: "Counting a four-sided piece",
          body: "A region with four corners is not a triangle, though it looks pointed. Check that it has exactly three straight sides.",
        },
        {
          title: "Counting twice",
          body: "Going round the figure without an order makes you meet the same big triangle again. Finish one block before the next.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-complete",
      name: "Completing a symmetric figure",
      intuition:
        "Most square patterns are mirror images across the middle lines. The missing quarter is the reflection of its neighbour.",
      definition:
        "- **Find the symmetry**: compare two quarters that are given.\n" +
        "- **Top right from top left**: mirror it across the upright middle line.\n" +
        "- **Bottom right from bottom left**: mirror it the same way.\n" +
        "- **Slant lines flip**: a line like \\(/\\) becomes \\(\\backslash\\) in a mirror.\n" +
        "- **Centre stays at the centre**: parts near the centre of one quarter are near the centre in the other.",
      visualizationSlug: "ssc-symmetry-quarters",
      formula: {
        label: "Mirror of a slant line",
        latex: "/\\ \\longleftrightarrow\\ \\backslash",
      },
      authoredExample: {
        prompt: "The top left quarter has a small circle near its outer corner. The pattern is a mirror image across the upright middle line. Where is the circle in the top right quarter?",
        steps: [
          "Mirroring swaps left and right only.",
          "The outer corner of the right half is its top right corner.",
        ],
        answer: "Near the top right corner",
      },
      selfCheckExample: {
        prompt: "The bottom left quarter has a line from its top left corner to its bottom right corner. What does the bottom right quarter show if the figure mirrors left to right?",
        steps: [
          "Swap the ends left for right.",
        ],
        answer: "A line from top right to bottom left",
      },
      practiceSet: [
        { prompt: "A dot near the centre in one quarter: where in its mirror quarter?", answer: "near the centre" },
        { prompt: "Mirror of an L shaped corner opening to the right?", answer: "opening to the left" },
        { prompt: "Which lines change in a left to right mirror: upright or slanting?", answer: "slanting" },
        { prompt: "Top and bottom in a left to right mirror?", answer: "unchanged" },
      ],
      pyqExampleId: "6a575c09-7d0b-476c-ac33-52292399a6dd",
      traps: [
        {
          title: "Copying without flipping",
          body: "An option that is a plain copy of the neighbour quarter looks familiar but breaks the symmetry. Turn each slant line over.",
        },
        {
          title: "Right lines, wrong corner",
          body: "Two options may have the same lines in different corners. Check which side faces the centre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-pieces",
      name: "Fitting pieces into a figure",
      intuition:
        "The finished figure must use every given piece once and nothing else. So count the pieces and match their shapes.",
      definition:
        "- **Count parts**: the answer figure must have as many parts as there are pieces.\n" +
        "- **Match shapes**: find each square, triangle and four-sided piece.\n" +
        "- **Turning is allowed**: a piece may be rotated to fit.\n" +
        "- **Sizes**: the sides that touch must have the same length.",
      formula: {
        label: "Test for a choice",
        latex: "\\text{Parts in figure}=\\text{Pieces given}",
      },
      authoredExample: {
        prompt: "You are given two equal right triangles. Which can they form: a square cut by one diagonal, or a square cut by both diagonals?",
        steps: [
          "Both diagonals make 4 parts.",
          "One diagonal makes 2 equal right triangles.",
        ],
        answer: "The square with one diagonal",
      },
      selfCheckExample: {
        prompt: "Pieces: two equal squares. Can they form a shape with three parts?",
        steps: [
          "A figure made from 2 pieces has exactly 2 parts.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "3 pieces given. A choice shows 4 parts. Keep it?", answer: "No" },
        { prompt: "Can a triangle piece be turned round?", answer: "Yes" },
        { prompt: "Two equal squares side by side make a ...?", answer: "rectangle" },
        { prompt: "Four equal small squares can make a ...?", answer: "big square" },
      ],
      pyqExampleId: "96b31fbe-0897-4e08-83bf-2ec3e2acdd6c",
      traps: [
        {
          title: "Right count, wrong shape",
          body: "A choice with the correct number of parts can still have a part that none of the pieces matches. Match each part to a piece.",
        },
        {
          title: "Using a piece twice",
          body: "If a choice needs two squares and only one square is given, reject it.",
        },
      ],
    },
  ],
};
