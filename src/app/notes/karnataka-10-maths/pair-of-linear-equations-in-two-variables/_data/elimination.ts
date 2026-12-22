import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "Elimination Method",
  oneLineDefinition:
    "Add or subtract the two equations so that one variable disappears, solve for the other, and put it back to find the first.",
  whyItMatters:
    "4 questions, a two-mark question in every paper from 2023 to 2026: solve a pair in which one variable cancels at once. In 2024, 2025 and 2026 the y terms had opposite signs, so adding the equations was enough; in 2023 they were the same, so subtracting was. The 2024 and 2026 papers set the very same pair.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpl-add",
      name: "Adding the equations when the signs are opposite",
      intuition:
        "If one equation has +2y and the other −2y, adding the two left sides and the two right sides makes the y terms cancel. One equation in x is left, and that is easy to solve.",
      definition:
        "- **Step 1:** look for a variable with the same number in front and opposite signs.\n" +
        "- **Step 2:** add the equations side by side; that variable drops out.\n" +
        "- **Step 3:** solve the one-variable equation.\n" +
        "- **Step 4:** put the value into either equation to find the other variable.\n" +
        "- **Step 5:** check the pair in the equation you did not use, and write the solution.",
      formula: {
        label: "Adding two equations",
        latex: "(a_1x + by) + (a_2x - by) = c_1 + c_2 \\Rightarrow (a_1 + a_2)x = c_1 + c_2",
      },
      authoredExample: {
        prompt: "Solve by elimination: \\(3x + 2y = 21\\) and \\(x - 2y = -1\\).",
        steps: [
          "The y terms are \\(+2y\\) and \\(-2y\\). Add: \\(4x = 20\\), so \\(x = 5\\).",
          "Put \\(x = 5\\) in the first: \\(15 + 2y = 21\\), so \\(2y = 6\\) and \\(y = 3\\).",
          "Check in the second: \\(5 - 2(3) = -1\\).",
        ],
        answer: "\\(x = 5\\), \\(y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve by elimination: \\(7x - y = 13\\) and \\(2x + y = 5\\).",
        steps: [
          "Add: \\(9x = 18\\), so \\(x = 2\\).",
          "\\(2(2) + y = 5\\), so \\(y = 1\\). Check: \\(14 - 1 = 13\\).",
        ],
        answer: "\\(x = 2\\), \\(y = 1\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + y = 11\\) and \\(x - y = 3\\).", answer: "\\(2x = 14\\), so \\(x = 7\\), \\(y = 4\\)" },
        { prompt: "Solve: \\(6x - 5y = 4\\) and \\(x + 5y = 24\\).", answer: "\\(7x = 28\\), so \\(x = 4\\), and \\(5y = 20\\) gives \\(y = 4\\)" },
      ],
      pyqExampleId: "fe8f2d3d-083b-4c32-9997-bba9f94361b1",
      traps: [
        {
          title: "Adding only the left sides",
          body: "Add the right sides too. From 5x + y = 14 and x − y = 4, the sum is 6x = 18, not 6x = 14.",
        },
        {
          title: "Stopping after one variable",
          body: "A pair has two unknowns. Finding x earns part of the marks; the answer needs y as well, written as x = ..., y = ....",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpl-subtract",
      name: "Subtracting, and making the numbers match first",
      intuition:
        "If both equations have +y, adding makes 2y, which does not help; subtracting makes it vanish. When no variable has matching numbers, multiply one or both equations first so that one does.",
      definition:
        "- **Same sign, same number:** subtract one equation from the other.\n" +
        "- **Numbers do not match:** multiply each equation by a number that makes one variable's coefficients equal, such as by 3 and by 2 to turn \\(2x\\) and \\(3x\\) into \\(6x\\).\n" +
        "- Multiply EVERY term, including the right side.\n" +
        "- When you subtract, change the sign of every term of the equation you take away.\n" +
        "- Finish as before: find the other variable, check, and state the solution.",
      formula: {
        label: "Subtracting two equations",
        latex: "(a_1x + by) - (a_2x + by) = c_1 - c_2 \\Rightarrow (a_1 - a_2)x = c_1 - c_2",
      },
      authoredExample: {
        prompt: "Solve: \\(3x + 2y = 19\\) and \\(5x + 2y = 29\\).",
        steps: [
          "Both have \\(+2y\\). Subtract the first from the second: \\(2x = 10\\), so \\(x = 5\\).",
          "\\(3(5) + 2y = 19\\), so \\(2y = 4\\) and \\(y = 2\\).",
          "Check: \\(5(5) + 2(2) = 29\\).",
        ],
        answer: "\\(x = 5\\), \\(y = 2\\)",
      },
      selfCheckExample: {
        prompt: "Solve: \\(2x + 3y = 13\\) and \\(3x + 2y = 12\\).",
        steps: [
          "Multiply the first by 3 and the second by 2: \\(6x + 9y = 39\\) and \\(6x + 4y = 24\\).",
          "Subtract: \\(5y = 15\\), so \\(y = 3\\).",
          "\\(2x + 9 = 13\\), so \\(x = 2\\). Check: \\(6 + 6 = 12\\).",
        ],
        answer: "\\(x = 2\\), \\(y = 3\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + 4y = 14\\) and \\(x + y = 5\\).", answer: "Subtract: \\(3y = 9\\), so \\(y = 3\\) and \\(x = 2\\)" },
        { prompt: "Solve: \\(3x + 4y = 10\\) and \\(x + 2y = 4\\).", answer: "Double the second: \\(2x + 4y = 8\\). Subtract: \\(x = 2\\), then \\(y = 1\\)" },
      ],
      pyqExampleId: "6f81bdd9-7295-4254-95a3-7b6be87708b2",
      traps: [
        {
          title: "Multiplying only the left side",
          body: "Multiplying 2x + y = 7 by 3 gives 6x + 3y = 21, not 6x + 3y = 7. Every term changes, the right side included.",
        },
        {
          title: "A sign slip when subtracting",
          body: "Taking 2x − 3y = 1 away from 5x − 3y = 10 gives 3x = 9: the −3y and −3y cancel. Put the equation you subtract in brackets so each sign changes.",
        },
      ],
    },
  ],
};
