import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_ST_SPREAD_NOTE: SubtopicNote = {
  subtopicName: "Standard Deviation and Mean Deviation",
  title: "Standard Deviation and Mean Deviation",
  oneLineDefinition:
    "Finding variance, standard deviation and sums of squares, the effect of shifting data, and the mean deviation.",
  whyItMatters:
    "5 questions, one a year. This one page covers all that KCET has asked from the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmst-variance",
      name: "Variance and the sum of squares",
      intuition:
        "Variance is the average squared distance from the mean. When you open the square, it becomes the mean of the squares minus the square of the mean. This form needs only two totals, \\(\\sum x\\) and \\(\\sum x^2\\).",
      definition:
        "- \\(\\bar x=\\dfrac{\\sum x}n\\).\n" +
        "- \\(\\sigma^2=\\dfrac{\\sum x^2}n-\\bar x^2\\), and \\(\\sigma\\) is its positive square root.\n" +
        "- Turned round: \\(\\sum x^2=n(\\sigma^2+\\bar x^2)\\).\n" +
        "- With an unknown \\(k\\) in the data, write both totals in \\(k\\) and solve.",
      visualizationSlug: "variance-squared-deviations",
      formula: {
        label: "Sum of squares",
        latex: "\\sum x^2=n\\left(\\sigma^2+\\bar x^2\\right)",
      },
      authoredExample: {
        prompt: "The mean of 20 observations is 6 and their standard deviation is 3. Find the sum of their squares.",
        steps: [
          "\\(\\sigma^2+\\bar x^2=9+36=45\\).",
          "\\(20\\times45\\).",
        ],
        answer: "900",
      },
      selfCheckExample: {
        prompt: "Find the standard deviation of 2, 4, 6, 8, 10.",
        steps: [
          "Mean 6. \\(\\sum x^2=220\\).",
          "\\(\\sigma^2=44-36=8\\).",
        ],
        answer: "\\(2\\sqrt2\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sum x^2=250\\), \\(n=10\\), \\(\\bar x=3\\). \\(\\sigma\\)?", answer: "4" },
        { prompt: "Variance of 7, 7, 7, 7?", answer: "0" },
        { prompt: "\\(\\sigma=6\\). Variance?", answer: "36" },
        { prompt: "\\(n=5\\), \\(\\bar x=4\\). \\(\\sum x\\)?", answer: "20" },
      ],
      pyqExampleId: "b2490f30-67d4-43b8-8e3b-6ac6f4aa43d2",
      traps: [
        {
          title: "Square the deviation",
          body: "The formula uses \\(\\sigma^2\\). With \\(\\sigma=5\\) you need 25. Leaving out the variance completely gives 250000, which was printed.",
        },
        {
          title: "Square root given",
          body: "If the standard deviation is \\(\\sqrt5\\), the variance is 5. Squaring once more gives 25 and a wrong \\(k\\).",
        },
        {
          title: "The mean also has k",
          body: "For \\(-1,0,1,k\\) the mean is \\(\\dfrac k4\\), not 0. So \\(\\dfrac{k^2}{16}\\) must be taken away.",
        },
        {
          title: "Use the condition",
          body: "\\(k^2=24\\) has two roots. The words \\(k>0\\) choose \\(2\\sqrt6\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmst-shift",
      name: "Shifting and scaling data",
      intuition:
        "Add 10 marks to every student and the whole picture slides to the right. The gaps between the students do not change, so the spread stays. If you double every mark, every gap doubles too.",
      definition:
        "- Add \\(k\\) to every value: the mean grows by \\(k\\), and the standard deviation stays.\n" +
        "- Multiply every value by \\(c\\): the mean is multiplied by \\(c\\), the standard deviation by \\(|c|\\) and the variance by \\(c^2\\).\n" +
        "- For \\(y=cx+k\\): \\(\\bar y=c\\bar x+k\\) and \\(\\sigma_y=|c|\\sigma_x\\).\n" +
        "- Mean deviation behaves like the standard deviation.",
      formula: {
        label: "Change of origin and scale",
        latex: "y=cx+k\\ \\Rightarrow\\ \\sigma_y=|c|\\,\\sigma_x",
      },
      authoredExample: {
        prompt: "Data has mean 12 and standard deviation 4. Each value \\(x\\) is changed to \\(3x-5\\). Find the new mean and standard deviation.",
        steps: [
          "Mean: \\(3\\times12-5=31\\).",
          "Standard deviation: \\(3\\times4\\).",
        ],
        answer: "31 and 12",
      },
      selfCheckExample: {
        prompt: "The variance of some data is 9. Every value is multiplied by \\(-2\\). Find the new variance.",
        steps: [
          "\\((-2)^2\\times9\\).",
        ],
        answer: "36",
      },
      practiceSet: [
        { prompt: "\\(\\sigma=5\\). 7 is subtracted from each value. New \\(\\sigma\\)?", answer: "5" },
        { prompt: "Mean 8. Each value is halved. New mean?", answer: "4" },
        { prompt: "\\(\\sigma=6\\). Each value is divided by 3. New \\(\\sigma\\)?", answer: "2" },
        { prompt: "Standard deviation of \\(101,102,103\\) and of \\(1,2,3\\): equal?", answer: "Yes" },
      ],
      pyqExampleId: "a2b34169-ea2d-40d2-b3db-9fbadb25b420",
      traps: [
        {
          title: "Adding does not spread",
          body: "\\(S+k\\) is the most natural wrong answer. It would be right for the mean, which becomes \\(m+k\\).",
        },
        {
          title: "Multiplying does",
          body: "\\(kS\\) belongs to the case where every value is multiplied by \\(k\\). Read whether \\(k\\) is added or multiplied.",
        },
        {
          title: "Negative factor",
          body: "A standard deviation is never negative. Multiply by \\(|c|\\), not by \\(c\\).",
        },
        {
          title: "No numbers needed",
          body: "The five letters give no data. So the answer must come from the rule and cannot depend on \\(m\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmst-md",
      name: "Mean deviation about the mean",
      intuition:
        "The plain differences from the mean always add up to 0, so they cannot measure spread. Take each difference without its sign, and their average tells you how far a typical value lies from the mean.",
      definition:
        "- Mean deviation about the mean \\(=\\dfrac{\\sum|x-\\bar x|}n\\).\n" +
        "- About the median: put the median in place of \\(\\bar x\\).\n" +
        "- Check: the distances below the mean add up to the same total as the distances above.\n" +
        "- So the total is twice the sum of one side.",
      visualizationSlug: "mean-deviation-spread",
      formula: {
        label: "Mean deviation",
        latex: "\\dfrac1n\\sum|x_i-\\bar x|",
      },
      authoredExample: {
        prompt: "Find the mean deviation about the mean for 3, 5, 6, 10, 11.",
        steps: [
          "Mean \\(=\\dfrac{35}{5}=7\\).",
          "Distances: 4, 2, 1, 3, 4. Total 14.",
        ],
        answer: "2.8",
      },
      selfCheckExample: {
        prompt: "Find the mean deviation about the median for 2, 3, 8, 9, 13.",
        steps: [
          "Median 8.",
          "Distances: 6, 5, 0, 1, 5. Total 17.",
        ],
        answer: "3.4",
      },
      practiceSet: [
        { prompt: "Mean deviation about the mean of 1 and 9?", answer: "4" },
        { prompt: "\\(\\sum(x-\\bar x)\\) for any data?", answer: "0" },
        { prompt: "Median of 4, 9, 1, 6, 7?", answer: "6" },
        { prompt: "Total of distances 30 for 12 values. Mean deviation?", answer: "2.5" },
      ],
      pyqExampleId: "17dbb540-8850-479e-8640-8e94742c182a",
      traps: [
        {
          title: "Stop at the mean",
          body: "The mean of that data is 10, and 10 was printed as an option. It is only the first step.",
        },
        {
          title: "Use the check",
          body: "Below the mean the distances are \\(6,3,2,1\\), and above it \\(2,3,7\\). Both sides add up to 12. If they differ, look for a slip.",
        },
        {
          title: "Not the standard deviation",
          body: "The option 4.03 is close to the standard deviation of a set like this. Mean deviation does not square anything.",
        },
        {
          title: "Count all the values",
          body: "The value equal to the mean has distance 0, but it still counts in \\(n\\). Divide by 8, not by 7.",
        },
      ],
    },
  ],
};
