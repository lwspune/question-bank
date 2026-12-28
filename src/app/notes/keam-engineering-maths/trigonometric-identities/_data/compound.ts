import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_COMPOUND_NOTE: SubtopicNote = {
  subtopicName: "Compound Angles",
  title: "Compound Angles",
  oneLineDefinition:
    "Expanding sin, cos and tan of a sum or difference, and recognising the expansion when it is already written out.",
  whyItMatters:
    "12 questions, 11 of them EASY. More of them use the tan formula than any other, so know it in both directions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-tan",
      name: "The tan of a sum",
      intuition:
        "If you know the tangents of two angles, you know the tangent of their sum. Read an angle such as \\(2x\\) as \\((x+y)+(x-y)\\) and the formula applies at once.",
      definition:
        "- \\(\\tan(A\\pm B)=\\dfrac{\\tan A\\pm\\tan B}{1\\mp\\tan A\\tan B}\\).\n" +
        "- If \\(A+B=45^\\circ\\), then \\(\\tan A+\\tan B+\\tan A\\tan B=1\\).\n" +
        "- \\(2x=(x+y)+(x-y)\\) and \\(2y=(x+y)-(x-y)\\).",
      formula: {
        label: "Tan of a sum",
        latex: "\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}",
      },
      authoredExample: {
        prompt: "\\(\\tan(A+B)=3\\) and \\(\\tan(A-B)=2\\). Find \\(\\tan2A\\).",
        steps: [
          "\\(2A=(A+B)+(A-B)\\).",
          "\\(\\dfrac{3+2}{1-6}\\).",
        ],
        answer: "\\(-1\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\tan\\alpha=\\dfrac12\\), \\(\\tan\\beta=\\dfrac13\\), both acute. Find \\(\\alpha+\\beta\\).",
        steps: [
          "\\(\\dfrac{\\dfrac56}{1-\\dfrac16}=1\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan20^\\circ+\\tan25^\\circ+\\tan20^\\circ\\tan25^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\tan(A+B)=3\\), \\(\\tan(A-B)=2\\). \\(\\tan2B\\)?", answer: "\\(\\dfrac17\\)" },
        { prompt: "\\(\\tan\\theta=\\dfrac13\\). \\(\\tan\\left(\\dfrac{\\pi}{4}+\\theta\\right)\\)?", answer: "2" },
        { prompt: "\\(\\tan\\alpha=2\\), \\(\\tan\\beta=3\\), both acute. \\(\\alpha+\\beta\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
      ],
      pyqExampleId: "0d823541-89fd-45c5-9e9d-3fc22ba1bcf2",
      traps: [
        {
          title: "Minus below for a sum",
          body: "In \\(\\tan(A+B)\\) the denominator is \\(1-\\tan A\\tan B\\). With \\(\\dfrac65\\) and \\(\\dfrac45\\) it is only \\(\\dfrac{1}{25}\\), which is why the answer is as large as 50.",
        },
        {
          title: "Choose the angle, not just the tangent",
          body: "\\(\\tan(\\alpha+\\beta)=-1\\) with acute angles means \\(135^\\circ\\), not \\(-45^\\circ\\). Check the possible size of the sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-fixed",
      name: "Angles with a fixed sum",
      intuition:
        "When three angles add to \\(180^\\circ\\), \\(\\tan(A+B)=-\\tan C\\). Multiply out and the sum of the tangents equals their product. When two add to \\(90^\\circ\\), their tangents are reciprocals.",
      definition:
        "- \\(A+B+C=\\pi\\): \\(\\tan A+\\tan B+\\tan C=\\tan A\\tan B\\tan C\\).\n" +
        "- \\(A+B=\\dfrac{\\pi}{2}\\): \\(\\tan A\\tan B=1\\).\n" +
        "- If the given sum is \\(2\\pi\\), the halves of the angles add to \\(\\pi\\).",
      formula: {
        label: "Three angles adding to pi",
        latex: "A+B+C=\\pi\\ \\Rightarrow\\ \\tan A+\\tan B+\\tan C=\\tan A\\tan B\\tan C",
      },
      authoredExample: {
        prompt: "\\(A+B+C=180^\\circ\\), \\(\\tan A=1\\) and \\(\\tan B=2\\). Find \\(\\tan C\\).",
        steps: [
          "Let \\(\\tan C=t\\): \\(1+2+t=2t\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "\\(A+B=\\dfrac{\\pi}{2}\\) and \\(\\tan A=5\\). Find \\(\\tan A+\\tan B\\).",
        steps: [
          "\\(\\tan B=\\dfrac15\\).",
        ],
        answer: "\\(\\dfrac{26}{5}\\)",
      },
      practiceSet: [
        { prompt: "\\(A+B+C=\\pi\\), \\(\\tan A=2\\), \\(\\tan B=3\\). \\(\\tan C\\)?", answer: "1" },
        { prompt: "\\(x+z=\\dfrac{\\pi}{2}\\). \\(\\tan x\\tan z\\)?", answer: "1" },
        { prompt: "\\(A+B=45^\\circ\\). \\((1+\\tan A)(1+\\tan B)\\)?", answer: "2" },
        { prompt: "\\(P+Q+R=2\\pi\\). What do \\(\\dfrac P2,\\dfrac Q2,\\dfrac R2\\) add to?", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "3c01ff01-98eb-4ba0-9948-28f3f43af9a1",
      traps: [
        {
          title: "Halve before using the result",
          body: "The identity needs a sum of \\(\\pi\\). With \\(\\alpha+\\beta+\\nu=2\\pi\\) it holds for the half angles, not for the angles themselves.",
        },
        {
          title: "No extra number in front",
          body: "The options repeat the product with factors 2, 3 and 4. The true factor is 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-expand",
      name: "Expanding and recognising sin and cos",
      intuition:
        "Adding \\(\\sin(x+A)\\) and \\(\\sin(x-A)\\) makes half of the terms cancel. In the other direction, \\(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta\\) is one cosine written out.",
      definition:
        "- \\(\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B\\) and \\(\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B\\).\n" +
        "- \\(\\sin(x+A)+\\sin(x-A)=2\\sin x\\cos A\\).\n" +
        "- \\(\\cos(x+A)+\\cos(x-A)=2\\cos x\\cos A\\).\n" +
        "- \\((\\sin\\alpha+\\sin\\beta)^2+(\\cos\\alpha+\\cos\\beta)^2=2+2\\cos(\\alpha-\\beta)\\).\n" +
        "- \\(\\tan A-\\tan B=\\dfrac{\\sin(A-B)}{\\cos A\\cos B}\\).",
      formula: {
        label: "Cosine of a difference",
        latex: "\\cos(\\alpha-\\beta)=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta",
      },
      authoredExample: {
        prompt: "\\(\\alpha-\\beta=\\dfrac{\\pi}{3}\\). Find \\((\\sin\\alpha-\\sin\\beta)^2+(\\cos\\alpha-\\cos\\beta)^2\\).",
        steps: [
          "Expand: \\(1+1-2(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta)\\).",
          "\\(2-2\\cos\\dfrac{\\pi}{3}\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\cos\\left(x+\\dfrac{2\\pi}{3}\\right)+\\cos\\left(x-\\dfrac{2\\pi}{3}\\right)\\).",
        steps: [
          "\\(2\\cos x\\cos\\dfrac{2\\pi}{3}\\).",
        ],
        answer: "\\(-\\cos x\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos50^\\circ\\cos10^\\circ-\\sin50^\\circ\\sin10^\\circ\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\cot A+\\cot B\\) as one fraction?", answer: "\\(\\dfrac{\\sin(A+B)}{\\sin A\\sin B}\\)" },
        { prompt: "\\(\\sin\\left(\\dfrac{\\pi}{4}+x\\right)-\\sin\\left(\\dfrac{\\pi}{4}-x\\right)\\)?", answer: "\\(\\sqrt2\\sin x\\)" },
        { prompt: "\\(\\sin70^\\circ\\cos10^\\circ-\\cos70^\\circ\\sin10^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3}{2}\\)" },
      ],
      pyqExampleId: "aba3eadc-9a81-4794-84b4-d2dc9e8f66b8",
      traps: [
        {
          title: "Sign of the standard angle",
          body: "\\(\\cos\\dfrac{7\\pi}{4}\\) is positive and \\(\\cos\\dfrac{3\\pi}{4}\\) is negative. KEAM printed \\(\\sqrt2\\sin x\\) and \\(-\\sqrt2\\sin x\\) together, so place the angle in its quadrant first.",
        },
        {
          title: "Cosine changes the sign",
          body: "\\(\\cos(A+B)\\) has a minus between the products. \\(\\sin(A+B)\\) keeps the plus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-standard",
      name: "Values at 15 and 75 degrees",
      intuition:
        "\\(15^\\circ=45^\\circ-30^\\circ\\) and \\(75^\\circ=45^\\circ+30^\\circ\\), so their ratios are exact. The two tangents are reciprocals, which makes their sum and difference simple.",
      definition:
        "- \\(\\tan15^\\circ=2-\\sqrt3\\) and \\(\\tan75^\\circ=2+\\sqrt3\\).\n" +
        "- \\(\\sin15^\\circ=\\cos75^\\circ=\\dfrac{\\sqrt6-\\sqrt2}{4}\\).\n" +
        "- \\(\\sin75^\\circ=\\cos15^\\circ=\\dfrac{\\sqrt6+\\sqrt2}{4}\\).\n" +
        "- \\(\\tan75^\\circ-\\tan15^\\circ=2\\sqrt3\\).",
      formula: {
        label: "Two tangents to remember",
        latex: "\\tan15^\\circ=2-\\sqrt3,\\qquad\\tan75^\\circ=2+\\sqrt3",
      },
      authoredExample: {
        prompt: "Find \\(\\tan^275^\\circ+\\tan^215^\\circ\\).",
        steps: [
          "The sum of the tangents is 4 and their product is 1.",
          "\\(4^2-2\\cdot1\\).",
        ],
        answer: "14",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sin15^\\circ+\\cos15^\\circ\\).",
        steps: [
          "\\(\\dfrac{\\sqrt6-\\sqrt2}{4}+\\dfrac{\\sqrt6+\\sqrt2}{4}\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt6}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cot15^\\circ\\)?", answer: "\\(2+\\sqrt3\\)" },
        { prompt: "\\(\\tan75^\\circ\\tan15^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\cos15^\\circ-\\sin15^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt2}{2}\\)" },
        { prompt: "\\(\\sin75^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt6+\\sqrt2}{4}\\)" },
      ],
      pyqExampleId: "e86579a4-d790-4f98-ad62-5d9b00505a3b",
      traps: [
        {
          title: "Which one is smaller",
          body: "\\(15^\\circ\\) has the small tangent, about 0.27. If you give it \\(2+\\sqrt3\\), the difference changes sign.",
        },
        {
          title: "Add before you rationalise",
          body: "\\(\\dfrac{\\tan75^\\circ+\\tan15^\\circ}{\\tan75^\\circ-\\tan15^\\circ}\\) is \\(\\dfrac{4}{2\\sqrt3}\\) in one step. Rationalising each tangent first only adds work.",
        },
      ],
    },
  ],
};
