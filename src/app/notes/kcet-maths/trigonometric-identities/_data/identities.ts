import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_TI_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Identities, Products and Greatest Values",
  title: "Identities, Products and Greatest Values",
  oneLineDefinition:
    "Using the basic identities, pairing complementary angles, changing products and nested roots, and finding where a sum is greatest.",
  whyItMatters:
    "6 questions, 3 of them MODERATE. Each has one identity that turns it into a line or two.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmti-basic",
      name: "Basic identities and right triangles",
      intuition:
        "\\(\\sin^2x+\\cos^2x=1\\) is the theorem of Pythagoras for a triangle with hypotenuse 1. In the same triangle the two acute angles share their sides, so \\(\\tan\\) of one is \\(\\cot\\) of the other.",
      definition:
        "- \\(\\sin^2x+\\cos^2x=1\\), so \\(1-\\cos^2x\\) can be replaced by \\(\\sin^2x\\) at once.\n" +
        "- \\(\\tan\\theta\\cdot\\tan(90^\\circ-\\theta)=1\\). In a long product, pair the first with the last.\n" +
        "- \\(\\log a+\\log b=\\log ab\\), and \\(\\log1=0\\).\n" +
        "- Right angle at \\(C\\): \\(\\tan A=\\dfrac ab\\), \\(\\tan B=\\dfrac ba\\) and \\(a^2+b^2=c^2\\).",
      visualizationSlug: "cds-trig-right-triangle",
      formula: {
        label: "Complementary pair",
        latex: "\\tan\\theta\\cdot\\tan(90^\\circ-\\theta)=1",
      },
      authoredExample: {
        prompt: "\\(\\sin x+\\operatorname{cosec}x=3\\). Find \\(\\sin^2x+\\operatorname{cosec}^2x\\).",
        steps: [
          "Square both sides: \\(\\sin^2x+\\operatorname{cosec}^2x+2\\sin x\\operatorname{cosec}x=9\\).",
          "\\(\\sin x\\operatorname{cosec}x=1\\), so subtract 2.",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "Find \\(\\tan20^\\circ\\cdot\\tan45^\\circ\\cdot\\tan70^\\circ\\).",
        steps: [
          "\\(\\tan20^\\circ\\cdot\\tan70^\\circ=1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "\\(\\sin^235^\\circ+\\sin^255^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\log_{10}\\tan10^\\circ+\\log_{10}\\tan80^\\circ\\)?", answer: "0" },
        { prompt: "Right angle at \\(C\\), \\(a=3\\), \\(b=4\\). \\(\\sin A\\)?", answer: "\\(\\dfrac35\\)" },
        { prompt: "Same triangle: \\(\\tan A\\cdot\\tan B\\)?", answer: "1" },
      ],
      pyqExampleId: "05e49be1-28bd-496c-ad8c-1ef3ee2731a7",
      traps: [
        {
          title: "Do not solve for x",
          body: "The given relation is a quadratic in \\(\\cos x\\) with an ugly root. Using \\(\\cos x=\\sin^2x\\) avoids it completely.",
        },
        {
          title: "Power 0, not 0",
          body: "The logs add up to \\(\\log_{10}1=0\\). The question has \\(e\\) to that power, and \\(e^0=1\\). The option 0 is for those who stop one step early.",
        },
        {
          title: "Which side is which",
          body: "Side \\(a\\) is opposite angle \\(A\\). With the right angle at \\(C\\), \\(c\\) is the hypotenuse, so \\(\\tan A+\\tan B=\\dfrac{a^2+b^2}{ab}=\\dfrac{c^2}{ab}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmti-formulas",
      name: "Product, double angle and greatest value",
      intuition:
        "These formulas change the form of an expression. A product becomes a sum, \\(1+\\cos\\) becomes a square, and \\(\\sin u+\\cos u\\) becomes one sine wave. In the new form the answer can be read off.",
      definition:
        "- \\(2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)\\).\n" +
        "- \\(\\sin\\theta\\cos\\theta=\\dfrac12\\sin2\\theta\\). This helps when the angles add up to \\(90^\\circ\\).\n" +
        "- \\(1+\\cos2t=2\\cos^2t\\), so \\(2+2\\cos2t=4\\cos^2t\\).\n" +
        "- \\(\\sin u+\\cos u=\\sqrt2\\sin\\left(u+\\dfrac\\pi4\\right)\\). Greatest value \\(\\sqrt2\\), at \\(u=\\dfrac\\pi4\\).\n" +
        "- \\(a\\sin u+b\\cos u\\) lies between \\(-\\sqrt{a^2+b^2}\\) and \\(\\sqrt{a^2+b^2}\\).",
      visualizationSlug: "trig-amplitude-phase",
      formula: {
        label: "One wave from two",
        latex: "\\sin u+\\cos u=\\sqrt2\\,\\sin\\left(u+\\dfrac\\pi4\\right)",
      },
      authoredExample: {
        prompt: "For which \\(x\\) in \\(\\left(0,\\dfrac\\pi2\\right)\\) is \\(\\sin2x+\\cos2x\\) greatest?",
        steps: [
          "\\(\\sqrt2\\sin\\left(2x+\\dfrac\\pi4\\right)\\) is greatest when \\(2x+\\dfrac\\pi4=\\dfrac\\pi2\\).",
          "\\(2x=\\dfrac\\pi4\\).",
        ],
        answer: "\\(x=\\dfrac\\pi8\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\sqrt{2+\\sqrt{2+2\\cos4\\theta}}\\) for small positive \\(\\theta\\).",
        steps: [
          "\\(2+2\\cos4\\theta=4\\cos^22\\theta\\), so the inner root is \\(2\\cos2\\theta\\).",
          "\\(2+2\\cos2\\theta=4\\cos^2\\theta\\).",
        ],
        answer: "\\(2\\cos\\theta\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin22.5^\\circ\\cos22.5^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt2}{4}\\)" },
        { prompt: "Greatest value of \\(5\\sin x+12\\cos x\\)?", answer: "13" },
        { prompt: "\\(2\\sin45^\\circ\\sin15^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3-1}{2}\\)" },
        { prompt: "\\(1+\\cos60^\\circ\\) as \\(2\\cos^2\\) of an angle?", answer: "\\(2\\cos^230^\\circ\\)" },
      ],
      pyqExampleId: "dd35bb64-2674-442f-af71-37ac3ee534a7",
      traps: [
        {
          title: "Each root halves the angle",
          body: "Start from \\(8\\theta\\) and count the roots: \\(4\\theta\\), then \\(2\\theta\\), then \\(\\theta\\). Three roots end at \\(2\\cos\\theta\\), not at \\(2\\cos\\dfrac\\theta2\\), which was printed.",
        },
        {
          title: "Undo the shift",
          body: "The greatest value comes when the whole bracket is \\(\\dfrac\\pi4\\). If the bracket is \\(x+\\dfrac\\pi6\\), subtract \\(\\dfrac\\pi6\\). The option \\(\\dfrac\\pi4\\) forgets this step.",
        },
        {
          title: "See the complementary pair",
          body: "\\(75^\\circ\\) and \\(15^\\circ\\) add up to \\(90^\\circ\\). So \\(\\sin75^\\circ\\sin15^\\circ=\\cos15^\\circ\\sin15^\\circ=\\dfrac12\\sin30^\\circ\\).",
        },
      ],
    },
  ],
};
