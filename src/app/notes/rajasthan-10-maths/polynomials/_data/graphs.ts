import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PO_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Geometrical Meaning of the Zeroes of a Polynomial",
  title: "What a Zero Is, and How to Spot Zeroes on a Graph",
  oneLineDefinition:
    "A number k is a zero of p(x) when p(k) = 0; on the graph of y = p(x) the zeroes are the x-coordinates of the points where the curve meets the x-axis.",
  whyItMatters:
    "2 questions, both one-mark parts. 2024 asked for the zeroes of x² − 3 as a very short answer, and a 2026 MCQ printed a parabola and asked how many zeroes it shows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpo-zero-test",
      name: "A zero makes the polynomial equal to 0",
      intuition:
        "A zero is a value you put in place of x. If the polynomial then works out to 0, that value is a zero. Nothing more is hidden in the word.",
      definition:
        "- A real number \\(k\\) is a **zero** of \\(p(x)\\) if \\(p(k) = 0\\).\n" +
        "- **To test a number:** put it in place of \\(x\\) and simplify. The result 0 means yes; any other result means no.\n" +
        "- **To find the zeroes:** write \\(p(x)\\) as a product of factors and make each factor 0.\n" +
        "- When the \\(x\\) term is missing, use \\(x^2 - m = (x - \\sqrt{m})(x + \\sqrt{m})\\). The zeroes are \\(\\sqrt{m}\\) and \\(-\\sqrt{m}\\), a pair with opposite signs.\n" +
        "- A zero is a value of \\(x\\). It is not a value of \\(p(x)\\).",
      formula: {
        label: "Test for a zero",
        latex: "p(k) = 0 \\;\\Rightarrow\\; k \\text{ is a zero of } p(x)",
        symbols: [{ symbol: "\\(k\\)", meaning: "the number put in place of x" }],
      },
      authoredExample: {
        prompt: "Find the zeroes of the polynomial \\(x^2 - 7\\), and check one of them.",
        steps: [
          "\\(x^2 - 7 = x^2 - (\\sqrt{7})^2 = (x - \\sqrt{7})(x + \\sqrt{7})\\)",
          "\\(x - \\sqrt{7} = 0\\) gives \\(x = \\sqrt{7}\\), and \\(x + \\sqrt{7} = 0\\) gives \\(x = -\\sqrt{7}\\).",
          "Check: \\(p(\\sqrt{7}) = (\\sqrt{7})^2 - 7 = 7 - 7 = 0\\).",
        ],
        answer: "\\(\\sqrt{7}\\) and \\(-\\sqrt{7}\\)",
      },
      selfCheckExample: {
        prompt: "Show that \\(-5\\) is a zero of \\(p(x) = x^2 + 4x - 5\\).",
        steps: [
          "\\(p(-5) = (-5)^2 + 4(-5) - 5\\)",
          "\\(= 25 - 20 - 5 = 0\\)",
          "The value is 0, so \\(-5\\) is a zero.",
        ],
        answer: "\\(p(-5) = 0\\), so \\(-5\\) is a zero",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(t^2 - 5\\).", answer: "\\(\\sqrt{5}\\) and \\(-\\sqrt{5}\\)" },
        { prompt: "Find the zeroes of \\(16x^2 - 9\\).", answer: "\\(\\dfrac{3}{4}\\) and \\(-\\dfrac{3}{4}\\)" },
        { prompt: "Is 2 a zero of \\(x^2 - 2x + 1\\)? Give a reason.", answer: "No: the value at 2 is \\(4 - 4 + 1 = 1\\), not 0" },
      ],
      pyqExampleId: "4630a718-7062-4970-b654-05b1f63c7817",
      traps: [
        {
          title: "Writing only the positive zero",
          body: "\\(x^2 - 13\\) has two zeroes, \\(\\sqrt{13}\\) and \\(-\\sqrt{13}\\). Giving \\(\\sqrt{13}\\) alone loses half the answer.",
        },
        {
          title: "Mixing up the zero and the value",
          body: "For \\(p(x) = x - 6\\), the zero is 6 because \\(p(6) = 0\\). The answer is the \\(x\\) you put in, not the 0 that comes out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpo-axis-meeting",
      name: "Counting zeroes where the graph meets the x-axis",
      intuition:
        "Every point on the x-axis has y = 0. So wherever the curve y = p(x) touches or crosses that axis, p(x) is 0 there. Each meeting point is one zero.",
      definition:
        "- The graph of a **quadratic** \\(ax^2 + bx + c\\) is a U-shaped curve called a **parabola**. It opens **upwards** when \\(a > 0\\) and **downwards** when \\(a < 0\\).\n" +
        "- The **zeroes** of \\(p(x)\\) are the x-coordinates of the points where the graph of \\(y = p(x)\\) **meets the x-axis**.\n" +
        "- A parabola can cut the x-axis at 2 points, touch it at 1 point, or not meet it at all. So a quadratic has 2, 1 or 0 zeroes.\n" +
        "- A polynomial of **degree n** has **at most n** zeroes: at most 2 for a quadratic and at most 3 for a cubic.\n" +
        "- The point on the **y-axis** and the lowest or highest point of the curve are **not** zeroes, unless they lie on the x-axis.",
      formula: {
        label: "Zeroes from a graph",
        latex: "\\text{number of zeroes} = \\text{number of points where } y = p(x) \\text{ meets the x-axis}",
      },
      authoredExample: {
        prompt: "The graph of a cubic \\(y = p(x)\\) cuts the x-axis at \\((-5, 0)\\), \\((-1, 0)\\) and \\((3, 0)\\), and cuts the y-axis at \\((0, 15)\\). How many zeroes does \\(p(x)\\) have? Write them.",
        steps: [
          "The zeroes are the x-coordinates of the points on the x-axis.",
          "The curve meets the x-axis at \\(x = -5\\), \\(x = -1\\) and \\(x = 3\\).",
          "The point \\((0, 15)\\) is on the y-axis, not the x-axis, so it is not a zero.",
          "Three zeroes is allowed, since a cubic has at most 3.",
        ],
        answer: "3 zeroes: \\(-5\\), \\(-1\\) and \\(3\\)",
      },
      selfCheckExample: {
        prompt: "A parabola opens upwards and its lowest point is \\((2, 3)\\). How many zeroes does its polynomial have?",
        steps: [
          "The lowest point is 3 units above the x-axis.",
          "The curve opens upwards, so every other point is higher still.",
          "The curve never meets the x-axis.",
        ],
        answer: "No zeroes",
      },
      practiceSet: [
        { prompt: "The graph of a linear polynomial is a straight line cutting the x-axis at \\((7, 0)\\). How many zeroes does it have, and what is it?", answer: "One zero, 7" },
        { prompt: "A parabola opens downwards and its highest point is \\((-1, 4)\\). How many zeroes does its polynomial have?", answer: "2, since the curve comes down from above the axis and crosses it on both sides" },
        { prompt: "A curve meets the x-axis at only the point \\((0, 0)\\). Write the zero this shows.", answer: "0" },
      ],
      pyqExampleId: "d328340a-2867-429a-baa8-20ed9d9a52ae",
      traps: [
        {
          title: "Counting the y-axis crossing",
          body: "Where the curve cuts the y-axis you read \\(p(0)\\). That point is a zero only if it is the origin itself.",
        },
        {
          title: "Counting the turning point",
          body: "The bottom of a U lying below the axis is not a zero. Count only the points that sit on the x-axis.",
        },
        {
          title: "Thinking every quadratic has two zeroes",
          body: "At most 2 does not mean always 2. A parabola that just touches the axis gives one zero, and one that stays clear of it gives none.",
        },
      ],
    },
  ],
};
