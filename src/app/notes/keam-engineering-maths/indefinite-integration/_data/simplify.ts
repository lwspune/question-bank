import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_SIMPLIFY_NOTE: SubtopicNote = {
  subtopicName: "Simplify, Then Integrate",
  title: "Simplify, Then Integrate",
  oneLineDefinition:
    "Turning an awkward integrand into plain powers or exponentials, integrating term by term, and using a given point to fix the constant.",
  whyItMatters:
    "10 questions, 9 of them EASY. The integral itself is one line. The marks are in the algebra that comes before it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-powers",
      name: "Reduce to powers and exponentials",
      intuition:
        "Only sums can be integrated term by term. A quotient or a product cannot. So factor and cancel, split the fraction, or collect the exponentials into one, until every term is \\(x^n\\) or \\(a^x\\).",
      definition:
        "- \\(\\displaystyle\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C\\) for \\(n\\ne-1\\), and \\(\\displaystyle\\int\\dfrac{dx}{x}=\\log|x|+C\\).\n" +
        "- \\(\\displaystyle\\int a^x\\,dx=\\dfrac{a^x}{\\log a}+C\\) and \\(\\displaystyle\\int e^{kx}\\,dx=\\dfrac{e^{kx}}{k}+C\\).\n" +
        "- \\(e^{k\\log x}=x^k\\), and \\(\\dfrac{e^x}{a^x}=\\left(\\dfrac ea\\right)^x\\).\n" +
        "- \\(\\sin^{-1}t+\\cos^{-1}t=\\dfrac{\\pi}{2}\\), so that sum is only a constant.",
      formula: {
        label: "Power rule",
        latex: "\\int x^n\\,dx=\\dfrac{x^{n+1}}{n+1}+C,\\quad n\\ne-1",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^3+8}{x+2}\\,dx\\).",
        steps: [
          "Factor: \\(x^3+8=(x+2)(x^2-2x+4)\\).",
          "Cancel \\(x+2\\). The integrand is \\(x^2-2x+4\\).",
          "Integrate term by term.",
        ],
        answer: "\\(\\dfrac{x^3}{3}-x^2+4x+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\sqrt x\\,(3x-2)}{x}\\,dx\\).",
        steps: [
          "The integrand is \\(3x^{1/2}-2x^{-1/2}\\).",
          "\\(3\\cdot\\dfrac23x^{3/2}-2\\cdot2x^{1/2}\\).",
        ],
        answer: "\\(2x^{3/2}-4\\sqrt x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^{3\\log x}\\,dx\\)?", answer: "\\(\\dfrac{x^4}{4}+C\\)", method: "\\(e^{3\\log x}=x^3\\)" },
        { prompt: "\\(\\displaystyle\\int 3^xe^x\\,dx\\)?", answer: "\\(\\dfrac{3^xe^x}{1+\\log3}+C\\)", method: "Write it as \\((3e)^x\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{e^x}}\\)?", answer: "\\(-2e^{-x/2}+C\\)" },
        { prompt: "\\(\\displaystyle\\int(\\tan^{-1}x+\\cot^{-1}x)\\,dx\\)?", answer: "\\(\\dfrac{\\pi x}{2}+C\\)" },
      ],
      pyqExampleId: "0c06b185-9911-4b6d-ae27-c33909b6b2d6",
      traps: [
        {
          title: "The power rule is not for exponentials",
          body: "\\(\\displaystyle\\int3^x\\,dx\\) is \\(\\dfrac{3^x}{\\log3}\\), not \\(\\dfrac{3^{x+1}}{x+1}\\). Check whether \\(x\\) is in the base or in the index.",
        },
        {
          title: "\\(e^{3\\log x}\\) is not \\(3x\\)",
          body: "The 3 goes up as a power: \\(e^{3\\log x}=e^{\\log x^3}=x^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-denominator",
      name: "Clear the denominator",
      intuition:
        "Two roots in the denominator go away when you multiply by the conjugate. When the numerator has the same degree as the denominator, rewrite the numerator as the denominator plus or minus something small, and divide.",
      definition:
        "- \\(\\dfrac{1}{\\sqrt{x+a}+\\sqrt x}=\\dfrac{\\sqrt{x+a}-\\sqrt x}{a}\\).\n" +
        "- \\(\\dfrac{x^2+2ax+b}{(x+a)^2}=1+\\dfrac{b-a^2}{(x+a)^2}\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{dx}{(x+a)^2}=-\\dfrac{1}{x+a}+C\\) and \\(\\displaystyle\\int\\dfrac{dx}{x+a}=\\log|x+a|+C\\).",
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{x+5}-\\sqrt x}\\).",
        steps: [
          "Multiply above and below by \\(\\sqrt{x+5}+\\sqrt x\\). The denominator becomes \\((x+5)-x=5\\).",
          "The integrand is \\(\\dfrac15\\left(\\sqrt{x+5}+\\sqrt x\\right)\\).",
          "Each root integrates to \\(\\dfrac23(\\ldots)^{3/2}\\).",
        ],
        answer: "\\(\\dfrac{2}{15}\\left[(x+5)^{3/2}+x^{3/2}\\right]+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2+4x}{(x+2)^2}\\,dx\\).",
        steps: [
          "\\(x^2+4x=(x+2)^2-4\\), so the integrand is \\(1-\\dfrac{4}{(x+2)^2}\\).",
          "\\(\\displaystyle\\int\\dfrac{-4}{(x+2)^2}\\,dx=\\dfrac{4}{x+2}\\).",
        ],
        answer: "\\(x+\\dfrac{4}{x+2}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{x}{x+1}\\,dx\\)?", answer: "\\(x-\\log|x+1|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{x^2}{x^2+1}\\,dx\\)?", answer: "\\(x-\\tan^{-1}x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{2x+7}{2x+3}\\,dx\\)?", answer: "\\(x+2\\log|2x+3|+C\\)", method: "The integrand is \\(1+\\dfrac{4}{2x+3}\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{(x-3)^2}\\)?", answer: "\\(-\\dfrac{1}{x-3}+C\\)" },
      ],
      pyqExampleId: "438ebf53-d6d2-4ca8-adbf-ef9ca26f6535",
      traps: [
        {
          title: "Integrating \\(\\dfrac{1}{(x+a)^2}\\) changes the sign",
          body: "The integral of \\(-\\dfrac{4}{(x+2)^2}\\) is \\(+\\dfrac{4}{x+2}\\). KEAM has printed the version with the wrong sign as an option.",
        },
        {
          title: "Keep the constant left by the conjugate",
          body: "After rationalising, the denominator is the difference of the two quantities under the roots, here 5. Dropping it makes the answer 5 times too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-constant",
      name: "Finding the constant from a given point",
      intuition:
        "\\(f'(x)\\) gives the curve's slope, and many curves share the same slope. One point on the curve picks out the right one, because it fixes \\(C\\). If the slope also has an unknown \\(k\\), you need a second point.",
      definition:
        "- Integrate \\(f'(x)\\) and keep \\(+C\\).\n" +
        "- Put the given point into \\(f(x)\\) and solve for \\(C\\).\n" +
        "- With two unknowns, form one equation from each point and subtract them.",
      visualizationSlug: "antiderivative-family",
      authoredExample: {
        prompt: "\\(f'(x)=6x^2-\\dfrac{4}{x^2}\\) and \\(f(1)=3\\). Find \\(f(x)\\).",
        steps: [
          "\\(f(x)=2x^3+\\dfrac4x+C\\).",
          "\\(f(1)=2+4+C=3\\), so \\(C=-3\\).",
        ],
        answer: "\\(f(x)=2x^3+\\dfrac4x-3\\)",
      },
      selfCheckExample: {
        prompt: "A curve has slope \\(3x^2+kx+2\\) and passes through \\((0,1)\\) and \\((1,6)\\). Find its equation.",
        steps: [
          "\\(y=x^3+\\dfrac k2x^2+2x+C\\), and \\((0,1)\\) gives \\(C=1\\).",
          "\\((1,6)\\): \\(1+\\dfrac k2+2+1=6\\), so \\(k=4\\).",
        ],
        answer: "\\(y=x^3+2x^2+2x+1\\)",
      },
      practiceSet: [
        { prompt: "\\(f'(x)=2x\\), \\(f(3)=4\\). \\(f(x)\\)?", answer: "\\(x^2-5\\)" },
        { prompt: "\\(f'(x)=\\cos x\\), \\(f(0)=2\\). \\(f(x)\\)?", answer: "\\(\\sin x+2\\)" },
        { prompt: "\\(f'(x)=e^x\\), \\(f(0)=0\\). \\(f(x)\\)?", answer: "\\(e^x-1\\)" },
        { prompt: "\\(f'(x)=\\dfrac1x\\) for \\(x>0\\), \\(f(1)=7\\). \\(f(x)\\)?", answer: "\\(\\log x+7\\)" },
      ],
      pyqExampleId: "01be5c65-13aa-467e-80e9-a44e6622f9d1",
      traps: [
        {
          title: "Test the point in the options first",
          body: "The options often differ only in the constant. Putting \\(x=1\\) into each one can finish the question without any integration.",
        },
        {
          title: "The unknown \\(k\\) is halved",
          body: "\\(\\displaystyle\\int kx\\,dx=\\dfrac k2x^2\\). If you write \\(kx^2\\), both equations go wrong.",
        },
      ],
    },
  ],
};
