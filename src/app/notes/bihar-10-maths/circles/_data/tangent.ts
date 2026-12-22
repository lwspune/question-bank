import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangent to a Circle: the Right Angle, Parallel Tangents and Pythagoras",
  oneLineDefinition:
    "A tangent touches a circle at exactly one point, and the radius drawn to that point of contact is perpendicular to the tangent.",
  whyItMatters:
    "5 questions, all MCQs. In 2024 the distance between two parallel tangents gave the radius. In 2025 the paper asked the name of a line that cuts a circle in two points and the angle between a tangent and the radius. In 2026 it asked which pair of lines in a circle can never be parallel, and the distance of an outside point from the centre when the radius and the tangent are given.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmci-line-words",
      name: "Lines and a circle: the names",
      intuition:
        "Place a ruler on a drawing of a circle and move it slowly. It can miss the circle, cut it in two places, or just touch it at one place. Each position has its own name, and Section A asks these names directly.",
      definition:
        "- A line with **no common point** with the circle is a **non-intersecting line**.\n" +
        "- A line meeting the circle in **two distinct points** is a **secant**.\n" +
        "- A line meeting the circle in **exactly one point** is a **tangent**, and that point is the **point of contact**.\n" +
        "- A **chord** is only the part of a secant that lies between its two points on the circle: a segment, not a whole line.\n" +
        "- A tangent is a special case of a secant: the case when the two end points of its chord come together.",
      table: {
        columns: ["Name", "Meaning", "Points shared with the circle"],
        rows: [
          {
            cells: ["Non-intersecting line", "A line that misses the circle", "None"],
          },
          {
            cells: ["Secant", "A whole line that cuts the circle", "Two"],
            noteAmber: "Board 2025 asked this name as an MCQ, with Chord set as the trap option.",
            pyqExampleId: "3a7bc125-7ef3-495b-8e13-a277d346bdde",
          },
          {
            cells: ["Chord", "The segment of a secant inside the circle", "Its two end points"],
          },
          {
            cells: ["Tangent", "A line that touches the circle", "One, the point of contact"],
          },
        ],
      },
      pyqExampleId: "3a7bc125-7ef3-495b-8e13-a277d346bdde",
      practiceSet: [
        {
          prompt: "Fill in the blank: the tangent is a special case of the secant, when the two end points of its chord ________.",
          answer: "coincide (come together at one point)",
        },
        {
          prompt: "A line has exactly one point in common with a circle. What is the line called, and what is the common point called?",
          answer: "The line is a tangent and the common point is the point of contact.",
        },
      ],
      traps: [
        {
          title: "Chord for secant",
          body: "A chord is a segment with two end points on the circle. A secant is the full line through those points. When the question says \"a line\", the answer is secant.",
        },
        {
          title: "Two points for a tangent",
          body: "A tangent has one and only one point in common with the circle. A line with two common points is a secant, however close the two points are.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmci-radius-perpendicular",
      name: "Radius and tangent meet at 90°",
      intuition:
        "Every point of a tangent except the point of contact lies outside the circle, so it is farther from the centre than the radius. The radius is therefore the shortest way from the centre to the tangent, and the shortest way to a line always meets it at a right angle.",
      definition:
        "- **Theorem 10.1:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.\n" +
        "- Proof idea: let the tangent XY touch the circle with centre O at P. Any other point Q of XY is outside the circle, so OQ is longer than OP.\n" +
        "- So OP is the shortest segment from O to XY, and the shortest segment from a point to a line is perpendicular to it.\n" +
        "- At any point of a circle there is one and only one tangent.\n" +
        "- In a written answer, put the reason beside every such right angle: radius is perpendicular to the tangent at the point of contact.",
      formula: {
        label: "Angle between the radius and the tangent",
        latex: "\\angle OPX = 90^\\circ",
        symbols: [
          { symbol: "\\(O\\)", meaning: "centre of the circle" },
          { symbol: "\\(P\\)", meaning: "point of contact" },
          { symbol: "\\(X\\)", meaning: "any other point on the tangent" },
        ],
      },
      authoredExample: {
        prompt: "PT is the tangent at P to a circle with centre O, and T is a point on it. If \\(\\angle PTO = 41^\\circ\\), find \\(\\angle POT\\).",
        steps: [
          "\\(\\angle OPT = 90^\\circ\\) (radius is perpendicular to the tangent at the point of contact).",
          "In \\(\\triangle OPT\\): \\(\\angle POT = 180^\\circ - 90^\\circ - 41^\\circ\\).",
        ],
        answer: "\\(\\angle POT = 49^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "AB is the tangent at A to a circle with centre O. If \\(\\angle AOB = 66^\\circ\\), find \\(\\angle OBA\\).",
        steps: [
          "\\(\\angle OAB = 90^\\circ\\), since the radius OA is perpendicular to the tangent AB.",
          "\\(\\angle OBA = 180^\\circ - 90^\\circ - 66^\\circ\\).",
        ],
        answer: "\\(\\angle OBA = 24^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "PT is the tangent at P to a circle with centre O. Which side of triangle OPT is the longest, and why?",
          answer: "OT, because it faces the right angle at P.",
        },
        {
          prompt: "AB is the tangent at A to a circle with centre O, and \\(\\angle OBA = x\\). Write \\(\\angle AOB\\) in terms of \\(x\\).",
          answer: "\\(\\angle AOB = 90^\\circ - x\\)",
        },
      ],
      pyqExampleId: "cf08defd-352b-4da7-a03d-4312908e5f6b",
      traps: [
        {
          title: "Measuring to the wrong line",
          body: "The right angle is between the tangent and the radius to the POINT OF CONTACT. The radius to any other point of the circle does not meet the tangent at 90°.",
        },
        {
          title: "A right angle with no reason",
          body: "In a written proof, a bare 90° gets no step mark. Write why: radius is perpendicular to the tangent at the point of contact.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmci-parallel-tangents",
      name: "Parallel tangents sit at the ends of a diameter",
      intuition:
        "Draw a diameter and the tangents at its two ends. Each tangent makes a right angle with the same straight line, the diameter, so the two tangents run side by side and never meet. The gap between them is the whole diameter.",
      definition:
        "- The tangents at the two ends of a diameter are **parallel**: both are perpendicular to that diameter.\n" +
        "- The distance between two parallel tangents of a circle is the **diameter**, \\(2r\\).\n" +
        "- Two chords can be parallel, and a chord can be parallel to a tangent.\n" +
        "- Two different diameters can **never** be parallel, because every diameter passes through the centre, so any two of them meet there.\n" +
        "- To prove the tangents at the ends of diameter AB are parallel, use the right angles at A and B as alternate angles.",
      formula: {
        label: "Gap between parallel tangents",
        latex: "\\text{distance} = 2r",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "AB is a diameter of a circle with centre O. PQ is the tangent at A and RS is the tangent at B. Prove that PQ is parallel to RS.",
        steps: [
          "\\(\\angle PAB = 90^\\circ\\), since OA is a radius and PQ is the tangent at A.",
          "\\(\\angle ABS = 90^\\circ\\), since OB is a radius and RS is the tangent at B.",
          "So \\(\\angle PAB = \\angle ABS\\). These are alternate angles made by the line AB with PQ and RS.",
          "Alternate angles are equal, so PQ is parallel to RS.",
        ],
        answer: "The tangents at the ends of a diameter are parallel.",
      },
      selfCheckExample: {
        prompt: "A circle has radius 4.5 cm. How far apart are two parallel tangents of the circle?",
        steps: [
          "Parallel tangents touch the circle at the ends of a diameter, so the gap is the diameter.",
          "\\(2 \\times 4.5 = 9\\) cm.",
        ],
        answer: "9 cm",
      },
      practiceSet: [
        {
          prompt: "Two parallel tangents touch a circle at P and Q. What is the segment PQ?",
          answer: "A diameter of the circle.",
        },
        {
          prompt: "How many tangents of a circle are parallel to a given tangent of that circle?",
          answer: "One, the tangent at the other end of the diameter through the point of contact.",
        },
      ],
      pyqExampleId: "3508ab58-68b7-492a-91ca-1083b1875fd8",
      traps: [
        {
          title: "Giving the diameter as the radius",
          body: "The gap between two parallel tangents is the diameter. Halve it to get the radius; do not give the gap itself as the radius.",
        },
        {
          title: "Thinking two diameters can be parallel",
          body: "Two chords can be parallel, but every diameter passes through the centre. Two diameters always cross there, so they can never be parallel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmci-tangent-pythagoras",
      name: "Tangent, radius and distance from the centre",
      intuition:
        "Join the centre to an outside point and to the point where the tangent from it touches the circle. The radius meets the tangent at a right angle, so the three segments make a right triangle, with the line to the centre as the longest side.",
      definition:
        "- P is outside a circle with centre O, and PT is a tangent with T on the circle. Then \\(\\angle OTP = 90^\\circ\\).\n" +
        "- In right \\(\\triangle OTP\\), OP is the hypotenuse: \\(OP^2 = OT^2 + PT^2\\).\n" +
        "- To find the distance OP, **add** the squares. To find the radius or the tangent, **subtract**.\n" +
        "- Useful triples: 5, 12, 13; 6, 8, 10; 16, 30, 34; 9, 40, 41.",
      formula: {
        label: "Distance, radius and tangent length",
        latex: "d^2 = r^2 + t^2",
        symbols: [
          { symbol: "\\(d\\)", meaning: "distance of the outside point from the centre" },
          { symbol: "\\(r\\)", meaning: "radius" },
          { symbol: "\\(t\\)", meaning: "length of the tangent from the outside point" },
        ],
      },
      authoredExample: {
        prompt: "A point P is 34 cm from the centre O of a circle of radius 16 cm. Find the length of the tangent from P.",
        steps: [
          "Let the tangent touch the circle at T. \\(\\angle OTP = 90^\\circ\\) (radius is perpendicular to the tangent at the point of contact).",
          "\\(OP^2 = OT^2 + PT^2\\), so \\(PT^2 = 34^2 - 16^2 = 1156 - 256 = 900\\).",
          "\\(PT = \\sqrt{900}\\).",
        ],
        answer: "\\(PT = 30\\) cm",
      },
      selfCheckExample: {
        prompt: "The radius of a circle is 5 cm and the tangent from a point P is 12 cm long. How far is P from the centre?",
        steps: [
          "\\(d = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169}\\).",
        ],
        answer: "13 cm",
      },
      practiceSet: [
        {
          prompt: "A point is 10 cm from the centre of a circle of radius 6 cm. Find the length of the tangent from it.",
          answer: "\\(\\sqrt{100 - 36} = \\sqrt{64} = 8\\) cm",
        },
        {
          prompt: "The tangent from a point to a circle is 40 cm long and the point is 41 cm from the centre. Find the radius.",
          answer: "\\(\\sqrt{1681 - 1600} = \\sqrt{81} = 9\\) cm",
        },
        {
          prompt: "A circle has radius 2 cm and the tangent from a point is 1.5 cm long. How far is the point from the centre?",
          answer: "\\(\\sqrt{4 + 2.25} = \\sqrt{6.25} = 2.5\\) cm",
        },
      ],
      pyqExampleId: "58b414b2-0d4d-4975-8330-29464572dcd3",
      traps: [
        {
          title: "Adding when you should subtract",
          body: "The distance from the centre is the hypotenuse. The radius and the tangent are the two shorter sides, so for either of them subtract the smaller square from the larger.",
        },
        {
          title: "Adding the lengths instead of the squares",
          body: "Radius plus tangent is not the distance. Square both, add, then take the square root.",
        },
      ],
    },
  ],
};
