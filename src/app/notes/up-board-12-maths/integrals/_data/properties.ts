import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Properties such as replacing x by a + b − x, and the rules for odd and even functions, evaluate definite integrals that have no easy antiderivative.",
  whyItMatters:
    "36 questions, the biggest page of the chapter: 6 in 2023, 10 in 2024, 11 in 2025 and 9 in 2026. Four integrals keep returning: x/(a²cos²x + b²sin²x) on [0, π] seven times (three in 2024, two each in 2025 and 2026), log sin x on [0, π/2] five times (2023, 2024 and three in 2026, with log cos x in 2025), log(1 + tan x) on [0, π/4] four times (twice each in 2024 and 2025), and x sin x/(1 + cos²x) on [0, π] three times (twice in 2023, once in 2024). Others include 1/(1 + √tan x) and similar ratios on [0, π/2] or [π/6, π/3], odd and even functions on [−π/2, π/2], and moduli such as |x sin πx|, |x³ − x| and |x − 1| + |x − 2| + |x − 3|.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-kings",
      name: "Replacing x by a + b − x",
      intuition:
        "Replacing x by a + b − x runs the interval backwards, so the integral does not change. When this swaps sin with cos, or tan with cot, adding the old and new forms leaves something trivial to integrate.",
      definition:
        "- \\(\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx\\); in particular \\(\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx\\).\n" +
        "- When \\(a + b = \\tfrac{\\pi}{2}\\) it swaps sin and cos, and tan and cot.\n" +
        "- **Adding:** if I and its new form add up to the integral of 1, then \\(2I = b - a\\), so \\(I = \\dfrac{b - a}{2}\\).\n" +
        "- On \\([0, \\tfrac{\\pi}{4}]\\): \\(1 + \\tan\\left(\\tfrac{\\pi}{4} - x\\right) = \\dfrac{2}{1 + \\tan x}\\), so a log term turns into log 2 minus itself.",
      formula: {
        label: "The a + b − x property",
        latex: "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int_{\\pi/8}^{3\\pi/8} \\dfrac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx\\).",
        steps: [
          "\\(a + b = \\tfrac{\\pi}{2}\\), so the property swaps sin and cos: \\(I = \\int \\dfrac{\\cos^3 x}{\\cos^3 x + \\sin^3 x}\\,dx\\).",
          "Adding: \\(2I = \\int_{\\pi/8}^{3\\pi/8} 1\\,dx = \\dfrac{\\pi}{4}\\).",
        ],
        answer: "π/8",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^1 x(1 - x)^9\\,dx\\).",
        steps: ["Replace x by 1 − x: \\(\\int_0^1 (1 - x)x^9\\,dx = \\dfrac{1}{10} - \\dfrac{1}{11}\\)."],
        answer: "1/110",
      },
      practiceSet: [
        { prompt: "Find ∫ √x/(√x + √(10 − x)) dx from 2 to 8.", answer: "3" },
        { prompt: "Find ∫ log(1/x − 1) dx from 0 to 1.", answer: "0" },
      ],
      pyqExampleId: "4aabbbd7-3a13-45f8-83db-18eaca159164",
      traps: [
        {
          title: "Forgetting to add",
          body: "Replacing x by a + b − x alone gives the same integral in new clothes. The work is adding the two forms.",
        },
        {
          title: "Changing the limits",
          body: "This property keeps the same limits; only the x inside changes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-xf",
      name: "x times a function of sin x on [0, π]",
      intuition:
        "On [0, π], replacing x by π − x leaves sin x unchanged but turns x into π − x. Adding the two forms removes x altogether: 2I = π times an integral with no x outside.",
      definition:
        "- If \\(f(\\pi - x) = f(x)\\), then \\(\\int_0^\\pi x f(x)\\,dx = \\dfrac{\\pi}{2}\\int_0^\\pi f(x)\\,dx\\).\n" +
        "- This holds for anything built from \\(\\sin x\\) and \\(\\cos^2 x\\), since \\(\\cos(\\pi - x) = -\\cos x\\) squares to the same.\n" +
        "- If \\(g(\\pi - x) = g(x)\\), then \\(\\int_0^\\pi g(x)\\,dx = 2\\int_0^{\\pi/2} g(x)\\,dx\\).\n" +
        "- For \\(\\dfrac{1}{a^2\\cos^2 x + b^2\\sin^2 x}\\), divide top and bottom by \\(\\cos^2 x\\) and put \\(t = \\tan x\\).\n" +
        "- For \\(\\dfrac{\\sin x}{1 + \\cos^2 x}\\), put \\(t = \\cos x\\).",
      formula: {
        label: "Removing the x",
        latex: "\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^\\pi x\\sin x\\,dx\\) using the property.",
        steps: [
          "\\(f = \\sin x\\) satisfies \\(f(\\pi - x) = f(x)\\).",
          "\\(I = \\dfrac{\\pi}{2}\\int_0^\\pi \\sin x\\,dx = \\dfrac{\\pi}{2}\\times 2\\).",
        ],
        answer: "π",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^\\pi x\\sin^3 x\\,dx\\).",
        steps: ["\\(\\dfrac{\\pi}{2}\\int_0^\\pi \\sin^3 x\\,dx = \\dfrac{\\pi}{2}\\times\\dfrac{4}{3}\\)."],
        answer: "2π/3",
      },
      practiceSet: [
        { prompt: "Find ∫ x/(1 + sin x) dx from 0 to π.", answer: "π" },
        { prompt: "Find ∫ dx/(4cos²x + 25 sin²x) from 0 to π/2.", answer: "π/20" },
      ],
      pyqExampleId: "85c6e3d8-2d48-42e8-bd48-eb15857cc9ee",
      traps: [
        {
          title: "A function that is not symmetric",
          body: "The trick needs f(π − x) = f(x). It works for sin x and cos²x but not for cos x on its own.",
        },
        {
          title: "x still there after adding",
          body: "After adding, x outside must cancel completely. If it does not, the property was applied to the wrong part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-logsin",
      name: "The log sin x integral",
      intuition:
        "log sin x has no elementary antiderivative, but replacing x by π/2 − x turns it into log cos x. Adding the two and using sin 2x = 2 sin x cos x brings back the same integral, so the value comes from solving for I.",
      definition:
        "- \\(I = \\int_0^{\\pi/2}\\log\\sin x\\,dx = \\int_0^{\\pi/2}\\log\\cos x\\,dx\\).\n" +
        "- \\(2I = \\int_0^{\\pi/2}\\log\\dfrac{\\sin 2x}{2}\\,dx = \\int_0^{\\pi/2}\\log\\sin 2x\\,dx - \\dfrac{\\pi}{2}\\log 2\\).\n" +
        "- With \\(t = 2x\\): \\(\\int_0^{\\pi/2}\\log\\sin 2x\\,dx = \\tfrac{1}{2}\\int_0^{\\pi}\\log\\sin t\\,dt\\), and since \\(\\sin(\\pi - t) = \\sin t\\) this is I again.\n" +
        "- So \\(2I = I - \\dfrac{\\pi}{2}\\log 2\\); solve for I. The same steps give \\(\\int_0^\\pi \\log(1 + \\cos x)\\,dx\\) after \\(1 + \\cos x = 2\\cos^2\\tfrac{x}{2}\\).",
      formula: {
        label: "The key identity",
        latex: "\\log\\sin x + \\log\\cos x = \\log\\sin 2x - \\log 2",
      },
      authoredExample: {
        prompt: "Show that \\(\\int_0^\\pi \\log\\sin x\\,dx = 2\\int_0^{\\pi/2}\\log\\sin x\\,dx\\).",
        steps: [
          "\\(\\sin(\\pi - x) = \\sin x\\), so the integrand is symmetric about \\(x = \\tfrac{\\pi}{2}\\).",
          "The integral over \\([0, \\pi]\\) is twice that over \\([0, \\tfrac{\\pi}{2}]\\).",
        ],
        answer: "Because sin(π − x) = sin x",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^{\\pi/2}\\log\\tan x\\,dx\\).",
        steps: ["\\(\\log\\tan x = \\log\\sin x - \\log\\cos x\\), and the two integrals are equal."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "With I = ∫ log sin x dx on [0, π/2], what is ∫ log cos x dx on [0, π/2]?", answer: "I" },
        { prompt: "Find ∫ log cot x dx from 0 to π/2.", answer: "0" },
      ],
      pyqExampleId: "4babe5f5-8375-4bbc-ad04-799da5da7590",
      traps: [
        {
          title: "Losing the log 2 term",
          body: "log(sin 2x / 2) = log sin 2x − log 2, and the integral of log 2 over [0, π/2] is (π/2) log 2. Leaving out the interval's length loses the term.",
        },
        {
          title: "Limits in t = 2x",
          body: "With t = 2x, [0, π/2] becomes [0, π] and dx = dt/2. Keep both changes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-oddeven",
      name: "Odd and even functions, and moduli",
      intuition:
        "On a symmetric interval [−a, a], the areas of an odd function cancel and those of an even function double. A modulus is handled by splitting the interval where its inside changes sign.",
      definition:
        "- f odd, \\(f(-x) = -f(x)\\): \\(\\int_{-a}^{a} f(x)\\,dx = 0\\).\n" +
        "- f even, \\(f(-x) = f(x)\\): \\(\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx\\).\n" +
        "- x, x³, sin x and x cos x are odd; x², cos x, sin²x and |x| are even.\n" +
        "- **Modulus:** find where the inside is zero, split the interval there, and give each piece its sign.\n" +
        "- \\(\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx\\) for any c.",
      formula: {
        label: "Symmetric limits",
        latex: "\\int_{-a}^{a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx, & f \\text{ even} \\\\ 0, & f \\text{ odd} \\end{cases}",
      },
      authoredExample: {
        prompt: "Find \\(\\int_{-2}^{2} |x - 1|\\,dx\\).",
        steps: [
          "Split at x = 1: \\(\\int_{-2}^{1}(1 - x)\\,dx + \\int_1^2 (x - 1)\\,dx\\).",
          "\\(\\left[x - \\tfrac{x^2}{2}\\right]_{-2}^{1} = \\tfrac{9}{2}\\) and \\(\\left[\\tfrac{x^2}{2} - x\\right]_1^2 = \\tfrac{1}{2}\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_{-1}^{1}(x^2 + x^3)\\,dx\\).",
        steps: ["x³ is odd and gives 0; x² is even: \\(2\\int_0^1 x^2\\,dx\\)."],
        answer: "2/3",
      },
      practiceSet: [
        { prompt: "Find ∫ x|x| dx from −3 to 3.", answer: "0" },
        { prompt: "Find ∫ |x − 1| dx from 0 to 2.", answer: "1" },
      ],
      pyqExampleId: "24a75071-7b96-43d9-95c4-6dfbb5586ea9",
      traps: [
        {
          title: "The odd rule on the wrong interval",
          body: "The cancellation needs limits −a and a. On [0, a] or [−1, 3/2] it does not apply.",
        },
        {
          title: "Dropping the sign of a piece",
          body: "Where the inside is negative, |g(x)| = −g(x). Integrate −g there.",
        },
      ],
    },
  ],
};
