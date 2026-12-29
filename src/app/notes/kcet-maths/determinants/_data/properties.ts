import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties and Adjoint",
  title: "Properties and Adjoint",
  oneLineDefinition:
    "How a determinant changes for multiples, powers, inverses and adjoints, and finding an entry from an adjoint.",
  whyItMatters:
    "7 questions, 4 of them MODERATE. Every answer comes from the order of the matrix and the value of one determinant.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdt-rules",
      name: "Size rules",
      intuition:
        "Multiply a 3 by 3 matrix by 3, and each of its three rows is multiplied by 3. A determinant takes one factor from each row, so the result grows by \\(3^3\\) and not by 3.",
      definition:
        "- \\(|AB|=|A||B|\\), \\(|A^n|=|A|^n\\) and \\(|A'|=|A|\\).\n" +
        "- \\(|kA|=k^n|A|\\) for order \\(n\\).\n" +
        "- \\(|A^{-1}|=\\dfrac{1}{|A|}\\).\n" +
        "- \\(|A+B|\\) is not \\(|A|+|B|\\) in general.\n" +
        "- Exchanging two rows or two columns changes the sign.",
      visualizationSlug: "determinant-as-area",
      formula: {
        label: "Multiple and inverse together",
        latex: "\\left|kA^{-1}\\right|=\\dfrac{k^n}{|A|}\\quad(\\text{order }n)",
      },
      authoredExample: {
        prompt: "\\(A\\) has order 3 and \\(|A|=-2\\). Find \\(|4A^{-1}|\\) and \\(|2A|\\).",
        steps: [
          "\\(\\dfrac{4^3}{-2}=-32\\).",
          "\\(2^3\\times(-2)=-16\\).",
        ],
        answer: "\\(-32\\) and \\(-16\\)",
      },
      selfCheckExample: {
        prompt: "\\(A=\\begin{bmatrix}k&1\\\\7&k\\end{bmatrix}\\) and \\(|A^3|=8\\). Find \\(k\\).",
        steps: [
          "\\(|A|=2\\).",
          "\\(k^2-7=2\\).",
        ],
        answer: "\\(\\pm3\\)",
      },
      practiceSet: [
        { prompt: "Order 2, \\(|A|=6\\). \\(|5A|\\)?", answer: "150" },
        { prompt: "\\(|A|=2\\), \\(|B|=7\\). \\(|AB|\\)?", answer: "14" },
        { prompt: "\\(|A|=3\\). \\(|A^4|\\)?", answer: "81" },
        { prompt: "Two rows are exchanged. New value for \\(|A|=9\\)?", answer: "\\(-9\\)" },
      ],
      pyqExampleId: "07386c43-8775-4abc-9aa6-02ec815f5a97",
      traps: [
        {
          title: "Power of the multiple",
          body: "\\(|3A^{-1}|\\) for order 3 is \\(\\dfrac{27}{3}=9\\). Taking 3 out only once gives \\(\\dfrac33=1\\).",
        },
        {
          title: "No rule for a sum",
          body: "Test it with \\(A=B=I\\) of order 2: \\(|2I|=4\\), but \\(|I|+|I|=2\\).",
        },
        {
          title: "Swaps change the sign",
          body: "Comparing two determinants, bring one into the shape of the other and count the swaps. An odd number means a minus sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdt-adjoint",
      name: "Determinant of the adjoint",
      intuition:
        "\\(A\\,(\\operatorname{adj}A)=|A|I\\). Take determinants of both sides: \\(|A|\\cdot|\\operatorname{adj}A|=|A|^n\\). So the adjoint has the size \\(|A|^{n-1}\\), and one unknown entry can be found from it.",
      definition:
        "- \\(|\\operatorname{adj}A|=|A|^{n-1}\\). Order 2: \\(|A|\\). Order 3: \\(|A|^2\\).\n" +
        "- \\(|k\\operatorname{adj}A|=k^n|A|^{n-1}\\).\n" +
        "- \\(\\operatorname{adj}(AB)=(\\operatorname{adj}B)(\\operatorname{adj}A)\\).\n" +
        "- Given the adjoint with an unknown: work out its determinant and set it equal to \\(|A|^{n-1}\\).",
      formula: {
        label: "Determinant of an adjoint",
        latex: "|\\operatorname{adj}A|=|A|^{\\,n-1}",
      },
      authoredExample: {
        prompt: "\\(P=\\begin{bmatrix}2&1&0\\\\1&\\beta&1\\\\0&3&4\\end{bmatrix}\\) is the adjoint of a \\(3\\times3\\) matrix \\(A\\) with \\(|A|=5\\). Find \\(\\beta\\).",
        steps: [
          "\\(|P|=2(4\\beta-3)-1(4)=8\\beta-10\\).",
          "\\(8\\beta-10=25\\).",
        ],
        answer: "\\(\\dfrac{35}{8}\\)",
      },
      selfCheckExample: {
        prompt: "\\(A\\) has order 3 and \\(|2\\operatorname{adj}A|=72\\). Find \\(|A|\\).",
        steps: [
          "\\(2^3|A|^2=72\\).",
          "\\(|A|^2=9\\).",
        ],
        answer: "\\(\\pm3\\)",
      },
      practiceSet: [
        { prompt: "Order 3, \\(|A|=6\\). \\(|\\operatorname{adj}A|\\)?", answer: "36" },
        { prompt: "Order 2, \\(|A|=6\\). \\(|\\operatorname{adj}A|\\)?", answer: "6" },
        { prompt: "Order 3, \\(|\\operatorname{adj}A|=49\\). \\(|A|\\)?", answer: "\\(\\pm7\\)" },
        { prompt: "\\(\\operatorname{adj}I\\)?", answer: "\\(I\\)" },
      ],
      pyqExampleId: "075c09ad-591f-4cb6-89da-e34dbd9e1b21",
      traps: [
        {
          title: "Check the order first",
          body: "For order 2 the adjoint has the same determinant as \\(A\\). Squaring there gives 4 in place of 2 and a wrong \\(\\alpha\\).",
        },
        {
          title: "Plus or minus",
          body: "\\(|A|^2=\\dfrac1{25}\\) has two roots. The answer is \\(\\pm\\dfrac15\\), and the option \\(\\pm\\dfrac1{25}\\) forgets the root.",
        },
        {
          title: "The 5 is inside",
          body: "\\(|5\\operatorname{adj}A|\\) is \\(125|A|^2\\) for order 3. Only when the 5 stands outside the bars is it a single factor.",
        },
      ],
    },
  ],
};
