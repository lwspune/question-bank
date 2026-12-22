import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination of Resistors",
  title: "Combination of Resistors",
  oneLineDefinition:
    "Resistors in series carry one current and their resistances add; resistors in parallel share one potential difference and their reciprocals add, so a parallel group is smaller than its smallest member.",
  whyItMatters:
    "1 question, a 2020 numerical on the old syllabus: three resistors in parallel across a battery, two of them known and the total current given, asking the third. The present NCERT book has no section on grouping, but every circuit numerical in this chapter leans on these two rules.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-resistor-grouping",
      name: "Series and parallel grouping",
      intuition:
        "Resistors in a row are like toll gates on one road: every car passes each one, so the delays add up. Resistors side by side are like extra lanes: the traffic splits, and the more lanes there are, the easier the whole crossing becomes.",
      definition:
        "- **Old syllabus:** the 2020 paper asked this; the present NCERT Class 12 book has no section on it, so give it less time, but use it in every numerical.\n" +
        "- **Series:** one current I flows through every resistor; the p.d.s add, \\(V = V_1 + V_2 + V_3\\); so \\(R_s = R_1 + R_2 + R_3\\). The total is more than the largest.\n" +
        "**Parallel** (board short answer):\n" +
        "- Every resistor is joined across the same two points, so each has the same p.d. V.\n" +
        "- The main current splits: \\(I = I_1 + I_2 + I_3\\), with \\(I_1 = V/R_1\\) and so on.\n" +
        "- Dividing by V: \\(\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\). The total is less than the smallest.\n" +
        "- **From a battery:** when the emf E and the total current I are given (negligible internal resistance), the whole group's resistance is \\(R = E/I\\) first.",
      formula: {
        label: "Series and parallel resistors",
        latex: "R_s = R_1 + R_2 + R_3, \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
      },
      authoredExample: {
        prompt: "Resistors of 8 Ω and 24 Ω are joined in parallel, and this pair is joined in series with a 4 Ω resistor across a 20 V supply of negligible internal resistance. Find the main current and the current through the 8 Ω resistor.",
        steps: [
          "Given: 8 Ω and 24 Ω in parallel, then 4 Ω in series, E = 20 V.",
          "Parallel pair: \\(R_p = \\dfrac{8 \\times 24}{8 + 24} = \\dfrac{192}{32} = 6\\ \\Omega\\).",
          "Total: \\(R = 6 + 4 = 10\\ \\Omega\\), so \\(I = \\dfrac{20}{10} = 2\\) A.",
          "P.d. across the pair: \\(2 \\times 6 = 12\\) V, so the current in 8 Ω is \\(\\dfrac{12}{8} = 1.5\\) A.",
        ],
        answer: "2 A; 1.5 A",
      },
      selfCheckExample: {
        prompt: "Resistors of 2 Ω, 4 Ω and 6 Ω are joined in series across 24 V. Find the current and the p.d. across the 4 Ω resistor.",
        steps: [
          "\\(R_s = 2 + 4 + 6 = 12\\ \\Omega\\), so \\(I = \\dfrac{24}{12} = 2\\) A.",
          "\\(V = 2 \\times 4 = 8\\) V.",
        ],
        answer: "2 A; 8 V",
      },
      practiceSet: [
        { prompt: "Find the total resistance of 9 Ω and 18 Ω joined in parallel.", answer: "6 Ω" },
        { prompt: "Four resistors of 12 Ω each are joined in parallel. Find the total.", answer: "3 Ω" },
        { prompt: "Which quantity is the same for every resistor joined in series?", answer: "The current" },
      ],
      pyqExampleId: "6736a77e-a8e7-4a62-ace5-776f4778a9db",
      traps: [
        {
          title: "Reciprocal left as the answer",
          body: "The sum \\(1/R_1 + 1/R_2 + \\dots\\) gives \\(1/R_p\\). Turn it over at the end: if the sum is \\(1/5\\ \\Omega^{-1}\\), the resistance is 5 Ω, not 0.2 Ω.",
        },
        {
          title: "A parallel total larger than a member",
          body: "If your parallel answer is bigger than the smallest resistor in the group, an arithmetic step has gone wrong. Check before you move on.",
        },
        {
          title: "Current split in series",
          body: "In series the current is the same everywhere; it is the p.d. that divides, in proportion to each resistance.",
        },
      ],
    },
  ],
};
