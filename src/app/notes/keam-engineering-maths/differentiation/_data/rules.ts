import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_RULES_NOTE: SubtopicNote = {
  subtopicName: "Power, Product, Quotient and Chain Rules",
  title: "Power, Product, Quotient and Chain Rules",
  oneLineDefinition:
    "The four basic rules, used mostly to find a derivative at a single point.",
  whyItMatters:
    "The largest topic in the chapter: 15 questions, 11 of them EASY. These are the quickest marks in Differentiation if the numbers are handled carefully.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-power",
      name: "Powers and quotients",
      intuition:
        "Write every root as a fractional power before you differentiate. If a quotient of powers can be merged into one power, do that and skip the quotient rule.",
      definition:
        "- \\(\\dfrac{d}{dx}x^n=nx^{n-1}\\), with \\(\\sqrt[q]{x^p}=x^{p/q}\\).\n" +
        "- \\(\\dfrac{x^a}{x^b}=x^{a-b}\\), so simplify first.\n" +
        "- \\(\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}\\).",
      formula: {
        label: "Quotient rule",
        latex: "\\dfrac{d}{dx}\\left(\\dfrac uv\\right)=\\dfrac{u'v-uv'}{v^2}",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\sqrt[4]{x^3}+\\sqrt x\\). Find \\(f'(16)\\).",
        steps: [
          "\\(f'(x)=\\dfrac34x^{-1/4}+\\dfrac12x^{-1/2}\\).",
          "\\(16^{1/4}=2\\) and \\(16^{1/2}=4\\).",
          "\\(\\dfrac38+\\dfrac18\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "\\(y=\\dfrac{x^2}{2x+1}\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=1\\).",
        steps: [
          "\\(\\dfrac{2x(2x+1)-2x^2}{(2x+1)^2}\\).",
          "At 1: \\(\\dfrac{6-2}{9}\\).",
        ],
        answer: "\\(\\dfrac49\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=\\dfrac{\\sqrt{x^5}}{\\sqrt x}\\). \\(f'(5)\\)?", answer: "10", method: "\\(f(x)=x^2\\)" },
        { prompt: "\\(f(x)=\\dfrac{\\cos x}{x}\\). \\(f'(\\pi)\\)?", answer: "\\(\\dfrac{1}{\\pi^2}\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\dfrac{1}{x^3}\\)?", answer: "\\(-\\dfrac{3}{x^4}\\)" },
        { prompt: "\\(f(x)=\\dfrac{x}{x+1}\\). \\(f'(1)\\)?", answer: "\\(\\dfrac14\\)" },
      ],
      pyqExampleId: "7fb4086c-3206-44b4-b05b-9bf8a76e952c",
      traps: [
        {
          title: "The order in the quotient rule",
          body: "The numerator is \\(u'v-uv'\\), starting with the derivative of the top. The reverse order changes the sign, and KEAM has offered both signs.",
        },
        {
          title: "Negative powers mean divide",
          body: "\\(16^{-1/4}\\) is \\(\\dfrac12\\), not \\(-2\\). A negative index never makes the value negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-product",
      name: "Products",
      intuition:
        "The product rule adds one term for each factor. If one factor is zero at the given point, only the term that differentiates that factor survives. So there is nothing to expand.",
      definition:
        "- \\((uv)'=u'v+uv'\\), and for more factors one term each.\n" +
        "- If \\(u(a)=0\\), then \\((uv)'(a)=u'(a)\\,v(a)\\).\n" +
        "- For \\(x\\,g(x)\\) the derivative is \\(g(x)+x\\,g'(x)\\).",
      formula: {
        label: "Product rule",
        latex: "\\dfrac{d}{dx}(uv)=u'v+uv'",
      },
      authoredExample: {
        prompt: "\\(y=(x-2)(3x-1)(5-x)\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=\\dfrac13\\).",
        steps: [
          "\\(3x-1=0\\) there, so only the term with \\((3x-1)'=3\\) survives.",
          "\\(3\\left(\\dfrac13-2\\right)\\left(5-\\dfrac13\\right)=3\\left(-\\dfrac53\\right)\\left(\\dfrac{14}{3}\\right)\\).",
        ],
        answer: "\\(-\\dfrac{70}{3}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x\\cos(x^2)\\). Find \\(f'(\\sqrt\\pi)\\).",
        steps: [
          "\\(f'(x)=\\cos(x^2)-2x^2\\sin(x^2)\\).",
          "At \\(x^2=\\pi\\): \\(\\cos\\pi-2\\pi\\sin\\pi\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x^2e^x\\). \\(f'(1)\\)?", answer: "\\(3e\\)" },
        { prompt: "\\(f(x)=x\\log x\\). \\(f'(e)\\)?", answer: "2" },
        { prompt: "\\(f(x)=e^x\\sin x\\). \\(f'(0)\\)?", answer: "1" },
        { prompt: "\\(f(x)=x\\sqrt{x+3}\\). \\(f'(1)\\)?", answer: "\\(\\dfrac94\\)" },
      ],
      pyqExampleId: "73f4fd46-400a-4113-a91a-ffeaaa97894a",
      traps: [
        {
          title: "Do not expand",
          body: "Multiplying four brackets into a quartic takes a minute and invites slips. Look for a zero factor first.",
        },
        {
          title: "Keep the inner derivative",
          body: "In \\((3x-1)\\) the derivative is 3. Leaving it as 1 makes the answer 3 times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-chain",
      name: "The chain rule in steps",
      intuition:
        "Work from the outside in, and multiply by the derivative of the inside at each step. When the question gives a chain of variables, write one derivative for each link and multiply them.",
      definition:
        "- \\(\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\cdot\\dfrac{dx}{ds}\\cdot\\dfrac{ds}{dt}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\sqrt u=\\dfrac{u'}{2\\sqrt u}\\).\n" +
        "- \\(\\dfrac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x)\\).",
      formula: {
        label: "Chain rule",
        latex: "\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}",
      },
      authoredExample: {
        prompt: "\\(y=\\cos\\sqrt x\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=\\dfrac{\\pi^2}{9}\\).",
        steps: [
          "\\(\\dfrac{dy}{dx}=-\\dfrac{\\sin\\sqrt x}{2\\sqrt x}\\).",
          "\\(\\sqrt x=\\dfrac{\\pi}{3}\\), so the value is \\(-\\dfrac{\\sqrt3}{2}\\div\\dfrac{2\\pi}{3}\\).",
        ],
        answer: "\\(-\\dfrac{3\\sqrt3}{4\\pi}\\)",
      },
      selfCheckExample: {
        prompt: "\\(s=t^2+1\\), \\(x=\\log s\\), \\(y=4x-1\\). Find \\(\\dfrac{dy}{dt}\\) at \\(t=1\\).",
        steps: [
          "\\(\\dfrac{dy}{dt}=4\\cdot\\dfrac1s\\cdot2t=\\dfrac{8t}{t^2+1}\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "\\(f(x)=(x^2+1)^5\\). \\(f'(1)\\)?", answer: "160" },
        { prompt: "\\(f(x)=\\sqrt{3x+1}\\). \\(f'(1)\\)?", answer: "\\(\\dfrac34\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\sin^3x\\)?", answer: "\\(3\\sin^2x\\cos x\\)" },
        { prompt: "\\(\\dfrac{d}{dx}e^{\\cos x}\\)?", answer: "\\(-\\sin x\\,e^{\\cos x}\\)" },
      ],
      pyqExampleId: "19e5863a-011b-46e9-82ec-14b71f9785dc",
      traps: [
        {
          title: "Two minus signs in one line",
          body: "For \\(-\\sqrt{a^2-x^2}\\) the inside gives \\(-2x\\) and the outside is already negative. The derivative is \\(+\\dfrac{x}{\\sqrt{a^2-x^2}}\\).",
        },
        {
          title: "Simplify a log of a root first",
          body: "\\(\\log\\sqrt{t+1}=\\dfrac12\\log(t+1)\\). The derivative is then one step instead of two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-unknown",
      name: "Chain rule with an unknown function",
      intuition:
        "You are given values of \\(f\\), \\(g\\) and their derivatives, not formulas. Write the chain rule first. It tells you which of the given values are needed and at which point.",
      definition:
        "- \\(\\dfrac{d}{dx}f(g(x))=f'(g(x))\\,g'(x)\\), where \\(f'\\) is taken **at** \\(g(x)\\).\n" +
        "- \\(\\dfrac{d}{dx}[f(x)]^2=2f(x)f'(x)\\).\n" +
        "- If a derivative works out to 0 for every \\(x\\), the function is constant, so one value gives all values.",
      formula: {
        label: "Derivative of a composite",
        latex: "\\dfrac{d}{dx}f(g(x))=f'(g(x))\\cdot g'(x)",
      },
      authoredExample: {
        prompt: "\\(h(x)=f\\left([g(x)]^2\\right)\\), \\(g(1)=2\\), \\(g'(1)=3\\), \\(f'(4)=5\\). Find \\(h'(1)\\).",
        steps: [
          "\\(h'(x)=f'\\left([g(x)]^2\\right)\\cdot2g(x)g'(x)\\).",
          "At 1: \\(f'(4)\\cdot2\\cdot2\\cdot3\\).",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=2-\\cos x\\) and \\(g(x)=f(f(x))\\). Find \\(g'\\left(\\dfrac{\\pi}{2}\\right)\\).",
        steps: [
          "\\(f'(x)=\\sin x\\) and \\(f\\left(\\dfrac{\\pi}{2}\\right)=2\\).",
          "\\(g'\\left(\\dfrac{\\pi}{2}\\right)=f'(2)\\cdot f'\\left(\\dfrac{\\pi}{2}\\right)=\\sin2\\times1\\).",
        ],
        answer: "\\(\\sin2\\)",
      },
      practiceSet: [
        { prompt: "\\(f(1)=3\\), \\(f'(1)=4\\). Derivative of \\([f(x)]^2\\) at 1?", answer: "24" },
        { prompt: "\\(f'(1)=6\\). Derivative of \\(f\\left(\\dfrac1x\\right)\\) at 1?", answer: "\\(-6\\)" },
        { prompt: "\\(f'=g\\) and \\(g'=f\\). Derivative of \\(f^2-g^2\\)?", answer: "0" },
        { prompt: "\\(f(2)=2\\), \\(f'(2)=8\\). Derivative of \\(\\dfrac{1}{f(x)}\\) at 2?", answer: "\\(-2\\)" },
      ],
      pyqExampleId: "2dcd2d31-18b1-4e15-9725-c3e3fa263c11",
      traps: [
        {
          title: "Where to evaluate",
          body: "\\(h'(1)\\) uses \\(f'\\) at the inner value, here 4, not at 1. KEAM gives the numbers so that this point matches one of them.",
        },
        {
          title: "Constant functions hide in long statements",
          body: "If \\(h'(x)=0\\), then \\(h(100)=h(3)\\). Do not look for a formula for \\(h\\).",
        },
      ],
    },
  ],
};
