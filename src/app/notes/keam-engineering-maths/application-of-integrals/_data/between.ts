import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_AI_BETWEEN_NOTE: SubtopicNote = {
  subtopicName: "Area Between Curves",
  title: "Area Between Curves",
  oneLineDefinition:
    "Top curve minus bottom curve, and regions cut from a circle or an ellipse.",
  whyItMatters:
    "9 questions, 6 from 2024. Find the meeting points, then subtract the lower curve from the upper one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemai-meet",
      name: "Two curves that meet",
      intuition:
        "Between two meeting points one curve stays above the other. The strip has the height of the difference.",
      definition:
        "- Solve \\(f(x)=g(x)\\) for the limits.\n" +
        "- Test one \\(x\\) between them to see which curve is on top.\n" +
        "- Area \\(\\displaystyle =\\int_a^b(\\text{top}-\\text{bottom})\\,dx\\).\n" +
        "- Parabola \\(y=ax^2+\\dots\\) and a line meeting at \\(x_1,x_2\\): area \\(=\\dfrac{|a|(x_2-x_1)^3}{6}\\).",
      visualizationSlug: "aoi-area-between-curves-region",
      formula: {
        label: "Parabola and line",
        latex: "\\text{Area}=\\dfrac{|a|\\,(x_2-x_1)^3}{6}",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=x^2\\) and \\(y=x+6\\).",
        steps: [
          "\\(x^2-x-6=0\\) gives \\(x=-2\\) and 3.",
          "\\(\\dfrac{5^3}{6}\\).",
        ],
        answer: "\\(\\dfrac{125}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=\\sqrt x\\) and \\(y=x\\).",
        steps: [
          "They meet at 0 and 1: \\(\\dfrac23-\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac16\\)",
      },
      practiceSet: [
        { prompt: "\\(y=x^2\\) and \\(y=x\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(y=x^2\\) and \\(y=9\\)?", answer: "36" },
        { prompt: "\\(y=x\\) and \\(y=x^3\\) for \\(x\\ge0\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(y=x^2\\) and \\(y=3x\\) meet at?", answer: "\\(x=0\\) and \\(x=3\\)" },
      ],
      pyqExampleId: "65992e9a-3ede-4622-82c1-88a2072f6a5a",
      traps: [
        {
          title: "Which is on top?",
          body: "Between 0 and 1 a higher power is lower: \\(x^{5/2}<x\\). Beyond 1 it is the other way round.",
        },
        {
          title: "Write the line first",
          body: "If the line is given by two points, find its equation before anything else. The points themselves are not the limits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemai-walls",
      name: "Curves with given vertical lines",
      intuition:
        "When vertical lines close the region, they are the limits. You need only the order of the curves between them.",
      definition:
        "- Limits: the given lines, together with a meeting point if there is one.\n" +
        "- If the lower curve is below the axis, top minus bottom still works.\n" +
        "- Subtracting a negative function adds.",
      formula: {
        label: "Height of a strip",
        latex: "h(x)=y_{\\text{top}}-y_{\\text{bottom}}",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=x^2+1\\) and \\(y=-x\\) from \\(x=0\\) to \\(x=3\\).",
        steps: [
          "\\(\\displaystyle\\int_0^3(x^2+1+x)\\,dx=9+3+\\dfrac92\\).",
        ],
        answer: "\\(\\dfrac{33}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=e^x\\) and \\(y=x\\) from \\(x=0\\) to \\(x=1\\).",
        steps: [
          "\\((e-1)-\\dfrac12\\).",
        ],
        answer: "\\(e-\\dfrac32\\)",
      },
      practiceSet: [
        { prompt: "\\(y=5\\) and \\(y=2\\) from 0 to 4?", answer: "12" },
        { prompt: "\\(y=x\\) and \\(y=-x\\) from 0 to 3?", answer: "9" },
        { prompt: "\\(y=x^2\\) and \\(y=0\\) from 1 to 2?", answer: "\\(\\dfrac73\\)" },
        { prompt: "\\(y=x+1\\) and \\(y=x\\) from 2 to 7?", answer: "5" },
      ],
      pyqExampleId: "939911b9-b38e-41ac-80e3-ee97b2bc2cf6",
      traps: [
        {
          title: "Minus a negative",
          body: "Top \\(\\sqrt x\\) and bottom \\(-x\\) give \\(\\sqrt x+x\\). With \\(\\sqrt x-x\\) the answer comes out as a negative number.",
        },
        {
          title: "Do they cross?",
          body: "\\(x^2+2=x\\) has no real solution, so the curves never meet and the order does not change. Check this before you integrate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemai-conic",
      name: "Circle and ellipse",
      intuition:
        "The areas of a circle and an ellipse are known. A chord cuts off a triangle, so the region is a sector or a quarter minus a triangle.",
      definition:
        "- Circle: \\(\\pi r^2\\). Ellipse \\(\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1\\): \\(\\pi ab\\).\n" +
        "- \\(x=a\\cos\\theta\\), \\(y=b\\sin\\theta\\) is this ellipse.\n" +
        "- Quarter of the ellipse minus the triangle: \\(\\dfrac{\\pi ab}{4}-\\dfrac{ab}{2}\\).\n" +
        "- Segment of a circle beyond a chord at distance \\(d\\): \\(r^2\\cos^{-1}\\dfrac dr-d\\sqrt{r^2-d^2}\\).",
      formula: {
        label: "Segment of a circle",
        latex: "r^2\\cos^{-1}\\dfrac dr-d\\sqrt{r^2-d^2}",
      },
      authoredExample: {
        prompt: "Find the smaller area cut from \\(x^2+y^2=16\\) by \\(x=2\\).",
        steps: [
          "\\(r=4\\), \\(d=2\\): \\(16\\cos^{-1}\\dfrac12-2\\sqrt{12}\\).",
        ],
        answer: "\\(\\dfrac{16\\pi}{3}-4\\sqrt3\\)",
      },
      selfCheckExample: {
        prompt: "Find the area in the first quadrant between \\(x^2+y^2=16\\) and the chord from \\((4,0)\\) to \\((0,4)\\).",
        steps: [
          "Quarter circle \\(4\\pi\\), triangle 8.",
        ],
        answer: "\\(4\\pi-8\\)",
      },
      practiceSet: [
        { prompt: "Area of \\(\\dfrac{x^2}{49}+\\dfrac{y^2}{4}=1\\)?", answer: "\\(14\\pi\\)" },
        { prompt: "Area of \\(x^2+y^2=7\\)?", answer: "\\(7\\pi\\)" },
        { prompt: "Upper half of \\(x^2+y^2=36\\)?", answer: "\\(18\\pi\\)" },
        { prompt: "Area of \\(4x^2+y^2=4\\)?", answer: "\\(2\\pi\\)" },
      ],
      pyqExampleId: "6e8abcef-ec89-4de1-9d8d-2f6fe477fe2b",
      traps: [
        {
          title: "Roots, not squares",
          body: "\\(\\dfrac{x^2}{16}+\\dfrac{y^2}{25}=1\\) has \\(a=4\\), \\(b=5\\). The area is \\(20\\pi\\), not \\(400\\pi\\).",
        },
        {
          title: "The whole triangle",
          body: "The chord \\(x=3\\) has length 8, so the triangle at the centre has area \\(\\dfrac12\\cdot8\\cdot3=12\\). With half of the chord you get 6, which is printed.",
        },
        {
          title: "A quarter only",
          body: "In the first quadrant use \\(\\dfrac{\\pi ab}{4}\\). Then subtract the triangle \\(\\dfrac{ab}{2}\\).",
        },
      ],
    },
  ],
};
