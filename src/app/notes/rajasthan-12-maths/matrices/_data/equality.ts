import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_MT_EQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Equality of Matrices",
  title: "Equality of Matrices",
  oneLineDefinition:
    "Two matrices are equal only when they have the same order and the same element in every position, so a matrix equation splits into one ordinary equation for each position.",
  whyItMatters:
    "3 questions, one each in 2020, 2023 and 2026. Two were one-mark very short answers: the 2020 Q3 asked for one letter from two equal 2 × 2 matrices, and the 2023 Q3(ii) found x and y after doubling a matrix and adding another. The 2026 Q6 (2 marks) gave x times one column plus y times another equal to a third column and asked for x and y.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmmt-match",
      name: "Equal matrices, position by position",
      intuition:
        "If two matrices are equal, they are the same grid. So whatever stands in row 1, column 1 on the left must be the same number as what stands there on the right, and the same for every other box. Each box hands you one equation.",
      definition:
        "- \\(A = [a_{ij}]\\) and \\(B = [b_{ij}]\\) are **equal** when (i) they have the same order and (ii) \\(a_{ij} = b_{ij}\\) for every i and j.\n" +
        "- Two matrices of different orders are never equal, whatever their elements.\n" +
        "- If one side is built from operations, such as \\(2A + B\\), first work it out as a single matrix, then compare.\n" +
        "- Use the simplest equation first. A box with only one unknown gives that unknown at once; put it into the other boxes after that.",
      formula: {
        label: "Condition for two equal matrices",
        latex: "[a_{ij}]_{m \\times n} = [b_{ij}]_{m \\times n} \\text{ exactly when } a_{ij} = b_{ij} \\text{ for all } i, j",
      },
      authoredExample: {
        prompt: "Find x, y and z if \\(\\begin{bmatrix} x + y & 3 \\\\ x - y & 2z + 1 \\end{bmatrix} = \\begin{bmatrix} 9 & 3 \\\\ 1 & 7 \\end{bmatrix}\\).",
        steps: [
          "The orders are the same (\\(2 \\times 2\\)), so equate the elements: \\(x + y = 9\\), \\(x - y = 1\\) and \\(2z + 1 = 7\\).",
          "Adding the first two: \\(2x = 10\\), so \\(x = 5\\) and \\(y = 9 - 5 = 4\\).",
          "From the last: \\(2z = 6\\), so \\(z = 3\\).",
        ],
        answer: "\\(x = 5\\), \\(y = 4\\), \\(z = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find a and b if \\(\\begin{bmatrix} 2a & -1 \\\\ 4 & b + 5 \\end{bmatrix} = \\begin{bmatrix} 12 & -1 \\\\ 4 & 2 \\end{bmatrix}\\).",
        steps: ["Equate the boxes that hold a letter: \\(2a = 12\\) and \\(b + 5 = 2\\)."],
        answer: "\\(a = 6\\), \\(b = -3\\)",
      },
      practiceSet: [
        { prompt: "Can \\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\) and \\(\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{bmatrix}\\) be equal?", answer: "No: one is \\(2 \\times 2\\) and the other is \\(2 \\times 3\\)" },
        { prompt: "Find every value of k for which \\(\\begin{bmatrix} k^2 & 8 \\end{bmatrix} = \\begin{bmatrix} 9 & 8 \\end{bmatrix}\\).", answer: "\\(k^2 = 9\\), so \\(k = 3\\) or \\(k = -3\\)" },
      ],
      pyqExampleId: "1b7473b0-58c2-41be-889c-25bbeac8d96f",
      traps: [
        {
          title: "Answer the letter that was asked",
          body: "When the question asks for one letter, the other letters are only a route. Find the helper letter from its own box, put it in, and write the asked letter clearly as the final line.",
        },
        {
          title: "Doubling only the letters",
          body: "In \\(2\\begin{bmatrix} p & 4 \\\\ 1 & q \\end{bmatrix}\\) every element doubles, so the 4 becomes 8 and the 1 becomes 2. Doubling p and q alone gives wrong equations.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmmt-columns",
      name: "Numbers times columns: two equations in two unknowns",
      intuition:
        "Here the unknowns are the numbers in front of the columns. Multiply each column by its number, add the columns into one, and the top boxes and the bottom boxes give two equations, the kind you solved in Class 10.",
      definition:
        "- \\(x\\begin{bmatrix} a \\\\ b \\end{bmatrix} = \\begin{bmatrix} xa \\\\ xb \\end{bmatrix}\\): the number multiplies both elements.\n" +
        "- Add the two columns into one column, then equate it with the right side: the top row gives one equation and the bottom row the other.\n" +
        "- Solve by adding or subtracting the equations so that one unknown cancels, then substitute.\n" +
        "- For 2 marks, show three lines: the single column, the two equations, and the values with a check.",
      formula: {
        label: "Two columns combined into one",
        latex: "x\\begin{bmatrix} a \\\\ b \\end{bmatrix} + y\\begin{bmatrix} c \\\\ d \\end{bmatrix} = \\begin{bmatrix} ax + cy \\\\ bx + dy \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "Find p and q if \\(p\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix} + q\\begin{bmatrix} 3 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} 11 \\\\ 1 \\end{bmatrix}\\).",
        steps: [
          "One column on the left: \\(\\begin{bmatrix} p + 3q \\\\ 2p - q \\end{bmatrix} = \\begin{bmatrix} 11 \\\\ 1 \\end{bmatrix}\\).",
          "So \\(p + 3q = 11\\) and \\(2p - q = 1\\).",
          "From the second, \\(q = 2p - 1\\). Then \\(p + 3(2p - 1) = 11\\), so \\(7p = 14\\) and \\(p = 2\\); \\(q = 3\\).",
          "Check: \\(2 + 9 = 11\\) and \\(4 - 3 = 1\\).",
        ],
        answer: "\\(p = 2\\), \\(q = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find a and b if \\(a\\begin{bmatrix} 3 \\\\ 1 \\end{bmatrix} + b\\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 0 \\end{bmatrix}\\).",
        steps: ["\\(3a + b = 7\\) and \\(a - 2b = 0\\), so \\(a = 2b\\) and \\(7b = 7\\)."],
        answer: "\\(a = 2\\), \\(b = 1\\)",
      },
      practiceSet: [
        { prompt: "Write \\(t\\begin{bmatrix} 4 \\\\ -5 \\end{bmatrix}\\) as a single column.", answer: "\\(\\begin{bmatrix} 4t \\\\ -5t \\end{bmatrix}\\)" },
        { prompt: "Find m and n if \\(m\\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix} + n\\begin{bmatrix} 0 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ -4 \\end{bmatrix}\\).", answer: "\\(m = 6\\), \\(n = -4\\)" },
      ],
      pyqExampleId: "79a9a466-43ba-4cb7-b6bd-b6178c512c3b",
      traps: [
        {
          title: "Top with top, bottom with bottom",
          body: "Each equation comes from one ROW of the columns. Mixing the top element of one column with the bottom element of the other gives equations that have nothing to do with the question.",
        },
        {
          title: "A value that fits one equation only",
          body: "Put both values back into BOTH equations before you write the answer. A slip in substitution usually shows up as one equation that fails.",
        },
      ],
    },
  ],
};
