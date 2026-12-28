import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Implicit and Parametric Differentiation",
  title: "Implicit and Parametric Differentiation",
  oneLineDefinition:
    "Finding dy/dx when y is not given directly in terms of x, or when both depend on a third variable.",
  whyItMatters:
    "12 questions, 5 of them MODERATE and 1 HARD. In each one you divide by something at the end, so keep the order of the division clear.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-implicit",
      name: "Implicit differentiation at a point",
      intuition:
        "Treat \\(y\\) as a function of \\(x\\), so every \\(y\\) that you differentiate brings a factor \\(\\dfrac{dy}{dx}\\). Put the numbers in straight after differentiating. Then only one small equation is left to solve.",
      definition:
        "- \\(\\dfrac{d}{dx}y^n=ny^{n-1}\\dfrac{dy}{dx}\\) and \\(\\dfrac{d}{dx}(xy)=y+x\\dfrac{dy}{dx}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\sqrt{y+c}=\\dfrac{1}{2\\sqrt{y+c}}\\cdot\\dfrac{dy}{dx}\\).\n" +
        "- If the equation has unknown constants, the point on the curve gives one more equation.",
      authoredExample: {
        prompt: "\\(x^2y+y^3=10\\). Find \\(\\dfrac{dy}{dx}\\) at \\((1,2)\\).",
        steps: [
          "\\(2xy+x^2y'+3y^2y'=0\\).",
          "Put in \\((1,2)\\): \\(4+y'+12y'=0\\).",
        ],
        answer: "\\(-\\dfrac{4}{13}\\)",
      },
      selfCheckExample: {
        prompt: "\\(y^2+3\\sqrt{x+1}=7\\). Find \\(\\dfrac{dy}{dx}\\) at \\((3,1)\\).",
        steps: [
          "\\(2yy'+\\dfrac{3}{2\\sqrt{x+1}}=0\\).",
          "\\(2y'+\\dfrac34=0\\).",
        ],
        answer: "\\(-\\dfrac38\\)",
      },
      practiceSet: [
        { prompt: "\\(x^2+y^2=25\\) at \\((3,4)\\)?", answer: "\\(-\\dfrac34\\)" },
        { prompt: "\\(xy=12\\) at \\((3,4)\\)?", answer: "\\(-\\dfrac43\\)" },
        { prompt: "\\(\\sin y=x\\) at \\((0,0)\\)?", answer: "1" },
        { prompt: "\\(\\sqrt x+\\sqrt y=5\\) at \\((4,9)\\)?", answer: "\\(-\\dfrac32\\)" },
      ],
      pyqExampleId: "be72c78f-d195-45df-99b4-38f1f54d8994",
      traps: [
        {
          title: "Use the point twice",
          body: "When a curve has two unknown constants, the slope gives one equation and the point lying on the curve gives the other. Many stop after the first.",
        },
        {
          title: "The constant on the right becomes 0",
          body: "Differentiate both sides. A number such as 10 or \\(e^2\\) on the right has derivative 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-parametric",
      name: "Parametric differentiation",
      intuition:
        "Both \\(x\\) and \\(y\\) change with \\(t\\). The slope is how fast \\(y\\) changes divided by how fast \\(x\\) changes. The common factors cancel, so simplify before you put in the value of \\(t\\).",
      definition:
        "- \\(\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}\\).\n" +
        "- To remove the parameter from an answer use \\(\\sin^2\\theta+\\cos^2\\theta=1\\).\n" +
        "- \\((p+q)^2=(p-q)^2+4pq\\), which helps when \\(pq=1\\), as with \\(\\sec\\theta\\) and \\(\\cos\\theta\\).",
      formula: {
        label: "Parametric slope",
        latex: "\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "\\(x=a(\\theta-\\sin\\theta)\\), \\(y=a(1-\\cos\\theta)\\). Find \\(\\dfrac{dy}{dx}\\) at \\(\\theta=\\dfrac{\\pi}{2}\\).",
        steps: [
          "\\(\\dfrac{dy}{d\\theta}=a\\sin\\theta\\) and \\(\\dfrac{dx}{d\\theta}=a(1-\\cos\\theta)\\).",
          "\\(\\dfrac{dy}{dx}=\\dfrac{\\sin\\theta}{1-\\cos\\theta}\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "\\(x=t^2\\), \\(y=t^3+1\\). Find \\(\\dfrac{dy}{dx}\\) at \\(t=2\\).",
        steps: [
          "\\(\\dfrac{3t^2}{2t}=\\dfrac{3t}{2}\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(x=\\cos^3\\theta\\), \\(y=\\sin^3\\theta\\). \\(\\dfrac{dy}{dx}\\)?", answer: "\\(-\\tan\\theta\\)" },
        { prompt: "\\(x=2\\cos\\theta\\), \\(y=3\\sin\\theta\\) at \\(\\theta=\\dfrac{\\pi}{4}\\)?", answer: "\\(-\\dfrac32\\)" },
        { prompt: "\\(x=\\log t\\), \\(y=t^2\\). \\(\\dfrac{dy}{dx}\\)?", answer: "\\(2t^2\\)" },
        { prompt: "\\(x=e^t\\), \\(y=e^{-t}\\). \\(\\dfrac{dy}{dx}\\)?", answer: "\\(-e^{-2t}\\)" },
      ],
      pyqExampleId: "51dbca4d-e28b-4d22-901a-96ee60104734",
      traps: [
        {
          title: "\\(y\\) on top",
          body: "\\(\\dfrac{dx/dt}{dy/dt}\\) is the reciprocal of the answer. Write \\(\\dfrac{dy}{dt}\\) first, so it goes on top.",
        },
        {
          title: "Answers may be in x and y",
          body: "If the options contain \\(x\\) and \\(y\\), do not expand everything in \\(\\theta\\). Keep powers such as \\(x^3\\) and \\(y^3\\) as single letters.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-respect",
      name: "One function with respect to another",
      intuition:
        "This is parametric differentiation with \\(x\\) as the parameter. Differentiate each function by \\(x\\) and divide. When the second function is simple, write the first one in terms of it instead.",
      definition:
        "- \\(\\dfrac{du}{dv}=\\dfrac{du/dx}{dv/dx}\\).\n" +
        "- If \\(v=\\cos x\\), write \\(u\\) using \\(\\cos x\\) only and differentiate directly.",
      formula: {
        label: "Derivative of u with respect to v",
        latex: "\\dfrac{du}{dv}=\\dfrac{du/dx}{dv/dx}",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\sin^2x\\) with respect to \\(\\cos x\\).",
        steps: [
          "Let \\(t=\\cos x\\). Then \\(\\sin^2x=1-t^2\\).",
          "\\(\\dfrac{d}{dt}(1-t^2)=-2t\\).",
        ],
        answer: "\\(-2\\cos x\\)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(x^3\\) with respect to \\(x^2\\), and find the value at \\(x=4\\).",
        steps: [
          "\\(\\dfrac{3x^2}{2x}=\\dfrac{3x}{2}\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "\\(\\log x\\) with respect to \\(x^2\\)?", answer: "\\(\\dfrac{1}{2x^2}\\)" },
        { prompt: "\\(e^{2x}\\) with respect to \\(e^x\\)?", answer: "\\(2e^x\\)" },
        { prompt: "\\(\\sin x\\) with respect to \\(\\cos x\\)?", answer: "\\(-\\cot x\\)" },
        { prompt: "\\(t^3-t\\) with respect to \\(t+2\\) at \\(t=2\\)?", answer: "11" },
      ],
      pyqExampleId: "ce138d0d-737d-4027-99e3-3207ad3f269b",
      traps: [
        {
          title: "Divide the derivatives, not the functions",
          body: "\\(\\dfrac{du}{dv}\\) is not the derivative of \\(\\dfrac uv\\). Differentiate each first.",
        },
        {
          title: "The point is a value of x",
          body: "\"At \\(x=4\\)\" means put \\(x=4\\) into \\(\\dfrac{3x}{2}\\). It does not mean \\(x^2=4\\).",
        },
      ],
    },
  ],
};
