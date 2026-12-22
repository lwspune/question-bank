import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_GE_SYMMETRY_NOTE: SubtopicNote = {
  subtopicName: "Symmetry",
  title: "Symmetry",
  oneLineDefinition:
    "A figure has line symmetry when a fold along a line makes its two halves overlap, and rotational symmetry when a turn of less than a full turn about its centre makes it look exactly the same.",
  whyItMatters:
    "4 questions: two from December 2024 and two from the 2026 papers. The papers ask which pair of figures has an unequal number of lines of symmetry, which figure has rotational symmetry but no line symmetry, which letter has no rotational symmetry, and the one-word meaning (flip, turn, slide, bigger figure) of each transformation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mgesy-figures",
      name: "Lines of symmetry and rotational symmetry of figures",
      intuition:
        "Fold a paper shape: if the halves match, the fold is a line of symmetry. Turn it about its centre: if it fits its own outline before the full turn, it has rotational symmetry. A shape can have one kind, both or neither.",
      definition:
        "- A **line of symmetry** divides a figure into two parts that overlap exactly when the figure is folded along it. Each part is the **reflection** of the other.\n" +
        "- A figure has **rotational symmetry** when it looks exactly the same after a turn of less than \\(360^\\circ\\) about a fixed point, the **centre of rotation**. An angle through which it looks the same is an **angle of symmetry**.\n" +
        "- Every figure looks the same after a full turn of \\(360^\\circ\\), so a full turn alone does not count as rotational symmetry.\n" +
        "- The **order** of rotational symmetry is the number of times the figure looks the same during one full turn.\n" +
        "- The two kinds are separate: a general **parallelogram** has rotational symmetry (a half turn) but **no** line of symmetry, while a **kite** has one line of symmetry and **no** rotational symmetry.",
      table: {
        columns: ["Figure", "Lines of symmetry", "Rotational symmetry"],
        rows: [
          { cells: ["Equilateral triangle", "3", "Yes, order 3 (turns of 120°)"] },
          { cells: ["Isosceles triangle (not equilateral)", "1", "None"] },
          { cells: ["Scalene triangle", "0", "None"] },
          { cells: ["Square", "4", "Yes, order 4 (turns of 90°)"] },
          { cells: ["Rectangle (not a square)", "2", "Yes, order 2 (half turn)"] },
          { cells: ["Rhombus (not a square)", "2", "Yes, order 2 (half turn)"] },
          { cells: ["Parallelogram (not a rectangle or a rhombus)", "0", "Yes, order 2 (half turn)"] },
          {
            cells: ["Kite (not a rhombus)", "1", "None"],
            pyqExampleId: "f2a091b5-65be-41ff-b5e1-67ef5114afeb",
            noteAmber: "December 2024 (15 Dec): a kite (1 line) and a parallelogram (0 lines) is the pair with unequal numbers of lines of symmetry.",
          },
          { cells: ["Isosceles trapezium", "1", "None"] },
          { cells: ["Regular hexagon", "6", "Yes, order 6 (turns of 60°)"] },
          { cells: ["Circle", "Every diameter", "Yes, for a turn through any angle"] },
        ],
        caption: "A general parallelogram is the figure the papers use for rotational symmetry with no line symmetry.",
      },
      selfCheckExample: {
        prompt: "Which of these has both line symmetry and rotational symmetry: an isosceles triangle, a kite, a rectangle or a scalene triangle?",
        steps: [
          "An isosceles triangle and a kite have one line of symmetry each but no rotational symmetry. A scalene triangle has neither.",
          "A rectangle has two lines of symmetry and looks the same after a half turn.",
        ],
        answer: "The rectangle",
      },
      practiceSet: [
        { prompt: "How many lines of symmetry does a square have?", answer: "4" },
        { prompt: "How many lines of symmetry does an isosceles trapezium have?", answer: "1" },
        { prompt: "What is the order of rotational symmetry of an equilateral triangle?", answer: "3" },
        { prompt: "Does a scalene triangle have any line of symmetry?", answer: "No" },
      ],
      pyqExampleId: "4e68935b-a9a1-4a0a-9359-ada72248c3bc",
      traps: [
        {
          title: "Line symmetry and rotational symmetry are separate",
          body: "Having one does not give the other. A general parallelogram turns onto itself after a half turn but has no line of symmetry; a kite folds onto itself but has no rotational symmetry. Count each kind on its own.",
        },
        {
          title: "A diagonal is not always a line of symmetry",
          body: "The diagonals of a square and of a rhombus are lines of symmetry. The diagonals of a rectangle and of a general parallelogram are not: folding along them does not make the halves overlap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgesy-turns-flips",
      name: "Turns, flips and slides: rotation and the transformations",
      intuition:
        "Moving a shape can be done in only a few ways: flip it over, turn it round a point, or slide it along. Making it bigger keeps its shape but changes its size.",
      definition:
        "- **Reflection** = **flip**: the figure is flipped over a line, as in a mirror.\n" +
        "- **Rotation** = **turn**: the figure is turned about a fixed point.\n" +
        "- **Translation** = **slide**: the figure is moved along a straight line without turning.\n" +
        "- **Enlargement** = **bigger figure**: the figure is drawn larger with the same shape.\n" +
        "- A letter or figure has rotational symmetry if some turn of less than \\(360^\\circ\\) brings it back onto itself. H, N, S, Z, I and O look the same after a half turn. Letters such as A, E, K, T and C have no rotational symmetry, though each of them has a line of symmetry.\n" +
        "- The smallest angle of symmetry is \\(360^\\circ\\) divided by the order.",
      formula: {
        label: "Smallest angle of rotational symmetry",
        latex: "\\text{smallest angle} = \\frac{360^{\\circ}}{\\text{order}}",
        symbols: [
          { symbol: "order", meaning: "the number of times the figure looks the same in one full turn" },
        ],
      },
      authoredExample: {
        prompt: "Which of the letters S, A, K and T has rotational symmetry? Give its order.",
        steps: [
          "Turn each letter about its centre and ask whether it fits its own outline before a full turn.",
          "A and T have a vertical line of symmetry but do not fit after any turn of less than 360°. K does not fit either.",
          "S fits its outline after a half turn of \\(180^\\circ\\), and again after the full turn: it looks the same 2 times in one full turn.",
        ],
        answer: "S, with rotational symmetry of order 2",
      },
      selfCheckExample: {
        prompt: "A regular pentagon looks the same after every turn of \\(72^\\circ\\) about its centre. What is its order of rotational symmetry?",
        steps: [
          "Order = number of times it looks the same in one full turn.",
          "\\(\\frac{360}{72}=5\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "What is the smallest angle of rotational symmetry of a square?", answer: "\\(90^\\circ\\)" },
        { prompt: "Which transformation is called a 'slide'?", answer: "Translation" },
        { prompt: "Does the letter Z have rotational symmetry?", answer: "Yes, of order 2 (a half turn)." },
        { prompt: "A shape is flipped over a line. Which transformation is this?", answer: "Reflection" },
      ],
      pyqExampleId: "a551b656-7c1f-430f-a953-81c91cc285e7",
      traps: [
        {
          title: "Turn is rotation, slide is translation",
          body: "The options swap these two words. Rotation turns a figure about a point; translation slides it without any turning. Keep the order of the names in the question when you match the words.",
        },
        {
          title: "A line of symmetry does not mean rotational symmetry",
          body: "E has a horizontal line of symmetry, but no turn of less than a full turn brings it back, so it has no rotational symmetry. N has no line of symmetry, yet a half turn brings it back.",
        },
      ],
    },
  ],
};
