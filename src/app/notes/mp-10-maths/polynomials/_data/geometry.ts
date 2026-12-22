import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PO_GEOMETRY_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "Degree, Graphs and the Number of Zeroes",
  oneLineDefinition:
    "The degree is the highest power of x; a polynomial of degree n has at most n zeroes, and its zeroes are the x-coordinates where its graph meets the x-axis.",
  whyItMatters:
    "8 questions. Six are one-mark parts: the word degree (2024), the name cubic for degree 3 (2025), the most zeroes a cubic can have (an MCQ in 2023, a one-word answer in 2026) and the parabola as the graph of a quadratic (an MCQ in 2024, a blank in 2026). The other two are 2-mark answers that print a graph and ask how many zeroes it shows (2023 and 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmpo-degree-names",
      name: "Degree, names and the most zeroes",
      intuition:
        "The highest power of x tells you a lot. It gives the polynomial its name, and it puts a limit on how many times its graph can meet the x-axis.",
      definition:
        "- The **degree** of a polynomial \\(p(x)\\) is the **highest power** of \\(x\\) in it. In \\(8 - x + 2x^3\\) the degree is 3, even though the \\(x^3\\) term is written last.\n" +
        "- Degree 1 is a **linear** polynomial, degree 2 a **quadratic** polynomial, degree 3 a **cubic** polynomial.\n" +
        "- A polynomial of degree \\(n\\) has **at most** \\(n\\) zeroes. So a quadratic has at most 2 zeroes and a cubic at most 3.\n" +
        "- At most means it may have fewer. The cubic \\(x^3\\) has only one zero, 0.",
      table: {
        columns: ["Degree", "Name", "General form", "Most zeroes"],
        rows: [
          { cells: ["1", "Linear", "\\(ax + b\\), \\(a \\ne 0\\)", "1"] },
          { cells: ["2", "Quadratic", "\\(ax^2 + bx + c\\), \\(a \\ne 0\\)", "2"] },
          {
            cells: ["3", "Cubic", "\\(ax^3 + bx^2 + cx + d\\), \\(a \\ne 0\\)", "3"],
            pyqExampleId: "d8338c8a-3460-4670-905a-173fe00fef3e",
            noteAmber: "Board 2025 blank: a polynomial of degree 3 is called a cubic polynomial.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the degree of \\(7 - 4y + y^2\\)?", answer: "2" },
        { prompt: "What name is given to a polynomial of degree 1?", answer: "Linear polynomial" },
        { prompt: "At most how many zeroes can a polynomial of degree 5 have?", answer: "5" },
      ],
      pyqExampleId: "75afc567-5a12-4635-8b1d-73d08e768639",
      traps: [
        {
          title: "Reading at most as exactly",
          body: "A cubic can have 1, 2 or 3 zeroes. The answer 3 to \"how many zeroes can a cubic have\" means the greatest number, not that every cubic has three.",
        },
        {
          title: "Degree is not the number of terms",
          body: "\\(4x^3 + 1\\) has only two terms, but its degree is 3. Look for the highest power of \\(x\\), not the count of terms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpo-parabola",
      name: "The graph of a quadratic is a parabola",
      intuition:
        "Every quadratic draws the same kind of U-shaped curve. The sign of a, the number in front of x squared, decides whether the U opens up or down.",
      definition:
        "- The graph of \\(y = ax^2 + bx + c\\) (\\(a \\ne 0\\)) is a curve called a **parabola**.\n" +
        "- If \\(a > 0\\) the parabola **opens upwards**. If \\(a < 0\\) it **opens downwards**.\n" +
        "- A parabola can **cut** the x-axis at two points, **touch** it at one point, or **miss** it. So a quadratic has 2, 1 or no zeroes.\n" +
        "- The graph of a **linear** polynomial is a **straight line**, which meets the x-axis at exactly one point.",
      formula: {
        label: "Which way a parabola opens",
        latex: "y = ax^2 + bx + c:\\quad a > 0 \\Rightarrow \\text{opens upwards}, \\qquad a < 0 \\Rightarrow \\text{opens downwards}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the coefficient of x squared, never zero" },
        ],
      },
      authoredExample: {
        prompt: "Say which way the graph of \\(y = 4x - x^2\\) opens, and find the points where it meets the x-axis.",
        steps: [
          "Written in standard form, \\(y = -x^2 + 4x\\), so \\(a = -1 < 0\\): the parabola opens downwards.",
          "It meets the x-axis where \\(y = 0\\): \\(4x - x^2 = x(4 - x) = 0\\).",
          "So \\(x = 0\\) or \\(x = 4\\).",
        ],
        answer: "Opens downwards; meets the x-axis at \\((0, 0)\\) and \\((4, 0)\\)",
      },
      selfCheckExample: {
        prompt: "The polynomial \\(x^2 - 10x + 25\\) equals \\((x - 5)^2\\). How does its graph meet the x-axis, and how many zeroes does it have?",
        steps: [
          "\\(a = 1 > 0\\), so the parabola opens upwards.",
          "\\((x - 5)^2 = 0\\) only when \\(x = 5\\).",
          "So the parabola just touches the x-axis at \\((5, 0)\\).",
        ],
        answer: "It touches the x-axis at one point; one zero, 5",
      },
      practiceSet: [
        { prompt: "Which way does the graph of \\(y = 3x^2 - x + 2\\) open?", answer: "Upwards, since \\(a = 3 > 0\\)" },
        { prompt: "Name the curve that is the graph of \\(y = 6 - 5x^2\\), and say which way it opens.", answer: "A parabola, opening downwards" },
        { prompt: "Can \\(x^2 + 4\\) be zero for any real \\(x\\)? How many zeroes does it have?", answer: "No, since \\(x^2 + 4 \\ge 4\\); it has no zeroes" },
      ],
      pyqExampleId: "0962b08b-d9d8-4a3d-a70f-54178e48a783",
      traps: [
        {
          title: "Calling it a straight line",
          body: "The 2024 MCQ offered straight line and curve line beside parabolas. Only a linear polynomial gives a straight line; the graph of every quadratic is a parabola.",
        },
        {
          title: "Looking at the wrong sign",
          body: "Only \\(a\\) decides the opening. \\(y = 8 - x^2\\) has a positive constant term, but \\(a = -1\\), so it opens downwards.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpo-count-crossings",
      name: "Counting zeroes on a printed graph",
      intuition:
        "At a zero the value of the polynomial is 0, so that point sits on the x-axis. Count the points where the curve meets the x-axis and you have counted the zeroes.",
      definition:
        "- A number \\(k\\) is a **zero** of \\(p(x)\\) when \\(p(k) = 0\\).\n" +
        "- On the graph of \\(y = p(x)\\), the zeroes are the **x-coordinates of the points where the curve meets the x-axis**, whether it crosses the axis or only touches it.\n" +
        "- Count the meeting points on **both sides** of O. A point at the origin counts too.\n" +
        "- The point where the curve cuts the **y-axis**, and the bends of the curve, are **not** zeroes.\n" +
        "- **For 2 marks:** write the rule in one line, say where the curve meets the x-axis, then give the number of zeroes.",
      formula: {
        label: "Zeroes read from a graph",
        latex: "\\text{number of zeroes of } p(x) = \\text{number of points where } y = p(x) \\text{ meets the x-axis}",
      },
      authoredExample: {
        prompt: "The graph of \\(y = p(x)\\) crosses the x-axis at \\((-3, 0)\\) and \\((1, 0)\\), just touches it at \\((4, 0)\\), and cuts the y-axis at \\((0, -6)\\). How many zeroes does \\(p(x)\\) have? Name them.",
        steps: [
          "The zeroes are the x-coordinates of the points where the graph meets the x-axis.",
          "The graph meets the x-axis at \\(x = -3\\), \\(x = 1\\) and \\(x = 4\\). A touch is also a meeting.",
          "The point \\((0, -6)\\) lies on the y-axis, so it does not give a zero.",
        ],
        answer: "3 zeroes: \\(-3\\), \\(1\\) and \\(4\\)",
      },
      selfCheckExample: {
        prompt: "The graph of \\(y = p(x)\\) passes through the origin and crosses the x-axis once more at \\((5, 0)\\). It meets the x-axis nowhere else. How many zeroes does \\(p(x)\\) have?",
        steps: [
          "The origin \\((0, 0)\\) is on the x-axis, so 0 is a zero.",
          "The crossing at \\((5, 0)\\) gives the zero 5.",
        ],
        answer: "2 zeroes: 0 and 5",
      },
      practiceSet: [
        { prompt: "The graph of \\(y = p(x)\\) stays above the x-axis everywhere and cuts the y-axis at \\((0, 3)\\). How many zeroes does \\(p(x)\\) have?", answer: "None" },
        { prompt: "The graph of a cubic polynomial crosses the x-axis at \\((-2, 0)\\), \\((0, 0)\\) and \\((6, 0)\\). Write its zeroes.", answer: "\\(-2\\), 0 and 6" },
        { prompt: "A curve meets the x-axis at four points. Can it be the graph of a cubic polynomial? Give a reason.", answer: "No: a cubic polynomial has at most 3 zeroes" },
      ],
      pyqExampleId: "edc60c28-d053-4fc7-b4ab-fefad82238bd",
      traps: [
        {
          title: "Counting the bends",
          body: "A curve that turns below or above the axis has not met it there. Count only the points that lie on the x-axis itself.",
        },
        {
          title: "Missing the zero at the origin",
          body: "If the curve passes through O, then \\(x = 0\\) is a zero. Count it with the others.",
        },
        {
          title: "Taking the y-axis point as a zero",
          body: "Where the curve cuts the y-axis gives \\(p(0)\\), the value at \\(x = 0\\). It is a zero only when that point is the origin.",
        },
      ],
    },
  ],
};
