import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_MT_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Order and Types of Matrices",
  title: "Order and Types of Matrices",
  oneLineDefinition:
    "A matrix with m rows and n columns has order m × n, and its shape and entries decide its type: row, column, square, diagonal, scalar, identity or zero.",
  whyItMatters:
    "1 question, a 2026 MCQ: [aᵢⱼ] of order m × n is a square matrix when m = n. The vocabulary on this page is used in every other Matrices question, from multiplying row and column matrices to powers of the identity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmmt-types",
      name: "Order and the types of matrices",
      intuition:
        "Rows go across, columns go down, and the order always names rows first. Each type is just a shape (one row, one column, square) or a pattern of entries (zeros off the diagonal, all zeros).",
      definition:
        "- **Order** \\(m \\times n\\): m rows, n columns, \\(mn\\) entries. \\(a_{ij}\\) is the entry in row i, column j.\n" +
        "- **Row matrix**: one row (\\(1 \\times n\\)). **Column matrix**: one column (\\(m \\times 1\\)). **Square matrix**: \\(m = n\\).\n" +
        "- **Diagonal matrix**: square, with every entry off the leading diagonal 0.\n" +
        "- **Scalar matrix**: diagonal with all diagonal entries equal. **Identity matrix** I: scalar with diagonal entries 1.\n" +
        "- **Zero matrix** O: every entry 0.",
      formula: {
        label: "Square matrix",
        latex: "A = [a_{ij}]_{m \\times n} \\text{ is square} \\iff m = n",
      },
      authoredExample: {
        prompt: "Construct the 2 by 2 matrix with \\(a_{ij} = i + 2j\\).",
        steps: [
          "\\(a_{11} = 1 + 2 = 3\\), \\(a_{12} = 1 + 4 = 5\\).",
          "\\(a_{21} = 2 + 2 = 4\\), \\(a_{22} = 2 + 4 = 6\\).",
        ],
        answer: "\\(\\begin{bmatrix} 3 & 5 \\\\ 4 & 6 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the order of \\(\\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}\\).",
        steps: ["One row, three columns."],
        answer: "\\(1 \\times 3\\)",
      },
      practiceSet: [
        { prompt: "A matrix has 6 entries. List its possible orders.", answer: "\\(1 \\times 6\\), \\(6 \\times 1\\), \\(2 \\times 3\\), \\(3 \\times 2\\)" },
        { prompt: "Is \\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}\\) a scalar matrix?", answer: "Yes, a diagonal matrix with equal diagonal entries" },
        { prompt: "How many entries does a \\(3 \\times 4\\) matrix have?", answer: "12" },
      ],
      pyqExampleId: "9bfdef3f-aef6-4642-a0d3-474a21bcb153",
      traps: [
        {
          title: "Columns first",
          body: "The order is rows × columns. A matrix with 2 rows and 3 columns is \\(2 \\times 3\\), not \\(3 \\times 2\\).",
        },
        {
          title: "Diagonal is not identity",
          body: "\\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}\\) is diagonal but not scalar, and only a scalar matrix with 1s on the diagonal is I.",
        },
      ],
    },
  ],
};
