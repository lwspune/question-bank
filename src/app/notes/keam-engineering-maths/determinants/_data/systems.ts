import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DT_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Systems of Linear Equations",
  title: "Systems of Linear Equations",
  oneLineDefinition:
    "When three equations have one solution, and when a homogeneous system has more than the zero solution.",
  whyItMatters:
    "4 questions, 2 from 2026. The determinant of the coefficients decides everything here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdt-unique",
      name: "Unique solution or not",
      intuition:
        "If the determinant of the coefficients is not 0, the matrix has an inverse and there is exactly one solution. If it is 0, there is none or infinitely many.",
      definition:
        "- \\(\\Delta\\ne0\\): unique solution.\n" +
        "- \\(\\Delta=0\\): no unique solution.\n" +
        "- Put the unknown letters in the same order in each equation. A missing letter has coefficient 0.\n" +
        "- The right-hand sides are not needed for this question.",
      formula: {
        label: "Unique solution",
        latex: "\\Delta=|A|\\ne0",
      },
      authoredExample: {
        prompt: "\\(x+y+z=4\\), \\(x+2y+3z=9\\), \\(x+4y+kz=6\\). For which \\(k\\) is there no unique solution?",
        steps: [
          "\\(\\Delta=1(2k-12)-1(k-3)+1(4-2)=k-7\\).",
        ],
        answer: "\\(k=7\\)",
      },
      selfCheckExample: {
        prompt: "\\(kx+6y=5\\) and \\(2x+3y=1\\) have a unique solution. What must \\(k\\) not be?",
        steps: [
          "\\(3k-12\\ne0\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "\\(x+y=1\\), \\(x-y=5\\): unique?", answer: "Yes" },
        { prompt: "\\(2x+4y=3\\), \\(x+2y=9\\): how many solutions?", answer: "None" },
        { prompt: "\\(\\Delta\\) for \\(3x+y=2\\), \\(5x+2y=1\\)?", answer: "1" },
        { prompt: "\\(x+2y=3\\), \\(4x+8y=12\\): how many?", answer: "Infinitely many" },
      ],
      pyqExampleId: "ac868c7d-0486-4d31-b2bc-5005cb6aa00b",
      traps: [
        {
          title: "Sign of the letter",
          body: "The third coefficient of \\(2x+3y-mz\\) is \\(-m\\). Writing \\(m\\) gives \\(m=2\\) instead of \\(-2\\), and both are options.",
        },
        {
          title: "Integer condition",
          body: "\\((8\\alpha+1)(\\alpha-1)=0\\) gives two values. The word \"integer\" leaves only \\(\\alpha=1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdt-homogeneous",
      name: "Homogeneous systems",
      intuition:
        "\\(AX=0\\) always has the solution \\(X=0\\). It has others only when \\(A\\) has no inverse.",
      definition:
        "- \\(AX=0\\) with a nontrivial solution: \\(|A|=0\\).\n" +
        "- \\(|A|\\ne0\\): only \\(x=y=z=0\\).\n" +
        "- \"Nontrivial\" and \"nonzero\" solution mean the same.\n" +
        "- The condition is an equation for \\(k\\), often with two roots.",
      formula: {
        label: "Nontrivial solution",
        latex: "AX=0,\\ X\\ne0\\ \\Rightarrow\\ |A|=0",
      },
      authoredExample: {
        prompt: "\\(x+ky+3z=0\\), \\(3x+ky-2z=0\\), \\(2x+3y-4z=0\\) have a nonzero solution. Find \\(k\\).",
        steps: [
          "\\(1(-4k+6)-k(-12+4)+3(9-2k)=0\\).",
          "\\(33-2k=0\\).",
        ],
        answer: "\\(\\dfrac{33}{2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(2x-ky=0\\) and \\(kx-8y=0\\) have a nonzero solution. Find \\(k\\).",
        steps: [
          "\\(-16+k^2=0\\).",
        ],
        answer: "\\(\\pm4\\)",
      },
      practiceSet: [
        { prompt: "\\(x+y=0\\), \\(x-y=0\\): solutions?", answer: "Only (0, 0)" },
        { prompt: "\\(3x-6y=0\\), \\(x-2y=0\\): a nonzero solution?", answer: "\\((2,1)\\)" },
        { prompt: "\\(|A|=9\\). Solutions of \\(AX=0\\)?", answer: "Only \\(X=0\\)" },
        { prompt: "\\(kx+4y=0\\), \\(x+2y=0\\) nonzero solution. \\(k\\)?", answer: "2" },
      ],
      pyqExampleId: "bc223ee0-990f-4665-b0bc-c0f53de7664b",
      traps: [
        {
          title: "Keep both roots",
          body: "\\(k^2-6k=0\\) gives 0 and 6. Dividing by \\(k\\) loses the value 0, and every option in that KEAM question contains 0.",
        },
        {
          title: "The entry k − 1",
          body: "When \\(k\\) stands in two places, as \\(k\\) and \\(k-1\\), expand slowly. The answer pairs differ only in the second number.",
        },
      ],
    },
  ],
};
