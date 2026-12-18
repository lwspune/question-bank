import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Types of Matrices",
  title: "Order and Types of Matrices",
  oneLineDefinition:
    "A matrix of order m × n has m rows and n columns; its entry in row i and column j is written aᵢⱼ, and the matrix is square when m = n.",
  whyItMatters:
    "2 questions: building a 2 × 3 matrix from the rule aᵢⱼ = 2i − j in 2025, and an MCQ on when a matrix is square in 2026. Both are a minute's work once the row-then-column convention is fixed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-order",
      name: "Order, entries and the types of matrices",
      intuition:
        "Order is read like an address: rows first, then columns. An entry's label aᵢⱼ is the same, row i, column j. Building a matrix from a rule means visiting each address and putting i and j into the rule.",
      definition:
        "- **Order** m × n: m rows, n columns, mn entries.\n" +
        "- \\(a_{ij}\\) sits in row i, column j; to build \\(A = [a_{ij}]_{m \\times n}\\) from a rule, fill row by row with i = 1, …, m and j = 1, …, n.\n" +
        "- **Square:** m = n. **Row matrix:** one row. **Column matrix:** one column.\n" +
        "- **Diagonal:** square, every entry off the main diagonal is 0. **Scalar:** diagonal with equal diagonal entries. **Identity I:** scalar with 1s. **Zero matrix O:** all entries 0.",
      formula: {
        label: "General matrix",
        latex: "A = [a_{ij}]_{m \\times n}, \\qquad A \\text{ is square} \\iff m = n",
      },
      authoredExample: {
        prompt: "Build \\(A = [a_{ij}]_{2 \\times 2}\\) with \\(a_{ij} = i + 2j\\).",
        steps: [
          "\\(a_{11} = 3,\\ a_{12} = 5,\\ a_{21} = 4,\\ a_{22} = 6\\).",
          "\\(A = \\begin{bmatrix} 3 & 5 \\\\ 4 & 6 \\end{bmatrix}\\).",
        ],
        answer: "[[3, 5], [4, 6]]",
      },
      selfCheckExample: {
        prompt: "A matrix has 12 entries and 3 rows. What is its order?",
        steps: ["Columns = 12 ÷ 3 = 4."],
        answer: "3 × 4",
      },
      practiceSet: [
        { prompt: "For a_ij = i × j, write the 2 × 2 matrix.", answer: "[[1, 2], [2, 4]]" },
        { prompt: "What is the order of a column matrix with 5 entries?", answer: "5 × 1" },
      ],
      pyqExampleId: "9c1fffae-5118-4f4c-bd60-52e0dbafc69c",
      traps: [
        {
          title: "Swapping i and j",
          body: "i is the row and j the column. For aᵢⱼ = 3i − j, a₁₂ = 1 but a₂₁ = 5; mixing them transposes the whole matrix.",
        },
      ],
    },
  ],
};
