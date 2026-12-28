import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Signs, Quadrants and Allied Angles",
  title: "Signs, Quadrants and Allied Angles",
  oneLineDefinition:
    "Deciding the sign of a ratio from its quadrant and reducing any angle to an acute one.",
  whyItMatters:
    "13 questions, 12 of them EASY. The size of the answer is easy to get. The sign is what the options test.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-signs",
      name: "One ratio and the quadrant give the rest",
      intuition:
        "A right triangle gives the size of every ratio. The quadrant then gives the signs. Do these as two separate steps and you will not mix them up.",
      definition:
        "- Quadrant I: all positive. II: sin, cosec. III: tan, cot. IV: cos, sec.\n" +
        "- \\(\\cos\\theta=\\pm\\sqrt{1-\\sin^2\\theta}\\), with the sign taken from the quadrant.\n" +
        "- \\(\\sin\\theta\\cos\\theta>0\\) in quadrants I and III, and it is negative in II and IV.",
      visualizationSlug: "trig-astc-quadrants",
      formula: {
        label: "Size of the other ratio",
        latex: "|\\cos\\theta|=\\sqrt{1-\\sin^2\\theta}",
      },
      authoredExample: {
        prompt: "\\(\\tan\\theta=-\\dfrac{8}{15}\\) and \\(\\dfrac{3\\pi}{2}<\\theta<2\\pi\\). Find \\(\\sin\\theta\\).",
        steps: [
          "Sides 8 and 15 give hypotenuse 17.",
          "In the fourth quadrant the sine is negative.",
        ],
        answer: "\\(-\\dfrac{8}{17}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\cos\\theta=-\\dfrac23\\) and \\(\\sin\\theta>0\\). Find \\(\\tan\\theta\\).",
        steps: [
          "\\(\\sin\\theta=\\sqrt{1-\\dfrac49}=\\dfrac{\\sqrt5}{3}\\).",
          "Second quadrant, so tan is negative.",
        ],
        answer: "\\(-\\dfrac{\\sqrt5}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan\\theta<0\\). Which quadrants?", answer: "II or IV" },
        { prompt: "\\(\\sin\\theta=\\dfrac{7}{25}\\) in quadrant II. \\(\\cos\\theta\\)?", answer: "\\(-\\dfrac{24}{25}\\)" },
        { prompt: "\\(\\sec\\theta=-2\\) in quadrant III. \\(\\tan\\theta\\)?", answer: "\\(\\sqrt3\\)" },
        { prompt: "\\(\\cos\\theta<0\\) and \\(\\tan\\theta>0\\). Quadrant?", answer: "III" },
      ],
      pyqExampleId: "7be1a380-c8d6-4e61-8ce3-ec865f21590d",
      traps: [
        {
          title: "A range of two quadrants",
          body: "\\(\\dfrac{\\pi}{2}<\\alpha<\\dfrac{3\\pi}{2}\\) covers II and III. The sign of the given ratio decides between them.",
        },
        {
          title: "No quadrant given",
          body: "KEAM once gave only \\(\\sin x=\\dfrac35\\) and printed both 2 and \\(-2\\) for \\(\\sec x+\\tan x\\). With no other information, take the acute angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-allied",
      name: "Reducing large and negative angles",
      intuition:
        "Every angle has an acute partner with the same size of ratio. Remove full turns, measure from the nearest multiple of \\(180^\\circ\\), and put the sign in from the quadrant.",
      definition:
        "- \\(\\sin(-\\theta)=-\\sin\\theta\\), \\(\\tan(-\\theta)=-\\tan\\theta\\), \\(\\cos(-\\theta)=\\cos\\theta\\).\n" +
        "- \\(\\sin(180^\\circ-\\theta)=\\sin\\theta\\) and \\(\\cos(180^\\circ-\\theta)=-\\cos\\theta\\).\n" +
        "- Measured from \\(90^\\circ\\) or \\(270^\\circ\\), the function changes to its co-function.\n" +
        "- \\(\\tan\\) and \\(\\cot\\) repeat every \\(180^\\circ\\), so take away multiples of \\(180^\\circ\\).",
      formula: {
        label: "Angles that add to 180 degrees",
        latex: "\\sin(180^\\circ-\\theta)=\\sin\\theta,\\qquad\\cos(180^\\circ-\\theta)=-\\cos\\theta",
      },
      authoredExample: {
        prompt: "Find \\(2\\sin(-330^\\circ)+\\tan225^\\circ\\cos300^\\circ\\).",
        steps: [
          "\\(-330^\\circ+360^\\circ=30^\\circ\\), so \\(\\sin(-330^\\circ)=\\dfrac12\\).",
          "\\(\\tan225^\\circ=\\tan45^\\circ=1\\) and \\(\\cos300^\\circ=\\cos60^\\circ=\\dfrac12\\).",
          "\\(1+\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac32\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos10^\\circ+\\cos70^\\circ+\\cos110^\\circ+\\cos170^\\circ\\).",
        steps: [
          "\\(\\cos110^\\circ=-\\cos70^\\circ\\) and \\(\\cos170^\\circ=-\\cos10^\\circ\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\sin240^\\circ\\)?", answer: "\\(-\\dfrac{\\sqrt3}{2}\\)" },
        { prompt: "\\(\\cot(-300^\\circ)\\)?", answer: "\\(\\dfrac{1}{\\sqrt3}\\)" },
        { prompt: "\\(\\sec480^\\circ\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(\\tan(-1035^\\circ)\\)?", answer: "1", method: "Add \\(1080^\\circ\\)" },
      ],
      pyqExampleId: "5d0d7759-78f2-4a5b-aed4-4d8f46ca4edd",
      traps: [
        {
          title: "Look for partners before calculating",
          body: "Angles that add to \\(180^\\circ\\) or differ by \\(180^\\circ\\) cancel in a sum of cosines. No table value is needed for them.",
        },
        {
          title: "Two negatives make a positive",
          body: "\\(\\tan315^\\circ\\) and \\(\\cot(-405^\\circ)\\) are both \\(-1\\), so their product is \\(+1\\). KEAM printed \\(-1\\) as the first option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-pairs",
      name: "Long products and sums that collapse",
      intuition:
        "A long list of angles is never meant to be multiplied out. Look for a zero factor first. If there is none, pair the angles that add to \\(90^\\circ\\).",
      definition:
        "- \\(\\tan\\theta\\tan(90^\\circ-\\theta)=1\\) and \\(\\cot\\theta\\cot(90^\\circ-\\theta)=1\\).\n" +
        "- \\(\\sin^2\\theta+\\sin^2(90^\\circ-\\theta)=1\\).\n" +
        "- \\(\\sin180^\\circ=0\\) and \\(\\cos90^\\circ=0\\): one such factor makes the whole product 0.",
      formula: {
        label: "Complementary pair",
        latex: "\\tan\\theta\\cdot\\tan(90^\\circ-\\theta)=1",
      },
      authoredExample: {
        prompt: "Find \\(\\cos1^\\circ\\cos2^\\circ\\cos3^\\circ\\cdots\\cos179^\\circ\\).",
        steps: [
          "The list includes \\(\\cos90^\\circ\\).",
          "\\(\\cos90^\\circ=0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Find \\(\\tan5^\\circ\\tan25^\\circ\\tan45^\\circ\\tan65^\\circ\\tan85^\\circ\\).",
        steps: [
          "\\(5^\\circ\\) pairs with \\(85^\\circ\\) and \\(25^\\circ\\) with \\(65^\\circ\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "\\(\\tan35^\\circ\\tan55^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\sin^210^\\circ+\\sin^280^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\sin^215^\\circ+\\sin^245^\\circ+\\sin^275^\\circ\\)?", answer: "\\(\\dfrac32\\)" },
        { prompt: "\\(\\cos10^\\circ+\\cos20^\\circ+\\cdots+\\cos170^\\circ\\)?", answer: "0" },
      ],
      pyqExampleId: "1d976ead-c83f-4ec6-b61a-7fc923c2ffa1",
      traps: [
        {
          title: "Impressive options for a simple zero",
          body: "In the 2026 question four options were \\((\\sin15^\\circ+\\cos15^\\circ)\\) divided by a large power of 2. The product contained \\(\\sin180^\\circ\\).",
        },
        {
          title: "Check the end of the list",
          body: "\\(\\sin5^\\circ\\sin10^\\circ\\cdots\\) up to \\(90^\\circ\\) has no zero factor. Up to \\(180^\\circ\\) or beyond, it does.",
        },
      ],
    },
  ],
};
