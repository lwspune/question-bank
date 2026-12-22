import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PL_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution Method",
  title: "Substitution: Put One Variable Into the Other Equation",
  oneLineDefinition:
    "Make one variable the subject of one equation, put that expression into the other equation, and solve the single equation in one variable that is left.",
  whyItMatters:
    "1 question: a 2026 one-mark MCQ where one equation already gave the value of x, and the value of y had to be found from the second equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpl-sub-steps",
      name: "The substitution steps",
      intuition:
        "Two unknowns are hard to find at once. If one equation tells you what y is in terms of x, you can replace y in the other equation, and only x is left to find.",
      definition:
        "- Pick the equation where a variable is easiest to get alone (one with a coefficient of 1 is best).\n" +
        "- Write that variable in terms of the other, for example \\(y = 7 - 2x\\).\n" +
        "- **Substitute** it into the other equation, inside **brackets**, and solve for the one variable left.\n" +
        "- Put that value back into the expression from step 2 to get the second variable.\n" +
        "- If one equation already says \\(x = \\) a number, substitution is a single step: put the number in and solve.\n" +
        "- Check the answer in both equations.",
      formula: {
        label: "Replace y by its expression",
        latex: "y = c - ax \\;\\Rightarrow\\; \\text{put } (c - ax) \\text{ for } y \\text{ in the other equation}",
      },
      authoredExample: {
        prompt: "Solve by substitution: \\(2x + y = 7\\) and \\(3x - 2y = 7\\).",
        steps: [
          "From the first equation: \\(y = 7 - 2x\\).",
          "Substitute in the second: \\(3x - 2(7 - 2x) = 7\\), so \\(3x - 14 + 4x = 7\\).",
          "\\(7x = 21\\), so \\(x = 3\\). Then \\(y = 7 - 6 = 1\\).",
          "Check: \\(6 + 1 = 7\\) and \\(9 - 2 = 7\\).",
        ],
        answer: "\\(x = 3, y = 1\\)",
      },
      selfCheckExample: {
        prompt: "Solve by substitution: \\(x - 2y = 1\\) and \\(3x + 4y = 23\\).",
        steps: [
          "From the first equation: \\(x = 1 + 2y\\).",
          "Substitute: \\(3(1 + 2y) + 4y = 23\\), so \\(3 + 10y = 23\\) and \\(y = 2\\).",
          "Then \\(x = 1 + 4 = 5\\). Check: \\(5 - 4 = 1\\) and \\(15 + 8 = 23\\).",
        ],
        answer: "\\(x = 5, y = 2\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(y = 3x - 1\\) and \\(2x + y = 9\\).", answer: "\\(2x + 3x - 1 = 9\\), so \\(x = 2\\) and \\(y = 5\\)" },
        { prompt: "Solve: \\(x + y = 12\\) and \\(y = x + 4\\).", answer: "\\(2x + 4 = 12\\), so \\(x = 4\\) and \\(y = 8\\)" },
        { prompt: "Solve by substitution: \\(4x + y = 6\\) and \\(x - 2y = 6\\).", answer: "\\(y = 6 - 4x\\); \\(x - 12 + 8x = 6\\), so \\(x = 2\\) and \\(y = -2\\)" },
      ],
      pyqExampleId: "64583ae2-592b-46ba-9030-25ac54f22297",
      traps: [
        {
          title: "No brackets round the expression",
          body: "Putting \\(y = 7 - 2x\\) into \\(3x - 2y\\) gives \\(3x - 2(7 - 2x) = 3x - 14 + 4x\\). Without the brackets the \\(-2\\) multiplies only the 7, and \\(-2x\\) comes out with the wrong sign.",
        },
        {
          title: "A sign slip when dividing",
          body: "From \\(-5y = 20\\), \\(y = -4\\). Dividing by 5 and forgetting the minus gives \\(y = 4\\), and an MCQ usually offers that wrong value as an option.",
        },
        {
          title: "Stopping after one variable",
          body: "Solving a pair means finding both \\(x\\) and \\(y\\). Put the first value back to get the second, unless the question asks for only one.",
        },
      ],
    },
  ],
};
