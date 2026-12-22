import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AD_MAXIMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "A local maximum or minimum is a hilltop or a valley of the graph; the derivative finds where one can be, and the second derivative tells which one it is.",
  whyItMatters:
    "3 questions, one each in 2020, 2025 and 2026, and all three are written answers. The 2026 paper asked for the local maximum and minimum values of 3x⁴ + 4x³ − 12x² + 12. The 2025 paper asked for two positive numbers with sum 15 whose squares add up to the least value, and the 2020 paper asked to show that the cone of greatest volume with a given slant height has semi-vertical angle tan⁻¹√2. All three are NCERT examples or exercises.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmad-localtest",
      name: "Local maximum and minimum values by the derivative tests",
      intuition:
        "At the top of a hill and the bottom of a valley the tangent is flat, so f′(x) = 0 there. The second derivative tells which way the curve bends: bending down means a hilltop, bending up means a valley.",
      definition:
        "- **Critical point:** any c in the domain at which \\(f'(c) = 0\\), or at which f has no derivative. A local maximum or minimum can sit only at such a point.\n" +
        "- **First derivative test:** as x increases through c, f′ changing from + to − gives a local maximum, from − to + a local minimum, and no change gives neither (a point of inflection).\n" +
        "- **Second derivative test:** if \\(f'(c) = 0\\) and \\(f''(c) < 0\\), c is a point of local maximum; if \\(f''(c) > 0\\), a point of local minimum; if \\(f''(c) = 0\\), the test fails and the first derivative test is used.\n" +
        "- **Board answer:** factorise \\(f'(x)\\), list the critical points, find \\(f''(x)\\), state the sign of \\(f''\\) at each point, and then work out each VALUE \\(f(c)\\).",
      formula: {
        label: "Second derivative test",
        latex: "\\text{If } f'(c) = 0:\\ \\ f''(c) < 0 \\Rightarrow \\text{maximum at } c,\\ \\ f''(c) > 0 \\Rightarrow \\text{minimum at } c",
      },
      authoredExample: {
        prompt: "Find the local maximum and local minimum values of \\(f(x) = x^3 - 27x + 10\\).",
        steps: [
          "\\(f'(x) = 3x^2 - 27 = 3(x - 3)(x + 3)\\), which is 0 at \\(x = 3\\) and \\(x = -3\\).",
          "\\(f''(x) = 6x\\).",
          "\\(f''(3) = 18 > 0\\): local minimum at \\(x = 3\\), value \\(f(3) = 27 - 81 + 10 = -44\\).",
          "\\(f''(-3) = -18 < 0\\): local maximum at \\(x = -3\\), value \\(f(-3) = -27 + 81 + 10 = 64\\).",
        ],
        answer: "Local maximum value 64 (at \\(x = -3\\)); local minimum value \\(-44\\) (at \\(x = 3\\))",
      },
      selfCheckExample: {
        prompt: "Find the local minimum value of \\(f(x) = x^2 - 10x + 30\\).",
        steps: [
          "\\(f'(x) = 2x - 10 = 0\\) at \\(x = 5\\), and \\(f''(x) = 2 > 0\\).",
          "\\(f(5) = 25 - 50 + 30 = 5\\).",
        ],
        answer: "5, at \\(x = 5\\)",
      },
      practiceSet: [
        { prompt: "Find the local maximum value of \\(f(x) = -x^2 + 6x + 1\\).", answer: "10, at \\(x = 3\\) (\\(f''(x) = -2 < 0\\))" },
        {
          prompt: "Find the points of local maximum and local minimum of \\(f(x) = 2x^3 - 54x\\).",
          answer: "\\(f'(x) = 6(x - 3)(x + 3)\\): local maximum at \\(x = -3\\) (value 108), local minimum at \\(x = 3\\) (value \\(-108\\))",
        },
      ],
      pyqExampleId: "e3362623-22f8-4d58-b7b3-ccc9ca196792",
      traps: [
        {
          title: "The point in place of the value",
          body: "\"Local minimum at \\(x = 2\\)\" is half the answer when the question asks for local minimum VALUES. Work out \\(f(2)\\) and write it.",
        },
        {
          title: "Losing the root x = 0",
          body: "If \\(f'(x) = 5x^3 - 45x\\), take out 5x first: \\(5x(x - 3)(x + 3)\\). Dividing both sides by x throws away the critical point \\(x = 0\\).",
        },
        {
          title: "A local minimum can be above a local maximum",
          body: "For \\(x + \\dfrac{1}{x}\\) the local maximum value is \\(-2\\) (at \\(x = -1\\)) and the local minimum value is 2 (at \\(x = 1\\)). Local values compare only with nearby points, so do not \"correct\" such an answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-applied",
      name: "Word problems on maximum and minimum",
      intuition:
        "A word problem hides a function. Name one quantity x, use the given condition to write the thing to be made greatest or least in x alone, and then it is an ordinary maximum or minimum question.",
      definition:
        "- **Step 1:** choose the variable and write the condition (a fixed sum, a fixed slant height, a fixed perimeter).\n" +
        "- **Step 2:** write the quantity to be maximised or minimised as a function of ONE variable, using the condition.\n" +
        "- **Step 3:** differentiate, set the derivative to 0, and solve.\n" +
        "- **Step 4:** prove it is a maximum or minimum, by the sign of the second derivative or by the change of sign of the first.\n" +
        "- **Step 5:** answer what was asked: the numbers, the dimensions or the angle, not only the greatest value.\n" +
        "- **Cone with slant height l and semi-vertical angle θ** (the angle between the slant side and the axis): \\(r = l\\sin\\theta\\), \\(h = l\\cos\\theta\\), \\(V = \\dfrac{1}{3}\\pi r^2 h\\).",
      formula: {
        label: "Volume of a cone in terms of its semi-vertical angle",
        latex: "V = \\frac{1}{3}\\pi l^3 \\sin^2\\theta\\cos\\theta",
        symbols: [
          { symbol: "\\(l\\)", meaning: "the slant height, held fixed" },
          { symbol: "\\(\\theta\\)", meaning: "the semi-vertical angle, between the slant side and the axis" },
        ],
      },
      authoredExample: {
        prompt: "Two positive numbers x and y add up to 12. Which values of x and y make \\(x^2 y\\) as large as possible?",
        steps: [
          "\\(y = 12 - x\\), so \\(P = x^2(12 - x) = 12x^2 - x^3\\), with \\(0 < x < 12\\).",
          "\\(\\dfrac{dP}{dx} = 24x - 3x^2 = 3x(8 - x)\\), which is 0 at \\(x = 8\\) in this range.",
          "\\(\\dfrac{d^2P}{dx^2} = 24 - 6x = -24 < 0\\) at \\(x = 8\\), so P is greatest there.",
          "Then \\(y = 12 - 8 = 4\\).",
        ],
        answer: "\\(x = 8\\), \\(y = 4\\) (greatest value of \\(x^2y\\) is 256)",
      },
      selfCheckExample: {
        prompt: "A rectangle has a perimeter of 36 cm. Find its length and breadth when its area is greatest.",
        steps: [
          "Length x, breadth \\(18 - x\\), area \\(A = 18x - x^2\\).",
          "\\(\\dfrac{dA}{dx} = 18 - 2x = 0\\) at \\(x = 9\\), and \\(\\dfrac{d^2A}{dx^2} = -2 < 0\\).",
        ],
        answer: "9 cm by 9 cm, a square of area 81 cm²",
      },
      practiceSet: [
        {
          prompt: "Equal squares are cut from the corners of a square tin sheet of side 12 cm, and the sides are folded up to make an open box. Find the side of the square cut off when the volume of the box is greatest.",
          answer: "\\(V = x(12 - 2x)^2\\), \\(V' = (12 - 2x)(12 - 6x) = 0\\) gives \\(x = 2\\) cm (volume 128 cm³)",
        },
        { prompt: "Find two positive numbers whose product is 64 and whose sum is least.", answer: "8 and 8 (least sum 16)" },
      ],
      pyqExampleId: "9e6c9b3d-7469-4747-bdf0-4e0ea51ef4dd",
      traps: [
        {
          title: "Swapping sin and cos in the cone",
          body: "θ is measured from the axis, so \\(r = l\\sin\\theta\\) and \\(h = l\\cos\\theta\\). Writing \\(r = l\\cos\\theta\\) leads to \\(\\tan\\theta = \\dfrac{1}{\\sqrt{2}}\\), the wrong angle.",
        },
        {
          title: "No reason why it is a maximum",
          body: "Setting the derivative to zero only finds a candidate. Show \\(f'' < 0\\) for a maximum (or \\(f'' > 0\\) for a minimum), or the sign change of f′, or a step's marks are lost.",
        },
        {
          title: "Answering with the extreme value only",
          body: "When the question asks for the two numbers, the answer is the numbers. The least sum or greatest product can be added, but it does not replace them.",
        },
      ],
    },
  ],
};
