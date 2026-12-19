import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Determinant and its Properties",
  title: "Determinant and its Properties",
  oneLineDefinition:
    "A determinant is a number worked out from a square array; its properties let you simplify the array, often to zero, before you expand.",
  whyItMatters:
    "32 questions: 5 in 2023, 6 in 2024, 12 in 2025 and 9 in 2026, with 19 MCQs, 9 two-mark answers and 4 five-mark answers. Twelve are 2 by 2 determinants, often an equation to solve. Ten have the value 0 by a property, and the determinant with rows 23, 12, 11 / 36, 10, 26 / 63, 26, 37 was set as a 2025 proof and a 2026 MCQ. The four 5-mark answers, one a year, all factorise a determinant with letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmdt-two",
      name: "2 by 2 determinants and equations",
      intuition:
        "Multiply down the leading diagonal, multiply down the other diagonal, and subtract. Anything inside the entries, a letter, a trig ratio or a complex number, goes through the same cross multiplication.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\\).\n" +
        "- An equation like \\(\\begin{vmatrix} x & 4 \\\\ 2 & 2x \\end{vmatrix} = 0\\) becomes an ordinary equation: \\(2x^2 - 8 = 0\\).\n" +
        "- A square gives two roots, \\(x = \\pm\\ldots\\); keep both.\n" +
        "- Entries can be trig ratios (then use identities) or complex numbers (then use \\(i^2 = -1\\)).\n" +
        "- To differentiate a determinant here, expand it first, then differentiate the expression.",
      formula: {
        label: "2 by 2 determinant",
        latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
      },
      authoredExample: {
        prompt: "Solve \\(\\begin{vmatrix} x + 1 & x - 1 \\\\ x - 3 & x + 2 \\end{vmatrix} = \\begin{vmatrix} 4 & -1 \\\\ 1 & 3 \\end{vmatrix}\\).",
        steps: [
          "Left: \\((x + 1)(x + 2) - (x - 1)(x - 3) = (x^2 + 3x + 2) - (x^2 - 4x + 3) = 7x - 1\\).",
          "Right: \\(12 - (-1) = 13\\).",
          "\\(7x - 1 = 13\\).",
        ],
        answer: "\\(x = 2\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{vmatrix}\\).",
        steps: ["\\(\\cos^2\\theta + \\sin^2\\theta\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} 2 & 4 \\\\ -5 & -1 \\end{vmatrix}\\).", answer: "18" },
        { prompt: "Solve \\(\\begin{vmatrix} x & 3 \\\\ 3 & x \\end{vmatrix} = 0\\).", answer: "\\(x = \\pm 3\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}\\begin{vmatrix} x^2 & 1 \\\\ x & 1 \\end{vmatrix}\\).", answer: "\\(2x - 1\\)" },
      ],
      pyqExampleId: "b8e47dea-906b-4973-a243-1ef0c912516d",
      traps: [
        {
          title: "Adding instead of subtracting",
          body: "\\(\\begin{vmatrix} 10 & 4 \\\\ 13 & 5 \\end{vmatrix} = 50 - 52 = -2\\). The options also print 102 and 2.",
        },
        {
          title: "Keeping only the positive root",
          body: "\\(x^2 = 36\\) gives \\(x = \\pm 6\\). The options offer 6 and \\(-6\\) separately to catch a half answer.",
        },
        {
          title: "A minus sign times a minus sign",
          body: "In \\(\\begin{vmatrix} -\\sin\\theta & \\cos\\theta \\\\ \\sec\\theta & \\operatorname{cosec}\\theta \\end{vmatrix}\\) the first product is \\(-1\\) and the second is \\(+1\\), subtracted: \\(-1 - 1 = -2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmdt-three",
      name: "Expanding a 3 by 3 determinant",
      intuition:
        "Take each entry of one row, multiply it by the 2 by 2 determinant left when its row and column are struck out, and add with signs that alternate plus, minus, plus.",
      definition:
        "- Along the first row: \\(a_1(b_2c_3 - b_3c_2) - a_2(b_1c_3 - b_3c_1) + a_3(b_1c_2 - b_2c_1)\\).\n" +
        "- The signs follow a chessboard: \\(\\begin{matrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{matrix}\\).\n" +
        "- Expand along any row or column; choose the one with the most zeros.\n" +
        "- A triangular determinant (zeros all on one side of the diagonal) is the product of its diagonal.",
      formula: {
        label: "Expansion along the first row",
        latex: "\\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = a_1\\begin{vmatrix} b_2 & b_3 \\\\ c_2 & c_3 \\end{vmatrix} - a_2\\begin{vmatrix} b_1 & b_3 \\\\ c_1 & c_3 \\end{vmatrix} + a_3\\begin{vmatrix} b_1 & b_2 \\\\ c_1 & c_2 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & -1 & 3 \\\\ 1 & 0 & 2 \\\\ 4 & 1 & -1 \\end{vmatrix}\\).",
        steps: [
          "Expand along the second row, which has a 0. Its signs are minus, plus, minus.",
          "\\(-1 \\cdot \\begin{vmatrix} -1 & 3 \\\\ 1 & -1 \\end{vmatrix} = -1(1 - 3) = 2\\).",
          "\\(-2 \\cdot \\begin{vmatrix} 2 & -1 \\\\ 4 & 1 \\end{vmatrix} = -2(2 + 4) = -12\\).",
          "Total \\(2 + 0 - 12\\).",
        ],
        answer: "\\(-10\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{vmatrix}\\).",
        steps: ["Multiply the diagonal."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} 0 & 1 & 2 \\\\ 1 & 0 & 3 \\\\ 2 & 3 & 0 \\end{vmatrix}\\).", answer: "12" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{vmatrix}\\).", answer: "24" },
      ],
      pyqExampleId: "575804f5-2616-4c4f-915b-f164d3b954e0",
      traps: [
        {
          title: "The middle sign",
          body: "The second term along a row is subtracted. In \\(\\begin{vmatrix} 3 & -4 & 5 \\\\ 1 & 1 & -2 \\\\ 2 & 3 & 1 \\end{vmatrix}\\) it is \\(-(-4)(1 + 4) = +20\\), and the total is 46. Adding that term instead gives 6.",
        },
        {
          title: "Wrong minor",
          body: "The minor of an entry deletes that entry's own row and column. Deleting the wrong column gives a determinant that belongs to a different entry.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmdt-props",
      name: "Properties that give zero",
      intuition:
        "Most Bihar determinants with big numbers are built to be zero. Look for a row or column that is a multiple of another, or the sum of the other two, before you expand anything.",
      definition:
        "- Two identical or proportional rows (or columns) give 0. A row of zeros gives 0.\n" +
        "- \\(R_i \\to R_i + kR_j\\) (or the same with columns) does not change the value. Use it to make a row zero or two rows equal.\n" +
        "- If one column is the sum of the other two, then \\(C_1 \\to C_1 - C_2 - C_3\\) gives a zero column.\n" +
        "- Multiplying **one** row by k multiplies the determinant by k. Swapping two rows changes its sign. \\(|A^T| = |A|\\).\n" +
        "- If each row adds up to 0, then \\(C_1 \\to C_1 + C_2 + C_3\\) gives a zero column.",
      formula: {
        label: "Row operation and scaling",
        latex: "R_i \\to R_i + kR_j \\text{ keeps } \\Delta, \\qquad k \\cdot \\text{one row} \\Rightarrow k\\Delta",
      },
      authoredExample: {
        prompt: "Show that \\(\\begin{vmatrix} 1 & a & b + c \\\\ 1 & b & c + a \\\\ 1 & c & a + b \\end{vmatrix} = 0\\).",
        steps: [
          "Apply \\(C_3 \\to C_3 + C_2\\): every entry of the third column becomes \\(a + b + c\\).",
          "Take \\(a + b + c\\) out: the third column becomes 1, 1, 1, the same as the first.",
          "Two equal columns give 0.",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & 3 \\\\ 4 & 6 \\end{vmatrix}\\) without multiplying.",
        steps: ["The second row is twice the first."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Show that \\(\\begin{vmatrix} 41 & 1 & 5 \\\\ 79 & 7 & 9 \\\\ 29 & 5 & 3 \\end{vmatrix} = 0\\).", answer: "\\(C_1 \\to C_1 - 8C_3\\) makes \\(C_1 = C_2\\)" },
        { prompt: "Every entry of one row of a determinant is multiplied by 3. What happens to its value?", answer: "It is multiplied by 3" },
      ],
      pyqExampleId: "e30ccff9-4583-4e0d-ab44-c09b60710f47",
      traps: [
        {
          title: "Multiplying every entry",
          body: "\\(5\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}\\) multiplies **one** row by 5: \\(\\begin{vmatrix} 5 & 10 \\\\ 3 & 4 \\end{vmatrix}\\). Multiplying all four entries multiplies the value by 25.",
        },
        {
          title: "Expanding a big-number determinant",
          body: "\\(\\begin{vmatrix} 21 & 11 & 10 \\\\ 25 & 15 & 10 \\\\ 64 & 27 & 37 \\end{vmatrix}\\) has \\(C_1 = C_2 + C_3\\), so it is 0. Expanding it by hand invites an arithmetic slip, and 1190 and 841 are printed wrong options.",
        },
        {
          title: "Missing a multiple",
          body: "In \\(\\begin{vmatrix} 102 & 18 & 36 \\\\ 1 & 3 & 4 \\\\ 17 & 3 & 6 \\end{vmatrix}\\) the first row is 6 times the third. Check the rows against each other, not only against the next one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmdt-factor",
      name: "Factorising a determinant with letters",
      intuition:
        "Row and column operations create a common factor or a row of zeros. Take the factor out, repeat, and the determinant collapses to something you can expand in one line.",
      definition:
        "- Add all rows (or all columns) into one when every row has the same sum: that sum comes out as a factor.\n" +
        "- Subtract one column from another to create differences like \\(b - a\\), then take them out.\n" +
        "- Once a row or column is mostly zeros, expand along it.\n" +
        "- Standard results: \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)\\), and with cubes in the last row there is an extra factor \\(a + b + c\\).\n" +
        "- Write each operation you use; a proof without them loses marks.",
      formula: {
        label: "Taking out a common factor",
        latex: "\\begin{vmatrix} ka_1 & kb_1 & kc_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = k\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Factorise \\(\\begin{vmatrix} x + 4 & 2x & 2x \\\\ 2x & x + 4 & 2x \\\\ 2x & 2x & x + 4 \\end{vmatrix}\\).",
        steps: [
          "\\(R_1 \\to R_1 + R_2 + R_3\\): every entry of row 1 is \\(5x + 4\\). Take it out, leaving 1, 1, 1.",
          "\\(C_2 \\to C_2 - C_1\\), \\(C_3 \\to C_3 - C_1\\): row 1 becomes 1, 0, 0, and the diagonal below is \\(4 - x\\), \\(4 - x\\).",
          "Expand along row 1.",
        ],
        answer: "\\((5x + 4)(4 - x)^2\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} p & 0 & 0 \\\\ 0 & q & 0 \\\\ 0 & 0 & r \\end{vmatrix}\\).",
        steps: ["All entries off the diagonal are 0."],
        answer: "pqr",
      },
      practiceSet: [
        { prompt: "Factorise \\(\\begin{vmatrix} x & 1 & 1 \\\\ 1 & x & 1 \\\\ 1 & 1 & x \\end{vmatrix}\\).", answer: "\\((x + 2)(x - 1)^2\\)" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 1 & a & bc \\\\ 1 & b & ca \\\\ 1 & c & ab \\end{vmatrix}\\).", answer: "\\((a - b)(b - c)(c - a)\\)" },
      ],
      pyqExampleId: "7ab845e6-7148-453a-bd78-47ec16e823fa",
      traps: [
        {
          title: "Losing the factor taken out",
          body: "When \\(a + b + c\\) is taken out of a row, it multiplies the whole answer. Forgetting it once gives \\((a + b + c)^2\\) where \\((a + b + c)^3\\) is right.",
        },
        {
          title: "Factor order and sign",
          body: "\\((b - a)(c - a)(c - b)\\) and \\((a - b)(b - c)(c - a)\\) are equal, since two signs change. Change an odd number of factors and the sign flips.",
        },
      ],
    },
  ],
};
