import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_MT_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Order and Types of Matrices",
  title: "Order and Types of Matrices",
  oneLineDefinition:
    "A matrix with m rows and n columns has order m × n and mn elements; the element in row i and column j is a_ij, and the shape and pattern of the elements name the type of matrix.",
  whyItMatters:
    "4 questions, all one-mark MCQs in Part A. The 2024 and 2025 papers asked for the 2 × 2 matrix built from a rule for a_ij (i/j in 2024, 2i − j in 2025), and both 2026 papers asked how many different orders a matrix can have when its number of elements is a prime (13 in March, 7 in April).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kammt-rule",
      name: "Building a matrix from a rule for its elements",
      intuition:
        "A rule such as a_ij = 2i − j is a recipe for every box of the table. The first letter, i, tells you the row and the second, j, the column. Fill the boxes one row at a time and the matrix writes itself.",
      definition:
        "- \\(A = [a_{ij}]_{m \\times n}\\) has m rows and n columns, so \\(i\\) runs from 1 to m and \\(j\\) from 1 to n.\n" +
        "- \\(a_{ij}\\) sits in **row i, column j**. The row number always comes first.\n" +
        "- To construct the matrix, put \\(i = 1\\) and run \\(j\\) through 1, 2, ... for row 1, then put \\(i = 2\\) for row 2, and so on.\n" +
        "- Write each element's working on one line. In an MCQ, check one element that differs between the options first: it usually settles the answer.",
      formula: {
        label: "General element of a matrix",
        latex: "A = [a_{ij}]_{m \\times n}, \\quad 1 \\le i \\le m, \\ 1 \\le j \\le n",
        symbols: [
          { symbol: "\\(i\\)", meaning: "row number" },
          { symbol: "\\(j\\)", meaning: "column number" },
        ],
      },
      authoredExample: {
        prompt: "Construct the \\(2 \\times 3\\) matrix \\(A = [a_{ij}]\\) whose elements are \\(a_{ij} = ij - 2\\).",
        steps: [
          "Row 1 (\\(i = 1\\)): \\(a_{11} = 1 - 2 = -1\\), \\(a_{12} = 2 - 2 = 0\\), \\(a_{13} = 3 - 2 = 1\\).",
          "Row 2 (\\(i = 2\\)): \\(a_{21} = 2 - 2 = 0\\), \\(a_{22} = 4 - 2 = 2\\), \\(a_{23} = 6 - 2 = 4\\).",
          "Two rows of three elements each, so the order is \\(2 \\times 3\\).",
        ],
        answer: "\\(A = \\begin{bmatrix} -1 & 0 & 1 \\\\ 0 & 2 & 4 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Construct the \\(2 \\times 2\\) matrix whose elements are \\(a_{ij} = 4i - 3j\\).",
        steps: [
          "Row 1: \\(a_{11} = 4 - 3 = 1\\), \\(a_{12} = 4 - 6 = -2\\).",
          "Row 2: \\(a_{21} = 8 - 3 = 5\\), \\(a_{22} = 8 - 6 = 2\\).",
        ],
        answer: "\\(\\begin{bmatrix} 1 & -2 \\\\ 5 & 2 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "In the \\(3 \\times 4\\) matrix with \\(a_{ij} = 2i + j\\), find \\(a_{32}\\).", answer: "\\(a_{32} = 6 + 2 = 8\\)" },
        { prompt: "For \\(\\begin{bmatrix} 5 & -1 & 0 \\\\ 9 & 8 & 3 \\end{bmatrix}\\), write the order and the element \\(a_{21}\\).", answer: "Order \\(2 \\times 3\\), and \\(a_{21} = 9\\)" },
      ],
      pyqExampleId: "2f4d85e8-4961-43af-9b7c-9a2fa92cb5dd",
      traps: [
        {
          title: "Swapping i and j",
          body: "Putting the column number where the row number belongs fills the matrix in the wrong boxes and gives its transpose. The board prints that transpose as one of the wrong options, so check \\(a_{12}\\) and \\(a_{21}\\) separately.",
        },
        {
          title: "Starting the count at 0",
          body: "Rows and columns are numbered from 1. The top left element is \\(a_{11}\\), so put \\(i = 1\\) and \\(j = 1\\) in the rule, never 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kammt-orders",
      name: "How many orders a matrix can have",
      intuition:
        "A matrix with p elements is a rectangle of p boxes. Every way of writing p as rows times columns gives one shape, and turning the rectangle on its side gives another, unless it is a square.",
      definition:
        "- An \\(m \\times n\\) matrix has \\(mn\\) elements, so a matrix with p elements can have every order \\(m \\times n\\) with \\(mn = p\\).\n" +
        "- List the divisors of p. Each divisor m gives one order \\(m \\times \\tfrac{p}{m}\\), so the number of orders equals the number of divisors of p.\n" +
        "- \\(2 \\times 9\\) and \\(9 \\times 2\\) are different orders: the first has 2 rows, the second 9.\n" +
        "- When p is a prime, its only divisors are 1 and p, so the only orders are \\(1 \\times p\\) and \\(p \\times 1\\): exactly two.",
      formula: {
        label: "Orders of a matrix with p elements",
        latex: "m \\times n \\text{ with } mn = p; \\quad \\text{number of orders} = \\text{number of divisors of } p",
      },
      authoredExample: {
        prompt: "A matrix has 18 elements. Write all its possible orders. How many are there?",
        steps: [
          "The divisors of 18 are 1, 2, 3, 6, 9 and 18.",
          "Pair each divisor with 18 divided by it: \\(1 \\times 18\\), \\(2 \\times 9\\), \\(3 \\times 6\\), \\(6 \\times 3\\), \\(9 \\times 2\\), \\(18 \\times 1\\).",
          "Six divisors give six orders.",
        ],
        answer: "6 orders: \\(1 \\times 18\\), \\(18 \\times 1\\), \\(2 \\times 9\\), \\(9 \\times 2\\), \\(3 \\times 6\\), \\(6 \\times 3\\)",
      },
      selfCheckExample: {
        prompt: "A matrix has 25 elements. How many different orders can it have?",
        steps: ["The divisors of 25 are 1, 5 and 25, giving \\(1 \\times 25\\), \\(5 \\times 5\\) and \\(25 \\times 1\\). The square order is counted once."],
        answer: "3 orders",
      },
      practiceSet: [
        { prompt: "How many different orders can a matrix with 24 elements have?", answer: "8, since 24 has the divisors 1, 2, 3, 4, 6, 8, 12 and 24" },
        { prompt: "What is the largest number of rows a matrix with 15 elements can have?", answer: "15, in the order \\(15 \\times 1\\)" },
      ],
      pyqExampleId: "3abe2cc6-cb5b-4d57-ba8d-096d50f83a6e",
      traps: [
        {
          title: "Counting a turned rectangle once",
          body: "\\(1 \\times p\\) is a row matrix and \\(p \\times 1\\) is a column matrix: two different orders. A hurried student who sees only one pair of factors for a prime picks 1, which is a printed wrong option.",
        },
        {
          title: "Counting a square twice",
          body: "For a perfect square such as 36, the order \\(6 \\times 6\\) turned on its side is still \\(6 \\times 6\\). Count it once: 36 has 9 divisors, so 9 orders.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kammt-kinds",
      name: "Row, column, square, diagonal, scalar, identity and zero matrices",
      intuition:
        "Some types are shapes: one row, one column, or as many rows as columns. The others are patterns of elements inside a square: zeros off the diagonal, then the same number all down the diagonal, then that number being 1.",
      definition:
        "- **Row matrix:** only one row, order \\(1 \\times n\\). **Column matrix:** only one column, order \\(m \\times 1\\).\n" +
        "- **Square matrix:** \\(m = n\\). Its **diagonal** is \\(a_{11}, a_{22}, \\ldots, a_{nn}\\).\n" +
        "- **Diagonal matrix:** a square matrix with every element off the diagonal equal to 0.\n" +
        "- **Scalar matrix:** a diagonal matrix whose diagonal elements are all equal to one number k.\n" +
        "- **Identity matrix I:** a scalar matrix with k = 1. **Zero matrix O:** every element is 0, of any order.\n" +
        "- Every identity matrix is scalar and every scalar matrix is diagonal; the reverse statements are false.",
      formula: {
        label: "Scalar matrix (k = 1 gives the identity matrix)",
        latex: "a_{ij} = \\begin{cases} k, & i = j \\\\ 0, & i \\neq j \\end{cases}",
      },
      authoredExample: {
        prompt: "Name each matrix as exactly as you can: \\(P = \\begin{bmatrix} -3 & 0 \\\\ 0 & -3 \\end{bmatrix}\\), \\(Q = \\begin{bmatrix} 4 \\\\ -1 \\\\ 6 \\end{bmatrix}\\), \\(R = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}\\).",
        steps: [
          "P is square, zero off the diagonal, and both diagonal elements are \\(-3\\): a scalar matrix.",
          "Q has one column and three rows: a column matrix of order \\(3 \\times 1\\).",
          "R is square and zero off the diagonal, but its diagonal elements 2, 0 and 5 are not all equal: a diagonal matrix, not scalar.",
        ],
        answer: "P scalar, Q column (\\(3 \\times 1\\)), R diagonal",
      },
      selfCheckExample: {
        prompt: "Write the identity matrix of order 3.",
        steps: ["Put 1 in each place on the diagonal and 0 everywhere else."],
        answer: "\\(I_3 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Is \\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 9 \\end{bmatrix}\\) a scalar matrix?", answer: "No: it is diagonal, but 2 and 9 are not equal" },
        { prompt: "A row matrix has 5 elements. What is its order?", answer: "\\(1 \\times 5\\)" },
      ],
      traps: [
        {
          title: "Diagonal is not the same as scalar",
          body: "A scalar matrix needs every diagonal element equal. Zeros off the diagonal alone make only a diagonal matrix.",
        },
        {
          title: "A definition without its condition",
          body: "Diagonal, scalar and identity matrices are all square. A one-line definition that leaves out the word square, or the condition on the diagonal, is incomplete.",
        },
      ],
    },
  ],
};
