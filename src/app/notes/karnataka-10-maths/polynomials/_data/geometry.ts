import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PO_GEOMETRY_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "Degree, Zeroes and Graphs",
  oneLineDefinition:
    "The degree is the highest power of x in a polynomial, and its zeroes are the x-values where the graph of y = p(x) meets the x-axis.",
  whyItMatters:
    "7 questions, all worth one mark. Four ask for a degree: of a written polynomial in 2023 and 2024, of a linear polynomial in 2025 and of a cubic polynomial in 2026. Three are about zeroes on a graph: how many zeroes a graph shows (a 2023 MCQ), the zeroes read off a graph (2025), and the point where the line of a linear polynomial meets the x-axis (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpo-degree",
      name: "The degree of a polynomial",
      intuition:
        "Look at every term and find the biggest power of x. That one number names the kind of polynomial: 1 is linear, 2 is quadratic, 3 is cubic. If the polynomial comes in brackets, open them first, because terms can join or cancel.",
      definition:
        "- The **degree** is the highest power of x with a non-zero coefficient.\n" +
        "- Degree 1: **linear**, \\(ax + b\\). Degree 2: **quadratic**, \\(ax^2 + bx + c\\). Degree 3: **cubic**, \\(ax^3 + bx^2 + cx + d\\). In each, \\(a \\ne 0\\).\n" +
        "- A non-zero constant such as 6 has degree 0.\n" +
        "- The terms need not be in order: find the highest power wherever it sits.\n" +
        "- Expand brackets and collect like terms before you read the degree.",
      formula: {
        label: "The general linear, quadratic and cubic polynomial",
        latex: "ax + b, \\quad ax^2 + bx + c, \\quad ax^3 + bx^2 + cx + d \\quad (a \\ne 0)",
      },
      authoredExample: {
        prompt: "Write the degree of \\(p(x) = (x^2 - 1)(2x + 3) - 2x^3\\).",
        steps: [
          "\\((x^2 - 1)(2x + 3) = 2x^3 + 3x^2 - 2x - 3\\).",
          "\\(p(x) = 2x^3 + 3x^2 - 2x - 3 - 2x^3 = 3x^2 - 2x - 3\\).",
          "The \\(x^3\\) terms cancel, so the highest power left is 2.",
        ],
        answer: "Degree 2 (a quadratic polynomial)",
      },
      selfCheckExample: {
        prompt: "Write the degree of \\(6 - 4x + x^4 - 9x^2\\).",
        steps: [
          "The powers of x are 0, 1, 4 and 2.",
          "The highest is 4.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "What kind of polynomial is \\(4x - 9\\)?", answer: "Linear, degree 1" },
        { prompt: "Write the degree of the constant polynomial 6.", answer: "0" },
        { prompt: "Write the degree of \\(x^2(x + 1) - x^3\\).", answer: "\\(x^3 + x^2 - x^3 = x^2\\), so degree 2" },
      ],
      pyqExampleId: "14b80734-aee6-4509-b6dc-0e9024a845be",
      traps: [
        {
          title: "Reading the first term's power",
          body: "In 2x² + 9 − x⁶ the degree is 6, not 2. Scan every term; the highest power may come last.",
        },
        {
          title: "Not opening the brackets",
          body: "x(x² + 1) has an x³ term inside it. Multiply out first, then read the degree.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpo-graph-zeroes",
      name: "Zeroes read from a graph",
      intuition:
        "A zero of p(x) is a value of x that makes p(x) = 0. On the graph of y = p(x), y = 0 is the x-axis, so every place the curve meets the x-axis gives a zero. Count those places to count the zeroes.",
      definition:
        "- The zeroes of \\(p(x)\\) are the x-coordinates of the points where the graph of \\(y = p(x)\\) meets the x-axis.\n" +
        "- Number of zeroes = number of such points. A graph that never meets the x-axis has no zeroes.\n" +
        "- A linear polynomial \\(ax + b\\) has a straight-line graph that meets the x-axis once, at \\(\\left(-\\dfrac{b}{a}, 0\\right)\\).\n" +
        "- A quadratic has at most 2 zeroes and a cubic at most 3.\n" +
        "- If the question asks for the zeroes, give the x-values; if it asks for the point, give \\((x, 0)\\).",
      formula: {
        label: "Where a linear graph meets the x-axis",
        latex: "ax + b = 0 \\Rightarrow x = -\\frac{b}{a}, \\quad \\text{point } \\left(-\\frac{b}{a}, 0\\right)",
      },
      authoredExample: {
        prompt: "Where does the graph of \\(p(x) = 2x - 6\\) meet the x-axis? What is the zero of \\(p(x)\\)?",
        steps: [
          "On the x-axis \\(y = 0\\): \\(2x - 6 = 0\\), so \\(x = 3\\).",
          "The graph meets the x-axis at \\((3, 0)\\).",
          "The zero of \\(p(x)\\) is the x-value, 3.",
        ],
        answer: "At \\((3, 0)\\); the zero is 3",
      },
      selfCheckExample: {
        prompt: "The graph of \\(y = p(x)\\) meets the x-axis at \\(x = -3\\), \\(x = 0\\) and \\(x = 2\\) only. How many zeroes has \\(p(x)\\), and what are they?",
        steps: [
          "Each meeting point gives one zero.",
          "There are three such points.",
        ],
        answer: "3 zeroes: \\(-3\\), 0 and 2",
      },
      practiceSet: [
        { prompt: "Where does the graph of \\(p(x) = 4 - x\\) meet the x-axis?", answer: "\\(4 - x = 0\\) gives \\(x = 4\\), so at \\((4, 0)\\)" },
        { prompt: "The graph of a quadratic polynomial lies wholly above the x-axis. How many zeroes has it?", answer: "None, since the graph never meets the x-axis" },
      ],
      pyqExampleId: "0360cd3f-926b-4716-9cb2-3d667c5c2bb4",
      traps: [
        {
          title: "Counting the bends",
          body: "A cubic graph may turn twice and still meet the x-axis three times, or only once. Count the points on the x-axis, not the hills and valleys.",
        },
        {
          title: "Using the y-axis crossing",
          body: "The point where the curve cuts the y-axis gives p(0), not a zero. Zeroes come only from the x-axis.",
        },
      ],
    },
  ],
};
