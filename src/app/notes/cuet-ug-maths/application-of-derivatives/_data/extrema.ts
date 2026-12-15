import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_AD_EXTREMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima, Minima and Greatest and Least Values",
  title: "Maxima, Minima and Greatest and Least Values",
  oneLineDefinition:
    "Local maxima and minima by the derivative tests, the greatest and least values of a function on a closed interval, and maximum and minimum values read off without calculus.",
  whyItMatters:
    "This page has 9 questions, two or three every year. Three use the derivative tests to place a local maximum or minimum, three ask for the greatest or least value on a closed interval, and three ask for a maximum or minimum value that can be read off a square, a sine or a sum of a number and its reciprocal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmad-local",
      name: "Local maxima and minima",
      intuition:
        "At the top of a hill or the bottom of a valley the tangent is flat, so f′ = 0 there. Points where f′ = 0 are the candidates. The second derivative says which is which: a curve bending downwards (f″ < 0) has a hilltop, a curve bending upwards (f″ > 0) has a valley.",
      definition:
        "- A **critical point** is where f′(x) = 0 (or where f′ does not exist).\n" +
        "- **Second derivative test:** at a critical point c, f″(c) < 0 gives a local maximum and f″(c) > 0 a local minimum. If f″(c) = 0 the test says nothing.\n" +
        "- **First derivative test:** f′ changing from + to − at c gives a local maximum; from − to + a local minimum; no change, neither.\n" +
        "- If f has a local maximum or minimum at a given point, then f′ is 0 there. That one equation fixes an unknown constant, and the second derivative confirms the kind.",
      formula: {
        label: "Second derivative test",
        latex: "f'(c) = 0, \\ f''(c) < 0 \\Rightarrow \\text{local maximum}; \\qquad f'(c) = 0, \\ f''(c) > 0 \\Rightarrow \\text{local minimum}",
      },
      authoredExample: {
        prompt: "Find the local maximum and minimum values of \\(f(x) = x^3 - 6x^2 + 9x + 1\\).",
        steps: [
          "\\(f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)\\): critical points 1 and 3.",
          "\\(f''(x) = 6x - 12\\): f″(1) = −6 < 0, a maximum; f″(3) = 6 > 0, a minimum.",
          "f(1) = 1 − 6 + 9 + 1 = 5 and f(3) = 27 − 54 + 27 + 1 = 1.",
        ],
        answer: "Local maximum 5 at x = 1, local minimum 1 at x = 3",
      },
      selfCheckExample: {
        prompt: "Find k if \\(f(x) = x^2 + kx\\) has a local minimum at x = 3.",
        steps: [
          "f′(3) = 6 + k must be 0.",
        ],
        answer: "k = −6",
      },
      practiceSet: [
        { prompt: "Where does \\((x - 1)^2 + (x - 5)^2\\) have its minimum?", answer: "x = 3" },
        { prompt: "Local maximum value of \\(f(x) = -x^2 + 8x - 3\\).", answer: "13, at x = 4" },
        { prompt: "Does \\(f(x) = x^3\\) have a local maximum or minimum at 0?", answer: "Neither: f′ does not change sign" },
      ],
      pyqExampleId: "0419d6ef-dfea-423e-95ab-bf18b8a035e1",
      traps: [
        {
          title: "f′ = 0 is not enough",
          body: "x³ has f′(0) = 0 and no maximum or minimum there. A critical point is a candidate; one of the tests must decide it.",
        },
        {
          title: "f″ = 0 leaves it open",
          body: "When f″(c) = 0 the second derivative test gives no answer, and the point may still be a minimum: x⁴ has one at 0. Fall back on the sign of f′ on either side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmad-absolute",
      name: "Greatest and least values on a closed interval",
      intuition:
        "On a closed interval a continuous function always has a greatest and a least value. Each is reached either at a critical point inside the interval or at one of the two end points. So list those few points, work out f at each, and pick the largest and the smallest.",
      definition:
        "- Steps for f on [a, b]: find the critical points inside (a, b), then work out f at each of them and at a and at b.\n" +
        "- The largest of those values is the **absolute maximum** and the smallest the **absolute minimum**.\n" +
        "- Ignore a critical point that lies outside the interval.\n" +
        "- A local maximum inside the interval can be smaller than the value at an end point. Compare all the values before deciding.",
      formula: {
        label: "Candidates for the greatest and least values",
        latex: "\\max_{[a, b]} f, \\ \\min_{[a, b]} f \\ \\text{ are among } f(a), \\ f(b), \\ f(c) \\text{ with } f'(c) = 0",
      },
      authoredExample: {
        prompt: "Find the greatest and least values of \\(f(x) = x^3 - 3x\\) on [0, 2].",
        steps: [
          "\\(f'(x) = 3x^2 - 3 = 0\\) gives x = 1 inside the interval (x = −1 lies outside).",
          "f(0) = 0, f(1) = −2, f(2) = 8 − 6 = 2.",
        ],
        answer: "Greatest 2 at x = 2, least −2 at x = 1",
      },
      selfCheckExample: {
        prompt: "Find the greatest and least values of \\(\\sin x + \\cos x\\) on \\([0, \\tfrac{\\pi}{2}]\\).",
        steps: [
          "f′(x) = cos x − sin x = 0 at \\(x = \\tfrac{\\pi}{4}\\), where f = √2.",
          "At the end points f = 1.",
        ],
        answer: "Greatest √2, least 1",
      },
      practiceSet: [
        { prompt: "Greatest and least values of \\(x^2 - 6x\\) on [0, 7].", answer: "Greatest 7 at x = 7, least −9 at x = 3" },
        { prompt: "Greatest value of cos x on \\([0, \\pi]\\).", answer: "1, at x = 0" },
        { prompt: "Least value of \\(x^3\\) on [−1, 2].", answer: "−1, at x = −1" },
      ],
      pyqExampleId: "b473dda1-4c47-4443-abbe-a05851131dac",
      traps: [
        {
          title: "Never skip the end points",
          body: "The greatest or least value is often at an end of the interval, where f′ is not zero. A list made from critical points alone can miss both.",
        },
        {
          title: "Only critical points inside count",
          body: "A zero of f′ outside the interval is not a candidate, however neat its value looks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmad-bounds",
      name: "Maximum and minimum values without calculus",
      intuition:
        "Many maximum and minimum questions need no derivative at all. A square is never negative, a modulus is never negative, a sine stays between −1 and 1, and a positive number plus its reciprocal is at least 2. Write the function so that one of these pieces stands alone, and its smallest or largest value gives the answer at once.",
      definition:
        "- \\((\\text{anything})^2 \\ge 0\\) and \\(|\\text{anything}| \\ge 0\\), each equal to 0 at one point. So a square plus c has least value c, and c minus a square has greatest value c.\n" +
        "- \\(-1 \\le \\sin x \\le 1\\) and \\(-1 \\le \\cos x \\le 1\\). Also \\(\\sin x \\cos x = \\tfrac{1}{2}\\sin 2x\\).\n" +
        "- \\(a\\sin x + b\\cos x\\) lies between \\(-\\sqrt{a^2 + b^2}\\) and \\(\\sqrt{a^2 + b^2}\\).\n" +
        "- For t > 0, \\(t + \\dfrac{1}{t} \\ge 2\\), with equality at t = 1 (the AM ≥ GM inequality).",
      formula: {
        label: "Standard bounds",
        latex: "-\\sqrt{a^2 + b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2 + b^2}, \\qquad t + \\frac{1}{t} \\ge 2 \\ (t > 0)",
      },
      authoredExample: {
        prompt: "Find the greatest value of \\(5\\sin x + 12\\cos x\\).",
        steps: [
          "The greatest value of \\(a\\sin x + b\\cos x\\) is \\(\\sqrt{a^2 + b^2}\\).",
          "\\(\\sqrt{25 + 144} = \\sqrt{169}\\).",
        ],
        answer: "13",
      },
      selfCheckExample: {
        prompt: "Find the least value of \\((x + 2)^2 - 7\\).",
        steps: [
          "The square is least, 0, at x = −2.",
        ],
        answer: "−7",
      },
      practiceSet: [
        { prompt: "Greatest value of 2 sin x cos x.", answer: "1" },
        { prompt: "Greatest value of 8 − |x − 6|.", answer: "8, at x = 6" },
        { prompt: "Least value of \\(4^x + 4^{-x}\\).", answer: "2, at x = 0" },
      ],
      pyqExampleId: "12bd419c-f1b1-4ab2-9443-f210794ab9df",
      traps: [
        {
          title: "Not a plus b",
          body: "The greatest value of a sin x + b cos x is √(a² + b²), not a + b. Sine and cosine cannot both be 1 at the same x.",
        },
        {
          title: "AM ≥ GM needs positive terms",
          body: "t + 1/t ≥ 2 holds only for t > 0. For negative t the sum is at most −2, so check that the terms are positive, as eˣ always is.",
        },
      ],
    },
  ],
};
