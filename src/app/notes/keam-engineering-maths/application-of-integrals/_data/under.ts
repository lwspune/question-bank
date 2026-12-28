import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_AI_UNDER_NOTE: SubtopicNote = {
  subtopicName: "Area Under a Curve",
  title: "Area Under a Curve",
  oneLineDefinition:
    "Area between a graph and the x-axis, for one curve or for a graph made of pieces.",
  whyItMatters:
    "7 questions, 6 of them EASY. Find the points on the axis first, because they are the limits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemai-axis",
      name: "One curve and the axis",
      intuition:
        "The integral adds thin strips of height \\(y\\). If the curve is above the axis, this sum is the area.",
      definition:
        "- Area \\(\\displaystyle =\\int_a^by\\,dx\\) when \\(y\\ge0\\).\n" +
        "- No limits given: solve \\(y=0\\) for them.\n" +
        "- Below the axis the integral is negative. Split at the zero and use positive values.\n" +
        "- A repeated root touches the axis and does not cross it.",
      visualizationSlug: "aoi-area-under-curve-region",
      formula: {
        label: "Area under a curve",
        latex: "\\text{Area}=\\int_a^b|y|\\,dx",
      },
      authoredExample: {
        prompt: "Find the area bounded by \\(y=4-x^2\\) and the \\(x\\)-axis.",
        steps: [
          "\\(y=0\\) at \\(x=\\pm2\\).",
          "\\(\\displaystyle 2\\int_0^2(4-x^2)\\,dx=2\\left(8-\\dfrac83\\right)\\).",
        ],
        answer: "\\(\\dfrac{32}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=x-2\\) and the \\(x\\)-axis from \\(x=0\\) to \\(x=4\\).",
        steps: [
          "Two triangles, one below and one above: \\(2+2\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Under \\(y=x^2\\) from 0 to 3?", answer: "9" },
        { prompt: "Under \\(y=6x\\) from 0 to 2?", answer: "12" },
        { prompt: "Under \\(y=\\sin x\\) from 0 to \\(\\pi\\)?", answer: "2" },
        { prompt: "Under \\(y=e^x\\) from 0 to \\(\\log4\\)?", answer: "3" },
      ],
      pyqExampleId: "dc8c8b6d-fe6e-4d71-916a-d5a4f5d5ac45",
      traps: [
        {
          title: "Signed or real area",
          body: "\\(\\displaystyle\\int_0^4(x-2)\\,dx=0\\), but the area is 4. Always check for a zero inside the limits.",
        },
        {
          title: "Factorise a cubic",
          body: "\\(x^3-8x^2+16x=x(x-4)^2\\). The curve only touches the axis at 4, so the region lies wholly above the axis.",
        },
        {
          title: "Trapezium check",
          body: "For a straight line the region is a triangle or a trapezium. \\(y=x+2\\) from 0 to 1 has parallel sides 2 and 3 and width 1, so the area is \\(\\dfrac52\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemai-pieces",
      name: "Graphs made of pieces",
      intuition:
        "A graph that changes its formula has a corner. Take the area on each side of the corner separately.",
      definition:
        "- Split the integral where the formula changes.\n" +
        "- \\(y=|x-a|\\) makes two triangles with the axis.\n" +
        "- Straight pieces: use \\(\\dfrac12\\times\\) base \\(\\times\\) height.\n" +
        "- Check that both formulas agree at the corner.",
      formula: {
        label: "Split at the corner",
        latex: "\\int_a^cf_1\\,dx+\\int_c^bf_2\\,dx",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=|x-2|\\) and the \\(x\\)-axis from \\(x=0\\) to \\(x=5\\).",
        steps: [
          "Triangles with legs 2 and 3: \\(\\dfrac42+\\dfrac92\\).",
        ],
        answer: "\\(\\dfrac{13}{2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x^2\\) for \\(0\\le x\\le1\\) and \\(f(x)=2-x\\) for \\(1<x\\le2\\). Find the area under the graph.",
        steps: [
          "\\(\\dfrac13+\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac56\\)",
      },
      practiceSet: [
        { prompt: "Under \\(y=|x|\\) from \\(-1\\) to 1?", answer: "1" },
        { prompt: "Triangle with base 8 and height 5?", answer: "20" },
        { prompt: "Under \\(y=3\\) from 1 to 6?", answer: "15" },
        { prompt: "Under \\(y=1-|x|\\), above the axis?", answer: "1" },
      ],
      pyqExampleId: "eb66106c-f6e7-48af-94e2-4fc9833f8f8c",
      traps: [
        {
          title: "Where does it end?",
          body: "\\(6-x\\) meets the axis at \\(x=6\\). The base runs from 0 to 6, not from 0 to 3.",
        },
        {
          title: "Half of the triangle",
          body: "KEAM printed 4.5, the area of one half. The two halves together give 9.",
        },
      ],
    },
  ],
};
