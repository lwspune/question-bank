import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_AD_MONOTONIC_NOTE: SubtopicNote = {
  subtopicName: "Where a Function Increases or Decreases",
  title: "Where a Function Increases or Decreases",
  oneLineDefinition:
    "Using the sign of the derivative to find where a function increases or decreases, and the condition for a function to increase on a whole interval.",
  whyItMatters:
    "This page has 6 questions, at least one every year. Three ask on which interval a polynomial, a product with an exponential or a quotient with a log increases or decreases. Three fix the interval: whether a trigonometric function increases on it, where one changes direction, and the least value of a constant that keeps a function increasing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmad-intervals",
      name: "Finding the intervals from the sign of the derivative",
      intuition:
        "Where the slope is positive the graph rises, and where it is negative the graph falls. So the derivative's sign is all you need. Factor f′(x), mark where each factor is zero, and test the sign between those points. The function changes direction only where f′ changes sign.",
      definition:
        "- f is **strictly increasing** on an interval where \\(f'(x) > 0\\), and **strictly decreasing** where \\(f'(x) < 0\\).\n" +
        "- Steps: find f′(x), factor it, mark its zeros on a number line, and test one point in each piece.\n" +
        "- A factor that is always positive, such as an exponential or a square, does not change the sign. The sign then comes from the other factors.\n" +
        "- Work only inside the domain. A function with a log is defined for x > 0 only, and a quotient is not defined where its bottom is 0, so an interval that leaves the domain cannot be the answer.",
      formula: {
        label: "Sign of the derivative",
        latex: "f'(x) > 0 \\Rightarrow f \\text{ increasing}, \\qquad f'(x) < 0 \\Rightarrow f \\text{ decreasing}",
      },
      authoredExample: {
        prompt: "Find where \\(f(x) = x^3 - 3x^2 - 9x + 4\\) increases and where it decreases.",
        steps: [
          "\\(f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)\\), zero at −1 and 3.",
          "Test x = 0: f′(0) = −9, negative. Test x = 4: positive. Test x = −2: positive.",
        ],
        answer: "Increasing for x < −1 and x > 3; decreasing on (−1, 3)",
      },
      selfCheckExample: {
        prompt: "On which interval is \\(f(x) = x^3 - 12x\\) decreasing?",
        steps: [
          "\\(f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)\\), negative between its zeros.",
        ],
        answer: "(−2, 2)",
      },
      practiceSet: [
        { prompt: "Where is \\(f(x) = x\\,e^{x}\\) increasing?", answer: "For x > −1" },
        { prompt: "Where is \\(f(x) = x \\log x\\), x > 0, decreasing?", answer: "\\((0, \\dfrac{1}{e})\\)" },
        { prompt: "Where is \\(f(x) = 2x^3 - 24x\\) increasing?", answer: "For x < −2 and x > 2" },
      ],
      pyqExampleId: "efd2a0d7-eda7-4dfc-88b0-96978d73a773",
      traps: [
        {
          title: "Check every piece",
          body: "A cubic's derivative has two zeros and three pieces. Testing one piece and assuming the others alternate is safe only when each zero is a simple one; a squared factor does not change sign.",
        },
        {
          title: "Stay inside the domain",
          body: "An option can name an interval where the function is not even defined, such as negative x for a function with log x. Rule it out before testing signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmad-given-interval",
      name: "Increasing on a given interval, and unknown constants",
      intuition:
        "When the interval is given, the question is whether f′ keeps one sign all through it. A derivative that is zero only at single points, such as an end point, still leaves the function increasing. For a constant to choose, find the point of the interval where f′ is smallest and make it at least zero there.",
      definition:
        "- f is increasing on an interval when \\(f'(x) \\ge 0\\) throughout, with f′ = 0 only at isolated points.\n" +
        "- For a trigonometric derivative such as \\(\\sec^2 x - k\\) or \\(1 - k\\cos x\\), solve f′ = 0 inside the interval: that point splits it into an increasing part and a decreasing part.\n" +
        "- Useful facts: \\(\\sec^2 x \\ge 1\\), and \\(\\sec^2 x - 1 = \\tan^2 x \\ge 0\\).\n" +
        "- For f′ = 2x + b on [p, q], the smallest value is at x = p, so f is increasing on the interval exactly when \\(2p + b \\ge 0\\).",
      formula: {
        label: "Increasing on an interval",
        latex: "f'(x) \\ge 0 \\text{ for all } x \\text{ in the interval, zero only at single points}",
      },
      authoredExample: {
        prompt: "Show that \\(f(x) = x + \\cos x\\) is increasing on the whole real line.",
        steps: [
          "\\(f'(x) = 1 - \\sin x\\).",
          "Since \\(\\sin x \\le 1\\), f′(x) ≥ 0, and it is 0 only at single points.",
        ],
        answer: "Increasing everywhere",
      },
      selfCheckExample: {
        prompt: "Find the least k for which \\(f(x) = x^2 + kx\\) is increasing on [2, 5].",
        steps: [
          "f′(x) = 2x + k is smallest at x = 2.",
          "Need 4 + k ≥ 0.",
        ],
        answer: "k = −4",
      },
      practiceSet: [
        { prompt: "Is f(x) = sin x − x increasing or decreasing on the real line?", answer: "Decreasing: cos x − 1 ≤ 0" },
        { prompt: "For which k is \\(x^3 + kx\\) increasing on the whole real line?", answer: "k ≥ 0" },
        { prompt: "Where in (0, π) is f(x) = x + 2 cos x decreasing?", answer: "\\((\\tfrac{\\pi}{6}, \\tfrac{5\\pi}{6})\\)" },
      ],
      pyqExampleId: "0764834d-041d-44b5-8798-21056044583b",
      traps: [
        {
          title: "A zero at one point does not stop it",
          body: "f′ can be 0 at an end point or at a single point inside and f is still increasing. Only an interval where f′ is negative breaks it.",
        },
        {
          title: "The weakest point decides",
          body: "For a condition on a constant, test f′ where it is smallest on the interval. Checking the right-hand end only gives a constant that is too small.",
        },
      ],
    },
  ],
};
