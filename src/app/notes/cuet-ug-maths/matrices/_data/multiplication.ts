import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_MT_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Types of Matrices and Matrix Multiplication",
  title: "Types of Matrices and Matrix Multiplication",
  oneLineDefinition:
    "The names for special matrices, when two matrices are equal, and how to multiply them: rows of the first against columns of the second.",
  whyItMatters:
    "This page has 7 questions, all EASY, at least one every year. Three are on types and equality: naming the identity matrix, classifying a matrix built from a rule, and reading two equal matrices. Four are on products: the order of a product (twice) and two products to work out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmmt-types",
      name: "Types of matrices and equality",
      intuition:
        "A matrix is a rectangular table of numbers, named by its order: rows by columns. A few shapes get their own names because they behave simply: a diagonal matrix has zeros everywhere off the main diagonal, a scalar matrix is a diagonal matrix with one repeated number, and the identity is the scalar matrix with 1s. When a matrix is given by a rule for its entries, write it out before naming it.",
      definition:
        "- \\(A = [a_{ij}]_{m \\times n}\\): \\(a_{ij}\\) sits in row i and column j. Square means m = n.\n" +
        "- **Diagonal:** every off-diagonal entry is 0. **Scalar:** diagonal with all diagonal entries equal. **Identity (unit) I:** scalar with 1s. **Zero matrix O:** every entry 0.\n" +
        "- Every scalar matrix is diagonal, and every diagonal matrix is symmetric; not the other way round.\n" +
        "- **Equal matrices** have the same order and equal corresponding entries, so A = B gives one equation per position.\n" +
        "- An m × n matrix has mn entries, so a matrix with a prime number p of entries is 1 × p or p × 1.",
      formula: {
        label: "Entry rules",
        latex:
          "\\text{diagonal: } a_{ij} = 0\\ (i \\ne j), \\qquad \\text{scalar: } a_{ij} = 0\\ (i \\ne j),\\ a_{ii} = k, \\qquad A = B \\text{ when } a_{ij} = b_{ij} \\text{ for all } i, j",
      },
      authoredExample: {
        prompt: "Write the 2 × 2 matrix with \\(a_{ij} = i \\cdot j\\) and say whether it is diagonal, scalar or symmetric.",
        steps: [
          "\\(a_{11} = 1,\\ a_{12} = 2,\\ a_{21} = 2,\\ a_{22} = 4\\), so \\(A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}\\).",
          "The off-diagonal entries are not 0: not diagonal, so not scalar.",
          "\\(a_{12} = a_{21}\\), so A equals its transpose: symmetric.",
        ],
        answer: "Symmetric, but neither diagonal nor scalar",
      },
      selfCheckExample: {
        prompt: "Name every type that fits \\(\\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix}\\): diagonal, scalar, identity, symmetric.",
        steps: [
          "Off-diagonal entries are 0: diagonal. Both diagonal entries are 5: scalar.",
          "The diagonal entries are not 1: not the identity. It equals its transpose: symmetric.",
        ],
        answer: "Diagonal, scalar and symmetric; not the identity",
      },
      practiceSet: [
        { prompt: "How many orders can a matrix with 12 entries have?", answer: "6: 1 × 12, 2 × 6, 3 × 4, 4 × 3, 6 × 2, 12 × 1" },
        { prompt: "If \\(\\begin{bmatrix} x + y & 7 \\\\ 9 & x - y \\end{bmatrix} = \\begin{bmatrix} 6 & 7 \\\\ 9 & 2 \\end{bmatrix}\\), find x and y.", answer: "x = 4, y = 2" },
        { prompt: "Is every diagonal matrix a scalar matrix?", answer: "No: its diagonal entries need not be equal" },
      ],
      pyqExampleId: "1cf277ae-addc-461c-be58-adb9a89ec964",
      traps: [
        {
          title: "Scalar needs equal diagonal entries",
          body: "A diagonal matrix with different numbers on its diagonal is not scalar, and only the scalar matrix with 1s is the identity. Check the diagonal entries one by one.",
        },
        {
          title: "Equal matrices need the same order",
          body: "A 2 × 3 matrix can never equal a 3 × 2 one, whatever their entries. Compare orders before equating entries.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmmt-product",
      name: "The order rule and multiplying matrices",
      intuition:
        "Each entry of AB is a row of A run against a column of B: multiply the matching numbers and add. That only works when a row of A is as long as a column of B, which is the whole order rule. The product keeps the rows of A and the columns of B. Matrix multiplication is not like multiplying numbers: the order matters, and two non-zero matrices can multiply to zero.",
      definition:
        "- AB exists only when the number of columns of A equals the number of rows of B.\n" +
        "- \\((m \\times p)(p \\times n)\\) gives an \\(m \\times n\\) matrix; the inner numbers must match and the outer ones survive.\n" +
        "- Entry (i, j) of AB is row i of A times column j of B, summed.\n" +
        "- In general \\(AB \\ne BA\\); one may even exist without the other. AB = O does not force A = O or B = O.\n" +
        "- Addition and scalar multiplication need nothing but the same order and act entry by entry; AI = IA = A.",
      formula: {
        label: "Matrix product",
        latex: "[A]_{m \\times p}\\,[B]_{p \\times n} = [C]_{m \\times n}, \\qquad c_{ij} = \\sum_{k=1}^{p} a_{ik}\\,b_{kj}",
      },
      authoredExample: {
        prompt:
          "Find AB and BA for \\(A = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}\\).",
        steps: [
          "AB, row 1: \\(1 \\cdot 3 + 2 \\cdot 2 = 7\\), \\(1 \\cdot 1 + 2 \\cdot 4 = 9\\). Row 2: \\(0 - 2 = -2\\), \\(0 - 4 = -4\\).",
          "BA, row 1: \\(3 \\cdot 1 + 1 \\cdot 0 = 3\\), \\(3 \\cdot 2 + 1 \\cdot (-1) = 5\\). Row 2: \\(2 + 0 = 2\\), \\(4 - 4 = 0\\).",
        ],
        answer: "\\(AB = \\begin{bmatrix} 7 & 9 \\\\ -2 & -4 \\end{bmatrix}\\), \\(BA = \\begin{bmatrix} 3 & 5 \\\\ 2 & 0 \\end{bmatrix}\\): not equal",
      },
      selfCheckExample: {
        prompt: "A is a 4 × 3 matrix and AB is a 4 × 5 matrix. What is the order of B?",
        steps: [
          "B must have as many rows as A has columns: 3.",
          "AB takes its columns from B: 5.",
        ],
        answer: "3 × 5",
      },
      practiceSet: [
        { prompt: "Find \\(\\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\end{bmatrix}\\).", answer: "\\([-2]\\)" },
        { prompt: "Is the product of two 2 × 3 matrices defined?", answer: "No: 3 columns cannot meet 2 rows" },
        { prompt: "Find \\(\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}^2\\).", answer: "The zero matrix, though the matrix itself is not zero" },
      ],
      pyqExampleId: "e75b400f-3f08-44fd-a3ab-ff78372c4026",
      traps: [
        {
          title: "Inner orders must match",
          body: "For AB, the columns of A must equal the rows of B. A 2 × 3 matrix times a 3 × 2 matrix is a 2 × 2 matrix; the reverse product is 3 × 3.",
        },
        {
          title: "AB and BA differ",
          body: "Never swap the factors of a matrix product. Even when both exist and have the same order, AB and BA are usually different.",
        },
        {
          title: "Row of the first, column of the second",
          body: "Entry (i, j) uses row i of the left matrix and column j of the right one. Using two rows, or the right matrix's rows, gives a wrong product of the right shape.",
        },
      ],
    },
  ],
};
