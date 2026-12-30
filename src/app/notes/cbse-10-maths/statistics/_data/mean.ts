import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Mean of Grouped Data: Three Methods and Missing Frequencies",
  oneLineDefinition:
    "The mean of grouped data treats every value in a class as its class mark, so the mean is the sum of frequency times class mark divided by the total frequency.",
  whyItMatters:
    "79 questions, sixty-seven of them from the board papers. A mean of grouped data was asked every year from 2022 to 2026; one-mark facts about the mean came every year from 2023 to 2026, and missing frequencies in 2022, 2024, 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmst-mean",
      name: "Direct, assumed-mean and step-deviation methods",
      intuition:
        "All three methods give the same mean. The direct method multiplies the class marks by the frequencies. The other two shift the class marks by an assumed mean (and divide by the class width) so the numbers stay small, then undo the shift at the end.",
      definition:
        "- Class mark \\(x_i = \\dfrac{\\text{lower limit} + \\text{upper limit}}{2}\\).\n" +
        "- Direct: \\(\\bar{x} = \\dfrac{\\sum f_i x_i}{\\sum f_i}\\).\n" +
        "- Assumed mean \\(a\\), \\(d_i = x_i - a\\): \\(\\bar{x} = a + \\dfrac{\\sum f_i d_i}{\\sum f_i}\\).\n" +
        "- Step deviation, \\(u_i = \\dfrac{x_i - a}{h}\\): \\(\\bar{x} = a + h \\times \\dfrac{\\sum f_i u_i}{\\sum f_i}\\).\n" +
        "- Take \\(a\\) as a class mark near the middle of the table.",
      formula: {
        label: "Step-deviation mean",
        latex: "\\bar{x} = a + h \\cdot \\frac{\\sum f_i u_i}{\\sum f_i}, \\qquad u_i = \\frac{x_i - a}{h}",
      },
      authoredExample: {
        prompt: "Find the mean: classes 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 3, 7, 12, 5, 3.",
        steps: [
          "Class marks 15, 25, 35, 45, 55. Take \\(a = 35\\), \\(h = 10\\): \\(u_i = -2, -1, 0, 1, 2\\).",
          "\\(\\sum f_i u_i = -6 - 7 + 0 + 5 + 6 = -2\\), and \\(\\sum f_i = 30\\).",
          "\\(\\bar{x} = 35 + 10 \\times \\dfrac{-2}{30} = 35 - \\dfrac{2}{3} \\approx 34.33\\).",
        ],
        answer: "103/3 ≈ 34.33",
      },
      selfCheckExample: {
        prompt: "Find the mean: classes 0-4, 4-8, 8-12, 12-16 with frequencies 2, 3, 4, 1.",
        steps: [
          "Class marks 2, 6, 10, 14: \\(\\sum f_i x_i = 4 + 18 + 40 + 14 = 76\\), \\(\\sum f_i = 10\\).",
        ],
        answer: "7.6",
      },
      practiceSet: [
        { prompt: "Find the class mark of the class 35-45.", answer: "40" },
        { prompt: "With \\(a = 50\\), \\(h = 20\\), \\(\\sum f_i u_i = 6\\) and \\(\\sum f_i = 30\\), find the mean.", answer: "50 + 20 × 6/30 = 54" },
        { prompt: "Class marks 10, 20, 30 have frequencies 2, 3, 5. Find the mean.", answer: "(20 + 60 + 150) ÷ 10 = 23" },
      ],
      pyqExampleId: "4455753e-c6e2-4354-80f2-31da1f1995dc",
      traps: [
        {
          title: "Using a class limit instead of the class mark",
          body: "For classes 1-5, 5-9, 9-13, 13-17 the class marks are 3, 7, 11, 15, the midpoints, not the lower limits (board 2022).",
        },
        {
          title: "Forgetting the factor h",
          body: "In step deviation, x̄ = a + h × ū: with x̄ = 64, a = 62.5 and h = 5, ū = 1.5 ÷ 5 = 0.3, not 1.5 (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-missing-f",
      name: "Finding a missing frequency from the mean",
      intuition:
        "Build the usual table with the unknown frequency in it. The mean formula then becomes an equation in that unknown. With two unknowns, the given total frequency is the second equation.",
      definition:
        "- Write \\(\\sum f_i\\) and \\(\\sum f_i x_i\\) with the unknown in both.\n" +
        "- Set \\(\\dfrac{\\sum f_i x_i}{\\sum f_i}\\) equal to the given mean and solve.\n" +
        "- Two unknowns: use the total frequency for one equation and the mean for the other.\n" +
        "- A frequency must come out a whole number that is not negative; check it.",
      formula: {
        label: "Mean as an equation",
        latex: "\\bar{x}\\,(\\textstyle\\sum f_i) = \\textstyle\\sum f_i x_i",
      },
      authoredExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40, 40-50 have frequencies 2, 8, f, 6, 4, and the mean is 25.5. Find f.",
        steps: [
          "\\(\\sum f_i = 20 + f\\); \\(\\sum f_i x_i = 10 + 120 + 25f + 210 + 180 = 520 + 25f\\).",
          "\\(25.5(20 + f) = 520 + 25f\\), so \\(510 + 25.5f = 520 + 25f\\).",
          "\\(0.5f = 10\\), so \\(f = 20\\).",
        ],
        answer: "f = 20",
      },
      selfCheckExample: {
        prompt: "Values 10, 20, 30 have frequencies 3, f, 2, and the mean is 19. Find f.",
        steps: [
          "\\(\\dfrac{30 + 20f + 60}{5 + f} = 19\\).",
        ],
        answer: "f = 5",
      },
      practiceSet: [
        { prompt: "Class marks 5, 15, 25, 35 have frequencies 3, p, q, 2. The total is 20 and the mean is 19. Find p and q.", answer: "p + q = 15 and 15p + 25q = 295: p = 8, q = 7" },
        { prompt: "The mean of 4, 6, 8 and x is 7. Find x.", answer: "10" },
        { prompt: "With \\(a = 40\\), \\(\\sum f_i = 40\\) and \\(\\sum f_i u_i = 4 - f\\), the mean is 40. Find f.", answer: "4" },
      ],
      pyqExampleId: "72a9b9bb-34a6-44ac-9d21-4cfd63ef54f7",
      traps: [
        {
          title: "Leaving the unknown out of the total",
          body: "The denominator is the whole Σf, unknown included: with frequencies 12, 15, p, 28, 13 it is 68 + p (board 2026).",
        },
        {
          title: "Solving two unknowns from one equation",
          body: "When two frequencies are missing, the given total is the second equation; the board set two such questions in 2026.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-mean-facts",
      name: "Facts about the mean",
      intuition:
        "One-mark questions test what the mean means: total divided by count. Work with totals. Adding the same number to every value moves the mean by that number, and the deviations from the mean always balance to zero.",
      definition:
        "- Sum of observations \\(=\\) mean \\(\\times\\) number of observations.\n" +
        "- Adding \\(k\\) to every observation adds \\(k\\) to the mean; multiplying every one by \\(k\\) multiplies the mean by \\(k\\).\n" +
        "- \\(\\sum f_i (x_i - \\bar{x}) = 0\\) always.\n" +
        "- The mean of the first \\(n\\) natural numbers is \\(\\dfrac{n + 1}{2}\\).\n" +
        "- Two groups that share an observation: their sums add to the total plus the shared one.",
      formula: {
        label: "Mean and total",
        latex: "\\sum x_i = n\\,\\bar{x}, \\qquad \\sum f_i (x_i - \\bar{x}) = 0",
      },
      authoredExample: {
        prompt: "The mean of six numbers is 12. One number, 20, is removed. Find the mean of the rest.",
        steps: [
          "Total \\(= 6 \\times 12 = 72\\); after removing 20, the total is 52.",
          "Mean \\(= \\dfrac{52}{5} = 10.4\\).",
        ],
        answer: "10.4",
      },
      selfCheckExample: {
        prompt: "The mean of some data is 8. Every observation is multiplied by 3 and then 2 is added. Find the new mean.",
        steps: [
          "\\(3 \\times 8 + 2\\).",
        ],
        answer: "26",
      },
      practiceSet: [
        { prompt: "Find the mean of the first 10 natural numbers.", answer: "5.5" },
        { prompt: "The mean of four observations is 10. The first two have mean 8 and the last three have mean 12. Find the second observation.", answer: "16 + 36 − 40 = 12" },
        { prompt: "What is \\(\\sum f_i (x_i - \\bar{x})\\) for any data?", answer: "0" },
      ],
      pyqExampleId: "c7340aa4-5e99-4ffe-9e00-05647d4c4ecc",
      traps: [
        {
          title: "Shifting the mean by n times the change",
          body: "Decreasing every one of n terms by 2 decreases the mean by 2, not by 2n (board 2023 MCQ).",
        },
        {
          title: "Forgetting the shared observation",
          body: "Five observations have total 75, the first three 42 and the last three 51: the third is counted twice, so it is 42 + 51 − 75 = 18 (board 2024 MCQ).",
        },
      ],
    },
  ],
};
