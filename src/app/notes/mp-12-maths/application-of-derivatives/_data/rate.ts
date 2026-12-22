import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_AD_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Change of Quantities",
  title: "Rate of Change of Quantities",
  oneLineDefinition:
    "The rate at which one quantity changes with another is the derivative of the first with respect to the second, worked out at the value asked.",
  whyItMatters:
    "8 questions, two in every paper from 2023 to 2026. Three are one-mark parts: the rate of change of a circle's area with its radius (at r = 5 cm in 2023, at r = 6 cm in 2025) and a marginal revenue (2023). The other five are written answers on rates with respect to time: a circle's circumference growing at 0.7 cm/s (2024 and again in 2026), its area (2024), the ripples of a stone dropped in a lake (2025) and the perimeter of a rectangle whose length shrinks while its width grows (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmad-wrt",
      name: "Rate of change with respect to another quantity",
      intuition:
        "If y depends on x, then dy/dx tells you how many units y moves for one unit of x, at that moment. Find the derivative as a formula first, and only then put in the value you are given.",
      definition:
        "- The rate of change of y with respect to x at \\(x = x_0\\) is \\(\\left.\\dfrac{dy}{dx}\\right|_{x = x_0}\\).\n" +
        "- Area of a circle: \\(A = \\pi r^2\\), so \\(\\dfrac{dA}{dr} = 2\\pi r\\).\n" +
        "- Surface area of a sphere: \\(S = 4\\pi r^2\\), so \\(\\dfrac{dS}{dr} = 8\\pi r\\).\n" +
        "- **Marginal cost** is \\(C'(x)\\), the rate of change of total cost with the number of units made. **Marginal revenue** is \\(R'(x)\\), the rate of change of total revenue with the number of units sold.\n" +
        "- The unit of the answer is the unit of y per unit of x, for example cm²/cm.",
      formula: {
        label: "Rate of change of y with respect to x",
        latex: "\\left.\\frac{dy}{dx}\\right|_{x = x_0}",
        symbols: [
          { symbol: "\\(y\\)", meaning: "the quantity that changes" },
          { symbol: "\\(x_0\\)", meaning: "the value of x at which the rate is asked" },
        ],
      },
      authoredExample: {
        prompt: "Find the rate of change of the surface area of a sphere with respect to its radius when the radius is 4 cm.",
        steps: [
          "Surface area \\(S = 4\\pi r^2\\).",
          "\\(\\dfrac{dS}{dr} = 8\\pi r\\).",
          "At \\(r = 4\\) cm: \\(\\dfrac{dS}{dr} = 8\\pi \\times 4 = 32\\pi\\).",
        ],
        answer: "\\(32\\pi\\) cm²/cm",
      },
      selfCheckExample: {
        prompt: "The total cost of making x units is \\(C(x) = 2x^2 + 5x + 100\\) rupees. Find the marginal cost when 8 units are made.",
        steps: [
          "Marginal cost \\(= C'(x) = 4x + 5\\).",
          "At \\(x = 8\\): \\(4 \\times 8 + 5 = 37\\).",
        ],
        answer: "Rs 37",
      },
      practiceSet: [
        { prompt: "Find the rate of change of the volume of a cube with respect to its edge when the edge is 5 cm.", answer: "\\(3a^2 = 75\\) cm³/cm" },
        {
          prompt: "Find the rate of change of the area of a circle with respect to its diameter d when \\(d = 8\\) cm.",
          answer: "\\(A = \\dfrac{\\pi d^2}{4}\\), so \\(\\dfrac{dA}{dd} = \\dfrac{\\pi d}{2} = 4\\pi\\) cm²/cm",
        },
      ],
      pyqExampleId: "34ea11cb-9fe0-4324-8384-f7ac1fbf3027",
      traps: [
        {
          title: "Putting the value in too early",
          body: "At \\(r = 7\\) cm the area is \\(49\\pi\\), but the rate is \\(\\dfrac{dA}{dr} = 2\\pi r = 14\\pi\\). Differentiate first, then substitute.",
        },
        {
          title: "Average revenue for marginal revenue",
          body: "For \\(R(x) = x^2 + 10x\\), the marginal revenue at \\(x = 4\\) is \\(R'(4) = 2(4) + 10 = 18\\). The total \\(R(4) = 56\\) is not the answer, and neither is \\(R(4) \\div 4\\).",
        },
        {
          title: "A blank needs its unit",
          body: "A rate of area with radius is in cm²/cm, not cm². Write the unit with the number in a fill in the blank part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-time",
      name: "Rates with respect to time",
      intuition:
        "When the radius of a circle grows with time, its area grows too. The chain rule links the two speeds: how fast the area changes with the radius, times how fast the radius changes with time.",
      definition:
        "- If y depends on x and x changes with time t, then \\(\\dfrac{dy}{dt} = \\dfrac{dy}{dx} \\cdot \\dfrac{dx}{dt}\\).\n" +
        "- Circle: \\(\\dfrac{dA}{dt} = 2\\pi r \\dfrac{dr}{dt}\\) and \\(\\dfrac{dC}{dt} = 2\\pi \\dfrac{dr}{dt}\\).\n" +
        "- Sphere: \\(\\dfrac{dV}{dt} = 4\\pi r^2 \\dfrac{dr}{dt}\\). Cube of edge a: \\(\\dfrac{dV}{dt} = 3a^2 \\dfrac{da}{dt}\\).\n" +
        "- **Board answer:** write the formula, differentiate with respect to t, write the given values, substitute, and give the unit (cm²/s, cm³/s).",
      formula: {
        label: "Chain rule for a rate in time",
        latex: "\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}",
      },
      authoredExample: {
        prompt: "An edge of a cube is increasing at 2 cm/s. How fast is the volume of the cube increasing when the edge is 5 cm long?",
        steps: [
          "Volume \\(V = a^3\\), so \\(\\dfrac{dV}{dt} = 3a^2 \\dfrac{da}{dt}\\).",
          "Given \\(a = 5\\) cm and \\(\\dfrac{da}{dt} = 2\\) cm/s.",
          "\\(\\dfrac{dV}{dt} = 3 \\times 25 \\times 2 = 150\\).",
        ],
        answer: "150 cm³/s",
      },
      selfCheckExample: {
        prompt: "The radius of a sphere is increasing at 0.5 cm/s. Find the rate at which its volume is increasing when the radius is 3 cm.",
        steps: [
          "\\(V = \\dfrac{4}{3}\\pi r^3\\), so \\(\\dfrac{dV}{dt} = 4\\pi r^2 \\dfrac{dr}{dt}\\).",
          "\\(4\\pi \\times 9 \\times 0.5 = 18\\pi\\).",
        ],
        answer: "\\(18\\pi\\) cm³/s",
      },
      practiceSet: [
        { prompt: "The radius of a circle is increasing at 1.5 cm/s. How fast is its circumference increasing?", answer: "\\(2\\pi \\times 1.5 = 3\\pi\\) cm/s, at every radius" },
        { prompt: "The side of a square is increasing at 0.2 cm/s. How fast is its area increasing when the side is 15 cm?", answer: "\\(2 \\times 15 \\times 0.2 = 6\\) cm²/s" },
      ],
      pyqExampleId: "77dcb300-da03-4bd5-a6fa-54113a6de09b",
      traps: [
        {
          title: "Leaving out dr/dt",
          body: "\\(\\dfrac{dA}{dt}\\) is \\(2\\pi r \\dfrac{dr}{dt}\\), not \\(2\\pi r\\). Without the speed of the radius the answer is a rate with radius, not with time.",
        },
        {
          title: "Using the radius in a circumference rate",
          body: "\\(C = 2\\pi r\\) gives \\(\\dfrac{dC}{dt} = 2\\pi \\dfrac{dr}{dt}\\), with no r in it. In the 2024 and 2026 question the radius 4.9 cm is given but not used: the answer is \\(1.4\\pi\\) cm/s.",
        },
        {
          title: "The wrong unit",
          body: "Area per second is cm²/s and volume per second is cm³/s. Writing cm/s for an area rate loses the mark for the unit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-twoway",
      name: "Two quantities changing, and a falling quantity",
      intuition:
        "Sometimes two lengths change at once, one growing and one shrinking. Give each its own rate, with a minus sign for the one that shrinks, and differentiate the formula term by term.",
      definition:
        "- A quantity that is **decreasing** has a **negative** rate: decreasing at 4 cm/min means \\(\\dfrac{dx}{dt} = -4\\) cm/min.\n" +
        "- Perimeter of a rectangle: \\(P = 2(x + y)\\), so \\(\\dfrac{dP}{dt} = 2\\left(\\dfrac{dx}{dt} + \\dfrac{dy}{dt}\\right)\\).\n" +
        "- Area of a rectangle: \\(A = xy\\), so by the product rule \\(\\dfrac{dA}{dt} = x\\dfrac{dy}{dt} + y\\dfrac{dx}{dt}\\).\n" +
        "- A negative answer means the quantity is decreasing: say so in words with the size of the rate.",
      formula: {
        label: "Rate of the area of a rectangle",
        latex: "\\frac{dA}{dt} = x\\frac{dy}{dt} + y\\frac{dx}{dt}",
      },
      authoredExample: {
        prompt:
          "The length x of a rectangle is decreasing at 2 cm/s and its width y is increasing at 3 cm/s. Find the rate of change of its area when x = 8 cm and y = 5 cm.",
        steps: [
          "\\(\\dfrac{dx}{dt} = -2\\) cm/s and \\(\\dfrac{dy}{dt} = 3\\) cm/s.",
          "\\(A = xy\\), so \\(\\dfrac{dA}{dt} = x\\dfrac{dy}{dt} + y\\dfrac{dx}{dt}\\).",
          "\\(\\dfrac{dA}{dt} = 8 \\times 3 + 5 \\times (-2) = 24 - 10 = 14\\).",
        ],
        answer: "The area is increasing at 14 cm²/s",
      },
      selfCheckExample: {
        prompt: "The side of a square is decreasing at 0.5 cm/s. Find the rate of change of its area when the side is 8 cm.",
        steps: [
          "\\(A = s^2\\), \\(\\dfrac{dA}{dt} = 2s\\dfrac{ds}{dt}\\), with \\(\\dfrac{ds}{dt} = -0.5\\).",
          "\\(2 \\times 8 \\times (-0.5) = -8\\).",
        ],
        answer: "The area is decreasing at 8 cm²/s",
      },
      practiceSet: [
        {
          prompt:
            "The base of a triangle is increasing at 3 cm/s and its height is decreasing at 1 cm/s. Find the rate of change of its area when the base is 12 cm and the height is 7 cm.",
          answer: "\\(\\dfrac{1}{2}\\left(12 \\times (-1) + 7 \\times 3\\right) = 4.5\\) cm²/s, increasing",
        },
        { prompt: "An edge of a cube is decreasing at 1 cm/s. Find the rate of change of its volume when the edge is 4 cm.", answer: "\\(3 \\times 16 \\times (-1) = -48\\): decreasing at 48 cm³/s" },
      ],
      pyqExampleId: "8709552d-73da-4014-8885-779d9eec2779",
      traps: [
        {
          title: "A positive rate for a shrinking length",
          body: "A length decreasing at 5 cm/min has \\(\\dfrac{dx}{dt} = -5\\). Writing \\(+5\\) turns a falling perimeter into a rising one.",
        },
        {
          title: "Using the lengths in a perimeter rate",
          body: "\\(\\dfrac{dP}{dt} = 2\\left(\\dfrac{dx}{dt} + \\dfrac{dy}{dt}\\right)\\) has no x or y in it. The lengths given are needed for the AREA rate, not the perimeter rate.",
        },
        {
          title: "Multiplying the two rates for an area",
          body: "The area rate is \\(x\\dfrac{dy}{dt} + y\\dfrac{dx}{dt}\\) by the product rule, not \\(\\dfrac{dx}{dt} \\times \\dfrac{dy}{dt}\\).",
        },
      ],
    },
  ],
};
