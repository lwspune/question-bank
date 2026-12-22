import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_LA_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Angle Sums and Regular Polygons",
  title: "Angle Sums and Regular Polygons",
  oneLineDefinition:
    "Angle pairs at lines add to 90° or 180°, the angles of an n-sided polygon add to (n − 2) × 180°, and a regular polygon splits into n equal triangles that meet at its centre.",
  whyItMatters:
    "Ten questions in the bank, seven of them EASY. One shares 90° between two complementary angles, two use the angle sum of a polygon (one of them goes on to count diagonals), three find the number of sides of a regular polygon from one angle, and four work from the centre of a regular polygon to get its area or a side. Every one of them is a single formula and a line of arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrulapo-lines",
      name: "Angle pairs at lines and at parallel lines",
      intuition:
        "A straight line is half a turn, 180°. A right angle is a quarter turn, 90°. Nearly every line question asks you to share one of these totals between two angles that are tied to each other, so write the tie as an equation and the total does the rest.",
      definition:
        "- **Complementary angles** add to \\(90^\\circ\\). **Supplementary angles** add to \\(180^\\circ\\). The complement of \\(x\\) is \\(90^\\circ - x\\) and its supplement is \\(180^\\circ - x\\).\n" +
        "- **Linear pair:** two angles side by side on a straight line add to \\(180^\\circ\\). Angles all the way round a point add to \\(360^\\circ\\).\n" +
        "- **Vertically opposite angles** (across the point where two lines cross) are equal.\n" +
        "- **A transversal across two parallel lines:** corresponding angles are equal, alternate interior angles are equal, and co-interior angles (same side, between the lines) add to \\(180^\\circ\\).\n" +
        "- **Fast route for a tie like** \\(p \\times\\) one angle \\(= q \\times\\) the other: the angles are in the ratio \\(q : p\\). The angle with the smaller multiplier is the larger angle. Share the total in that ratio.\n" +
        "- **Check:** put your two angles back into the tie and the total. Both must hold.",
      formula: {
        label: "Angle pair totals and the ratio route",
        latex:
          "a + b = 90^\\circ \\ (\\text{complementary}) \\qquad a + b = 180^\\circ \\ (\\text{supplementary}) \\qquad p\\,a = q\\,b \\Rightarrow a : b = q : p",
        symbols: [
          { symbol: "\\(p, q\\)", meaning: "the numbers that multiply the two angles in the question's tie" },
        ],
      },
      authoredExample: {
        prompt:
          "Two supplementary angles are such that five times the smaller angle equals four times the larger angle. Find both angles.",
        steps: [
          "Five times the smaller equals four times the larger, so smaller : larger \\(= 4 : 5\\).",
          "Supplementary, so the total is \\(180^\\circ\\). One part \\(= \\frac{180^\\circ}{4 + 5} = 20^\\circ\\).",
          "Smaller \\(= 4 \\times 20^\\circ = 80^\\circ\\), larger \\(= 5 \\times 20^\\circ = 100^\\circ\\).",
          "Check: \\(5 \\times 80 = 400 = 4 \\times 100\\), and \\(80 + 100 = 180\\).",
        ],
        answer: "\\(80^\\circ\\) and \\(100^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "An angle is \\(10^\\circ\\) less than four times its complement. Find the angle.",
        steps: [
          "Let the angle be \\(x\\). Its complement is \\(90^\\circ - x\\).",
          "\\(x = 4(90^\\circ - x) - 10^\\circ = 350^\\circ - 4x\\), so \\(5x = 350^\\circ\\) and \\(x = 70^\\circ\\).",
          "Check: the complement is \\(20^\\circ\\), and \\(4 \\times 20 - 10 = 70\\).",
        ],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the supplement of an angle of \\(47^\\circ\\).", answer: "\\(133^\\circ\\)" },
        {
          prompt: "Two parallel lines are cut by a transversal. One of the two co-interior angles is \\(68^\\circ\\). Find the other.",
          answer: "\\(112^\\circ\\)",
        },
        {
          prompt: "Two complementary angles differ by \\(24^\\circ\\). Find the larger angle.",
          answer: "\\(57^\\circ\\)",
          method: "Larger \\(= \\frac{90^\\circ + 24^\\circ}{2}\\).",
        },
        { prompt: "The supplement of an angle is four times its complement. Find the angle.", answer: "\\(60^\\circ\\)" },
        {
          prompt: "Two straight lines cross, and one of the four angles they make is \\(35^\\circ\\). Find the other three angles.",
          answer: "\\(145^\\circ\\), \\(35^\\circ\\) and \\(145^\\circ\\)",
        },
      ],
      pyqExampleId: "cda87685-deae-47e0-ae00-4ca9340f3c83",
      traps: [
        {
          title: "Mixing up complementary and supplementary",
          body:
            "Complementary angles add to \\(90^\\circ\\) and supplementary angles add to \\(180^\\circ\\). Sharing the wrong total doubles or halves every answer.",
        },
        {
          title: "Turning the ratio the wrong way round",
          body:
            "If \\(2a = 3b\\), then \\(a\\) is the larger angle and \\(a : b = 3 : 2\\). Writing \\(2 : 3\\) swaps the two angles, so the smaller one gets marked as the larger.",
        },
        {
          title: "Making co-interior angles equal",
          body:
            "Between two parallel lines, angles on the same side of the transversal add to \\(180^\\circ\\). It is the corresponding and the alternate angles that are equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulapo-sums",
      name: "Angle sum and diagonals of any polygon",
      intuition:
        "From one corner of a polygon, draw a line to every corner that is not next to it. An n-sided polygon falls into n − 2 triangles, and each triangle holds 180°. That gives the angle sum, and the same corner-joining idea counts the diagonals.",
      definition:
        "- **Interior angle sum:** \\((n - 2) \\times 180^\\circ\\). It holds for any convex polygon, regular or not.\n" +
        "- **An unknown angle:** the angle sum minus the angles you know.\n" +
        "- **Sides from the sum:** \\(n = \\frac{\\text{sum}}{180^\\circ} + 2\\). The sum must be a multiple of \\(180^\\circ\\), or no polygon has it.\n" +
        "- **Exterior angle sum:** one exterior angle at each corner always adds to \\(360^\\circ\\), whatever the number of sides.\n" +
        "- **Diagonals:** each corner joins \\(n - 3\\) others by a diagonal (not itself and not its two neighbours). That counts every diagonal from both ends, so halve it: \\(\\frac{n(n - 3)}{2}\\).\n" +
        "- **Sums worth knowing:** 4 sides \\(360^\\circ\\), 5 sides \\(540^\\circ\\), 6 sides \\(720^\\circ\\), 8 sides \\(1080^\\circ\\), 10 sides \\(1440^\\circ\\), 12 sides \\(1800^\\circ\\). Each extra side adds \\(180^\\circ\\).",
      formula: {
        label: "Angle sum, sides from the sum, and diagonals",
        latex:
          "S = (n - 2) \\times 180^\\circ \\qquad n = \\frac{S}{180^\\circ} + 2 \\qquad D = \\frac{n(n - 3)}{2}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of sides (and corners)" },
          { symbol: "\\(S\\)", meaning: "the sum of the interior angles" },
          { symbol: "\\(D\\)", meaning: "the number of diagonals" },
        ],
      },
      authoredExample: {
        prompt: "The interior angles of a polygon add to \\(1260^\\circ\\). How many sides and how many diagonals does it have?",
        steps: [
          "\\(n - 2 = \\frac{1260}{180} = 7\\), so \\(n = 9\\).",
          "Diagonals \\(= \\frac{9 \\times (9 - 3)}{2} = \\frac{54}{2} = 27\\).",
          "Check: \\(7 \\times 180 = 1260\\).",
        ],
        answer: "9 sides and 27 diagonals",
      },
      selfCheckExample: {
        prompt: "Four angles of a pentagon are \\(100^\\circ\\), \\(110^\\circ\\), \\(95^\\circ\\) and \\(120^\\circ\\). Find the fifth angle.",
        steps: [
          "A pentagon's angles add to \\((5 - 2) \\times 180^\\circ = 540^\\circ\\).",
          "The four known angles add to \\(425^\\circ\\).",
          "The fifth is \\(540^\\circ - 425^\\circ = 115^\\circ\\).",
        ],
        answer: "\\(115^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of the interior angles of an octagon.", answer: "\\(1080^\\circ\\)" },
        { prompt: "How many diagonals does a polygon with 10 sides have?", answer: "35" },
        {
          prompt: "A polygon has 20 diagonals. How many sides does it have?",
          answer: "8",
          method: "\\(n(n - 3) = 40\\), and \\(8 \\times 5 = 40\\).",
        },
        {
          prompt:
            "The angles of a pentagon are \\(x\\), \\(x + 10^\\circ\\), \\(x + 20^\\circ\\), \\(x + 30^\\circ\\) and \\(x + 40^\\circ\\). Find the largest angle.",
          answer: "\\(128^\\circ\\)",
          method: "\\(5x + 100^\\circ = 540^\\circ\\), so \\(x = 88^\\circ\\).",
        },
        {
          prompt: "A convex polygon has 15 sides. What is the sum of its exterior angles, one at each corner?",
          answer: "\\(360^\\circ\\)",
        },
      ],
      pyqExampleId: "e0878ca2-b04c-423a-9c71-6acf19a10875",
      traps: [
        {
          title: "Using n × 180° for the angle sum",
          body:
            "A polygon of n sides makes \\(n - 2\\) triangles, not n. A hexagon's angles add to \\(720^\\circ\\); \\(6 \\times 180^\\circ = 1080^\\circ\\) is the sum for an octagon.",
        },
        {
          title: "Counting the sides as diagonals",
          body:
            "Joining every pair of corners gives \\(\\frac{n(n - 1)}{2}\\) lines, and n of them are the sides. A 10-sided polygon has 45 such lines but only 35 diagonals.",
        },
        {
          title: "Forgetting to halve the diagonal count",
          body:
            "\\(n(n - 3)\\) counts each diagonal once from each end. An 8-sided polygon gives \\(8 \\times 5 = 40\\), and its true count is 20.",
        },
        {
          title: "Letting the exterior sum grow with the sides",
          body:
            "The interior sum rises by \\(180^\\circ\\) with each side, but the exterior angles, one at each corner, always add to \\(360^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulapo-sides",
      name: "Number of sides of a regular polygon from one angle",
      intuition:
        "Walk round a regular polygon and you turn by the same exterior angle at every corner, making one full turn of 360° in all. So the number of corners is 360° divided by one turn. Work through the exterior angle every time; it is one division.",
      definition:
        "- **Each exterior angle** of a regular polygon \\(= \\frac{360^\\circ}{n}\\).\n" +
        "- **Interior and exterior** at the same corner lie on a straight line, so they add to \\(180^\\circ\\).\n" +
        "- **Sides from the interior angle:** find the exterior angle \\(180^\\circ -\\) interior, then \\(n = \\frac{360^\\circ}{\\text{exterior}}\\).\n" +
        "- **Interior minus exterior given as d:** exterior \\(= \\frac{180^\\circ - d}{2}\\).\n" +
        "- **Interior k times the exterior:** exterior \\(= \\frac{180^\\circ}{k + 1}\\).\n" +
        "- **Check:** n must be a whole number of at least 3, so the exterior angle must divide \\(360^\\circ\\) exactly. If it does not, no regular polygon has that angle.\n" +
        "- **Interior angles worth knowing:** 5 sides \\(108^\\circ\\), 6 sides \\(120^\\circ\\), 8 sides \\(135^\\circ\\), 10 sides \\(144^\\circ\\), 12 sides \\(150^\\circ\\).",
      formula: {
        label: "Each angle of a regular polygon",
        latex:
          "\\text{exterior} = \\frac{360^\\circ}{n} \\qquad \\text{interior} = 180^\\circ - \\frac{360^\\circ}{n} = \\frac{(n - 2) \\times 180^\\circ}{n} \\qquad n = \\frac{360^\\circ}{180^\\circ - \\text{interior}}",
      },
      authoredExample: {
        prompt: "Each interior angle of a regular polygon is \\(156^\\circ\\). How many sides does it have?",
        steps: [
          "Exterior angle \\(= 180^\\circ - 156^\\circ = 24^\\circ\\).",
          "\\(n = \\frac{360^\\circ}{24^\\circ} = 15\\).",
          "Check: \\(\\frac{13 \\times 180}{15} = 156\\).",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "Each interior angle of a regular polygon is four times its exterior angle. How many sides does it have?",
        steps: [
          "Interior \\(+\\) exterior \\(= 180^\\circ\\), and interior \\(= 4 \\times\\) exterior, so \\(5 \\times\\) exterior \\(= 180^\\circ\\).",
          "Exterior \\(= 36^\\circ\\), so \\(n = \\frac{360}{36} = 10\\).",
          "Check: interior \\(= 144^\\circ = 4 \\times 36^\\circ\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        {
          prompt: "Each exterior angle of a regular polygon is \\(45^\\circ\\). Find the number of sides and each interior angle.",
          answer: "8 sides, each interior angle \\(135^\\circ\\)",
        },
        { prompt: "Find each interior angle of a regular decagon (10 sides).", answer: "\\(144^\\circ\\)" },
        { prompt: "Each interior angle of a regular polygon is \\(165^\\circ\\). How many sides does it have?", answer: "24" },
        {
          prompt: "Each interior angle of a regular polygon exceeds its exterior angle by \\(60^\\circ\\). How many sides does it have?",
          answer: "6",
          method: "Exterior \\(= \\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ\\).",
        },
        {
          prompt: "Can a regular polygon have each interior angle equal to \\(130^\\circ\\)? Give the reason.",
          answer: "No. The exterior angle would be \\(50^\\circ\\), and \\(\\frac{360}{50} = 7.2\\) is not a whole number.",
        },
      ],
      pyqExampleId: "41e3ad05-5417-41f0-a1d0-c6bf2ee9feb3",
      traps: [
        {
          title: "Dividing 360° by the interior angle",
          body:
            "For an interior angle of \\(160^\\circ\\), \\(\\frac{360}{160} = 2.25\\) means nothing. Take the exterior angle, \\(20^\\circ\\), and divide: 18 sides.",
        },
        {
          title: "Taking the difference as one of the angles",
          body:
            "If the interior angle is \\(90^\\circ\\) more than the exterior, the exterior is \\(\\frac{180^\\circ - 90^\\circ}{2} = 45^\\circ\\) and the polygon has 8 sides. Using \\(90^\\circ\\) itself as the exterior gives 4, a wrong option.",
        },
        {
          title: "Using the angle sum as each angle",
          body:
            "\\((n - 2) \\times 180^\\circ\\) is the sum of all the interior angles. Each angle of a regular polygon is that sum divided by n.",
        },
        {
          title: "Accepting a number of sides that is not whole",
          body:
            "A polygon has a whole number of sides. If \\(360^\\circ\\) divided by the exterior angle is not a whole number, recheck the arithmetic or the reading of the stem.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulapo-centre",
      name: "Side, apothem and area of a regular polygon from its centre",
      intuition:
        "Join the centre of a regular polygon to every corner and it splits into n equal isosceles triangles, one on each side. Each triangle has the side as its base and the distance from the centre to that side as its height. Area, side and radius all come from one of these triangles.",
      definition:
        "- **The n centre triangles:** each has apex angle \\(\\frac{360^\\circ}{n}\\) at the centre. Its two equal sides are the circumradius \\(R\\) (centre to a corner) and its height is the apothem \\(r\\) (centre to the middle of a side).\n" +
        "- **Area** \\(= n \\times \\frac{1}{2} \\times a \\times r = \\frac{1}{2} \\times\\) perimeter \\(\\times\\) apothem.\n" +
        "- **Half a centre triangle** is right-angled, with angle \\(\\frac{180^\\circ}{n}\\) at the centre. So \\(\\frac{a}{2} = R \\sin\\frac{180^\\circ}{n}\\) and \\(r = \\frac{a}{2} \\cot\\frac{180^\\circ}{n}\\). Putting this \\(r\\) into the area gives \\(\\frac{1}{4} n a^2 \\cot\\frac{180^\\circ}{n}\\).\n" +
        "- **Regular hexagon:** the apex angle is \\(60^\\circ\\), so the six triangles are equilateral. The side equals the circumradius, and the area is \\(6 \\times \\frac{\\sqrt{3}}{4} a^2 = \\frac{3\\sqrt{3}}{2} a^2 \\approx 2.598\\,a^2\\).\n" +
        "- **Square:** side \\(= R\\sqrt{2}\\) and the apothem is half the side.\n" +
        "- **Only for regular polygons:** an irregular polygon has no single centre that is the same distance from every side.",
      formula: {
        label: "Area and side of a regular polygon",
        latex:
          "\\text{area} = \\tfrac{1}{2} \\times n a \\times r \\qquad a = 2R \\sin\\frac{180^\\circ}{n} \\qquad \\text{area} = \\tfrac{1}{4} n a^2 \\cot\\frac{180^\\circ}{n} \\qquad \\text{hexagon} = \\tfrac{3\\sqrt{3}}{2} a^2",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of sides" },
          { symbol: "\\(a\\)", meaning: "the length of one side" },
          { symbol: "\\(r\\)", meaning: "the apothem: distance from the centre to the middle of a side" },
          { symbol: "\\(R\\)", meaning: "the circumradius: distance from the centre to a corner" },
        ],
      },
      authoredExample: {
        prompt:
          "A regular hexagon is drawn with all six corners on a circle of radius 6 cm. Find its perimeter and its area (take \\(\\sqrt{3} \\approx 1.732\\)).",
        steps: [
          "A regular hexagon is six equilateral triangles meeting at the centre, so its side equals the radius: 6 cm.",
          "Perimeter \\(= 6 \\times 6 = 36\\) cm.",
          "Area \\(= \\frac{3\\sqrt{3}}{2} \\times 6^2 = 54\\sqrt{3} \\approx 93.53\\ \\text{cm}^2\\).",
        ],
        answer: "Perimeter 36 cm, area \\(54\\sqrt{3} \\approx 93.53\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt:
          "A regular polygon with 12 sides has its corners on a circle of radius 8 cm. Find the length of each side, given \\(\\sin 15^\\circ \\approx 0.2588\\).",
        steps: [
          "Each side subtends \\(\\frac{360^\\circ}{12} = 30^\\circ\\) at the centre; half of that is \\(15^\\circ\\).",
          "Side \\(= 2R \\sin 15^\\circ = 16 \\times 0.2588 \\approx 4.14\\) cm.",
        ],
        answer: "about 4.14 cm",
      },
      practiceSet: [
        { prompt: "Find the area of a regular hexagon of side 4 cm.", answer: "\\(24\\sqrt{3} \\approx 41.57\\ \\text{cm}^2\\)" },
        {
          prompt:
            "A regular hexagon has side \\(2\\sqrt{3}\\) cm, and its centre is 3 cm from each side. Find its area as half the perimeter times that distance.",
          answer: "\\(18\\sqrt{3}\\ \\text{cm}^2\\)",
          method: "\\(\\frac{1}{2} \\times 12\\sqrt{3} \\times 3\\).",
        },
        { prompt: "A regular hexagon has an area of \\(96\\sqrt{3}\\ \\text{cm}^2\\). Find its side.", answer: "8 cm" },
        { prompt: "Each side of a regular polygon subtends an angle of \\(40^\\circ\\) at its centre. How many sides does it have?", answer: "9" },
        { prompt: "A square has its four corners on a circle of radius 7 cm. Find the side of the square.", answer: "\\(7\\sqrt{2}\\) cm" },
        {
          prompt: "A regular polygon has 30 sides, each 4 cm long. Write its area in terms of a cotangent.",
          answer: "\\(120 \\cot 6^\\circ\\ \\text{cm}^2\\)",
          method: "\\(\\frac{1}{4} \\times 30 \\times 4^2 \\times \\cot\\frac{180^\\circ}{30}\\).",
        },
      ],
      pyqExampleId: "b8d6cedf-b8d5-4bdd-a525-e87a689f03d1",
      traps: [
        {
          title: "Using the circumradius as the height",
          body:
            "The height of each centre triangle is the apothem, the distance to the middle of a side. The circumradius runs to a corner and is longer, so using it makes the area too big.",
        },
        {
          title: "Putting the whole centre angle into the sine",
          body:
            "The side is \\(2R \\sin\\frac{180^\\circ}{n}\\), half of the centre angle. For a hexagon with \\(R = 6\\) cm that is \\(2 \\times 6 \\times \\sin 30^\\circ = 6\\) cm; using \\(\\sin 60^\\circ\\) gives about 10.4 cm.",
        },
        {
          title: "Stopping at one triangle of the hexagon",
          body:
            "\\(\\frac{\\sqrt{3}}{4} a^2\\) is one of the six equilateral triangles. For a hexagon of side 4 cm that is about \\(6.93\\ \\text{cm}^2\\), one sixth of the true \\(41.57\\ \\text{cm}^2\\).",
        },
        {
          title: "Writing tan where the area needs cot",
          body:
            "The area of a regular polygon is \\(\\frac{1}{4} n a^2 \\cot\\frac{180^\\circ}{n}\\). With many sides the angle is small, so its tangent is tiny and a tan answer comes out far too small.",
        },
      ],
    },
  ],
};
