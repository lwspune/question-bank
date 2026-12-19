import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_MT_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication of Matrices",
  title: "Multiplication of Matrices",
  oneLineDefinition:
    "Each entry of AB is a row of A multiplied into a column of B, so AB exists only when A has as many columns as B has rows.",
  whyItMatters:
    "21 questions, the most in this chapter: 7 in 2023, 3 in 2024, 9 in 2025 and 2 in 2026, all MCQs but three 2-mark answers. Twelve are plain products, seven of them with a single row or column, and [2, 3; 5, 7] times [2; 5] = [19; 45] was set in both 2023 and 2025. Four multiply by I or a scalar matrix, and five ask for a power, such as A²⁵ and A¹⁰⁰ for A = I, or A³ = 4A.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmmt-product",
      name: "Row into column: the product AB",
      intuition:
        "To fill the entry in row i and column j of AB, run along row i of A and down column j of B, multiplying in pairs and adding. The shapes must match for the pairs to come out even.",
      definition:
        "- If A is \\(m \\times n\\) and B is \\(n \\times p\\), then AB is \\(m \\times p\\). The inner numbers must agree.\n" +
        "- \\((AB)_{ij}\\) = row i of A times column j of B, term by term, added.\n" +
        "- A row (\\(1 \\times n\\)) times a column (\\(n \\times 1\\)) is a \\(1 \\times 1\\) matrix, one number in brackets.\n" +
        "- A column (\\(m \\times 1\\)) times a row (\\(1 \\times p\\)) is a full \\(m \\times p\\) matrix.\n" +
        "- In general \\(AB \\neq BA\\); one may exist when the other does not.",
      formula: {
        label: "Entry of a product",
        latex: "(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{in}b_{nj}",
      },
      authoredExample: {
        prompt: "Find AB and BA for \\(A = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}\\).",
        steps: [
          "AB: row 1 \\((1, 2)\\) gives \\(3 + 4 = 7\\) and \\(1 + 8 = 9\\); row 2 \\((0, -1)\\) gives \\(-2\\) and \\(-4\\).",
          "BA: row 1 \\((3, 1)\\) gives \\(3\\) and \\(6 - 1 = 5\\); row 2 \\((2, 4)\\) gives \\(2\\) and \\(4 - 4 = 0\\).",
        ],
        answer: "\\(AB = \\begin{bmatrix} 7 & 9 \\\\ -2 & -4 \\end{bmatrix}\\), \\(BA = \\begin{bmatrix} 3 & 5 \\\\ 2 & 0 \\end{bmatrix}\\), so \\(AB \\neq BA\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 0 \\\\ 2 \\end{bmatrix}\\).",
        steps: ["\\(1 + 0 + 6\\)."],
        answer: "\\([7]\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\begin{bmatrix} 3 & 4 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 3 & 4 \\\\ 6 & 8 \\end{bmatrix}\\)" },
        { prompt: "A is \\(2 \\times 3\\) and B is \\(3 \\times 4\\). Give the order of AB, and say whether BA exists.", answer: "AB is \\(2 \\times 4\\); BA does not exist" },
      ],
      pyqExampleId: "e8d856d5-0e87-4728-8ac4-674d10cc5939",
      traps: [
        {
          title: "Multiplying entry by entry",
          body: "\\(\\begin{bmatrix} 2 & 3 \\\\ 5 & 7 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 5 \\end{bmatrix}\\) is not \\(\\begin{bmatrix} 4 & 6 \\\\ 25 & 35 \\end{bmatrix}\\). Each row meets the whole column: \\(4 + 15 = 19\\), \\(10 + 35 = 45\\).",
        },
        {
          title: "The wrong shape",
          body: "A \\(2 \\times 2\\) times a \\(2 \\times 1\\) is \\(2 \\times 1\\), a column. The row \\([19 \\;\\; 45]\\) is a printed wrong option.",
        },
        {
          title: "Row times column is one number",
          body: "\\([6 \\;\\; 5]\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = [-6 + 5] = [-1]\\), not \\([-6 \\;\\; 5]\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmmt-identity",
      name: "The identity and scalar matrices",
      intuition:
        "I behaves like the number 1: multiplying by it changes nothing. A scalar matrix kI behaves like the number k: it multiplies every entry by k.",
      definition:
        "- \\(AI = IA = A\\) for any square A of the same order.\n" +
        "- \\((kI)A = A(kI) = kA\\): every entry of A is multiplied by k.\n" +
        "- \\(AO = OA = O\\) for the zero matrix.",
      formula: {
        label: "Identity and scalar",
        latex: "AI = IA = A, \\qquad (kI)A = kA",
      },
      authoredExample: {
        prompt: "Simplify \\((3I)^2\\) and use it to find \\((3I)^2\\begin{bmatrix} 1 & -1 \\\\ 0 & 2 \\end{bmatrix}\\).",
        steps: [
          "\\((3I)^2 = 9I^2 = 9I\\).",
          "\\(9I\\) times a matrix multiplies every entry by 9.",
        ],
        answer: "\\(\\begin{bmatrix} 9 & -9 \\\\ 0 & 18 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(I\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\).",
        steps: ["I changes nothing."],
        answer: "\\(\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\begin{bmatrix} 5 & 0 \\\\ 0 & 5 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 5 \\\\ 10 \\end{bmatrix}\\)" },
        { prompt: "Find \\(\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}\\begin{bmatrix} 7 & 1 \\\\ 2 & 9 \\end{bmatrix}\\).", answer: "The zero matrix" },
      ],
      pyqExampleId: "32874f65-5ebf-41e3-9c0e-36c4fed25d01",
      traps: [
        {
          title: "Keeping only the diagonal",
          body: "\\(\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}I\\) is the whole matrix. The option \\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 4 \\end{bmatrix}\\) wrongly copies I's zeros.",
        },
        {
          title: "Adding the scalar",
          body: "\\(\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\begin{bmatrix} 4 & 0 \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 4 & 8 \\\\ 12 & 16 \\end{bmatrix}\\). Adding 4 to the diagonal gives the wrong option \\(\\begin{bmatrix} 5 & 2 \\\\ 3 & 8 \\end{bmatrix}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmmt-powers",
      name: "Powers of a matrix",
      intuition:
        "Work out A² once. It is usually I, A, the zero matrix or a multiple of A, and that pattern carries every higher power without more multiplying.",
      definition:
        "- \\(A^2 = AA\\), \\(A^3 = A^2A\\), and so on (A must be square).\n" +
        "- \\(I^n = I\\) for every n.\n" +
        "- If \\(A^2 = I\\): even powers are I, odd powers are A.\n" +
        "- If \\(A^2 = A\\) (an idempotent matrix): every power is A.\n" +
        "- If \\(A^2 = kA\\): \\(A^3 = kA^2 = k^2A\\), and \\(A^n = k^{n-1}A\\).",
      formula: {
        label: "When A² = kA",
        latex: "A^2 = kA \\;\\Rightarrow\\; A^n = k^{n-1}A",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}\\), find \\(A^{10}\\) and \\(A^{11}\\).",
        steps: [
          "\\(A^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\).",
          "So \\(A^{10} = (A^2)^5 = I\\) and \\(A^{11} = A^{10}A = A\\).",
        ],
        answer: "\\(A^{10} = I\\), \\(A^{11} = A\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(A^2\\) for \\(A = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}\\).",
        steps: ["Row 1 \\((0, 1)\\) meets column 2 \\((1, 0)\\) to give 0; every entry is 0."],
        answer: "The zero matrix",
      },
      practiceSet: [
        { prompt: "For \\(A = \\begin{bmatrix} 3 & 3 \\\\ 3 & 3 \\end{bmatrix}\\), write \\(A^2\\) as a multiple of A.", answer: "\\(A^2 = 6A\\)" },
        { prompt: "Find \\(A^2\\) for \\(A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 1 & 4 \\\\ 0 & 1 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "24852568-e4e1-4370-8605-fdf4a0ee1bdc",
      traps: [
        {
          title: "Multiplying the power into the entries",
          body: "\\(I^{25} = I\\), not \\(25I\\). Powers of a matrix are repeated products, not multiples.",
        },
        {
          title: "Squaring each entry",
          body: "\\(A^2\\) is \\(A \\times A\\) by row into column. For \\(\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\), squaring each entry gives a matrix of 1s; the true \\(A^2\\) is \\(2A\\), and \\(A^3 = 4A\\).",
        },
      ],
    },
  ],
};
