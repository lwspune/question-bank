import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CG_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Area of a Triangle, Collinear Points and Quadrilaterals",
  oneLineDefinition:
    "The area of the triangle with vertices (x₁, y₁), (x₂, y₂) and (x₃, y₃) is half the size of x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂); an area of 0 means the three points are collinear.",
  whyItMatters:
    "12 questions, the biggest page of the chapter: four in 2024, three in 2025 and five in 2026. Six are written answers: the area of a triangle from its vertices (2024, 2025 and 2026), the value of k for collinear points (2025), a proof that three points are collinear (2026) and the area of a quadrilateral (2026). The six MCQs are three triangles with a side on an axis, a rectangle, and two on collinear points. The present NCERT chapter dropped this section, but every Bihar paper from 2024 to 2026 still asked it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmcg-vertices",
      name: "Area of a triangle from its three vertices",
      intuition:
        "Multiply each x by the gap between the other two y values, going round the triangle in order. Add the three products and halve the size of the sum. Listing the vertices in another order can flip the sign, never the size.",
      definition:
        "- \\(\\text{Area} = \\dfrac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|\\).\n" +
        "- The y differences go round in a cycle: 2 minus 3, then 3 minus 1, then 1 minus 2.\n" +
        "- If the bracket comes out negative, take its size: an area is never negative.\n" +
        "- Write the answer in square units.\n" +
        "- The present NCERT chapter does not have this formula, but Bihar Board set it as a written answer in 2024, 2025 and 2026.",
      formula: {
        label: "Area of a triangle from its vertices",
        latex: "\\text{Area} = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle whose vertices are \\((-7, 2)\\), \\((4, -1)\\) and \\((1, 10)\\).",
        steps: [
          "Take \\((x_1, y_1) = (-7, 2)\\), \\((x_2, y_2) = (4, -1)\\) and \\((x_3, y_3) = (1, 10)\\).",
          "\\(x_1(y_2 - y_3) = -7(-1 - 10) = 77\\), \\(x_2(y_3 - y_1) = 4(10 - 2) = 32\\), \\(x_3(y_1 - y_2) = 1(2 + 1) = 3\\).",
          "Area \\(= \\dfrac{1}{2}\\left|77 + 32 + 3\\right| = \\dfrac{112}{2} = 56\\).",
        ],
        answer: "56 square units",
      },
      selfCheckExample: {
        prompt: "A triangle has corners \\((2, 7)\\), \\((-4, -1)\\) and \\((10, -2)\\). How much area does it enclose?",
        steps: [
          "\\(2(-1 + 2) + (-4)(-2 - 7) + 10(7 + 1) = 2 + 36 + 80 = 118\\).",
          "Area \\(= \\dfrac{1}{2} \\times 118 = 59\\).",
        ],
        answer: "59 square units",
      },
      practiceSet: [
        {
          prompt: "What is the area of the triangle whose corners are \\((1, 1)\\), \\((4, 2)\\) and \\((2, 7)\\)?",
          answer: "\\(\\dfrac{17}{2}\\) square units",
        },
        { prompt: "Find the area of the triangle with vertices \\((0, -2)\\), \\((4, 0)\\) and \\((-2, 5)\\).", answer: "16 square units" },
      ],
      pyqExampleId: "fc4dd177-b80d-472e-90bd-0c9a3fe69353",
      traps: [
        {
          title: "A negative area",
          body: "A bracket of \\(-30\\) still means an area of 15 square units: drop the minus sign, then halve.",
        },
        {
          title: "Breaking the cycle",
          body: "Each x is multiplied by the difference of the OTHER two y values, in the order \\(y_2 - y_3\\), \\(y_3 - y_1\\), \\(y_1 - y_2\\). Writing \\(y_1 - y_3\\) in the second term flips its sign and spoils the total.",
        },
        {
          title: "Forgetting the half",
          body: "The bracket is twice the area. A bracket of 44 means an area of 22 square units, not 44.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-axisside",
      name: "Quick areas when a side lies on an axis",
      intuition:
        "If two vertices lie on one axis, that side is a ready-made base, and the third vertex's distance from that axis is the height. Half of base times height is faster than the full formula, which is what a one-mark MCQ needs.",
      definition:
        "- Two vertices on the x-axis: the base is the difference of their x values, and the height is the size of the third vertex's y.\n" +
        "- Two vertices on the y-axis: the base is the difference of their y values, and the height is the size of the third vertex's x.\n" +
        "- Vertices \\((p, 0)\\), \\((0, 0)\\) and \\((0, q)\\), with \\(p\\) and \\(q\\) positive, make a right triangle with its legs on the axes: area \\(\\dfrac{1}{2}pq\\).\n" +
        "- A rectangle with sides along or parallel to the axes: area = length × breadth.",
      formula: {
        label: "Half base times height",
        latex: "\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\((-2, 0)\\), \\((5, 0)\\) and \\((1, -6)\\).",
        steps: [
          "Two vertices are on the x-axis, so the base is \\(5 - (-2) = 7\\).",
          "The height is the distance of \\((1, -6)\\) from the x-axis, which is 6.",
          "Area \\(= \\dfrac{1}{2} \\times 7 \\times 6 = 21\\).",
        ],
        answer: "21 square units",
      },
      selfCheckExample: {
        prompt: "Two corners of a triangle are \\((0, -2)\\) and \\((0, 9)\\), and the third is \\((-6, 1)\\). Find its area.",
        steps: [
          "Two vertices are on the y-axis, so the base is \\(9 - (-2) = 11\\).",
          "The height is the distance of \\((-6, 1)\\) from the y-axis, which is 6. Area \\(= \\dfrac{1}{2} \\times 11 \\times 6 = 33\\).",
        ],
        answer: "33 square units",
      },
      practiceSet: [
        { prompt: "Find the area of the triangle with vertices \\((0, 0)\\), \\((10, 0)\\) and \\((0, 3)\\).", answer: "15 square units" },
        {
          prompt: "Find the area of the rectangle with vertices \\(P(1, 1)\\), \\(Q(6, 1)\\), \\(R(6, 5)\\) and \\(S(1, 5)\\).",
          answer: "\\(5 \\times 4 = 20\\) square units",
        },
      ],
      pyqExampleId: "b3f96475-0408-4b95-88da-02a55540a612",
      traps: [
        {
          title: "A negative height",
          body: "For the vertex \\((2, -5)\\), the height from the x-axis is 5, not \\(-5\\). A length is never negative.",
        },
        {
          title: "Taking the wrong number as the height",
          body: "For \\((0, 1)\\), \\((0, 10)\\) and \\((6, 5)\\), the base on the y-axis is \\(10 - 1 = 9\\) and the height is 6, so the area is 27 square units. The 5 is not a length here.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-collinear",
      name: "Collinear points: area zero",
      intuition:
        "Three points on one straight line cannot make a triangle, so the triangle they form has no area. Setting the area to zero gives a test, or an equation for an unknown.",
      definition:
        "- Points \\(A\\), \\(B\\) and \\(C\\) are **collinear** when they lie on one line.\n" +
        "- **Test:** \\(x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) = 0\\). The \\(\\dfrac{1}{2}\\) can be dropped when the bracket is set to 0.\n" +
        "- **To prove** three points collinear, show the bracket is 0 and end with \"so the points are collinear\".\n" +
        "- **To find k:** put \\(k\\) into the bracket, set it equal to 0 and solve.\n" +
        "- The present NCERT chapter tests collinearity with distances instead: if \\(AB + BC = AC\\), the points are collinear. Either method answers the question.",
      formula: {
        label: "Condition for three collinear points",
        latex: "x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) if the points \\((2, -3)\\), \\((k, 1)\\) and \\((-1, 9)\\) are collinear.",
        steps: [
          "For collinear points the bracket of the area formula is 0.",
          "\\(2(1 - 9) + k(9 - (-3)) + (-1)(-3 - 1) = 0\\).",
          "\\(-16 + 12k + 4 = 0\\), so \\(12k = 12\\).",
        ],
        answer: "\\(k = 1\\)",
      },
      selfCheckExample: {
        prompt: "Find a relation between \\(a\\) and \\(b\\) if the points \\((a, b)\\), \\((0, 0)\\) and \\((3, -1)\\) are collinear.",
        steps: [
          "\\(a(0 - (-1)) + 0(-1 - b) + 3(b - 0) = 0\\).",
          "\\(a + 3b = 0\\).",
        ],
        answer: "\\(a + 3b = 0\\), that is \\(a = -3b\\)",
      },
      practiceSet: [
        {
          prompt: "Are the points \\((1, 4)\\), \\((3, 0)\\) and \\((4, -1)\\) collinear?",
          answer: "No. The bracket is \\(1 - 15 + 16 = 2\\), so they form a triangle of area 1 square unit.",
        },
        { prompt: "Find \\(m\\) if the points \\((-1, m)\\), \\((2, 1)\\) and \\((5, 7)\\) lie on one line.", answer: "\\(m = -5\\)" },
      ],
      pyqExampleId: "617f6423-def7-4a64-b382-37e6260e3ec5",
      traps: [
        {
          title: "A bracket that should be 0 but is not",
          body: "If the points are given as collinear and your bracket is not 0, a sign has slipped. Recheck each y difference, especially one that subtracts a negative.",
        },
        {
          title: "Stopping at the number",
          body: "A proof must end in words: \"the area is 0, so the points are collinear\". The number alone does not answer a \"prove that\" question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-quadarea",
      name: "Area of a quadrilateral",
      intuition:
        "Cut the quadrilateral along one diagonal into two triangles. Find each triangle's area with the vertex formula, then add the two areas.",
      definition:
        "- Name the vertices \\(A\\), \\(B\\), \\(C\\), \\(D\\) in order round the figure.\n" +
        "- Join the diagonal \\(AC\\): \\(\\text{ar}(ABCD) = \\text{ar}(ABC) + \\text{ar}(ACD)\\).\n" +
        "- Take the size of each triangle's bracket separately before adding.\n" +
        "- Keep the vertices in the order given. A diagonal joins opposite corners, \\(A\\) with \\(C\\) or \\(B\\) with \\(D\\).",
      formula: {
        label: "Quadrilateral split along AC",
        latex: "\\text{ar}(ABCD) = \\text{ar}(ABC) + \\text{ar}(ACD)",
      },
      authoredExample: {
        prompt: "Find the area of the quadrilateral whose vertices, in order, are \\(A(-2, 1)\\), \\(B(1, -2)\\), \\(C(9, 2)\\) and \\(D(2, 7)\\).",
        steps: [
          "Join the diagonal \\(AC\\).",
          "\\(\\text{ar}(ABC) = \\dfrac{1}{2}\\left|-2(-2 - 2) + 1(2 - 1) + 9(1 + 2)\\right| = \\dfrac{1}{2}\\left|8 + 1 + 27\\right| = 18\\).",
          "\\(\\text{ar}(ACD) = \\dfrac{1}{2}\\left|-2(2 - 7) + 9(7 - 1) + 2(1 - 2)\\right| = \\dfrac{1}{2}\\left|10 + 54 - 2\\right| = 31\\).",
          "\\(\\text{ar}(ABCD) = 18 + 31 = 49\\).",
        ],
        answer: "49 square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the quadrilateral whose vertices, in order, are \\((0, 0)\\), \\((9, 0)\\), \\((7, 2)\\) and \\((0, 2)\\).",
        steps: [
          "Triangle with \\((0, 0)\\), \\((9, 0)\\), \\((7, 2)\\): \\(\\dfrac{1}{2}\\left|0 + 9(2 - 0) + 7(0 - 0)\\right| = 9\\).",
          "Triangle with \\((0, 0)\\), \\((7, 2)\\), \\((0, 2)\\): \\(\\dfrac{1}{2}\\left|0 + 7(2 - 0) + 0\\right| = 7\\). Total \\(9 + 7 = 16\\).",
        ],
        answer: "16 square units",
      },
      practiceSet: [
        {
          prompt: "Find the area of the quadrilateral whose vertices, in order, are \\((2, 1)\\), \\((9, 1)\\), \\((9, 10)\\) and \\((2, 10)\\).",
          answer: "63 square units",
        },
        {
          prompt: "Find the area of the rhombus whose vertices, in order, are \\((2, 10)\\), \\((9, 9)\\), \\((16, 10)\\) and \\((9, 11)\\).",
          answer: "14 square units",
        },
      ],
      pyqExampleId: "025603ac-bc68-4c7a-92d6-8595e67b234e",
      traps: [
        {
          title: "Adding signed brackets",
          body: "If one triangle's bracket is \\(-18\\) and the other's is \\(22\\), the areas are 9 and 11, so the total is 20. Adding the brackets first gives \\(\\dfrac{4}{2} = 2\\), which is wrong.",
        },
        {
          title: "Splitting along a side",
          body: "Split along a diagonal, which joins opposite corners (\\(AC\\) or \\(BD\\)). A side such as \\(AB\\) does not cut the figure into two triangles.",
        },
      ],
    },
  ],
};
