import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DT_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Determinants",
  title: "Evaluating Determinants",
  oneLineDefinition:
    "Expanding a determinant, solving for an unknown entry, and determinants whose entries are functions of x.",
  whyItMatters:
    "8 questions, 2 from 2022 and 3 from 2024. Expand along the row or column with the most zeros or ones.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdt-expand",
      name: "Expansion and unknown entries",
      intuition:
        "A determinant is one number made from a square matrix. Each entry of a row is multiplied by its small determinant, with signs \\(+,-,+\\). If an entry is unknown, the result is an equation for it.",
      definition:
        "- Only a square matrix has a determinant, and it has exactly one.\n" +
        "- \\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\).\n" +
        "- 3 by 3: expand along any row or column with the sign grid \\(+,-,+\\).\n" +
        "- Singular matrix: \\(|A|=0\\).\n" +
        "- If only the sum of the possible values is asked, use \\(-\\dfrac ba\\) from the quadratic.",
      visualizationSlug: "cofactor-sign-grid",
      formula: {
        label: "Expansion along the first row",
        latex: "|A|=a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}",
      },
      authoredExample: {
        prompt: "\\(\\begin{vmatrix}1&3&0\\\\2&a&1\\\\4&5&a\\end{vmatrix}=6\\). Find the sum of the possible values of \\(a\\).",
        steps: [
          "\\(1(a^2-5)-3(2a-4)+0=6\\).",
          "\\(a^2-6a+1=0\\).",
          "Sum of roots: 6.",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "\\(\\begin{bmatrix}4-k&3\\\\2&5-k\\end{bmatrix}\\) is singular. Find \\(k^2-9k\\).",
        steps: [
          "\\((4-k)(5-k)-6=0\\).",
          "\\(k^2-9k+14=0\\).",
        ],
        answer: "\\(-14\\)",
      },
      practiceSet: [
        { prompt: "\\(\\begin{vmatrix}7&2\\\\3&1\\end{vmatrix}\\)?", answer: "1" },
        { prompt: "\\(\\begin{vmatrix}2&0&0\\\\5&3&0\\\\1&8&4\\end{vmatrix}\\)?", answer: "24" },
        { prompt: "\\(\\begin{vmatrix}x&9\\\\4&x\\end{vmatrix}=0\\). \\(x\\)?", answer: "\\(\\pm6\\)" },
        { prompt: "Has a \\(2\\times3\\) matrix a determinant?", answer: "No" },
      ],
      pyqExampleId: "459f70c6-bb71-499d-ae82-c5663c1b3b9d",
      traps: [
        {
          title: "Middle sign",
          body: "The second term of the expansion has a minus sign. With the entry \\(-2\\) this becomes plus, and that is where the \\(8a\\) in the 2022 question comes from.",
        },
        {
          title: "You may not need the roots",
          body: "For \\(5k-k^2\\) rearrange the equation. The values of \\(k\\) are not asked, so do not solve for them.",
        },
        {
          title: "A long sum of determinants",
          body: "\\(|A_n|=1-2n\\) is an AP. Its sum up to \\(n\\) terms is \\(-n^2\\), so 2021 terms give \\(-2021^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdt-functions",
      name: "Determinants of functions",
      intuition:
        "A determinant with \\(x\\) inside is just a function of \\(x\\). So you can put in a value, take a limit or differentiate. The trick is to do as little expansion as possible.",
      definition:
        "- A common factor of one row or one column comes out once.\n" +
        "- At a value that makes a whole row zero, the determinant is 0.\n" +
        "- Derivative: differentiate one row at a time and add the three determinants. Or expand first.\n" +
        "- For a determinant with \\(a,b,c\\) moved round in each row, \\(a+b+c\\) is a factor.\n" +
        "- \\(\\sin^2\\theta+\\sin^2(90^\\circ-\\theta)=1\\).",
      formula: {
        label: "A factor of one column",
        latex: "\\begin{vmatrix}xa&b\\\\xc&d\\end{vmatrix}=x\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\begin{vmatrix}x&x^2\\\\3&5x\\end{vmatrix}\\). Find \\(\\lim_{x\\to0}\\dfrac{f(x)}{x^2}\\) and \\(f'(1)\\).",
        steps: [
          "\\(f(x)=5x^2-3x^2=2x^2\\).",
          "\\(f'(x)=4x\\).",
        ],
        answer: "2 and 4",
      },
      selfCheckExample: {
        prompt: "\\(g(x)=\\begin{vmatrix}x-2&x^2-4\\\\7&3\\end{vmatrix}\\). Find \\(g(2)\\cdot g(9)\\).",
        steps: [
          "At \\(x=2\\) the first row is zero, so \\(g(2)=0\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{d}{dx}\\begin{vmatrix}x&2\\\\3&x\\end{vmatrix}\\)?", answer: "\\(2x\\)" },
        { prompt: "Two equal rows. Value?", answer: "0" },
        { prompt: "\\(\\begin{vmatrix}\\cos x&-\\sin x\\\\\\sin x&\\cos x\\end{vmatrix}\\)?", answer: "1" },
        { prompt: "\\(\\begin{vmatrix}\\sin^220^\\circ&-1\\\\\\cos^220^\\circ&1\\end{vmatrix}\\)?", answer: "1" },
      ],
      pyqExampleId: "da9affc6-20c0-413d-915f-4ba0fdc8ef0d",
      traps: [
        {
          title: "Look for a zero row",
          body: "In the 2024 question with three products, \\(f(5)=0\\) removed two of them. Working out all values first would waste minutes.",
        },
        {
          title: "Which letter is the answer",
          body: "The options were written with \\(A\\) and \\(B\\). \\(3x^2-3\\) is \\(3(x^2-1)\\), which is \\(3A\\) and not a multiple of \\(B\\).",
        },
        {
          title: "Factor before the limit",
          body: "One \\(x\\) comes out of a column at once. Then only \\(\\dfrac{\\sin x}{x}-\\cos x\\) is left, and its limit is 0.",
        },
      ],
    },
  ],
};
