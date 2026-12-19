import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_CHAIN_NOTE: SubtopicNote = {
  subtopicName: "Differentiability and the Chain Rule",
  title: "Standard Derivatives and the Chain Rule",
  oneLineDefinition:
    "Differentiate a composite function layer by layer from the outside in, multiplying the derivative of each layer.",
  whyItMatters:
    "29 questions, the most of any page in this chapter: 8 in 2023, 4 in 2024, 9 in 2025 and 8 in 2026, all MCQs except four 2-mark answers. Ten are standard derivatives taken term by term; twelve are nested functions such as cos x³, √(cot x) and sec(tan √x); and seven are constants in disguise, where the answer is 0 or a single number once the function is simplified. The written answers are long chains: cos(tan √(x + 1)), √(sin x²), cos √(cos √x) and sec(tan √x).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-standard",
      name: "Standard derivatives, term by term",
      intuition:
        "A sum is differentiated one term at a time, and a number in front stays in front. The rest is knowing the table by heart.",
      definition:
        "- \\(\\dfrac{d}{dx}x^n = nx^{n-1}\\), so \\(\\dfrac{d}{dx}\\sqrt{x} = \\dfrac{1}{2\\sqrt{x}}\\) and \\(\\dfrac{d}{dx}\\dfrac{1}{x} = -\\dfrac{1}{x^2}\\).\n" +
        "- \\(\\sin x \\to \\cos x\\), \\(\\cos x \\to -\\sin x\\), \\(\\tan x \\to \\sec^2 x\\), \\(\\cot x \\to -\\operatorname{cosec}^2 x\\), \\(\\sec x \\to \\sec x\\tan x\\), \\(\\operatorname{cosec} x \\to -\\operatorname{cosec} x\\cot x\\).\n" +
        "- With an angle ax, multiply by a: \\(\\dfrac{d}{dx}\\cos ax = -a\\sin ax\\).\n" +
        "- A product of a sine and a cosine may be written as a sum first, with \\(2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)\\).",
      formula: {
        label: "The power rule",
        latex: "\\frac{d}{dx}x^n = nx^{n-1}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(3x^4 - 2\\cos 3x + \\tan 2x)\\).",
        steps: [
          "\\(\\dfrac{d}{dx}3x^4 = 12x^3\\).",
          "\\(\\dfrac{d}{dx}(-2\\cos 3x) = -2(-3\\sin 3x) = 6\\sin 3x\\).",
          "\\(\\dfrac{d}{dx}\\tan 2x = 2\\sec^2 2x\\).",
        ],
        answer: "\\(12x^3 + 6\\sin 3x + 2\\sec^2 2x\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(4\\sqrt{x} + \\cot x)\\).",
        steps: ["\\(4 \\cdot \\dfrac{1}{2\\sqrt{x}} - \\operatorname{cosec}^2 x\\)."],
        answer: "\\(\\dfrac{2}{\\sqrt{x}} - \\operatorname{cosec}^2 x\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\left(5\\sin\\dfrac{2x}{5}\\right)\\).", answer: "\\(2\\cos\\dfrac{2x}{5}\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}\\left(x^3 - \\dfrac{1}{x}\\right)\\).", answer: "\\(3x^2 + \\dfrac{1}{x^2}\\)" },
      ],
      pyqExampleId: "69415042-c4e8-4bec-b9d8-caf9ad2336c6",
      traps: [
        {
          title: "Dividing by a",
          body: "Differentiation multiplies by a; integration divides. \\(\\dfrac{d}{dx}\\sin\\dfrac{2x}{3} = \\dfrac{2}{3}\\cos\\dfrac{2x}{3}\\), not \\(\\dfrac{3}{2}\\cos\\dfrac{2x}{3}\\).",
        },
        {
          title: "The minus sign of cos",
          body: "\\(\\dfrac{d}{dx}\\cos x = -\\sin x\\), so \\(\\dfrac{d}{dx}(-\\cos x) = +\\sin x\\). Options differ only in this sign.",
        },
        {
          title: "The 3 inside 1/(3x + 1)",
          body: "\\(\\dfrac{d}{dx}(3x + 1)^{-1} = -\\dfrac{3}{(3x + 1)^2}\\). Without the 3 from the inside, the answer is the trap option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-chain",
      name: "The chain rule for nested functions",
      intuition:
        "Peel the function like an onion: differentiate the outside layer with the inside left alone, then multiply by the derivative of the inside, and repeat.",
      definition:
        "- \\(\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)\\), or \\(\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}\\).\n" +
        "- One factor per layer: three layers give a product of three derivatives.\n" +
        "- Useful cases: \\(\\dfrac{d}{dx}\\sqrt{u} = \\dfrac{u'}{2\\sqrt{u}}\\), \\(\\dfrac{d}{dx}\\log u = \\dfrac{u'}{u}\\), \\(\\dfrac{d}{dx}\\sin^2 x = 2\\sin x\\cos x = \\sin 2x\\).\n" +
        "- \\(\\sin x^2\\) means \\(\\sin(x^2)\\), whose derivative is \\(2x\\cos x^2\\); \\(\\sin^2 x\\) means \\((\\sin x)^2\\).",
      formula: {
        label: "The chain rule",
        latex: "\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\log(\\sin x^3)\\).",
        steps: [
          "Outer layer, log: \\(\\dfrac{1}{\\sin x^3}\\).",
          "Middle layer, sin: \\(\\cos x^3\\). Inner layer, \\(x^3\\): \\(3x^2\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sin x^3}\\cdot\\cos x^3\\cdot 3x^2\\).",
        ],
        answer: "\\(3x^2\\cot x^3\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\sqrt{\\tan x}\\).",
        steps: ["\\(\\dfrac{1}{2\\sqrt{\\tan x}}\\cdot\\sec^2 x\\)."],
        answer: "\\(\\dfrac{\\sec^2 x}{2\\sqrt{\\tan x}}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\cos^2 3x\\).", answer: "\\(-3\\sin 6x\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}(x^2 + 1)^5\\).", answer: "\\(10x(x^2 + 1)^4\\)" },
      ],
      pyqExampleId: "8d819f7d-dd60-4bc1-af87-2c50025805e7",
      traps: [
        {
          title: "Stopping after the outer layer",
          body: "\\(\\dfrac{d}{dx}\\sin x^2\\) is \\(2x\\cos x^2\\), not \\(\\cos x^2\\). Every layer contributes a factor.",
        },
        {
          title: "Reading sin x² as sin²x",
          body: "\\(\\sin x^2\\) is the sine of \\(x^2\\); \\(\\sin^2 x\\) is the square of \\(\\sin x\\). Their derivatives are \\(2x\\cos x^2\\) and \\(\\sin 2x\\).",
        },
        {
          title: "The root's derivative alone",
          body: "\\(\\dfrac{d}{dx}\\sqrt{\\cot x} = \\dfrac{-\\operatorname{cosec}^2 x}{2\\sqrt{\\cot x}}\\). The option \\(\\dfrac{1}{2\\sqrt{\\cot x}}\\) forgets the inside, and the one without the minus sign forgets the sign of \\(\\cot x\\)'s derivative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-constant",
      name: "Constants in disguise",
      intuition:
        "Bihar often sets a function that is really a number: an identity, a limit, or a fraction that cancels. Simplify first and its derivative is 0.",
      definition:
        "- The derivative of a constant is 0: \\(e^2\\), \\(\\log 7\\), \\(\\pi\\), \\(\\sin\\pi\\) are all numbers.\n" +
        "- Identities that give a constant: \\(\\sin^2 x + \\cos^2 x = 1\\), \\(\\sec^2 x - \\tan^2 x = 1\\), \\(\\log_a b \\times \\log_b a = 1\\), \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\).\n" +
        "- A limit in which x itself runs out (x tends to a number) is a number, so its derivative is 0.\n" +
        "- A limit over another letter (n tends to 1) leaves a function of x: work out the limit, then differentiate.",
      formula: {
        label: "Derivative of a constant",
        latex: "\\frac{d}{dx}(c) = 0",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(\\operatorname{cosec}^2 x - \\cot^2 x + 3x)\\).",
        steps: [
          "\\(\\operatorname{cosec}^2 x - \\cot^2 x = 1\\), so the function is \\(1 + 3x\\).",
          "Its derivative is \\(0 + 3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\left\\{\\lim_{k \\to 2}\\dfrac{x^k + k}{k}\\right\\}\\).",
        steps: ["The limit is \\(\\dfrac{x^2 + 2}{2}\\), a function of x."],
        answer: "x",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}(2\\sin^2 x + \\cos 2x)\\).", answer: "0 (the function is 1)" },
        { prompt: "Find \\(\\dfrac{d}{dx}(\\pi^2 + x\\log 5)\\).", answer: "\\(\\log 5\\)" },
      ],
      pyqExampleId: "83a05b67-f040-47e7-8ea8-206297dea293",
      traps: [
        {
          title: "Differentiating a number as a power",
          body: "\\(\\dfrac{d}{dx}e^2 = 0\\), not \\(2e\\). The power rule applies only when x is the base.",
        },
        {
          title: "Differentiating before simplifying",
          body: "Differentiating \\(\\sec^2 x - \\tan^2 x\\) term by term gives a long expression that equals 0 only after work. Simplify first and the answer is immediate.",
        },
        {
          title: "Which letter the limit uses",
          body: "\\(\\lim_{x \\to 0}\\) leaves a number; \\(\\lim_{n \\to 1}\\) leaves a function of x. Read the letter under lim before deciding the answer is 0.",
        },
      ],
    },
  ],
};
