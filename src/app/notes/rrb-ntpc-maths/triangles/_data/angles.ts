import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TR_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles of a Triangle",
  title: "Angles of a Triangle",
  oneLineDefinition:
    "The three angles of a triangle always add to 180°, and the two angle bisectors from B and C meet at the incentre at an angle of 90° plus half of angle A.",
  whyItMatters:
    "Two questions in the bank, both EASY. One shares 180° in a given ratio and asks for a share as a percentage; the other gives the angle at the incentre and asks for the angle at the opposite corner. Each is one line of working once the rule is known.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtran-sum",
      name: "The angle sum, with ratios and the exterior angle",
      intuition:
        "Tear the three corners off a paper triangle and lay them side by side: they fill a straight line, so they add to 180°. When the angles come as a ratio, the ratio tells you how many equal parts each angle has, and 180° is shared among all the parts.",
      definition:
        "- The three angles of every triangle add to **180°**.\n" +
        "- **Angles in a ratio** \\(a : b : c\\): one part \\(= \\frac{180^\\circ}{a + b + c}\\), and each angle is its number of parts times that.\n" +
        "- **An exterior angle** (one side pushed out past a corner) equals the sum of the two interior angles opposite it.\n" +
        "- A triangle has at most one angle of 90° or more.\n" +
        "- **Speed move:** for \"what percent of the total is this angle?\", the answer is its share of the parts, \\(\\frac{\\text{its parts}}{\\text{all parts}} \\times 100\\). You never need the angle in degrees.\n" +
        "- **When the speed move breaks:** it gives a share of 180°. If the question asks for the angle itself, multiply by 180°, not by 100.",
      formula: {
        label: "Angle sum, ratio share and exterior angle",
        latex:
          "A + B + C = 180^\\circ \\qquad \\text{Angle} = \\frac{\\text{its parts}}{a + b + c} \\times 180^\\circ \\qquad \\text{Exterior angle} = \\text{sum of the two opposite interior angles}",
      },
      authoredExample: {
        prompt:
          "The angles of a triangle are in the ratio 3 : 5 : 7. Find the largest angle, and the smallest angle as a percentage of the total angle measure.",
        steps: [
          "Total parts \\(= 3 + 5 + 7 = 15\\), so one part \\(= 180^\\circ \\div 15 = 12^\\circ\\).",
          "The largest angle has 7 parts: \\(7 \\times 12^\\circ = 84^\\circ\\).",
          "The smallest angle is 3 parts out of 15: \\(\\frac{3}{15} \\times 100 = 20\\%\\).",
          "Check: the angles are \\(36^\\circ, 60^\\circ, 84^\\circ\\), which add to \\(180^\\circ\\), and \\(36 \\div 180 = 0.2\\).",
        ],
        answer: "Largest \\(84^\\circ\\); the smallest is 20% of the total",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in the ratio 1 : 2 : 3. Find all three angles.",
        steps: ["Six parts share \\(180^\\circ\\), so one part is \\(30^\\circ\\): the angles are \\(30^\\circ, 60^\\circ, 90^\\circ\\)."],
        answer: "\\(30^\\circ, 60^\\circ, 90^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are \\(47^\\circ\\) and \\(68^\\circ\\). Find the third angle.", answer: "\\(65^\\circ\\)" },
        {
          prompt: "The angles of a triangle are in the ratio 4 : 5 : 9. Find the largest angle.",
          answer: "One part is \\(10^\\circ\\), so \\(90^\\circ\\)",
        },
        {
          prompt: "The angles of a triangle are in the ratio 5 : 6 : 9. What percentage of the total angle measure is the smallest angle?",
          answer: "\\(\\frac{5}{20} \\times 100 = 25\\%\\)",
        },
        {
          prompt:
            "The angles of a triangle are \\((x + 10)^\\circ\\), \\((2x)^\\circ\\) and \\((3x - 40)^\\circ\\). Find \\(x\\).",
          answer: "\\(6x - 30 = 180\\), so \\(x = 35\\)",
        },
        {
          prompt:
            "An exterior angle of a triangle is \\(115^\\circ\\), and one of the two interior angles opposite it is \\(52^\\circ\\). Find the other one.",
          answer: "\\(115^\\circ - 52^\\circ = 63^\\circ\\)",
        },
      ],
      pyqExampleId: "9887a87d-39bb-4588-b83a-26423cb0bdc1",
      traps: [
        {
          title: "Giving degrees when a percentage is asked",
          body:
            "If the angles are in the ratio 1 : 3 : 5, the largest is 100°, but as a share of the total it is 5 ÷ 9 of 180°, about 55.6%. An option of 100 is the angle, not the percentage.",
        },
        {
          title: "Dividing 180° by one term of the ratio",
          body:
            "One part is 180° divided by the SUM of the ratio terms. For 2 : 7 : 9 that is 180° ÷ 18 = 10°, so the angles are 20°, 70° and 90°.",
        },
        {
          title: "Taking the exterior angle from 180° twice",
          body:
            "An exterior angle equals the sum of the two opposite interior angles. If those are 40° and 75°, the exterior angle is 115° directly; there is no need to find the third angle first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtran-incentre",
      name: "The angle at the incentre between two bisectors",
      intuition:
        "The incentre is where the three angle bisectors meet. Look at the small triangle formed by B, C and the incentre I. Its angles at B and C are half of the big triangle's angles there, so the angle at I is whatever is left of 180°. Because the halves of B and C add to half of (180° minus A), the angle at I always comes out as 90° plus half of A.",
      definition:
        "- The **incentre** \\(I\\) is the point where the three angle bisectors meet. It always lies inside the triangle and is the same distance from all three sides.\n" +
        "- The angle between the bisectors from B and C: \\(\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A\\). So \\(\\angle A = 2(\\angle BIC - 90^\\circ)\\).\n" +
        "- The **circumcentre** \\(O\\) is where the perpendicular bisectors of the sides meet. When angle A is acute, \\(\\angle BOC = 2\\angle A\\).\n" +
        "- **Speed move:** \\(\\angle BIC\\) is always more than 90° and less than 180°. Any option for it at 90° or below is wrong at sight.\n" +
        "- **When the rule breaks:** \\(90^\\circ + \\frac{A}{2}\\) is for the incentre only. A question about the circumcentre needs \\(2A\\), so read which centre is named before you use either.",
      formula: {
        label: "Angles at the incentre and the circumcentre",
        latex:
          "\\angle BIC = 90^\\circ + \\frac{\\angle A}{2} \\qquad \\angle A = 2(\\angle BIC - 90^\\circ) \\qquad \\angle BOC = 2\\angle A \\ (A \\text{ acute})",
      },
      authoredExample: {
        prompt:
          "In triangle XYZ, the bisectors of angles Y and Z meet at the incentre I, and \\(\\angle YIZ = 118^\\circ\\). Find \\(\\angle X\\).",
        steps: [
          "Use \\(\\angle YIZ = 90^\\circ + \\frac{1}{2}\\angle X\\): \\(118^\\circ - 90^\\circ = 28^\\circ\\) is half of angle X.",
          "So \\(\\angle X = 56^\\circ\\).",
          "Check: \\(\\angle Y + \\angle Z = 180^\\circ - 56^\\circ = 124^\\circ\\), their halves add to \\(62^\\circ\\), and \\(180^\\circ - 62^\\circ = 118^\\circ\\).",
        ],
        answer: "\\(\\angle X = 56^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In triangle ABC, \\(\\angle A = 70^\\circ\\) and I is the incentre. Find \\(\\angle BIC\\).",
        steps: ["\\(90^\\circ + 35^\\circ = 125^\\circ\\)."],
        answer: "\\(125^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "In triangle PQR, \\(\\angle P = 48^\\circ\\) and I is the incentre. Find \\(\\angle QIR\\).",
          answer: "\\(90^\\circ + 24^\\circ = 114^\\circ\\)",
        },
        {
          prompt: "I is the incentre of triangle ABC and \\(\\angle BIC = 135^\\circ\\). Find \\(\\angle A\\).",
          answer: "\\(2 \\times 45^\\circ = 90^\\circ\\)",
        },
        {
          prompt: "In triangle ABC, \\(\\angle B = 70^\\circ\\), \\(\\angle C = 50^\\circ\\) and I is the incentre. Find \\(\\angle BIC\\).",
          answer: "\\(\\angle A = 60^\\circ\\), so \\(120^\\circ\\)",
        },
        {
          prompt: "O is the circumcentre of an acute triangle ABC with \\(\\angle A = 55^\\circ\\). Find \\(\\angle BOC\\).",
          answer: "\\(2 \\times 55^\\circ = 110^\\circ\\)",
        },
      ],
      pyqExampleId: "9f37f360-62fb-4242-840e-b337a0161313",
      traps: [
        {
          title: "Using the circumcentre rule for the incentre",
          body:
            "At the incentre the angle is 90° + A/2; at the circumcentre it is 2A. With A = 40°, the incentre gives 110° and the circumcentre 80°, and both numbers tend to sit among the options.",
        },
        {
          title: "Forgetting to double at the end",
          body:
            "From ∠BIC = 126°, 126° − 90° = 36° is HALF of angle A. The answer is 72°; 36° is the half-way number.",
        },
        {
          title: "Working with full angles at B and C",
          body:
            "The bisectors cut angles B and C in half, so the small triangle BIC has angles B/2 and C/2. Subtracting the full angles B + C from 180° gives angle A, not angle BIC.",
        },
      ],
    },
  ],
};
