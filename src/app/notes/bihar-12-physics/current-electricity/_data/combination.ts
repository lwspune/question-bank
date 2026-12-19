import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination of Resistors",
  title: "Combination of Resistors",
  oneLineDefinition:
    "Resistors in series carry the same current and add, R_s = R₁ + R₂ + …; resistors in parallel share the same voltage and add as reciprocals, so the total is less than the smallest.",
  whyItMatters:
    "4 questions, one from each paper of 2022, 2024, 2025 and 2026. The 2022 short answer asked parallel grouping explained with its formula. The MCQs asked the ratio of the series and parallel totals of n equal resistors (2024), the current through resistors in series (2025) and what parallel grouping does to the total (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-series-parallel",
      name: "Series and parallel grouping",
      intuition:
        "In series the current has one road and must pass every resistor in turn, so the resistances pile up. In parallel it has several roads side by side, so it gets through more easily and the total resistance drops below that of any single road.",
      definition:
        "- **Series:** the same current I through each; p.d.s add, \\(V = V_1 + V_2 + \\dots\\); \\(R_s = R_1 + R_2 + R_3\\). The total is more than the largest.\n" +
        "**Parallel** (board short answer):\n" +
        "- All resistors are joined between the same two points, so the p.d. V across each is the same.\n" +
        "- The main current divides: \\(I = I_1 + I_2 + I_3\\), with \\(I_1 = \\dfrac{V}{R_1}\\) and so on.\n" +
        "- \\(\\dfrac{V}{R_p} = \\dfrac{V}{R_1} + \\dfrac{V}{R_2} + \\dfrac{V}{R_3}\\), so \\(\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\).\n" +
        "- The total is less than the smallest resistance.\n" +
        "- **n equal resistors R:** series nR, parallel R/n, ratio of largest to smallest \\(n^2\\).",
      formula: {
        label: "Series and parallel resistors",
        latex: "R_s = R_1 + R_2 + R_3, \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
      },
      authoredExample: {
        prompt: "Resistors of 2 Ω, 3 Ω and 6 Ω are joined in parallel across 6 V. Find the total resistance, the main current and the current in the 3 Ω resistor.",
        steps: [
          "\\(\\dfrac{1}{R_p} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{3 + 2 + 1}{6} = 1\\), so \\(R_p = 1\\ \\Omega\\).",
          "Main current \\(I = \\dfrac{6}{1} = 6\\) A.",
          "In 3 Ω: \\(I_2 = \\dfrac{6}{3} = 2\\) A (the full 6 V is across it).",
        ],
        answer: "1 Ω; 6 A; 2 A",
      },
      selfCheckExample: {
        prompt: "Five equal resistors of 10 Ω each are joined first in series, then in parallel. Find both totals.",
        steps: ["Series: \\(5 \\times 10 = 50\\ \\Omega\\). Parallel: \\(\\dfrac{10}{5} = 2\\ \\Omega\\)."],
        answer: "50 Ω and 2 Ω",
      },
      practiceSet: [
        { prompt: "Which quantity is the same for every resistor in parallel?", answer: "The potential difference" },
        { prompt: "Two resistors of 4 Ω each are in parallel. What is the total?", answer: "2 Ω" },
        { prompt: "Why are household appliances joined in parallel?", answer: "Each gets the full mains voltage and can be switched on or off alone" },
      ],
      pyqExampleId: "36e58c55-5e57-43b2-a2eb-64ca525a51c8",
      traps: [
        {
          title: "Ratio n instead of n²",
          body: "Series nR divided by parallel R/n is n², not n. Both totals change with n, in opposite directions.",
        },
        {
          title: "Current split in series",
          body: "In series the current is the SAME in every resistor; it is the voltage that divides in proportion to R.",
        },
      ],
    },
  ],
};
