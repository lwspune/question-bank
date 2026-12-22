import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_DI_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Graphical representation of data",
  title: "Graphical representation of data",
  oneLineDefinition:
    "Which chart suits which job: a trend over time, the parts of a whole, a comparison of categories, the shape of a distribution, or the link between two variables.",
  whyItMatters:
    "3 questions, all easy, from the two 28 August 2024 shifts and the 29 August Shift 1 paper. Each names a job (showing trends, depicting proportions, showing association between two variables) and asks which chart does it best.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugndigr-charts",
      name: "Choosing a chart for the job",
      intuition:
        "Name the job first: change over time, share of a whole, comparison, distribution or relationship. Each job has one chart that shows it best.",
      definition:
        "- **Line chart:** values plotted against time and joined, so rises and falls show at once. It shows **trends**.\n" +
        "- **Pie chart:** a circle cut into sectors, each with angle \\(\\frac{\\text{value}}{\\text{total}} \\times 360^\\circ\\). It shows the **proportions** of one whole.\n" +
        "- **Bar chart:** separate bars of equal width for separate categories. It **compares** categories.\n" +
        "- **Histogram:** touching bars over the class intervals of a continuous variable. It shows a **frequency distribution**.\n" +
        "- **Ogive:** the cumulative frequency curve, from which the median can be read.\n" +
        "- **Scatter plot:** one point per case, placed by its values on two variables. It shows **association** (correlation) between them.\n" +
        "- **Box plot:** the median, the quartiles and the extremes. It shows spread and outliers.",
      table: {
        columns: ["Job", "Best chart", "A wrong choice and why"],
        rows: [
          {
            cells: ["Trend over time", "Line chart", "Pie chart: it has no time axis"],
            pyqExampleId: "0796b629-a4fc-4cce-b2d8-ff12cf03f72b",
            noteAmber: "28 August 2024, Shift 2: a line chart shows trends.",
          },
          { cells: ["Proportions of one whole", "Pie chart", "Line chart: it suggests change over time"] },
          { cells: ["Comparing separate categories", "Bar chart", "Scatter plot: it needs two measured variables"] },
          { cells: ["Distribution of one continuous variable", "Histogram", "Pie chart: it hides the order of the classes"] },
          { cells: ["Cumulative frequency, reading the median", "Ogive", "Bar chart: it shows each class on its own"] },
          {
            cells: ["Association between two variables", "Scatter plot", "Histogram: it shows only one variable"],
            pyqExampleId: "74b6a55a-9d3c-4280-95e7-8d12da74bfba",
            noteAmber: "29 August 2024, Shift 1: a scatter plot shows association.",
          },
          { cells: ["Spread, quartiles and outliers", "Box plot", "Line chart: it shows order in time, not spread"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A researcher wants to see whether hours of study and marks rise together across 200 students. Which chart should she draw, and what pattern would show a positive association?",
        steps: [
          "Two measured variables for each student call for a scatter plot, one point per student.",
          "If the points climb from the lower left to the upper right, more hours go with higher marks: a positive association.",
        ],
        answer: "A scatter plot; points rising from lower left to upper right",
      },
      practiceSet: [
        { prompt: "Which chart shows a company's monthly sales over three years as a trend?", answer: "A line chart" },
        { prompt: "A budget spends 30% on salaries. What angle does that sector take in a pie chart?", answer: "108°", method: "\\(0.30 \\times 360^\\circ\\)." },
        { prompt: "Which graph shows cumulative frequency?", answer: "An ogive" },
        { prompt: "Which chart shows the heights of 500 students grouped into class intervals?", answer: "A histogram" },
      ],
      pyqExampleId: "1d7ff2fa-a0fe-46ce-88d0-096da1e87b41",
      traps: [
        {
          title: "A histogram is not a bar chart",
          body:
            "A histogram's bars touch, because the classes of a continuous variable run on without gaps. A bar chart's bars stand apart, one for each separate category.",
        },
        {
          title: "Pie for parts, line for time",
          body:
            "A pie chart has no time axis, so it cannot show a trend. A line drawn through categories that have no order suggests a trend that is not there.",
        },
      ],
    },
  ],
};
