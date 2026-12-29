import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_MX_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Order, Equality and Types of Matrices",
  title: "Order, Equality and Types of Matrices",
  oneLineDefinition:
    "Finding the order of a matrix or a product, comparing entries, and naming special matrices correctly.",
  whyItMatters:
    "6 questions, all of them EASY and 3 of them from 2026. These are quick marks if the definitions are exact.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmmx-order",
      name: "Order and equal matrices",
      intuition:
        "A product takes a row of the first matrix and a column of the second. They must have the same length. So the inner numbers of the two orders must match, and the outer numbers give the order of the answer.",
      definition:
        "- Order \\(m\\times n\\): \\(m\\) rows and \\(n\\) columns, so \\(mn\\) entries.\n" +
        "- \\(A_{m\\times n}B_{n\\times p}\\) has order \\(m\\times p\\).\n" +
        "- Sums and differences need the same order, and they keep it.\n" +
        "- \\(kA\\) has the same order as \\(A\\).\n" +
        "- Equal matrices: same order and equal entries in the same places. Each place gives one equation.",
      visualizationSlug: "jee-matrix-row-column",
      formula: {
        label: "Order of a product",
        latex: "A_{m\\times n}\\,B_{n\\times p}=C_{m\\times p}",
      },
      authoredExample: {
        prompt: "\\(B\\) has order \\(2\\times5\\) and \\(AB\\) is an identity matrix. Find the order of \\(A\\).",
        steps: [
          "\\(A\\) must have 2 columns.",
          "\\(AB\\) has 5 columns, and an identity matrix is square, so \\(A\\) has 5 rows.",
        ],
        answer: "\\(5\\times2\\)",
      },
      selfCheckExample: {
        prompt: "\\(x\\begin{bmatrix}1\\\\4\\end{bmatrix}+y\\begin{bmatrix}2\\\\-1\\end{bmatrix}=\\begin{bmatrix}8\\\\5\\end{bmatrix}\\). Find \\(x\\) and \\(y\\).",
        steps: [
          "\\(x+2y=8\\) and \\(4x-y=5\\).",
          "\\(y=4x-5\\), so \\(9x-10=8\\).",
        ],
        answer: "\\(x=2\\), \\(y=3\\)",
      },
      practiceSet: [
        { prompt: "Order of \\((3\\times2)(2\\times7)\\)?", answer: "\\(3\\times7\\)" },
        { prompt: "Entries in a \\(4\\times6\\) matrix?", answer: "24" },
        { prompt: "\\(A\\) is \\(3\\times5\\). Order of \\(A'\\)?", answer: "\\(5\\times3\\)" },
        { prompt: "Is \\((2\\times3)(2\\times3)\\) defined?", answer: "No" },
      ],
      pyqExampleId: "74f1612d-4e1f-4c4c-9826-a2271be295fc",
      traps: [
        {
          title: "Square, but which size",
          body: "\\(AB\\) is an identity matrix, so it is square. Its number of columns comes from \\(B\\), and that fixes the number of rows of \\(A\\).",
        },
        {
          title: "The numbers in front do nothing",
          body: "\\(8X-9Z\\) has the same order as \\(X\\). The scalars 8 and 9 multiply the entries and do not touch the order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmmx-names",
      name: "Names of special matrices",
      intuition:
        "Each name describes where the zeros are or what stays the same after a transpose. If you can write a small example of each, you can check any statement in seconds.",
      definition:
        "- Row matrix: one row, any number of columns. Column matrix: one column.\n" +
        "- Diagonal: all entries off the main diagonal are 0. Scalar: diagonal, with equal diagonal entries. Identity: scalar, with every diagonal entry 1.\n" +
        "- Symmetric: \\(A'=A\\). Skew symmetric: \\(A'=-A\\), and then every diagonal entry is 0.\n" +
        "- Both symmetric and skew symmetric: only the null matrix.\n" +
        "- Rectangular: number of rows and columns not equal.",
      formula: {
        label: "Symmetric and skew symmetric",
        latex: "A'=A,\\qquad A'=-A",
      },
      authoredExample: {
        prompt: "Name \\(\\begin{bmatrix}-3&0\\\\0&-3\\end{bmatrix}\\) as exactly as you can.",
        steps: [
          "Off the diagonal all entries are 0, so it is diagonal.",
          "The diagonal entries are equal but not 1.",
        ],
        answer: "Scalar matrix",
      },
      selfCheckExample: {
        prompt: "\\(\\begin{bmatrix}p&5\\\\q&0\\end{bmatrix}\\) is skew symmetric. Find \\(p\\) and \\(q\\).",
        steps: [
          "Diagonal entries are 0.",
          "\\(q=-5\\).",
        ],
        answer: "\\(p=0\\), \\(q=-5\\)",
      },
      practiceSet: [
        { prompt: "Is every scalar matrix a diagonal matrix?", answer: "Yes" },
        { prompt: "Is every diagonal matrix a scalar matrix?", answer: "No" },
        { prompt: "Order of a row matrix with 6 entries?", answer: "\\(1\\times6\\)" },
        { prompt: "Diagonal entries of a skew symmetric matrix?", answer: "All 0" },
      ],
      pyqExampleId: "b31b0439-7a1c-4580-a6fb-49c1235de9f0",
      traps: [
        {
          title: "Which zeros",
          body: "In a diagonal matrix the entries off the diagonal are zero. In a skew symmetric matrix the entries on the diagonal are zero. The wrong statement in the 2025 question said that a diagonal matrix has zeros on its diagonal.",
        },
        {
          title: "Match the sure one first",
          body: "\"Diagonal entries are the same\" can only be a scalar matrix. This single match leaves two options, and \"both symmetric and skew symmetric\" then decides.",
        },
      ],
    },
  ],
};
