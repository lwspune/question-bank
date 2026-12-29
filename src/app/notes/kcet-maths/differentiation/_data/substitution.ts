import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DF_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution and Second Derivatives",
  title: "Substitution and Second Derivatives",
  oneLineDefinition:
    "Simplifying an inverse trigonometric function before differentiating, and finding second derivatives quickly.",
  whyItMatters:
    "6 questions, 2 from 2023 and 2 from 2026. The right substitution turns the function into a straight line in the new letter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdf-inverse",
      name: "Inverse functions by substitution",
      intuition:
        "\\(\\dfrac{2x}{1+x^2}\\) looks like the double angle formula for \\(\\sin\\) with \\(x=\\tan\\theta\\). After this change, \\(\\sin^{-1}(\\sin2\\theta)\\) is just \\(2\\theta\\), and there is almost nothing left to differentiate.",
      definition:
        "- \\(x=\\tan\\theta\\): \\(\\dfrac{2x}{1+x^2}=\\sin2\\theta\\), \\(\\dfrac{1-x^2}{1+x^2}=\\cos2\\theta\\), \\(\\dfrac{2x}{1-x^2}=\\tan2\\theta\\).\n" +
        "- \\(x=\\cos\\theta\\): \\(2x^2-1=\\cos2\\theta\\) and \\(4x^3-3x=\\cos3\\theta\\).\n" +
        "- \\(\\sqrt{\\dfrac{a+x}{a-x}}\\): put \\(x=a\\cos2\\theta\\), and it becomes \\(\\cot\\theta\\).\n" +
        "- Check that the angle lies in the principal range of the inverse function.",
      visualizationSlug: "jee-inverse-trig-triangles",
      formula: {
        label: "For |x| at most 1",
        latex: "\\sin^{-1}\\dfrac{2x}{1+x^2}=2\\tan^{-1}x",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\cos^{-1}\\left(\\dfrac{1-x^2}{1+x^2}\\right)\\) for \\(x>0\\). Find \\(f'(3)\\).",
        steps: [
          "\\(f(x)=2\\tan^{-1}x\\).",
          "\\(f'(x)=\\dfrac{2}{1+x^2}=\\dfrac{2}{10}\\).",
        ],
        answer: "\\(\\dfrac15\\)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(\\sin^{-1}(3x-4x^3)\\) with respect to \\(\\sin^{-1}x\\) for small \\(x\\).",
        steps: [
          "With \\(x=\\sin\\theta\\) the first is \\(3\\theta\\) and the second is \\(\\theta\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(\\tan^{-1}\\dfrac{2x}{1-x^2}\\) for \\(|x|<1\\)?", answer: "\\(2\\tan^{-1}x\\)" },
        { prompt: "\\(\\cos^{-1}(2x^2-1)\\) for \\(0<x<1\\)?", answer: "\\(2\\cos^{-1}x\\)" },
        { prompt: "\\(\\dfrac{d}{dx}2\\tan^{-1}x\\) at \\(x=1\\)?", answer: "1" },
        { prompt: "\\(\\cos^2\\theta\\) in terms of \\(\\cos2\\theta\\)?", answer: "\\(\\dfrac{1+\\cos2\\theta}{2}\\)" },
      ],
      pyqExampleId: "f057db0b-7e93-42d9-a3a7-4d571124609b",
      traps: [
        {
          title: "Second order of a constant",
          body: "For \\(3\\theta\\) and \\(2\\theta\\) the first derivative of one with respect to the other is \\(\\dfrac32\\). The second derivative is 0. Both were printed, so read the order that is asked.",
        },
        {
          title: "Fraction upside down",
          body: "\\(\\dfrac{2}{1+\\dfrac14}=\\dfrac{2}{5/4}=\\dfrac85\\). The value \\(\\dfrac58\\) was printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdf-second",
      name: "Second derivatives after rewriting",
      intuition:
        "An endless root or a long sum looks frightening only until you name it. Call the endless part \\(t\\): it contains itself, so it satisfies a small equation. A sum with binomial coefficients is a power of \\((1+x)\\).",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2}\\) is the derivative of \\(\\dfrac{dy}{dx}\\).\n" +
        "- \\(t=\\sqrt{x\\sqrt{x\\cdots}}\\): \\(t^2=xt\\), so \\(t=x\\) for \\(x>0\\).\n" +
        "- \\(1+nx+\\dfrac{n(n-1)}{2}x^2+\\dots+x^n=(1+x)^n\\).\n" +
        "- \\((e^{ax})''=a^2e^{ax}\\) and \\(((1+x)^n)''=n(n-1)(1+x)^{n-2}\\).\n" +
        "- \\(e^{\\log k}=k\\).",
      formula: {
        label: "Second derivative of a power",
        latex: "\\dfrac{d^2}{dx^2}(1+x)^n=n(n-1)(1+x)^{n-2}",
      },
      authoredExample: {
        prompt: "\\(y=e^{2t}\\) with \\(t=\\sqrt{x\\sqrt{x\\sqrt{x\\cdots}}}\\) and \\(x>1\\). Find \\(\\dfrac{d^2y}{dx^2}\\) at \\(x=\\log5\\).",
        steps: [
          "\\(t=x\\), so \\(y=e^{2x}\\) and \\(y''=4e^{2x}\\).",
          "\\(e^{2\\log5}=25\\).",
        ],
        answer: "100",
      },
      selfCheckExample: {
        prompt: "\\(g(x)=1+4x+6x^2+4x^3+x^4\\). Find \\(g''(2)\\).",
        steps: [
          "\\(g(x)=(1+x)^4\\).",
          "\\(12\\cdot3^2\\).",
        ],
        answer: "108",
      },
      practiceSet: [
        { prompt: "\\((x^5)''\\)?", answer: "\\(20x^3\\)" },
        { prompt: "\\((\\sin2x)''\\)?", answer: "\\(-4\\sin2x\\)" },
        { prompt: "\\((\\log x)''\\)?", answer: "\\(-\\dfrac{1}{x^2}\\)" },
        { prompt: "\\(t=\\sqrt{6+\\sqrt{6+\\cdots}}\\). \\(t\\)?", answer: "3" },
      ],
      pyqExampleId: "459eaee0-dbcb-40d8-89ae-c8783f70da93",
      traps: [
        {
          title: "The power goes down by two",
          body: "\\(f''\\) has \\((1+x)^{n-2}\\), so at \\(x=1\\) it is \\(2^{n-2}\\). The option with \\(2^n\\) forgets this.",
        },
        {
          title: "Base of the log",
          body: "\\(e^x\\) at \\(x=\\log_e3\\) is 3. No calculator value of the logarithm is needed.",
        },
      ],
    },
  ],
};
