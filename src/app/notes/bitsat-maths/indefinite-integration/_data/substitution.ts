import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_II_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution and Rewriting",
  title: "Substitution and Rewriting",
  oneLineDefinition:
    "Rewriting an integrand until a single substitution finishes it.",
  whyItMatters:
    "5 questions, 1 of them EASY. Look for the form before you reach for a long method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmii-exp",
      name: "The exponential with a function and its derivative",
      intuition:
        "The product rule gives \\((e^xf)'=e^x(f+f')\\). So whenever the bracket is a function plus its derivative, the answer is immediate.",
      definition:
        "- \\(\\displaystyle\\int e^x\\left(f(x)+f'(x)\\right)dx=e^xf(x)+C\\).\n" +
        "- Split the bracket and find which part is the derivative of the other.\n" +
        "- The part kept in the answer is \\(f\\), not \\(f'\\).\n" +
        "- For \\(e^{kx}\\): \\(\\displaystyle\\int e^{kx}(kf+f')dx=e^{kx}f+C\\).",
      visualizationSlug: "jee-repeated-parts",
      formula: {
        label: "Reverse product rule",
        latex: "\\int e^x\\,(f+f')\\,dx=e^x f+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int e^x(x^2+2x)\\,dx\\).",
        steps: [
          "\\(f=x^2\\), \\(f'=2x\\).",
        ],
        answer: "\\(e^x x^2+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int e^x\\left(\\dfrac1x-\\dfrac1{x^2}\\right)dx\\).",
        steps: [
          "\\(f=\\dfrac1x\\) and \\(f'=-\\dfrac1{x^2}\\).",
        ],
        answer: "\\(\\dfrac{e^x}{x}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^x(\\tan x+\\sec^2x)dx\\)?", answer: "\\(e^x\\tan x+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x(x+1)dx\\)?", answer: "\\(xe^x+C\\)" },
        { prompt: "Derivative of \\(\\log x\\)?", answer: "\\(\\dfrac1x\\)" },
        { prompt: "\\(\\displaystyle\\int e^x\\left(\\log x+\\dfrac1x\\right)dx\\)?", answer: "\\(e^x\\log x+C\\)" },
      ],
      pyqExampleId: "235f46b5-ed53-4f16-a727-0bc2859e1149",
      traps: [
        {
          title: "Choosing f the wrong way round",
          body: "If you pick \\(f'\\) as \\(f\\), the sign or the function in the answer changes. Differentiate your choice to check.",
        },
        {
          title: "Stray minus sign",
          body: "A minus sign belongs to \\(f'\\) only if it really is the derivative. Differentiate the option if unsure.",
        },
        {
          title: "Integrating by parts anyway",
          body: "It works but takes longer and invites errors. Check the form first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmii-power",
      name: "Making a power the variable",
      intuition:
        "A lone \\(x\\) outside \\(x^n+1\\) becomes easy once you multiply by \\(x^{n-1}\\). Then \\(x^n\\) is the new variable.",
      definition:
        "- For \\(\\displaystyle\\int\\dfrac{dx}{x(x^n+a)}\\) multiply top and bottom by \\(x^{n-1}\\).\n" +
        "- Put \\(t=x^n\\), so \\(dt=nx^{n-1}dx\\).\n" +
        "- Use \\(\\dfrac{1}{t(t+a)}=\\dfrac1a\\left(\\dfrac1t-\\dfrac1{t+a}\\right)\\).\n" +
        "- Logs of a difference become the log of a ratio.",
      formula: {
        label: "Partial fractions in t",
        latex: "\\dfrac{1}{t(t+a)}=\\dfrac1a\\left(\\dfrac1t-\\dfrac1{t+a}\\right)",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{x(x^3+2)}\\).",
        steps: [
          "Multiply by \\(x^2\\) and put \\(t=x^3\\).",
          "\\(\\displaystyle \\dfrac13\\int\\dfrac{dt}{t(t+2)}\\).",
          "\\(=\\dfrac16\\left(\\log|t|-\\log|t+2|\\right)+C\\).",
        ],
        answer: "\\(\\dfrac16\\log\\left|\\dfrac{x^3}{x^3+2}\\right|+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{x(x^2-1)}\\).",
        steps: [
          "\\(t=x^2\\): \\(\\displaystyle \\dfrac12\\int\\dfrac{dt}{t(t-1)}\\).",
        ],
        answer: "\\(\\dfrac12\\log\\left|\\dfrac{x^2-1}{x^2}\\right|+C\\)",
      },
      practiceSet: [
        { prompt: "\\(t=x^4\\). \\(dt=\\)?", answer: "\\(4x^3dx\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dt}{t+1}\\)?", answer: "\\(\\log|t+1|+C\\)" },
        { prompt: "\\(\\log p-\\log q\\)?", answer: "\\(\\log\\dfrac pq\\)" },
        { prompt: "\\(\\dfrac1t-\\dfrac1{t+2}\\)?", answer: "\\(\\dfrac{2}{t(t+2)}\\)" },
      ],
      pyqExampleId: "6896819b-4331-4d38-977c-b7cc404a23f8",
      traps: [
        {
          title: "Missing the 1 over n",
          body: "\\(x^{n-1}dx\\) is \\(\\dfrac{dt}1\\). Without it the result is \\(n\\) times too big.",
        },
        {
          title: "Ratio upside down",
          body: "The term with \\(+\\dfrac1t\\) sits on top of the ratio. Check the sign of each log.",
        },
        {
          title: "Forgetting the constant in front",
          body: "The partial fraction step has \\(\\dfrac1a\\) outside. Carry it with the \\(\\dfrac1n\\) from the substitution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmii-ratio",
      name: "Unequal powers of two linear factors",
      intuition:
        "When the two exponents add up to \\(-2\\), take their ratio as \\(t\\). The leftover square becomes \\(dt\\).",
      definition:
        "- Form: \\((x-a)^{-p}(x-b)^{-q}\\) with \\(p+q=2\\).\n" +
        "- Put \\(t=\\dfrac{x-a}{x-b}\\), so \\(dt=\\dfrac{a-b}{(x-b)^2}dx\\).\n" +
        "- The integrand becomes \\(t^{-p}(x-b)^{-2}\\).\n" +
        "- Finish with the power rule and divide by \\(a-b\\).",
      formula: {
        label: "The substitution",
        latex: "t=\\dfrac{x-a}{x-b},\\quad dt=\\dfrac{a-b}{(x-b)^2}\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{(x-3)^{2/3}(x+1)^{4/3}}\\).",
        steps: [
          "\\(t=\\dfrac{x-3}{x+1}\\), \\(dt=\\dfrac{4}{(x+1)^2}dx\\).",
          "\\(\\displaystyle \\dfrac14\\int t^{-2/3}dt=\\dfrac34t^{1/3}\\).",
        ],
        answer: "\\(\\dfrac34\\left(\\dfrac{x-3}{x+1}\\right)^{1/3}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{x^{1/2}(x+1)^{3/2}}\\).",
        steps: [
          "\\(t=\\dfrac{x}{x+1}\\), \\(dt=\\dfrac{dx}{(x+1)^2}\\).",
          "\\(\\displaystyle\\int t^{-1/2}dt\\).",
        ],
        answer: "\\(2\\sqrt{\\dfrac{x}{x+1}}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int t^{-3/4}dt\\)?", answer: "\\(4t^{1/4}+C\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\dfrac{x}{x+2}\\)?", answer: "\\(\\dfrac{2}{(x+2)^2}\\)" },
        { prompt: "\\(\\dfrac13+\\dfrac53\\)?", answer: "\\(2\\)" },
        { prompt: "\\(\\displaystyle\\int t^{-1/3}dt\\)?", answer: "\\(\\dfrac32t^{2/3}+C\\)" },
      ],
      pyqExampleId: "aaf8db9e-b907-42e8-be94-132208840ef5",
      traps: [
        {
          title: "Wrong numerator of dt",
          body: "\\(a-b\\) can be negative. Keep its sign, because it flips the sign of the answer.",
        },
        {
          title: "Upside down ratio",
          body: "See which factor sits on top of \\(t\\) before you match an option. Flipping the ratio changes the sign of the power.",
        },
        {
          title: "Power rule slip",
          body: "Add 1 to the exponent, then divide by the new exponent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmii-trig",
      name: "Trigonometric substitution",
      intuition:
        "Putting \\(x\\) as a tangent or sine removes the square root. The integrand often collapses to two easy terms.",
      definition:
        "- \\(\\sqrt{1+x^2}\\): put \\(x=\\tan\\theta\\). \\(\\sqrt{1-x^2}\\): put \\(x=\\sin\\theta\\).\n" +
        "- \\(\\dfrac{\\sin^2\\theta}{1+\\cos\\theta}=1-\\cos\\theta\\).\n" +
        "- \\(\\dfrac{\\tan^2\\theta}{1+\\sec\\theta}=\\sec\\theta-1\\).\n" +
        "- \\(\\displaystyle\\int\\sec\\theta\\,d\\theta=\\log|\\sec\\theta+\\tan\\theta|\\).\n" +
        "- Use the condition on \\(f\\) to fix \\(C\\).",
      formula: {
        label: "A useful collapse",
        latex: "\\dfrac{\\tan^2\\theta}{1+\\sec\\theta}=\\sec\\theta-1",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2\\,dx}{\\sqrt{1-x^2}\\,(1+\\sqrt{1-x^2})}\\).",
        steps: [
          "\\(x=\\sin\\theta\\) gives \\(\\displaystyle\\int\\dfrac{\\sin^2\\theta}{1+\\cos\\theta}d\\theta\\).",
          "\\(\\displaystyle =\\int(1-\\cos\\theta)\\,d\\theta=\\theta-\\sin\\theta\\).",
        ],
        answer: "\\(\\sin^{-1}x-x+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{(1+x^2)^{3/2}}\\).",
        steps: [
          "\\(x=\\tan\\theta\\) gives \\(\\displaystyle\\int\\cos\\theta\\,d\\theta\\).",
        ],
        answer: "\\(\\dfrac{x}{\\sqrt{1+x^2}}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(1-\\sin^2\\theta\\)?", answer: "\\(\\cos^2\\theta\\)" },
        { prompt: "\\(\\sec^2\\theta-1\\)?", answer: "\\(\\tan^2\\theta\\)" },
        { prompt: "\\(x=\\tan\\theta\\): \\(\\sin\\theta=\\)?", answer: "\\(\\dfrac{x}{\\sqrt{1+x^2}}\\)" },
        { prompt: "\\(\\displaystyle\\int\\cos\\theta\\,d\\theta\\)?", answer: "\\(\\sin\\theta+C\\)" },
      ],
      pyqExampleId: "215ce41f-da98-4cc3-99f7-0eada6413517",
      traps: [
        {
          title: "Missing constant condition",
          body: "A given value such as \\(f(0)\\) fixes \\(C\\). Use it before evaluating elsewhere.",
        },
        {
          title: "Angle term lost",
          body: "The \\(-1\\) in \\(\\sec\\theta-1\\) integrates to \\(-\\theta\\), which becomes an inverse tangent.",
        },
        {
          title: "Differentiating the wrong way",
          body: "Replace \\(dx\\) too: \\(dx=\\sec^2\\theta\\,d\\theta\\) for a tangent and \\(\\cos\\theta\\,d\\theta\\) for a sine.",
        },
      ],
    },
  ],
};
