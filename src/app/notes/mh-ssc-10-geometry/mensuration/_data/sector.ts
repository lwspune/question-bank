import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_ME_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of Sector and Segment of a Circle",
  title: "Area of a Sector and of a Segment",
  oneLineDefinition:
    "A sector is the part of a circle between two radii and their arc, with area θ/360 × πr² or half of arc length × radius; a segment is the part between a chord and its arc, the sector minus the triangle.",
  whyItMatters:
    "34 questions, ten of them from board papers. The board asked for a sector's area from its arc length and radius in 2016, 2024 (twice) and 2026, a sector's area and an arc's length as activities in 2025, a sector's angle and arc from its area in 2026, the area of a circle in 2019, and shaded regions made of semicircles (2019) or quarter circles (2020). Segments come from the textbook exercises.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgme-sector-area",
      name: "Area of a sector",
      intuition:
        "A sector is a slice of the circle cut by two radii. Its share of the circle's area is the same as its angle's share of 360°: 90° is a quarter, 180° a half, 60° a sixth.",
      definition:
        "- A **sector** is the part of a circle enclosed by two radii and the arc joining their end points.\n" +
        "- **Minor sector**: enclosed by two radii and their minor arc. **Major sector**: enclosed by two radii and their major arc.\n" +
        "- A sector is named by its centre and its arc, as A(O-PMQ) for the sector with centre O and arc PMQ.\n" +
        "- If the measure of its arc is \\(\\theta\\), area of the sector \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\).\n" +
        "- So \\(\\dfrac{\\text{area of sector}}{\\text{area of circle}} = \\dfrac{\\theta}{360}\\).",
      formula: {
        label: "Area of a sector",
        latex: "A = \\dfrac{\\theta}{360} \\times \\pi r^2",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "measure of the arc of the sector (its central angle)" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a sector of radius 21 cm whose arc measures \\(40^\\circ\\). \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Area of the circle \\(= \\pi r^2 = \\dfrac{22}{7} \\times 21 \\times 21 = 1386\\) sq.cm",
          "\\(A = \\dfrac{40}{360} \\times 1386 = \\dfrac{1386}{9}\\)",
          "\\(= 154\\) sq.cm",
        ],
        answer: "154 sq.cm",
      },
      selfCheckExample: {
        prompt: "In a circle of radius 6 cm, find the area of the sector whose arc measures \\(120^\\circ\\). \\((\\pi = 3.14)\\)",
        steps: [
          "\\(A = \\dfrac{120}{360} \\times 3.14 \\times 6^2\\)",
          "\\(= \\dfrac{1}{3} \\times 3.14 \\times 36 = 37.68\\) sq.cm",
        ],
        answer: "37.68 sq.cm",
      },
      practiceSet: [
        { prompt: "Find the area of a sector of radius 14 cm and angle \\(45^\\circ\\). \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "\\(\\dfrac{1}{8} \\times 616 = 77\\) sq.cm" },
        { prompt: "Find the area of a semicircle of radius 21 cm. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "\\(\\dfrac{1}{2} \\times 1386 = 693\\) sq.cm" },
        { prompt: "At each corner of a square of side 8 cm a quarter circle of radius 4 cm is drawn. Find the area of the square outside the four quarter circles. \\((\\pi = 3.14)\\)", answer: "\\(64 - 3.14 \\times 16 = 64 - 50.24 = 13.76\\) sq.cm" },
      ],
      pyqExampleId: "c7a92ab8-ebe0-46a3-aa5c-59aec7e3f4e8",
      traps: [
        {
          title: "Semicircle on a diameter",
          body: "A semicircle drawn on a diameter \\(d\\) has radius \\(\\dfrac{d}{2}\\) and area \\(\\dfrac{1}{2}\\pi \\left(\\dfrac{d}{2}\\right)^2\\). Using \\(d\\) as the radius makes it four times too big (board 2019).",
        },
        {
          title: "Four quarter circles make one circle",
          body: "Quarter circles at the four corners of a square, each of radius half the side, together make one full circle of that radius. Find one circle's area, not four (board 2020).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-sector-lr",
      name: "Sector area from the arc length",
      intuition:
        "When the arc length and the radius are given and the angle is not, the book's relation skips the angle: the area of a sector is half of arc length times radius.",
      definition:
        "- From \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\) and \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\), we get \\(\\dfrac{\\theta}{360} = \\dfrac{l}{2\\pi r}\\).\n" +
        "- So \\(A = \\dfrac{l}{2\\pi r} \\times \\pi r^2 = \\dfrac{1}{2}lr\\).\n" +
        "- **Area of a sector** \\(= \\dfrac{\\text{length of the arc} \\times \\text{radius}}{2}\\).\n" +
        "- Perimeter of a sector \\(= l + 2r\\), so \\(l = \\text{perimeter} - 2r\\).",
      formula: {
        label: "Sector area from its arc",
        latex: "A = \\dfrac{l \\times r}{2}",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the arc" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "The perimeter of a sector of radius 5 cm is 26 cm. Find the area of the sector.",
        steps: [
          "\\(l + 2r = 26\\), so \\(l = 26 - 10 = 16\\) cm",
          "\\(A = \\dfrac{l \\times r}{2} = \\dfrac{16 \\times 5}{2}\\)",
          "\\(= 40\\) sq.cm",
        ],
        answer: "40 sq.cm",
      },
      selfCheckExample: {
        prompt: "The area of a sector of radius 6 cm is 45 sq.cm. Find the length of its arc.",
        steps: [
          "\\(A = \\dfrac{l \\times r}{2}\\), so \\(45 = \\dfrac{l \\times 6}{2} = 3l\\)",
          "\\(l = 15\\) cm",
        ],
        answer: "15 cm",
      },
      practiceSet: [
        { prompt: "A sector has arc length 12 cm and area 54 sq.cm. Find its radius.", answer: "\\(r = \\dfrac{2 \\times 54}{12} = 9\\) cm" },
        { prompt: "Find the area of a sector of radius 6 cm whose perimeter is 20 cm.", answer: "\\(l = 8\\) cm, \\(A = \\dfrac{8 \\times 6}{2} = 24\\) sq.cm" },
        { prompt: "A sector has arc length 22 cm and radius 7 cm. Show that it is half of its circle. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "Sector \\(= \\dfrac{22 \\times 7}{2} = 77\\) sq.cm and circle \\(= 154\\) sq.cm, so it is half" },
      ],
      pyqExampleId: "ac0b48d5-71c3-42f0-8265-b93b8b868934",
      traps: [
        {
          title: "Forgetting the half",
          body: "Area of a sector is \\(\\dfrac{l \\times r}{2}\\), not \\(l \\times r\\). Leaving out the 2 doubles the answer.",
        },
        {
          title: "Perimeter used as the arc",
          body: "A sector's perimeter includes the two radii. Take \\(2r\\) away from the perimeter to get the arc before using \\(\\dfrac{l \\times r}{2}\\) (textbook Practice set 7.3).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-sector-reverse",
      name: "Finding the angle, the radius or the major sector",
      intuition:
        "The sector formula has three quantities in it: the area, the angle and the radius. Given any two, find the third. The major sector is simply the rest of the circle.",
      definition:
        "- Given the area of a sector and the radius: \\(\\dfrac{\\theta}{360} = \\dfrac{A}{\\pi r^2}\\), then multiply by 360 to get \\(\\theta\\).\n" +
        "- Given the area and the angle: \\(r^2 = \\dfrac{A \\times 360}{\\theta \\times \\pi}\\), then take the square root.\n" +
        "- **Major sector** \\(=\\) area of the circle \\(-\\) area of the minor sector.\n" +
        "- Once \\(\\theta\\) is known, the arc length follows from \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).",
      formula: {
        label: "Angle from the area",
        latex: "\\dfrac{\\theta}{360} = \\dfrac{A}{\\pi r^2}",
      },
      authoredExample: {
        prompt: "A sector of a circle of radius 21 cm has area 231 sq.cm. Find its angle and the area of the major sector. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Area of the circle \\(= \\dfrac{22}{7} \\times 21 \\times 21 = 1386\\) sq.cm",
          "\\(\\dfrac{\\theta}{360} = \\dfrac{231}{1386} = \\dfrac{1}{6}\\), so \\(\\theta = 60^\\circ\\)",
          "Major sector \\(= 1386 - 231 = 1155\\) sq.cm",
        ],
        answer: "60° and 1155 sq.cm",
      },
      selfCheckExample: {
        prompt: "The area of a minor sector is 18.84 sq.cm and its angle is \\(60^\\circ\\). Find the radius. \\((\\pi = 3.14)\\)",
        steps: [
          "\\(\\dfrac{60}{360} \\times 3.14 \\times r^2 = 18.84\\)",
          "\\(r^2 = \\dfrac{18.84 \\times 6}{3.14} = 36\\)",
          "\\(r = 6\\) cm",
        ],
        answer: "6 cm",
      },
      practiceSet: [
        { prompt: "The radius of a circle is 20 cm and a minor sector has area 314 sq.cm. Find the area of the major sector. \\((\\pi = 3.14)\\)", answer: "\\(1256 - 314 = 942\\) sq.cm" },
        { prompt: "The area of a sector of radius 3 cm is \\(3\\pi\\) sq.cm. Find its angle.", answer: "\\(\\dfrac{3\\pi}{9\\pi} = \\dfrac{1}{3}\\), so \\(\\theta = 120^\\circ\\)" },
        { prompt: "A sector of radius 10 cm has angle \\(72^\\circ\\). Find the length of its arc. \\((\\pi = 3.14)\\)", answer: "\\(\\dfrac{1}{5} \\times 62.8 = 12.56\\) cm" },
      ],
      pyqExampleId: "d7b61ec7-dce1-4d2e-b7e8-6e9d1ee6e075",
      traps: [
        {
          title: "Stopping at the fraction",
          body: "\\(\\dfrac{\\theta}{360} = \\dfrac{1}{6}\\) is not the answer. Multiply by 360 and state \\(\\theta = 60^\\circ\\) with the degree sign.",
        },
        {
          title: "Major sector from the minor one",
          body: "The major sector is the rest of the circle: subtract the minor sector from \\(\\pi r^2\\) of the same circle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-segment",
      name: "Area of a segment",
      intuition:
        "A chord cuts a sector into a triangle and a thin cap. The cap is the segment, so its area is the sector minus the triangle.",
      definition:
        "- A **segment** is the region bounded by a chord and its arc.\n" +
        "- **Minor segment**: chord and minor arc. **Major segment**: chord and major arc. A segment formed by a diameter is a **semicircular segment**.\n" +
        "- A(minor segment) \\(=\\) A(sector) \\(-\\) A(triangle formed by the two radii and the chord).\n" +
        "- A(triangle) \\(= \\dfrac{1}{2}r^2 \\sin\\theta\\), so A(segment) \\(= r^2\\left[\\dfrac{\\pi\\theta}{360} - \\dfrac{\\sin\\theta}{2}\\right]\\). The book uses this when \\(\\theta \\le 90^\\circ\\).\n" +
        "- When \\(\\theta = 90^\\circ\\), the triangle is right-angled with area \\(\\dfrac{1}{2}r^2\\).\n" +
        "- A(major segment) \\(=\\) A(circle) \\(-\\) A(minor segment).",
      formula: {
        label: "Area of a minor segment",
        latex: "\\text{A(segment)} = \\dfrac{\\theta}{360} \\times \\pi r^2 - \\dfrac{1}{2}r^2 \\sin\\theta",
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 8 cm subtends a right angle at the centre. Find the areas of the minor and the major segments. \\((\\pi = 3.14)\\)",
        steps: [
          "A(sector) \\(= \\dfrac{90}{360} \\times 3.14 \\times 64 = 50.24\\) sq.cm",
          "A(triangle) \\(= \\dfrac{1}{2} \\times 8 \\times 8 = 32\\) sq.cm",
          "A(minor segment) \\(= 50.24 - 32 = 18.24\\) sq.cm",
          "A(circle) \\(= 3.14 \\times 64 = 200.96\\) sq.cm",
          "A(major segment) \\(= 200.96 - 18.24 = 182.72\\) sq.cm",
        ],
        answer: "18.24 sq.cm and 182.72 sq.cm",
      },
      selfCheckExample: {
        prompt: "In a circle of radius 6 cm, a chord subtends \\(30^\\circ\\) at the centre. Find the area of the minor segment. \\((\\pi = 3.14)\\)",
        steps: [
          "A(sector) \\(= \\dfrac{30}{360} \\times 3.14 \\times 36 = 9.42\\) sq.cm",
          "A(triangle) \\(= \\dfrac{1}{2} \\times 36 \\times \\sin 30^\\circ = \\dfrac{1}{2} \\times 36 \\times \\dfrac{1}{2} = 9\\) sq.cm",
          "A(segment) \\(= 9.42 - 9 = 0.42\\) sq.cm",
        ],
        answer: "0.42 sq.cm",
      },
      practiceSet: [
        { prompt: "A chord of a circle of radius 4 cm subtends a right angle at the centre. Find the area of the minor segment. \\((\\pi = 3.14)\\)", answer: "\\(12.56 - 8 = 4.56\\) sq.cm" },
        { prompt: "The area of a circle is 314 sq.cm and a minor segment of it has area 28.5 sq.cm. Find the area of the major segment.", answer: "\\(314 - 28.5 = 285.5\\) sq.cm" },
        { prompt: "A chord of a circle of radius 4 cm subtends \\(30^\\circ\\) at the centre. Find the area of the triangle formed by the chord and the two radii.", answer: "\\(\\dfrac{1}{2} \\times 16 \\times \\dfrac{1}{2} = 4\\) sq.cm" },
      ],
      pyqExampleId: "0c631670-625e-4f92-8fea-2c0137a08344",
      traps: [
        {
          title: "Stopping at the sector",
          body: "The segment is the sector minus the triangle. Giving the sector's area answers a different question.",
        },
        {
          title: "Using the given value of a root",
          body: "Use \\(\\sin 30^\\circ = \\dfrac{1}{2}\\), \\(\\sin 90^\\circ = 1\\), and the value of \\(\\sqrt{3}\\) printed in the question; a different value changes the last decimal places.",
        },
        {
          title: "An angle above 90° at the centre",
          body: "For a chord whose angle at the centre is more than \\(90^\\circ\\), find the triangle as \\(\\dfrac{1}{2} \\times\\) chord \\(\\times\\) its distance from the centre (textbook Problem set 7: a chord 4 cm from the centre of a circle of radius 8 cm).",
        },
      ],
    },
  ],
};
