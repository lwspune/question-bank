import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_MX_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Inverse, Powers and Special Matrices",
  title: "Inverse, Powers and Special Matrices",
  oneLineDefinition:
    "Using the determinant, the product with the inverse and the orthogonal condition.",
  whyItMatters:
    "5 questions, 4 of them EASY. Each is quick if you use one row and one column.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmmx-det",
      name: "Inverse through adjoint and determinant",
      intuition:
        "The adjoint collects cofactors, and dividing it by the determinant gives the inverse. So the number that sits under the adjoint is always the determinant.",
      definition:
        "- \\(A^{-1}=\\dfrac{1}{|A|}\\,\\text{adj}(A)\\), only when \\(|A|\\ne0\\).\n" +
        "- Expand along a row: entry times cofactor, with signs \\(+,-,+\\).\n" +
        "- Pick the row or column with most zeros.\n" +
        "- For \\(2\\times2\\): swap the diagonal and change the sign of the other two.",
      visualizationSlug: "cofactor-sign-grid",
      formula: {
        label: "Inverse of a matrix",
        latex: "A^{-1}=\\dfrac{\\text{adj}(A)}{|A|}",
      },
      authoredExample: {
        prompt: "Find \\(|A|\\) for \\(A=\\begin{bmatrix}2&1&0\\\\1&3&1\\\\0&1&2\\end{bmatrix}\\).",
        steps: [
          "\\(2(3\\cdot2-1\\cdot1)-1(1\\cdot2-1\\cdot0)\\).",
          "\\(=10-2\\).",
        ],
        answer: "\\(8\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix}4&7\\\\1&2\\end{bmatrix}\\).",
        steps: [
          "\\(|A|=1\\).",
          "Swap the diagonal, change the other signs.",
        ],
        answer: "\\(\\begin{bmatrix}2&-7\\\\-1&4\\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "\\(|A|\\) for \\(\\begin{bmatrix}5&2\\\\3&4\\end{bmatrix}\\)?", answer: "\\(14\\)" },
        { prompt: "Cofactor sign at position \\((1,2)\\)?", answer: "Minus" },
        { prompt: "Does \\(\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}\\) have an inverse?", answer: "No" },
        { prompt: "\\(|I_3|\\)?", answer: "\\(1\\)" },
      ],
      pyqExampleId: "cb7fadce-ff37-4ff8-9df7-bca47648a617",
      traps: [
        {
          title: "Sign in the middle term",
          body: "The second term of a row expansion carries a minus sign. A negative entry there turns it positive.",
        },
        {
          title: "Wrong minor",
          body: "Delete the row and the column of the entry you are expanding on, and use what is left.",
        },
        {
          title: "Matching the option by size",
          body: "A negative determinant and a positive one are different options. Keep the sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmmx-entry",
      name: "A missing entry of an inverse",
      intuition:
        "You do not need the whole inverse. The product of \\(A\\) with its inverse is \\(I\\), so one row times one column gives one equation.",
      definition:
        "- \\(AB=I\\). If \\(kB=C\\) is given, then \\(AC=kI\\).\n" +
        "- Diagonal entries of \\(kI\\) equal \\(k\\); all others are \\(0\\).\n" +
        "- Pick a row and column that contain the unknown once.\n" +
        "- Multiply row of \\(A\\) by column of \\(C\\).",
      visualizationSlug: "jee-matrix-row-column",
      formula: {
        label: "The one entry you need",
        latex: "(AC)_{ij}=k\\,\\delta_{ij}",
      },
      authoredExample: {
        prompt: "\\(A=\\begin{bmatrix}1&2&0\\\\0&1&1\\\\1&0&1\\end{bmatrix}\\) and \\(3A^{-1}=\\begin{bmatrix}1&-2&2\\\\1&\\alpha&-1\\\\-1&2&1\\end{bmatrix}\\). Find \\(\\alpha\\).",
        steps: [
          "Row 2 of \\(A\\) times column 2: \\(\\alpha+2\\).",
          "This diagonal entry equals \\(3\\).",
        ],
        answer: "\\(\\alpha=1\\)",
      },
      selfCheckExample: {
        prompt: "\\(A=\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}\\) and \\(A^{-1}=\\begin{bmatrix}1&-1\\\\-1&k\\end{bmatrix}\\). Find \\(k\\).",
        steps: [
          "Row 2 of \\(A\\) times column 2: \\(-1+k=1\\).",
        ],
        answer: "\\(k=2\\)",
      },
      practiceSet: [
        { prompt: "Entry \\((2,3)\\) of \\(5I\\)?", answer: "\\(0\\)" },
        { prompt: "Entry \\((3,3)\\) of \\(7I\\)?", answer: "\\(7\\)" },
        { prompt: "Row \\((1,0,2)\\) times column \\((3,4,1)\\)?", answer: "\\(5\\)" },
        { prompt: "\\(AB=I\\). Is \\(B=A^{-1}\\)?", answer: "Yes, for square matrices" },
      ],
      pyqExampleId: "c0c69054-7005-4cc0-9b63-561a899ddc73",
      traps: [
        {
          title: "Right side taken as 1",
          body: "With \\(kA^{-1}\\) the diagonal of \\(AC\\) is \\(k\\), not \\(1\\).",
        },
        {
          title: "Row and column swapped",
          body: "Entry \\((i,j)\\) uses row \\(i\\) of the first matrix and column \\(j\\) of the second.",
        },
        {
          title: "Choosing a row with two unknowns",
          body: "Choose a product that contains the unknown only, so that one equation is enough.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmmx-orthogonal",
      name: "Orthogonal matrices",
      intuition:
        "A matrix is orthogonal when its transpose is its inverse. That means its rows are unit vectors at right angles.",
      definition:
        "- \\(AA^T=I\\).\n" +
        "- Rows are perpendicular to each other: dot product \\(0\\).\n" +
        "- Each row has length \\(1\\) (after the outside factor).\n" +
        "- Columns obey the same rules.\n" +
        "- \\(|A|=\\pm1\\).",
      visualizationSlug: "jee-orthogonal-rotation",
      formula: {
        label: "Orthogonal condition",
        latex: "AA^T=I",
      },
      authoredExample: {
        prompt: "\\(\\dfrac17\\begin{bmatrix}2&3&6\\\\3&-6&2\\\\x&2&-3\\end{bmatrix}\\) is orthogonal. Find \\(x\\).",
        steps: [
          "Row 1 with row 3: \\(2x+6-18=0\\).",
        ],
        answer: "\\(x=6\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\dfrac15\\begin{bmatrix}3&4\\\\a&3\\end{bmatrix}\\) is orthogonal. Find \\(a\\).",
        steps: [
          "Rows: \\(3a+12=0\\).",
        ],
        answer: "\\(a=-4\\)",
      },
      practiceSet: [
        { prompt: "Length of row \\(\\dfrac13(1,2,2)\\)?", answer: "\\(1\\)" },
        { prompt: "Dot of \\((1,2,2)\\) and \\((2,1,-2)\\)?", answer: "\\(0\\)" },
        { prompt: "Possible determinants of an orthogonal matrix?", answer: "\\(\\pm1\\)" },
        { prompt: "Is \\(I\\) orthogonal?", answer: "Yes" },
      ],
      pyqExampleId: "a02af5e0-a90a-47b4-bf0c-f437aa5a0108",
      traps: [
        {
          title: "Forgetting the outside factor",
          body: "The rows include the fraction in front. Without it their length is not 1.",
        },
        {
          title: "Testing only one pair",
          body: "Two unknowns need two equations. Use two different row pairs, then check the length.",
        },
        {
          title: "Sign of the unknowns",
          body: "Keep signs when you solve the pair of equations. Put the values back into every row pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmmx-product",
      name: "A matrix times the inverse of another",
      intuition:
        "Find the inverse of the second matrix first, then multiply. For these \\(2\\times2\\) forms the result looks like a rotation.",
      definition:
        "- Inverse of \\(\\begin{bmatrix}1&p\\\\-p&1\\end{bmatrix}\\) is \\(\\dfrac{1}{1+p^2}\\begin{bmatrix}1&-p\\\\p&1\\end{bmatrix}\\).\n" +
        "- Order matters: \\(XY^{-1}\\) is not \\(Y^{-1}X\\) in general.\n" +
        "- With \\(t=\\tan\\dfrac\\phi2\\): \\(\\dfrac{1-t^2}{1+t^2}=\\cos\\phi\\) and \\(\\dfrac{2t}{1+t^2}=\\sin\\phi\\).\n" +
        "- \\(\\begin{bmatrix}\\cos\\phi&-\\sin\\phi\\\\ \\sin\\phi&\\cos\\phi\\end{bmatrix}\\) is a rotation.",
      formula: {
        label: "Half angle forms",
        latex: "\\cos\\phi=\\dfrac{1-t^2}{1+t^2},\\;\\sin\\phi=\\dfrac{2t}{1+t^2}",
      },
      authoredExample: {
        prompt: "With \\(S=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}\\), find \\((I+S)(I-S)^{-1}\\).",
        steps: [
          "\\(I+S=\\begin{bmatrix}1&-1\\\\1&1\\end{bmatrix}\\).",
          "\\((I-S)^{-1}=\\dfrac12\\begin{bmatrix}1&-1\\\\1&1\\end{bmatrix}\\).",
        ],
        answer: "\\(S\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix}1&2\\\\-2&1\\end{bmatrix}\\).",
        steps: [
          "\\(|A|=5\\).",
        ],
        answer: "\\(\\dfrac15\\begin{bmatrix}1&-2\\\\2&1\\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\det\\begin{bmatrix}1&p\\\\-p&1\\end{bmatrix}\\)?", answer: "\\(1+p^2\\)" },
        { prompt: "\\(t=\\tan22.5^\\circ\\): \\(\\phi=\\)?", answer: "\\(45^\\circ\\)" },
        { prompt: "\\(S^2\\) for the \\(S\\) above?", answer: "\\(-I\\)" },
        { prompt: "Is matrix multiplication commutative?", answer: "No" },
      ],
      pyqExampleId: "f319a6da-8502-4f24-b0a2-1980180e0e75",
      traps: [
        {
          title: "Dropping the determinant",
          body: "The inverse carries \\(\\dfrac{1}{1+p^2}\\). Without it the result is too big.",
        },
        {
          title: "Angle not doubled or halved correctly",
          body: "Check which angle \\(t\\) is the tangent of before you use the half angle forms.",
        },
        {
          title: "Multiplying in the wrong order",
          body: "Write the product in the order given. Reversing it can flip the sign of an entry.",
        },
      ],
    },
  ],
};
