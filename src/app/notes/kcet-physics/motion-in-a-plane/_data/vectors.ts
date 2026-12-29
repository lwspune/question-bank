import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Vectors and Displacement",
  title: "Vectors and Displacement",
  oneLineDefinition:
    "The smallest and largest resultant of two vectors, and the straight line between start and end.",
  whyItMatters:
    "2 questions, both from 2024. A displacement is a straight line, whatever the path was.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmp-resultant",
      name: "Resultant and displacement",
      intuition:
        "Two pulls along the same line help each other fully or work against each other fully. At any other angle the result lies between these two cases.",
      definition:
        "- \\(R=\\sqrt{a^2+b^2+2ab\\cos\\theta}\\).\n" +
        "- \\(|a-b|\\le R\\le a+b\\).\n" +
        "- Displacement: the straight line from start to end.\n" +
        "- Arc of angle \\(\\theta\\) on a circle: distance \\(r\\theta\\), displacement \\(2r\\sin\\dfrac\\theta2\\).\n" +
        "- Quarter turn: \\(r\\sqrt2\\). Half turn: \\(2r\\).",
      visualizationSlug: "lmf-resultant-parallelogram",
      formula: {
        label: "Displacement on a circle",
        latex: "d=2r\\sin\\dfrac\\theta2",
      },
      authoredExample: {
        prompt: "A runner covers \\(\\dfrac16\\) of a circular track of radius 60 m. Find the distance and the displacement.",
        steps: [
          "Distance \\(=\\dfrac16\\times2\\pi\\times60=20\\pi\\) m.",
          "\\(\\theta=60^\\circ\\): \\(2\\times60\\times\\sin30^\\circ\\).",
        ],
        answer: "\\(20\\pi\\) m and 60 m",
      },
      selfCheckExample: {
        prompt: "Two forces of 5 N and 12 N act at right angles. Find the resultant.",
        steps: [
          "\\(\\sqrt{25+144}\\).",
        ],
        answer: "13 N",
      },
      practiceSet: [
        { prompt: "Greatest resultant of 7 N and 9 N?", answer: "16 N" },
        { prompt: "Smallest resultant of 7 N and 9 N?", answer: "2 N" },
        { prompt: "Half of a circle of radius 14 m: displacement?", answer: "28 m" },
        { prompt: "Equal forces F at 120°: resultant?", answer: "F" },
      ],
      pyqExampleId: "62839971-918f-4bcd-8551-17104ddeef27",
      traps: [
        {
          title: "Test the two limits",
          body: "For 4 and 8 the resultant lies from 4 to 12, so 3 is impossible. For 3 and 6 the lower limit is exactly 3, and that is allowed.",
        },
        {
          title: "Diameter given",
          body: "80 m is the diameter, so the radius is 40 m. Using 80 as the radius gives \\(120\\pi\\) and \\(80\\sqrt2\\), which were printed.",
        },
        {
          title: "Three quarters or one quarter",
          body: "After \\(\\dfrac34\\) of a turn the runner is a quarter turn away from the start. The displacement is the same as for a quarter turn, \\(r\\sqrt2\\).",
        },
        {
          title: "Distance is never smaller",
          body: "The path is at least as long as the straight line. Here \\(60\\pi\\approx188\\) m and \\(40\\sqrt2\\approx57\\) m.",
        },
      ],
    },
  ],
};
