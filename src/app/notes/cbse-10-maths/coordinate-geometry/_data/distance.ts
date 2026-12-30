import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula and What It Proves",
  oneLineDefinition:
    "The distance between (x₁, y₁) and (x₂, y₂) is √[(x₂ − x₁)² + (y₂ − y₁)²]: Pythagoras on the horizontal and vertical gaps, used to find lengths, unknown coordinates, equidistant points and the type of a triangle or quadrilateral.",
  whyItMatters:
    "145 questions, one hundred and twenty-six of them from the board papers. Every year from 2023 to 2026 the board asked for a distance or radius, an unknown coordinate from a given distance, a point equidistant from two others, and the type of a triangle; one-mark items on a point's distance from an axis came in each of those years too.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmcg-distance",
      name: "The distance formula",
      intuition:
        "Join the two points and complete a right triangle with one horizontal and one vertical side. Those sides are the differences in x and in y, and the distance is the hypotenuse.",
      definition:
        "- **Distance:** \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\). The order of the points does not matter.\n" +
        "- **From the origin:** \\(\\sqrt{x^2 + y^2}\\).\n" +
        "- Same \\(y\\) (a horizontal segment): distance \\(= |x_2 - x_1|\\). Same \\(x\\): \\(|y_2 - y_1|\\).\n" +
        "- **Radius** from the ends of a diameter: half the distance between them. From the centre and a point on the circle: the distance between them.\n" +
        "- A **median's length**: find the mid-point first, then the distance from the vertex.\n" +
        "- A distance is never negative: a ± in an option for a length is wrong.",
      formula: {
        label: "Distance",
        latex: "PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
      },
      authoredExample: {
        prompt: "The ends of a diameter of a circle are \\((-1, 6)\\) and \\((5, -2)\\). Find the radius.",
        steps: [
          "Diameter \\(= \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10\\).",
          "Radius \\(= 5\\).",
        ],
        answer: "5 units",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\((-2, 7)\\) and \\((4, -1)\\).",
        steps: [
          "\\(\\sqrt{6^2 + 8^2} = \\sqrt{100}\\).",
        ],
        answer: "10 units",
      },
      practiceSet: [
        { prompt: "Distance of \\((5, -12)\\) from the origin?", answer: "13" },
        { prompt: "Distance between \\((\\tfrac{1}{2}, 4)\\) and \\((\\tfrac{9}{2}, 4)\\)?", answer: "4" },
        { prompt: "A circle has centre \\((3, -1)\\) and passes through \\((0, 3)\\). Find its radius.", answer: "5" },
        { prompt: "Distance between \\((a, 0)\\) and \\((0, a)\\)?", answer: "a√2" },
      ],
      pyqExampleId: "3b70aafb-740d-48fb-90fd-0784600f90a1",
      traps: [
        {
          title: "Giving the diameter as the radius",
          body: "For a diameter with ends (2, 4) and (−3, −1) the distance is 5√2, so the radius is 5√2/2; 5√2 is an option too (board 2023 and 2025 MCQs).",
        },
        {
          title: "A ± on a length",
          body: "√ of a square of a length is taken as positive: ±5√2/2 and ±2 are offered as radii and are wrong (board 2025 MCQs).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-axis-distance",
      name: "Distance from an axis",
      intuition:
        "To reach the x-axis from a point you go straight up or down, so the distance is how high or low the point is: its y-coordinate without the sign.",
      definition:
        "- Distance of \\((x, y)\\) from the **x-axis** \\(= |y|\\).\n" +
        "- Distance from the **y-axis** \\(= |x|\\).\n" +
        "- Distance from the **origin** \\(= \\sqrt{x^2 + y^2}\\).\n" +
        "- A point on the x-axis is \\((x, 0)\\); on the y-axis \\((0, y)\\).\n" +
        "- Distances are never negative: \\((-1, 7)\\) is 7 from the x-axis, 1 from the y-axis.\n" +
        "- The line \\(\\dfrac{x}{a} + \\dfrac{y}{b} = 1\\) meets the axes at \\((a, 0)\\) and \\((0, b)\\).",
      formula: {
        label: "From the axes",
        latex: "d_x = |y|, \\qquad d_y = |x|, \\qquad d_O = \\sqrt{x^2 + y^2}",
      },
      authoredExample: {
        prompt: "Find the distances of \\((-5, -12)\\) from the x-axis, the y-axis and the origin.",
        steps: [
          "x-axis: \\(|-12| = 12\\). y-axis: \\(|-5| = 5\\).",
          "Origin: \\(\\sqrt{25 + 144} = 13\\).",
        ],
        answer: "12, 5 and 13",
      },
      selfCheckExample: {
        prompt: "Which of \\((2, 4)\\), \\((4, 2)\\), \\((-4, 3)\\) is 4 units from the x-axis?",
        steps: [
          "Look at \\(|y|\\): 4, 2, 3.",
        ],
        answer: "(2, 4)",
      },
      practiceSet: [
        { prompt: "Distance of \\((0, -9)\\) from the x-axis?", answer: "9" },
        { prompt: "Distance of \\((6, 0)\\) from the x-axis?", answer: "0: it lies on the axis" },
        { prompt: "Where does \\(\\dfrac{x}{3} + \\dfrac{y}{5} = 1\\) meet the y-axis?", answer: "(0, 5)" },
      ],
      pyqExampleId: "6f7d29ef-d44a-47f5-89a6-059214b775d5",
      traps: [
        {
          title: "x-axis distance read from x",
          body: "The distance of (−3, −4) from the x-axis is |y| = 4, not 3 (board 2025 MCQ); from the y-axis it would be 3.",
        },
        {
          title: "A negative distance",
          body: "Options like −6 or −b are there to catch a sign carried over from the coordinate: (a, −b) is b from the x-axis (board 2023 and 2025 MCQs).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-equidistant",
      name: "Points equidistant from two points",
      intuition:
        "Equal distances mean equal squared distances. Squaring removes the roots, and the x² and y² terms cancel, leaving a straight-line relation between x and y.",
      definition:
        "- \\(P(x, y)\\) equidistant from A and B: \\(PA^2 = PB^2\\).\n" +
        "- Expand both sides; \\(x^2\\) and \\(y^2\\) cancel, giving a **linear relation** (the perpendicular bisector of AB).\n" +
        "- On the **x-axis**, take \\(P(x, 0)\\); on the **y-axis**, \\(P(0, y)\\); on a given line, use the line as a second equation.\n" +
        "- If only one coordinate is unknown, the equation can be quadratic and give two values.",
      formula: {
        label: "Equidistant",
        latex: "PA^2 = PB^2",
      },
      authoredExample: {
        prompt: "Find the point on the y-axis equidistant from \\(A(4, 1)\\) and \\(B(-2, 5)\\).",
        steps: [
          "Take \\(P(0, y)\\): \\(16 + (y - 1)^2 = 4 + (y - 5)^2\\).",
          "\\(16 + y^2 - 2y + 1 = 4 + y^2 - 10y + 25\\), so \\(8y = 12\\) and \\(y = 1.5\\).",
        ],
        answer: "(0, 1.5)",
      },
      selfCheckExample: {
        prompt: "Find a relation between x and y if \\(P(x, y)\\) is equidistant from \\((2, 0)\\) and \\((0, 2)\\).",
        steps: [
          "\\((x - 2)^2 + y^2 = x^2 + (y - 2)^2\\), so \\(-4x = -4y\\).",
        ],
        answer: "x = y",
      },
      practiceSet: [
        { prompt: "Find the point on the x-axis equidistant from \\((1, 4)\\) and \\((7, 2)\\).", answer: "(x − 1)² + 16 = (x − 7)² + 4: x = 3, so (3, 0)" },
        { prompt: "\\(Q(0, 2)\\) is equidistant from \\(P(4, -1)\\) and \\(R(x, 5)\\). Find x.", answer: "x² + 9 = 25: x = ±4" },
      ],
      pyqExampleId: "41f57991-c231-44e9-b7e9-2a69f828e622",
      traps: [
        {
          title: "Dropping one of two values",
          body: "When the unknown is squared, as in x² = 16, both x = 4 and x = −4 are answers (board 2023).",
        },
        {
          title: "Stopping at the relation",
          body: "'Prove that the abscissa is 2 more than the ordinate' means the relation must come out as x − y = 2, written in that form (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-unknown",
      name: "An unknown from a given distance",
      intuition:
        "Write the distance formula with the unknown in it, set it equal to the given distance, and square both sides. A squared unknown usually means two answers.",
      definition:
        "- Square both sides: \\((x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2\\).\n" +
        "- Solve the quadratic; keep **both** roots unless the question rules one out.\n" +
        "- Points on the x-axis at distance \\(d\\) from \\(A\\): take \\((x, 0)\\).\n" +
        "- A circle's centre given in terms of a letter: the distance to a point on it equals the radius.",
      formula: {
        label: "Given distance",
        latex: "(x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2",
      },
      authoredExample: {
        prompt: "Find the values of \\(y\\) for which the distance between \\((1, -2)\\) and \\((7, y)\\) is 10.",
        steps: [
          "\\(36 + (y + 2)^2 = 100\\), so \\((y + 2)^2 = 64\\).",
          "\\(y + 2 = \\pm 8\\): \\(y = 6\\) or \\(y = -10\\).",
        ],
        answer: "y = 6 or −10",
      },
      selfCheckExample: {
        prompt: "Find the points on the x-axis 5 units from \\((2, 3)\\).",
        steps: [
          "\\((x - 2)^2 + 9 = 25\\), so \\(x - 2 = \\pm 4\\).",
        ],
        answer: "(6, 0) and (−2, 0)",
      },
      practiceSet: [
        { prompt: "The distance between \\((2, p)\\) and \\((-1, 0)\\) is 5. Find p.", answer: "±4" },
        { prompt: "The distance between \\((x, 4)\\) and \\((3, 4)\\) is 9. Find x.", answer: "12 or −6" },
      ],
      pyqExampleId: "2e6ab4ff-cc80-41f1-9764-581f5f71c94b",
      traps: [
        {
          title: "One root only",
          body: "Distance 5 between (4, p) and (1, 0) gives p² = 16, so p = ±4; the options 4 and −4 alone are incomplete (board 2026 MCQ).",
        },
        {
          title: "Wrong sign inside the bracket",
          body: "|x − 3| = 15 gives x = 18 or x = −12, not 12 and −18 (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-shapes",
      name: "What shape do the points make?",
      intuition:
        "Find every side (and, for quadrilaterals, both diagonals). The pattern of equal lengths, and whether Pythagoras holds, names the shape.",
      definition:
        "- Work with **squared lengths** to avoid roots until the end.\n" +
        "- **Collinear:** the two shorter distances add up to the longest (or the points give no triangle).\n" +
        "- **Isosceles:** two equal sides. **Equilateral:** three. **Right-angled:** squares of two sides add to the square of the third.\n" +
        "- **Square:** four equal sides **and** equal diagonals. **Rhombus:** equal sides, unequal diagonals. **Rectangle:** opposite sides equal, equal diagonals. **Parallelogram:** opposite sides equal.\n" +
        "- Write the conclusion with the reason.",
      formula: {
        label: "Right angle",
        latex: "AB^2 + BC^2 = AC^2 \\Rightarrow \\angle B = 90^\\circ",
      },
      authoredExample: {
        prompt: "Show that \\(A(1, 1)\\), \\(B(5, 4)\\) and \\(C(2, 8)\\) form a right-angled isosceles triangle.",
        steps: [
          "\\(AB^2 = 16 + 9 = 25\\), \\(BC^2 = 9 + 16 = 25\\), \\(AC^2 = 1 + 49 = 50\\).",
          "\\(AB = BC = 5\\): isosceles. \\(AB^2 + BC^2 = 50 = AC^2\\): right angle at B.",
        ],
        answer: "Right-angled at B, with AB = BC",
      },
      selfCheckExample: {
        prompt: "Are \\((0, 0)\\), \\((3, 4)\\) and \\((6, 8)\\) collinear?",
        steps: [
          "Distances 5, 5 and 10: \\(5 + 5 = 10\\).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "What triangle do \\((-3, 0)\\), \\((3, 0)\\), \\((0, 4)\\) form?", answer: "Isosceles: sides 6, 5, 5" },
        { prompt: "Do \\((1, 1)\\), \\((4, 1)\\), \\((4, 5)\\), \\((1, 5)\\) form a square?", answer: "No: sides 3, 4, 3, 4, a rectangle" },
        { prompt: "Perimeter of the triangle with vertices \\((0, 0)\\), \\((3, 0)\\), \\((0, 3)\\)?", answer: "6 + 3√2" },
      ],
      pyqExampleId: "108f7eb3-d293-4a3e-8bfd-7147c6d39bd9",
      traps: [
        {
          title: "Calling two equal sides equilateral",
          body: "(−4, 0), (4, 0), (0, 3) give sides 8, 5, 5: isosceles, not equilateral or right-angled (board 2023 MCQ; the 2025 one with (0, 4) works the same way).",
        },
        {
          title: "Equal sides are not enough for a square",
          body: "A rhombus also has four equal sides; check the diagonals are equal too before calling it a square (NCERT).",
        },
      ],
    },
  ],
};
