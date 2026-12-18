import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PL_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution Method",
  title: "The Substitution Method",
  oneLineDefinition:
    "Make one variable the subject of one equation and put that expression into the other, leaving one equation in one unknown.",
  whyItMatters:
    "10 questions. Most are one-mark MCQs that give one variable and ask for the other, or ask for x : y from a ratio. There is a written pair of equations to solve, and two word problems on digits and supplementary angles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpl-substitution",
      name: "Solving by substitution",
      intuition:
        "Once you know what x equals in terms of y, x is no longer a second unknown: replace it everywhere and only y is left to find.",
      definition:
        "- From the simpler equation, write one variable in terms of the other, such as \\(x = 5 - y\\).\n" +
        "- **Substitute** this into the other equation and solve for the remaining variable.\n" +
        "- Put that value back to get the first variable, then **check** both equations.\n" +
        "- If one value is already given, just substitute it and solve: in \\(2x + 3y = 11\\) with \\(x = 1\\), \\(3y = 9\\).\n" +
        "- For a ratio such as \\(\\dfrac{px + qy}{rx + sy} = \\dfrac{m}{n}\\), cross-multiply, collect x and y terms, and divide to get \\(\\dfrac{x}{y}\\).",
      formula: {
        label: "Substitute and solve",
        latex: "x = k - y \\;\\Rightarrow\\; a(k - y) + by = c",
      },
      authoredExample: {
        prompt: "Solve \\(2x + y = 7\\) and \\(3x - 2y = 7\\) by substitution.",
        steps: [
          "From the first, \\(y = 7 - 2x\\).",
          "Substitute: \\(3x - 2(7 - 2x) = 7\\), so \\(7x - 14 = 7\\) and \\(x = 3\\).",
          "\\(y = 7 - 6 = 1\\). Check: \\(9 - 2 = 7\\).",
        ],
        answer: "\\(x = 3, y = 1\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\dfrac{2x + y}{x - y} = 5\\), find \\(x : y\\).",
        steps: [
          "\\(2x + y = 5x - 5y\\).",
          "\\(6y = 3x\\), so \\(\\dfrac{x}{y} = 2\\).",
        ],
        answer: "\\(2 : 1\\)",
      },
      practiceSet: [
        { prompt: "In \\(4x - y = 10\\), find x when \\(y = 2\\).", answer: "3" },
        { prompt: "In \\(\\dfrac{x}{2} + \\dfrac{y}{4} = 3\\), find y when \\(x = 4\\).", answer: "4" },
        { prompt: "Solve \\(x - 2y = 1\\) and \\(2x + y = 7\\).", answer: "\\(x = 3, y = 1\\)" },
      ],
      pyqExampleId: "529940c1-77c0-4653-b193-4570c522ea56",
      traps: [
        {
          title: "Losing a bracket",
          body: "When y = 7 − 2x goes into −2y, the result is −14 + 4x. Keep the substituted expression in brackets so the sign reaches every term.",
        },
        {
          title: "Stopping at one value",
          body: "Find both unknowns and check them in the equation you did not use to substitute. A slip shows up there at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpl-sub-word",
      name: "Digits and angles: writing the two equations",
      intuition:
        "A word problem is two sentences, each giving one equation. Name the two unknowns first, then turn each sentence into an equation and solve.",
      definition:
        "- **Two-digit number:** tens digit \\(x\\), units digit \\(y\\); the number is \\(10x + y\\) and the reversed number is \\(10y + x\\).\n" +
        "- Their sum is \\(11(x + y)\\), so a given sum gives \\(x + y\\) at once.\n" +
        "- **Supplementary angles** add to \\(180^\\circ\\); **complementary** angles add to \\(90^\\circ\\).\n" +
        "- \"One is 22 more than the other\" gives \\(x - y = 22\\).",
      formula: {
        label: "Two-digit number and its reverse",
        latex: "(10x + y) + (10y + x) = 11(x + y)",
      },
      authoredExample: {
        prompt: "Two complementary angles differ by \\(18^\\circ\\). Find them.",
        steps: [
          "\\(x + y = 90^\\circ\\) and \\(x - y = 18^\\circ\\).",
          "From the second, \\(x = y + 18^\\circ\\); substitute: \\(2y + 18^\\circ = 90^\\circ\\), so \\(y = 36^\\circ\\).",
          "\\(x = 54^\\circ\\).",
        ],
        answer: "\\(54^\\circ\\) and \\(36^\\circ\\)",
      },
      practiceSet: [
        { prompt: "A two-digit number and its reverse add up to 121, and the tens digit is 3 more than the units digit. Find the number.", answer: "74" },
        { prompt: "Two supplementary angles differ by \\(40^\\circ\\). Find the larger.", answer: "\\(110^\\circ\\)" },
      ],
      pyqExampleId: "9344c226-c093-455b-9cac-0870c7b0af7c",
      traps: [
        {
          title: "Writing the number as x + y",
          body: "The number with tens digit x and units digit y is 10x + y, not x + y or xy. Its reverse is 10y + x.",
        },
      ],
    },
  ],
};
