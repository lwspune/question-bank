import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AR_SEGMENT_NOTE: SubtopicNote = {
  subtopicName: "Area of a Segment",
  title: "Segments: Area, Perimeter and Designs",
  oneLineDefinition:
    "A segment is the part of a circle between a chord and its arc; its area is the sector's area minus the triangle the two radii make with the chord.",
  whyItMatters:
    "41 questions, thirty-five of them from the board papers. The area of a minor segment was asked every year from 2023 to 2026, a segment's perimeter every year from 2024 to 2026, and squares or rectangles inside a circle from 2023 to 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmar-segment",
      name: "Area of a minor segment",
      intuition:
        "Draw the two radii to the ends of the chord. The sector they make is the segment plus a triangle, so the segment is what is left when the triangle is taken away from the sector.",
      definition:
        "- Minor segment \\(=\\) sector \\(-\\) triangle OAB.\n" +
        "- At \\(60^\\circ\\) the triangle is **equilateral**: area \\(\\dfrac{\\sqrt{3}}{4} r^2\\), and the chord equals \\(r\\).\n" +
        "- At \\(90^\\circ\\) it is **right-angled**: area \\(\\dfrac{1}{2} r^2\\).\n" +
        "- At \\(120^\\circ\\) the perpendicular from O to the chord is \\(\\dfrac{r}{2}\\) and the chord is \\(r\\sqrt{3}\\): area \\(\\dfrac{\\sqrt{3}}{4} r^2\\).\n" +
        "- Major segment \\(= \\pi r^2 -\\) minor segment.",
      formula: {
        label: "Minor segment",
        latex: "\\text{segment} = \\frac{\\theta}{360} \\pi r^2 - \\text{area of } \\triangle OAB",
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 12 cm subtends \\(60^\\circ\\) at the centre. Find the area of the minor segment. (Use \\(\\pi = 3.14\\), \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "Sector \\(= \\dfrac{1}{6} \\times 3.14 \\times 144 = 75.36\\) cm².",
          "Equilateral triangle \\(= \\dfrac{1.73}{4} \\times 144 = 62.28\\) cm².",
          "Segment \\(= 75.36 - 62.28 = 13.08\\) cm².",
        ],
        answer: "13.08 cm²",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 6 cm subtends a right angle at the centre. Find the minor segment's area. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Sector 28.26 cm², triangle 18 cm².",
        ],
        answer: "10.26 cm²",
      },
      practiceSet: [
        { prompt: "In the self-check, find the area of the major segment.", answer: "113.04 − 10.26 = 102.78 cm²" },
        { prompt: "A chord of a circle of radius 14 cm subtends \\(90^\\circ\\) at the centre. Find the minor segment's area. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "154 − 98 = 56 cm²" },
        { prompt: "Write the area of a segment of radius r and central angle \\(90^\\circ\\).", answer: "(π/4 − 1/2) r²" },
      ],
      pyqExampleId: "c0007d46-8363-497e-8dd4-17bba2034bb1",
      traps: [
        {
          title: "Stopping at the sector",
          body: "The sector is the segment plus the triangle: for radius 10 cm at 90°, the sector is 78.5 cm² but the segment is 78.5 − 50 = 28.5 cm² (board 2025).",
        },
        {
          title: "Missing that a chord equal to the radius means 60°",
          body: "If the chord equals the radius, triangle OAB is equilateral, so the chord subtends 60° at the centre (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmar-segment-perimeter",
      name: "Perimeter of a segment or a major sector",
      intuition:
        "A perimeter is the length of the boundary. A segment's boundary is its arc and its chord; a sector's is its arc and two radii. Find the chord from the triangle OAB.",
      definition:
        "- Perimeter of a segment \\(=\\) arc \\(+\\) chord.\n" +
        "- Chord at \\(60^\\circ\\): \\(r\\). At \\(90^\\circ\\): \\(r\\sqrt{2}\\). At \\(120^\\circ\\): \\(r\\sqrt{3}\\).\n" +
        "- Perimeter of a major sector \\(=\\) major arc \\(+ 2r\\), with angle \\(360^\\circ - \\theta\\).\n" +
        "- Give lengths in cm or m, not square units.",
      formula: {
        label: "Segment perimeter",
        latex: "P = \\frac{\\theta}{360} \\times 2\\pi r + \\text{chord}",
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 14 cm subtends \\(90^\\circ\\) at the centre. Find the perimeter of the minor segment. (Use \\(\\pi = \\dfrac{22}{7}\\), \\(\\sqrt{2} = 1.414\\).)",
        steps: [
          "Arc \\(= \\dfrac{1}{4} \\times 2 \\times \\dfrac{22}{7} \\times 14 = 22\\) cm.",
          "Chord \\(= 14\\sqrt{2} \\approx 19.80\\) cm.",
          "Perimeter \\(\\approx 22 + 19.80 = 41.80\\) cm.",
        ],
        answer: "(22 + 14√2) cm, about 41.8 cm",
      },
      selfCheckExample: {
        prompt: "A chord of a circle of radius 42 cm subtends \\(60^\\circ\\) at the centre. Find the perimeter of the minor segment. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Arc 44 cm; the chord equals the radius.",
        ],
        answer: "86 cm",
      },
      practiceSet: [
        { prompt: "A chord 10 cm long subtends a right angle at the centre. Find the radius.", answer: "5√2 cm" },
        { prompt: "Find the perimeter of the major sector of a circle of radius 7 cm when the minor sector's angle is \\(90^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "33 + 14 = 47 cm" },
        { prompt: "A chord of a circle of radius 10 cm subtends \\(120^\\circ\\) at the centre. Find its length.", answer: "10√3 cm" },
      ],
      pyqExampleId: "c1afebe5-aabe-4199-8fea-7d0df86ec310",
      traps: [
        {
          title: "Adding the radii to a segment",
          body: "A segment is bounded by the arc and the chord only; the two radii belong to the sector. In 2026 the board asked for a sector's area and a segment's perimeter in one question.",
        },
        {
          title: "Taking the chord at 90° to be the radius",
          body: "At a right angle the chord is the hypotenuse of triangle OAB: radius 10 cm gives a chord of 10√2 cm (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmar-segment-designs",
      name: "Squares, rectangles and designs inside a circle",
      intuition:
        "A square or rectangle drawn inside a circle with all corners on it has the diameter as its diagonal. The rest of the circle is then a set of segments, found as circle minus polygon.",
      definition:
        "- Inscribed rectangle or square: diagonal \\(=\\) diameter \\(2r\\).\n" +
        "- Largest square in a circle: side \\(r\\sqrt{2}\\), area \\(2r^2\\).\n" +
        "- Region between the circle and the polygon \\(= \\pi r^2 -\\) polygon; \\(n\\) equal segments share it equally.\n" +
        "- Equilateral triangle in a circle of radius \\(r\\): side \\(r\\sqrt{3}\\).\n" +
        "- Two perpendicular diameters make four right triangles with legs \\(r\\).",
      formula: {
        label: "Square in a circle",
        latex: "\\text{side} = r\\sqrt{2}, \\qquad \\text{area} = 2r^2",
      },
      authoredExample: {
        prompt: "A rectangle 12 cm by 5 cm is drawn inside a circle with its corners on the circle. Find the area of the circle outside the rectangle. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Diagonal \\(= \\sqrt{144 + 25} = 13\\) cm, so \\(r = 6.5\\) cm.",
          "Circle \\(= 3.14 \\times 42.25 = 132.665\\) cm².",
          "Outside the rectangle \\(= 132.665 - 60 \\approx 72.67\\) cm².",
        ],
        answer: "About 72.67 cm²",
      },
      selfCheckExample: {
        prompt: "A square is drawn inside a circle of radius 7 cm with its corners on the circle. Find the total area of the four segments. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Square \\(= 2 \\times 49 = 98\\) cm².",
        ],
        answer: "154 − 98 = 56 cm²",
      },
      practiceSet: [
        { prompt: "In the self-check, find the area of one segment.", answer: "14 cm²" },
        { prompt: "Find the side of the largest square that fits in a circle of radius 20 cm.", answer: "20√2 cm" },
        { prompt: "An equilateral triangle is drawn in a circle of radius 6 cm with its vertices on the circle. Find its side.", answer: "6√3 cm" },
      ],
      pyqExampleId: "64775cd7-90dd-4f9c-a14b-15bfc80e063e",
      traps: [
        {
          title: "Using the diameter as the side",
          body: "In the largest square the diagonal, not the side, is the diameter: a 35 m radius gives a side of 35√2 m, not 70 m (board 2025 case study).",
        },
        {
          title: "Forgetting to halve the diagonal",
          body: "An 8 cm by 6 cm rectangle in a circle has diagonal 10 cm, so the radius is 5 cm, not 10 cm (board 2023).",
        },
      ],
    },
  ],
};
