import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_PYTHAGORAS_NOTE: SubtopicNote = {
  subtopicName: "Pythagorean Identities",
  title: "Pythagorean Identities",
  oneLineDefinition:
    "Using the three square identities to link sums, differences and products of ratios.",
  whyItMatters:
    "14 questions, 6 of them MODERATE. The same three or four moves settle them all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-square",
      name: "Square and use the identity",
      intuition:
        "Squaring \\(\\sin\\theta+\\cos\\theta\\) gives 1 plus twice the product, so the sum fixes the product. If you also square the partner expression and add, the cross terms cancel.",
      definition:
        "- \\((\\sin\\theta\\pm\\cos\\theta)^2=1\\pm2\\sin\\theta\\cos\\theta\\).\n" +
        "- \\((a\\sin\\theta+b\\cos\\theta)^2+(a\\cos\\theta-b\\sin\\theta)^2=a^2+b^2\\).\n" +
        "- \\(\\tan\\theta+\\cot\\theta=\\dfrac{1}{\\sin\\theta\\cos\\theta}\\).\n" +
        "- \\(\\cos x\\sec x=1\\), which is the constant that appears when such expressions are squared.",
      formula: {
        label: "Partner expressions",
        latex: "(a\\sin\\theta+b\\cos\\theta)^2+(a\\cos\\theta-b\\sin\\theta)^2=a^2+b^2",
      },
      authoredExample: {
        prompt: "\\(5\\sin\\theta+12\\cos\\theta=12\\). Find the possible values of \\(12\\sin\\theta-5\\cos\\theta\\).",
        steps: [
          "The two squares add to \\(5^2+12^2=169\\).",
          "\\(169-144=25\\).",
        ],
        answer: "\\(\\pm5\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\sin t+\\cos t=\\dfrac75\\). Find \\(\\tan t+\\cot t\\).",
        steps: [
          "\\(1+2\\sin t\\cos t=\\dfrac{49}{25}\\), so \\(\\sin t\\cos t=\\dfrac{12}{25}\\).",
        ],
        answer: "\\(\\dfrac{25}{12}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin x-\\cos x=\\dfrac12\\). \\(\\sin x\\cos x\\)?", answer: "\\(\\dfrac38\\)" },
        { prompt: "\\(\\sin x+\\cos x=1\\). \\(\\sin x\\cos x\\)?", answer: "0" },
        { prompt: "\\((\\sin x+\\cos x)^2+(\\sin x-\\cos x)^2\\)?", answer: "2" },
        { prompt: "Constant in \\((\\tan x+2\\cot x)^2-\\tan^2x-4\\cot^2x\\)?", answer: "4" },
      ],
      pyqExampleId: "8c76daed-12dd-45ca-8ffc-fb2cd3b2f0d6",
      traps: [
        {
          title: "Both signs are possible",
          body: "A square root gives \\(\\pm\\). KEAM prints one of the two values, so look for either sign.",
        },
        {
          title: "Change sec squared to tan squared",
          body: "\\(4\\sec^2x=4+4\\tan^2x\\). The extra 4 joins the constant, and forgetting it changes \\(-8\\) into \\(-12\\), a printed option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-conjugate",
      name: "The sec, tan and cosec, cot pairs",
      intuition:
        "\\(\\sec\\theta+\\tan\\theta\\) and \\(\\sec\\theta-\\tan\\theta\\) multiply to 1. So if one is known, the other is its reciprocal, and adding or subtracting them gives each ratio alone.",
      definition:
        "- \\((\\sec\\theta+\\tan\\theta)(\\sec\\theta-\\tan\\theta)=1\\).\n" +
        "- \\((\\operatorname{cosec}\\theta+\\cot\\theta)(\\operatorname{cosec}\\theta-\\cot\\theta)=1\\).\n" +
        "- If \\(\\sec\\theta+\\tan\\theta=p\\), then \\(\\sec\\theta=\\dfrac12\\left(p+\\dfrac1p\\right)\\) and \\(\\tan\\theta=\\dfrac12\\left(p-\\dfrac1p\\right)\\).",
      formula: {
        label: "Reciprocal pair",
        latex: "\\sec\\theta-\\tan\\theta=\\dfrac{1}{\\sec\\theta+\\tan\\theta}",
      },
      authoredExample: {
        prompt: "\\(\\sec\\theta+\\tan\\theta=3\\). Find \\(\\tan\\theta\\).",
        steps: [
          "\\(\\sec\\theta-\\tan\\theta=\\dfrac13\\).",
          "Subtract: \\(2\\tan\\theta=3-\\dfrac13=\\dfrac83\\).",
        ],
        answer: "\\(\\dfrac43\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\operatorname{cosec}\\theta-\\cot\\theta=\\dfrac14\\). Find \\(\\operatorname{cosec}\\theta\\).",
        steps: [
          "\\(\\operatorname{cosec}\\theta+\\cot\\theta=4\\).",
          "Add: \\(2\\operatorname{cosec}\\theta=\\dfrac{17}{4}\\).",
        ],
        answer: "\\(\\dfrac{17}{8}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sec\\theta-\\tan\\theta=\\sqrt2-1\\). \\(\\sec\\theta+\\tan\\theta\\)?", answer: "\\(\\sqrt2+1\\)" },
        { prompt: "\\(\\sec\\theta+\\tan\\theta=2\\). \\(\\sec\\theta\\)?", answer: "\\(\\dfrac54\\)" },
        { prompt: "\\(\\sec\\theta+\\tan\\theta=5\\). \\(\\sin\\theta\\)?", answer: "\\(\\dfrac{12}{13}\\)" },
        { prompt: "\\((\\tan\\theta-\\sec\\theta)(\\tan\\theta+\\sec\\theta)\\)?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "0cf1ac8b-4197-459a-a137-115a5fffe443",
      traps: [
        {
          title: "Rationalise before choosing",
          body: "\\(\\dfrac{1}{2+\\sqrt3}\\) is \\(2-\\sqrt3\\). KEAM also printed \\(\\dfrac{1}{2-\\sqrt3}\\), which is the original number again.",
        },
        {
          title: "Finish with the ratio asked",
          body: "From a cosec and cot pair you get \\(\\cot t\\) first. If the question wants \\(\\tan t\\), turn it over. Both values were printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-reduce",
      name: "Write everything in sin and cos",
      intuition:
        "Mixed ratios hide their common factors. In \\(\\sin\\) and \\(\\cos\\) the fractions share a denominator, and \\(1-\\sin^2\\) or a difference of two squares usually appears.",
      definition:
        "- \\(\\sec A-\\cos A=\\dfrac{\\sin^2A}{\\cos A}\\) and \\(\\operatorname{cosec}A-\\sin A=\\dfrac{\\cos^2A}{\\sin A}\\).\n" +
        "- Group as (sum)(difference): \\((1+\\sin A+\\cos A)(1+\\sin A-\\cos A)=(1+\\sin A)^2-\\cos^2A\\).\n" +
        "- \\(\\dfrac{\\sec^2\\theta-1}{\\sec^2\\theta}=\\sin^2\\theta\\) and \\(\\dfrac{\\operatorname{cosec}^2\\theta-1}{\\operatorname{cosec}^2\\theta}=\\cos^2\\theta\\).\n" +
        "- \\(\\sec^2x+\\operatorname{cosec}^2x=\\sec^2x\\operatorname{cosec}^2x\\).",
      formula: {
        label: "Two differences that collapse",
        latex: "\\sec A-\\cos A=\\dfrac{\\sin^2A}{\\cos A},\\qquad\\operatorname{cosec}A-\\sin A=\\dfrac{\\cos^2A}{\\sin A}",
      },
      authoredExample: {
        prompt: "Simplify \\((1+\\cot A-\\operatorname{cosec}A)(1+\\tan A+\\sec A)\\).",
        steps: [
          "\\(\\dfrac{\\sin A+\\cos A-1}{\\sin A}\\cdot\\dfrac{\\cos A+\\sin A+1}{\\cos A}\\).",
          "The numerator is \\((\\sin A+\\cos A)^2-1=2\\sin A\\cos A\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Simplify \\((\\operatorname{cosec}A-\\sin A)(\\tan A+\\cot A)\\).",
        steps: [
          "\\(\\dfrac{\\cos^2A}{\\sin A}\\cdot\\dfrac{1}{\\sin A\\cos A}\\).",
        ],
        answer: "\\(\\dfrac{\\cos A}{\\sin^2A}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan x+\\cot x\\) as one product?", answer: "\\(\\sec x\\operatorname{cosec}x\\)" },
        { prompt: "\\((1-\\sin x)(1+\\sin x)\\sec^2x\\)?", answer: "1" },
        { prompt: "\\(\\sqrt{\\dfrac{1-\\sin x}{1+\\sin x}}\\), \\(x\\) acute?", answer: "\\(\\sec x-\\tan x\\)" },
        { prompt: "\\((1+\\cot^2x)\\sin^2x\\)?", answer: "1" },
      ],
      pyqExampleId: "bb92132d-0845-46bf-8710-12f3a27f63e4",
      traps: [
        {
          title: "Test with an angle",
          body: "Put \\(A=45^\\circ\\) or \\(60^\\circ\\) into the question and the options. With five options, one value often removes four of them.",
        },
        {
          title: "Watch a reversed bracket",
          body: "\\(\\sin A(\\tan^2A-1)\\) equals \\(-\\sin A(1-\\tan^2A)\\). KEAM printed the bracket the second way, with and without the minus sign.",
        },
      ],
    },
  ],
};
