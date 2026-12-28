import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_BT_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Sums of Coefficients",
  title: "Sums of Coefficients",
  oneLineDefinition:
    "Adding binomial coefficients, and adding the coefficients of any expansion by substitution.",
  whyItMatters:
    "10 questions, 7 from 2025. Compare the given sum with the full sum and see what is missing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kembt-ncr",
      name: "Sums of nCr",
      intuition:
        "Putting \\(x=1\\) in \\((1+x)^n\\) adds all the coefficients. This also counts all subsets of a set with \\(n\\) elements.",
      definition:
        "- \\(^nC_0+{}^nC_1+\\dots+{}^nC_n=2^n\\).\n" +
        "- Even places and odd places have the same sum, \\(2^{n-1}\\).\n" +
        "- For odd \\(n\\), the first half of the coefficients adds to \\(2^{n-1}\\).\n" +
        "- \\(^nC_0={}^nC_n=1\\). See whether these two are in the given sum.",
      formula: {
        label: "Full sum",
        latex: "\\sum_{r=0}^{n }{}^nC_r=2^n",
      },
      authoredExample: {
        prompt: "\\(^nC_1+{}^nC_2+\\dots+{}^nC_n=255\\). Find \\(n\\).",
        steps: [
          "\\(2^n-1=255\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Find \\(^{13}C_0+{}^{13}C_1+\\dots+{}^{13}C_6\\).",
        steps: [
          "Half of the 14 coefficients: \\(\\dfrac{2^{13}}{2}\\).",
        ],
        answer: "\\(2^{12}=4096\\)",
      },
      practiceSet: [
        { prompt: "Subsets of a set with 7 elements?", answer: "128" },
        { prompt: "\\(^8C_0+{}^8C_2+\\dots+{}^8C_8\\)?", answer: "128" },
        { prompt: "\\(^5C_1+{}^5C_2+{}^5C_3+{}^5C_4\\)?", answer: "30" },
        { prompt: "\\(^9C_0-{}^9C_1+\\dots-{}^9C_9\\)?", answer: "0" },
      ],
      pyqExampleId: "8352a9f7-f2c8-446e-bdd9-559944d7af24",
      traps: [
        {
          title: "What is missing?",
          body: "\\(^{21}C_1+\\dots+{}^{21}C_{10}\\) is half of the full sum without \\(^{21}C_0\\). So the answer is \\(2^{20}-1\\), and \\(2^{20}\\) is also printed.",
        },
        {
          title: "The extra 1s",
          body: "In \\(2+{}^{15}C_1+\\dots+{}^{15}C_{14}\\) the 2 is \\(^{15}C_0+{}^{15}C_{15}\\). The sum is exactly \\(2^{15}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kembt-substitute",
      name: "Sum of the coefficients of an expansion",
      intuition:
        "A polynomial at \\(x=1\\) is the sum of its coefficients. At \\(x=-1\\) the odd ones change sign, so the two values separate even and odd.",
      definition:
        "- \\(x=1\\): \\(a_0+a_1+a_2+\\dots\\).\n" +
        "- \\(x=-1\\): \\(a_0-a_1+a_2-\\dots\\).\n" +
        "- Even ones: \\(\\dfrac{p(1)+p(-1)}{2}\\). Odd ones: \\(\\dfrac{p(1)-p(-1)}{2}\\).\n" +
        "- \\(x=0\\) gives \\(a_0\\). Subtract the terms that the question leaves out.",
      formula: {
        label: "Even coefficients",
        latex: "a_0+a_2+a_4+\\dots=\\dfrac{p(1)+p(-1)}{2}",
      },
      authoredExample: {
        prompt: "\\((1+x+x^2)^4=a_0+a_1x+\\dots+a_8x^8\\). Find \\(a_2+a_4+a_6+a_8\\).",
        steps: [
          "\\(p(1)=81\\), \\(p(-1)=1\\): the even ones add to 41.",
          "Subtract \\(a_0=1\\).",
        ],
        answer: "40",
      },
      selfCheckExample: {
        prompt: "\\((3-x)^5=a_0+a_1x+\\dots+a_5x^5\\). Find \\(a_1+a_2+\\dots+a_5\\).",
        steps: [
          "\\(p(1)-a_0=32-243\\).",
        ],
        answer: "\\(-211\\)",
      },
      practiceSet: [
        { prompt: "Sum of the coefficients of \\((4x-3)^{11}\\)?", answer: "1" },
        { prompt: "Sum of the coefficients of \\((1+5x)^3\\)?", answer: "216" },
        { prompt: "\\(a_0\\) for \\((2+7x)^4\\)?", answer: "16" },
        { prompt: "Sum of the odd coefficients of \\((1+x)^6\\)?", answer: "32" },
      ],
      pyqExampleId: "29307fd0-c4ea-49c1-8776-757e1b5719a5",
      traps: [
        {
          title: "Read the limits of the sum",
          body: "\\(a_2+\\dots+a_{12}\\) does not contain \\(a_0=1\\). The value is 31, and 32 is among the options.",
        },
        {
          title: "The last coefficient",
          body: "In \\((2-x)^9\\), \\(a_9=-1\\). Leaving it out of the sum means that you subtract \\(-1\\), which adds 1.",
        },
      ],
    },
  ],
};
