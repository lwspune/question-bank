import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_PRODUCTS_NOTE: SubtopicNote = {
  subtopicName: "Sum to Product and Product to Sum",
  title: "Sum to Product and Product to Sum",
  oneLineDefinition:
    "Changing a sum of sines or cosines into a product, a product into a sum, and collapsing long products.",
  whyItMatters:
    "15 questions, 10 of them EASY. The average and half the difference of the two angles do all the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-sum",
      name: "Sums over sums",
      intuition:
        "Two sines or cosines add to twice a product of the average angle and half the difference. In a fraction the half difference cancels, and tan of the average is left.",
      definition:
        "- \\(\\sin A+\\sin B=2\\sin\\dfrac{A+B}{2}\\cos\\dfrac{A-B}{2}\\).\n" +
        "- \\(\\cos A+\\cos B=2\\cos\\dfrac{A+B}{2}\\cos\\dfrac{A-B}{2}\\).\n" +
        "- \\(\\cos A-\\cos B=-2\\sin\\dfrac{A+B}{2}\\sin\\dfrac{A-B}{2}\\).\n" +
        "- \\(\\dfrac{\\sin A+\\sin B}{\\cos A+\\cos B}=\\tan\\dfrac{A+B}{2}\\).",
      formula: {
        label: "The ratio that keeps returning",
        latex: "\\dfrac{\\sin A+\\sin B}{\\cos A+\\cos B}=\\tan\\dfrac{A+B}{2}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\dfrac{\\sin5x-\\sin3x}{\\cos5x+\\cos3x}\\).",
        steps: [
          "Numerator: \\(2\\cos4x\\sin x\\).",
          "Denominator: \\(2\\cos4x\\cos x\\).",
        ],
        answer: "\\(\\tan x\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{\\sin80^\\circ-\\sin20^\\circ}{\\cos80^\\circ+\\cos20^\\circ}\\).",
        steps: [
          "\\(\\dfrac{2\\cos50^\\circ\\sin30^\\circ}{2\\cos50^\\circ\\cos30^\\circ}\\).",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt3}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin75^\\circ+\\sin15^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt6}{2}\\)" },
        { prompt: "\\(x+y=\\dfrac{\\pi}{2}\\). \\(\\dfrac{\\sin x+\\sin y}{\\cos x+\\cos y}\\)?", answer: "1" },
        { prompt: "\\(\\dfrac{\\cos A}{\\cos B}=3\\). \\(\\tan\\dfrac{A+B}{2}\\tan\\dfrac{A-B}{2}\\)?", answer: "\\(-\\dfrac12\\)" },
        { prompt: "\\(\\dfrac{\\sin9x+\\sin x}{\\cos9x+\\cos x}\\)?", answer: "\\(\\tan5x\\)" },
      ],
      pyqExampleId: "d3ce636a-094f-4c26-b5c0-db379137e43d",
      traps: [
        {
          title: "The minus sign in cos minus cos",
          body: "\\(\\cos A-\\cos B\\) is the only one with \\(-2\\). Since \\(\\cos75^\\circ<\\cos15^\\circ\\), the result must be negative. KEAM printed both signs.",
        },
        {
          title: "Average, not sum",
          body: "\\(\\dfrac{\\sin7x+\\sin5x}{\\cos7x+\\cos5x}=\\tan6x\\), not \\(\\tan12x\\). Halve the sum of the angles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-product",
      name: "Products of two ratios",
      intuition:
        "A product of a sine and a cosine of the same angle is half of \\(\\sin2\\theta\\). For different angles, the product formulas give a sum of two standard values. Pair the angles that add to \\(90^\\circ\\) first.",
      definition:
        "- \\(2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)\\).\n" +
        "- \\(2\\cos A\\cos B=\\cos(A-B)+\\cos(A+B)\\).\n" +
        "- \\(2\\sin A\\cos B=\\sin(A+B)+\\sin(A-B)\\).\n" +
        "- \\(\\sin15^\\circ\\sin75^\\circ=\\cos15^\\circ\\cos75^\\circ=\\dfrac14\\).",
      formula: {
        label: "Product of sines",
        latex: "2\\sin A\\sin B=\\cos(A-B)-\\cos(A+B)",
      },
      authoredExample: {
        prompt: "Find \\(\\sin37.5^\\circ\\sin7.5^\\circ\\).",
        steps: [
          "\\(\\dfrac12\\left[\\cos30^\\circ-\\cos45^\\circ\\right]\\).",
          "\\(\\dfrac12\\left[\\dfrac{\\sqrt3}{2}-\\dfrac{\\sqrt2}{2}\\right]\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt3-\\sqrt2}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos15^\\circ\\sin30^\\circ\\cos75^\\circ\\).",
        steps: [
          "\\(\\cos15^\\circ\\cos75^\\circ=\\dfrac14\\).",
          "Multiply by \\(\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac18\\)",
      },
      practiceSet: [
        { prompt: "\\(8\\sin15^\\circ\\cos15^\\circ\\)?", answer: "2" },
        { prompt: "\\(2\\cos40^\\circ\\cos20^\\circ\\) as a sum?", answer: "\\(\\dfrac12+\\cos20^\\circ\\)" },
        { prompt: "\\(2\\sin45^\\circ\\cos15^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3+1}{2}\\)" },
        { prompt: "\\(\\cos^215^\\circ-\\sin^215^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3}{2}\\)" },
      ],
      pyqExampleId: "479b137c-78a0-45d4-8593-fb98f3d977b5",
      traps: [
        {
          title: "Same value, new clothes",
          body: "KEAM asked \\(\\sin15^\\circ\\sin45^\\circ\\sin75^\\circ\\) in 2025 with the answer \\(\\dfrac{1}{4\\sqrt2}\\) and in 2026 with the answer \\(\\dfrac{\\sqrt2}{8}\\). They are equal, so be ready to rationalise.",
        },
        {
          title: "Do not lose the half",
          body: "\\(2\\sin A\\sin B\\) is the formula. The product alone is half of the bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-chain",
      name: "Long products of cosines",
      intuition:
        "If each angle is twice the one before, multiply by the sine of the smallest angle. Then \\(2\\sin\\theta\\cos\\theta=\\sin2\\theta\\) removes one cosine at a time, like falling dominoes.",
      definition:
        "- \\(\\cos A\\cos2A\\cos4A\\cdots\\cos2^{n-1}A=\\dfrac{\\sin2^nA}{2^n\\sin A}\\).\n" +
        "- \\(\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta)=\\dfrac14\\cos3\\theta\\).\n" +
        "- \\(\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta)=\\dfrac14\\sin3\\theta\\).\n" +
        "- \\(\\cos36^\\circ=\\dfrac{\\sqrt5+1}{4}\\) and \\(\\sin18^\\circ=\\cos72^\\circ=\\dfrac{\\sqrt5-1}{4}\\).",
      formula: {
        label: "Doubling chain",
        latex: "\\cos A\\cos2A\\cdots\\cos2^{n-1}A=\\dfrac{\\sin2^nA}{2^n\\sin A}",
      },
      authoredExample: {
        prompt: "Find \\(\\cos20^\\circ\\cos40^\\circ\\cos80^\\circ\\).",
        steps: [
          "Three cosines, each angle doubled: \\(\\dfrac{\\sin160^\\circ}{8\\sin20^\\circ}\\).",
          "\\(\\sin160^\\circ=\\sin20^\\circ\\).",
        ],
        answer: "\\(\\dfrac18\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sin10^\\circ\\sin50^\\circ\\sin70^\\circ\\).",
        steps: [
          "\\(\\theta=10^\\circ\\), with \\(60^\\circ-10^\\circ\\) and \\(60^\\circ+10^\\circ\\).",
          "\\(\\dfrac14\\sin30^\\circ\\).",
        ],
        answer: "\\(\\dfrac18\\)",
      },
      practiceSet: [
        { prompt: "\\(8\\sin\\dfrac x8\\cos\\dfrac x8\\cos\\dfrac x4\\cos\\dfrac x2\\)?", answer: "\\(\\sin x\\)" },
        { prompt: "\\(\\cos A\\cos2A\\cos4A\\)?", answer: "\\(\\dfrac{\\sin8A}{8\\sin A}\\)" },
        { prompt: "\\(\\sin20^\\circ\\sin40^\\circ\\sin80^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3}{8}\\)" },
        { prompt: "\\(\\cos36^\\circ-\\cos72^\\circ\\)?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "7eaeb8a3-ef47-4042-a5c3-ffaa92f3adb7",
      traps: [
        {
          title: "Count the cosines and the twos",
          body: "Ten cosines use up \\(2^{10}\\). If the question has \\(2^{11}\\) in front, one factor of 2 is left over, so the answer is \\(2\\sin x\\) and not \\(\\sin x\\).",
        },
        {
          title: "Two patterns, two rules",
          body: "\\(18^\\circ,42^\\circ,78^\\circ\\) are not doubles. They are \\(\\theta\\) and \\(60^\\circ\\mp\\theta\\), so the answer has \\(3\\theta\\).",
        },
      ],
    },
  ],
};
