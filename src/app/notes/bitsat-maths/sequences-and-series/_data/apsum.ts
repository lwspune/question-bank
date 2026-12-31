import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_SQ_APSUM_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Special Sums",
  title: "Arithmetic Progressions and Special Sums",
  oneLineDefinition:
    "Sums of powers, the exponential series and harmonic progressions read through reciprocals.",
  whyItMatters:
    "5 questions, 1 of them EASY. Each one reduces to a standard series or a plain AP.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmsq-series",
      name: "Sums of powers and the exponential series",
      intuition:
        "Break the general term into powers of \\(k\\), then use one known sum for each power.",
      definition:
        "- \\(\\sum k=\\dfrac{n(n+1)}{2}\\)\n" +
        "- \\(\\sum k^2=\\dfrac{n(n+1)(2n+1)}{6}\\)\n" +
        "- \\(\\sum k^3=\\dfrac{n^2(n+1)^2}{4}\\)\n" +
        "- \\(e^{kx}=\\sum \\dfrac{(kx)^n}{n!}\\), so the coefficient of \\(x^n\\) is \\(\\dfrac{k^n}{n!}\\).\n" +
        "- Simplify a quotient of exponentials by subtracting the powers.",
      formula: {
        label: "Exponential series",
        latex: "e^{x}=\\sum_{n=0}^{\\infty}\\dfrac{x^n}{n!}",
      },
      authoredExample: {
        prompt: "Find the coefficient of \\(x^3\\) in \\(\\dfrac{e^{5x}+e^{x}}{e^{2x}}\\).",
        steps: [
          "The expression is \\(e^{3x}+e^{-x}\\).",
          "Coefficient \\(=\\dfrac{27-1}{6}\\).",
        ],
        answer: "\\(\\dfrac{13}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the coefficient of \\(n\\) in \\(\\sum_{k=1}^n k(k+2)\\).",
        steps: [
          "Sum \\(=\\sum k^2+2\\sum k\\).",
          "The \\(n\\) terms are \\(\\dfrac n6\\) and \\(n\\).",
        ],
        answer: "\\(\\dfrac76\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sum_{1}^{20}k\\)?", answer: "\\(210\\)" },
        { prompt: "\\(\\sum_{1}^{10}k^2\\)?", answer: "\\(385\\)" },
        { prompt: "\\(\\sum_{1}^{5}k^3\\)?", answer: "\\(225\\)" },
        { prompt: "Coefficient of \\(x^4\\) in \\(e^{2x}\\)?", answer: "\\(\\dfrac23\\)" },
      ],
      pyqExampleId: "ad39c8b3-5af2-476d-ae2c-d5db410dee76",
      traps: [
        {
          title: "Negative base",
          body: "In \\(e^{-2x}\\) the coefficient carries \\((-2)^n\\). Keep the sign inside the bracket.",
        },
        {
          title: "Every part of the term",
          body: "Expand the general term fully. A lower power of \\(k\\) gives the lower powers of \\(n\\).",
        },
        {
          title: "Shifted power",
          body: "The coefficient of \\(x^n\\) in \\(e^{kx}\\) uses \\(k^n\\), not \\(k^{n-1}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmsq-hp",
      name: "Harmonic progressions",
      intuition:
        "A harmonic progression is an AP seen upside down. Work with the reciprocals, then flip the answer back.",
      definition:
        "- \\(a_1,a_2,\\dots\\) are in HP when \\(\\dfrac1{a_1},\\dfrac1{a_2},\\dots\\) are in AP.\n" +
        "- \\(\\dfrac{1}{a_n}=\\dfrac{1}{a_1}+(n-1)D\\).\n" +
        "- **Product of neighbours**: \\(a_ka_{k+1}=\\dfrac{a_k-a_{k+1}}{D}\\), so sums of such products telescope.\n" +
        "- A negative \\(D\\) makes later reciprocals, and so later terms, negative.\n" +
        "- **Harmonic mean** of \\(a,b\\): \\(\\dfrac{2ab}{a+b}\\).",
      visualizationSlug: "am-gm-hm-means",
      formula: {
        label: "General term of an HP",
        latex: "a_n=\\dfrac{1}{\\dfrac{1}{a_1}+(n-1)D}",
      },
      authoredExample: {
        prompt: "An HP begins \\(3,\\ 5\\). Which is its first negative term?",
        steps: [
          "Reciprocals: \\(\\dfrac13,\\dfrac15\\), so \\(D=-\\dfrac2{15}\\).",
          "\\(\\dfrac13-\\dfrac{2(n-1)}{15}<0\\) gives \\(n>3.5\\).",
        ],
        answer: "The \\(4\\)th term",
      },
      selfCheckExample: {
        prompt: "In an HP, \\(a_2=\\dfrac15\\) and \\(a_6=\\dfrac1{17}\\). Find \\(a_1\\).",
        steps: [
          "Reciprocals \\(5\\) and \\(17\\), so \\(D=3\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "HM of \\(3\\) and \\(6\\)?", answer: "\\(4\\)" },
        { prompt: "Next term of \\(1,\\dfrac13,\\dfrac15\\)?", answer: "\\(\\dfrac17\\)" },
        { prompt: "Next term of \\(6,3,2\\)?", answer: "\\(\\dfrac32\\)" },
        { prompt: "Condition for \\(a,b,c\\) in HP?", answer: "\\(\\dfrac2b=\\dfrac1a+\\dfrac1c\\)" },
      ],
      pyqExampleId: "a7086440-4813-46f3-b058-ee7fbab17a00",
      traps: [
        {
          title: "Differences of the terms",
          body: "The common difference belongs to the reciprocals, never to the terms themselves.",
        },
        {
          title: "Rounding the index",
          body: "If \\(n-1\\) must exceed a fraction, take the next whole number, then add \\(1\\) for \\(n\\). Check the term just before.",
        },
        {
          title: "Mixing AP and HP",
          body: "When one question has both, find each difference separately.",
        },
      ],
    },
  ],
};
