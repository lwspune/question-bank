import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_BT_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Sums of Coefficients and Divisibility",
  title: "Sums of Coefficients and Divisibility",
  oneLineDefinition:
    "Adding coefficients by substituting values and using identities of binomial coefficients.",
  whyItMatters:
    "3 questions, 1 of them EASY. Putting a variable equal to 1 does most of the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmbt-odddeg",
      name: "Coefficients of odd degree terms",
      intuition:
        "Conjugate brackets remove the roots. What is left is a polynomial whose terms you can sort by degree.",
      definition:
        "- Keep only even powers of the root.\n" +
        "- Replace the square of the root by the expression under it.\n" +
        "- **All coefficients**: put \\(x=1\\).\n" +
        "- **Odd degree**: \\(\\dfrac{P(1)-P(-1)}{2}\\).\n" +
        "- **Even degree**: \\(\\dfrac{P(1)+P(-1)}{2}\\).",
      formula: {
        label: "Odd degree coefficients",
        latex: "S_{\\text{odd}}=\\dfrac{P(1)-P(-1)}{2}",
      },
      authoredExample: {
        prompt: "Find the sum of the odd degree coefficients of \\((x+\\sqrt{x+1})^4+(x-\\sqrt{x+1})^4\\).",
        steps: [
          "It is \\(2\\left[x^4+6x^2(x+1)+(x+1)^2\\right]\\).",
          "Odd terms: \\(12x^3+4x\\).",
        ],
        answer: "\\(16\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum of all coefficients of \\((1+\\sqrt{x})^6+(1-\\sqrt{x})^6\\).",
        steps: [
          "It is \\(2(1+15x+15x^2+x^3)\\).",
        ],
        answer: "\\(64\\)",
      },
      practiceSet: [
        { prompt: "Sum of coefficients of \\((2x-1)^5\\)?", answer: "\\(1\\)" },
        { prompt: "Sum of coefficients of \\((x+3)^3\\)?", answer: "\\(64\\)" },
        { prompt: "Odd degree sum of \\((1+x)^4\\)?", answer: "\\(8\\)" },
        { prompt: "Constant term of \\(P(x)\\) is which value?", answer: "\\(P(0)\\)" },
      ],
      pyqExampleId: "25af3ef6-aa75-482f-a726-3c157f8aa605",
      traps: [
        {
          title: "Substituting too early",
          body: "Expand after removing the roots. The degree of a term is read from the final polynomial.",
        },
        {
          title: "The factor of two",
          body: "The two brackets give every surviving term twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmbt-coefsum",
      name: "Identities for sums of coefficients",
      intuition:
        "Putting both variables equal to \\(1\\) adds all the coefficients at once.",
      definition:
        "- \\(\\sum_{r=0}^n\\binom nr=2^n\\)\n" +
        "- \\(\\sum_{r=0}^n\\binom nr^2=\\binom{2n}n\\)\n" +
        "- Greatest coefficient: the middle one, \\(\\binom n{n/2}\\) for even \\(n\\).\n" +
        "- For a double sum with \\(i\\ne j\\): take **all pairs**, then remove \\(i=j\\).",
      formula: {
        label: "All pairs",
        latex: "\\sum_{i}\\sum_{j}\\binom ni\\binom nj=2^{2n}",
      },
      authoredExample: {
        prompt: "The coefficients of \\((x+y)^n\\) add to \\(256\\). Find the greatest one.",
        steps: [
          "\\(2^n=256\\), so \\(n=8\\).",
          "Middle: \\(\\binom84\\).",
        ],
        answer: "\\(70\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sum\\binom3i\\binom3j\\) over all \\(i\\ne j\\).",
        steps: [
          "All pairs: \\(64\\). Equal pairs: \\(\\binom63=20\\).",
        ],
        answer: "\\(44\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sum_{r=0}^{5}\\binom5r\\)?", answer: "\\(32\\)" },
        { prompt: "\\(\\sum_{r=0}^{4}\\binom4r^2\\)?", answer: "\\(70\\)" },
        { prompt: "Greatest coefficient of \\((1+x)^7\\)?", answer: "\\(35\\)" },
        { prompt: "All pairs sum for \\(n=2\\)?", answer: "\\(16\\)" },
      ],
      pyqExampleId: "262fb691-3e25-42d8-b059-5ecdd68a8c22",
      traps: [
        {
          title: "Power and coefficient",
          body: "First find \\(n\\) from the total. Then look up the middle coefficient.",
        },
        {
          title: "Neighbour of the middle",
          body: "For even \\(n\\) there is one greatest coefficient, at \\(r=\\dfrac n2\\). Options often give its neighbour.",
        },
        {
          title: "Equal pairs",
          body: "The pairs with \\(i=j\\) give a sum of squares, not \\(2^n\\).",
        },
      ],
    },
  ],
};
