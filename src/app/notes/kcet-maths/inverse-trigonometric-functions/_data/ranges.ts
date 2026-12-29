import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_IT_RANGES_NOTE: SubtopicNote = {
  subtopicName: "Principal Ranges and Validity",
  title: "Principal Ranges and Validity",
  oneLineDefinition:
    "The range and domain of each inverse function, and the values of x for which a formula or an inverse is allowed.",
  whyItMatters:
    "4 questions, 3 of them MODERATE. Learn the ranges of sine, cosine and tangent inverses, and the rest follows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmit-range",
      name: "Ranges and domains",
      intuition:
        "\\(\\cos\\) takes the same value at many angles. To make an inverse, one stretch is chosen where each value comes once. For \\(\\cos^{-1}\\) that stretch is from 0 to \\(\\pi\\), so no answer of \\(\\cos^{-1}\\) can be outside it.",
      definition:
        "- \\(\\sin^{-1}x\\): domain \\([-1,1]\\), range \\(\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]\\).\n" +
        "- \\(\\cos^{-1}x\\): domain \\([-1,1]\\), range \\([0,\\pi]\\).\n" +
        "- \\(\\tan^{-1}x\\): domain \\(R\\), range \\(\\left(-\\dfrac\\pi2,\\dfrac\\pi2\\right)\\).\n" +
        "- A sum equal to its greatest possible value forces every term to be greatest.\n" +
        "- Domain of \\(\\cos^{-1}(g(x))\\): solve \\(-1\\le g(x)\\le1\\).",
      visualizationSlug: "it-principal-ranges",
      formula: {
        label: "Range of the inverse cosine",
        latex: "0\\le\\cos^{-1}x\\le\\pi",
      },
      authoredExample: {
        prompt: "\\(\\sin^{-1}x+\\sin^{-1}y=\\pi\\). Find \\(x^3+y^5+xy\\).",
        steps: [
          "Each term is at most \\(\\dfrac\\pi2\\), so both are \\(\\dfrac\\pi2\\).",
          "\\(x=y=1\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Find the domain of \\(\\sin^{-1}(2x-5)\\).",
        steps: [
          "\\(-1\\le2x-5\\le1\\).",
          "\\(4\\le2x\\le6\\).",
        ],
        answer: "\\([2,3]\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos^{-1}(-1)\\)?", answer: "\\(\\pi\\)" },
        { prompt: "\\(\\sin^{-1}\\left(-\\dfrac12\\right)\\)?", answer: "\\(-\\dfrac\\pi6\\)" },
        { prompt: "\\(\\tan^{-1}(-1)\\)?", answer: "\\(-\\dfrac\\pi4\\)" },
        { prompt: "Domain of \\(\\sin^{-1}[x]\\)?", answer: "\\([-1,2)\\)" },
      ],
      pyqExampleId: "307d0587-023d-40b2-b7ae-929acb560ffd",
      traps: [
        {
          title: "Closed on the left, open on the right",
          body: "\\([x]\\le1\\) allows \\(x\\) up to 2, but not 2 itself. So the domain of \\(\\cos^{-1}[x]\\) is \\([-1,2)\\). The other three bracket pairs were all printed.",
        },
        {
          title: "Greatest value of cosine inverse",
          body: "\\(\\cos^{-1}x=\\pi\\) at \\(x=-1\\), not at \\(x=1\\). The function falls from left to right.",
        },
        {
          title: "Product of two negatives",
          body: "With \\(x=y=z=-1\\), \\(x(y+z)=(-1)(-2)=2\\). Three such terms give 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmit-valid",
      name: "Where a formula or an inverse is valid",
      intuition:
        "\\(\\sin^{-1}(\\sin A)=A\\) is true only while \\(A\\) stays between \\(-\\dfrac\\pi2\\) and \\(\\dfrac\\pi2\\). Outside, it gives another angle with the same sine. So each formula comes with an interval for \\(x\\).",
      definition:
        "- Put \\(x=\\cos\\theta\\) or \\(x=\\sin\\theta\\), and write the condition for the angle first.\n" +
        "- \\(\\sin^{-1}(\\sin A)=A\\) needs \\(-\\dfrac\\pi2\\le A\\le\\dfrac\\pi2\\).\n" +
        "- \\(\\cos^{-1}(\\cos A)=A\\) needs \\(0\\le A\\le\\pi\\).\n" +
        "- \\(\\sin kx\\) is one-one, and so invertible, for \\(-\\dfrac{\\pi}{2k}\\le x\\le\\dfrac{\\pi}{2k}\\).\n" +
        "- \\((\\sin A+\\cos A)^2=1+\\sin2A\\).",
      formula: {
        label: "Where sin kx is invertible",
        latex: "-\\dfrac{\\pi}{2k}\\le x\\le\\dfrac{\\pi}{2k}",
      },
      authoredExample: {
        prompt: "For which \\(x\\) is \\(3\\sin^{-1}x=\\sin^{-1}(3x-4x^3)\\) true?",
        steps: [
          "\\(x=\\sin\\theta\\): the right side is \\(\\sin^{-1}(\\sin3\\theta)\\).",
          "It equals \\(3\\theta\\) only for \\(-\\dfrac\\pi2\\le3\\theta\\le\\dfrac\\pi2\\).",
          "\\(-\\dfrac\\pi6\\le\\theta\\le\\dfrac\\pi6\\).",
        ],
        answer: "\\(-\\dfrac12\\le x\\le\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "On which interval around 0 is \\(6\\sin3x\\) invertible?",
        steps: [
          "\\(-\\dfrac\\pi2\\le3x\\le\\dfrac\\pi2\\).",
        ],
        answer: "\\(\\left[-\\dfrac\\pi6,\\dfrac\\pi6\\right]\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^{-1}\\left(\\sin\\dfrac{3\\pi}{4}\\right)\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\cos^{-1}\\left(\\cos\\dfrac{5\\pi}{4}\\right)\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
        { prompt: "\\(\\tan^{-1}(\\tan\\pi)\\)?", answer: "0" },
        { prompt: "\\(\\cos(\\cos^{-1}0.3)\\)?", answer: "0.3" },
      ],
      pyqExampleId: "4948ad60-ae90-4c81-9c0e-85dfefad3229",
      traps: [
        {
          title: "Test one value",
          body: "At \\(x=0\\) the left side \\(2\\cos^{-1}0\\) is \\(\\pi\\) and the right side is 0. So every option that contains 0 is out, and only one is left.",
        },
        {
          title: "Cosine falls",
          body: "\\(0\\le\\theta\\le\\dfrac\\pi4\\) becomes \\(\\dfrac1{\\sqrt2}\\le x\\le1\\). The order turns round, because \\(\\cos\\) decreases.",
        },
        {
          title: "Simplify the composite first",
          body: "\\((\\sin2x+\\cos2x)^2-1=\\sin4x\\). With \\(4x\\) in place of \\(x\\), the interval shrinks to \\(\\left[-\\dfrac\\pi8,\\dfrac\\pi8\\right]\\).",
        },
      ],
    },
  ],
};
