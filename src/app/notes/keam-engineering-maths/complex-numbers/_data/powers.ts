import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CN_POWERS_NOTE: SubtopicNote = {
  subtopicName: "Powers of i and of Complex Numbers",
  title: "Powers of i and of Complex Numbers",
  oneLineDefinition:
    "Using the cycle of four for i, and squaring once to tame a high power.",
  whyItMatters:
    "15 questions, 12 of them EASY. The remainder on division by 4 decides most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcn-cycle",
      name: "The cycle of four",
      intuition:
        "The powers of \\(i\\) repeat as \\(i,-1,-i,1\\). So only the remainder of the exponent on division by 4 matters, and any four powers in a row add to 0.",
      definition:
        "- \\(i^{4n}=1\\), \\(i^{4n+1}=i\\), \\(i^{4n+2}=-1\\), \\(i^{4n+3}=-i\\).\n" +
        "- For a sum: count the terms, drop full groups of four, add what is left.\n" +
        "- For a product: add the exponents, then take the remainder.\n" +
        "- Number of terms from \\(i^m\\) to \\(i^n\\) is \\(n-m+1\\).",
      formula: {
        label: "Four in a row",
        latex: "i^k+i^{k+1}+i^{k+2}+i^{k+3}=0",
      },
      authoredExample: {
        prompt: "Find \\(i^5+i^6+i^7+\\dots+i^{50}\\).",
        steps: [
          "Number of terms: \\(46=4\\cdot11+2\\).",
          "The last two are left: \\(i^{49}+i^{50}=i-1\\).",
        ],
        answer: "\\(-1+i\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(i^1\\cdot i^2\\cdot i^3\\cdots i^{20}\\).",
        steps: [
          "Sum of the exponents: \\(\\dfrac{20\\cdot21}{2}=210\\).",
          "\\(210=4\\cdot52+2\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "\\(i^{99}\\)?", answer: "\\(-i\\)" },
        { prompt: "\\(i^{-1}\\)?", answer: "\\(-i\\)" },
        { prompt: "\\(\\sum_{n=1}^{102}i^n\\)?", answer: "\\(i-1\\)" },
        { prompt: "\\(i^2+i^4+\\dots\\) to 10 terms?", answer: "0" },
      ],
      pyqExampleId: "ae91e9c9-6183-493a-88d0-123403652a38",
      traps: [
        {
          title: "Count both ends",
          body: "From \\(i^3\\) to \\(i^{93}\\) there are 91 terms, not 90. One missing term changes the remainder and the answer.",
        },
        {
          title: "Step of two",
          body: "In \\(i^2+i^4+i^6+\\dots\\) the terms are \\(-1,1,-1,\\dots\\), so they cancel in pairs, not in fours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-square",
      name: "Square first, then raise",
      intuition:
        "\\(1+i\\) looks awkward, but its square is just \\(2i\\). A power of \\(1+i\\) is then a power of 2 multiplied by a power of \\(i\\).",
      definition:
        "- \\((1+i)^2=2i\\) and \\((1-i)^2=-2i\\).\n" +
        "- \\((1+i)^4=(1-i)^4=-4\\).\n" +
        "- Simplify a fraction to \\(a+ib\\) before you raise it.\n" +
        "- \\((\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta\\) (De Moivre).",
      formula: {
        label: "Squares to know",
        latex: "(1+i)^2=2i,\\qquad(1-i)^2=-2i",
      },
      authoredExample: {
        prompt: "Find \\(\\left(\\dfrac{4}{1+i}\\right)^6\\).",
        steps: [
          "\\(\\dfrac{4}{1+i}=\\dfrac{4(1-i)}{2}=2(1-i)\\).",
          "\\((1-i)^6=(-2i)^3=8i\\), and \\(2^6=64\\).",
        ],
        answer: "\\(512i\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{(1-i)^{12}}{(1+i)^8}\\).",
        steps: [
          "\\((1-i)^{12}=(-4)^3=-64\\) and \\((1+i)^8=16\\).",
        ],
        answer: "\\(-4\\)",
      },
      practiceSet: [
        { prompt: "\\((1+i)^6\\)?", answer: "\\(-8i\\)" },
        { prompt: "\\((1-i)^8\\)?", answer: "16" },
        { prompt: "\\(\\left(\\dfrac{1+i}{\\sqrt2}\\right)^8\\)?", answer: "1" },
        { prompt: "\\(\\left(\\dfrac{1+i\\sqrt3}{2}\\right)^3\\)?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "6f305ea5-4044-4310-9fb6-f987374e6d17",
      traps: [
        {
          title: "Halve the exponent once",
          body: "\\((-1+i)^1=(-2i)^0\\), so the size is \\(2^0\\). KEAM printed \\(2^1\\) as the first option.",
        },
        {
          title: "The power acts on i too",
          body: "\\((2i)^5=32\\,i^5=32i\\). The real number 32 is also printed, for those who raise only the 2.",
        },
      ],
    },
  ],
};
