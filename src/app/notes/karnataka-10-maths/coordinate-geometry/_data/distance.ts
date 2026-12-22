import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "Distance Formula",
  oneLineDefinition:
    "The distance between two points is the square root of the square of the change in x plus the square of the change in y, which is Pythagoras on the grid.",
  whyItMatters:
    "4 questions. In 2024 a two-mark question asked you to read P and Q off a graph and find PQ. In 2025 a one-mark MCQ asked for the distance of P(x, y) from the origin, and a three-mark OR asked for a relation between x and y for a point equidistant from two points. In 2026 a three-mark OR asked whether three points are collinear, using the distance formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmcg-distance-formula",
      name: "The distance formula",
      intuition:
        "Go from the first point to the second by moving across and then up or down. Those two moves are the two short sides of a right triangle, and the straight path between the points is its longest side, so Pythagoras gives the length.",
      definition:
        "- For \\(P(x_1, y_1)\\) and \\(Q(x_2, y_2)\\): \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- The order does not matter: \\((x_1 - x_2)^2 = (x_2 - x_1)^2\\).\n" +
        "- From the origin \\(O(0, 0)\\): \\(OP = \\sqrt{x^2 + y^2}\\).\n" +
        "- **Answer layout:** write the formula, put in the coordinates with brackets, simplify, and give the answer in units.\n" +
        "- If the points are read off a graph, write their coordinates first, then use the formula.",
      formula: {
        label: "Distance between two points",
        latex: "PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(A(-2, -3)\\) and \\(B(4, 5)\\).",
        steps: [
          "\\(x_2 - x_1 = 4 - (-2) = 6\\) and \\(y_2 - y_1 = 5 - (-3) = 8\\).",
          "\\(AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100}\\).",
          "\\(AB = 10\\) units.",
        ],
        answer: "10 units",
      },
      selfCheckExample: {
        prompt: "Find the distance of the point \\((-9, 12)\\) from the origin.",
        steps: [
          "\\(\\sqrt{(-9)^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225}\\).",
        ],
        answer: "15 units",
      },
      practiceSet: [
        { prompt: "Find the distance between \\((3, -4)\\) and \\((-2, 8)\\).", answer: "\\(\\sqrt{25 + 144} = \\sqrt{169} = 13\\) units" },
        { prompt: "Find the distance between \\((a, b)\\) and \\((-a, -b)\\).", answer: "\\(\\sqrt{4a^2 + 4b^2} = 2\\sqrt{a^2 + b^2}\\)" },
      ],
      pyqExampleId: "b598469b-190a-4676-95c7-f62acae90469",
      traps: [
        {
          title: "Subtracting a negative",
          body: "For (−5, 2) and (1, 2), the change in x is 1 − (−5) = 6, not −4. Put negative coordinates in brackets before you subtract.",
        },
        {
          title: "Stopping before the root",
          body: "(change in x)² + (change in y)² is the SQUARE of the distance. Take the square root at the end, and simplify a surd such as √50 = 5√2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmcg-equidistant",
      name: "A point equidistant from two points",
      intuition:
        "A point the same distance from A and from B gives two equal lengths. Square both so the roots go, expand, and the x² and y² cancel, leaving a simple straight-line relation, or a single value if the point sits on an axis.",
      definition:
        "- Write \\(PA = PB\\), then square both sides: \\(PA^2 = PB^2\\).\n" +
        "- Expand each bracket: \\((x - a)^2 = x^2 - 2ax + a^2\\).\n" +
        "- The \\(x^2\\) and \\(y^2\\) terms appear on both sides and cancel.\n" +
        "- Collect the rest on one side and divide by any common factor.\n" +
        "- If the point is on the x-axis, take it as \\((x, 0)\\); on the y-axis, \\((0, y)\\).",
      formula: {
        label: "Equal distances, squared",
        latex: "(x - x_1)^2 + (y - y_1)^2 = (x - x_2)^2 + (y - y_2)^2",
      },
      authoredExample: {
        prompt: "Find a relation between x and y if \\((x, y)\\) is equidistant from \\((1, 2)\\) and \\((5, -2)\\).",
        steps: [
          "\\((x - 1)^2 + (y - 2)^2 = (x - 5)^2 + (y + 2)^2\\).",
          "\\(x^2 - 2x + 1 + y^2 - 4y + 4 = x^2 - 10x + 25 + y^2 + 4y + 4\\).",
          "Cancel \\(x^2\\) and \\(y^2\\): \\(-2x - 4y + 5 = -10x + 4y + 29\\).",
          "\\(8x - 8y = 24\\), so \\(x - y = 3\\).",
        ],
        answer: "\\(x - y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find the point on the x-axis that is equidistant from \\((6, 4)\\) and \\((-2, 0)\\).",
        steps: [
          "Take the point as \\((x, 0)\\): \\((x - 6)^2 + 16 = (x + 2)^2\\).",
          "\\(x^2 - 12x + 52 = x^2 + 4x + 4\\), so \\(16x = 48\\) and \\(x = 3\\).",
        ],
        answer: "\\((3, 0)\\)",
      },
      practiceSet: [
        { prompt: "Find the point on the y-axis equidistant from \\((5, 0)\\) and \\((-1, 4)\\).", answer: "\\(25 + y^2 = 1 + (y - 4)^2\\) gives \\(8y = -8\\), so the point is \\((0, -1)\\)" },
        { prompt: "Find k if \\((k, 1)\\) is equidistant from \\((0, 3)\\) and \\((4, 3)\\).", answer: "\\(k^2 + 4 = (k - 4)^2 + 4\\) gives \\(8k = 16\\), so \\(k = 2\\)" },
      ],
      pyqExampleId: "bc6deef2-6cc2-4543-a2db-7e1b28019a66",
      traps: [
        {
          title: "Losing a sign in the square",
          body: "(y + 2)² is y² + 4y + 4, and (x − 5)² is x² − 10x + 25. Write the middle term with its sign before you cancel anything.",
        },
        {
          title: "Leaving the relation unsimplified",
          body: "An answer such as 8x − 8y = 24 is right but not finished. Divide by the common factor and give x − y = 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmcg-collinear",
      name: "Checking collinear points with distances",
      intuition:
        "If A, B and C lie on one straight line, going from A to B and then on to C covers exactly the length AC. If the two shorter lengths add up to more than the longest, the points bend and form a triangle.",
      definition:
        "- Find all three lengths \\(AB\\), \\(BC\\) and \\(AC\\) with the distance formula.\n" +
        "- Write each surd in its simplest form, such as \\(\\sqrt{18} = 3\\sqrt{2}\\), so that the lengths can be added.\n" +
        "- If the sum of the two smaller lengths equals the largest, the points are **collinear**.\n" +
        "- If not, they form a triangle.\n" +
        "- Finish with a one-line verdict that names the reason, for example \"AB + BC = AC, hence A, B and C lie on one line\".",
      formula: {
        label: "Collinear test",
        latex: "AB + BC = AC \\Rightarrow A, B, C \\text{ are collinear}",
      },
      authoredExample: {
        prompt: "Check whether \\(A(-2, 3)\\), \\(B(1, 0)\\) and \\(C(4, -3)\\) are collinear.",
        steps: [
          "\\(AB = \\sqrt{3^2 + (-3)^2} = \\sqrt{18} = 3\\sqrt{2}\\).",
          "\\(BC = \\sqrt{3^2 + (-3)^2} = 3\\sqrt{2}\\).",
          "\\(AC = \\sqrt{6^2 + (-6)^2} = \\sqrt{72} = 6\\sqrt{2}\\).",
          "\\(AB + BC = 3\\sqrt{2} + 3\\sqrt{2} = 6\\sqrt{2} = AC\\).",
        ],
        answer: "The points are collinear.",
      },
      selfCheckExample: {
        prompt: "Check whether \\(P(1, 1)\\), \\(Q(3, 2)\\) and \\(R(2, 5)\\) are collinear.",
        steps: [
          "\\(PQ = \\sqrt{4 + 1} = \\sqrt{5}\\), \\(QR = \\sqrt{1 + 9} = \\sqrt{10}\\), \\(PR = \\sqrt{1 + 16} = \\sqrt{17}\\).",
          "The largest is \\(\\sqrt{17}\\), about 4.12, while \\(\\sqrt{5} + \\sqrt{10}\\) is about 5.40.",
          "The sum of the two smaller lengths is not the largest.",
        ],
        answer: "The points are not collinear; they form a triangle.",
      },
      practiceSet: [
        { prompt: "Are \\((1, 2)\\), \\((3, 6)\\) and \\((4, 8)\\) collinear?", answer: "Yes: \\(2\\sqrt{5} + \\sqrt{5} = 3\\sqrt{5}\\)" },
        { prompt: "Are \\((0, 4)\\), \\((3, 0)\\) and \\((6, 4)\\) collinear?", answer: "No: the lengths are 5, 5 and 6, and \\(5 + 5 \\ne 6\\)" },
      ],
      pyqExampleId: "7786868b-b130-4263-bde4-b59e4ff703c9",
      traps: [
        {
          title: "Adding surds that are not alike",
          body: "√2 + 3√2 = 4√2, but √5 + √10 is not √15. Simplify every length first; only like surds can be added.",
        },
        {
          title: "Finding only two lengths",
          body: "Two lengths cannot show that three points lie on one line. Find all three, add the two smaller ones and compare with the largest.",
        },
      ],
    },
  ],
};
