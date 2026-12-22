import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication of Matrices",
  title: "Multiplication of Matrices",
  oneLineDefinition:
    "Each entry of AB is a row of A multiplied into a column of B, so AB exists only when A has as many columns as B has rows, and AB is usually not BA.",
  whyItMatters:
    "5 questions: 2 in 2023, 1 in 2024 and 2 in 2026. Three are true or false parts: the order of AB is m × p (2023), and multiplication of diagonal matrices of the same order is commutative (2024, and again in 2026). The written ones are the 2023 Q8 OR for 2 marks, which multiplied a 3 × 1 column by a 1 × 3 row, and the 2026 Q16 for 3 marks, which asked A + B and A − B (entry by entry, as on the previous page) and then AB for two 2 × 2 matrices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-product",
      name: "Row into column and the order of AB",
      intuition:
        "To fill the box in row i and column j of AB, walk along row i of A and down column j of B, multiplying the pairs and adding. For the pairs to come out even, a row of A must be as long as a column of B.",
      definition:
        "- If A is \\(m \\times n\\) and B is \\(n \\times p\\), then AB is defined and has order \\(m \\times p\\): the rows of A and the columns of B.\n" +
        "- If the columns of A do not equal the rows of B, AB is not defined.\n" +
        "- A row matrix times a column matrix (\\(1 \\times n\\) times \\(n \\times 1\\)) is a \\(1 \\times 1\\) matrix, one number in brackets.\n" +
        "- A column matrix times a row matrix (\\(m \\times 1\\) times \\(1 \\times p\\)) is a full \\(m \\times p\\) matrix: entry \\((i, j)\\) is the i-th entry of the column times the j-th entry of the row.\n" +
        "- Multiplication is associative, \\((AB)C = A(BC)\\), and distributive, \\(A(B + C) = AB + AC\\), whenever the products are defined.",
      formula: {
        label: "Entry in row i and column j of AB",
        latex: "(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{in}b_{nj}",
      },
      authoredExample: {
        prompt: "Find AB for \\(A = \\begin{bmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 1 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & 5 \\\\ -2 & 0 \\\\ 3 & 2 \\end{bmatrix}\\).",
        steps: [
          "A is \\(2 \\times 3\\) and B is \\(3 \\times 2\\), so AB is defined and is \\(2 \\times 2\\).",
          "Row 1 of A with the columns of B: \\(2(1) + (-1)(-2) + 3(3) = 13\\) and \\(2(5) + (-1)(0) + 3(2) = 16\\).",
          "Row 2 of A with the columns of B: \\(4(1) + 0(-2) + 1(3) = 7\\) and \\(4(5) + 0(0) + 1(2) = 22\\).",
        ],
        answer: "\\(AB = \\begin{bmatrix} 13 & 16 \\\\ 7 & 22 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 3 & -2 & 4 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 5 \\\\ 1 \\end{bmatrix}\\).",
        steps: ["A \\(1 \\times 3\\) row times a \\(3 \\times 1\\) column is \\(1 \\times 1\\): \\(6 - 10 + 4\\)."],
        answer: "\\([0]\\)",
      },
      practiceSet: [
        { prompt: "A is \\(3 \\times 4\\) and B is \\(4 \\times 2\\). Write the order of AB and say whether BA is defined.", answer: "AB is \\(3 \\times 2\\); BA is not defined, since B has 2 columns and A has 3 rows" },
        { prompt: "Find \\(\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ -3 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} -3 \\\\ 5 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "ba50d211-2352-42be-a806-68baa4938aa1",
      traps: [
        {
          title: "Column times row is not one number",
          body: "A \\(2 \\times 1\\) column times a \\(1 \\times 2\\) row gives a \\(2 \\times 2\\) matrix: \\(\\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}\\begin{bmatrix} 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 6 & -3 \\\\ 10 & -5 \\end{bmatrix}\\). A single number is what the row times the column gives.",
        },
        {
          title: "The order of AB",
          body: "The order of AB takes the OUTER numbers: \\(m \\times n\\) times \\(n \\times p\\) gives \\(m \\times p\\). The inner n only says whether the product exists.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmmt-commute",
      name: "AB and BA, and diagonal matrices",
      intuition:
        "Rows of the first meet columns of the second, so swapping the two matrices changes which rows meet which columns. The answer usually changes. Diagonal matrices are the exception: their products only multiply diagonal entries, and numbers commute.",
      definition:
        "- In general \\(AB \\neq BA\\): matrix multiplication is not commutative. AB may be defined when BA is not, and even when both are defined they can differ.\n" +
        "- Diagonal matrices of the same order commute: the product of two diagonal matrices is diagonal, with entries \\(a_{ii}b_{ii}\\), and \\(a_{ii}b_{ii} = b_{ii}a_{ii}\\).\n" +
        "- The identity commutes with every square matrix of its order: \\(AI = IA = A\\).\n" +
        "- So a true or false statement about diagonal matrices of the same order commuting is TRUE; the same statement about all square matrices is FALSE.",
      formula: {
        label: "Product of diagonal matrices",
        latex: "\\begin{bmatrix} a & 0 \\\\ 0 & b \\end{bmatrix}\\begin{bmatrix} c & 0 \\\\ 0 & d \\end{bmatrix} = \\begin{bmatrix} ac & 0 \\\\ 0 & bd \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & 4 \\\\ 5 & 1 \\end{bmatrix}\\), find AB and BA. Do they commute?",
        steps: [
          "AB: row 1 \\((2, 0)\\) gives \\(2\\) and \\(8\\); row 2 \\((0, 3)\\) gives \\(15\\) and \\(3\\).",
          "BA: row 1 \\((1, 4)\\) gives \\(2\\) and \\(12\\); row 2 \\((5, 1)\\) gives \\(10\\) and \\(3\\).",
          "The off-diagonal entries differ, so \\(AB \\neq BA\\). Only one of the two is diagonal, and that is not enough.",
        ],
        answer: "\\(AB = \\begin{bmatrix} 2 & 8 \\\\ 15 & 3 \\end{bmatrix}\\), \\(BA = \\begin{bmatrix} 2 & 12 \\\\ 10 & 3 \\end{bmatrix}\\): they do not commute",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}\\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 5 & 0 \\\\ 0 & 0 & -1 \\end{bmatrix}\\).",
        steps: ["Both are diagonal: multiply the diagonal entries, \\(1 \\times 3\\), \\(-2 \\times 5\\), \\(4 \\times (-1)\\)."],
        answer: "\\(\\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & -10 & 0 \\\\ 0 & 0 & -4 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "True or false: AB = BA for every pair of \\(2 \\times 2\\) matrices A and B.", answer: "False: matrix multiplication is not commutative in general" },
        { prompt: "Find AI for \\(A = \\begin{bmatrix} 6 & -1 \\\\ 2 & 9 \\end{bmatrix}\\), where I is the \\(2 \\times 2\\) identity matrix.", answer: "\\(\\begin{bmatrix} 6 & -1 \\\\ 2 & 9 \\end{bmatrix}\\), A itself" },
      ],
      pyqExampleId: "65712fa5-dcaa-4d06-8a23-5c2405d1d1bb",
      traps: [
        {
          title: "Both must be diagonal",
          body: "The rule needs BOTH matrices diagonal and of the same order. A diagonal matrix times a full matrix usually does not commute, as the worked example shows.",
        },
        {
          title: "Saying false out of habit",
          body: "Students learn that matrix multiplication is not commutative and then mark every commuting statement false. For diagonal matrices of the same order the statement is true.",
        },
      ],
    },
  ],
};
