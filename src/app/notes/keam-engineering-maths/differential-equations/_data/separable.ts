import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Separating the Variables",
  title: "Separating the Variables",
  oneLineDefinition:
    "Taking x and y to different sides, using a condition, and substituting when they do not separate.",
  whyItMatters:
    "13 questions, 11 of them EASY. Factorise first, because the separation is often hidden in a product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemde-separate",
      name: "Separate and integrate",
      intuition:
        "If \\(\\dfrac{dy}{dx}\\) is a function of \\(x\\) times a function of \\(y\\), each side can be integrated on its own.",
      definition:
        "- \\(\\dfrac{dy}{dx}=f(x)g(y)\\) becomes \\(\\dfrac{dy}{g(y)}=f(x)\\,dx\\).\n" +
        "- Four terms often factorise in pairs: \\(xy+ax+by+ab=(x+b)(y+a)\\).\n" +
        "- If the top is not of lower degree than the bottom, divide first.\n" +
        "- When all terms are logarithms, write the constant as \\(\\log C\\).",
      formula: {
        label: "Separable equation",
        latex: "\\int\\dfrac{dy}{g(y)}=\\int f(x)\\,dx+C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=\\dfrac{y+1}{y+4}\\).",
        steps: [
          "\\(\\dfrac{y+4}{y+1}\\,dy=dx\\), and \\(\\dfrac{y+4}{y+1}=1+\\dfrac{3}{y+1}\\).",
        ],
        answer: "\\(y+3\\log|y+1|=x+C\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=e^{x-y}\\).",
        steps: [
          "\\(e^y\\,dy=e^x\\,dx\\).",
        ],
        answer: "\\(e^y=e^x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{dy}{dx}=\\dfrac xy\\)?", answer: "\\(y^2-x^2=C\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}=\\dfrac yx\\)?", answer: "\\(y=Cx\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}=1+y^2\\)?", answer: "\\(\\tan^{-1}y=x+C\\)" },
        { prompt: "Factorise \\(xy+3x-y-3\\).", answer: "\\((x-1)(y+3)\\)" },
      ],
      pyqExampleId: "700ae60b-f8ad-4ac6-9e63-a55b26ab811d",
      traps: [
        {
          title: "Minus from inside",
          body: "\\(\\displaystyle\\int\\dfrac{dy}{5-y}=-\\log|5-y|\\). The minus comes from the derivative of \\(5-y\\) and is often forgotten.",
        },
        {
          title: "Products of the logs",
          body: "\\(\\log\\sin x+\\log(e^y+1)=\\log C\\) gives a product equal to \\(C\\). A quotient, \\(e^y+1=C\\sin x\\), is printed as another option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemde-condition",
      name: "Using a given condition",
      intuition:
        "The general solution is a family of curves. One given point selects one curve, so the constant becomes a number.",
      definition:
        "- Integrate first, then put in the point to find \\(C\\).\n" +
        "- \\(\\dfrac{dy}{dx}=ky\\) gives \\(y=y_0e^{kx}\\), where \\(y_0=y(0)\\).\n" +
        "- If the form of the solution is given, compare the coefficients.",
      formula: {
        label: "Growth and decay",
        latex: "\\dfrac{dy}{dx}=ky\\ \\Rightarrow\\ y=y_0e^{kx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=3x^2y\\) with \\(y(0)=4\\).",
        steps: [
          "\\(\\log y=x^3+c\\), so \\(y=Ae^{x^3}\\).",
          "\\(A=4\\).",
        ],
        answer: "\\(y=4e^{x^3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x\\,dy=2y\\,dx\\) with \\(y(1)=5\\).",
        steps: [
          "\\(\\log|y|=2\\log|x|+c\\), so \\(y=Ax^2\\).",
        ],
        answer: "\\(y=5x^2\\)",
      },
      practiceSet: [
        { prompt: "\\(y'=y\\), \\(y(0)=7\\)?", answer: "\\(y=7e^x\\)" },
        { prompt: "\\(y'=6x\\), \\(y(1)=1\\)?", answer: "\\(y=3x^2-2\\)" },
        { prompt: "\\(y'=-4y\\), \\(y(0)=2\\)?", answer: "\\(y=2e^{-4x}\\)" },
        { prompt: "\\(y\\,y'=x\\), \\(y(0)=3\\)?", answer: "\\(y^2=x^2+9\\)" },
      ],
      pyqExampleId: "102cfc7e-a1f3-4000-a06c-405aebb28b6b",
      traps: [
        {
          title: "Half or double",
          body: "\\(y=2y'\\) means \\(y'=\\dfrac y2\\), so the power is \\(\\dfrac x2\\). Reading it as \\(y'=2y\\) gives \\(e^{2x}\\).",
        },
        {
          title: "The constant multiplies",
          body: "In \\(y=Ce^{x/2}\\) the constant is a factor. \\(e^{x/2}+2\\) is not a solution of the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemde-substitute",
      name: "Substitution before separating",
      intuition:
        "If \\(x\\) and \\(y\\) appear only in one fixed combination, name it \\(v\\). In \\(v\\) and \\(x\\) the equation separates.",
      definition:
        "- Only \\(\\dfrac yx\\) appears: put \\(y=vx\\), so \\(\\dfrac{dy}{dx}=v+x\\dfrac{dv}{dx}\\).\n" +
        "- Only \\(ax+by\\) appears: put \\(v=ax+by\\), so \\(\\dfrac{dv}{dx}=a+b\\dfrac{dy}{dx}\\).\n" +
        "- At the end replace \\(v\\) and cancel any \\(x\\) that is on both sides.",
      formula: {
        label: "Homogeneous equation",
        latex: "y=vx\\ \\Rightarrow\\ \\dfrac{dy}{dx}=v+x\\dfrac{dv}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=\\dfrac yx+\\sec\\dfrac yx\\).",
        steps: [
          "\\(v+x\\dfrac{dv}{dx}=v+\\sec v\\), so \\(\\cos v\\,dv=\\dfrac{dx}{x}\\).",
        ],
        answer: "\\(\\sin\\dfrac yx=\\log|x|+C\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx}=(4x+y)^2\\).",
        steps: [
          "\\(v=4x+y\\): \\(\\dfrac{dv}{dx}=4+v^2\\).",
          "\\(\\dfrac12\\tan^{-1}\\dfrac v2=x+c\\).",
        ],
        answer: "\\(\\tan^{-1}\\dfrac{4x+y}{2}=2x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(v=x-y\\). \\(\\dfrac{dv}{dx}\\)?", answer: "\\(1-\\dfrac{dy}{dx}\\)" },
        { prompt: "\\(\\dfrac{dy}{dx}=\\dfrac{x+3y}{x}\\) in \\(v\\)?", answer: "\\(x\\dfrac{dv}{dx}=1+2v\\)" },
        { prompt: "Which substitution for \\(\\dfrac{dy}{dx}=\\cos(x+y)\\)?", answer: "\\(v=x+y\\)" },
        { prompt: "Which substitution for \\(\\dfrac{dy}{dx}=\\dfrac{x^2+y^2}{xy}\\)?", answer: "\\(y=vx\\)" },
      ],
      pyqExampleId: "e5e20136-f117-47f0-ac6e-4217335427ee",
      traps: [
        {
          title: "Differentiate v fully",
          body: "With \\(v=x+y\\), \\(\\dfrac{dv}{dx}=1+\\dfrac{dy}{dx}\\). Leaving out the 1 leads to \\(y=\\dfrac13(x+y)^3+c\\), which is printed.",
        },
        {
          title: "Keep the fraction upright",
          body: "\\(x\\dfrac{dv}{dx}=\\dfrac{f(v)}{f'(v)}\\) gives \\(\\dfrac{f'(v)}{f(v)}dv=\\dfrac{dx}{x}\\). The fraction turns over when it changes sides.",
        },
      ],
    },
  ],
};
