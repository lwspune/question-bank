import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_SYMMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Symmetric and Skew-Symmetric Matrices",
  title: "Symmetric and Skew-Symmetric Matrices",
  oneLineDefinition:
    "A square matrix is symmetric when A′ = A and skew symmetric when A′ = −A, and every square matrix is the sum of a symmetric and a skew symmetric part.",
  whyItMatters:
    "6 questions, the most in this chapter: 3 in 2024, 2 in 2025 and 1 in 2026. Two are written 2-mark Q8 OR answers: verify that A − A′ is skew symmetric (2024) and show that a 3 × 3 matrix is skew symmetric (2025). The one-mark parts ask the definitions (a blank in 2024, a true or false in 2025), the symmetric plus skew symmetric theorem (2024), and an MCQ on AB − BA for symmetric A and B (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-skew",
      name: "Symmetric and skew symmetric: the definitions",
      intuition:
        "Fold a square matrix along its leading diagonal. If each entry lands on an equal entry, the matrix is symmetric. If each lands on its negative, it is skew symmetric, and then a diagonal entry, which lands on itself, can only be 0.",
      definition:
        "- A square matrix A is **symmetric** if \\(A' = A\\), that is \\(a_{ji} = a_{ij}\\) for all i and j.\n" +
        "- A square matrix A is **skew symmetric** if \\(A' = -A\\), that is \\(a_{ji} = -a_{ij}\\) for all i and j.\n" +
        "- In a skew symmetric matrix, putting \\(i = j\\) gives \\(a_{ii} = -a_{ii}\\), so \\(2a_{ii} = 0\\): every diagonal entry is 0.\n" +
        "- To SHOW a matrix is skew symmetric, write \\(A'\\) in full, take out the minus sign to get \\(-A\\), and conclude \\(A' = -A\\).",
      formula: {
        label: "The two tests",
        latex: "\\text{symmetric: } A' = A, \\qquad \\text{skew symmetric: } A' = -A",
      },
      authoredExample: {
        prompt: "Find x, y and z if \\(\\begin{bmatrix} 0 & x & -3 \\\\ 5 & 0 & y \\\\ z & -8 & 0 \\end{bmatrix}\\) is skew symmetric.",
        steps: [
          "Skew symmetric means \\(a_{ji} = -a_{ij}\\) for every pair.",
          "\\(a_{12} = x\\) and \\(a_{21} = 5\\), so \\(x = -5\\).",
          "\\(a_{23} = y\\) and \\(a_{32} = -8\\), so \\(y = 8\\).",
          "\\(a_{31} = z\\) and \\(a_{13} = -3\\), so \\(z = 3\\). The diagonal is already all 0.",
        ],
        answer: "\\(x = -5\\), \\(y = 8\\), \\(z = 3\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\begin{bmatrix} 2 & -7 \\\\ -7 & 4 \\end{bmatrix}\\) symmetric, skew symmetric or neither?",
        steps: ["Its transpose is the same matrix, since both off-diagonal entries are \\(-7\\)."],
        answer: "Symmetric",
      },
      practiceSet: [
        { prompt: "Can a skew symmetric matrix have 5 as a diagonal entry?", answer: "No: every diagonal entry of a skew symmetric matrix is 0" },
        { prompt: "Which square matrix is both symmetric and skew symmetric?", answer: "The zero matrix: \\(A' = A\\) and \\(A' = -A\\) give \\(A = -A\\), so \\(A = O\\)" },
      ],
      pyqExampleId: "f0b99839-74bc-4ddc-b693-e99e013bb78b",
      traps: [
        {
          title: "Mixing up the two names",
          body: "\\(A' = -A\\) makes A SKEW symmetric, not symmetric; \\(A' = A\\) is symmetric. A true or false part that pairs \\(A' = -A\\) with the word symmetric is false.",
        },
        {
          title: "One pair is not enough",
          body: "Every pair \\(a_{ij}, a_{ji}\\) must be negatives and every diagonal entry 0. \\(\\begin{bmatrix} 0 & 2 \\\\ -2 & 1 \\end{bmatrix}\\) is not skew symmetric, because of the 1 on its diagonal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmmt-split",
      name: "A + A′, A − A′ and splitting a square matrix",
      intuition:
        "Adding A to its mirror image makes the mirror entries equal, so the sum is symmetric. Subtracting makes them opposite, so the difference is skew symmetric. Half of each, added back together, gives A again.",
      definition:
        "- **Theorem 1.** For any square matrix A, \\(A + A'\\) is symmetric and \\(A - A'\\) is skew symmetric.\n" +
        "- Proof for \\(B = A + A'\\): \\(B' = (A + A')' = A' + (A')' = A' + A = B\\).\n" +
        "- Proof for \\(C = A - A'\\): \\(C' = (A - A')' = A' - A = -(A - A') = -C\\).\n" +
        "- **Theorem 2.** Any square matrix is the sum of a symmetric and a skew symmetric matrix: \\(A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A')\\).\n" +
        "- To VERIFY that \\(A - A'\\) is skew symmetric for a given A, find \\(A - A'\\), then find its transpose, and show that the transpose is \\(-(A - A')\\).",
      formula: {
        label: "Symmetric part plus skew symmetric part",
        latex: "A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A')",
      },
      authoredExample: {
        prompt: "Express \\(A = \\begin{bmatrix} 4 & -3 \\\\ 5 & 2 \\end{bmatrix}\\) as the sum of a symmetric and a skew symmetric matrix.",
        steps: [
          "\\(A' = \\begin{bmatrix} 4 & 5 \\\\ -3 & 2 \\end{bmatrix}\\).",
          "\\(P = \\tfrac{1}{2}(A + A') = \\tfrac{1}{2}\\begin{bmatrix} 8 & 2 \\\\ 2 & 4 \\end{bmatrix} = \\begin{bmatrix} 4 & 1 \\\\ 1 & 2 \\end{bmatrix}\\), and \\(P' = P\\), so P is symmetric.",
          "\\(Q = \\tfrac{1}{2}(A - A') = \\tfrac{1}{2}\\begin{bmatrix} 0 & -8 \\\\ 8 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & -4 \\\\ 4 & 0 \\end{bmatrix}\\), and \\(Q' = -Q\\), so Q is skew symmetric.",
          "Check: \\(P + Q = \\begin{bmatrix} 4 & -3 \\\\ 5 & 2 \\end{bmatrix} = A\\).",
        ],
        answer: "\\(A = \\begin{bmatrix} 4 & 1 \\\\ 1 & 2 \\end{bmatrix} + \\begin{bmatrix} 0 & -4 \\\\ 4 & 0 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "For \\(A = \\begin{bmatrix} 2 & 9 \\\\ 1 & 6 \\end{bmatrix}\\), write \\(A - A'\\).",
        steps: ["Diagonal: \\(2 - 2 = 0\\), \\(6 - 6 = 0\\). Off the diagonal: \\(9 - 1 = 8\\) and \\(1 - 9 = -8\\)."],
        answer: "\\(\\begin{bmatrix} 0 & 8 \\\\ -8 & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "True or false: \\(A + A'\\) is symmetric for every square matrix A.", answer: "True, by Theorem 1" },
        { prompt: "Find \\(\\tfrac{1}{2}(A + A')\\) for \\(A = \\begin{bmatrix} 0 & 6 \\\\ 2 & 0 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 0 & 4 \\\\ 4 & 0 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "0a64c5bc-77c0-49e7-a3ae-b3a67df6bc27",
      traps: [
        {
          title: "Forgetting the halves",
          body: "\\(A + A'\\) and \\(A - A'\\) add up to \\(2A\\), not A. Each part needs its \\(\\tfrac{1}{2}\\).",
        },
        {
          title: "A bare matrix is not a verification",
          body: "Writing \\(A - A'\\) and stopping does not show it is skew symmetric. Write its transpose too and state that the transpose equals \\(-(A - A')\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmmt-commutator",
      name: "Products of symmetric matrices: AB − BA",
      intuition:
        "Take the transpose of a product with the order-reversing rule, then put A′ = A and B′ = B. AB turns into BA, so AB − BA turns into its own negative.",
      definition:
        "- \\((AB)' = B'A'\\). For symmetric A and B this gives \\((AB)' = BA\\).\n" +
        "- \\((AB - BA)' = B'A' - A'B' = BA - AB = -(AB - BA)\\), so \\(AB - BA\\) is skew symmetric.\n" +
        "- \\((AB + BA)' = BA + AB\\), so \\(AB + BA\\) is symmetric.\n" +
        "- AB itself is symmetric only when \\(AB = BA\\).",
      formula: {
        label: "Transpose of a product, for symmetric A and B",
        latex: "(AB - BA)' = BA - AB = -(AB - BA)",
      },
      authoredExample: {
        prompt: "If A is a symmetric matrix and B is a square matrix of the same order, show that \\(B'AB\\) is symmetric.",
        steps: [
          "Use the product rule on three matrices: \\((B'AB)' = B'A'(B')'\\).",
          "\\((B')' = B\\) and \\(A' = A\\), since A is symmetric.",
          "So \\((B'AB)' = B'AB\\), and \\(B'AB\\) is symmetric.",
        ],
        answer: "\\((B'AB)' = B'AB\\), so \\(B'AB\\) is symmetric",
      },
      selfCheckExample: {
        prompt: "A is a symmetric matrix. Show that \\(A^2\\) is symmetric.",
        steps: ["\\((A^2)' = (AA)' = A'A' = AA = A^2\\)."],
        answer: "\\((A^2)' = A^2\\), so \\(A^2\\) is symmetric",
      },
      practiceSet: [
        { prompt: "Write \\((ABC)'\\) in terms of \\(A'\\), \\(B'\\) and \\(C'\\).", answer: "\\(C'B'A'\\)" },
        { prompt: "If \\(A' = -A\\), find \\((A^2)'\\) in terms of A.", answer: "\\((A^2)' = (A')^2 = (-A)^2 = A^2\\)" },
      ],
      pyqExampleId: "88dd82a7-f2cb-4e31-823c-ef97000215bb",
      traps: [
        {
          title: "Picking the zero matrix",
          body: "\\(AB - BA\\) is O only when A and B commute, and symmetric matrices usually do not. The answer that is always right is skew symmetric.",
        },
        {
          title: "Keeping the order in a transpose",
          body: "\\((AB)' = B'A'\\), not \\(A'B'\\). With the order kept, \\((AB - BA)'\\) would come out as \\(AB - BA\\) and point to the wrong option, symmetric.",
        },
      ],
    },
  ],
};
