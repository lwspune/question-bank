import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DT_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Area of a Triangle",
  oneLineDefinition:
    "Put the three vertices of a triangle into a determinant, one vertex per row with 1 in the last column; half its size, ignoring the sign, is the area, and a value of 0 means the points lie on one line.",
  whyItMatters:
    "4 questions, all 2-mark Part B answers, one in every paper. Three asked for the equation of the line through two points using determinants (2024, 2025 and 2026 Exam 1; the 2025 and 2026 papers used the same two points), and 2026 Exam 2 asked for the area of a triangle with three given vertices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamdt-area",
      name: "Area of a triangle and collinear points",
      intuition:
        "List the corners in a determinant, one per row, each followed by a 1. What you get after expanding is double the area, with a sign that only records the order in which the corners were listed. So throw the sign away and halve. If the corners sit on a straight line, the triangle is flat and the value is 0.",
      definition:
        "- For corners \\((x_1, y_1), (x_2, y_2), (x_3, y_3)\\), the area is half of \\(D = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\), with any minus sign removed.\n" +
        "- An area can never be negative, which is why only the size of \\(D\\) counts.\n" +
        "- If the area is known and one corner holds an unknown, write \\(D = +2 \\times \\text{area}\\) and \\(D = -2 \\times \\text{area}\\) as two separate equations: expect two answers.\n" +
        "- Points on one straight line (**collinear**) form a triangle of zero area, so \\(D = 0\\) for them.\n" +
        "- Finish with the unit, square units.",
      formula: {
        label: "Area of a triangle",
        latex: "\\text{Area} = \\tfrac{1}{2}\\,|D|, \\qquad D = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Using determinants, find the area of the triangle with vertices \\((-2, 1)\\), \\((3, 4)\\) and \\((5, -1)\\).",
        steps: [
          "\\(D = \\begin{vmatrix} -2 & 1 & 1 \\\\ 3 & 4 & 1 \\\\ 5 & -1 & 1 \\end{vmatrix}\\).",
          "Along \\(R_1\\): \\(-2(4 + 1) - 1(3 - 5) + 1(-3 - 20)\\).",
          "\\(= -10 + 2 - 23 = -31\\).",
          "Area \\(= \\dfrac{1}{2} \\times 31\\), using the size of \\(D\\) only.",
        ],
        answer: "\\(\\dfrac{31}{2} = 15.5\\) square units",
      },
      selfCheckExample: {
        prompt: "Using determinants, show that the points \\((0, 5)\\), \\((2, 9)\\) and \\((-1, 3)\\) are collinear.",
        steps: ["\\(\\begin{vmatrix} 0 & 5 & 1 \\\\ 2 & 9 & 1 \\\\ -1 & 3 & 1 \\end{vmatrix} = 0 - 5(2 + 1) + 1(6 + 9)\\)."],
        answer: "The value is 0, so the three points lie on one line",
      },
      practiceSet: [
        { prompt: "The triangle with vertices \\((k, 2)\\), \\((7, 2)\\) and \\((3, 6)\\) has area 10 square units. Find \\(k\\).", answer: "\\(\\frac{1}{2}(28 - 4k) = \\pm 10\\), so \\(k = 2\\) or \\(k = 12\\)" },
      ],
      pyqExampleId: "384335f8-6875-460b-bb28-03a4ff5af19a",
      traps: [
        {
          title: "Reporting a minus sign",
          body: "Suppose \\(D = -31\\). The triangle still has area \\(\\dfrac{31}{2}\\) square units; a final answer with a minus in front loses the mark.",
        },
        {
          title: "Leaving out the half",
          body: "\\(D\\) is double the area. Put \\(\\dfrac{1}{2}\\) at the start of your working so it cannot slip away by the last line.",
        },
        {
          title: "Only one value of k",
          body: "A known area allows \\(D\\) to be positive or negative. Students who solve \\(D = +2 \\times \\text{area}\\) and stop have found half the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-line",
      name: "Equation of the line through two points",
      intuition:
        "Take a general point (x, y) on the line through the two given points. Together they make a triangle squashed flat, with no area. So the determinant of all three is 0, and opening it up hands you the equation of the line.",
      definition:
        "- Call any point of the required line \\((x, y)\\); the line passes through \\((x_1, y_1)\\) and \\((x_2, y_2)\\).\n" +
        "- These three points lie on one line, hence \\(\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0\\).\n" +
        "- Open it along the top row, then cancel any number common to every term.\n" +
        "- Test: both given points have to satisfy what you end with.",
      formula: {
        label: "Line through two points",
        latex: "\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0",
      },
      authoredExample: {
        prompt: "With determinants, find the line joining \\((2, -1)\\) and \\((4, 5)\\).",
        steps: [
          "Take \\((x, y)\\) on the line; the three points lie on one line: \\(\\begin{vmatrix} x & y & 1 \\\\ 2 & -1 & 1 \\\\ 4 & 5 & 1 \\end{vmatrix} = 0\\).",
          "Top row: \\(x(-1 - 5) - y(2 - 4) + 1(10 + 4) = 0\\).",
          "\\(-6x + 2y + 14 = 0\\). Dividing through by \\(-2\\): \\(3x - y - 7 = 0\\).",
          "Test \\((4, 5)\\): \\(12 - 5 - 7 = 0\\).",
        ],
        answer: "\\(3x - y - 7 = 0\\)",
      },
      selfCheckExample: {
        prompt: "With determinants, write the line joining the origin to \\((5, -2)\\).",
        steps: ["\\(\\begin{vmatrix} x & y & 1 \\\\ 0 & 0 & 1 \\\\ 5 & -2 & 1 \\end{vmatrix} = x(0 + 2) - y(0 - 5) + 0\\)."],
        answer: "\\(2x + 5y = 0\\)",
      },
      practiceSet: [
        { prompt: "With determinants, find the line joining \\((-1, 4)\\) and \\((2, 1)\\).", answer: "\\(3x + 3y - 9 = 0\\), that is \\(x + y = 3\\)" },
      ],
      pyqExampleId: "dbab37a8-fcb6-41e0-903f-f175b63e42a0",
      traps: [
        {
          title: "Setting it equal to an area",
          body: "For a line the determinant equals 0, never some other number: three points on a line enclose nothing.",
        },
        {
          title: "The minus sign on the y term",
          body: "Opening along the top row, the y term carries a minus: \\(-y(x_1 - x_2)\\). Give it a plus and the line you get fails the test with the given points.",
        },
      ],
    },
  ],
};
