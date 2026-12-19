import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Integration by Substitution",
  title: "Integration by Substitution",
  oneLineDefinition:
    "Put t equal to an inner function whose derivative is also in the integrand, so the integral becomes a standard one in t.",
  whyItMatters:
    "22 questions: 5 in 2023, 9 in 2024, 3 in 2025 and 5 in 2026, with 14 MCQs and 8 two-mark answers. Most are the log form (the top is the derivative of the bottom) or a power of a function times its derivative, such as sec⁵x tan x, √(cos x) sin x and sec⁴x. 2023 set dθ/(3 − 4 cos θ) as a 2-mark answer, worked with t = tan(θ/2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-logform",
      name: "When the top is the derivative of the bottom",
      intuition:
        "Differentiate the denominator. If the result is the numerator, or a number times it, the answer is the log of the denominator.",
      definition:
        "- \\(\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C\\) (put \\(t = f(x)\\)).\n" +
        "- A constant multiple is fixed outside: \\(\\int \\dfrac{x}{x^2 + 4}\\,dx = \\dfrac{1}{2}\\log(x^2 + 4) + C\\).\n" +
        "- Four results come from this form: \\(\\int \\tan x\\,dx = \\log|\\sec x| + C\\), \\(\\int \\cot x\\,dx = \\log|\\sin x| + C\\), \\(\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C\\), \\(\\int \\operatorname{cosec} x\\,dx = \\log|\\operatorname{cosec} x - \\cot x| + C\\).\n" +
        "- If the numerator is not yet the derivative, factor or simplify first and look again.",
      formula: {
        label: "The log form",
        latex: "\\int \\frac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{4x^3 + 2x}{x^4 + x^2 + 1}\\,dx\\).",
        steps: [
          "\\(\\dfrac{d}{dx}(x^4 + x^2 + 1) = 4x^3 + 2x\\), which is the numerator.",
          "Put \\(t = x^4 + x^2 + 1\\): \\(\\int \\dfrac{dt}{t} = \\log|t| + C\\).",
          "\\(x^4 + x^2 + 1 > 0\\), so the modulus may be dropped.",
        ],
        answer: "\\(\\log(x^4 + x^2 + 1) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\sec^2 x}{3 + \\tan x}\\,dx\\).",
        steps: ["The derivative of \\(3 + \\tan x\\) is \\(\\sec^2 x\\)."],
        answer: "\\(\\log|3 + \\tan x| + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{e^x}{e^x + 5}\\,dx\\).", answer: "\\(\\log(e^x + 5) + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{2\\sin x\\cos x}{1 + \\sin^2 x}\\,dx\\).", answer: "\\(\\log(1 + \\sin^2 x) + C\\)" },
      ],
      pyqExampleId: "2fa89bbc-fa75-4c8f-a883-371fc2fc4d3c",
      traps: [
        {
          title: "Missing the constant that balances the numerator",
          body: "\\(\\int \\dfrac{dx}{4 - 7x} = -\\dfrac{1}{7}\\log|4 - 7x| + C\\). The derivative of the bottom is \\(-7\\), so \\(-\\dfrac{1}{7}\\) goes in front.",
        },
        {
          title: "sec x does not integrate to log sec x",
          body: "\\(\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C\\). \\(\\log|\\sec x|\\) is the integral of \\(\\tan x\\).",
        },
        {
          title: "Dropping the modulus",
          body: "Write \\(\\log|f(x)|\\). The modulus may go only when \\(f(x)\\) is always positive, as with \\(x^2 + 1\\) or \\(e^x + 2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-powerform",
      name: "A power of a function times its derivative",
      intuition:
        "If one factor is a power of f(x) and the other is f′(x), the substitution t = f(x) leaves a plain power of t.",
      definition:
        "- \\(\\int [f(x)]^n f'(x)\\,dx = \\dfrac{[f(x)]^{n+1}}{n+1} + C\\) for \\(n \\neq -1\\).\n" +
        "- The usual pairs: \\(\\sin x\\) with \\(\\cos x\\); \\(\\tan x\\) with \\(\\sec^2 x\\); \\(\\sec x\\) with \\(\\sec x\\tan x\\); \\(\\log x\\) with \\(\\dfrac{1}{x}\\); \\(\\sin^{-1}x\\) with \\(\\dfrac{1}{\\sqrt{1 - x^2}}\\).\n" +
        "- If the derivative carries a minus sign (the derivative of \\(\\cos x\\) is \\(-\\sin x\\)), the answer carries it too.\n" +
        "- An even power of sec: write \\(\\sec^{2k}x = (1 + \\tan^2 x)^{k-1}\\sec^2 x\\) and put \\(t = \\tan x\\).",
      formula: {
        label: "Power of a function",
        latex: "\\int [f(x)]^n f'(x)\\,dx = \\frac{[f(x)]^{n+1}}{n+1} + C, \\qquad n \\neq -1",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sin^4 x\\cos x\\,dx\\).",
        steps: [
          "Put \\(t = \\sin x\\), so \\(dt = \\cos x\\,dx\\).",
          "\\(\\int t^4\\,dt = \\dfrac{t^5}{5} + C\\).",
        ],
        answer: "\\(\\dfrac{\\sin^5 x}{5} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{(\\tan^{-1}x)^2}{1 + x^2}\\,dx\\).",
        steps: ["Put \\(t = \\tan^{-1}x\\), \\(dt = \\dfrac{dx}{1 + x^2}\\): \\(\\int t^2\\,dt\\)."],
        answer: "\\(\\dfrac{(\\tan^{-1}x)^3}{3} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{(\\log x)^3}{x}\\,dx\\).", answer: "\\(\\dfrac{(\\log x)^4}{4} + C\\)" },
        { prompt: "Find \\(\\int \\tan^3 x\\sec^2 x\\,dx\\).", answer: "\\(\\dfrac{\\tan^4 x}{4} + C\\)" },
      ],
      pyqExampleId: "d1e46b53-5348-4d61-9d59-fc66265b21e2",
      traps: [
        {
          title: "Losing the minus sign of −sin x",
          body: "\\(\\int \\cos^2 x\\sin x\\,dx = -\\dfrac{\\cos^3 x}{3} + C\\), since \\(dt = -\\sin x\\,dx\\) when \\(t = \\cos x\\).",
        },
        {
          title: "Leaving the answer in t",
          body: "A board answer ends in x. Put \\(t = f(x)\\) back before adding C.",
        },
        {
          title: "A root is a power too",
          body: "\\(\\int \\sqrt{\\sin x}\\,\\cos x\\,dx = \\dfrac{2}{3}(\\sin x)^{3/2} + C\\): treat the root as the power \\(\\dfrac{1}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-inner",
      name: "Substituting for an inner function",
      intuition:
        "Look for a function inside another (√x inside cos, x⁴ inside 1 + x⁸, sin⁻¹x inside tan) whose derivative sits elsewhere in the integrand. Name it t.",
      definition:
        "- \\(\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt\\) with \\(t = g(x)\\).\n" +
        "- \\(t = \\sqrt{x}\\) gives \\(\\dfrac{dx}{\\sqrt{x}} = 2\\,dt\\); \\(t = x^2\\) gives \\(x\\,dx = \\dfrac{dt}{2}\\); \\(t = x^4\\) gives \\(x^3\\,dx = \\dfrac{dt}{4}\\), which turns \\(1 + x^8\\) into \\(1 + t^2\\).\n" +
        "- When \\(e^{-x}\\) appears with \\(e^x\\), multiply above and below by \\(e^x\\) first.\n" +
        "- For \\(\\dfrac{1}{a + b\\cos\\theta}\\), put \\(t = \\tan\\dfrac{\\theta}{2}\\): \\(\\cos\\theta = \\dfrac{1 - t^2}{1 + t^2}\\) and \\(d\\theta = \\dfrac{2\\,dt}{1 + t^2}\\).",
      formula: {
        label: "Change of variable",
        latex: "\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt, \\qquad t = g(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{x^2}{1 + x^6}\\,dx\\).",
        steps: [
          "\\(x^6 = (x^3)^2\\). Put \\(t = x^3\\), so \\(dt = 3x^2\\,dx\\).",
          "\\(\\dfrac{1}{3}\\int \\dfrac{dt}{1 + t^2} = \\dfrac{1}{3}\\tan^{-1}t + C\\).",
        ],
        answer: "\\(\\dfrac{1}{3}\\tan^{-1}(x^3) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\sin\\sqrt{x}}{\\sqrt{x}}\\,dx\\).",
        steps: ["Put \\(t = \\sqrt{x}\\): \\(\\int 2\\sin t\\,dt = -2\\cos t\\)."],
        answer: "\\(-2\\cos\\sqrt{x} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{e^{\\tan^{-1}x}}{1 + x^2}\\,dx\\).", answer: "\\(e^{\\tan^{-1}x} + C\\)" },
        { prompt: "Find \\(\\int 2x\\,e^{x^2}\\,dx\\).", answer: "\\(e^{x^2} + C\\)" },
      ],
      pyqExampleId: "e60526bf-ff49-4171-a05f-334552b4c274",
      traps: [
        {
          title: "Forgetting the number that dt brings",
          body: "With \\(t = x^4\\), \\(x^3\\,dx = \\dfrac{dt}{4}\\). Missing the quarter gives four times the right answer, and that option is always offered.",
        },
        {
          title: "The 2 in the half-angle substitution",
          body: "\\(d\\theta = \\dfrac{2\\,dt}{1 + t^2}\\) when \\(t = \\tan\\dfrac{\\theta}{2}\\). Dropping the 2 halves the whole answer.",
        },
        {
          title: "Changing only part of the integrand",
          body: "After the substitution no x may remain. If one is left over, the choice of t was wrong or the dx was not converted.",
        },
      ],
    },
  ],
};
