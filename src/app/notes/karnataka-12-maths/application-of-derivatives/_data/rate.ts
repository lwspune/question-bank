import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_AD_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Change of Quantities",
  title: "Rate of Change of Quantities",
  oneLineDefinition:
    "How fast one quantity changes with another is the derivative of the first with respect to the second, found as a formula and then worked out at the value given.",
  whyItMatters:
    "5 questions, at least one in every paper from 2024 to 2026. Four are 2-mark answers: a circle's circumference when the radius grows at 0.7 cm/s (2024, and again in 2026 Exam 1), the rate of a balloon's volume with its radius at r = 10 cm (2025), and a circle's area when the radius grows at 3 cm/s (2026 Exam 2). The fifth is a 1-mark MCQ on marginal revenue (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamad-perunit",
      name: "Rate of change with respect to the radius or another length",
      intuition:
        "When the question names no time, it wants the change of one quantity for each unit of the other. For a sphere's volume with its radius, that is dV/dr: differentiate the volume formula, then put in the radius given.",
      definition:
        "- The rate of change of y with respect to x at \\(x = x_0\\) is \\(\\left.\\dfrac{dy}{dx}\\right|_{x = x_0}\\).\n" +
        "- Sphere: \\(V = \\dfrac{4}{3}\\pi r^3\\) gives \\(\\dfrac{dV}{dr} = 4\\pi r^2\\); \\(S = 4\\pi r^2\\) gives \\(\\dfrac{dS}{dr} = 8\\pi r\\).\n" +
        "- Circle: \\(A = \\pi r^2\\) gives \\(\\dfrac{dA}{dr} = 2\\pi r\\); \\(C = 2\\pi r\\) gives \\(\\dfrac{dC}{dr} = 2\\pi\\).\n" +
        "- Cube of edge a: \\(V = a^3\\) gives \\(\\dfrac{dV}{da} = 3a^2\\); \\(S = 6a^2\\) gives \\(\\dfrac{dS}{da} = 12a\\).\n" +
        "- The unit is the unit of y per unit of x, for example cm³ per cm.",
      formula: {
        label: "Rate of change of y with respect to x at a point",
        latex: "\\left.\\frac{dy}{dx}\\right|_{x = x_0}",
        symbols: [
          { symbol: "\\(y\\)", meaning: "the quantity whose change is asked" },
          { symbol: "\\(x_0\\)", meaning: "the value of x given in the question" },
        ],
      },
      authoredExample: {
        prompt: "Find the rate of change of the total surface area of a cube with respect to its edge when the edge is 6 cm.",
        steps: [
          "Total surface area \\(S = 6a^2\\).",
          "\\(\\dfrac{dS}{da} = 12a\\).",
          "At \\(a = 6\\) cm: \\(\\dfrac{dS}{da} = 12 \\times 6 = 72\\).",
        ],
        answer: "72 cm² per cm",
      },
      selfCheckExample: {
        prompt: "Find the rate of change of the volume of a sphere with respect to its diameter d when \\(d = 4\\) cm.",
        steps: [
          "With \\(r = \\dfrac{d}{2}\\), \\(V = \\dfrac{\\pi d^3}{6}\\).",
          "\\(\\dfrac{dV}{dd} = \\dfrac{\\pi d^2}{2}\\), and at \\(d = 4\\) this is \\(\\dfrac{16\\pi}{2} = 8\\pi\\).",
        ],
        answer: "\\(8\\pi\\) cm³ per cm",
      },
      practiceSet: [
        {
          prompt: "Find the rate of change of the area of an equilateral triangle with respect to its side when the side is 6 cm.",
          answer: "\\(A = \\dfrac{\\sqrt{3}}{4}a^2\\), so \\(\\dfrac{dA}{da} = \\dfrac{\\sqrt{3}}{2}a = 3\\sqrt{3}\\) cm² per cm",
        },
        {
          prompt: "Find the rate of change of the circumference of a circle with respect to its radius when the radius is 9 cm.",
          answer: "\\(\\dfrac{dC}{dr} = 2\\pi\\) cm per cm, the same for every radius",
        },
      ],
      pyqExampleId: "263eed47-563a-4fc1-ad1e-9ba569478dbd",
      traps: [
        {
          title: "Giving the volume instead of its rate",
          body: "At \\(r = 5\\) cm a sphere's volume is \\(\\dfrac{500\\pi}{3}\\) cm³, but the rate with the radius is \\(4\\pi r^2 = 100\\pi\\) cm³ per cm. Differentiate first, then substitute.",
        },
        {
          title: "Bringing in time when none is given",
          body: "\"Rate of change with the radius\" asks for \\(\\dfrac{dV}{dr}\\). Only when a speed such as cm/s is given does the answer need \\(\\dfrac{dr}{dt}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-marginal",
      name: "Marginal cost and marginal revenue",
      intuition:
        "Marginal means the extra cost or extra money for one more unit at that level of output. It is the derivative of the total with respect to the number of units, so differentiate the total and put in the number of units.",
      definition:
        "- **Marginal cost** is \\(MC = \\dfrac{dC}{dx}\\), the rate of change of total cost C(x) with the number of units x produced.\n" +
        "- **Marginal revenue** is \\(MR = \\dfrac{dR}{dx}\\), the rate of change of total revenue R(x) with the number of units x sold.\n" +
        "- A fixed amount in C(x) or R(x) is a constant, so it does not appear in the marginal value.\n" +
        "- The answer is in rupees (per unit).",
      formula: {
        label: "Marginal revenue",
        latex: "MR = \\frac{dR}{dx} = R'(x)",
        symbols: [
          { symbol: "\\(R(x)\\)", meaning: "total revenue in rupees from x units" },
          { symbol: "\\(x\\)", meaning: "number of units sold" },
        ],
      },
      authoredExample: {
        prompt: "The total cost of producing x items is \\(C(x) = 2x^2 + 15x + 300\\) rupees. Find the marginal cost when 10 items are produced.",
        steps: [
          "Marginal cost \\(= C'(x) = 4x + 15\\).",
          "At \\(x = 10\\): \\(4 \\times 10 + 15 = 55\\).",
        ],
        answer: "Rs 55",
      },
      selfCheckExample: {
        prompt: "The total revenue from selling x units is \\(R(x) = 5x^2 + 8x + 2\\) rupees. Find the marginal revenue when \\(x = 6\\).",
        steps: ["\\(R'(x) = 10x + 8\\), and \\(R'(6) = 60 + 8 = 68\\)."],
        answer: "Rs 68",
      },
      practiceSet: [
        { prompt: "The revenue from x units is \\(R(x) = 40x - x^2\\) rupees. Find the marginal revenue when \\(x = 12\\).", answer: "\\(R'(x) = 40 - 2x\\), so \\(R'(12) = 16\\): Rs 16" },
        { prompt: "The cost of x units is \\(C(x) = x^3 - 6x^2 + 30x\\) rupees. Find the marginal cost when \\(x = 4\\).", answer: "\\(C'(x) = 3x^2 - 12x + 30\\), so \\(C'(4) = 48 - 48 + 30 = 30\\): Rs 30" },
      ],
      pyqExampleId: "dbb8bc11-25bf-4551-9844-37e88c7fc0d6",
      traps: [
        {
          title: "Total revenue for marginal revenue",
          body: "For \\(R(x) = 4x^2 + 10x\\) at \\(x = 5\\), the marginal revenue is \\(R'(5) = 8(5) + 10 = 50\\). The total \\(R(5) = 150\\) is a different number, and so is the average \\(R(5) \\div 5 = 30\\). An MCQ often lists both.",
        },
        {
          title: "Keeping the fixed cost",
          body: "In \\(C(x) = 3x^2 + 20x + 750\\), the 750 is spent whatever x is. Its derivative is 0, so \\(C'(x) = 6x + 20\\) has no 750 in it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-clock",
      name: "Rates with respect to time",
      intuition:
        "When the radius grows by so many cm each second, the area grows too. The chain rule links them: multiply the area's change per cm of radius by the number of cm the radius gains each second.",
      definition:
        "- If y depends on x and x changes with time t, then \\(\\dfrac{dy}{dt} = \\dfrac{dy}{dx} \\cdot \\dfrac{dx}{dt}\\).\n" +
        "- Circle: \\(\\dfrac{dA}{dt} = 2\\pi r \\dfrac{dr}{dt}\\) and \\(\\dfrac{dC}{dt} = 2\\pi \\dfrac{dr}{dt}\\).\n" +
        "- Sphere: \\(\\dfrac{dV}{dt} = 4\\pi r^2 \\dfrac{dr}{dt}\\) and \\(\\dfrac{dS}{dt} = 8\\pi r \\dfrac{dr}{dt}\\).\n" +
        "- \"Increasing uniformly at 2 cm/s\" means \\(\\dfrac{dr}{dt} = 2\\) cm/s at every moment.\n" +
        "- **A 2-mark answer:** the formula, its derivative with respect to t, the given values, the substitution, and the answer with its unit (cm/s, cm²/s, cm³/s).",
      formula: {
        label: "Chain rule for a rate in time",
        latex: "\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}",
      },
      authoredExample: {
        prompt: "The radius of a spherical balloon is increasing at 0.2 cm/s. Find the rate at which its volume is increasing when the radius is 5 cm.",
        steps: [
          "\\(V = \\dfrac{4}{3}\\pi r^3\\), so \\(\\dfrac{dV}{dt} = 4\\pi r^2 \\dfrac{dr}{dt}\\).",
          "Given \\(r = 5\\) cm and \\(\\dfrac{dr}{dt} = 0.2\\) cm/s.",
          "\\(\\dfrac{dV}{dt} = 4\\pi \\times 25 \\times 0.2 = 20\\pi\\).",
        ],
        answer: "\\(20\\pi\\) cm³/s",
      },
      selfCheckExample: {
        prompt: "The side of an equilateral triangle is increasing at 2 cm/s. Find the rate at which its area is increasing when the side is 8 cm.",
        steps: [
          "\\(A = \\dfrac{\\sqrt{3}}{4}a^2\\), so \\(\\dfrac{dA}{dt} = \\dfrac{\\sqrt{3}}{2}a\\dfrac{da}{dt}\\).",
          "\\(\\dfrac{\\sqrt{3}}{2} \\times 8 \\times 2 = 8\\sqrt{3}\\).",
        ],
        answer: "\\(8\\sqrt{3}\\) cm²/s",
      },
      practiceSet: [
        { prompt: "The side of a square is increasing at 1.5 cm/s. Find the rate at which its perimeter is increasing.", answer: "\\(P = 4s\\), so \\(\\dfrac{dP}{dt} = 4 \\times 1.5 = 6\\) cm/s, at every side length" },
        { prompt: "A spherical soap bubble's radius grows at 0.5 cm/s. Find the rate at which its surface area is increasing when the radius is 7 cm.", answer: "\\(8\\pi \\times 7 \\times 0.5 = 28\\pi\\) cm²/s" },
      ],
      pyqExampleId: "97d10b9b-cf46-4b9f-9a5a-9acb7e564f18",
      traps: [
        {
          title: "Dropping dr/dt",
          body: "For a circle with \\(r = 6\\) cm and \\(\\dfrac{dr}{dt} = 2\\) cm/s, \\(\\dfrac{dA}{dt} = 2\\pi(6)(2) = 24\\pi\\) cm²/s. Writing only \\(2\\pi r = 12\\pi\\) gives a rate with the radius, not with time.",
        },
        {
          title: "Looking for r in a circumference rate",
          body: "\\(\\dfrac{dC}{dt} = 2\\pi\\dfrac{dr}{dt}\\) has no r in it, so the circumference grows at the same speed at every radius. If a radius is given, it is not needed.",
        },
        {
          title: "The unit carries a mark",
          body: "A circumference rate is in cm/s, an area rate in cm²/s and a volume rate in cm³/s. Writing cm/s for an area rate loses the last step.",
        },
      ],
    },
  ],
};
