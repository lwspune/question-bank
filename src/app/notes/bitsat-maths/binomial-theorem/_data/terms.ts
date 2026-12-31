import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_BT_TERMS_NOTE: SubtopicNote = {
  subtopicName: "General Term and Coefficients",
  title: "General Term and Coefficients",
  oneLineDefinition:
    "Picking one term out of an expansion and counting the terms that survive.",
  whyItMatters:
    "5 questions, 1 of them EASY. The power of x in the general term is the key equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmbt-general",
      name: "The general term",
      intuition:
        "Every term of \\((a+b)^n\\) picks \\(b\\) from some \\(r\\) brackets and \\(a\\) from the rest.",
      definition:
        "- \\(T_{r+1}=\\binom nr a^{n-r}b^{r}\\)\n" +
        "- Collect all powers of \\(x\\) into one exponent.\n" +
        "- Set it equal to the power asked. **Independent of \\(x\\)** means \\(0\\).\n" +
        "- \\(\\binom nr=\\binom n{n-r}\\)\n" +
        "- Keep the number and the sign with each part.",
      visualizationSlug: "bt-pascal-triangle",
      formula: {
        label: "General term",
        latex: "T_{r+1}=\\binom nr a^{n-r}b^{r}",
      },
      authoredExample: {
        prompt: "Find the term independent of \\(x\\) in \\(\\left(2x+\\dfrac1x\\right)^6\\).",
        steps: [
          "Power of \\(x\\): \\(6-2r=0\\), so \\(r=3\\).",
          "\\(\\binom63 2^3=20\\times8\\).",
        ],
        answer: "\\(160\\)",
      },
      selfCheckExample: {
        prompt: "Find the coefficient of \\(x^3\\) in \\(\\left(x^2+\\dfrac1x\\right)^6\\).",
        steps: [
          "Power: \\(12-3r=3\\), so \\(r=3\\).",
        ],
        answer: "\\(20\\)",
      },
      practiceSet: [
        { prompt: "\\(\\binom{10}{2}\\)?", answer: "\\(45\\)" },
        { prompt: "Which term is \\(T_{r+1}\\) for \\(r=4\\)?", answer: "Fifth" },
        { prompt: "Power of \\(x\\) in \\(T_{r+1}\\) of \\((x+x^{-1})^n\\)?", answer: "\\(n-2r\\)" },
        { prompt: "Number of terms in \\((a+b)^{12}\\)?", answer: "\\(13\\)" },
      ],
      pyqExampleId: "0f9bf644-187a-4ed4-9b03-dcef02a1c1a4",
      traps: [
        {
          title: "r is not the term number",
          body: "The value \\(r\\) belongs to term \\(r+1\\). Use \\(r\\) inside the coefficient.",
        },
        {
          title: "Power of the constant",
          body: "A number multiplying \\(x\\) is raised to the same power as that part. Do not drop it.",
        },
        {
          title: "Two forms of one coefficient",
          body: "\\(\\binom nr\\) and \\(\\binom n{n-r}\\) are equal, so two answers that look different may be the same.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmbt-rewrite",
      name: "Rewrite the expression first",
      intuition:
        "Some products collapse into a simpler one. Spot that before expanding anything.",
      definition:
        "- \\((1+x)(1-x+x^2)=1+x^3\\)\n" +
        "- \\((1-x)(1+x+x^2)=1-x^3\\)\n" +
        "- Powers of \\(1+x^3\\) contain only multiples of \\(3\\).\n" +
        "- Dividing by \\(e^x\\) means multiplying by \\(e^{-x}\\).\n" +
        "- Coefficient of \\(x^n\\) in \\(e^{-x}\\) is \\(\\dfrac{(-1)^n}{n!}\\). Add one shifted term for each factor in front.",
      formula: {
        label: "Sum of cubes",
        latex: "(1+x)(1-x+x^2)=1+x^3",
      },
      authoredExample: {
        prompt: "Find the coefficient of \\(x^7\\) in \\((1+x)^{21}(1-x+x^2)^{20}\\).",
        steps: [
          "It equals \\((1+x)(1+x^3)^{20}\\).",
          "\\(7=6+1\\), so take \\(x^6\\) from the bracket.",
        ],
        answer: "\\(\\binom{20}{2}=190\\)",
      },
      selfCheckExample: {
        prompt: "Find the coefficient of \\(x^9\\) in \\((1-x)^{11}(1+x+x^2)^{10}\\).",
        steps: [
          "It equals \\((1-x)(1-x^3)^{10}\\).",
          "Take \\(x^9\\) with the \\(1\\).",
        ],
        answer: "\\(-120\\)",
      },
      practiceSet: [
        { prompt: "Coefficient of \\(x^5\\) in \\((1+x^3)^{10}\\)?", answer: "\\(0\\)" },
        { prompt: "Coefficient of \\(x^6\\) in \\((1+x^3)^{4}\\)?", answer: "\\(6\\)" },
        { prompt: "Coefficient of \\(x^3\\) in \\(e^{-x}\\)?", answer: "\\(-\\dfrac16\\)" },
        { prompt: "\\((1-x)(1+x+x^2)\\)?", answer: "\\(1-x^3\\)" },
      ],
      pyqExampleId: "4ba82211-1fef-4c60-a5ce-f32fd19e9da8",
      traps: [
        {
          title: "Unequal powers",
          body: "If the two powers differ by one, a single factor is left over. Keep it.",
        },
        {
          title: "Signs in shifted terms",
          body: "Each shift of one in the power of \\(e^{-x}\\) changes the sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmbt-count",
      name: "Adding conjugate expansions",
      intuition:
        "In \\((a+b)^n+(a-b)^n\\) the odd powers of \\(b\\) cancel and the even ones double.",
      definition:
        "- **Sum**: even powers of \\(b\\) only.\n" +
        "- **Difference**: odd powers of \\(b\\) only.\n" +
        "- For even \\(n\\), the sum has \\(\\dfrac n2+1\\) terms.\n" +
        "- For odd \\(n\\), both sum and difference have \\(\\dfrac{n+1}{2}\\) terms.",
      formula: {
        label: "Sum of conjugates",
        latex: "(a+b)^n+(a-b)^n=2\\sum_{r\\text{ even}}\\binom nr a^{n-r}b^r",
      },
      authoredExample: {
        prompt: "How many terms has \\((a+b)^{12}+(a-b)^{12}\\)?",
        steps: [
          "Even \\(r\\) from \\(0\\) to \\(12\\).",
        ],
        answer: "\\(7\\)",
      },
      selfCheckExample: {
        prompt: "How many terms has \\((a+b)^7-(a-b)^7\\)?",
        steps: [
          "Odd \\(r\\): \\(1,3,5,7\\).",
        ],
        answer: "\\(4\\)",
      },
      practiceSet: [
        { prompt: "Terms in \\((a+b)^{10}+(a-b)^{10}\\)?", answer: "\\(6\\)" },
        { prompt: "Terms in \\((a+b)^{8}-(a-b)^{8}\\)?", answer: "\\(4\\)" },
        { prompt: "\\((a+b)^2+(a-b)^2\\)?", answer: "\\(2a^2+2b^2\\)" },
        { prompt: "\\((a+b)^2-(a-b)^2\\)?", answer: "\\(4ab\\)" },
      ],
      pyqExampleId: "ecda3e94-d0b2-408a-b6e1-ae5a1eef3389",
      traps: [
        {
          title: "Adding the term counts",
          body: "The two expansions share their powers. Do not add the number of terms of each.",
        },
        {
          title: "Zero power forgotten",
          body: "\\(r=0\\) is even, so the leading term is counted.",
        },
      ],
    },
  ],
};
