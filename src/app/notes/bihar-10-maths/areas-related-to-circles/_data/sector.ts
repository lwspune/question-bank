import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Arc, Sector Area and Clock Hands",
  oneLineDefinition:
    "A sector with angle θ at the centre is θ/360 of the whole circle, so its arc is θ/360 of 2πr and its area is θ/360 of πr².",
  whyItMatters:
    "7 questions, four of them short answers. A minute hand sweeping a sector was asked in 2024 and 2025. The 2026 paper asked the most: a sector area for a radius of 21 cm, a disc cut into three sectors, an arc length MCQ and an MCQ that gives the perimeter and asks for the angle. The 2025 paper also had a sector area MCQ.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmar-arc",
      name: "Length of an arc and perimeter of a sector",
      intuition:
        "The edge of the whole circle is 2πr for 360°. An arc with angle θ gets the same share of that edge as θ is of 360°.",
      definition:
        "- **Sector:** the part of a circle between two radii and the arc joining them. The angle between the radii is the **angle of the sector**.\n" +
        "- **Arc length** \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\), with \\(\\theta\\) in degrees. An arc is a length: cm or m.\n" +
        "- **Perimeter of a sector** \\(= l + 2r\\): the arc and the two radii.\n" +
        "- Given the perimeter, take away \\(2r\\) to get the arc, then solve \\(\\dfrac{\\theta}{360} \\times 2\\pi r = l\\) for \\(\\theta\\).",
      formula: {
        label: "Length of an arc",
        latex: "l = \\frac{\\theta}{360} \\times 2\\pi r",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the arc" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the length of the arc of a sector of radius 14 cm and angle \\(135^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 14\\) cm, \\(\\theta = 135^\\circ\\).",
          "Formula: \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).",
          "\\(\\dfrac{135}{360} = \\dfrac{3}{8}\\) and \\(2 \\times \\dfrac{22}{7} \\times 14 = 88\\).",
          "\\(l = \\dfrac{3}{8} \\times 88 = 33\\) cm.",
        ],
        answer: "33 cm",
      },
      selfCheckExample: {
        prompt: "Find the length of the arc of a sector of radius 9 cm and angle \\(80^\\circ\\), in terms of \\(\\pi\\).",
        steps: ["\\(\\dfrac{80}{360} = \\dfrac{2}{9}\\) and \\(2\\pi r = 18\\pi\\).", "\\(l = \\dfrac{2}{9} \\times 18\\pi\\)."],
        answer: "\\(4\\pi\\) cm",
      },
      practiceSet: [
        {
          prompt: "The perimeter of a sector of radius 35 cm is 125 cm. Find the angle of the sector. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "Arc \\(= 125 - 70 = 55\\) cm; \\(\\dfrac{\\theta}{360} \\times 220 = 55\\), so \\(\\theta = 90^\\circ\\)",
        },
        {
          prompt: "Find the length of the arc of a quadrant of a circle of radius 42 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{1}{4} \\times 264 = 66\\) cm",
        },
      ],
      pyqExampleId: "ee92867e-c73e-4340-9d19-3a64a4dd8d78",
      traps: [
        {
          title: "Using the area formula for an arc",
          body: "An arc comes from \\(2\\pi r\\), not \\(\\pi r^2\\). If an arc answer has the unit cm², the wrong formula was used.",
        },
        {
          title: "Forgetting the two radii",
          body: "The perimeter of a sector is the arc plus both radii. When the perimeter is given, take away \\(2r\\) before you find the angle, or the angle comes out far too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmar-sector-area",
      name: "Area of a sector",
      intuition:
        "Cut a round cake from the centre. A slice with angle θ is θ/360 of the cake, so its area is θ/360 of πr².",
      definition:
        "- **Area of a sector** \\(= \\dfrac{\\theta}{360} \\times \\pi r^2\\).\n" +
        "- Cut the fraction down first: \\(45^\\circ\\) is \\(\\tfrac{1}{8}\\), \\(150^\\circ\\) is \\(\\tfrac{5}{12}\\), \\(225^\\circ\\) is \\(\\tfrac{5}{8}\\).\n" +
        "- **What part of the disc** a sector is: \\(\\dfrac{\\theta}{360}\\) in lowest terms.\n" +
        "- Sectors that fill a disc have angles adding to \\(360^\\circ\\) and areas adding to \\(\\pi r^2\\): use this to check.\n" +
        "- **Major sector** \\(= \\dfrac{360 - \\theta}{360} \\times \\pi r^2\\).",
      formula: {
        label: "Area of a sector",
        latex: "A = \\frac{\\theta}{360} \\times \\pi r^2",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of the sector" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a sector of a circle of radius 14 cm and angle \\(45^\\circ\\). (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 14\\) cm, \\(\\theta = 45^\\circ\\).",
          "Formula: \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\).",
          "\\(\\dfrac{45}{360} = \\dfrac{1}{8}\\) and \\(\\pi r^2 = \\dfrac{22}{7} \\times 196 = 616\\).",
          "\\(A = \\dfrac{1}{8} \\times 616 = 77\\) cm².",
        ],
        answer: "77 cm²",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of a circle of radius 20 cm and angle \\(54^\\circ\\). (Use \\(\\pi = 3.14\\).)",
        steps: ["\\(\\dfrac{54}{360} = \\dfrac{3}{20}\\) and \\(\\pi r^2 = 3.14 \\times 400 = 1256\\).", "\\(A = \\dfrac{3}{20} \\times 1256\\)."],
        answer: "188.4 cm²",
      },
      practiceSet: [
        {
          prompt: "What part of a whole disc is a sector of angle \\(225^\\circ\\)?",
          answer: "\\(\\dfrac{225}{360} = \\dfrac{5}{8}\\)",
        },
        {
          prompt: "In a circle of radius 7 cm, the minor sector has angle \\(60^\\circ\\). Find the area of the major sector. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{300}{360} \\times 154 = \\dfrac{385}{3} \\approx 128.33\\) cm²",
        },
      ],
      pyqExampleId: "2245d7b9-ba05-4a76-92ae-9f1612c643b2",
      traps: [
        {
          title: "Writing 180 in place of 360",
          body: "\\(\\dfrac{\\theta}{180} \\times \\pi r^2\\) gives twice the sector. The whole turn at the centre is \\(360^\\circ\\), so the bottom is 360.",
        },
        {
          title: "Not checking the parts",
          body: "When a disc is cut into sectors, add their areas at the end. If they do not make \\(\\pi r^2\\), one sector has gone wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmar-clock",
      name: "Area swept by a clock hand",
      intuition:
        "A clock hand is a radius turning about the centre. The ground it passes over is a sector, so first turn the time into an angle, then use the sector formula.",
      definition:
        "- The **radius** is the length of the hand.\n" +
        "- The **minute hand** turns \\(360^\\circ\\) in 60 minutes, that is \\(6^\\circ\\) each minute: in \\(m\\) minutes it turns \\(6m\\) degrees.\n" +
        "- The **hour hand** turns \\(360^\\circ\\) in 12 hours, that is \\(30^\\circ\\) each hour.\n" +
        "- **Written answer:** the angle, the fraction of the circle, \\(\\pi r^2\\), then the area with cm².",
      formula: {
        label: "Angle turned by the minute hand",
        latex: "\\theta = 6m",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "angle turned, in degrees" },
          { symbol: "\\(m\\)", meaning: "time in minutes" },
        ],
      },
      authoredExample: {
        prompt: "The minute hand of a clock is 21 cm long. Find the area it sweeps in 10 minutes. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 21\\) cm, time 10 minutes.",
          "Angle: \\(\\theta = 6 \\times 10 = 60^\\circ\\), which is \\(\\dfrac{60}{360} = \\dfrac{1}{6}\\) of the circle.",
          "\\(\\pi r^2 = \\dfrac{22}{7} \\times 441 = 1386\\).",
          "Area \\(= \\dfrac{1}{6} \\times 1386 = 231\\) cm².",
        ],
        answer: "231 cm²",
      },
      selfCheckExample: {
        prompt: "The minute hand of a clock is 14 cm long. Find the area it sweeps in 15 minutes. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: ["Angle \\(= 6 \\times 15 = 90^\\circ\\), a quarter of the circle.", "\\(\\pi r^2 = 616\\), so area \\(= \\dfrac{616}{4}\\)."],
        answer: "154 cm²",
      },
      practiceSet: [
        {
          prompt: "Through what angle does the minute hand of a clock turn in 25 minutes?",
          answer: "\\(6 \\times 25 = 150^\\circ\\)",
        },
        {
          prompt: "The hour hand of a clock is 3.5 cm long. Find the area it sweeps from 12 o'clock to 3 o'clock. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(90^\\circ\\): \\(\\dfrac{1}{4} \\times \\dfrac{22}{7} \\times 12.25 = 9.625\\) cm²",
        },
      ],
      pyqExampleId: "94e49ad7-7800-4429-af6a-807f94f316b9",
      traps: [
        {
          title: "One degree a minute",
          body: "The minute hand turns \\(6^\\circ\\) a minute, not \\(1^\\circ\\). So 30 minutes is \\(180^\\circ\\), half the circle.",
        },
        {
          title: "Mixing up the two hands",
          body: "The hour hand turns only \\(30^\\circ\\) in an hour, while the minute hand turns a full \\(360^\\circ\\). Read which hand the question names.",
        },
      ],
    },
  ],
};
