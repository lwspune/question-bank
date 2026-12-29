import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LI_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear and Double Inequalities",
  title: "Linear and Double Inequalities",
  oneLineDefinition:
    "Solving for x in one or two linear conditions, in word problems and in a shaded region.",
  whyItMatters:
    "15 questions, 14 of them EASY. Treat an inequality like an equation, except when you multiply or divide by a negative number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemli-single",
      name: "One linear inequality",
      intuition:
        "Adding the same number to both sides changes nothing. Multiplying by a negative number reverses the order, just as \\(2<3\\) but \\(-2>-3\\).",
      definition:
        "- Clear fractions with a positive common multiple.\n" +
        "- Collect \\(x\\) on the side where its coefficient is positive. Then no sign has to turn.\n" +
        "- \\(<\\) and \\(>\\) give round brackets, \\(\\le\\) and \\(\\ge\\) give square ones. Infinity is always round.\n" +
        "- Note the set for \\(x\\): real, integer or natural numbers.",
      formula: {
        label: "Turning the sign",
        latex: "a<b,\\ k<0\\ \\Rightarrow\\ ka>kb",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{5(x-2)}{3}\\ge\\dfrac{2x+1}{2}\\).",
        steps: [
          "Multiply by 6: \\(10x-20\\ge6x+3\\).",
          "\\(4x\\ge23\\).",
        ],
        answer: "\\(\\left[\\dfrac{23}{4},\\infty\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(4x+3<20\\) for natural numbers \\(x\\).",
        steps: [
          "\\(x<\\dfrac{17}{4}\\).",
        ],
        answer: "\\(\\{1,2,3,4\\}\\)",
      },
      practiceSet: [
        { prompt: "\\(3x-7>2\\)?", answer: "\\(x>3\\)" },
        { prompt: "\\(-5x\\le20\\)?", answer: "\\(x\\ge-4\\)" },
        { prompt: "\\(\\dfrac x2+\\dfrac x3<10\\)?", answer: "\\(x<12\\)" },
        { prompt: "\\(2-x>6\\)?", answer: "\\(x<-4\\)" },
      ],
      pyqExampleId: "ae44c782-62af-4321-a2b0-6d615eb2d4d4",
      traps: [
        {
          title: "The set for x",
          body: "\\(-12x>38\\) gives negative numbers only. For natural numbers the solution set is empty, although the inequality has real solutions.",
        },
        {
          title: "Open or closed",
          body: "\\(\\le\\) keeps the end point. KEAM printed both \\(\\left[\\dfrac{29}{9},\\infty\\right)\\) and \\(\\left(\\dfrac{29}{9},\\infty\\right)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemli-double",
      name: "Two conditions together",
      intuition:
        "A double inequality is two inequalities at once. Whatever you do to the middle, do it to both ends.",
      definition:
        "- Remove the constant first, then the coefficient.\n" +
        "- Dividing by a negative number turns both signs, so the ends change places.\n" +
        "- Two separate inequalities: solve each and take the common part.\n" +
        "- From \\(p\\le x\\le q\\) and \\(k>0\\): \\(kp+c\\le kx+c\\le kq+c\\).",
      formula: {
        label: "Negative coefficient",
        latex: "p<c-kx\\le q\\ \\Rightarrow\\ \\dfrac{c-q}{k}\\le x<\\dfrac{c-p}{k}\\quad(k>0)",
      },
      authoredExample: {
        prompt: "Solve \\(-7<5-4x\\le9\\).",
        steps: [
          "\\(-12<-4x\\le4\\).",
          "Divide by \\(-4\\): \\(3>x\\ge-1\\).",
        ],
        answer: "\\([-1,3)\\)",
      },
      selfCheckExample: {
        prompt: "\\(-2\\le x<3\\). Find the range of \\(7-2x\\).",
        steps: [
          "\\(-6<-2x\\le4\\), then add 7.",
        ],
        answer: "\\((1,11]\\)",
      },
      practiceSet: [
        { prompt: "\\(1<x+4<9\\)?", answer: "\\(-3<x<5\\)" },
        { prompt: "\\(x\\ge2\\) and \\(x<7\\)?", answer: "\\([2,7)\\)" },
        { prompt: "\\(0\\le x\\le4\\). Range of \\(5x-3\\)?", answer: "\\([-3,17]\\)" },
        { prompt: "\\(-6<-3x<9\\)?", answer: "\\(-3<x<2\\)" },
      ],
      pyqExampleId: "a3e8005f-c275-457a-9720-d5dd8b8db9ff",
      traps: [
        {
          title: "Which end is closed?",
          body: "In \\(-3<\\dots\\le6\\) only the right sign has equality. After turning, it belongs to the left end: \\(\\left[-\\dfrac{11}{3},\\dfrac73\\right)\\). The version with the brackets exchanged is printed.",
        },
        {
          title: "Greatest a, least b",
          body: "If \\(5\\le3x+5\\le20\\) always holds, then the greatest \\(\\alpha\\) is 5 and the least \\(\\beta\\) is 20. It is not 0 and 5, which are the limits of \\(x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemli-words",
      name: "Word problems and shaded regions",
      intuition:
        "A sentence with \"at most\", \"more than\" or \"between\" becomes an inequality. In a picture, one test point tells you on which side of a line the region lies.",
      definition:
        "- \"At most\" is \\(\\le\\) and \"at least\" is \\(\\ge\\).\n" +
        "- Lengths are positive, so this adds a condition on \\(x\\).\n" +
        "- Line through \\((p,0)\\) and \\((0,q)\\): \\(\\dfrac xp+\\dfrac yq=1\\).\n" +
        "- Test the origin: if it satisfies the inequality, the region is on its side.",
      formula: {
        label: "Line from its intercepts",
        latex: "\\dfrac xp+\\dfrac yq=1",
      },
      authoredExample: {
        prompt: "A rectangle has sides \\(3x\\) and \\(x\\). Its perimeter is more than 40 and less than 72. Find the range of \\(x\\).",
        steps: [
          "Perimeter \\(=8x\\).",
          "\\(40<8x<72\\).",
        ],
        answer: "\\(5<x<9\\)",
      },
      selfCheckExample: {
        prompt: "A region lies on the side of the line through \\((4,0)\\) and \\((0,6)\\) that does not contain the origin. Write the inequality.",
        steps: [
          "Line: \\(3x+2y=12\\). The origin gives \\(0<12\\).",
        ],
        answer: "\\(3x+2y\\ge12\\)",
      },
      practiceSet: [
        { prompt: "\"\\(x\\) is at least 9\"?", answer: "\\(x\\ge9\\)" },
        { prompt: "Is \\((1,1)\\) in \\(2x+5y\\le8\\)?", answer: "Yes" },
        { prompt: "Line through \\((2,0)\\) and \\((0,2)\\)?", answer: "\\(x+y=2\\)" },
        { prompt: "Square of side \\(x\\), area at most 49?", answer: "\\(0<x\\le7\\)" },
      ],
      pyqExampleId: "583b31bb-f9c2-43d6-945d-9919368d62f1",
      traps: [
        {
          title: "Two lines, two tests",
          body: "A triangle between two lines is far from the origin for one line and near it for the other. So one sign is \\(\\ge\\) and one is \\(\\le\\).",
        },
        {
          title: "The negative branch",
          body: "\\(x^2\\le144\\) gives \\(-12\\le x\\le12\\), but a side \\(x-2\\) must be positive. Only the upper limit is used.",
        },
      ],
    },
  ],
};
