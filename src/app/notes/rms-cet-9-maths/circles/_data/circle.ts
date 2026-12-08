import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CI_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Circles",
  title: "Circles",
  oneLineDefinition:
    "A circle is every point at one distance, the radius, from a centre; its circumference is 2πr, its area πr², and the angle an arc makes at the centre is twice the angle it makes anywhere else on the circle.",
  whyItMatters:
    "All 10 questions of the chapter are on this page: four on circumference and area (including what doubling the radius does), three on radius and position (a circle cut from a rectangle, a circle round an equilateral triangle, a point inside or outside), and three on angles in a circle, all drawn as figures.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9cici-area",
      name: "Circumference and area",
      intuition:
        "Roll a wheel once along the ground: it covers a little over three times its own diameter. That number is π, about 22/7 or 3.14, so the circumference is πd = 2πr. The area grows with the radius times itself, so a circle with twice the radius covers four times the ground.",
      definition:
        "- **Diameter d = 2r**.\n" +
        "- **Circumference** = 2πr = πd. **Area** = πr².\n" +
        "- Take **π = 22/7** when the numbers have 7 in them (r = 7, 14, 21, or area 154, 616).\n" +
        "- **Scaling**: radius × k makes the circumference × k but the area × **k²**.\n" +
        "- Two circles: areas are in the ratio r₁² : r₂², so the radii are in the ratio of the **square roots** of the areas.",
      formula: {
        label: "Circle",
        latex: "C = 2\\pi r \\qquad A = \\pi r^2 \\qquad \\frac{A_1}{A_2} = \\frac{r_1^2}{r_2^2}",
        symbols: [
          { symbol: "r", meaning: "radius" },
          { symbol: "C, A", meaning: "circumference and area" },
        ],
      },
      authoredExample: {
        prompt: "The area of a circle is 616 cm². Find its circumference. (π = 22/7)",
        steps: [
          "\\(r^2 = 616 \\times \\frac{7}{22} = 196\\), so \\(r = 14\\) cm.",
          "\\(C = 2 \\times \\frac{22}{7} \\times 14 = 88\\) cm.",
        ],
        answer: "88 cm",
      },
      selfCheckExample: {
        prompt: "The radius of a circle is tripled. How many times does its area become?",
        steps: ["Area goes with \\(r^2\\): \\(3^2\\)."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Find the circumference of a circle of radius 21 cm. (π = 22/7)", answer: "132 cm" },
        { prompt: "Two circles have areas in the ratio 9 : 16. Find the ratio of their radii.", answer: "3 : 4" },
        { prompt: "The largest circle is cut from a square of side 14 cm. Find its area. (π = 22/7)", answer: "r = 7, area 154 cm²" },
        { prompt: "A circle's radius is halved. What happens to its circumference?", answer: "It is halved" },
      ],
      pyqExampleId: "542ac805-d999-4d4d-875b-4e3293d915b9",
      traps: [
        {
          title: "Scaling the radius like the area",
          body: "If one circle has 9 times the area of another, its radius is √9 = 3 times as big, not 9 times.",
        },
        {
          title: "Using the diameter in πr²",
          body: "A circle of diameter 10 has radius 5 and area 25π. Putting 10 in for r gives 100π, four times too much.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9cici-parts",
      name: "Radius, chords and where a point lies",
      intuition:
        "Stand at the centre of a round field with a rope as long as the radius. Every point the rope's end reaches is on the circle; anything closer is inside, anything farther is outside. The same rope tells you the biggest circle that fits in a shape: it must not poke past the nearest side.",
      definition:
        "- A point at distance d from the centre is **inside** if d < r, **on** the circle if d = r, **outside** if d > r.\n" +
        "- A **chord** joins two points on the circle; the **diameter** is the longest chord.\n" +
        "- The largest circle cut from a rectangle has diameter equal to the **shorter side**; from a square, diameter = side.\n" +
        "- A circle through the three corners of an **equilateral triangle** of side a has radius **a ÷ √3**.",
      formula: {
        label: "Circle round an equilateral triangle",
        latex: "R = \\frac{a}{\\sqrt{3}} = \\frac{a\\sqrt{3}}{3}",
        symbols: [
          { symbol: "a", meaning: "side of the equilateral triangle" },
          { symbol: "R", meaning: "radius of the circle through its corners" },
        ],
      },
      authoredExample: {
        prompt: "An equilateral triangle of side 6 cm is drawn with its corners on a circle. Find the radius.",
        steps: [
          "\\(R = \\frac{6}{\\sqrt{3}}\\).",
          "Multiply top and bottom by \\(\\sqrt{3}\\): \\(R = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\) cm.",
        ],
        answer: "2√3 cm",
      },
      selfCheckExample: {
        prompt: "A circle has radius 5 cm. A point is 5 cm from its centre. Where does it lie?",
        steps: ["The distance equals the radius."],
        answer: "On the circle",
      },
      practiceSet: [
        { prompt: "Find the radius of the largest circle cut from a rectangle 12 cm by 9 cm.", answer: "4.5 cm" },
        { prompt: "A circle has diameter 10 cm. A point is 4 cm from the centre. Inside, on or outside?", answer: "Inside (radius 5)" },
        { prompt: "An equilateral triangle of side 12 cm sits with its corners on a circle. Find the radius.", answer: "4√3 cm" },
        { prompt: "What is the longest chord of a circle of radius 8 cm?", answer: "The diameter, 16 cm" },
      ],
      pyqExampleId: "dc9742bf-6f35-432b-8f2d-4d0b191e4d57",
      traps: [
        {
          title: "Comparing the distance with the diameter",
          body: "A point 6 units from the centre of a circle of diameter 10 is OUTSIDE: the radius is 5, and 6 is more than 5.",
        },
        {
          title: "Fitting the circle to the longer side",
          body: "In a 20 cm by 12 cm rectangle the circle's diameter is 12 cm. A 20 cm circle would spill over the short sides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9cici-angles",
      name: "Angles in a circle",
      intuition:
        "Join the ends of an arc to the centre, then to any point on the far side of the circle. The angle at the centre is always exactly twice the angle at the circle. When the arc is half the circle, the angle at the centre is a straight line, 180°, so the angle on the circle is 90°.",
      definition:
        "- The angle an arc makes **at the centre** is **twice** the angle it makes at any point on the rest of the circle.\n" +
        "- The **angle in a semicircle** (standing on a diameter) is **90°**.\n" +
        "- Two radii make an **isosceles** triangle with a chord: the two base angles are equal, so ∠AOB = 180° − 2 × (base angle).\n" +
        "- Angles standing on the same arc, on the same side, are equal.",
      formula: {
        label: "Angle at the centre",
        latex: "\\angle AOB = 2\\,\\angle ACB",
        symbols: [
          { symbol: "O", meaning: "the centre" },
          { symbol: "C", meaning: "any point on the circle, on the other side of AB from the arc" },
        ],
      },
      authoredExample: {
        prompt: "O is the centre and ∠OPQ = 25°, where P and Q are on the circle. R is on the major arc. Find ∠PRQ.",
        steps: [
          "OP = OQ, so \\(\\angle OQP = 25^\\circ\\) and \\(\\angle POQ = 180^\\circ - 50^\\circ = 130^\\circ\\).",
          "\\(\\angle PRQ = \\frac{1}{2} \\times 130^\\circ = 65^\\circ\\).",
        ],
        answer: "65°",
      },
      selfCheckExample: {
        prompt: "AB is a diameter and C is on the circle with ∠CAB = 35°. Find ∠CBA.",
        steps: ["∠ACB = 90°, so ∠CBA = 180 − 90 − 35."],
        answer: "55°",
      },
      practiceSet: [
        { prompt: "An arc makes 140° at the centre. What angle does it make on the major arc?", answer: "70°" },
        { prompt: "An arc makes 48° at a point on the circle. What does it make at the centre?", answer: "96°" },
        { prompt: "PQ is a diameter, R is on the circle and ∠RPQ = 25°. Find ∠RQP.", answer: "∠PRQ = 90°, so 65°" },
        { prompt: "O is the centre and ∠OAB = 30°. Find ∠AOB.", answer: "120°" },
      ],
      pyqExampleId: "90528370-a3cc-4f2e-b42d-ac71c110b3b0",
      traps: [
        {
          title: "Doubling instead of halving",
          body: "The angle at the CENTRE is the bigger one. If ∠AOB = 120°, the angle on the circle is 60°, not 240°.",
        },
        {
          title: "Forgetting the isosceles triangle",
          body: "Given ∠OAB = 35°, ∠AOB is not 35° or 70°: the other base angle is also 35°, so ∠AOB = 180 − 70 = 110°.",
        },
      ],
    },
  ],
};
