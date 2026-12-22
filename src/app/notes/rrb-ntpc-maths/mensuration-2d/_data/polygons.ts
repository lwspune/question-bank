import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M2_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Rectangles, Triangles and Regular Hexagons",
  title: "Rectangles, Triangles and Regular Hexagons",
  oneLineDefinition:
    "Areas and perimeters of figures with straight sides: the rectangle and square, the triangle from its base and height or from its three sides, and the regular hexagon built from six equilateral triangles.",
  whyItMatters:
    "Eight questions in the bank. Two are rectangles (an area with a square root in it, and the cost of fencing a field), three are triangles (an equilateral one, an isosceles one, and one whose sides come as a ratio and need Heron's formula), and three are the same question with new numbers in three different shifts: a square and a regular hexagon with the same perimeter. Four of the eight are MODERATE, and each of those four takes two steps, not one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm2po-rectangle",
      name: "Rectangles and squares: area, perimeter and fencing",
      intuition:
        "Area counts how many unit squares fit inside a figure. Perimeter is the length of its edge, the path a fence or a border follows. A question about fencing or a boundary wants the perimeter; a question about tiles, carpet or grass wants the area.",
      definition:
        "- **Rectangle** of length \\(l\\) and breadth \\(b\\): area \\(= lb\\), perimeter \\(= 2(l + b)\\), diagonal \\(= \\sqrt{l^2 + b^2}\\).\n" +
        "- **Square** of side \\(a\\): area \\(= a^2\\), perimeter \\(= 4a\\), diagonal \\(= a\\sqrt{2}\\). From the area, the side is its square root.\n" +
        "- **One side given as a fraction of the other:** if \\(b = \\frac{p}{q}l\\), the area is \\(\\frac{p}{q}l^2\\), so \\(l^2 = \\text{area} \\times \\frac{q}{p}\\).\n" +
        "- **Cost of fencing** \\(=\\) perimeter \\(\\times\\) rate per metre. **Cost of covering** (tiles, carpet, paint) \\(=\\) area \\(\\times\\) rate per square metre.\n" +
        "- **Rounded answers:** use \\(\\sqrt{2} \\approx 1.414\\), \\(\\sqrt{3} \\approx 1.732\\), \\(\\sqrt{5} \\approx 2.236\\), keeping three decimals until the last step.\n" +
        "- **Speed move:** know the squares up to 30 by heart, so a side can be read straight off an area such as 784 (side 28). When the options are far apart, round the root to two decimals and pick the nearest option.",
      formula: {
        label: "Rectangle and square",
        latex: "A = lb \\qquad P = 2(l + b) \\qquad d = \\sqrt{l^2 + b^2} \\qquad A_{\\text{sq}} = a^2 \\qquad P_{\\text{sq}} = 4a \\qquad d_{\\text{sq}} = a\\sqrt{2}",
      },
      authoredExample: {
        prompt:
          "The length of a rectangular plot is \\(\\frac{5}{4}\\) of its breadth, and its area is 320 square metres. Find the cost of fencing it at ₹150 per metre.",
        steps: [
          "Area \\(= \\frac{5}{4}b \\times b = 320\\), so \\(b^2 = 320 \\times \\frac{4}{5} = 256\\) and \\(b = 16\\) m.",
          "Length \\(= \\frac{5}{4} \\times 16 = 20\\) m. Check: \\(20 \\times 16 = 320\\).",
          "Perimeter \\(= 2(20 + 16) = 72\\) m, so the cost is \\(72 \\times 150 = 10800\\).",
        ],
        answer: "₹10,800",
      },
      selfCheckExample: {
        prompt: "The diagonal of a square is \\(12\\sqrt{2}\\) cm. Find its area and its perimeter.",
        steps: ["Diagonal \\(= a\\sqrt{2}\\), so the side is 12 cm.", "Area \\(= 144\\) sq cm; perimeter \\(= 48\\) cm."],
        answer: "144 sq cm and 48 cm",
      },
      practiceSet: [
        {
          prompt: "Find the area of a rectangle 6 cm long and \\(\\sqrt{3}\\) cm wide, correct to 2 decimal places.",
          answer: "\\(6 \\times 1.732 = 10.39\\) sq cm",
        },
        {
          prompt: "A square field has an area of 1225 square metres. Find the cost of fencing it at ₹40 per metre.",
          answer: "Side 35 m, perimeter 140 m, cost ₹5,600",
        },
        { prompt: "Find the diagonal of a rectangle 15 cm long and 8 cm wide.", answer: "\\(\\sqrt{225 + 64} = 17\\) cm" },
        {
          prompt: "A floor 6 m long and 4.5 m wide is covered with tiles costing ₹80 per square metre. Find the cost.",
          answer: "Area 27 square metres, cost ₹2,160",
        },
      ],
      pyqExampleId: "8407fa8a-3bd8-4cee-9e87-271364398360",
      traps: [
        {
          title: "Pricing a fence by the area",
          body:
            "A fence runs round the edge, so its cost is the perimeter times the rate per metre. Multiplying the rate by the area gives a number in the wrong units and a wrong option.",
        },
        {
          title: "Forgetting to double the sum of the sides",
          body: "The perimeter of a rectangle is \\(2(l + b)\\), not \\(l + b\\). A field 25 m by 15 m has a perimeter of 80 m.",
        },
        {
          title: "Rounding a square root too early",
          body:
            "Taking \\(\\sqrt{3}\\) as 1.7 makes \\(10\\sqrt{3}\\) equal 17.00 instead of 17.32. When the answer is asked to two decimal places, keep at least three decimals in the root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm2po-triangle",
      name: "Half base times height, isosceles and equilateral triangles",
      intuition:
        "A triangle is exactly half of a rectangle with the same base and the same height, which is where the half in its formula comes from. In an isosceles or equilateral triangle, the line from the top corner to the middle of the base is the height, and it splits the triangle into two equal right triangles, so Pythagoras gives the height.",
      definition:
        "- **Any triangle:** area \\(= \\frac{1}{2} \\times \\text{base} \\times \\text{height}\\), where the height is measured at right angles to the base.\n" +
        "- **Right triangle:** the two shorter sides are the base and the height.\n" +
        "- **Isosceles triangle** with equal sides \\(a\\) and base \\(b\\): the height falls on the middle of the base, so \\(h = \\sqrt{a^2 - \\left(\\frac{b}{2}\\right)^2}\\).\n" +
        "- **Equilateral triangle** of side \\(a\\): height \\(= \\frac{\\sqrt{3}}{2}a\\), area \\(= \\frac{\\sqrt{3}}{4}a^2\\), perimeter \\(= 3a\\).\n" +
        "- **Speed move:** look for a right-triangle triple in the half triangle (3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25 and their multiples). Equal sides of 13 and a base of 10 give a half base of 5, so the height is 12 at once, with no square root to work out. If no triple fits, use the formula.",
      formula: {
        label: "Triangle areas",
        latex:
          "A = \\frac{1}{2}bh \\qquad h_{\\text{isos}} = \\sqrt{a^2 - \\frac{b^2}{4}} \\qquad h_{\\text{eq}} = \\frac{\\sqrt{3}}{2}a \\qquad A_{\\text{eq}} = \\frac{\\sqrt{3}}{4}a^2",
      },
      authoredExample: {
        prompt: "An isosceles triangle has two equal sides of 17 cm and a base of 16 cm. Find its area.",
        steps: [
          "The height meets the base at its middle, so the half base is 8 cm.",
          "Height \\(= \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\) cm (the triple 8, 15, 17).",
          "Area \\(= \\frac{1}{2} \\times 16 \\times 15 = 120\\) sq cm.",
        ],
        answer: "120 sq cm",
      },
      selfCheckExample: {
        prompt: "Find the area of an equilateral triangle of side 6 cm, correct to 2 decimal places.",
        steps: ["Area \\(= \\frac{\\sqrt{3}}{4} \\times 36 = 9\\sqrt{3}\\).", "\\(9 \\times 1.732 = 15.59\\) sq cm."],
        answer: "15.59 sq cm",
      },
      practiceSet: [
        { prompt: "A right triangle has its two shorter sides 9 cm and 12 cm. Find its area.", answer: "\\(\\frac{1}{2} \\times 9 \\times 12 = 54\\) sq cm" },
        {
          prompt: "An equilateral triangle has an area of \\(49\\sqrt{3}\\) sq cm. Find its side.",
          answer: "\\(\\frac{\\sqrt{3}}{4}a^2 = 49\\sqrt{3}\\), so \\(a^2 = 196\\) and \\(a = 14\\) cm",
        },
        {
          prompt: "An isosceles triangle has equal sides of 25 cm and a base of 14 cm. Find its height.",
          answer: "\\(\\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm",
        },
        { prompt: "Find the height of an equilateral triangle of side \\(8\\sqrt{3}\\) cm.", answer: "\\(\\frac{\\sqrt{3}}{2} \\times 8\\sqrt{3} = 12\\) cm" },
      ],
      pyqExampleId: "ba327ee4-e0b4-4fb1-9738-71f24d85a978",
      traps: [
        {
          title: "Using a slanting side as the height",
          body:
            "The height in \\(\\frac{1}{2} \\times\\) base \\(\\times\\) height stands at right angles to the base. The equal side of an isosceles triangle slants, so it is always longer than the height.",
        },
        {
          title: "Putting the whole base under the root",
          body:
            "The height of an isosceles triangle comes from half the base: \\(h = \\sqrt{a^2 - (b/2)^2}\\). Using the whole base gives too small a height, or a negative number under the root.",
        },
        {
          title: "Mixing the two equilateral formulas",
          body:
            "The height of an equilateral triangle is \\(\\frac{\\sqrt{3}}{2}a\\) and its area is \\(\\frac{\\sqrt{3}}{4}a^2\\). Swapping the 2 and the 4 doubles or halves the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm2po-heron",
      name: "Three sides known: Heron's formula",
      intuition:
        "When a question gives three sides and no height, the triangle is still fixed: three sticks of given lengths can be joined into only one shape. So the three sides decide the area, and Heron's formula reads it off them through the semi-perimeter, half the distance round the triangle.",
      definition:
        "- **Semi-perimeter:** \\(s = \\frac{a + b + c}{2}\\).\n" +
        "- **Heron's formula:** area \\(= \\sqrt{s(s - a)(s - b)(s - c)}\\).\n" +
        "- **Check the subtractions:** \\((s - a) + (s - b) + (s - c) = s\\).\n" +
        "- **Sides as a ratio** \\(p : q : r\\) with perimeter \\(P\\): one part is \\(k = \\frac{P}{p + q + r}\\), and the sides are \\(pk\\), \\(qk\\), \\(rk\\).\n" +
        "- **Test for a right angle first:** if the two shorter sides squared add up to the longest squared, the area is half their product, which is much quicker than Heron.\n" +
        "- **Scaling:** multiply every side by \\(k\\) and the area is multiplied by \\(k^2\\).\n" +
        "- **Speed move:** split each bracket into prime factors before you multiply, then take each pair out of the root. The product is often a perfect square, or a perfect square times a small number.",
      formula: {
        label: "Heron's formula",
        latex: "s = \\frac{a + b + c}{2} \\qquad A = \\sqrt{s(s - a)(s - b)(s - c)}",
      },
      authoredExample: {
        prompt: "The sides of a triangle are in the ratio 13 : 14 : 15 and its perimeter is 84 cm. Find its area.",
        steps: [
          "One part \\(= \\frac{84}{13 + 14 + 15} = 2\\), so the sides are 26 cm, 28 cm and 30 cm.",
          "\\(s = 42\\); the brackets are \\(16\\), \\(14\\) and \\(12\\). Check: \\(16 + 14 + 12 = 42\\).",
          "\\(42 \\times 16 \\times 14 \\times 12 = (2 \\cdot 3 \\cdot 7)(2^4)(2 \\cdot 7)(2^2 \\cdot 3) = 2^8 \\cdot 3^2 \\cdot 7^2\\).",
          "Area \\(= 2^4 \\times 3 \\times 7 = 336\\) sq cm.",
        ],
        answer: "336 sq cm",
      },
      selfCheckExample: {
        prompt: "Find the area of a triangle with sides 7 cm, 8 cm and 9 cm.",
        steps: ["\\(s = 12\\); the brackets are 5, 4 and 3.", "\\(\\sqrt{12 \\times 5 \\times 4 \\times 3} = \\sqrt{720} = 12\\sqrt{5}\\)."],
        answer: "\\(12\\sqrt{5}\\) sq cm",
      },
      practiceSet: [
        {
          prompt: "Find the area of a triangle with sides 10 cm, 17 cm and 21 cm.",
          answer: "\\(s = 24\\), \\(\\sqrt{24 \\times 14 \\times 7 \\times 3} = \\sqrt{7056} = 84\\) sq cm",
        },
        {
          prompt: "A triangle has sides 20 cm, 21 cm and 29 cm. Find its area.",
          answer: "\\(400 + 441 = 841 = 29^2\\), so it is right-angled: \\(\\frac{1}{2} \\times 20 \\times 21 = 210\\) sq cm",
        },
        {
          prompt: "A triangle with sides 3 cm, 4 cm and 5 cm has an area of 6 sq cm. Find the area of a triangle with sides 12 cm, 16 cm and 20 cm.",
          answer: "Every side is 4 times as long, so the area is \\(16 \\times 6 = 96\\) sq cm",
        },
      ],
      pyqExampleId: "6670c8d7-874e-4b21-bed9-921535d3075c",
      traps: [
        {
          title: "Using the full perimeter for s",
          body: "Heron's formula uses the semi-perimeter, half the sum of the sides. For sides 7, 8 and 9 it is 12, not 24.",
        },
        {
          title: "Treating the ratio as the sides",
          body:
            "A ratio such as 13 : 14 : 15 gives parts, not centimetres. Find one part from the perimeter first, then multiply each term of the ratio by it.",
        },
        {
          title: "Scaling the area by k",
          body: "Doubling every side of a triangle makes its area four times as large, not twice. Areas scale with the square of the sides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm2po-hexagon",
      name: "Regular hexagons and figures with the same perimeter",
      intuition:
        "Join the centre of a regular hexagon to its six corners and it falls apart into six equilateral triangles, each with the hexagon's own side. So the hexagon's area is six times the equilateral triangle's. When two figures share a perimeter, as when one wire is bent into a square and then into a hexagon, the perimeter is the bridge between them.",
      definition:
        "- **Regular hexagon** of side \\(a\\): perimeter \\(= 6a\\), area \\(= 6 \\times \\frac{\\sqrt{3}}{4}a^2 = \\frac{3\\sqrt{3}}{2}a^2\\).\n" +
        "- **Same perimeter, step by step:** area of the first figure, then its side, then its perimeter, then the side of the second figure, then its area.\n" +
        "- **A wire bent into a new shape** keeps its length, so the two perimeters are equal.\n" +
        "- **Square and hexagon with one perimeter:** \\(4 \\times\\) square side \\(= 6 \\times\\) hexagon side, so the hexagon's side is \\(\\frac{2}{3}\\) of the square's.\n" +
        "- **Equilateral triangle and hexagon with one perimeter:** \\(3a = 6 \\times\\) hexagon side, so the hexagon's side is half the triangle's.\n" +
        "- **Speed move:** when the hexagon's side is a whole number, its area is a whole number times \\(\\sqrt{3}\\), so strike out every option without \\(\\sqrt{3}\\). Then you need only \\(\\frac{3}{2}a^2\\), and its last digit often settles it.",
      formula: {
        label: "Regular hexagon",
        latex: "P = 6a \\qquad A = \\frac{3\\sqrt{3}}{2}a^2",
      },
      authoredExample: {
        prompt:
          "A wire bent into an equilateral triangle of side 20 cm is straightened and bent into a regular hexagon. Find the area of the hexagon.",
        steps: [
          "The wire's length is the triangle's perimeter: \\(3 \\times 20 = 60\\) cm.",
          "Side of the hexagon \\(= \\frac{60}{6} = 10\\) cm.",
          "Area \\(= \\frac{3\\sqrt{3}}{2} \\times 100 = 150\\sqrt{3}\\) sq cm.",
        ],
        answer: "\\(150\\sqrt{3}\\) sq cm",
      },
      selfCheckExample: {
        prompt:
          "A square of area 1296 sq cm has the same perimeter as a regular hexagon. Find the area of the hexagon.",
        steps: [
          "Side of the square \\(= 36\\) cm, so the perimeter is 144 cm and the hexagon's side is 24 cm.",
          "Area \\(= \\frac{3\\sqrt{3}}{2} \\times 576 = 864\\sqrt{3}\\) sq cm.",
        ],
        answer: "\\(864\\sqrt{3}\\) sq cm",
      },
      practiceSet: [
        { prompt: "Find the area of a regular hexagon of side 6 cm.", answer: "\\(\\frac{3\\sqrt{3}}{2} \\times 36 = 54\\sqrt{3}\\) sq cm" },
        {
          prompt: "A regular hexagon has a perimeter of 54 cm. Find the area of one of the six equilateral triangles it splits into from its centre.",
          answer: "Side 9 cm, so \\(\\frac{\\sqrt{3}}{4} \\times 81 = \\frac{81\\sqrt{3}}{4}\\) sq cm",
        },
        {
          prompt: "A wire bent into a square of side 21 cm is re-bent into a regular hexagon. Find the side of the hexagon.",
          answer: "\\(\\frac{84}{6} = 14\\) cm",
        },
      ],
      pyqExampleId: "afad66af-ef55-4bfd-b6bf-a4fd2db090bd",
      traps: [
        {
          title: "Setting the areas equal",
          body:
            "Figures with the same perimeter do not have the same area. A square of side 3 encloses 9 sq units; a regular hexagon with the same perimeter (side 2) encloses \\(6\\sqrt{3}\\), about 10.39.",
        },
        {
          title: "Stopping at one triangle",
          body:
            "\\(\\frac{\\sqrt{3}}{4}a^2\\) is the area of one of the six equilateral triangles in a regular hexagon. The hexagon is six of them: \\(\\frac{3\\sqrt{3}}{2}a^2\\).",
        },
        {
          title: "Dividing the square's side by 6",
          body:
            "The perimeter is shared, not the side. Multiply the square's side by 4 first, then divide by 6; the hexagon's side comes out as two thirds of the square's.",
        },
      ],
    },
  ],
};
