import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_CHORDS_NOTE: SubtopicNote = {
  subtopicName: "Theorems on Chords and Tangents",
  title: "Theorems on Chords and Tangents",
  oneLineDefinition:
    "Two chords crossing inside a circle have equal products of their parts, secants and a tangent from an outside point obey EA × EB = ET², and the angle between a tangent and a chord is half its intercepted arc.",
  whyItMatters:
    "35 questions on this page, fifteen of them from board papers, with at least one item in every board year from 2016 to 2026. The board asks for a tangent length or a secant part (2016, 2018, 2020, 2025), a part of a chord from two crossing chords (2017, 2023, 2025, 2026), the proof of the internal division theorem as an activity (2024), the longest chord (2019, 2023, 2024), the arc of a congruent chord (2022), and angles made by a tangent or crossing chords (2016, 2022).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-longest-chord",
      name: "The diameter and other chord facts",
      intuition:
        "Of all the chords of a circle, the one through the centre stretches furthest. Equal chords cut off equal arcs, and the perpendicular from the centre cuts a chord in half.",
      definition:
        "- The **diameter** is the longest chord of a circle: its length is twice the radius.\n" +
        "- Congruent chords of a circle have congruent arcs, so their arcs have equal measures; congruent arcs have congruent chords.\n" +
        "- The perpendicular drawn from the centre of a circle to a chord **bisects** the chord. With half the chord, the radius and the distance from the centre you get a right triangle.",
      formula: {
        label: "Longest chord and a chord at distance d from the centre",
        latex: "\\text{longest chord} = 2r, \\qquad \\left(\\tfrac{\\text{chord}}{2}\\right)^2 + d^2 = r^2",
      },
      authoredExample: {
        prompt:
          "The radius of a circle is 17 cm. (i) Find the length of its longest chord. (ii) Find the length of a chord that is 8 cm from the centre.",
        steps: [
          "(i) The longest chord is a diameter: \\(2 \\times 17 = 34\\) cm.",
          "(ii) The perpendicular from the centre bisects the chord. Half the chord \\(= \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\) cm.",
          "The chord \\(= 2 \\times 15 = 30\\) cm.",
        ],
        answer: "(i) 34 cm (ii) 30 cm",
      },
      selfCheckExample: {
        prompt:
          "Chord PQ and chord RS of a circle are congruent, and m(arc PQ) \\(= 95^\\circ\\). Find m(arc RS).",
        steps: [
          "Congruent chords of a circle have congruent arcs.",
          "\\(m(\\text{arc } RS) = m(\\text{arc } PQ) = 95^\\circ\\).",
        ],
        answer: "95°",
      },
      practiceSet: [
        { prompt: "A circle has radius 2.7 cm. Find the length of its longest chord.", answer: "5.4 cm" },
        { prompt: "The longest chord of a circle is 11 cm. Find the radius.", answer: "5.5 cm" },
        { prompt: "A chord 16 cm long is drawn in a circle of radius 10 cm. How far is it from the centre?", answer: "6 cm" },
      ],
      pyqExampleId: "0a0741c1-3543-489d-b5d8-96baa460f75b",
      traps: [
        {
          title: "Giving the radius as the longest chord",
          body: "The longest chord is the diameter, twice the radius. Board MCQs put the radius itself among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-tangent-chord-angle",
      name: "Angle between a tangent and a chord",
      intuition:
        "Slide an inscribed angle's vertex along the circle until it reaches an end of the chord: one arm becomes the tangent, and the angle is still half its arc.",
      definition:
        "- **Theorem of angle between tangent and secant:** if an angle has its vertex on the circle, one side touches the circle and the other cuts it in one more point, the measure of the angle is half the measure of its intercepted arc.\n" +
        "- **Alternative statement:** the angle between a tangent of a circle and a chord drawn from the point of contact is congruent to the angle inscribed in the arc opposite to the arc intercepted by that angle.\n" +
        "- **Converse:** if a line from one end point of a chord makes an angle with the chord equal to half the arc it intercepts, the line is a tangent.\n" +
        "- The same half-the-arc idea gives the angle between crossing chords: half the sum of the arcs inside, half the difference outside. In a 'verify' activity, find the arcs from the given angles, work out half their sum, and compare it with the given angle.",
      formula: {
        label: "Tangent BC at B, chord BA, T on the opposite arc",
        latex: "\\angle ABC = \\tfrac{1}{2}\\, m(\\text{arc } ADB) = \\angle ATB",
      },
      authoredExample: {
        prompt:
          "Line BC touches a circle at B, and chord BA makes \\(\\angle ABC = 58^\\circ\\). Find the measure of arc ADB intercepted by \\(\\angle ABC\\), and \\(\\angle ATB\\) for a point T on the opposite arc.",
        steps: [
          "\\(\\angle ABC = \\dfrac{1}{2} m(\\text{arc } ADB)\\) ..... theorem of angle between tangent and secant.",
          "\\(m(\\text{arc } ADB) = 2 \\times 58^\\circ = 116^\\circ\\).",
          "\\(\\angle ATB = \\dfrac{1}{2} m(\\text{arc } ADB) = 58^\\circ\\) ..... inscribed angle theorem.",
        ],
        answer: "m(arc ADB) = 116°, ∠ATB = 58°",
      },
      selfCheckExample: {
        prompt:
          "Chords PQ and RS meet at T inside a circle, with \\(\\angle PSR = 30^\\circ\\) and \\(\\angle SPQ = 40^\\circ\\). Find \\(\\angle STQ\\), m(arc SQ) and m(arc PR), and verify that \\(\\angle STQ = \\tfrac{1}{2}[m(\\text{arc } PR) + m(\\text{arc } SQ)]\\).",
        steps: [
          "\\(\\angle STQ = \\angle SPQ + \\angle PSR = 70^\\circ\\) ..... exterior angle of \\(\\triangle PTS\\).",
          "\\(m(\\text{arc } SQ) = 2 \\times 40^\\circ = 80^\\circ\\) and \\(m(\\text{arc } PR) = 2 \\times 30^\\circ = 60^\\circ\\).",
          "\\(\\tfrac{1}{2}[60^\\circ + 80^\\circ] = 70^\\circ = \\angle STQ\\).",
        ],
        answer: "∠STQ = 70°, arc SQ = 80°, arc PR = 60°; the relation holds",
      },
      practiceSet: [
        { prompt: "A tangent at B and a chord BA intercept an arc of \\(96^\\circ\\). Find the angle between them.", answer: "48°" },
        { prompt: "The angle between a tangent and a chord through the point of contact is \\(35^\\circ\\). Find the angle inscribed in the opposite arc.", answer: "35°" },
        { prompt: "Two lines containing chords meet outside a circle and cut off arcs of \\(54^\\circ\\) and \\(24^\\circ\\). Find the angle between them.", answer: "15°" },
      ],
      pyqExampleId: "ee2ec15e-7efd-467b-8ba1-4530ba3df5d3",
      traps: [
        {
          title: "Taking the arc on the wrong side of the chord",
          body: "The tangent and chord angle intercepts the arc lying inside that angle. The angle on the other side of the chord intercepts the other arc, and the two angles at the point of contact add to 180°.",
        },
        {
          title: "A 'verify' item answered by assuming the result",
          body: "Work out both sides separately: the given angle on one side, half the sum of the arcs found from the inscribed angles on the other, then state that they are equal (board 2022).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-internal-division",
      name: "Theorem of internal division of chords",
      intuition:
        "Two chords crossing inside a circle cut each other into parts, and the two parts of one chord multiply to the same number as the two parts of the other.",
      definition:
        "- **Theorem:** if two chords of a circle intersect in the interior of the circle, the product of the lengths of the two segments of one chord equals the product of the lengths of the two segments of the other chord.\n" +
        "- **Proof:** chords AB and CD of a circle with centre P intersect at E. Draw seg AC and seg DB.\n" +
        "- In \\(\\triangle CAE\\) and \\(\\triangle BDE\\): \\(\\angle AEC \\cong \\angle DEB\\) (opposite angles), \\(\\angle CAE \\cong \\angle BDE\\) (angles inscribed in the same arc).\n" +
        "- \\(\\therefore \\triangle CAE \\sim \\triangle BDE\\) (AA test), \\(\\therefore \\dfrac{AE}{DE} = \\dfrac{CE}{BE}\\) (corresponding sides of similar triangles), \\(\\therefore AE \\times EB = CE \\times ED\\).\n" +
        "- If only a whole chord is given, call one part \\(x\\) and the other (whole \\(- x\\)). The quadratic often has two answers, and both are possible.\n" +
        "- If chord RT is perpendicular to diameter PQ at S, then RS \\(=\\) ST, so \\(SR^2 = PS \\times SQ\\): SR is the geometric mean of PS and SQ.",
      formula: {
        label: "Chords AB and CD meeting at E inside",
        latex: "AE \\times EB = CE \\times ED",
      },
      authoredExample: {
        prompt:
          "Chords AB and CD of a circle meet at E inside the circle. If \\(AE = 9\\), \\(EB = 2\\) and \\(CE = 3\\), find ED.",
        steps: [
          "\\(AE \\times EB = CE \\times ED\\) ..... theorem of internal division of chords.",
          "\\(9 \\times 2 = 3 \\times ED\\), so \\(18 = 3 \\times ED\\).",
          "\\(ED = 6\\).",
        ],
        answer: "ED = 6",
      },
      selfCheckExample: {
        prompt:
          "Chords MN and RS meet at D inside a circle. If \\(RS = 15\\), \\(MD = 7\\) and \\(DN = 2\\), find RD and DS.",
        steps: [
          "Let \\(DS = x\\); then \\(RD = 15 - x\\).",
          "\\((15 - x)x = 7 \\times 2 = 14\\), so \\(x^2 - 15x + 14 = 0\\).",
          "\\((x - 1)(x - 14) = 0\\), so \\(x = 1\\) or \\(x = 14\\).",
        ],
        answer: "DS = 1 and RD = 14, or DS = 14 and RD = 1",
      },
      practiceSet: [
        { prompt: "Chords AB and CD meet at P inside a circle. If PA = 12, PB = 3 and PC = 9, find PD.", answer: "4" },
        { prompt: "Seg PQ is a diameter of a circle, R is on the circle and seg RS \\(\\perp\\) seg PQ at S. If PS = 2 and SQ = 8, find SR.", answer: "4" },
        { prompt: "A chord MN = 14 passes through a point L with ML = 8, and L is 1 unit from the centre. Find the radius.", answer: "7, since 8 × 6 = (r − 1)(r + 1)" },
      ],
      pyqExampleId: "3a4f8b0f-0b8e-4bd2-9677-c16a0696b41d",
      traps: [
        {
          title: "Multiplying a part by a whole chord",
          body: "Internal division multiplies the two parts of each chord, both measured from the point where the chords cross, never a part by the whole chord.",
        },
        {
          title: "Dropping one of two answers",
          body: "When a whole chord is given, the quadratic usually has two roots, and both fit the figure according to which part you call x. The textbook gives such answers as '12 or 6'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-tangent-secant-segments",
      name: "External division and the tangent secant segments theorem",
      intuition:
        "From a point outside, every secant gives the same product of its near and far distances, and a tangent is the case where the two points have merged, so its length is squared.",
      definition:
        "- **Theorem of external division of chords:** if secants containing chords AB and CD meet at E outside the circle, \\(AE \\times EB = CE \\times ED\\), each length measured from E.\n" +
        "- **Tangent secant segments theorem:** E is outside the circle, a secant through E cuts it at A and B, and a tangent from E touches it at T. Then \\(EA \\times EB = ET^2\\).\n" +
        "- **Proof:** draw seg TA and seg TB. In \\(\\triangle EAT\\) and \\(\\triangle ETB\\): \\(\\angle AET \\cong \\angle TEB\\) (common angle), \\(\\angle ETA \\cong \\angle EBT\\) (tangent secant theorem). \\(\\therefore \\triangle EAT \\sim \\triangle ETB\\) (AA), \\(\\therefore \\dfrac{ET}{EB} = \\dfrac{EA}{ET}\\), \\(\\therefore EA \\times EB = ET^2\\).\n" +
        "- Find the whole secant first, EB \\(=\\) EA \\(+\\) AB; if a chord part is asked, subtract at the end.",
      formula: {
        label: "From an outside point E",
        latex: "EA \\times EB = EC \\times ED, \\qquad EA \\times EB = ET^2",
      },
      authoredExample: {
        prompt:
          "Ray PA touches a circle at A, and PBC is a secant with P-B-C. If \\(PA = 14\\) and \\(PB = 7\\), find PC and BC.",
        steps: [
          "\\(PB \\times PC = PA^2\\) ..... tangent secant segments theorem.",
          "\\(7 \\times PC = 196\\), so \\(PC = 28\\).",
          "P-B-C, so \\(BC = PC - PB = 28 - 7 = 21\\).",
        ],
        answer: "PC = 28, BC = 21",
      },
      selfCheckExample: {
        prompt:
          "Two secants from P cut a circle at Q, R and at S, T, with P-Q-R and P-S-T. If \\(PQ = 5\\), \\(QR = 7\\) and \\(PS = 4\\), find PT and ST.",
        steps: [
          "\\(PR = 5 + 7 = 12\\).",
          "\\(PQ \\times PR = PS \\times PT\\) ..... theorem of external division of chords, so \\(60 = 4 \\times PT\\) and \\(PT = 15\\).",
          "\\(ST = PT - PS = 15 - 4 = 11\\).",
        ],
        answer: "PT = 15, ST = 11",
      },
      practiceSet: [
        { prompt: "Seg PS is a tangent segment and line PR is a secant through Q (P-Q-R). If PQ = 4 and QR = 5, find PS.", answer: "6" },
        { prompt: "A tangent segment from P is 6 long, and a secant from P meets the circle at A and B with P-A-B and PB = 9. Find PA.", answer: "4" },
        { prompt: "Seg EF is a diameter of a circle of radius r and seg DF touches the circle at F. Seg DE meets the circle again at G. What does \\(DE \\times GE\\) equal?", answer: "4r², the square of the diameter" },
      ],
      pyqExampleId: "52246194-6a9f-4ab6-b279-4ac90d9b0432",
      traps: [
        {
          title: "Using the chord in the product",
          body: "Both lengths are measured from the outside point: PB × PC, not PB × BC. The chord BC is found last, as PC − PB.",
        },
        {
          title: "Stopping at the whole secant",
          body: "Board 2016 and 2018 asked for BC, not PC. Read which length the question names before writing the answer.",
        },
      ],
    },
  ],
};
