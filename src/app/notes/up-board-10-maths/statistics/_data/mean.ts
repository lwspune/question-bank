import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Mean of Grouped Data",
  oneLineDefinition:
    "For grouped data, each class is represented by its class mark (the midpoint), and the mean is Σfx divided by Σf.",
  whyItMatters:
    "9 questions. Two are one-mark MCQs on a short table. The written ones find the mean of a frequency table, of daily wages of 50 workers, or of the literacy rate of 35 cities, and one works backwards from a given mean to a missing frequency.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmst-mean",
      name: "Mean from class marks",
      intuition:
        "We do not know the exact values inside a class, so we pretend every value sits at the middle of its class. Then the mean is the usual total divided by the count.",
      definition:
        "- **Class mark** \\(x_i = \\dfrac{\\text{lower limit} + \\text{upper limit}}{2}\\).\n" +
        "- **Direct method:** \\(\\bar{x} = \\dfrac{\\sum f_i x_i}{\\sum f_i}\\).\n" +
        "- **Assumed mean:** pick a central class mark a, take \\(d_i = x_i - a\\): \\(\\bar{x} = a + \\dfrac{\\sum f_i d_i}{\\sum f_i}\\).\n" +
        "- **Step deviation:** with class width h, \\(u_i = \\dfrac{x_i - a}{h}\\): \\(\\bar{x} = a + \\dfrac{\\sum f_i u_i}{\\sum f_i} \\times h\\).\n" +
        "- All three give the same answer; the last two only make the numbers smaller.",
      formula: {
        label: "Mean of grouped data",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i} = a + \\frac{\\sum f_i u_i}{\\sum f_i} \\times h",
      },
      authoredExample: {
        prompt: "Find the mean: classes 0-10, 10-20, 20-30, 30-40 with frequencies 3, 5, 8, 4.",
        steps: [
          "Class marks 5, 15, 25, 35.",
          "\\(\\sum f x = 15 + 75 + 200 + 140 = 430\\), \\(\\sum f = 20\\).",
          "\\(\\bar{x} = \\dfrac{430}{20}\\).",
        ],
        answer: "21.5",
      },
      selfCheckExample: {
        prompt: "Use step deviation: classes 100-120, 120-140, 140-160, 160-180, 180-200 with frequencies 4, 6, 10, 6, 4.",
        steps: [
          "a = 150, h = 20, so u = −2, −1, 0, 1, 2.",
          "\\(\\sum f u = -8 - 6 + 0 + 6 + 8 = 0\\).",
          "\\(\\bar{x} = 150 + 0\\).",
        ],
        answer: "150",
      },
      practiceSet: [
        { prompt: "Classes 2-6, 6-10, 10-14 with frequencies 2, 3, 5. Mean?", answer: "\\(\\dfrac{8 + 24 + 60}{10} = 9.2\\)" },
        { prompt: "What is the class mark of 35-45?", answer: "40" },
      ],
      pyqExampleId: "abaf7917-eafb-4992-b8d7-b5111ed884fa",
      traps: [
        {
          title: "Using the lower limit",
          body: "Multiply each frequency by the class MARK, the midpoint, not by the lower or upper limit.",
        },
        {
          title: "Forgetting × h",
          body: "In step deviation the fraction Σfu/Σf is in units of h. Multiply by h before adding a.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmst-mean-missing",
      name: "Missing frequency from a given mean",
      intuition:
        "Write Σf and Σfx with the unknown in them, set their ratio equal to the given mean, and you have a linear equation.",
      definition:
        "- Put f (or k) in the table; Σf and Σfx both contain it.\n" +
        "- Solve \\(\\text{mean} \\times \\sum f = \\sum f x\\).\n" +
        "- Check by putting the value back.",
      formula: {
        label: "Equation for the unknown",
        latex: "\\bar{x} \\cdot \\sum f_i = \\sum f_i x_i",
      },
      authoredExample: {
        prompt: "The mean of the data below is 20. Find k. Classes 0-10, 10-20, 20-30, 30-40; frequencies 2, k, 4, 2.",
        steps: [
          "\\(\\sum f = 8 + k\\); \\(\\sum f x = 10 + 15k + 100 + 70 = 180 + 15k\\).",
          "\\(20(8 + k) = 180 + 15k\\), so \\(160 + 20k = 180 + 15k\\).",
          "\\(5k = 20\\).",
        ],
        answer: "k = 4",
      },
      practiceSet: [
        { prompt: "Classes 0-10, 10-20, 20-30 with frequencies 5, p, 3 have mean 14. Find p.", answer: "\\(14(8 + p) = 100 + 15p\\), so p = 12" },
      ],
      pyqExampleId: "89f2edc9-a902-4c87-b767-213eee1deebd",
      traps: [
        {
          title: "Leaving the unknown out of Σf",
          body: "The unknown frequency is part of the total count too. Writing Σf without it gives a wrong equation.",
        },
      ],
    },
  ],
};
