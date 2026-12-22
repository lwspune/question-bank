import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_PARTICULAR_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Some Particular Functions",
  title: "The Particular Integrals: Quotient and Root Forms",
  oneLineDefinition:
    "Complete the square, or substitute, until the integrand is one of the book's particular forms: one over a sum or difference of squares, one over its square root, or the square root itself.",
  whyItMatters:
    "9 questions, the most of any page here: two in 2023, three in 2025 and four in 2026. Five end in a root form after completing the square or a substitution (1/√((x − a)(x − b)) for 4 marks in 2025), two use the root of a quadratic (√(3 − 2x − x²) for 2 marks in 2025 and again for 4 marks in 2026), one has a linear numerator over a quadratic (2025, 3 marks), and one is x²/(1 − x⁶) (2026, 2 marks). Three of them come straight from NCERT's Exercise 7.4.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-rootforms",
      name: "One over the root of a quadratic",
      intuition:
        "Under the root sits a quadratic. Completing the square turns it into (something)² plus or minus a number, and that is one of three root forms. The sign of the x² term tells you which: a positive x² ends in a log, a negative x² ends in sin⁻¹.",
      definition:
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 - a^2}} = \\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- Complete the square: \\(x^2 + px + q = \\left(x + \\dfrac{p}{2}\\right)^2 + q - \\dfrac{p^2}{4}\\). If x² has a minus sign, take the minus out first.\n" +
        "- If x² has a coefficient k, take \\(\\sqrt{k}\\) out of the root before completing the square.\n" +
        "- A product such as \\((x - a)(x - b)\\) under the root is multiplied out first.",
      formula: {
        label: "The three root forms",
        latex:
          "\\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\log\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C, \\qquad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 + 6x + 13}}\\).",
        steps: [
          "Complete the square: \\(x^2 + 6x + 13 = (x + 3)^2 + 4 = (x + 3)^2 + 2^2\\).",
          "This is the \\(\\sqrt{t^2 + a^2}\\) form with \\(t = x + 3\\), \\(a = 2\\).",
          "\\(\\int \\dfrac{dx}{\\sqrt{(x + 3)^2 + 2^2}} = \\log\\left|x + 3 + \\sqrt{(x + 3)^2 + 4}\\right| + C\\).",
        ],
        answer: "\\(\\log\\left|x + 3 + \\sqrt{x^2 + 6x + 13}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{5 - 4x - x^2}}\\).",
        steps: [
          "\\(5 - 4x - x^2 = 9 - (x^2 + 4x + 4) = 3^2 - (x + 2)^2\\).",
          "The \\(\\sqrt{a^2 - t^2}\\) form with \\(t = x + 2\\), \\(a = 3\\).",
        ],
        answer: "\\(\\sin^{-1}\\left(\\dfrac{x + 2}{3}\\right) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 - 8x + 7}}\\).",
          answer: "\\(\\log\\left|x - 4 + \\sqrt{x^2 - 8x + 7}\\right| + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{6x - x^2 - 5}}\\).",
          answer: "\\(\\sin^{-1}\\left(\\dfrac{x - 3}{2}\\right) + C\\)",
        },
      ],
      pyqExampleId: "181712fd-e02a-42a1-809d-a82a67b0f863",
      traps: [
        {
          title: "Reaching for sin⁻¹ when x² is positive",
          body: "\\(\\sqrt{x^2 + 2x - 3} = \\sqrt{(x + 1)^2 - 2^2}\\) is a log form. sin⁻¹ belongs only to \\(\\sqrt{a^2 - t^2}\\), where the x² term is negative.",
        },
        {
          title: "Half the coefficient of x",
          body: "To complete the square in \\(x^2 - 10x\\), use half of 10: \\(x^2 - 10x = (x - 5)^2 - 25\\). Using 10 itself, or forgetting to subtract 25, spoils every later line.",
        },
        {
          title: "A number in front of x²",
          body: "\\(\\sqrt{4x^2 + 9} = 2\\sqrt{x^2 + \\frac{9}{4}}\\), so \\(\\int \\dfrac{dx}{\\sqrt{4x^2 + 9}}\\) has \\(\\dfrac{1}{2}\\) in front. Leaving the 4 inside gives a wrong form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-subtostd",
      name: "A substitution that lands on a standard form",
      intuition:
        "Some integrands hide a standard form behind a change of variable. If a function sits next to its own derivative (x² beside x³, sec²x beside tan x, eˣ beside e²ˣ), put t equal to that function, and the integral becomes one of the book's quotient or root forms in t.",
      definition:
        "- Spot the pair: \\(x^2\\,dx\\) with \\(x^3\\), \\(x^3\\,dx\\) with \\(x^4\\), \\(\\sec^2 x\\,dx\\) with \\(\\tan x\\), \\(\\cos x\\,dx\\) with \\(\\sin x\\), \\(e^x\\,dx\\) with \\(e^x\\).\n" +
        "- Put \\(t\\) = the function, write \\(dt\\), and adjust the number: \\(t = x^3\\) gives \\(x^2\\,dx = \\dfrac{dt}{3}\\).\n" +
        "- Then use one of the quotient forms: \\(\\int \\dfrac{dt}{t^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{t}{a}\\), \\(\\int \\dfrac{dt}{t^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{t - a}{t + a}\\right|\\), \\(\\int \\dfrac{dt}{a^2 - t^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + t}{a - t}\\right|\\), or a root form.\n" +
        "- Write the answer back in x at the end.",
      formula: {
        label: "The three quotient forms",
        latex:
          "\\int \\frac{dt}{t^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{t}{a}, \\quad \\int \\frac{dt}{t^2 - a^2} = \\frac{1}{2a}\\log\\left|\\frac{t - a}{t + a}\\right|, \\quad \\int \\frac{dt}{a^2 - t^2} = \\frac{1}{2a}\\log\\left|\\frac{a + t}{a - t}\\right|",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{e^x}{\\sqrt{e^{2x} - 9}}\\,dx\\).",
        steps: [
          "Put \\(t = e^x\\), so \\(dt = e^x\\,dx\\) and \\(e^{2x} = t^2\\).",
          "\\(\\int \\dfrac{dt}{\\sqrt{t^2 - 3^2}} = \\log\\left|t + \\sqrt{t^2 - 9}\\right| + C\\).",
          "Back in x: \\(t = e^x\\).",
        ],
        answer: "\\(\\log\\left|e^x + \\sqrt{e^{2x} - 9}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\cos x}{\\sin^2 x + 16}\\,dx\\).",
        steps: [
          "Put \\(t = \\sin x\\), \\(dt = \\cos x\\,dx\\): \\(\\int \\dfrac{dt}{t^2 + 4^2} = \\dfrac{1}{4}\\tan^{-1}\\dfrac{t}{4}\\).",
        ],
        answer: "\\(\\dfrac{1}{4}\\tan^{-1}\\left(\\dfrac{\\sin x}{4}\\right) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{x}{x^4 + 25}\\,dx\\).",
          answer: "\\(\\dfrac{1}{10}\\tan^{-1}\\left(\\dfrac{x^2}{5}\\right) + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{x^3}{16 - x^8}\\,dx\\).",
          answer: "\\(\\dfrac{1}{32}\\log\\left|\\dfrac{4 + x^4}{4 - x^4}\\right| + C\\)",
        },
      ],
      pyqExampleId: "8ee009e6-5bc1-4cfa-b864-54db52bde11c",
      traps: [
        {
          title: "Losing the number from dt",
          body: "With \\(t = x^4\\), \\(dt = 4x^3\\,dx\\), so \\(x^3\\,dx = \\dfrac{dt}{4}\\). Forgetting the \\(\\dfrac{1}{4}\\) makes the whole answer four times too big.",
        },
        {
          title: "Using the square instead of its root",
          body: "In \\(t^2 + 49\\), the a of the formula is 7, not 49. Write the constant as a square before you read off a.",
        },
        {
          title: "Mixing up the two log forms",
          body: "\\(t^2 - a^2\\) gives \\(\\log\\left|\\dfrac{t - a}{t + a}\\right|\\); \\(a^2 - t^2\\) gives \\(\\log\\left|\\dfrac{a + t}{a - t}\\right|\\). Check which term comes first before you write the bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-linnum",
      name: "A linear numerator over a quadratic",
      intuition:
        "If the top were exactly the derivative of the bottom, the answer would be a log. So rewrite the top as some multiple of that derivative plus a leftover number. The multiple gives the log, and the leftover number is a plain quotient form.",
      definition:
        "- For \\(\\int \\dfrac{px + q}{ax^2 + bx + c}\\,dx\\), write \\(px + q = A\\dfrac{d}{dx}(ax^2 + bx + c) + B = A(2ax + b) + B\\).\n" +
        "- Find A by matching the x terms, then B by matching the numbers.\n" +
        "- The A part: \\(A\\int \\dfrac{2ax + b}{ax^2 + bx + c}\\,dx = A\\log|ax^2 + bx + c|\\).\n" +
        "- The B part: complete the square in the denominator and use a quotient form.\n" +
        "- If the quadratic has no real roots it is always positive, and the modulus may be dropped.",
      formula: {
        label: "Splitting the numerator",
        latex: "px + q = A(2ax + b) + B",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{3x + 1}{x^2 + 2x + 5}\\,dx\\).",
        steps: [
          "The derivative of the denominator is \\(2x + 2\\). Match: \\(3x + 1 = \\dfrac{3}{2}(2x + 2) - 2\\).",
          "\\(\\dfrac{3}{2}\\int \\dfrac{2x + 2}{x^2 + 2x + 5}\\,dx = \\dfrac{3}{2}\\log(x^2 + 2x + 5)\\).",
          "\\(-2\\int \\dfrac{dx}{(x + 1)^2 + 2^2} = -2 \\cdot \\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2}\\).",
        ],
        answer: "\\(\\dfrac{3}{2}\\log(x^2 + 2x + 5) - \\tan^{-1}\\left(\\dfrac{x + 1}{2}\\right) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x + 4}{x^2 + 6x + 10}\\,dx\\).",
        steps: [
          "\\(x + 4 = \\dfrac{1}{2}(2x + 6) + 1\\), and \\(x^2 + 6x + 10 = (x + 3)^2 + 1\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\log(x^2 + 6x + 10) + \\tan^{-1}(x + 3) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{2x - 1}{x^2 - x + 7}\\,dx\\).",
          answer: "\\(\\log(x^2 - x + 7) + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{4x + 5}{x^2 + 4x + 8}\\,dx\\).",
          answer: "\\(2\\log(x^2 + 4x + 8) - \\dfrac{3}{2}\\tan^{-1}\\left(\\dfrac{x + 2}{2}\\right) + C\\)",
        },
      ],
      pyqExampleId: "fdd66f37-f8d8-492f-a276-e2b2936637e4",
      traps: [
        {
          title: "Finding A and forgetting B",
          body: "In \\(\\dfrac{5x + 3}{x^2 + 1}\\), \\(A = \\dfrac{5}{2}\\) gives \\(\\dfrac{5}{2}\\log(x^2 + 1)\\), but the 3 is still there: it adds \\(3\\tan^{-1}x\\). Check that \\(A(2ax + b) + B\\) gives back the whole numerator.",
        },
        {
          title: "The 1/a in front of tan⁻¹",
          body: "\\(\\int \\dfrac{dx}{(x + 1)^2 + 9} = \\dfrac{1}{3}\\tan^{-1}\\dfrac{x + 1}{3}\\). Writing only \\(\\tan^{-1}\\dfrac{x + 1}{3}\\) drops the factor \\(\\dfrac{1}{3}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-rootquad",
      name: "The square root of a quadratic",
      intuition:
        "When the root is on top, the answer has two parts: half the variable times the root, plus a² over 2 times the form that matches. NCERT gets these three results by parts. First check whether the quadratic is a perfect square: then the root is just a linear expression.",
      definition:
        "- \\(\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- \\(\\int \\sqrt{x^2 + a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 + a^2} + \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\).\n" +
        "- \\(\\int \\sqrt{x^2 - a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\).\n" +
        "- For a general quadratic, complete the square and put \\(t\\) = the bracket; in the answer write the root back as the original quadratic.\n" +
        "- If the quadratic is a perfect square, \\(\\sqrt{(x + k)^2} = |x + k|\\): integrate the linear term directly.",
      formula: {
        label: "Root of a² − x²",
        latex: "\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sqrt{8 + 2x - x^2}\\,dx\\).",
        steps: [
          "\\(8 + 2x - x^2 = 9 - (x^2 - 2x + 1) = 3^2 - (x - 1)^2\\).",
          "Use the \\(\\sqrt{a^2 - t^2}\\) result with \\(t = x - 1\\), \\(a = 3\\).",
          "\\(\\dfrac{x - 1}{2}\\sqrt{9 - (x - 1)^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x - 1}{3} + C\\).",
        ],
        answer: "\\(\\dfrac{x - 1}{2}\\sqrt{8 + 2x - x^2} + \\dfrac{9}{2}\\sin^{-1}\\left(\\dfrac{x - 1}{3}\\right) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sqrt{x^2 + 4x + 13}\\,dx\\).",
        steps: [
          "\\(x^2 + 4x + 13 = (x + 2)^2 + 3^2\\): the \\(\\sqrt{t^2 + a^2}\\) result with \\(t = x + 2\\), \\(a = 3\\).",
        ],
        answer:
          "\\(\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 13} + \\dfrac{9}{2}\\log\\left|x + 2 + \\sqrt{x^2 + 4x + 13}\\right| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\sqrt{25 - x^2}\\,dx\\).",
          answer: "\\(\\dfrac{x}{2}\\sqrt{25 - x^2} + \\dfrac{25}{2}\\sin^{-1}\\dfrac{x}{5} + C\\)",
        },
        {
          prompt: "Find \\(\\int \\sqrt{4x^2 + 4x + 1}\\,dx\\) for \\(x \\ge -\\dfrac{1}{2}\\).",
          answer: "\\(\\dfrac{(2x + 1)^2}{4} + C\\)",
        },
      ],
      pyqExampleId: "4572ec80-0fb8-4df4-8a18-5ad13f09cb62",
      traps: [
        {
          title: "The sign before the log",
          body: "\\(\\sqrt{x^2 - a^2}\\) has a minus before its log term and \\(\\sqrt{x^2 + a^2}\\) has a plus. Mixing them up costs the last mark.",
        },
        {
          title: "a instead of a² over 2",
          body: "The second term carries \\(\\dfrac{a^2}{2}\\). With \\(a = 5\\) that is \\(\\dfrac{25}{2}\\), not \\(\\dfrac{5}{2}\\).",
        },
        {
          title: "Missing a perfect square",
          body: "\\(x^2 - 6x + 9 = (x - 3)^2\\), so its root is \\(|x - 3|\\). Spot this before using a long formula: the answer is \\(\\dfrac{(x - 3)^2}{2} + C\\) for \\(x \\ge 3\\).",
        },
      ],
    },
  ],
};
