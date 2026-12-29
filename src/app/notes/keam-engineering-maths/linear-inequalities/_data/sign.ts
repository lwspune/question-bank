import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LI_SIGN_NOTE: SubtopicNote = {
  subtopicName: "Fractions and Products",
  title: "Fractions and Products",
  oneLineDefinition:
    "Bringing everything to one side and reading the sign on a number line.",
  whyItMatters:
    "7 questions, 3 from 2025. Never cancel or multiply by a factor whose sign you do not know.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemli-fraction",
      name: "Fractions with x below",
      intuition:
        "A fraction changes its sign only where the top or the bottom is zero. So a few points on the number line decide everything.",
      definition:
        "- Subtract the right side and write one fraction.\n" +
        "- Mark the zeros of the top and the bottom. The sign alternates at simple zeros.\n" +
        "- Zeros of the bottom are never included.\n" +
        "- Zeros of the top are included for \\(\\le\\) and \\(\\ge\\).",
      formula: {
        label: "Between the zeros",
        latex: "\\dfrac{x-p}{x-q}<0\\ \\Rightarrow\\ x\\text{ between }p\\text{ and }q",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{x+4}{x-2}<3\\).",
        steps: [
          "\\(\\dfrac{x+4-3x+6}{x-2}=\\dfrac{10-2x}{x-2}<0\\).",
          "So \\(\\dfrac{x-5}{x-2}>0\\): outside 2 and 5.",
        ],
        answer: "\\((-\\infty,2)\\cup(5,\\infty)\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{3x-1}{x+1}\\le2\\).",
        steps: [
          "\\(\\dfrac{x-3}{x+1}\\le0\\).",
        ],
        answer: "\\((-1,3]\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac1x>0\\)?", answer: "\\(x>0\\)" },
        { prompt: "\\(\\dfrac{x-1}{x-6}<0\\)?", answer: "\\((1,6)\\)" },
        { prompt: "\\(\\dfrac{x+2}{x}\\ge0\\)?", answer: "\\(x\\le-2\\) or \\(x>0\\)" },
        { prompt: "\\(\\dfrac{5}{x-3}<0\\)?", answer: "\\(x<3\\)" },
      ],
      pyqExampleId: "2a63698c-47d8-4ab5-9226-12751c6ab456",
      traps: [
        {
          title: "Do not multiply across",
          body: "From \\(\\dfrac{x+1}{x-1}<2\\), \\(x+1<2x-2\\) gives only \\(x>3\\). The part \\(x<1\\) is lost, because there \\(x-1\\) is negative.",
        },
        {
          title: "The bottom is open",
          body: "For \\(\\dfrac{12-x}{x-11}\\ge0\\) the answer is \\((11,12]\\). \\((11,12)\\) is also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemli-common",
      name: "A common factor on both sides",
      intuition:
        "If both sides have the same factor, cancelling it hides its sign. Take it out as a factor after moving everything to one side.",
      definition:
        "- Move, factorise, mark all the zeros.\n" +
        "- For a product of simple factors with positive leading terms: positive on the far right, then the signs alternate.\n" +
        "- A squared factor does not change the sign.\n" +
        "- Combine the bracket with the 1 that is left: \\(u\\,v-u=u(v-1)\\).",
      formula: {
        label: "Three simple zeros",
        latex: "(x-p)(x-q)(x-s)<0\\ \\Rightarrow\\ x<p\\ \\text{ or }\\ q<x<s\\quad(p<q<s)",
      },
      authoredExample: {
        prompt: "Solve \\((x+3)(x^2-6x+9)\\ge4(x+3)\\).",
        steps: [
          "\\((x+3)(x^2-6x+5)\\ge0\\).",
          "\\((x+3)(x-1)(x-5)\\ge0\\).",
        ],
        answer: "\\([-3,1]\\cup[5,\\infty)\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x^3\\le9x\\).",
        steps: [
          "\\(x(x-3)(x+3)\\le0\\).",
        ],
        answer: "\\((-\\infty,-3]\\cup[0,3]\\)",
      },
      practiceSet: [
        { prompt: "\\((x-1)(x-2)<0\\)?", answer: "\\((1,2)\\)" },
        { prompt: "\\(x^2>5x\\)?", answer: "\\(x<0\\) or \\(x>5\\)" },
        { prompt: "\\((x-4)^2(x-7)<0\\)?", answer: "\\(x<7\\), \\(x\\ne4\\)" },
        { prompt: "\\(x(x+1)(x-1)>0\\)?", answer: "\\((-1,0)\\) or \\(x>1\\)" },
      ],
      pyqExampleId: "77b29bbf-6366-4c54-830f-7e7fa1f3d2c0",
      traps: [
        {
          title: "Cancelling a factor",
          body: "Cancelling \\(x-1\\) in \\((x-1)(x^2-5x+7)<(x-1)\\) gives only \\(2<x<3\\). The part \\(x<1\\) disappears.",
        },
        {
          title: "Which points are included?",
          body: "With \\(\\ge\\) and a bottom \\(x+2\\): 0 and 5 are included and \\(-2\\) is not. Mark open and closed circles before you write the intervals.",
        },
      ],
    },
  ],
};
