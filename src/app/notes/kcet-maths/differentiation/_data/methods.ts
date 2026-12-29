import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DF_METHODS_NOTE: SubtopicNote = {
  subtopicName: "Implicit, Logarithmic and Parametric Differentiation",
  title: "Implicit, Logarithmic and Parametric Differentiation",
  oneLineDefinition:
    "Differentiating when y is not alone, when x is in the power, and when x and y both depend on a third letter.",
  whyItMatters:
    "7 questions, 3 of them from 2022. Choose the method from the shape of the equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdf-implicit",
      name: "Implicit equations",
      intuition:
        "\\(y\\) is a function of \\(x\\) even when it is mixed into the equation. So every term with \\(y\\) gets an extra factor \\(\\dfrac{dy}{dx}\\) from the chain rule. Then collect those terms and solve.",
      definition:
        "- \\(\\dfrac{d}{dx}y^n=ny^{n-1}y'\\) and \\(\\dfrac{d}{dx}e^y=e^yy'\\).\n" +
        "- \\(\\dfrac{d}{dx}(xy)=y+xy'\\).\n" +
        "- Remove roots first: \\(y=\\sqrt[3]{\\dots}\\) becomes \\(y^3=\\dots\\)\n" +
        "- For values at a point: find \\(y\\) there first, then \\(y'\\), then \\(y''\\).\n" +
        "- \\(y''\\) from \\(e^yy'\\): \\(e^y(y')^2+e^yy''\\).",
      formula: {
        label: "Product of x and y",
        latex: "\\dfrac{d}{dx}(xy)=y+x\\,\\dfrac{dy}{dx}",
      },
      authoredExample: {
        prompt: "\\(y=\\sqrt{\\sin x+y}\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(y^2=\\sin x+y\\).",
          "\\(2yy'=\\cos x+y'\\).",
        ],
        answer: "\\(\\dfrac{\\cos x}{2y-1}\\)",
      },
      selfCheckExample: {
        prompt: "\\(y^3+xy=8\\). Find \\(y\\) and \\(y'\\) at \\(x=0\\).",
        steps: [
          "\\(y^3=8\\), so \\(y=2\\).",
          "\\(3y^2y'+y+xy'=0\\) gives \\(12y'+2=0\\).",
        ],
        answer: "\\(y=2\\), \\(y'=-\\dfrac16\\)",
      },
      practiceSet: [
        { prompt: "\\(x^2+y^2=9\\). \\(y'\\)?", answer: "\\(-\\dfrac xy\\)" },
        { prompt: "\\(xy=5\\). \\(y'\\)?", answer: "\\(-\\dfrac yx\\)" },
        { prompt: "\\(\\dfrac{d}{dx}y^4\\)?", answer: "\\(4y^3y'\\)" },
        { prompt: "\\(\\sin y=x\\). \\(y'\\)?", answer: "\\(\\sec y\\)" },
      ],
      pyqExampleId: "3154f28a-cb06-45fc-89e9-673df83b3a00",
      traps: [
        {
          title: "Do not lose y prime",
          body: "In \\(y^3=\\tan x+y\\) the right side also has a \\(y\\), so \\(y'\\) appears on both sides. That is where \\(3y^2-1\\) comes from.",
        },
        {
          title: "Second derivative at a point",
          body: "Differentiate the equation again before you put in numbers. For \\(e^y+xy=e\\), the term \\(xy'\\) gives \\(y'+xy''\\), so \\(2y'\\) appears in all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdf-log",
      name: "Logarithmic differentiation",
      intuition:
        "When \\(x\\) stands in both the base and the power, neither the power rule nor the exponential rule fits. A logarithm brings the power down, and a product is easy to differentiate.",
      definition:
        "- \\(y=u^v\\): \\(\\log y=v\\log u\\), so \\(y'=u^v\\left(v'\\log u+\\dfrac{vu'}{u}\\right)\\).\n" +
        "- \\(\\dfrac{d}{dx}x^x=x^x(1+\\log x)\\).\n" +
        "- A sum such as \\(x^{\\sin x}+(\\sin x)^x\\): differentiate each part on its own. \\(\\log(a+b)\\) cannot be split.\n" +
        "- \\(\\log1=0\\) makes many terms vanish at the given point.",
      formula: {
        label: "Derivative of a power with a variable base and index",
        latex: "\\dfrac{d}{dx}u^v=u^v\\left(v'\\log u+\\dfrac{v\\,u'}{u}\\right)",
      },
      authoredExample: {
        prompt: "\\(y=5x^{2x}\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=1\\).",
        steps: [
          "\\(\\log y=\\log5+2x\\log x\\), so \\(\\dfrac{y'}{y}=2\\log x+2\\).",
          "At 1: \\(y=5\\) and \\(y'=5\\cdot2\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Find the derivative of \\(x^{\\cos x}\\) at \\(x=\\dfrac\\pi2\\).",
        steps: [
          "\\(x^{\\cos x}\\left(-\\sin x\\log x+\\dfrac{\\cos x}{x}\\right)\\).",
          "The first factor is 1 and \\(\\cos\\dfrac\\pi2=0\\).",
        ],
        answer: "\\(-\\log\\dfrac\\pi2\\)",
      },
      practiceSet: [
        { prompt: "\\((x^x)'\\) at \\(x=1\\)?", answer: "1" },
        { prompt: "\\((3^x)'\\)?", answer: "\\(3^x\\log3\\)" },
        { prompt: "\\((x^3)'\\)?", answer: "\\(3x^2\\)" },
        { prompt: "\\(\\log\\) of \\(x^{\\sin x}\\)?", answer: "\\(\\sin x\\log x\\)" },
      ],
      pyqExampleId: "c651b93f-92bc-4a26-a76f-88c3310412ea",
      traps: [
        {
          title: "The factor in front",
          body: "In \\(2x^{3x}\\) the 2 is not raised to the power. At \\(x=1\\), \\(y=2\\), so the answer is \\(2\\cdot3\\) and not 3.",
        },
        {
          title: "Never take the log of a sum",
          body: "For \\(y=x^{\\sin x}+(\\sin x)^x\\) work on the two parts separately. At \\(\\dfrac\\pi2\\) the second part has derivative 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdf-parametric",
      name: "Parametric form and one function with respect to another",
      intuition:
        "If \\(x\\) and \\(y\\) both run with a clock \\(t\\), the slope is how fast \\(y\\) moves divided by how fast \\(x\\) moves. A derivative \"with respect to another function\" is the same idea, with \\(x\\) as the clock.",
      definition:
        "- \\(\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}\\).\n" +
        "- Derivative of \\(u\\) with respect to \\(v\\): \\(\\dfrac{du/dx}{dv/dx}\\).\n" +
        "- \\(x=a\\cos^3t\\), \\(y=a\\sin^3t\\): slope \\(-\\tan t\\).\n" +
        "- At a given point \\((x,y)\\), use the relation between \\(x\\) and \\(y\\). You may not need \\(t\\) itself.",
      formula: {
        label: "Parametric slope",
        latex: "\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "\\(x=2t^3\\) and \\(y=t^4+1\\). Find \\(\\dfrac{dy}{dx}\\) at \\(t=3\\).",
        steps: [
          "\\(\\dfrac{4t^3}{6t^2}=\\dfrac{2t}{3}\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(e^x\\) with respect to \\(x^2\\).",
        steps: [
          "\\(\\dfrac{e^x}{2x}\\).",
        ],
        answer: "\\(\\dfrac{e^x}{2x}\\)",
      },
      practiceSet: [
        { prompt: "\\(x=5\\cos t\\), \\(y=5\\sin t\\). Slope at \\(t=\\dfrac\\pi4\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(x=t^2\\), \\(y=2t\\). Slope?", answer: "\\(\\dfrac1t\\)" },
        { prompt: "\\(\\log x\\) with respect to \\(x\\)?", answer: "\\(\\dfrac1x\\)" },
        { prompt: "\\(x^3\\) with respect to \\(x^2\\)?", answer: "\\(\\dfrac{3x}{2}\\)" },
      ],
      pyqExampleId: "0a7284d0-18bd-4368-b689-b6ca8d874956",
      traps: [
        {
          title: "Which goes below",
          body: "\"\\(\\sin x\\) with respect to \\(\\log x\\)\" puts the derivative of \\(\\log x\\) below. Dividing by \\(\\dfrac1x\\) means multiplying by \\(x\\), so \\(x\\cos x\\).",
        },
        {
          title: "Use the point",
          body: "At \\((1,1)\\) the values \\(e^\\theta\\sin\\theta\\) and \\(e^\\theta\\cos\\theta\\) are equal, so \\(\\sin\\theta=\\cos\\theta\\). This makes the top of the slope 0 without finding \\(\\theta\\).",
        },
      ],
    },
  ],
};
