import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula and Its Uses",
  oneLineDefinition:
    "The distance between P(x₁, y₁) and Q(x₂, y₂) is the square root of (x₂ − x₁) squared plus (y₂ − y₁) squared; with it we test collinear points, name triangles and quadrilaterals, and find a point equidistant from others.",
  whyItMatters:
    "51 questions, twelve of them from board papers. The board asked the distance of a point from the origin as an MCQ in 2020 and 2025, collinearity by distances in 2019, 2023 and 2025, a point at the other end of a segment parallel to an axis in 2022 and 2024, and the textbook's distance between P(−1, 1) and Q(5, −7) in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgcg-axis-distance",
      name: "Distance on a number line, on an axis, or parallel to an axis",
      intuition:
        "When two points share one co-ordinate, the segment runs straight along one direction. Its length is just the difference of the other co-ordinate, bigger minus smaller.",
      definition:
        "- On a number line, if \\(x_1\\) and \\(x_2\\) are the co-ordinates of A and B and \\(x_2 > x_1\\), then \\(d(A, B) = x_2 - x_1\\).\n" +
        "- Book example: P, Q, R at \\(-1\\), \\(-5\\) and 4 give \\(d(P, Q) = (-1) - (-5) = 4\\) and \\(d(Q, R) = 4 - (-5) = 9\\).\n" +
        "- **Seg AB parallel to the X-axis:** the \\(y\\) co-ordinates are equal and \\(d(A, B) = x_2 - x_1\\) (with \\(x_2 > x_1\\)).\n" +
        "- **Seg PQ parallel to the Y-axis:** the \\(x\\) co-ordinates are equal and \\(d(P, Q) = y_2 - y_1\\) (with \\(y_2 > y_1\\)).",
      formula: {
        label: "Along one direction",
        latex: "d(A, B) = x_2 - x_1 \\quad (x_2 > x_1)",
      },
      authoredExample: {
        prompt: "Points A(−4, 6) and B(7, 6) are given. Show that seg AB is parallel to the X-axis and find AB.",
        steps: [
          "Both points have \\(y = 6\\), so seg AB is parallel to the X-axis.",
          "\\(d(A, B) = x_2 - x_1 = 7 - (-4) = 11\\)",
        ],
        answer: "AB = 11 units",
      },
      selfCheckExample: {
        prompt: "Find the distance between C(2, −8) and D(2, 5).",
        steps: [
          "Equal \\(x\\) co-ordinates, so seg CD is parallel to the Y-axis.",
          "\\(d(C, D) = 5 - (-8) = 13\\)",
        ],
        answer: "13 units",
      },
      practiceSet: [
        { prompt: "On a number line, A is at \\(-7\\) and B is at 2. Find \\(d(A, B)\\).", answer: "\\(2 - (-7) = 9\\)" },
        { prompt: "Find the distance between L(−6, 0) and M(−1, 0).", answer: "\\(-1 - (-6) = 5\\) units" },
        { prompt: "Seg PQ is parallel to the Y-axis, P is \\((4, -2)\\), PQ = 6 and Q is above P. Find Q.", answer: "\\((4, 4)\\)" },
      ],
      pyqExampleId: "4965421c-ead9-484d-930f-9c01e4c882be",
      traps: [
        {
          title: "A negative length from negative co-ordinates",
          body: "From \\(-5\\) to \\(-1\\) the distance is \\((-1) - (-5) = 4\\), not \\(-6\\). Take the larger co-ordinate minus the smaller, and a distance is never negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-distance-formula",
      name: "The distance formula",
      intuition:
        "Join the two points and draw lines parallel to the axes to make a right angled triangle. The legs are the differences of the co-ordinates, and Pythagoras gives the slanting side.",
      definition:
        "- For P\\((x_1, y_1)\\) and Q\\((x_2, y_2)\\): \\(d(P, Q) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- The order of subtraction does not matter, because \\((x_2 - x_1)^2 = (x_1 - x_2)^2\\).\n" +
        "- Distance from the origin: \\(d(O, P) = \\sqrt{x^2 + y^2}\\).\n" +
        "- Write \\(x_1, y_1, x_2, y_2\\) first, then substitute with every negative number in brackets.",
      formula: {
        label: "Distance formula",
        latex: "d(P, Q) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
      },
      authoredExample: {
        prompt: "Find the distance between A(1, −2) and B(6, 10).",
        steps: [
          "\\(x_1 = 1,\\; y_1 = -2,\\; x_2 = 6,\\; y_2 = 10\\)",
          "\\(d(A, B) = \\sqrt{(6 - 1)^2 + [10 - (-2)]^2}\\)",
          "\\(= \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\)",
        ],
        answer: "AB = 13 units",
      },
      selfCheckExample: {
        prompt: "Find the distance of R(−9, 12) from the origin.",
        steps: [
          "\\(d(O, R) = \\sqrt{(-9)^2 + 12^2}\\)",
          "\\(= \\sqrt{81 + 144} = \\sqrt{225} = 15\\)",
        ],
        answer: "15 units",
      },
      practiceSet: [
        { prompt: "Find the distance between R(3, −1) and S(−3, 7).", answer: "\\(\\sqrt{36 + 64} = 10\\)" },
        { prompt: "Find the distance between \\((a, 2a)\\) and \\((-2a, -2a)\\).", answer: "\\(\\sqrt{9a^2 + 16a^2} = 5a\\)" },
        { prompt: "Find the distance between \\((2, 2)\\) and \\((5, 6)\\).", answer: "\\(\\sqrt{9 + 16} = 5\\)" },
      ],
      pyqExampleId: "dfdf7cdf-a0d5-4001-b50c-ec6d78156b8a",
      traps: [
        {
          title: "Losing a minus sign inside the square",
          body: "\\(10 - (-2) = 12\\), not 8. Put every negative co-ordinate in brackets before subtracting.",
        },
        {
          title: "A negative answer to a distance MCQ",
          body: "A distance is a square root, so it is never negative. An option such as \\(-5\\) can be struck out at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-shapes",
      name: "Collinear points, and the type of a triangle or quadrilateral",
      intuition:
        "Three points lie on one line exactly when the two short distances add up to the long one. For shapes, compare the sides (and the diagonals) you have measured.",
      definition:
        "- **Collinear:** if the sum of any two of \\(d(A, B)\\), \\(d(B, C)\\), \\(d(A, C)\\) equals the third, the points are collinear. If not, they form a triangle.\n" +
        "- To compare roots, square both sides: is \\((\\sqrt{100})^2\\) equal to \\((\\sqrt{10} + \\sqrt{90})^2\\)?\n" +
        "- **Triangle:** all sides equal: equilateral; two equal: isosceles; all different: scalene; square of the longest side = sum of squares of the other two: right angled.\n" +
        "- **Quadrilateral:** both pairs of opposite sides equal: parallelogram; all four sides equal: rhombus; opposite sides equal and diagonals equal: rectangle; all sides equal and diagonals equal: square.\n" +
        "- A parallelogram can also be shown by the midpoints of the two diagonals being the same point (the diagonals bisect each other).",
      formula: {
        label: "Collinear test",
        latex: "d(A, B) + d(B, C) = d(A, C) \\Rightarrow A, B, C \\text{ collinear}",
      },
      authoredExample: {
        prompt: "Show that A(1, 1), B(4, 5) and C(7, 9) are collinear.",
        steps: [
          "\\(d(A, B) = \\sqrt{3^2 + 4^2} = 5\\)",
          "\\(d(B, C) = \\sqrt{3^2 + 4^2} = 5\\)",
          "\\(d(A, C) = \\sqrt{6^2 + 8^2} = 10\\)",
          "\\(d(A, B) + d(B, C) = 5 + 5 = 10 = d(A, C)\\)",
          "\\(\\therefore\\) points A, B, C are collinear.",
        ],
        answer: "AB + BC = AC, so A, B, C are collinear",
      },
      selfCheckExample: {
        prompt: "What type of triangle do P(0, 0), Q(6, 0) and R(3, 4) form?",
        steps: [
          "\\(PQ = 6\\), \\(QR = \\sqrt{9 + 16} = 5\\), \\(PR = \\sqrt{9 + 16} = 5\\).",
          "\\(5 + 5 > 6\\), so a triangle is formed, and two sides are equal.",
        ],
        answer: "An isosceles triangle",
      },
      practiceSet: [
        { prompt: "Are L(0, 3), M(4, 0) and N(8, −3) collinear?", answer: "LM = 5, MN = 5, LN = 10 and 5 + 5 = 10: yes" },
        { prompt: "Show that A(0, 0), B(4, 0), C(4, 3), D(0, 3) form a rectangle.", answer: "AB = CD = 4, BC = DA = 3, and diagonals AC = BD = 5" },
        { prompt: "The sides of a triangle are \\(\\sqrt{8}\\), \\(\\sqrt{8}\\) and 4. Name the triangle.", answer: "Isosceles right angled, since \\(8 + 8 = 16 = 4^2\\)" },
      ],
      pyqExampleId: "e6c0036f-5c53-4247-aee9-7d5c56bfa105",
      traps: [
        {
          title: "Adding roots of different numbers",
          body: "\\(\\sqrt{10} + \\sqrt{90}\\) is not \\(\\sqrt{100}\\). Simplify each root (\\(\\sqrt{90} = 3\\sqrt{10}\\)) or square both sides before comparing.",
        },
        {
          title: "Calling a rhombus a square",
          body: "Four equal sides give a rhombus. It is a square only when the two diagonals are equal too, so find the diagonals before naming it.",
        },
        {
          title: "No conclusion",
          body: "End with the rule that decides it: 'the sum of two distances equals the third, so the points are collinear'. Equal numbers without that sentence lose the last mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-equidistant",
      name: "Equidistant points, circumcentres and unknown co-ordinates",
      intuition:
        "Equal distances have equal squares. Squaring removes the roots, and the square terms cancel, leaving a simple equation.",
      definition:
        "- P equidistant from A and B: \\(PA = PB\\), so \\(PA^2 = PB^2\\).\n" +
        "- A point on the X-axis is \\((x, 0)\\); a point on the Y-axis is \\((0, y)\\).\n" +
        "- **Circumcentre** of \\(\\triangle ABC\\): the point P equidistant from all three vertices. Use \\(PA^2 = PB^2\\) and \\(PB^2 = PC^2\\), then solve the two equations.\n" +
        "- **Unknown co-ordinate from a distance:** square the distance; a square equal to a number gives \\(\\pm\\), so there are usually two answers.",
      formula: {
        label: "Equidistant",
        latex: "PA = PB \\;\\Rightarrow\\; PA^2 = PB^2",
      },
      authoredExample: {
        prompt: "Find the point on the Y-axis which is equidistant from A(6, 5) and B(−4, 3).",
        steps: [
          "Let the point be P(0, y). \\(PA^2 = PB^2\\).",
          "\\((0 - 6)^2 + (y - 5)^2 = [0 - (-4)]^2 + (y - 3)^2\\)",
          "\\(36 + y^2 - 10y + 25 = 16 + y^2 - 6y + 9\\)",
          "\\(61 - 10y = 25 - 6y\\), so \\(4y = 36\\) and \\(y = 9\\).",
        ],
        answer: "P(0, 9)",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if the distance between A(1, 3) and B(\\(k\\), 7) is 5.",
        steps: [
          "\\((k - 1)^2 + (7 - 3)^2 = 25\\)",
          "\\((k - 1)^2 = 9\\), so \\(k - 1 = \\pm 3\\).",
        ],
        answer: "k = 4 or k = −2",
      },
      practiceSet: [
        { prompt: "Find the circumcentre of the triangle with vertices O(0, 0), A(6, 0) and B(0, 8).", answer: "\\((3, 4)\\)" },
        { prompt: "If \\((x, y)\\) is equidistant from \\((2, 0)\\) and \\((0, 2)\\), show that \\(y = x\\).", answer: "\\((x - 2)^2 + y^2 = x^2 + (y - 2)^2\\) gives \\(-4x = -4y\\), so \\(y = x\\)" },
        { prompt: "Find the point on the X-axis equidistant from \\((2, 3)\\) and \\((-4, 1)\\).", answer: "\\(\\left(-\\dfrac{1}{3}, 0\\right)\\)" },
      ],
      pyqExampleId: "36f38925-8120-4195-9184-e7dbb4a50b33",
      traps: [
        {
          title: "Keeping only one root",
          body: "\\((k - 1)^2 = 9\\) gives \\(k - 1 = 3\\) or \\(k - 1 = -3\\). Write both values unless the question rules one out.",
        },
        {
          title: "Taking the point on the wrong axis",
          body: "A point on the Y-axis is (0, y), with y unknown. Writing (y, 0) puts it on the X-axis and gives a wrong answer.",
        },
      ],
    },
  ],
};
