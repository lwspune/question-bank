import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_M2_TRICIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Triangles and Circles",
  title: "Triangles and Circles",
  oneLineDefinition:
    "A triangle's area comes from a base and its height or from its three sides; a circle's edge and area both come from its radius.",
  whyItMatters:
    "Ten questions in the bank sit on this page, six of them MODERATE: Heron's formula on three sides, an isosceles triangle from its perimeter, a circle with the same area as a rectangle, a string cut and re-bent. Most take two steps, so the time goes into choosing which formula comes first. Knowing the standard right triangles and the 22/7 habit saves most of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrum2tc-baseheight",
      name: "Half base times height, and the altitude of an isosceles triangle",
      intuition:
        "Every triangle is half of a parallelogram with the same base and height. The height is the straight drop from the opposite corner to the base line, at right angles to it. Any side can be the base, as long as the height you use belongs to that side.",
      definition:
        "- Area \\(= \\frac{1}{2} \\times\\) base \\(\\times\\) height.\n" +
        "- Working backwards, the altitude on a side \\(= \\dfrac{2 \\times \\text{area}}{\\text{that side}}\\).\n" +
        "- **Isosceles triangle** with equal sides \\(a\\): the altitude to the base cuts the base into two equal halves, so altitude\\(^2 = a^2 - \\left(\\frac{\\text{base}}{2}\\right)^2\\).\n" +
        "- If the perimeter and the altitude are given instead, call half the base \\(b\\). Then \\(a + b = \\frac{\\text{perimeter}}{2}\\) and \\(a^2 - b^2 = h^2\\), so \\(a - b = \\dfrac{h^2}{a + b}\\).\n" +
        "- A polygon cut into triangles has an area equal to the sum of the triangles.\n" +
        "- **Fast route:** area goes with base times height. For a second triangle with a new base and a multiple of the area, new height \\(=\\) old height \\(\\times\\) (area multiple) \\(\\times \\dfrac{\\text{old base}}{\\text{new base}}\\). It holds for any two triangles, because it is just the formula used twice.",
      formula: {
        label: "Triangle area and altitude",
        latex: "A = \\frac{1}{2} \\times b \\times h, \\quad h = \\frac{2A}{b}, \\quad h_{\\text{isosceles}}^2 = a^2 - \\left(\\frac{\\text{base}}{2}\\right)^2",
        symbols: [
          { symbol: "\\(b\\)", meaning: "the side taken as base" },
          { symbol: "\\(h\\)", meaning: "the altitude on that side" },
          { symbol: "\\(a\\)", meaning: "each equal side of an isosceles triangle" },
        ],
      },
      authoredExample: {
        prompt: "An isosceles triangle has two equal sides of 13 cm and a base of 10 cm. Find its area.",
        steps: [
          "Half the base is 5 cm.",
          "Altitude \\(= \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\) cm.",
          "Area \\(= \\frac{1}{2} \\times 10 \\times 12 = 60\\ \\text{cm}^2\\).",
        ],
        answer: "\\(60\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "A triangle has a base of 16 cm and an area of 72 \\(\\text{cm}^2\\). Find its height.",
        steps: ["Height \\(= \\frac{2 \\times 72}{16} = \\frac{144}{16} = 9\\) cm."],
        answer: "9 cm",
      },
      practiceSet: [
        { prompt: "A triangle has a base of 14 cm and a height of 9 cm. What is its area?", answer: "\\(63\\ \\text{cm}^2\\)" },
        {
          prompt: "A triangle has an area of 90 \\(\\text{cm}^2\\) and one side of 15 cm. What is the altitude on that side?",
          answer: "12 cm",
        },
        {
          prompt: "A triangle has a base of 10 cm and a height of 12 cm. A second triangle has three times its area and a base of 20 cm. What is the second triangle's height?",
          answer: "18 cm",
        },
        {
          prompt: "An isosceles triangle has a perimeter of 36 cm and an altitude of 12 cm on its base. What is the length of its base?",
          answer: "10 cm (equal sides 13 cm)",
        },
        {
          prompt: "A hexagon is split into four triangles with areas 15, 20, 25 and 30 \\(\\text{cm}^2\\). What is the area of the hexagon?",
          answer: "\\(90\\ \\text{cm}^2\\)",
        },
      ],
      pyqExampleId: "bcb79bd0-609d-46d1-855e-3ccfe033a3dd",
      traps: [
        {
          title: "Using a slanting side as the height",
          body: "The height must meet the base at a right angle. Only in a right triangle is one of the sides itself the height on another side.",
        },
        {
          title: "Using the whole base in the isosceles altitude",
          body: "The altitude splits the base in two, so Pythagoras uses half the base: altitude\\(^2 = a^2 - \\left(\\frac{\\text{base}}{2}\\right)^2\\), not \\(a^2 - \\text{base}^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2tc-heron",
      name: "Three sides: Heron's formula, and the equilateral triangle",
      intuition:
        "When all three sides are known and no height is given, Heron's formula finds the area from the sides alone. An equilateral triangle has its own short formula, and among all triangles with the same perimeter it is the one with the largest area.",
      definition:
        "- Semi-perimeter \\(s = \\frac{a + b + c}{2}\\), and area \\(= \\sqrt{s(s - a)(s - b)(s - c)}\\).\n" +
        "- **Check:** the three brackets \\((s - a) + (s - b) + (s - c)\\) always add up to \\(s\\). If they do not, \\(s\\) is wrong.\n" +
        "- Sides given as a ratio: share the perimeter in that ratio to get the real sides first.\n" +
        "- **Equilateral triangle** of side \\(a\\): area \\(= \\frac{\\sqrt{3}}{4}a^2\\) and height \\(= \\frac{\\sqrt{3}}{2}a\\).\n" +
        "- For a fixed perimeter, the equilateral triangle (each side one third of the perimeter) has the greatest area.\n" +
        "- **Fast route 1:** do not multiply the four numbers out. Break each into primes, pair equal primes, and take one from each pair outside the root.\n" +
        "- **Fast route 2:** spot a right triangle first (3, 4, 5 and its multiples; 5, 12, 13; 8, 15, 17; 7, 24, 25). Then area \\(=\\) half the product of the two shorter sides, with no Heron at all. This is safe only when the longest side squared equals the sum of the other two squared exactly.",
      formula: {
        label: "Heron's formula and the equilateral triangle",
        latex: "s = \\frac{a + b + c}{2}, \\quad A = \\sqrt{s(s - a)(s - b)(s - c)}, \\quad A_{\\text{equilateral}} = \\frac{\\sqrt{3}}{4}a^2",
        symbols: [
          { symbol: "\\(a\\), \\(b\\), \\(c\\)", meaning: "the three sides" },
          { symbol: "\\(s\\)", meaning: "semi-perimeter, half the perimeter" },
        ],
      },
      authoredExample: {
        prompt: "A triangle has sides of 13 cm, 14 cm and 15 cm. Find its area.",
        steps: [
          "\\(s = \\frac{13 + 14 + 15}{2} = 21\\), and the brackets are 8, 7 and 6 (they add to 21).",
          "Area \\(= \\sqrt{21 \\times 8 \\times 7 \\times 6}\\).",
          "In primes: \\(21 \\times 8 \\times 7 \\times 6 = 2^4 \\times 3^2 \\times 7^2\\).",
          "Area \\(= 2^2 \\times 3 \\times 7 = 84\\ \\text{cm}^2\\).",
        ],
        answer: "\\(84\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "An equilateral triangle has a side of 10 cm. Find its area.",
        steps: ["Area \\(= \\frac{\\sqrt{3}}{4} \\times 10^2 = \\frac{100\\sqrt{3}}{4} = 25\\sqrt{3}\\ \\text{cm}^2\\)."],
        answer: "\\(25\\sqrt{3}\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        {
          prompt: "A triangle has sides of 5 cm, 5 cm and 6 cm. What is its area by Heron's formula?",
          answer: "\\(12\\ \\text{cm}^2\\) (\\(s = 8\\))",
        },
        {
          prompt: "The sides of a triangle are in the ratio 3 : 4 : 5 and its perimeter is 48 cm. What is its area?",
          answer: "\\(96\\ \\text{cm}^2\\) (sides 12, 16 and 20 cm, a right triangle)",
        },
        { prompt: "An equilateral triangle has a perimeter of 24 cm. What is its area?", answer: "\\(16\\sqrt{3}\\ \\text{cm}^2\\)" },
        {
          prompt: "Of all triangles with a perimeter of 30 cm, what is the largest area any of them can have?",
          answer: "\\(25\\sqrt{3}\\ \\text{cm}^2\\) (the equilateral one, side 10 cm)",
        },
        {
          prompt: "A triangle has sides of 10 cm, 17 cm and 21 cm. What is the altitude on the 21 cm side?",
          answer: "8 cm (area \\(84\\ \\text{cm}^2\\))",
        },
      ],
      pyqExampleId: "9ecffbed-b6f2-4f5a-9c4b-b3f74c745eda",
      traps: [
        {
          title: "Using the whole perimeter as s",
          body: "\\(s\\) is half the perimeter. With the full perimeter, one of the brackets turns negative or the root comes out far too large.",
        },
        {
          title: "Treating ratio parts as the sides",
          body: "Sides in the ratio 5 : 6 : 7 are not 5, 6 and 7 cm. Divide the perimeter by the sum of the parts to find one part, then scale every side.",
        },
        {
          title: "Using the height formula for the area",
          body: "For an equilateral triangle, \\(\\frac{\\sqrt{3}}{4}a^2\\) is the area and \\(\\frac{\\sqrt{3}}{2}a\\) is the height. Mixing them up is a common wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2tc-circle",
      name: "Circumference and area of a circle",
      intuition:
        "The circumference is how far round a circle is, and the area is how much it holds. Both come from the radius, so nearly every circle question is really a hunt for the radius. Take \\(\\pi = \\frac{22}{7}\\) when the radius is a multiple of 7.",
      definition:
        "- Circumference \\(= 2\\pi r = \\pi d\\), and area \\(= \\pi r^2\\).\n" +
        "- **Semicircle:** perimeter \\(= \\pi r + 2r\\) (the curved half plus the diameter); area \\(= \\frac{1}{2}\\pi r^2\\).\n" +
        "- **Equal areas:** set \\(\\pi r^2\\) equal to the other figure's area, find \\(r^2\\), then take the root.\n" +
        "- **A wheel** covers one circumference in one full turn, so the number of turns \\(=\\) distance \\(\\div\\) circumference.\n" +
        "- Doubling the radius doubles the circumference but makes the area 4 times as big.\n" +
        "- **Fast route:** with \\(\\pi = \\frac{22}{7}\\), \\(r^2 = \\text{area} \\times \\frac{7}{22}\\). Divide by 22 first: the area is nearly always a multiple of 22, and \\(r^2\\) a perfect square such as 196, 441, 1225 or 2401. If \\(r^2\\) does not come out a perfect square, re-read the question for \\(\\pi = 3.14\\) or for a diameter given in place of a radius.",
      formula: {
        label: "Circle",
        latex: "C = 2\\pi r = \\pi d, \\quad A = \\pi r^2, \\quad P_{\\text{semicircle}} = \\pi r + 2r",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius" },
          { symbol: "\\(d\\)", meaning: "diameter, twice the radius" },
        ],
      },
      authoredExample: {
        prompt: "A circle has the same area as a rectangle 44 cm long and 14 cm wide. Find the circumference of the circle. (Take \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Area of the rectangle \\(= 44 \\times 14 = 616\\ \\text{cm}^2\\).",
          "\\(r^2 = 616 \\times \\frac{7}{22} = 28 \\times 7 = 196\\), so \\(r = 14\\) cm.",
          "Circumference \\(= 2 \\times \\frac{22}{7} \\times 14 = 88\\) cm.",
        ],
        answer: "88 cm",
      },
      selfCheckExample: {
        prompt: "A wheel has a radius of 35 cm. How many full turns does it make in travelling 440 m? (Take \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Circumference \\(= 2 \\times \\frac{22}{7} \\times 35 = 220\\) cm \\(= 2.2\\) m.",
          "Turns \\(= 440 \\div 2.2 = 200\\).",
        ],
        answer: "200 turns",
      },
      practiceSet: [
        { prompt: "A circle has a circumference of 154 cm. What is its radius? (Take \\(\\pi = \\frac{22}{7}\\))", answer: "24.5 cm" },
        { prompt: "A circle has a radius of 7 cm. What is its area? (Take \\(\\pi = \\frac{22}{7}\\))", answer: "\\(154\\ \\text{cm}^2\\)" },
        { prompt: "A circle has an area of 1386 \\(\\text{m}^2\\). What is its radius? (Take \\(\\pi = \\frac{22}{7}\\))", answer: "21 m" },
        { prompt: "The radius of a circle is doubled. How many times as big does its area become?", answer: "4 times" },
        { prompt: "A semicircle has a radius of 14 cm. What is its perimeter? (Take \\(\\pi = \\frac{22}{7}\\))", answer: "72 cm" },
      ],
      pyqExampleId: "648c80c4-d6bc-476e-b2a6-fd0d380fb91d",
      traps: [
        {
          title: "Stopping at the radius",
          body: "When the question asks for the circumference or the perimeter of a circular field, the radius is only the middle step. The radius itself is often one of the options.",
        },
        {
          title: "Leaving out the diameter of a semicircle",
          body: "A semicircle's perimeter is the curved edge \\(\\pi r\\) plus the straight edge \\(2r\\). Giving \\(\\pi r\\) alone is a wrong option.",
        },
        {
          title: "Doubling the area when the radius doubles",
          body: "Area goes with the square of the radius, so a radius twice as long gives an area 4 times as big, not 2 times.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2tc-ring",
      name: "Rings, the circle round a right triangle, and a re-bent wire",
      intuition:
        "A ring or a circular track is a big circle with a smaller one taken out. A wire or string bent into a new shape keeps its length, so the old perimeter becomes the new one. And the circle through the corners of a right triangle always has the hypotenuse as its diameter.",
      definition:
        "- **Ring** with outer radius \\(R\\), inner radius \\(r\\) and width \\(w = R - r\\): area \\(= \\pi(R^2 - r^2) = \\pi(R + r)(R - r)\\); inner circumference \\(= 2\\pi(R - w)\\).\n" +
        "- **Circle through the three corners of a right triangle:** the hypotenuse is a diameter, so the radius is half the hypotenuse.\n" +
        "- **Re-bent wire:** the length does not change. A circular wire of radius \\(r\\) becomes a shape with perimeter \\(2\\pi r\\).\n" +
        "- **A wire cut in two:** the two new perimeters add up to the whole length. If they also differ by a known amount, the larger \\(= \\frac{\\text{sum} + \\text{difference}}{2}\\).\n" +
        "- **Fast route 1:** \\(\\pi(R + r)(R - r)\\) avoids squaring two large radii.\n" +
        "- **Fast route 2:** know the right-triangle triples (3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 13, 84, 85) and their multiples. They give the hypotenuse without a square root; for any other pair of legs, work out the root.",
      formula: {
        label: "Ring and circumradius of a right triangle",
        latex: "A_{\\text{ring}} = \\pi(R^2 - r^2) = \\pi(R + r)(R - r), \\quad R_{\\text{right triangle}} = \\frac{\\text{hypotenuse}}{2}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "outer radius of the ring, or the circumradius" },
          { symbol: "\\(r\\)", meaning: "inner radius of the ring" },
        ],
      },
      authoredExample: {
        prompt: "A wire bent into a circle of radius 28 cm is straightened and bent into a square. Find the side of the square. (Take \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Length of the wire \\(= 2 \\times \\frac{22}{7} \\times 28 = 176\\) cm.",
          "The square's perimeter is the same 176 cm, so its side \\(= 176 \\div 4 = 44\\) cm.",
        ],
        answer: "44 cm",
      },
      selfCheckExample: {
        prompt: "A circular park has a radius of 20 m. A path 5 m wide runs just inside its edge. Find the area of the path in terms of \\(\\pi\\).",
        steps: [
          "Outer radius 20 m, inner radius \\(20 - 5 = 15\\) m.",
          "Area \\(= \\pi(20 + 15)(20 - 15) = \\pi \\times 35 \\times 5 = 175\\pi\\ \\text{m}^2\\).",
        ],
        answer: "\\(175\\pi\\ \\text{m}^2\\)",
      },
      practiceSet: [
        {
          prompt: "A right triangle has legs of 5 cm and 12 cm. What is the radius of the circle that passes through its three corners?",
          answer: "6.5 cm",
        },
        { prompt: "A ring has an outer radius of 10 cm and an inner radius of 6 cm. What is its area in terms of \\(\\pi\\)?", answer: "\\(64\\pi\\ \\text{cm}^2\\)" },
        {
          prompt: "A wire 100 cm long is cut into two pieces whose lengths differ by 20 cm. How long is the longer piece?",
          answer: "60 cm",
        },
        {
          prompt: "A wire bent into a square of side 22 cm is re-bent into a circle. What is the radius of the circle? (Take \\(\\pi = \\frac{22}{7}\\))",
          answer: "14 cm",
        },
        {
          prompt: "A right triangle has legs of 8 m and 15 m. A circular track 1 m wide has its outer edge on the circle through the triangle's corners. What is the inner radius of the track?",
          answer: "7.5 m",
        },
      ],
      pyqExampleId: "b3bbd564-9380-4fe9-a2bf-c201475ae5d4",
      traps: [
        {
          title: "Squaring the width for a ring's area",
          body: "A ring's area is \\(\\pi(R^2 - r^2)\\), not \\(\\pi w^2\\) and not \\(\\pi(R - r)^2\\). Find both radii first.",
        },
        {
          title: "Taking the hypotenuse as the radius",
          body: "For the circle round a right triangle, the hypotenuse is the diameter. The radius is half of it.",
        },
        {
          title: "Giving each piece the whole length",
          body: "When a wire is cut in two and each piece is bent into a shape, the two perimeters share the length between them; they add up to it.",
        },
      ],
    },
  ],
};
