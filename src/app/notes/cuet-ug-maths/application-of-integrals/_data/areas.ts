import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_AI_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Areas Under and Between Curves",
  title: "Areas Under and Between Curves",
  oneLineDefinition:
    "The area between a curve and the x-axis, what changes when the curve dips below the axis, and the area between a curve and a line.",
  whyItMatters:
    "This page has 13 questions, three or four every year, 10 of them EASY. Eight ask for an area between a curve or a line and the x-axis, three of them with a part below the axis. Five ask for an area between a curve and a line, two of them read from a figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmai-under",
      name: "Area between a curve and the x-axis",
      intuition:
        "The area under a curve that stays above the x-axis, between two vertical lines, is the definite integral of y between them. Many of these regions are also familiar shapes: a triangle cut off by a line, a quarter of a circle, half of a parabola. When the shape is familiar, the geometry gives the answer faster than the integral.",
      definition:
        "- For \\(y = f(x) \\ge 0\\) on [a, b], the area between the curve, the x-axis and the lines x = a, x = b is \\(\\displaystyle\\int_a^b y\\,dx\\).\n" +
        "- Against the y-axis instead: \\(\\displaystyle\\int_c^d x\\,dy\\).\n" +
        "- \\(y^2 = 4ax\\) is two branches, \\(y = \\pm 2\\sqrt{ax}\\). In the first quadrant take the upper one only; for a region on both sides of the axis, double it.\n" +
        "- \\(y = \\sqrt{r^2 - x^2}\\) is the upper half of a circle of radius r: from 0 to r it gives a quarter circle, \\(\\dfrac{\\pi r^2}{4}\\).\n" +
        "- The line \\(\\dfrac{x}{p} + \\dfrac{y}{q} = 1\\) meets the axes at p and q, and cuts off a triangle of area \\(\\dfrac{pq}{2}\\) with them. If the right side is k, not 1, the intercepts are kp and kq.",
      formula: {
        label: "Area under a curve",
        latex: "A = \\int_a^b y\\,dx, \\qquad y \\ge 0 \\text{ on } [a, b]",
      },
      authoredExample: {
        prompt: "Find the area under \\(y = 3x^2\\) from x = 0 to x = 2.",
        steps: [
          "\\(\\displaystyle\\int_0^2 3x^2\\,dx = [x^3]_0^2\\).",
        ],
        answer: "8 square units",
      },
      selfCheckExample: {
        prompt: "Find the area under \\(y = e^x\\) from x = 0 to x = 1.",
        steps: [
          "\\(\\displaystyle\\int_0^1 e^x\\,dx = [e^x]_0^1\\).",
        ],
        answer: "e − 1 square units",
      },
      practiceSet: [
        { prompt: "Area of the triangle cut off from the axes by \\(\\dfrac{x}{3} + \\dfrac{y}{4} = 1\\).", answer: "6 square units" },
        { prompt: "Area under \\(y = \\sqrt{9 - x^2}\\) from x = 0 to x = 3.", answer: "\\(\\dfrac{9\\pi}{4}\\) square units" },
        { prompt: "Area bounded by x + 2y = 8, the x-axis, x = 0 and x = 4.", answer: "12 square units" },
      ],
      pyqExampleId: "634e2f6b-9b9e-4ba1-83e9-148051f58c43",
      traps: [
        {
          title: "First quadrant means one branch",
          body: "A parabola y² = 4ax has a branch above and a branch below the axis. In the first quadrant only the upper branch counts; doubling there gives twice the area.",
        },
        {
          title: "Intercepts when the line is not equal to 1",
          body: "For x/p + y/q = k, divide by k first: the intercepts are kp and kq, not p and q.",
        },
        {
          title: "Use the shape when you can",
          body: "A square root of r² − x² is a circle. Its quarter has area πr²/4, and a multiple of the root scales the area by the same multiple.",
        },
        {
          title: "Horizontal bounds mean integrate in y",
          body: "When a region is closed by horizontal lines y = c and y = d and the y-axis, integrate x dy between c and d. Integrating y dx instead measures a different region.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmai-crossing",
      name: "Curves that dip below the axis",
      intuition:
        "A definite integral counts the part of a curve below the x-axis as negative. An area is never negative. So when a curve crosses the axis inside the interval, the integral nets the two parts against each other, while the area adds them. Find where the curve crosses, integrate each part on its own, and add their sizes.",
      definition:
        "- Find where y = 0 inside [a, b]. Split the integral at each crossing.\n" +
        "- Area = sum of the absolute values of the parts: \\(\\displaystyle\\Big|\\int_a^c y\\,dx\\Big| + \\Big|\\int_c^b y\\,dx\\Big|\\).\n" +
        "- For an odd function on [−a, a] the integral is 0, but the area is \\(2\\displaystyle\\int_0^a |y|\\,dx\\).\n" +
        "- sin x and cos x each have equal humps above and below the axis: over a whole period the integral is 0, while the area is 4.",
      formula: {
        label: "Area when the curve crosses at c",
        latex: "A = \\Big|\\int_a^c y\\,dx\\Big| + \\Big|\\int_c^b y\\,dx\\Big|",
      },
      authoredExample: {
        prompt: "Find the area between \\(y = \\sin x\\) and the x-axis from x = 0 to x = 2π.",
        steps: [
          "sin x crosses the axis at π.",
          "\\(\\displaystyle\\int_0^\\pi \\sin x\\,dx = 2\\) and \\(\\displaystyle\\int_\\pi^{2\\pi} \\sin x\\,dx = -2\\).",
          "Add the sizes: 2 + 2.",
        ],
        answer: "4 square units (the integral itself is 0)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y = x^3\\) and the x-axis from x = −2 to x = 2.",
        steps: [
          "x³ is odd, so the two parts are equal in size: \\(2\\displaystyle\\int_0^2 x^3\\,dx\\).",
        ],
        answer: "8 square units",
      },
      practiceSet: [
        { prompt: "Area between y = x − 1 and the x-axis from x = 0 to x = 3.", answer: "\\(\\dfrac{5}{2}\\) square units" },
        { prompt: "Area between \\(y = x^2 - 1\\) and the x-axis from x = 0 to x = 2.", answer: "2 square units" },
        { prompt: "Area between y = cos x and the x-axis from 0 to 2π.", answer: "4 square units" },
      ],
      pyqExampleId: "e2ee55fd-9eaf-48b6-b69e-2170cf4aa838",
      traps: [
        {
          title: "The integral is not the area",
          body: "Integrating straight across a crossing subtracts the part below the axis. Options are built from that netted value, so split at the crossing first.",
        },
        {
          title: "Zero integral, real area",
          body: "An odd function from −a to a integrates to 0, yet it encloses area on both sides. Double the area of one side.",
        },
        {
          title: "Find the crossing inside the interval",
          body: "Solve y = 0 and keep only the roots between the two limits. A root outside the interval does not split anything.",
        },
        {
          title: "Every hump counts",
          body: "Over a full period sin x and cos x have a hump above the axis and one below. Each hump has area 2, so the area over a period is 4, never 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmai-between",
      name: "Area between a curve and a line",
      intuition:
        "The area between two graphs is the area under the upper one minus the area under the lower one. So find where they meet, which gives the limits, decide which graph is on top in between, and integrate the difference. A sketch takes seconds and settles which is on top.",
      definition:
        "- Limits: solve the two equations together. The x values where they meet are a and b.\n" +
        "- Area \\(= \\displaystyle\\int_a^b (y_{\\text{upper}} - y_{\\text{lower}})\\,dx\\).\n" +
        "- If the graphs swap places inside [a, b], split at the swap and integrate upper minus lower on each part.\n" +
        "- A region symmetric about the y-axis, such as a parabola \\(y = kx^2\\) cut by a horizontal line, is twice the area on one side.\n" +
        "- |x| + |y| = c is a square with corners on the axes at ±c; in each quadrant it is a straight line.",
      formula: {
        label: "Area between two curves",
        latex: "A = \\int_a^b \\big(y_{\\text{upper}} - y_{\\text{lower}}\\big)\\,dx",
      },
      authoredExample: {
        prompt: "Find the area enclosed by \\(y = x^2\\) and y = x.",
        steps: [
          "They meet where \\(x^2 = x\\): x = 0 and x = 1.",
          "Between them the line is on top (at x = 0.5: 0.5 against 0.25).",
          "\\(\\displaystyle\\int_0^1 (x - x^2)\\,dx = \\frac{1}{2} - \\frac{1}{3}\\).",
        ],
        answer: "\\(\\dfrac{1}{6}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area enclosed by \\(y = x^2\\) and y = 2x.",
        steps: [
          "They meet at x = 0 and x = 2; the line is on top.",
          "\\(\\displaystyle\\int_0^2 (2x - x^2)\\,dx\\).",
        ],
        answer: "\\(\\dfrac{4}{3}\\) square units",
      },
      practiceSet: [
        { prompt: "Area enclosed by \\(y^2 = 4x\\) and the line x = 4.", answer: "\\(\\dfrac{64}{3}\\) square units" },
        { prompt: "Area inside |x| + |y| = 2.", answer: "8 square units" },
        { prompt: "Area enclosed by \\(y = x^3\\) and y = x in the first quadrant.", answer: "\\(\\dfrac{1}{4}\\) square units" },
      ],
      pyqExampleId: "e9121a5b-e934-45eb-b9ad-c28f36424c4b",
      traps: [
        {
          title: "Upper minus lower",
          body: "Subtracting the wrong way round gives a negative answer, and its size is right only if the graphs never swap. Check which is on top at one point in between.",
        },
        {
          title: "The limits come from meeting points",
          body: "When no vertical lines are given, the region ends where the two graphs meet. Solve them together; do not use 0 to 1 out of habit.",
        },
        {
          title: "Both sides of a symmetric region",
          body: "A parabola opening upward, cut by a horizontal line, encloses area on both sides of the y-axis. Integrating from 0 to the right-hand meeting point gives only half.",
        },
        {
          title: "Read the quadrant conditions",
          body: "|x| + |y| = c is a square of four triangles. Conditions such as x ≥ 0, y ≥ 0 keep one of them; leaving them out counts all four.",
        },
      ],
    },
  ],
};
