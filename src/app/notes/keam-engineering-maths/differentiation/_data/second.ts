import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second and Higher Derivatives",
  title: "Second and Higher Derivatives",
  oneLineDefinition:
    "Differentiating more than once, linking y, its first and its second derivative, and finding unknown constants from them.",
  whyItMatters:
    "12 questions, 7 of them in 2026 and 7 MODERATE. Take out the common factor after the first derivative, and the second one stays short.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-compute",
      name: "Differentiate, factor, differentiate again",
      intuition:
        "A product with \\(e^{kx}\\) always gives (new bracket) times \\(e^{kx}\\). If you collect the bracket after each step, the second derivative is as easy as the first.",
      definition:
        "- \\(\\dfrac{d}{dx}\\left[(px+q)e^{kx}\\right]=(kpx+kq+p)e^{kx}\\).\n" +
        "- \\(\\dfrac{d^n}{dx^n}e^{kx}=k^ne^{kx}\\).\n" +
        "- In a determinant with \\(x\\) in one row only, differentiate that row and keep the others.",
      formula: {
        label: "Linear bracket times exponential",
        latex: "\\dfrac{d}{dx}\\left[(px+q)e^{kx}\\right]=(kpx+kq+p)\\,e^{kx}",
      },
      authoredExample: {
        prompt: "\\(y=(3x+1)e^{2x}\\). Find \\(y''(0)\\).",
        steps: [
          "\\(y'=(6x+2+3)e^{2x}=(6x+5)e^{2x}\\).",
          "\\(y''=(12x+10+6)e^{2x}=(12x+16)e^{2x}\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "\\(y=x^2\\log x\\). Find \\(y''(1)\\).",
        steps: [
          "\\(y'=2x\\log x+x\\).",
          "\\(y''=2\\log x+3\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(y=\\dfrac1x\\). \\(y''(2)\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(y=\\log(x+1)\\). \\(y''(1)\\)?", answer: "\\(-\\dfrac14\\)" },
        { prompt: "\\(y=\\sin3x\\). \\(y''\\) in terms of \\(y\\)?", answer: "\\(-9y\\)" },
        { prompt: "\\(g(x)=\\begin{vmatrix}x^3&1\\\\2&5\\end{vmatrix}\\). \\(g''(1)\\)?", answer: "30" },
      ],
      pyqExampleId: "88550d71-de3e-4700-aaa0-c921024adc43",
      traps: [
        {
          title: "Powers of the index",
          body: "For \\(e^{-3x}\\) the second derivative is multiplied by \\((-3)^2=+9\\). The sign returns to positive after two steps.",
        },
        {
          title: "Do each product rule in full",
          body: "\\((6x+5)e^{2x}\\) needs both the 6 and the \\(2(6x+5)\\). Dropping either one gives a nearby wrong bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-relation",
      name: "Relations between y and its derivatives",
      intuition:
        "When the answer is wanted in terms of \\(y\\) and \\(\\dfrac{dy}{dx}\\), do not work out everything in \\(x\\). Write the first derivative using \\(y\\), then differentiate that short relation.",
      definition:
        "- Get a relation such as \\(y'=-2xy\\) or \\(yy'=x\\), and differentiate it once.\n" +
        "- \\(\\dfrac{dx}{dy}=\\dfrac{1}{dy/dx}\\), but the second derivative is not a reciprocal.\n" +
        "- \\(\\dfrac{d^2x}{dy^2}=-\\dfrac{y''}{(y')^3}\\).",
      formula: {
        label: "Second derivative of the inverse",
        latex: "\\dfrac{d^2x}{dy^2}=-\\dfrac{d^2y/dx^2}{(dy/dx)^3}",
      },
      authoredExample: {
        prompt: "\\(y=\\sqrt{x^2+1}\\). Find \\(y\\dfrac{d^2y}{dx^2}+\\left(\\dfrac{dy}{dx}\\right)^2\\).",
        steps: [
          "\\(y^2=x^2+1\\), so \\(yy'=x\\).",
          "Differentiate again: \\(yy''+(y')^2=1\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "\\(y=x+e^x\\). Find \\(\\dfrac{d^2x}{dy^2}\\).",
        steps: [
          "\\(y'=1+e^x\\) and \\(y''=e^x\\).",
          "Use \\(-\\dfrac{y''}{(y')^3}\\).",
        ],
        answer: "\\(-\\dfrac{e^x}{(1+e^x)^3}\\)",
      },
      practiceSet: [
        { prompt: "\\(y=A\\cos2x+B\\sin2x\\). \\(y''\\)?", answer: "\\(-4y\\)" },
        { prompt: "\\(y=e^{3x}\\). \\(y''-3y'\\)?", answer: "0" },
        { prompt: "\\(y=x^3\\). \\(\\dfrac{dx}{dy}\\) at \\(x=2\\)?", answer: "\\(\\dfrac{1}{12}\\)" },
        { prompt: "\\(y=x^2\\), \\(x>0\\). \\(\\dfrac{d^2x}{dy^2}\\)?", answer: "\\(-\\dfrac{1}{4x^3}\\)" },
      ],
      pyqExampleId: "24ee920e-4a71-4d05-ba9e-86d54cd3f41f",
      traps: [
        {
          title: "A cube, not a square",
          body: "\\(\\dfrac{d^2x}{dy^2}\\) has \\((y')^3\\) below. One extra factor comes from changing the variable from \\(x\\) to \\(y\\). KEAM printed the squared version with both signs.",
        },
        {
          title: "\\(\\dfrac{d^2x}{dy^2}\\) is not \\(\\dfrac{1}{d^2y/dx^2}\\)",
          body: "Only first derivatives can be turned upside down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-constants",
      name: "Derivative values as unknown constants",
      intuition:
        "\\(f'(1)\\) or \\(f''(2)\\) inside the formula for \\(f(x)\\) is only a number that you do not know yet. Call it \\(a\\) or \\(b\\), differentiate, and put in the point to get an equation.",
      definition:
        "- Name each value: \\(a=f'(1)\\), \\(b=f''(2)\\).\n" +
        "- Differentiate as many times as needed, then substitute the point.\n" +
        "- If \\(h''(x)=0\\) for all \\(x\\), then \\(h(x)=px+q\\).",
      authoredExample: {
        prompt: "\\(f(x)=x^2+3x\\,f'(1)\\). Find \\(f(2)\\).",
        steps: [
          "Let \\(a=f'(1)\\). Then \\(f'(x)=2x+3a\\).",
          "At 1: \\(a=2+3a\\), so \\(a=-1\\).",
          "\\(f(x)=x^2-3x\\).",
        ],
        answer: "\\(-2\\)",
      },
      selfCheckExample: {
        prompt: "\\(h''(x)=0\\) for all \\(x\\), \\(h'(0)=3\\) and \\(h(1)=5\\). Find \\(h(4)\\).",
        steps: [
          "\\(h(x)=3x+q\\) and \\(h(1)=5\\) gives \\(q=2\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "\\(f(x)=2x^3+x^2f'(1)+5\\). \\(f'''(7)\\)?", answer: "12" },
        { prompt: "\\(f(x)=x^2+f'(3)\\). \\(f(0)\\)?", answer: "6" },
        { prompt: "\\(h''=0\\), \\(h(0)=1\\), \\(h(2)=7\\). \\(h(5)\\)?", answer: "16" },
        { prompt: "\\(f(x)=x^4+x^2f'(1)\\). \\(f'(1)\\)?", answer: "\\(-4\\)", method: "\\(a=4+2a\\)" },
      ],
      pyqExampleId: "6d0761e8-1044-4e90-9d55-702d977a71dd",
      traps: [
        {
          title: "Do not differentiate the constant",
          body: "\\(f'(1)\\) is a fixed number. In \\(3x\\,f'(1)\\) only the \\(x\\) is differentiated.",
        },
        {
          title: "Start with the highest derivative",
          body: "The highest one often has no unknowns. In a cubic with leading term \\(x^3\\), \\(f'''(x)\\) is 6 at once.",
        },
      ],
    },
  ],
};
