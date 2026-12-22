import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangent to a Circle: Secant, Tangent and the Right Angle at the Point of Contact",
  oneLineDefinition:
    "A secant cuts a circle at two points and a tangent touches it at just one, the point of contact, where the tangent is perpendicular to the radius.",
  whyItMatters:
    "4 questions, one a year from 2023 to 2026. Two were MCQs with a figure: an angle in the triangle made by the centre, the point of contact and a point on the tangent (2023), and which line in a figure is the secant (2024). 2025 asked the proof that the tangent is perpendicular to the radius through the point of contact. 2026 asked to prove that such a triangle is isosceles and to find the radius.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktmci-lines",
      name: "A line and a circle: non-intersecting line, secant and tangent",
      intuition:
        "Hold a ruler near a coin and slide it towards the coin. First it misses the coin, then it just touches the edge, then it cuts across it. Those three positions are the three words the book uses for a line and a circle.",
      definition:
        "- If the line and the circle share **no point**, the line is a **non-intersecting line**.\n" +
        "- If they share **two points**, the line is a **secant** of the circle.\n" +
        "- If they share **exactly one point**, the line is a **tangent**. That single shared point is called the **point of contact**; we say the tangent touches the circle at it.\n" +
        "- A **chord** is the line SEGMENT joining two points of the circle. The secant is the whole line through those two points, so a chord is a part of a secant.\n" +
        "- At each point of a circle there is exactly one tangent. A circle therefore has infinitely many tangents, and at most two of them are parallel to a given secant.",
      table: {
        columns: ["Name", "What it is", "Points shared with the circle"],
        rows: [
          { cells: ["Non-intersecting line", "A line that misses the circle", "None"] },
          {
            cells: ["Secant", "A line that cuts the circle", "Two"],
            noteAmber: "Board 2024 asked which line in a figure is the secant. Pick the full line through two points of the circle, not the chord, the radius or the tangent.",
            pyqExampleId: "68f75f5b-d251-4afb-9b5c-f1d45b9d23d4",
          },
          { cells: ["Tangent", "A line that touches the circle", "One, the point of contact"] },
          { cells: ["Chord", "A line segment with both ends on the circle", "Its two end points"] },
          { cells: ["Radius", "A segment from the centre to a point of the circle", "One, its outer end"] },
        ],
      },
      selfCheckExample: {
        prompt: "A line meets a circle at exactly one point. Name the line and the point.",
        steps: [
          "One common point means the line only touches the circle.",
        ],
        answer: "The line is a tangent and the point is the point of contact.",
      },
      practiceSet: [
        { prompt: "How many tangents can a circle have?", answer: "Infinitely many: one at each point of the circle." },
        { prompt: "How many tangents of a circle can be parallel to a given secant?", answer: "Two, one on each side of the secant." },
        { prompt: "True or false: a chord is the same as a secant.", answer: "False. A chord is a segment ending on the circle; the secant is the whole line through its two ends." },
      ],
      pyqExampleId: "68f75f5b-d251-4afb-9b5c-f1d45b9d23d4",
      traps: [
        {
          title: "Picking the chord as the secant",
          body: "In a figure the chord stops at the circle, while the secant runs on past both points. When asked for the secant, choose the line that goes through and beyond the circle.",
        },
        {
          title: "One tangent for the whole circle",
          body: "Only one tangent can be drawn at a given point ON the circle, but the circle has a tangent at every one of its points. So a circle has infinitely many tangents.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmci-perpendicular",
      name: "Theorem: the tangent is perpendicular to the radius at the point of contact",
      intuition:
        "Every point of a tangent except the point of contact lies outside the circle, so it is farther from the centre than the radius. The point of contact is therefore the point of the tangent nearest the centre, and the shortest way from a point to a line is straight across at a right angle.",
      definition:
        "- **Given:** a circle with centre O and a tangent XY to it at the point P.\n" +
        "- **To prove:** \\(OP \\perp XY\\).\n" +
        "- **Proof:** take a point Q on XY other than P and join OQ.\n" +
        "- Q lies outside the circle (if Q were inside, XY would cut the circle twice and be a secant, not a tangent). So OQ is longer than the radius OP: \\(OQ > OP\\).\n" +
        "- This is true for every point Q of XY other than P, so OP is the shortest of all the distances from O to the points of XY.\n" +
        "- The shortest of all the segments from a point to a line is the perpendicular one. So \\(OP \\perp XY\\).\n" +
        "- The line containing the radius through the point of contact is called the **normal** to the circle at that point.",
      formula: {
        label: "Radius and tangent at the point of contact P",
        latex: "OP \\perp XY",
      },
      authoredExample: {
        prompt: "Prove that the line drawn at the point of contact perpendicular to the tangent passes through the centre of the circle.",
        steps: [
          "Let XY touch the circle with centre O at P.",
          "By the theorem, \\(OP \\perp XY\\) (tangent is perpendicular to the radius through the point of contact).",
          "Through a point P of a line, only one line can be drawn perpendicular to that line.",
          "So the perpendicular to XY at P is the line OP itself, and it passes through the centre O.",
        ],
        answer: "The perpendicular at P is the line OP, which contains the centre.",
      },
      selfCheckExample: {
        prompt: "AB is a diameter of a circle. Tangents are drawn at A and at B. Prove that the two tangents are parallel.",
        steps: [
          "The radius OA lies along AB, so the tangent at A is perpendicular to AB: the angle there is \\(90^\\circ\\).",
          "In the same way the tangent at B makes \\(90^\\circ\\) with AB.",
          "AB cuts both tangents and the alternate angles are equal (each \\(90^\\circ\\)), so the tangents are parallel.",
        ],
        answer: "Both are perpendicular to AB, so they are parallel.",
      },
      practiceSet: [
        { prompt: "What angle does a tangent make with the radius through its point of contact?", answer: "\\(90^\\circ\\)" },
        { prompt: "Fill in the blank: the line containing the radius through the point of contact is called the ________ at that point.", answer: "normal" },
        { prompt: "In the proof of the theorem, why must every point of the tangent other than the point of contact lie outside the circle?", answer: "If one lay inside, the line would cut the circle at two points and would be a secant, not a tangent." },
      ],
      pyqExampleId: "16ff650c-159f-416a-9ad9-2b70bb3b4916",
      traps: [
        {
          title: "No reason for Q being outside",
          body: "The whole proof rests on the line \"Q lies outside the circle, so OQ > OP\". Write why Q is outside (a tangent meets the circle at one point only) or the step loses its mark.",
        },
        {
          title: "Proving it for one point only",
          body: "Say that OQ > OP holds for EVERY point Q of XY other than P. Only then is OP the shortest distance, and only the shortest distance is the perpendicular.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmci-angles",
      name: "Angles in the triangle at the point of contact",
      intuition:
        "Join the centre O to the point of contact A and to any point P on the tangent. Triangle OAP has a right angle at A, so its other two angles always add to 90°. Know one, and the other follows.",
      definition:
        "- \\(\\angle OAP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).\n" +
        "- So \\(\\angle AOP + \\angle APO = 90^\\circ\\).\n" +
        "- The right angle is at the point of contact A, never at the centre.\n" +
        "- OP is opposite the right angle, so it is the longest side of the triangle.",
      formula: {
        label: "Angles of triangle OAP",
        latex: "\\angle AOP + \\angle APO = 90^\\circ",
      },
      authoredExample: {
        prompt: "PT is a tangent at T to a circle with centre O. If \\(\\angle TOP = 58^\\circ\\), find \\(\\angle OPT\\).",
        steps: [
          "\\(\\angle OTP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "In \\(\\triangle OTP\\): \\(\\angle OPT = 180^\\circ - 90^\\circ - 58^\\circ\\).",
        ],
        answer: "\\(\\angle OPT = 32^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "PA is a tangent at A to a circle with centre O. The radius AO is extended through O to a point B on the circle. If \\(\\angle APO = 30^\\circ\\), find \\(\\angle AOP\\) and \\(\\angle POB\\).",
        steps: [
          "\\(\\angle OAP = 90^\\circ\\), so \\(\\angle AOP = 90^\\circ - 30^\\circ = 60^\\circ\\).",
          "A, O and B lie on one straight line, so \\(\\angle POB = 180^\\circ - 60^\\circ\\).",
        ],
        answer: "\\(\\angle AOP = 60^\\circ\\) and \\(\\angle POB = 120^\\circ\\)",
      },
      practiceSet: [
        { prompt: "PQ is a tangent at Q to a circle with centre O, and \\(\\angle OPQ\\) is twice \\(\\angle POQ\\). Find both angles.", answer: "\\(\\angle POQ + 2\\angle POQ = 90^\\circ\\), so \\(\\angle POQ = 30^\\circ\\) and \\(\\angle OPQ = 60^\\circ\\)" },
        { prompt: "PA is a tangent at A to a circle with centre O. Which two angles of triangle OAP always add up to \\(90^\\circ\\)?", answer: "\\(\\angle AOP\\) and \\(\\angle APO\\), because \\(\\angle OAP\\) is the right angle." },
        { prompt: "In triangle OAP, with OA a radius and AP the tangent at A, which side is the longest?", answer: "OP, because it is opposite the right angle at A." },
      ],
      pyqExampleId: "6c58e7ab-a034-4cdb-9d0d-ba7e0cc3125d",
      traps: [
        {
          title: "The right angle at the centre",
          body: "The \\(90^\\circ\\) angle is between the radius and the tangent, at the point of contact. Putting it at the centre O gives a wrong third angle.",
        },
        {
          title: "Subtracting from 180° and forgetting the 90°",
          body: "The three angles add to \\(180^\\circ\\), and one of them is already \\(90^\\circ\\). Take both the right angle and the given angle away.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmci-lengths",
      name: "Lengths from the right triangle: Pythagoras and the isosceles case",
      intuition:
        "The radius, the tangent and the line from the centre to the outside point make a right triangle. Pythagoras links the three lengths. When the angle at the outside point is 45°, the triangle is also isosceles, so the radius equals the tangent length.",
      definition:
        "- Let the tangent from B touch the circle with centre O at A. Then \\(\\angle OAB = 90^\\circ\\).\n" +
        "- Pythagoras: \\(OB^2 = OA^2 + AB^2\\). OB, from the centre to the outside point, is the hypotenuse.\n" +
        "- To find the radius or the tangent length, subtract squares; to find OB, add them.\n" +
        "- **The 45° case:** if \\(\\angle OBA = 45^\\circ\\), then \\(\\angle AOB = 45^\\circ\\) too. Sides opposite equal angles are equal, so OA = AB and the triangle is isosceles. Then \\(OB^2 = 2\\,OA^2\\).\n" +
        "- A surd squared: \\((k\\sqrt{2})^2 = 2k^2\\).",
      formula: {
        label: "Radius, tangent and distance from the centre",
        latex: "OB^2 = OA^2 + AB^2",
        symbols: [
          { symbol: "\\(OA\\)", meaning: "radius" },
          { symbol: "\\(AB\\)", meaning: "length of the tangent from B" },
          { symbol: "\\(OB\\)", meaning: "distance of B from the centre" },
        ],
      },
      authoredExample: {
        prompt: "A point B is 25 cm from the centre O of a circle of radius 7 cm. Find the length of the tangent from B to the circle.",
        steps: [
          "Let the tangent touch the circle at A. \\(\\angle OAB = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "In right \\(\\triangle OAB\\): \\(AB^2 = OB^2 - OA^2 = 625 - 49 = 576\\).",
          "\\(AB = \\sqrt{576}\\).",
        ],
        answer: "AB = 24 cm",
      },
      selfCheckExample: {
        prompt: "The tangent from a point 10 cm from the centre of a circle is 8 cm long. Find the radius.",
        steps: [
          "\\(r^2 = 10^2 - 8^2 = 100 - 64 = 36\\).",
        ],
        answer: "r = 6 cm",
      },
      practiceSet: [
        { prompt: "A circle has radius 9 cm and the tangent from a point P is 12 cm long. How far is P from the centre?", answer: "\\(\\sqrt{81 + 144} = 15\\) cm" },
        { prompt: "A point is 41 cm from the centre of a circle of radius 9 cm. Find the length of the tangent from it.", answer: "\\(\\sqrt{1681 - 81} = \\sqrt{1600} = 40\\) cm" },
        { prompt: "A point is 5 cm from the centre of a circle and its tangent is 4 cm long. Find the diameter of the circle.", answer: "Radius \\(= \\sqrt{25 - 16} = 3\\) cm, so the diameter is 6 cm" },
      ],
      pyqExampleId: "6dae569d-3443-4c04-9fb3-2a8d49bb20d9",
      traps: [
        {
          title: "Adding squares to find the radius",
          body: "The line from the centre to the outside point is the hypotenuse, the longest side. For the radius or the tangent, take the smaller square from the larger one.",
        },
        {
          title: "Squaring a surd wrongly",
          body: "\\((3\\sqrt{2})^2 = 9 \\times 2 = 18\\), not \\(3 \\times 2 = 6\\) and not 36. Square the number and the root separately.",
        },
        {
          title: "Isosceles with no reason",
          body: "To prove the triangle isosceles, first find the third angle, then write: sides opposite equal angles are equal. Saying it looks isosceles in the figure earns nothing.",
        },
      ],
    },
  ],
};
