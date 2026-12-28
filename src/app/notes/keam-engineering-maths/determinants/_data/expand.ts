import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DT_EXPAND_NOTE: SubtopicNote = {
  subtopicName: "Expanding a Determinant",
  title: "Expanding a Determinant",
  oneLineDefinition:
    "Finding the value along a row or a column, and solving an equation that contains a determinant.",
  whyItMatters:
    "13 questions, 9 of them EASY. Expand along the row or column with the most zeros.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdt-value",
      name: "Expansion and cofactors",
      intuition:
        "Each entry of a row is multiplied by the small determinant that is left when its row and column are removed. The signs alternate.",
      definition:
        "- \\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\).\n" +
        "- First row: \\(a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}\\), where \\(M\\) are the minors.\n" +
        "- Signs by position: \\(+-+\\), then \\(-+-\\), then \\(+-+\\).\n" +
        "- Second row: the signs start with minus.",
      visualizationSlug: "cofactor-sign-grid",
      formula: {
        label: "First row expansion",
        latex: "|A|=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}",
      },
      authoredExample: {
        prompt: "Find \\(\\begin{vmatrix}2&1&3\\\\0&4&1\\\\5&2&1\\end{vmatrix}\\).",
        steps: [
          "\\(2(4-2)-1(0-5)+3(0-20)\\).",
          "\\(4+5-60\\).",
        ],
        answer: "\\(-51\\)",
      },
      selfCheckExample: {
        prompt: "The second row of \\(A\\) is \\(2,-1,4\\), and its minors are \\(3,5,-2\\). Find \\(|A|\\).",
        steps: [
          "Signs \\(-,+,-\\): \\(-2\\cdot3+(-1)\\cdot5-4\\cdot(-2)\\).",
        ],
        answer: "\\(-3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\begin{vmatrix}7&4\\\\5&3\\end{vmatrix}\\)?", answer: "1" },
        { prompt: "\\(\\begin{vmatrix}\\cos t&-\\sin t\\\\\\sin t&\\cos t\\end{vmatrix}\\)?", answer: "1" },
        { prompt: "\\(\\begin{vmatrix}3&0&0\\\\8&2&0\\\\1&9&5\\end{vmatrix}\\)?", answer: "30" },
        { prompt: "Sign for the entry in row 3, column 2?", answer: "Minus" },
      ],
      pyqExampleId: "6a5b007d-5cba-4128-a8a9-ac5492b0e167",
      traps: [
        {
          title: "Minor or cofactor",
          body: "Minors do not contain the sign. With minors you must put in the minus for the middle term. With cofactors it is already there.",
        },
        {
          title: "Products of negatives",
          body: "\\(-3\\cdot(-10)=+30\\). Write each product separately before you add, because three signs meet in the middle term.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdt-equation",
      name: "Equations with a determinant",
      intuition:
        "The expansion gives an ordinary equation in \\(x\\). From there it is a linear, quadratic or cubic equation.",
      definition:
        "- Expand, collect, and solve.\n" +
        "- Triangular: the product of the diagonal is the value, so the roots are read at once.\n" +
        "- Cubic: test the options, then factorise.\n" +
        "- \"Real value\": check that the other factor has no real root.",
      formula: {
        label: "Triangular determinant",
        latex: "\\begin{vmatrix}a&0&0\\\\p&b&0\\\\q&s&c\\end{vmatrix}=abc",
      },
      authoredExample: {
        prompt: "Solve \\(\\begin{vmatrix}x&2&1\\\\3&x&0\\\\1&1&2\\end{vmatrix}=6\\).",
        steps: [
          "\\(x(2x)-2(6)+1(3-x)=2x^2-x-9\\).",
          "\\(2x^2-x-15=0\\), so \\((2x+5)(x-3)=0\\).",
        ],
        answer: "\\(3\\) or \\(-\\dfrac52\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\begin{vmatrix}x-1&4&7\\\\0&x+6&2\\\\0&0&5\\end{vmatrix}=0\\).",
        steps: [
          "\\(5(x-1)(x+6)=0\\).",
        ],
        answer: "\\(1\\) or \\(-6\\)",
      },
      practiceSet: [
        { prompt: "\\(\\begin{vmatrix}x&3\\\\3&x\\end{vmatrix}=0\\)?", answer: "\\(\\pm3\\)" },
        { prompt: "\\(\\begin{vmatrix}x&4\\\\2&5\\end{vmatrix}=7\\)?", answer: "3" },
        { prompt: "\\(\\begin{vmatrix}1&0&0\\\\0&x&2\\\\0&8&x\\end{vmatrix}=0\\)?", answer: "\\(\\pm4\\)" },
        { prompt: "\\(\\begin{vmatrix}2x&1\\\\6&x\\end{vmatrix}=12\\)?", answer: "\\(\\pm3\\)" },
      ],
      pyqExampleId: "9e03ee7a-edef-4062-97a9-ef53e0bd3270",
      traps: [
        {
          title: "Right side is not always 0",
          body: "\\(x^2+4x-22=-10\\) must become \\(x^2+4x-12=0\\) first. Factorising the left side alone does not work.",
        },
        {
          title: "Sign of the roots",
          body: "\\((x+6)(x-2)=0\\) gives \\(-6\\) and 2. Pairs with the wrong signs are among the options in KEAM, so substitute one root.",
        },
      ],
    },
  ],
};
