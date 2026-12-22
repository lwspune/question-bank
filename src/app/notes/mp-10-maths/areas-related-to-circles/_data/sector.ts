import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Arc Length and Area of a Sector",
  oneLineDefinition:
    "A sector is the slice of a circle between two radii; if its angle is θ, it is θ/360 of the circle, so its arc is θ/360 of 2πr and its area is θ/360 of πr².",
  whyItMatters:
    "12 questions, nearly the whole chapter. The arc length formula was asked as a one-mark blank or one-line answer in 2024, 2025 and 2026, and a 2026 MCQ asked which form of the sector area is right. The written questions found a sector area (2023, 2025), an arc length (2024, 2025), a horse grazing a quadrant (2024), the area a minute hand sweeps (2023), and the umbrella and wiper sums of 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmar-arc",
      name: "Length of an arc",
      intuition:
        "The full circle has an angle of 360° at the centre and a boundary of length 2πr. An arc with angle θ gets the same share of the boundary as it gets of the 360°.",
      definition:
        "- **Arc length** \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\), where \\(r\\) is the radius and \\(\\theta\\) the angle at the centre in degrees.\n" +
        "- Cut the fraction down first: \\(36^\\circ\\) gives \\(\\tfrac{1}{10}\\), \\(135^\\circ\\) gives \\(\\tfrac{3}{8}\\), \\(240^\\circ\\) gives \\(\\tfrac{2}{3}\\).\n" +
        "- An arc is a length, so its unit is cm or m, never cm².\n" +
        "- The **perimeter of a sector** is the arc plus the two radii: \\(l + 2r\\).\n" +
        "- In a one-mark question, write the formula exactly as above, with 360 and \\(2\\pi r\\).",
      formula: {
        label: "Length of an arc",
        latex: "l = \\frac{\\theta}{360} \\times 2\\pi r",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the arc" },
          { symbol: "\\(\\theta\\)", meaning: "angle at the centre, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "An arc of a circle of radius 28 cm makes an angle of \\(135^\\circ\\) at the centre. Find the length of the arc. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 28\\) cm, \\(\\theta = 135^\\circ\\).",
          "Formula: \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).",
          "\\(\\dfrac{135}{360} = \\dfrac{3}{8}\\) and \\(2 \\times \\dfrac{22}{7} \\times 28 = 176\\).",
          "\\(l = \\dfrac{3}{8} \\times 176 = 66\\).",
        ],
        answer: "66 cm",
      },
      selfCheckExample: {
        prompt: "An arc of a circle of radius 15 cm makes an angle of \\(48^\\circ\\) at the centre. Find its length in terms of \\(\\pi\\).",
        steps: [
          "\\(\\dfrac{48}{360} = \\dfrac{2}{15}\\).",
          "\\(2\\pi r = 30\\pi\\).",
          "\\(l = \\dfrac{2}{15} \\times 30\\pi = 4\\pi\\).",
        ],
        answer: "\\(4\\pi\\) cm",
      },
      practiceSet: [
        { prompt: "Find the length of an arc of radius 18 cm and angle \\(100^\\circ\\), in terms of \\(\\pi\\).", answer: "\\(\\dfrac{5}{18} \\times 36\\pi = 10\\pi\\) cm" },
        { prompt: "Find the length of an arc of radius 21 cm and angle \\(240^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "\\(\\dfrac{2}{3} \\times 132 = 88\\) cm" },
        { prompt: "Find the perimeter of a sector of radius 35 cm and angle \\(36^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "Arc \\(= \\dfrac{1}{10} \\times 220 = 22\\) cm, perimeter \\(= 22 + 70 = 92\\) cm" },
        { prompt: "Write the formula for the length of an arc of angle \\(\\theta\\) in a circle of radius \\(r\\).", answer: "\\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\)" },
      ],
      pyqExampleId: "6eb9671b-aae4-4b41-92c5-617053d7485a",
      traps: [
        {
          title: "Using πr² for an arc",
          body: "An arc is a length. It comes from \\(2\\pi r\\). If your answer for an arc is in cm², you used the area formula by mistake.",
        },
        {
          title: "Dropping the 2 in 2πr",
          body: "\\(\\dfrac{\\theta}{360} \\times \\pi r\\) gives half the arc. The circumference is \\(2\\pi r\\), so keep the 2.",
        },
        {
          title: "Perimeter is not the arc alone",
          body: "When a question asks for the perimeter of a sector, add both radii to the arc: \\(l + 2r\\). Writing only the arc loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmar-area",
      name: "Area of a sector and a quadrant",
      intuition:
        "Think of a round roti cut from the centre. A piece with angle θ is θ/360 of the whole roti, so its area is θ/360 of πr².",
      definition:
        "- **Area of a sector** \\(= \\dfrac{\\theta}{360} \\times \\pi r^2\\).\n" +
        "- The same area can be written \\(\\dfrac{\\theta}{720} \\times 2\\pi r^2\\): double the top and double the bottom. An MCQ may print it this way.\n" +
        "- A **quadrant** is a sector of \\(90^\\circ\\): area \\(\\tfrac{1}{4}\\pi r^2\\). An animal tied at the corner of a square field grazes a quadrant whose radius is the rope.\n" +
        "- If the arc \\(l\\) is known, area \\(= \\tfrac{1}{2} l r\\).\n" +
        "- **Major sector** \\(= \\pi r^2\\) minus the minor sector, or \\(\\dfrac{360-\\theta}{360} \\times \\pi r^2\\).\n" +
        "- Use the value of \\(\\pi\\) the question names (\\(\\tfrac{22}{7}\\) or 3.14). Area is in cm² or m².",
      formula: {
        label: "Area of a sector",
        latex: "A = \\frac{\\theta}{360} \\times \\pi r^2",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of the sector" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a sector of angle \\(50^\\circ\\) in a circle of radius 12 cm. (Use \\(\\pi = 3.14\\).)",
        steps: [
          "Given: \\(r = 12\\) cm, \\(\\theta = 50^\\circ\\).",
          "Formula: \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\).",
          "\\(\\dfrac{50}{360} = \\dfrac{5}{36}\\) and \\(r^2 = 144\\).",
          "\\(A = \\dfrac{5}{36} \\times 144\\pi = 20\\pi = 20 \\times 3.14 = 62.8\\).",
        ],
        answer: "62.8 cm²",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of angle \\(40^\\circ\\) in a circle of radius 21 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(\\dfrac{40}{360} = \\dfrac{1}{9}\\).",
          "\\(\\pi r^2 = \\dfrac{22}{7} \\times 441 = 1386\\).",
          "\\(A = \\dfrac{1386}{9} = 154\\).",
        ],
        answer: "154 cm²",
      },
      practiceSet: [
        { prompt: "A cow is tied at one corner of a square field of side 20 m with a rope 6 m long. Find the area it can graze. (Use \\(\\pi = 3.14\\).)", answer: "A quadrant: \\(\\tfrac{1}{4} \\times 3.14 \\times 36 = 28.26\\) m²" },
        { prompt: "Find the area of a sector of radius 9 cm and angle \\(160^\\circ\\), in terms of \\(\\pi\\).", answer: "\\(\\dfrac{4}{9} \\times 81\\pi = 36\\pi\\) cm²" },
        { prompt: "A sector of radius 8 cm has an arc of 15 cm. Find its area.", answer: "\\(\\tfrac{1}{2} \\times 15 \\times 8 = 60\\) cm²" },
        { prompt: "In a circle of radius 10 cm the minor sector has angle \\(72^\\circ\\). Find the area of the major sector. (Use \\(\\pi = 3.14\\).)", answer: "Minor \\(= \\tfrac{1}{5} \\times 314 = 62.8\\) cm², major \\(= 314-62.8 = 251.2\\) cm²" },
      ],
      pyqExampleId: "318c13f9-b445-4a1a-946b-802332afc4bc",
      traps: [
        {
          title: "180 in place of 360",
          body: "\\(\\dfrac{\\theta}{180} \\times \\pi r^2\\) is twice the sector. The only correct forms are \\(\\dfrac{\\theta}{360} \\times \\pi r^2\\) and \\(\\dfrac{\\theta}{720} \\times 2\\pi r^2\\). An option with \\(2\\pi r\\) and no square is an arc, not an area.",
        },
        {
          title: "Squaring the diameter",
          body: "Read whether the question gives the radius or the diameter. If it gives the diameter, halve it before squaring, or the area comes out four times too big.",
        },
        {
          title: "Whole circle for a tied animal",
          body: "An animal tied at a corner of a square field can only move inside the field, so it grazes a quarter circle (\\(90^\\circ\\)), not the full \\(\\pi r^2\\). The side of the field does not enter the sum when the rope is shorter than the side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmar-sweep",
      name: "Clock hands, wipers and umbrella ribs",
      intuition:
        "A clock hand, a wiper blade or an umbrella rib is a radius turning about a fixed point. The space it passes over is a sector, so first find the angle, then use the sector formula.",
      definition:
        "- The **radius** is the length of the hand, blade or rib.\n" +
        "- The **minute hand** turns \\(360^\\circ\\) in 60 minutes, so \\(6^\\circ\\) each minute: in \\(m\\) minutes it turns \\(6m\\) degrees.\n" +
        "- The **hour hand** turns \\(360^\\circ\\) in 12 hours, so \\(30^\\circ\\) each hour.\n" +
        "- \\(n\\) **equally spaced ribs** split the circle into \\(n\\) equal sectors, each of angle \\(\\dfrac{360}{n}\\) degrees. The area between two ribs is \\(\\dfrac{\\pi r^2}{n}\\).\n" +
        "- **Two wipers that do not overlap** clean two equal sectors: find one sector and double it.",
      formula: {
        label: "Angle turned by the minute hand",
        latex: "\\theta = 6m \\text{ degrees in } m \\text{ minutes}",
      },
      authoredExample: {
        prompt: "The minute hand of a clock is 7 cm long. Find the area it sweeps in 25 minutes. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 7\\) cm, time 25 minutes.",
          "Angle: \\(\\theta = 6 \\times 25 = 150^\\circ\\), and \\(\\dfrac{150}{360} = \\dfrac{5}{12}\\).",
          "\\(\\pi r^2 = \\dfrac{22}{7} \\times 49 = 154\\).",
          "Area \\(= \\dfrac{5}{12} \\times 154 = \\dfrac{385}{6} \\approx 64.17\\).",
        ],
        answer: "about 64.17 cm²",
      },
      selfCheckExample: {
        prompt: "An umbrella has 12 equally spaced ribs. Taking it as a flat circle of radius 42 cm, find the area between two ribs next to each other. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Each sector has angle \\(\\dfrac{360}{12} = 30^\\circ\\), which is \\(\\dfrac{1}{12}\\) of the circle.",
          "\\(\\pi r^2 = \\dfrac{22}{7} \\times 1764 = 5544\\).",
          "Area \\(= \\dfrac{5544}{12} = 462\\).",
        ],
        answer: "462 cm²",
      },
      practiceSet: [
        { prompt: "Through what angle does the minute hand of a clock turn in 35 minutes?", answer: "\\(6 \\times 35 = 210^\\circ\\)" },
        { prompt: "The hour hand of a clock is 6 cm long. Find the area it sweeps from 12 noon to 4 p.m. (Use \\(\\pi = 3.14\\).)", answer: "\\(120^\\circ\\): \\(\\tfrac{1}{3} \\times 3.14 \\times 36 = 37.68\\) cm²" },
        { prompt: "A car has two wipers that do not overlap. Each blade is 30 cm long and sweeps \\(120^\\circ\\). Find the total area cleaned in one sweep. (Use \\(\\pi = 3.14\\).)", answer: "One: \\(\\tfrac{1}{3} \\times 3.14 \\times 900 = 942\\) cm², two: 1884 cm²" },
      ],
      pyqExampleId: "f9647878-90b1-47fc-b48d-94592f759184",
      traps: [
        {
          title: "One degree a minute",
          body: "The minute hand does not turn \\(1^\\circ\\) a minute. It turns \\(6^\\circ\\) a minute, so 20 minutes is \\(120^\\circ\\), a third of the circle.",
        },
        {
          title: "Only one wiper",
          body: "When a car has two wipers, the question asks for the TOTAL area. Find one sector, then multiply by 2. Stopping at one sector gives only half the area asked.",
        },
        {
          title: "n minus 1 gaps between ribs",
          body: "Ribs go all the way round, so \\(n\\) ribs make \\(n\\) gaps, not \\(n-1\\). With 10 ribs each gap is \\(36^\\circ\\).",
        },
      ],
    },
  ],
};
