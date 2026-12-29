import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_MX_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Inverse of a Matrix",
  title: "Inverse of a Matrix",
  oneLineDefinition:
    "Finding an inverse from a power, from an equation in A, or from the adjoint, and the rules an inverse follows.",
  whyItMatters:
    "5 questions, 3 of them MODERATE. Look for a product that equals I before you use the adjoint.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmmx-direct",
      name: "Inverse of powers and of a 2 by 2 matrix",
      intuition:
        "\\(B\\) is the inverse of \\(A\\) when \\(AB=I\\). So if you ever see \\(A\\cdot A=I\\), the work is finished: \\(A\\) is its own inverse. For a 2 by 2 matrix the adjoint is written down at sight.",
      definition:
        "- \\(\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\).\n" +
        "- \\((A^n)^{-1}=(A^{-1})^n\\).\n" +
        "- \\(A^2=I\\): \\(A^{-1}=A\\), and also \\((A^3)^{-1}=A\\).\n" +
        "- \\(\\begin{bmatrix}1&t\\\\-t&1\\end{bmatrix}\\) has determinant \\(1+t^2\\) and adjoint equal to its transpose.",
      formula: {
        label: "Inverse of a 2 by 2 matrix",
        latex: "A^{-1}=\\dfrac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}",
      },
      authoredExample: {
        prompt: "\\(A=\\begin{bmatrix}3&4\\\\-2&-3\\end{bmatrix}\\). Find \\((A^5)^{-1}\\).",
        steps: [
          "\\(A^2=\\begin{bmatrix}9-8&12-12\\\\-6+6&-8+9\\end{bmatrix}=I\\).",
          "\\(A^5=A\\), and \\(A^{-1}=A\\).",
        ],
        answer: "\\(A\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix}5&3\\\\3&2\\end{bmatrix}\\).",
        steps: [
          "Determinant: \\(10-9=1\\).",
        ],
        answer: "\\(\\begin{bmatrix}2&-3\\\\-3&5\\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "\\(|A|=4\\). \\(|A^{-1}|\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\((A^{-1})^{-1}\\)?", answer: "\\(A\\)" },
        { prompt: "\\(\\begin{bmatrix}2&0\\\\0&5\\end{bmatrix}^{-1}\\)?", answer: "\\(\\begin{bmatrix}\\dfrac12&0\\\\0&\\dfrac15\\end{bmatrix}\\)" },
        { prompt: "Has \\(\\begin{bmatrix}2&4\\\\1&2\\end{bmatrix}\\) an inverse?", answer: "No" },
      ],
      pyqExampleId: "bc7cea7f-dc80-4913-ac3f-25de660ade49",
      traps: [
        {
          title: "Square it first",
          body: "Before finding \\(A^3\\) and then its inverse, look at \\(A^2\\). If it is \\(I\\), the answer is \\(A\\).",
        },
        {
          title: "Transpose, not A",
          body: "For the matrix with \\(\\tan\\dfrac\\alpha2\\) the inverse is \\(\\cos^2\\dfrac\\alpha2\\cdot A^T\\). The same option with \\(A\\) in place of \\(A^T\\) was printed first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmmx-equation",
      name: "Inverse from an equation and the adjoint rules",
      intuition:
        "An equation such as \\(A^2-5A+7I=O\\) hides a product that equals a multiple of \\(I\\). Take \\(A\\) out as a factor, and the other factor is the inverse, up to a number.",
      definition:
        "- \\(A^2+pA+qI=O\\) with \\(q\\ne0\\): \\(A(A+pI)=-qI\\), so \\(A^{-1}=-\\dfrac1q(A+pI)\\).\n" +
        "- \\(A\\,(\\operatorname{adj}A)=(\\operatorname{adj}A)\\,A=|A|I\\).\n" +
        "- \\(A^{-1}=\\dfrac{\\operatorname{adj}A}{|A|}\\), which needs \\(|A|\\ne0\\).\n" +
        "- \\((AB)^{-1}=B^{-1}A^{-1}\\).",
      formula: {
        label: "Matrix times its adjoint",
        latex: "A\\,(\\operatorname{adj}A)=|A|\\,I",
      },
      authoredExample: {
        prompt: "\\(A^2+3A-2I=O\\). Find \\(A^{-1}\\).",
        steps: [
          "\\(A(A+3I)=2I\\).",
          "Divide by 2.",
        ],
        answer: "\\(\\dfrac12(A+3I)\\)",
      },
      selfCheckExample: {
        prompt: "\\(A\\) is a \\(3\\times3\\) matrix with \\(|A|=6\\). Write \\(A\\,(\\operatorname{adj}A)\\).",
        steps: [
          "It is \\(|A|I\\).",
        ],
        answer: "\\(6I\\), a diagonal matrix with 6 in each diagonal place",
      },
      practiceSet: [
        { prompt: "\\(A^2-4I=O\\). \\(A^{-1}\\)?", answer: "\\(\\dfrac14A\\)" },
        { prompt: "\\((ABC)^{-1}\\)?", answer: "\\(C^{-1}B^{-1}A^{-1}\\)" },
        { prompt: "\\(A^2=A\\) and \\(A^{-1}\\) exists. \\(A\\)?", answer: "\\(I\\)" },
        { prompt: "\\(A^2-A+I=O\\). \\(A^{-1}\\)?", answer: "\\(I-A\\)" },
      ],
      pyqExampleId: "44d131e4-9273-40ec-bf67-fe7fe3f1cab0",
      traps: [
        {
          title: "Sign of the bracket",
          body: "From \\(A^2-5A+7I=O\\) take \\(7I\\) alone on one side: \\(7I=5A-A^2\\). So the bracket is \\(5I-A\\). The version \\(A-5I\\) was printed.",
        },
        {
          title: "A number, not a matrix",
          body: "\\(A\\,(\\operatorname{adj}A)\\) is \\(|A|I\\). The printed \\(AI\\) is just \\(A\\), so that statement is wrong.",
        },
      ],
    },
  ],
};
