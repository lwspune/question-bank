import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Determinants",
  title: "Properties of Determinants",
  oneLineDefinition:
    "Using related rows or columns to get zero, and taking out common factors.",
  whyItMatters:
    "7 questions, 3 from 2025. Strange entries are a sign that you should not expand.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdt-zero",
      name: "Determinants that are zero",
      intuition:
        "A determinant measures an area or a volume. If one column is made from the others, the shape is flat and the value is 0.",
      definition:
        "- Two equal or proportional rows or columns: 0.\n" +
        "- One column a combination of the other two: 0.\n" +
        "- \\(C_1\\to C_1-C_2\\) does not change the value.\n" +
        "- \\(\\left(a+\\dfrac1a\\right)^2-\\left(a-\\dfrac1a\\right)^2=4\\).\n" +
        "- A column of sums can be split into two determinants.",
      visualizationSlug: "determinant-as-area",
      formula: {
        label: "Column operation",
        latex: "C_1\\to C_1+kC_2\\quad\\text{keeps the value}",
      },
      authoredExample: {
        prompt: "Find \\(\\begin{vmatrix}1&a&b+c\\\\1&b&c+a\\\\1&c&a+b\\end{vmatrix}\\).",
        steps: [
          "\\(C_3\\to C_3+C_2\\): every entry becomes \\(a+b+c\\).",
          "The third column is \\((a+b+c)\\) times the first.",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{vmatrix}2&6&5\\\\3&9&1\\\\7&21&4\\end{vmatrix}\\).",
        steps: [
          "Second column \\(=3\\times\\) first column.",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\begin{vmatrix}1&2&3\\\\4&5&6\\\\5&7&9\\end{vmatrix}\\)?", answer: "0", method: "Row 3 = row 1 + row 2." },
        { prompt: "\\(\\begin{vmatrix}a&a\\\\b&b\\end{vmatrix}\\)?", answer: "0" },
        { prompt: "Two rows are exchanged. \\(|A|=8\\) becomes?", answer: "\\(-8\\)" },
        { prompt: "\\(\\begin{vmatrix}\\sin^2t&\\cos^2t&1\\\\\\sin^2u&\\cos^2u&1\\\\\\sin^2v&\\cos^2v&1\\end{vmatrix}\\)?", answer: "0" },
      ],
      pyqExampleId: "80e90dd8-6b75-49c8-b60b-b1978e28c70a",
      traps: [
        {
          title: "Do not work out the powers",
          body: "\\(6^{100}\\) in a determinant is there to stop you from expanding. Subtract two columns and the powers disappear.",
        },
        {
          title: "A progression in the entries",
          body: "If the numbers of a geometric progression fill two columns, one column is a multiple of the other. The third column then does not matter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdt-factor",
      name: "Common factors and equal row sums",
      intuition:
        "A factor can be taken out of one row or one column at a time. If all rows have the same sum, that sum is a factor.",
      definition:
        "- A factor of one row or column comes out once.\n" +
        "- Equal row sums: \\(C_1\\to C_1+C_2+C_3\\), then take the sum out.\n" +
        "- Next subtract the first row from the others. A triangular determinant is left.",
      formula: {
        label: "Equal row sums",
        latex: "\\begin{vmatrix}x+a&b&c\\\\a&x+b&c\\\\a&b&x+c\\end{vmatrix}=x^2(x+a+b+c)",
      },
      authoredExample: {
        prompt: "Find \\(\\begin{vmatrix}x+1&2&3\\\\1&x+2&3\\\\1&2&x+3\\end{vmatrix}\\).",
        steps: [
          "Each row has the sum \\(x+6\\). Take it out.",
          "Subtract row 1 from rows 2 and 3: diagonal \\(1,x,x\\).",
        ],
        answer: "\\(x^2(x+6)\\)",
      },
      selfCheckExample: {
        prompt: "\\(|A|=5\\). The first row is multiplied by 2 and the third column by 3. Find the new determinant.",
        steps: [
          "\\(5\\cdot2\\cdot3\\).",
        ],
        answer: "30",
      },
      practiceSet: [
        { prompt: "\\(\\begin{vmatrix}4&8\\\\1&3\\end{vmatrix}\\) by taking out 4?", answer: "\\(4(3-2)=4\\)" },
        { prompt: "\\(|A|=2\\), every row times 3 (order 3)?", answer: "54" },
        { prompt: "\\(\\begin{vmatrix}a+1&1\\\\1&a+1\\end{vmatrix}\\)?", answer: "\\(a(a+2)\\)" },
        { prompt: "Row 2 is divided by 5. \\(|A|=20\\) becomes?", answer: "4" },
      ],
      pyqExampleId: "bf896cdb-8d44-43c3-930e-acab14341dee",
      traps: [
        {
          title: "Count every factor",
          body: "Entries \\(1,2,4\\) across and \\(1,2,4\\) down give \\(2\\cdot4\\cdot2\\cdot4=64\\). Taking only the rows gives 8.",
        },
        {
          title: "Compare in the right form",
          body: "\\((x-2)^2(x+19)\\) means \\(a=1\\) and \\(b=19\\). Check with the row sum: \\(x+2+8+9=x+19\\).",
        },
      ],
    },
  ],
};
