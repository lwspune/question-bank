import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangent to a Circle: the Right Angle at the Point of Contact",
  oneLineDefinition:
    "A tangent touches a circle at exactly one point, and the radius drawn to that point is perpendicular to it, so tangent, radius and the line to the centre form a right triangle.",
  whyItMatters:
    "17 questions. Most are one-mark MCQs that give two of tangent length, radius and distance from the centre and ask for the third. The written ones prove the radius is perpendicular to the tangent, find a chord of the larger of two concentric circles, find where the tangents at the ends of a chord meet, and prove AB + CD = AD + BC for a quadrilateral drawn round a circle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmci-tangent-length",
      name: "Tangent length by Pythagoras",
      intuition:
        "The radius to the point of contact meets the tangent at a right angle. So the radius, the tangent and the line from the outside point to the centre make a right triangle, with the line to the centre as the hypotenuse.",
      definition:
        "- **Theorem:** the tangent at any point of a circle is **perpendicular** to the radius through the point of contact.\n" +
        "- Proof idea: every other point Q of the tangent lies outside the circle, so OQ > OP. The shortest segment from O to the line is the perpendicular, so OP ⊥ the tangent.\n" +
        "- For an external point at distance d from the centre, radius r, tangent length t: \\(d^2 = r^2 + t^2\\).\n" +
        "- Common triples: 3, 4, 5; 5, 12, 13; 7, 24, 25; 8, 15, 17.",
      formula: {
        label: "Tangent length",
        latex: "t = \\sqrt{d^2 - r^2}",
      },
      authoredExample: {
        prompt: "A point is 10 cm from the centre of a circle of radius 6 cm. Find the length of the tangent from it.",
        steps: [
          "The radius meets the tangent at \\(90^\\circ\\), so \\(10^2 = 6^2 + t^2\\).",
          "\\(t^2 = 100 - 36 = 64\\).",
        ],
        answer: "\\(t = 8\\) cm",
      },
      selfCheckExample: {
        prompt: "The tangent from a point is 20 cm long and the point is 29 cm from the centre. Find the radius.",
        steps: [
          "\\(r^2 = 29^2 - 20^2 = 841 - 400 = 441\\).",
        ],
        answer: "\\(r = 21\\) cm",
      },
      practiceSet: [
        { prompt: "Radius 9 cm, point 15 cm from the centre. Length of the tangent?", answer: "12 cm" },
        { prompt: "Radius 9 cm, tangent 40 cm. Distance of the point from the centre?", answer: "41 cm" },
        { prompt: "What angle does a tangent make with the radius at the point of contact?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "a7f4136c-4ad2-4bba-9ab3-f4e0003cb5c4",
      traps: [
        {
          title: "Adding instead of subtracting",
          body: "The line to the centre is the hypotenuse, the longest side. For the tangent or the radius, subtract squares; add them only when the distance to the centre is asked.",
        },
        {
          title: "The given length is not always the tangent",
          body: "Read which length is the tangent and which is the distance to the centre. A question giving OQ = 12 and radius 5 wants √119, not 13.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmci-concentric-chord",
      name: "Chord of the larger of two concentric circles",
      intuition:
        "A chord of the big circle that touches the small one is a tangent to the small circle. The radius of the small circle meets it at a right angle at its midpoint, so each half of the chord is a tangent length.",
      definition:
        "- The chord touches the inner circle at M, so OM ⊥ chord and OM = r (inner radius).\n" +
        "- The perpendicular from the centre bisects a chord, so M is the midpoint.\n" +
        "- Half chord \\(= \\sqrt{R^2 - r^2}\\), where R is the outer radius.",
      formula: {
        label: "Chord touching the inner circle",
        latex: "\\text{chord} = 2\\sqrt{R^2 - r^2}",
      },
      authoredExample: {
        prompt: "Concentric circles have radii 13 cm and 5 cm. Find the chord of the larger circle that touches the smaller.",
        steps: [
          "Half chord \\(= \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\).",
          "Chord \\(= 2 \\times 12\\).",
        ],
        answer: "24 cm",
      },
      practiceSet: [
        { prompt: "Radii 10 cm and 6 cm. The chord of the larger circle touching the smaller?", answer: "16 cm" },
        { prompt: "Radii 17 cm and 8 cm. The same chord?", answer: "30 cm" },
      ],
      pyqExampleId: "a0bf2cad-ff12-4631-8321-0e786560a2f3",
      traps: [
        {
          title: "Stopping at half the chord",
          body: "√(R² − r²) is only half the chord. Double it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmci-chord-tangents",
      name: "Tangents at the two ends of a chord",
      intuition:
        "The tangents at P and Q meet at T. The figure O, P, T, Q is symmetric about OT, which cuts the chord PQ at right angles at its midpoint M. Two similar right triangles then give TP straight away.",
      definition:
        "- OT is the perpendicular bisector of the chord PQ; call the midpoint M.\n" +
        "- \\(OM = \\sqrt{r^2 - PM^2}\\).\n" +
        "- Triangles OMP and OPT are similar (right angles at M and P, common angle at O), so \\(\\dfrac{TP}{OP} = \\dfrac{PM}{OM}\\).\n" +
        "- The angles at P and Q are \\(90^\\circ\\), so \\(\\angle PTQ + \\angle POQ = 180^\\circ\\).",
      formula: {
        label: "Tangent from the chord",
        latex: "TP = \\frac{r \\cdot PM}{OM}",
      },
      authoredExample: {
        prompt: "A chord PQ of a circle of radius 10 cm is 16 cm long. The tangents at P and Q meet at T. Find TP.",
        steps: [
          "PM = 8, so \\(OM = \\sqrt{100 - 64} = 6\\).",
          "\\(TP = \\dfrac{10 \\times 8}{6} = \\dfrac{40}{3}\\).",
          "Check: \\(OT = \\dfrac{r^2}{OM} = \\dfrac{100}{6}\\) and \\(OT^2 - r^2 = \\dfrac{6400}{36}\\), so \\(TP = \\dfrac{80}{6}\\). ✓",
        ],
        answer: "\\(\\dfrac{40}{3}\\) cm, about 13.33 cm",
      },
      practiceSet: [
        { prompt: "Radius 13 cm, chord 24 cm. Find TP.", answer: "\\(\\dfrac{156}{5} = 31.2\\) cm" },
        { prompt: "Tangents AB and AC touch a circle with centre O at B and C, and \\(\\angle BOC = 130^\\circ\\). Find \\(\\angle OAB\\).", answer: "\\(\\angle BAC = 50^\\circ\\), so \\(\\angle OAB = 25^\\circ\\)" },
      ],
      pyqExampleId: "d1bf1645-333a-450c-975e-9e074453febe",
      traps: [
        {
          title: "Taking OM as the radius",
          body: "OM is the distance from the centre to the chord, found from the radius and half the chord. Only OP and OQ are radii.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmci-circumscribed",
      name: "Quadrilateral drawn round a circle",
      intuition:
        "Each corner of the quadrilateral sends two tangents to the circle, and those two are equal. Each side is made of two tangent pieces from its two corners, so opposite sides use the same four pieces between them.",
      definition:
        "- Let the circle touch AB, BC, CD, DA at P, Q, R, S.\n" +
        "- Equal tangents: AP = AS, BP = BQ, CR = CQ, DR = DS.\n" +
        "- Add: AB + CD = (AP + BP) + (CR + DR) = AS + BQ + CQ + DS = AD + BC.",
      formula: {
        label: "Opposite sides",
        latex: "AB + CD = AD + BC",
      },
      authoredExample: {
        prompt: "A quadrilateral ABCD is drawn round a circle with AB = 6 cm, BC = 7 cm, CD = 4 cm. Find AD.",
        steps: [
          "AB + CD = AD + BC, so 6 + 4 = AD + 7.",
        ],
        answer: "AD = 3 cm",
      },
      practiceSet: [
        { prompt: "ABCD circumscribes a circle, AB = 5 cm, BC = 6 cm, CD = 8 cm. Find AD.", answer: "7 cm" },
      ],
      pyqExampleId: "e1d67227-3b0e-4624-9232-01c6fb7f1964",
      traps: [
        {
          title: "Pairing adjacent sides",
          body: "The equal sums are of OPPOSITE sides, AB with CD and AD with BC. Adjacent sides need not add to anything special.",
        },
      ],
    },
  ],
};
