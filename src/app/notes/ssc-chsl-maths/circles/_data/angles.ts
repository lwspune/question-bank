import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_CI_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles in a Circle",
  title: "Angles in a Circle",
  oneLineDefinition:
    "An arc makes an angle at the centre twice the angle it makes anywhere on the rest of the circle, and every other angle rule here follows from that one.",
  whyItMatters:
    "Eight questions in the bank, four from the 2025 shifts and four from 2024, half EASY and half MODERATE. Two of the MODERATE ones are figure questions that chain two or three angle rules; name the arc each angle stands on and the chain is short.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslcian-centre",
      name: "Angle at the centre and angles on the circle",
      intuition:
        "Stand at the centre and look at an arc, then stand anywhere on the far part of the circle and look at the same arc. From the centre it looks twice as wide. Every point on that far part sees the arc at the same angle.",
      definition:
        "- An arc makes an angle at the centre **twice** the angle it makes at any point on the remaining part of the circle.\n" +
        "- Angles standing on the **same arc**, in the same segment, are **equal**.\n" +
        "- A point on the **minor** arc sees the chord at \\(180^\\circ\\) minus the angle seen from the major arc.\n" +
        "- If the arc given is the bigger one (a reflex angle at the centre over \\(180^\\circ\\)), the angle on the circle is still half of it.\n" +
        "- **Cyclic quadrilateral**: opposite angles add to \\(180^\\circ\\), so an exterior angle equals the interior angle opposite it.\n" +
        "- **Fast route**: before using any rule, name the arc each angle stands on. Two angles on the same arc are equal; an angle at the centre on it is double.",
      formula: {
        label: "Centre and circumference",
        latex: "\\angle\\text{centre} = 2 \\times \\angle\\text{circumference} \\qquad \\angle A + \\angle C = 180^\\circ \\text{ (cyclic)}",
      },
      authoredExample: {
        prompt: "Chord AB makes \\(\\angle AOB = 130^\\circ\\) at the centre O. C is a point on the major arc and D a point on the minor arc. Find \\(\\angle ACB\\) and \\(\\angle ADB\\).",
        steps: [
          "C stands on the minor arc AB: \\(\\angle ACB = \\frac{130^\\circ}{2} = 65^\\circ\\).",
          "ACBD is a cyclic quadrilateral, so \\(\\angle ADB = 180^\\circ - 65^\\circ = 115^\\circ\\).",
        ],
        answer: "\\(65^\\circ\\) and \\(115^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "ABCD is a cyclic quadrilateral with \\(\\angle ABC = 68^\\circ\\). Find \\(\\angle ADC\\).",
        steps: ["Opposite angles add to \\(180^\\circ\\).", "\\(\\angle ADC = 180^\\circ - 68^\\circ = 112^\\circ\\)."],
        answer: "\\(112^\\circ\\)",
      },
      practiceSet: [
        { prompt: "A chord makes an angle of \\(48^\\circ\\) at a point on the major arc. What angle does it make at the centre?", answer: "\\(96^\\circ\\)" },
        {
          prompt: "A chord makes \\(140^\\circ\\) at the centre. What angle does it make at a point on the minor arc?",
          answer: "\\(110^\\circ\\)",
          method: "\\(180^\\circ - 70^\\circ\\).",
        },
        {
          prompt: "C and D lie on the same arc of a circle with chord AB, and \\(\\angle ACB = 40^\\circ\\). Find \\(\\angle ADB\\).",
          answer: "\\(40^\\circ\\)",
        },
        {
          prompt: "The arc AB that does not contain C makes \\(200^\\circ\\) at the centre. Find \\(\\angle ACB\\).",
          answer: "\\(100^\\circ\\)",
        },
      ],
      pyqExampleId: "7a30fc31-a02e-4db9-9897-8b8fc5d5dfca",
      traps: [
        {
          title: "Halving the wrong way",
          body:
            "The angle at the centre is the larger one. If the angle on the circle is \\(35^\\circ\\), the centre angle is \\(70^\\circ\\), not \\(17.5^\\circ\\).",
        },
        {
          title: "Forgetting which arc the point is on",
          body:
            "A point on the minor arc does not see the chord at half the centre angle; it sees \\(180^\\circ\\) minus that. Check which side of the chord the point lies on.",
        },
        {
          title: "Adding all four angles of a cyclic quadrilateral to 180",
          body:
            "All four angles of any quadrilateral add to \\(360^\\circ\\). In a cyclic one it is each pair of OPPOSITE angles that adds to \\(180^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcian-semicircle",
      name: "The angle in a semicircle",
      intuition:
        "A diameter makes a straight angle, \\(180^\\circ\\), at the centre. Half of that is \\(90^\\circ\\), so any point on the circle sees a diameter at a right angle. Turned round: the circle through a right triangle has its hypotenuse as diameter.",
      definition:
        "- The angle in a semicircle is \\(90^\\circ\\): a diameter makes a right angle at every other point of the circle.\n" +
        "- So the **circumcircle of a right triangle** has the hypotenuse as its diameter: \\(R = \\frac{\\text{hypotenuse}}{2}\\).\n" +
        "- To use it, first check the triangle is right-angled: the squares of the two shorter sides must add to the square of the longest.\n" +
        "- In a figure, any angle standing on a diameter is \\(90^\\circ\\); use it, then the triangle's angle sum.",
      formula: {
        label: "Semicircle",
        latex: "\\angle\\text{in a semicircle} = 90^\\circ \\qquad R = \\frac{\\text{hypotenuse}}{2}",
      },
      authoredExample: {
        prompt: "A triangle has sides 5 cm, 12 cm and 13 cm. Find the radius of the circle through its three corners.",
        steps: [
          "\\(5^2 + 12^2 = 169 = 13^2\\), so the triangle is right-angled.",
          "The hypotenuse is a diameter, so \\(R = \\frac{13}{2} = 6.5\\) cm.",
        ],
        answer: "6.5 cm",
      },
      selfCheckExample: {
        prompt: "AB is a diameter of a circle, 26 cm long, and C is a point on the circle with AC = 10 cm. Find BC.",
        steps: ["\\(\\angle ACB = 90^\\circ\\).", "\\(BC = \\sqrt{26^2 - 10^2} = \\sqrt{576} = 24\\) cm."],
        answer: "24 cm",
      },
      practiceSet: [
        { prompt: "A triangle has sides 9 cm, 12 cm and 15 cm. Find the radius of its circumcircle.", answer: "7.5 cm" },
        {
          prompt: "AB is a diameter of a circle and C a point on it with \\(\\angle CAB = 35^\\circ\\). Find \\(\\angle CBA\\).",
          answer: "\\(55^\\circ\\)",
          method: "\\(\\angle ACB = 90^\\circ\\).",
        },
        { prompt: "A triangle has sides 8 cm, 15 cm and 17 cm. Find the radius of its circumcircle.", answer: "8.5 cm" },
      ],
      pyqExampleId: "27a934b4-06e5-41ff-95af-6c3e5407cd95",
      traps: [
        {
          title: "Using the longest side as the radius",
          body:
            "In a right triangle the hypotenuse is the DIAMETER of the circumcircle. The radius is half of it.",
        },
        {
          title: "Applying the half-hypotenuse rule to any triangle",
          body:
            "The circumradius is half the longest side only in a right triangle. Check that the squares of the two shorter sides add to the square of the longest first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcian-altseg",
      name: "Angle between a tangent and a chord",
      intuition:
        "Slide a point on the circle towards one end of a chord and the line from it becomes the tangent there. The angle on the circle never changed, so the tangent-chord angle equals the angle on the circle across the chord.",
      definition:
        "- The angle between a tangent and a chord through the point of contact equals the angle that chord makes at any point in the **alternate segment** (the part of the circle on the other side of the chord).\n" +
        "- So the tangent-chord angle is **half** the angle the chord makes at the centre.\n" +
        "- A diameter and the tangent at its end make \\(90^\\circ\\), which is the same rule.\n" +
        "- SSC often adds a number the rule does not need. Use only the angle on the chord that meets the tangent.",
      formula: {
        label: "Alternate segment",
        latex: "\\angle(\\text{tangent, chord}) = \\angle\\text{alternate segment} = \\tfrac{1}{2}\\angle\\text{centre}",
      },
      authoredExample: {
        prompt: "The tangent at P to a circle with centre O makes an angle of \\(55^\\circ\\) with chord PQ. R is on the circle on the other side of PQ. Find \\(\\angle PRQ\\) and \\(\\angle POQ\\).",
        steps: [
          "Alternate segment: \\(\\angle PRQ = 55^\\circ\\).",
          "The centre angle is double: \\(\\angle POQ = 110^\\circ\\).",
        ],
        answer: "\\(55^\\circ\\) and \\(110^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Chord AB makes \\(140^\\circ\\) at the centre of a circle. Find the angle between AB and the tangent at A, on the side of the minor arc.",
        steps: ["Half the centre angle: \\(\\frac{140^\\circ}{2} = 70^\\circ\\)."],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "A tangent at A makes \\(35^\\circ\\) with chord AB. Find the angle AB makes at a point C on the circle on the other side of AB.",
          answer: "\\(35^\\circ\\)",
        },
        { prompt: "What angle does a diameter make with the tangent at one of its ends?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "0a6c4907-0ecb-4d04-b606-edd6b3cda9bd",
      traps: [
        {
          title: "Looking in the wrong segment",
          body:
            "The equal angle sits on the OTHER side of the chord from the tangent-chord angle, not in the small region between the tangent and the chord.",
        },
        {
          title: "Using a number the question added",
          body:
            "When a tangent-chord question also gives an angle on a different chord, check whether it is needed. The tangent-chord angle alone fixes its own arc.",
        },
      ],
    },
  ],
};
