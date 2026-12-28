import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_LINES_NOTE: SubtopicNote = {
  subtopicName: "Circle: Tangents, Chords and Two Circles",
  title: "Circle: Tangents, Chords and Two Circles",
  oneLineDefinition:
    "Comparing distances from the centre with the radius to handle tangents, chords and circles that meet.",
  whyItMatters:
    "5 questions, 4 of them EASY. All of them come down to the distance from the centre.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-touch",
      name: "The distance from the centre decides",
      intuition:
        "A line touches a circle when its distance from the centre is exactly the radius. Two circles are compared in the same way, using the distance between the centres.",
      definition:
        "- Tangent: \\(\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}=r\\), where \\((x_1,y_1)\\) is the centre.\n" +
        "- A circle touching the \\(x\\)-axis at \\((h,0)\\) has centre \\((h,\\pm r)\\).\n" +
        "- Two circles meet at two points when \\(|r_1-r_2|<d<r_1+r_2\\). They touch when \\(d\\) equals one of these limits.",
      visualizationSlug: "jee-two-circles",
      formula: {
        label: "Tangent condition",
        latex: "\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}=r",
      },
      authoredExample: {
        prompt: "The line \\(3x+4y=k\\) touches the circle with centre \\((1,-1)\\) and radius 2. Find \\(k\\).",
        steps: [
          "\\(\\dfrac{|3-4-k|}{5}=2\\).",
          "\\(|-1-k|=10\\), so \\(k+1=\\pm10\\).",
        ],
        answer: "\\(k=9\\) or \\(k=-11\\)",
      },
      selfCheckExample: {
        prompt: "\\((x+1)^2+y^2=16\\) and \\((x-4)^2+y^2=a^2\\), \\(a>0\\), meet at two points. Find the range of \\(a\\).",
        steps: [
          "\\(d=5\\), so \\(|a-4|<5<a+4\\).",
        ],
        answer: "\\(1<a<9\\)",
      },
      practiceSet: [
        { prompt: "Distance from the origin to \\(5x+12y=26\\)?", answer: "2" },
        { prompt: "A circle touches the \\(x\\)-axis at \\((4,0)\\) and the line \\(y=10\\). Centre and radius?", answer: "\\((4,5)\\) and 5" },
        { prompt: "A circle with centre \\((-3,6)\\) touches the \\(y\\)-axis. Radius?", answer: "3" },
        { prompt: "Radii 4 and 6, centres 10 apart. How do the circles meet?", answer: "They touch externally" },
      ],
      pyqExampleId: "cfc5689f-ce55-4ad9-bb8a-4dec00113275",
      traps: [
        {
          title: "Move everything to one side",
          body: "For \\(x+y=2\\) use \\(x+y-2\\). The distance from \\((-4,0)\\) is \\(\\dfrac{|-4+0-2|}{\\sqrt2}\\), and leaving out the \\(-2\\) gives a smaller radius.",
        },
        {
          title: "Two circles need two limits",
          body: "\\(d<r_1+r_2\\) alone also allows one circle to lie inside the other. The lower limit \\(|r_1-r_2|<d\\) removes that case.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-chord",
      name: "Length of a chord",
      intuition:
        "The perpendicular from the centre cuts a chord in half and makes a right triangle with the radius. For a chord along an axis it is even simpler: find where the circle meets the axis and subtract.",
      definition:
        "- Chord at distance \\(d\\) from the centre: \\(2\\sqrt{r^2-d^2}\\).\n" +
        "- Chord with angle \\(\\theta\\) at the centre: \\(2r\\sin\\dfrac{\\theta}{2}\\).\n" +
        "- Chord cut on the \\(x\\)-axis: put \\(y=0\\). Its length is the difference of the roots, \\(2\\sqrt{g^2-c}\\).",
      visualizationSlug: "jee-chord-length",
      formula: {
        label: "Chord from its distance",
        latex: "\\text{chord}=2\\sqrt{r^2-d^2}",
      },
      authoredExample: {
        prompt: "Find the length that the circle \\(x^2+y^2-4x+6y-12=0\\) cuts on the \\(x\\)-axis.",
        steps: [
          "Put \\(y=0\\): \\(x^2-4x-12=0\\).",
          "\\((x-6)(x+2)=0\\), so the points are \\(x=6\\) and \\(x=-2\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 10 makes an angle of \\(120^\\circ\\) at the centre. Find its length.",
        steps: [
          "\\(2\\cdot10\\cdot\\sin60^\\circ\\).",
        ],
        answer: "\\(10\\sqrt3\\)",
      },
      practiceSet: [
        { prompt: "Radius 5, chord 3 from the centre. Length?", answer: "8" },
        { prompt: "Length cut on the \\(y\\)-axis by \\(x^2+y^2-2x-8y+7=0\\)?", answer: "6" },
        { prompt: "Radius 4, angle \\(90^\\circ\\) at the centre. Chord?", answer: "\\(4\\sqrt2\\)" },
        { prompt: "Longest chord of \\(x^2+y^2=36\\)?", answer: "12" },
      ],
      pyqExampleId: "a815c560-01c7-4f39-b174-388a8173fe1f",
      traps: [
        {
          title: "Difference of the roots, not the sum",
          body: "If the circle meets the axis at \\(6\\) and \\(-2\\), the length is \\(6-(-2)=8\\). Adding the roots gives 4.",
        },
        {
          title: "Halve the angle",
          body: "\\(2r\\sin\\dfrac{\\theta}{2}\\) uses half the angle at the centre. With \\(60^\\circ\\) the triangle is equilateral, so the chord equals the radius.",
        },
      ],
    },
  ],
};
