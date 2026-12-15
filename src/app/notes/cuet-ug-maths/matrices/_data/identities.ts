import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_MT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Matrix Identities: Powers and Polynomials",
  title: "Matrix Identities: Powers and Polynomials",
  oneLineDefinition:
    "Working out a polynomial in a matrix, and simplifying an expression when you are told a power such as A² = A or A² = I.",
  whyItMatters:
    "This page has 6 questions, 4 of them MODERATE and 3 from 2026 alone. Two give a 2 × 2 matrix and ask about a polynomial in it, such as which multiple of I makes it zero. Four give no matrix at all, only a fact like A² = A, A² = I, or AB = A with BA = B, and ask you to simplify.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmmt-polynomial",
      name: "Polynomials in a 2 × 2 matrix",
      intuition:
        "An expression such as A² − 5A + 2I is worked out entry by entry once you have A². The constant term becomes a multiple of I, because a number cannot be added to a matrix. For any 2 × 2 matrix there is a short cut: it satisfies its own quadratic, whose coefficients are its trace (the sum of the diagonal) and its determinant.",
      definition:
        "- Find A² by multiplying A by itself, never by squaring each entry.\n" +
        "- A constant c in a matrix polynomial stands for cI.\n" +
        "- For \\(A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\): \\(A^2 - (a + d)A + (ad - bc)I = O\\). This is the Cayley-Hamilton theorem for a 2 × 2 matrix.\n" +
        "- To find an unknown coefficient, compute the other terms and compare with O entry by entry, or read it off the trace and determinant.",
      formula: {
        label: "A 2 × 2 matrix satisfies its own quadratic",
        latex: "A^2 - (a + d)A + (ad - bc)I = O \\quad \\text{for } A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\), show that \\(A^2 - 5A - 2I = O\\).",
        steps: [
          "\\(A^2 = \\begin{bmatrix} 1 + 6 & 2 + 8 \\\\ 3 + 12 & 6 + 16 \\end{bmatrix} = \\begin{bmatrix} 7 & 10 \\\\ 15 & 22 \\end{bmatrix}\\).",
          "\\(A^2 - 5A = \\begin{bmatrix} 7 - 5 & 10 - 10 \\\\ 15 - 15 & 22 - 20 \\end{bmatrix} = \\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix} = 2I\\).",
          "So \\(A^2 - 5A - 2I = O\\). Check: the trace is 5 and the determinant is −2.",
        ],
        answer: "\\(A^2 - 5A - 2I = O\\)",
      },
      selfCheckExample: {
        prompt: "For \\(A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}\\), find k such that \\(A^2 - kA + 10I = O\\).",
        steps: [
          "The trace is 4 + 3 = 7 and the determinant is 12 − 2 = 10.",
          "So \\(A^2 - 7A + 10I = O\\).",
        ],
        answer: "k = 7",
      },
      practiceSet: [
        { prompt: "Find \\(A^2\\) for \\(A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\).", answer: "I" },
        { prompt: "Does \\(A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 3 \\end{bmatrix}\\) satisfy \\(A^2 - 6A + 9I = O\\)?", answer: "Yes: trace 6, determinant 9" },
        { prompt: "Find \\(A^2\\) for \\(A = \\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 4 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "4cefc980-ac51-40ac-992a-edccaa51b1d8",
      traps: [
        {
          title: "A² is not the squares of the entries",
          body: "Square a matrix by multiplying it by itself. Squaring each entry gives the right answer only for a diagonal matrix.",
        },
        {
          title: "The constant term carries I",
          body: "In A² − 4A + kI, the number k multiplies the identity, so it lands only on the diagonal. Adding k to every entry is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmmt-idempotent",
      name: "Simplifying with A² = A, A² = I and other given products",
      intuition:
        "When a question gives you a fact like A² = A and no matrix, it wants algebra, not arithmetic. A and I commute, so any expression in A and I expands exactly like an ordinary polynomial in x, as long as no other matrix is mixed in. Then each power of A collapses using the given fact, and the expression shrinks to a few terms.",
      definition:
        "- A and I commute (AI = IA = A), so \\((aI + bA)^n\\) expands by the binomial theorem, with I playing the part of 1.\n" +
        "- **Idempotent:** \\(A^2 = A\\) gives \\(A^n = A\\) for every n ≥ 1.\n" +
        "- **Involutory:** \\(A^2 = I\\) gives \\(A^n = A\\) for odd n and \\(A^n = I\\) for even n.\n" +
        "- With two matrices, \\((A + B)^2 = A^2 + AB + BA + B^2\\): the middle term is 2AB only if AB = BA.\n" +
        "- Given two products such as AB and BA, write a power like \\(A^2 = A \\cdot A\\) and replace one A by the product it equals.\n" +
        "- A² = A does not mean A = I or A = O: A cannot be cancelled unless it is invertible.",
      formula: {
        label: "Powers from a given square",
        latex: "A^2 = A \\Rightarrow A^n = A, \\qquad A^2 = I \\Rightarrow A^{2k} = I,\\ A^{2k+1} = A, \\qquad (A + B)^2 = A^2 + AB + BA + B^2",
      },
      authoredExample: {
        prompt: "If \\(A^2 = A\\), simplify \\((I + A)^3 - 7A\\).",
        steps: [
          "\\((I + A)^2 = I + 2A + A^2 = I + 3A\\).",
          "\\((I + A)^3 = (I + 3A)(I + A) = I + A + 3A + 3A^2 = I + 7A\\).",
          "So \\((I + A)^3 - 7A = I\\).",
        ],
        answer: "I",
      },
      selfCheckExample: {
        prompt: "If \\(A^2 = I\\), simplify \\((A + I)^2\\).",
        steps: [
          "\\((A + I)^2 = A^2 + 2A + I\\), since A and I commute.",
          "\\(= I + 2A + I = 2A + 2I\\).",
        ],
        answer: "\\(2(A + I)\\)",
      },
      practiceSet: [
        { prompt: "If \\(A^2 = A\\), find \\(A^5\\).", answer: "A" },
        { prompt: "If \\(A^2 = I\\), find \\(A^7\\).", answer: "A" },
        { prompt: "Is \\((A + B)^2 = A^2 + 2AB + B^2\\) for all square matrices of the same order?", answer: "No: only when AB = BA" },
      ],
      pyqExampleId: "18ad1ec9-e836-47b8-bcf4-cbb5a012e9f0",
      traps: [
        {
          title: "Binomial expansion needs commuting",
          body: "Expanding like ordinary algebra is safe for A with I, or A with itself. With two different matrices, keep AB and BA as separate terms.",
        },
        {
          title: "Do not cancel A",
          body: "From A² = A you cannot divide by A to get A = I. Many matrices other than I and O satisfy A² = A.",
        },
        {
          title: "Collapse every power",
          body: "After expanding, replace each A², A³ and higher power using the given fact before collecting terms, or the coefficients come out wrong.",
        },
      ],
    },
  ],
};
