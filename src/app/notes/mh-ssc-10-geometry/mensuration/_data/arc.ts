import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_ME_ARC_NOTE: SubtopicNote = {
  subtopicName: "Circumference of a Circle",
  title: "Circumference and Length of an Arc",
  oneLineDefinition:
    "The circumference of a circle is 2πr, and an arc of measure θ is the fraction θ/360 of it; the perimeter of a sector is its arc plus two radii.",
  whyItMatters:
    "9 questions, one of them from a board paper: the 2017 paper asked for the circumference of a circle. The textbook adds the length of an arc, the perimeter of a sector, the circumference found from an arc, and the radius found from the ratio of circumference to area.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgme-circumference",
      name: "Circumference and radius",
      intuition:
        "The circumference is the distance once round the circle. Every arc length and every sector in this chapter is a fraction of the circumference or of the area, so these two formulas come first.",
      definition:
        "- Circumference of a circle \\(= 2\\pi r\\); area of a circle \\(= \\pi r^2\\).\n" +
        "- Given the circumference \\(C\\), the radius is \\(r = \\dfrac{C}{2\\pi}\\).\n" +
        "- \\(\\dfrac{\\text{circumference}}{\\text{area}} = \\dfrac{2\\pi r}{\\pi r^2} = \\dfrac{2}{r}\\), so the ratio of the two fixes the radius.\n" +
        "- A circumference is a **length** (cm); an area is in sq.cm.",
      formula: {
        label: "Circle",
        latex: "C = 2\\pi r, \\qquad A = \\pi r^2",
      },
      authoredExample: {
        prompt: "The circumference of a circle is 88 cm. Find its radius and its area. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "\\(2\\pi r = 88\\), so \\(r = \\dfrac{88 \\times 7}{2 \\times 22} = 14\\) cm",
          "Area \\(= \\pi r^2 = \\dfrac{22}{7} \\times 14 \\times 14 = 616\\) sq.cm",
        ],
        answer: "Radius 14 cm; area 616 sq.cm",
      },
      selfCheckExample: {
        prompt: "The ratio of the circumference to the area of a circle is 1 : 5. Find its radius.",
        steps: [
          "\\(\\dfrac{2\\pi r}{\\pi r^2} = \\dfrac{2}{r}\\)",
          "\\(\\dfrac{2}{r} = \\dfrac{1}{5}\\), so \\(r = 10\\)",
        ],
        answer: "r = 10 units",
      },
      practiceSet: [
        { prompt: "Find the circumference of a circle of radius 21 cm. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "132 cm" },
        { prompt: "Find the circumference of a circle of diameter 10 cm. \\((\\pi = 3.14)\\)", answer: "\\(3.14 \\times 10 = 31.4\\) cm" },
        { prompt: "The area of a circle is 314 sq.cm. Find its circumference. \\((\\pi = 3.14)\\)", answer: "\\(r^2 = 100\\), \\(r = 10\\); circumference \\(= 62.8\\) cm" },
      ],
      pyqExampleId: "6208c452-56cc-4464-8dce-b8da18f632d2",
      traps: [
        {
          title: "Diameter put into 2πr",
          body: "With a diameter \\(d\\), the circumference is \\(\\pi d\\), the same as \\(2\\pi r\\). Writing \\(2\\pi d\\) doubles the answer.",
        },
        {
          title: "Area unit on a length",
          body: "A circumference or an arc is a length, so its unit is cm, not sq.cm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-arc-length",
      name: "Length of an arc",
      intuition:
        "An arc of measure θ is the same fraction of the circumference as θ is of 360°. Half the angle, half the arc.",
      definition:
        "- If the measure of an arc is \\(\\theta\\), its length is \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).\n" +
        "- So \\(\\dfrac{\\text{length of the arc}}{\\text{circumference}} = \\dfrac{\\theta}{360}\\).\n" +
        "- The **measure** of an arc is an angle in degrees; its **length** is in cm.\n" +
        "- **Perimeter of a sector** \\(=\\) length of its arc \\(+ 2r\\), the two radii.\n" +
        "- From the area of a sector, \\(A = \\dfrac{l \\times r}{2}\\), so \\(l = \\dfrac{2A}{r}\\).",
      formula: {
        label: "Length of an arc",
        latex: "l = \\dfrac{\\theta}{360} \\times 2\\pi r",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "measure of the arc, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the length of an arc of measure \\(60^\\circ\\) in a circle of radius 21 cm. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Circumference \\(= 2 \\times \\dfrac{22}{7} \\times 21 = 132\\) cm",
          "\\(l = \\dfrac{60}{360} \\times 132 = \\dfrac{1}{6} \\times 132 = 22\\) cm",
        ],
        answer: "22 cm",
      },
      selfCheckExample: {
        prompt: "Find the perimeter of a sector of radius 14 cm whose arc measures \\(45^\\circ\\). \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "Arc \\(= \\dfrac{45}{360} \\times 2 \\times \\dfrac{22}{7} \\times 14 = \\dfrac{1}{8} \\times 88 = 11\\) cm",
          "Perimeter \\(= 11 + 14 + 14 = 39\\) cm",
        ],
        answer: "39 cm",
      },
      practiceSet: [
        { prompt: "The area of a sector of radius 12 cm is 60 sq.cm. Find the length of its arc.", answer: "\\(l = \\dfrac{2 \\times 60}{12} = 10\\) cm" },
        { prompt: "Find the length of an arc of measure \\(36^\\circ\\) in a circle of radius 10 cm. \\((\\pi = 3.14)\\)", answer: "\\(\\dfrac{1}{10} \\times 62.8 = 6.28\\) cm" },
        { prompt: "An arc of a circle of radius 14 cm is 22 cm long. Find its measure. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "Circumference 88 cm, so \\(\\dfrac{\\theta}{360} = \\dfrac{1}{4}\\) and \\(\\theta = 90^\\circ\\)" },
      ],
      pyqExampleId: "92bd258e-742e-49ae-adb3-2e88d88fbb59",
      traps: [
        {
          title: "Measure is not length",
          body: "Practice set 7.3 prints 'measure of an arc is 80 cm'. A measure is an angle, so read it as \\(80^\\circ\\) and find the length in cm.",
        },
        {
          title: "Forgetting the two radii",
          body: "The perimeter of a sector is the arc plus \\(2r\\). The arc alone is not the perimeter (textbook Problem set 7).",
        },
      ],
    },
  ],
};
