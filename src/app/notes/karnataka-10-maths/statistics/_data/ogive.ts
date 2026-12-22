import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_ST_OGIVE_NOTE: SubtopicNote = {
  subtopicName: "Graphical Representation of Cumulative Frequency Distribution",
  title: "The Less Than Type Ogive: Cumulative Frequency on a Graph",
  oneLineDefinition:
    "An ogive is the smooth curve through points that pair each class limit with its cumulative frequency; the less than type uses the upper limits.",
  whyItMatters:
    "2 questions, both 3-mark graphs: a less than type ogive of the ages of 100 policy holders (2023, Q33) and of the ages of 100 hospital patients (2024, Q32). The present NCERT book has dropped ogives, and the 2025 and 2026 papers did not ask one, so learn the four drawing steps and move on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmst-less-than-ogive",
      name: "Drawing a less than type ogive",
      intuition:
        "\"Less than 30: 24\" means 24 observations lie below 30. So the point sits above 30 on the horizontal axis, 24 high. Plot every such pair, join them smoothly, and the curve climbs from the first total to n.",
      definition:
        "- If the table gives plain frequencies, first make the less than cumulative frequencies.\n" +
        "- **x-axis:** the upper limits of the classes. **y-axis:** the cumulative frequencies. Choose a scale and write it.\n" +
        "- Plot the points (upper limit, cumulative frequency).\n" +
        "- Join them with a smooth free-hand curve, not with straight ruled lines. Label it \"less than type ogive\".\n" +
        "- A **more than type ogive** plots the LOWER limits against the more than cumulative frequencies, and falls from left to right.\n" +
        "- To read the median: mark \\(\\dfrac{n}{2}\\) on the y-axis, go across to the curve, then down. The x value there is the median.",
      formula: {
        label: "Points of a less than type ogive",
        latex: "(\\text{upper limit},\\ \\text{cumulative frequency})",
      },
      authoredExample: {
        prompt: "The classes 0-8, 8-16, 16-24, 24-32 have frequencies 5, 8, 12, 5. Write the points you would plot for a less than type ogive.",
        steps: [
          "Less than cumulative frequencies: less than 8: 5; less than 16: 13; less than 24: 25; less than 32: 30.",
          "Upper limits go on the x-axis, cumulative frequencies on the y-axis.",
          "Points: \\((8, 5)\\), \\((16, 13)\\), \\((24, 25)\\), \\((32, 30)\\). Join them with a smooth free-hand curve.",
        ],
        answer: "\\((8, 5)\\), \\((16, 13)\\), \\((24, 25)\\), \\((32, 30)\\)",
      },
      selfCheckExample: {
        prompt: "A table reads: marks less than 25: 7, less than 50: 19, less than 75: 31, less than 100: 40. Which points make its less than type ogive?",
        steps: ["Pair each upper limit with its cumulative frequency."],
        answer: "\\((25, 7)\\), \\((50, 19)\\), \\((75, 31)\\), \\((100, 40)\\)",
      },
      practiceSet: [
        { prompt: "A less than type ogive has been drawn for 40 students. How do you read the median from it?", answer: "Mark 20 on the y-axis, go across to the curve and down to the x-axis; that x value is the median" },
        { prompt: "For a more than type ogive, which class limits go on the x-axis?", answer: "The lower limits" },
      ],
      pyqExampleId: "65573543-debe-49cb-8037-bfcfba19b3ab",
      traps: [
        {
          title: "Class marks or lower limits on the x-axis",
          body: "\"Less than\" counts everything below the END of a class, so a less than ogive is plotted at the upper limits. Lower limits belong to the more than type.",
        },
        {
          title: "Ruled straight lines",
          body: "An ogive is a smooth free-hand curve through the points. Joining them with a ruler makes a broken line, not the curve asked for.",
        },
        {
          title: "No scale and no labels",
          body: "Write the scale on each axis and name each axis (age, number of people). These are part of the graph's marks.",
        },
      ],
    },
  ],
};
