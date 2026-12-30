import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Sectors: Arc Length, Area and Perimeter",
  oneLineDefinition:
    "A sector is the part of a circle between two radii; its arc and its area are the fraction θ/360 of the circumference and of the whole area.",
  whyItMatters:
    "144 questions, one hundred and twenty-nine of them from the board papers. Every year from 2023 to 2026 the board asked for an arc or a sector's area, for an unknown angle or radius, and for a clock hand or equal sectors; shaded-region case studies came in 2023, 2024 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmar-sector",
      name: "Arc length, sector area and perimeter",
      intuition:
        "A sector of angle θ is θ/360 of the whole circle. So its arc is that fraction of the circumference and its area is that fraction of the circle's area. The perimeter goes round the edge: the arc plus the two radii.",
      definition:
        "- Arc length \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).\n" +
        "- Area of the sector \\(= \\dfrac{\\theta}{360} \\times \\pi r^2\\), which also equals \\(\\dfrac{1}{2} l r\\).\n" +
        "- Perimeter of the sector \\(= l + 2r\\).\n" +
        "- Major sector: angle \\(360^\\circ - \\theta\\), area \\(= \\pi r^2 -\\) minor sector.\n" +
        "- A quadrant is a \\(90^\\circ\\) sector; a semicircle is a \\(180^\\circ\\) sector, area \\(\\dfrac{\\pi d^2}{8}\\).",
      formula: {
        label: "Arc and sector area",
        latex: "l = \\frac{\\theta}{360} \\times 2\\pi r, \\qquad A = \\frac{\\theta}{360} \\times \\pi r^2 = \\frac{1}{2} l r",
      },
      authoredExample: {
        prompt: "A sector of a circle of radius 7 cm has angle \\(72^\\circ\\). Find its arc length, area and perimeter. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(\\dfrac{72}{360} = \\dfrac{1}{5}\\).",
          "Arc \\(= \\dfrac{1}{5} \\times 2 \\times \\dfrac{22}{7} \\times 7 = \\dfrac{44}{5} = 8.8\\) cm.",
          "Area \\(= \\dfrac{1}{5} \\times \\dfrac{22}{7} \\times 49 = \\dfrac{154}{5} = 30.8\\) cm².",
          "Perimeter \\(= 8.8 + 2 \\times 7 = 22.8\\) cm.",
        ],
        answer: "8.8 cm, 30.8 cm², 22.8 cm",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of angle \\(40^\\circ\\) in a circle of radius 10.5 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(\\dfrac{40}{360} = \\dfrac{1}{9}\\); the circle's area is \\(\\dfrac{22}{7} \\times 110.25 = 346.5\\) cm².",
        ],
        answer: "38.5 cm²",
      },
      practiceSet: [
        { prompt: "Find the area of the major sector of a circle of radius 14 cm when the minor sector's angle is \\(45^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "616 − 77 = 539 cm²" },
        { prompt: "Find the perimeter of a quadrant of a circle of radius 14 cm.", answer: "22 + 28 = 50 cm" },
        { prompt: "A sector has arc 11 cm and radius 5 cm. Find its area without finding the angle.", answer: "½ × 11 × 5 = 27.5 cm²" },
      ],
      pyqExampleId: "6d4d8ca7-ee22-4b8f-a4da-13d0cf3c5761",
      traps: [
        {
          title: "Leaving the radii out of the perimeter",
          body: "A sector of radius 21 cm and angle 60° has arc 22 cm, but its perimeter is 22 + 2 × 21 = 64 cm (board 2024 MCQ).",
        },
        {
          title: "Using the diameter as the radius",
          body: "An arc of a circle of diameter 10 cm at 144°: r = 5, so the arc is (144/360) × 2π × 5 = 4π cm (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmar-find",
      name: "Finding the angle or the radius",
      intuition:
        "Turn the formula round. If the area or the arc is given, the unknown angle is the fraction of the full circle times 360. If both the arc and the area are given, the radius comes straight from area = ½ × arc × radius.",
      definition:
        "- Angle from the area: \\(\\theta = \\dfrac{A}{\\pi r^2} \\times 360\\).\n" +
        "- Angle from the arc: \\(\\theta = \\dfrac{l}{2\\pi r} \\times 360\\).\n" +
        "- Radius from arc and area: \\(r = \\dfrac{2A}{l}\\).\n" +
        "- Perimeter given: arc \\(=\\) perimeter \\(- 2r\\), then use the arc.\n" +
        "- A sector that is a fraction \\(k\\) of the circle has angle \\(360k\\).\n" +
        "- Circumferences and radii are in the same ratio; areas are in the **square** of that ratio.",
      formula: {
        label: "Angle and radius",
        latex: "\\theta = \\frac{l}{2\\pi r} \\times 360, \\qquad r = \\frac{2A}{l}",
      },
      authoredExample: {
        prompt: "A sector of a circle of radius 10.5 cm has perimeter 32 cm. Find its angle and its area. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Arc \\(= 32 - 21 = 11\\) cm.",
          "\\(\\theta = \\dfrac{11}{2 \\times \\frac{22}{7} \\times 10.5} \\times 360 = \\dfrac{11}{66} \\times 360 = 60^\\circ\\).",
          "Area \\(= \\dfrac{1}{2} \\times 11 \\times 10.5 = 57.75\\) cm².",
        ],
        answer: "60°, 57.75 cm²",
      },
      selfCheckExample: {
        prompt: "A sector of a circle of radius 14 cm has area 77 cm². Find its angle. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "The circle's area is 616 cm², and \\(\\dfrac{77}{616} = \\dfrac{1}{8}\\).",
        ],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "A sector has arc \\(6\\pi\\) cm and area \\(27\\pi\\) cm². Find the radius.", answer: "r = 2 × 27π ÷ 6π = 9 cm" },
        { prompt: "A sector's area is \\(\\dfrac{5}{18}\\) of the circle's area. Find its angle.", answer: "100°" },
        { prompt: "The circumferences of two circles are in the ratio 2 : 3. Find the ratio of their areas.", answer: "4 : 9" },
      ],
      pyqExampleId: "5aa47246-496b-426c-88da-b6297f292234",
      traps: [
        {
          title: "Squaring a ratio that should stay linear",
          body: "Circumferences in the ratio 4 : 5 give radii in the ratio 4 : 5, not 16 : 25; only the areas square it (board 2023 MCQ).",
        },
        {
          title: "Using the radius for a wheel's turn",
          body: "One turn of a wheel covers its circumference: a 63 cm diameter wheel goes 100 × π × 63 = 19800 cm = 198 m in 100 turns (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmar-sweep",
      name: "Clock hands, wipers and equal sectors",
      intuition:
        "First get the angle, then use the sector formula. The angle comes from the story: how far a clock hand turns, how many equal pieces a circle is cut into, or the angle a wiper or a lighthouse beam sweeps.",
      definition:
        "- Minute hand: \\(360^\\circ\\) in 60 minutes, so \\(6^\\circ\\) a minute.\n" +
        "- Hour hand: \\(360^\\circ\\) in 12 hours, so \\(30^\\circ\\) an hour and \\(\\dfrac{1}{2}^\\circ\\) a minute.\n" +
        "- A circle cut into \\(n\\) equal sectors: each has angle \\(\\dfrac{360^\\circ}{n}\\) (umbrella ribs, pizza slices).\n" +
        "- \\(k\\) diameters cut a circle into \\(2k\\) equal sectors.\n" +
        "- Two wipers that do not overlap clean two sectors: double one sector's area.",
      formula: {
        label: "Clock hands",
        latex: "\\text{minute hand: } 6^\\circ \\text{ per min}, \\qquad \\text{hour hand: } 0.5^\\circ \\text{ per min}",
      },
      authoredExample: {
        prompt: "The minute hand of a clock is 21 cm long. Find the area it sweeps in 20 minutes. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Angle \\(= 20 \\times 6^\\circ = 120^\\circ\\), one third of the circle.",
          "Area \\(= \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 441 = \\dfrac{1386}{3} = 462\\) cm².",
        ],
        answer: "462 cm²",
      },
      selfCheckExample: {
        prompt: "Through what angle does the hour hand turn from 2:00 to 3:30?",
        steps: [
          "90 minutes at \\(\\dfrac{1}{2}^\\circ\\) a minute.",
        ],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "An umbrella of radius 35 cm has 10 equally spaced ribs. Find the area between two adjacent ribs. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "3850 ÷ 10 = 385 cm²" },
        { prompt: "A pizza is cut into 8 equal slices. Find the angle of each slice.", answer: "45°" },
        { prompt: "The hour hand of a clock is 14 cm long. Find the area it sweeps from 9 a.m. to 11 a.m.", answer: "60°: 616 ÷ 6 = 308/3 ≈ 102.67 cm²" },
      ],
      pyqExampleId: "ea63360b-7345-4e3b-aa88-9ec2056843f9",
      traps: [
        {
          title: "Turning the hour hand at the minute hand's rate",
          body: "From 7:20 to 7:55 the hour hand turns 35 × ½ = 17.5° (board 2023), and from 7:00 to 8:10 it turns 70 × ½ = 35° (board 2026).",
        },
        {
          title: "Counting diameters as sectors",
          body: "Five diameters cut the brooch into ten equal sectors of 36° each, not five of 72° (board 2026 case study).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmar-shaded",
      name: "Shaded regions made of sectors",
      intuition:
        "Most shaded figures are a big area minus pieces you know, or several sectors added up. Sectors drawn at the corners of a polygon with the same radius combine: their angles add to the polygon's angle sum.",
      definition:
        "- Shaded area \\(=\\) whole figure \\(-\\) unshaded parts, or the sum of the shaded parts.\n" +
        "- An animal tied at a corner of a square or rectangle grazes a **quadrant** (\\(90^\\circ\\) sector), if the rope is shorter than the sides.\n" +
        "- Equal-radius sectors at the three vertices of a triangle add to \\(180^\\circ\\): a semicircle.\n" +
        "- At the four corners of a quadrilateral they add to \\(360^\\circ\\): one full circle.\n" +
        "- Use the value of \\(\\pi\\) the question gives, and give areas in square units.",
      formula: {
        label: "Sectors at a triangle's vertices",
        latex: "\\frac{\\angle A + \\angle B + \\angle C}{360} \\times \\pi r^2 = \\frac{1}{2}\\pi r^2",
      },
      authoredExample: {
        prompt: "In a square of side 14 cm, quadrants of radius 7 cm are drawn at all four corners. Find the area of the square not covered by them. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Four quadrants make one full circle of radius 7: \\(\\dfrac{22}{7} \\times 49 = 154\\) cm².",
          "Uncovered area \\(= 196 - 154 = 42\\) cm².",
        ],
        answer: "42 cm²",
      },
      selfCheckExample: {
        prompt: "Circles of radius 3.5 cm are drawn with the vertices of a triangle as centres. Find the total area of the three sectors inside the triangle. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "The angles add to \\(180^\\circ\\): a semicircle of radius 3.5 cm.",
        ],
        answer: "19.25 cm²",
      },
      practiceSet: [
        { prompt: "A goat is tied at a corner of a 20 m by 15 m rectangular field with a 7 m rope. Find the area it can graze. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "A quadrant: 38.5 m²" },
        { prompt: "In the last question the rope is made 14 m long. By how much does the grazing area increase?", answer: "154 − 38.5 = 115.5 m²" },
        { prompt: "A circle is drawn inside a square of side 10 cm, touching all four sides. Find the area between them. (Use \\(\\pi = 3.14\\).)", answer: "100 − 78.5 = 21.5 cm²" },
      ],
      pyqExampleId: "9a296f34-0b36-4132-8e8b-6fc00ca5baa3",
      traps: [
        {
          title: "Finding each sector's angle separately",
          body: "Sectors of 35°, 50° and 95° with radius 5 cm add to 180°, so the shaded area is half the circle, (1/2) × π × 25 (board 2025).",
        },
        {
          title: "Taking a semicircle for a corner peg",
          body: "A horse tied at a corner of a square field grazes a 90° sector, a quarter of the circle, not a half (board 2023).",
        },
      ],
    },
  ],
};
