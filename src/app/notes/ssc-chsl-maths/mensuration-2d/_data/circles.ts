import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M2_CIRCLES_NOTE: SubtopicNote = {
  subtopicName: "Circles, Sectors and Inscribed Figures",
  title: "Circles, Sectors and Inscribed Figures",
  oneLineDefinition:
    "A sector is a fraction of the circle, a ring is one circle minus another, and a figure drawn inside or around a circle is fixed by the one length the two share.",
  whyItMatters:
    "Nine questions in the bank, six EASY and three MODERATE, four from the 2024 shifts and five from the 2025 shifts. Four put a square, rectangle or triangle inside or around a circle, three are rings or paths round a circular field, and two are a sector or its arc.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm2ci-sector",
      name: "Arcs and sectors",
      intuition:
        "A sector is a slice of the circle, like a slice of a round cake. A slice with a 90 degree angle is a quarter of the cake, so its curved edge is a quarter of the circumference and its area a quarter of the circle's. Every sector formula is that fraction, angle over 360, applied to the whole circle.",
      definition:
        "- **Whole circle** of radius \\(r\\): circumference \\(2\\pi r\\), area \\(\\pi r^2\\).\n" +
        "- **Arc length** for an angle \\(\\theta\\) in degrees: \\(l = \\frac{\\theta}{360} \\times 2\\pi r\\).\n" +
        "- **Sector area** \\(= \\frac{\\theta}{360} \\times \\pi r^2\\). When the arc is given instead of the angle, area \\(= \\frac{1}{2} \\times l \\times r\\), with no angle needed.\n" +
        "- **Sector perimeter** \\(= l + 2r\\): the curved edge plus the two radii.\n" +
        "- **In radians** the angle is \\(\\theta = \\frac{l}{r}\\), and then arc \\(= r\\theta\\) and area \\(= \\frac{1}{2}r^2\\theta\\). These short forms work only with radians.\n" +
        "- **Which π**: take \\(\\frac{22}{7}\\) when the radius is a multiple of 7, and leave the answer in \\(\\pi\\) when the options are written that way.",
      formula: {
        label: "Circle and sector",
        latex:
          "C = 2\\pi r \\qquad A = \\pi r^2 \\qquad l = \\frac{\\theta}{360} \\times 2\\pi r \\qquad A_{\\text{sector}} = \\frac{\\theta}{360} \\times \\pi r^2 = \\frac{1}{2} l r \\qquad P_{\\text{sector}} = l + 2r",
      },
      authoredExample: {
        prompt: "A sector of a circle of radius 14 cm has an angle of 90° at the centre. Find its arc length, its area and its perimeter.",
        steps: [
          "90° is \\(\\frac{1}{4}\\) of the circle.",
          "Arc \\(= \\frac{1}{4} \\times 2 \\times \\frac{22}{7} \\times 14 = \\frac{88}{4} = 22\\) cm.",
          "Area \\(= \\frac{1}{4} \\times \\frac{22}{7} \\times 196 = \\frac{616}{4} = 154\\ \\text{cm}^2\\). Check: \\(\\frac{1}{2} \\times 22 \\times 14 = 154\\).",
          "Perimeter \\(= 22 + 2 \\times 14 = 50\\) cm.",
        ],
        answer: "22 cm, 154 cm² and 50 cm",
      },
      selfCheckExample: {
        prompt: "A sector of a circle of radius 6 cm has an area of 6π cm². Find the angle of the sector.",
        steps: [
          "The whole circle is \\(\\pi \\times 36 = 36\\pi\\).",
          "\\(\\frac{\\theta}{360} \\times 36\\pi = 6\\pi\\) gives \\(\\frac{\\theta}{360} = \\frac{1}{6}\\), so \\(\\theta = 60^\\circ\\).",
        ],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "Find the arc length of a sector of radius 9 cm whose angle is 40°.", answer: "2π cm", method: "\\(\\frac{40}{360} \\times 18\\pi\\)." },
        { prompt: "A sector of a circle of radius 20 cm has an arc of 18 cm. Find the area of the sector.", answer: "180 cm²", method: "\\(\\frac{1}{2} \\times 18 \\times 20\\)." },
        { prompt: "Find the perimeter of a sector of radius 6 units whose angle is 60°.", answer: "(12 + 2π) units", method: "Arc \\(\\frac{1}{6} \\times 12\\pi = 2\\pi\\), plus two radii." },
        { prompt: "A circle has a circumference of 88 cm. Find its area.", answer: "616 cm²", method: "\\(r = 14\\), then \\(\\frac{22}{7} \\times 196\\)." },
      ],
      pyqExampleId: "6109b578-d42d-4c94-8fe7-fd23ab9d4a33",
      traps: [
        {
          title: "Giving the arc as the sector's perimeter",
          body:
            "A sector is closed by two radii as well as its arc. For radius 14 and a 90° angle the perimeter is 22 + 28 = 50, not 22.",
        },
        {
          title: "Putting degrees into the radian formula",
          body:
            "Arc \\(= r\\theta\\) and area \\(= \\frac{1}{2}r^2\\theta\\) need the angle in radians. With degrees, use the fraction \\(\\frac{\\theta}{360}\\) of the whole circle.",
        },
        {
          title: "Using the diameter for the radius",
          body:
            "Every circle formula here takes the radius. A circle 14 cm across has radius 7 cm, so its area is 154 cm², not 616 cm².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm2ci-ring",
      name: "Rings and paths round a circle",
      intuition:
        "A path of the same width all round a circular field makes a bigger circle with the same centre. The path itself is the ring between the two circles, so its area is the big circle minus the small one. When a question compares the two areas instead, the π cancels and only the radii are left.",
      definition:
        "- **Ring** between circles of radii \\(R\\) (outer) and \\(r\\) (inner): area \\(= \\pi(R^2 - r^2) = \\pi(R - r)(R + r)\\). The factored form saves a squaring: \\(R - r\\) is often the path's width.\n" +
        "- **A path of width \\(w\\) outside** a circle of radius \\(r\\): \\(R = r + w\\). A path inside the edge: the inner radius is \\(r - w\\).\n" +
        "- **Radius from an area**: \\(r = \\sqrt{\\frac{A}{\\pi}}\\).\n" +
        "- **Area ratio to radius ratio**: if the big circle's area is \\(k\\) times the small one's, then \\(\\frac{R}{r} = \\sqrt{k}\\). So 4 times the area is 2 times the radius, and 2.25 times is 1.5 times.\n" +
        "- **Fast route** for a comparison question: write \\(R = \\sqrt{k}\\,r\\) and \\(R = r + w\\), and solve one linear equation. No π enters at all.",
      formula: {
        label: "Ring",
        latex: "A_{\\text{ring}} = \\pi(R^2 - r^2) = \\pi(R - r)(R + r) \\qquad r = \\sqrt{\\frac{A}{\\pi}} \\qquad \\frac{R}{r} = \\sqrt{\\frac{A_{\\text{outer}}}{A_{\\text{inner}}}}",
      },
      authoredExample: {
        prompt: "A circular pond of radius 21 m has a path 7 m wide all round its edge, outside the pond. Find the area of the path.",
        steps: [
          "Outer radius \\(R = 21 + 7 = 28\\) m.",
          "\\(R^2 - r^2 = (28 - 21)(28 + 21) = 7 \\times 49 = 343\\).",
          "Path \\(= \\frac{22}{7} \\times 343 = 22 \\times 49 = 1078\\ \\text{m}^2\\).",
        ],
        answer: "1078 m²",
      },
      selfCheckExample: {
        prompt: "A circular garden together with a path round it has 4 times the area of the garden alone. The path is 5 m wide. Find the radius of the garden.",
        steps: [
          "Area 4 times means radius \\(\\sqrt{4} = 2\\) times: \\(R = 2r\\).",
          "Also \\(R = r + 5\\). So \\(2r = r + 5\\), and \\(r = 5\\) m.",
        ],
        answer: "5 m",
      },
      practiceSet: [
        { prompt: "Two circles with the same centre have radii 15 cm and 13 cm. Find the area between them, in terms of π.", answer: "56π cm²", method: "\\((15 - 13)(15 + 13)\\pi\\)." },
        {
          prompt: "A running track is the ring between two circles with the same centre, of radii 70 m and 77 m. Find the area of the track.",
          answer: "3234 m²",
          method: "\\(\\frac{22}{7} \\times 7 \\times 147\\).",
        },
        { prompt: "A circular field has an area of 154 m². Find its radius.", answer: "7 m", method: "\\(r^2 = 154 \\times \\frac{7}{22} = 49\\)." },
        {
          prompt: "A circle with a border 1 cm wide round it has 1.44 times the area of the circle alone. Find the radius of the circle.",
          answer: "5 cm",
          method: "\\(\\sqrt{1.44} = 1.2\\), so \\(r + 1 = 1.2r\\).",
        },
      ],
      pyqExampleId: "d820dead-9c40-4655-9d6f-d147d81e9d33",
      traps: [
        {
          title: "Squaring the width for the ring",
          body:
            "A ring's area is \\(\\pi(R^2 - r^2)\\), not \\(\\pi(R - r)^2\\). For radii 28 and 21 the path is 1078 m²; \\(\\pi \\times 7^2 = 154\\) is only a small circle.",
        },
        {
          title: "Adding the width twice to the radius",
          body:
            "A path of width 7 m all round adds 7 to the radius. It adds 14 to the diameter, which is where the doubling belongs.",
        },
        {
          title: "Treating an area ratio as a radius ratio",
          body:
            "If the outer circle has 4 times the area, its radius is 2 times, not 4 times. Take the square root of the area ratio before using it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm2ci-inscribed",
      name: "A figure inside or around a circle",
      intuition:
        "When a square sits inside a circle with its corners on it, the circle's diameter is the square's diagonal. When a circle sits inside a square touching every side, the diameter is the square's side. Every question here hangs on spotting which length the two figures share; after that it is one formula and one subtraction.",
      definition:
        "- **Circle inside a square** of side \\(a\\), touching all four sides: diameter \\(= a\\), so \\(r = \\frac{a}{2}\\).\n" +
        "- **Square inside a circle** of radius \\(r\\), corners on the circle: diagonal \\(= 2r\\), side \\(= r\\sqrt{2}\\), area \\(= 2r^2\\).\n" +
        "- **The largest rectangle** cut from a circle is that square: of all rectangles with the same diagonal, the square has the most area.\n" +
        "- **Equilateral triangle** of side \\(a\\): the circle through its corners has radius \\(\\frac{a}{\\sqrt{3}}\\), and the circle touching its sides has radius \\(\\frac{a}{2\\sqrt{3}}\\), exactly half. So the largest equilateral triangle in a circle of radius \\(r\\) has side \\(r\\sqrt{3}\\).\n" +
        "- **Circle touching all three sides of any triangle** (the incircle): radius \\(= \\frac{\\text{area}}{s}\\), where \\(s\\) is half the perimeter. Find the area by Heron if only the sides are given.\n" +
        "- **Right triangle**: the circle through its corners has the hypotenuse as diameter, radius \\(\\frac{c}{2}\\); the incircle has radius \\(\\frac{a + b - c}{2}\\).\n" +
        "- **Leftover area** \\(=\\) the bigger figure's area minus the smaller one's.",
      formula: {
        label: "Figures in and around a circle",
        latex:
          "A_{\\text{square in circle}} = 2r^2 \\qquad r_{\\text{in}} = \\frac{A}{s} \\qquad R_{\\text{equi}} = \\frac{a}{\\sqrt{3}} \\qquad r_{\\text{equi}} = \\frac{a}{2\\sqrt{3}} \\qquad R_{\\text{right}} = \\frac{c}{2} \\qquad r_{\\text{right}} = \\frac{a + b - c}{2}",
      },
      authoredExample: {
        prompt: "A square is drawn inside a circle of radius 7 cm with its four corners on the circle. Find the area of the circle left outside the square.",
        steps: [
          "The square's diagonal is the diameter, 14 cm, so its area is \\(\\frac{14^2}{2} = 98\\ \\text{cm}^2\\) (or \\(2r^2 = 98\\)).",
          "Circle \\(= \\frac{22}{7} \\times 49 = 154\\ \\text{cm}^2\\).",
          "Left over \\(= 154 - 98 = 56\\ \\text{cm}^2\\).",
        ],
        answer: "56 cm²",
      },
      selfCheckExample: {
        prompt: "Find the radius of the circle that touches all three sides of a triangle with sides 6 cm, 8 cm and 10 cm.",
        steps: [
          "\\(36 + 64 = 100\\), so it is a right triangle with area \\(\\frac{1}{2} \\times 6 \\times 8 = 24\\ \\text{cm}^2\\).",
          "\\(s = 12\\), so \\(r = \\frac{24}{12} = 2\\) cm.",
          "Check: \\(\\frac{6 + 8 - 10}{2} = 2\\).",
        ],
        answer: "2 cm",
      },
      practiceSet: [
        { prompt: "Find the side of the largest equilateral triangle that fits inside a circle of radius 4√3 cm.", answer: "12 cm", method: "\\(r\\sqrt{3} = 4\\sqrt{3} \\times \\sqrt{3}\\)." },
        {
          prompt: "A circle is drawn inside a square of side 14 cm, touching all four sides. Find the area of the square outside the circle.",
          answer: "42 cm²",
          method: "\\(196 - \\frac{22}{7} \\times 49\\).",
        },
        { prompt: "Find the radius of the circle passing through all three corners of a right triangle with sides 9 cm, 12 cm and 15 cm.", answer: "7.5 cm" },
        { prompt: "Find the radius of the circle that touches all three sides of an equilateral triangle of side 10√3 cm.", answer: "5 cm", method: "\\(\\frac{10\\sqrt{3}}{2\\sqrt{3}}\\)." },
        { prompt: "A triangle has an area of 60 cm² and a perimeter of 40 cm. Find the radius of the circle that touches all three of its sides.", answer: "3 cm", method: "\\(s = 20\\), \\(\\frac{60}{20}\\)." },
      ],
      pyqExampleId: "b93837b5-eabc-47b6-a815-8aa53382d2b1",
      traps: [
        {
          title: "Dividing the area by the whole perimeter",
          body:
            "The incircle's radius is the area divided by half the perimeter. A triangle of area 60 and perimeter 40 has inradius 3, not 1.5.",
        },
        {
          title: "Taking the diameter as the inner square's side",
          body:
            "A square with its corners on a circle has the diameter as its diagonal, not its side. In a circle of radius 7 the square's side is \\(7\\sqrt{2}\\) and its area 98, not 196.",
        },
        {
          title: "Mixing up the two circles of an equilateral triangle",
          body:
            "The circle through the corners has radius \\(\\frac{a}{\\sqrt{3}}\\); the circle touching the sides has half of that, \\(\\frac{a}{2\\sqrt{3}}\\). Check which one the question means before you pick.",
        },
      ],
    },
  ],
};
