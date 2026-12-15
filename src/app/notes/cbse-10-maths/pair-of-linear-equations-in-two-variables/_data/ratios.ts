import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PL_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "Consistency from the Ratios of Coefficients",
  oneLineDefinition:
    "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, unequal ratios a₁/a₂ ≠ b₁/b₂ mean one solution; a₁/a₂ = b₁/b₂ = c₁/c₂ means infinitely many; a₁/a₂ = b₁/b₂ ≠ c₁/c₂ means none, all without drawing a graph.",
  whyItMatters:
    "38 questions, twenty-seven of them from the board papers. Every year from 2023 to 2026 the board set a one-mark item on comparing a₁/a₂, b₁/b₂ and c₁/c₂, often to find a value of k that gives no solution or infinitely many. In 2026 word problems also asked the student to show the pair has a unique solution before solving it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpl-ratio-test",
      name: "The ratio test",
      intuition:
        "Two lines are parallel exactly when one equation's x and y coefficients are a multiple of the other's. If the constants follow the same multiple too, the lines are the same line.",
      definition:
        "- Write both equations in the **same form**, \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\), and clear fractions or decimals first if that helps.\n" +
        "- \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\): lines **intersect**, **unique** solution, consistent.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): lines **coincide**, **infinitely many** solutions, consistent and dependent.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\): lines are **parallel**, **no** solution, inconsistent.\n" +
        "- To write a **parallel** line to \\(ax + by = c\\), keep \\(a\\) and \\(b\\) (or multiply both by the same number) and change the constant. For a **coincident** line, multiply all three by the same number.",
      formula: {
        label: "Unique solution",
        latex: "\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2} \\;\\Longleftrightarrow\\; a_1b_2 \\neq a_2b_1",
      },
      authoredExample: {
        prompt: "Are the lines \\(4x - 6y = 9\\) and \\(2x - 3y = 4\\) intersecting, parallel or coincident?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{4}{2} = 2\\), \\(\\dfrac{b_1}{b_2} = \\dfrac{-6}{-3} = 2\\), \\(\\dfrac{c_1}{c_2} = \\dfrac{9}{4}\\).",
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\).",
          "So the lines are parallel and the pair has no solution.",
        ],
        answer: "Parallel; inconsistent",
      },
      selfCheckExample: {
        prompt: "Is the pair \\(x + 2y = 3\\) and \\(3x + 6y = 9\\) consistent?",
        steps: [
          "Ratios: \\(\\dfrac{1}{3}\\), \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\), \\(\\dfrac{3}{9} = \\dfrac{1}{3}\\): all equal.",
          "The lines coincide: consistent, with infinitely many solutions.",
        ],
        answer: "Yes; coincident lines, infinitely many solutions",
      },
      practiceSet: [
        { prompt: "Does the pair \\(3x + 2y = 5\\) and \\(2x - 3y = 7\\) have a unique solution?", answer: "Yes; 3/2 ≠ 2/(−3)" },
        { prompt: "Write a line coincident with \\(3x - y = 4\\).", answer: "For example 6x − 2y = 8" },
        { prompt: "Write a line parallel to \\(x + 4y = 3\\).", answer: "For example 2x + 8y = 1" },
        { prompt: "Classify \\(5x - 2y = 1\\) and \\(10x - 4y = 3\\).", answer: "Parallel: 1/2 = 1/2 ≠ 1/3; no solution" },
      ],
      pyqExampleId: "97a3eda9-5569-4735-96f0-96708fd5ae8f",
      traps: [
        {
          title: "Consistent read as 'intersecting'",
          body: "A consistent pair has at least one solution, so its lines are intersecting or coincident (board 2024 MCQ).",
        },
        {
          title: "'No unique solution' read as 'parallel'",
          body: "A pair without a unique solution may be parallel or coincident, so 'they always represent parallel lines' is false (board 2026 assertion-reason).",
        },
        {
          title: "Equations with one variable missing",
          body: "x + 5 = 0 and 2x − 1 = 0 are both vertical lines, so they are parallel with no solution; 2x + 1 = 0 and 3y − 5 = 0 are a vertical and a horizontal line, which meet once (board 2025 MCQs).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpl-ratio-k",
      name: "Finding k for a given kind of pair",
      intuition:
        "Set up the ratios the question wants equal or unequal, solve for k, then test the third ratio. A k that makes the first two equal can still fail the third.",
      definition:
        "- **Infinitely many** solutions: \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\). All **three** must hold.\n" +
        "- **No** solution: \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\) but \\(\\neq \\dfrac{c_1}{c_2}\\).\n" +
        "- **Unique** solution: \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\).\n" +
        "- Solve the first equality for \\(k\\), then **check the third ratio** with that \\(k\\). If it fails, no such \\(k\\) exists.\n" +
        "- If the equation for \\(k\\) gives two values (such as \\(k^2 = 36\\)), test **each** in the remaining ratio.",
      formula: {
        label: "Infinitely many solutions",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "Find \\(k\\) for which \\(2x + 3y = 5\\) and \\(4x + ky = 10\\) have infinitely many solutions.",
        steps: [
          "Need \\(\\dfrac{2}{4} = \\dfrac{3}{k} = \\dfrac{5}{10}\\).",
          "\\(\\dfrac{2}{4} = \\dfrac{1}{2}\\) and \\(\\dfrac{5}{10} = \\dfrac{1}{2}\\): already equal.",
          "\\(\\dfrac{3}{k} = \\dfrac{1}{2}\\) gives \\(k = 6\\).",
        ],
        answer: "k = 6",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) for which \\(2x + ky = 1\\) and \\(6x + 9y = 7\\) have no solution.",
        steps: [
          "Need \\(\\dfrac{2}{6} = \\dfrac{k}{9}\\), so \\(k = 3\\).",
          "Check: \\(\\dfrac{c_1}{c_2} = \\dfrac{1}{7} \\neq \\dfrac{1}{3}\\), so there is no solution when \\(k = 3\\).",
        ],
        answer: "k = 3",
      },
      practiceSet: [
        { prompt: "For which \\(k\\) do \\(kx - 4y = 3\\) and \\(6x - 12y = 9\\) have infinitely many solutions?", answer: "k/6 = 4/12 = 3/9, so k = 2" },
        { prompt: "For which \\(k\\) do \\(3x + y = 1\\) and \\((2k - 1)x + (k - 1)y = 2k + 1\\) have no solution?", answer: "3/(2k − 1) = 1/(k − 1) gives k = 2, and then 1/(2k + 1) = 1/5 ≠ 1" },
        { prompt: "For which values of \\(k\\) does \\(x + ky = 4\\), \\(2x + 6y = 5\\) have a unique solution?", answer: "All k except 3" },
        { prompt: "Can \\(x + y = 2\\) and \\(2x + 2y = k\\) be inconsistent?", answer: "Yes, for any k ≠ 4" },
      ],
      pyqExampleId: "c04da98d-b2d5-45e2-8669-639298aaaaa0",
      traps: [
        {
          title: "Stopping after two of the three ratios",
          body: "For kx − y − 2 = 0 and 6x − 2y − 3 = 0, k = 3 makes the first two ratios 1/2, but the constants give 2/3, so no k gives infinitely many solutions (board 2023 and 2026).",
        },
        {
          title: "Keeping both roots of k² = 36",
          body: "For px + 3y = p − 3 and 12x + py = p, the first two ratios give p = ±6, but only p = 6 also makes the third ratio equal (board 2025).",
        },
        {
          title: "Parallel condition written the wrong way round",
          body: "ax + 2y = 9 and 3x + by = 18 are parallel when a/3 = 2/b, that is ab = 6 (board 2023).",
        },
      ],
    },
  ],
};
