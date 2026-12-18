import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AR_SEGMENT_NOTE: SubtopicNote = {
  subtopicName: "Area of a Segment",
  title: "Area of a Segment: Sector Minus Triangle",
  oneLineDefinition:
    "A segment is the part of a circle between a chord and its arc; its area is the sector's area minus the area of the triangle formed by the chord and the two radii.",
  whyItMatters:
    "7 questions, all written: a chord subtends 60° or 120° at the centre and the area of the minor segment is asked, sometimes with the major segment too. One gives π = 3.14 and √3 = 1.732 to use.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmar-segment",
      name: "Minor and major segments",
      intuition:
        "The chord and the two radii cut the sector into a triangle and a thin cap. Take the triangle away from the sector and the cap, the minor segment, is left. The rest of the circle is the major segment.",
      definition:
        "- **Minor segment** = sector area − area of triangle OAB.\n" +
        "- Triangle area \\(= \\tfrac{1}{2} r^2 \\sin\\theta\\):\n" +
        "- \\(60^\\circ\\): the triangle is equilateral, area \\(\\tfrac{\\sqrt{3}}{4} r^2\\).\n" +
        "- \\(90^\\circ\\): area \\(\\tfrac{1}{2} r^2\\).\n" +
        "- \\(120^\\circ\\): area \\(\\tfrac{\\sqrt{3}}{4} r^2\\) too (drop the perpendicular from O; it splits the triangle into two \\(30^\\circ\\)-\\(60^\\circ\\)-\\(90^\\circ\\) halves).\n" +
        "- **Major segment** = \\(\\pi r^2\\) − minor segment.\n" +
        "- Use the π and √3 the question gives, and keep them the same through the sum.",
      formula: {
        label: "Minor segment",
        latex: "\\frac{\\theta}{360^\\circ}\\pi r^2 - \\frac{1}{2} r^2 \\sin\\theta",
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the areas of the minor and major segments. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Sector: \\(\\tfrac{1}{4} \\times 3.14 \\times 100 = 78.5\\) cm².",
          "Triangle: \\(\\tfrac{1}{2} \\times 10 \\times 10 = 50\\) cm².",
          "Minor segment: \\(78.5 - 50 = 28.5\\) cm².",
          "Major segment: \\(314 - 28.5 = 285.5\\) cm².",
        ],
        answer: "28.5 cm² and 285.5 cm²",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 6 cm subtends \\(60^\\circ\\) at the centre. Find the minor segment. (Use \\(\\pi = 3.14\\), \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "Sector: \\(\\tfrac{1}{6} \\times 3.14 \\times 36 = 18.84\\) cm².",
          "Equilateral triangle: \\(\\tfrac{\\sqrt{3}}{4} \\times 36 = 9 \\times 1.732 = 15.588\\) cm².",
          "\\(18.84 - 15.588\\).",
        ],
        answer: "about 3.25 cm²",
      },
      practiceSet: [
        { prompt: "Radius 28 cm, chord subtending \\(90^\\circ\\). Minor segment? (\\(\\pi = \\tfrac{22}{7}\\))", answer: "616 − 392 = 224 cm²" },
        { prompt: "Radius 21 cm, chord subtending \\(120^\\circ\\). Minor segment? (\\(\\pi = \\tfrac{22}{7}\\), \\(\\sqrt{3} = 1.732\\))", answer: "462 − 190.95 ≈ 271.05 cm²" },
      ],
      pyqExampleId: "45e70443-c543-452a-8ae0-00363c79b9ee",
      traps: [
        {
          title: "Subtracting the sector instead",
          body: "The major segment is the whole circle minus the MINOR SEGMENT, not minus the sector. Subtracting the sector leaves out the triangle.",
        },
        {
          title: "Equilateral formula at 120°",
          body: "At 120° the triangle is not equilateral; its two sides are radii and the chord is longer. Use ½r² sin 120°, which happens to equal (√3/4)r².",
        },
      ],
    },
  ],
};
