import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Integration by Substitution",
  title: "Integration by Substitution",
  oneLineDefinition:
    "Replace an inner function by t when its derivative is also in the integrand: the integral turns into a table entry in t, and t is put back at the end.",
  whyItMatters:
    "3 questions, each the 2-mark Q25 of its paper: cot x times log(sin x) in 2025, 1/(x + x log x) in March 2026 and sin(tan⁻¹x)/(1 + x²) in April 2026. Each needs one substitution, chosen by spotting the inner function whose derivative is already there.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-inner",
      name: "Put t equal to the inner function",
      intuition:
        "Look inside the integrand for a function sitting inside another one, such as the log inside a power or the angle inside a sine. If its derivative is also a factor of the integrand, call it t: the derivative and dx together become dt, and nothing in x is left.",
      definition:
        "- Choose \\(t = g(x)\\) where \\(g'(x)\\) is a factor of the integrand. Then \\(dt = g'(x)\\,dx\\).\n" +
        "- \\(\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt\\).\n" +
        "- If dt brings a number, balance it: with \\(t = x^2 + 3\\), \\(dt = 2x\\,dx\\), so \\(x\\,dx = \\dfrac{dt}{2}\\).\n" +
        "- Integrate in t, then put \\(t = g(x)\\) back. A 2-mark answer shows the substitution, dt, the integral in t and the answer in x.",
      formula: {
        label: "Substitution",
        latex: "\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt, \\qquad t = g(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\int x\\cos(x^2 + 3)\\,dx\\).",
        steps: [
          "Put \\(t = x^2 + 3\\), so \\(dt = 2x\\,dx\\) and \\(x\\,dx = \\dfrac{dt}{2}\\).",
          "\\(\\int x\\cos(x^2 + 3)\\,dx = \\dfrac{1}{2}\\int \\cos t\\,dt = \\dfrac{1}{2}\\sin t + C\\).",
          "Put t back.",
        ],
        answer: "\\(\\dfrac{1}{2}\\sin(x^2 + 3) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\cos(\\log x)}{x}\\,dx\\).",
        steps: ["Put \\(t = \\log x\\), so \\(dt = \\dfrac{dx}{x}\\) and the integral is \\(\\int \\cos t\\,dt\\)."],
        answer: "\\(\\sin(\\log x) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\tan x\\,\\log(\\cos x)\\,dx\\).",
          answer: "\\(-\\dfrac{1}{2}[\\log(\\cos x)]^2 + C\\)",
        },
        { prompt: "Find \\(\\int \\sqrt{\\tan x}\\,\\sec^2 x\\,dx\\).", answer: "\\(\\dfrac{2}{3}(\\tan x)^{3/2} + C\\)" },
      ],
      pyqExampleId: "31def1a8-76f4-4db3-84a5-cfb9cc9d76ad",
      traps: [
        {
          title: "The answer left in t",
          body: "After \\(t = x^2 + 3\\) the working ends at \\(\\dfrac{1}{2}\\sin t\\), but the question is in x. Write \\(\\dfrac{1}{2}\\sin(x^2 + 3) + C\\), or the last mark is lost.",
        },
        {
          title: "The number that dt brings",
          body: "With \\(t = 5x\\), \\(dt = 5\\,dx\\), so \\(dx = \\dfrac{dt}{5}\\). Forgetting the \\(\\dfrac{1}{5}\\) makes \\(\\int \\cos 5x\\,dx\\) come out as \\(\\sin 5x\\) instead of \\(\\dfrac{1}{5}\\sin 5x\\).",
        },
        {
          title: "A sign from the derivative of cos",
          body: "With \\(t = \\log(\\cos x)\\), \\(dt = \\dfrac{-\\sin x}{\\cos x}\\,dx = -\\tan x\\,dx\\). The minus sign goes in front of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-logfn",
      name: "The top is the derivative of the bottom",
      intuition:
        "When the numerator is the derivative of the denominator, putting t equal to the denominator leaves dt over t, which is a log. Often you first have to take out a common factor to see the pattern.",
      definition:
        "- \\(\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C\\) (put \\(t = f(x)\\)).\n" +
        "- Look for a factor first: \\(x + x\\log x = x(1 + \\log x)\\), and \\(\\dfrac{1}{x}\\) is the derivative of \\(1 + \\log x\\).\n" +
        "- If the top is a number times the derivative, take the number out.\n" +
        "- \\(\\int \\tan x\\,dx = \\log|\\sec x| + C\\) and \\(\\int \\cot x\\,dx = \\log|\\sin x| + C\\) come from this rule.",
      formula: {
        label: "Derivative over function",
        latex: "\\int \\frac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{e^x - e^{-x}}{e^x + e^{-x}}\\,dx\\).",
        steps: [
          "Put \\(t = e^x + e^{-x}\\), so \\(dt = (e^x - e^{-x})\\,dx\\): the top is exactly dt.",
          "\\(\\int \\dfrac{dt}{t} = \\log|t| + C\\).",
          "\\(e^x + e^{-x} > 0\\), so the modulus can be dropped.",
        ],
        answer: "\\(\\log(e^x + e^{-x}) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{1 - \\sin x}{x + \\cos x}\\,dx\\).",
        steps: ["The derivative of \\(x + \\cos x\\) is \\(1 - \\sin x\\), which is the top."],
        answer: "\\(\\log|x + \\cos x| + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{x}{x^2 + 9}\\,dx\\).", answer: "\\(\\dfrac{1}{2}\\log(x^2 + 9) + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{\\sec^2 x}{4 + \\tan x}\\,dx\\).", answer: "\\(\\log|4 + \\tan x| + C\\)" },
      ],
      pyqExampleId: "366dd06c-ed58-4716-a4c1-5a50e8f24d5c",
      traps: [
        {
          title: "One over anything is not a log",
          body: "\\(\\int \\dfrac{dx}{x^2 + 1}\\) is \\(\\tan^{-1}x + C\\), not \\(\\log(x^2 + 1)\\). The log answer needs the derivative of the bottom on top.",
        },
        {
          title: "The half that goes missing",
          body: "In \\(\\int \\dfrac{x}{x^2 + 9}\\,dx\\) the derivative of the bottom is \\(2x\\), so the top is half of it and the answer carries \\(\\dfrac{1}{2}\\).",
        },
        {
          title: "Dropping the modulus",
          body: "\\(\\int \\dfrac{dt}{t} = \\log|t| + C\\). Leave the modulus in unless the expression is always positive, as \\(x^2 + 9\\) is.",
        },
      ],
    },
  ],
};
