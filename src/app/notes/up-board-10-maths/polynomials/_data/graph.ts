import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PO_GRAPH_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "Zeroes on a Graph",
  oneLineDefinition:
    "The zeroes of p(x) are the x-coordinates of the points where the graph of y = p(x) meets the x-axis, and a polynomial of degree n has at most n zeroes.",
  whyItMatters:
    "3 questions, all one-mark MCQs: count the zeroes from a given graph, and the greatest number of zeroes a quadratic or a cubic polynomial can have.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpo-graph",
      name: "Reading zeroes from a graph",
      intuition:
        "At a zero, p(x) = 0, so the point (x, 0) lies on the x-axis. Counting zeroes is just counting where the curve touches or crosses that axis.",
      definition:
        "- A **zero** of \\(p(x)\\) is a value \\(k\\) with \\(p(k) = 0\\).\n" +
        "- On the graph of \\(y = p(x)\\), the zeroes are where the curve **meets the x-axis**. Count those points.\n" +
        "- Points where the curve cuts the **y-axis** are not zeroes.\n" +
        "- A polynomial of **degree n** has **at most n** zeroes: linear 1, quadratic 2, cubic 3.\n" +
        "- A **linear** graph is a straight line (one zero). A **quadratic** graph is a parabola: it can meet the x-axis at 2, 1 or 0 points.",
      formula: {
        label: "Most zeroes for degree n",
        latex: "\\text{degree } n \\;\\Rightarrow\\; \\text{at most } n \\text{ zeroes}",
      },
      authoredExample: {
        prompt: "The graph of a polynomial meets the x-axis at x = −2 and x = 1 and touches it nowhere else; it cuts the y-axis at y = −2. How many zeroes does it have, and what are they?",
        steps: [
          "Zeroes are only where the curve meets the x-axis.",
          "It meets the x-axis at x = −2 and x = 1.",
          "The point on the y-axis is not a zero.",
        ],
        answer: "Two zeroes, −2 and 1",
      },
      practiceSet: [
        { prompt: "What is the greatest number of zeroes a linear polynomial can have?", answer: "1" },
        { prompt: "A parabola stays completely above the x-axis. How many zeroes does its polynomial have?", answer: "None" },
        { prompt: "A polynomial of degree 4 can have at most how many zeroes?", answer: "4" },
      ],
      pyqExampleId: "f6c20758-f0e9-478d-8fba-2f4cc6666fca",
      traps: [
        {
          title: "Counting the y-axis crossing",
          body: "Only meetings with the x-axis are zeroes. The point where the curve cuts the y-axis gives p(0), not a zero.",
        },
        {
          title: "At most, not exactly",
          body: "A quadratic can have 2, 1 or no zeroes on the graph; 2 is only the greatest number it can have.",
        },
      ],
    },
  ],
};
