import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TR_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles, Sides and Centres",
  title: "Angles, Sides and Centres",
  oneLineDefinition:
    "The three angles of a triangle add to 180°, equal sides face equal angles, a right triangle obeys Pythagoras, and each median is cut 2 : 1 at the centroid.",
  whyItMatters:
    "Twelve questions in the bank, eight from the 2025 shifts and four from 2024, half EASY and half MODERATE. Each one needs a single angle fact or a single right triangle, so the time goes in spotting which fact applies, not in the arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltran-sum",
      name: "Angle sum and the exterior angle",
      intuition:
        "Tear the three corners off a paper triangle and lay them side by side: they make a straight line, \\(180^\\circ\\). Push one side out past a corner and the outside angle fills the gap the inside angle leaves, so it equals the other two corners together.",
      definition:
        "- The three angles of every triangle add to \\(180^\\circ\\).\n" +
        "- Extend one side: the **exterior angle** equals the sum of the two **interior opposite** angles (the two corners away from it).\n" +
        "- The exterior angle and the interior angle next to it add to \\(180^\\circ\\).\n" +
        "- Angles in a ratio such as \\(2 : 3 : 4\\): write them as \\(2k, 3k, 4k\\), add, and solve for \\(k\\).\n" +
        "- From one corner A, the angle bisector and the altitude make an angle of half the difference of the other two angles: \\(\\frac{1}{2}(\\angle B - \\angle C)\\).\n" +
        "- **Fast route**: turn every angle into a multiple of one unit before you write any equation. \"20% more than \\(5k\\)\" is \\(6k\\) at once.",
      formula: {
        label: "Angle sum, exterior angle, bisector and altitude",
        latex:
          "\\angle A + \\angle B + \\angle C = 180^\\circ \\qquad \\text{exterior angle} = \\text{sum of the two opposite interior angles} \\qquad \\angle(\\text{bisector, altitude}) = \\tfrac{1}{2}(\\angle B - \\angle C)",
      },
      authoredExample: {
        prompt: "The angles of a triangle are in the ratio \\(2 : 3 : 7\\). Find the largest angle.",
        steps: [
          "Write the angles as \\(2k\\), \\(3k\\) and \\(7k\\).",
          "\\(2k + 3k + 7k = 12k = 180^\\circ\\), so \\(k = 15^\\circ\\).",
          "The largest is \\(7k = 105^\\circ\\). (Check: \\(30 + 45 + 105 = 180\\).)",
        ],
        answer: "\\(105^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "Side BC of triangle ABC is extended to D. If \\(\\angle ACD = 128^\\circ\\) and \\(\\angle ABC = 47^\\circ\\), find \\(\\angle BAC\\).",
        steps: [
          "The exterior angle equals the two opposite interior angles: \\(\\angle BAC + 47^\\circ = 128^\\circ\\).",
          "\\(\\angle BAC = 81^\\circ\\).",
        ],
        answer: "\\(81^\\circ\\)",
      },
      practiceSet: [
        { prompt: "The angles of a triangle are \\(x\\), \\(2x\\) and \\(3x\\). Find the largest angle.", answer: "\\(90^\\circ\\)" },
        {
          prompt: "One angle of a triangle is \\(64^\\circ\\) and the other two are equal. Find each of the other two.",
          answer: "\\(58^\\circ\\)",
          method: "\\(\\frac{180^\\circ - 64^\\circ}{2}\\).",
        },
        {
          prompt:
            "In triangle ABC, \\(\\angle B = 70^\\circ\\) and \\(\\angle C = 30^\\circ\\). AD bisects \\(\\angle A\\) and AE is perpendicular to BC. Find \\(\\angle DAE\\).",
          answer: "\\(20^\\circ\\)",
          method: "Half the difference: \\(\\frac{70^\\circ - 30^\\circ}{2}\\).",
        },
        {
          prompt:
            "An exterior angle of a triangle is \\(105^\\circ\\) and one of the two interior opposite angles is \\(38^\\circ\\). Find the other interior opposite angle.",
          answer: "\\(67^\\circ\\)",
        },
      ],
      pyqExampleId: "b24e58d4-2367-4a19-a7d6-d08fdfcdce62",
      traps: [
        {
          title: "Adding the wrong interior angle",
          body:
            "The exterior angle equals the two interior angles AWAY from it. The interior angle right next to it is \\(180^\\circ\\) minus the exterior angle, and it is not part of the sum.",
        },
        {
          title: "Reading \"more than\" as \"of\"",
          body:
            "An angle \\(20\\%\\) more than \\(75^\\circ\\) is \\(1.2 \\times 75^\\circ = 90^\\circ\\), not \\(15^\\circ\\). Multiply by \\(1 + \\frac{x}{100}\\).",
        },
        {
          title: "Stopping at the unit",
          body:
            "After you find \\(k\\), multiply back. The question asks for an angle, and the value of \\(k\\) itself is often printed as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltran-isosceles",
      name: "Isosceles triangles and congruent triangles",
      intuition:
        "Fold an isosceles triangle down its middle and the two halves sit exactly on each other, so the two angles at the base must be equal. Congruent triangles go one step further: one fits exactly on the other, so every side and every angle has an equal partner.",
      definition:
        "- In a triangle, **equal sides face equal angles**. If PQ = PR, then \\(\\angle Q = \\angle R\\).\n" +
        "- The two equal angles are the **base angles**; the third, between the equal sides, is the apex. Each base angle is \\(\\frac{180^\\circ - \\text{apex}}{2}\\).\n" +
        "- An equilateral triangle has all three angles \\(60^\\circ\\).\n" +
        "- **Congruent** triangles have the same size and shape. The tests are SSS, SAS (the angle between the two sides), ASA or AAS, and RHS for right triangles.\n" +
        "- AAA is not a congruence test: equal angles fix the shape, not the size.\n" +
        "- Once two triangles are congruent, every pair of matching sides is equal, so you can set them equal and solve for an unknown.\n" +
        "- Two equal angles on a straight line have equal neighbours (each is \\(180^\\circ\\) minus the same thing), which often supplies the second angle for ASA.",
      formula: {
        label: "Base angle of an isosceles triangle",
        latex: "\\text{base angle} = \\frac{180^\\circ - \\text{apex angle}}{2}",
      },
      authoredExample: {
        prompt:
          "Triangles ABC and PQR are congruent, with A matching P, B matching Q and C matching R. If AB = \\(3x - 2\\) cm, PQ = \\(x + 6\\) cm and AC = 11 cm, find \\(x\\) and PR.",
        steps: [
          "Matching sides are equal: \\(3x - 2 = x + 6\\), so \\(2x = 8\\) and \\(x = 4\\).",
          "PR matches AC, so PR = 11 cm.",
          "(Check: AB = 10 cm and PQ = 10 cm.)",
        ],
        answer: "\\(x = 4\\), PR = 11 cm",
      },
      selfCheckExample: {
        prompt: "In triangle LMN, LM = LN and \\(\\angle L = 48^\\circ\\). Find \\(\\angle M\\).",
        steps: [
          "LM = LN, so the angles facing them, at N and M, are equal.",
          "\\(\\angle M = \\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ\\).",
        ],
        answer: "\\(66^\\circ\\)",
      },
      practiceSet: [
        { prompt: "The apex angle of an isosceles triangle is \\(100^\\circ\\). Find each base angle.", answer: "\\(40^\\circ\\)" },
        {
          prompt: "Which of these is NOT a test for congruent triangles: SSS, SAS, AAA, RHS?",
          answer: "AAA",
        },
        {
          prompt:
            "Triangles DEF and XYZ are congruent with D matching X, E matching Y and F matching Z. If EF = \\(2k + 1\\) cm and YZ = 15 cm, find \\(k\\).",
          answer: "\\(7\\)",
        },
        { prompt: "One base angle of an isosceles triangle is \\(35^\\circ\\). Find the apex angle.", answer: "\\(110^\\circ\\)" },
      ],
      pyqExampleId: "c6996f35-76a0-45a1-a986-109fe405bf3d",
      traps: [
        {
          title: "Putting the equal angles at the ends of the equal sides",
          body:
            "The equal angles FACE the equal sides. If XY = YZ, the equal angles are at Z (facing XY) and at X (facing YZ), and the odd angle is at Y.",
        },
        {
          title: "Using AAA to prove congruence",
          body:
            "Three equal angles give the same shape in any size, so AAA proves only that two triangles are similar. Congruence needs at least one pair of equal sides.",
        },
        {
          title: "Matching sides by where they sit on the page",
          body:
            "In \\(\\triangle ABC \\cong \\triangle PQR\\) the letter order gives the match: BC matches QR and AC matches PR, however the two figures are drawn.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltran-right",
      name: "Right triangles: Pythagoras and its shortcuts",
      intuition:
        "In a right triangle the square on the longest side has exactly the area of the two smaller squares together. A few whole-number triangles fit this so often that a strong student knows them on sight and never squares anything.",
      definition:
        "- **Pythagoras**: in a right triangle with legs \\(a, b\\) and hypotenuse \\(c\\) (the longest side, facing the right angle), \\(a^2 + b^2 = c^2\\).\n" +
        "- **Converse**: if the squares of the two shorter sides add to the square of the longest, the triangle is right-angled.\n" +
        "- **Triples to know on sight**: 3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25 · 20, 21, 29, and any multiple of them (6, 8, 10 or 15, 20, 25).\n" +
        "- The **altitude to the hypotenuse** is \\(\\frac{ab}{c}\\), from the area written two ways.\n" +
        "- The **circumradius** of a right triangle is half the hypotenuse, since the hypotenuse is a diameter of the circle through the corners.\n" +
        "- A triangle with angles \\(30^\\circ, 60^\\circ, 90^\\circ\\) has sides in the ratio \\(1 : \\sqrt{3} : 2\\). For angles in a ratio, find the angles first.\n" +
        "- For any triangle, each side is \\(2R \\sin\\) of the angle facing it (the sine rule).\n" +
        "- **Fast route**: divide the sides by their common factor and look for a triple. It is safe only when the triangle is right-angled; test that first.",
      formula: {
        label: "Pythagoras, the altitude and the circumradius",
        latex: "a^2 + b^2 = c^2 \\qquad h = \\frac{ab}{c} \\qquad R = \\frac{c}{2} \\qquad a = 2R\\sin A",
        symbols: [
          { symbol: "a, b", meaning: "the two shorter sides (the legs)" },
          { symbol: "c", meaning: "the hypotenuse" },
          { symbol: "h", meaning: "the altitude from the right angle to the hypotenuse" },
          { symbol: "R", meaning: "the circumradius" },
        ],
      },
      authoredExample: {
        prompt:
          "A right triangle has legs 9 cm and 12 cm. Find its hypotenuse, the altitude from the right angle to the hypotenuse, and its circumradius.",
        steps: [
          "9 and 12 are \\(3 \\times 3\\) and \\(3 \\times 4\\), so the hypotenuse is \\(3 \\times 5 = 15\\) cm.",
          "Altitude \\(= \\frac{9 \\times 12}{15} = \\frac{108}{15} = 7.2\\) cm.",
          "Circumradius \\(= \\frac{15}{2} = 7.5\\) cm.",
        ],
        answer: "15 cm, 7.2 cm and 7.5 cm",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in the ratio \\(1 : 2 : 3\\) and its shortest side is 7 cm. Find its longest side.",
        steps: [
          "The angles are \\(30^\\circ, 60^\\circ, 90^\\circ\\), so the sides are in the ratio \\(1 : \\sqrt{3} : 2\\).",
          "The shortest side faces \\(30^\\circ\\), so the longest is \\(2 \\times 7 = 14\\) cm.",
        ],
        answer: "14 cm",
      },
      practiceSet: [
        {
          prompt: "Is a triangle with sides 20 cm, 21 cm and 29 cm right-angled?",
          answer: "Yes",
          method: "\\(400 + 441 = 841 = 29^2\\).",
        },
        {
          prompt: "The legs of a right triangle are 7 cm and 24 cm. Find the altitude from the right angle to the hypotenuse.",
          answer: "6.72 cm",
          method: "\\(\\frac{7 \\times 24}{25}\\).",
        },
        { prompt: "Find the circumradius of a triangle with sides 10 cm, 24 cm and 26 cm.", answer: "13 cm" },
        {
          prompt: "One leg of a right triangle is 2 cm longer than the other and the hypotenuse is 10 cm. Find the two legs.",
          answer: "6 cm and 8 cm",
          method: "\\(x^2 + (x + 2)^2 = 100\\) gives \\(x = 6\\).",
        },
      ],
      pyqExampleId: "b0141fea-0b71-4d90-b6eb-0c8c75227653",
      traps: [
        {
          title: "Squaring the wrong pair",
          body:
            "The hypotenuse is always the longest side. To test for a right angle, add the squares of the two SHORTER sides and compare with the square of the longest.",
        },
        {
          title: "Taking the altitude as half the hypotenuse",
          body:
            "Half the hypotenuse is the circumradius. The altitude to the hypotenuse is the product of the legs over the hypotenuse, and it is always a little shorter.",
        },
        {
          title: "Putting the root 3 against the wrong angle",
          body:
            "In a \\(30^\\circ, 60^\\circ, 90^\\circ\\) triangle the side facing \\(30^\\circ\\) is the 1, the side facing \\(60^\\circ\\) is \\(\\sqrt{3}\\), and the hypotenuse is 2. Swapping the first two gives two wrong sides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltran-centres",
      name: "Medians, the centroid and the other centres",
      intuition:
        "Cut a triangle out of card and it balances on one point, the centroid, where the three medians cross. It sits two thirds of the way down each median from the corner. The other centres come from other lines: angle bisectors, perpendicular bisectors, altitudes.",
      definition:
        "- A **median** joins a corner to the midpoint of the opposite side.\n" +
        "- The three medians meet at the **centroid**, which cuts each median in the ratio \\(2 : 1\\), the longer part next to the corner.\n" +
        "- **Apollonius**: if AD is the median to BC, then \\(AB^2 + AC^2 = 2(AD^2 + BD^2)\\), where BD is half of BC.\n" +
        "- The angle bisectors meet at the **incentre**, the centre of the circle that touches all three sides.\n" +
        "- The perpendicular bisectors of the sides meet at the **circumcentre**, the centre of the circle through the three corners. In a right triangle it is the midpoint of the hypotenuse.\n" +
        "- The altitudes meet at the **orthocentre**. In a right triangle it is the corner with the right angle.\n" +
        "- In an equilateral triangle all four centres are the same point.\n" +
        "- **Fast route**: two medians that cross at right angles make a right triangle at the centroid. Take two thirds of each median and use Pythagoras.",
      formula: {
        label: "The centroid and the length of a median",
        latex: "AG = \\tfrac{2}{3}AD \\qquad AB^2 + AC^2 = 2(AD^2 + BD^2) \\qquad AD^2 = \\frac{2b^2 + 2c^2 - a^2}{4}",
      },
      authoredExample: {
        prompt:
          "In triangle ABC, AB = 7 cm, AC = 9 cm and BC = 8 cm. AD is the median to BC and G is the centroid. Find AD and AG.",
        steps: [
          "D is the midpoint of BC, so BD = 4 cm.",
          "Apollonius: \\(49 + 81 = 2(AD^2 + 16)\\), so \\(AD^2 = 65 - 16 = 49\\) and AD = 7 cm.",
          "\\(AG = \\frac{2}{3} \\times 7 = \\frac{14}{3}\\) cm.",
        ],
        answer: "AD = 7 cm, AG = \\(\\frac{14}{3}\\) cm",
      },
      selfCheckExample: {
        prompt:
          "Two medians of a triangle, 9 cm and 12 cm long, cross at right angles at the centroid. Find the distance between the two corners they start from.",
        steps: [
          "The parts from the corners to the centroid are \\(\\frac{2}{3} \\times 9 = 6\\) cm and \\(\\frac{2}{3} \\times 12 = 8\\) cm.",
          "They meet at a right angle, so the distance is \\(\\sqrt{36 + 64} = 10\\) cm.",
        ],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "A median of a triangle is 15 cm long. How far is the centroid from the corner the median starts at?", answer: "10 cm" },
        {
          prompt: "Where do the angle bisectors of a triangle meet, and what circle is centred there?",
          answer: "At the incentre, the centre of the circle that touches all three sides",
        },
        {
          prompt: "In triangle PQR, PQ = 10 cm, PR = 12 cm and QR = 14 cm. Find the median from P.",
          answer: "\\(\\sqrt{73}\\) cm",
          method: "\\(100 + 144 = 2(m^2 + 49)\\).",
        },
        { prompt: "Where is the circumcentre of a right triangle?", answer: "At the midpoint of the hypotenuse" },
      ],
      pyqExampleId: "41f7f886-5d90-40eb-9a13-19dab8aefea6",
      traps: [
        {
          title: "Measuring the 2 : 1 from the wrong end",
          body:
            "The centroid is two thirds of the median from the CORNER and one third from the side. On a 12 cm median it is 8 cm from the corner.",
        },
        {
          title: "Using whole medians in the right-angle rule",
          body:
            "When two medians cross at right angles, the right triangle has the two corner parts of the medians as its legs. Take two thirds of each median before Pythagoras.",
        },
        {
          title: "Halving the side twice, or not at all",
          body:
            "In Apollonius the BD term is half of BC, used once. Putting in the whole of BC, or a quarter of it, gives a wrong median.",
        },
        {
          title: "Mixing up the incentre and the circumcentre",
          body:
            "The circle that touches the three sides is centred at the incentre. The circle through the three corners is centred at the circumcentre.",
        },
      ],
    },
  ],
};
