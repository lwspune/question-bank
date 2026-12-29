import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Equations and Exact Forms",
  title: "Linear Equations and Exact Forms",
  oneLineDefinition:
    "Finding an integrating factor, solving a linear equation, and seeing a derivative that is already complete.",
  whyItMatters:
    "16 questions, 6 from 2025. The coefficient of dy/dx must be 1 before you read P.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemde-factor",
      name: "Integrating factor",
      intuition:
        "The integrating factor turns the left side into the derivative of one product. It depends only on the coefficient of \\(y\\).",
      definition:
        "- Standard form: \\(\\dfrac{dy}{dx}+Py=Q\\).\n" +
        "- Integrating factor \\(\\displaystyle =e^{\\int P\\,dx}\\).\n" +
        "- \\(e^{k\\log u}=u^k\\), so most answers have no \\(e\\) left.\n" +
        "- If the \\(y\\) term is on the other side, bring it over with its sign.",
      formula: {
        label: "Integrating factor",
        latex: "\\mathrm{IF}=e^{\\int P\\,dx}",
      },
      authoredExample: {
        prompt: "Find the integrating factor of \\(x\\dfrac{dy}{dx}-3y=x^4\\).",
        steps: [
          "Divide by \\(x\\): \\(P=-\\dfrac3x\\).",
          "\\(e^{-3\\log x}\\).",
        ],
        answer: "\\(\\dfrac{1}{x^3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\cos x\\dfrac{dy}{dx}+y\\sin x=1\\).",
        steps: [
          "\\(P=\\tan x\\), and \\(e^{\\log\\sec x}=\\sec x\\).",
        ],
        answer: "\\(\\sec x\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{dy}{dx}+6y=x\\)?", answer: "\\(e^{6x}\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}+\\dfrac yx=1\\)?", answer: "\\(x\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}+2xy=3\\)?", answer: "\\(e^{x^2}\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}+y\\cot x=0\\)?", answer: "\\(\\sin x\\)" },
      ],
      pyqExampleId: "288565fe-ecfe-4b05-9c85-8c17c8ee11e0",
      traps: [
        {
          title: "Minus in the denominator",
          body: "\\(\\displaystyle\\int\\dfrac{2}{20-x}\\,dx=-2\\log|20-x|\\), so the factor is \\(\\dfrac{1}{(20-x)^2}\\) and not its reciprocal.",
        },
        {
          title: "Sign of the y term",
          body: "\\(2\\,dy=(y+\\cos x)\\,dx\\) gives \\(P=-\\dfrac12\\). KEAM printed \\(e^{x/2}\\) for those who keep \\(+\\dfrac12\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemde-solve",
      name: "Solving a linear equation",
      intuition:
        "After multiplying by the integrating factor, the left side is the derivative of \\(y\\) times that factor. One integration finishes the question.",
      definition:
        "- \\(\\displaystyle y\\cdot\\mathrm{IF}=\\int Q\\cdot\\mathrm{IF}\\,dx+C\\).\n" +
        "- \"Slope at \\((x,y)\\) is ...\" means that \\(\\dfrac{dy}{dx}\\) equals the expression.\n" +
        "- Put the point in before or after dividing by the factor. The constant is the same.",
      formula: {
        label: "Solution",
        latex: "y\\cdot\\mathrm{IF}=\\int Q\\cdot\\mathrm{IF}\\,dx+C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}+\\dfrac yx=3x\\) with \\(y(1)=2\\), for \\(x>0\\).",
        steps: [
          "Factor \\(x\\): \\(\\displaystyle xy=\\int3x^2\\,dx=x^3+C\\).",
          "\\(2=1+C\\).",
        ],
        answer: "\\(y=x^2+\\dfrac1x\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}-y=2xe^x\\).",
        steps: [
          "Factor \\(e^{-x}\\): \\(\\displaystyle ye^{-x}=\\int2x\\,dx\\).",
        ],
        answer: "\\(y=(x^2+C)e^x\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{d}{dx}(ye^{2x})=0\\). \\(y\\)?", answer: "\\(y=Ce^{-2x}\\)" },
        { prompt: "\\(xy=x^2+C\\), \\(y(1)=4\\). \\(C\\)?", answer: "3" },
        { prompt: "\\(y\\sec x=x+C\\). \\(y\\)?", answer: "\\(y=(x+C)\\cos x\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}+y=2\\), \\(y(0)=2\\)?", answer: "\\(y=2\\)" },
      ],
      pyqExampleId: "0dd6cb5b-718e-4ab9-bcd9-515c5592c7c3",
      traps: [
        {
          title: "Multiply C as well",
          body: "From \\(y\\sec^2x=5\\sec x+C\\), \\(y=5\\cos x+C\\cos^2x\\). The constant is multiplied by \\(\\cos^2x\\) too.",
        },
        {
          title: "Q needs the factor",
          body: "The right side must be multiplied by the factor before you integrate. For \\(\\dfrac{dy}{dx}-\\dfrac yx=1\\) the integral is of \\(\\dfrac1x\\), not of 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemde-exact",
      name: "Complete derivatives",
      intuition:
        "Sometimes the left side is already the derivative of a product. Then no method is needed: integrate both sides at once.",
      definition:
        "- \\(y\\,dx+x\\,dy=d(xy)\\).\n" +
        "- \\(\\dfrac{y\\,dx-x\\,dy}{y^2}=d\\left(\\dfrac xy\\right)\\) and \\(\\dfrac{x\\,dy-y\\,dx}{x^2}=d\\left(\\dfrac yx\\right)\\).\n" +
        "- \\(x^n\\dfrac{dy}{dx}+nx^{n-1}y=\\dfrac{d}{dx}(x^ny)\\).\n" +
        "- \\(x\\,dx=d\\left(\\dfrac{x^2}{2}\\right)\\).",
      formula: {
        label: "Product",
        latex: "x^n\\dfrac{dy}{dx}+nx^{n-1}y=\\dfrac{d}{dx}\\left(x^ny\\right)",
      },
      authoredExample: {
        prompt: "Solve \\(x^2\\dfrac{dy}{dx}+2xy=\\dfrac1x\\) for \\(x>0\\).",
        steps: [
          "\\(\\dfrac{d}{dx}(x^2y)=\\dfrac1x\\).",
          "\\(x^2y=\\log x+C\\).",
        ],
        answer: "\\(y=\\dfrac{\\log x+C}{x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(y\\,dx+x\\,dy=6x^2\\,dx\\).",
        steps: [
          "\\(d(xy)=6x^2\\,dx\\).",
        ],
        answer: "\\(xy=2x^3+C\\)",
      },
      practiceSet: [
        { prompt: "\\(x\\,dy-y\\,dx=0\\)?", answer: "\\(y=Cx\\)" },
        { prompt: "\\(x\\,dx+y\\,dy=0\\)?", answer: "\\(x^2+y^2=C\\)" },
        { prompt: "\\(x\\dfrac{dy}{dx}+y=2x\\)?", answer: "\\(xy=x^2+C\\)" },
        { prompt: "\\(d\\left(\\dfrac yx\\right)=dx\\)?", answer: "\\(y=x^2+Cx\\)" },
      ],
      pyqExampleId: "b79c5917-a750-4ce3-a1f6-16539b46415f",
      traps: [
        {
          title: "C goes under the fraction",
          body: "From \\(x^3y=\\sin x+C\\), \\(y=\\dfrac{\\sin x+C}{x^3}\\). The option \\(\\dfrac{\\sin x}{x^3}+C\\) is not a solution.",
        },
        {
          title: "Which quotient?",
          body: "Dividing \\(y\\,dx-x\\,dy\\) by \\(y^2\\) gives \\(\\dfrac xy\\), and by \\(x^2\\) gives \\(-\\dfrac yx\\). Look at the other side to choose.",
        },
      ],
    },
  ],
};
