import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_ME_COMBINED_NOTE: SubtopicNote = {
  subtopicName: "Area of Combined Figures",
  title: "Shaded Regions in Combined Figures",
  oneLineDefinition:
    "The area of a shaded region is the area of the whole figure minus the areas of the parts that are not shaded, each part being a square, triangle, circle, sector or segment.",
  whyItMatters:
    "8 questions, two of them from board papers, both 'complete the activity' items: a circle inscribed in a square (2024) and a quarter circle drawn inside a square (2026). The textbook adds a hexagon inside a circle, a square inside a quarter circle, quarter circles in a rectangle, sectors at the corners of a triangle, and a triangle on a tangent.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgme-shaded-difference",
      name: "Whole figure minus its parts",
      intuition:
        "Find the big figure's area, find the area of each piece that is not shaded, and subtract. Before any arithmetic, say in words which figure is outside and which is inside.",
      definition:
        "- A(shaded region) \\(=\\) A(outer figure) \\(-\\) A(parts not shaded), or the sum of the shaded pieces.\n" +
        "- **Circle inscribed in a square** of side \\(a\\): the circle touches all four sides, so its radius is \\(\\dfrac{a}{2}\\).\n" +
        "- **Quarter circle with centre at a corner** of a square, radius the side: its area is \\(\\dfrac{90}{360} \\times \\pi a^2\\).\n" +
        "- The diagonal of a square of side \\(a\\) is \\(a\\sqrt{2}\\).\n" +
        "- **Regular hexagon inscribed in a circle** of radius \\(r\\): its side is \\(r\\), and its area is \\(6 \\times \\dfrac{\\sqrt{3}}{4} r^2\\).\n" +
        "- Square \\(= (\\text{side})^2\\); rectangle \\(= l \\times b\\); equilateral triangle of side \\(a\\) \\(= \\dfrac{\\sqrt{3}}{4}a^2\\).",
      formula: {
        label: "Shaded region",
        latex: "\\text{A(shaded)} = \\text{A(outer figure)} - \\text{A(inner figure)}",
      },
      authoredExample: {
        prompt: "A circle is inscribed in a square of side 20 cm. Find the area of the part of the square outside the circle. \\((\\pi = 3.14)\\)",
        steps: [
          "Area of the square \\(= 20^2 = 400\\) sq.cm",
          "Radius of the circle \\(= \\dfrac{20}{2} = 10\\) cm, so its area \\(= 3.14 \\times 10^2 = 314\\) sq.cm",
          "A(shaded) \\(= 400 - 314 = 86\\) sq.cm",
        ],
        answer: "86 sq.cm",
      },
      selfCheckExample: {
        prompt: "A regular hexagon is inscribed in a circle of radius 10 cm. Find the area of the region between the circle and the hexagon. \\((\\pi = 3.14,\\ \\sqrt{3} = 1.73)\\)",
        steps: [
          "Side of the hexagon \\(= 10\\) cm",
          "A(hexagon) \\(= 6 \\times \\dfrac{1.73}{4} \\times 100 = 259.5\\) sq.cm",
          "A(circle) \\(= 3.14 \\times 100 = 314\\) sq.cm",
          "Region between them \\(= 314 - 259.5 = 54.5\\) sq.cm",
        ],
        answer: "54.5 sq.cm",
      },
      practiceSet: [
        { prompt: "Square ABCD has side 28 cm. With centre D and radius DA, a quarter circle is drawn inside it. Find the area of the square outside the quarter circle. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)", answer: "\\(784 - 616 = 168\\) sq.cm" },
        { prompt: "A rectangle is 20 cm by 10 cm. A quarter circle of radius 10 cm is drawn with its centre at one corner. Find the area of the rectangle outside it. \\((\\pi = 3.14)\\)", answer: "\\(200 - 78.5 = 121.5\\) sq.cm" },
        { prompt: "Find the area of an equilateral triangle of side 10 cm. \\((\\sqrt{3} = 1.73)\\)", answer: "\\(\\dfrac{1.73}{4} \\times 100 = 43.25\\) sq.cm" },
      ],
      pyqExampleId: "af4bb83e-61d7-4248-8ee7-46dabc554880",
      traps: [
        {
          title: "Side taken as the radius",
          body: "A circle inscribed in a square has its diameter equal to the side, so its radius is half the side.",
        },
        {
          title: "Activity boxes left blank",
          body: "In a 'complete the activity' item each box carries a mark: fill the formula box, the values put in and the answer with its unit (board 2024 and 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgme-triangle-sectors",
      name: "Triangles with sectors",
      intuition:
        "Here the outer figure is a triangle and the pieces cut from it are sectors. Find the triangle's area from what you know about its angles, then take away the sectors.",
      definition:
        "- The radius drawn to the point of contact of a tangent is **perpendicular to the tangent**, so the triangle there is right-angled.\n" +
        "- In a right-angled triangle, if one side is half the hypotenuse, the angle opposite that side is \\(30^\\circ\\).\n" +
        "- By the \\(30^\\circ\\)-\\(60^\\circ\\)-\\(90^\\circ\\) theorem, the side opposite \\(60^\\circ\\) is \\(\\dfrac{\\sqrt{3}}{2} \\times\\) hypotenuse.\n" +
        "- **Sectors at the three vertices** of a triangle, all with the same radius: their angles add to \\(180^\\circ\\), so together they make half a circle.\n" +
        "- A(shaded) \\(=\\) A(triangle) \\(-\\) A(sectors inside it).",
      formula: {
        label: "Triangle minus sectors",
        latex: "\\text{A(shaded)} = \\text{A}(\\triangle) - \\dfrac{\\theta}{360} \\times \\pi r^2",
      },
      authoredExample: {
        prompt: "\\(\\triangle\\)ABC is equilateral with side 10 cm. Sectors of radius 5 cm are drawn with centres A, B and C. Find the area of the triangle outside the sectors. \\((\\pi = 3.14,\\ \\sqrt{3} = 1.73)\\)",
        steps: [
          "A(\\(\\triangle\\)ABC) \\(= \\dfrac{\\sqrt{3}}{4} \\times 10^2 = \\dfrac{1.73}{4} \\times 100 = 43.25\\) sq.cm",
          "Each angle is \\(60^\\circ\\), so the three sectors make half a circle of radius 5 cm",
          "Area of the sectors \\(= \\dfrac{1}{2} \\times 3.14 \\times 25 = 39.25\\) sq.cm",
          "A(shaded) \\(= 43.25 - 39.25 = 4\\) sq.cm",
        ],
        answer: "4 sq.cm",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle\\)PQR is right-angled at Q with PQ \\(=\\) QR \\(= 14\\) cm. A sector with centre Q and radius 7 cm lies inside it. Find the area of the triangle outside the sector. \\(\\left(\\pi = \\dfrac{22}{7}\\right)\\)",
        steps: [
          "A(\\(\\triangle\\)PQR) \\(= \\dfrac{1}{2} \\times 14 \\times 14 = 98\\) sq.cm",
          "The sector's angle is \\(90^\\circ\\): area \\(= \\dfrac{1}{4} \\times \\dfrac{22}{7} \\times 49 = 38.5\\) sq.cm",
          "A(shaded) \\(= 98 - 38.5 = 59.5\\) sq.cm",
        ],
        answer: "59.5 sq.cm",
      },
      practiceSet: [
        { prompt: "In a right-angled triangle the hypotenuse is 20 cm and one side is 10 cm. Find the angle opposite the 10 cm side.", answer: "\\(30^\\circ\\)" },
        { prompt: "Sectors of radius 3 cm are drawn at the three vertices of a triangle. Find their total area. \\((\\pi = 3.14)\\)", answer: "Half a circle: \\(\\dfrac{1}{2} \\times 3.14 \\times 9 = 14.13\\) sq.cm" },
        { prompt: "In a \\(30^\\circ\\)-\\(60^\\circ\\)-\\(90^\\circ\\) triangle the hypotenuse is 8 cm. Find the side opposite the \\(60^\\circ\\) angle.", answer: "\\(\\dfrac{\\sqrt{3}}{2} \\times 8 = 4\\sqrt{3}\\) cm" },
      ],
      pyqExampleId: "7f2b7bf7-501f-41e2-83c6-4bc0b77dcc0b",
      traps: [
        {
          title: "Right angle used without its reason",
          body: "Write 'the radius drawn to the point of contact is perpendicular to the tangent' before using the right angle; the reason earns its own mark.",
        },
        {
          title: "Three sectors counted as three circles",
          body: "Three equal sectors at the corners of a triangle cover \\(180^\\circ\\) in all, which is half of one circle, not three circles.",
        },
      ],
    },
  ],
};
