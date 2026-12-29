import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_MX_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Singular Matrices and Inverses",
  title: "Singular Matrices and Inverses",
  oneLineDefinition:
    "When an inverse exists, how to use it in an equation, and how a matrix equation gives it.",
  whyItMatters:
    "7 questions, 6 of them EASY. For a two by two matrix the inverse takes one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemmx-singular",
      name: "Singular matrices",
      intuition:
        "A matrix with determinant 0 is singular and has no inverse. So the word singular is an equation for the unknown.",
      definition:
        "- Singular: \\(|A|=0\\). Non-singular: \\(|A|\\ne0\\).\n" +
        "- \\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\).\n" +
        "- Two proportional rows make a matrix singular.",
      formula: {
        label: "Singular matrix",
        latex: "ad-bc=0",
      },
      authoredExample: {
        prompt: "\\(\\begin{pmatrix}k&6\\\\2&k-1\\end{pmatrix}\\) is singular. Find \\(k\\).",
        steps: [
          "\\(k(k-1)-12=0\\).",
          "\\((k-4)(k+3)=0\\).",
        ],
        answer: "4 or \\(-3\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\begin{pmatrix}3&x\\\\5&10\\end{pmatrix}\\) has no inverse. Find \\(x\\).",
        steps: [
          "\\(30-5x=0\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Is \\(\\begin{pmatrix}2&4\\\\3&6\\end{pmatrix}\\) singular?", answer: "Yes" },
        { prompt: "Is \\(\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\) singular?", answer: "No" },
        { prompt: "\\(\\begin{pmatrix}x&1\\\\9&x\\end{pmatrix}\\) singular. \\(x\\)?", answer: "\\(\\pm3\\)" },
        { prompt: "\\(|A|=0\\). \\(|A^5|\\)?", answer: "0" },
      ],
      pyqExampleId: "0de4810d-a8ea-4ced-866b-d46958fa37a9",
      traps: [
        {
          title: "Minus times minus",
          body: "\\(8-(-1)(4\\lambda)=8+4\\lambda\\). Losing one minus gives \\(\\lambda=2\\) in place of \\(-2\\), and both are printed.",
        },
        {
          title: "A double root",
          body: "\\((8-k)(4-k)+4=(k-6)^2\\). One answer is correct here, so do not look for a second.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemmx-solve",
      name: "Solving with the inverse",
      intuition:
        "\\(A^{-1}\\) undoes \\(A\\). Multiply on the side where \\(A\\) stands, because the order matters.",
      definition:
        "- \\(\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\).\n" +
        "- \\(AX=B\\) gives \\(X=A^{-1}B\\).\n" +
        "- \\(XA=B\\) gives \\(X=BA^{-1}\\).\n" +
        "- For a column \\(X\\), you may also solve the two equations directly.",
      formula: {
        label: "Inverse, two by two",
        latex: "\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\dfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}",
      },
      authoredExample: {
        prompt: "\\(\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}X=\\begin{pmatrix}4\\\\11\\end{pmatrix}\\). Find \\(X\\).",
        steps: [
          "Determinant 1, inverse \\(\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}\\).",
          "\\(X=\\begin{pmatrix}12-11\\\\-20+22\\end{pmatrix}\\).",
        ],
        answer: "\\(\\begin{pmatrix}1\\\\2\\end{pmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "\\(X\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}=\\begin{pmatrix}3&7\\end{pmatrix}\\). Find \\(X\\).",
        steps: [
          "Inverse: \\(\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}\\). \\(X=\\begin{pmatrix}3&-6+7\\end{pmatrix}\\).",
        ],
        answer: "\\(\\begin{pmatrix}3&1\\end{pmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Inverse of \\(\\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}\\)?", answer: "\\(\\begin{pmatrix}\\dfrac12&0\\\\0&\\dfrac15\\end{pmatrix}\\)" },
        { prompt: "\\((AB)^{-1}\\)?", answer: "\\(B^{-1}A^{-1}\\)" },
        { prompt: "\\(AXB=C\\). \\(X\\)?", answer: "\\(A^{-1}CB^{-1}\\)" },
        { prompt: "Inverse of \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)?", answer: "\\(\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\)" },
      ],
      pyqExampleId: "f45aba87-716e-499f-9c06-bb07875d8475",
      traps: [
        {
          title: "Left or right",
          body: "For \\(XA=B\\), \\(A^{-1}B\\) is wrong. Multiply the answer by \\(A\\) on the right and see if \\(B\\) comes back.",
        },
        {
          title: "Exchange and change signs",
          body: "The diagonal entries change places. The other two stay and change their signs. Doing both to all four is a common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemmx-equation",
      name: "Inverse from a matrix equation",
      intuition:
        "If a polynomial in \\(A\\) is zero, the term with \\(I\\) becomes a multiple of \\(A^{-1}\\) after one multiplication. No entries are needed.",
      definition:
        "- Multiply every term by \\(A^{-1}\\): \\(A^2\\to A\\), \\(A\\to I\\), \\(I\\to A^{-1}\\).\n" +
        "- \\(A(A-kI)=mI\\) gives \\(A^{-1}=\\dfrac1m(A-kI)\\).\n" +
        "- \\(I+A+\\dots+A^{m-1}=O\\) gives \\(A^m=I\\), so \\(A^{-1}=A^{m-1}\\).",
      formula: {
        label: "Multiply by the inverse",
        latex: "A^2+pA+qI=O\\ \\Rightarrow\\ qA^{-1}=-A-pI",
      },
      authoredExample: {
        prompt: "\\(A^2-5A+6I=O\\). Find \\(6A^{-1}\\).",
        steps: [
          "Multiply by \\(A^{-1}\\): \\(A-5I+6A^{-1}=O\\).",
        ],
        answer: "\\(5I-A\\)",
      },
      selfCheckExample: {
        prompt: "\\(I+A+A^2=O\\). Write \\(A^{-1}\\) as a power of \\(A\\).",
        steps: [
          "Multiply by \\(A\\): \\(A+A^2+A^3=O\\), so \\(A^3=I\\).",
        ],
        answer: "\\(A^2\\)",
      },
      practiceSet: [
        { prompt: "\\(A^2=I\\). \\(A^{-1}\\)?", answer: "\\(A\\)" },
        { prompt: "\\(A^2=3A\\), \\(A\\) invertible. \\(A\\)?", answer: "\\(3I\\)" },
        { prompt: "\\(A^3=2I\\). \\(A^{-1}\\)?", answer: "\\(\\dfrac12A^2\\)" },
        { prompt: "\\(A^2+A=I\\). \\(A^{-1}\\)?", answer: "\\(A+I\\)" },
      ],
      pyqExampleId: "82764006-66ae-48de-afbe-90eae3c72dc1",
      traps: [
        {
          title: "Keep the I",
          body: "\\(4A\\) becomes \\(4I\\), not 4. A number cannot be subtracted from a matrix.",
        },
        {
          title: "Divide at the end",
          body: "From \\(A(A-I)=20I\\) the inverse is \\(\\dfrac{1}{20}(A-I)\\). \\(20(A-I)\\) is printed for those who put 20 on the wrong side.",
        },
      ],
    },
  ],
};
