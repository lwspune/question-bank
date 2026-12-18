import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_MULTIPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Multiplication of Matrices",
  title: "Multiplication of Matrices",
  oneLineDefinition:
    "AB is defined when A has as many columns as B has rows; its (i, j) entry is row i of A times column j of B, and in general AB ≠ BA.",
  whyItMatters:
    "20 questions, the biggest page of the chapter, with 4 to 6 in every year from 2023 to 2026. Eight compute a product or its order, including the same AB of a 2 × 3 and a 3 × 2 matrix in 2023 and 2024 and a CD − AB = O equation in 2026. Seven use matrix algebra: (A + I)³ − 7A when A² = A in 2023, 2024 and 2025 (and a squared version in 2026), A² = kA − 2I in 2026, and A³ − 23A − 40I = O twice in 2026. Five are rotation-matrix proofs: A³ in 2023, Aⁿ by induction in 2024, and in 2025 F(x)F(y) = F(x + y) once and the tan(α/2) identity twice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-product",
      name: "Multiplying two matrices",
      intuition:
        "Each entry of AB pairs a row of A with a column of B: multiply them entry by entry and add. The row and column must be the same length, which is why A's columns must match B's rows. Swap the order and you pair different rows and columns, so BA is usually different, or not even defined.",
      definition:
        "- If A is \\(m \\times n\\) and B is \\(n \\times p\\), then AB is \\(m \\times p\\).\n" +
        "- \\((AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\dots + a_{in}b_{nj}\\): row i of A times column j of B.\n" +
        "- **Not commutative:** in general \\(AB \\ne BA\\). A 2 × 3 times a 3 × 2 gives 2 × 2, but the reverse gives 3 × 3.\n" +
        "- Associative \\((AB)C = A(BC)\\) and distributive \\(A(B + C) = AB + AC\\); \\(AI = IA = A\\).\n" +
        "- \\(AB = O\\) does **not** force A = O or B = O.\n" +
        "- To find D from \\(CD = P\\) with C a 2 × 2: write \\(D = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\), multiply and equate entries (or use \\(D = C^{-1}P\\)).",
      formula: {
        label: "Product",
        latex: "A_{m \\times n} B_{n \\times p} = C_{m \\times p}, \\qquad c_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}",
      },
      authoredExample: {
        prompt: "Find AB for \\(A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 3 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 2 & 1 \\\\ 4 & 0 \\end{bmatrix}\\).",
        steps: [
          "Row 1 · columns: \\(1 \\cdot 2 + 2 \\cdot 4 = 10\\), \\(1 \\cdot 1 + 2 \\cdot 0 = 1\\).",
          "Row 2 · columns: \\(0 \\cdot 2 + 3 \\cdot 4 = 12\\), \\(0 \\cdot 1 + 3 \\cdot 0 = 0\\).",
        ],
        answer: "AB = [[10, 1], [12, 0]]",
      },
      selfCheckExample: {
        prompt: "A is 3 × 2 and B is 2 × 4. What are the orders of AB and BA?",
        steps: ["AB: 3 × 4. BA needs B's 4 columns to match A's 3 rows."],
        answer: "AB is 3 × 4; BA is not defined",
      },
      practiceSet: [
        { prompt: "Find [1 2 3] times the column [1, 0, −1].", answer: "[−2], a 1 × 1 matrix" },
        { prompt: "Give two non-zero 2 × 2 matrices whose product is O.", answer: "For example [[1, 0], [0, 0]] and [[0, 0], [0, 1]]" },
      ],
      pyqExampleId: "b51dc924-5199-474c-aaf7-8e71db1f8361",
      traps: [
        {
          title: "Multiplying entry by entry",
          body: "AB is not [aᵢⱼbᵢⱼ]. Each entry is a sum of products along a row and a column.",
        },
        {
          title: "Assuming BA = AB",
          body: "When a question asks for AB and BA, work out both: they usually differ, and may not have the same order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmmt-algebra",
      name: "Powers and polynomials of a matrix",
      intuition:
        "A square matrix can be squared and cubed, and a matrix that satisfies a simple equation like A² = A lets every higher power collapse back to A. For a given numerical matrix, compute A² and A³ once and check the stated equation entry by entry.",
      definition:
        "- \\(A^2 = AA\\), \\(A^3 = A^2A\\). Only square matrices have powers.\n" +
        "- If \\(A^2 = A\\) (idempotent), then \\(A^n = A\\) for every n ≥ 1.\n" +
        "- I commutes with every A, so the binomial expansion is valid: \\((I + A)^3 = I + 3A + 3A^2 + A^3\\).\n" +
        "- For \\(A^2 = kA + lI\\): compute \\(A^2\\), write \\(kA + lI\\) with k unknown, equate one entry, and check k in the others.\n" +
        "- To show \\(A^3 - pA - qI = O\\): compute \\(A^2\\), then \\(A^3 = A^2A\\), then the combination.",
      formula: {
        label: "Idempotent matrix",
        latex: "A^{2} = A \\;\\Rightarrow\\; A^{n} = A, \\qquad (I + A)^{3} = I + 3A + 3A^{2} + A^{3}",
      },
      authoredExample: {
        prompt: "If \\(A^2 = A\\), simplify \\((I - A)^2\\).",
        steps: [
          "\\((I - A)^2 = I - 2A + A^2\\).",
          "\\(= I - 2A + A = I - A\\).",
        ],
        answer: "I − A",
      },
      selfCheckExample: {
        prompt: "\\(A = \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix}\\). Find k with \\(A^2 = kA\\).",
        steps: ["\\(A^2 = \\begin{bmatrix} 4 & 0 \\\\ 0 & 4 \\end{bmatrix} = 2A\\)."],
        answer: "k = 2",
      },
      practiceSet: [
        { prompt: "If A² = A, what is A⁵?", answer: "A" },
        { prompt: "If A² = I, simplify (I + A)².", answer: "2I + 2A" },
      ],
      pyqExampleId: "2c060fb6-dde8-4a00-a57d-172c1f4bc6c0",
      traps: [
        {
          title: "Expanding (A + B)² as A² + 2AB + B²",
          body: "That needs AB = BA. It is safe with I and A, which commute, but not for two general matrices.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmmt-rotation",
      name: "Rotation matrices and their powers",
      intuition:
        "The matrix with cos θ and sin θ turns the plane through θ. Two turns add their angles, so multiplying two such matrices just adds the angles, and the n-th power turns through nθ. The proofs are the addition formulas for sine and cosine, written inside a matrix.",
      definition:
        "- For \\(A_\\theta = \\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}\\): \\(A_\\alpha A_\\beta = A_{\\alpha + \\beta}\\), using \\(\\cos(\\alpha + \\beta)\\) and \\(\\sin(\\alpha + \\beta)\\).\n" +
        "- Hence \\(A_\\theta^{\\,n} = A_{n\\theta}\\). Prove it by **induction**: true for n = 1; if true for n = k, then \\(A^{k+1} = A^{k}A = A_{k\\theta}A_\\theta = A_{(k+1)\\theta}\\).\n" +
        "- The same works for the 3 × 3 matrix with a rotation block and a 1 in the corner: \\(F(x)F(y) = F(x + y)\\).\n" +
        "- For identities with \\(\\tan\\dfrac{\\alpha}{2}\\): write \\(\\cos\\alpha = \\dfrac{1 - t^2}{1 + t^2}\\), \\(\\sin\\alpha = \\dfrac{2t}{1 + t^2}\\) with \\(t = \\tan\\dfrac{\\alpha}{2}\\), multiply out and simplify.",
      formula: {
        label: "Powers of a rotation",
        latex: "\\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}^{n} = \\begin{bmatrix} \\cos n\\theta & \\sin n\\theta \\\\ -\\sin n\\theta & \\cos n\\theta \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "For the rotation matrix \\(A_\\theta\\) above, find \\(A_\\theta^{\\,2}\\).",
        steps: [
          "Entry (1, 1): \\(\\cos^2\\theta - \\sin^2\\theta = \\cos 2\\theta\\); entry (1, 2): \\(2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\).",
          "The second row follows the same pattern.",
        ],
        answer: "[[cos 2θ, sin 2θ], [−sin 2θ, cos 2θ]]",
      },
      selfCheckExample: {
        prompt: "What is \\(A_\\theta^{\\,4}\\) when \\(\\theta = \\dfrac{\\pi}{2}\\)?",
        steps: ["\\(A^4 = A_{2\\pi}\\): \\(\\cos 2\\pi = 1\\), \\(\\sin 2\\pi = 0\\)."],
        answer: "I",
      },
      practiceSet: [
        { prompt: "What is A_α A_(−α)?", answer: "A₀ = I" },
        { prompt: "In the induction proof, what is the first step?", answer: "Check n = 1: A¹ = A_θ" },
      ],
      pyqExampleId: "72a50759-7b84-4844-8bc7-994e00fd57bf",
      traps: [
        {
          title: "Proving Aⁿ from A² and A³ only",
          body: "Two cases are not a proof for every n. State the n = k assumption and show the n = k + 1 case.",
        },
      ],
    },
  ],
};
