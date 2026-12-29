import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_BT_UNKNOWN_NOTE: SubtopicNote = {
  subtopicName: "Unknown Numbers and Products",
  title: "Unknown Numbers and Products",
  oneLineDefinition:
    "Finding a constant or an index from a coefficient, and coefficients in a product of brackets.",
  whyItMatters:
    "9 questions, 6 from 2026. Most of the MODERATE questions of the chapter are here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kembt-find",
      name: "Finding a constant or the index",
      intuition:
        "The coefficient is a formula in the unknown. Setting it equal to the given number, or two of them equal to each other, gives a simple equation.",
      definition:
        "- Write the coefficient with the unknown and solve.\n" +
        "- Two equal terms: divide them. Most factors cancel.\n" +
        "- \\(\\dfrac{^nC_r}{^nC_{r-1}}=\\dfrac{n-r+1}{r}\\).\n" +
        "- \\(^nC_p={}^nC_q\\) with \\(p\\ne q\\) gives \\(n=p+q\\).\n" +
        "- For an unknown \\(n\\), test small whole numbers.",
      formula: {
        label: "Ratio of neighbours",
        latex: "\\dfrac{^nC_r}{^nC_{r-1}}=\\dfrac{n-r+1}{r}",
      },
      authoredExample: {
        prompt: "The coefficient of \\(x^2\\) in \\((1+kx)^6\\) is 60 and \\(k>0\\). Find \\(k\\).",
        steps: [
          "\\(15k^2=60\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "In \\((1+x)^n\\) the coefficients of \\(x^4\\) and \\(x^7\\) are equal. Find \\(n\\).",
        steps: [
          "\\(n=4+7\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "\\(^nC_2=36\\). \\(n\\)?", answer: "9" },
        { prompt: "The 3rd term of \\((1+x)^n\\) contains which \\(^nC_r\\)?", answer: "\\(^nC_2\\)" },
        { prompt: "Coefficient of \\(x\\) in \\((1+ax)^8\\) is 40. \\(a\\)?", answer: "5" },
        { prompt: "\\(\\dfrac{^{20}C_{9}}{^{20}C_{8}}\\)?", answer: "\\(\\dfrac43\\)" },
      ],
      pyqExampleId: "94895298-9fa4-4d61-9a29-2e3265391423",
      traps: [
        {
          title: "Term number and r",
          body: "The 17th term has \\(r=16\\), and the 18th has \\(r=17\\). Using 17 and 18 shifts the whole calculation.",
        },
        {
          title: "Odd roots keep the sign",
          body: "\\(a^3=-\\dfrac18\\) gives \\(a=-\\dfrac12\\). \\(\\dfrac12\\) is an option too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kembt-product",
      name: "Products and sums of expansions",
      intuition:
        "A power of \\(x\\) in a product can be formed in several ways. List the pairs of powers that add up to it, and forget everything else.",
      definition:
        "- \\((1+ax)(\\dots)\\): coefficient of \\(x^k\\) is \\(c_k+a\\,c_{k-1}\\).\n" +
        "- \\((1-x)(1+x+x^2)=1-x^3\\): join factors before you expand.\n" +
        "- \\((1-x^3)^m\\) has only powers that are multiples of 3.\n" +
        "- \\((a+b)^m+(a-b)^m\\): twice the terms with even powers of \\(b\\).",
      formula: {
        label: "Sum of conjugates",
        latex: "(a+b)^4+(a-b)^4=2\\left(a^4+6a^2b^2+b^4\\right)",
      },
      authoredExample: {
        prompt: "Find the coefficient of \\(x^3\\) in \\((1+2x)(1-x)^5\\).",
        steps: [
          "\\((1-x)^5\\) has \\(-10x^3\\) and \\(10x^2\\).",
          "\\(-10+2\\cdot10\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Find \\((\\sqrt3+1)^4+(\\sqrt3-1)^4\\).",
        steps: [
          "\\(2(9+6\\cdot3+1)\\).",
        ],
        answer: "56",
      },
      practiceSet: [
        { prompt: "Coefficient of \\(x^2\\) in \\((1+x)(1+x)^4\\)?", answer: "10" },
        { prompt: "Coefficient of \\(x\\) in \\((2+x)(1+3x)^2\\)?", answer: "13" },
        { prompt: "Coefficient of \\(x^6\\) in \\((1-x^3)^5\\)?", answer: "10" },
        { prompt: "Coefficient of \\(x^7\\) in \\((1-x^3)^5\\)?", answer: "0" },
      ],
      pyqExampleId: "3eeb5147-c5f7-4a14-ac95-e05c4f451292",
      traps: [
        {
          title: "Join first",
          body: "\\((1-x)^{13}(1+x+x^2)^{12}\\) becomes \\((1-x)(1-x^3)^{12}\\). Expanding the original by hand is not possible in the time.",
        },
        {
          title: "Check both ways",
          body: "For \\(x^{10}\\) in \\((1-x^2)(1-x^3)^9\\) you need \\(x^{10}\\) or \\(x^8\\) from the second factor. Neither is a multiple of 3, so the answer is 0.",
        },
      ],
    },
  ],
};
