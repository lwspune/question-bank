import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_QU_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Quadrilaterals",
  title: "Properties of Quadrilaterals",
  oneLineDefinition:
    "The four angles of any quadrilateral add to 360°; parallel sides, equal sides and a circle through the corners each add one more rule about its angles and diagonals.",
  whyItMatters:
    "Eight questions in the bank, six EASY and two MODERATE, none with a figure. One finds an angle from the 360° sum, two ask which shape a set of facts gives, three turn on the diagonals of a rhombus or a square, and two are cyclic quadrilaterals. Each is one rule and one subtraction once you name the shape.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbqupr-anglesum",
      name: "The 360° sum and the angle between two bisectors",
      intuition:
        "Draw one diagonal of any four-sided shape and it falls into two triangles. Each triangle holds 180°, so the four corners together hold 360°, whether the shape is a neat square or a lopsided one. Most angle questions are this one fact, used after a ratio or a bisector has been turned into numbers.",
      definition:
        "- **Angle sum:** \\(\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ\\) in every quadrilateral.\n" +
        "- **Angles in a ratio** \\(a : b : c : d\\): one part \\(= \\frac{360^\\circ}{a + b + c + d}\\), then multiply each term by it.\n" +
        "- **Two bisectors:** if the bisectors of \\(\\angle A\\) and \\(\\angle B\\) (two corners on the same side AB) meet at O, then in triangle AOB, \\(\\angle AOB = 180^\\circ - \\frac{\\angle A + \\angle B}{2}\\).\n" +
        "- Since \\(\\angle A + \\angle B = 360^\\circ - (\\angle C + \\angle D)\\), this tidies to \\(\\angle AOB = \\frac{\\angle C + \\angle D}{2}\\).\n" +
        "- **Speed move:** for the bisector angle, never find \\(\\angle A\\) and \\(\\angle B\\). Halve the other two angles' sum, or double the bisector angle to get that sum.\n" +
        "- **When it breaks:** the half-sum rule needs the two bisected corners to be neighbours on one side. For any other pair, work the triangle out in full.",
      formula: {
        label: "Angle sum and the bisector angle",
        latex:
          "\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ \\qquad \\angle AOB = 180^\\circ - \\frac{\\angle A + \\angle B}{2} = \\frac{\\angle C + \\angle D}{2}",
      },
      authoredExample: {
        prompt:
          "In quadrilateral PQRS, \\(\\angle R = 100^\\circ\\) and \\(\\angle S = 70^\\circ\\). The bisectors of \\(\\angle P\\) and \\(\\angle Q\\) meet at X. Find \\(\\angle PXQ\\).",
        steps: [
          "\\(\\angle P + \\angle Q = 360^\\circ - (100^\\circ + 70^\\circ) = 190^\\circ\\).",
          "In triangle PXQ the angles at P and Q are halves: together \\(95^\\circ\\).",
          "\\(\\angle PXQ = 180^\\circ - 95^\\circ = 85^\\circ\\). Speed check: \\(\\frac{100^\\circ + 70^\\circ}{2} = 85^\\circ\\).",
        ],
        answer: "\\(85^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "The angles of a quadrilateral are in the ratio 2 : 3 : 4 : 6. Find the largest angle.",
        steps: [
          "One part \\(= 360^\\circ \\div 15 = 24^\\circ\\).",
          "Largest \\(= 6 \\times 24^\\circ = 144^\\circ\\).",
        ],
        answer: "\\(144^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "Three angles of a quadrilateral are \\(75^\\circ\\), \\(95^\\circ\\) and \\(120^\\circ\\). Find the fourth angle.",
          answer: "\\(360^\\circ - 290^\\circ = 70^\\circ\\)",
        },
        {
          prompt:
            "In quadrilateral KLMN the bisectors of \\(\\angle K\\) and \\(\\angle L\\) meet at O, and \\(\\angle KOL = 65^\\circ\\). Find \\(\\angle M + \\angle N\\).",
          answer: "\\(2 \\times 65^\\circ = 130^\\circ\\)",
        },
        {
          prompt: "The angles of a quadrilateral are \\(x\\), \\(2x\\), \\(3x\\) and \\(4x\\). Find \\(x\\).",
          answer: "\\(10x = 360^\\circ\\), so \\(x = 36^\\circ\\)",
        },
        {
          prompt: "Three angles of a quadrilateral are equal and the fourth is \\(120^\\circ\\). Find each equal angle.",
          answer: "\\(240^\\circ \\div 3 = 80^\\circ\\)",
        },
      ],
      pyqExampleId: "750faa79-80a1-4e9e-be37-a0478819f712",
      traps: [
        {
          title: "Using 180° as the angle sum",
          body:
            "180° is a triangle's sum. A quadrilateral is two triangles, so its four angles add to 360°.",
        },
        {
          title: "Halving the wrong pair",
          body:
            "The angle where the bisectors of A and B meet is half of C + D, not half of A + B. Half of A + B is what you take away from 180° in the long route.",
        },
        {
          title: "Forgetting to double back",
          body:
            "When the bisector angle is given and C + D is asked, the answer is twice the given angle. Writing the given angle itself, or half of it, picks a printed wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqupr-parallel",
      name: "Parallel sides: trapezium and parallelogram",
      intuition:
        "Walk along one side of a quadrilateral. The two angles at its ends are co-interior angles for the two sides leaving it, so they add to 180° exactly when those two sides are parallel. Check the sides one by one: one parallel pair makes a trapezium, two pairs make a parallelogram.",
      definition:
        "- In quadrilateral ABCD taken in order, \\(\\angle A + \\angle B = 180^\\circ\\) means \\(AD \\parallel BC\\) (side AB is the transversal), and \\(\\angle B + \\angle C = 180^\\circ\\) means \\(AB \\parallel DC\\).\n" +
        "- **Trapezium:** exactly one pair of parallel sides.\n" +
        "- **Parallelogram:** both pairs parallel. Then opposite sides are equal, opposite angles are equal, neighbouring angles add to \\(180^\\circ\\), and the diagonals bisect each other.\n" +
        "- **Tests for a parallelogram** (any ONE is enough): both pairs of opposite sides equal; both pairs of opposite angles equal; the diagonals bisect each other; one pair of sides both equal and parallel; each diagonal splits it into two congruent triangles.\n" +
        "- None of these tests gives a right angle or equal sides, so they prove a parallelogram, not a rectangle or a rhombus.\n" +
        "- **Speed move:** with angles in a ratio taken in order, two neighbours whose terms add to half the ratio total add to \\(180^\\circ\\). You can name the parallel sides without finding a single angle.\n" +
        "- **When it breaks:** the neighbour test needs the angles listed in order round the shape. Out of order, neighbouring terms tell you nothing.",
      formula: {
        label: "Co-interior angles and parallel sides",
        latex:
          "\\angle A + \\angle B = 180^\\circ \\Rightarrow AD \\parallel BC \\qquad \\angle B + \\angle C = 180^\\circ \\Rightarrow AB \\parallel DC",
      },
      authoredExample: {
        prompt:
          "The angles A, B, C and D of quadrilateral ABCD, taken in order, are in the ratio 5 : 7 : 5 : 7. What type of quadrilateral is it?",
        steps: [
          "One part \\(= 360^\\circ \\div 24 = 15^\\circ\\), so the angles are \\(75^\\circ\\), \\(105^\\circ\\), \\(75^\\circ\\), \\(105^\\circ\\).",
          "\\(\\angle A + \\angle B = 180^\\circ\\), so \\(AD \\parallel BC\\); \\(\\angle B + \\angle C = 180^\\circ\\), so \\(AB \\parallel DC\\).",
          "Both pairs are parallel, and the opposite angles are equal: a parallelogram. No angle is \\(90^\\circ\\), so it is not a rectangle.",
        ],
        answer: "A parallelogram",
      },
      selfCheckExample: {
        prompt:
          "The angles A, B, C and D of quadrilateral ABCD, taken in order, are \\(70^\\circ\\), \\(110^\\circ\\), \\(100^\\circ\\) and \\(80^\\circ\\). Which pair of sides is parallel, and what is the shape?",
        steps: [
          "\\(\\angle A + \\angle B = 180^\\circ\\), so \\(AD \\parallel BC\\).",
          "\\(\\angle B + \\angle C = 210^\\circ\\), so AB and DC are not parallel. One pair only.",
        ],
        answer: "\\(AD \\parallel BC\\); a trapezium",
      },
      practiceSet: [
        { prompt: "In parallelogram ABCD, \\(\\angle A = 64^\\circ\\). Find \\(\\angle B\\).", answer: "\\(180^\\circ - 64^\\circ = 116^\\circ\\)" },
        {
          prompt: "The diagonals of a quadrilateral bisect each other. Which shape must it be, at the least?",
          answer: "A parallelogram",
        },
        {
          prompt:
            "The angles P, Q, R and S of quadrilateral PQRS, taken in order, are in the ratio 1 : 2 : 3 : 4. Which pair of sides is parallel?",
          answer: "The angles are \\(36^\\circ, 72^\\circ, 108^\\circ, 144^\\circ\\); \\(\\angle Q + \\angle R = 180^\\circ\\), so \\(PQ \\parallel SR\\) only (a trapezium)",
        },
        {
          prompt: "One angle of a parallelogram is \\(30^\\circ\\) more than its neighbour. Find the smaller angle.",
          answer: "\\(2x + 30^\\circ = 180^\\circ\\), so \\(75^\\circ\\)",
        },
      ],
      pyqExampleId: "f7d4f39f-9d39-46a6-91e4-aec1fa65dca1",
      traps: [
        {
          title: "Reading parallel sides from opposite angles",
          body:
            "Parallel sides come from two angles at the ends of ONE side adding to 180°. Two opposite angles adding to 180° says nothing about which sides are parallel.",
        },
        {
          title: "Naming a rectangle when only a parallelogram is proved",
          body:
            "Equal opposite sides, equal opposite angles or bisecting diagonals prove a parallelogram. A rectangle needs one more fact: a right angle, or equal diagonals.",
        },
        {
          title: "Calling a shape with equal opposite angles a trapezium",
          body:
            "Equal opposite angles make both pairs of neighbours add to 180°, so both pairs of sides are parallel. That is a parallelogram; a trapezium has only one parallel pair and its opposite angles differ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqupr-diagonals",
      name: "Diagonals of the rectangle, rhombus and square",
      intuition:
        "The rectangle, the rhombus and the square are parallelograms, so their diagonals always bisect each other. Each adds one thing. Right angles (the rectangle) make the diagonals equal. Equal sides (the rhombus) make them cross at right angles and split the corner angles in half. The square has both, so its diagonals do everything.",
      definition:
        "- **Rectangle:** diagonals equal and bisecting each other; not at right angles unless it is a square.\n" +
        "- **Rhombus:** diagonals bisect each other at \\(90^\\circ\\) and each bisects the angles at its two ends; not equal unless it is a square.\n" +
        "- **Square:** diagonals equal, bisecting each other at \\(90^\\circ\\), and each makes \\(45^\\circ\\) with the sides.\n" +
        "- In a rhombus of side \\(a\\) and diagonals \\(d_1, d_2\\), the two half-diagonals and a side form a right triangle: \\(a^2 = \\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2\\).\n" +
        "- **Area** of a rhombus \\(= \\frac{1}{2} d_1 d_2\\). A square is a rhombus with equal diagonals, so its area is \\(\\frac{d^2}{2}\\).\n" +
        "- **Angles:** where the diagonals of a rhombus meet, each small triangle has a right angle, so the two angles a side makes with the two diagonals add to \\(90^\\circ\\).\n" +
        "- **Speed move:** the half-diagonals and the side are usually a known triple (3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25). Halve, spot the triple, double back.\n" +
        "- **When it breaks:** the triple and Pythagoras use HALF diagonals. Whole diagonals give a wrong side.",
      formula: {
        label: "Rhombus with side a and diagonals d1, d2",
        latex:
          "a^2 = \\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2 \\qquad \\text{Area} = \\frac{1}{2} d_1 d_2 \\qquad \\text{Square: Area} = \\frac{d^2}{2}",
      },
      authoredExample: {
        prompt: "The diagonals of a rhombus are 24 cm and 10 cm. Find its side and its area.",
        steps: [
          "Half-diagonals: 12 cm and 5 cm, meeting at right angles.",
          "Side \\(= \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\) cm (the 5, 12, 13 triple).",
          "Area \\(= \\frac{1}{2} \\times 24 \\times 10 = 120\\ \\text{cm}^2\\).",
        ],
        answer: "Side 13 cm, area \\(120\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt:
          "The diagonals PR and QS of rhombus PQRS meet at O, and \\(\\angle PQS = 35^\\circ\\). Find \\(\\angle QPR\\).",
        steps: [
          "\\(\\angle POQ = 90^\\circ\\), since a rhombus's diagonals cross at right angles.",
          "In triangle POQ: \\(\\angle QPO = 90^\\circ - 35^\\circ = 55^\\circ\\).",
        ],
        answer: "\\(55^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "Each side of a rhombus is 10 cm and one diagonal is 12 cm. Find the other diagonal.",
          answer: "Half is \\(\\sqrt{100 - 36} = 8\\) cm, so 16 cm",
        },
        { prompt: "The diagonal of a square is 8 cm. Find its area.", answer: "\\(\\frac{64}{2} = 32\\ \\text{cm}^2\\)" },
        {
          prompt: "One angle of a rhombus is \\(70^\\circ\\). What angle does the diagonal through that corner make with each side there?",
          answer: "\\(35^\\circ\\)",
        },
        {
          prompt: "Do the diagonals of every rectangle cross at right angles?",
          answer: "No. They are equal and bisect each other; they are perpendicular only when the rectangle is a square.",
        },
      ],
      pyqExampleId: "f615bd77-cab5-4114-b750-64b83feb24b1",
      traps: [
        {
          title: "Whole diagonals in Pythagoras",
          body:
            "A rhombus of side 13 cm with a 24 cm diagonal: 13² − 24² is negative, the sign that the whole diagonal went in. Use the half, 12: the other half is 5 and the other diagonal 10 cm.",
        },
        {
          title: "Dropping the half in the area",
          body:
            "A rhombus's area is half the product of its diagonals. The full product is twice the area, and it is often a printed option.",
        },
        {
          title: "Treating every rhombus as a square",
          body:
            "A rhombus's diagonals cross at right angles but are equal only in a square. Only the square's diagonals are equal, bisect each other AND meet at 90°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqupr-cyclic",
      name: "The cyclic quadrilateral",
      intuition:
        "Put all four corners on one circle. Two opposite angles look at arcs that together make the whole circle, and each is half its arc, so the pair adds to half of 360°, which is 180°. Push one side out past a corner and the outside angle is then a copy of the angle across the shape.",
      definition:
        "- **Cyclic quadrilateral:** all four corners lie on one circle.\n" +
        "- **Opposite angles add to \\(180^\\circ\\):** \\(\\angle A + \\angle C = 180^\\circ\\) and \\(\\angle B + \\angle D = 180^\\circ\\).\n" +
        "- **Exterior angle:** produce a side at one corner; the outside angle equals the interior angle at the OPPOSITE corner.\n" +
        "- **Converse:** if one pair of opposite angles adds to \\(180^\\circ\\), the four corners lie on a circle.\n" +
        "- A parallelogram is cyclic only when it is a rectangle (equal opposite angles that add to \\(180^\\circ\\) must be \\(90^\\circ\\) each).\n" +
        "- A cyclic trapezium is isosceles: the two base angles on each parallel side are equal.\n" +
        "- **Speed move:** for an exterior angle, copy it straight across to the opposite corner. No subtraction needed.\n" +
        "- **When it breaks:** these rules need the corners on a circle. For any other quadrilateral only the \\(360^\\circ\\) sum holds.",
      formula: {
        label: "Cyclic quadrilateral ABCD",
        latex:
          "\\angle A + \\angle C = 180^\\circ \\qquad \\angle B + \\angle D = 180^\\circ \\qquad \\text{exterior angle at B} = \\angle D",
      },
      authoredExample: {
        prompt:
          "In cyclic quadrilateral ABCD, \\(\\angle A = (2x + 10)^\\circ\\) and \\(\\angle C = (3x - 5)^\\circ\\). Find \\(\\angle A\\) and \\(\\angle C\\).",
        steps: [
          "A and C are opposite, so \\(2x + 10 + 3x - 5 = 180\\).",
          "\\(5x = 175\\), so \\(x = 35\\).",
          "\\(\\angle A = 80^\\circ\\) and \\(\\angle C = 100^\\circ\\); check: \\(80^\\circ + 100^\\circ = 180^\\circ\\).",
        ],
        answer: "\\(\\angle A = 80^\\circ\\), \\(\\angle C = 100^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "Side BC of cyclic quadrilateral ABCD is produced to E, and \\(\\angle DCE = 104^\\circ\\). Find \\(\\angle A\\).",
        steps: [
          "The exterior angle at C equals the interior angle at the opposite corner, A.",
          "Long route: \\(\\angle BCD = 76^\\circ\\), so \\(\\angle A = 180^\\circ - 76^\\circ = 104^\\circ\\).",
        ],
        answer: "\\(104^\\circ\\)",
      },
      practiceSet: [
        { prompt: "In cyclic quadrilateral PQRS, \\(\\angle Q = 112^\\circ\\). Find \\(\\angle S\\).", answer: "\\(68^\\circ\\)" },
        {
          prompt: "Can a parallelogram with one angle of \\(80^\\circ\\) be cyclic?",
          answer: "No. Its opposite angle is also \\(80^\\circ\\), and \\(160^\\circ\\) is not \\(180^\\circ\\).",
        },
        {
          prompt: "ABCD is a cyclic trapezium with \\(AB \\parallel DC\\) and \\(\\angle A = 70^\\circ\\). Find \\(\\angle B\\).",
          answer: "\\(\\angle D = 110^\\circ\\) (co-interior with A), so \\(\\angle B = 180^\\circ - 110^\\circ = 70^\\circ\\)",
        },
        {
          prompt: "In cyclic quadrilateral ABCD, \\(\\angle A : \\angle C = 4 : 5\\). Find \\(\\angle A\\).",
          answer: "\\(180^\\circ \\div 9 \\times 4 = 80^\\circ\\)",
        },
      ],
      pyqExampleId: "5aae0e7d-1f18-4dc0-a8d1-c2c41b8d2d1f",
      traps: [
        {
          title: "Taking 180° minus the exterior angle",
          body:
            "180° minus the exterior angle gives the interior angle at that SAME corner. The angle at the opposite corner is the exterior angle itself.",
        },
        {
          title: "Adding neighbours instead of opposites",
          body:
            "In a cyclic quadrilateral it is OPPOSITE angles that add to 180°. Two neighbouring angles add to 180° only when the sides leaving their shared side are parallel.",
        },
        {
          title: "Using the cyclic rule on any quadrilateral",
          body:
            "Opposite angles add to 180° only when the four corners lie on a circle. If the question does not say cyclic (or give a circle), use only the 360° sum.",
        },
      ],
    },
  ],
};
