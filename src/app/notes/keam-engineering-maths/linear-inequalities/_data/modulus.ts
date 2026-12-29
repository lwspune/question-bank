import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LI_MODULUS_NOTE: SubtopicNote = {
  subtopicName: "Modulus Inequalities",
  title: "Modulus Inequalities",
  oneLineDefinition:
    "Reading a modulus as a distance and turning it into one or two intervals.",
  whyItMatters:
    "9 questions, 4 from 2026. Less than gives one interval, greater than gives two.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemli-less",
      name: "Modulus less than a number",
      intuition:
        "\\(|u|<k\\) says that \\(u\\) is closer to 0 than \\(k\\). So \\(u\\) lies between \\(-k\\) and \\(k\\).",
      definition:
        "- \\(|u|\\le k\\) means \\(-k\\le u\\le k\\), for \\(k\\ge0\\).\n" +
        "- \\(|x-a|\\le k\\) is the interval \\([a-k,a+k]\\).\n" +
        "- \\(|c-dx|=|dx-c|\\): turn the inside so that \\(x\\) is positive.\n" +
        "- With \\(\\dfrac1x\\) inside, treat \\(x>0\\) and \\(x<0\\) separately.",
      formula: {
        label: "Less than",
        latex: "|u|\\le k\\ \\Rightarrow\\ -k\\le u\\le k",
      },
      authoredExample: {
        prompt: "Solve \\(|5-2x|\\le7\\).",
        steps: [
          "\\(|2x-5|\\le7\\): \\(-7\\le2x-5\\le7\\).",
          "\\(-2\\le2x\\le12\\).",
        ],
        answer: "\\([-1,6]\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\left|\\dfrac1x-3\\right|<2\\).",
        steps: [
          "\\(1<\\dfrac1x<5\\), so \\(x>0\\).",
          "Take reciprocals: the order turns.",
        ],
        answer: "\\(\\left(\\dfrac15,1\\right)\\)",
      },
      practiceSet: [
        { prompt: "\\(|x|<6\\)?", answer: "\\((-6,6)\\)" },
        { prompt: "\\(|x+5|\\le2\\)?", answer: "\\([-7,-3]\\)" },
        { prompt: "\\(|4x|<12\\)?", answer: "\\((-3,3)\\)" },
        { prompt: "\\(|x-1|<-2\\)?", answer: "No solution" },
      ],
      pyqExampleId: "77d9cf1a-97ac-41a2-b049-efe3d21c5168",
      traps: [
        {
          title: "Sign of the centre",
          body: "\\(|x+2|<3\\) has its centre at \\(-2\\), so the answer is \\(-5<x<1\\). The mirror image \\(-1<x<5\\) is an option in KEAM.",
        },
        {
          title: "Reciprocal of a negative range",
          body: "\\(-2<\\dfrac1x<6\\) is not one interval for \\(x\\). It gives \\(x<-\\dfrac12\\) or \\(x>\\dfrac16\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemli-more",
      name: "Modulus greater than a number, or between two",
      intuition:
        "\\(|u|>k\\) says that \\(u\\) is far from 0, on either side. So there are two separate parts.",
      definition:
        "- \\(|u|>k\\) means \\(u>k\\) or \\(u<-k\\).\n" +
        "- \\(p<|u|\\le q\\) means \\(u\\in[-q,-p)\\cup(p,q]\\). The brackets are mirrored.\n" +
        "- \\(\\left|x+\\dfrac1x\\right|\\ge2\\) for every \\(x\\ne0\\), with equality at \\(x=\\pm1\\).",
      formula: {
        label: "Between two numbers",
        latex: "p<|u|\\le q\\ \\Rightarrow\\ u\\in[-q,-p)\\cup(p,q]",
      },
      authoredExample: {
        prompt: "Solve \\(3\\le|x-2|<8\\).",
        steps: [
          "\\(x-2\\in(-8,-3]\\cup[3,8)\\).",
          "Add 2.",
        ],
        answer: "\\((-6,-1]\\cup[5,10)\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(|2x+1|>9\\).",
        steps: [
          "\\(2x+1>9\\) or \\(2x+1<-9\\).",
        ],
        answer: "\\(x<-5\\) or \\(x>4\\)",
      },
      practiceSet: [
        { prompt: "\\(|x|\\ge3\\)?", answer: "\\(x\\le-3\\) or \\(x\\ge3\\)" },
        { prompt: "\\(|x-4|>1\\)?", answer: "\\(x<3\\) or \\(x>5\\)" },
        { prompt: "\\(|x-7|>0\\)?", answer: "All \\(x\\ne7\\)" },
        { prompt: "\\(|x|>-1\\)?", answer: "All real \\(x\\)" },
      ],
      pyqExampleId: "e767fc34-9273-40e8-acaa-a66c3d728306",
      traps: [
        {
          title: "Shift both parts",
          body: "After \\(x+10\\in[-25,-10)\\cup(10,25]\\) subtract 10 from all four numbers. The options change only one of the four ends.",
        },
        {
          title: "Equality points",
          body: "\\(\\left|x+\\dfrac1x\\right|>2\\) is strict, so 1 and \\(-1\\) are left out. And 0 is left out because \\(\\dfrac10\\) has no meaning.",
        },
      ],
    },
  ],
};
