import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DT_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Area of a Triangle",
  oneLineDefinition:
    "The area of a triangle is half the determinant made from its three vertices, each row x, y, 1, taken without its sign.",
  whyItMatters:
    "1 question: the OR of Q9 in 2025 asked the area of a triangle with vertices (1, 0), (6, 0) and (4, 3) using determinants. The same determinant also tests whether three points are collinear and gives the equation of a line through two points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmdt-area",
      name: "Area, collinear points and the line through two points",
      intuition:
        "Write each vertex as a row x, y, 1, expand, and halve. The sign only tells you which way round you listed the vertices, so the area is the value without its sign. Three points on one line make a triangle of no area, so their determinant is 0.",
      definition:
        "- Area of the triangle with vertices \\((x_1, y_1), (x_2, y_2), (x_3, y_3)\\): \\(\\Delta = \\dfrac{1}{2}\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\).\n" +
        "- Area is positive, so take the **absolute value** of the determinant.\n" +
        "- If the area is given, use **both** the positive and the negative value of the determinant: this usually gives two answers.\n" +
        "- Three points are **collinear** when this determinant is 0.\n" +
        "- The line through \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0\\), since any point \\((x, y)\\) on it forms a triangle of zero area.\n" +
        "- End with the unit: square units.",
      formula: {
        label: "Area of a triangle",
        latex: "\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|",
      },
      authoredExample: {
        prompt: "The triangle with vertices \\((k, 0)\\), \\((4, 0)\\) and \\((0, 2)\\) has area 4 square units. Find \\(k\\).",
        steps: [
          "\\(\\dfrac{1}{2}\\begin{vmatrix} k & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 0 & 2 & 1 \\end{vmatrix} = \\pm 4\\).",
          "Expand along \\(R_1\\): \\(k(0 - 2) - 0(4 - 0) + 1(8 - 0) = 8 - 2k\\).",
          "\\(\\dfrac{1}{2}(8 - 2k) = \\pm 4\\), so \\(8 - 2k = 8\\) or \\(8 - 2k = -8\\).",
          "\\(k = 0\\) or \\(k = 8\\).",
        ],
        answer: "\\(k = 0\\) or \\(k = 8\\)",
      },
      selfCheckExample: {
        prompt: "Are the points \\((1, 2)\\), \\((3, 6)\\) and \\((-2, -4)\\) collinear?",
        steps: ["\\(\\begin{vmatrix} 1 & 2 & 1 \\\\ 3 & 6 & 1 \\\\ -2 & -4 & 1 \\end{vmatrix} = 1(6 + 4) - 2(3 + 2) + 1(-12 + 12)\\)."],
        answer: "Yes, the determinant is 0",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if the points \\((2, 3)\\), \\((4, k)\\) and \\((6, 7)\\) are collinear.", answer: "\\(20 - 4k = 0\\), so \\(k = 5\\)" },
        { prompt: "Using determinants, find the equation of the line through \\((1, 2)\\) and \\((3, 6)\\).", answer: "\\(-4x + 2y = 0\\), that is \\(y = 2x\\)" },
      ],
      pyqExampleId: "09a1adb5-34bb-4fd3-9c20-deef265a7235",
      traps: [
        {
          title: "A negative area",
          body: "If the determinant comes out \\(-20\\), the area is \\(\\dfrac{1}{2} \\times 20 = 10\\) square units. An area is never written as a negative number.",
        },
        {
          title: "Only one value of k",
          body: "When the area is given, the determinant can be plus or minus twice that area. Solving with the plus sign alone loses the second answer.",
        },
        {
          title: "Forgetting the half",
          body: "The determinant is twice the area. Write the \\(\\dfrac{1}{2}\\) in the first line so it is not lost at the end.",
        },
      ],
    },
  ],
};
