import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Dot Product, Angle and Projection",
  title: "Dot Product, Angle and Projection",
  oneLineDefinition:
    "Using the scalar product to find an angle, to test for a right angle and to measure one vector along another.",
  whyItMatters:
    "16 questions, 14 of them EASY. The product of components and the product of lengths are two ways to write one number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemva-angle",
      name: "Angle between two vectors",
      intuition:
        "\\(\\vec a\\cdot\\vec b\\) is positive for an acute angle, zero for a right angle and negative for an obtuse one. So the sign alone answers many questions, and dividing by the lengths gives the cosine.",
      definition:
        "- \\(\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3=|\\vec a||\\vec b|\\cos\\theta\\).\n" +
        "- Perpendicular: \\(\\vec a\\cdot\\vec b=0\\).\n" +
        "- Direction angles satisfy \\(\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1\\).\n" +
        "- For \\(\\sin\\theta\\), find \\(\\cos\\theta\\) first and use \\(\\sin\\theta=\\sqrt{1-\\cos^2\\theta}\\).",
      formula: {
        label: "Angle",
        latex: "\\cos\\theta=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}",
      },
      authoredExample: {
        prompt: "Find \\(\\cos\\theta\\) and \\(\\sin\\theta\\) for \\(\\vec a=2\\hat i-\\hat j+2\\hat k\\) and \\(\\vec b=3\\hat i+4\\hat k\\).",
        steps: [
          "\\(\\vec a\\cdot\\vec b=6+0+8=14\\), \\(|\\vec a|=3\\), \\(|\\vec b|=5\\).",
          "\\(\\cos\\theta=\\dfrac{14}{15}\\) and \\(\\sin\\theta=\\dfrac{\\sqrt{225-196}}{15}\\).",
        ],
        answer: "\\(\\dfrac{14}{15}\\) and \\(\\dfrac{\\sqrt{29}}{15}\\)",
      },
      selfCheckExample: {
        prompt: "A vector makes \\(60^\\circ\\) with \\(\\hat i\\) and \\(60^\\circ\\) with \\(\\hat j\\), and an acute angle with \\(\\hat k\\). Find that angle.",
        steps: [
          "\\(\\dfrac14+\\dfrac14+\\cos^2\\gamma=1\\).",
          "\\(\\cos\\gamma=\\dfrac{1}{\\sqrt2}\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(2\\hat i+\\lambda\\hat j+\\hat k\\perp3\\hat i-2\\hat j+4\\hat k\\). \\(\\lambda\\)?", answer: "5" },
        { prompt: "\\((\\hat i+\\hat j)\\cdot(\\hat j+\\hat k)\\)?", answer: "1" },
        { prompt: "Angle between \\(\\hat i+\\hat j\\) and \\(\\hat j+\\hat k\\)?", answer: "\\(60^\\circ\\)" },
        { prompt: "\\(x\\hat i+\\hat j\\perp x\\hat i-9\\hat j\\). \\(x\\)?", answer: "\\(\\pm3\\)" },
      ],
      pyqExampleId: "e149ec25-76d4-4b25-87db-1957eb6acde5",
      traps: [
        {
          title: "Obtuse angle, negative cosine",
          body: "If \\(\\gamma\\) lies in \\(\\left(\\dfrac{\\pi}{2},\\pi\\right)\\), take \\(\\cos\\gamma=-\\dfrac12\\). The positive root gives \\(\\dfrac{\\pi}{3}\\), outside the given range.",
        },
        {
          title: "Acute means strictly positive",
          body: "\\(x^2-3x+2>0\\) gives \\(x<1\\) or \\(x>2\\), two separate intervals. The part between the roots makes the angle obtuse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-projection",
      name: "Projection of one vector on another",
      intuition:
        "The projection is the length of the shadow of \\(\\vec a\\) on the line of \\(\\vec b\\). It is \\(|\\vec a|\\cos\\theta\\), so only the direction of \\(\\vec b\\) matters, not its length.",
      definition:
        "- Projection of \\(\\vec a\\) on \\(\\vec b\\): \\(\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}=|\\vec a|\\cos\\theta\\).\n" +
        "- Divide by the length of the vector after the word \"on\".\n" +
        "- For \\(\\vec a\\cdot(\\vec b+\\vec c)\\) write each dot product with its own angle, and cancel \\(|\\vec a|\\).",
      visualizationSlug: "vector-projection",
      formula: {
        label: "Projection of a on b",
        latex: "\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}",
      },
      authoredExample: {
        prompt: "The projection of \\(2\\hat i+\\alpha\\hat j+\\hat k\\) on \\(2\\hat i+3\\hat j+6\\hat k\\) is 4. Find \\(\\alpha\\).",
        steps: [
          "\\(\\dfrac{4+3\\alpha+6}{7}=4\\).",
          "\\(3\\alpha=18\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "\\(|\\vec a|=10\\) and the projection of \\(\\vec a\\) on \\(\\vec b\\) is \\(5\\sqrt2\\). Find the angle.",
        steps: [
          "\\(\\cos\\theta=\\dfrac{\\sqrt2}{2}\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Projection of \\(3\\hat i+4\\hat j\\) on \\(\\hat i\\)?", answer: "3" },
        { prompt: "Projection of \\(\\hat i+\\hat j+\\hat k\\) on \\(\\hat i+2\\hat j+2\\hat k\\)?", answer: "\\(\\dfrac53\\)" },
        { prompt: "Angle \\(60^\\circ\\), projection of \\(\\vec b\\) on \\(\\vec a\\) is 7. \\(|\\vec b|\\)?", answer: "14" },
        { prompt: "\\(\\vec a\\perp\\vec b\\). Projection of \\(\\vec a\\) on \\(\\vec b\\)?", answer: "0" },
      ],
      pyqExampleId: "be222b27-692b-4192-a31e-9f4878815107",
      traps: [
        {
          title: "Divide by the right length",
          body: "\"\\(\\vec a\\) on \\(\\vec b\\)\" is divided by \\(|\\vec b|\\). Dividing by \\(|\\vec a|\\) answers the other question.",
        },
        {
          title: "Points before vectors",
          body: "If the question gives points, find \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\) first. The dot product of position vectors is not what is asked.",
        },
      ],
    },
  ],
};
