import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Integration as the Inverse of Differentiation",
  title: "Standard Integrals: Integration as Anti-differentiation",
  oneLineDefinition:
    "To integrate f(x), find a function whose derivative is f(x) and add a constant C: every integral in this chapter starts from this table.",
  whyItMatters:
    "20 questions, 19 of them MCQs: 9 in 2023, 2 in 2024, 7 in 2025 and 2 in 2026. 2023 asked the sin, cos, sec² and sec tan forms with an angle ax five times; 2025 asked integrands that must be tidied first, such as e^(2 log x), 1/e^(−x) and tan(tan⁻¹x). The one written answer (2024) rationalises 1/(√(x + 1) + √(x + 2)).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-powers",
      name: "The power rule, after tidying the integrand",
      intuition:
        "Integration runs differentiation backwards: ask which function has this derivative. Most one-mark items become a sum of powers of x once the integrand is expanded, divided or cancelled.",
      definition:
        "- \\(\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\) for \\(n \\neq -1\\), and \\(\\int \\dfrac{dx}{x} = \\log|x| + C\\).\n" +
        "- A constant factor comes outside, and a sum is integrated term by term.\n" +
        "- Never integrate a product or a quotient piece by piece: expand a product, divide when the top's degree is not lower, factor and cancel, rationalise a sum of square roots.\n" +
        "- \\(\\int \\dfrac{dx}{ax + b} = \\dfrac{1}{a}\\log|ax + b| + C\\).",
      formula: {
        label: "The power rule",
        latex: "\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C, \\qquad n \\neq -1",
      },
      authoredExample: {
        prompt: "Find \\(\\int (2x + 1)(x - 3)\\,dx\\).",
        steps: [
          "Expand first: \\((2x + 1)(x - 3) = 2x^2 - 5x - 3\\).",
          "Integrate term by term: \\(\\dfrac{2x^3}{3} - \\dfrac{5x^2}{2} - 3x + C\\).",
        ],
        answer: "\\(\\dfrac{2x^3}{3} - \\dfrac{5x^2}{2} - 3x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x^2 - 16}{x + 4}\\,dx\\).",
        steps: ["\\(x^2 - 16 = (x - 4)(x + 4)\\), so the integrand is \\(x - 4\\)."],
        answer: "\\(\\dfrac{x^2}{2} - 4x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int 6x^2(x + 1)\\,dx\\).", answer: "\\(\\dfrac{3x^4}{2} + 2x^3 + C\\)" },
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x + 3} + \\sqrt{x}}\\).",
          answer: "\\(\\dfrac{2}{9}\\left[(x + 3)^{3/2} - x^{3/2}\\right] + C\\)",
        },
      ],
      pyqExampleId: "83ddf16d-a5ff-456a-bee9-7b9cb0e9bac4",
      traps: [
        {
          title: "Integrating a product factor by factor",
          body: "\\(\\int f(x)g(x)\\,dx\\) is not \\(\\int f \\cdot \\int g\\). Expand \\(x(3x^2 + 1)\\) to \\(3x^3 + x\\) before integrating.",
        },
        {
          title: "Using the power rule at n = −1",
          body: "\\(\\int x^{-1}\\,dx\\) is \\(\\log|x| + C\\). The power rule would divide by zero.",
        },
        {
          title: "Losing the 1/a of a linear denominator",
          body: "\\(\\int \\dfrac{dx}{5 - 2x} = -\\dfrac{1}{2}\\log|5 - 2x| + C\\). The minus sign and the half both come from the derivative of \\(5 - 2x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-trigstd",
      name: "Trigonometric integrals with an angle ax",
      intuition:
        "Each trigonometric derivative read backwards gives an integral. When the angle is ax, the chain rule put a factor a in the derivative, so the integral needs 1/a.",
      definition:
        "- \\(\\int \\sin ax\\,dx = -\\dfrac{1}{a}\\cos ax + C\\) and \\(\\int \\cos ax\\,dx = \\dfrac{1}{a}\\sin ax + C\\).\n" +
        "- \\(\\int \\sec^2 ax\\,dx = \\dfrac{1}{a}\\tan ax + C\\) and \\(\\int \\operatorname{cosec}^2 ax\\,dx = -\\dfrac{1}{a}\\cot ax + C\\).\n" +
        "- \\(\\int \\sec ax\\tan ax\\,dx = \\dfrac{1}{a}\\sec ax + C\\) and \\(\\int \\operatorname{cosec} ax\\cot ax\\,dx = -\\dfrac{1}{a}\\operatorname{cosec} ax + C\\).\n" +
        "- When a is a fraction such as \\(\\dfrac{p}{q}\\), the factor in front is \\(\\dfrac{q}{p}\\).",
      formula: {
        label: "The angle ax rule",
        latex: "\\int f(ax)\\,dx = \\frac{1}{a}F(ax) + C \\quad \\text{where } F' = f",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\left(6\\sin 3x + \\sec^2\\dfrac{x}{2}\\right)dx\\).",
        steps: [
          "\\(\\int 6\\sin 3x\\,dx = 6 \\cdot \\left(-\\dfrac{1}{3}\\cos 3x\\right) = -2\\cos 3x\\).",
          "\\(\\int \\sec^2\\dfrac{x}{2}\\,dx = 2\\tan\\dfrac{x}{2}\\).",
        ],
        answer: "\\(-2\\cos 3x + 2\\tan\\dfrac{x}{2} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\operatorname{cosec}^2 5x\\,dx\\).",
        steps: ["The derivative of \\(\\cot 5x\\) is \\(-5\\operatorname{cosec}^2 5x\\)."],
        answer: "\\(-\\dfrac{1}{5}\\cot 5x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int 12\\sec 4x\\tan 4x\\,dx\\).", answer: "\\(3\\sec 4x + C\\)" },
        { prompt: "Find \\(\\int (3\\sin x - 2\\cos x)\\,dx\\).", answer: "\\(-3\\cos x - 2\\sin x + C\\)" },
      ],
      pyqExampleId: "02811b24-07d5-4d9f-a37c-0b6adbe70581",
      traps: [
        {
          title: "Multiplying by a instead of dividing",
          body: "\\(\\int \\sin\\dfrac{2x}{3}\\,dx = -\\dfrac{3}{2}\\cos\\dfrac{2x}{3} + C\\). The option with \\(\\dfrac{2}{3}\\) in front is the derivative's factor, not the integral's.",
        },
        {
          title: "The sign of the sine integral",
          body: "The integral of \\(\\sin x\\) is \\(-\\cos x\\), because the derivative of \\(\\cos x\\) is \\(-\\sin x\\). The cosine integral has no minus sign.",
        },
        {
          title: "sec x tan x integrates to sec x",
          body: "\\(\\int \\sec x\\tan x\\,dx = \\sec x + C\\), not \\(\\tan x\\). Only \\(\\sec^2 x\\) gives \\(\\tan x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-expsimplify",
      name: "Exponentials, and integrands to simplify first",
      intuition:
        "Several Bihar MCQs look hard only until one law of logs or indices turns the integrand into eˣ, aˣ or a plain power of x.",
      definition:
        "- \\(\\int e^x\\,dx = e^x + C\\), \\(\\int e^{ax}\\,dx = \\dfrac{1}{a}e^{ax} + C\\) and \\(\\int a^x\\,dx = \\dfrac{a^x}{\\log a} + C\\).\n" +
        "- \\(e^{\\log u} = u\\), so \\(e^{k\\log x} = x^k\\); and \\(\\dfrac{1}{e^{-x}} = e^x\\).\n" +
        "- A number such as \\(e^3\\) or \\(\\log 5\\) is a constant: it stays outside.\n" +
        "- \\(\\tan(\\tan^{-1}x) = x\\) for every real x, and \\(\\cos(\\cos^{-1}x) = x\\) for \\(-1 \\le x \\le 1\\).",
      formula: {
        label: "The exponential with base a",
        latex: "\\int a^x\\,dx = \\frac{a^x}{\\log a} + C, \\qquad a > 0,\\ a \\neq 1",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\left(5^x + \\dfrac{1}{e^{-2x}}\\right)dx\\).",
        steps: [
          "\\(\\dfrac{1}{e^{-2x}} = e^{2x}\\).",
          "\\(\\int 5^x\\,dx = \\dfrac{5^x}{\\log 5}\\) and \\(\\int e^{2x}\\,dx = \\dfrac{e^{2x}}{2}\\).",
        ],
        answer: "\\(\\dfrac{5^x}{\\log 5} + \\dfrac{e^{2x}}{2} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int 3^{x+2}\\,dx\\).",
        steps: ["\\(3^{x+2} = 9 \\cdot 3^x\\), and \\(\\int 9 \\cdot 3^x\\,dx = \\dfrac{9 \\cdot 3^x}{\\log 3}\\)."],
        answer: "\\(\\dfrac{3^{x+2}}{\\log 3} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\cos(\\cos^{-1}x)\\,dx\\) for \\(-1 \\le x \\le 1\\).", answer: "\\(\\dfrac{x^2}{2} + C\\)" },
        { prompt: "Find \\(\\int e^{\\log(x^2 + 1)}\\,dx\\).", answer: "\\(\\dfrac{x^3}{3} + x + C\\)" },
      ],
      pyqExampleId: "ba3975e7-1aff-47b6-b8b3-1cc9c4b1557f",
      traps: [
        {
          title: "Treating aˣ as a power of x",
          body: "\\(\\int 7^x\\,dx\\) is \\(\\dfrac{7^x}{\\log 7} + C\\), not \\(\\dfrac{7^{x+1}}{x + 1}\\). The power rule needs x in the base, not in the index.",
        },
        {
          title: "Reading e^(k log x) as e^(kx)",
          body: "\\(e^{3\\log x} = e^{\\log x^3} = x^3\\). It is a power of x, so its integral is \\(\\dfrac{x^4}{4} + C\\).",
        },
        {
          title: "Dividing by the constant",
          body: "In \\(\\int e^2 \\cdot e^x\\,dx\\) the \\(e^2\\) is a number: the answer is \\(e^{x+2} + C\\). Nothing is divided by 2.",
        },
      ],
    },
  ],
};
