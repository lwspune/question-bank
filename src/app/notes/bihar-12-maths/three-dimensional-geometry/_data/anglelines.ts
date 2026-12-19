import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_ANGLELINES_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "The angle between two lines is the angle between their direction ratios, found with the dot product formula; a zero sum of products means the lines are perpendicular.",
  whyItMatters:
    "9 questions: 2 in 2023, 3 in 2024, 1 in 2025 and 3 in 2026, six MCQs and three 2-mark answers. Five use the perpendicular test a₁a₂ + b₁b₂ + c₁c₂ = 0, two of them 2-mark answers asking for p (p = −5 in 2024, p = 6 in 2026), and one the parallel test. Three are about the angle itself: 45° in the 2023 written answer, a right angle in a 2026 MCQ, and the direction cosine formula in another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-anglelines",
      name: "The angle formula",
      intuition:
        "Treat the direction ratios as vectors and use the dot product: the cosine of the angle is the sum of products over the product of the lengths. With direction cosines the lengths are already 1.",
      definition:
        "- For direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\): \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- For direction cosines \\(l_1, m_1, n_1\\) and \\(l_2, m_2, n_2\\): \\(\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|\\).\n" +
        "- The modulus gives the acute angle, which is what the angle between two lines means.\n" +
        "- Read the direction ratios from the denominators of each line first.",
      formula: {
        label: "Angle between two lines",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\dfrac{x + 1}{1} = \\dfrac{y - 2}{2} = \\dfrac{z}{2}\\) and \\(\\dfrac{x}{2} = \\dfrac{y + 3}{-1} = \\dfrac{z - 1}{2}\\).",
        steps: [
          "Direction ratios \\(1, 2, 2\\) and \\(2, -1, 2\\).",
          "Sum of products: \\(2 - 2 + 4 = 4\\). Lengths: 3 and 3.",
          "\\(\\cos\\theta = \\dfrac{4}{9}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\dfrac{4}{9}\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between the x-axis and the line with direction cosines \\(\\dfrac{1}{\\sqrt{2}}, 0, \\dfrac{1}{\\sqrt{2}}\\).",
        steps: ["The x-axis has direction cosines \\(1, 0, 0\\)."],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between lines with direction ratios \\(1, 1, 0\\) and \\(0, 1, 1\\).", answer: "\\(60^\\circ\\)" },
        { prompt: "Find the angle between lines with direction cosines \\(\\dfrac{1}{3}, \\dfrac{2}{3}, \\dfrac{2}{3}\\) and \\(\\dfrac{2}{3}, \\dfrac{1}{3}, -\\dfrac{2}{3}\\).", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "3184217e-dc42-45ad-99a1-0e7c94374f73",
      traps: [
        {
          title: "Forgetting to divide",
          body: "With direction ratios the sum of products must be divided by both lengths. Only direction cosines skip that step.",
        },
        {
          title: "Multiplying sums",
          body: "\\(\\cos\\theta = l_1l_2 + m_1m_2 + n_1n_2\\), matching terms multiplied and added. \\((l_1 + m_1 + n_1)(l_2 + m_2 + n_2)\\) is a printed wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-perplines",
      name: "Perpendicular and parallel lines",
      intuition:
        "A right angle has cosine 0, so the sum of products of the direction ratios is 0. Parallel lines point the same way, so their ratios are proportional. These two tests find any unknown.",
      definition:
        "- **Perpendicular**: \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- **Parallel**: \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- To find an unknown, read both sets of direction ratios, apply the right test and solve.\n" +
        "- A numerator like \\(2 - y\\) is \\(-(y - 2)\\), so its denominator changes sign before you read it.",
      formula: {
        label: "Perpendicular lines",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that \\(\\dfrac{x - 5}{5k + 2} = \\dfrac{2 - y}{5} = \\dfrac{1 - z}{-1}\\) and \\(\\dfrac{x}{1} = \\dfrac{y + \\frac{1}{2}}{2k} = \\dfrac{z - 1}{3}\\) are perpendicular.",
        steps: [
          "Rewrite \\(\\dfrac{2 - y}{5} = \\dfrac{y - 2}{-5}\\) and \\(\\dfrac{1 - z}{-1} = \\dfrac{z - 1}{1}\\). Direction ratios: \\(5k + 2, -5, 1\\).",
          "The second line has \\(1, 2k, 3\\).",
          "\\((5k + 2) - 10k + 3 = 0\\), so \\(5 - 5k = 0\\).",
        ],
        answer: "\\(k = 1\\)",
      },
      selfCheckExample: {
        prompt: "Are lines with direction ratios \\(1, -2, 3\\) and \\(4, 5, 2\\) perpendicular?",
        steps: ["\\(4 - 10 + 6\\)."],
        answer: "Yes, the sum is 0",
      },
      practiceSet: [
        { prompt: "Lines with direction ratios \\(3, -1, 2\\) and \\(k, 2, 1\\) are perpendicular. Find \\(k\\).", answer: "0" },
        { prompt: "Lines with direction ratios \\(1, 2, 3\\) and \\(2, 4, m\\) are parallel. Find \\(m\\).", answer: "6" },
      ],
      pyqExampleId: "56311c5c-4ce4-46ab-8b28-31d31aeeb05c",
      traps: [
        {
          title: "Mixing up the two tests",
          body: "Equal ratios mean parallel; a zero sum of products means perpendicular. For a line parallel to \\(\\dfrac{x}{5} = \\dfrac{y}{3} = \\dfrac{z}{2}\\) the answer is \\(\\dfrac{a}{5} = \\dfrac{b}{3} = \\dfrac{c}{2}\\), not \\(5a + 3b + 2c = 0\\).",
        },
        {
          title: "Solving for the wrong quantity",
          body: "With ratios 2, 3, 5 and x, y, 4, the test gives \\(2x + 3y + 20 = 0\\), so \\(2x + 3y = -20\\). The sign moves across.",
        },
        {
          title: "Reading the line's point as its direction",
          body: "In \\(\\dfrac{x - 1}{-1} = \\dfrac{y + 3}{p} = \\dfrac{z - 7}{2}\\) the ratios are \\(-1, p, 2\\). The numbers 1, −3, 7 belong to the point.",
        },
      ],
    },
  ],
};
