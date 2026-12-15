import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_CD_DERIVATIVES_NOTE: SubtopicNote = {
  subtopicName: "Rules of Differentiation and Second Derivatives",
  title: "Rules of Differentiation and Second Derivatives",
  oneLineDefinition:
    "The chain rule, implicit and logarithmic differentiation, derivatives of parametric functions, and second derivatives.",
  whyItMatters:
    "This page has 10 questions, at least one every year. Two use the chain rule on a function inside a function, three differentiate implicitly or by taking logs, two are parametric, and three ask for a second derivative or a relation it satisfies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmcd-chain",
      name: "The chain rule",
      intuition:
        "A function built in layers is differentiated from the outside in. Differentiate the outer layer and leave its inside alone, then multiply by the derivative of the inside, and keep going until the innermost layer is x itself. Each layer contributes exactly one factor.",
      definition:
        "- If y = f(g(x)), then \\(\\dfrac{dy}{dx} = f'(g(x)) \\cdot g'(x)\\).\n" +
        "- For three layers, f(g(h(x))): three factors, \\(f'(g(h(x))) \\cdot g'(h(x)) \\cdot h'(x)\\).\n" +
        "- Standard derivatives you need inside the chain: \\((\\sin x)' = \\cos x\\), \\((\\cos x)' = -\\sin x\\), \\((\\tan x)' = \\sec^2 x\\), \\((\\sec x)' = \\sec x \\tan x\\), \\((e^x)' = e^x\\), \\((\\log x)' = \\dfrac{1}{x}\\), \\((\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}\\).\n" +
        "- Inverse trigonometric: \\((\\sin^{-1} x)' = \\dfrac{1}{\\sqrt{1 - x^2}}\\), \\((\\tan^{-1} x)' = \\dfrac{1}{1 + x^2}\\).\n" +
        "- To find the derivative at a point, differentiate first and put the value in at the end.",
      formula: {
        label: "Chain rule",
        latex: "\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)",
      },
      authoredExample: {
        prompt: "Differentiate \\(y = \\tan(x^3)\\).",
        steps: [
          "Outer layer: tan, whose derivative is \\(\\sec^2\\). Keep the inside: \\(\\sec^2(x^3)\\).",
          "Inner layer: \\(x^3\\), whose derivative is \\(3x^2\\).",
        ],
        answer: "\\(3x^2\\sec^2(x^3)\\)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(y = \\log(\\sin x)\\).",
        steps: [
          "Outer: \\(\\dfrac{1}{\\sin x}\\). Inner: \\(\\cos x\\).",
        ],
        answer: "\\(\\cot x\\)",
      },
      practiceSet: [
        { prompt: "Differentiate \\(\\sin^2 x\\).", answer: "\\(2\\sin x\\cos x = \\sin 2x\\)" },
        { prompt: "Differentiate \\(e^{\\cos x}\\).", answer: "\\(-\\sin x\\,e^{\\cos x}\\)" },
        { prompt: "Differentiate \\(\\cos(\\sqrt{x})\\).", answer: "\\(-\\dfrac{\\sin\\sqrt{x}}{2\\sqrt{x}}\\)" },
      ],
      pyqExampleId: "454d6229-3b7e-4cda-a787-b7fdaf684c2e",
      traps: [
        {
          title: "One factor per layer",
          body: "With three layers there are three factors. Stopping after the outer two drops the derivative of the innermost function, and the options are built to catch exactly that.",
        },
        {
          title: "Keep the inside unchanged",
          body: "The derivative of the outer layer is taken at the inside, not at x. The derivative of sin(u) is cos(u), with the same u, not cos x.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmcd-implicit-log",
      name: "Implicit and logarithmic differentiation",
      intuition:
        "When y is not written alone on one side, differentiate both sides as they stand, remembering that y is a function of x, so every term in y picks up a factor dy/dx. When x appears in an exponent, or a product of many factors needs differentiating, take logs first: the log turns powers into products and products into sums.",
      definition:
        "- **Implicit:** differentiate every term with respect to x. A term in y gives its derivative times \\(\\dfrac{dy}{dx}\\). Then collect the \\(\\dfrac{dy}{dx}\\) terms and solve.\n" +
        "- If x can be written alone as a function of y, it is often quicker to find \\(\\dfrac{dx}{dy}\\) and turn it over.\n" +
        "- **Logarithmic:** for \\(y = u^v\\) with u and v both functions of x, take logs: \\(\\log y = v \\log u\\). Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = v' \\log u + \\dfrac{v\\,u'}{u}\\).\n" +
        "- Use logs also for a long product or quotient, or a root of one: the log splits it into a sum.\n" +
        "- A question that asks for a combination like \\((1 - x^2)\\dfrac{dy}{dx} + y\\) is built so that the log step gives the answer in a line.",
      formula: {
        label: "Logarithmic differentiation of a variable power",
        latex: "y = u^v \\ \\Rightarrow \\ \\frac{dy}{dx} = u^v\\Big(v' \\log u + \\frac{v\\,u'}{u}\\Big)",
      },
      authoredExample: {
        prompt: "Differentiate \\(y = x^{\\sin x}\\), x > 0.",
        steps: [
          "Take logs: \\(\\log y = \\sin x \\log x\\).",
          "Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\cos x \\log x + \\dfrac{\\sin x}{x}\\).",
          "Multiply by y.",
        ],
        answer: "\\(x^{\\sin x}\\Big(\\cos x \\log x + \\dfrac{\\sin x}{x}\\Big)\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x^2 + y^2 = 25\\), find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "Differentiate: \\(2x + 2y\\dfrac{dy}{dx} = 0\\).",
        ],
        answer: "\\(-\\dfrac{x}{y}\\)",
      },
      practiceSet: [
        { prompt: "If \\(xy = 1\\), find \\(\\dfrac{dy}{dx}\\) in terms of x.", answer: "\\(-\\dfrac{1}{x^2}\\)" },
        { prompt: "Differentiate \\(y = (\\log x)^x\\).", answer: "\\((\\log x)^x\\Big(\\log\\log x + \\dfrac{1}{\\log x}\\Big)\\)" },
        { prompt: "If \\(e^y = x\\), find \\(\\dfrac{dy}{dx}\\).", answer: "\\(\\dfrac{1}{x}\\)" },
      ],
      pyqExampleId: "530e2396-3c26-4413-893e-1d7477f883f8",
      traps: [
        {
          title: "A variable power is neither rule",
          body: "When both the base and the exponent contain x, neither the power rule nor the exponential rule applies. Taking logs first is the only safe route.",
        },
        {
          title: "y terms carry dy/dx",
          body: "Differentiating y² with respect to x gives 2y dy/dx, not 2y. Forgetting the factor loses the very term you are solving for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmcd-parametric",
      name: "Derivatives of parametric functions",
      intuition:
        "When x and y are both given in terms of a third variable, a parameter such as t or θ, you never need y as a function of x. Differentiate each with respect to the parameter and divide. The answer can stay in the parameter, or the options may write it back in x and y, which means spotting how the parameter expressions relate to x and y.",
      definition:
        "- If x = f(t) and y = g(t), then \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), wherever \\(\\dfrac{dx}{dt} \\ne 0\\).\n" +
        "- To write the answer in x and y, look for the parameter expressions inside the original x and y.\n" +
        "- Useful facts: \\(\\cos^2\\theta + \\sin^2\\theta = 1\\), \\(\\sec^2\\theta - \\tan^2\\theta = 1\\), and \\(\\sec\\theta \\cos\\theta = 1\\).",
      formula: {
        label: "Parametric derivative",
        latex: "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "If \\(x = a\\cos^3\\theta\\) and \\(y = a\\sin^3\\theta\\), find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(\\dfrac{dx}{d\\theta} = -3a\\cos^2\\theta\\sin\\theta\\), \\(\\dfrac{dy}{d\\theta} = 3a\\sin^2\\theta\\cos\\theta\\).",
          "Divide: \\(\\dfrac{3a\\sin^2\\theta\\cos\\theta}{-3a\\cos^2\\theta\\sin\\theta}\\).",
        ],
        answer: "\\(-\\tan\\theta\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x = t^2\\) and \\(y = 2t\\), find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(\\dfrac{dy}{dt} = 2\\), \\(\\dfrac{dx}{dt} = 2t\\).",
        ],
        answer: "\\(\\dfrac{1}{t}\\)",
      },
      practiceSet: [
        { prompt: "x = 2t + 1, y = t³. Find dy/dx.", answer: "\\(\\dfrac{3t^2}{2}\\)" },
        { prompt: "x = θ − sin θ, y = 1 − cos θ. Find dy/dx.", answer: "\\(\\dfrac{\\sin\\theta}{1 - \\cos\\theta}\\)" },
        { prompt: "x = eᵗ, y = e⁻ᵗ. Find dy/dx in terms of x and y.", answer: "\\(-\\dfrac{y}{x}\\)" },
      ],
      pyqExampleId: "fd7ff650-03de-43f6-9200-2d3ea4b7d7cc",
      traps: [
        {
          title: "Divide in the right order",
          body: "dy/dx is dy/dt over dx/dt. Turning the fraction upside down gives dx/dy, and the options usually include it.",
        },
        {
          title: "Look for x and y in the answer",
          body: "When no option contains the parameter, the answer has been rewritten in x and y. Group the parameter terms so that they match the original expressions for x and y before comparing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmcd-second",
      name: "Second derivatives",
      intuition:
        "The second derivative is the derivative of the derivative. Questions use it in two ways: find it directly, or show that a function satisfies a relation between y, its first derivative and its second derivative. For the second kind, find y′ and y″ and write each in the same building blocks as y, then compare.",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2}\\), also written y″, is \\(\\dfrac{d}{dx}\\Big(\\dfrac{dy}{dx}\\Big)\\).\n" +
        "- Each derivative of \\(a^x\\) multiplies it by \\(\\log_e a\\): \\((a^x)' = a^x\\log_e a\\) and \\((a^x)'' = a^x(\\log_e a)^2\\).\n" +
        "- \\((e^{kx})'' = k^2 e^{kx}\\), \\((\\sin kx)'' = -k^2\\sin kx\\), \\((\\cos kx)'' = -k^2\\cos kx\\).\n" +
        "- Simplify y before differentiating: a log of a power or of an exponential often becomes a polynomial.\n" +
        "- For a relation, write y, y′ and y″ in the same terms, then find the numbers that make the combination match.",
      formula: {
        label: "Second derivatives of standard functions",
        latex: "(a^x)'' = a^x(\\log_e a)^2, \\qquad (e^{kx})'' = k^2 e^{kx}, \\qquad (\\sin kx)'' = -k^2 \\sin kx",
      },
      authoredExample: {
        prompt: "If \\(y = e^x + e^{-x}\\), show that \\(\\dfrac{d^2y}{dx^2} = y\\).",
        steps: [
          "\\(y' = e^x - e^{-x}\\).",
          "\\(y'' = e^x + e^{-x}\\), which is y.",
        ],
        answer: "\\(y'' = y\\)",
      },
      selfCheckExample: {
        prompt: "If \\(y = A\\sin x + B\\cos x\\), find \\(y'' + y\\).",
        steps: [
          "\\(y' = A\\cos x - B\\sin x\\), \\(y'' = -A\\sin x - B\\cos x = -y\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Find y″ for \\(y = x^3 \\log x\\).", answer: "\\(6x\\log x + 5x\\)" },
        { prompt: "Find y″ for \\(y = \\log_e(x^2)\\), x > 0.", answer: "\\(-\\dfrac{2}{x^2}\\)" },
        { prompt: "Find y″ for \\(y = 7^x\\).", answer: "\\(7^x(\\log_e 7)^2\\)" },
      ],
      pyqExampleId: "80f2e07a-9f06-4021-ab7a-6e130628047f",
      traps: [
        {
          title: "Simplify the log first",
          body: "A log of an exponential, such as log of e to a multiple of x, is just that multiple. Differentiating it as a chain wastes time and invites slips.",
        },
        {
          title: "The square of the log, not double",
          body: "Differentiating aˣ twice gives aˣ times (log a) squared, not 2 log a. Each derivative multiplies by log a once more.",
        },
      ],
    },
  ],
};
