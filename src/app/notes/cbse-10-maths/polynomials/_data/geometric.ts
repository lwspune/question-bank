import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PO_GEOMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "Zeroes on a Graph",
  oneLineDefinition:
    "The zeroes of p(x) are the x-coordinates of the points where the graph of y = p(x) meets the x-axis; a polynomial of degree n has at most n zeroes, so a quadratic's curve meets the axis twice, once or not at all.",
  whyItMatters:
    "39 questions, thirty-seven of them from the board papers. Reading zeroes off a graph was asked every year from 2023 to 2026, and 2026 alone had eleven graph and case-study items, among them a theatre arch and a railway arch over the Chenab. Assertion-reason items test how many zeroes a polynomial of a given degree can have.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpo-graph-zeroes",
      name: "Reading zeroes from a graph",
      intuition:
        "On the x-axis the height y is 0, so wherever the curve meets the x-axis, p(x) = 0. Count those meeting points and read their x-values: that is the whole skill.",
      definition:
        "- A **zero** of \\(p(x)\\) is a number \\(k\\) with \\(p(k) = 0\\).\n" +
        "- On the graph of \\(y = p(x)\\), the zeroes are the **x-coordinates** of the points where the curve **cuts or touches the x-axis**.\n" +
        "- The **number of zeroes** is the number of such points. Points where the curve meets the **y-axis**, or turns, do not count.\n" +
        "- The graph of a quadratic \\(ax^2 + bx + c\\) is a **parabola**: it opens **downward** (an arch) when \\(a < 0\\) and **upward** when \\(a > 0\\).\n" +
        "- The curve meets the **y-axis** at \\((0, p(0))\\), that is \\((0, c)\\).\n" +
        "- For an arch \\(p(x) = -x^2 + \\dots\\), the **span** is the distance between the two zeroes and the **height** is the value of \\(p\\) midway between them.",
      formula: {
        label: "Zeroes on the graph",
        latex: "p(k) = 0 \\iff (k, 0) \\text{ lies on the graph of } y = p(x)",
      },
      authoredExample: {
        prompt: "An arch is modelled by \\(p(x) = -x^2 + 6x - 5\\). Find its zeroes, its span, its height and where the curve meets the y-axis.",
        steps: [
          "\\(p(x) = -(x^2 - 6x + 5) = -(x - 1)(x - 5)\\), so the zeroes are 1 and 5: the curve meets the x-axis at \\((1, 0)\\) and \\((5, 0)\\).",
          "Span \\(= 5 - 1 = 4\\) units.",
          "Midway, at \\(x = 3\\): \\(p(3) = -9 + 18 - 5 = 4\\), so the height is 4 units.",
          "At \\(x = 0\\), \\(p(0) = -5\\): the curve meets the y-axis at \\((0, -5)\\).",
        ],
        answer: "Zeroes 1 and 5; span 4; height 4; y-axis at (0, −5)",
      },
      selfCheckExample: {
        prompt: "The graph of \\(y = p(x)\\) cuts the x-axis at \\(x = -3\\), \\(x = 0\\) and \\(x = 2\\), and nowhere else. How many zeroes does \\(p(x)\\) have, and what are they?",
        steps: [
          "Each point on the x-axis gives one zero.",
          "Three points, so three zeroes: \\(-3\\), 0 and 2.",
        ],
        answer: "3 zeroes: −3, 0, 2",
      },
      practiceSet: [
        { prompt: "A ball's height is \\(h = 30t - 5t^2\\) metres after \\(t\\) seconds. Find the zeroes and the greatest height.", answer: "Zeroes 0 and 6; greatest height at t = 3: 45 m" },
        { prompt: "Where does the graph of \\(y = x^2 - 4x + 3\\) meet the y-axis?", answer: "(0, 3)" },
        { prompt: "Write the zeroes of \\(y = (x + 1)(x - 4)\\) and say whether its parabola opens up or down.", answer: "−1 and 4; it opens upward" },
        { prompt: "A curve crosses the x-axis once and touches the y-axis once. How many zeroes does it show?", answer: "One" },
      ],
      pyqExampleId: "466b6549-d8d4-4e15-a1f7-983845d35dbf",
      traps: [
        {
          title: "Counting y-axis meetings or turning points",
          body: "Only meetings with the x-axis are zeroes. A curve that turns three times but crosses the x-axis once has one zero (board 2023 and 2026 graph MCQs).",
        },
        {
          title: "Zero confused with the y-intercept",
          body: "The point where the arch meets the y-axis is (0, p(0)); the zeroes are where it meets the x-axis (board 2026 theatre-arch case study).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctmpo-degree-zeroes",
      name: "Degree and the number of zeroes",
      intuition:
        "The degree is a ceiling, not a promise. A quadratic can meet the x-axis twice, once, or never, but never three times.",
      definition:
        "- A polynomial of degree \\(n\\) has **at most** \\(n\\) zeroes.\n" +
        "- A **linear** polynomial \\(ax + b\\) (\\(a \\neq 0\\)) has exactly one zero, \\(-\\dfrac{b}{a}\\); its graph is a straight line.\n" +
        "- A **quadratic** has 2, 1 or 0 zeroes: its parabola cuts the x-axis twice, touches it once, or misses it.\n" +
        "- A **cubic** has 1, 2 or 3 zeroes, never more than 3.\n" +
        "- A **non-zero constant** has degree 0 and no zeroes. The degree of the **zero polynomial** is not defined.\n" +
        "- \\(x^2 + 3x + 3\\) has no real zeroes: \\(b^2 - 4ac = 9 - 12 < 0\\), so its parabola stays above the x-axis.",
      table: {
        columns: ["Polynomial", "Graph", "Number of zeroes"],
        rows: [
          { cells: ["Non-zero constant", "Horizontal line", "None (degree 0)"] },
          { cells: ["Linear, ax + b", "Straight line", "Exactly 1"] },
          { cells: ["Quadratic", "Parabola", "0, 1 or 2"] },
          { cells: ["Cubic", "S-shaped curve", "1, 2 or 3"] },
          { cells: ["Degree n", "Any", "At most n"] },
        ],
      },
      practiceSet: [
        { prompt: "How many zeroes does \\(p(x) = (x + 5)(x - 1)\\) have?", answer: "Two: −5 and 1" },
        { prompt: "Can a polynomial of degree 3 have four zeroes?", answer: "No; at most three" },
        { prompt: "Does \\(x^2 + x + 1\\) have any real zeroes?", answer: "No; b² − 4ac = 1 − 4 < 0" },
        { prompt: "How many zeroes does \\((x - 2)^2\\) have, and how does its graph meet the x-axis?", answer: "One zero, 2; the parabola touches the x-axis there" },
      ],
      pyqExampleId: "7a253637-e216-43cd-8c4a-3af5801b67cd",
      traps: [
        {
          title: "'At most' read as 'exactly'",
          body: "A cubic has at most three distinct zeroes, not exactly three or at least two (board 2025 MCQ).",
        },
        {
          title: "Touching once rules out a quadratic",
          body: "A quadratic such as (x − 2)² touches the x-axis at one point, so 'it cannot be a quadratic' is false (board 2024 assertion-reason).",
        },
        {
          title: "Every quadratic assumed to have two zeroes",
          body: "x² + 3x + 3 has no real zeroes, so 'it has two real zeroes' is false even though a quadratic can have at most two (board 2023 assertion-reason).",
        },
      ],
    },
  ],
};
