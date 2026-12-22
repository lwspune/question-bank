import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose of a Matrix",
  title: "Transpose of a Matrix",
  oneLineDefinition:
    "The transpose A′ turns the rows of A into columns, so an m × n matrix becomes n × m, and it follows four rules: (A′)′ = A, (kA)′ = kA′, (A + B)′ = A′ + B′ and (AB)′ = B′A′.",
  whyItMatters:
    "2 questions, both the 5-mark Q40 of a 2026 paper: verify that (AB)′ = B′A′ when A is a 3 × 1 column and B a 1 × 3 row. The March 2026 pair had already been set, word for word, as the 2025 Q40, and the April 2026 paper used a new pair, so three of the four papers set this question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kammt-transpose",
      name: "The transpose and its four rules",
      intuition:
        "Write the first row of A down the page as the first column of A′, the second row as the second column, and so on. The elements change places; none of them changes value or sign.",
      definition:
        "- If \\(A = [a_{ij}]\\) has order \\(m \\times n\\), then \\(A' = [a_{ji}]\\) has order \\(n \\times m\\).\n" +
        "- The transpose of a column matrix is a row matrix, and the transpose of a row matrix is a column matrix.\n" +
        "- **Rules:** \\((A')' = A\\); \\((kA)' = kA'\\) for any number k; \\((A + B)' = A' + B'\\); \\((AB)' = B'A'\\).\n" +
        "- In the last rule the order reverses: the transpose of a product is the product of the transposes taken the other way round.\n" +
        "- To VERIFY a rule for given matrices, find the left side and the right side separately and show they are equal.",
      formula: {
        label: "Rules of the transpose",
        latex: "(A')' = A, \\quad (kA)' = kA', \\quad (A + B)' = A' + B', \\quad (AB)' = B'A'",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 2 & -7 & 4 \\\\ 0 & 6 & -5 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 5 & 6 & -2 \\\\ -8 & 0 & 9 \\end{bmatrix}\\), verify that \\((A + B)' = A' + B'\\).",
        steps: [
          "\\(A + B = \\begin{bmatrix} 7 & -1 & 2 \\\\ -8 & 6 & 4 \\end{bmatrix}\\), so \\((A + B)' = \\begin{bmatrix} 7 & -8 \\\\ -1 & 6 \\\\ 2 & 4 \\end{bmatrix}\\).",
          "\\(A' = \\begin{bmatrix} 2 & 0 \\\\ -7 & 6 \\\\ 4 & -5 \\end{bmatrix}\\) and \\(B' = \\begin{bmatrix} 5 & -8 \\\\ 6 & 0 \\\\ -2 & 9 \\end{bmatrix}\\).",
          "\\(A' + B' = \\begin{bmatrix} 7 & -8 \\\\ -1 & 6 \\\\ 2 & 4 \\end{bmatrix}\\).",
          "The two sides are equal, hence \\((A + B)' = A' + B'\\).",
        ],
        answer: "Both sides equal \\(\\begin{bmatrix} 7 & -8 \\\\ -1 & 6 \\\\ 2 & 4 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the transpose of \\(\\begin{bmatrix} 8 & -9 \\\\ 2 & 0 \\\\ 5 & -6 \\end{bmatrix}\\) and state its order.",
        steps: ["The first column \\((8, 2, 5)\\) becomes the first row and the second column \\((-9, 0, -6)\\) becomes the second row."],
        answer: "\\(\\begin{bmatrix} 8 & 2 & 5 \\\\ -9 & 0 & -6 \\end{bmatrix}\\), of order \\(2 \\times 3\\)",
      },
      practiceSet: [
        { prompt: "If \\(A' = \\begin{bmatrix} 2 & -7 & 1 \\end{bmatrix}\\), write A.", answer: "\\(A = \\begin{bmatrix} 2 \\\\ -7 \\\\ 1 \\end{bmatrix}\\)" },
        { prompt: "Write \\((-3A)'\\) in terms of \\(A'\\).", answer: "\\(-3A'\\)" },
        { prompt: "A is a \\(4 \\times 1\\) matrix. What is the order of \\(A'\\)?", answer: "\\(1 \\times 4\\)" },
      ],
      pyqExampleId: "5822208f-cf89-41a8-b1a7-d60a7f2e64cd",
      traps: [
        {
          title: "Keeping the order in a product",
          body: "\\((AB)' = B'A'\\), never \\(A'B'\\). The two products usually differ, and for a column A and a row B they do not even have the same order.",
        },
        {
          title: "Changing signs while transposing",
          body: "A transpose only moves elements; a \\(-9\\) stays \\(-9\\) in its new place. Changing signs is the rule for \\(-A\\), not for \\(A'\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kammt-column-row",
      name: "A column times a row, and checking (AB)′ = B′A′",
      intuition:
        "A column of three numbers times a row of three numbers is a multiplication table: each element of the column multiplies the whole row, and each result fills one row of a 3 × 3 matrix.",
      definition:
        "- If A is \\(m \\times 1\\) and B is \\(1 \\times n\\), then AB is defined and has order \\(m \\times n\\).\n" +
        "- Its element in row i, column j is \\(a_i b_j\\): row i of AB is \\(a_i\\) times the row B.\n" +
        "- \\(B'\\) is a column and \\(A'\\) is a row, so \\(B'A'\\) is again a column times a row, of order \\(n \\times m\\).\n" +
        "- A full 5-mark answer shows: AB, then \\((AB)'\\), then \\(B'\\) and \\(A'\\), then \\(B'A'\\), and a last line saying the two are equal.",
      formula: {
        label: "Column times row",
        latex: "\\begin{bmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{bmatrix} \\begin{bmatrix} b_1 & b_2 & b_3 \\end{bmatrix} = \\begin{bmatrix} a_1 b_1 & a_1 b_2 & a_1 b_3 \\\\ a_2 b_1 & a_2 b_2 & a_2 b_3 \\\\ a_3 b_1 & a_3 b_2 & a_3 b_3 \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 3 \\\\ -1 \\\\ 7 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 2 & -5 & 9 \\end{bmatrix}\\), verify that \\((AB)' = B'A'\\).",
        steps: [
          "\\(AB = \\begin{bmatrix} 6 & -15 & 27 \\\\ -2 & 5 & -9 \\\\ 14 & -35 & 63 \\end{bmatrix}\\): the first row is 3 times B, the second is \\(-1\\) times B, the third is 7 times B.",
          "So \\((AB)' = \\begin{bmatrix} 6 & -2 & 14 \\\\ -15 & 5 & -35 \\\\ 27 & -9 & 63 \\end{bmatrix}\\).",
          "\\(B' = \\begin{bmatrix} 2 \\\\ -5 \\\\ 9 \\end{bmatrix}\\) and \\(A' = \\begin{bmatrix} 3 & -1 & 7 \\end{bmatrix}\\).",
          "\\(B'A' = \\begin{bmatrix} 6 & -2 & 14 \\\\ -15 & 5 & -35 \\\\ 27 & -9 & 63 \\end{bmatrix}\\): the first row is 2 times \\(A'\\), the second is \\(-5\\) times \\(A'\\), the third is 9 times \\(A'\\).",
          "The two matrices are equal, hence \\((AB)' = B'A'\\).",
        ],
        answer: "\\((AB)' = B'A' = \\begin{bmatrix} 6 & -2 & 14 \\\\ -15 & 5 & -35 \\\\ 27 & -9 & 63 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find AB for \\(A = \\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & -3 \\end{bmatrix}\\).",
        steps: ["Row 1 is 2 times B and row 2 is 5 times B."],
        answer: "\\(AB = \\begin{bmatrix} 2 & -6 \\\\ 5 & -15 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "A is \\(3 \\times 1\\) and B is \\(1 \\times 3\\). Write the orders of AB and BA.", answer: "AB is \\(3 \\times 3\\) and BA is \\(1 \\times 1\\)" },
        { prompt: "Find BA for \\(A = \\begin{bmatrix} 1 \\\\ 0 \\\\ -2 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 4 & 7 & 3 \\end{bmatrix}\\).", answer: "\\(BA = [4 + 0 - 6] = [-2]\\)" },
      ],
      pyqExampleId: "78105e58-7c3f-442b-862a-4bf909b2c52f",
      traps: [
        {
          title: "A′B′ in place of B′A′",
          body: "With A a column and B a row, \\(A'\\) is a row and \\(B'\\) a column, so \\(A'B'\\) is a single number (order \\(1 \\times 1\\)) and can never equal the \\(3 \\times 3\\) matrix \\((AB)'\\).",
        },
        {
          title: "One sign wrong in nine",
          body: "Each row of AB is one element of the column times the whole row. When the column element is negative, every sign in that row flips. Check each row against that rule before transposing.",
        },
        {
          title: "Transposing the wrong way",
          body: "\\((AB)'\\) takes the ROWS of AB as its columns. Writing AB again with a few elements swapped is not its transpose: row 1 of AB must appear as column 1.",
        },
      ],
    },
  ],
};
