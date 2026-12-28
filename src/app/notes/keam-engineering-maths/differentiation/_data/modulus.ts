import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_MODULUS_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Modulus and Piecewise Functions",
  title: "Derivatives of Modulus and Piecewise Functions",
  oneLineDefinition:
    "Replacing a modulus by plus or minus its inside near the given point, and then differentiating as usual.",
  whyItMatters:
    "10 questions, 8 of them EASY, and every year had some. The only decision is the sign, and it is settled by the point you are given.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-algebra",
      name: "Choose the sign from the point",
      intuition:
        "A derivative at \\(x=-2\\) depends only on the function close to \\(-2\\). There \\(|x|\\) is simply \\(-x\\). So remove the modulus first and never differentiate it as a symbol.",
      definition:
        "- \\(|u|=u\\) where \\(u>0\\) and \\(|u|=-u\\) where \\(u<0\\).\n" +
        "- \\(\\dfrac{d}{dx}|x|=\\dfrac{x}{|x|}\\) for \\(x\\ne0\\).\n" +
        "- \\(\\dfrac{d}{dx}\\left(x|x|\\right)=2|x|\\).\n" +
        "- For a piecewise function, use the piece that contains the point.",
      visualizationSlug: "diff-modulus-corner",
      formula: {
        label: "Worth remembering",
        latex: "\\dfrac{d}{dx}\\left(x|x|\\right)=2|x|",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{x^3-4x}{|x|}\\). Find \\(f'(-3)\\).",
        steps: [
          "Near \\(-3\\), \\(|x|=-x\\).",
          "\\(f(x)=-(x^2-4)=4-x^2\\).",
          "\\(f'(x)=-2x\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=|x^2-9|\\). Find \\(f'(1)\\).",
        steps: [
          "At \\(x=1\\), \\(x^2-9\\) is negative, so \\(f(x)=9-x^2\\).",
        ],
        answer: "\\(-2\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x|x|\\). \\(f'(-7)\\)?", answer: "14" },
        { prompt: "\\(f(x)=\\dfrac{|x|}{x}\\). \\(f'(-5)\\)?", answer: "0" },
        { prompt: "\\(f(x)=|2x-5|\\). \\(f'(1)\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(f(x)=|x|^3\\). \\(f'(-2)\\)?", answer: "\\(-12\\)", method: "Near \\(-2\\), \\(f(x)=-x^3\\)" },
      ],
      pyqExampleId: "7081dfa5-e003-4339-85ce-9ceec5550ea6",
      traps: [
        {
          title: "Put the sign on every term",
          body: "For \\(x<0\\), \\(\\dfrac{3x^3-2x^2+x}{|x|}\\) is \\(-3x^2+2x-1\\). Changing only the first sign is a common way to lose the mark.",
        },
        {
          title: "\\(|x|\\) in the derivative",
          body: "\\(x|x|\\) has slope \\(2|x|\\), which is never negative. At \\(x=-7\\) it is 14, not \\(-14\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-trig",
      name: "Modulus with sin and cos",
      intuition:
        "The rule is the same, but you must find the sign of a trigonometric expression at the point. Work out the angle first, then its quadrant, then the sign.",
      definition:
        "- \\(\\cos x>\\sin x\\) for \\(0<x<\\dfrac{\\pi}{4}\\) and \\(\\sin x>\\cos x\\) for \\(\\dfrac{\\pi}{4}<x<\\dfrac{\\pi}{2}\\).\n" +
        "- For \\(|\\sin kx|\\) find the quadrant of \\(kx\\), not of \\(x\\).\n" +
        "- After removing the modulus, the chain rule still brings out the factor \\(k\\).",
      authoredExample: {
        prompt: "\\(f(x)=|\\sin x|+|\\cos x|\\). Find \\(f'\\left(\\dfrac{2\\pi}{3}\\right)\\).",
        steps: [
          "In the second quadrant \\(\\sin x>0\\) and \\(\\cos x<0\\), so \\(f(x)=\\sin x-\\cos x\\).",
          "\\(f'(x)=\\cos x+\\sin x\\).",
          "At \\(\\dfrac{2\\pi}{3}\\): \\(-\\dfrac12+\\dfrac{\\sqrt3}{2}\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt3-1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=|\\cos2x|\\). Find \\(f'\\left(\\dfrac{\\pi}{3}\\right)\\).",
        steps: [
          "\\(\\cos\\dfrac{2\\pi}{3}<0\\), so \\(f(x)=-\\cos2x\\).",
          "\\(f'(x)=2\\sin2x\\).",
        ],
        answer: "\\(\\sqrt3\\)",
      },
      practiceSet: [
        { prompt: "Sign of \\(\\sin3x\\) at \\(x=\\dfrac{\\pi}{2}\\)?", answer: "Negative" },
        { prompt: "\\(f(x)=|\\tan x|\\). \\(f'\\left(\\dfrac{3\\pi}{4}\\right)\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(f(x)=|\\cos x|\\). \\(f'(\\pi)\\)?", answer: "0" },
        { prompt: "\\(|\\cos x-\\sin x|\\) without the modulus for \\(0<x<\\dfrac{\\pi}{4}\\)?", answer: "\\(\\cos x-\\sin x\\)" },
      ],
      pyqExampleId: "95ffef3d-3830-4177-a7d2-2bb0cd935200",
      traps: [
        {
          title: "The same function on the other side",
          body: "KEAM asked for the slope of \\(|\\cos x-\\sin x|\\) at \\(\\dfrac{\\pi}{3}\\) in 2024 and at \\(\\dfrac{\\pi}{6}\\) in 2025. The two answers have opposite signs, because the points lie on opposite sides of \\(\\dfrac{\\pi}{4}\\).",
        },
        {
          title: "Use the angle \\(3x\\)",
          body: "At \\(x=\\dfrac{\\pi}{4}\\) both \\(\\sin x\\) and \\(\\cos x\\) are positive, but \\(3x=\\dfrac{3\\pi}{4}\\) is in the second quadrant, where \\(\\cos3x\\) is negative.",
        },
      ],
    },
  ],
};
