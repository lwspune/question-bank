import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_REDUCIBLE_NOTE: SubtopicNote = {
  subtopicName: "Equations Reducible to Linear Form",
  title: "Equations Reducible to a Pair of Linear Equations",
  oneLineDefinition:
    "Equations with the variables in denominators are not linear, but replacing 1/x, 1/y or one over a whole bracket by new variables turns them into a linear pair that any method can solve.",
  whyItMatters:
    "14 questions, three of them from board papers (2016, 2017 and 2020), each a long solve: 1/(2x + 1) and 1/(y + 2) as new variables in 2016, 1/x and 1/y with fractions in 2017, and a square root with a 1/(xy) equation in 2020. The rest are the book's solved examples and exercise questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-reciprocal",
      name: "Replacing 1/x and 1/y",
      intuition:
        "\\(\\dfrac{4}{x}\\) is 4 times \\(\\dfrac{1}{x}\\). Call \\(\\dfrac{1}{x}\\) by a new letter and the equation becomes linear in that letter.",
      definition:
        "- An equation like \\(\\dfrac{4}{x} + \\dfrac{5}{y} = 7\\) is not linear: the variables are in the denominators.\n" +
        "- Write each term as a number times \\(\\dfrac{1}{x}\\) or \\(\\dfrac{1}{y}\\), then replace \\(\\dfrac{1}{x}\\) by \\(m\\) and \\(\\dfrac{1}{y}\\) by \\(n\\).\n" +
        "- Solve the new linear equations in \\(m\\) and \\(n\\) by any method.\n" +
        "- Go back to the original variables: \\(m = \\dfrac{1}{x}\\) gives \\(x = \\dfrac{1}{m}\\).\n" +
        "- The denominator of a fraction can never be zero, so \\(x \\neq 0\\) and \\(y \\neq 0\\).",
      formula: {
        label: "New variables",
        latex: "m = \\frac{1}{x}, \\qquad n = \\frac{1}{y}",
      },
      authoredExample: {
        prompt: "Solve: \\(\\dfrac{3}{x} + \\dfrac{2}{y} = 8\\); \\(\\dfrac{5}{x} - \\dfrac{4}{y} = 6\\).",
        steps: [
          "Put \\(m = \\dfrac{1}{x}\\), \\(n = \\dfrac{1}{y}\\): \\(3m + 2n = 8\\) . . . (I) and \\(5m - 4n = 6\\) . . . (II)",
          "Multiply (I) by 2: \\(6m + 4n = 16\\) . . . (III)",
          "Add (II) and (III): \\(11m = 22\\), so \\(m = 2\\); then \\(2n = 8 - 6\\), so \\(n = 1\\).",
          "\\(\\dfrac{1}{x} = 2\\) gives \\(x = \\dfrac{1}{2}\\); \\(\\dfrac{1}{y} = 1\\) gives \\(y = 1\\).",
        ],
        answer: "\\((x, y) = \\left(\\dfrac{1}{2}, 1\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Solve: \\(\\dfrac{1}{x} + \\dfrac{1}{y} = 5\\); \\(\\dfrac{1}{x} - \\dfrac{1}{y} = 1\\).",
        steps: [
          "With \\(m = \\dfrac{1}{x}\\), \\(n = \\dfrac{1}{y}\\): \\(m + n = 5\\), \\(m - n = 1\\).",
          "\\(m = 3\\), \\(n = 2\\), so \\(x = \\dfrac{1}{3}\\), \\(y = \\dfrac{1}{2}\\).",
        ],
        answer: "\\((x, y) = \\left(\\dfrac{1}{3}, \\dfrac{1}{2}\\right)\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(\\dfrac{2}{x} + \\dfrac{3}{y} = 13\\); \\(\\dfrac{5}{x} - \\dfrac{4}{y} = -2\\).", answer: "\\(m = 2\\), \\(n = 3\\): \\((x, y) = \\left(\\dfrac{1}{2}, \\dfrac{1}{3}\\right)\\)" },
        { prompt: "Solve: \\(\\dfrac{6}{x} - \\dfrac{1}{y} = 1\\); \\(\\dfrac{3}{x} + \\dfrac{2}{y} = 3\\).", answer: "\\(m = \\dfrac{1}{3}\\), \\(n = 1\\): \\((x, y) = (3, 1)\\)" },
      ],
      pyqExampleId: "74b7975d-e7c2-407e-88a7-5588731d9704",
      traps: [
        {
          title: "Stopping at m and n",
          body: "The question asks for \\(x\\) and \\(y\\). \\(m = 2\\) means \\(\\dfrac{1}{x} = 2\\), so \\(x = \\dfrac{1}{2}\\), not \\(2\\).",
        },
        {
          title: "Taking a number inside the denominator as a multiplier",
          body: "\\(\\dfrac{1}{2x}\\) is \\(\\dfrac{1}{2} \\times \\dfrac{1}{x} = \\dfrac{m}{2}\\), not \\(2m\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-expression",
      name: "Replacing one over a whole bracket",
      intuition:
        "The new variable can stand for one over a whole bracket, like \\(\\dfrac{1}{x + y}\\). Solve for the new variables, and you are left with two simple linear equations in \\(x\\) and \\(y\\).",
      definition:
        "- Replace \\(\\dfrac{1}{x - y}\\) by \\(a\\) and \\(\\dfrac{1}{x + y}\\) by \\(b\\) (or whatever bracket sits in the denominators).\n" +
        "- Solve the linear pair for \\(a\\) and \\(b\\).\n" +
        "- Turn back: \\(a = 1\\) gives \\(x - y = 1\\), and \\(b = -1\\) gives \\(x + y = -1\\).\n" +
        "- These are two linear equations in \\(x\\) and \\(y\\): solve them in a second round.\n" +
        "- If the coefficients of the new variables are interchanged, add and subtract, as on the methods page.",
      formula: {
        label: "New variables for brackets",
        latex: "a = \\frac{1}{x - y}, \\qquad b = \\frac{1}{x + y}",
      },
      authoredExample: {
        prompt: "Solve: \\(\\dfrac{3}{x + y} + \\dfrac{2}{x - y} = 2\\); \\(\\dfrac{9}{x + y} - \\dfrac{4}{x - y} = 1\\).",
        steps: [
          "Put \\(a = \\dfrac{1}{x + y}\\), \\(b = \\dfrac{1}{x - y}\\): \\(3a + 2b = 2\\) and \\(9a - 4b = 1\\).",
          "Double the first: \\(6a + 4b = 4\\). Add: \\(15a = 5\\), so \\(a = \\dfrac{1}{3}\\); then \\(2b = 1\\), so \\(b = \\dfrac{1}{2}\\).",
          "So \\(x + y = 3\\) and \\(x - y = 2\\).",
          "Adding: \\(2x = 5\\), so \\(x = \\dfrac{5}{2}\\) and \\(y = \\dfrac{1}{2}\\).",
        ],
        answer: "\\((x, y) = \\left(\\dfrac{5}{2}, \\dfrac{1}{2}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Solve: \\(\\dfrac{5}{x - 1} + \\dfrac{1}{y - 2} = 2\\); \\(\\dfrac{6}{x - 1} - \\dfrac{3}{y - 2} = 1\\).",
        steps: [
          "With \\(a = \\dfrac{1}{x - 1}\\), \\(b = \\dfrac{1}{y - 2}\\): \\(5a + b = 2\\) and \\(6a - 3b = 1\\).",
          "\\(b = 2 - 5a\\), so \\(6a - 6 + 15a = 1\\), \\(a = \\dfrac{1}{3}\\) and \\(b = \\dfrac{1}{3}\\).",
          "\\(x - 1 = 3\\) and \\(y - 2 = 3\\).",
        ],
        answer: "\\((x, y) = (4, 5)\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(\\dfrac{2}{x + y} + \\dfrac{3}{x - y} = 2\\); \\(\\dfrac{4}{x + y} - \\dfrac{3}{x - y} = 1\\).", answer: "\\(x + y = 2\\), \\(x - y = 3\\): \\((x, y) = \\left(\\dfrac{5}{2}, -\\dfrac{1}{2}\\right)\\)" },
        { prompt: "If \\(\\dfrac{1}{2x - y} = \\dfrac{1}{4}\\) and \\(\\dfrac{1}{x + y} = \\dfrac{1}{5}\\), find \\(x\\) and \\(y\\).", answer: "\\(2x - y = 4\\), \\(x + y = 5\\): \\((x, y) = (3, 2)\\)" },
      ],
      pyqExampleId: "b9efa5ba-91cc-4207-ab5b-6149c3be9c30",
      traps: [
        {
          title: "Turning back the wrong way",
          body: "\\(b = 3\\) for \\(b = \\dfrac{1}{y - 1}\\) means \\(y - 1 = \\dfrac{1}{3}\\), so \\(y = \\dfrac{4}{3}\\). Setting \\(y - 1 = 3\\) is the most common slip.",
        },
        {
          title: "An answer that makes a denominator zero",
          body: "A denominator can never be zero. If your answer makes \\(x + y\\) or \\(x - y\\) zero, there is an error in the working.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-clear",
      name: "Clearing xy, splitting fractions and squaring",
      intuition:
        "Some equations turn linear after one move: multiply through by xy, split one fraction into two, or square both sides.",
      definition:
        "- If every term has a denominator of \\(x\\), \\(y\\) or \\(xy\\), as in \\(\\dfrac{148}{x} + \\dfrac{231}{y} = \\dfrac{527}{xy}\\), multiply through by \\(xy\\) (with \\(x \\neq 0\\), \\(y \\neq 0\\)): \\(148y + 231x = 527\\).\n" +
        "- A fraction such as \\(\\dfrac{7x - 2y}{xy}\\) splits into \\(\\dfrac{7}{y} - \\dfrac{2}{x}\\); then replace \\(\\dfrac{1}{x}\\) and \\(\\dfrac{1}{y}\\) as before.\n" +
        "- A square root of a ratio, \\(\\sqrt{\\dfrac{x}{y}} = k\\), becomes \\(x = k^2y\\) on squaring both sides. The board asked this form in 2020; the book does not have it.\n" +
        "- After the move, solve the linear pair by any method.",
      formula: {
        label: "Multiplying through by xy",
        latex: "\\frac{p}{x} + \\frac{q}{y} = \\frac{r}{xy} \\;\\Rightarrow\\; py + qx = r",
      },
      authoredExample: {
        prompt: "Solve: \\(\\dfrac{3}{x} + \\dfrac{2}{y} = \\dfrac{12}{xy}\\); \\(\\dfrac{5}{x} - \\dfrac{1}{y} = \\dfrac{7}{xy}\\).",
        steps: [
          "Multiply both by \\(xy\\): \\(3y + 2x = 12\\) and \\(5y - x = 7\\).",
          "From the second, \\(x = 5y - 7\\). Then \\(3y + 10y - 14 = 12\\), so \\(13y = 26\\) and \\(y = 2\\).",
          "\\(x = 10 - 7 = 3\\).",
        ],
        answer: "\\((x, y) = (3, 2)\\)",
      },
      selfCheckExample: {
        prompt: "Solve: \\(\\sqrt{\\dfrac{x}{y}} = 3\\); \\(x - y = 8\\).",
        steps: [
          "Squaring: \\(\\dfrac{x}{y} = 9\\), so \\(x = 9y\\).",
          "\\(9y - y = 8\\), so \\(y = 1\\) and \\(x = 9\\).",
        ],
        answer: "\\((x, y) = (9, 1)\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(\\dfrac{5x + 2y}{xy} = 9\\); \\(\\dfrac{3x - y}{xy} = 1\\).", answer: "Split: \\(2m + 5n = 9\\), \\(-m + 3n = 1\\) with \\(m = \\dfrac{1}{x}\\), \\(n = \\dfrac{1}{y}\\); \\(m = 2\\), \\(n = 1\\): \\((x, y) = \\left(\\dfrac{1}{2}, 1\\right)\\)" },
        { prompt: "Solve: \\(\\dfrac{2}{x} + \\dfrac{3}{y} = \\dfrac{13}{xy}\\); \\(\\dfrac{5}{x} - \\dfrac{4}{y} = -\\dfrac{2}{xy}\\).", answer: "\\(3x + 2y = 13\\), \\(-4x + 5y = -2\\): \\((x, y) = (3, 2)\\)" },
      ],
      pyqExampleId: "def23026-bd2d-4088-989b-98529afaeb71",
      traps: [
        {
          title: "Multiplying into the wrong variable",
          body: "Multiplying \\(\\dfrac{p}{x}\\) by \\(xy\\) leaves \\(py\\), not \\(px\\): the \\(x\\) cancels and the \\(y\\) stays.",
        },
        {
          title: "Splitting a fraction the wrong way round",
          body: "\\(\\dfrac{5x}{xy} = \\dfrac{5}{y}\\), not \\(\\dfrac{5}{x}\\): the \\(x\\) on top cancels the \\(x\\) below and leaves the \\(y\\).",
        },
      ],
    },
  ],
};
