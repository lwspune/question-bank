import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DE_SOLVE_NOTE: SubtopicNote = {
  subtopicName: "Solving First Order Equations",
  title: "Solving First Order Equations",
  oneLineDefinition:
    "Separating the variables, substituting for a repeated group, and using an integrating factor.",
  whyItMatters:
    "8 questions, 3 of them from 2022 and 3 from 2026. Look for a linear equation first, then try to separate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmde-separate",
      name: "Separable equations and substitution",
      intuition:
        "If all \\(y\\) can go with \\(dy\\) and all \\(x\\) with \\(dx\\), each side can be integrated alone. If a group such as \\(x+y\\) is repeated, give the group a new name. The new equation then separates.",
      definition:
        "- \\(\\dfrac{dy}{dx}=g(x)h(y)\\): write \\(\\dfrac{dy}{h(y)}=g(x)\\,dx\\).\n" +
        "- For \\(f(x+y)\\) put \\(v=x+y\\), so \\(\\dfrac{dv}{dx}=1+\\dfrac{dy}{dx}\\).\n" +
        "- For \\(e^{y'}=g(x)\\) take the log first.\n" +
        "- An equation with an integral of \\(f\\): differentiate it once.\n" +
        "- \\(\\displaystyle\\int\\log t\\,dt=t\\log t-t\\).",
      formula: {
        label: "Substitution for x + y",
        latex: "v=x+y\\ \\Rightarrow\\ \\dfrac{dv}{dx}=1+\\dfrac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=1+x+y+xy\\) with \\(y=0\\) at \\(x=0\\).",
        steps: [
          "The right side is \\((1+x)(1+y)\\).",
          "\\(\\log(1+y)=x+\\dfrac{x^2}{2}+C\\), and \\(C=0\\).",
        ],
        answer: "\\(\\log(1+y)=x+\\dfrac{x^2}2\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=\\cos(x+y)\\).",
        steps: [
          "\\(v=x+y\\) gives \\(\\dfrac{dv}{dx}=1+\\cos v=2\\cos^2\\dfrac v2\\).",
          "\\(\\displaystyle\\int\\dfrac12\\sec^2\\dfrac v2\\,dv=x+C\\).",
        ],
        answer: "\\(\\tan\\dfrac{x+y}{2}=x+C\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(y'=2xy\\).", answer: "\\(y=Ce^{x^2}\\)" },
        { prompt: "Solve \\(y'=e^{x-y}\\).", answer: "\\(e^y=e^x+C\\)" },
        { prompt: "\\(y'=y,\\ y(0)=5\\)?", answer: "\\(y=5e^x\\)" },
        { prompt: "Solve \\(y'=1+y^2\\).", answer: "\\(\\tan^{-1}y=x+C\\)" },
      ],
      pyqExampleId: "6020a810-dcb4-4db1-8c25-d4134a1b45ae",
      traps: [
        {
          title: "Sign of the extra x",
          body: "\\(\\displaystyle\\int\\log(x+1)dx=(x+1)\\log(x+1)-x\\). Moving \\(-x\\) to the left gives \\(y+x-3\\). An option with \\(y-x-3\\) was printed next to it.",
        },
        {
          title: "Differentiate the integral",
          body: "\\(\\displaystyle\\int xf(x)dx+\\dfrac{f(x)}2=0\\) gives \\(xf+\\dfrac{f'}2=0\\), so \\(\\dfrac{f'}f=-2x\\). The solution is \\(e^{-x^2}\\), not \\(e^{-2x}\\), because \\(-2x\\) still has to be integrated.",
        },
        {
          title: "Compare degrees",
          body: "\\(\\sqrt x\\sqrt[3]y\\) has degree \\(\\dfrac12+\\dfrac13=\\dfrac56\\), and \\((x+y)^n\\) has degree \\(n\\). With \\(y=cx\\) both sides are powers of \\(x\\), so \\(n=\\dfrac56\\).",
        },
        {
          title: "The constant belongs with x",
          body: "After the substitution, \\(\\tan^{-1}v=x+C\\). An option without \\(x\\) on the right cannot satisfy the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmde-linear",
      name: "Linear equations",
      intuition:
        "In \\(y'+Py=Q\\) the left side is almost the derivative of a product. Multiply by the integrating factor, and it becomes exactly the derivative of \\(y\\) times that factor. Then one integration finishes the work.",
      definition:
        "- Standard form: \\(\\dfrac{dy}{dx}+Py=Q\\), with 1 in front of \\(\\dfrac{dy}{dx}\\).\n" +
        "- Integrating factor \\(\\displaystyle F=e^{\\int P\\,dx}\\).\n" +
        "- Solution: \\(\\displaystyle yF=\\int QF\\,dx+C\\).\n" +
        "- \\(e^{\\log u}=u\\) and \\(e^{\\dfrac12\\log u}=\\sqrt u\\).\n" +
        "- \\(P=\\tan x\\) gives \\(\\sec x\\); \\(P=\\cot x\\) gives \\(\\sin x\\); \\(P=\\dfrac kx\\) gives \\(x^k\\).",
      formula: {
        label: "Solution of a linear equation",
        latex: "y\\,e^{\\int P\\,dx}=\\int Q\\,e^{\\int P\\,dx}\\,dx+C",
      },
      authoredExample: {
        prompt: "\\(\\dfrac{dy}{dx}+\\dfrac{2y}{x}=5x^2\\) and \\(y(1)=3\\). Find \\(y(2)\\).",
        steps: [
          "\\(F=x^2\\), so \\(\\displaystyle x^2y=\\int5x^4dx=x^5+C\\).",
          "\\(3=1+C\\) gives \\(C=2\\).",
          "\\(4y=32+2\\).",
        ],
        answer: "\\(\\dfrac{17}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\((1+x^2)\\dfrac{dy}{dx}+4xy=x\\).",
        steps: [
          "\\(P=\\dfrac{4x}{1+x^2}\\) and \\(\\displaystyle\\int P\\,dx=2\\log(1+x^2)\\).",
        ],
        answer: "\\((1+x^2)^2\\)",
      },
      practiceSet: [
        { prompt: "Factor for \\(y'+3y=x\\)?", answer: "\\(e^{3x}\\)" },
        { prompt: "Factor for \\(y'+y\\cot x=1\\)?", answer: "\\(\\sin x\\)" },
        { prompt: "Factor for \\(y'-\\dfrac yx=1\\)?", answer: "\\(\\dfrac1x\\)" },
        { prompt: "Factor for \\(xy'+2y=x\\)?", answer: "\\(x^2\\)" },
      ],
      pyqExampleId: "27c171b3-e96b-48e1-b00b-7bf77184d1a0",
      traps: [
        {
          title: "Divide first",
          body: "\\((1+x^2)y'+xy=1\\) must be divided by \\(1+x^2\\) before you read \\(P\\). The options \\(\\dfrac12\\log(1+x^2)\\) and \\(\\dfrac{x}{1+x^2}\\) stop at \\(\\displaystyle\\int P\\) and at \\(P\\).",
        },
        {
          title: "When C is not given",
          body: "In \\(2y(2)-y(1)\\) the constant gives \\(2\\cdot\\dfrac c2-c=0\\). So the question can be answered without a starting value. In 2022 another question gave no starting value, and there everybody got the mark.",
        },
        {
          title: "Multiply Q too",
          body: "The right side is \\(\\displaystyle\\int QF\\,dx\\), not \\(\\displaystyle\\int Q\\,dx\\). With \\(Q=F=\\sec x\\) it is \\(\\displaystyle\\int\\sec^2x\\,dx=\\tan x\\).",
        },
      ],
    },
  ],
};
