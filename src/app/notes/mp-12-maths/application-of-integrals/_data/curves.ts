import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_AI_CURVES_NOTE: SubtopicNote = {
  subtopicName: "Area Under Simple Curves",
  title: "Area Under Simple Curves",
  oneLineDefinition:
    "Add up thin strips: the area between a curve and an axis is a definite integral, and a circle or an ellipse is four times its first-quadrant quarter.",
  whyItMatters:
    "5 questions, every one a 3-mark written answer (Q16, Q17 or their OR): in 2023 the region of the parabola y² = 4x cut off by a vertical line; in 2025 the circle x² + y² = 16 and the ellipse with semi-axes 2 and 3; in 2026 the general circle x² + y² = a² and the general ellipse x²/a² + y²/b² = 1. Four of the five are a circle or an ellipse, so learn the quarter method until you can write it without stopping.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmai-strips",
      name: "Area by strips, and doubling by symmetry",
      intuition:
        "Cut the region into very thin vertical strips. One strip is a thin rectangle of height y and width dx, so its area is y dx, and the integral adds all of them. If the curve is easier to write as x in terms of y, use horizontal strips of length x and width dy instead.",
      definition:
        "- Area between \\(y = f(x)\\), the x-axis and the lines \\(x = a\\), \\(x = b\\): \\(A = \\displaystyle\\int_a^b y\\,dx\\).\n" +
        "- Area between \\(x = g(y)\\), the y-axis and the lines \\(y = c\\), \\(y = d\\): \\(A = \\displaystyle\\int_c^d x\\,dy\\).\n" +
        "- If the curve lies below the x-axis the integral comes out negative: take its absolute value.\n" +
        "- If the curve crosses the axis inside the interval, split at the crossing and add the sizes of the pieces.\n" +
        "- A curve like \\(y^2 = kx\\) has two branches, \\(y = \\pm\\sqrt{kx}\\), and is symmetric about the x-axis: find the area above the axis and double it.\n" +
        "- In a 3-mark answer, show a sketch, the symmetry you use, the integral with its limits, the working and the answer in square units.",
      formula: {
        label: "Area by vertical or horizontal strips",
        latex: "A = \\int_a^b y\\,dx \\qquad \\text{or} \\qquad A = \\int_c^d x\\,dy",
      },
      authoredExample: {
        prompt:
          "Find the area of the region bounded by the curve \\(x = y^2 + 1\\), the y-axis and the lines \\(y = 0\\) and \\(y = 2\\).",
        steps: [
          "The curve gives x in terms of y, and \\(x = y^2 + 1 > 0\\), so the region lies to the right of the y-axis. Take horizontal strips.",
          "\\(A = \\displaystyle\\int_0^2 x\\,dy = \\int_0^2 (y^2 + 1)\\,dy\\).",
          "\\(= \\left[\\dfrac{y^3}{3} + y\\right]_0^2 = \\dfrac{8}{3} + 2\\).",
          "\\(= \\dfrac{14}{3}\\).",
        ],
        answer: "\\(\\dfrac{14}{3}\\) square units",
      },
      selfCheckExample: {
        prompt:
          "Find the area between the curve \\(y = x^2 + 6\\), the x-axis and the lines \\(x = 0\\) and \\(x = 1\\).",
        steps: ["\\(\\displaystyle\\int_0^1 (x^2 + 6)\\,dx = \\dfrac{1}{3} + 6\\)."],
        answer: "\\(\\dfrac{19}{3}\\) square units",
      },
      practiceSet: [
        {
          prompt:
            "Find the area between the line \\(y = 5x - 5\\), the x-axis and the lines \\(x = 0\\) and \\(x = 2\\).",
          answer:
            "The line crosses the x-axis at \\(x = 1\\). Each piece has size \\(\\dfrac{5}{2}\\), so the area is 5 square units.",
        },
        {
          prompt:
            "Find the area between the curve \\(y = x^5\\), the x-axis and the lines \\(x = -1\\) and \\(x = 1\\).",
          answer:
            "The integral from \\(-1\\) to 1 is 0, but each piece has size \\(\\dfrac{1}{6}\\), so the area is \\(\\dfrac{1}{3}\\) square unit.",
        },
      ],
      pyqExampleId: "1f9b464a-7a5f-4fa2-99cb-edb7cc93f40a",
      traps: [
        {
          title: "Only half of a parabola's region",
          body: "For \\(y^2 = kx\\), \\(y = \\sqrt{kx}\\) is only the upper branch. Integrating it gives the part above the x-axis; the region bounded by the curve and a vertical line is twice that.",
        },
        {
          title: "A crossing hidden inside the limits",
          body: "A curve that is negative on part of the interval makes the integral smaller than the area, or even 0. Find where \\(y = 0\\) first, split there and add the sizes.",
        },
        {
          title: "Horizontal strips with x limits",
          body: "With \\(\\displaystyle\\int x\\,dy\\) the limits are values of y. Putting x values in gives a wrong answer that looks believable.",
        },
        {
          title: "No sketch, no units",
          body: "A 3-mark answer expects a rough figure of the region and the answer in square units. Both take seconds and both carry marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmai-circle",
      name: "Area of a circle by integration",
      intuition:
        "The circle with centre at the origin is symmetric about both axes, so the four quarters are equal. In the first quadrant the curve is \\(y = \\sqrt{a^2 - x^2}\\) with y positive, and x runs from 0 to a. Find that one quarter and multiply by 4.",
      definition:
        "- From \\(x^2 + y^2 = a^2\\), \\(y = \\pm\\sqrt{a^2 - x^2}\\). In the first quadrant take \\(y = \\sqrt{a^2 - x^2}\\).\n" +
        "- Whole area \\(= 4\\displaystyle\\int_0^a \\sqrt{a^2 - x^2}\\,dx\\), taking vertical strips.\n" +
        "- Use the standard integral \\(\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- At \\(x = a\\) the first term is 0 and \\(\\sin^{-1} 1 = \\dfrac{\\pi}{2}\\); at \\(x = 0\\) both terms are 0. So one quarter is \\(\\dfrac{\\pi a^2}{4}\\) and the circle is \\(\\pi a^2\\).\n" +
        "- Horizontal strips give the same result: \\(4\\displaystyle\\int_0^a \\sqrt{a^2 - y^2}\\,dy\\).",
      formula: {
        label: "Circle of radius a",
        latex: "\\text{Area} = 4\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi a^2",
        symbols: [
          { symbol: "\\(a\\)", meaning: "radius of the circle, centre at the origin" },
        ],
      },
      authoredExample: {
        prompt:
          "Using integration, find the area of the part of the circle \\(x^2 + y^2 = 25\\) that lies above the x-axis.",
        steps: [
          "Above the x-axis, \\(y = \\sqrt{25 - x^2}\\), and the region is symmetric about the y-axis.",
          "Area \\(= 2\\displaystyle\\int_0^5 \\sqrt{25 - x^2}\\,dx\\).",
          "\\(= 2\\left[\\dfrac{x}{2}\\sqrt{25 - x^2} + \\dfrac{25}{2}\\sin^{-1}\\dfrac{x}{5}\\right]_0^5\\).",
          "\\(= 2\\left[0 + \\dfrac{25}{2} \\cdot \\dfrac{\\pi}{2} - 0\\right] = \\dfrac{25\\pi}{2}\\).",
        ],
        answer: "\\(\\dfrac{25\\pi}{2}\\) square units",
      },
      selfCheckExample: {
        prompt:
          "Find the area of the region in the first quadrant bounded by the circle \\(x^2 + y^2 = 36\\) and the two axes.",
        steps: ["\\(\\displaystyle\\int_0^6 \\sqrt{36 - x^2}\\,dx = \\dfrac{36}{2} \\cdot \\dfrac{\\pi}{2}\\)."],
        answer: "\\(9\\pi\\) square units",
      },
      practiceSet: [
        {
          prompt: "Evaluate \\(\\displaystyle\\int_0^3 \\sqrt{9 - x^2}\\,dx\\) and say which area it gives.",
          answer:
            "\\(\\dfrac{9\\pi}{4}\\): the quarter of the circle \\(x^2 + y^2 = 9\\) in the first quadrant.",
        },
        {
          prompt:
            "Find the area in the first quadrant bounded by the circle \\(x^2 + y^2 = 4\\), the x-axis and the lines \\(x = 0\\) and \\(x = 1\\).",
          answer:
            "\\(\\left[\\dfrac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\dfrac{x}{2}\\right]_0^1 = \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\pi}{3}\\) square units.",
        },
      ],
      pyqExampleId: "6d5591bb-8d85-46cb-869f-172f847d37ce",
      traps: [
        {
          title: "Multiplying by 2 instead of 4",
          body: "The integral from 0 to a covers one quarter only. A full circle needs 4 times it; a semicircle needs 2 times it.",
        },
        {
          title: "The value of the inverse sine at 1",
          body: "\\(\\sin^{-1} 1 = \\dfrac{\\pi}{2}\\), not 1 and not \\(\\pi\\). Get this wrong and the final answer is wrong even with every other step right.",
        },
        {
          title: "Dropping the a² over 2",
          body: "The standard integral has \\(\\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}\\). Writing \\(\\dfrac{1}{2}\\sin^{-1}\\dfrac{x}{a}\\) or \\(a\\sin^{-1}\\dfrac{x}{a}\\) loses the step marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmai-ellipse",
      name: "Area of an ellipse by integration",
      intuition:
        "An ellipse is a circle stretched in one direction, and it is still symmetric about both axes. The first-quadrant curve is the circle's curve multiplied by b/a, so the area is the circle's area multiplied by b/a: πa² becomes πab.",
      definition:
        "- From \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\), \\(y = \\pm\\dfrac{b}{a}\\sqrt{a^2 - x^2}\\). In the first quadrant take the positive sign.\n" +
        "- Whole area \\(= 4\\displaystyle\\int_0^a \\dfrac{b}{a}\\sqrt{a^2 - x^2}\\,dx = \\dfrac{4b}{a} \\cdot \\dfrac{\\pi a^2}{4} = \\pi ab\\).\n" +
        "- **a** is the number under \\(x^2\\) (its square root) and sets the x limits 0 to a; **b** is the one under \\(y^2\\). This holds whichever of the two is bigger.\n" +
        "- If the equation is not in standard form, such as \\(4x^2 + 9y^2 = 36\\), divide both sides by the constant first.\n" +
        "- A circle is the special case \\(b = a\\).",
      formula: {
        label: "Ellipse with semi-axes a and b",
        latex: "\\text{Area} = 4\\int_0^a \\frac{b}{a}\\sqrt{a^2 - x^2}\\,dx = \\pi ab",
        symbols: [
          { symbol: "\\(a\\)", meaning: "half the length of the ellipse along the x-axis" },
          { symbol: "\\(b\\)", meaning: "half the length of the ellipse along the y-axis" },
        ],
      },
      authoredExample: {
        prompt:
          "Using integration, find the area of the part of the ellipse \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1\\) that lies above the x-axis.",
        steps: [
          "Here a = 5 and b = 4. Above the x-axis, \\(y = \\dfrac{4}{5}\\sqrt{25 - x^2}\\), symmetric about the y-axis.",
          "Area \\(= 2\\displaystyle\\int_0^5 \\dfrac{4}{5}\\sqrt{25 - x^2}\\,dx = \\dfrac{8}{5}\\left[\\dfrac{x}{2}\\sqrt{25 - x^2} + \\dfrac{25}{2}\\sin^{-1}\\dfrac{x}{5}\\right]_0^5\\).",
          "\\(= \\dfrac{8}{5} \\cdot \\dfrac{25}{2} \\cdot \\dfrac{\\pi}{2} = 10\\pi\\).",
        ],
        answer: "\\(10\\pi\\) square units",
      },
      selfCheckExample: {
        prompt:
          "Find the area of the part of the ellipse \\(\\dfrac{x^2}{4} + \\dfrac{y^2}{49} = 1\\) that lies in the first quadrant.",
        steps: ["a = 2, b = 7: one quarter of \\(\\pi ab\\) is \\(\\dfrac{14\\pi}{4}\\)."],
        answer: "\\(\\dfrac{7\\pi}{2}\\) square units",
      },
      practiceSet: [
        {
          prompt:
            "Find the area of the part of the ellipse \\(\\dfrac{x^2}{9} + \\dfrac{y^2}{25} = 1\\) that lies to the right of the y-axis.",
          answer: "Half of \\(\\pi \\cdot 3 \\cdot 5\\): \\(\\dfrac{15\\pi}{2}\\) square units.",
        },
        {
          prompt: "Find the area of the part of the ellipse \\(4x^2 + 9y^2 = 36\\) that lies in the first quadrant.",
          answer:
            "Dividing by 36 gives \\(\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1\\), so a = 3, b = 2 and the quarter is \\(\\dfrac{3\\pi}{2}\\) square units.",
        },
      ],
      pyqExampleId: "e9d58ef0-bbb3-4aaa-9344-46cc3f44ddb9",
      traps: [
        {
          title: "Leaving out b/a",
          body: "For an ellipse, \\(y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}\\), not \\(\\sqrt{b^2 - x^2}\\). Without the factor b/a the answer comes out as a circle's area.",
        },
        {
          title: "x limits taken from the wrong axis",
          body: "In \\(\\dfrac{x^2}{16} + \\dfrac{y^2}{25} = 1\\), x runs from 0 to 4, the root of the number under \\(x^2\\), even though 5 is bigger.",
        },
        {
          title: "Writing the circle's formula",
          body: "The answer is \\(\\pi ab\\), not \\(\\pi a^2\\) and not \\(\\pi(a + b)\\). Check: when b = a it must give \\(\\pi a^2\\).",
        },
      ],
    },
  ],
};
