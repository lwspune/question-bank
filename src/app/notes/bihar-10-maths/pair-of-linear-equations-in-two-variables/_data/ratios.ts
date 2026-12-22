import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "Three Ratios That Tell the Kind of Pair",
  oneLineDefinition:
    "Compare a₁/a₂, b₁/b₂ and c₁/c₂: unequal first two means one solution, all three equal means infinitely many, and only the first two equal means none.",
  whyItMatters:
    "11 questions, the biggest page of the chapter. Nine are MCQs, set every year from 2024 to 2026: which kind of lines a given pair draws, how many solutions it has, whether it is consistent, and which ratio condition goes with parallel or coincident lines. Two are written answers that find k: for no solution (2024) and for a unique solution (2026). A 2024 MCQ also asked k for infinitely many solutions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmpl-ratio-table",
      name: "The three ratio conditions",
      intuition:
        "Comparing the x ratio with the y ratio is really comparing the steepness of the two lines. Unequal steepness forces a crossing. Equal steepness leaves two choices, side by side or one on top of the other, and the constants settle it.",
      definition:
        "- Write the pair as \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\).\n" +
        "- \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\): **intersecting** lines with a single common point, so the pair is **consistent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\): **parallel** lines with no common point, so the pair is **inconsistent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): **coincident** lines sharing every point, so the pair is **dependent** (and consistent).\n" +
        "- For crossing lines you need only the first two ratios; \\(\\dfrac{c_1}{c_2}\\) matters only when they are equal.",
      table: {
        columns: ["Ratios", "The lines", "Solutions", "The pair is"],
        rows: [
          {
            cells: ["\\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\)", "Intersecting", "Exactly one", "Consistent"],
            noteAmber: "Bihar MCQs in 2024, 2025 and 2026 gave a pair of this kind.",
          },
          {
            cells: ["\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\)", "Parallel", "None", "Inconsistent"],
            noteAmber: "Bihar 2026 MCQ asked which condition gives parallel lines.",
            pyqExampleId: "48237a02-79c8-45a4-b705-1e417c2abf2d",
          },
          {
            cells: ["\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\)", "Coincident", "Infinitely many", "Dependent (consistent)"],
            noteAmber: "Bihar 2026 MCQ gave all three ratios equal and asked for the solution.",
            pyqExampleId: "a105548c-50fc-42c7-acda-a33cda8fba63",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which ratio condition gives coincident lines?", answer: "\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\)" },
        { prompt: "If \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\), how many solutions does the pair have?", answer: "Exactly one" },
        { prompt: "Is \\(\\dfrac{c_1}{c_2}\\) needed to know that two lines cross?", answer: "No. Crossing needs only \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\)" },
      ],
      pyqExampleId: "48237a02-79c8-45a4-b705-1e417c2abf2d",
      traps: [
        {
          title: "Parallel and coincident swapped",
          body: "Both have the first two ratios equal. Parallel lines have a different third ratio; coincident lines have all three equal. An MCQ usually offers both, side by side.",
        },
        {
          title: "Dependent is not a third verdict",
          body: "A dependent pair has solutions, infinitely many of them, so it is also consistent. Inconsistent means no solution at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpl-ratio-use",
      name: "Applying the ratio test to a given pair",
      intuition:
        "Three small fractions replace a whole graph. Work them out carefully, signs and all, and the kind of pair falls out.",
      definition:
        "- Put both equations in the **same** form. If one is \\(ax + by = c\\), write the other that way too, or move both constants to the left.\n" +
        "- Work out \\(\\dfrac{a_1}{a_2}\\) and \\(\\dfrac{b_1}{b_2}\\) with their signs and reduce each to lowest terms.\n" +
        "- If they differ, stop: the lines intersect. If they are equal, work out \\(\\dfrac{c_1}{c_2}\\) too.\n" +
        "- End with a sentence naming the lines, the number of solutions and the word consistent or inconsistent.",
      formula: {
        label: "The three ratios",
        latex: "\\dfrac{a_1}{a_2},\\quad \\dfrac{b_1}{b_2},\\quad \\dfrac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "Say whether the lines \\(3x + 2y = 7\\) and \\(6x + 4y = 9\\) intersect, are parallel or coincide.",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{3}{6} = \\dfrac{1}{2}\\) and \\(\\dfrac{b_1}{b_2} = \\dfrac{2}{4} = \\dfrac{1}{2}\\). These are equal.",
          "\\(\\dfrac{c_1}{c_2} = \\dfrac{7}{9}\\), which is not \\(\\dfrac{1}{2}\\).",
          "So \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\).",
        ],
        answer: "The lines are parallel: no solution, the pair is inconsistent",
      },
      selfCheckExample: {
        prompt: "How many solutions does the pair \\(4x - y = 2\\), \\(x + 3y = 5\\) have?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{4}{1} = 4\\) and \\(\\dfrac{b_1}{b_2} = \\dfrac{-1}{3}\\).",
          "\\(4 \\neq -\\dfrac{1}{3}\\), so the lines intersect.",
        ],
        answer: "Exactly one solution",
      },
      practiceSet: [
        { prompt: "Is the pair \\(x - 3y = 2\\), \\(-2x + 6y = -4\\) consistent?", answer: "Yes: all three ratios are \\(-\\dfrac{1}{2}\\), so the lines coincide (infinitely many solutions)" },
        { prompt: "Are the lines \\(5x + 2y = 3\\) and \\(10x + 4y = 1\\) parallel?", answer: "Yes: \\(\\dfrac{5}{10} = \\dfrac{2}{4} = \\dfrac{1}{2}\\) but \\(\\dfrac{3}{1} = 3\\)" },
        { prompt: "Is the pair \\(2x + 5y = 1\\), \\(3x - y = 4\\) consistent or inconsistent?", answer: "Consistent: \\(\\dfrac{2}{3} \\neq -5\\), one solution" },
      ],
      pyqExampleId: "c98851b5-1050-477c-86bf-81991bbec8b2",
      traps: [
        {
          title: "Dropping a minus from a ratio",
          body: "For \\(4x - y = 2\\) and \\(x + 3y = 5\\), the y ratio is \\(\\dfrac{-1}{3}\\), not \\(\\dfrac{1}{3}\\). Keep each sign with its number.",
        },
        {
          title: "Comparing unreduced fractions",
          body: "\\(\\dfrac{3}{6}\\) and \\(\\dfrac{2}{4}\\) look different but are both \\(\\dfrac{1}{2}\\). Reduce every ratio before you compare.",
        },
        {
          title: "Mixed forms for the constants",
          body: "If one equation is \\(ax + by = c\\) and the other \\(ax + by + c = 0\\), the constants carry opposite signs and the third ratio comes out with the wrong sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpl-ratio-unknown",
      name: "Finding k from a condition on the solutions",
      intuition:
        "Each kind of pair has its own ratio condition. Write that condition with the unknown in it and solve. For no solution or infinitely many, a quick look at the third ratio confirms the value.",
      definition:
        "- **Unique solution:** \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\). Solve it as if it were \\(=\\); the answer is every \\(k\\) **except** that value.\n" +
        "- **No solution:** set \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\), find \\(k\\), then check \\(\\dfrac{c_1}{c_2}\\) is different.\n" +
        "- **Infinitely many solutions:** all three ratios equal. Use any two to find \\(k\\) and check the third.\n" +
        "- When \\(k\\) sits inside a bracket, such as \\(k + 1\\), cross-multiply carefully.",
      formula: {
        label: "No solution",
        latex: "\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "For what value of \\(k\\) will \\(2x + ky = 5\\) and \\(6x + 9y = 11\\) have no solution?",
        steps: [
          "No solution needs \\(\\dfrac{2}{6} = \\dfrac{k}{9}\\).",
          "\\(6k = 18\\), so \\(k = 3\\).",
          "Check the constants: \\(\\dfrac{5}{11} \\neq \\dfrac{1}{3}\\), so the lines are parallel and not the same.",
        ],
        answer: "\\(k = 3\\)",
      },
      selfCheckExample: {
        prompt: "For what value of \\(m\\) does the pair \\(mx + 4y = 8\\), \\(3x + 6y = 12\\) have infinitely many solutions?",
        steps: [
          "\\(\\dfrac{4}{6} = \\dfrac{8}{12} = \\dfrac{2}{3}\\), so \\(\\dfrac{m}{3}\\) must also be \\(\\dfrac{2}{3}\\).",
          "\\(m = 2\\).",
        ],
        answer: "\\(m = 2\\)",
      },
      practiceSet: [
        { prompt: "For which values of \\(k\\) does \\(4x + ky = 3\\), \\(8x + 6y = 1\\) have a unique solution?", answer: "\\(\\dfrac{4}{8} \\neq \\dfrac{k}{6}\\), so every \\(k\\) except 3" },
        { prompt: "Find \\(p\\) for which \\(px + 3y = 7\\), \\(2x - y = 4\\) have no solution.", answer: "\\(\\dfrac{p}{2} = \\dfrac{3}{-1}\\) gives \\(p = -6\\), and \\(\\dfrac{7}{4} \\neq -3\\)" },
        { prompt: "Find \\(a\\) so that the lines \\(x + ay = 2\\) and \\(3x + 9y = 6\\) coincide.", answer: "\\(\\dfrac{1}{3} = \\dfrac{a}{9} = \\dfrac{2}{6}\\), so \\(a = 3\\)" },
      ],
      pyqExampleId: "20863d8a-4cf6-4142-83ea-16f80eb02f3c",
      traps: [
        {
          title: "Writing k = value for a unique solution",
          body: "The value you find from \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\) is the one value that spoils a unique solution. The answer is \\(k \\neq\\) that value.",
        },
        {
          title: "Skipping the third ratio",
          body: "For no solution, the value of \\(k\\) must also leave \\(\\dfrac{c_1}{c_2}\\) different. If all three become equal, the lines coincide instead.",
        },
      ],
    },
  ],
};
