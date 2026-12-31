import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_TI_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Identities, Products and Greatest Values",
  title: "Identities, Products and Greatest Values",
  oneLineDefinition:
    "Using standard identities for greatest values, angle sums and ratios of sums.",
  whyItMatters:
    "5 questions, 5 of them EASY. These are marks you should not drop.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmti-range",
      name: "Greatest and least value of a sin x plus b cos x",
      intuition:
        "A mix of sine and cosine of the same angle is one sine wave with a bigger height. That height is \\(\\sqrt{a^2+b^2}\\).",
      definition:
        "- \\(a\\sin x+b\\cos x=R\\sin(x+\\phi)\\), \\(R=\\sqrt{a^2+b^2}\\).\n" +
        "- Range: \\([-R,R]\\).\n" +
        "- Add the constant: range \\([c-R,\\,c+R]\\).\n" +
        "- The maxima of \\(\\sin x\\) and \\(\\cos x\\) do not happen together.",
      visualizationSlug: "trig-amplitude-phase",
      formula: {
        label: "Range with a constant",
        latex: "c-\\sqrt{a^2+b^2}\\le a\\sin x+b\\cos x+c\\le c+\\sqrt{a^2+b^2}",
      },
      authoredExample: {
        prompt: "Find the greatest value of \\(5\\sin x+12\\cos x-4\\).",
        steps: [
          "\\(R=13\\).",
        ],
        answer: "\\(9\\)",
      },
      selfCheckExample: {
        prompt: "Find the least value of \\(8\\sin x+15\\cos x+3\\).",
        steps: [
          "\\(R=17\\).",
        ],
        answer: "\\(-14\\)",
      },
      practiceSet: [
        { prompt: "Greatest value of \\(\\sin x+\\cos x\\)?", answer: "\\(\\sqrt2\\)" },
        { prompt: "\\(R\\) for \\(a=7\\), \\(b=24\\)?", answer: "\\(25\\)" },
        { prompt: "Range of \\(2\\sin x\\)?", answer: "\\([-2,2]\\)" },
        { prompt: "Least value of \\(\\cos x+4\\)?", answer: "\\(3\\)" },
      ],
      pyqExampleId: "a6479321-d64b-4bfc-9bdc-325c08dd515e",
      traps: [
        {
          title: "Adding the coefficients",
          body: "\\(a+b\\) is too big: the two terms cannot both be largest at the same \\(x\\). Use \\(\\sqrt{a^2+b^2}\\).",
        },
        {
          title: "Leaving out the constant",
          body: "\\(R\\) is only the wave. Add or subtract the constant after it.",
        },
        {
          title: "Sign for the least value",
          body: "The least value is \\(c-R\\), not \\(c+R\\) or \\(-c-R\\).",
        },
        {
          title: "Squares forgotten",
          body: "\\(\\sqrt{a^2+b^2}\\) needs both squares before the root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmti-tangent",
      name: "Tangents when angles have a fixed sum",
      intuition:
        "A fixed sum of angles fixes a relation between their tangents. That relation is what the question uses.",
      definition:
        "- \\(\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}\\).\n" +
        "- In a triangle, \\(\\dfrac A2+\\dfrac B2+\\dfrac C2=90^\\circ\\).\n" +
        "- So \\(\\sum\\tan\\dfrac A2\\tan\\dfrac B2=1\\).\n" +
        "- In a triangle also \\(\\tan A+\\tan B+\\tan C=\\tan A\\tan B\\tan C\\).\n" +
        "- For a given \\(A+B\\), expand \\(\\tan(A+B)\\) first.",
      formula: {
        label: "Half angles of a triangle",
        latex: "\\tan\\tfrac A2\\tan\\tfrac B2+\\tan\\tfrac B2\\tan\\tfrac C2+\\tan\\tfrac C2\\tan\\tfrac A2=1",
      },
      authoredExample: {
        prompt: "In a triangle \\(\\tan\\dfrac A2=\\dfrac12\\) and \\(\\tan\\dfrac B2=\\dfrac15\\). Find \\(\\tan\\dfrac C2\\).",
        steps: [
          "\\(\\dfrac1{10}+t\\left(\\dfrac12+\\dfrac15\\right)=1\\).",
          "\\(t=\\dfrac{9}{7}\\).",
        ],
        answer: "\\(\\dfrac97\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\tan A=\\dfrac12\\) and \\(\\tan B=\\dfrac13\\) with \\(A,B\\) acute. Find \\(A+B\\).",
        steps: [
          "\\(\\tan(A+B)=\\dfrac{5/6}{5/6}=1\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan45^\\circ\\)?", answer: "\\(1\\)" },
        { prompt: "\\(A+B+C\\) in a triangle?", answer: "\\(180^\\circ\\)" },
        { prompt: "\\(\\tan(90^\\circ-x)\\)?", answer: "\\(\\cot x\\)" },
        { prompt: "\\(\\tan(180^\\circ-x)\\)?", answer: "\\(-\\tan x\\)" },
      ],
      pyqExampleId: "e1fe5dd3-6a0f-41fe-a507-a8b9c767b63a",
      traps: [
        {
          title: "Wrong identity for half angles",
          body: "The half angle identity has a sum of pairs equal to 1. The full angle identity is about sum equal to product.",
        },
        {
          title: "Sign in the denominator",
          body: "\\(\\tan(A+B)\\) has \\(1-\\tan A\\tan B\\) below, and \\(\\tan(A-B)\\) has \\(1+\\).",
        },
        {
          title: "Losing a cross term",
          body: "All three pairs appear. Missing one gives a wrong value for the third tangent.",
        },
        {
          title: "Ignoring the constraint",
          body: "Two tangents in a triangle fix the third. Check the third angle is positive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmti-ap",
      name: "Sum to product with angles in progression",
      intuition:
        "Three angles in arithmetic progression have the outer two centred on the middle one. Sum to product formulas bring out that middle angle.",
      definition:
        "- \\(\\sin C+\\sin D=2\\sin\\dfrac{C+D}{2}\\cos\\dfrac{C-D}{2}\\).\n" +
        "- \\(\\cos C+\\cos D=2\\cos\\dfrac{C+D}{2}\\cos\\dfrac{C-D}{2}\\).\n" +
        "- \\(\\sin C-\\sin D=2\\cos\\dfrac{C+D}{2}\\sin\\dfrac{C-D}{2}\\).\n" +
        "- \\(\\cos C-\\cos D=-2\\sin\\dfrac{C+D}{2}\\sin\\dfrac{C-D}{2}\\).\n" +
        "- Angles in AP: first plus last is twice the middle.",
      formula: {
        label: "Sum of sines",
        latex: "\\sin C+\\sin D=2\\sin\\tfrac{C+D}{2}\\cos\\tfrac{C-D}{2}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\dfrac{\\sin5x+\\sin x}{\\cos5x+\\cos x}\\).",
        steps: [
          "Top \\(=2\\sin3x\\cos2x\\), bottom \\(=2\\cos3x\\cos2x\\).",
        ],
        answer: "\\(\\tan3x\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\dfrac{\\cos x-\\cos3x}{\\sin3x-\\sin x}\\).",
        steps: [
          "Top \\(=2\\sin2x\\sin x\\), bottom \\(=2\\cos2x\\sin x\\).",
        ],
        answer: "\\(\\tan2x\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin75^\\circ+\\sin15^\\circ\\)?", answer: "\\(\\sqrt{\\dfrac32}\\)" },
        { prompt: "\\(\\dfrac{C+D}{2}\\) for \\(7x,3x\\)?", answer: "\\(5x\\)" },
        { prompt: "\\(10^\\circ,30^\\circ,50^\\circ\\): middle?", answer: "\\(30^\\circ\\)" },
        { prompt: "\\(\\cos80^\\circ+\\cos40^\\circ\\)?", answer: "\\(\\cos20^\\circ\\)" },
      ],
      pyqExampleId: "53025e6d-303f-4413-81fd-361b6fddbd56",
      traps: [
        {
          title: "Sign in cosine difference",
          body: "\\(\\cos C-\\cos D\\) has a minus sign in front. Reversing the order of the cosines flips it.",
        },
        {
          title: "Cancelling before factoring",
          body: "Factor top and bottom first, then cancel the common factor.",
        },
        {
          title: "Half difference and half sum swapped",
          body: "The half sum goes with the middle angle. The half difference is the part that cancels.",
        },
        {
          title: "Using degrees and radians together",
          body: "Keep one unit for the angles while you average them.",
        },
      ],
    },
  ],
};
