import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangents, the Radius at the Point of Contact, and Angles",
  oneLineDefinition:
    "A tangent meets a circle at exactly one point, and the radius to that point is perpendicular to it; this right angle drives almost every question in the chapter.",
  whyItMatters:
    "114 questions, one hundred and seven of them from the board papers. Every year from 2022 to 2026 the board used the right angle between radius and tangent: a tangent length or the chord of two concentric circles by Pythagoras, and an angle between a tangent and a chord.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmci-tangent",
      name: "Tangents, secants and the radius theorem",
      intuition:
        "Slide a line towards a circle: first it misses, then it touches at one point (a tangent), then it cuts at two (a secant). At the touching point the line is exactly square to the radius.",
      definition:
        "- **Tangent:** meets the circle at one point, the **point of contact**. **Secant:** meets it at two points.\n" +
        "- **Theorem:** the tangent at any point is perpendicular to the radius through the point of contact.\n" +
        "- So the line perpendicular to a tangent at its point of contact passes through the centre, and the radius is the shortest distance from the centre to the tangent.\n" +
        "- A circle has infinitely many tangents, one at each point, and at most **two** parallel to a given line; tangents at the ends of a diameter are parallel, a diameter apart.\n" +
        "- From a point **inside** the circle: no tangent. **On** it: exactly one. **Outside** it: exactly two.\n" +
        "- Common tangents of two circles: 4 if apart, 3 if touching outside, 2 if they cut, 1 if touching inside.",
      formula: {
        label: "Radius and tangent",
        latex: "OP \\perp PT",
      },
      authoredExample: {
        prompt: "A circle has radius 5 cm. How many tangents can be drawn from a point 3 cm, 5 cm and 7 cm from its centre?",
        steps: [
          "3 cm is inside the circle: none.",
          "5 cm is on the circle: one. 7 cm is outside: two.",
        ],
        answer: "0, 1 and 2",
      },
      selfCheckExample: {
        prompt: "Two parallel tangents to a circle are 14 cm apart. Find the radius.",
        steps: [
          "Parallel tangents touch at the ends of a diameter.",
        ],
        answer: "7 cm",
      },
      practiceSet: [
        { prompt: "Two circles touch each other externally. How many common tangents do they have?", answer: "3" },
        { prompt: "Prove that the tangents at the ends of a diameter are parallel.", answer: "Both are perpendicular to the same diameter, so the co-interior angles add to 180°" },
        { prompt: "Is the radius the shortest distance from the centre to a tangent? Why?", answer: "Yes: it is perpendicular to the tangent, and the perpendicular is the shortest" },
      ],
      pyqExampleId: "5a532705-6375-4b68-84f4-c4503449f3b8",
      traps: [
        {
          title: "A true Reason that does not explain",
          body: "'Tangent ⊥ radius' and 'tangents from a point are equal' are both true, but the second does not explain the first: option (B) (board 2023 assertion-reason). The same held for parallel tangents at a diameter's ends (board 2024 and 2025).",
        },
        {
          title: "Miscounting common tangents",
          body: "Two circles that cut at two points have only 2 common tangents (board 2024 MCQ); 3 is for circles touching outside.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmci-right-triangle",
      name: "The radius-tangent right triangle",
      intuition:
        "Join the centre to the point of contact and to the outside point: you get a right triangle with the right angle at the point of contact. The line from the centre is always the hypotenuse.",
      definition:
        "- For a tangent PT from P: \\(OP^2 = r^2 + PT^2\\), with \\(OP\\) the hypotenuse.\n" +
        "- With an angle given, use trigonometry: \\(PT = OP\\cos\\angle OPT\\), \\(r = OP\\sin\\angle OPT\\).\n" +
        "- **Two concentric circles:** a chord of the larger touching the smaller is bisected at the point of contact, so its length is \\(2\\sqrt{R^2 - r^2}\\).\n" +
        "- A chord at distance \\(d\\) from the centre: half-chord \\(= \\sqrt{r^2 - d^2}\\).\n" +
        "- A right triangle with an inscribed circle: the radii to the two legs and the legs make a square at the right angle.",
      formula: {
        label: "Tangent length; concentric chord",
        latex: "PT = \\sqrt{OP^2 - r^2}, \\qquad AB = 2\\sqrt{R^2 - r^2}",
      },
      authoredExample: {
        prompt: "Find the length of the tangent from a point 17 cm from the centre of a circle of radius 8 cm.",
        steps: [
          "\\(PT^2 = 17^2 - 8^2 = 289 - 64 = 225\\).",
          "\\(PT = 15\\) cm.",
        ],
        answer: "15 cm",
      },
      selfCheckExample: {
        prompt: "Two concentric circles have radii 13 cm and 5 cm. Find the chord of the larger circle that touches the smaller.",
        steps: [
          "Half-chord \\(= \\sqrt{169 - 25} = 12\\).",
        ],
        answer: "24 cm",
      },
      practiceSet: [
        { prompt: "OP = 10 cm and \\(\\angle OPT = 30^\\circ\\), where PT is a tangent. Find the radius.", answer: "10 sin 30° = 5 cm" },
        { prompt: "A chord of length 16 cm is 6 cm from the centre. Find the radius.", answer: "√(64 + 36) = 10 cm" },
        { prompt: "A right triangle has legs 6 and 8 with an inscribed circle. What shape do the legs and the two radii to them make?", answer: "A square, of side equal to the radius (here 2)" },
      ],
      pyqExampleId: "d27eafca-56ca-4051-a438-b716eac7cbd0",
      traps: [
        {
          title: "Stopping at half the chord",
          body: "For radii 5 cm and 4 cm the half-chord is 3 cm, so the chord is 6 cm (board 2026); for 4 cm and 3 cm it is 2√7 cm (board 2022).",
        },
        {
          title: "Taking the tangent as the hypotenuse",
          body: "OQ = a, OP = a + 2, PQ = 2b: OP is the hypotenuse, so a² + 4b² = (a + 2)², which gives b² = a + 1 (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmci-tangent-angles",
      name: "Angles made by a tangent",
      intuition:
        "The 90° at the point of contact, the equal base angles of the isosceles triangle formed by two radii, and the angle sum of a triangle: those three facts find every angle here.",
      definition:
        "- \\(\\angle OPT = 90^\\circ\\), so if tangent PT makes \\(\\theta\\) with chord PQ, then \\(\\angle OPQ = 90^\\circ - \\theta\\).\n" +
        "- OP = OQ, so \\(\\angle OQP = 90^\\circ - \\theta\\) too, and \\(\\angle POQ = 2\\theta\\).\n" +
        "- A point on the **major** arc sees PQ at \\(\\theta\\); a point on the **minor** arc at \\(180^\\circ - \\theta\\).\n" +
        "- For a tangent PT from P with \\(\\angle TPO = a\\): \\(\\angle TOP = 90^\\circ - a\\), and the exterior angle at O on line PO is \\(90^\\circ + a\\).\n" +
        "- The angle in a semicircle is \\(90^\\circ\\); the tangent at the end of a diameter is perpendicular to it.",
      formula: {
        label: "Tangent and chord",
        latex: "\\angle POQ = 2\\theta, \\qquad \\angle OPQ = 90^\\circ - \\theta",
      },
      authoredExample: {
        prompt: "The tangent at P makes \\(40^\\circ\\) with chord PQ. Find \\(\\angle POQ\\) and the angle PQ subtends at a point R on the major arc.",
        steps: [
          "\\(\\angle OPQ = 90^\\circ - 40^\\circ = 50^\\circ = \\angle OQP\\).",
          "\\(\\angle POQ = 180^\\circ - 100^\\circ = 80^\\circ\\); \\(\\angle PRQ = \\tfrac{1}{2} \\times 80^\\circ = 40^\\circ\\).",
        ],
        answer: "80° and 40°",
      },
      selfCheckExample: {
        prompt: "PT is a tangent at T and \\(\\angle TPO = 28^\\circ\\). Find \\(\\angle TOP\\) and the exterior angle at O on line PO.",
        steps: [
          "\\(\\angle TOP = 90^\\circ - 28^\\circ\\); exterior angle \\(= 90^\\circ + 28^\\circ\\).",
        ],
        answer: "62° and 118°",
      },
      practiceSet: [
        { prompt: "A chord PQ subtends \\(100^\\circ\\) at the centre. Find the angle between PQ and the tangent at P.", answer: "50°" },
        { prompt: "\\(\\angle POQ = 120^\\circ\\). Find the angle PQ subtends at points on the major and minor arcs.", answer: "60° and 120°" },
        { prompt: "AB is a diameter and C a point on the circle with \\(\\angle CAB = 35^\\circ\\). Find \\(\\angle CBA\\).", answer: "Angle in a semicircle 90°: 55°" },
      ],
      pyqExampleId: "b17cca27-bb6f-4633-900a-09066bf10a46",
      traps: [
        {
          title: "Not checking which arc the point is on",
          body: "With the tangent at 55° to PQ, a point R on the minor arc sees PQ at 125°, not 55°; 55° is the angle from the major arc (board 2023).",
        },
        {
          title: "Subtracting where you should add",
          body: "x is the exterior angle of the right triangle at O, so x = 90° + ∠TPO: 115° for 25° (board 2023 MCQ) and 125° for 35° (board 2024 MCQ).",
        },
      ],
    },
  ],
};
