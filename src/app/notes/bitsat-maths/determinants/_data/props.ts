import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_DT_PROPS_NOTE: SubtopicNote = {
  subtopicName: "Properties and Adjoint",
  title: "Properties and Adjoint",
  oneLineDefinition:
    "Determinants of the adjoint and spotting a determinant that is zero.",
  whyItMatters:
    "3 questions. A few identities do the work of a long expansion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmdt-adjoint",
      name: "Determinant of the adjoint",
      intuition:
        "The adjoint is the inverse scaled by \\(|A|\\). Its determinant is therefore a power of \\(|A|\\).",
      definition:
        "- \\(A(\\text{adj }A)=|A|I\\)\n" +
        "- \\(|\\text{adj }A|=|A|^{n-1}\\) for order \\(n\\).\n" +
        "- \\(|kA|=k^n|A|\\)\n" +
        "- Applying the rule twice: \\(|\\text{adj}(\\text{adj }A)|=|A|^{(n-1)^2}\\).\n" +
        "- If \\(|A|=1\\), then \\(\\text{adj }A=A^{-1}\\).",
      visualizationSlug: "cofactor-sign-grid",
      formula: {
        label: "The adjoint identity",
        latex: "A\\,(\\text{adj }A)=|A|\\,I",
      },
      authoredExample: {
        prompt: "\\(A\\) has order \\(3\\) and \\(|A|=2\\). Find \\(|\\text{adj}(\\text{adj }A)|\\).",
        steps: [
          "\\(|\\text{adj }A|=2^2=4\\).",
          "Apply the rule again: \\(4^2\\).",
        ],
        answer: "\\(16\\)",
      },
      selfCheckExample: {
        prompt: "\\(A\\) has order \\(3\\) and \\(|A|=3\\). Find \\(|2\\,\\text{adj }A|\\).",
        steps: [
          "\\(2^3\\times3^2\\).",
        ],
        answer: "\\(72\\)",
      },
      practiceSet: [
        { prompt: "\\(|\\text{adj }A|\\) if order \\(3\\) and \\(|A|=4\\)?", answer: "\\(16\\)" },
        { prompt: "\\(|\\text{adj }A|\\) if order \\(2\\) and \\(|A|=7\\)?", answer: "\\(7\\)" },
        { prompt: "\\(A(\\text{adj }A)\\) if \\(|A|=9\\)?", answer: "\\(9I\\)" },
        { prompt: "\\(|3A|\\) if order \\(2\\) and \\(|A|=5\\)?", answer: "\\(45\\)" },
      ],
      pyqExampleId: "913ef8c2-06de-4ef6-a4ca-249e1595569d",
      traps: [
        {
          title: "Power of the order",
          body: "The exponent is \\(n-1\\) for one adjoint. Do not use \\(n\\).",
        },
        {
          title: "Scalar outside a determinant",
          body: "A number multiplying a matrix comes out as its \\(n\\)th power, not as itself.",
        },
        {
          title: "Read the inverse",
          body: "Check whether the expression has \\(\\text{adj }A\\) or its inverse. The two give different matrices.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmdt-vanish",
      name: "Determinants that are zero",
      intuition:
        "A determinant is zero when one row can be built from the others.",
      definition:
        "- Two equal or proportional rows give \\(0\\).\n" +
        "- A row that is a combination of the other two gives \\(0\\).\n" +
        "- If every entry is \\(u_iv_j+w_it_j\\), the rank is at most \\(2\\). A \\(3\\times3\\) determinant is then \\(0\\).\n" +
        "- In a triangle \\(A+B+C=\\pi\\), so \\(\\sin C=\\sin(A+B)\\).",
      formula: {
        label: "Zero from two products",
        latex: "a_{ij}=u_iv_j+w_it_j\\ \\Rightarrow\\ \\Delta_{3\\times3}=0",
      },
      authoredExample: {
        prompt: "Find the \\(3\\times3\\) determinant with entries \\(a_{ij}=i+j\\).",
        steps: [
          "Row 2 minus row 1 and row 3 minus row 2 are both \\((1,1,1)\\).",
        ],
        answer: "\\(0\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate the determinant with rows \\((1,2,3),(4,5,6),(7,8,9)\\).",
        steps: [
          "Row 1 plus row 3 is twice row 2.",
        ],
        answer: "\\(0\\)",
      },
      practiceSet: [
        { prompt: "Rows \\((1,2,3),(2,4,6),(0,1,5)\\). Value?", answer: "\\(0\\)" },
        { prompt: "Value when a whole column is zero?", answer: "\\(0\\)" },
        { prompt: "\\(\\sin(B+C)\\) in a triangle?", answer: "\\(\\sin A\\)" },
        { prompt: "\\(\\cos(B+C)\\) in a triangle?", answer: "\\(-\\cos A\\)" },
      ],
      pyqExampleId: "5393cbc2-4870-45c6-b383-72ef0671e6f9",
      traps: [
        {
          title: "Expanding first",
          body: "Expanding a trigonometric determinant is long and error prone. Look for a row relation first.",
        },
        {
          title: "Sign of cosine",
          body: "\\(\\cos(\\pi-A)\\) carries a minus sign, but \\(\\sin(\\pi-A)\\) does not.",
        },
        {
          title: "Zero is a valid value",
          body: "A determinant full of angles can still be exactly \\(0\\) for every triangle. Do not reject that option.",
        },
      ],
    },
  ],
};
