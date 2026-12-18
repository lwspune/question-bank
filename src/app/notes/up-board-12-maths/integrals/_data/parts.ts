import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts",
  oneLineDefinition:
    "∫u v dx = u∫v dx − ∫(u′∫v dx) dx; choose u in the order inverse trigonometric, log, algebraic, trigonometric, exponential, so that the second integral is simpler.",
  whyItMatters:
    "14 questions: 3 in 2023, 5 in 2024, 2 in 2025 and 4 in 2026. Most take one step: x eˣ, x e⁻ˣ, x sin x and x cos x as MCQs, log x three times (twice in 2024, and in 2025 as an MCQ for the missing term), and x log x in 2025 and 2026. Two are longer: sin⁻¹(2x/(1 + x²)) in 2023 and x sin⁻¹x/√(1 − x²) in 2026. Three are the eˣ[f(x) + f′(x)] form: eˣ(tan⁻¹x + 1/(1 + x²)) in 2024, eˣ(1 + sin x)/(1 + cos x) in 2026, and log(log x) + 1/(log x)² in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-parts",
      name: "Integration by parts",
      intuition:
        "By parts is the product rule integrated. Take as u the factor that gets simpler when differentiated (a log, an inverse trigonometric function, a power of x) and integrate the other.",
      definition:
        "- \\(\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(u'\\int v\\,dx\\right)dx\\).\n" +
        "- **ILATE** order for choosing u: Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, Exponential.\n" +
        "- A lone \\(\\log x\\) or \\(\\tan^{-1}x\\): take \\(v = 1\\).\n" +
        "- Simplify an inverse trigonometric expression with a substitution first: \\(x = \\tan\\theta\\) turns \\(\\sin^{-1}\\dfrac{2x}{1 + x^2}\\) into \\(2\\theta\\), and \\(x = \\sin\\theta\\) clears \\(\\dfrac{\\sin^{-1}x}{\\sqrt{1 - x^2}}\\).",
      formula: {
        label: "By parts",
        latex: "\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(\\frac{du}{dx}\\int v\\,dx\\right)dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int x^2\\log x\\,dx\\).",
        steps: [
          "u = log x, v = x²: \\(\\dfrac{x^3}{3}\\log x - \\int \\dfrac{1}{x}\\cdot\\dfrac{x^3}{3}\\,dx\\).",
          "\\(\\dfrac{x^3}{3}\\log x - \\dfrac{x^3}{9}\\).",
        ],
        answer: "(x³/3) log x − x³/9 + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int x e^{2x}\\,dx\\).",
        steps: ["u = x: \\(\\dfrac{x}{2}e^{2x} - \\int \\dfrac{1}{2}e^{2x}\\,dx\\)."],
        answer: "(x/2)e^(2x) − e^(2x)/4 + C",
      },
      practiceSet: [
        { prompt: "Find ∫ tan⁻¹x dx.", answer: "x tan⁻¹x − ½ log(1 + x²) + C" },
        { prompt: "Find ∫ x sec²x dx.", answer: "x tan x − log|sec x| + C" },
      ],
      pyqExampleId: "584bd4ae-f8bc-41e1-ac6a-a109f25b2e58",
      traps: [
        {
          title: "u = eˣ or sin x",
          body: "Then the power of x never goes away. Follow ILATE: the algebraic factor is u, the exponential or trigonometric factor is v.",
        },
        {
          title: "The sign of the second term",
          body: "The second integral is subtracted. In ∫x sin x dx that gives −x cos x + sin x; writing −x cos x − sin x is a sign slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-exf",
      name: "eˣ[f(x) + f′(x)]",
      intuition:
        "The derivative of eˣf(x) is eˣ[f(x) + f′(x)]. So when the bracket is a function plus its own derivative, the answer is eˣ times that function. The skill is spotting which term is f.",
      definition:
        "- \\(\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C\\).\n" +
        "- Split the bracket into a function and its derivative: \\(\\tan^{-1}x\\) pairs with \\(\\dfrac{1}{1 + x^2}\\), \\(\\dfrac{1}{x}\\) with \\(-\\dfrac{1}{x^2}\\).\n" +
        "- Trigonometric brackets need half-angles: \\(1 + \\cos x = 2\\cos^2\\tfrac{x}{2}\\) and \\(\\sin x = 2\\sin\\tfrac{x}{2}\\cos\\tfrac{x}{2}\\).\n" +
        "- A bracket in log x: put \\(x = e^t\\), so \\(dx = e^t\\,dt\\), and the same form appears in t.",
      formula: {
        label: "The eˣ shortcut",
        latex: "\\int e^x\\left[f(x) + f'(x)\\right]dx = e^x f(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^x\\left(\\dfrac{1}{x} - \\dfrac{1}{x^2}\\right)dx\\).",
        steps: ["f(x) = 1/x has \\(f'(x) = -\\dfrac{1}{x^2}\\), so the bracket is \\(f + f'\\)."],
        answer: "eˣ/x + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^x(\\sin x + \\cos x)\\,dx\\).",
        steps: ["f = sin x, f′ = cos x."],
        answer: "eˣ sin x + C",
      },
      practiceSet: [
        { prompt: "Find ∫ eˣ(x + 1) dx.", answer: "x eˣ + C" },
        { prompt: "Find ∫ eˣ(log x + 1/x) dx.", answer: "eˣ log x + C" },
      ],
      pyqExampleId: "0b4fb76e-5beb-4985-8edb-9bef60ffcb02",
      traps: [
        {
          title: "By parts on each term",
          body: "It works, but takes a page. First check whether one term is the derivative of the other.",
        },
        {
          title: "The wrong f",
          body: "In eˣ(1/x − 1/x²), f is 1/x, not −1/x². The derivative is usually the term that looks more complicated.",
        },
      ],
    },
  ],
};
