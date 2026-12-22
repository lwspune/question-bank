import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_QU_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Quadrilaterals",
  title: "Properties of Quadrilaterals",
  oneLineDefinition:
    "A quadrilateral is a closed figure with four sides whose four angles always add to 360°, and the parallelogram, the rhombus and the trapezium each bring a few extra facts about their sides, diagonals and area.",
  whyItMatters:
    "Five questions in the bank, four EASY and one MODERATE. One comes from the 2024 shifts and four from the 2025 shifts. One asks for angles from a ratio, two for the area, height or side of a parallelogram, and two for a trapezium: how its diagonals cut each other, and its perimeter when a circle sits inside it. Each one is a single property followed by a line or two of arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslqupr-angles",
      name: "The four angles add to 360°",
      intuition:
        "Draw one diagonal and any quadrilateral splits into two triangles. Each triangle holds 180°, so the four corners together hold 360°. Every angle question in this chapter starts from that one number.",
      definition:
        "- The four angles of any quadrilateral add to \\(360^\\circ\\). For a figure with \\(n\\) sides the angles add to \\((n - 2) \\times 180^\\circ\\).\n" +
        "- **One angle given, the rest in a ratio**: take the given angle away from \\(360^\\circ\\) first, then share only what is left in the ratio.\n" +
        "- **Whole quadrilateral in a ratio**: add the parts and divide \\(360^\\circ\\) by that sum to get one part.\n" +
        "- In a **cyclic** quadrilateral (all four corners on a circle) the opposite angles add to \\(180^\\circ\\). This is not true of a general quadrilateral.\n" +
        "- **Fast route**: when both the largest and the smallest angle come from the ratio, their difference is (largest part minus smallest part) times one part, so you need not find every angle. Before you use it, check the given angle: if it is bigger or smaller than every ratio angle, it is one of the two ends and the shortcut fails.",
      formula: {
        label: "Angle sum of a quadrilateral and of any polygon",
        latex: "\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ \\qquad \\text{sum for } n \\text{ sides} = (n - 2) \\times 180^\\circ",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of sides of the figure" },
        ],
      },
      authoredExample: {
        prompt:
          "One angle of a quadrilateral is \\(108^\\circ\\). The other three angles are in the ratio 3 : 4 : 5. Find the difference between the largest and the smallest of the four angles.",
        steps: [
          "The other three share \\(360^\\circ - 108^\\circ = 252^\\circ\\), and the parts add to \\(3 + 4 + 5 = 12\\).",
          "One part is \\(252^\\circ \\div 12 = 21^\\circ\\), so the three angles are \\(63^\\circ\\), \\(84^\\circ\\) and \\(105^\\circ\\).",
          "Now compare all four: the given \\(108^\\circ\\) is the largest, and \\(63^\\circ\\) is the smallest.",
          "Difference \\(= 108^\\circ - 63^\\circ = 45^\\circ\\). The fast route would have given \\(2 \\times 21^\\circ = 42^\\circ\\), which is wrong here because the largest angle is the given one.",
        ],
        answer: "\\(45^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. Find its largest angle.",
        steps: [
          "The parts add to 10, so one part is \\(360^\\circ \\div 10 = 36^\\circ\\).",
          "The largest angle is \\(4 \\times 36^\\circ = 144^\\circ\\).",
        ],
        answer: "\\(144^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Three angles of a quadrilateral are \\(75^\\circ\\), \\(95^\\circ\\) and \\(110^\\circ\\). Find the fourth angle.", answer: "\\(80^\\circ\\) (\\(360^\\circ - 280^\\circ\\))" },
        { prompt: "The angles of a quadrilateral are \\(x^\\circ\\), \\((x + 20)^\\circ\\), \\((x + 40)^\\circ\\) and \\((x + 60)^\\circ\\). Find \\(x\\).", answer: "60 (\\(4x + 120 = 360\\))" },
        { prompt: "One angle of a cyclic quadrilateral is \\(72^\\circ\\). Find the angle opposite to it.", answer: "\\(108^\\circ\\)" },
        { prompt: "Find the sum of the interior angles of a hexagon.", answer: "\\(720^\\circ\\) (\\(4 \\times 180^\\circ\\))" },
        { prompt: "One angle of a quadrilateral is \\(60^\\circ\\) and the other three are in the ratio 2 : 3 : 5. Find the largest angle.", answer: "\\(150^\\circ\\) (one part is \\(300^\\circ \\div 10 = 30^\\circ\\))" },
      ],
      pyqExampleId: "12fc79a1-9676-4ced-84cc-d1a8d2e0f0a4",
      traps: [
        {
          title: "Sharing all 360° when one angle is already fixed",
          body:
            "If one angle is given and the other three are in a ratio, the ratio shares only what is left. With \\(100^\\circ\\) given and the rest in 1 : 1 : 2, one part is \\(260^\\circ \\div 4 = 65^\\circ\\), not \\(360^\\circ \\div 4 = 90^\\circ\\).",
        },
        {
          title: "Taking the largest angle from the ratio alone",
          body:
            "The given angle can be larger or smaller than every ratio angle. Always list all four angles before you pick the largest and the smallest.",
        },
        {
          title: "Making opposite angles add to 180° in every quadrilateral",
          body:
            "Opposite angles add to \\(180^\\circ\\) only when the quadrilateral is cyclic. In a parallelogram they are equal, and in a general quadrilateral there is no rule for them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslqupr-parallelogram",
      name: "Parallelogram and rhombus: area, height and diagonals",
      intuition:
        "A parallelogram is a rectangle that has been pushed over. Pushing keeps the base but lowers the height, so the area is base times the upright height, and the slanted side only tells you that height through the sine of the angle.",
      definition:
        "- **Parallelogram**: opposite sides are equal and parallel, opposite angles are equal, two angles next to each other add to \\(180^\\circ\\), and the diagonals cut each other in half.\n" +
        "- **Area** \\(=\\) base \\(\\times\\) height, where the height is the upright distance to the base. With two sides \\(a\\), \\(b\\) and the angle \\(\\theta\\) between them, area \\(= ab \\sin\\theta\\).\n" +
        "- **Height on one side** \\(=\\) area \\(\\div\\) that side. So the height on the longer side is the shorter one.\n" +
        "- **Rhombus**: a parallelogram with all four sides equal. Its diagonals cut each other in half **at right angles**, so each quarter is a right triangle with legs \\(\\frac{d_1}{2}\\) and \\(\\frac{d_2}{2}\\) and the side as its longest side. A parallelogram whose diagonals meet at right angles is a rhombus.\n" +
        "- **Rhombus area** \\(= \\frac{1}{2} d_1 d_2\\).\n" +
        "- **Fast route**: keep \\(\\sin 30^\\circ = \\frac{1}{2}\\), \\(\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}\\) and \\(\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}\\) ready, and use \\(\\sin(180^\\circ - \\theta) = \\sin\\theta\\): an angle of \\(150^\\circ\\) gives the same area as \\(30^\\circ\\). For a rhombus, look for a known right triangle in the half-diagonals (3, 4, 5 or 5, 12, 13 or 8, 15, 17).",
      formula: {
        label: "Parallelogram and rhombus",
        latex:
          "\\text{Area} = ab\\sin\\theta \\qquad h_a = \\frac{\\text{Area}}{a} \\qquad \\text{Rhombus: Area} = \\frac{1}{2} d_1 d_2, \\quad s^2 = \\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "two sides of the parallelogram that meet at a corner" },
          { symbol: "\\(\\theta\\)", meaning: "the angle between those two sides" },
          { symbol: "\\(h_a\\)", meaning: "the height drawn to the side \\(a\\)" },
          { symbol: "\\(d_1, d_2\\)", meaning: "the two diagonals of the rhombus" },
          { symbol: "\\(s\\)", meaning: "the side of the rhombus" },
        ],
      },
      authoredExample: {
        prompt:
          "A parallelogram has sides of 14 cm and 9 cm with an angle of \\(30^\\circ\\) between them. Find its area and the heights drawn to each of the two sides.",
        steps: [
          "Area \\(= 14 \\times 9 \\times \\sin 30^\\circ = 126 \\times \\frac{1}{2} = 63\\ \\text{cm}^2\\).",
          "Height on the 14 cm side \\(= 63 \\div 14 = 4.5\\) cm.",
          "Height on the 9 cm side \\(= 63 \\div 9 = 7\\) cm.",
          "Check: the height on the 14 cm side is also \\(9 \\sin 30^\\circ = 4.5\\) cm, and it is shorter than the slanted 9 cm side, as an upright height must be.",
        ],
        answer: "63 cm², with heights 4.5 cm and 7 cm",
      },
      selfCheckExample: {
        prompt: "The diagonals of a rhombus are 16 cm and 30 cm. Find its side and its area.",
        steps: [
          "The half-diagonals are 8 cm and 15 cm, so the side is \\(\\sqrt{64 + 225} = \\sqrt{289} = 17\\) cm.",
          "Area \\(= \\frac{1}{2} \\times 16 \\times 30 = 240\\ \\text{cm}^2\\).",
        ],
        answer: "Side 17 cm, area 240 cm²",
      },
      practiceSet: [
        { prompt: "A parallelogram has a base of 15 cm and a height of 8 cm. Find its area.", answer: "120 cm²" },
        { prompt: "A parallelogram has sides of 12 cm and 7 cm with an angle of \\(150^\\circ\\) between them. Find its area.", answer: "42 cm² (\\(84 \\times \\sin 150^\\circ = 84 \\times \\frac{1}{2}\\))" },
        { prompt: "The diagonals of a rhombus are 12 cm and 16 cm. Find its side.", answer: "10 cm (half-diagonals 6 and 8)" },
        { prompt: "A rhombus has a side of 13 cm and one diagonal of 24 cm. Find its area.", answer: "120 cm² (the other half-diagonal is \\(\\sqrt{169 - 144} = 5\\), so the other diagonal is 10)" },
        { prompt: "One angle of a parallelogram is \\(65^\\circ\\). Find the angle next to it.", answer: "\\(115^\\circ\\)" },
      ],
      pyqExampleId: "5095cca0-b3db-458d-b135-c55261fc7f88",
      traps: [
        {
          title: "Multiplying the two sides for the area",
          body:
            "Side times side is the area only when the angle is \\(90^\\circ\\). A parallelogram with sides 10 cm and 6 cm at \\(30^\\circ\\) has area \\(60 \\times \\frac{1}{2} = 30\\ \\text{cm}^2\\), not \\(60\\ \\text{cm}^2\\).",
        },
        {
          title: "Dividing the area by the wrong side",
          body:
            "The height on a side is the area divided by THAT side. The height on the longer side is the smaller of the two heights.",
        },
        {
          title: "Squaring the full diagonals to find a rhombus side",
          body:
            "The right triangle inside a rhombus has the HALF-diagonals as its legs. Diagonals of 6 cm and 8 cm give a side of \\(\\sqrt{9 + 16} = 5\\) cm, not \\(\\sqrt{36 + 64} = 10\\) cm.",
        },
        {
          title: "Expecting right-angled diagonals in every parallelogram",
          body:
            "The diagonals of a parallelogram always cut each other in half, but they meet at right angles only in a rhombus or a square. So when a question says they do, the figure is a rhombus and all four sides are equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslqupr-trapezium",
      name: "Trapezium: its diagonals and a circle inside it",
      intuition:
        "The two parallel sides of a trapezium make the two triangles at their ends the same shape: one is just a smaller copy of the other. So the diagonals are cut in the ratio of the parallel sides. Separately, when a circle touches all four sides, the two tangents from each corner are equal, and that makes opposite sides add to the same total.",
      definition:
        "- **Trapezium**: exactly one pair of opposite sides is parallel. Area \\(= \\frac{1}{2} \\times\\) (sum of the parallel sides) \\(\\times\\) the upright distance between them.\n" +
        "- **Diagonals**: in trapezium ABCD with \\(AB \\parallel DC\\), let the diagonals meet at O. Triangles AOB and COD have the same angles, so each diagonal is cut in the ratio \\(AB : DC\\): \\(\\frac{AO}{OC} = \\frac{BO}{OD} = \\frac{AB}{DC}\\). The longer parallel side gets the longer pieces.\n" +
        "- The areas of triangles AOB and COD are in the ratio \\(AB^2 : DC^2\\).\n" +
        "- **A circle inside a quadrilateral** (touching all four sides): the two sums of opposite sides are equal, \\(AB + CD = BC + DA\\). So the perimeter is twice either sum.\n" +
        "- **Fast route**: for the diagonal ratio, cross-multiply at once: \\(AO \\times OD = BO \\times OC\\). When a question gives the pieces as expressions in \\(x\\), test each root you find: a root that makes any length zero or negative cannot be a real figure.",
      formula: {
        label: "Trapezium area, diagonal ratio and the circle-inside rule",
        latex:
          "\\text{Area} = \\frac{1}{2}(a + b)h \\qquad \\frac{AO}{OC} = \\frac{BO}{OD} = \\frac{AB}{DC} \\qquad AB + CD = BC + DA",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two parallel sides" },
          { symbol: "\\(h\\)", meaning: "the upright distance between the parallel sides" },
          { symbol: "O", meaning: "the point where the diagonals meet" },
        ],
      },
      authoredExample: {
        prompt:
          "In trapezium ABCD, \\(AB \\parallel DC\\), \\(AB = 18\\) cm and \\(DC = 12\\) cm. The diagonals meet at O and \\(AO = 9\\) cm. Find OC, and the ratio of the areas of triangles AOB and COD.",
        steps: [
          "The diagonal AC is cut in the ratio \\(AB : DC = 18 : 12 = 3 : 2\\).",
          "So \\(\\frac{9}{OC} = \\frac{3}{2}\\), which gives \\(OC = 6\\) cm.",
          "The two triangles are copies in the ratio 3 : 2, so their areas are in the ratio \\(3^2 : 2^2 = 9 : 4\\).",
        ],
        answer: "OC = 6 cm; areas 9 : 4",
      },
      selfCheckExample: {
        prompt:
          "A circle touches all four sides of quadrilateral ABCD. If \\(AB = 7\\) cm, \\(BC = 9\\) cm and \\(CD = 11\\) cm, find DA and the perimeter.",
        steps: [
          "Opposite sides add equally: \\(AB + CD = BC + DA\\), so \\(18 = 9 + DA\\) and \\(DA = 9\\) cm.",
          "Perimeter \\(= 2 \\times 18 = 36\\) cm.",
        ],
        answer: "DA = 9 cm, perimeter 36 cm",
      },
      practiceSet: [
        { prompt: "A trapezium has parallel sides of 10 cm and 16 cm, and they are 7 cm apart. Find its area.", answer: "91 cm² (\\(\\frac{1}{2} \\times 26 \\times 7\\))" },
        { prompt: "In trapezium PQRS, \\(PQ \\parallel SR\\), \\(PQ = 20\\) cm and \\(SR = 8\\) cm. The diagonals meet at O and \\(QO = 15\\) cm. Find OS.", answer: "6 cm (\\(QO : OS = 20 : 8\\))" },
        { prompt: "The parallel sides of a trapezium are 9 cm and 3 cm, and its diagonals meet at O. Find the ratio of the area of the triangle on the 9 cm side to the area of the triangle on the 3 cm side, both with a corner at O.", answer: "9 : 1" },
        { prompt: "A circle touches all four sides of a quadrilateral. Three of its sides, taken in order, are 5 cm, 8 cm and 10 cm. Find the fourth side.", answer: "7 cm (\\(5 + 10 = 8 + 7\\))" },
        { prompt: "A circle touches all four sides of a trapezium whose parallel sides are 9 cm and 15 cm. Find the sum of its two slanted sides.", answer: "24 cm" },
      ],
      pyqExampleId: "1742daff-c918-4e69-baaa-66c80841c99e",
      traps: [
        {
          title: "Pairing a piece of one diagonal with the wrong piece of the other",
          body:
            "The ratio compares the two pieces of the SAME diagonal: \\(AO : OC\\) equals \\(BO : OD\\). Writing \\(AO : OD\\) mixes the two diagonals and gives a wrong equation.",
        },
        {
          title: "Giving the area ratio as the side ratio",
          body:
            "Triangles AOB and COD are copies of each other, so their areas go as the SQUARE of the side ratio. Parallel sides in the ratio 2 : 1 give areas in the ratio 4 : 1, not 2 : 1.",
        },
        {
          title: "Adding the slanted sides for a trapezium's area",
          body:
            "The area uses the two parallel sides and the upright distance between them. The slanted sides are longer than that distance unless they stand at right angles to the parallel sides.",
        },
        {
          title: "Adding every side when a circle sits inside",
          body:
            "With a circle touching all four sides, the rule pairs OPPOSITE sides: \\(AB + CD = BC + DA\\). Knowing the two slanted sides gives the sum of the parallel sides too, so the perimeter is double the slanted sides' total.",
        },
        {
          title: "Keeping a root that makes a length zero",
          body:
            "When the pieces of a diagonal are written in terms of \\(x\\), put each root back in. A value that makes any piece zero or negative does not give a real trapezium.",
        },
      ],
    },
  ],
};
