import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_GEOMETRY_NOTE: SubtopicNote = {
  subtopicName: "Geometry and Mensuration",
  title: "Geometry and Mensuration",
  oneLineDefinition:
    "Know the area and perimeter of a square, rectangle and circle, how shapes sit inside each other, how far a wheel goes in a turn, and how the angles of a triangle add up.",
  whyItMatters:
    "Six questions in the bank: five on areas, perimeters, shapes inside circles and turning wheels, and one on the angles of triangles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnge-area",
      name: "Areas, perimeters and wheels",
      intuition:
        "A handful of formulas (क्षेत्रफळ, परिमिती) cover these questions. When one shape sits inside another, a length they share links the two.",
      definition:
        "1. **Square:** area = side² = diagonal²/2.\n" +
        "2. **Rectangle:** perimeter = 2(l + b); area = l × b.\n" +
        "3. **Circle:** circumference = 2πr; area = πr². Take π = 22/7 when the numbers divide by 7.\n" +
        "4. **Wheel:** one turn covers its circumference, so on the same road revolutions × diameter is the same for both wheels.\n" +
        "- **Shapes inside shapes:** a square inside a circle has diagonal = diameter; a circle inside a square has diameter = side; an equilateral triangle inside a circle of radius R has side R√3.",
      authoredExample: {
        prompt: "A square and a circle each have a perimeter of 132 cm. Which has the larger area, and by how much?",
        steps: [
          "Square: side = 33, area = 1,089 cm².",
          "Circle: 2 × 22/7 × r = 132, so r = 21 and area = 22/7 × 441 = 1,386 cm².",
          "1,386 − 1,089 = 297.",
        ],
        answer: "The circle, by 297 cm²",
      },
      selfCheckExample: {
        prompt: "The diagonal of a square is 10 cm. Find its area.",
        steps: ["Area = diagonal²/2 = 100/2."],
        answer: "50 cm²",
      },
      practiceSet: [
        { prompt: "A wheel of diameter 70 cm rolls 440 m. How many turns does it make?", answer: "200", method: "One turn = 22/7 × 70 = 220 cm; 44,000 ÷ 220." },
        { prompt: "Find the diagonal of a rectangle 12 cm by 5 cm.", answer: "13 cm", method: "√(144 + 25)." },
      ],
      pyqExampleId: "52c9501d-fde4-478d-9367-38daeb1d3484",
      traps: [
        {
          title: "Radius taken as diameter",
          body: "A wheel or circle is often given by its diameter. Halve it before using πr², or use πd for the circumference.",
        },
        {
          title: "Squaring the diagonal for the area",
          body: "A square's area is its side squared. From the diagonal, the area is only half of diagonal².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnge-angle",
      name: "Angles of triangles",
      intuition:
        "The three angles of a triangle (त्रिकोण) always add to 180°. Equal sides face equal angles, so an equilateral or isosceles triangle hands you most of its angles.",
      definition:
        "1. The angles of a triangle add to **180°**.\n" +
        "2. **Equilateral:** every angle is 60°. **Isosceles:** the angles opposite the equal sides are equal.\n" +
        "3. An angle split into two parts at a vertex: the whole = the sum of the parts.\n" +
        "4. Angles on a straight line add to 180°; around a point, to 360°.\n" +
        "- In an isosceles triangle, an angle of 90° or more must be the one between the equal sides.\n" +
        "- An exterior angle equals the sum of the two interior angles opposite it.",
      authoredExample: {
        prompt: "In triangle PQR, PQ = PR and ∠P = 40°. Find ∠Q.",
        steps: [
          "∠Q = ∠R, since they face the equal sides.",
          "∠Q + ∠R = 180° − 40° = 140°.",
        ],
        answer: "70°",
      },
      selfCheckExample: {
        prompt: "Two angles of a triangle are 55° and 65°. Find the third.",
        steps: ["180° − 55° − 65°."],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "An exterior angle of a triangle is 110° and one of the opposite interior angles is 45°. Find the other.", answer: "65°", method: "110° − 45°." },
      ],
      pyqExampleId: "58090434-0302-42ae-893a-288742e334ea",
      traps: [
        {
          title: "Wrong pair of equal angles",
          body: "The equal angles are the ones opposite the equal sides, at the ends of the third side. Mark the equal sides first.",
        },
        {
          title: "Using the whole angle for a part",
          body: "When a line splits an angle at a vertex, the question usually wants one part. Subtract the other part from the whole.",
        },
      ],
    },
  ],
};
