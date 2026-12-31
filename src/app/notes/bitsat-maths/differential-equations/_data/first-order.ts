import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_DE_FIRST_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Forming and Solving First Order Equations",
  title: "Forming and Solving First Order Equations",
  oneLineDefinition:
    "Reading order and degree, and solving first order equations by recognising their type.",
  whyItMatters:
    "6 questions, 3 of them EASY. Once you name the type, the steps are fixed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmde-order",
      name: "Order and degree",
      intuition:
        "Order says how many times \\(y\\) has been differentiated at most. Degree is the power of that highest derivative, after the equation is made polynomial in derivatives.",
      definition:
        "- **Order**: the highest derivative present.\n" +
        "- **Degree**: the power of the highest derivative, once no roots or fractions remain on derivatives.\n" +
        "- Powers of lower derivatives do not matter.\n" +
        "- If a derivative sits inside \\(\\sin\\), \\(\\log\\) or \\(e^{(\\ )}\\), the degree is not defined.",
      formula: {
        label: "Order and degree",
        latex: "\\left(\\tfrac{d^my}{dx^m}\\right)^{p}+\\dots=0\\Rightarrow m,\\;p",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\sqrt{1+(y')^2}=y''\\).",
        steps: [
          "Square: \\(1+(y')^2=(y'')^2\\).",
          "Highest derivative \\(y''\\), power 2.",
        ],
        answer: "Order 2, degree 2",
      },
      selfCheckExample: {
        prompt: "Find the order and degree of \\(y''+\\sin(y')=0\\).",
        steps: [
          "The highest derivative is \\(y''\\).",
          "\\(y'\\) is inside a sine, so it is not a polynomial.",
        ],
        answer: "Order 2, degree not defined",
      },
      practiceSet: [
        { prompt: "Order of \\(y'''+y=0\\)?", answer: "\\(3\\)" },
        { prompt: "Degree of \\((y')^4+y=x\\)?", answer: "\\(4\\)" },
        { prompt: "Degree of \\(y''=\\sqrt{y}\\)?", answer: "\\(1\\)" },
        { prompt: "Order of \\((y')^7=x\\)?", answer: "\\(1\\)" },
      ],
      pyqExampleId: "33d28e25-e0f6-4c82-89b1-f4b888d99561",
      traps: [
        {
          title: "Taking the largest power",
          body: "The degree is the power of the highest order derivative, even if a lower derivative has a bigger power.",
        },
        {
          title: "Order read as a power",
          body: "Order counts differentiations. A cube on a second derivative does not make the order 3.",
        },
        {
          title: "Roots left in place",
          body: "Clear square roots on derivatives before reading the degree.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmde-linear",
      name: "Linear equations and the integrating factor",
      intuition:
        "Multiplying a linear equation by the right factor turns the left side into the derivative of one product. Then you just integrate.",
      definition:
        "- **Standard form**: \\(\\dfrac{dy}{dx}+P(x)\\,y=Q(x)\\), with coefficient of \\(\\dfrac{dy}{dx}\\) equal to 1.\n" +
        "- **Integrating factor**: \\(\\displaystyle I=e^{\\int P\\,dx}\\).\n" +
        "- **Solution**: \\(\\displaystyle y\\,I=\\int Q\\,I\\,dx+C\\).\n" +
        "- \\(e^{k\\log x}=x^k\\).\n" +
        "- Keep the sign of \\(P\\). A minus sign flips the factor to a reciprocal.",
      formula: {
        label: "Solution of the linear equation",
        latex: "y\\,I=\\int QI\\,dx+C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}+\\dfrac3x y=5x\\).",
        steps: [
          "\\(I=e^{3\\log x}=x^3\\).",
          "\\(\\displaystyle yx^3=\\int5x^4\\,dx=x^5+C\\).",
        ],
        answer: "\\(y=x^2+\\dfrac{C}{x^3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}+y\\cot x=\\cos x\\).",
        steps: [
          "\\(I=e^{\\log\\sin x}=\\sin x\\).",
          "\\(\\displaystyle y\\sin x=\\int\\sin x\\cos x\\,dx\\).",
        ],
        answer: "\\(y\\sin x=\\dfrac{\\sin^2x}{2}+C\\)",
      },
      practiceSet: [
        { prompt: "Factor for \\(y'+2y=x\\)?", answer: "\\(e^{2x}\\)" },
        { prompt: "Factor for \\(y'-\\dfrac1x y=1\\)?", answer: "\\(\\dfrac1x\\)" },
        { prompt: "Factor for \\(y'+\\dfrac4x y=0\\)?", answer: "\\(x^4\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{f'}{f}dx\\)?", answer: "\\(\\log|f|\\)" },
      ],
      pyqExampleId: "31117453-c853-4894-8ddb-65bade2a6714",
      traps: [
        {
          title: "Not dividing first",
          body: "\\(P\\) is read only after the coefficient of \\(\\dfrac{dy}{dx}\\) is 1.",
        },
        {
          title: "Dropping the minus sign",
          body: "With \\(P=-\\dfrac{k}{x}\\) the factor is \\(x^{-k}\\), not \\(x^{k}\\).",
        },
        {
          title: "Stopping at log form",
          body: "Simplify \\(e^{\\log f}\\) to \\(f\\) before using it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmde-exact",
      name: "Seeing a whole derivative",
      intuition:
        "Sometimes the left side is already the derivative of a product or a quotient. Then no factor is needed.",
      definition:
        "- Product: \\(f\\,y'+f'\\,y=(fy)'\\).\n" +
        "- Quotient: \\(\\dfrac{f\\,y'-f'\\,y}{f^2}=\\left(\\dfrac{y}{f}\\right)'\\).\n" +
        "- A minus sign suggests a quotient: divide by the square of the factor.\n" +
        "- Integrate both sides and add \\(C\\) once.",
      formula: {
        label: "Quotient rule read backwards",
        latex: "\\dfrac{fy'-f'y}{f^2}=\\dfrac{d}{dx}\\left(\\dfrac yf\\right)",
      },
      authoredExample: {
        prompt: "Solve \\((x-2)\\dfrac{dy}{dx}-y=(x-2)^2\\cos x\\).",
        steps: [
          "Divide by \\((x-2)^2\\).",
          "\\(\\left(\\dfrac{y}{x-2}\\right)'=\\cos x\\).",
        ],
        answer: "\\(\\dfrac{y}{x-2}=\\sin x+C\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\((x^2+4)\\,y'+2xy=3x^2\\).",
        steps: [
          "Left side is \\(\\left(y(x^2+4)\\right)'\\).",
        ],
        answer: "\\(y(x^2+4)=x^3+C\\)",
      },
      practiceSet: [
        { prompt: "\\(x\\,dy+y\\,dx=d(\\ ?\\ )\\)", answer: "\\(xy\\)" },
        { prompt: "\\(\\dfrac{x\\,dy-y\\,dx}{x^2}=d(\\ ?\\ )\\)", answer: "\\(\\dfrac yx\\)" },
        { prompt: "\\(\\displaystyle\\int\\cot x\\,dx\\)?", answer: "\\(\\log|\\sin x|\\)" },
        { prompt: "\\(\\displaystyle\\int e^{2x}dx\\)?", answer: "\\(\\dfrac{e^{2x}}{2}\\)" },
      ],
      pyqExampleId: "57e1f3cd-7006-41be-850a-dd8b1c2fc170",
      traps: [
        {
          title: "Forgetting the factor from the exponent",
          body: "\\(\\displaystyle\\int e^{kx}dx=\\dfrac{e^{kx}}{k}\\). Multiply out the \\(\\dfrac1k\\) when you match options.",
        },
        {
          title: "Minus sign read as a product",
          body: "\\(fy'-f'y\\) is not a product derivative. It needs the quotient form.",
        },
        {
          title: "Constant in the wrong place",
          body: "Add \\(C\\) when you integrate, and only then divide or multiply.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmde-substitute",
      name: "Substituting to make it linear",
      intuition:
        "Some equations are linear in a function of \\(y\\), such as \\(\\tan y\\). Call that function \\(t\\) and solve for \\(t\\).",
      definition:
        "- Divide so that all \\(y\\) terms become \\(g(y)\\) and \\(g'(y)\\dfrac{dy}{dx}\\).\n" +
        "- Put \\(t=g(y)\\), so \\(\\dfrac{dt}{dx}=g'(y)\\dfrac{dy}{dx}\\).\n" +
        "- Solve the linear equation in \\(t\\).\n" +
        "- \\(\\dfrac{\\sin2y}{\\cos^2y}=2\\tan y\\).\n" +
        "- For \\(\\displaystyle\\int x^3e^{x^2}dx\\) put \\(u=x^2\\), then integrate by parts.",
      formula: {
        label: "After the substitution",
        latex: "\\dfrac{dt}{dx}+P(x)\\,t=Q(x)",
      },
      authoredExample: {
        prompt: "Solve \\(\\sec^2y\\,\\dfrac{dy}{dx}+\\dfrac1x\\tan y=x\\).",
        steps: [
          "\\(t=\\tan y\\): \\(t'+\\dfrac{t}{x}=x\\).",
          "Factor \\(x\\): \\(\\displaystyle tx=\\int x^2dx\\).",
        ],
        answer: "\\(x\\tan y=\\dfrac{x^3}{3}+C\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(e^y\\dfrac{dy}{dx}+e^y=x\\).",
        steps: [
          "\\(t=e^y\\): \\(t'+t=x\\).",
          "\\(\\displaystyle te^x=\\int xe^x\\,dx=(x-1)e^x+C\\).",
        ],
        answer: "\\(e^y=x-1+Ce^{-x}\\)",
      },
      practiceSet: [
        { prompt: "Derivative of \\(\\tan y\\) with respect to \\(x\\)?", answer: "\\(\\sec^2y\\,y'\\)" },
        { prompt: "\\(t=y^2\\). \\(\\dfrac{dt}{dx}\\)?", answer: "\\(2y\\,y'\\)" },
        { prompt: "\\(\\displaystyle\\int ue^u\\,du\\)?", answer: "\\((u-1)e^u+C\\)" },
        { prompt: "Factor for \\(t'+4xt=1\\)?", answer: "\\(e^{2x^2}\\)" },
      ],
      pyqExampleId: "9eba9a78-52a5-4e95-b566-cbaf5024e7d4",
      traps: [
        {
          title: "Losing the chain rule",
          body: "When you put \\(t=g(y)\\), the derivative \\(\\dfrac{dt}{dx}\\) already includes \\(\\dfrac{dy}{dx}\\). Do not add it again.",
        },
        {
          title: "Factor without integrating",
          body: "The factor is \\(e\\) to the integral of \\(P\\), not \\(e\\) to \\(P\\).",
        },
        {
          title: "Stopping in t",
          body: "Write the answer back in \\(y\\) before comparing with the options.",
        },
      ],
    },
  ],
};
