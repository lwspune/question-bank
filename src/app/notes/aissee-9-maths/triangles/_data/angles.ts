import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_TR_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles of a Triangle",
  title: "Angles of a Triangle",
  oneLineDefinition:
    "The three angles of a triangle add up to 180°, and an exterior angle equals the sum of the two interior angles opposite it.",
  whyItMatters:
    "Eight of the chapter's 14 questions are on this page. Two use the angle sum with a ratio or with two complementary angles, three find an angle in a figure (an isosceles triangle, a square cut by a line, two angle bisectors), and three use the exterior angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9tran-sum",
      name: "The angle sum of a triangle",
      intuition:
        "Tear the three corners off a paper triangle and put them side by side: they always make a straight line, which is 180°. So if you know two angles, the third is whatever is left of 180°.",
      definition:
        "- **∠A + ∠B + ∠C = 180°** in every triangle.\n" +
        "- If the angles are in a ratio, add the parts and share 180° in that ratio.\n" +
        "- If one angle is given and the other two are in a ratio, first find what is left (**180° minus the given angle**), then share only that.\n" +
        "- If two angles add up to 90° (they are **complementary**), the third angle is 90°.\n" +
        "- A triangle can have **at most one** right angle or one obtuse angle. An **equilateral** triangle has three angles of 60°.",
      formula: {
        label: "Angle sum",
        latex: "\\angle A + \\angle B + \\angle C = 180^\\circ",
        symbols: [{ symbol: "A, B, C", meaning: "the three angles of the triangle" }],
      },
      authoredExample: {
        prompt: "One angle of a triangle is 40°. The other two angles are in the ratio 3 : 4. Find the largest angle.",
        steps: [
          "The other two angles add to \\(180^\\circ - 40^\\circ = 140^\\circ\\).",
          "The ratio has \\(3 + 4 = 7\\) parts, so one part is \\(140^\\circ \\div 7 = 20^\\circ\\).",
          "The two angles are \\(60^\\circ\\) and \\(80^\\circ\\). The angles are \\(40^\\circ, 60^\\circ, 80^\\circ\\), and the largest is \\(80^\\circ\\).",
        ],
        answer: "80°",
      },
      selfCheckExample: {
        prompt: "The angles of a triangle are in the ratio 3 : 5 : 7. Find the largest angle.",
        steps: ["There are 15 parts, so one part is \\(180^\\circ \\div 15 = 12^\\circ\\). The largest is \\(7 \\times 12^\\circ\\)."],
        answer: "84°",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are 52° and 71°. Find the third angle.", answer: "180° − 123° = 57°" },
        { prompt: "One angle of a triangle is equal to the sum of the other two. Find that angle.", answer: "It is half of 180°, so 90°" },
        { prompt: "All three angles of a triangle are equal. Find each angle.", answer: "60°" },
        { prompt: "One angle of a triangle is 50° and the other two angles are equal. Find each of the equal angles.", answer: "(180° − 50°) ÷ 2 = 65°" },
      ],
      pyqExampleId: "9a36b719-7d68-48c9-a278-63d69b2b7f83",
      traps: [
        {
          title: "Sharing all 180° when one angle is already given",
          body: "If one angle is given, share only what is left in the ratio. With one angle 100° and the others in the ratio 1 : 3, share 80°, giving 20° and 60°.",
        },
        {
          title: "Mixing up complementary and supplementary",
          body: "Complementary angles add to 90° and supplementary angles add to 180°. Two complementary angles in a triangle leave 90° for the third angle.",
        },
        {
          title: "Giving one part instead of the angle asked",
          body: "After finding one part of the ratio, multiply it to get each angle, then pick the one the question asks for, such as the largest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tran-figure",
      name: "Finding angles in a figure",
      intuition:
        "A figure question is a chain of small steps. Each step uses one fact: a straight line, two equal sides, a square's diagonal or a bisector. Write each angle you find on the figure, and the angle asked for soon sits in a triangle where you know the other two.",
      definition:
        "- Angles on a **straight line** add to 180°. Where two lines cross, the **vertically opposite** angles are equal.\n" +
        "- **Isosceles triangle**: the angles opposite the two equal sides are equal. Equal sides are often shown by the same small marks.\n" +
        "- The **diagonal of a square** makes 45° with each side.\n" +
        "- An **angle bisector** cuts an angle into two equal halves.\n" +
        "- If the bisectors of ∠B and ∠C meet at O, then **∠BOC = 90° + ½∠A**.",
      formula: {
        label: "Two bisectors",
        latex: "\\angle BOC = 90^\\circ + \\tfrac{1}{2}\\angle A",
        symbols: [{ symbol: "O", meaning: "the point where the bisectors of ∠B and ∠C meet" }],
      },
      authoredExample: {
        prompt: "In triangle ABC, AB = AC and ∠A = 36°. The bisector of ∠B meets AC at D. Find ∠BDC.",
        steps: [
          "AB = AC, so \\(\\angle B = \\angle C = (180^\\circ - 36^\\circ) \\div 2 = 72^\\circ\\).",
          "BD bisects \\(\\angle B\\), so \\(\\angle DBC = 36^\\circ\\).",
          "In triangle BDC, \\(\\angle BDC = 180^\\circ - 36^\\circ - 72^\\circ = 72^\\circ\\).",
        ],
        answer: "72°",
      },
      selfCheckExample: {
        prompt: "A triangle has two equal sides, and the angle between them is 110°. Find each of the other two angles.",
        steps: ["The other two angles are equal and share \\(180^\\circ - 110^\\circ = 70^\\circ\\)."],
        answer: "35° each",
      },
      practiceSet: [
        { prompt: "Two straight lines cross, and one of the four angles is 72°. Find the angle opposite it and the angle next to it.", answer: "72° opposite, 108° next to it" },
        { prompt: "In square PQRS, the diagonal PR is drawn. Find ∠PRS.", answer: "45°" },
        { prompt: "In triangle XYZ, ∠Y = 70° and ∠Z = 50°. The bisectors of ∠Y and ∠Z meet at O. Find ∠YOZ.", answer: "180° − 35° − 25° = 120°" },
        { prompt: "In triangle ABC, AB = AC and ∠B = 55°. Find ∠A.", answer: "180° − 55° − 55° = 70°" },
      ],
      pyqExampleId: "8655f58a-340b-4db7-8f6b-c9a66623ff37",
      traps: [
        {
          title: "Picking the wrong pair of equal angles",
          body: "In an isosceles triangle the equal angles are the ones OPPOSITE the equal sides, not the angle between the two equal sides.",
        },
        {
          title: "Forgetting the half at a bisector",
          body: "When a line bisects ∠B, the small triangle holds only half of ∠B. Halve the angle before you use it.",
        },
        {
          title: "Taking a straight line as 90°",
          body: "Angles that sit together on a straight line add to 180°. Only angles that make a corner of a square add to 90°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tran-exterior",
      name: "The exterior angle",
      intuition:
        "Stretch one side of a triangle past a corner. The outside angle you make and the inside angle next to it lie on a straight line, so together they make 180°. The other two inside angles also make 180° with that same inside angle, so the outside angle equals those two added together.",
      definition:
        "- **Exterior angle = sum of the two interior opposite angles** (the two angles far from it).\n" +
        "- An exterior angle and the interior angle next to it add to **180°**.\n" +
        "- If the two opposite angles are in a ratio, share the exterior angle in that ratio.\n" +
        "- In a figure with a line cutting across a triangle, look for the **small triangle** whose exterior angle is the one asked for.\n" +
        "- The three exterior angles of a triangle, one at each corner, add to **360°**.",
      formula: {
        label: "Exterior angle",
        latex: "\\text{exterior angle} = \\text{sum of the two interior opposite angles}",
        symbols: [{ symbol: "interior opposite", meaning: "the two angles of the triangle not next to the exterior angle" }],
      },
      authoredExample: {
        prompt: "An exterior angle of a triangle is 110°, and the two interior opposite angles are in the ratio 2 : 3. Find all three angles of the triangle.",
        steps: [
          "The two opposite angles add to the exterior angle: \\(2k + 3k = 110^\\circ\\), so \\(k = 22^\\circ\\).",
          "They are \\(44^\\circ\\) and \\(66^\\circ\\).",
          "The angle next to the exterior angle is \\(180^\\circ - 110^\\circ = 70^\\circ\\). Check: \\(44 + 66 + 70 = 180\\).",
        ],
        answer: "44°, 66° and 70°",
      },
      selfCheckExample: {
        prompt: "An exterior angle of a triangle is 130°, and one of its interior opposite angles is 55°. Find the other interior opposite angle.",
        steps: ["The two opposite angles add to 130°, so the other is \\(130^\\circ - 55^\\circ\\)."],
        answer: "75°",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are 48° and 67°. Find the exterior angle at the third corner.", answer: "48° + 67° = 115°" },
        { prompt: "An exterior angle of a triangle is 95°. Find the interior angle next to it.", answer: "180° − 95° = 85°" },
        { prompt: "An exterior angle of a triangle is 120°, and its two interior opposite angles are equal. Find each of them.", answer: "60°" },
        { prompt: "Side BC of triangle ABC is extended to D. If ∠ACD = 3k° and ∠ACB = k°, find k.", answer: "They lie on a straight line: 4k = 180, so k = 45" },
      ],
      pyqExampleId: "6b19b863-6158-4b53-9ea7-e6bf56d9a720",
      traps: [
        {
          title: "Adding the angle next to the exterior angle",
          body: "The exterior angle equals the two angles FAR from it. The interior angle beside it is not part of that sum; the two of them add to 180°.",
        },
        {
          title: "Taking 180° as the total of the exterior angles",
          body: "The three exterior angles of a triangle, one at each corner, add to 360°. Only the three interior angles add to 180°.",
        },
        {
          title: "Sharing 180° when the exterior angle is given",
          body: "When the two opposite angles are in a ratio, share the exterior angle in that ratio, not 180°.",
        },
      ],
    },
  ],
};
