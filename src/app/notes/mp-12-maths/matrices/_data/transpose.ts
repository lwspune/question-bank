import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose of a Matrix",
  title: "Transpose of a Matrix",
  oneLineDefinition:
    "The transpose A′ writes the rows of A as columns, so an m × n matrix becomes n × m, and it obeys four rules: (A′)′ = A, (kA)′ = kA′, (A + B)′ = A′ + B′ and (AB)′ = B′A′.",
  whyItMatters:
    "4 questions: 2 in 2023, 1 in 2025 and 1 in 2026. Two are written: the 2023 Q8 (2 marks) asked for (A + B)′, and the 2026 Q16 OR (3 marks) gave A′ and B and asked to verify (A + B)′ = A′ + B′. The other two are the same MCQ, set in 2023 and 2025: A + A′ = I for the rotation matrix, giving α = π/3.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-transpose",
      name: "The transpose and its four rules",
      intuition:
        "Read row 1 of A and write it down as column 1 of A′, then row 2 as column 2, and so on. Entries move; they never change value or sign.",
      definition:
        "- If \\(A = [a_{ij}]\\) is \\(m \\times n\\), its transpose \\(A' = [a_{ji}]\\) is \\(n \\times m\\).\n" +
        "- \\((A')' = A\\), so when a question gives \\(A'\\), transposing it once gives A.\n" +
        "- \\((kA)' = kA'\\) for any number k, and \\((A + B)' = A' + B'\\).\n" +
        "- \\((AB)' = B'A'\\): the order of the product is reversed.\n" +
        "- To VERIFY a rule, work out the left side and the right side separately, then say that they are equal.",
      formula: {
        label: "Rules of the transpose",
        latex: "(A')' = A, \\quad (kA)' = kA', \\quad (A + B)' = A' + B', \\quad (AB)' = B'A'",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 1 & 2 \\\\ -3 & 0 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 4 & -1 \\\\ 2 & 5 \\end{bmatrix}\\), find \\((AB)'\\) and show that it equals \\(B'A'\\), not \\(A'B'\\).",
        steps: [
          "\\(AB = \\begin{bmatrix} 4 + 4 & -1 + 10 \\\\ -12 + 0 & 3 + 0 \\end{bmatrix} = \\begin{bmatrix} 8 & 9 \\\\ -12 & 3 \\end{bmatrix}\\), so \\((AB)' = \\begin{bmatrix} 8 & -12 \\\\ 9 & 3 \\end{bmatrix}\\).",
          "\\(B' = \\begin{bmatrix} 4 & 2 \\\\ -1 & 5 \\end{bmatrix}\\) and \\(A' = \\begin{bmatrix} 1 & -3 \\\\ 2 & 0 \\end{bmatrix}\\).",
          "\\(B'A' = \\begin{bmatrix} 4 + 4 & -12 + 0 \\\\ -1 + 10 & 3 + 0 \\end{bmatrix} = \\begin{bmatrix} 8 & -12 \\\\ 9 & 3 \\end{bmatrix}\\), the same as \\((AB)'\\).",
          "\\(A'B' = \\begin{bmatrix} 4 + 3 & 2 - 15 \\\\ 8 + 0 & 4 + 0 \\end{bmatrix} = \\begin{bmatrix} 7 & -13 \\\\ 8 & 4 \\end{bmatrix}\\), which is different.",
        ],
        answer: "\\((AB)' = B'A' = \\begin{bmatrix} 8 & -12 \\\\ 9 & 3 \\end{bmatrix}\\), while \\(A'B' = \\begin{bmatrix} 7 & -13 \\\\ 8 & 4 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the transpose of \\(\\begin{bmatrix} 6 & -2 & 0 \\\\ 1 & 7 & 3 \\end{bmatrix}\\).",
        steps: ["Row 1 \\((6, -2, 0)\\) becomes column 1 and row 2 \\((1, 7, 3)\\) becomes column 2. The order changes from \\(2 \\times 3\\) to \\(3 \\times 2\\)."],
        answer: "\\(\\begin{bmatrix} 6 & 1 \\\\ -2 & 7 \\\\ 0 & 3 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "If \\(A' = \\begin{bmatrix} 5 & 1 \\\\ 0 & -2 \\end{bmatrix}\\), write A.", answer: "\\(A = \\begin{bmatrix} 5 & 0 \\\\ 1 & -2 \\end{bmatrix}\\)" },
        { prompt: "A is a \\(2 \\times 5\\) matrix. What is the order of \\(A'\\)?", answer: "\\(5 \\times 2\\)" },
        { prompt: "Write \\((3A)'\\) in terms of \\(A'\\).", answer: "\\(3A'\\)" },
      ],
      pyqExampleId: "1446543a-ade9-42d0-a0d3-865acbda660f",
      traps: [
        {
          title: "Given A′, not A",
          body: "When a question gives \\(A'\\) and B, first transpose to get A. Adding \\(A'\\) straight to B adds the wrong matrices, and when A is not square their orders do not even match.",
        },
        {
          title: "The product rule reverses",
          body: "\\((AB)' = B'A'\\), not \\(A'B'\\). The worked example shows the two are different matrices.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmmt-rotation",
      name: "A + A′ and the rotation matrix",
      intuition:
        "Adding a matrix to its transpose adds each entry to its mirror image across the diagonal. In the rotation matrix the two mirror entries are \\(-\\sin\\alpha\\) and \\(\\sin\\alpha\\), so they cancel and only the cosines are left.",
      definition:
        "- In \\(A + A'\\) each diagonal entry doubles, and the entries in places \\((i, j)\\) and \\((j, i)\\) both become \\(a_{ij} + a_{ji}\\).\n" +
        "- For \\(A = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}\\), \\(A' = \\begin{bmatrix} \\cos\\alpha & \\sin\\alpha \\\\ -\\sin\\alpha & \\cos\\alpha \\end{bmatrix}\\).\n" +
        "- So \\(A + A' = \\begin{bmatrix} 2\\cos\\alpha & 0 \\\\ 0 & 2\\cos\\alpha \\end{bmatrix} = 2\\cos\\alpha \\, I\\).\n" +
        "- An equation such as \\(A + A' = I\\) therefore fixes \\(\\cos\\alpha\\) alone: match the diagonal entries and solve.",
      formula: {
        label: "A + A′ for the rotation matrix",
        latex: "A + A' = 2\\cos\\alpha \\, I",
      },
      authoredExample: {
        prompt: "Find \\(A + A'\\) for \\(A = \\begin{bmatrix} 3 & -2 \\\\ 6 & 1 \\end{bmatrix}\\).",
        steps: [
          "\\(A' = \\begin{bmatrix} 3 & 6 \\\\ -2 & 1 \\end{bmatrix}\\).",
          "Diagonal: \\(3 + 3 = 6\\) and \\(1 + 1 = 2\\). Off the diagonal: \\(-2 + 6 = 4\\) in both places.",
        ],
        answer: "\\(A + A' = \\begin{bmatrix} 6 & 4 \\\\ 4 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "For \\(A = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}\\), find \\(A - A'\\).",
        steps: ["The cosines cancel on the diagonal; off the diagonal \\(-\\sin\\alpha - \\sin\\alpha\\) and \\(\\sin\\alpha - (-\\sin\\alpha)\\)."],
        answer: "\\(\\begin{bmatrix} 0 & -2\\sin\\alpha \\\\ 2\\sin\\alpha & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "For the rotation matrix A with \\(\\cos\\alpha\\) and \\(\\sin\\alpha\\), what is \\(A + A'\\) when \\(\\alpha = 0\\)?", answer: "\\(2I\\), since \\(\\cos 0 = 1\\)" },
        { prompt: "Find \\(A + A'\\) for \\(A = \\begin{bmatrix} 0 & 7 \\\\ -7 & 0 \\end{bmatrix}\\).", answer: "The zero matrix O" },
      ],
      pyqExampleId: "4753b470-3a1d-43e9-a78b-ec55ecc8e387",
      traps: [
        {
          title: "Adding the matrix to itself",
          body: "\\(A + A'\\) is not \\(2A\\). In the rotation matrix the sines cancel instead of doubling, and only \\(2\\cos\\alpha\\) is left on the diagonal.",
        },
        {
          title: "Reading the sine instead of the cosine",
          body: "The equation comes from the diagonal, so it fixes \\(\\cos\\alpha\\). An angle at which the SINE has the needed value is one of the printed wrong options.",
        },
      ],
    },
  ],
};
