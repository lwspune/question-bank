import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AR_SEGMENT_NOTE: SubtopicNote = {
  subtopicName: "Area of a Segment",
  title: "Area of a Segment: the Sector Less the Triangle",
  oneLineDefinition:
    "A segment is the part of a circle cut off by a chord; the minor segment is the sector on that chord with the triangle formed by the chord and the two radii taken away.",
  whyItMatters:
    "2 questions, and both are the same written sum: the minor segment cut off by a chord that makes 60° at the centre, set in 2025 and again as the OR choice of a 2026 question. Learn the two steps once, sector first and then the triangle, and this sum is safe marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmar-segment",
      name: "Minor and major segment",
      intuition:
        "Join the ends of the chord to the centre. The slice you get is a sector, and the chord splits it into two parts: a triangle with its corner at the centre, and a thin curved cap. The cap is the minor segment. So find the sector and take the triangle away.",
      definition:
        "- **Minor segment** = area of sector OAPB minus area of triangle OAB.\n" +
        "- **Major segment** = area of the circle minus the minor segment.\n" +
        "- A segment is bounded by a chord and an arc; a sector is bounded by two radii and an arc. When a question says only segment or sector, it means the minor one.\n" +
        "- Lay the answer out in three lines: the sector, the triangle, then the difference with its unit (cm²).",
      formula: {
        label: "Area of the minor segment",
        latex: "\\text{segment } APB = \\frac{\\theta}{360} \\times \\pi r^2 - \\text{area of } \\triangle OAB",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "angle the chord makes at the centre, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "A chord AB of a circle of radius 12 cm makes a right angle at the centre O. Find the area of the minor segment. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Given: \\(r = 12\\) cm, \\(\\angle AOB = 90^\\circ\\).",
          "Sector: \\(\\dfrac{90}{360} \\times 3.14 \\times 144 = 113.04\\) cm².",
          "Triangle OAB is right-angled at O with both legs 12 cm: \\(\\tfrac{1}{2} \\times 12 \\times 12 = 72\\) cm².",
          "Minor segment: \\(113.04 - 72 = 41.04\\) cm².",
        ],
        answer: "41.04 cm²",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 14 cm makes a right angle at the centre. Find the area of the MAJOR segment. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Circle: \\(\\dfrac{22}{7} \\times 196 = 616\\) cm². Quadrant: \\(616 \\div 4 = 154\\) cm².",
          "Triangle: \\(\\tfrac{1}{2} \\times 14 \\times 14 = 98\\) cm², so the minor segment is \\(154 - 98 = 56\\) cm².",
          "Major segment: \\(616 - 56\\).",
        ],
        answer: "560 cm²",
      },
      practiceSet: [
        { prompt: "What two lines bound a segment of a circle?", answer: "A chord and an arc" },
        { prompt: "True or false: the minor segment of a circle has less area than the minor sector on the same chord.", answer: "True. The segment is the sector with a triangle taken away." },
        { prompt: "In a circle of radius 16 cm the minor segment is 72.96 cm². Find the major segment. (Use \\(\\pi = 3.14\\).)", answer: "Circle \\(= 3.14 \\times 256 = 803.84\\) cm², so the major segment is \\(803.84 - 72.96 = 730.88\\) cm²" },
      ],
      pyqExampleId: "fab75fdc-405a-4bbc-83ce-0628a1efb0c6",
      traps: [
        {
          title: "Stopping at the sector",
          body: "The sector is only the first line of the answer. The question asks for the segment, so the triangle must be taken away before you write the final answer.",
        },
        {
          title: "Taking the minor sector from the circle",
          body: "Circle minus the minor SECTOR is the major sector, not the major segment. For the major segment, take the minor segment away from the circle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmar-triangle",
      name: "The triangle at the centre: at 60°, 90° and 120°",
      intuition:
        "The triangle OAB has two sides that are radii, so it is always isosceles. Its area depends on the angle between those radii, and the board picks angles that make the triangle easy: a right triangle, an equilateral one, or one split by a perpendicular.",
      definition:
        "- **At \\(90^\\circ\\):** a right triangle with both legs \\(r\\), area \\(\\tfrac{1}{2} r^2\\).\n" +
        "- **At \\(60^\\circ\\):** OA = OB, so the two base angles are equal, each \\(\\dfrac{180^\\circ - 60^\\circ}{2} = 60^\\circ\\). All angles are \\(60^\\circ\\), so the triangle is equilateral with side \\(r\\): area \\(\\dfrac{\\sqrt{3}}{4} r^2\\).\n" +
        "- **At \\(120^\\circ\\):** draw OM perpendicular to AB. It halves the angle, so \\(\\angle AOM = 60^\\circ\\), \\(OM = r\\cos 60^\\circ = \\dfrac{r}{2}\\) and \\(AM = r\\sin 60^\\circ\\), so \\(AB = \\sqrt{3}\\,r\\). Area \\(= \\tfrac{1}{2} \\times AB \\times OM\\).\n" +
        "- Use the value of \\(\\sqrt{3}\\) the question gives (often 1.73), and the same value all through.",
      formula: {
        label: "Equilateral triangle of side r",
        latex: "\\text{area} = \\frac{\\sqrt{3}}{4} r^2",
      },
      authoredExample: {
        prompt: "A chord AB of a circle of radius 8 cm makes an angle of \\(60^\\circ\\) at the centre O. Find the area of triangle OAB. (Use \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "OA = OB = 8 cm and \\(\\angle AOB = 60^\\circ\\), so each base angle is \\(60^\\circ\\) and triangle OAB is equilateral with side 8 cm.",
          "Area \\(= \\dfrac{\\sqrt{3}}{4} \\times 8^2 = \\dfrac{1.73 \\times 64}{4} = 1.73 \\times 16\\).",
        ],
        answer: "27.68 cm²",
      },
      selfCheckExample: {
        prompt: "A chord AB of a circle of radius 6 cm makes an angle of \\(120^\\circ\\) at the centre O. Find the area of triangle OAB. (Use \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "Draw \\(OM \\perp AB\\). Then \\(\\angle AOM = 60^\\circ\\).",
          "\\(OM = 6\\cos 60^\\circ = 3\\) cm and \\(AM = 6\\sin 60^\\circ = 3\\sqrt{3}\\) cm, so \\(AB = 6\\sqrt{3}\\) cm.",
          "Area \\(= \\tfrac{1}{2} \\times 6\\sqrt{3} \\times 3 = 9\\sqrt{3} = 9 \\times 1.73\\).",
        ],
        answer: "\\(9\\sqrt{3}\\) cm², about 15.57 cm²",
      },
      practiceSet: [
        { prompt: "A chord of a circle of radius 4 cm makes \\(90^\\circ\\) at the centre O. Find the area of triangle OAB.", answer: "\\(\\tfrac{1}{2} \\times 4 \\times 4 = 8\\) cm²" },
        { prompt: "A chord of a circle of radius 10 cm makes \\(60^\\circ\\) at the centre. How long is the chord?", answer: "10 cm, because the triangle is equilateral" },
        { prompt: "Why is triangle OAB equilateral when \\(\\angle AOB = 60^\\circ\\)?", answer: "OA = OB (radii), so the base angles are equal, each \\(60^\\circ\\). A triangle with all angles \\(60^\\circ\\) is equilateral." },
      ],
      pyqExampleId: "91bbcbe4-2e47-4090-8e1a-a5e367168e18",
      traps: [
        {
          title: "Calling every triangle at the centre equilateral",
          body: "Triangle OAB is equilateral only when the angle at the centre is \\(60^\\circ\\). At \\(90^\\circ\\) it is a right triangle with area \\(\\tfrac{1}{2} r^2\\).",
        },
        {
          title: "Leaving out the reason it is equilateral",
          body: "Write the step: OA = OB (radii) and the angle between them is \\(60^\\circ\\), so the triangle is equilateral. The formula \\(\\dfrac{\\sqrt{3}}{4} r^2\\) with no reason can lose the step mark.",
        },
        {
          title: "Rounding the sector before taking away",
          body: "Keep the sector as an exact value (or to two decimal places) until the last subtraction. Rounding the sector to a whole number first can change the segment's answer in the first decimal place.",
        },
      ],
    },
  ],
};
