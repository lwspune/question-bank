import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_EQUATION_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "A line in space is fixed by one point on it and one direction; the vector form adds a multiple of the direction to the point, and the Cartesian form sets three equal fractions.",
  whyItMatters:
    "5 questions: 1 in 2023, 3 in 2025 and 1 in 2026. Three are one-mark parts: the vector form of a given Cartesian line (2023), the vector line through two points (2025), and an MCQ on the line through (1, 2, 3) parallel to a given line (2025). Two are written answers: the line through a point perpendicular to two given lines (2025, question 19) and a line in both forms from a point and a direction (2026, question 16 OR).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-pointdir",
      name: "Point and direction: vector and Cartesian forms",
      intuition:
        "Stand at a known point and face along a known direction. Every point of the line is reached by walking some distance forward or back, and that distance is the parameter. Written with vectors, it is the point plus a multiple of the direction. Written with coordinates, the three walks along x, y and z must all use the same multiple, so three fractions are equal.",
      definition:
        "- The line through the point with position vector \\(\\vec{a}\\) and parallel to \\(\\vec{b}\\) is \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), where \\(\\lambda\\) is any real number.\n" +
        "- If \\(\\vec{a} = x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}\\) and \\(\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\), the Cartesian form is \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- Going back: the numerators give the point (with the signs changed) and the denominators give the direction ratios.\n" +
        "- A line parallel to a given line keeps the given denominators and takes the new point.\n" +
        "- The coefficient of x, y and z in each numerator must be \\(+1\\) before you read anything.",
      formula: {
        label: "Vector and Cartesian equations of a line",
        latex: "\\vec{r} = (x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}) + \\lambda(a\\hat{i} + b\\hat{j} + c\\hat{k}),\\qquad \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
        symbols: [
          { symbol: "\\((x_1, y_1, z_1)\\)", meaning: "a point on the line" },
          { symbol: "\\(a, b, c\\)", meaning: "direction ratios of the line" },
          { symbol: "\\(\\lambda\\)", meaning: "the parameter, any real number" },
        ],
      },
      authoredExample: {
        prompt: "Find the vector and Cartesian equations of the line through \\((4, 0, -3)\\) parallel to \\(2\\hat{i} - 5\\hat{j} + \\hat{k}\\).",
        steps: [
          "\\(\\vec{a} = 4\\hat{i} - 3\\hat{k}\\) and \\(\\vec{b} = 2\\hat{i} - 5\\hat{j} + \\hat{k}\\).",
          "Vector form: \\(\\vec{r} = (4\\hat{i} - 3\\hat{k}) + \\lambda(2\\hat{i} - 5\\hat{j} + \\hat{k})\\).",
          "Cartesian form: the point is \\((4, 0, -3)\\) and the ratios are \\(2, -5, 1\\).",
          "\\(\\dfrac{x - 4}{2} = \\dfrac{y - 0}{-5} = \\dfrac{z + 3}{1}\\).",
        ],
        answer: "\\(\\vec{r} = (4\\hat{i} - 3\\hat{k}) + \\lambda(2\\hat{i} - 5\\hat{j} + \\hat{k})\\) and \\(\\dfrac{x - 4}{2} = \\dfrac{y}{-5} = \\dfrac{z + 3}{1}\\)",
      },
      selfCheckExample: {
        prompt: "Write the vector form of the line \\(\\dfrac{x + 2}{4} = \\dfrac{y - 1}{-3} = \\dfrac{z}{5}\\).",
        steps: ["The point is \\((-2, 1, 0)\\) and the direction is \\(4\\hat{i} - 3\\hat{j} + 5\\hat{k}\\)."],
        answer: "\\(\\vec{r} = (-2\\hat{i} + \\hat{j}) + \\lambda(4\\hat{i} - 3\\hat{j} + 5\\hat{k})\\)",
      },
      practiceSet: [
        { prompt: "Find the Cartesian equation of the line through \\((0, 3, -1)\\) parallel to \\(\\dfrac{x - 7}{1} = \\dfrac{y + 2}{-4} = \\dfrac{z - 9}{2}\\).", answer: "\\(\\dfrac{x}{1} = \\dfrac{y - 3}{-4} = \\dfrac{z + 1}{2}\\)" },
        { prompt: "Write the Cartesian form of \\(\\vec{r} = (\\hat{i} + 6\\hat{k}) + \\lambda(3\\hat{i} - \\hat{j} + 2\\hat{k})\\).", answer: "\\(\\dfrac{x - 1}{3} = \\dfrac{y}{-1} = \\dfrac{z - 6}{2}\\)" },
      ],
      pyqExampleId: "e1ebf654-9301-401f-a9fa-9aa87fdb4604",
      traps: [
        {
          title: "Reading the sign of the point",
          body: "\\(\\dfrac{y + 7}{2}\\) means \\(y_1 = -7\\). Taking \\(+7\\) as the coordinate gives a line through the wrong point, and an MCQ always prints that option.",
        },
        {
          title: "Keeping the old point for a parallel line",
          body: "A parallel line borrows only the denominators of the given line. Its numerators come from the new point, so an option that copies the whole given line is the given line itself.",
        },
        {
          title: "A numerator like (2x − 1)",
          body: "Make the coefficient of x equal to 1 first: \\(\\dfrac{2x - 1}{3} = \\dfrac{x - \\frac{1}{2}}{\\frac{3}{2}}\\). The point has \\(x_1 = \\dfrac{1}{2}\\) and the ratio is \\(\\dfrac{3}{2}\\), not 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-twopoints",
      name: "The line through two points",
      intuition:
        "Two points fix a line. Use either point as the starting point, and the step from one point to the other as the direction. Nothing else is needed.",
      definition:
        "- Through the points with position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\): \\(\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})\\).\n" +
        "- In Cartesian form: \\(\\dfrac{x - x_1}{x_2 - x_1} = \\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{z - z_1}{z_2 - z_1}\\).\n" +
        "- A direction component can be 0. Write the term with 0 (or leave it out of the vector); in Cartesian form a 0 denominator means that coordinate stays fixed along the line.\n" +
        "- Check: putting \\(\\lambda = 0\\) gives the first point and \\(\\lambda = 1\\) gives the second.",
      formula: {
        label: "Line through two points",
        latex: "\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})",
      },
      authoredExample: {
        prompt: "Find the vector and Cartesian equations of the line through \\((-1, 2, 4)\\) and \\((3, 1, 6)\\).",
        steps: [
          "\\(\\vec{a} = -\\hat{i} + 2\\hat{j} + 4\\hat{k}\\) and \\(\\vec{b} - \\vec{a} = (3 + 1)\\hat{i} + (1 - 2)\\hat{j} + (6 - 4)\\hat{k} = 4\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
          "Vector form: \\(\\vec{r} = (-\\hat{i} + 2\\hat{j} + 4\\hat{k}) + \\lambda(4\\hat{i} - \\hat{j} + 2\\hat{k})\\).",
          "Cartesian form: \\(\\dfrac{x + 1}{4} = \\dfrac{y - 2}{-1} = \\dfrac{z - 4}{2}\\).",
          "Check: \\(\\lambda = 1\\) gives \\((3, 1, 6)\\).",
        ],
        answer: "\\(\\vec{r} = (-\\hat{i} + 2\\hat{j} + 4\\hat{k}) + \\lambda(4\\hat{i} - \\hat{j} + 2\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find a direction vector of the line through \\((5, 0, 2)\\) and \\((5, 3, -1)\\).",
        steps: ["\\((5 - 5)\\hat{i} + (3 - 0)\\hat{j} + (-1 - 2)\\hat{k}\\)."],
        answer: "\\(3\\hat{j} - 3\\hat{k}\\), or \\(\\hat{j} - \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the Cartesian equation of the line through \\((2, 2, 1)\\) and \\((4, -1, 1)\\).", answer: "\\(\\dfrac{x - 2}{2} = \\dfrac{y - 2}{-3} = \\dfrac{z - 1}{0}\\), which means \\(z = 1\\) all along the line" },
        { prompt: "Does \\((11, -1, 10)\\) lie on \\(\\vec{r} = (-\\hat{i} + 2\\hat{j} + 4\\hat{k}) + \\lambda(4\\hat{i} - \\hat{j} + 2\\hat{k})\\)?", answer: "Yes: \\(\\lambda = 3\\) gives \\((11, -1, 10)\\)" },
      ],
      pyqExampleId: "0e540df1-1458-47ba-9080-6384a376afba",
      traps: [
        {
          title: "Using the second point as the direction",
          body: "The direction is the difference \\(\\vec{b} - \\vec{a}\\), not \\(\\vec{b}\\). A line through \\((1, 0, 2)\\) and \\((4, 1, 3)\\) runs along \\(3\\hat{i} + \\hat{j} + \\hat{k}\\), not along \\(4\\hat{i} + \\hat{j} + 3\\hat{k}\\).",
        },
        {
          title: "Leaving out the parameter",
          body: "\\(\\vec{r} = \\vec{a} + (\\vec{b} - \\vec{a})\\) is a single point. The \\(\\lambda\\) in front of the direction is what makes it a whole line, and the very short answer loses its mark without it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-perpboth",
      name: "A line perpendicular to two given lines",
      intuition:
        "The cross product of two vectors is perpendicular to both of them. So the line you want runs along the cross product of the two given directions. Put that direction through the given point and the line is done.",
      definition:
        "The steps a full written answer shows, one a line:\n" +
        "- Read the directions \\(\\vec{b_1}\\) and \\(\\vec{b_2}\\) from the denominators of the two given lines.\n" +
        "- Find \\(\\vec{b_1} \\times \\vec{b_2}\\) by the determinant, minding the minus sign of the \\(\\hat{j}\\) term.\n" +
        "- Divide out any common factor; a multiple of a direction is the same direction.\n" +
        "- Write \\(\\vec{r} = \\vec{a} + \\lambda(\\vec{b_1} \\times \\vec{b_2})\\) with the given point \\(\\vec{a}\\).\n" +
        "- Check: the dot product of your direction with each of \\(\\vec{b_1}\\) and \\(\\vec{b_2}\\) is 0.",
      formula: {
        label: "Direction perpendicular to both b₁ and b₂",
        latex: "\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = (b_1c_2 - c_1b_2)\\hat{i} - (a_1c_2 - c_1a_2)\\hat{j} + (a_1b_2 - b_1a_2)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find the vector equation of the line through \\((2, -1, 3)\\) perpendicular to both \\(\\dfrac{x - 1}{1} = \\dfrac{y + 3}{2} = \\dfrac{z}{1}\\) and \\(\\dfrac{x + 2}{3} = \\dfrac{y - 5}{1} = \\dfrac{z - 4}{-1}\\).",
        steps: [
          "\\(\\vec{b_1} = \\hat{i} + 2\\hat{j} + \\hat{k}\\) and \\(\\vec{b_2} = 3\\hat{i} + \\hat{j} - \\hat{k}\\).",
          "\\(\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & 1 \\\\ 3 & 1 & -1 \\end{vmatrix} = (-2 - 1)\\hat{i} - (-1 - 3)\\hat{j} + (1 - 6)\\hat{k} = -3\\hat{i} + 4\\hat{j} - 5\\hat{k}\\).",
          "Check: \\(-3 + 8 - 5 = 0\\) and \\(-9 + 4 + 5 = 0\\).",
          "The line: \\(\\vec{r} = (2\\hat{i} - \\hat{j} + 3\\hat{k}) + \\lambda(-3\\hat{i} + 4\\hat{j} - 5\\hat{k})\\).",
        ],
        answer: "\\(\\vec{r} = (2\\hat{i} - \\hat{j} + 3\\hat{k}) + \\lambda(-3\\hat{i} + 4\\hat{j} - 5\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\vec{b_1} \\times \\vec{b_2}\\) for \\(\\vec{b_1} = \\hat{i} + \\hat{j}\\) and \\(\\vec{b_2} = \\hat{j} + \\hat{k}\\).",
        steps: ["\\(\\hat{i}(1 \\cdot 1 - 0 \\cdot 1) - \\hat{j}(1 \\cdot 1 - 0 \\cdot 0) + \\hat{k}(1 \\cdot 1 - 1 \\cdot 0)\\)."],
        answer: "\\(\\hat{i} - \\hat{j} + \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Show that the direction \\(1, 1, -1\\) is perpendicular to both \\(2, -1, 1\\) and \\(1, 0, 1\\).", answer: "\\(2 - 1 - 1 = 0\\) and \\(1 + 0 - 1 = 0\\)" },
        { prompt: "Find the line through the origin perpendicular to both the x-axis and the y-axis.", answer: "\\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), so \\(\\vec{r} = \\lambda\\hat{k}\\), the z-axis" },
      ],
      pyqExampleId: "6e1f4d1e-2776-404b-b990-62c5d5771a30",
      traps: [
        {
          title: "Adding the two directions",
          body: "\\(\\vec{b_1} + \\vec{b_2}\\) is not perpendicular to either line. Only the cross product gives a direction at right angles to both; finish with the two dot-product checks to be sure.",
        },
        {
          title: "Worrying about a common factor",
          body: "A cross product such as \\(10\\hat{i} - 5\\hat{j} + 15\\hat{k}\\) may be written \\(2\\hat{i} - \\hat{j} + 3\\hat{k}\\). Both give the same line, and the smaller numbers cut later slips.",
        },
      ],
    },
  ],
};
