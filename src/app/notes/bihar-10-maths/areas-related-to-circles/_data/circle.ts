import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AR_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Perimeter and Area of a Circle",
  title: "Circumference, Area and Ratios of Circles",
  oneLineDefinition:
    "The boundary of a circle of radius r is 2πr and the space inside it is πr², so lengths grow with r and areas grow with r².",
  whyItMatters:
    "13 questions, the bigger page of the chapter, and the Bihar paper asked it in all three years: four in 2024, three in 2025 and six in 2026. Eleven are one-mark MCQs: the ratio of radii, circumferences and areas (every year), a circle and a square of equal area (2024 and 2026), a wheel's distance (2024), a wire rebent into a square and the perimeter of a semicircle (2026). Two are short answers: a circle whose circumference equals the sum of two others (2025), and the circumference and area for a diameter of 28 cm (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmar-circumference",
      name: "Circumference and area of a circle",
      intuition:
        "The circumference is a length, the distance once round the edge. The area is a space, the ground the circle covers. One uses r and the other uses r times r, so never mix their units.",
      definition:
        "- **Circumference** \\(C = 2\\pi r = \\pi d\\), where \\(d = 2r\\) is the diameter. Unit: cm or m.\n" +
        "- **Area** \\(A = \\pi r^2\\). Unit: cm² or m².\n" +
        "- If the question gives the diameter, halve it first to get \\(r\\).\n" +
        "- **Semicircle:** half the circle plus the straight edge, so perimeter \\(= \\pi r + 2r\\) and area \\(= \\tfrac{1}{2}\\pi r^2\\).\n" +
        "- The present NCERT chapter starts at sectors and takes these formulas as known from earlier classes. The Bihar paper still asks them every year, so learn them well.",
      formula: {
        label: "Circumference and area",
        latex: "C = 2\\pi r, \\quad A = \\pi r^2",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(C\\)", meaning: "circumference, the length round the edge" },
          { symbol: "\\(A\\)", meaning: "area enclosed by the circle" },
        ],
      },
      authoredExample: {
        prompt: "Find the circumference and the area of a circle of diameter 42 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(d = 42\\) cm, so \\(r = 21\\) cm.",
          "Circumference \\(= 2\\pi r = 2 \\times \\dfrac{22}{7} \\times 21 = 132\\) cm.",
          "Area \\(= \\pi r^2 = \\dfrac{22}{7} \\times 21 \\times 21 = 1386\\) cm².",
        ],
        answer: "132 cm and 1386 cm²",
      },
      selfCheckExample: {
        prompt: "The area of a circle is \\(81\\pi\\) cm². Find its circumference in terms of \\(\\pi\\).",
        steps: ["\\(\\pi r^2 = 81\\pi\\) gives \\(r = 9\\) cm.", "\\(C = 2\\pi \\times 9\\)."],
        answer: "\\(18\\pi\\) cm",
      },
      practiceSet: [
        {
          prompt: "Find the perimeter of a semicircle of radius 7 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{22}{7} \\times 7 + 14 = 22 + 14 = 36\\) cm",
        },
        {
          prompt: "The circumference of a circle is 66 cm. Find its radius. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(2 \\times \\dfrac{22}{7} \\times r = 66\\), so \\(r = 10.5\\) cm",
        },
      ],
      pyqExampleId: "f3cdab15-389b-48d7-a4c6-60ed7072e58c",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "A circle of diameter 10 cm has radius 5 cm. Putting 10 into \\(\\pi r^2\\) makes the area four times too big.",
        },
        {
          title: "Leaving the diameter out of a semicircle",
          body: "The edge of a semicircle is the curved half, \\(\\pi r\\), and the straight diameter, \\(2r\\). An answer of \\(\\pi r\\) alone is only the curved part.",
        },
        {
          title: "Wrong unit",
          body: "A circumference is in cm, an area in cm². Writing cm² for a length, or cm for an area, can cost the mark even when the number is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmar-wheel-wire",
      name: "Wheels, wires and joining circles",
      intuition:
        "A wheel moves forward one circumference for each turn. A wire keeps its length when it is bent into a new shape. Both questions come down to the circumference.",
      definition:
        "- **Wheel:** distance in \\(n\\) turns \\(= n \\times 2\\pi r\\). Turns needed for a distance \\(= \\dfrac{\\text{distance}}{2\\pi r}\\), with both in the same unit.\n" +
        "- **Wire rebent:** the length of the wire is the circumference. As a square, side \\(= \\dfrac{2\\pi r}{4}\\); as a rectangle, \\(2(l + b) = 2\\pi r\\).\n" +
        "- **One circle equal to two:** if its circumference is the sum of two circumferences, \\(2\\pi R = 2\\pi r_1 + 2\\pi r_2\\), so \\(R = r_1 + r_2\\).\n" +
        "- If its area is the sum of two areas, \\(\\pi R^2 = \\pi r_1^2 + \\pi r_2^2\\), so \\(R^2 = r_1^2 + r_2^2\\). Do not add the radii here.",
      formula: {
        label: "Distance covered by a wheel",
        latex: "\\text{distance} = n \\times 2\\pi r",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of turns of the wheel" },
          { symbol: "\\(r\\)", meaning: "radius of the wheel" },
        ],
      },
      authoredExample: {
        prompt: "A wheel of radius 35 cm makes 10 turns. How far does it move? (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Given: \\(r = 35\\) cm, \\(n = 10\\).",
          "One turn: \\(2\\pi r = 2 \\times \\dfrac{22}{7} \\times 35 = 220\\) cm.",
          "10 turns: \\(10 \\times 220 = 2200\\) cm \\(= 22\\) m.",
        ],
        answer: "2200 cm, that is 22 m",
      },
      selfCheckExample: {
        prompt: "A wire bent into a circle of radius 21 cm is bent again into a square. Find the side of the square. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: ["Wire length \\(= 2 \\times \\dfrac{22}{7} \\times 21 = 132\\) cm.", "Side \\(= \\dfrac{132}{4}\\)."],
        answer: "33 cm",
      },
      practiceSet: [
        {
          prompt: "How many turns does a wheel of diameter 70 cm make to cover 1.1 km? (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "One turn is 220 cm; \\(\\dfrac{110000}{220} = 500\\) turns",
        },
        {
          prompt: "Find the radius of a circle whose area equals the sum of the areas of two circles of radii 8 cm and 6 cm.",
          answer: "\\(R^2 = 64 + 36 = 100\\), so \\(R = 10\\) cm",
        },
      ],
      pyqExampleId: "4d8e0ed8-426d-4210-a243-8745da1ce0f0",
      traps: [
        {
          title: "Adding radii for areas",
          body: "Adding the radii works only when the circumferences add up. When the AREAS add up, add the squares of the radii and take the square root.",
        },
        {
          title: "Mixing metres and centimetres",
          body: "A wheel in cm and a road in km must be brought to one unit before you divide. 1 km is 100000 cm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmar-ratios",
      name: "Ratios of radii, circumferences and areas",
      intuition:
        "Make one circle twice as wide and its edge also doubles, but its area grows four times. Lengths follow the radius; areas follow the square of the radius.",
      definition:
        "- \\(\\dfrac{C_1}{C_2} = \\dfrac{2\\pi r_1}{2\\pi r_2} = \\dfrac{r_1}{r_2}\\): circumferences are in the **same** ratio as the radii (and the diameters).\n" +
        "- \\(\\dfrac{A_1}{A_2} = \\dfrac{\\pi r_1^2}{\\pi r_2^2} = \\dfrac{r_1^2}{r_2^2}\\): areas are in the ratio of the **squares** of the radii.\n" +
        "- Going back from areas to radii, take the **square root** of each term.\n" +
        "- From a circumference ratio to an area ratio: square both terms.",
      formula: {
        label: "Ratio of areas",
        latex: "\\frac{A_1}{A_2} = \\left(\\frac{r_1}{r_2}\\right)^2 = \\left(\\frac{C_1}{C_2}\\right)^2",
      },
      authoredExample: {
        prompt: "The radii of two circles are in the ratio \\(2 : 5\\). Find the ratio of (i) their circumferences, (ii) their areas.",
        steps: [
          "(i) Circumferences follow the radii: \\(2 : 5\\).",
          "(ii) Areas follow the squares: \\(2^2 : 5^2 = 4 : 25\\).",
        ],
        answer: "(i) \\(2 : 5\\), (ii) \\(4 : 25\\)",
      },
      selfCheckExample: {
        prompt: "The areas of two circles are in the ratio \\(36 : 121\\). Find the ratio of their radii.",
        steps: ["Take the square root of each term: \\(\\sqrt{36} : \\sqrt{121}\\)."],
        answer: "\\(6 : 11\\)",
      },
      practiceSet: [
        {
          prompt: "The radius of one circle is 5 times the radius of another. Find the ratio of their areas.",
          answer: "\\(5^2 : 1 = 25 : 1\\)",
        },
        {
          prompt: "The diameters of two circles are in the ratio \\(7 : 2\\). Find the ratio of their circumferences.",
          answer: "\\(7 : 2\\), the same as the diameters",
        },
      ],
      pyqExampleId: "c78872df-0b16-464b-9621-b92ef9bf122d",
      traps: [
        {
          title: "Keeping the radius ratio for areas",
          body: "If the radii are \\(2 : 5\\), the areas are not \\(2 : 5\\). Square both terms: \\(4 : 25\\).",
        },
        {
          title: "Squaring when going back to radii",
          body: "From areas to radii you take square roots, not squares. Areas \\(25 : 49\\) give radii \\(5 : 7\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmar-circle-square",
      name: "A circle and a square of equal area",
      intuition:
        "When a circle and a square cover the same ground, set the two area formulas equal. That gives the side in terms of the radius, and then any ratio follows.",
      definition:
        "- Equal areas: \\(\\pi r^2 = a^2\\), so \\(a = r\\sqrt{\\pi}\\).\n" +
        "- Perimeters: circle \\(2\\pi r\\), square \\(4a = 4r\\sqrt{\\pi}\\).\n" +
        "- Ratio, circle to square: \\(\\dfrac{2\\pi r}{4r\\sqrt{\\pi}} = \\dfrac{\\sqrt{\\pi}}{2}\\), using \\(\\pi = \\sqrt{\\pi} \\times \\sqrt{\\pi}\\).\n" +
        "- Equal perimeters instead: \\(2\\pi r = 4a\\), so \\(a = \\dfrac{\\pi r}{2}\\). Then compare the areas.",
      formula: {
        label: "Equal areas",
        latex: "\\pi r^2 = a^2 \\Rightarrow a = r\\sqrt{\\pi}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(a\\)", meaning: "side of the square" },
        ],
      },
      authoredExample: {
        prompt: "A circle and a square have equal perimeters. Find the ratio of the area of the circle to the area of the square.",
        steps: [
          "\\(2\\pi r = 4a\\), so \\(a = \\dfrac{\\pi r}{2}\\).",
          "Area of the square \\(= a^2 = \\dfrac{\\pi^2 r^2}{4}\\).",
          "Ratio \\(= \\pi r^2 : \\dfrac{\\pi^2 r^2}{4} = 1 : \\dfrac{\\pi}{4} = 4 : \\pi\\).",
          "With \\(\\pi = \\dfrac{22}{7}\\): \\(4 : \\dfrac{22}{7} = 28 : 22 = 14 : 11\\).",
        ],
        answer: "\\(4 : \\pi\\), that is \\(14 : 11\\)",
      },
      selfCheckExample: {
        prompt: "A circle of radius 7 cm and a square have equal perimeters. Find the side of the square. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: ["Circle: \\(2 \\times \\dfrac{22}{7} \\times 7 = 44\\) cm.", "Side \\(= \\dfrac{44}{4}\\)."],
        answer: "11 cm",
      },
      practiceSet: [
        {
          prompt: "A circle of radius 5 cm has the same area as a square. Find the side of the square in terms of \\(\\pi\\).",
          answer: "\\(a^2 = 25\\pi\\), so \\(a = 5\\sqrt{\\pi}\\) cm",
        },
      ],
      pyqExampleId: "80753260-b7ad-46f6-971a-154baf6f8cca",
      traps: [
        {
          title: "Turning the ratio upside down",
          body: "The question fixes the order: circle first, then square. The options print the same two numbers both ways round, and only one of them is in the asked order. Write the ratio as a fraction with the circle on top.",
        },
        {
          title: "Stopping at a ratio with r in it",
          body: "Write the side in terms of the radius first, so that \\(r\\) cancels. A ratio with \\(r\\) still in it is not finished.",
        },
      ],
    },
  ],
};
