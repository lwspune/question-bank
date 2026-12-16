import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PF_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Symmetry and Figure Patterns",
  title: "Symmetry and Figure Patterns",
  oneLineDefinition:
    "A line of symmetry folds a figure into two matching halves, a water image turns a figure upside down, a figure series repeats one movement, and triangles in a figure are counted corner by corner.",
  whyItMatters:
    "Five of the 22 questions are on this page, two EASY and three MODERATE, and every one comes with a figure. Two ask about a line of symmetry and a water image, two continue a series of figures, and one counts the triangles in a figure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6pfpa-symmetry",
      name: "Line symmetry, mirror and water images",
      intuition:
        "Fold a paper heart down its middle and the two halves sit exactly on top of each other: the fold is a line of symmetry. A water image is what you see in a still pond below an object: the picture turns upside down but left stays left.",
      definition:
        "- A **line of symmetry** folds a figure into two halves that match exactly. Test it in your head: fold along the line and check that every corner lands on a corner.\n" +
        "- A line can be standing, lying or slanting. A figure can have one line of symmetry, several, or none.\n" +
        "- **Mirror image** (mirror standing on the right): left and right swap, top and bottom stay. Letters come out reversed and in the opposite order.\n" +
        "- **Water image**: top and bottom swap, left and right stay. Letters keep their order, but each one is turned upside down.",
      table: {
        columns: ["Figure or image", "Fact"],
        rows: [
          { cells: ["Capital letters with a standing line of symmetry", "A, H, I, M, O, T, U, V, W, X, Y"] },
          { cells: ["Capital letters with a lying line of symmetry", "B, C, D, E, H, I, K, O, X"] },
          { cells: ["Capital letters with no line of symmetry", "F, G, J, L, N, P, Q, R, S, Z"] },
          { cells: ["Square", "4 lines of symmetry"] },
          { cells: ["Rectangle (not a square)", "2 lines of symmetry, through the middles of opposite sides"] },
          { cells: ["Equilateral triangle", "3 lines of symmetry"] },
          { cells: ["Circle", "Every diameter is a line of symmetry"] },
          { cells: ["Mirror image", "Left and right swap"] },
          { cells: ["Water image", "Top and bottom swap"] },
        ],
        caption: "Letters are in plain capitals; a fancy font can change them.",
      },
      selfCheckExample: {
        prompt: "How many lines of symmetry does the capital letter H have?",
        steps: ["H folds onto itself along a standing line and along a lying line."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "In the water image of the word TOP, do the letters change their order?", answer: "No. The order stays T, O, P; each letter is turned upside down" },
        { prompt: "Which of these capital letters has no line of symmetry: B, M, R, X?", answer: "R" },
        { prompt: "How many lines of symmetry does a square have?", answer: "4" },
        { prompt: "An arrow points to the right. Which way does it point in its mirror image, with the mirror standing on its right?", answer: "To the left" },
      ],
      pyqExampleId: "d1215d9a-4144-4be2-8257-b2f9d243d9d8",
      traps: [
        {
          title: "Mixing up mirror and water images",
          body: "A water image flips top to bottom, so an arrow pointing right still points right. Only a mirror image swaps left and right.",
        },
        {
          title: "Trusting a balanced look",
          body: "S and Z look balanced, but no fold makes their halves match. Turning them half round is not the same as folding.",
        },
        {
          title: "Taking a rectangle's diagonal as a line of symmetry",
          body: "Folding a rectangle that is not a square along a diagonal does not make the corners meet. Its 2 lines of symmetry go through the middles of opposite sides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pfpa-series",
      name: "Continuing a figure series",
      intuition:
        "A figure series is a short film: each box is one frame and the same movement happens between every two frames. Watch one part at a time, find its move, and play it one more step.",
      definition:
        "- Follow **one part** of the figure from box to box and name its move: turning, sliding to the next corner, growing or adding a line.\n" +
        "- A **quarter turn** is 90°. Say whether it is **clockwise** (the way a clock's hands move) or **anticlockwise**.\n" +
        "- Four quarter turns, or four moves of one corner round a square, bring a part **back to where it started**.\n" +
        "- Check **every** part: small lines inside a shape turn with it. Then pick the option where every part is in its next place.",
      authoredExample: {
        prompt: "In a square box, the letters P, Q, R and S sit at the top-left, top-right, bottom-right and bottom-left corners. At each step every letter moves one corner clockwise. Where is P after 3 steps?",
        steps: [
          "Clockwise from the top-left goes top-right, then bottom-right, then bottom-left.",
          "Step 1: top-right. Step 2: bottom-right. Step 3: bottom-left.",
        ],
        answer: "Bottom-left",
      },
      selfCheckExample: {
        prompt: "An arrow points up. At each step it turns a quarter turn clockwise. Which way does it point after 2 steps?",
        steps: ["Up, then right, then down."],
        answer: "Down",
      },
      practiceSet: [
        { prompt: "An arrow points right and turns a quarter turn anticlockwise at each step. Which way does it point after 3 steps?", answer: "Down (up, left, down)" },
        { prompt: "In a series, every shape in a square box moves one corner clockwise at each step. After how many steps is every shape back where it started?", answer: "4" },
        { prompt: "An arrow turning a quarter turn at each step points up, right, down, left, up. Which way does it point next?", answer: "Right" },
        { prompt: "A dot starts at the top-left corner of a box and moves one corner clockwise at each step. Where is it after 6 steps?", answer: "Bottom-right" },
      ],
      pyqExampleId: "42b727e8-46d5-43c3-9349-7a4fc14f9752",
      traps: [
        {
          title: "Turning the wrong way",
          body: "Right, then up, then left is an anticlockwise turn, so the next figure points down. A clockwise guess would point up.",
        },
        {
          title: "Watching only the outline",
          body: "Lines inside a shape turn with it. An option with the right outline but the inside lines in the wrong place is wrong.",
        },
        {
          title: "Forgetting that four moves bring it back",
          body: "After four quarter turns, or four corner moves round a box, a part is back at its start. The fifth box then looks like the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pfpa-count",
      name: "Counting triangles in a figure",
      intuition:
        "A square with both diagonals drawn has 4 small triangles you see at once, but also 4 bigger ones, each made of two small ones. Counting well means hunting for the big ones too, without counting any triangle twice.",
      definition:
        "- **Name every corner and every crossing point** with a letter.\n" +
        "- Count the **single pieces** first, then triangles made of **two pieces**, then three, and so on.\n" +
        "- A triangle counts only if **all three of its sides lie on lines that are drawn**.\n" +
        "- Write each triangle by its three letters, so none is counted twice.\n" +
        "- Shortcut: a triangle with lines from its top corner to the base, with k points on the base (both base corners included), has k × (k − 1) ÷ 2 triangles.",
      formula: {
        label: "Lines from one corner to the base",
        latex: "\\text{triangles} = \\frac{k(k - 1)}{2}",
        symbols: [
          { symbol: "k", meaning: "the number of points on the base, both base corners included" },
        ],
      },
      authoredExample: {
        prompt: "In triangle ABC, two lines are drawn from A to points D and E on the base BC (in the order B, D, E, C). How many triangles are there?",
        steps: [
          "Single pieces: ABD, ADE, AEC. That is 3.",
          "Two pieces: ABE, ADC. That is 2. All three pieces: ABC. That is 1.",
          "Total: \\(3 + 2 + 1 = 6\\). Shortcut: 4 points on the base, \\(4 \\times 3 \\div 2 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "A square has both of its diagonals drawn. How many triangles are there?",
        steps: ["4 small triangles meet at the centre; each half of the square, cut off by one diagonal, is another triangle."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A triangle has 3 lines drawn from its top corner to its base. How many triangles are there in all?", answer: "5 points on the base: 5 × 4 ÷ 2 = 10" },
        { prompt: "A rectangle has one diagonal drawn. How many triangles are there?", answer: "2" },
        { prompt: "A triangle has one line drawn from its top corner to its base. How many triangles are there?", answer: "3" },
        { prompt: "A triangle has one line drawn across it, from one side to the other, parallel to the base. How many triangles are there?", answer: "2 (the small top triangle and the whole triangle)" },
      ],
      pyqExampleId: "6767c739-3cca-4cd7-88ff-606c2ef83508",
      traps: [
        {
          title: "Counting only the small triangles",
          body: "Triangles made of two or more pieces count too. A square with both diagonals has 8 triangles, not 4.",
        },
        {
          title: "Counting a shape with an undrawn side",
          body: "Three corners make a triangle only if all three sides are drawn lines. If there is no line between two of them, it is not a triangle in the figure.",
        },
        {
          title: "Counting the same triangle twice",
          body: "List each triangle by its corner letters. ABE and EBA are the same triangle.",
        },
      ],
    },
  ],
};
