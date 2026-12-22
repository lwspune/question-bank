import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DT_TRIANGLE_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Area of a Triangle",
  oneLineDefinition:
    "The area of a triangle is half of the determinant whose rows are x, y, 1 for its three vertices, taken as a positive number; three points are collinear when it is 0.",
  whyItMatters:
    "3 questions, and each was Q7 of its paper: show that (a, b + c), (b, c + a) and (c, a + b) are collinear (2023), and find the area of the triangle with vertices (3, 0), (4, 2), (5, 1) (2025) and with vertices (1, 0), (6, 0), (4, 3) (2026). Every recent paper set this determinant once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmdt-triarea",
      name: "Area of a triangle from its vertices",
      intuition:
        "Put each vertex in a row as x, y, 1, expand and halve. The sign only shows the order in which the vertices were listed, so the area is the value without its sign.",
      definition:
        "- For vertices \\((x_1, y_1), (x_2, y_2), (x_3, y_3)\\): \\(\\Delta = \\dfrac{1}{2}\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\).\n" +
        "- An area is positive, so take the **absolute value** at the end.\n" +
        "- If the area is given and a vertex holds \\(k\\), set the half-determinant equal to **plus and minus** the area. Both equations can give a value of \\(k\\).\n" +
        "- Write the answer with its unit: square units.",
      formula: {
        label: "Area of a triangle",
        latex: "\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\((-2, 1)\\), \\((3, 4)\\) and \\((2, -1)\\).",
        steps: [
          "\\(\\Delta = \\dfrac{1}{2}\\begin{vmatrix} -2 & 1 & 1 \\\\ 3 & 4 & 1 \\\\ 2 & -1 & 1 \\end{vmatrix}\\).",
          "Along \\(R_1\\): \\(-2(4 + 1) - 1(3 - 2) + 1(-3 - 8) = -10 - 1 - 11 = -22\\).",
          "\\(\\Delta = \\dfrac{1}{2}(-22) = -11\\). Take the absolute value.",
        ],
        answer: "11 square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle with vertices \\((0, 0)\\), \\((4, 0)\\) and \\((0, 7)\\).",
        steps: ["\\(\\dfrac{1}{2}\\begin{vmatrix} 0 & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 0 & 7 & 1 \\end{vmatrix} = \\dfrac{1}{2}(28)\\)."],
        answer: "14 square units",
      },
      practiceSet: [
        { prompt: "Find the area of the triangle with vertices \\((1, -1)\\), \\((2, 3)\\) and \\((-3, 2)\\).", answer: "\\(\\dfrac{1}{2}(1 + 5 + 13) = \\dfrac{19}{2}\\) square units" },
        { prompt: "The triangle with vertices \\((-1, 2)\\), \\((k, 0)\\) and \\((3, 4)\\) has area 6 square units. Find \\(k\\).", answer: "\\(\\dfrac{1}{2}(10 + 2k) = \\pm 6\\), so \\(k = 1\\) or \\(k = -11\\)" },
      ],
      pyqExampleId: "d351f5ae-cf47-4e03-a60f-191444ea5263",
      traps: [
        {
          title: "Writing a negative area",
          body: "A determinant of \\(-30\\) means an area of \\(\\dfrac{1}{2} \\times 30 = 15\\) square units. Stop at \\(-15\\) and the last mark is gone.",
        },
        {
          title: "The half left out",
          body: "The determinant is twice the area. Write \\(\\dfrac{1}{2}\\) in front from the first line, so it cannot drop off at the end.",
        },
        {
          title: "One value of k",
          body: "With the area given, solve with \\(+\\) and with \\(-\\). Using only the plus sign loses the second vertex, and the question expects both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmdt-collinear",
      name: "Collinear points and the line through two points",
      intuition:
        "Three points on one straight line enclose no area, so their determinant is 0. Turn this round: a point (x, y) lies on the line through two given points exactly when the three of them make that determinant 0.",
      definition:
        "- \\((x_1, y_1), (x_2, y_2), (x_3, y_3)\\) are **collinear** when \\(\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = 0\\).\n" +
        "- With letters, a column operation is quicker than expanding: when \\(C_1 + C_2\\) gives the same sum in every row, that column becomes a multiple of \\(C_3\\) and the determinant is 0.\n" +
        "- The line through \\((x_1, y_1)\\) and \\((x_2, y_2)\\) is \\(\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0\\).\n" +
        "- End a collinear proof with the sentence: the area is 0, so the points are collinear.",
      formula: {
        label: "Condition for three collinear points",
        latex: "\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = 0",
      },
      authoredExample: {
        prompt: "Show that the points \\((1, -1)\\), \\((3, 3)\\) and \\((-2, -7)\\) are collinear.",
        steps: [
          "Area \\(= \\dfrac{1}{2}\\begin{vmatrix} 1 & -1 & 1 \\\\ 3 & 3 & 1 \\\\ -2 & -7 & 1 \\end{vmatrix}\\).",
          "Along \\(R_1\\): \\(1(3 + 7) + 1(3 + 2) + 1(-21 + 6) = 10 + 5 - 15 = 0\\).",
          "The area is 0, so the three points lie on one line.",
        ],
        answer: "The determinant is 0, so the points are collinear",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if \\((k, 2)\\), \\((1, 4)\\) and \\((3, 8)\\) are collinear.",
        steps: ["\\(\\begin{vmatrix} k & 2 & 1 \\\\ 1 & 4 & 1 \\\\ 3 & 8 & 1 \\end{vmatrix} = -4k + 4 - 4 = -4k = 0\\)."],
        answer: "\\(k = 0\\)",
      },
      practiceSet: [
        { prompt: "Using a determinant, find the equation of the line through \\((2, 1)\\) and \\((4, 7)\\).", answer: "\\(-6x + 2y + 10 = 0\\), that is \\(y = 3x - 5\\)" },
        { prompt: "Are the points \\((0, 3)\\), \\((2, 0)\\) and \\((4, -3)\\) collinear?", answer: "Yes: the determinant is \\(0 - 3(2 - 4) + (-6) = 0\\)" },
      ],
      pyqExampleId: "e4716bcc-0fe7-4884-bc1e-943c08ab5cdb",
      traps: [
        {
          title: "Expanding a letter determinant in full",
          body: "With letters in every entry, a full expansion runs to many terms and one slip spoils it. Look first for a column sum that is the same in every row; one operation then shows the determinant is 0.",
        },
        {
          title: "A proof with no conclusion",
          body: "Getting 0 is not the end of the answer. Write the last line: the area is 0, so the points are collinear.",
        },
      ],
    },
  ],
};
