import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Arc Length and Area of a Sector",
  oneLineDefinition:
    "A sector with angle θ at the centre is the fraction θ/360 of its circle, so its arc is θ/360 of the circumference 2πr and its area is θ/360 of πr².",
  whyItMatters:
    "3 questions, one a year from 2024 to 2026. The 2025 MCQ gave the arc and the radius and asked for the angle. The 2024 written sum gave the area and the arc of a sector and asked for its radius and angle. The 2026 sum was a hand fan: the cloth is the area of a sector, and the wire runs along its arc and both radii.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmar-arc",
      name: "Arc length, and the angle from an arc",
      intuition:
        "Walk once round a circle and you cover 2πr while turning through 360°. Turn through only θ and you cover only that share of the walk. So an arc is the same fraction of 2πr as its angle is of 360°.",
      definition:
        "- **Length of an arc** of angle \\(\\theta\\) in a circle of radius \\(r\\): \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).\n" +
        "- Make the fraction simple first: \\(45^\\circ\\) is \\(\\tfrac{1}{8}\\), \\(108^\\circ\\) is \\(\\tfrac{3}{10}\\), \\(135^\\circ\\) is \\(\\tfrac{3}{8}\\).\n" +
        "- **To find the angle** when the arc is given, turn the formula round: \\(\\theta = \\dfrac{l \\times 360}{2\\pi r}\\).\n" +
        "- If the arc is given in terms of \\(\\pi\\) (like \\(5\\pi\\) cm), the \\(\\pi\\) on both sides cancels and no value of \\(\\pi\\) is needed.\n" +
        "- An arc is a length: its unit is cm or m.",
      formula: {
        label: "Length of an arc",
        latex: "l = \\frac{\\theta}{360} \\times 2\\pi r",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the arc" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector at the centre, in degrees" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the length of the arc of a sector of angle \\(45^\\circ\\) in a circle of radius 14 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 14\\) cm, \\(\\theta = 45^\\circ\\).",
          "Formula: \\(l = \\dfrac{\\theta}{360} \\times 2\\pi r\\).",
          "\\(\\dfrac{45}{360} = \\dfrac{1}{8}\\) and \\(2 \\times \\dfrac{22}{7} \\times 14 = 88\\).",
          "\\(l = \\dfrac{1}{8} \\times 88 = 11\\).",
        ],
        answer: "11 cm",
      },
      selfCheckExample: {
        prompt: "An arc that makes \\(120^\\circ\\) at the centre is \\(8\\pi\\) cm long. Find the radius of the circle.",
        steps: [
          "\\(\\dfrac{120}{360} = \\dfrac{1}{3}\\), so \\(\\dfrac{1}{3} \\times 2\\pi r = 8\\pi\\).",
          "\\(2r = 24\\).",
        ],
        answer: "\\(r = 12\\) cm",
      },
      practiceSet: [
        { prompt: "An arc of angle \\(40^\\circ\\) in a circle is 6 cm long. Find the circumference of the circle.", answer: "\\(40^\\circ\\) is \\(\\tfrac{1}{9}\\) of the circle, so the circumference is \\(9 \\times 6 = 54\\) cm" },
        { prompt: "Find the length of an arc of angle \\(108^\\circ\\) in a circle of radius 35 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "\\(\\dfrac{3}{10} \\times 220 = 66\\) cm" },
        { prompt: "Find the perimeter of a sector of angle \\(135^\\circ\\) and radius 14 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "Arc \\(= \\dfrac{3}{8} \\times 88 = 33\\) cm, perimeter \\(= 33 + 14 + 14 = 61\\) cm" },
      ],
      pyqExampleId: "9ff0be9e-9d3d-4795-8690-164065acb75b",
      traps: [
        {
          title: "Turning the fraction upside down",
          body: "When you solve for the angle, \\(\\theta\\) goes on top: \\(\\theta = \\dfrac{l \\times 360}{2\\pi r}\\). A quick check: the angle must be less than \\(360^\\circ\\), and a short arc must give a small angle.",
        },
        {
          title: "Using πr in place of 2πr",
          body: "The full boundary of a circle is \\(2\\pi r\\). Leaving out the 2 gives exactly half the arc, and in an MCQ that half value is often one of the options.",
        },
        {
          title: "Writing cm² for an arc",
          body: "An arc is a length, so it is in cm or m. If your arc has cm², you used \\(\\pi r^2\\) by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmar-area",
      name: "Area of a sector, and the radius from the area and the arc",
      intuition:
        "A sector is a slice of the round region, cut from the centre. A slice with angle θ holds θ/360 of the whole area πr². When the arc is known, the slice behaves like a triangle with base the arc and height the radius, so its area is half of arc times radius.",
      definition:
        "- **Area of a sector** of angle \\(\\theta\\): \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\).\n" +
        "- **A quadrant** is a sector of \\(90^\\circ\\): its area is \\(\\tfrac{1}{4}\\pi r^2\\).\n" +
        "- **With the arc known:** \\(A = \\tfrac{1}{2} \\times l \\times r\\). So \\(r = \\dfrac{2A}{l}\\). Once \\(r\\) is found, the arc formula gives the angle.\n" +
        "- **Major sector** \\(= \\pi r^2\\) minus the minor sector.\n" +
        "- Use the value of \\(\\pi\\) the question names. Area is in cm² or m².",
      formula: {
        label: "Area of a sector",
        latex: "A = \\frac{\\theta}{360} \\times \\pi r^2 = \\frac{1}{2} l r",
        symbols: [
          { symbol: "\\(A\\)", meaning: "area of the sector" },
          { symbol: "\\(\\theta\\)", meaning: "angle of the sector, in degrees" },
          { symbol: "\\(l\\)", meaning: "length of its arc" },
          { symbol: "\\(r\\)", meaning: "radius" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a sector of angle \\(140^\\circ\\) in a circle of radius 6 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 6\\) cm, \\(\\theta = 140^\\circ\\).",
          "Formula: \\(A = \\dfrac{\\theta}{360} \\times \\pi r^2\\).",
          "\\(\\dfrac{140}{360} = \\dfrac{7}{18}\\) and \\(\\pi r^2 = \\dfrac{22}{7} \\times 36 = \\dfrac{792}{7}\\).",
          "\\(A = \\dfrac{7}{18} \\times \\dfrac{792}{7} = \\dfrac{792}{18} = 44\\).",
        ],
        answer: "44 cm²",
      },
      selfCheckExample: {
        prompt: "The area of a sector of a circle of radius 10 cm is \\(25\\pi\\) cm². Find the angle of the sector.",
        steps: [
          "\\(\\dfrac{\\theta}{360} \\times \\pi \\times 100 = 25\\pi\\), so \\(\\dfrac{\\theta}{360} = \\dfrac{25}{100} = \\dfrac{1}{4}\\).",
          "\\(\\theta = \\dfrac{360}{4}\\).",
        ],
        answer: "\\(90^\\circ\\), a quadrant",
      },
      practiceSet: [
        { prompt: "Find the area of a quadrant of a circle of radius 8 cm. (Use \\(\\pi = 3.14\\).)", answer: "\\(\\tfrac{1}{4} \\times 3.14 \\times 64 = 50.24\\) cm²" },
        { prompt: "A sector of radius 12 cm has an arc 10 cm long. Find its area.", answer: "\\(\\tfrac{1}{2} \\times 10 \\times 12 = 60\\) cm²" },
        { prompt: "Find the area of a sector of angle \\(210^\\circ\\) in a circle of radius 6 cm, in terms of \\(\\pi\\).", answer: "\\(\\dfrac{7}{12} \\times 36\\pi = 21\\pi\\) cm²" },
      ],
      pyqExampleId: "15cc831e-7617-46ed-9a6d-36254baaa4dc",
      traps: [
        {
          title: "Using ½ l r with the angle",
          body: "\\(A = \\tfrac{1}{2} l r\\) needs the arc LENGTH \\(l\\), not the angle. Put the angle in it and the answer is meaningless.",
        },
        {
          title: "180 in place of 360",
          body: "\\(\\dfrac{\\theta}{180} \\times \\pi r^2\\) is twice the sector. The bottom of the fraction is always 360, because the whole circle is \\(360^\\circ\\).",
        },
        {
          title: "Squaring the diameter",
          body: "If the question gives the diameter, halve it before you square. Squaring the diameter makes the area four times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmar-fan",
      name: "Things shaped like a sector: cloth and wire",
      intuition:
        "A hand fan, a slice of cake, a sector-shaped garden: each is a sector. Ask what the question wants. Cloth, paint or grass covers the inside, so it is an area. Wire, ribbon or fencing goes round the edge, so it is a length.",
      definition:
        "- **Material that covers** the sector (cloth, paper, grass): use the area \\(\\dfrac{\\theta}{360} \\times \\pi r^2\\).\n" +
        "- **Material that goes round the whole edge** (wire, fence, border): the arc plus the two radii, \\(l + 2r\\).\n" +
        "- If only the curved edge is wanted (the path of a pendulum's tip, lace along the curve), use the arc alone.\n" +
        "- Write each answer with its own unit: cm² for the area and cm for the length.",
      formula: {
        label: "Length round a sector",
        latex: "\\text{perimeter} = \\frac{\\theta}{360} \\times 2\\pi r + 2r",
      },
      authoredExample: {
        prompt: "A garden is in the shape of a sector of radius 28 m and angle \\(45^\\circ\\). Find its area and the length of fencing needed to go all round it. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 28\\) m, \\(\\theta = 45^\\circ\\), which is \\(\\tfrac{1}{8}\\) of the circle.",
          "Area \\(= \\dfrac{1}{8} \\times \\dfrac{22}{7} \\times 28 \\times 28 = \\dfrac{2464}{8} = 308\\) m².",
          "Arc \\(= \\dfrac{1}{8} \\times 2 \\times \\dfrac{22}{7} \\times 28 = \\dfrac{176}{8} = 22\\) m.",
          "Fencing \\(= 22 + 28 + 28 = 78\\) m.",
        ],
        answer: "Area 308 m², fencing 78 m",
      },
      selfCheckExample: {
        prompt: "A tailor cuts a quadrant of radius 14 cm from a square piece of cloth of side 14 cm, with the centre of the quadrant at one corner of the square. How much cloth is left over? (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Square: \\(14 \\times 14 = 196\\) cm².",
          "Quadrant: \\(\\tfrac{1}{4} \\times \\dfrac{22}{7} \\times 196 = 154\\) cm².",
          "Left over: \\(196 - 154\\).",
        ],
        answer: "42 cm²",
      },
      practiceSet: [
        { prompt: "A pendulum 35 cm long swings through an angle of \\(36^\\circ\\). Find the length of the arc its tip moves along. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "\\(\\dfrac{1}{10} \\times 220 = 22\\) cm" },
        { prompt: "A sector of radius 7 cm has a perimeter of 25 cm. How long is its arc?", answer: "\\(25 - 7 - 7 = 11\\) cm" },
        { prompt: "A slice of a round cake of radius 12 cm has an angle of \\(30^\\circ\\). Find the area of its top, in terms of \\(\\pi\\).", answer: "\\(\\dfrac{1}{12} \\times 144\\pi = 12\\pi\\) cm²" },
      ],
      pyqExampleId: "037d2785-76ae-4390-b7cb-96a04c3b5562",
      traps: [
        {
          title: "Wire along the arc only",
          body: "A wire frame or a fence goes along the curved edge AND both straight edges. Leaving out \\(2r\\) loses the last step mark.",
        },
        {
          title: "Area where a length is asked",
          body: "Cloth covers the inside, so it is an area; wire goes round, so it is a length. Read which material each part of the question asks for and answer both parts.",
        },
        {
          title: "Missing units",
          body: "A two-part answer needs two units: cm² for the area and cm for the wire. A bare number for either loses marks.",
        },
      ],
    },
  ],
};
