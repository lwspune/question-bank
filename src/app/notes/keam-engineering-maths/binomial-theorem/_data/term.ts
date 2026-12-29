import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_BT_TERM_NOTE: SubtopicNote = {
  subtopicName: "General Term and Constant Term",
  title: "General Term and Constant Term",
  oneLineDefinition:
    "Finding the term with a given power of x, or the term without x.",
  whyItMatters:
    "13 questions, 6 from 2025. Collect the power of x before you calculate any number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kembt-power",
      name: "Coefficient of a given power",
      intuition:
        "The terms of an expansion differ only in \\(r\\). The wanted power of \\(x\\) fixes \\(r\\), and \\(r\\) fixes the coefficient.",
      definition:
        "- \\(T_{r+1}={}^nC_r\\,a^{n-r}b^r\\) for \\((a+b)^n\\).\n" +
        "- \\(\\sqrt x=x^{1/2}\\) and \\(\\dfrac1x=x^{-1}\\). Add the powers.\n" +
        "- \\(r\\) must be a whole number from 0 to \\(n\\). If not, the coefficient is 0.\n" +
        "- A sign or number in \\(b\\) is also raised to the power \\(r\\).",
      visualizationSlug: "bt-pascal-triangle",
      formula: {
        label: "General term",
        latex: "T_{r+1}={}^nC_r\\,a^{n-r}\\,b^{r}",
      },
      authoredExample: {
        prompt: "Find the coefficient of \\(x^5\\) in \\(\\left(x^2+\\dfrac2x\\right)^7\\).",
        steps: [
          "Power: \\(2(7-r)-r=14-3r=5\\), so \\(r=3\\).",
          "\\(^7C_3\\cdot2^3=35\\cdot8\\).",
        ],
        answer: "280",
      },
      selfCheckExample: {
        prompt: "Find the coefficient of \\(x^4y^4\\) in \\((x+3y^2)^6\\).",
        steps: [
          "\\(r=2\\): \\(^6C_2\\cdot3^2\\).",
        ],
        answer: "135",
      },
      practiceSet: [
        { prompt: "Coefficient of \\(x^2\\) in \\((1+3x)^5\\)?", answer: "90" },
        { prompt: "Coefficient of \\(x^3\\) in \\((1-x)^7\\)?", answer: "\\(-35\\)" },
        { prompt: "Coefficient of \\(x^5\\) in \\((1+x^2)^9\\)?", answer: "0" },
        { prompt: "Middle term of \\((1+x)^4\\)?", answer: "\\(6x^2\\)" },
      ],
      pyqExampleId: "e3403535-9b01-413c-96be-2f590147fd8f",
      traps: [
        {
          title: "No such power",
          body: "\\(\\left(4-\\dfrac{x^2}{4}\\right)^{12}\\) has only even powers, so \\(x^9\\) has coefficient 0. The long expressions in the options are there to mislead.",
        },
        {
          title: "Negative power below",
          body: "\\(\\dfrac{1}{(1+2x)^{-10}}\\) is just \\((1+2x)^{10}\\). No infinite series is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kembt-constant",
      name: "Term independent of x",
      intuition:
        "The constant term is the coefficient of \\(x^0\\). So set the total power equal to 0.",
      definition:
        "- For \\(\\left(ax^p+\\dfrac{b}{x^q}\\right)^n\\): \\(r=\\dfrac{np}{p+q}\\).\n" +
        "- The constant term is \\(^nC_r\\,a^{n-r}b^r\\).\n" +
        "- An even \\(r\\) makes a negative \\(b\\) positive. An odd \\(r\\) keeps the minus.",
      formula: {
        label: "Position of the constant term",
        latex: "r=\\dfrac{np}{p+q}",
      },
      authoredExample: {
        prompt: "Find the constant term in \\(\\left(x^2-\\dfrac{1}{2x}\\right)^9\\).",
        steps: [
          "\\(18-3r=0\\), so \\(r=6\\).",
          "\\(^9C_6\\cdot\\dfrac{1}{2^6}=\\dfrac{84}{64}\\).",
        ],
        answer: "\\(\\dfrac{21}{16}\\)",
      },
      selfCheckExample: {
        prompt: "Find the constant term in \\(\\left(3x+\\dfrac1x\\right)^4\\).",
        steps: [
          "\\(r=2\\): \\(6\\cdot3^2\\).",
        ],
        answer: "54",
      },
      practiceSet: [
        { prompt: "Constant term in \\(\\left(x+\\dfrac1x\\right)^8\\)?", answer: "70" },
        { prompt: "Constant term in \\(\\left(x-\\dfrac1x\\right)^6\\)?", answer: "\\(-20\\)" },
        { prompt: "Constant term in \\(\\left(x+\\dfrac1x\\right)^7\\)?", answer: "0" },
        { prompt: "Constant term in \\((5+x)^3\\)?", answer: "125" },
      ],
      pyqExampleId: "d97bea0a-df8c-49fd-9e99-0b8031046ad8",
      traps: [
        {
          title: "Sign from r",
          body: "In \\(\\left(2x^2-\\dfrac{1}{x^2}\\right)^6\\), \\(r=3\\) is odd, so the constant is \\(-160\\). KEAM printed 160 as well.",
        },
        {
          title: "Both numbers have powers",
          body: "In \\(\\left(\\dfrac{\\sqrt x}{2}+\\dfrac{1}{3x^2}\\right)^{10}\\) the 2 has power 8 and the 3 has power 2. The powers always add to 10.",
        },
      ],
    },
  ],
};
