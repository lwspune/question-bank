import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AR_SEGMENT_NOTE: SubtopicNote = {
  subtopicName: "Area of a Segment",
  title: "Area of a Segment: Sector Minus Triangle",
  oneLineDefinition:
    "A segment is the region between a chord and its arc; the minor segment's area is the sector's area less the area of the triangle made by the chord and the two radii.",
  whyItMatters:
    "2 questions, both one-mark parts: the formula for the area of a segment (one-line answer, 2024) and a true or false on whether the minor segment is smaller than its sector (2025). The same idea, sector minus triangle, is what any longer segment sum needs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmar-segment",
      name: "Area of the minor and major segment",
      intuition:
        "Draw a chord AB and join A and B to the centre O. The sector OAB is now cut into two parts: the triangle OAB and a thin cap under the arc. That cap is the minor segment, so take the triangle away from the sector.",
      definition:
        "- **Minor segment** = area of sector OAB minus area of triangle OAB.\n" +
        "- In symbols: \\(\\dfrac{\\theta}{360} \\times \\pi r^2-\\tfrac{1}{2} r^2 \\sin\\theta\\).\n" +
        "- At \\(90^\\circ\\) the triangle is right angled with both legs equal to \\(r\\): its area is \\(\\tfrac{1}{2} r^2\\).\n" +
        "- At \\(60^\\circ\\) the triangle is equilateral (two sides are radii and the angle between them is \\(60^\\circ\\)): its area is \\(\\dfrac{\\sqrt{3}}{4} r^2\\).\n" +
        "- **Major segment** = \\(\\pi r^2\\) minus the minor segment.\n" +
        "- Write the answer in cm² and keep the same \\(\\pi\\) and \\(\\sqrt{3}\\) all through the sum.",
      formula: {
        label: "Area of the minor segment",
        latex: "\\frac{\\theta}{360} \\times \\pi r^2-\\frac{1}{2} r^2 \\sin\\theta",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "angle the chord makes at the centre, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 8 cm makes a right angle at the centre. Find the areas of the minor and the major segment. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Given: \\(r = 8\\) cm, \\(\\theta = 90^\\circ\\).",
          "Sector: \\(\\tfrac{1}{4} \\times 3.14 \\times 64 = 50.24\\) cm².",
          "Triangle OAB: \\(\\tfrac{1}{2} \\times 8 \\times 8 = 32\\) cm².",
          "Minor segment: \\(50.24-32 = 18.24\\) cm².",
          "Circle: \\(3.14 \\times 64 = 200.96\\) cm², so major segment \\(= 200.96-18.24 = 182.72\\) cm².",
        ],
        answer: "18.24 cm² and 182.72 cm²",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 14 cm makes an angle of \\(60^\\circ\\) at the centre. Find the area of the minor segment. (Use \\(\\pi = \\dfrac{22}{7}\\), \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "Sector: \\(\\dfrac{1}{6} \\times \\dfrac{22}{7} \\times 196 = \\dfrac{308}{3} \\approx 102.67\\) cm².",
          "Equilateral triangle: \\(\\dfrac{1.73}{4} \\times 196 = 1.73 \\times 49 = 84.77\\) cm².",
          "Minor segment: \\(102.67-84.77\\).",
        ],
        answer: "about 17.90 cm²",
      },
      practiceSet: [
        { prompt: "A chord of a circle of radius 20 cm makes \\(90^\\circ\\) at the centre. Find the minor segment. (Use \\(\\pi = 3.14\\).)", answer: "\\(314-200 = 114\\) cm²" },
        { prompt: "For a circle of radius 20 cm whose minor segment is 114 cm², find the major segment. (Use \\(\\pi = 3.14\\).)", answer: "\\(1256-114 = 1142\\) cm²" },
        { prompt: "A chord of a circle of radius 30 cm makes \\(60^\\circ\\) at the centre. Find the minor segment. (Use \\(\\pi = 3.14\\), \\(\\sqrt{3} = 1.73\\).)", answer: "\\(471-389.25 = 81.75\\) cm²" },
      ],
      pyqExampleId: "fc955a1e-6a5f-48ba-af6a-cf8a417b30e4",
      traps: [
        {
          title: "Taking the sector away for the major segment",
          body: "The major segment is the circle minus the minor SEGMENT. If you take away the minor sector instead, the triangle goes missing and the answer is too small.",
        },
        {
          title: "Equilateral only at 60°",
          body: "The triangle OAB is equilateral only when the angle at the centre is \\(60^\\circ\\). At \\(90^\\circ\\) it is a right triangle with area \\(\\tfrac{1}{2} r^2\\).",
        },
        {
          title: "Mixing values of π",
          body: "If the question says \\(\\pi = 3.14\\), use 3.14 for the sector and for the circle. Using \\(\\tfrac{22}{7}\\) in one line and 3.14 in the next gives a wrong final figure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmar-regions",
      name: "Sector, segment, minor and major",
      intuition:
        "Two radii cut a circle into two sectors; one chord cuts it into two segments. The smaller piece is called minor and the larger one major.",
      definition:
        "- A **sector** is bounded by two radii and an arc. A **segment** is bounded by a chord and an arc.\n" +
        "- When a question says only sector or segment, it means the **minor** one.\n" +
        "- The minor segment sits inside the minor sector, so it is always the smaller of the two.",
      table: {
        columns: ["Region", "Bounded by", "Area"],
        rows: [
          { cells: ["Minor sector", "two radii and the shorter arc", "\\(\\dfrac{\\theta}{360} \\times \\pi r^2\\)"] },
          { cells: ["Major sector", "two radii and the longer arc", "\\(\\pi r^2\\) minus the minor sector"] },
          {
            cells: ["Minor segment", "a chord and the shorter arc", "minor sector minus triangle OAB"],
            noteAmber: "Board 2025 asked: true or false, the minor segment has less area than its sector. True, because the triangle has been taken away.",
            pyqExampleId: "37fdb414-b744-44ad-8d23-4612176dfa57",
          },
          { cells: ["Major segment", "a chord and the longer arc", "\\(\\pi r^2\\) minus the minor segment"] },
        ],
      },
      practiceSet: [
        { prompt: "What bounds a segment of a circle?", answer: "A chord and an arc" },
        { prompt: "True or false: the area of a major sector is \\(\\pi r^2\\) minus the area of the minor sector.", answer: "True" },
        { prompt: "True or false: a minor segment has more area than the minor sector it lies in.", answer: "False: the segment is the sector less a triangle" },
      ],
      pyqExampleId: "37fdb414-b744-44ad-8d23-4612176dfa57",
      traps: [
        {
          title: "Sector and segment swapped",
          body: "A sector has two radii as sides; a segment has a chord. A slice of pizza is a sector; the piece cut off by one straight cut across the pizza is a segment.",
        },
      ],
    },
  ],
};
