import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Determinant and its Properties",
  title: "Determinant and its Properties",
  oneLineDefinition:
    "A determinant is the single number worked out from a square matrix: ad − bc for a 2 by 2, and an expansion along a row or column for a 3 by 3.",
  whyItMatters:
    "6 questions: four from 2023 and one each from 2024 and 2025. Four are one-mark objective parts: two 2 by 2 equations to solve for x (2023 and 2025), the value of the rotation determinant with cos θ and sin θ (a 2024 blank) and the value of |5A| for a 2 by 2 matrix (2023). The other two are the 2023 written question and its OR, both done with row and column operations: prove that a determinant equals (a + b + c)³, or solve a determinant equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmdt-value",
      name: "Finding the value of a determinant",
      intuition:
        "A 2 by 2 determinant is one cross multiplication: the product down the main diagonal minus the product down the other diagonal. A 3 by 3 is three such small determinants, one for each entry of the row you expand along, with the signs plus, minus, plus.",
      definition:
        "- \\(\\begin{vmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}\\).\n" +
        "- A 3 by 3 is expanded along a row: each entry times the 2 by 2 determinant left when its own row and column are struck out, with the sign \\((-1)^{i + j}\\).\n" +
        "- The signs make a chessboard: \\(+, -, +\\) along row 1, \\(-, +, -\\) along row 2.\n" +
        "- Expanding along any row or column gives the same value, so pick the one with the most zeros.\n" +
        "- An equation such as \\(\\begin{vmatrix} x & 2 \\\\ 8 & x \\end{vmatrix} = 0\\) becomes an ordinary equation, here \\(x^2 - 16 = 0\\). A square gives two roots: keep both.",
      formula: {
        label: "2 by 2 and 3 by 3 determinants",
        latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc, \\qquad \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = a_1(b_2c_3 - b_3c_2) - a_2(b_1c_3 - b_3c_1) + a_3(b_1c_2 - b_2c_1)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 3 & 0 & -1 \\\\ 2 & 4 & 1 \\\\ -1 & 2 & 5 \\end{vmatrix}\\).",
        steps: [
          "Row 1 has a zero, so expand along \\(R_1\\) with signs \\(+, -, +\\).",
          "\\(3\\begin{vmatrix} 4 & 1 \\\\ 2 & 5 \\end{vmatrix} = 3(20 - 2) = 54\\).",
          "The middle entry is 0, so its term is 0.",
          "\\((-1)\\begin{vmatrix} 2 & 4 \\\\ -1 & 2 \\end{vmatrix} = (-1)(4 + 4) = -8\\).",
          "Add: \\(54 + 0 - 8\\).",
        ],
        answer: "\\(46\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} \\sec\\theta & \\tan\\theta \\\\ \\tan\\theta & \\sec\\theta \\end{vmatrix}\\).",
        steps: ["Cross multiply: \\(\\sec^2\\theta - \\tan^2\\theta\\), and use the identity."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} -3 & 7 \\\\ 2 & -4 \\end{vmatrix}\\).", answer: "\\(12 - 14 = -2\\)" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1 \\end{vmatrix}\\).", answer: "\\(1(1 - 0) - 2(0 - 6) + 0 = 13\\)" },
      ],
      pyqExampleId: "026d296a-1cd3-46e1-a7e4-bc249db73236",
      traps: [
        {
          title: "Keeping one root",
          body: "\\(x^2 = 49\\) gives \\(x = \\pm 7\\). The options print 7 and \\(-7\\) on their own to catch the student who stops at the positive root.",
        },
        {
          title: "A minus times a minus",
          body: "\\(\\begin{vmatrix} 4 & -3 \\\\ 2 & 5 \\end{vmatrix} = 20 - (-6) = 26\\). Dropping the bracket gives 14.",
        },
        {
          title: "The middle sign in a 3 by 3",
          body: "Along a row the second term is subtracted. Adding it is the most common slip in a 3 by 3 expansion; write the \\(+, -, +\\) signs before you start.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmdt-scalar",
      name: "The determinant of kA",
      intuition:
        "Multiplying a matrix by k multiplies every row by k, and each row's k comes out of the determinant once. A matrix with n rows gives k multiplied n times.",
      definition:
        "- If \\(A\\) is a square matrix of order \\(n\\), then \\(|kA| = k^n|A|\\).\n" +
        "- Order 2: \\(|kA| = k^2|A|\\). Order 3: \\(|kA| = k^3|A|\\).\n" +
        "- With \\(k = -1\\): \\(|-A| = |A|\\) for order 2 and \\(|-A| = -|A|\\) for order 3.",
      formula: {
        label: "Determinant of a scalar multiple",
        latex: "|kA| = k^n|A| \\quad (A \\text{ of order } n)",
      },
      authoredExample: {
        prompt: "A is a square matrix of order 3 with \\(|A| = 4\\). Find \\(|2A|\\) and \\(|-A|\\).",
        steps: [
          "Order 3, so \\(|kA| = k^3|A|\\).",
          "\\(|2A| = 2^3 \\times 4 = 8 \\times 4 = 32\\).",
          "\\(|-A| = (-1)^3 \\times 4 = -4\\).",
        ],
        answer: "\\(|2A| = 32\\), \\(|-A| = -4\\)",
      },
      selfCheckExample: {
        prompt: "A is a square matrix of order 3 and \\(|3A| = 81\\). Find \\(|A|\\).",
        steps: ["\\(3^3|A| = 81\\), so \\(27|A| = 81\\)."],
        answer: "\\(|A| = 3\\)",
      },
      practiceSet: [
        { prompt: "A is a square matrix of order 3 with \\(|A| = -1\\). Find \\(|5A|\\).", answer: "\\(5^3 \\times (-1) = -125\\)" },
      ],
      pyqExampleId: "04a1a902-66f8-4799-9862-fda9b1702c85",
      traps: [
        {
          title: "Writing k|A|",
          body: "For a 3 by 3 matrix, \\(|3A| = 27|A|\\), not \\(3|A|\\) and not \\(9|A|\\). Count the rows: each one gives a factor of 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmdt-rowops",
      name: "Row and column operations (old syllabus)",
      intuition:
        "Adding a multiple of one row to another does not change a determinant. So you can make a row whose entries are all equal, take that common value out, and then make zeros, until the determinant expands in one line.",
      definition:
        "- \\(R_i \\to R_i + kR_j\\) (or \\(C_i \\to C_i + kC_j\\)) leaves the value unchanged.\n" +
        "- A factor common to every entry of one row or column can be taken outside.\n" +
        "- Two equal or proportional rows (or columns) make the determinant 0. Swapping two rows changes its sign.\n" +
        "- Proof plan: add all rows into \\(R_1\\) (or all columns into \\(C_1\\)) when each gives the same sum, take that sum out, subtract to make zeros, then expand.\n" +
        "- Write every operation you use on its own line.\n" +
        "- The 2023 paper asked this twice, a proof and its OR. The present NCERT book drops the properties of determinants, so give it less time than the rest of the chapter.",
      formula: {
        label: "Operations that keep the value",
        latex: "R_i \\to R_i + kR_j \\ \\text{keeps}\\ \\Delta, \\qquad \\begin{vmatrix} ka & kb & kc \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = k\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Prove that \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ p & q & r \\\\ p^2 & q^2 & r^2 \\end{vmatrix} = (p - q)(q - r)(r - p)\\).",
        steps: [
          "\\(C_2 \\to C_2 - C_1\\), \\(C_3 \\to C_3 - C_1\\): \\(\\Delta = \\begin{vmatrix} 1 & 0 & 0 \\\\ p & q - p & r - p \\\\ p^2 & q^2 - p^2 & r^2 - p^2 \\end{vmatrix}\\).",
          "Take \\(q - p\\) out of \\(C_2\\) and \\(r - p\\) out of \\(C_3\\): \\(\\Delta = (q - p)(r - p)\\begin{vmatrix} 1 & 0 & 0 \\\\ p & 1 & 1 \\\\ p^2 & q + p & r + p \\end{vmatrix}\\).",
          "Expand along \\(R_1\\): \\(\\Delta = (q - p)(r - p)\\left[(r + p) - (q + p)\\right] = (q - p)(r - p)(r - q)\\).",
          "\\((q - p) = -(p - q)\\) and \\((r - q) = -(q - r)\\); the two minus signs cancel.",
        ],
        answer: "\\(\\Delta = (p - q)(q - r)(r - p)\\)",
      },
      selfCheckExample: {
        prompt: "Without expanding, find \\(\\begin{vmatrix} 2 & 3 & 5 \\\\ 4 & 6 & 10 \\\\ 1 & 7 & 2 \\end{vmatrix}\\).",
        steps: ["\\(R_2 = 2R_1\\): two proportional rows."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Use the result \\((p - q)(q - r)(r - p)\\) to evaluate \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 4 \\\\ 4 & 9 & 16 \\end{vmatrix}\\).", answer: "\\((2 - 3)(3 - 4)(4 - 2) = 2\\)" },
        { prompt: "A determinant has value 7. Two of its rows are swapped. What is the new value?", answer: "\\(-7\\)" },
      ],
      pyqExampleId: "58058497-9450-434a-93f8-bff5be5bc150",
      traps: [
        {
          title: "Losing a root when a factor comes out",
          body: "In a determinant equation, a factor such as \\(2x + 5\\) taken out of a row is part of the answer: it gives the root \\(x = -\\dfrac{5}{2}\\). Cancelling it throws that root away.",
        },
        {
          title: "Changing a row to k times itself",
          body: "\\(R_1 \\to 2R_1 + R_2\\) doubles the determinant, because row 1 itself was multiplied by 2. Only \\(R_i \\to R_i + kR_j\\), with the row itself left as it is, keeps the value.",
        },
        {
          title: "Dropping the factor in the last line",
          body: "Every factor taken out stays in front until the end. Forgetting one in the final line turns a cube into a square.",
        },
      ],
    },
  ],
};
