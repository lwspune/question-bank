import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Cross-Multiplication Method",
  title: "The Cross-Multiplication Method",
  oneLineDefinition:
    "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, x, y and 1 are in the ratio (b₁c₂ − b₂c₁) : (c₁a₂ − c₂a₁) : (a₁b₂ − a₂b₁).",
  whyItMatters:
    "1 question, a written answer in 2026 that named this method. The present NCERT book no longer teaches cross-multiplication, but Bihar still asked it, so learn the formula and its order of products and give it a short revision.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpl-cross-formula",
      name: "x, y and 1 from the six coefficients",
      intuition:
        "Elimination done once in letters gives a formula. Feed it the six numbers of the pair and \\(x\\) and \\(y\\) come out directly, with no choice of what to multiply by.",
      definition:
        "- Bring both equations to the form \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\). The constants move to the LEFT, so their signs change.\n" +
        "- Write \\(\\dfrac{x}{b_1c_2 - b_2c_1} = \\dfrac{y}{c_1a_2 - c_2a_1} = \\dfrac{1}{a_1b_2 - a_2b_1}\\).\n" +
        "- Work out the three bottom numbers one by one, with brackets round each negative.\n" +
        "- Then \\(x = \\dfrac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1}\\) and \\(y = \\dfrac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}\\).\n" +
        "- The method needs \\(a_1b_2 - a_2b_1 \\neq 0\\). If it is 0, the lines are parallel or coincident and there is no unique solution.",
      formula: {
        label: "Cross-multiplication",
        latex: "\\dfrac{x}{b_1c_2 - b_2c_1} = \\dfrac{y}{c_1a_2 - c_2a_1} = \\dfrac{1}{a_1b_2 - a_2b_1}",
        symbols: [
          { symbol: "\\(a_1, b_1, c_1\\)", meaning: "coefficients of the first equation, constant on the left" },
          { symbol: "\\(a_2, b_2, c_2\\)", meaning: "coefficients of the second equation, constant on the left" },
        ],
      },
      authoredExample: {
        prompt: "Solve by cross-multiplication: \\(2x + 3y = 9\\) and \\(x - 2y = 1\\).",
        steps: [
          "Write \\(2x + 3y - 9 = 0\\) and \\(x - 2y - 1 = 0\\): \\(a_1 = 2\\), \\(b_1 = 3\\), \\(c_1 = -9\\), \\(a_2 = 1\\), \\(b_2 = -2\\), \\(c_2 = -1\\).",
          "\\(b_1c_2 - b_2c_1 = 3(-1) - (-2)(-9) = -3 - 18 = -21\\).",
          "\\(c_1a_2 - c_2a_1 = (-9)(1) - (-1)(2) = -9 + 2 = -7\\).",
          "\\(a_1b_2 - a_2b_1 = 2(-2) - 1(3) = -7\\).",
          "\\(\\dfrac{x}{-21} = \\dfrac{y}{-7} = \\dfrac{1}{-7}\\), so \\(x = 3\\) and \\(y = 1\\). Check: \\(6 + 3 = 9\\) and \\(3 - 2 = 1\\).",
        ],
        answer: "\\(x = 3\\), \\(y = 1\\)",
      },
      selfCheckExample: {
        prompt: "Solve by cross-multiplication: \\(x + y = 6\\) and \\(2x - 3y = -3\\).",
        steps: [
          "\\(x + y - 6 = 0\\) and \\(2x - 3y + 3 = 0\\).",
          "\\(b_1c_2 - b_2c_1 = 3 - 18 = -15\\); \\(c_1a_2 - c_2a_1 = -12 - 3 = -15\\); \\(a_1b_2 - a_2b_1 = -3 - 2 = -5\\).",
          "\\(x = \\dfrac{-15}{-5}\\) and \\(y = \\dfrac{-15}{-5}\\).",
        ],
        answer: "\\(x = 3\\), \\(y = 3\\)",
      },
      practiceSet: [
        { prompt: "Find \\(a_1b_2 - a_2b_1\\) for \\(4x + y = 9\\) and \\(3x - 2y = 4\\).", answer: "\\(4(-2) - 3(1) = -11\\)" },
        { prompt: "What does \\(a_1b_2 - a_2b_1 = 0\\) tell you about a pair?", answer: "The lines are parallel or coincident, so there is no unique solution to find" },
        { prompt: "Solve \\(3x - y = 7\\) and \\(x + 2y = 7\\) by cross-multiplication.", answer: "\\(\\dfrac{x}{21} = \\dfrac{y}{14} = \\dfrac{1}{7}\\), so \\(x = 3\\), \\(y = 2\\)" },
      ],
      pyqExampleId: "245ec5c3-eb18-431f-ac3c-9c95fd19839d",
      traps: [
        {
          title: "Constants left on the right",
          body: "The formula uses \\(c_1\\) and \\(c_2\\) from the form \\(\\ldots = 0\\). In \\(2x + 3y = 9\\), \\(c_1 = -9\\), not 9.",
        },
        {
          title: "Products in the wrong order",
          body: "The first bottom number is \\(b_1c_2 - b_2c_1\\), the second \\(c_1a_2 - c_2a_1\\). Reversing either one flips the sign of \\(x\\) or \\(y\\).",
        },
        {
          title: "Forgetting the check",
          body: "Six products give six chances for a sign slip. Put \\(x\\) and \\(y\\) back into both original equations before you write the answer.",
        },
      ],
    },
  ],
};
