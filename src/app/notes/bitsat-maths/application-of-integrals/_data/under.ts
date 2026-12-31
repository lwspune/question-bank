import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_AI_UNDER_NOTE: SubtopicNote = {
  subtopicName: "Area under a Curve",
  title: "Area under a Curve",
  oneLineDefinition:
    "Area between a curve and the X-axis, counted as positive, and lines that cut it into parts.",
  whyItMatters:
    "3 questions. Symmetry and a sketch save most of the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmai-signed",
      name: "Area counts both sides of the axis",
      intuition:
        "An integral subtracts the part below the axis. An area adds it.",
      definition:
        "- Area \\(\\displaystyle =\\int_a^b|f(x)|\\,dx\\).\n" +
        "- Split at every point where \\(f\\) changes sign.\n" +
        "- **Symmetry**: find one part and multiply.\n" +
        "- **Parabola** \\(y^2=4ax\\) cut by \\(x=h\\): twice the area above the axis.",
      visualizationSlug: "aoi-area-under-curve-region",
      formula: {
        label: "Area with a modulus",
        latex: "A=\\int_a^b|f(x)|\\,dx",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=\\sin 2x\\) and the X-axis from \\(0\\) to \\(\\pi\\).",
        steps: [
          "It changes sign at \\(\\dfrac\\pi2\\).",
          "Each loop has area \\(1\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y^2=4x\\) and the line \\(x=1\\).",
        steps: [
          "\\(\\displaystyle A=2\\int_0^1 2\\sqrt{x}\\,dx\\).",
        ],
        answer: "\\(\\dfrac83\\)",
      },
      practiceSet: [
        { prompt: "Area under \\(\\sin x\\) from \\(0\\) to \\(\\pi\\)?", answer: "\\(2\\)" },
        { prompt: "Area between \\(y=x\\) and the axis from \\(-1\\) to \\(1\\)?", answer: "\\(1\\)" },
        { prompt: "Area between \\(y=x^3\\) and the axis from \\(-2\\) to \\(2\\)?", answer: "\\(8\\)" },
        { prompt: "Area between \\(y=x-2\\) and the axis from \\(0\\) to \\(4\\)?", answer: "\\(4\\)" },
      ],
      pyqExampleId: "177184a0-c237-41b0-9eb3-a5b03997582b",
      traps: [
        {
          title: "Integral in place of area",
          body: "Over a full period the signed integral can be zero while the area is not.",
        },
        {
          title: "Half of a symmetric region",
          body: "A parabola opening to the right has equal parts above and below the axis. Remember to double.",
        },
        {
          title: "Where the curve starts",
          body: "A region cut off by a vertical line starts at the vertex of the parabola, not at the line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmai-bisect",
      name: "A line that divides an area",
      intuition:
        "Find the whole area first. Then ask the part cut off to be the stated share of it.",
      definition:
        "- Total area by integration.\n" +
        "- Under \\(y=mx\\) from \\(0\\) to \\(a\\): a triangle of area \\(\\dfrac{ma^2}{2}\\).\n" +
        "- **Bisects** means the part is half of the total.\n" +
        "- Check that the line stays inside the region.",
      formula: {
        label: "Triangle under a line",
        latex: "\\int_0^a mx\\,dx=\\dfrac{ma^2}{2}",
      },
      authoredExample: {
        prompt: "\\(y=mx\\) halves the area under \\(y=1+3x^2\\) from \\(x=0\\) to \\(2\\). Find \\(m\\).",
        steps: [
          "Total \\(=2+8=10\\).",
          "Triangle \\(=2m=5\\).",
        ],
        answer: "\\(\\dfrac52\\)",
      },
      selfCheckExample: {
        prompt: "\\(x=c\\) halves the area under \\(y=x\\) from \\(0\\) to \\(4\\). Find \\(c\\).",
        steps: [
          "Total \\(=8\\).",
          "\\(\\dfrac{c^2}{2}=4\\).",
        ],
        answer: "\\(2\\sqrt2\\)",
      },
      practiceSet: [
        { prompt: "Area under \\(y=2x\\) from \\(0\\) to \\(3\\)?", answer: "\\(9\\)" },
        { prompt: "Area under \\(y=mx\\) from \\(0\\) to \\(2\\)?", answer: "\\(2m\\)" },
        { prompt: "Area under \\(y=3x^2\\) from \\(0\\) to \\(2\\)?", answer: "\\(8\\)" },
        { prompt: "Which \\(x=c\\) halves a rectangle from \\(0\\) to \\(6\\)?", answer: "\\(x=3\\)" },
      ],
      pyqExampleId: "80faae28-1819-4512-a4c7-73cde1f8e74b",
      traps: [
        {
          title: "Half forgotten",
          body: "Set the triangle equal to half the total, not to the whole.",
        },
        {
          title: "Wrong upper limit",
          body: "Use the right hand boundary given in the question for both the curve and the line.",
        },
      ],
    },
  ],
};
