import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Integrals",
  title: "Trigonometric Integrals",
  oneLineDefinition:
    "Using an identity to turn a trigonometric integrand into one or two standard terms.",
  whyItMatters:
    "10 questions, 5 of them in 2026. Not one needs a long method. The right identity leaves a standard integral.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-double",
      name: "Cancel or lower the power with double angles",
      intuition:
        "\\(\\sin2x\\) over \\(\\sin x\\) hides a common factor. A square such as \\(\\cos^2x\\) has no direct integral, but \\(\\cos2x\\) does. Both problems are solved by the double angle formulas.",
      definition:
        "- \\(\\sin2x=2\\sin x\\cos x\\).\n" +
        "- \\(1-\\cos2x=2\\sin^2x\\) and \\(1+\\cos2x=2\\cos^2x\\).\n" +
        "- \\(\\tan\\dfrac x2=\\dfrac{1-\\cos x}{\\sin x}\\).\n" +
        "- \\(\\displaystyle\\int\\cos kx\\,dx=\\dfrac{\\sin kx}{k}+C\\) and \\(\\displaystyle\\int\\sin kx\\,dx=-\\dfrac{\\cos kx}{k}+C\\).",
      formula: {
        label: "Squares to double angles",
        latex: "\\sin^2x=\\dfrac{1-\\cos2x}{2},\\qquad\\cos^2x=\\dfrac{1+\\cos2x}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\sin^23x\\,dx\\).",
        steps: [
          "\\(\\sin^23x=\\dfrac{1-\\cos6x}{2}\\).",
          "\\(\\displaystyle\\int\\dfrac12\\,dx=\\dfrac x2\\) and \\(\\displaystyle\\int\\dfrac{\\cos6x}{2}\\,dx=\\dfrac{\\sin6x}{12}\\).",
        ],
        answer: "\\(\\dfrac x2-\\dfrac{\\sin6x}{12}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\sin6x}{\\sin3x}\\,dx\\).",
        steps: [
          "\\(\\sin6x=2\\sin3x\\cos3x\\), so the integrand is \\(2\\cos3x\\).",
        ],
        answer: "\\(\\dfrac23\\sin3x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\cos^2\\dfrac x2\\,dx\\)?", answer: "\\(\\dfrac{x+\\sin x}{2}+C\\)" },
        { prompt: "\\(\\displaystyle\\int4\\sin x\\cos x\\,dx\\)?", answer: "\\(-\\cos2x+C\\)" },
        { prompt: "\\(\\displaystyle\\int(\\cos^2x-\\sin^2x)\\,dx\\)?", answer: "\\(\\dfrac12\\sin2x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sin2x}{1+\\cos2x}\\,dx\\)?", answer: "\\(-\\log|\\cos x|+C\\)", method: "The integrand is \\(\\tan x\\)" },
      ],
      pyqExampleId: "53b23981-b52b-49c8-9ab2-acd7edf40ae3",
      traps: [
        {
          title: "Divide by the number beside \\(x\\)",
          body: "\\(\\displaystyle\\int\\cos6x\\,dx=\\dfrac{\\sin6x}{6}\\). When a half is already in front, the coefficient becomes \\(\\dfrac1{12}\\), not \\(\\dfrac12\\) or \\(\\dfrac16\\).",
        },
        {
          title: "Two different looking answers can both be right",
          body: "\\(-\\cos2x\\) and \\(2\\sin^2x\\) differ by the constant 1, so both are integrals of \\(4\\sin x\\cos x\\). Look for the form that is printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-root",
      name: "Square roots of one plus sin or cos",
      intuition:
        "\\(1+\\sin2\\theta\\) is a perfect square, because \\(1=\\sin^2\\theta+\\cos^2\\theta\\). Once it is written as a square, the root disappears and two easy terms are left.",
      definition:
        "- \\(1+\\sin2\\theta=(\\sin\\theta+\\cos\\theta)^2\\) and \\(1-\\sin2\\theta=(\\sin\\theta-\\cos\\theta)^2\\).\n" +
        "- \\(1+\\cos2\\theta=2\\cos^2\\theta\\) and \\(1-\\cos2\\theta=2\\sin^2\\theta\\).\n" +
        "- The angle is halved: for \\(\\sin5x\\) take \\(\\theta=\\dfrac{5x}{2}\\).\n" +
        "- The root is a modulus. The options take the interval where the bracket is positive.",
      formula: {
        label: "Perfect square",
        latex: "\\sqrt{1+\\sin2\\theta}=|\\sin\\theta+\\cos\\theta|",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\sqrt{1+\\cos4x}\\,dx\\) where \\(\\cos2x>0\\).",
        steps: [
          "\\(1+\\cos4x=2\\cos^22x\\).",
          "The root is \\(\\sqrt2\\cos2x\\).",
          "Integrate: \\(\\sqrt2\\cdot\\dfrac{\\sin2x}{2}\\).",
        ],
        answer: "\\(\\dfrac{\\sin2x}{\\sqrt2}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\sqrt{1+\\sin\\dfrac x3}\\,dx\\), taking the bracket as positive.",
        steps: [
          "\\(\\theta=\\dfrac x6\\), so the integrand is \\(\\sin\\dfrac x6+\\cos\\dfrac x6\\).",
          "Each term is multiplied by 6 on integrating.",
        ],
        answer: "\\(6\\sin\\dfrac x6-6\\cos\\dfrac x6+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin\\dfrac x5=\\sin2\\theta\\). \\(\\theta\\)?", answer: "\\(\\dfrac{x}{10}\\)" },
        { prompt: "\\(\\displaystyle\\int\\sqrt{1-\\cos2x}\\,dx\\) for \\(0<x<\\pi\\)?", answer: "\\(-\\sqrt2\\cos x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\sqrt{1+\\sin4x}\\,dx\\), bracket positive?", answer: "\\(\\dfrac{\\sin2x-\\cos2x}{2}+C\\)" },
        { prompt: "\\(\\sqrt{1-\\sin2x}\\) for \\(\\dfrac{\\pi}{4}<x<\\dfrac{\\pi}{2}\\)?", answer: "\\(\\sin x-\\cos x\\)" },
      ],
      pyqExampleId: "91d11ac8-286d-4da6-b3f3-dad973e7b045",
      traps: [
        {
          title: "Halve the angle once",
          body: "For \\(\\sin\\dfrac x3\\), use \\(\\dfrac x6\\). Halving twice gives \\(\\dfrac{x}{12}\\). KEAM has used the angle halved twice in its wrong options.",
        },
        {
          title: "The minus sign belongs to cos",
          body: "\\(\\displaystyle\\int\\sin\\theta=-\\cos\\theta\\) and \\(\\displaystyle\\int\\cos\\theta=+\\sin\\theta\\). The answer is sin minus cos, not a sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-single",
      name: "Collapse to one standard integral",
      intuition:
        "When tan, cot, sec and cosec are mixed, write everything in \\(\\sin x\\) and \\(\\cos x\\). A lot cancels, and what is left is usually one entry from the standard list.",
      definition:
        "- \\(\\displaystyle\\int\\sec^2x\\,dx=\\tan x\\) and \\(\\displaystyle\\int\\operatorname{cosec}^2x\\,dx=-\\cot x\\).\n" +
        "- \\(\\displaystyle\\int\\sec x\\tan x\\,dx=\\sec x\\) and \\(\\displaystyle\\int\\operatorname{cosec}x\\cot x\\,dx=-\\operatorname{cosec}x\\).\n" +
        "- \\(\\displaystyle\\int\\tan x\\,dx=-\\log|\\cos x|\\) and \\(\\displaystyle\\int\\cot x\\,dx=\\log|\\sin x|\\).\n" +
        "- \\(\\tan x+\\cot x=\\dfrac{1}{\\sin x\\cos x}\\).",
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{1+\\sin x}\\).",
        steps: [
          "Multiply above and below by \\(1-\\sin x\\). The denominator becomes \\(\\cos^2x\\).",
          "The integrand is \\(\\sec^2x-\\sec x\\tan x\\).",
        ],
        answer: "\\(\\tan x-\\sec x+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{1+\\cot^2x}{1+\\tan^2x}\\,dx\\).",
        steps: [
          "It equals \\(\\dfrac{\\operatorname{cosec}^2x}{\\sec^2x}=\\cot^2x\\).",
          "\\(\\cot^2x=\\operatorname{cosec}^2x-1\\).",
        ],
        answer: "\\(-\\cot x-x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sin^2x\\cos^2x}\\)?", answer: "\\(\\tan x-\\cot x+C\\)", method: "Put \\(\\sin^2x+\\cos^2x\\) in the numerator" },
        { prompt: "\\(\\displaystyle\\int\\tan^2x\\,dx\\)?", answer: "\\(\\tan x-x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cos x}{\\sin^2x}\\,dx\\)?", answer: "\\(-\\operatorname{cosec}x+C\\)" },
        { prompt: "\\(\\operatorname{cosec}2x-\\cot2x\\) in one ratio?", answer: "\\(\\tan x\\)" },
      ],
      pyqExampleId: "40e71e6a-775b-4ed6-a7e2-908affc812ab",
      traps: [
        {
          title: "Functions starting with co bring a minus",
          body: "\\(\\operatorname{cosec}^2x\\) and \\(\\operatorname{cosec}x\\cot x\\) both integrate to a negative. The positive version is normally among the options.",
        },
        {
          title: "Do not integrate a square directly",
          body: "\\(\\displaystyle\\int\\cot^2x\\,dx\\) is not \\(\\dfrac{\\cot^3x}{3}\\). Change it to \\(\\operatorname{cosec}^2x-1\\) first.",
        },
      ],
    },
  ],
};
