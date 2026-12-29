import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_LI_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Solving Inequalities and Reading Regions",
  title: "Solving Inequalities and Reading Regions",
  oneLineDefinition:
    "Solving one or two linear inequalities, turning a sentence into an inequality, and matching a shaded region with its conditions.",
  whyItMatters:
    "5 questions, 2 of them from 2023. This one page covers all that KCET has asked from the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmli-rules",
      name: "The rules for changing an inequality",
      intuition:
        "On the number line, multiplying by a negative number is a flip about 0. What stood on the left now stands on the right, so the sign must turn. Adding or subtracting only slides the line, so the sign stays.",
      definition:
        "- Add or subtract any number: the sign stays.\n" +
        "- Multiply or divide by a positive number: the sign stays.\n" +
        "- Multiply or divide by a negative number: the sign turns.\n" +
        "- Strict stays strict: \\(<\\) becomes \\(>\\), never \\(\\ge\\).\n" +
        "- Collect the \\(x\\) terms on the side where the coefficient becomes positive.",
      formula: {
        label: "Dividing by a negative number",
        latex: "a<b,\\ c<0\\ \\Rightarrow\\ \\dfrac ac>\\dfrac bc",
      },
      authoredExample: {
        prompt: "Solve \\(5(x-2)>3(x+4)\\).",
        steps: [
          "\\(5x-10>3x+12\\).",
          "\\(2x>22\\).",
        ],
        answer: "\\(x>11\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(4-3x\\ge19\\).",
        steps: [
          "\\(-3x\\ge15\\).",
          "Divide by \\(-3\\) and turn the sign.",
        ],
        answer: "\\(x\\le-5\\)",
      },
      practiceSet: [
        { prompt: "\\(-2x<8\\)?", answer: "\\(x>-4\\)" },
        { prompt: "\\(\\dfrac x4-1\\le2\\)?", answer: "\\(x\\le12\\)" },
        { prompt: "\\(p<q\\). Compare \\(-p\\) and \\(-q\\).", answer: "\\(-p>-q\\)" },
        { prompt: "\\(7x+2\\ge4x-7\\)?", answer: "\\(x\\ge-3\\)" },
      ],
      pyqExampleId: "a74fb624-80a7-42dd-ad3d-d83944ef85eb",
      traps: [
        {
          title: "Strict or not",
          body: "From \\(a<b\\) and \\(x<0\\) you get \\(\\dfrac ax>\\dfrac bx\\). KCET also printed \\(\\ge\\). The two can never be equal here, so the strict sign is the right one.",
        },
        {
          title: "Every term in the bracket",
          body: "\\(3(x-1)=3x-3\\) and \\(2(x-3)=2x-6\\). Multiplying only the first term moves the end point.",
        },
        {
          title: "Unknown sign",
          body: "Never multiply both sides by \\(x\\) unless you know its sign. For \\(x<0\\) the inequality turns.",
        },
        {
          title: "Check with one number",
          body: "For \\(x\\le-3\\) test \\(x=-4\\) in the first line: \\(3(-5)=-15\\) and \\(2(-7)=-14\\), and \\(-15\\le-14\\) is true. The option \\(x\\ge-3\\) fails this test.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmli-two",
      name: "Two conditions and word problems",
      intuition:
        "Two conditions together mean the common part of two rays on the number line. An end point is kept only if both conditions allow it.",
      definition:
        "- Solve each inequality separately, then take the common part.\n" +
        "- \\(\\le,\\ge\\) give a square bracket. \\(<,>\\) give a round one.\n" +
        "- \"At least\" and \"minimum\" mean \\(\\ge\\). \"At most\" and \"maximum\" mean \\(\\le\\).\n" +
        "- Write every length with one letter before you form the inequality.",
      formula: {
        label: "Common part",
        latex: "x\\ge a\\ \\text{and}\\ x<b\\ \\Rightarrow\\ x\\in[a,b)",
      },
      authoredExample: {
        prompt: "Solve \\(5x-4\\le21\\) and \\(4x+1>9\\) together.",
        steps: [
          "\\(5x\\le25\\), so \\(x\\le5\\).",
          "\\(4x>8\\), so \\(x>2\\).",
        ],
        answer: "\\((2,5]\\)",
      },
      selfCheckExample: {
        prompt: "The length of a rectangle is 3 times its breadth. The perimeter is at most 96 cm. What can you say about the breadth \\(b\\)?",
        steps: [
          "Perimeter \\(=2(3b+b)=8b\\).",
          "\\(8b\\le96\\).",
        ],
        answer: "\\(b\\le12\\) cm",
      },
      practiceSet: [
        { prompt: "\\(x>1\\) and \\(x\\le6\\)?", answer: "\\((1,6]\\)" },
        { prompt: "\\(x<-2\\) and \\(x>3\\)?", answer: "No solution" },
        { prompt: "\"The price \\(p\\) is at least 40\"?", answer: "\\(p\\ge40\\)" },
        { prompt: "\\(x\\ge0\\) and \\(x\\ge4\\)?", answer: "\\([4,\\infty)\\)" },
      ],
      pyqExampleId: "6e384297-346e-4b7b-afba-43e66c8008f1",
      traps: [
        {
          title: "One bracket decides",
          body: "\\(x\\ge2\\) and \\(x<3\\) give \\([2,3)\\). The printed \\((2,3)\\) leaves out 2, which satisfies both conditions. That made the second statement false.",
        },
        {
          title: "Breadth or length",
          body: "If the length is \\(5b\\), then \\(12b\\ge180\\) gives \\(b\\ge15\\). It is the breadth that is 15. The options about length use the same number.",
        },
        {
          title: "Minimum is a lower limit",
          body: "\"The minimum perimeter is 180\" means the perimeter is 180 or more. Writing \\(\\le\\) reverses the question.",
        },
        {
          title: "Read the word common",
          body: "Statement I gives the two separate solutions, and statement II gives the common one. Judge each statement alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmli-region",
      name: "Reading a shaded region",
      intuition:
        "A line cuts the plane into two sides. All points on one side satisfy \\(<\\), and all points on the other side satisfy \\(>\\). So one test point answers for the whole side.",
      definition:
        "- Line through \\((p,0)\\) and \\((0,q)\\): \\(\\dfrac xp+\\dfrac yq=1\\).\n" +
        "- Test the origin when the line does not pass through it.\n" +
        "- If the origin is on the shaded side, keep the sign that is true at \\((0,0)\\).\n" +
        "- \\(x\\ge0,\\ y\\ge0\\): first quadrant.\n" +
        "- Full line: \\(\\le\\) or \\(\\ge\\). Dotted line: \\(<\\) or \\(>\\).",
      visualizationSlug: "cet-lpp-half-plane",
      formula: {
        label: "Test at the origin",
        latex: "ax+by+c\\ \\text{ at }(0,0)\\ \\text{ is }\\ c",
      },
      authoredExample: {
        prompt: "A shaded region in the first quadrant lies below the line through \\((5,0)\\) and \\((0,5)\\), and above the line \\(y=x\\). Write the conditions.",
        steps: [
          "First line: \\(x+y=5\\). The origin side gives \\(x+y\\le5\\).",
          "Above \\(y=x\\) means \\(y\\ge x\\).",
        ],
        answer: "\\(x+y\\le5,\\ y\\ge x,\\ x\\ge0\\)",
      },
      selfCheckExample: {
        prompt: "On which side of \\(3x-4y+8=0\\) does the origin lie?",
        steps: [
          "At \\((0,0)\\) the left side is 8.",
        ],
        answer: "On the side \\(3x-4y+8>0\\)",
      },
      practiceSet: [
        { prompt: "Is \\((1,2)\\) in \\(2x+y\\ge5\\)?", answer: "No" },
        { prompt: "Line through \\((6,0)\\) and \\((0,3)\\)?", answer: "\\(x+2y=6\\)" },
        { prompt: "Is the origin in \\(x-y+2\\le0\\)?", answer: "No" },
        { prompt: "Region \\(x\\le0,\\ y\\ge0\\): which quadrant?", answer: "II" },
      ],
      pyqExampleId: "3c930cce-4331-4503-a217-cc730c8115bd",
      traps: [
        {
          title: "Two lines, four options",
          body: "All four options use the same two lines. Only the signs differ, so you need just two tests.",
        },
        {
          title: "Read the line first",
          body: "The line through \\((-3,0)\\) and \\((3,4)\\) has slope \\(\\dfrac46=\\dfrac23\\). That gives \\(2x-3y+6=0\\). Check both points before you trust it.",
        },
        {
          title: "Same constant, same test",
          body: "At the origin \\(2x-3y+6\\) is 6, which is positive. So the side with the origin is \\(\\ge0\\), even though the \\(y\\) term is negative.",
        },
        {
          title: "Below is not always at most",
          body: "\"Below the line\" means a smaller \\(y\\). If the coefficient of \\(y\\) is negative, that is the \\(\\ge\\) side.",
        },
      ],
    },
  ],
};
