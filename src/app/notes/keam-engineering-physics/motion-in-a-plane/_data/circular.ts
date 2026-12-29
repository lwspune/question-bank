import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MP_CIRCULAR_NOTE: SubtopicNote = {
  subtopicName: "Uniform Circular Motion",
  title: "Uniform Circular Motion",
  oneLineDefinition:
    "Angular speed, linear speed, and the vectors that change while the speed stays constant.",
  whyItMatters:
    "12 questions: 2 from KEAM Pharmacy and 10 from KEAM Engineering (8 of them EASY). Separate what has a direction from what has not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmp-angular",
      name: "Angular speed and linear speed",
      intuition:
        "Angular speed counts angle per second and does not depend on the radius. Linear speed also needs the radius.",
      definition:
        "- \\(\\omega=\\dfrac{2\\pi}{T}=2\\pi f\\) and \\(v=r\\omega\\).\n" +
        "- Periods of clock hands: second 60 s, minute 3600 s, hour 12 h.\n" +
        "- \\(\\omega\\propto\\dfrac1T\\), so the faster hand has the shorter period.\n" +
        "- At a fixed radius, \\(\\Delta v=r\\,\\Delta\\omega\\).",
      visualizationSlug: "ssc-rigid-rotation",
      formula: {
        label: "Linear and angular speed",
        latex: "v=r\\omega=\\dfrac{2\\pi r}{T}",
      },
      authoredExample: {
        prompt: "Two wheels have radii in the ratio \\(3:2\\), and the first turns once while the second turns 4 times. Find the ratio of their rim speeds.",
        steps: [
          "\\(\\omega_1:\\omega_2=1:4\\).",
          "\\(v_1:v_2=3\\times1:2\\times4\\).",
        ],
        answer: "\\(3:8\\)",
      },
      selfCheckExample: {
        prompt: "A fan turns 300 times a minute. Find its angular speed.",
        steps: [
          "\\(f=5\\) per second, \\(\\omega=2\\pi f\\).",
        ],
        answer: "\\(10\\pi\\) rad/s",
      },
      practiceSet: [
        { prompt: "Angular speed of the minute hand?", answer: "\\(\\dfrac{\\pi}{1800}\\) rad/s" },
        { prompt: "\\(r=0.5\\) m, \\(\\omega=6\\) rad/s: \\(v\\)?", answer: "3 m/s" },
        { prompt: "Same angular speed, radius doubled: linear speed?", answer: "doubled" },
        { prompt: "Angular speed for a period of 4 s?", answer: "\\(\\dfrac\\pi2\\) rad/s" },
      ],
      pyqExampleId: "f8fa8fd7-fe35-4e5e-9b50-d0e8b27b55e7",
      traps: [
        {
          title: "Ratio the wrong way round",
          body: "Read which hand is named first. \\(1:60\\) and \\(60:1\\) are both among the options.",
        },
        {
          title: "Hour hand, not the earth",
          body: "The hour hand turns once in 12 hours. The earth turns once in 24 hours, and this gives the wrong option 24.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmp-change",
      name: "Changing vectors on a circle",
      intuition:
        "Velocity is a vector along the tangent, so its direction turns with the body. This turning is the acceleration towards the centre.",
      definition:
        "- Centripetal acceleration \\(=\\dfrac{v^2}{r}=\\omega^2r\\).\n" +
        "- After turning by \\(\\theta\\): chord \\(=2r\\sin\\dfrac\\theta2\\) and \\(|\\Delta\\vec v|=2v\\sin\\dfrac\\theta2\\).\n" +
        "- Half circle: displacement \\(2r\\), \\(|\\Delta\\vec v|=2v\\).\n" +
        "- Quarter circle: \\(\\sqrt2\\,r\\) and \\(\\sqrt2\\,v\\).\n" +
        "- Speed and kinetic energy stay constant.",
      visualizationSlug: "imat-circular-motion",
      formula: {
        label: "Change in velocity",
        latex: "|\\Delta\\vec v|=2v\\sin\\dfrac\\theta2",
      },
      authoredExample: {
        prompt: "A body moves at 6 m/s on a circle and turns through \\(60^\\circ\\). Find the size of the change in its velocity.",
        steps: [
          "\\(2\\times6\\times\\sin30^\\circ\\).",
        ],
        answer: "6 m/s",
      },
      selfCheckExample: {
        prompt: "A body covers a quarter of a circle of radius 2 m in 1 s at constant speed. Find its average speed and average velocity.",
        steps: [
          "Arc \\(=\\dfrac{2\\pi(2)}{4}=\\pi\\) m. Chord \\(=2\\sqrt2\\) m.",
        ],
        answer: "\\(\\pi\\) m/s and \\(2\\sqrt2\\) m/s",
      },
      practiceSet: [
        { prompt: "\\(v=4\\), \\(r=2\\): acceleration?", answer: "\\(8\\text{ m s}^{-2}\\)" },
        { prompt: "\\(\\omega=3\\), \\(r=2\\): acceleration?", answer: "\\(18\\text{ m s}^{-2}\\)" },
        { prompt: "Change of velocity after a full circle?", answer: "zero" },
        { prompt: "Direction of the acceleration?", answer: "towards the centre" },
      ],
      pyqExampleId: "09dfb5b8-c281-42d6-99fa-52f9a157b755",
      traps: [
        {
          title: "Constant speed is not constant velocity",
          body: "Momentum, velocity and acceleration all change direction. Of the usual options only the speed is constant.",
        },
        {
          title: "Arc or chord",
          body: "Average speed uses the arc. Average velocity uses the chord between the two points.",
        },
        {
          title: "Units of the radius",
          body: "Change centimetres to metres before using \\(\\omega^2r=g\\). With 98 the answer has the wrong power of ten.",
        },
      ],
    },
  ],
};
