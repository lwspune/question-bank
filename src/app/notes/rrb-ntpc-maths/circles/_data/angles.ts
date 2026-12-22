import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CI_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles in a Circle",
  title: "Angles in a Circle",
  oneLineDefinition:
    "Angles in a circle follow a few fixed rules: the centre sees a chord at twice the angle the arc sees it, a semicircle gives a right angle, and opposite angles of a cyclic quadrilateral add up to 180°.",
  whyItMatters:
    "Five questions in the bank ask for an angle: one EASY and four MODERATE. Two use the angle at the centre, the semicircle and the cyclic quadrilateral, two use the pair of tangents from an outside point, and one is the angle between a tangent and a chord. The trap in almost every one is which side of the chord the point lies on, so decide that first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbcian-centre",
      name: "Angle at the centre and the angle on the arc",
      intuition:
        "Stand at the centre and look at a chord AB: it fills a certain angle of your view. Now walk out to a point on the far side of the circle. The same chord looks exactly half as wide from there. From a point on the near side, the small arc, you are looking at the chord from inside the other half, so the angle there is what is left of 180° after that half.",
      definition:
        "- The angle a chord makes at the **centre** is **twice** the angle it makes at any point on the **major arc** (the far side).\n" +
        "- All points on the same arc see the chord at the **same angle** (angles in the same segment are equal).\n" +
        "- A point on the **minor arc** (the near side) sees the chord at **180° minus** the major-arc angle.\n" +
        "- Order of work: first ask which arc the point lies on, then halve the central angle, then subtract from 180° only if the point is on the minor arc.\n" +
        "- **Speed move:** the minor-arc angle is also half the reflex angle at the centre, (360° − central angle) ÷ 2. Both routes must agree, so one is a free check of the other.",
      formula: {
        label: "Centre, major arc and minor arc",
        latex:
          "\\angle_{\\text{major arc}} = \\frac{\\angle_{\\text{centre}}}{2} \\qquad \\angle_{\\text{minor arc}} = 180^\\circ - \\frac{\\angle_{\\text{centre}}}{2}",
      },
      authoredExample: {
        prompt:
          "Chord AB of a circle with centre O makes \\(\\angle AOB = 140^\\circ\\). P is a point on the major arc and Q a point on the minor arc. Find \\(\\angle APB\\) and \\(\\angle AQB\\).",
        steps: [
          "P is on the major arc, so \\(\\angle APB = \\frac{140^\\circ}{2} = 70^\\circ\\).",
          "Q is on the minor arc, so \\(\\angle AQB = 180^\\circ - 70^\\circ = 110^\\circ\\).",
          "Check: half the reflex angle is \\(\\frac{360^\\circ - 140^\\circ}{2} = 110^\\circ\\).",
        ],
        answer: "\\(\\angle APB = 70^\\circ\\), \\(\\angle AQB = 110^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "C is a point on the major arc of chord AB in a circle with centre O. If \\(\\angle ACB = 35^\\circ\\), find \\(\\angle AOB\\).",
        steps: ["The centre sees the chord at twice the angle: \\(\\angle AOB = 2 \\times 35^\\circ = 70^\\circ\\)."],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        {
          prompt:
            "A chord makes an angle of \\(96^\\circ\\) at the centre of a circle. What angle does it make at a point on the major arc?",
          answer: "\\(48^\\circ\\)",
        },
        {
          prompt:
            "A point on the minor arc of chord AB sees the chord at \\(130^\\circ\\). What angle does AB make at the centre?",
          answer: "Major-arc angle is \\(50^\\circ\\), so the centre angle is \\(100^\\circ\\)",
        },
        {
          prompt:
            "P and Q lie on the same arc of a circle, on the same side of chord AB. If \\(\\angle APB = 38^\\circ\\), find \\(\\angle AQB\\).",
          answer: "\\(38^\\circ\\), angles in the same segment are equal",
        },
        {
          prompt:
            "Chord AB makes \\(80^\\circ\\) at the centre of a circle. What angle does it make at a point on the minor arc?",
          answer: "\\(180^\\circ - 40^\\circ = 140^\\circ\\)",
        },
      ],
      pyqExampleId: "c58ce1c6-29c7-424c-bdd8-5e7b3b7792cb",
      traps: [
        {
          title: "Halving the central angle for a point on the minor arc",
          body:
            "Half the central angle is the answer only for a point on the major arc. A point on the minor arc sees the chord at 180° minus that half, an obtuse angle.",
        },
        {
          title: "Doubling the wrong way",
          body:
            "The angle at the centre is the BIGGER one. If the angle on the major arc is 35°, the centre angle is 70°, not 17.5°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcian-cyclic",
      name: "The semicircle and the cyclic quadrilateral",
      intuition:
        "A diameter is a chord whose centre angle is a straight line, 180°. Halve it and every point on the circle sees the diameter at 90°. For four points on a circle, two opposite corners sit on opposite arcs of the same chord, so their angles share out 180° between them.",
      definition:
        "- The angle in a **semicircle** is **90°**: any triangle drawn on a diameter is right-angled at the third point.\n" +
        "- In a **cyclic quadrilateral** (all four corners on the circle), **opposite angles add up to 180°**.\n" +
        "- If one side is extended, the **outside angle equals the inside angle at the opposite corner**.\n" +
        "- **Speed move:** with a diameter AB and points C and D on either side of it, both triangles ACB and ADB are right-angled. Find each missing angle as 90° minus the given one, then add or subtract the pieces.\n" +
        "- **Check:** if your two answers are opposite angles of a cyclic quadrilateral, they must add up to 180°.",
      formula: {
        label: "Semicircle and cyclic quadrilateral",
        latex: "\\angle_{\\text{semicircle}} = 90^\\circ \\qquad \\angle A + \\angle C = \\angle B + \\angle D = 180^\\circ",
      },
      authoredExample: {
        prompt:
          "ABCD is a cyclic quadrilateral in which AB is a diameter of the circle. If \\(\\angle ADC = 130^\\circ\\), find \\(\\angle BAC\\).",
        steps: [
          "Opposite angles add to 180°: \\(\\angle ABC = 180^\\circ - 130^\\circ = 50^\\circ\\).",
          "AB is a diameter, so \\(\\angle ACB = 90^\\circ\\).",
          "In triangle ABC: \\(\\angle BAC = 180^\\circ - 90^\\circ - 50^\\circ = 40^\\circ\\).",
        ],
        answer: "\\(40^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In a cyclic quadrilateral ABCD, \\(\\angle A = 75^\\circ\\). Find \\(\\angle C\\).",
        steps: ["\\(\\angle C = 180^\\circ - 75^\\circ = 105^\\circ\\)."],
        answer: "\\(105^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "AB is a diameter of a circle and C is a point on it. If \\(\\angle ABC = 27^\\circ\\), find \\(\\angle BAC\\).",
          answer: "\\(90^\\circ - 27^\\circ = 63^\\circ\\)",
        },
        {
          prompt: "In a cyclic quadrilateral ABCD, \\(\\angle B = 3 \\angle D\\). Find \\(\\angle D\\).",
          answer: "\\(4 \\angle D = 180^\\circ\\), so \\(\\angle D = 45^\\circ\\)",
        },
        {
          prompt:
            "Side AB of a cyclic quadrilateral ABCD is extended to E. If \\(\\angle CBE = 80^\\circ\\), find \\(\\angle ADC\\).",
          answer: "The outside angle equals the opposite inside angle: \\(80^\\circ\\)",
        },
        {
          prompt:
            "Triangle ABC is drawn in a circle with AB as a diameter. If \\(\\angle A = 2 \\angle B\\), find \\(\\angle B\\).",
          answer: "\\(\\angle A + \\angle B = 90^\\circ\\), so \\(\\angle B = 30^\\circ\\)",
        },
      ],
      pyqExampleId: "82011879-fb82-4e22-b2f3-6d4f25b2b364",
      traps: [
        {
          title: "Putting the right angle at the wrong corner",
          body:
            "The 90° angle of a semicircle is at the point on the circle, opposite the diameter. It is never at an end of the diameter.",
        },
        {
          title: "Taking adjacent angles of a cyclic quadrilateral as supplementary",
          body:
            "Only OPPOSITE angles of a cyclic quadrilateral add up to 180°. Two angles next to each other can have any sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcian-tangents",
      name: "Angles made by two tangents from one point",
      intuition:
        "Draw two tangents from an outside point P, touching at A and B, and join both points to the centre O. The shape PAOB has right angles at A and B, where each radius meets its tangent. A four-sided shape has 360° in all, so the angle at P and the angle at O must share out the last 180°.",
      definition:
        "- **∠OAP = ∠OBP = 90°**, so **∠APB + ∠AOB = 180°**.\n" +
        "- The two tangents are equal, so triangle PAB is isosceles, and OP cuts the angle at P in half.\n" +
        "- In triangle OAB (OA = OB, both radii), **∠OAB = ∠OBA = half of ∠APB**.\n" +
        "- If the point is at distance d from the centre of a circle of radius r: **sin(half of ∠APB) = r ÷ d**. A distance of twice the radius gives 60° between the tangents.\n" +
        "- A question may give the angle at a point C on the circle instead. Find the centre angle first with the rules of the first concept on this page (which arc is C on?), then use ∠APB = 180° − ∠AOB.",
      formula: {
        label: "Two tangents from one point",
        latex:
          "\\angle APB + \\angle AOB = 180^\\circ \\qquad \\angle OAB = \\frac{\\angle APB}{2} \\qquad \\sin\\frac{\\angle APB}{2} = \\frac{r}{d}",
      },
      authoredExample: {
        prompt:
          "Tangents PA and PB are drawn to a circle with centre O, and \\(\\angle APB = 50^\\circ\\). Find \\(\\angle AOB\\), \\(\\angle OAB\\) and the angle AB makes at a point C on the major arc.",
        steps: [
          "\\(\\angle AOB = 180^\\circ - 50^\\circ = 130^\\circ\\).",
          "Triangle OAB is isosceles: \\(\\angle OAB = \\frac{180^\\circ - 130^\\circ}{2} = 25^\\circ\\), which is half of 50°.",
          "C is on the major arc, so \\(\\angle ACB = \\frac{130^\\circ}{2} = 65^\\circ\\).",
        ],
        answer: "\\(130^\\circ\\), \\(25^\\circ\\) and \\(65^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "Tangents at A and B to a circle with centre O meet at P. If \\(\\angle AOB = 110^\\circ\\), find \\(\\angle APB\\).",
        steps: ["\\(\\angle APB = 180^\\circ - 110^\\circ = 70^\\circ\\)."],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        {
          prompt:
            "A point is \\(5\\sqrt{2}\\) cm from the centre of a circle of radius 5 cm. Find the angle between the two tangents drawn from it.",
          answer: "\\(\\sin = \\frac{1}{\\sqrt{2}}\\) gives a half-angle of \\(45^\\circ\\), so the angle is \\(90^\\circ\\)",
        },
        {
          prompt:
            "Tangents PA and PB to a circle with centre O make \\(\\angle APB = 80^\\circ\\). Find \\(\\angle OAB\\).",
          answer: "\\(40^\\circ\\)",
        },
        {
          prompt:
            "Tangents at A and B to a circle meet at P, and \\(\\angle APB = 64^\\circ\\). What angle does AB make at a point on the minor arc?",
          answer: "Centre angle \\(116^\\circ\\), so \\(180^\\circ - 58^\\circ = 122^\\circ\\)",
        },
        {
          prompt:
            "Tangents PA and PB are drawn to a circle from P, and \\(\\angle APB = 60^\\circ\\). What kind of triangle is PAB?",
          answer: "Equilateral: PA = PB, so the other two angles are also \\(60^\\circ\\)",
        },
      ],
      pyqExampleId: "9506daef-cb12-4563-872b-a7d2f731411b",
      traps: [
        {
          title: "Taking the angle at P equal to the angle at the centre",
          body:
            "The angle between the tangents and the angle at the centre are SUPPLEMENTARY, not equal. With 110° at the centre, the tangents meet at 70°.",
        },
        {
          title: "Using the given circle angle as the centre angle",
          body:
            "If the angle is given at a point on the circle, turn it into the centre angle first. A point on the minor arc needs the 180° step before you double.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbcian-altseg",
      name: "Tangent and chord: the alternate segment",
      intuition:
        "At the point P where a tangent touches, draw a chord PQ. The angle between the tangent and the chord is the same as the angle the chord makes at any point on the far side of it. It is the centre rule from the start of this page in disguise: the tangent and chord angle is half the centre angle of the chord.",
      definition:
        "- **Alternate segment rule:** the angle between a tangent and a chord at the point of contact **equals the angle the chord makes in the other segment** (on the far side of the chord from that angle).\n" +
        "- It also equals **half the angle the chord makes at the centre**.\n" +
        "- The other angle between the same tangent and chord is 180° minus it, and it equals the angle on the near arc.\n" +
        "- A **diameter** through the point of contact is perpendicular to the tangent (it is the radius extended).\n" +
        "- **Order of work:** for each tangent and chord angle, name the chord, then name the point on the far side of it. That point's angle is your answer. With two chords from P, do each chord separately, and check that the three angles at P along the tangent add up to 180°.",
      formula: {
        label: "Tangent and chord",
        latex: "\\angle(\\text{tangent}, PQ) = \\angle PRQ = \\frac{\\angle POQ}{2}",
      },
      authoredExample: {
        prompt:
          "The tangent TP touches a circle with centre O at P, and chord PQ makes \\(\\angle TPQ = 35^\\circ\\). R is a point on the arc on the other side of PQ from T. Find \\(\\angle PRQ\\) and \\(\\angle POQ\\).",
        steps: [
          "R is in the alternate segment for the angle TPQ, so \\(\\angle PRQ = 35^\\circ\\).",
          "The centre sees PQ at twice that: \\(\\angle POQ = 70^\\circ\\).",
          "Check: triangle OPQ is isosceles with apex 70°, so \\(\\angle OPQ = 55^\\circ\\), and \\(55^\\circ + 35^\\circ = 90^\\circ\\), the right angle between radius and tangent.",
        ],
        answer: "\\(\\angle PRQ = 35^\\circ\\), \\(\\angle POQ = 70^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "Chord PQ makes \\(100^\\circ\\) at the centre of a circle. Find the acute angle between PQ and the tangent at P.",
        steps: ["The tangent and chord angle is half the centre angle: \\(\\frac{100^\\circ}{2} = 50^\\circ\\)."],
        answer: "\\(50^\\circ\\)",
      },
      practiceSet: [
        {
          prompt:
            "TP is a tangent at P, PQ a chord, and R a point on the major arc PQ. If \\(\\angle PRQ = 42^\\circ\\), find the acute angle between TP and PQ.",
          answer: "\\(42^\\circ\\), by the alternate segment rule",
        },
        {
          prompt: "PR is a diameter of a circle. Find the angle between PR and the tangent at P.",
          answer: "\\(90^\\circ\\)",
        },
        {
          prompt:
            "The tangent at P makes an angle of \\(70^\\circ\\) with chord PQ. What angle does PQ make at a point on the minor arc PQ, on the same side as that \\(70^\\circ\\) angle?",
          answer: "\\(180^\\circ - 70^\\circ = 110^\\circ\\)",
        },
        {
          prompt:
            "Triangle PQR is drawn in a circle with \\(\\angle QPR = 50^\\circ\\) and \\(\\angle PQR = 60^\\circ\\). Find the acute angle between chord PQ and the tangent at P.",
          answer: "It equals \\(\\angle PRQ = 70^\\circ\\)",
        },
      ],
      pyqExampleId: "fea8d3e5-a6e9-4ea5-9bf6-33b7a63a67db",
      traps: [
        {
          title: "Matching the angle to the wrong chord",
          body:
            "With two chords PM and PN from the point of contact, the angle between the tangent and PM equals the angle at N, not at M. The angle sits opposite its chord.",
        },
        {
          title: "Reading the point on the near arc",
          body:
            "The equal angle is in the segment on the FAR side of the chord. A point on the near arc sees the chord at 180° minus the tangent and chord angle.",
        },
      ],
    },
  ],
};
