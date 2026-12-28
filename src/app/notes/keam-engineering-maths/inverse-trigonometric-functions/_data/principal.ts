import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_IT_PRINCIPAL_NOTE: SubtopicNote = {
  subtopicName: "Principal Values, Domain and Range",
  title: "Principal Values, Domain and Range",
  oneLineDefinition:
    "The range that each inverse function uses, and the values of x that it accepts.",
  whyItMatters:
    "20 questions, 17 of them EASY. The range decides the answer, and it is always among the options in its wrong form too.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemit-value",
      name: "Principal values",
      intuition:
        "\\(\\sin^{-1}(\\sin\\theta)\\) is not always \\(\\theta\\). It is the angle in the principal range that has the same sine.",
      definition:
        "- \\(\\sin^{-1}\\): \\(\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]\\). \\(\\cos^{-1}\\): \\([0,\\pi]\\). \\(\\tan^{-1}\\): \\(\\left(-\\dfrac\\pi2,\\dfrac\\pi2\\right)\\).\n" +
        "- Angle outside the range: for sine use \\(\\pi-\\theta\\), for cosine use \\(-\\theta\\) or \\(2\\pi-\\theta\\).\n" +
        "- \\(\\cos^{-1}(-x)=\\pi-\\cos^{-1}x\\) and \\(\\sin^{-1}(-x)=-\\sin^{-1}x\\).\n" +
        "- If the bracket is a compound angle, combine it first.",
      visualizationSlug: "it-principal-ranges",
      formula: {
        label: "Beyond a right angle",
        latex: "\\sin^{-1}(\\sin\\theta)=\\pi-\\theta,\\quad \\dfrac\\pi2\\le\\theta\\le\\dfrac{3\\pi}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\sin^{-1}\\left(\\sin\\dfrac{4\\pi}{5}\\right)+\\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{5}\\right)\\).",
        steps: [
          "\\(\\pi-\\dfrac{4\\pi}{5}=\\dfrac\\pi5\\) lies in the range of \\(\\sin^{-1}\\).",
          "\\(2\\pi-\\dfrac{7\\pi}{5}=\\dfrac{3\\pi}{5}\\) lies in the range of \\(\\cos^{-1}\\).",
        ],
        answer: "\\(\\dfrac{4\\pi}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt2}\\right)+\\sin^{-1}\\left(-\\dfrac{1}{\\sqrt2}\\right)\\).",
        steps: [
          "\\(\\dfrac{3\\pi}{4}-\\dfrac\\pi4\\).",
        ],
        answer: "\\(\\dfrac\\pi2\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos^{-1}\\left(-\\dfrac12\\right)\\)?", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
        { prompt: "\\(\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right)\\)?", answer: "\\(-\\dfrac\\pi4\\)" },
        { prompt: "\\(\\sin^{-1}\\left(\\sin\\dfrac{6\\pi}{7}\\right)\\)?", answer: "\\(\\dfrac\\pi7\\)" },
        { prompt: "\\(\\cos\\left(2\\cos^{-1}\\dfrac12\\right)\\)?", answer: "\\(-\\dfrac12\\)" },
      ],
      pyqExampleId: "d85a8fac-ac96-41f0-9839-fd4e7b2248ed",
      traps: [
        {
          title: "The given angle is an option",
          body: "For \\(\\sin^{-1}\\left(\\sin\\dfrac{5\\pi}{6}\\right)\\) KEAM printed \\(\\dfrac{5\\pi}{6}\\). It is above \\(\\dfrac\\pi2\\), so it cannot be a value of \\(\\sin^{-1}\\).",
        },
        {
          title: "Cosine has no negative values here",
          body: "\\(\\cos^{-1}\\) never gives a negative angle. So \\(\\cos^{-1}(\\cos(-\\theta))\\) is \\(\\theta\\) for \\(\\theta\\) in \\([0,\\pi]\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemit-domain",
      name: "Domain of an inverse function",
      intuition:
        "Sine and cosine take only values from \\(-1\\) to 1. So whatever stands inside \\(\\sin^{-1}\\) or \\(\\cos^{-1}\\) must lie between \\(-1\\) and 1.",
      definition:
        "- Write \\(-1\\le\\text{inside}\\le1\\) and solve for \\(x\\).\n" +
        "- A root or a denominator adds its own condition. Take the common part.\n" +
        "- \\(a\\le x^2\\le b\\) with \\(a>0\\) gives two intervals, one on each side of 0.\n" +
        "- \\([x]\\le1\\) means \\(x<2\\).",
      formula: {
        label: "Condition",
        latex: "-1\\le g(x)\\le1\\quad\\text{for }\\sin^{-1}g(x),\\ \\cos^{-1}g(x)",
      },
      authoredExample: {
        prompt: "Find the domain of \\(\\cos^{-1}(x^2-3)\\).",
        steps: [
          "\\(-1\\le x^2-3\\le1\\) gives \\(2\\le x^2\\le4\\).",
          "So \\(\\sqrt2\\le|x|\\le2\\).",
        ],
        answer: "\\([-2,-\\sqrt2]\\cup[\\sqrt2,2]\\)",
      },
      selfCheckExample: {
        prompt: "Find the domain of \\(\\dfrac{\\sin^{-1}\\left(\\dfrac{x-2}{3}\\right)}{\\sqrt{x}}\\).",
        steps: [
          "\\(-3\\le x-2\\le3\\) gives \\(-1\\le x\\le5\\). Also \\(x>0\\).",
        ],
        answer: "\\((0,5]\\)",
      },
      practiceSet: [
        { prompt: "Domain of \\(\\sin^{-1}(x+4)\\)?", answer: "\\([-5,-3]\\)" },
        { prompt: "Domain of \\(\\cos^{-1}(3x)\\)?", answer: "\\(\\left[-\\dfrac13,\\dfrac13\\right]\\)" },
        { prompt: "Domain of \\(\\tan^{-1}(x-7)\\)?", answer: "All real \\(x\\)" },
        { prompt: "Domain of \\(\\sin^{-1}\\sqrt x\\)?", answer: "\\([0,1]\\)" },
      ],
      pyqExampleId: "6d8c3d85-8193-4ec7-8577-18f86d40ab8a",
      traps: [
        {
          title: "Open or closed end",
          body: "A root in the denominator removes its zero, so 3 is left out of \\([2,3)\\). KEAM printed \\([2,3]\\) as well.",
        },
        {
          title: "Do not lose the negative side",
          body: "\\(x^2\\ge1\\) is satisfied by \\(x\\le-1\\) too. The domain has two parts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemit-range",
      name: "Greatest and least values of the angle",
      intuition:
        "Each inverse function has a largest value. If a sum of angles reaches the largest possible total, every angle in it must be at its largest value.",
      definition:
        "- \\(\\sin^{-1}x+\\sin^{-1}y+\\sin^{-1}z=\\dfrac{3\\pi}{2}\\) forces \\(x=y=z=1\\).\n" +
        "- \\(\\cos^{-1}x+\\cos^{-1}y+\\cos^{-1}z=3\\pi\\) forces \\(x=y=z=-1\\).\n" +
        "- For a range, write everything with one angle \\(t=\\sin^{-1}x\\), where \\(-\\dfrac\\pi2\\le t\\le\\dfrac\\pi2\\).",
      formula: {
        label: "Limits of the angle",
        latex: "-\\dfrac\\pi2\\le\\sin^{-1}x\\le\\dfrac\\pi2,\\qquad 0\\le\\cos^{-1}x\\le\\pi",
      },
      authoredExample: {
        prompt: "Find the range of \\(3\\sin^{-1}x+\\cos^{-1}x\\).",
        steps: [
          "It equals \\(2\\sin^{-1}x+\\dfrac\\pi2\\).",
          "\\(2\\sin^{-1}x\\) runs from \\(-\\pi\\) to \\(\\pi\\).",
        ],
        answer: "\\(\\left[-\\dfrac\\pi2,\\dfrac{3\\pi}{2}\\right]\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\sin^{-1}x+\\sin^{-1}y=-\\pi\\). Find \\(x^3+y^4\\).",
        steps: [
          "Both must be \\(-\\dfrac\\pi2\\), so \\(x=y=-1\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\cos^{-1}x+\\cos^{-1}y=0\\). \\(x+y\\)?", answer: "2" },
        { prompt: "Greatest value of \\(4\\sin^{-1}x\\)?", answer: "\\(2\\pi\\)" },
        { prompt: "Least value of \\((\\cos^{-1}x)^2\\)?", answer: "0" },
        { prompt: "Range of \\(\\pi-\\cos^{-1}x\\)?", answer: "\\([0,\\pi]\\)" },
      ],
      pyqExampleId: "5fd25f6e-16b0-4221-8931-3f177409106e",
      traps: [
        {
          title: "Do not add two separate ranges",
          body: "\\(2\\sin^{-1}x\\) and \\(\\cos^{-1}x\\) move together, so their largest values do not occur at the same \\(x\\). Reduce to one angle first.",
        },
        {
          title: "A square is least at zero",
          body: "\\(\\left(t-\\dfrac\\pi4\\right)^2\\) is 0 when \\(t=\\dfrac\\pi4\\), inside the range. Its greatest value is at the end farther away, \\(t=-\\dfrac\\pi2\\).",
        },
      ],
    },
  ],
};
