import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CN_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Locus, Rotation and Polar Form",
  title: "Locus, Rotation and Polar Form",
  oneLineDefinition:
    "Reading a condition on z as a line or circle, turning points about the origin and using angles.",
  whyItMatters:
    "17 questions, 13 of them EASY. Put z = x + iy for a locus, and use a multiplier for a turn.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcn-locus",
      name: "Lines and circles in the Argand plane",
      intuition:
        "\\(|z-a|\\) is the distance of the point \\(z\\) from the point \\(a\\). Once you read it this way, many conditions can be drawn without algebra.",
      definition:
        "- \\(|z-a|=R\\): circle with centre \\(a\\) and radius \\(R\\).\n" +
        "- \\(|z-a|=|z-b|\\): perpendicular bisector of the segment from \\(a\\) to \\(b\\).\n" +
        "- \\(|z-a|=k|z-b|\\) with \\(k\\ne1\\): a circle. Square both sides.\n" +
        "- \\(|z-a|+|z-b|\\ge|a-b|\\), with equality on the segment.\n" +
        "- For a condition on parts, put \\(z=x+iy\\).",
      visualizationSlug: "cet-modulus-circle",
      formula: {
        label: "Distance between two points",
        latex: "|z-a|=\\sqrt{(x-a_1)^2+(y-a_2)^2}",
      },
      authoredExample: {
        prompt: "\\(|z+9|=3|z+1|\\). Find \\(|z|\\).",
        steps: [
          "\\(x^2+y^2+18x+81=9(x^2+y^2+2x+1)\\).",
          "\\(8(x^2+y^2)=72\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Which line is \\(\\mathrm{Re}\\big((2+i)z\\big)=4\\)?",
        steps: [
          "\\((2+i)(x+iy)\\) has real part \\(2x-y\\).",
        ],
        answer: "\\(2x-y=4\\)",
      },
      practiceSet: [
        { prompt: "Centre and radius of \\(|z+2-5i|=3\\)?", answer: "\\((-2,5)\\) and 3" },
        { prompt: "\\(|z+3|=|z-3|\\) is which line?", answer: "The imaginary axis" },
        { prompt: "Least value of \\(|z-1|+|z-8|\\)?", answer: "7" },
        { prompt: "\\(z\\bar z=25\\) is a circle of radius?", answer: "5" },
      ],
      pyqExampleId: "d6c24c02-31e1-4320-8c8b-654f358e813e",
      traps: [
        {
          title: "Change the sign for the centre",
          body: "\\(|z-1+i|=|z-(1-i)|\\), so the centre is \\((1,-1)\\). KEAM printed \\((-1,1)\\) and \\((1,1)\\) among the options.",
        },
        {
          title: "Bisector of a vertical segment",
          body: "\\(5i\\) and \\(-5i\\) are on the imaginary axis, so the points equally far from them are on the real axis: \\(\\mathrm{Im}(z)=0\\), not \\(\\mathrm{Re}(z)=0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-rotate",
      name: "Rotation and figures",
      intuition:
        "Multiplying by \\(\\cos\\theta+i\\sin\\theta\\) turns a point through \\(\\theta\\) about the origin and does not change its distance. For \\(90^\\circ\\) the multiplier is simply \\(i\\).",
      definition:
        "- Anticlockwise \\(90^\\circ\\): multiply by \\(i\\). Clockwise \\(90^\\circ\\): multiply by \\(-i\\).\n" +
        "- Through any \\(\\theta\\): multiply by \\(\\cos\\theta+i\\sin\\theta\\). For clockwise, use \\(-\\theta\\).\n" +
        "- Side of a figure \\(=|z_1-z_2|\\).\n" +
        "- Square with half-diagonal \\(d\\): area \\(2d^2\\). Equilateral triangle: \\(\\dfrac{\\sqrt3}{4}a^2\\).",
      visualizationSlug: "cet-argand-rotation",
      formula: {
        label: "Turn through an angle",
        latex: "z'=z(\\cos\\theta+i\\sin\\theta)",
      },
      authoredExample: {
        prompt: "The point \\(4-3i\\) is turned through \\(90^\\circ\\) clockwise about the origin. Where does it go?",
        steps: [
          "Multiply by \\(-i\\): \\(-4i+3i^2\\).",
        ],
        answer: "\\(-3-4i\\)",
      },
      selfCheckExample: {
        prompt: "A square has its centre at the origin and one vertex at \\(1+2i\\). Find its area.",
        steps: [
          "Half-diagonal: \\(\\sqrt5\\).",
          "Area \\(2\\cdot5\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "\\(i(5+2i)\\)?", answer: "\\(-2+5i\\)" },
        { prompt: "\\(3\\) turned through \\(180^\\circ\\)?", answer: "\\(-3\\)" },
        { prompt: "Distance between \\(1+i\\) and \\(4+5i\\)?", answer: "5" },
        { prompt: "\\(2i\\) turned \\(90^\\circ\\) anticlockwise?", answer: "\\(-2\\)" },
      ],
      pyqExampleId: "0672eb19-d9bb-40af-bf2c-3f6a240de825",
      traps: [
        {
          title: "Direction of the turn",
          body: "\\(i\\) turns anticlockwise. If the question says clockwise, use \\(-i\\). The two answers are opposite in sign.",
        },
        {
          title: "Diagonal, not side",
          body: "The distance from the centre to a vertex is half the diagonal. Squaring it and stopping gives 9 for the KEAM square, whose area is 18. KEAM printed both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-polar",
      name: "Quotients in polar form",
      intuition:
        "A number divided by its own conjugate has modulus 1 and twice its argument. So only the angle of the numerator is needed.",
      definition:
        "- \\(\\dfrac{\\cos\\theta+i\\sin\\theta}{\\cos\\theta-i\\sin\\theta}=\\cos2\\theta+i\\sin2\\theta\\).\n" +
        "- \\(1+\\cos\\theta+i\\sin\\theta=2\\cos\\dfrac\\theta2\\left(\\cos\\dfrac\\theta2+i\\sin\\dfrac\\theta2\\right)\\).\n" +
        "- With \\(\\sin\\) and \\(\\cos\\) exchanged, write \\(\\sin\\theta=\\cos\\left(\\dfrac\\pi2-\\theta\\right)\\) first.",
      formula: {
        label: "Half-angle form",
        latex: "\\dfrac{1+\\cos\\theta+i\\sin\\theta}{1+\\cos\\theta-i\\sin\\theta}=\\cos\\theta+i\\sin\\theta",
      },
      authoredExample: {
        prompt: "Find the real part of \\(\\dfrac{1+\\sin\\theta+i\\cos\\theta}{1+\\sin\\theta-i\\cos\\theta}\\).",
        steps: [
          "Let \\(\\phi=\\dfrac\\pi2-\\theta\\). The fraction is \\(\\dfrac{1+\\cos\\phi+i\\sin\\phi}{1+\\cos\\phi-i\\sin\\phi}\\).",
          "It equals \\(\\cos\\phi+i\\sin\\phi\\), with real part \\(\\cos\\phi\\).",
        ],
        answer: "\\(\\sin\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{\\cos15^\\circ+i\\sin15^\\circ}{\\cos15^\\circ-i\\sin15^\\circ}\\).",
        steps: [
          "\\(=\\cos30^\\circ+i\\sin30^\\circ\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt3+i}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\((\\cos20^\\circ+i\\sin20^\\circ)(\\cos40^\\circ+i\\sin40^\\circ)\\)?", answer: "\\(\\dfrac{1+i\\sqrt3}{2}\\)" },
        { prompt: "\\(\\dfrac{1}{\\cos\\theta+i\\sin\\theta}\\)?", answer: "\\(\\cos\\theta-i\\sin\\theta\\)" },
        { prompt: "\\((\\cos45^\\circ+i\\sin45^\\circ)^2\\)?", answer: "\\(i\\)" },
        { prompt: "\\(|1+\\cos60^\\circ+i\\sin60^\\circ|\\)?", answer: "\\(\\sqrt3\\)" },
      ],
      pyqExampleId: "adb8642f-ab9d-406b-bd0b-677199b52470",
      traps: [
        {
          title: "The angle doubles",
          body: "\\(\\dfrac{z}{\\bar z}\\) has argument \\(2\\theta\\), not \\(\\theta\\). With the extra 1, the argument of the top is \\(\\dfrac\\theta2\\), and doubling brings back \\(\\theta\\).",
        },
        {
          title: "Conjugate on top turns the other way",
          body: "\\(\\dfrac{\\bar w}{w}\\) has the opposite angle of \\(\\dfrac{w}{\\bar w}\\). The real part is the same and the imaginary part changes sign.",
        },
      ],
    },
  ],
};
