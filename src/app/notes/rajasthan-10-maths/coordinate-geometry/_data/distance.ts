import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula: Lengths, Unknown Points and Shapes",
  oneLineDefinition:
    "Square the change in x, square the change in y, add them and take the root: that is how far apart two points are.",
  whyItMatters:
    "6 questions. Four are one-mark parts: a 2024 MCQ on a point's distance from the x-axis, a 2024 length between two points written with a letter, a 2025 MCQ on the distance from the origin and a 2026 length between two points. The two written ones are an unknown x from a given distance (2024) and the proof that three points make an equilateral triangle (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmcg-two-points",
      name: "Length between two points",
      intuition:
        "Join the two points and draw a right triangle under the line: one side runs across by the change in x, the other runs up by the change in y. The line itself is the hypotenuse, so Pythagoras gives its length.",
      definition:
        "- \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- **From the origin:** \\(OP = \\sqrt{x^2 + y^2}\\).\n" +
        "- **From the axes:** a point is \\(|y|\\) from the x-axis and \\(|x|\\) from the y-axis.\n" +
        "- Put each value in with its sign inside brackets; the square makes every term positive.\n" +
        "- Simplify the root (\\(\\sqrt{72} = 6\\sqrt{2}\\)) and end with \"units\".",
      formula: {
        label: "Distance formula",
        latex: "PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
        symbols: [
          { symbol: "\\((x_1, y_1)\\)", meaning: "the first point" },
          { symbol: "\\((x_2, y_2)\\)", meaning: "the second point" },
        ],
      },
      authoredExample: {
        prompt: "Find the distance between the points \\((-2, -5)\\) and \\((4, 3)\\).",
        steps: [
          "\\(x_2 - x_1 = 4 - (-2) = 6\\) and \\(y_2 - y_1 = 3 - (-5) = 8\\).",
          "Distance \\(= \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100}\\).",
        ],
        answer: "10 units",
      },
      selfCheckExample: {
        prompt: "How far is the point \\((5, -12)\\) from the origin?",
        steps: ["\\(\\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144} = \\sqrt{169}\\)."],
        answer: "13 units",
      },
      practiceSet: [
        { prompt: "How far is the point \\((-8, 6)\\) from the x-axis, and how far from the origin?", answer: "6 units from the x-axis; \\(\\sqrt{64 + 36} = 10\\) units from the origin" },
        { prompt: "Two points \\((-2, 3)\\) and \\((4, 3)\\) have the same y-coordinate. How far apart are they?", answer: "\\(4 - (-2) = 6\\) units: on one level line, the distance is just the change in x" },
        { prompt: "Find the distance between \\((0, b)\\) and \\((b, 0)\\), where \\(b > 0\\).", answer: "\\(\\sqrt{b^2 + b^2} = \\sqrt{2}\\,b\\) units" },
      ],
      pyqExampleId: "01ded0d1-4e86-41f4-82dc-7a7b602b6657",
      traps: [
        {
          title: "Losing a minus sign",
          body: "\\(5 - (-1)\\) is 6, not 4. Write each coordinate in brackets before you subtract.",
        },
        {
          title: "Adding before squaring",
          body: "\\(\\sqrt{3^2 + 4^2}\\) is 5. Writing \\(\\sqrt{(3 + 4)^2} = 7\\) squares the sum, which is not the formula.",
        },
        {
          title: "Leaving the root unsimplified",
          body: "\\(\\sqrt{72}\\) is right but \\(6\\sqrt{2}\\) is the finished answer. Take out the largest square factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmcg-unknown-point",
      name: "An unknown coordinate, and equidistant points",
      intuition:
        "If you know how long a line must be, or that two lengths must be equal, the distance formula becomes an equation. Square both sides first, so the root goes away.",
      definition:
        "- **Given a distance d:** write \\((x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2\\) and solve.\n" +
        "- A square equal to a number gives **two** answers: \\((x - 3)^2 = 16\\) means \\(x - 3 = 4\\) or \\(x - 3 = -4\\).\n" +
        "- **Equidistant from A and B:** set \\(PA^2 = PB^2\\); the \\(x^2\\) and \\(y^2\\) terms cancel.\n" +
        "- A point on the x-axis is \\((x, 0)\\); on the y-axis, \\((0, y)\\).",
      formula: {
        label: "Square both sides",
        latex: "(x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2",
      },
      authoredExample: {
        prompt: "The points \\((2, y)\\) and \\((-4, 1)\\) are 10 units apart. What can \\(y\\) be?",
        steps: [
          "\\((2 + 4)^2 + (y - 1)^2 = 10^2\\).",
          "\\(36 + (y - 1)^2 = 100\\), so \\((y - 1)^2 = 64\\).",
          "\\(y - 1 = 8\\) or \\(y - 1 = -8\\).",
        ],
        answer: "\\(y = 9\\) or \\(y = -7\\)",
      },
      selfCheckExample: {
        prompt: "Which point of the x-axis is the same distance from \\((2, 3)\\) as from \\((6, -1)\\)?",
        steps: [
          "Let the point be \\((x, 0)\\): \\((x - 2)^2 + 9 = (x - 6)^2 + 1\\).",
          "\\(-4x + 13 = -12x + 37\\), so \\(8x = 24\\).",
        ],
        answer: "\\((3, 0)\\)",
      },
      practiceSet: [
        { prompt: "A point on the y-axis is as far from \\((-4, 0)\\) as from \\((2, 6)\\). Find it.", answer: "\\(16 + y^2 = 4 + (y - 6)^2\\) gives \\(12y = 24\\): the point \\((0, 2)\\)" },
        { prompt: "Is the point \\((1, 2)\\) equidistant from \\((4, 6)\\) and \\((-3, -2)\\)?", answer: "No: the distances are 5 and \\(\\sqrt{32}\\)" },
      ],
      pyqExampleId: "f0ccb189-0a35-4a07-8147-16f872a1ed6c",
      traps: [
        {
          title: "Only one answer",
          body: "\\((x - 3)^2 = 16\\) has two roots, \\(x = 7\\) and \\(x = -1\\). Both points are at the given distance, so write both.",
        },
        {
          title: "Distance not squared",
          body: "After squaring the left side, the right side is \\(d^2\\), not d. For a distance of 10, write 100.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmcg-shape-check",
      name: "Proving the shape three or four points make",
      intuition:
        "A shape is known by its sides. Find every side with the distance formula, then compare: all equal, two equal, or a Pythagoras fit each name a different triangle.",
      definition:
        "- Name the points A, B, C (and D), then find **every** side.\n" +
        "- **Equilateral:** \\(AB = BC = CA\\). **Isosceles:** two sides equal.\n" +
        "- **Right triangle:** the squares of the two shorter sides add up to the square of the longest.\n" +
        "- **Square:** four equal sides AND equal diagonals (equal sides alone give a rhombus).\n" +
        "- End with a sentence that names the shape and gives the reason.",
      formula: {
        label: "Right angle test",
        latex: "AB^2 + BC^2 = AC^2",
      },
      authoredExample: {
        prompt: "Show that \\(A(1, 1)\\), \\(B(4, 4)\\) and \\(C(7, 1)\\) are the vertices of an isosceles right triangle.",
        steps: [
          "\\(AB = \\sqrt{3^2 + 3^2} = \\sqrt{18}\\).",
          "\\(BC = \\sqrt{3^2 + (-3)^2} = \\sqrt{18}\\).",
          "\\(AC = \\sqrt{6^2 + 0^2} = 6\\).",
          "\\(AB = BC\\), and \\(AB^2 + BC^2 = 18 + 18 = 36 = AC^2\\).",
        ],
        answer: "Two sides are equal and the angle at B is a right angle, so ABC is an isosceles right triangle.",
      },
      selfCheckExample: {
        prompt: "Do the points \\((0, 0)\\), \\((3, 0)\\) and \\((3, 4)\\) form a right triangle?",
        steps: ["The sides are 3, 4 and 5, and \\(9 + 16 = 25\\)."],
        answer: "Yes, a right triangle with the right angle at \\((3, 0)\\).",
      },
      practiceSet: [
        { prompt: "Show that \\((1, 7)\\), \\((4, 2)\\), \\((-1, -1)\\) and \\((-4, 4)\\) are the vertices of a square.", answer: "Each side is \\(\\sqrt{34}\\) and each diagonal is \\(\\sqrt{68}\\)." },
        { prompt: "Find the perimeter of the triangle with vertices \\((0, 0)\\), \\((6, 0)\\) and \\((0, 8)\\).", answer: "\\(6 + 8 + 10 = 24\\) units" },
      ],
      pyqExampleId: "8c893b40-be60-4c39-a66c-90ec978ac9bc",
      traps: [
        {
          title: "Two sides found, the third left out",
          body: "Two equal sides prove only isosceles. For an equilateral triangle, all three must be worked out and shown equal.",
        },
        {
          title: "Equal sides called a square",
          body: "A rhombus also has four equal sides. A square needs the two diagonals equal as well.",
        },
        {
          title: "No last line",
          body: "The question says prove. Finish with the shape's name and the reason, such as \"all three sides are equal, so the triangle is equilateral\".",
        },
      ],
    },
  ],
};
