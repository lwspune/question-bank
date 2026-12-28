import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_IT_COMPLEMENT_NOTE: SubtopicNote = {
  subtopicName: "Complementary Pairs and Equations",
  title: "Complementary Pairs and Equations",
  oneLineDefinition:
    "Using sin⁻¹x + cos⁻¹x = π/2 to leave one unknown, and solving equations with inverse functions.",
  whyItMatters:
    "15 questions, 6 from 2025. Two different inverse functions of the same x are the signal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemit-pair",
      name: "The sum equal to a right angle",
      intuition:
        "The two acute angles of a right triangle add to \\(\\dfrac\\pi2\\), and the sine of one is the cosine of the other. This turns two inverse functions into one.",
      definition:
        "- \\(\\sin^{-1}x+\\cos^{-1}x=\\dfrac\\pi2\\) for \\(|x|\\le1\\).\n" +
        "- \\(\\tan^{-1}x+\\cot^{-1}x=\\dfrac\\pi2\\) for all \\(x\\).\n" +
        "- \\(\\sec^{-1}x+\\mathrm{cosec}^{-1}x=\\dfrac\\pi2\\) for \\(|x|\\ge1\\).\n" +
        "- Take one full pair out, and only a multiple of a single angle is left.",
      formula: {
        label: "Complementary pair",
        latex: "\\sin^{-1}x+\\cos^{-1}x=\\dfrac\\pi2",
      },
      authoredExample: {
        prompt: "Solve \\(4\\sin^{-1}x+\\cos^{-1}x=\\pi\\).",
        steps: [
          "\\(3\\sin^{-1}x+\\dfrac\\pi2=\\pi\\).",
          "\\(\\sin^{-1}x=\\dfrac\\pi6\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\tan^{-1}x-\\cot^{-1}x=\\dfrac\\pi6\\).",
        steps: [
          "\\(2\\tan^{-1}x=\\dfrac\\pi6+\\dfrac\\pi2=\\dfrac{2\\pi}{3}\\).",
        ],
        answer: "\\(\\sqrt3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^{-1}\\dfrac27+\\cos^{-1}\\dfrac27\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\sin^{-1}x=\\dfrac\\pi5\\). \\(\\cos^{-1}x\\)?", answer: "\\(\\dfrac{3\\pi}{10}\\)" },
        { prompt: "\\(\\cos\\left(\\sin^{-1}\\dfrac19+\\cos^{-1}\\dfrac19\\right)\\)?", answer: "0" },
        { prompt: "\\(\\tan^{-1}8+\\tan^{-1}\\dfrac18\\)?", answer: "\\(\\dfrac\\pi2\\)" },
      ],
      pyqExampleId: "c814add8-a486-4fde-ab57-88ebd865fb9b",
      traps: [
        {
          title: "The arguments must match",
          body: "\\(\\sin^{-1}x+\\cos^{-1}y\\) is not \\(\\dfrac\\pi2\\) unless \\(x=y\\). The pair works only with the same number in both.",
        },
        {
          title: "Answer the question asked",
          body: "An equation may give \\(x=1\\) while the question wants \\(\\sin^{-1}x\\). Then the answer is \\(\\dfrac\\pi2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemit-solve",
      name: "Equations with inverse functions",
      intuition:
        "If \\(\\sin^{-1}(\\dots)\\) equals a known angle, take the sine of both sides. If two inverse functions are equal, call both \\(\\theta\\).",
      definition:
        "- \\(\\cos^{-1}(\\dots)=\\alpha\\) means that the bracket is \\(\\cos\\alpha\\).\n" +
        "- \\(\\sin^{-1}x=\\cos^{-1}y=\\theta\\) gives \\(x=\\sin\\theta\\), \\(y=\\cos\\theta\\), so \\(x^2+y^2=1\\).\n" +
        "- Check at the end that the value is in the domain and has the right sign.",
      formula: {
        label: "Equal angles",
        latex: "\\sin^{-1}x=\\cos^{-1}y\\ \\Rightarrow\\ x^2+y^2=1",
      },
      authoredExample: {
        prompt: "Solve \\(\\sin^{-1}x=\\cos^{-1}(2x)\\).",
        steps: [
          "\\(x^2+4x^2=1\\), so \\(x=\\pm\\dfrac{1}{\\sqrt5}\\).",
          "\\(\\cos^{-1}\\) is never negative, so \\(x\\ge0\\).",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt5}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(3\\cos^{-1}(4x-3)=2\\pi\\).",
        steps: [
          "\\(4x-3=\\cos\\dfrac{2\\pi}{3}=-\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac58\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^{-1}(x-3)=\\dfrac\\pi2\\). \\(x\\)?", answer: "4" },
        { prompt: "\\(\\tan^{-1}(2x)=\\dfrac\\pi4\\). \\(x\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\cos^{-1}(5x)=\\dfrac\\pi3\\). \\(x\\)?", answer: "\\(\\dfrac{1}{10}\\)" },
        { prompt: "\\(\\sin^{-1}\\dfrac{x}{3}=\\cos^{-1}\\dfrac{y}{3}\\). \\(x^2+y^2\\)?", answer: "9" },
      ],
      pyqExampleId: "6b9aeb52-6e93-4d12-ab75-51fbaed3c831",
      traps: [
        {
          title: "Only one sign survives",
          body: "Squaring gives two values of \\(x\\). \\(\\sin^{-1}x=\\cos^{-1}\\dfrac{3x}{4}\\) needs an angle from 0 to \\(\\dfrac\\pi2\\), so the negative value is rejected.",
        },
        {
          title: "Expand to compare",
          body: "\\((x-2)^2+(y+1)^2=1\\) leaves the constant \\(4+1-1=4\\). KEAM's options differ only in this constant for three of the choices.",
        },
      ],
    },
  ],
};
