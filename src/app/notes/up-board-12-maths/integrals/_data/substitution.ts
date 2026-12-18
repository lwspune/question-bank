import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Integration by Substitution",
  title: "Integration by Substitution",
  oneLineDefinition:
    "If the integrand contains a function g(x) together with its derivative g′(x), put t = g(x) and the integral becomes a simpler one in t.",
  whyItMatters:
    "11 questions: 4 each in 2023 and 2024, 2 in 2025 and 1 in 2026. Six are one-line substitutions where the inner function's derivative sits outside: x²e^(x³) (2024), x³e^(x⁴) (2025), x² sin(x³) (2023), x² tan(x³ + 2) (2026), tan⁴x sec²x (2023) and sin(tan⁻¹x)/(1 + x²) (2024). One integral, sec²2x/(cot x − tan x)², came in 2023, 2024 and 2025, and needs simplifying first. sin x/sin(x + a) came in 2024, and √cot x + √tan x in 2023 (it is taught on the Integrals of Some Particular Functions page).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-sub",
      name: "Substituting the inner function",
      intuition:
        "Substitution is the chain rule run backwards. When one function sits inside another and the inside's derivative multiplies the whole thing, that inside function is the new variable.",
      definition:
        "- Put \\(t = g(x)\\), so \\(dt = g'(x)\\,dx\\).\n" +
        "- Adjust constants: if \\(x^2\\,dx\\) appears and \\(t = x^3\\), then \\(x^2\\,dx = \\tfrac{1}{3}\\,dt\\).\n" +
        "- Integrate in t, then put \\(g(x)\\) back.\n" +
        "- Two results used often: \\(\\int \\tan x\\,dx = \\log|\\sec x|\\) and \\(\\int \\cot x\\,dx = \\log|\\sin x|\\).",
      formula: {
        label: "Substitution",
        latex: "\\int f(g(x))\\,g'(x)\\,dx = \\int f(t)\\,dt, \\qquad t = g(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\int x\\cos(x^2)\\,dx\\).",
        steps: [
          "\\(t = x^2\\), \\(dt = 2x\\,dx\\), so \\(x\\,dx = \\tfrac{1}{2}dt\\).",
          "\\(\\tfrac{1}{2}\\int \\cos t\\,dt = \\tfrac{1}{2}\\sin t\\).",
        ],
        answer: "½ sin(x²) + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\sec^2 x}{1 + \\tan x}\\,dx\\).",
        steps: ["\\(t = 1 + \\tan x\\), \\(dt = \\sec^2 x\\,dx\\): \\(\\int \\dfrac{dt}{t}\\)."],
        answer: "log|1 + tan x| + C",
      },
      practiceSet: [
        { prompt: "Find ∫ x e^(x²) dx.", answer: "½ e^(x²) + C" },
        { prompt: "Find ∫ cos x sin⁵x dx.", answer: "sin⁶x/6 + C" },
      ],
      pyqExampleId: "7184d0b3-98cf-4b4f-96bb-47baf7344de3",
      traps: [
        {
          title: "dx left unconverted",
          body: "With t = x³, dx is not dt. Replace x² dx by dt/3; an x left over means the substitution was the wrong one.",
        },
        {
          title: "Answer left in t",
          body: "Put g(x) back in place of t before writing + C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-sub-trig",
      name: "Simplify first, then substitute",
      intuition:
        "Some integrands hide the function-and-derivative pair until they are simplified. A trigonometric identity, or writing x as (x + a) − a, turns them into the one-line form.",
      definition:
        "- \\(\\cot x - \\tan x = \\dfrac{\\cos^2 x - \\sin^2 x}{\\sin x\\cos x} = 2\\cot 2x\\).\n" +
        "- For \\(\\dfrac{\\sin x}{\\sin(x + a)}\\): put \\(x + a = t\\). Then \\(\\sin x = \\sin(t - a) = \\sin t\\cos a - \\cos t\\sin a\\), and the integrand splits into a constant and a cot.\n" +
        "- After simplifying, look again for a function and its derivative: \\(\\tan^n u\\,\\sec^2 u\\) needs \\(t = \\tan u\\), with \\(dt = u'\\sec^2 u\\,dx\\).",
      formula: {
        label: "Identities that unlock the substitution",
        latex: "\\cot x - \\tan x = 2\\cot 2x, \\qquad \\sin(t - a) = \\sin t\\cos a - \\cos t\\sin a",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{\\cos x}{\\cos(x - a)}\\,dx\\).",
        steps: [
          "Put \\(x - a = t\\): \\(\\cos x = \\cos(t + a) = \\cos t\\cos a - \\sin t\\sin a\\).",
          "The integrand is \\(\\cos a - \\sin a\\tan t\\), so the integral is \\(t\\cos a + \\sin a\\log|\\cos t|\\).",
          "Put \\(t = x - a\\) back; the constant \\(-a\\cos a\\) joins C.",
        ],
        answer: "x cos a + sin a log|cos(x − a)| + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\tan^2 x\\sec^2 x\\,dx\\).",
        steps: ["\\(t = \\tan x\\): \\(\\int t^2\\,dt\\)."],
        answer: "tan³x/3 + C",
      },
      practiceSet: [
        { prompt: "Find ∫ dx/(cot x − tan x).", answer: "¼ log|sec 2x| + C" },
        { prompt: "Find ∫ sin(x − a)/sin x dx.", answer: "x cos a − sin a log|sin x| + C" },
      ],
      pyqExampleId: "cffb11c5-c8c9-4883-98fe-4ca846e886b5",
      traps: [
        {
          title: "Splitting a sine of a sum",
          body: "sin x / sin(x + a) does not split as a fraction. Shift the variable first so that the denominator is a single sine.",
        },
        {
          title: "The 2 in 2x",
          body: "With t = tan 2x, dt = 2 sec²2x dx. Divide the 2 out, or the answer is twice too big.",
        },
      ],
    },
  ],
};
