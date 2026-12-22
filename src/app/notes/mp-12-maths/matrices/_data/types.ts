import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Order and Types of Matrices",
  title: "Order and Types of Matrices",
  oneLineDefinition:
    "A matrix with m rows and n columns has order m × n, and its shape and entries name its type: row, column, square, diagonal, scalar, identity or zero.",
  whyItMatters:
    "4 questions, one a year, all one-mark parts. The board asked what a column matrix is in 2023 and put the same fact as a blank in 2026 (only one column). The 2025 paper asked for the definition of a scalar matrix, and a 2024 MCQ counted the 2 × 2 matrices whose entries are 0 or 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-order",
      name: "Order, entries and counting matrices",
      intuition:
        "A matrix is a table, and its order is how many rows and how many columns it has, rows named first. Every entry is a separate box to fill, so when each box has a few allowed values, the choices multiply box after box.",
      definition:
        "- A matrix with m rows and n columns has **order** \\(m \\times n\\) and \\(mn\\) entries.\n" +
        "- \\(a_{ij}\\) is the entry in row i and column j, so \\(A = [a_{ij}]_{m \\times n}\\).\n" +
        "- A matrix with p entries can have any order \\(m \\times n\\) with \\(mn = p\\).\n" +
        "- If each of the \\(mn\\) entries can take any of k values, there are \\(k^{mn}\\) such matrices, because the choices for the entries multiply.",
      formula: {
        label: "Number of matrices with k choices an entry",
        latex: "N = k^{mn}",
        symbols: [
          { symbol: "\\(m \\times n\\)", meaning: "order of the matrix" },
          { symbol: "\\(k\\)", meaning: "number of values each entry may take" },
        ],
      },
      authoredExample: {
        prompt: "Construct the \\(3 \\times 2\\) matrix whose elements are \\(a_{ij} = 2i - j\\).",
        steps: [
          "Row 1 (\\(i = 1\\)): \\(a_{11} = 2 - 1 = 1\\), \\(a_{12} = 2 - 2 = 0\\).",
          "Row 2 (\\(i = 2\\)): \\(a_{21} = 4 - 1 = 3\\), \\(a_{22} = 4 - 2 = 2\\).",
          "Row 3 (\\(i = 3\\)): \\(a_{31} = 6 - 1 = 5\\), \\(a_{32} = 6 - 2 = 4\\).",
        ],
        answer: "\\(\\begin{bmatrix} 1 & 0 \\\\ 3 & 2 \\\\ 5 & 4 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "A matrix has 10 entries. Write every order it can have.",
        steps: ["Find every pair m, n with \\(mn = 10\\): 1 and 10, 2 and 5."],
        answer: "\\(1 \\times 10\\), \\(10 \\times 1\\), \\(2 \\times 5\\), \\(5 \\times 2\\)",
      },
      practiceSet: [
        { prompt: "A matrix has order \\(4 \\times 3\\). How many rows and how many entries does it have?", answer: "4 rows and 12 entries" },
        { prompt: "In the \\(3 \\times 3\\) matrix with \\(a_{ij} = ij\\), find \\(a_{23}\\).", answer: "\\(a_{23} = 2 \\times 3 = 6\\)" },
      ],
      pyqExampleId: "3e3fdd02-8480-4d94-be1b-b310aacf9911",
      traps: [
        {
          title: "Rows come first",
          body: "A matrix with 3 rows and 5 columns has order \\(3 \\times 5\\). Writing \\(5 \\times 3\\) names a different shape.",
        },
        {
          title: "Choices multiply, they do not add",
          body: "A \\(2 \\times 3\\) matrix has 6 entries. With each entry 0 or 1 there are \\(2^6 = 64\\) such matrices, not \\(2 \\times 6 = 12\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpmmt-kinds",
      name: "Row, column, square, diagonal, scalar, identity and zero matrices",
      intuition:
        "Each type is either a shape (one row, one column, as many rows as columns) or a pattern of entries (zeros off the diagonal, equal diagonal entries, all zeros). Learn each one with its condition, because a one-mark definition without its condition is incomplete.",
      definition:
        "- The **leading diagonal** of a square matrix is \\(a_{11}, a_{22}, \\ldots, a_{nn}\\).\n" +
        "- Diagonal, scalar and identity matrices are all square.\n" +
        "- Every identity matrix is a scalar matrix (with \\(k = 1\\)), and every scalar matrix is a diagonal matrix; the reverse is not true.",
      table: {
        columns: ["Type", "Condition", "Example"],
        rows: [
          {
            cells: ["Column matrix", "Only one column, order \\(m \\times 1\\)", "\\(\\begin{bmatrix} 5 \\\\ -1 \\\\ 0 \\\\ 2 \\end{bmatrix}\\)"],
            pyqExampleId: "12363554-d25a-431a-a925-b6745604eb30",
            noteAmber: "Board 2023 asked what a column matrix is; 2026 asked it as a blank, and the word wanted is one column.",
          },
          { cells: ["Row matrix", "Only one row, order \\(1 \\times n\\)", "\\(\\begin{bmatrix} 4 & -7 & 1 \\end{bmatrix}\\)"] },
          { cells: ["Square matrix", "Number of rows equals number of columns, \\(m = n\\)", "\\(\\begin{bmatrix} 1 & 8 \\\\ -3 & 6 \\end{bmatrix}\\)"] },
          { cells: ["Diagonal matrix", "Square, with every entry off the diagonal 0", "\\(\\begin{bmatrix} 2 & 0 \\\\ 0 & -5 \\end{bmatrix}\\)"] },
          {
            cells: ["Scalar matrix", "Diagonal, with all diagonal entries equal to one number k", "\\(\\begin{bmatrix} -4 & 0 & 0 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & -4 \\end{bmatrix}\\)"],
            pyqExampleId: "0707b88b-e5f3-4b90-9f55-ee8623b4b363",
            noteAmber: "Board 2025 asked for the definition of a scalar matrix: say diagonal AND equal diagonal entries.",
          },
          { cells: ["Identity matrix I", "Square, 1 on the diagonal and 0 everywhere else", "\\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\)"] },
          { cells: ["Zero matrix O", "Every entry 0", "\\(\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}\\)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the type of \\(\\begin{bmatrix} 6 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) as exactly as you can.",
        steps: ["It is square with zeros off the diagonal, but its diagonal entries 6 and 1 are not equal."],
        answer: "A diagonal matrix, not a scalar matrix",
      },
      practiceSet: [
        { prompt: "Is every identity matrix a scalar matrix?", answer: "Yes: it is a scalar matrix with k = 1" },
        { prompt: "Fill in the blank: a matrix with only one row is called a ________ matrix.", answer: "Row" },
      ],
      pyqExampleId: "0707b88b-e5f3-4b90-9f55-ee8623b4b363",
      traps: [
        {
          title: "A diagonal matrix is not always scalar",
          body: "A scalar matrix needs every diagonal entry equal. \\(\\begin{bmatrix} 7 & 0 \\\\ 0 & 2 \\end{bmatrix}\\) is diagonal but not scalar.",
        },
        {
          title: "Row and column swapped",
          body: "A column matrix has one column (it stands tall, \\(m \\times 1\\)); a row matrix has one row. In a blank, write the word the definition uses: only one column.",
        },
      ],
    },
  ],
};
