import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_MX_PRODUCT_NOTE: SubtopicNote = {
  subtopicName: "Products and Powers of Matrices",
  title: "Products and Powers of Matrices",
  oneLineDefinition:
    "When a product exists, how to compare entries, and how a pattern gives a high power.",
  whyItMatters:
    "14 questions, 5 from 2025. Multiply only the row and the column that give the unknown.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemmx-order",
      name: "Order of a product",
      intuition:
        "A row of the first matrix must fit a column of the second. So the two inner numbers of the orders must be equal.",
      definition:
        "- \\((m\\times p)(p\\times q)\\) gives \\(m\\times q\\).\n" +
        "- If the inner numbers differ, the product does not exist.\n" +
        "- \\(A^T\\) of an \\(m\\times p\\) matrix is \\(p\\times m\\).\n" +
        "- Write the orders in a line and cancel the inner numbers.",
      formula: {
        label: "Order rule",
        latex: "(m\\times p)\\,(p\\times q)=m\\times q",
      },
      authoredExample: {
        prompt: "\\(A\\) is \\(2\\times4\\) and \\(AB\\) is \\(2\\times5\\). Find the order of \\(B\\).",
        steps: [
          "\\((2\\times4)(4\\times q)=2\\times q\\), and \\(q=5\\).",
        ],
        answer: "\\(4\\times5\\)",
      },
      selfCheckExample: {
        prompt: "\\(A\\) is \\(3\\times1\\). Find the orders of \\(AA^T\\) and \\(A^TA\\).",
        steps: [
          "\\((3\\times1)(1\\times3)\\) and \\((1\\times3)(3\\times1)\\).",
        ],
        answer: "\\(3\\times3\\) and \\(1\\times1\\)",
      },
      practiceSet: [
        { prompt: "\\((4\\times2)(2\\times3)\\)?", answer: "\\(4\\times3\\)" },
        { prompt: "Does \\((2\\times3)(2\\times3)\\) exist?", answer: "No" },
        { prompt: "Number of entries of a \\(3\\times5\\) matrix?", answer: "15" },
        { prompt: "\\(A\\) is \\(2\\times3\\). Order of \\(A^T\\)?", answer: "\\(3\\times2\\)" },
      ],
      pyqExampleId: "f1ddc2af-4fbe-4c91-bfa7-b0da3ceea5e3",
      traps: [
        {
          title: "Test every step",
          body: "\\((AB)C\\) fails although \\(AB\\) exists, because \\(AB\\) has 2 columns and \\(C\\) has 3 rows. \\((AB)^TC\\) is fine.",
        },
        {
          title: "Rows first",
          body: "The first number is always the number of rows. A \\(2\\times3\\) answer and a \\(3\\times2\\) answer are both printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemmx-entries",
      name: "Comparing entries",
      intuition:
        "Two matrices are equal only when all entries in the same places are equal. One well-chosen place gives a simple equation.",
      definition:
        "- Entry (row \\(i\\), column \\(j\\)) of \\(AB\\) = row \\(i\\) of \\(A\\) times column \\(j\\) of \\(B\\).\n" +
        "- \\(kA\\) multiplies every entry by \\(k\\).\n" +
        "- In a product of three, multiply the matrix and the column first.\n" +
        "- \\(A^2=A\\): compare an entry where the unknown is only to the first power.",
      visualizationSlug: "jee-matrix-row-column",
      formula: {
        label: "Row by column",
        latex: "\\begin{pmatrix}a&b\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=ax+by",
      },
      authoredExample: {
        prompt: "\\(\\begin{pmatrix}2&-1\\\\x&3\\end{pmatrix}\\begin{pmatrix}4\\\\5\\end{pmatrix}=\\begin{pmatrix}3\\\\23\\end{pmatrix}\\). Find \\(x\\).",
        steps: [
          "Second row: \\(4x+15=23\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "\\(A=\\begin{pmatrix}2&-2\\\\1&x\\end{pmatrix}\\) and \\(A^2=A\\). Find \\(x\\).",
        steps: [
          "First row, second column: \\(-4-2x=-2\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "\\(\\begin{pmatrix}1&5\\end{pmatrix}\\begin{pmatrix}6\\\\2\\end{pmatrix}\\)?", answer: "16" },
        { prompt: "\\(3\\begin{pmatrix}x&1\\end{pmatrix}=\\begin{pmatrix}12&3\\end{pmatrix}\\). \\(x\\)?", answer: "4" },
        { prompt: "\\(\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}A\\)?", answer: "\\(A\\)" },
        { prompt: "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\begin{pmatrix}7\\\\9\\end{pmatrix}\\)?", answer: "\\(\\begin{pmatrix}9\\\\7\\end{pmatrix}\\)" },
      ],
      pyqExampleId: "c1e93ad5-6014-4c5a-bafe-ecbc62bd25aa",
      traps: [
        {
          title: "Multiply the whole matrix",
          body: "In \\(2\\begin{pmatrix}3&4\\\\5&x\\end{pmatrix}\\) the 2 multiplies all four entries. Then \\(2x+1=5\\), not \\(x+1=5\\).",
        },
        {
          title: "Check with a second entry",
          body: "If the unknown appears twice, both equations must give the same value. This catches a mistake in the product at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemmx-power",
      name: "High powers and squares",
      intuition:
        "A power such as 4052 is never multiplied out. The square is usually \\(I\\) or \\(-I\\), and then the rest is counting.",
      definition:
        "- Find \\(A^2\\), and \\(A^3\\) if needed. Look for \\(I\\) or \\(-I\\).\n" +
        "- \\(A^2=I\\): even powers are \\(I\\), odd powers are \\(A\\).\n" +
        "- Upper triangular: the diagonal entries are raised to the power separately.\n" +
        "- \\(\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}^m=\\begin{pmatrix}1&mk\\\\0&1\\end{pmatrix}\\).",
      formula: {
        label: "If the square is minus I",
        latex: "A^2=-I\\ \\Rightarrow\\ A^4=I",
      },
      authoredExample: {
        prompt: "\\(A=\\begin{pmatrix}2&-3\\\\1&-1\\end{pmatrix}\\). Find \\(A^{30}\\).",
        steps: [
          "\\(A^2=\\begin{pmatrix}1&-3\\\\1&-2\\end{pmatrix}\\) and \\(A^3=-I\\).",
          "\\(A^{30}=(-I)^{10}\\).",
        ],
        answer: "\\(I\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}^{20}\\).",
        steps: [
          "The corner entry grows by 3 each time.",
        ],
        answer: "\\(\\begin{pmatrix}1&60\\\\0&1\\end{pmatrix}\\)",
      },
      practiceSet: [
        { prompt: "\\(A^2=I\\). \\(A^{77}\\)?", answer: "\\(A\\)" },
        { prompt: "\\(\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}^3\\)?", answer: "\\(\\begin{pmatrix}8&0\\\\0&27\\end{pmatrix}\\)" },
        { prompt: "\\(A^2=-I\\). \\(A^{6}\\)?", answer: "\\(-I\\)" },
        { prompt: "\\(A^2=A\\). \\(A^{50}\\)?", answer: "\\(A\\)" },
      ],
      pyqExampleId: "0a5a8895-ca93-4bea-a49d-edcc9bab7296",
      traps: [
        {
          title: "Only triangular matrices",
          body: "Raising the diagonal entries separately is right for triangular and diagonal matrices only. For others you must multiply.",
        },
        {
          title: "Compare I and A separately",
          body: "From \\((\\alpha^2-\\beta^2)I+2\\alpha\\beta A=A\\) you get two facts: \\(\\alpha^2-\\beta^2=0\\) and \\(2\\alpha\\beta=1\\). The question asks for only one of them.",
        },
      ],
    },
  ],
};
