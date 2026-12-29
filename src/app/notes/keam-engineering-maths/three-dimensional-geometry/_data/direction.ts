import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TD_DIRECTION_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "Describing the direction of a line by three numbers, and turning ratios into cosines.",
  whyItMatters:
    "13 questions, 12 of them EASY. The squares of the three cosines add to 1, and that answers several at sight.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemtd-identity",
      name: "The identity of direction cosines",
      intuition:
        "The three direction cosines are the components of a unit vector. So their squares add to 1, whatever the line is.",
      definition:
        "- \\(\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1\\).\n" +
        "- \\(\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma=2\\).\n" +
        "- For \\(\\cos2\\alpha\\) write \\(2\\cos^2\\alpha-1\\).\n" +
        "- For products, square the sum of the three cosines.",
      visualizationSlug: "direction-cosines",
      formula: {
        label: "Identity",
        latex: "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1",
      },
      authoredExample: {
        prompt: "\\(\\cos\\alpha+\\cos\\beta+\\cos\\gamma=\\dfrac43\\). Find \\(\\cos\\alpha\\cos\\beta+\\cos\\beta\\cos\\gamma+\\cos\\gamma\\cos\\alpha\\).",
        steps: [
          "\\(\\dfrac{16}{9}=1+2S\\).",
          "\\(2S=\\dfrac79\\).",
        ],
        answer: "\\(\\dfrac{7}{18}\\)",
      },
      selfCheckExample: {
        prompt: "Two direction cosines are \\(\\dfrac23\\) and \\(-\\dfrac13\\), and the third is negative. Find it.",
        steps: [
          "\\(1-\\dfrac49-\\dfrac19=\\dfrac49\\).",
        ],
        answer: "\\(-\\dfrac23\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma\\)?", answer: "2" },
        { prompt: "Can a line make \\(30^\\circ\\) with both the \\(x\\)-axis and the \\(y\\)-axis?", answer: "No", method: "\\(\\dfrac34+\\dfrac34>1\\)" },
        { prompt: "A line makes equal angles with the axes. \\(\\cos^2\\alpha\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "\\(\\cos\\alpha=\\dfrac{2}{7}\\), \\(\\cos\\beta=\\dfrac37\\). \\(|\\cos\\gamma|\\)?", answer: "\\(\\dfrac67\\)" },
      ],
      pyqExampleId: "1e294f74-695d-4d93-a04e-043cdd25e14e",
      traps: [
        {
          title: "Choose the sign from the question",
          body: "A square root gives \\(\\pm\\). If the vector has \\(z<0\\), the third cosine is negative.",
        },
        {
          title: "Cosines, not angles",
          body: "The identity is for the squares of the cosines. The angles themselves do not add to a fixed value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-ratios",
      name: "From direction ratios to a unit direction",
      intuition:
        "Any multiple of the direction describes the same line. Divide by the length and you get the unit vector, whose components are the direction cosines.",
      definition:
        "- Line through \\((x_1,y_1,z_1)\\) and \\((x_2,y_2,z_2)\\): ratios \\(x_2-x_1,\\ y_2-y_1,\\ z_2-z_1\\).\n" +
        "- \\(\\cos\\alpha=\\dfrac{a}{\\sqrt{a^2+b^2+c^2}}\\), and similarly for \\(b\\) and \\(c\\).\n" +
        "- In a parametric equation, the direction is what multiplies the parameter.\n" +
        "- Projections of a segment on the axes \\(p,q,r\\): length \\(\\sqrt{p^2+q^2+r^2}\\).",
      formula: {
        label: "Direction cosines from ratios",
        latex: "\\cos\\alpha=\\dfrac{a}{\\sqrt{a^2+b^2+c^2}}",
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line through \\((4,1,-2)\\) and \\((5,-1,0)\\).",
        steps: [
          "Ratios: \\(1,-2,2\\).",
          "Length: \\(\\sqrt{1+4+4}=3\\).",
        ],
        answer: "\\(\\dfrac13,-\\dfrac23,\\dfrac23\\)",
      },
      selfCheckExample: {
        prompt: "Find a unit vector along \\(\\vec r=(1-6s)\\hat i+(4+2s)\\hat j+(3s-5)\\hat k\\).",
        steps: [
          "Direction: \\((-6,2,3)\\), of length 7.",
        ],
        answer: "\\(\\dfrac{-6\\hat i+2\\hat j+3\\hat k}{7}\\)",
      },
      practiceSet: [
        { prompt: "Ratios of the line through \\((0,1,5)\\) and \\((2,4,4)\\)?", answer: "\\(2,3,-1\\)" },
        { prompt: "Projections 2, 3, 6 on the axes. Length?", answer: "7" },
        { prompt: "Is \\(-2\\hat i+4\\hat k\\) parallel to \\(\\hat i-2\\hat k\\)?", answer: "Yes" },
        { prompt: "Direction of \\(\\dfrac x2=\\dfrac{y}{5}=-z\\)?", answer: "\\((2,5,-1)\\)" },
      ],
      pyqExampleId: "584c44bc-9d14-4071-82c2-932665ca765c",
      traps: [
        {
          title: "A letter with a minus sign",
          body: "\\(-z\\) means \\(\\dfrac{z}{-1}\\), so the third ratio is \\(-1\\), not 1.",
        },
        {
          title: "Collect the parameter first",
          body: "With brackets such as \\((2-3t)(\\hat i+\\hat j)\\), add all the coefficients of \\(t\\) for each of \\(\\hat i,\\hat j,\\hat k\\). Do not read them from one bracket.",
        },
      ],
    },
  ],
};
