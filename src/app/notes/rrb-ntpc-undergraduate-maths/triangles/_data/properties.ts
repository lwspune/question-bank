import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TR_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of a Triangle",
  title: "Properties of a Triangle",
  oneLineDefinition:
    "The three angles of a triangle add to 180°, equal sides face equal angles, the longest side faces the largest angle, and a right triangle and the centroid each give lengths in one line.",
  whyItMatters:
    "Eight questions in the bank, seven of them EASY. Two share 180° among angles given as a ratio or in terms of x, three use the isosceles rule or the side opposite the largest angle, two test Pythagoras and the altitude of a right triangle, and one asks how far the centroid of an equilateral triangle sits from a side. Each needs one idea and a line of working.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutrpr-anglesum",
      name: "Angle sum of a triangle, with ratios and equations",
      intuition:
        "Draw a line through one corner parallel to the opposite side. The three angles of the triangle now sit side by side along that straight line, so together they make 180°. Every angle question in this chapter starts from that total.",
      definition:
        "- **Full method:** write every angle in terms of one unknown, add the three, and set the sum equal to \\(180^\\circ\\).\n" +
        "- **Angles in a ratio:** add the parts, divide \\(180^\\circ\\) by that sum to get one part, then multiply by the parts of the angle asked.\n" +
        "- **One angle tied to another** (B is twice A): put the rule in first, so you solve for a single unknown.\n" +
        "- **Fast route for a sum of two angles:** if the question asks for \\(\\angle A + \\angle C\\), find \\(\\angle B\\) and take it from \\(180^\\circ\\).\n" +
        "- **Check:** add your three answers. If they do not make 180, a step went wrong.",
      formula: {
        label: "Angle sum and angles in a ratio",
        latex:
          "\\angle A + \\angle B + \\angle C = 180^\\circ \\qquad \\text{one angle} = \\frac{\\text{its parts}}{\\text{total parts}} \\times 180^\\circ",
      },
      authoredExample: {
        prompt: "The angles of a triangle are in the ratio 2 : 5 : 8. Find the smallest angle.",
        steps: [
          "Total parts \\(= 2 + 5 + 8 = 15\\).",
          "One part \\(= \\frac{180^\\circ}{15} = 12^\\circ\\).",
          "Smallest angle \\(= 2 \\times 12^\\circ = 24^\\circ\\).",
          "Check: \\(24 + 60 + 96 = 180\\).",
        ],
        answer: "\\(24^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "In triangle PQR, \\(\\angle P = (2x + 10)^\\circ\\), \\(\\angle Q = (3x - 5)^\\circ\\) and \\(\\angle R = (x + 25)^\\circ\\). Find \\(\\angle Q\\).",
        steps: [
          "Add the three: \\((2x + 10) + (3x - 5) + (x + 25) = 6x + 30\\).",
          "\\(6x + 30 = 180\\), so \\(x = 25\\).",
          "\\(\\angle Q = 3 \\times 25 - 5 = 70^\\circ\\).",
          "Check: \\(\\angle P = 60^\\circ\\), \\(\\angle R = 50^\\circ\\), and \\(60 + 70 + 50 = 180\\).",
        ],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are \\(47^\\circ\\) and \\(68^\\circ\\). Find the third angle.", answer: "\\(65^\\circ\\)" },
        { prompt: "The angles of a triangle are in the ratio 1 : 2 : 6. Find the largest angle.", answer: "\\(120^\\circ\\)" },
        {
          prompt: "In triangle ABC, \\(\\angle B = 3\\angle A\\) and \\(\\angle C = 5\\angle A\\). Find \\(\\angle C\\).",
          answer: "\\(100^\\circ\\)",
          method: "\\(9\\angle A = 180^\\circ\\), so \\(\\angle A = 20^\\circ\\).",
        },
        {
          prompt:
            "In a triangle, the second angle is \\(30^\\circ\\) more than the smallest and the third is \\(60^\\circ\\) more than the smallest. Find the smallest angle.",
          answer: "\\(30^\\circ\\)",
        },
        {
          prompt: "One angle of a triangle is \\(90^\\circ\\) and the other two are in the ratio 4 : 5. Find the smaller of those two.",
          answer: "\\(40^\\circ\\)",
          method: "The two share \\(90^\\circ\\) in 9 parts of \\(10^\\circ\\).",
        },
      ],
      pyqExampleId: "8c66d5bd-99e3-442d-b168-38b571700319",
      traps: [
        {
          title: "Dividing by three instead of by the parts",
          body:
            "For angles in the ratio 1 : 2 : 3 there are 6 parts, so one part is \\(30^\\circ\\) and the angles are \\(30^\\circ, 60^\\circ, 90^\\circ\\). Dividing 180 by 3 gives \\(60^\\circ\\), which is only the middle angle by luck.",
        },
        {
          title: "Turning a rule round",
          body:
            "\\(\\angle B = 2\\angle A\\) means B is the larger one. Writing it as \\(\\angle A = 2\\angle B\\) gives a different triangle, and its angles are usually printed among the options.",
        },
        {
          title: "Marking the value of x",
          body:
            "When the angles are written in terms of x, solving for x is not the end. Put x back into the angle the question names, and read the last line of the question again before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutrpr-isosceles",
      name: "Isosceles triangles, the exterior angle and the longest side",
      intuition:
        "Fold an isosceles triangle along the line from its top corner to the middle of its base and the two halves match, so the two base angles are equal. More generally, a wider angle pushes its two arms further apart, so the side across from it is longer. The largest angle always faces the longest side.",
      definition:
        "- **Isosceles rule:** equal sides face equal angles. If \\(AB = AC\\), then \\(\\angle B = \\angle C\\).\n" +
        "- **Vertex angle given:** each base angle is \\(\\frac{180^\\circ - v}{2}\\). **Base angle given:** the vertex angle is \\(180^\\circ - 2b\\).\n" +
        "- **A right or obtuse angle must be the vertex angle,** because two such angles would already pass \\(180^\\circ\\).\n" +
        "- **One acute angle given and no word on which one it is:** there are two triangles. It may be the vertex (the base angles are equal halves of the rest) or a base angle (the vertex is what is left after two of them).\n" +
        "- **Exterior angle:** extend one side. The outside angle equals the sum of the two inside angles away from it, and it makes \\(180^\\circ\\) with the inside angle next to it.\n" +
        "- **Sides from angles:** list the angles from small to large; the sides opposite them come in the same order. The side opposite angle P is the one that does not touch P (QR in triangle PQR).",
      formula: {
        label: "Isosceles and exterior angle rules",
        latex:
          "\\text{base angle} = \\frac{180^\\circ - v}{2} \\qquad \\text{exterior angle} = \\text{sum of the two opposite interior angles}",
        symbols: [{ symbol: "\\(v\\)", meaning: "the vertex angle, between the two equal sides" }],
      },
      authoredExample: {
        prompt: "In triangle ABC, \\(AB = AC\\) and \\(\\angle B = 52^\\circ\\). Find \\(\\angle A\\), and name the longest side.",
        steps: [
          "\\(AB = AC\\), so the angles facing them are equal: \\(\\angle C = \\angle B = 52^\\circ\\).",
          "\\(\\angle A = 180^\\circ - 2 \\times 52^\\circ = 76^\\circ\\).",
          "The largest angle is A, and the side that does not touch A is BC.",
        ],
        answer: "\\(\\angle A = 76^\\circ\\); BC is the longest side",
      },
      selfCheckExample: {
        prompt:
          "In triangle PQR, side QR is extended to S. If \\(\\angle PRS = 115^\\circ\\) and \\(\\angle P = 45^\\circ\\), find \\(\\angle Q\\) and name the longest side of the triangle.",
        steps: [
          "\\(\\angle PRS\\) is the exterior angle at R, so it equals \\(\\angle P + \\angle Q\\): \\(\\angle Q = 115^\\circ - 45^\\circ = 70^\\circ\\).",
          "The inside angle at R is \\(180^\\circ - 115^\\circ = 65^\\circ\\). Check: \\(45 + 70 + 65 = 180\\).",
          "The largest angle is Q, so the longest side is the one opposite Q, which is PR.",
        ],
        answer: "\\(\\angle Q = 70^\\circ\\); PR is the longest side",
      },
      practiceSet: [
        { prompt: "In triangle DEF, \\(DE = DF\\) and \\(\\angle D = 64^\\circ\\). Find \\(\\angle E\\).", answer: "\\(58^\\circ\\)" },
        { prompt: "Each base angle of an isosceles triangle is \\(38^\\circ\\). Find the vertex angle.", answer: "\\(104^\\circ\\)" },
        {
          prompt: "An exterior angle of a triangle is \\(128^\\circ\\) and one of the two interior angles opposite it is \\(57^\\circ\\). Find the other.",
          answer: "\\(71^\\circ\\)",
        },
        {
          prompt: "In triangle XYZ, \\(\\angle X = 50^\\circ\\) and \\(\\angle Y = 75^\\circ\\). Which side is the longest?",
          answer: "XZ",
          method: "\\(\\angle Z = 55^\\circ\\), so Y is the largest angle and XZ faces it.",
        },
        {
          prompt: "One angle of an isosceles triangle is \\(40^\\circ\\). Give both possible pairs for the other two angles.",
          answer: "\\(70^\\circ\\) and \\(70^\\circ\\), or \\(40^\\circ\\) and \\(100^\\circ\\)",
        },
      ],
      pyqExampleId: "737234fa-d938-442a-978a-a758d4b1443f",
      traps: [
        {
          title: "Making an obtuse angle a base angle",
          body:
            "An isosceles triangle with a \\(120^\\circ\\) angle has base angles of \\(30^\\circ\\) each. Two angles of \\(120^\\circ\\) would make \\(240^\\circ\\) before the third angle is even counted.",
        },
        {
          title: "Adding the wrong pair for the exterior angle",
          body:
            "The exterior angle at a corner equals the sum of the two inside angles at the OTHER two corners. The inside angle at the same corner is its partner on a straight line: the two add to \\(180^\\circ\\).",
        },
        {
          title: "Naming a side that touches the largest angle",
          body:
            "If Q is the largest angle of triangle PQR, the longest side is PR, the one that does not touch Q. PQ and QR are the two arms of angle Q.",
        },
        {
          title: "Forgetting the second triangle",
          body:
            "An isosceles triangle with one angle of \\(50^\\circ\\) can have angles \\(50^\\circ, 65^\\circ, 65^\\circ\\) or \\(50^\\circ, 50^\\circ, 80^\\circ\\). When the question does not say which angle it is, check both against the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutrpr-right",
      name: "Right triangles: Pythagoras and the altitude from the area",
      intuition:
        "In a right triangle the square on the longest side equals the two smaller squares put together. Run that the other way and it becomes a test: if three lengths pass it, the triangle has a right angle. A right triangle's area is easy (half the two shorter sides), and every altitude can be read back from that one area.",
      definition:
        "- **Pythagoras:** in a right triangle with hypotenuse \\(c\\), \\(a^2 + b^2 = c^2\\).\n" +
        "- **The converse test:** square the two shorter sides and add. Equal to the longest side squared: right angle, opposite the longest side. More: acute triangle. Less: obtuse triangle.\n" +
        "- **Triples worth knowing:** 3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25 · 20, 21, 29 · 9, 40, 41, and any multiple of these (21, 72, 75 is 7, 24, 25 times 3). Spot one and you skip the squaring.\n" +
        "- **The altitude to a shorter side** of a right triangle is simply the other shorter side, because the two meet at the right angle.\n" +
        "- **The altitude to any side** \\(= \\frac{2 \\times \\text{area}}{\\text{that side}}\\). For the hypotenuse of a right triangle this is \\(\\frac{ab}{c}\\).",
      formula: {
        label: "Pythagoras and the altitude to the hypotenuse",
        latex: "a^2 + b^2 = c^2 \\qquad h = \\frac{2 \\times \\text{area}}{\\text{side}} \\qquad h_c = \\frac{ab}{c}",
        symbols: [
          { symbol: "\\(c\\)", meaning: "the hypotenuse, the longest side" },
          { symbol: "\\(h_c\\)", meaning: "the altitude drawn to the hypotenuse" },
        ],
      },
      authoredExample: {
        prompt: "A triangle has sides 9 cm, 40 cm and 41 cm. Find the altitude to the 41 cm side, to two decimal places.",
        steps: [
          "\\(9^2 + 40^2 = 81 + 1600 = 1681 = 41^2\\), so the right angle is between the 9 cm and 40 cm sides.",
          "Area \\(= \\frac{1}{2} \\times 9 \\times 40 = 180\\ \\text{cm}^2\\).",
          "Altitude to the 41 cm side \\(= \\frac{2 \\times 180}{41} = \\frac{360}{41} \\approx 8.78\\) cm.",
        ],
        answer: "8.78 cm",
      },
      selfCheckExample: {
        prompt: "The sides of a triangle are 16 cm, 30 cm and 34 cm. Find the altitude to the 30 cm side.",
        steps: [
          "\\(16^2 + 30^2 = 256 + 900 = 1156 = 34^2\\), so the right angle is between the 16 cm and 30 cm sides.",
          "Those two sides are perpendicular, so the altitude to the 30 cm side is the 16 cm side itself.",
          "Check by area: \\(\\frac{1}{2} \\times 16 \\times 30 = 240\\), and \\(\\frac{2 \\times 240}{30} = 16\\).",
        ],
        answer: "16 cm",
      },
      practiceSet: [
        { prompt: "The two shorter sides of a right triangle are 20 cm and 21 cm. Find the hypotenuse.", answer: "29 cm" },
        { prompt: "A right triangle has hypotenuse 26 cm and one shorter side 10 cm. Find the other shorter side.", answer: "24 cm" },
        {
          prompt: "Is a triangle with sides 6 cm, 7 cm and 9 cm acute, right or obtuse?",
          answer: "Acute",
          method: "\\(36 + 49 = 85\\), which is more than \\(9^2 = 81\\).",
        },
        {
          prompt: "Is a triangle with sides 5 cm, 8 cm and 10 cm acute, right or obtuse?",
          answer: "Obtuse",
          method: "\\(25 + 64 = 89\\), which is less than \\(10^2 = 100\\).",
        },
        {
          prompt: "The two shorter sides of a right triangle are 12 cm and 16 cm. Find the altitude to the hypotenuse.",
          answer: "9.6 cm",
          method: "The hypotenuse is 20 cm, so \\(h = \\frac{12 \\times 16}{20}\\).",
        },
      ],
      pyqExampleId: "91352c3f-4459-4a8f-95a9-ba158a2bc39c",
      traps: [
        {
          title: "Testing with the wrong side as the hypotenuse",
          body:
            "The converse test always puts the LONGEST side alone on one side of the equation. For sides 15, 8 and 17, check \\(8^2 + 15^2 = 17^2\\); trying \\(15^2 + 17^2\\) against \\(8^2\\) proves nothing.",
        },
        {
          title: "Dividing the area by the side without doubling",
          body:
            "The altitude is twice the area divided by the side. For a right triangle with shorter sides 6 and 8, the altitude to the hypotenuse is \\(\\frac{48}{10} = 4.8\\); area over side gives 2.4, half the answer.",
        },
        {
          title: "Working out an altitude that is already a side",
          body:
            "In a right triangle the altitude to one shorter side is the other shorter side. Spot the right angle first, and a question that looks like a calculation is a one-line answer.",
        },
        {
          title: "Missing a scaled triple",
          body:
            "Sides 24, 45 and 51 look awkward, but each is 3 times 8, 15 and 17, so the triangle is right-angled. Divide out a common factor before you start squaring large numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutrpr-centroid",
      name: "The centroid and the equilateral triangle",
      intuition:
        "A median joins a corner to the middle of the opposite side. The three medians meet at one point, the centroid, the triangle's balance point, which sits two thirds of the way down each median from the corner. In an equilateral triangle every special line is the same line, so the median is also the height and the centroid is also the centre of both the inner and outer circle.",
      definition:
        "- **Centroid:** the point where the three medians meet. It cuts each median in the ratio \\(2 : 1\\), the longer part next to the corner: \\(AG = \\frac{2}{3}AD\\) and \\(GD = \\frac{1}{3}AD\\).\n" +
        "- **Equilateral triangle of side a:** the median, the height and the angle bisector from a corner are one line, of length \\(\\frac{\\sqrt{3}}{2}a\\).\n" +
        "- **One centre for all:** in an equilateral triangle the centroid is also the incentre and the circumcentre. So the distance from the centre to a side (the inradius) is \\(\\frac{1}{3}\\) of the height, and the distance to a corner (the circumradius) is \\(\\frac{2}{3}\\) of the height.\n" +
        "- **Fast route:** inradius \\(= \\frac{a}{2\\sqrt{3}}\\) and circumradius \\(= \\frac{a}{\\sqrt{3}}\\), twice the inradius. These hold only for an equilateral triangle.",
      formula: {
        label: "Centroid and equilateral triangle lengths",
        latex:
          "AG = \\tfrac{2}{3}AD \\qquad h = \\tfrac{\\sqrt{3}}{2}a \\qquad r = \\frac{a}{2\\sqrt{3}} \\qquad R = \\frac{a}{\\sqrt{3}}",
        symbols: [
          { symbol: "\\(AD\\)", meaning: "a median, with G the centroid on it" },
          { symbol: "\\(r\\)", meaning: "the inradius, centre to a side" },
          { symbol: "\\(R\\)", meaning: "the circumradius, centre to a corner" },
        ],
      },
      authoredExample: {
        prompt: "An equilateral triangle has side 18 cm. Find the distance from a corner to its centroid.",
        steps: [
          "Height (which is also the median) \\(= \\frac{\\sqrt{3}}{2} \\times 18 = 9\\sqrt{3}\\) cm.",
          "The centroid is two thirds of the way down from the corner: \\(\\frac{2}{3} \\times 9\\sqrt{3} = 6\\sqrt{3}\\) cm.",
          "Check with the fast route: circumradius \\(= \\frac{18}{\\sqrt{3}} = 6\\sqrt{3}\\) cm.",
        ],
        answer: "\\(6\\sqrt{3}\\) cm",
      },
      selfCheckExample: {
        prompt: "In triangle PQR, the median PM is 21 cm long and G is the centroid. Find PG and GM.",
        steps: [
          "The centroid cuts the median \\(2 : 1\\) with the longer part at the corner P.",
          "\\(PG = \\frac{2}{3} \\times 21 = 14\\) cm and \\(GM = \\frac{1}{3} \\times 21 = 7\\) cm.",
        ],
        answer: "PG = 14 cm, GM = 7 cm",
      },
      practiceSet: [
        { prompt: "Find the height of an equilateral triangle of side 10 cm.", answer: "\\(5\\sqrt{3}\\) cm" },
        { prompt: "The height of an equilateral triangle is 15 cm. Find the distance from its centroid to a side.", answer: "5 cm" },
        {
          prompt: "In triangle ABC, G is the centroid on the median AD, and AG = 12 cm. Find AD.",
          answer: "18 cm",
        },
        { prompt: "Find the inradius of an equilateral triangle of side \\(6\\sqrt{3}\\) cm.", answer: "3 cm" },
        { prompt: "Find the circumradius of an equilateral triangle of side 9 cm.", answer: "\\(3\\sqrt{3}\\) cm" },
      ],
      pyqExampleId: "cebe5718-84ff-4a41-98ea-009a549983c9",
      traps: [
        {
          title: "Measuring the 2 : 1 from the wrong end",
          body:
            "The longer part of a median is the one at the corner. On a 27 cm median the corner to the centroid is 18 cm and the centroid to the side is 9 cm.",
        },
        {
          title: "Putting the centroid at the middle of the median",
          body:
            "The centroid is a third of the way up from the side, not halfway. Halving a median gives a length that belongs to no special point.",
        },
        {
          title: "Getting the equilateral height wrong",
          body:
            "The height of an equilateral triangle of side a is \\(\\frac{\\sqrt{3}}{2}a\\). Writing \\(\\sqrt{3}a\\) doubles it and \\(\\frac{a}{2}\\) is half the base, not the height.",
        },
        {
          title: "Swapping the inradius and the circumradius",
          body:
            "In an equilateral triangle the centre is closer to a side than to a corner: the inradius is \\(\\frac{a}{2\\sqrt{3}}\\) and the circumradius is \\(\\frac{a}{\\sqrt{3}}\\), twice as long.",
        },
      ],
    },
  ],
};
