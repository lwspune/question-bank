import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DT_ADJOINT_NOTE: SubtopicNote = {
  subtopicName: "Adjoint and Inverse of a Matrix",
  title: "Adjoint and Inverse of a Matrix",
  oneLineDefinition:
    "The adjoint is the transpose of the matrix of cofactors; A · adj A = |A| I, so a square matrix with |A| ≠ 0 has the inverse adj A ÷ |A|.",
  whyItMatters:
    "27 questions, the most of any page in Determinants: 6 in 2023, 9 in 2024, 8 in 2025 and 4 in 2026. Fourteen find an inverse with the adjoint; one matrix, with rows 1 3 3, 1 4 3, 1 3 4, came 6 times, twice in each of 2023, 2024 and 2025, usually with A · adj A = |A| I to verify. Seven use (AB)⁻¹ = B⁻¹A⁻¹, proved in general or checked on two matrices, and one in 2023 solves CD − AB = O for D. Five give a matrix equation such as A² − 5A + 7I = O (2024 and 2025) and ask for A⁻¹ from it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmdt-adjoint",
      name: "Inverse by the adjoint",
      intuition:
        "Each cofactor measures how the determinant depends on one entry. Arranged and transposed, the cofactors form a matrix that, multiplied by A, gives |A| down the diagonal and zeros elsewhere. Divide by |A| and you have the inverse, which is why |A| = 0 means no inverse.",
      definition:
        "- **Adjoint:** \\(\\text{adj}\\,A = [A_{ij}]'\\), the transpose of the cofactor matrix.\n" +
        "- \\(A(\\text{adj}\\,A) = (\\text{adj}\\,A)A = |A|\\,I\\).\n" +
        "- A is **non-singular** if \\(|A| \\ne 0\\); then \\(A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A\\). If \\(|A| = 0\\), A is singular and has no inverse.\n" +
        "- For 2 × 2: \\(\\text{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}\\): swap the diagonal, negate the rest.\n" +
        "- Steps for 3 × 3: find |A|; find all nine cofactors with their signs; transpose; divide by |A|; check \\(AA^{-1} = I\\) on one row.",
      formula: {
        label: "Inverse",
        latex: "A\\,(\\text{adj}\\,A) = |A|\\,I, \\qquad A^{-1} = \\frac{1}{|A|}\\,\\text{adj}\\,A\\quad (|A| \\ne 0)",
      },
      authoredExample: {
        prompt: "Find \\(A^{-1}\\) for \\(A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{bmatrix}\\).",
        steps: [
          "\\(|A| = 1(2 - 0) - 2(0 - 0) + 0 = 2\\).",
          "Cofactors: \\(A_{11} = 2, A_{12} = 0, A_{13} = 0\\); \\(A_{21} = -4, A_{22} = 2, A_{23} = 0\\); \\(A_{31} = 0, A_{32} = 0, A_{33} = 1\\).",
          "\\(\\text{adj}\\,A = \\begin{bmatrix} 2 & -4 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}\\), so \\(A^{-1} = \\begin{bmatrix} 1 & -2 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & \\tfrac{1}{2} \\end{bmatrix}\\).",
        ],
        answer: "A⁻¹ = [[1, −2, 0], [0, 1, 0], [0, 0, ½]]",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}\\).",
        steps: ["\\(|A| = 6 - 4 = 2\\); adj \\(= \\begin{bmatrix} 2 & -1 \\\\ -4 & 3 \\end{bmatrix}\\)."],
        answer: "[[1, −½], [−2, 3/2]]",
      },
      practiceSet: [
        { prompt: "Does [[2, 4], [1, 2]] have an inverse?", answer: "No: its determinant is 0" },
        { prompt: "If |A| = 5 for a 3 × 3 matrix A, what is A · adj A?", answer: "5I" },
      ],
      pyqExampleId: "9c4f0ce2-da73-437b-bd89-d39bb40cfa2b",
      traps: [
        {
          title: "Forgetting to transpose",
          body: "adj A is the TRANSPOSE of the cofactor matrix: the cofactor of a₁₂ goes in position (2, 1). Skipping the transpose gives a wrong inverse that fails the AA⁻¹ = I check.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-product",
      name: "The inverse of a product",
      intuition:
        "To undo two steps you undo the last one first, like taking off shoes before socks. AB applies B and then A, so its inverse applies A⁻¹ first and B⁻¹ last: B⁻¹A⁻¹.",
      definition:
        "- \\((AB)^{-1} = B^{-1}A^{-1}\\) for invertible A, B of the same order.\n" +
        "- **Proof:** \\((AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I\\), and likewise \\((B^{-1}A^{-1})(AB) = I\\). By uniqueness of the inverse, \\((AB)^{-1} = B^{-1}A^{-1}\\).\n" +
        "- To verify on numbers: find AB and its inverse, find \\(B^{-1}\\) and \\(A^{-1}\\), multiply in that order, compare.\n" +
        "- To solve \\(CD = P\\) for D: \\(D = C^{-1}P\\).",
      formula: {
        label: "Reversal law",
        latex: "(AB)^{-1} = B^{-1}A^{-1}, \\qquad (ABC)^{-1} = C^{-1}B^{-1}A^{-1}",
      },
      authoredExample: {
        prompt: "\\(A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 2 & 0 \\\\ 0 & 1 \\end{bmatrix}\\). Find \\((AB)^{-1}\\) by the reversal law.",
        steps: [
          "\\(A^{-1} = \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\end{bmatrix}\\), \\(B^{-1} = \\begin{bmatrix} \\tfrac{1}{2} & 0 \\\\ 0 & 1 \\end{bmatrix}\\).",
          "\\(B^{-1}A^{-1} = \\begin{bmatrix} \\tfrac{1}{2} & -\\tfrac{1}{2} \\\\ 0 & 1 \\end{bmatrix}\\).",
        ],
        answer: "(AB)⁻¹ = [[½, −½], [0, 1]]",
      },
      selfCheckExample: {
        prompt: "Write \\((A^{-1}B)^{-1}\\) without brackets.",
        steps: ["Reverse the order and invert each: \\(B^{-1}(A^{-1})^{-1}\\)."],
        answer: "B⁻¹A",
      },
      practiceSet: [
        { prompt: "Is (AB)⁻¹ = A⁻¹B⁻¹ in general?", answer: "No: the order must be reversed" },
        { prompt: "If CD = P with C invertible, what is D?", answer: "D = C⁻¹P" },
      ],
      pyqExampleId: "3c119fee-e006-4962-9c43-7ff3b6fdd0c4",
      traps: [
        {
          title: "Multiplying C⁻¹ on the wrong side",
          body: "From CD = P, multiply by C⁻¹ on the LEFT: C⁻¹CD = C⁻¹P. Putting C⁻¹ on the right of P gives a different matrix.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-equation",
      name: "The inverse from a matrix equation",
      intuition:
        "If A satisfies an equation like A² − 5A + 7I = O, the identity can be isolated: 7I = 5A − A² = A(5I − A). Read that as A times something equals I, up to the 7, and the something over 7 is the inverse. No cofactors needed.",
      definition:
        "- First verify the equation: compute \\(A^2\\) (and \\(A^3\\) if needed) and substitute.\n" +
        "- From \\(A^2 - pA + qI = O\\) with \\(q \\ne 0\\): \\(qI = A(pI - A)\\), so \\(A^{-1} = \\dfrac{1}{q}(pI - A)\\).\n" +
        "- From a cubic \\(A^3 + pA^2 + rA + sI = O\\): multiply by \\(A^{-1}\\) to get \\(A^2 + pA + rI + sA^{-1} = O\\), so \\(A^{-1} = -\\dfrac{1}{s}(A^2 + pA + rI)\\).\n" +
        "- Check: \\(AA^{-1} = I\\).",
      formula: {
        label: "From a quadratic equation",
        latex: "A^{2} - pA + qI = O \\;\\Rightarrow\\; A^{-1} = \\frac{1}{q}\\,(pI - A)",
      },
      authoredExample: {
        prompt: "\\(A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}\\). Show \\(A^2 - 3A + I = O\\) and find \\(A^{-1}\\).",
        steps: [
          "\\(A^2 = \\begin{bmatrix} 5 & 3 \\\\ 3 & 2 \\end{bmatrix}\\); \\(A^2 - 3A + I = \\begin{bmatrix} 5 - 6 + 1 & 3 - 3 \\\\ 3 - 3 & 2 - 3 + 1 \\end{bmatrix} = O\\).",
          "\\(I = A(3I - A)\\), so \\(A^{-1} = 3I - A = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}\\).",
        ],
        answer: "A⁻¹ = [[1, −1], [−1, 2]]",
      },
      selfCheckExample: {
        prompt: "If \\(A^2 - 4A - 5I = O\\), write \\(A^{-1}\\) in terms of A.",
        steps: ["\\(5I = A^2 - 4A = A(A - 4I)\\)."],
        answer: "A⁻¹ = ⅕(A − 4I)",
      },
      practiceSet: [
        { prompt: "If A² = I, what is A⁻¹?", answer: "A" },
        { prompt: "If A³ = I, what is A⁻¹?", answer: "A²" },
      ],
      pyqExampleId: "1712e883-2a55-48da-b43f-de09b11f251b",
      traps: [
        {
          title: "Dropping the I",
          body: "pI − A is a matrix; p − A is meaningless. Write the identity matrix next to every number before subtracting.",
        },
      ],
    },
  ],
};
