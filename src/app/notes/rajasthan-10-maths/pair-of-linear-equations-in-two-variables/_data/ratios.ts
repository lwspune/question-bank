import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PL_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "Comparing Coefficients: One, None or Infinitely Many Solutions",
  oneLineDefinition:
    "Compare a₁/a₂, b₁/b₂ and c₁/c₂ to tell, without solving, whether the two lines cross once, never meet or lie on each other.",
  whyItMatters:
    "2 questions, both one-mark items asking for an unknown k. The 2023 paper asked for the k that gives infinitely many solutions, and a 2025 MCQ asked for the k that gives no solution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmpl-ratio-cases",
      name: "The three cases of the ratio test",
      intuition:
        "The x ratio and the y ratio compare the slants of the two lines. If they differ, the lines slant differently and must cross. If they match, the lines are parallel or the same, and the constants decide which.",
      definition:
        "- Write both equations in one form: \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\), each sign kept with its number.\n" +
        "- \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\): the lines **intersect**, exactly one solution, the pair is **consistent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): the lines are **coincident**, infinitely many solutions, the pair is **dependent** (and so consistent).\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\): the lines are **parallel**, no solution, the pair is **inconsistent**.\n" +
        "- When both constants are 0, both lines pass through the origin \\((0, 0)\\). They are then either the same line (\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\)) or cross only at the origin.",
      table: {
        columns: ["How the ratios compare", "The two lines", "Number of solutions"],
        rows: [
          { cells: ["a₁/a₂ ≠ b₁/b₂", "Intersecting", "Exactly one (consistent)"] },
          {
            cells: ["a₁/a₂ = b₁/b₂ = c₁/c₂", "Coincident", "Infinitely many (dependent)"],
            noteAmber: "Board 2023 asked for the k that makes a pair through the origin have infinitely many solutions: set the x ratio equal to the y ratio.",
          },
          { cells: ["a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "Parallel", "None (inconsistent)"] },
        ],
      },
      practiceSet: [
        { prompt: "Without solving, say how many solutions \\(2x - 3y = 4\\) and \\(5x + y = 7\\) have.", answer: "Exactly one: \\(\\dfrac{2}{5} \\neq \\dfrac{-3}{1}\\)" },
        { prompt: "Without solving, say whether \\(3x + 6y = 9\\) and \\(x + 2y = 5\\) is consistent.", answer: "Inconsistent: \\(\\dfrac{3}{1} = \\dfrac{6}{2} = 3\\) but \\(\\dfrac{-9}{-5} = \\dfrac{9}{5}\\), so the lines are parallel" },
        { prompt: "Without solving, say how many solutions \\(4x - 2y = 6\\) and \\(2x - y = 3\\) have.", answer: "Infinitely many: all three ratios equal 2" },
      ],
      pyqExampleId: "12223751-9c4a-42f2-838f-d643bf543c9c",
      traps: [
        {
          title: "Parallel and coincident mixed up",
          body: "Equal x and y ratios alone do not mean infinitely many solutions. Look at the constants too: different gives parallel lines and no solution, equal gives one line and infinitely many.",
        },
        {
          title: "A sign lost from a ratio",
          body: "For \\(2x - 3y = 4\\) the y coefficient is \\(-3\\), not 3. Dropping the minus can make two unequal ratios look equal.",
        },
        {
          title: "Calling a dependent pair inconsistent",
          body: "Coincident lines share every point, so the pair has solutions and is consistent. Only parallel lines make a pair inconsistent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpl-ratio-find-k",
      name: "Finding k for a given kind of pair",
      intuition:
        "The question tells you which case it wants. Each case is a statement about the ratios, so write that statement with k in it and solve the small equation it gives.",
      definition:
        "- **No solution** or **infinitely many**: set \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\) and solve for \\(k\\).\n" +
        "- Then test the constants. For no solution \\(\\dfrac{c_1}{c_2}\\) must be **different**; for infinitely many it must be **equal**.\n" +
        "- **Exactly one solution**: \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\), so the answer is every value except one, written \\(k \\neq \\ldots\\).\n" +
        "- In an MCQ, put your \\(k\\) back and see that the pair really is of the kind asked.",
      formula: {
        label: "No solution",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "For what value of \\(k\\) does the pair \\(2x + 3y = 7\\) and \\(6x + ky = 5\\) have no solution?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{2}{6} = \\dfrac{1}{3}\\) and \\(\\dfrac{b_1}{b_2} = \\dfrac{3}{k}\\).",
          "Set them equal: \\(\\dfrac{3}{k} = \\dfrac{1}{3}\\), so \\(k = 9\\).",
          "Constants: \\(\\dfrac{c_1}{c_2} = \\dfrac{-7}{-5} = \\dfrac{7}{5}\\), which is not \\(\\dfrac{1}{3}\\). So the lines are parallel.",
        ],
        answer: "\\(k = 9\\)",
      },
      selfCheckExample: {
        prompt: "For what value of \\(k\\) does the pair \\(4x + ky = 10\\) and \\(2x + 3y = 5\\) have infinitely many solutions?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{4}{2} = 2\\), so \\(\\dfrac{k}{3} = 2\\) and \\(k = 6\\).",
          "Constants: \\(\\dfrac{c_1}{c_2} = \\dfrac{-10}{-5} = 2\\). All three ratios are 2, so the lines coincide.",
        ],
        answer: "\\(k = 6\\)",
      },
      practiceSet: [
        { prompt: "For what values of \\(k\\) does \\(x + 2y = 3\\), \\(3x + ky = 1\\) have exactly one solution?", answer: "\\(\\dfrac{1}{3} \\neq \\dfrac{2}{k}\\), so \\(k \\neq 6\\)" },
        { prompt: "Find \\(k\\) so that \\(6x - 9y = 15\\) and \\(2x + ky = 5\\) are coincident lines.", answer: "\\(\\dfrac{6}{2} = 3\\), so \\(\\dfrac{-9}{k} = 3\\) and \\(k = -3\\); \\(\\dfrac{15}{5} = 3\\) as well" },
      ],
      pyqExampleId: "64637558-91f0-4668-9f7c-13be3e89bebe",
      traps: [
        {
          title: "The constants never checked",
          body: "Equal x and y ratios fit both parallel and coincident lines. Only the constant ratio tells which, so a k for no solution is right only if \\(\\dfrac{c_1}{c_2}\\) differs.",
        },
        {
          title: "Cross-multiplying the wrong way",
          body: "\\(\\dfrac{3}{k} = \\dfrac{1}{3}\\) gives \\(k = 3 \\times 3 = 9\\). Writing \\(k = \\dfrac{1}{9}\\) inverts the ratio.",
        },
      ],
    },
  ],
};
