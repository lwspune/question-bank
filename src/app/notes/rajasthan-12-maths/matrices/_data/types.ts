import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_MT_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Order and Types of Matrices",
  title: "Order and Types of Matrices",
  oneLineDefinition:
    "An m × n matrix has m rows, n columns and mn elements, and its order or its pattern of entries gives it a name: row, column, square, diagonal, scalar, identity or zero.",
  whyItMatters:
    "4 questions: three one-mark MCQs and one 2-mark short answer. The MCQs asked how many elements an m × n matrix has (2023), when a matrix is a column matrix (2025, n = 1) and when it is a square matrix (2026, m = n). The 2025 Q6 asked for the 2 × 2 matrix built from a rule for its elements, with an absolute value in the rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmmt-build",
      name: "Order, elements and a matrix built from a rule",
      intuition:
        "Think of a matrix as a grid of boxes. The order says how many rows of boxes and how many boxes in each row, so the total number of boxes is the product. When a rule gives each box from its row number i and its column number j, you fill the grid one box at a time.",
      definition:
        "- A matrix with m rows and n columns has **order** \\(m \\times n\\). The row count is always written first.\n" +
        "- It has \\(m\\) rows of \\(n\\) elements each, so \\(mn\\) elements in all.\n" +
        "- \\(a_{ij}\\) is the element in row \\(i\\) and column \\(j\\), and \\(A = [a_{ij}]_{m \\times n}\\).\n" +
        "- To construct a matrix from a rule, put \\(i = 1\\) and run \\(j\\) along the first row, then \\(i = 2\\) for the second row, and so on.\n" +
        "- A rule with \\(|\\ |\\) gives the size of the number, so every such element is zero or positive.",
      formula: {
        label: "Number of elements in an m × n matrix",
        latex: "\\text{number of elements} = m \\times n",
        symbols: [
          { symbol: "\\(m\\)", meaning: "number of rows" },
          { symbol: "\\(n\\)", meaning: "number of columns" },
        ],
      },
      authoredExample: {
        prompt: "Construct a \\(2 \\times 3\\) matrix \\([a_{ij}]\\) whose elements are given by \\(a_{ij} = |i - 3j|\\).",
        steps: [
          "The matrix has 2 rows and 3 columns, so six elements to find.",
          "Row 1 (\\(i = 1\\)): \\(a_{11} = |1 - 3| = 2\\), \\(a_{12} = |1 - 6| = 5\\), \\(a_{13} = |1 - 9| = 8\\).",
          "Row 2 (\\(i = 2\\)): \\(a_{21} = |2 - 3| = 1\\), \\(a_{22} = |2 - 6| = 4\\), \\(a_{23} = |2 - 9| = 7\\).",
        ],
        answer: "\\(A = \\begin{bmatrix} 2 & 5 & 8 \\\\ 1 & 4 & 7 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "In the \\(3 \\times 3\\) matrix with \\(a_{ij} = i - j\\), find \\(a_{13}\\) and \\(a_{31}\\).",
        steps: ["\\(a_{13}\\) is row 1, column 3: \\(1 - 3\\). \\(a_{31}\\) is row 3, column 1: \\(3 - 1\\)."],
        answer: "\\(a_{13} = -2\\) and \\(a_{31} = 2\\)",
      },
      practiceSet: [
        { prompt: "How many elements does a matrix of order \\(5 \\times 4\\) have?", answer: "20" },
        { prompt: "A matrix has 7 elements. Write every order it can have.", answer: "\\(1 \\times 7\\) and \\(7 \\times 1\\), because 7 has no other factor pair" },
      ],
      pyqExampleId: "d1e30e13-2d60-4a09-853b-4b75797be7f7",
      traps: [
        {
          title: "Adding the order instead of multiplying",
          body: "A \\(4 \\times 6\\) matrix has \\(4 \\times 6 = 24\\) elements, not \\(4 + 6 = 10\\). Each of the 4 rows holds 6 elements.",
        },
        {
          title: "The absolute value has no minus sign",
          body: "With a rule like \\(a_{ij} = |i - 3j|\\), the element \\(a_{12}\\) is \\(|1 - 6| = 5\\), not \\(-5\\). Work out the inside first, then drop the sign.",
        },
        {
          title: "Row number first in a subscript",
          body: "\\(a_{23}\\) sits in row 2 and column 3. Filling it into row 3 and column 2 puts a correct number in the wrong box, and the whole matrix is marked wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjmmt-kinds",
      name: "Column, row, square, diagonal, scalar, identity and zero matrices",
      intuition:
        "Two of these names come from the order alone (one column, one row, rows equal to columns). The others come from what sits inside a square matrix. An MCQ on a type is a test of its exact condition, so learn each name with the condition that defines it.",
      definition:
        "- In \\([a_{ij}]_{m \\times n}\\), m counts rows and n counts columns, so a condition on n is a condition on columns.\n" +
        "- A square matrix of order n is an \\(n \\times n\\) matrix.\n" +
        "- Diagonal, scalar and identity matrices are all square. An identity matrix is a scalar matrix with every diagonal element 1, and a scalar matrix is a diagonal matrix whose diagonal elements are all equal.",
      table: {
        columns: ["Type", "Condition", "Example"],
        rows: [
          {
            cells: ["Column matrix", "Only one column: \\(n = 1\\), order \\(m \\times 1\\)", "\\(\\begin{bmatrix} 3 \\\\ 0 \\\\ -6 \\end{bmatrix}\\)"],
            pyqExampleId: "ee03ebd0-fe0a-497e-903a-1de949279104",
            noteAmber: "Board 2025 asked this as an MCQ: the answer is n = 1, because n counts the columns.",
          },
          { cells: ["Row matrix", "Only one row: \\(m = 1\\), order \\(1 \\times n\\)", "\\(\\begin{bmatrix} -2 & 9 & 0 & 1 \\end{bmatrix}\\)"] },
          {
            cells: ["Square matrix", "Rows equal columns: \\(m = n\\)", "\\(\\begin{bmatrix} 4 & -1 \\\\ 7 & 2 \\end{bmatrix}\\)"],
            pyqExampleId: "136ad4f5-d991-416d-8358-b024ce0771da",
            noteAmber: "Board 2026 asked this as an MCQ: the answer is m = n.",
          },
          { cells: ["Diagonal matrix", "Square, and every element off the diagonal is 0", "\\(\\begin{bmatrix} -3 & 0 \\\\ 0 & 8 \\end{bmatrix}\\)"] },
          { cells: ["Scalar matrix", "Diagonal, and all diagonal elements are the same number k", "\\(\\begin{bmatrix} 6 & 0 \\\\ 0 & 6 \\end{bmatrix}\\)"] },
          { cells: ["Identity matrix I", "Square, 1 on the diagonal and 0 elsewhere", "\\(\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}\\)"] },
          { cells: ["Zero matrix O", "Every element is 0", "\\(\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\\\ 0 & 0 \\end{bmatrix}\\)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A matrix \\(B = [b_{ij}]\\) has order \\(1 \\times 4\\). Name its type.",
        steps: ["Order \\(1 \\times 4\\) means 1 row and 4 columns, so it has only one row."],
        answer: "A row matrix",
      },
      practiceSet: [
        { prompt: "What is the order of a column matrix with 5 elements?", answer: "\\(5 \\times 1\\)" },
        { prompt: "Fill in the blank: a \\(3 \\times 3\\) matrix with every element off the diagonal 0 and every diagonal element \\(-2\\) is a ________ matrix.", answer: "Scalar (it is also diagonal, but scalar is the exact name)" },
      ],
      pyqExampleId: "136ad4f5-d991-416d-8358-b024ce0771da",
      traps: [
        {
          title: "m = 1 is the row matrix",
          body: "In \\([a_{ij}]_{m \\times n}\\) the first number counts rows. \\(m = 1\\) gives one row, a row matrix; a column matrix needs \\(n = 1\\). This is the wrong option a hurried student picks.",
        },
        {
          title: "Order n means n by n",
          body: "A square matrix of order 3 is \\(3 \\times 3\\) and has 9 elements, not 3. The single number names both the rows and the columns.",
        },
      ],
    },
  ],
};
