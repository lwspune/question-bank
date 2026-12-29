import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_MX_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose, Symmetric and Skew-Symmetric Matrices",
  title: "Transpose, Symmetric and Skew-Symmetric Matrices",
  oneLineDefinition:
    "Exchanging rows and columns, and splitting a matrix into two special parts.",
  whyItMatters:
    "6 questions, 3 from 2026. Take the transpose of the given equation, and the answer appears.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemmx-parts",
      name: "Symmetric and skew-symmetric parts",
      intuition:
        "A symmetric matrix does not change under transpose, and a skew-symmetric one changes its sign. Every square matrix is a sum of one of each.",
      definition:
        "- Symmetric: \\(A^T=A\\). Skew-symmetric: \\(A^T=-A\\), with zeros on the diagonal.\n" +
        "- \\(A+A^T\\) is symmetric and \\(A-A^T\\) is skew-symmetric.\n" +
        "- \\(A=\\dfrac12(A+A^T)+\\dfrac12(A-A^T)\\).\n" +
        "- If \\(S\\) is symmetric and \\(K\\) is skew: \\((S+K)^T=S-K\\).",
      formula: {
        label: "Splitting a matrix",
        latex: "A=\\dfrac12\\left(A+A^T\\right)+\\dfrac12\\left(A-A^T\\right)",
      },
      authoredExample: {
        prompt: "Write \\(\\begin{pmatrix}4&1\\\\7&2\\end{pmatrix}\\) as a symmetric plus a skew-symmetric matrix.",
        steps: [
          "Average of 1 and 7: 4. Half of their difference: \\(\\mp3\\).",
        ],
        answer: "\\(\\begin{pmatrix}4&4\\\\4&2\\end{pmatrix}+\\begin{pmatrix}0&-3\\\\3&0\\end{pmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\begin{pmatrix}0&a&-3\\\\5&b&c\\\\3&-2&0\\end{pmatrix}\\) is skew-symmetric. Find \\(a,b,c\\).",
        steps: [
          "\\(a=-5\\), the diagonal is 0, and \\(c=-(-2)\\).",
        ],
        answer: "\\(a=-5\\), \\(b=0\\), \\(c=2\\)",
      },
      practiceSet: [
        { prompt: "Is \\(\\begin{pmatrix}1&6\\\\6&0\\end{pmatrix}\\) symmetric?", answer: "Yes" },
        { prompt: "\\(A\\) is symmetric. \\((3A)^T\\)?", answer: "\\(3A\\)" },
        { prompt: "Diagonal of a skew-symmetric matrix?", answer: "All zeros" },
        { prompt: "\\(\\begin{pmatrix}2&x\\\\8&5\\end{pmatrix}\\) is symmetric. \\(x\\)?", answer: "8" },
      ],
      pyqExampleId: "0efb1f2e-9763-42a8-a397-42ae134ea804",
      traps: [
        {
          title: "Diagonal stays",
          body: "Transposing exchanges only the entries off the diagonal. So \\(A-B\\) keeps 1 and 5 on the diagonal, with their signs.",
        },
        {
          title: "Plus is symmetric",
          body: "\\(A+A^T\\) is symmetric and \\(A-A^T\\) is skew. KEAM printed the statement with the two words exchanged as option A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemmx-rules",
      name: "Transpose of a product",
      intuition:
        "In a transposed product the order turns around. This often lets you calculate a simpler product instead.",
      definition:
        "- \\((AB)^T=B^TA^T\\).\n" +
        "- \\((A^T)^T=A\\) and \\((A+B)^T=A^T+B^T\\).\n" +
        "- \\(AA^T\\) is always symmetric.\n" +
        "- If \\(AA^T=I\\), then \\(A^T=A^{-1}\\).",
      formula: {
        label: "Reversal rule",
        latex: "(AB)^T=B^TA^T",
      },
      authoredExample: {
        prompt: "\\(A=\\begin{pmatrix}\\cos t&\\sin t\\\\-\\sin t&\\cos t\\end{pmatrix}\\). Find \\(AA^T\\).",
        steps: [
          "Diagonal: \\(\\cos^2t+\\sin^2t=1\\).",
          "Off the diagonal: \\(-\\cos t\\sin t+\\sin t\\cos t=0\\).",
        ],
        answer: "\\(I\\)",
      },
      selfCheckExample: {
        prompt: "\\(A=\\begin{pmatrix}1&2\\\\0&3\\end{pmatrix}\\). Find \\(AA^T\\).",
        steps: [
          "Rows with rows: \\(1+4\\), \\(0+6\\), \\(0+9\\).",
        ],
        answer: "\\(\\begin{pmatrix}5&6\\\\6&9\\end{pmatrix}\\)",
      },
      practiceSet: [
        { prompt: "\\((ABC)^T\\)?", answer: "\\(C^TB^TA^T\\)" },
        { prompt: "\\(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}^T\\)?", answer: "\\(\\begin{pmatrix}1&3\\\\2&4\\end{pmatrix}\\)" },
        { prompt: "\\(A\\), \\(B\\) symmetric. \\((AB)^T\\)?", answer: "\\(BA\\)" },
        { prompt: "\\(A=\\begin{pmatrix}3&4\\end{pmatrix}\\). \\(AA^T\\)?", answer: "\\((25)\\)" },
      ],
      pyqExampleId: "8f0ca978-858b-4458-a709-892014ad1df3",
      traps: [
        {
          title: "Order turns around",
          body: "\\(B^TA^T\\) is \\((AB)^T\\), not \\((BA)^T\\). Find \\(AB\\) and then exchange its rows and columns.",
        },
        {
          title: "Rows with rows",
          body: "An entry of \\(AA^T\\) is a row of \\(A\\) times another row of \\(A\\). If two rows are perpendicular, the entry is 0.",
        },
      ],
    },
  ],
};
