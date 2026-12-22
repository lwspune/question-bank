import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_MT_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication of Matrices",
  title: "Multiplication of Matrices",
  oneLineDefinition:
    "The product AB is defined when A has as many columns as B has rows, its order is the rows of A by the columns of B, and each element is a row of A multiplied into a column of B.",
  whyItMatters:
    "2 questions, both one-mark very short answers in Q3. The 2025 Q3(i) gave a 2 × 1 column A and a 1 × 2 row B and asked for BA, a single element in brackets. The 2026 Q3(i) asked for AB with A of order 2 × 3 and B of order 3 × 2, so four sums of three products each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmmt-defined",
      name: "When AB exists and what order it has",
      intuition:
        "Each element of AB pairs the elements of a row of A with the elements of a column of B, one by one. The pairing only works if a row of A and a column of B have the same length. So check the inner numbers of the orders first: if they match, the outer numbers give the order of the answer.",
      definition:
        "- If A is \\(m \\times n\\) and B is \\(n \\times p\\), then AB is defined and has order \\(m \\times p\\).\n" +
        "- If the number of columns of A is not the number of rows of B, AB is not defined.\n" +
        "- AB and BA are different products. One can exist when the other does not, and when both exist they can have different orders.\n" +
        "- A row matrix times a column matrix of the same length (\\(1 \\times n\\) by \\(n \\times 1\\)) is a \\(1 \\times 1\\) matrix: write the single element in brackets.\n" +
        "- A column times a row (\\(m \\times 1\\) by \\(1 \\times p\\)) is a full \\(m \\times p\\) matrix.",
      formula: {
        label: "Order of a product",
        latex: "A_{m \\times n} \\, B_{n \\times p} = (AB)_{m \\times p}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "columns of A, which must equal the rows of B" },
          { symbol: "\\(m \\times p\\)", meaning: "order of AB: rows of A by columns of B" },
        ],
      },
      authoredExample: {
        prompt: "Let \\(P = \\begin{bmatrix} 2 \\\\ -3 \\\\ 1 \\end{bmatrix}\\) and \\(Q = \\begin{bmatrix} 4 & 0 & -2 \\end{bmatrix}\\). Find QP and PQ.",
        steps: [
          "Q is \\(1 \\times 3\\) and P is \\(3 \\times 1\\), so QP is \\(1 \\times 1\\): \\(4(2) + 0(-3) + (-2)(1) = 8 + 0 - 2 = 6\\).",
          "P is \\(3 \\times 1\\) and Q is \\(1 \\times 3\\), so PQ is \\(3 \\times 3\\): element \\((i, j)\\) is the i-th entry of P times the j-th entry of Q.",
          "Row 1: \\(2 \\times 4, 2 \\times 0, 2 \\times (-2)\\). Row 2: \\(-3 \\times 4, -3 \\times 0, -3 \\times (-2)\\). Row 3: \\(1 \\times 4, 1 \\times 0, 1 \\times (-2)\\).",
        ],
        answer: "\\(QP = [6]\\) and \\(PQ = \\begin{bmatrix} 8 & 0 & -4 \\\\ -12 & 0 & 6 \\\\ 4 & 0 & -2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 4 & -3 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix}\\).",
        steps: ["A \\(1 \\times 2\\) row by a \\(2 \\times 1\\) column is \\(1 \\times 1\\): \\(4(2) + (-3)(5) = 8 - 15\\)."],
        answer: "\\([-7]\\)",
      },
      practiceSet: [
        { prompt: "A is \\(2 \\times 4\\) and B is \\(4 \\times 3\\). Write the order of AB and say whether BA is defined.", answer: "AB is \\(2 \\times 3\\); BA is not defined, because B has 3 columns and A has 2 rows" },
        { prompt: "What is the order of the product of a \\(1 \\times 5\\) row matrix and a \\(5 \\times 1\\) column matrix, taken in that order?", answer: "\\(1 \\times 1\\)" },
      ],
      pyqExampleId: "587f678e-9efa-4ff8-9426-dcaf9d979567",
      traps: [
        {
          title: "Finding AB when BA was asked",
          body: "Read the order of the letters. With a column A and a row B, BA is one number in brackets but AB is a full square matrix. Working the wrong one scores nothing.",
        },
        {
          title: "Using the inner numbers for the order",
          body: "For \\(3 \\times 2\\) times \\(2 \\times 4\\), the inner 2s only say the product exists. The order of the answer is the outer pair, \\(3 \\times 4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmmt-rowcol",
      name: "Row into column for every element",
      intuition:
        "To fill the box in row i and column j of AB, run your left finger along row i of A and your right finger down column j of B. Multiply the two numbers under your fingers at each step and add as you go.",
      definition:
        "- The element in row i, column j of AB is \\(a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{in}b_{nj}\\).\n" +
        "- Work one row of A at a time and write each sum in full, with brackets round negative numbers.\n" +
        "- Multiplication is associative, \\((AB)C = A(BC)\\), and distributive, \\(A(B + C) = AB + AC\\), when the products are defined.\n" +
        "- In general \\(AB \\neq BA\\), so never swap the two matrices to make the work easier.",
      formula: {
        label: "Element in row i and column j of AB",
        latex: "(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} \\, b_{kj}",
      },
      authoredExample: {
        prompt: "Find AB for \\(A = \\begin{bmatrix} 3 & 0 & -1 \\\\ 2 & 1 & 4 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & -2 \\\\ 0 & 3 \\\\ 5 & 2 \\end{bmatrix}\\).",
        steps: [
          "A is \\(2 \\times 3\\) and B is \\(3 \\times 2\\), so AB is \\(2 \\times 2\\).",
          "Row 1 of A: \\(3(1) + 0(0) + (-1)(5) = -2\\) and \\(3(-2) + 0(3) + (-1)(2) = -8\\).",
          "Row 2 of A: \\(2(1) + 1(0) + 4(5) = 22\\) and \\(2(-2) + 1(3) + 4(2) = 7\\).",
        ],
        answer: "\\(AB = \\begin{bmatrix} -2 & -8 \\\\ 22 & 7 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}\\begin{bmatrix} 3 & 0 \\\\ 1 & 4 \\end{bmatrix}\\).",
        steps: ["Row 1: \\(3 + 2 = 5\\) and \\(0 + 8 = 8\\). Row 2: \\(0 - 1 = -1\\) and \\(0 - 4 = -4\\)."],
        answer: "\\(\\begin{bmatrix} 5 & 8 \\\\ -1 & -4 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "For \\(A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 5 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 3 & 1 \\\\ -1 & 6 \\end{bmatrix}\\), find only the element in row 2, column 1 of AB.", answer: "\\(2(3) + 5(-1) = 1\\)" },
        { prompt: "Find \\(\\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 4 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 2 \\\\ 12 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "a81f8d11-401c-41df-8039-84e19e3722a0",
      traps: [
        {
          title: "Multiplying box by box",
          body: "AB is not found by multiplying the elements in the same position. That only works for adding. Each element of AB is a whole row of A times a whole column of B.",
        },
        {
          title: "A sign lost in a product",
          body: "A negative times a negative is positive: \\((-1)(-7) = 7\\). Put brackets round each negative element as you write the sum, and the sign takes care of itself.",
        },
      ],
    },
  ],
};
