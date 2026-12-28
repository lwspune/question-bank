import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean and Mean Deviation",
  title: "Mean and Mean Deviation",
  oneLineDefinition:
    "Totals and averages, two groups joined together, and the average distance from the centre.",
  whyItMatters:
    "13 questions, 5 from 2025. Work with the total, not with the mean, whenever something changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemst-average",
      name: "Mean and combined mean",
      intuition:
        "The mean times the number of values is the total. Totals can be added and corrected, and means cannot.",
      definition:
        "- Total \\(=n\\bar x\\).\n" +
        "- Two groups: \\(\\bar x=\\dfrac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}\\).\n" +
        "- One value changes by \\(d\\): the mean changes by \\(\\dfrac dn\\).\n" +
        "- Adding \\(c\\) to every value adds \\(c\\) to the mean.\n" +
        "- Shares of two groups are in the inverse ratio of the distances from the common mean.",
      visualizationSlug: "mean-balance-point",
      formula: {
        label: "Combined mean",
        latex: "\\bar x=\\dfrac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}",
      },
      authoredExample: {
        prompt: "The mean of six numbers is 15. The number 21 is removed. Find the mean of the others.",
        steps: [
          "Total \\(=90-21=69\\).",
          "\\(\\dfrac{69}{5}\\).",
        ],
        answer: "13.8",
      },
      selfCheckExample: {
        prompt: "Section A has mean 50, section B has mean 62, and both together have mean 53. Find the ratio of their sizes.",
        steps: [
          "Distances from 53: 3 and 9. The sizes are in the ratio \\(9:3\\).",
        ],
        answer: "\\(3:1\\)",
      },
      practiceSet: [
        { prompt: "Mean of 4, 8, 9, 11?", answer: "8" },
        { prompt: "Mean of \\(x,\\ x+2,\\ x+7\\) is 10. \\(x\\)?", answer: "7" },
        { prompt: "10 values, mean 6. Every value is doubled. New mean?", answer: "12" },
        { prompt: "20 values, one is raised by 60. The mean rises by?", answer: "3" },
      ],
      pyqExampleId: "658732cb-1186-413f-adda-3198b8581ddc",
      traps: [
        {
          title: "Not the average of the means",
          body: "35 and 42 have the average 38.5, but the groups have 30 and 40 members. The larger group pulls the mean to 39.",
        },
        {
          title: "Look before you solve",
          body: "If the first mean gives \\(x=0\\), the second list is just the printed numbers. No equation is needed after that.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemst-deviation",
      name: "Mean deviation",
      intuition:
        "Plain deviations from the mean add to zero, so they say nothing about spread. Without their signs, their average is a useful measure.",
      definition:
        "- Mean deviation \\(=\\dfrac{\\sum|x_i-\\bar x|}{n }\\).\n" +
        "- With frequencies: \\(\\dfrac{\\sum f_i|x_i-\\bar x|}{\\sum f_i}\\).\n" +
        "- About the median: use the median in place of \\(\\bar x\\). Put the data in order first.\n" +
        "- Even number of values: the median is the mean of the middle two.",
      visualizationSlug: "mean-deviation-spread",
      formula: {
        label: "Mean deviation about the mean",
        latex: "\\dfrac{\\sum f_i|x_i-\\bar x|}{\\sum f_i}",
      },
      authoredExample: {
        prompt: "Find the mean deviation from the mean of 4, 9, 11, 12, 14.",
        steps: [
          "Mean \\(=\\dfrac{50}{5}=10\\).",
          "Distances: \\(6,1,1,2,4\\), total 14.",
        ],
        answer: "2.8",
      },
      selfCheckExample: {
        prompt: "Find the mean deviation from the median of 3, 8, 9, 15, 20.",
        steps: [
          "Median 9. Distances: \\(6,1,0,6,11\\), total 24.",
        ],
        answer: "4.8",
      },
      practiceSet: [
        { prompt: "Mean deviation of 1, 5?", answer: "2" },
        { prompt: "Mean deviation of 7, 7, 7?", answer: "0" },
        { prompt: "Median of 12, 3, 7, 8?", answer: "7.5" },
        { prompt: "\\(\\sum f|x-\\bar x|=90\\), \\(\\sum f=30\\). Mean deviation?", answer: "3" },
      ],
      pyqExampleId: "46a30b44-6b9f-4667-ac29-44f15cca6d81",
      traps: [
        {
          title: "Divide by the total frequency",
          body: "In a table with four columns, divide by \\(\\sum f\\) and not by 4. In the KEAM table this is 20.",
        },
        {
          title: "Mean or median",
          body: "The question names the centre. If the data are not balanced, the two answers differ.",
        },
      ],
    },
  ],
};
