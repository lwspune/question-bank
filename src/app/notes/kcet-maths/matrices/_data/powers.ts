import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_MX_POWERS_NOTE: SubtopicNote = {
  subtopicName: "Powers and Special Squares",
  title: "Powers and Special Squares",
  oneLineDefinition:
    "Using a simple square to find a high power, expanding brackets with the identity, and powers of skew symmetric matrices.",
  whyItMatters:
    "8 questions, 2 from 2022 and 2 from 2025. Never multiply ten times: find the square and look at it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmmx-power",
      name: "High powers from the square",
      intuition:
        "If \\(A^2\\) is a number times \\(A\\), then every further multiplication by \\(A\\) only brings in the same number again. If \\(A^2=O\\), all higher powers vanish as well.",
      definition:
        "- \\(A^2=kA\\): \\(A^n=k^{n-1}A\\).\n" +
        "- \\(A^2=O\\): \\((aI+bA)^n=a^nI+na^{n-1}bA\\).\n" +
        "- \\(A^2=I\\): even powers are \\(I\\) and odd powers are \\(A\\).\n" +
        "- Diagonal matrix: raise each diagonal entry to the power.\n" +
        "- The identity commutes with every matrix, so the binomial theorem works for \\(aI+bA\\).",
      formula: {
        label: "Power of a matrix with A² = kA",
        latex: "A^2=kA\\ \\Rightarrow\\ A^n=k^{\\,n-1}A",
      },
      authoredExample: {
        prompt: "\\(A=\\begin{bmatrix}2&2\\\\1&1\\end{bmatrix}\\). Find \\(A^5\\).",
        steps: [
          "\\(A^2=\\begin{bmatrix}6&6\\\\3&3\\end{bmatrix}=3A\\).",
          "\\(A^5=3^4A\\).",
        ],
        answer: "\\(81A\\)",
      },
      selfCheckExample: {
        prompt: "\\(N=\\begin{bmatrix}0&3\\\\0&0\\end{bmatrix}\\). Find \\((2I+N)^4\\).",
        steps: [
          "\\(N^2=O\\).",
          "\\(2^4I+4\\cdot2^3N\\).",
        ],
        answer: "\\(16I+32N\\)",
      },
      practiceSet: [
        { prompt: "\\(A^2=5A\\). \\(A^4\\)?", answer: "\\(125A\\)" },
        { prompt: "\\(A^2=I\\). \\(A^{15}\\)?", answer: "\\(A\\)" },
        { prompt: "\\(\\begin{bmatrix}2&0\\\\0&3\\end{bmatrix}^3\\)?", answer: "\\(\\begin{bmatrix}8&0\\\\0&27\\end{bmatrix}\\)" },
        { prompt: "\\(A^2=O\\). \\((I+A)^6\\)?", answer: "\\(I+6A\\)" },
      ],
      pyqExampleId: "3cc96c3e-6e40-4e52-bb70-bbf6d3bae0bd",
      traps: [
        {
          title: "One less in the power",
          body: "From \\(A^2=2A\\) you get \\(A^3=4A=2^2A\\). So \\(A^{10}\\) has \\(2^9\\). The option \\(2^{10}A\\) counts one step too many.",
        },
        {
          title: "The factor n",
          body: "In \\((aI+bA)^n\\) the second term is \\(n\\,a^{n-1}bA\\). One option leaves out \\(n\\) and another has \\(a^n\\) in place of \\(a^{n-1}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmmx-idempotent",
      name: "Matrices with A² = A",
      intuition:
        "If \\(A^2=A\\), then every power of \\(A\\) is \\(A\\) itself. So any expression in \\(A\\) and \\(I\\) shrinks to the form \\(pI+qA\\), and you only have to count.",
      definition:
        "- \\(A^2=A\\): \\(A^3=A\\), \\(A^4=A\\) and so on.\n" +
        "- \\((I+A)^3=I+3A+3A^2+A^3=I+7A\\).\n" +
        "- \\((I-A)^2=I-2A+A=I-A\\). So every power of \\(I-A\\) is \\(I-A\\).\n" +
        "- \\(AB=B\\) and \\(BA=A\\): then \\(A^2=A\\) and \\(B^2=B\\).",
      formula: {
        label: "All powers of I + A when A² = A",
        latex: "(I+A)^n=I+(2^n-1)A",
      },
      authoredExample: {
        prompt: "\\(A^2=A\\). Simplify \\((I+A)^4-15A\\).",
        steps: [
          "\\((I+A)^2=I+3A\\).",
          "\\((I+3A)^2=I+6A+9A=I+15A\\).",
        ],
        answer: "\\(I\\)",
      },
      selfCheckExample: {
        prompt: "\\(A^2=A\\). Simplify \\((2I-A)^2\\).",
        steps: [
          "\\(4I-4A+A^2\\).",
        ],
        answer: "\\(4I-3A\\)",
      },
      practiceSet: [
        { prompt: "\\(A^2=A\\). \\(A^{50}\\)?", answer: "\\(A\\)" },
        { prompt: "\\(A^2=A\\). \\((I-A)^9\\)?", answer: "\\(I-A\\)" },
        { prompt: "\\(A^2=A\\). \\(A(I-A)\\)?", answer: "\\(O\\)" },
        { prompt: "\\(A^2=A\\). \\((I+A)^2\\)?", answer: "\\(I+3A\\)" },
      ],
      pyqExampleId: "f024759d-9248-4696-9691-91638554148f",
      traps: [
        {
          title: "Add all the A terms",
          body: "\\(3A+3A^2+A^3\\) is \\(3A+3A+A=7A\\). Stopping at \\(3A\\) or \\(4A\\) is the usual slip.",
        },
        {
          title: "Put brackets in the right place",
          body: "For \\(AB=B\\), \\(BA=A\\): write \\(A^2=A(BA)=(AB)A=BA=A\\). You may move brackets, but never exchange \\(A\\) and \\(B\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmmx-skew",
      name: "Symmetric and skew symmetric results",
      intuition:
        "To name a matrix, take its transpose and compare. If the matrix comes back, it is symmetric. If its negative comes back, it is skew symmetric.",
      definition:
        "- \\((AB)'=B'A'\\), \\((A+B)'=A'+B'\\) and \\((A^n)'=(A')^n\\).\n" +
        "- \\(A\\) skew symmetric: odd powers are skew symmetric and even powers are symmetric.\n" +
        "- \\(A,B\\) symmetric: \\(AB+BA\\) is symmetric and \\(AB-BA\\) is skew symmetric.\n" +
        "- \\(A+A'\\) is symmetric and \\(A-A'\\) is skew symmetric, for every square \\(A\\).",
      formula: {
        label: "Transpose of a product",
        latex: "(AB)'=B'A'",
      },
      authoredExample: {
        prompt: "\\(A\\) and \\(B\\) are skew symmetric. What is \\(AB-BA\\)?",
        steps: [
          "\\((AB-BA)'=B'A'-A'B'\\).",
          "\\(B'A'=(-B)(-A)=BA\\), and \\(A'B'=AB\\).",
          "So the transpose is \\(BA-AB\\).",
        ],
        answer: "Skew symmetric",
      },
      selfCheckExample: {
        prompt: "\\(A\\) is skew symmetric. What is \\(A^{50}\\)?",
        steps: [
          "\\((-A)^{50}=A^{50}\\).",
        ],
        answer: "Symmetric",
      },
      practiceSet: [
        { prompt: "\\((AB)'\\) for symmetric \\(A,B\\)?", answer: "\\(BA\\)" },
        { prompt: "\\(A\\) symmetric. \\(A^7\\)?", answer: "Symmetric" },
        { prompt: "\\(A-A'\\)?", answer: "Skew symmetric" },
        { prompt: "\\(|A|\\ne0\\). Does \\(A^{-1}\\) exist?", answer: "Yes" },
      ],
      pyqExampleId: "21e7fadd-a67a-4b2d-a7d9-aa06316d22e6",
      traps: [
        {
          title: "Look at the power only",
          body: "2021 is odd, so \\((-1)^{\\,2021}=-1\\) and the matrix stays skew symmetric. The size of the power does not matter.",
        },
        {
          title: "The order turns round",
          body: "\\((AB)'\\) is \\(B'A'\\). Writing \\(A'B'\\) would make \\(AB-BA\\) look symmetric.",
        },
      ],
    },
  ],
};
