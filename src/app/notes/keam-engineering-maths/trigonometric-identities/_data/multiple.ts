import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_MULTIPLE_NOTE: SubtopicNote = {
  subtopicName: "Double, Triple and Half Angles",
  title: "Double, Triple and Half Angles",
  oneLineDefinition:
    "Moving between an angle and its half, double or triple.",
  whyItMatters:
    "16 questions, 7 of them in 2024. Look at the angles in the question first: if one is twice another, this page has the formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-half",
      name: "From cos x to its half angle",
      intuition:
        "\\(\\cos2x\\) can be written with \\(\\cos^2x\\) alone or with \\(\\sin^2x\\) alone. Read backwards, each version turns a square into a cosine of twice the angle, or gives the half angle from the full one.",
      definition:
        "- \\(\\cos2x=2\\cos^2x-1=1-2\\sin^2x\\).\n" +
        "- \\(\\cos^2\\dfrac x2=\\dfrac{1+\\cos x}{2}\\) and \\(\\sin^2\\dfrac x2=\\dfrac{1-\\cos x}{2}\\).\n" +
        "- When you take the root, the sign comes from the quadrant of \\(\\dfrac x2\\).",
      formula: {
        label: "Half angle",
        latex: "\\cos\\dfrac x2=\\pm\\sqrt{\\dfrac{1+\\cos x}{2}}",
      },
      authoredExample: {
        prompt: "\\(\\cos x=-\\dfrac{7}{25}\\) and \\(\\dfrac{\\pi}{2}<x<\\pi\\). Find \\(\\sin\\dfrac x2\\).",
        steps: [
          "\\(\\sin^2\\dfrac x2=\\dfrac{1+\\dfrac{7}{25}}{2}=\\dfrac{16}{25}\\).",
          "\\(\\dfrac x2\\) is acute, so the sine is positive.",
        ],
        answer: "\\(\\dfrac45\\)",
      },
      selfCheckExample: {
        prompt: "\\(5\\cos^2x+2\\sin^2x=3\\). Find \\(\\cos2x\\).",
        steps: [
          "\\(3\\cos^2x+2=3\\), so \\(\\cos^2x=\\dfrac13\\).",
          "\\(2\\cdot\\dfrac13-1\\).",
        ],
        answer: "\\(-\\dfrac13\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos^2\\dfrac{\\pi}{8}\\)?", answer: "\\(\\dfrac{2+\\sqrt2}{4}\\)" },
        { prompt: "\\(\\cos x=\\dfrac18\\). \\(\\sin^2\\dfrac x2\\)?", answer: "\\(\\dfrac{7}{16}\\)" },
        { prompt: "\\(\\sin^275^\\circ\\)?", answer: "\\(\\dfrac{2+\\sqrt3}{4}\\)" },
        { prompt: "\\(1-2\\sin^2\\dfrac{\\pi}{12}\\)?", answer: "\\(\\dfrac{\\sqrt3}{2}\\)" },
      ],
      pyqExampleId: "8dc3c9ed-90ee-4b61-b27b-c17988eb5212",
      traps: [
        {
          title: "Plus for cos, minus for sin",
          body: "\\(\\sin^215^\\circ=\\dfrac{2-\\sqrt3}{4}\\) and \\(\\cos^215^\\circ=\\dfrac{2+\\sqrt3}{4}\\). Both are printed together, and the smaller value belongs to the sine.",
        },
        {
          title: "Take the root of the final value",
          body: "\\(\\cos^2\\dfrac x2=\\dfrac{9}{10}\\) gives \\(\\dfrac{3}{\\sqrt{10}}\\). Check the interval of \\(\\dfrac x2\\), because the negative root was also an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-ratio",
      name: "Ratios that become tan or cot of the half angle",
      intuition:
        "\\(1+\\cos x\\) and \\(1-\\cos x\\) are perfect squares in the half angle. When one of them meets \\(\\sin x\\) or the other one, everything cancels except a tan or a cot.",
      definition:
        "- \\(\\dfrac{1-\\cos x}{\\sin x}=\\tan\\dfrac x2\\) and \\(\\dfrac{1+\\cos x}{\\sin x}=\\cot\\dfrac x2\\).\n" +
        "- \\(\\dfrac{1-\\cos x}{1+\\cos x}=\\tan^2\\dfrac x2\\).\n" +
        "- \\(\\operatorname{cosec}x-\\cot x=\\tan\\dfrac x2\\) and \\(\\operatorname{cosec}x+\\cot x=\\cot\\dfrac x2\\).\n" +
        "- With \\(1+\\cos\\theta+\\cos2\\theta\\), replace \\(1+\\cos2\\theta\\) by \\(2\\cos^2\\theta\\) and factor.",
      formula: {
        label: "Tan of the half angle squared",
        latex: "\\tan^2\\dfrac x2=\\dfrac{1-\\cos x}{1+\\cos x}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\dfrac{1-\\cos2x+\\sin2x}{1+\\cos2x+\\sin2x}\\).",
        steps: [
          "Numerator: \\(2\\sin^2x+2\\sin x\\cos x=2\\sin x(\\sin x+\\cos x)\\).",
          "Denominator: \\(2\\cos^2x+2\\sin x\\cos x=2\\cos x(\\cos x+\\sin x)\\).",
        ],
        answer: "\\(\\tan x\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\operatorname{cosec}20^\\circ-\\cot20^\\circ\\) as one ratio.",
        steps: [
          "\\(\\dfrac{1-\\cos20^\\circ}{\\sin20^\\circ}\\).",
        ],
        answer: "\\(\\tan10^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{1+\\cos40^\\circ}{\\sin40^\\circ}\\)?", answer: "\\(\\cot20^\\circ\\)" },
        { prompt: "\\(\\cos x=\\dfrac35\\). \\(\\tan^2\\dfrac x2\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(\\dfrac{\\sin2x}{1-\\cos2x}\\)?", answer: "\\(\\cot x\\)" },
        { prompt: "\\(\\dfrac{1+\\cos2x}{1-\\cos2x}\\)?", answer: "\\(\\cot^2x\\)" },
      ],
      pyqExampleId: "50c82712-128a-4836-908c-709557314c9f",
      traps: [
        {
          title: "Tan or cot",
          body: "At \\(x=90^\\circ\\) both are 1, so test with \\(x=60^\\circ\\): \\(\\operatorname{cosec}x+\\cot x=\\sqrt3=\\cot30^\\circ\\).",
        },
        {
          title: "Use componendo for a given ratio",
          body: "If \\(\\cos\\theta=\\dfrac pq\\), then \\(\\tan^2\\dfrac{\\theta}{2}=\\dfrac{q-p}{q+p}\\). No separate value of \\(\\cos\\theta\\) is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-fromtan",
      name: "Double angles from tan",
      intuition:
        "All the ratios of \\(2\\theta\\) can be written with \\(\\tan\\theta\\) alone. So find \\(\\tan\\theta\\) first, whatever the question gives you, and the rest is arithmetic.",
      definition:
        "- \\(\\tan2\\theta=\\dfrac{2t}{1-t^2}\\), \\(\\sin2\\theta=\\dfrac{2t}{1+t^2}\\), \\(\\cos2\\theta=\\dfrac{1-t^2}{1+t^2}\\), with \\(t=\\tan\\theta\\).\n" +
        "- \\(\\sec^2\\theta+\\tan^2\\theta=1+2\\tan^2\\theta\\).\n" +
        "- \\(\\tan\\left(\\dfrac{\\pi}{4}+\\theta\\right)=\\dfrac{1+t}{1-t}\\).",
      formula: {
        label: "Sine of the double angle from tan",
        latex: "\\sin2\\theta=\\dfrac{2\\tan\\theta}{1+\\tan^2\\theta}",
      },
      authoredExample: {
        prompt: "\\(\\tan\\left(\\dfrac{\\pi}{4}-\\theta\\right)=\\dfrac13\\). Find \\(\\tan2\\theta\\).",
        steps: [
          "\\(\\dfrac{1-t}{1+t}=\\dfrac13\\) gives \\(3-3t=1+t\\), so \\(t=\\dfrac12\\).",
          "\\(\\dfrac{2\\cdot\\dfrac12}{1-\\dfrac14}\\).",
        ],
        answer: "\\(\\dfrac43\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\tan\\alpha=\\dfrac13\\). Find \\(\\sin2\\alpha\\) and \\(\\cos2\\alpha\\).",
        steps: [
          "\\(1+t^2=\\dfrac{10}{9}\\).",
          "\\(\\dfrac{2/3}{10/9}\\) and \\(\\dfrac{8/9}{10/9}\\).",
        ],
        answer: "\\(\\dfrac35\\) and \\(\\dfrac45\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan\\theta=2\\). \\(\\cos2\\theta\\)?", answer: "\\(-\\dfrac35\\)" },
        { prompt: "\\(\\tan\\theta=\\dfrac14\\). \\(\\tan2\\theta\\)?", answer: "\\(\\dfrac{8}{15}\\)" },
        { prompt: "\\(\\tan x=\\sqrt2-1\\). \\(\\tan2x\\)?", answer: "1" },
        { prompt: "\\(\\sec^2\\theta+\\tan^2\\theta=3\\), \\(\\theta\\) acute. \\(\\sin2\\theta\\)?", answer: "1" },
      ],
      pyqExampleId: "7e097ce9-2810-43be-8226-f25223f9381d",
      traps: [
        {
          title: "Plus for sin, minus for tan",
          body: "\\(\\sin2\\theta\\) has \\(1+t^2\\) below and \\(\\tan2\\theta\\) has \\(1-t^2\\). With \\(t=\\dfrac12\\) they give \\(\\dfrac45\\) and \\(\\dfrac43\\).",
        },
        {
          title: "\\(\\tan2\\theta\\) can be negative for an acute angle",
          body: "If \\(\\theta=60^\\circ\\), \\(2\\theta=120^\\circ\\) and the tangent is \\(-\\sqrt3\\). The value \\(+\\sqrt3\\) is also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-triple",
      name: "Triple angles and higher powers",
      intuition:
        "Cubes of sine and cosine belong to the triple angle formulas. Fourth and sixth powers come from cubing or squaring \\(\\sin^2\\theta+\\cos^2\\theta=1\\), and they leave only \\(\\sin2\\theta\\).",
      definition:
        "- \\(\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta\\) and \\(\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta\\).\n" +
        "- \\(\\tan3\\theta=\\dfrac{3\\tan\\theta-\\tan^3\\theta}{1-3\\tan^2\\theta}\\).\n" +
        "- \\(\\sin^4\\theta+\\cos^4\\theta=1-\\dfrac12\\sin^22\\theta\\).\n" +
        "- \\(\\sin^6\\theta+\\cos^6\\theta=1-\\dfrac34\\sin^22\\theta\\).",
      formula: {
        label: "Sum of sixth powers",
        latex: "\\sin^6\\theta+\\cos^6\\theta=1-\\dfrac34\\sin^22\\theta",
      },
      authoredExample: {
        prompt: "Find \\(\\sin^6\\dfrac{\\pi}{8}+\\cos^6\\dfrac{\\pi}{8}\\).",
        steps: [
          "\\(\\sin^2\\dfrac{\\pi}{4}=\\dfrac12\\).",
          "\\(1-\\dfrac34\\cdot\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac58\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(4\\cos^320^\\circ-3\\cos20^\\circ\\).",
        steps: [
          "It is \\(\\cos60^\\circ\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^415^\\circ+\\cos^415^\\circ\\)?", answer: "\\(\\dfrac78\\)" },
        { prompt: "\\(3\\sin10^\\circ-4\\sin^310^\\circ\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\sin x=\\dfrac13\\). \\(\\sin3x\\)?", answer: "\\(\\dfrac{23}{27}\\)" },
        { prompt: "\\(\\dfrac{3\\tan20^\\circ-\\tan^320^\\circ}{1-3\\tan^220^\\circ}\\)?", answer: "\\(\\sqrt3\\)" },
      ],
      pyqExampleId: "7ea4d7ba-beb4-466b-8150-1aab3df51eea",
      traps: [
        {
          title: "The order of 3 and 4",
          body: "Sine starts with the 3 and cosine starts with the 4. Check with \\(\\theta=0\\): \\(\\cos0=4-3=1\\).",
        },
        {
          title: "Half or three quarters",
          body: "Fourth powers use \\(\\dfrac12\\) and sixth powers use \\(\\dfrac34\\). At \\(45^\\circ\\) they give \\(\\dfrac12\\) and \\(\\dfrac14\\), which is a quick test.",
        },
      ],
    },
  ],
};
