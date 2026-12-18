import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose of a Matrix",
  title: "Transpose of a Matrix",
  oneLineDefinition:
    "The transpose A′ turns the rows of A into columns; it reverses products, (AB)′ = B′A′, and a matrix with A′A = I has orthonormal columns.",
  whyItMatters:
    "8 questions: 2 in 2024, 5 in 2025 and 1 in 2026. Five use the condition A′A = I (or AA′ = I or A + A′ = I): the same 3 × 3 matrix with 0, 2y, z in its first row was solved for x, y, z in 2024 and 2025, and A + A′ = I for a rotation matrix gave α in both years. The other three are the rules: (A′)′ = A in a product (2025), (A + 2B)′ (2025) and (kA)′ (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-transpose",
      name: "The transpose and its rules",
      intuition:
        "Transposing flips a matrix over its main diagonal: row 1 becomes column 1, and so on. Do it twice and you are back where you started. It passes through sums and scalars unchanged, but it reverses the order of a product, because rows and columns swap roles.",
      definition:
        "- If \\(A = [a_{ij}]_{m \\times n}\\) then \\(A' = [a_{ji}]_{n \\times m}\\).\n" +
        "- \\((A')' = A\\), \\((A + B)' = A' + B'\\), \\((kA)' = kA'\\).\n" +
        "- \\((AB)' = B'A'\\): the order reverses.\n" +
        "- Given \\(A'\\) and asked about A, transpose \\(A'\\) first, or use the rules to work with \\(A'\\) directly: \\((A + 2B)' = A' + 2B'\\).",
      formula: {
        label: "Rules of the transpose",
        latex: "(A')' = A, \\qquad (A + B)' = A' + B', \\qquad (kA)' = kA', \\qquad (AB)' = B'A'",
      },
      authoredExample: {
        prompt: "\\(A' = \\begin{bmatrix} 1 & 4 \\\\ 0 & 2 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 3 & 1 \\\\ 2 & 0 \\end{bmatrix}\\). Find \\((A - B)'\\).",
        steps: [
          "\\((A - B)' = A' - B'\\), with \\(B' = \\begin{bmatrix} 3 & 2 \\\\ 1 & 0 \\end{bmatrix}\\).",
          "\\(A' - B' = \\begin{bmatrix} -2 & 2 \\\\ -1 & 2 \\end{bmatrix}\\).",
        ],
        answer: "[[−2, 2], [−1, 2]]",
      },
      selfCheckExample: {
        prompt: "A is 2 × 5. What is the order of A′A?",
        steps: ["A′ is 5 × 2, so A′A is (5 × 2)(2 × 5)."],
        answer: "5 × 5",
      },
      practiceSet: [
        { prompt: "Simplify ((A′)′)′.", answer: "A′" },
        { prompt: "Write (ABC)′ in terms of transposes.", answer: "C′B′A′" },
      ],
      pyqExampleId: "f6c365c1-3b39-47e9-b018-f851d1f5d5b6",
      traps: [
        {
          title: "(AB)′ = A′B′",
          body: "The order reverses: (AB)′ = B′A′. A′B′ may not even be defined.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmmt-orthogonal",
      name: "Conditions like A′A = I and A + A′ = I",
      intuition:
        "Entry (i, j) of A′A is column i of A dotted with column j. So A′A = I says every column has length 1 and any two columns are at right angles. That turns one matrix equation into a few simple equations in the unknowns.",
      definition:
        "- \\((A'A)_{ij}\\) = column i · column j of A; \\((AA')_{ij}\\) = row i · row j.\n" +
        "- \\(A'A = I\\): each column has squared length 1, distinct columns have dot product 0. Solve the length equations for the unknowns (each gives ± roots).\n" +
        "- A rotation matrix satisfies \\(A'A = I\\), since \\(\\cos^2\\alpha + \\sin^2\\alpha = 1\\).\n" +
        "- For \\(A + A' = I\\) with a rotation matrix: the off-diagonal sines cancel and the diagonal gives \\(2\\cos\\alpha = 1\\).",
      formula: {
        label: "Columns of an orthogonal matrix",
        latex: "A'A = I \\iff \\text{columns of } A \\text{ have length } 1 \\text{ and are mutually perpendicular}",
      },
      authoredExample: {
        prompt: "Find p and q with \\(p, q > 0\\) if \\(A = \\begin{bmatrix} p & q \\\\ q & -p \\end{bmatrix}\\) satisfies \\(A'A = I\\) and \\(p = 2q\\).",
        steps: [
          "Column 1 length: \\(p^2 + q^2 = 1\\); columns are perpendicular since \\(pq - qp = 0\\).",
          "\\(4q^2 + q^2 = 1 \\Rightarrow q = \\dfrac{1}{\\sqrt{5}}\\), \\(p = \\dfrac{2}{\\sqrt{5}}\\).",
        ],
        answer: "p = 2/√5, q = 1/√5",
      },
      selfCheckExample: {
        prompt: "For the rotation matrix with \\(\\cos\\alpha\\) and \\(\\sin\\alpha\\), what does \\(A + A' = \\sqrt{2}\\,I\\) give?",
        steps: ["\\(2\\cos\\alpha = \\sqrt{2}\\), so \\(\\cos\\alpha = \\dfrac{1}{\\sqrt{2}}\\)."],
        answer: "α = π/4",
      },
      practiceSet: [
        { prompt: "Is [[0, 1], [1, 0]] orthogonal (A′A = I)?", answer: "Yes" },
        { prompt: "What is the determinant of a matrix with A′A = I?", answer: "±1" },
      ],
      pyqExampleId: "9eabd45a-674a-42b7-8c85-df44b87e27f0",
      traps: [
        {
          title: "Taking only the positive root",
          body: "5x² = 1 gives x = ±1/√5. Unless the question restricts the sign, give both.",
        },
      ],
    },
  ],
};
