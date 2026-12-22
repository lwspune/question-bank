import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AI_UNDER_NOTE: SubtopicNote = {
  subtopicName: "Area Under Simple Curves",
  title: "Area Under Simple Curves",
  oneLineDefinition:
    "Slice a region into thin strips and a definite integral adds them up; for a circle centred at the origin, work out one quadrant and multiply by four.",
  whyItMatters:
    "8 questions, from the 2023, 2025 and 2026 papers. 2023 asked the region under y² = 9x between two vertical lines (Q3) and the parabola cut off by its latus rectum (Q12). 2025 asked y = cos x as an MCQ, then a quarter circle in Q3 and the whole circle x² + y² = 16 in Q12. 2026 asked y² = 4x against the y-axis as an MCQ, the circle x² + y² = a² in Q3 and a quarter circle in Q12. Seven of the eight are a circle or a parabola, so these two shapes are the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmai-vertical",
      name: "Vertical strips: a curve and the x-axis",
      intuition:
        "Picture the region sliced into very thin vertical strips. Each strip is almost a rectangle: height y, width dx, area y dx. The definite integral from the left line to the right line adds every strip, so it gives the whole area.",
      definition:
        "- Curve \\(y = f(x)\\) above the x-axis, closed by the lines \\(x = a\\) and \\(x = b\\): \\(A = \\displaystyle\\int_a^b y\\,dx = \\int_a^b f(x)\\,dx\\).\n" +
        "- The elementary strip has area \\(dA = y\\,dx\\); the integral adds these strips from \\(x = a\\) to \\(x = b\\).\n" +
        "- A curve such as \\(y^2 = kx\\) has two branches. In the first quadrant use only \\(y = \\sqrt{kx}\\).\n" +
        "- Below the x-axis the integral turns negative. Locate the roots of \\(y = 0\\), break the interval at them, and add the absolute values of the parts.\n" +
        "- Write the answer in square units. In a 2-mark answer show the integral with its limits, the antiderivative, the values put in and the answer.",
      formula: {
        label: "Area by vertical strips",
        latex: "A = \\int_a^b y\\,dx",
        symbols: [
          { symbol: "\\(y\\)", meaning: "height of a strip, the curve's value at x" },
          { symbol: "\\(a, b\\)", meaning: "the vertical lines that close the region" },
        ],
      },
      authoredExample: {
        prompt:
          "In the first quadrant, find the area enclosed by \\(y^2 = 36x\\), the x-axis and the vertical lines \\(x = 1\\) and \\(x = 25\\).",
        steps: [
          "In the first quadrant \\(y = 6\\sqrt{x}\\).",
          "\\(A = \\displaystyle\\int_1^{25} 6\\sqrt{x}\\,dx = 6 \\cdot \\dfrac{2}{3}\\left[x^{3/2}\\right]_1^{25}\\).",
          "\\(= 4(125 - 1)\\).",
          "\\(= 496\\).",
        ],
        answer: "496 square units",
      },
      selfCheckExample: {
        prompt:
          "Evaluate the area under \\(y = e^x\\), down to the x-axis, from \\(x = 0\\) to \\(x = \\ln 3\\).",
        steps: ["\\(\\displaystyle\\int_0^{\\ln 3} e^x\\,dx = e^{\\ln 3} - e^0 = 3 - 1\\)."],
        answer: "2 square units",
      },
      practiceSet: [
        {
          prompt: "What is the area under \\(y = 3x^2\\), above the x-axis, from \\(x = 1\\) to \\(x = 2\\)?",
          answer: "\\(\\displaystyle\\int_1^2 3x^2\\,dx = \\left[x^3\\right]_1^2 = 8 - 1 = 7\\) square units.",
        },
        {
          prompt: "Find the area between the curve \\(y = \\sin x\\) and the x-axis from \\(x = 0\\) to \\(x = \\dfrac{3\\pi}{2}\\).",
          answer:
            "The curve crosses the axis at \\(x = \\pi\\). From 0 to \\(\\pi\\) the piece has size 2; from \\(\\pi\\) to \\(\\dfrac{3\\pi}{2}\\) the integral is \\(-1\\), size 1. Area \\(= 2 + 1 = 3\\) square units.",
        },
      ],
      pyqExampleId: "9ff24f90-6ed4-4d74-a085-b61baf316d40",
      traps: [
        {
          title: "Both branches of the parabola",
          body: "\\(y^2 = kx\\) gives \\(y = \\pm\\sqrt{kx}\\). A question that says first quadrant wants only \\(y = \\sqrt{kx}\\); taking both doubles the answer.",
        },
        {
          title: "A sign change hidden in the limits",
          body: "If the curve dips below the x-axis inside the interval, one integral cancels the two parts and can even give 0. An area is never 0 or negative: split at the crossing.",
        },
        {
          title: "Forgetting the 3/2 power",
          body: "\\(\\displaystyle\\int \\sqrt{x}\\,dx = \\dfrac{2}{3}x^{3/2}\\), not \\(\\dfrac{1}{2}x^{1/2}\\). Then \\(25^{3/2} = 125\\): find the square root first, then cube it.",
        },
        {
          title: "Answer without units",
          body: "Close every area answer with square units. A 1-mark very short answer in Q3 is marked on the final value, so check it twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmai-horizontal",
      name: "Horizontal strips and the latus rectum",
      intuition:
        "When the region is closed by the y-axis and horizontal lines, slice it the other way. A horizontal strip has length x and thickness dy, so its area is x dy, and the limits are now values of y. A parabola y² = 4ax is a mirror image about the x-axis, so a region it shares with a vertical line is twice the part above the axis.",
      definition:
        "- Curve \\(x = g(y)\\) to the right of the y-axis, closed by the lines \\(y = c\\) and \\(y = d\\): \\(A = \\displaystyle\\int_c^d x\\,dy\\).\n" +
        "- Rewrite the curve as x in terms of y first: \\(y^2 = 4ax\\) gives \\(x = \\dfrac{y^2}{4a}\\).\n" +
        "- The limits are y values. The y-axis is \\(x = 0\\), so it is the left side of each strip.\n" +
        "- The latus rectum of \\(y^2 = 4ax\\) is the line \\(x = a\\) through the focus \\((a, 0)\\).\n" +
        "- Region of \\(y^2 = 4ax\\) cut off by a vertical line \\(x = k\\): \\(A = 2\\displaystyle\\int_0^k 2\\sqrt{a}\\sqrt{x}\\,dx\\), by symmetry about the x-axis. With \\(k = a\\) this is \\(\\dfrac{8a^2}{3}\\).",
      formula: {
        label: "Area by horizontal strips",
        latex: "A = \\int_c^d x\\,dy",
        symbols: [
          { symbol: "\\(x\\)", meaning: "length of a horizontal strip, the curve written as x in terms of y" },
          { symbol: "\\(c, d\\)", meaning: "the horizontal lines that close the region (y values)" },
        ],
      },
      authoredExample: {
        prompt:
          "In the first quadrant, find the area enclosed by \\(x^2 = 25y\\), the y-axis and the horizontal lines \\(y = 1\\) and \\(y = 16\\).",
        steps: [
          "In the first quadrant \\(x = 5\\sqrt{y}\\). Take horizontal strips.",
          "\\(A = \\displaystyle\\int_1^{16} 5\\sqrt{y}\\,dy = 5 \\cdot \\dfrac{2}{3}\\left[y^{3/2}\\right]_1^{16}\\).",
          "\\(= \\dfrac{10}{3}(64 - 1)\\).",
          "\\(= 210\\).",
        ],
        answer: "210 square units",
      },
      selfCheckExample: {
        prompt: "What area does the latus rectum cut off from the parabola \\(y^2 = 20x\\)?",
        steps: ["Here \\(4a = 20\\), so \\(a = 5\\) and the latus rectum is \\(x = 5\\). Area \\(= \\dfrac{8a^2}{3} = \\dfrac{8 \\cdot 25}{3}\\)."],
        answer: "\\(\\dfrac{200}{3}\\) square units",
      },
      practiceSet: [
        {
          prompt: "Work out the area enclosed by \\(y^2 = 6x\\) and the line \\(x = 6\\).",
          answer:
            "\\(2\\displaystyle\\int_0^6 \\sqrt{6x}\\,dx = 2\\sqrt{6} \\cdot \\dfrac{2}{3} \\cdot 6^{3/2} = \\dfrac{4}{3} \\cdot 36 = 48\\) square units.",
        },
        {
          prompt: "In the first quadrant, how much area lies between the curve \\(x = 25 - y^2\\) and the y-axis?",
          answer:
            "The curve meets the y-axis at \\(y = 5\\). \\(\\displaystyle\\int_0^5 (25 - y^2)\\,dy = 125 - \\dfrac{125}{3} = \\dfrac{250}{3}\\) square units.",
        },
      ],
      pyqExampleId: "017353f3-eaca-4680-9fb2-86a02e058169",
      traps: [
        {
          title: "x limits in a dy integral",
          body: "With \\(\\displaystyle\\int x\\,dy\\) both limits are values of y. Putting in the x value where a line meets the curve gives a wrong answer that still looks reasonable.",
        },
        {
          title: "The wrong side of the curve",
          body: "Against the y-axis the region is to the LEFT of the parabola, so integrate x dy. Integrating y dx up to the same point gives the region on the other side of the curve.",
        },
        {
          title: "Latus rectum at x = 4a",
          body: "For \\(y^2 = 4ax\\) the latus rectum is \\(x = a\\), through the focus. Reading 4a off the equation as the line puts the limit in the wrong place.",
        },
        {
          title: "Half the parabola's region",
          body: "The region closed by a vertical line lies above and below the x-axis. The integral of \\(\\sqrt{4ax}\\) gives only the upper half: multiply by 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmai-circle",
      name: "Area of a circle by the quarter method",
      intuition:
        "Both axes cut an origin-centred circle into four identical pieces. In the first quadrant only the top branch \\(y = \\sqrt{a^2 - x^2}\\) matters, over x from 0 to a. Integrate that single piece with the standard result, then scale: times 4 for the whole circle, times 2 for half of it, times 1 for a quadrant.",
      definition:
        "- Solving \\(x^2 + y^2 = a^2\\) for y, the first-quadrant curve is \\(y = \\sqrt{a^2 - x^2}\\), and the radius a is the square root of the constant.\n" +
        "- Circle \\(= 4\\displaystyle\\int_0^a \\sqrt{a^2 - x^2}\\,dx\\), taking vertical strips.\n" +
        "- Standard integral: \\(\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- At \\(x = a\\): first term 0, and \\(\\sin^{-1} 1 = \\dfrac{\\pi}{2}\\). At \\(x = 0\\): both terms 0. One quarter is \\(\\dfrac{\\pi a^2}{4}\\), the circle \\(\\pi a^2\\).\n" +
        "- The same method gives the ellipse \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\): \\(y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}\\) and area \\(\\pi ab\\) (NCERT Example 2).",
      formula: {
        label: "Circle of radius a, centre at the origin",
        latex: "\\text{Area} = 4\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi a^2",
        symbols: [{ symbol: "\\(a\\)", meaning: "radius, the square root of the constant in the equation" }],
      },
      authoredExample: {
        prompt: "By integration, find the area of the upper half of the circle \\(x^2 + y^2 = 81\\).",
        steps: [
          "The upper half uses \\(y = \\sqrt{81 - x^2}\\); the y-axis splits it into two equal quadrants, so take twice the first one.",
          "Area \\(= 2\\displaystyle\\int_0^9 \\sqrt{81 - x^2}\\,dx = 2\\left[\\dfrac{x}{2}\\sqrt{81 - x^2} + \\dfrac{81}{2}\\sin^{-1}\\dfrac{x}{9}\\right]_0^9\\).",
          "\\(= 2\\left[\\left(0 + \\dfrac{81}{2} \\cdot \\dfrac{\\pi}{2}\\right) - 0\\right]\\).",
          "\\(= \\dfrac{81\\pi}{2}\\).",
        ],
        answer: "\\(\\dfrac{81\\pi}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "How much of the area of the circle \\(x^2 + y^2 = 49\\) lies in the first quadrant?",
        steps: ["\\(\\displaystyle\\int_0^7 \\sqrt{49 - x^2}\\,dx = \\dfrac{49}{2} \\cdot \\dfrac{\\pi}{2}\\)."],
        answer: "\\(\\dfrac{49\\pi}{4}\\) square units",
      },
      practiceSet: [
        {
          prompt:
            "For the circle \\(x^2 + y^2 = 9\\), find the first-quadrant area between the y-axis and the line \\(x = \\dfrac{3}{2}\\), down to the x-axis.",
          answer:
            "\\(\\left[\\dfrac{x}{2}\\sqrt{9 - x^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3}\\right]_0^{3/2} = \\dfrac{9\\sqrt{3}}{8} + \\dfrac{3\\pi}{4}\\) square units.",
        },
        {
          prompt: "Using the quarter method, find the area of the ellipse \\(\\dfrac{x^2}{36} + \\dfrac{y^2}{4} = 1\\).",
          answer: "Here a = 6 and b = 2, so the area is \\(\\pi ab = 12\\pi\\) square units.",
        },
      ],
      pyqExampleId: "a1ee4d0b-e891-4118-86e7-f26e7e641c5c",
      traps: [
        {
          title: "Times 2 instead of times 4",
          body: "\\(\\displaystyle\\int_0^a\\) gives a single quadrant. Multiply by 4 for the whole disc, by 2 for half of it, and leave it alone when only the first quadrant is asked.",
        },
        {
          title: "Inverse sine of 1",
          body: "\\(\\sin^{-1} 1 = \\dfrac{\\pi}{2}\\), not 1 and not \\(\\pi\\). One slip here spoils an answer whose other steps are right.",
        },
        {
          title: "Radius read as the constant",
          body: "In \\(x^2 + y^2 = 50\\) the radius is \\(\\sqrt{50} = 5\\sqrt{2}\\), not 50 and not 25. The upper limit and the \\(\\dfrac{a^2}{2}\\) term both depend on it.",
        },
        {
          title: "Dropping the a² over 2",
          body: "The second term of the standard integral is \\(\\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}\\). Writing only \\(\\sin^{-1}\\dfrac{x}{a}\\) gives an answer too small by that factor.",
        },
      ],
    },
  ],
};
