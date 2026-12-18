import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity",
  title: "Continuity",
  oneLineDefinition:
    "f is continuous at c when the left-hand limit, the right-hand limit and the value f(c) all exist and are equal.",
  whyItMatters:
    "23 questions: 5 in 2023, 4 in 2024 and 7 each in 2025 and 2026, mostly short. One piecewise function, x + 5 up to 1 and x − 5 after, was tested at x = 1 four times (2024, twice in 2025, 2026). |x|, at 0 or everywhere, came in 2023 and twice in 2025, and the function x + 2 with value 1 at 0 in 2024 and 2026. Two pairs repeat as proofs: x² sin(1/x) in 2025 and 2026, and tan x in 2023 and 2026. Three ask for unknown constants: a and b at x = 3 in 2023 and 2026, and λ at 0 in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-point",
      name: "Continuity at a point and of standard functions",
      intuition:
        "A function is continuous at a point if you can draw through it without lifting the pen: the curve arrives at the same height from both sides, and the point itself sits at that height. Polynomials, sin, cos, eˣ and |x| never jump, and sums, products and quotients of continuous functions stay continuous where defined.",
      definition:
        "- f is **continuous at c** if \\(\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)\\).\n" +
        "- A function is continuous if it is continuous at every point of its domain.\n" +
        "- **Continuous everywhere they are defined:** polynomials, \\(\\sin x\\), \\(\\cos x\\), \\(e^{x}\\), \\(|x|\\); \\(\\tan x\\) on its domain \\(x \\ne (2n + 1)\\tfrac{\\pi}{2}\\), being \\(\\sin x / \\cos x\\).\n" +
        "- **Algebra:** if f, g are continuous at c, so are \\(f \\pm g\\), \\(fg\\), and \\(f/g\\) when \\(g(c) \\ne 0\\).\n" +
        "- For \\(|x|\\) at 0: both one-sided limits are 0 and \\(|0| = 0\\).\n" +
        "- For \\(x^2\\sin\\dfrac{1}{x}\\) at 0: \\(-x^2 \\le x^2\\sin\\dfrac{1}{x} \\le x^2\\), so the limit is 0 by squeezing.",
      formula: {
        label: "Continuity at c",
        latex: "\\lim_{x \\to c^{-}} f(x) = \\lim_{x \\to c^{+}} f(x) = f(c)",
      },
      authoredExample: {
        prompt: "Is \\(f(x) = x^3 - 2x + 1\\) continuous at \\(x = 2\\)?",
        steps: [
          "\\(f(2) = 8 - 4 + 1 = 5\\).",
          "\\(\\lim_{x \\to 2} f(x) = 5\\), since a polynomial's limit is its value.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x) = |x + 3|\\) continuous at \\(x = -3\\)?",
        steps: ["Both one-sided limits are 0, and \\(f(-3) = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Where is f(x) = 1/(x − 4) not continuous?", answer: "At x = 4, where it is not defined" },
        { prompt: "What is lim x→0 of x sin(1/x)?", answer: "0, since −|x| ≤ x sin(1/x) ≤ |x|" },
      ],
      pyqExampleId: "582c4469-2e60-459e-9523-8792f12589b0",
      traps: [
        {
          title: "Calling tan x discontinuous",
          body: "tan x has no value at π/2, so π/2 is outside its domain. Continuity is judged only at points of the domain, and there tan x is continuous.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-piecewise",
      name: "Testing a function defined in pieces",
      intuition:
        "At the point where the formula changes, the two pieces must meet, and the stated value must sit where they meet. Work out the value from the piece that owns the point, then the limit from each side using the piece on that side.",
      definition:
        "- **Value** f(c): from the piece whose condition includes c (≤ or =).\n" +
        "- **Left-hand limit:** the piece for x < c, with x = c put in. **Right-hand limit:** the piece for x > c.\n" +
        "- Continuous at c only if all three agree. One mismatch is enough to say not continuous.\n" +
        "- A function like \"x + 2 for x ≠ 0, 1 at x = 0\" has equal one-sided limits, but the value is different: not continuous.\n" +
        "- With three pieces, test each joining point separately.",
      formula: {
        label: "Three numbers to compare",
        latex: "\\text{LHL} = \\lim_{x \\to c^{-}} f(x), \\quad \\text{RHL} = \\lim_{x \\to c^{+}} f(x), \\quad f(c)",
      },
      authoredExample: {
        prompt: "Is \\(f(x) = \\begin{cases} 2x + 1, & x \\le 2 \\\\ x + 3, & x > 2 \\end{cases}\\) continuous at \\(x = 2\\)?",
        steps: [
          "\\(f(2) = 5\\); LHL \\(= 2(2) + 1 = 5\\); RHL \\(= 2 + 3 = 5\\).",
          "All three are equal.",
        ],
        answer: "Yes, continuous at x = 2",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = x^2\\) for \\(x \\ne 1\\) and \\(f(1) = 3\\). Is f continuous at 1?",
        steps: ["The limit is 1 from both sides, but \\(f(1) = 3\\)."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "f(x) = x − 1 for x < 0 and x + 1 for x ≥ 0. Continuous at 0?", answer: "No: LHL = −1, RHL = 1" },
      ],
      pyqExampleId: "d60cefd3-44ba-40c3-a316-c468215b9806",
      traps: [
        {
          title: "Using the wrong piece for the value",
          body: "The value f(c) comes from the piece with ≤ or = at c. In \"x + 5 if x ≤ 1\" that is the first piece, even though the right-hand limit uses the second.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-constants",
      name: "Finding constants that make a function continuous",
      intuition:
        "With an unknown in a piece, continuity becomes an equation: left limit = right limit = value. One joining point gives one equation, so one unknown is fixed; two unknowns at one point are only linked, and sometimes no value works at all.",
      definition:
        "- Write the value, LHL and RHL at the joining point in terms of the unknowns, and set them equal.\n" +
        "- **One unknown, one equation:** solve.\n" +
        "- **Two unknowns at one point** (like a and b at x = 3): one equation links them; there are infinitely many pairs.\n" +
        "- **No solution:** if the unknown disappears (multiplied by 0) and the two sides still differ, no value makes f continuous.",
      formula: {
        label: "Continuity condition",
        latex: "\\text{LHL} = \\text{RHL} = f(c) \\;\\Rightarrow\\; \\text{equation in the constants}",
      },
      authoredExample: {
        prompt: "Find k so that \\(f(x) = \\begin{cases} kx + 1, & x \\le 2 \\\\ 3x - 1, & x > 2 \\end{cases}\\) is continuous at \\(x = 2\\).",
        steps: [
          "Value and LHL: \\(2k + 1\\). RHL: \\(6 - 1 = 5\\).",
          "\\(2k + 1 = 5 \\Rightarrow k = 2\\).",
        ],
        answer: "k = 2",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = k x^2\\) for \\(x \\le 0\\) and \\(x + 2\\) for \\(x > 0\\). Which k makes f continuous at 0?",
        steps: ["Left side gives 0 for every k; right side gives 2."],
        answer: "No value of k",
      },
      practiceSet: [
        { prompt: "f(x) = px + 2 for x ≤ 1 and 5 for x > 1. Find p.", answer: "p = 3" },
      ],
      pyqExampleId: "9f0f5b14-99b6-4029-a2e9-05a3d9beb37f",
      traps: [
        {
          title: "Inventing a unique pair (a, b)",
          body: "One continuity point gives one equation. With two unknowns, state the relation between them, such as a − b = constant, rather than picking one pair.",
        },
      ],
    },
  ],
};
