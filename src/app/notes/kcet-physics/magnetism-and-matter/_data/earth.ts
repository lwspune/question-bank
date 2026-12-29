import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MM_EARTH_NOTE: SubtopicNote = {
  subtopicName: "Magnets and the Earth's Field",
  title: "Magnets and the Earth's Field",
  oneLineDefinition:
    "The torque on a magnet in a field, and the parts of the Earth's magnetic field.",
  whyItMatters:
    "3 questions, all EASY. One formula with a sine and one with a cosine.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmm-field",
      name: "Torque on a magnet and the angle of dip",
      intuition:
        "A compass needle turns until it lies along the field, and then nothing twists it. The Earth's field does not lie flat, it points into the ground at an angle. This angle is the dip.",
      definition:
        "- Torque: \\(\\tau=mB\\sin\\theta\\). Zero at \\(0^\\circ\\), greatest at \\(90^\\circ\\).\n" +
        "- Energy: \\(U=-mB\\cos\\theta\\), least at \\(0^\\circ\\).\n" +
        "- Earth: \\(B_H=B\\cos I\\), \\(B_V=B\\sin I\\), \\(\\tan I=\\dfrac{B_V}{B_H}\\).\n" +
        "- Dip: \\(0^\\circ\\) at the magnetic equator, \\(90^\\circ\\) at the poles.\n" +
        "- Charged particles from space are guided to the poles.",
      visualizationSlug: "bar-magnet-field-lines",
      formula: {
        label: "Total field of the Earth",
        latex: "B=\\dfrac{B_H}{\\cos I}",
      },
      authoredExample: {
        prompt: "At a place \\(B_H=0.3\\) G and \\(B_V=0.4\\) G. Find the total field and \\(\\tan I\\).",
        steps: [
          "\\(\\sqrt{0.09+0.16}\\).",
          "\\(\\dfrac{0.4}{0.3}\\).",
        ],
        answer: "0.5 G and \\(\\dfrac43\\)",
      },
      selfCheckExample: {
        prompt: "A magnet of moment \\(2\\ A\\,m^2\\) makes \\(30^\\circ\\) with a field of 0.5 T. Find the torque.",
        steps: [
          "\\(2\\times0.5\\times\\dfrac12\\).",
        ],
        answer: "0.5 N m",
      },
      practiceSet: [
        { prompt: "Dip at the magnetic equator?", answer: "0°" },
        { prompt: "Horizontal field at the magnetic pole?", answer: "Zero" },
        { prompt: "Angle for the greatest torque?", answer: "90°" },
        { prompt: "Dip 60°, B = 0.6 G: horizontal part?", answer: "0.3 G" },
      ],
      pyqExampleId: "3d5f3fea-cf8a-4565-84f3-aa2b7b3b0dee",
      traps: [
        {
          title: "The whole is larger than its part",
          body: "\\(B\\) must be larger than \\(B_H\\). So divide by \\(\\cos45^\\circ\\). \\(\\dfrac3{\\sqrt2}\\times10^{-5}\\) comes from multiplying, and it was printed.",
        },
        {
          title: "Sine, so zero at zero",
          body: "At \\(90^\\circ\\) the torque is greatest. Students who think of the cosine choose it.",
        },
        {
          title: "What proves a field",
          body: "Only the effect on moving charges shows a magnetic field. Iron ore in the ground or the rotation of the Earth is no proof.",
        },
        {
          title: "Two angles with zero torque",
          body: "\\(180^\\circ\\) gives zero torque too, but there the magnet is not stable.",
        },
      ],
    },
  ],
};
