import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AR_COMBINED_NOTE: SubtopicNote = {
  subtopicName: "Areas of Combinations of Plane Figures",
  title: "Shaded Regions: Circles Combined with Triangles and Rectangles",
  oneLineDefinition:
    "A shaded region made of a circle or a sector together with a triangle, square or rectangle is found by adding or taking away the areas of the simple shapes it is built from.",
  whyItMatters:
    "2 questions, both written sums with a figure. In 2023 an equilateral triangle's area led to the radius, and the shaded part was the circle less a sector. In 2024 a rectangle sat in a quadrant with one corner on the arc, and the shaded part was the quadrant less the rectangle. The present NCERT book has no separate section on combined figures, but each sum uses only the circle, sector and triangle areas taught in this chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmar-shaded",
      name: "Shaded area: the whole less the unshaded part",
      intuition:
        "Look at the figure and ask two things: what big shape holds the shaded part, and what has been cut out of it? The shaded area is the big shape's area minus the cut-out pieces. Sometimes you must first work back from a given area to a side or a radius.",
      definition:
        "- **Step 1:** name the outer shape (circle, sector, square, triangle) and the pieces left unshaded.\n" +
        "- **Step 2:** find any missing length. A given area of an equilateral triangle gives its side: \\(\\dfrac{\\sqrt{3}}{4}a^2 = \\text{area}\\). A point on the circle is one radius from the centre.\n" +
        "- **Step 3:** shaded area = outer area minus the unshaded areas (or the sum of the shaded pieces).\n" +
        "- A circle with a sector of angle \\(\\theta\\) cut out leaves a sector of angle \\(360^\\circ - \\theta\\).\n" +
        "- A path or ring between two circles with the same centre: \\(\\pi(R^2 - r^2)\\).",
      formula: {
        label: "Shaded region",
        latex: "\\text{shaded area} = \\text{area of outer figure} - \\text{area of unshaded parts}",
      },
      authoredExample: {
        prompt: "A square tile of side 20 cm has a circle painted on it that touches all four sides. Find the area of the tile left unpainted. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "The circle touches all four sides, so its diameter is the side of the square: \\(r = 10\\) cm.",
          "Square: \\(20 \\times 20 = 400\\) cm².",
          "Circle: \\(3.14 \\times 100 = 314\\) cm².",
          "Unpainted area \\(= 400 - 314 = 86\\) cm².",
        ],
        answer: "86 cm²",
      },
      selfCheckExample: {
        prompt: "In a square of side 14 cm, a quadrant of radius 7 cm is drawn at each corner with its centre at that corner. Find the area of the square outside the four quadrants. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Four quadrants of the same radius make one full circle: \\(\\dfrac{22}{7} \\times 49 = 154\\) cm².",
          "Square: \\(14 \\times 14 = 196\\) cm².",
          "Area left: \\(196 - 154\\).",
        ],
        answer: "42 cm²",
      },
      practiceSet: [
        { prompt: "An equilateral triangle has an area of \\(16\\sqrt{3}\\) cm². Find its side.", answer: "\\(\\dfrac{\\sqrt{3}}{4}a^2 = 16\\sqrt{3}\\), so \\(a^2 = 64\\) and \\(a = 8\\) cm" },
        { prompt: "A circular park of radius 7 m has a path 3.5 m wide all round it, outside the park. Find the area of the path. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "\\(\\dfrac{22}{7} \\times (10.5^2 - 7^2) = \\dfrac{22}{7} \\times 61.25 = 192.5\\) m²" },
        { prompt: "A semicircle is drawn outward on one side of a square of side 14 cm, with that side as its diameter. Find the area of the whole figure. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "\\(196 + \\tfrac{1}{2} \\times 154 = 273\\) cm²" },
      ],
      pyqExampleId: "dda50aa1-a158-467d-a5a3-c23ca4fdca14",
      traps: [
        {
          title: "Finding the unshaded part and stopping",
          body: "Mark the shaded part on the figure before you start. Many answers lose marks by giving the area of the piece that was cut out instead of what is left.",
        },
        {
          title: "Using the side of the triangle as the radius",
          body: "Read which points lie on the circle. If the circle passes through the mid-points of the sides from the centre, the radius is half the side, not the whole side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmar-inscribed",
      name: "A shape inside a circle or quadrant: the corner on the arc",
      intuition:
        "When a corner of a square or rectangle touches the arc, that corner is exactly one radius from the centre. So the line from the centre to that corner is a radius, and in a rectangle it is also the diagonal. Pythagoras then gives the radius.",
      definition:
        "- **Rectangle in a quadrant**, one corner at the centre O and the opposite corner P on the arc: \\(OP\\) is a radius AND the rectangle's diagonal, so \\(r = \\sqrt{l^2 + b^2}\\).\n" +
        "- **Square or rectangle with all four corners on a circle:** its diagonal is a diameter.\n" +
        "- **Right triangle with all three corners on a circle:** its longest side (the hypotenuse) is a diameter.\n" +
        "- **Circle inside a square touching all sides:** the radius is half the side.\n" +
        "- Then shaded area = circle or quadrant minus the shape inside it.",
      formula: {
        label: "Radius from a rectangle's corner on the arc",
        latex: "r = \\sqrt{l^2 + b^2}",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the rectangle" },
          { symbol: "\\(b\\)", meaning: "breadth of the rectangle" },
        ],
      },
      authoredExample: {
        prompt: "A square of side 8 cm has all four corners on a circle. Find the area of the circle outside the square. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "The diagonal of the square is a diameter: \\(\\sqrt{8^2 + 8^2} = 8\\sqrt{2}\\) cm, so \\(r = 4\\sqrt{2}\\) cm and \\(r^2 = 32\\).",
          "Circle: \\(3.14 \\times 32 = 100.48\\) cm².",
          "Square: \\(8 \\times 8 = 64\\) cm².",
          "Area outside the square \\(= 100.48 - 64 = 36.48\\) cm².",
        ],
        answer: "36.48 cm²",
      },
      selfCheckExample: {
        prompt: "A rectangular photo 24 cm long and 7 cm wide is fixed in a round frame so that its four corners touch the circle. Find the area of the circle not covered by the photo. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Diagonal \\(= \\sqrt{576 + 49} = \\sqrt{625} = 25\\) cm, which is the diameter, so \\(r = 12.5\\) cm.",
          "Circle: \\(\\dfrac{22}{7} \\times 156.25 = \\dfrac{3437.5}{7} \\approx 491.07\\) cm². Photo: \\(24 \\times 7 = 168\\) cm².",
          "Area not covered: \\(491.07 - 168\\).",
        ],
        answer: "about 323.07 cm²",
      },
      practiceSet: [
        { prompt: "A right triangle ABC, right-angled at B, has AB = 6 cm and BC = 8 cm, and its corners lie on a circle. Find the radius of the circle.", answer: "AC \\(= 10\\) cm is a diameter, so the radius is 5 cm" },
        { prompt: "Find the radius of the largest circle that can be drawn inside a square of side 12 cm.", answer: "Half the side: 6 cm" },
        { prompt: "Find the diagonal of a rectangle 9 cm by 12 cm.", answer: "\\(\\sqrt{81 + 144} = 15\\) cm" },
      ],
      pyqExampleId: "05114032-4b16-4bfd-a3d4-e3b8933c6023",
      traps: [
        {
          title: "Taking the length of the rectangle as the radius",
          body: "The radius goes from the centre to the corner on the arc. That is the diagonal of the rectangle, not its length or breadth. Write \\(r = \\sqrt{l^2 + b^2}\\) as a step.",
        },
        {
          title: "No value of π named",
          body: "If the question does not say which value of \\(\\pi\\) to use, write the one you use in your first line (3.14 or \\(\\tfrac{22}{7}\\)) and keep it to the end. The two give slightly different answers, so the reader must be able to see which one you chose.",
        },
      ],
    },
  ],
};
