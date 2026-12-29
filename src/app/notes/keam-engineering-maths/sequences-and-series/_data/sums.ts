import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SS_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Sum of a GP and Other Series",
  title: "Sum of a GP and Other Series",
  oneLineDefinition:
    "Adding the terms of a geometric progression, and cancelling terms in a telescoping series.",
  whyItMatters:
    "15 questions, 11 of them EASY. Decide first if the series is geometric or if neighbours cancel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemss-gp",
      name: "Sum of n terms of a GP",
      intuition:
        "Multiply the sum by \\(r\\) and subtract. All the middle terms cancel, and the first and the last remain.",
      definition:
        "- \\(S_n=\\dfrac{a(r^n-1)}{r-1}\\) for \\(r>1\\), or \\(\\dfrac{a(1-r^n)}{1-r}\\) for \\(r<1\\).\n" +
        "- With the last term \\(l\\): \\(S=\\dfrac{lr-a}{r-1}\\). Use it when \\(n\\) is not given.\n" +
        "- Take the common factor out of roots first: \\(\\sqrt{12}=2\\sqrt3\\).\n" +
        "- Count the terms: from \\(2^{-10}\\) to \\(2^{-19}\\) there are 10.",
      formula: {
        label: "Sum of n terms",
        latex: "S_n=\\dfrac{a(r^n-1)}{r-1}",
      },
      authoredExample: {
        prompt: "Find \\(\\sqrt2+\\sqrt{18}+\\sqrt{162}+\\dots\\) to 6 terms.",
        steps: [
          "\\(\\sqrt2,\\ 3\\sqrt2,\\ 9\\sqrt2\\): \\(a=\\sqrt2\\), \\(r=3\\).",
          "\\(S_6=\\sqrt2\\cdot\\dfrac{729-1}{2}\\).",
        ],
        answer: "\\(364\\sqrt2\\)",
      },
      selfCheckExample: {
        prompt: "A GP has first term 3, last term 768 and sum 1023. Find \\(r\\).",
        steps: [
          "\\(\\dfrac{768r-3}{r-1}=1023\\).",
          "\\(255r=1020\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "\\(1+2+4+\\dots\\) to 8 terms?", answer: "255" },
        { prompt: "\\(a=81\\), \\(r=\\dfrac13\\). \\(S_4\\)?", answer: "120" },
        { prompt: "\\(S_n=127\\), \\(a=1\\), \\(r=2\\). \\(n\\)?", answer: "7" },
        { prompt: "\\(1-2+4-8+\\dots\\) to 6 terms?", answer: "\\(-21\\)" },
      ],
      pyqExampleId: "7afd0b4d-4ab8-4463-b240-760079da4815",
      traps: [
        {
          title: "A negative ratio adds below",
          body: "For \\(r=-\\dfrac13\\), \\(1-r=\\dfrac43\\). Writing \\(\\dfrac23\\) doubles the answer, and KEAM printed the doubled value too.",
        },
        {
          title: "Simplify the powers",
          body: "\\(6\\cdot\\dfrac{2^{10}}{3^{10}}=\\dfrac{2^{11}}{3^9}\\). Several options differ only in these exponents, so do this step slowly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemss-other",
      name: "Telescoping sums and general terms",
      intuition:
        "If each term can be written as a difference of two neighbours, the inside of the sum cancels. Only the two ends are left.",
      definition:
        "- \\(\\dfrac{1}{k(k+1)}=\\dfrac1k-\\dfrac{1}{k+1}\\).\n" +
        "- \\(\\dfrac{1}{\\sqrt p+\\sqrt q}=\\dfrac{\\sqrt q-\\sqrt p}{q-p}\\).\n" +
        "- \\(1+2+\\dots+n=\\dfrac{n(n+1)}{2}\\).\n" +
        "- For \\(a_n\\) given by a formula, solve the equation and keep the positive integer.\n" +
        "- For a rule such as \\(a_n=na_{n-1}\\), go step by step.",
      formula: {
        label: "Telescoping",
        latex: "\\sum_{k=1}^{n }\\dfrac{1}{k(k+1)}=1-\\dfrac{1}{n+1}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{1}{\\sqrt4+\\sqrt7}+\\dfrac{1}{\\sqrt7+\\sqrt{10}}+\\dots+\\dfrac{1}{\\sqrt{97}+\\sqrt{100}}\\).",
        steps: [
          "Each term is \\(\\dfrac{\\sqrt q-\\sqrt p}{3}\\).",
          "The sum is \\(\\dfrac{\\sqrt{100}-\\sqrt4}{3}\\).",
        ],
        answer: "\\(\\dfrac83\\)",
      },
      selfCheckExample: {
        prompt: "\\(t_n=\\dfrac{n(n+2)}{n+1}\\) and \\(t_n=\\dfrac{35}{6}\\). Find \\(n\\).",
        steps: [
          "\\(6n^2+12n=35n+35\\), so \\(6n^2-23n-35=0\\).",
          "\\((n-5)(6n+7)=0\\), and \\(n\\) is positive.",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "\\(\\sum_{k=1}^{19}\\dfrac{1}{k(k+1)}\\)?", answer: "\\(\\dfrac{19}{20}\\)" },
        { prompt: "\\(1+2+\\dots+n=55\\). \\(n\\)?", answer: "10" },
        { prompt: "\\(a_1=2\\), \\(a_n=na_{n-1}\\). \\(a_4\\)?", answer: "48" },
        { prompt: "\\(\\dfrac{1}{\\sqrt9+\\sqrt8}\\)?", answer: "\\(3-2\\sqrt2\\)" },
      ],
      pyqExampleId: "00f591b9-2ae3-489f-9540-aced846b16c3",
      traps: [
        {
          title: "Which ends survive",
          body: "With \\(k\\) from 0 to 48 in \\(\\dfrac{1}{(k+1)(k+2)}\\), the last denominator is 50, so the sum is \\(1-\\dfrac{1}{50}\\). Write the first and last terms to be sure.",
        },
        {
          title: "Divide by the step",
          body: "\\(\\sqrt6-\\sqrt1\\) is 5 times the first term \\(\\dfrac{1}{\\sqrt1+\\sqrt6}\\). The factor \\(\\dfrac15\\) stays in front of the whole sum.",
        },
      ],
    },
  ],
};
