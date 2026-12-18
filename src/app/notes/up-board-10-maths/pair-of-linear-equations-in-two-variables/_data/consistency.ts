import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PL_CONSISTENCY_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "Unique, Infinite or No Solution: the Ratio Test",
  oneLineDefinition:
    "Comparing a₁/a₂, b₁/b₂ and c₁/c₂ tells you, without solving, whether two lines meet once, coincide or never meet.",
  whyItMatters:
    "4 questions. Three MCQs ask how many solutions a pair has; one written question asks for the values of p that give a unique solution.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpl-ratios",
      name: "The three cases from the ratios",
      intuition:
        "Two straight lines can cross once, lie on top of each other, or run side by side. The ratios of the coefficients compare their slopes and positions, so they tell you which picture you have.",
      definition:
        "- Write both equations as \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\).\n" +
        "- \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\): lines **intersect**, **unique** solution, pair is **consistent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): lines **coincide**, **infinitely many** solutions, consistent (dependent).\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\): lines are **parallel**, **no** solution, **inconsistent**.\n" +
        "- Two lines can never have exactly two solutions.",
      formula: {
        label: "Unique solution condition",
        latex: "\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}",
      },
      authoredExample: {
        prompt: "For what value of k does the pair \\(3x + ky = 7\\), \\(6x + 10y = 11\\) have no solution?",
        steps: [
          "No solution needs \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\).",
          "\\(\\dfrac{3}{6} = \\dfrac{k}{10}\\) gives \\(k = 5\\).",
          "Check the constants: \\(\\dfrac{7}{11} \\neq \\dfrac{1}{2}\\), so the lines are parallel, not the same line.",
        ],
        answer: "\\(k = 5\\)",
      },
      practiceSet: [
        { prompt: "How many solutions has \\(x + 2y = 4\\), \\(2x + 4y = 8\\)?", answer: "Infinitely many: all three ratios are \\(\\dfrac{1}{2}\\)" },
        { prompt: "How many solutions has \\(x - y = 3\\), \\(2x - 2y = 5\\)?", answer: "None: \\(\\dfrac{1}{2} = \\dfrac{1}{2} \\neq \\dfrac{3}{5}\\)" },
        { prompt: "Is the pair \\(x + y = 6\\), \\(x - y = 2\\) consistent?", answer: "Yes, \\(\\dfrac{1}{1} \\neq \\dfrac{1}{-1}\\): a unique solution" },
      ],
      pyqExampleId: "cadc2d8f-cd45-4243-b37e-45f35be489ba",
      traps: [
        {
          title: "Comparing before tidying",
          body: "Fractions in the coefficients are fine, but reduce them carefully: 8 ÷ (24/5) is 40/24 = 5/3. Work each ratio out fully before you compare.",
        },
        {
          title: "Using c for a unique solution",
          body: "A unique solution depends only on a₁/a₂ ≠ b₁/b₂. The constants matter only when the first two ratios are equal.",
        },
      ],
    },
  ],
};
