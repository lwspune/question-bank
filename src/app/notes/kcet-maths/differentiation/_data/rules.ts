import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DF_RULES_NOTE: SubtopicNote = {
  subtopicName: "Chain Rule and Standard Derivatives",
  title: "Chain Rule and Standard Derivatives",
  oneLineDefinition:
    "Differentiating composites, functions given by a rule, and trigonometric and inverse trigonometric expressions.",
  whyItMatters:
    "6 questions, 2 from 2022 and 2 from 2023. Two or three standard derivatives and the chain rule cover them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdf-chain",
      name: "Chain rule and functions given by a rule",
      intuition:
        "In a composite function a small change passes through every machine in turn. Each machine multiplies the change by its own slope. So the derivative is the product of the slopes, each taken at the right input.",
      definition:
        "- \\(\\dfrac{d}{dx}f(g(x))=f'(g(x))\\cdot g'(x)\\).\n" +
        "- \\(\\dfrac{d}{dx}[f(x)]^2=2f(x)f'(x)\\).\n" +
        "- For \\(f(f(f(x)))\\) start at the outside: \\(f'(f(f(x)))\\cdot f'(f(x))\\cdot f'(x)\\).\n" +
        "- \\(f(x+y)=f(x)f(y)\\) with \\(f(0)\\ne0\\): \\(f(0)=1\\) and \\(f'(x)=f'(0)f(x)\\).\n" +
        "- To find \\(f\\) from \\(f(g(x))\\), write the result in terms of \\(g(x)\\).",
      visualizationSlug: "composition-machine",
      formula: {
        label: "Rule f(x + y) = f(x) f(y)",
        latex: "f'(x)=f'(0)\\,f(x)",
      },
      authoredExample: {
        prompt: "\\(f(2)=2\\) and \\(f'(2)=5\\). Find the derivative of \\(f(f(x))+3f(x)\\) at \\(x=2\\).",
        steps: [
          "\\(f'(f(2))\\cdot f'(2)=5\\cdot5\\).",
          "\\(3f'(2)=15\\).",
        ],
        answer: "40",
      },
      selfCheckExample: {
        prompt: "\\(f(x+y)=f(x)f(y)\\) for all real \\(x,y\\), \\(f(3)=4\\) and \\(f'(0)=7\\). Find \\(f'(3)\\).",
        steps: [
          "\\(f'(3)=f'(0)f(3)\\).",
        ],
        answer: "28",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{d}{dx}(2x+1)^4\\)?", answer: "\\(8(2x+1)^3\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\sin(x^2)\\)?", answer: "\\(2x\\cos(x^2)\\)" },
        { prompt: "\\(f\\left(x+\\dfrac1x\\right)=x^2+\\dfrac1{x^2}\\). \\(f(t)\\)?", answer: "\\(t^2-2\\)" },
        { prompt: "\\(\\dfrac{d}{dx}e^{\\tan x}\\)?", answer: "\\(e^{\\tan x}\\sec^2x\\)" },
      ],
      pyqExampleId: "2c095e5e-5e4a-4cff-8708-34ebd99d26ae",
      traps: [
        {
          title: "Three layers, three factors",
          body: "\\(f(f(f(x)))\\) has three slopes, so with \\(f'(1)=3\\) you get \\(27\\) and not 9. The square adds \\(2\\cdot1\\cdot3=6\\).",
        },
        {
          title: "The cube identity",
          body: "\\(x^3-\\dfrac1{x^3}=g^3+3g\\) with \\(g=x-\\dfrac1x\\). So \\(f(t)=t^3+3t\\). Differentiating \\(x^3-\\dfrac1{x^3}\\) directly gives \\(3x^2+\\dfrac3{x^4}\\), which was printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdf-trig",
      name: "Trigonometric and inverse trigonometric derivatives",
      intuition:
        "After differentiating, most trigonometric answers can be shortened with \\(\\sin^2x+\\cos^2x=1\\). If your answer is not among the options, it may be the same expression in another form.",
      definition:
        "- \\((\\sin x)'=\\cos x\\), \\((\\cos x)'=-\\sin x\\), \\((\\tan x)'=\\sec^2x\\), \\((\\sec x)'=\\sec x\\tan x\\).\n" +
        "- \\((\\tan^{-1}x)'=\\dfrac{1}{1+x^2}\\) and \\((\\sin^{-1}x)'=\\dfrac{1}{\\sqrt{1-x^2}}\\).\n" +
        "- Quotient rule: \\(\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}\\).\n" +
        "- \\(\\dfrac{\\cos x}{1+\\sin x}=\\tan\\left(\\dfrac\\pi4-\\dfrac x2\\right)\\).",
      formula: {
        label: "Quotient rule",
        latex: "\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\left(\\dfrac{\\sin x}{1+\\cos x}\\right)\\).",
        steps: [
          "Top: \\(\\cos x(1+\\cos x)+\\sin^2x=1+\\cos x\\).",
          "Divide by \\((1+\\cos x)^2\\).",
        ],
        answer: "\\(\\dfrac{1}{1+\\cos x}\\)",
      },
      selfCheckExample: {
        prompt: "\\(y=x\\sin^{-1}x+\\sqrt{1-x^2}\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(\\sin^{-1}x+\\dfrac{x}{\\sqrt{1-x^2}}-\\dfrac{x}{\\sqrt{1-x^2}}\\).",
        ],
        answer: "\\(\\sin^{-1}x\\)",
      },
      practiceSet: [
        { prompt: "\\((\\cot x)'\\)?", answer: "\\(-\\operatorname{cosec}^2x\\)" },
        { prompt: "\\((\\tan^{-1}3x)'\\)?", answer: "\\(\\dfrac{3}{1+9x^2}\\)" },
        { prompt: "\\(y=3\\sin x+4\\cos x\\). \\(y^2+(y')^2\\)?", answer: "25" },
        { prompt: "\\((x\\tan x)'\\) at \\(x=0\\)?", answer: "0" },
      ],
      pyqExampleId: "711bed31-1927-4f00-ba71-5bb47eccf30d",
      traps: [
        {
          title: "Two forms, both right",
          body: "\\(\\dfrac{-1}{1+\\sin x}\\) and \\(-\\dfrac12\\sec^2\\left(\\dfrac\\pi4-\\dfrac x2\\right)\\) are equal. The key was \"both\", so do not stop at the first match.",
        },
        {
          title: "Constant or function",
          body: "For \\(y=a\\sin x+b\\cos x\\) the sum of squares is \\(a^2+b^2\\). The mixed terms cancel, so no \\(x\\) is left.",
        },
      ],
    },
  ],
};
