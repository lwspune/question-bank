import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Area of a Sector: Arc Length, Sector Area, Quadrants and Clock Hands",
  oneLineDefinition:
    "A sector of angle θ is the fraction θ/360 of the whole circle, so its arc is that fraction of 2πr and its area is that fraction of πr².",
  whyItMatters:
    "14 questions, from every paper of 2023 to 2026. Ten are one-mark parts: the angle of a quadrant (2023), the radius from the area or the circumference (2024), arc lengths (2024 and 2026), the angle from an arc (2025), the area of a quadrant (2025 and 2026), the clock hand angle (2025) and the major sector (2026). The four written ones find a sector area (2023 and 2024), a radius from an arc given in terms of π (2025), and the grass a tethered horse can graze (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmar-sector-angles",
      name: "The angle of a sector: quadrants, semicircles and clock hands",
      intuition:
        "A full turn about the centre is 360°. Any sector is a slice of that turn, so its angle tells you what fraction of the circle it is. A clock face makes this easy to picture: the hands sweep out sectors as they move.",
      definition:
        "- A **sector** is the region between two radii and the arc they cut off. The angle between the radii is the **angle of the sector**, \\(\\theta\\).\n" +
        "- The smaller one is the **minor sector**; the rest of the circle is the **major sector**, of angle \\(360^\\circ - \\theta\\).\n" +
        "- A **quadrant** is a quarter of the circle: \\(\\theta = 90^\\circ\\). A **semicircle** is half: \\(\\theta = 180^\\circ\\).\n" +
        "- The **minute hand** turns \\(360^\\circ\\) in 60 minutes, that is \\(6^\\circ\\) every minute.\n" +
        "- The **hour hand** turns \\(360^\\circ\\) in 12 hours, that is \\(30^\\circ\\) every hour.",
      table: {
        columns: ["Sector", "Angle at the centre", "Fraction of the circle"],
        rows: [
          {
            cells: ["Quadrant", "\\(90^\\circ\\)", "One quarter"],
            noteAmber: "Board 2023 asked the angle a quadrant makes at the centre.",
            pyqExampleId: "1a253f1d-4812-4e06-9790-c0e8a7244096",
          },
          {
            cells: ["Semicircle", "\\(180^\\circ\\)", "One half"],
          },
          {
            cells: ["Minute hand in m minutes", "\\(6m\\) degrees", "\\(\\dfrac{m}{60}\\)"],
            noteAmber: "Board 2025 asked the angle the minute hand turns in 5 minutes.",
            pyqExampleId: "d255bd57-a7c5-4159-bc9d-c25e00150a67",
          },
          {
            cells: ["Hour hand in h hours", "\\(30h\\) degrees", "\\(\\dfrac{h}{12}\\)"],
          },
          {
            cells: ["Major sector of a minor sector of angle \\(\\theta\\)", "\\(360^\\circ - \\theta\\)", "\\(1 - \\dfrac{\\theta}{360^\\circ}\\)"],
          },
        ],
      },
      pyqExampleId: "d255bd57-a7c5-4159-bc9d-c25e00150a67",
      practiceSet: [
        {
          prompt: "Through what angle does the minute hand of a clock turn in 40 minutes?",
          answer: "\\(6^\\circ \\times 40 = 240^\\circ\\)",
        },
        {
          prompt: "A round cake is cut into 8 equal slices from the centre. What angle does each slice make at the centre?",
          answer: "\\(\\dfrac{360^\\circ}{8} = 45^\\circ\\)",
        },
      ],
      traps: [
        {
          title: "Using the hour hand's rate for the minute hand",
          body: "The hour hand needs 12 hours for one full turn; the minute hand needs only one hour. So the minute hand turns 6° in each minute: multiply the minutes by 6.",
        },
        {
          title: "Calling a quadrant 45°",
          body: "A quadrant is a quarter of the full 360°, which is 90°. 45° is one eighth of the circle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmar-arc-length",
      name: "Length of an arc",
      intuition:
        "If a sector is one sixth of the circle, its curved edge is one sixth of the way round. So take the full circumference and keep the same fraction of it that the angle is of 360°.",
      definition:
        "- The **arc** of a sector of angle \\(\\theta\\) is \\(\\dfrac{\\theta}{360^\\circ}\\) of the circumference.\n" +
        "- So \\(l = \\dfrac{\\theta}{360^\\circ} \\times 2\\pi r\\).\n" +
        "- **Working back:** if the arc and the radius are given, put them in and solve for \\(\\theta\\); if the arc and the angle are given, solve for \\(r\\).\n" +
        "- When an answer is asked \"in terms of \\(\\pi\\)\", keep \\(\\pi\\) as it is; the \\(\\pi\\) on both sides then cancels when working back.\n" +
        "- The **perimeter of a sector** is the arc plus the two radii: \\(l + 2r\\).",
      formula: {
        label: "Arc of a sector of angle θ",
        latex: "l = \\dfrac{\\theta}{360^\\circ} \\times 2\\pi r",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the arc" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector in degrees" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "An arc of a circle of radius 14 cm subtends an angle of \\(135^\\circ\\) at the centre. Find the length of the arc. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Formula: \\(l = \\dfrac{\\theta}{360^\\circ} \\times 2\\pi r\\).",
          "Substitution: \\(l = \\dfrac{135}{360} \\times 2 \\times \\dfrac{22}{7} \\times 14 = \\dfrac{3}{8} \\times 88\\).",
          "\\(l = 33\\) cm.",
        ],
        answer: "The arc is 33 cm long.",
      },
      selfCheckExample: {
        prompt: "An arc of length \\(4\\pi\\) cm subtends \\(80^\\circ\\) at the centre of a circle. Find the radius.",
        steps: [
          "\\(\\dfrac{80}{360} \\times 2\\pi r = 4\\pi\\), so \\(\\dfrac{4r}{9} = 4\\).",
        ],
        answer: "\\(r = 9\\) cm",
      },
      practiceSet: [
        {
          prompt: "Find the length of an arc of a circle of radius 42 cm that subtends \\(75^\\circ\\) at the centre. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{75}{360} \\times 264 = 55\\) cm",
        },
        {
          prompt: "In a circle of radius 63 cm an arc is 33 cm long. Find the angle it subtends at the centre. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "Circumference \\(= 396\\) cm, so \\(\\theta = \\dfrac{33}{396} \\times 360^\\circ = 30^\\circ\\).",
        },
        {
          prompt: "Find the length of an arc of radius 10 cm and angle \\(54^\\circ\\), in terms of \\(\\pi\\).",
          answer: "\\(\\dfrac{54}{360} \\times 20\\pi = 3\\pi\\) cm",
        },
      ],
      pyqExampleId: "2dc25851-0e16-4292-b6dd-c45655366e02",
      traps: [
        {
          title: "Using πr² for an arc",
          body: "An arc is a length, so it is a fraction of the circumference \\(2\\pi r\\), not of the area. An arc answer is in cm, never cm².",
        },
        {
          title: "Dividing by 180 instead of 360",
          body: "The full turn at the centre is 360°. The fraction is \\(\\theta\\) over 360, whatever the angle is.",
        },
        {
          title: "Giving the arc when the perimeter is asked",
          body: "The perimeter of a sector also includes the two straight radii. Add \\(2r\\) to the arc.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmar-sector-area",
      name: "Area of a sector, a quadrant and the major sector",
      intuition:
        "The area works just like the arc. A sector that is one sixth of the turn covers one sixth of the circle's area. A rope tied at a corner of a field lets an animal sweep a sector whose angle is the corner's angle.",
      definition:
        "- **Area of a sector** of angle \\(\\theta\\): \\(\\dfrac{\\theta}{360^\\circ} \\times \\pi r^2\\).\n" +
        "- **Quadrant:** \\(\\theta = 90^\\circ\\), so its area is \\(\\dfrac{1}{4}\\pi r^2\\).\n" +
        "- **Major sector** = area of the circle minus the minor sector \\(= \\pi r^2 - \\text{minor sector}\\).\n" +
        "- **Tethered animal:** tied by a rope of length r at a corner of a square or rectangular field, it grazes a quadrant of radius r, because the corner angle is 90°. This holds while the rope is shorter than the sides.\n" +
        "- Write the answer in square units (cm², m²).",
      formula: {
        label: "Area of a sector of angle θ",
        latex: "A = \\dfrac{\\theta}{360^\\circ} \\times \\pi r^2",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of the sector" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector in degrees" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a sector of a circle of radius 12 cm whose angle is \\(105^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Formula: \\(A = \\dfrac{\\theta}{360^\\circ} \\times \\pi r^2\\).",
          "Substitution: \\(A = \\dfrac{105}{360} \\times \\dfrac{22}{7} \\times 12 \\times 12 = \\dfrac{7}{24} \\times \\dfrac{22}{7} \\times 144\\).",
          "\\(A = \\dfrac{22 \\times 144}{24} = 22 \\times 6 = 132\\) cm².",
        ],
        answer: "The sector has area 132 cm².",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of radius 6 cm and angle \\(150^\\circ\\), in terms of \\(\\pi\\).",
        steps: [
          "\\(A = \\dfrac{150}{360} \\times \\pi \\times 36 = \\dfrac{5}{12} \\times 36\\pi\\).",
        ],
        answer: "\\(15\\pi\\) cm²",
      },
      practiceSet: [
        {
          prompt: "A goat is tied at one corner of a rectangular field 30 m by 20 m with a rope 14 m long. Find the area it can graze. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "A quadrant of radius 14 m: \\(\\dfrac{1}{4} \\times \\dfrac{22}{7} \\times 196 = 154\\) m².",
        },
        {
          prompt: "In a circle of radius 10 cm the minor sector has area 40 cm². Find the area of the major sector. (Use \\(\\pi = 3.14\\).)",
          answer: "Circle \\(= 314\\) cm², so the major sector is \\(314 - 40 = 274\\) cm².",
        },
        {
          prompt: "Find the area of a quadrant of a circle of radius 2.8 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{1}{4} \\times \\dfrac{22}{7} \\times 7.84 = 6.16\\) cm²",
        },
      ],
      pyqExampleId: "9ac704ac-84dd-4a25-ad22-42105810293b",
      traps: [
        {
          title: "Using the side of the field as the radius",
          body: "The animal can reach only as far as its rope. The radius of the grazed quadrant is the ROPE length; the side of the field matters only to check the rope does not reach past it.",
        },
        {
          title: "Subtracting angles but not areas for the major sector",
          body: "Either find the major angle \\(360^\\circ - \\theta\\) and use the sector formula, or take the circle's area minus the minor sector. Do not subtract the minor area from 360.",
        },
        {
          title: "Using a different π from the one asked",
          body: "If the question names a value of \\(\\pi\\), use that one. Switching to the other value gives a slightly different number and can cost the answer mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmar-radius-back",
      name: "Finding the radius from the area or the circumference",
      intuition:
        "Sometimes the board gives the answer of a circle formula and asks for the radius. Write the formula, put in the number you are given, and undo the steps one at a time.",
      definition:
        "- From the **circumference**: \\(2\\pi r = C\\), so \\(r = \\dfrac{C}{2\\pi}\\). With \\(\\pi = \\dfrac{22}{7}\\), \\(r = \\dfrac{7C}{44}\\).\n" +
        "- From the **area**: \\(\\pi r^2 = A\\), so \\(r^2 = \\dfrac{A}{\\pi}\\), then take the square root.\n" +
        "- The radius is a length: give it in cm or m, not cm².",
      formula: {
        label: "Radius from C or from A",
        latex: "r = \\dfrac{C}{2\\pi}, \\qquad r = \\sqrt{\\dfrac{A}{\\pi}}",
      },
      authoredExample: {
        prompt: "The circumference of a circular park is 220 m. Find its radius. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(2 \\times \\dfrac{22}{7} \\times r = 220\\).",
          "\\(\\dfrac{44}{7} r = 220\\), so \\(r = 220 \\times \\dfrac{7}{44}\\).",
          "\\(r = 35\\) m.",
        ],
        answer: "The radius is 35 m.",
      },
      selfCheckExample: {
        prompt: "The area of a circle is 616 cm². Find its radius. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(r^2 = 616 \\times \\dfrac{7}{22} = 196\\).",
        ],
        answer: "\\(r = 14\\) cm",
      },
      practiceSet: [
        {
          prompt: "The area of a circle is 1256 cm². Find its radius. (Use \\(\\pi = 3.14\\).)",
          answer: "\\(r^2 = \\dfrac{1256}{3.14} = 400\\), so \\(r = 20\\) cm.",
        },
        {
          prompt: "The circumference of a circle is 94.2 cm. Find its radius. (Use \\(\\pi = 3.14\\).)",
          answer: "\\(r = \\dfrac{94.2}{6.28} = 15\\) cm",
        },
      ],
      pyqExampleId: "a60e8f89-306d-42b9-bef3-a63244a48a35",
      traps: [
        {
          title: "Stopping at r²",
          body: "From the area you first get \\(r^2\\). Take the square root before you write the radius.",
        },
        {
          title: "Dividing the circumference by π only",
          body: "\\(\\dfrac{C}{\\pi}\\) is the DIAMETER. Divide by \\(2\\pi\\) for the radius.",
        },
      ],
    },
  ],
};
