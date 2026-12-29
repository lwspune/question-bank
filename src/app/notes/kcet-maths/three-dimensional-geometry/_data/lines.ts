import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_TD_LINES_NOTE: SubtopicNote = {
  subtopicName: "Lines in Space",
  title: "Lines in Space",
  oneLineDefinition:
    "Direction ratios from any form of a line, the angle between two lines, and the perpendicular from a point.",
  whyItMatters:
    "7 questions, 3 of them from 2026. This is the part that KCET still asks every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmtd-angle",
      name: "Angle between two lines",
      intuition:
        "Move both lines to one point without turning them. The angle between them is then the angle between their directions. So only the direction ratios matter, and the points of the lines do not.",
      definition:
        "- \\(\\dfrac{x-x_1}{a}=\\dfrac{y-y_1}{b}=\\dfrac{z-z_1}{c}\\) has direction ratios \\(a,b,c\\).\n" +
        "- In \\(x=x_1+at\\) and so on, read the numbers that multiply \\(t\\).\n" +
        "- \\(\\cos\\theta=\\dfrac{|a_1a_2+b_1b_2+c_1c_2|}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}\\).\n" +
        "- Perpendicular: the sum on top is 0.\n" +
        "- Parallel: the ratios are proportional.",
      visualizationSlug: "angle-between-lines-3d",
      formula: {
        label: "Perpendicular lines",
        latex: "a_1a_2+b_1b_2+c_1c_2=0",
      },
      authoredExample: {
        prompt: "Find the angle between lines with direction ratios \\(1,1,0\\) and \\(0,1,1\\).",
        steps: [
          "The sum of products is 1.",
          "Each length is \\(\\sqrt2\\), so \\(\\cos\\theta=\\dfrac12\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\dfrac{x-1}{2}=\\dfrac yk=\\dfrac{z+1}{3}\\) and \\(\\dfrac x4=\\dfrac{y-2}{-2}=\\dfrac z2\\) are perpendicular. Find \\(k\\).",
        steps: [
          "\\(8-2k+6=0\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Direction ratios of \\(\\dfrac{x-1}{2}=\\dfrac{3-y}{4}=\\dfrac z5\\)?", answer: "\\(2,-4,5\\)" },
        { prompt: "Direction ratios of \\(x=3t+1,\\ y=2-t,\\ z=5\\)?", answer: "\\(3,-1,0\\)" },
        { prompt: "\\(\\cos\\theta=-\\dfrac12\\). Acute angle between the lines?", answer: "\\(60^\\circ\\)" },
        { prompt: "Are \\(2,3,4\\) and \\(4,6,8\\) parallel directions?", answer: "Yes" },
      ],
      pyqExampleId: "0af28e2f-4a11-4d56-8622-0432725dfbdc",
      traps: [
        {
          title: "A cosine above 1",
          body: "\\(\\sqrt{\\dfrac32}\\) and \\(\\dfrac32\\) are greater than 1, so they cannot be cosines. That removes two options of the 2026 question before you start.",
        },
        {
          title: "Start both vectors at B",
          body: "For \\(\\angle B=90^\\circ\\) use \\(\\overrightarrow{BA}\\) and \\(\\overrightarrow{BC}\\). Then \\((4-a)(1+a)=0\\) gives \\(a=4\\) or \\(-1\\). The signs decide between the options.",
        },
        {
          title: "Do not turn the fraction over",
          body: "\\(-7k=10\\) gives \\(k=-\\dfrac{10}7\\). The option \\(-\\dfrac7{10}\\) is upside down.",
        },
        {
          title: "Simplify the root",
          body: "\\(\\sqrt{50}\\sqrt{21}=5\\sqrt{42}\\). If your answer is not among the options, look for a common factor under the roots.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmtd-foot",
      name: "Equation of a line and the perpendicular",
      intuition:
        "Every point of a line can be written with one letter \\(t\\). The shortest way from a point to the line meets it at a right angle. So a dot product equal to 0 finds \\(t\\), and then the foot is known.",
      definition:
        "- Write the general point of the line with \\(t\\).\n" +
        "- Join it to the given point.\n" +
        "- Dot product with the direction of the line \\(=0\\) gives \\(t\\).\n" +
        "- Put \\(t\\) back to get the foot, then the distance.\n" +
        "- When the options are lines, test each one: the point first, then the right angle.",
      formula: {
        label: "Condition for the foot",
        latex: "\\overrightarrow{PF}\\cdot(a\\hat i+b\\hat j+c\\hat k)=0",
      },
      authoredExample: {
        prompt: "Find the distance of \\(P(4,1,6)\\) from the line \\(\\dfrac x1=\\dfrac y2=\\dfrac z2\\).",
        steps: [
          "General point: \\((t,2t,2t)\\).",
          "\\((t-4)+2(2t-1)+2(2t-6)=0\\) gives \\(9t=18\\) and \\(t=2\\).",
          "Foot \\((2,4,4)\\), and the difference is \\((2,-3,2)\\).",
        ],
        answer: "\\(\\sqrt{17}\\)",
      },
      selfCheckExample: {
        prompt: "Write the line through \\((1,-2,4)\\) parallel to \\(\\dfrac x3=\\dfrac{y+1}2=\\dfrac{z}{-1}\\).",
        steps: [
          "Keep the direction \\(3,2,-1\\).",
        ],
        answer: "\\(\\dfrac{x-1}{3}=\\dfrac{y+2}{2}=\\dfrac{z-4}{-1}\\)",
      },
      practiceSet: [
        { prompt: "Point of \\(\\dfrac{x-1}2=\\dfrac{y+1}3=\\dfrac z4\\) for \\(t=1\\)?", answer: "\\((3,2,4)\\)" },
        { prompt: "Distance of \\((3,4,5)\\) from the \\(z\\)-axis?", answer: "5" },
        { prompt: "Direction ratios of the line through \\((1,2,3)\\) and \\((2,4,6)\\)?", answer: "\\(1,2,3\\)" },
        { prompt: "Does \\((0,1,2)\\) lie on \\(\\dfrac x3=\\dfrac{y-1}4=\\dfrac{z-2}5\\)?", answer: "Yes" },
      ],
      pyqExampleId: "0965248f-ff03-4fac-9d49-fca734814d48",
      traps: [
        {
          title: "Only the signs differ",
          body: "All four lines of the 2025 question pass through \\((0,1,2)\\) and use the numbers 3, 4, 3. So the dot product with \\((2,3,-2)\\) is the only test, and the signs must be kept.",
        },
        {
          title: "The foot is not the answer",
          body: "\\(t=1\\) gives the foot \\((2,5,7)\\). The question asks for the length, so one more step is needed: \\(\\sqrt{1+36+16}=\\sqrt{53}\\).",
        },
      ],
    },
  ],
};
