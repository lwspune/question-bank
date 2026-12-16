import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CI_AREA_NOTE: SubtopicNote = {
  subtopicName: "Circumference and Area",
  title: "Circumference and Area",
  oneLineDefinition:
    "The circumference of a circle is 2πr and its area is πr², so once you know the radius you can find everything else.",
  whyItMatters:
    "All five questions of the chapter are on this page. One finds a diameter from the distance walked round a garden, and four join the area to the radius or the circumference (perimeter from the area, area from the circumference, radius from the area, a wire bent into a circle and then a square).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9ciar-circumference",
      name: "The circumference",
      intuition:
        "Walk once round a round pond and the distance you cover is its circumference. For every circle, that distance is a little more than 3 times the width across (the diameter). That number is π, about 22/7.",
      definition:
        "- **Diameter = 2 × radius**.\n" +
        "- **Circumference** (the perimeter of a circle) **= 2πr = πd**.\n" +
        "- Use **π = 22/7** unless the question says otherwise; choose numbers so that 7 cancels.\n" +
        "- **Going once round** a circle covers one circumference. Steps × step length = circumference. A wheel turning once moves forward one circumference.\n" +
        "- **Units**: 100 cm = 1 m. Change to the units of the options before choosing.",
      formula: {
        label: "Circumference",
        latex: "C = 2\\pi r = \\pi d, \\qquad d = \\frac{C}{\\pi} = C \\times \\frac{7}{22}",
        symbols: [
          { symbol: "r", meaning: "radius" },
          { symbol: "d", meaning: "diameter" },
          { symbol: "C", meaning: "circumference" },
        ],
      },
      authoredExample: {
        prompt: "A cycle wheel has a radius of 35 cm. How many full turns does it make in covering 330 m? (Use π = 22/7.)",
        steps: [
          "Circumference \\(= 2 \\times \\frac{22}{7} \\times 35 = 220\\) cm \\(= 2.2\\) m.",
          "One turn moves the cycle 2.2 m forward.",
          "Turns \\(= 330 \\div 2.2 = 150\\).",
        ],
        answer: "150 turns",
      },
      selfCheckExample: {
        prompt: "Find the circumference of a circle of diameter 21 cm. (Use π = 22/7.)",
        steps: ["πd = 22/7 × 21."],
        answer: "66 cm",
      },
      practiceSet: [
        { prompt: "Find the circumference of a circle of radius 28 cm. (Use π = 22/7.)", answer: "176 cm" },
        { prompt: "The circumference of a circle is 132 cm. Find its diameter. (Use π = 22/7.)", answer: "132 × 7 ÷ 22 = 42 cm" },
        { prompt: "A girl runs round a circular track of radius 70 m once. How far does she run? (Use π = 22/7.)", answer: "440 m" },
        { prompt: "The radius of a circle is 9 cm. Find its diameter.", answer: "18 cm" },
      ],
      pyqExampleId: "4530cef1-6caf-4956-aaec-9b544b608fca",
      traps: [
        {
          title: "Giving the radius when the diameter is asked",
          body: "C ÷ π gives the diameter. Halve it only if the question asks for the radius.",
        },
        {
          title: "Mixing centimetres and metres",
          body: "A distance in centimetres must be divided by 100 before it is compared with options in metres: 6,600 cm is 66 m.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9ciar-area",
      name: "Area, and going between area and circumference",
      intuition:
        "The area of a circle is the space inside it, πr². The circumference and the area both depend only on the radius. So to go from one to the other, first find the radius, then use the other formula.",
      definition:
        "- **Area = πr²**. With π = 22/7, area × 7 ÷ 22 = r², then take the square root.\n" +
        "- **From area to circumference**: area → r → 2πr. **From circumference to area**: C → r → πr².\n" +
        "- Squares to know: 7² = 49, 14² = 196, 21² = 441, 28² = 784, 35² = 1225, 42² = 1764.\n" +
        "- **A wire bent into a shape** keeps its length: the length is the circumference of the circle, or 4 × the side of the square.\n" +
        "- For the same length of wire, a **circle** encloses **more** area than a square.",
      formula: {
        label: "Area of a circle",
        latex: "A = \\pi r^2, \\qquad r = \\sqrt{\\frac{A}{\\pi}} = \\frac{C}{2\\pi}",
        symbols: [
          { symbol: "A", meaning: "area" },
          { symbol: "r", meaning: "radius" },
          { symbol: "C", meaning: "circumference" },
        ],
      },
      authoredExample: {
        prompt: "The circumference of a circle is 132 cm. Find its area. (Use π = 22/7.)",
        steps: [
          "\\(2\\pi r = 132\\), so \\(r = \\frac{132 \\times 7}{2 \\times 22} = 21\\) cm.",
          "Area \\(= \\frac{22}{7} \\times 21 \\times 21 = 22 \\times 3 \\times 21 = 1386\\) cm².",
        ],
        answer: "1386 cm²",
      },
      selfCheckExample: {
        prompt: "The area of a circle is 5544 cm². Find its radius. (Use π = 22/7.)",
        steps: ["r² = 5544 × 7 ÷ 22 = 1764."],
        answer: "42 cm",
      },
      practiceSet: [
        { prompt: "Find the area of a circle of radius 7 cm. (Use π = 22/7.)", answer: "154 cm²" },
        { prompt: "The area of a circle is 3850 cm². Find its radius. (Use π = 22/7.)", answer: "r² = 1225, r = 35 cm" },
        { prompt: "A wire 44 cm long is bent into a square. Find the area of the square.", answer: "Side 11 cm, area 121 cm²" },
        { prompt: "A wire 44 cm long is bent into a circle. Find the area of the circle. (Use π = 22/7.)", answer: "r = 7 cm, area 154 cm²" },
      ],
      pyqExampleId: "f84b7741-9ca8-4b3b-b796-c8f2d6835a2f",
      traps: [
        {
          title: "Using the diameter in πr²",
          body: "The area formula needs the radius. With a diameter of 14 cm, use r = 7 cm.",
        },
        {
          title: "Stopping at r²",
          body: "Area × 7 ÷ 22 gives r², not r. Take the square root to get the radius.",
        },
        {
          title: "Taking the wire length as the side of the square",
          body: "A wire bent into a square makes all four sides, so each side is the length ÷ 4.",
        },
      ],
    },
  ],
};
