import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_INSCRIBED_NOTE: SubtopicNote = {
  subtopicName: "Inscribed Angle and Intercepted Arc",
  title: "Inscribed Angle and Intercepted Arc",
  oneLineDefinition:
    "An inscribed angle is half the arc it intercepts; angles in the same arc are congruent, an angle in a semicircle is a right angle, and two chords meeting inside or outside make half the sum or half the difference of their arcs.",
  whyItMatters:
    "24 questions on this page, eighteen of them from board papers, six in 2026 alone. The board asks for an arc from an inscribed angle or the reverse (2019, 2023 to 2026), the proof that angles inscribed in the same arc are congruent (2019, 2023), the angle between two chords that meet inside or outside the circle (2016, 2024, 2025, 2026), and short items on minor, major and semicircular arcs (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-half-the-arc",
      name: "The inscribed angle theorem",
      intuition:
        "An angle with its vertex on the circle looks at an arc from the edge, and it measures exactly half of what the centre sees on the same arc.",
      definition:
        "- \\(\\angle BAC\\) is **inscribed in arc BAC** when its vertex A is on the circle and its arms pass through B and C.\n" +
        "- The arc lying in the interior of the angle, with an end point on each arm, is the **intercepted arc** (arc BDC).\n" +
        "- **Inscribed angle theorem:** the measure of an inscribed angle is half the measure of the arc intercepted by it.\n" +
        "- The central angle on the same arc equals the arc, so the inscribed angle is half the central angle.\n" +
        "- Idea of the proof: draw ray AO to meet the circle at E. In each isosceles triangle with two radii, the exterior angle at O is twice the base angle at A.",
      formula: {
        label: "Inscribed angle theorem",
        latex: "\\angle BAC = \\tfrac{1}{2}\\, m(\\text{arc } BDC)",
      },
      authoredExample: {
        prompt:
          "\\(\\angle PQR\\) is inscribed in a circle with centre O and intercepts arc PXR, which measures \\(104^\\circ\\). Find \\(\\angle PQR\\) and \\(\\angle POR\\).",
        steps: [
          "\\(\\angle PQR = \\dfrac{1}{2} \\times 104^\\circ = 52^\\circ\\) ..... inscribed angle theorem.",
          "\\(\\angle POR = m(\\text{arc } PXR) = 104^\\circ\\) ..... definition of measure of an arc.",
        ],
        answer: "∠PQR = 52°, ∠POR = 104°",
      },
      selfCheckExample: {
        prompt:
          "\\(\\angle LMN = 47^\\circ\\) is an inscribed angle that intercepts arc LN. Find m(arc LN) and m(arc LMN).",
        steps: [
          "\\(m(\\text{arc } LN) = 2 \\times 47^\\circ = 94^\\circ\\) ..... inscribed angle theorem.",
          "\\(m(\\text{arc } LMN) = 360^\\circ - 94^\\circ = 266^\\circ\\).",
        ],
        answer: "m(arc LN) = 94°, m(arc LMN) = 266°",
      },
      practiceSet: [
        { prompt: "An inscribed angle intercepts an arc of \\(150^\\circ\\). Find the angle.", answer: "75°" },
        { prompt: "An inscribed angle \\(\\angle XYZ\\) measures \\(38^\\circ\\). Find the arc it intercepts.", answer: "76°" },
        { prompt: "A chord of a circle is equal to its radius. Find the angle it makes at the centre and at a point on the major arc.", answer: "60° at the centre (equilateral triangle), 30° on the major arc" },
      ],
      pyqExampleId: "9dcda602-17e1-4b1e-ac83-fb422ded3d67",
      traps: [
        {
          title: "Halving the central angle by mistake",
          body: "A central angle equals its arc; only the angle with its vertex on the circle is half the arc. So \\(\\angle AOB = m(\\text{arc } AB)\\) but \\(\\angle ACB = \\tfrac{1}{2} m(\\text{arc } AB)\\).",
        },
        {
          title: "Halving when you should double",
          body: "Going from the angle to the arc, multiply by 2. An inscribed angle of 35° intercepts an arc of 70°, not 17.5°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-other-arc",
      name: "The arc it is inscribed in and the arc it intercepts",
      intuition:
        "An angle inscribed in arc ACB stands on the other arc, AB. Find that arc from the angle first; the arc the angle sits in is whatever is left of 360°.",
      definition:
        "- \"\\(\\angle ACB\\) is inscribed in arc ACB\" means C lies on arc ACB. The angle **intercepts the other arc**, arc AB.\n" +
        "- So \\(m(\\text{arc } AB) = 2\\angle ACB\\) and \\(m(\\text{arc } ACB) = 360^\\circ - 2\\angle ACB\\).\n" +
        "- A minor arc and its major arc add to \\(360^\\circ\\); a semicircular arc measures \\(180^\\circ\\).\n" +
        "- X on the major arc and Y on the minor arc of chord PQ: \\(\\angle PXQ + \\angle PYQ = \\tfrac{1}{2} \\times 360^\\circ = 180^\\circ\\), and the central angle \\(\\angle POQ = 2\\angle PXQ\\).",
      formula: {
        label: "Angle ACB inscribed in arc ACB",
        latex: "m(\\text{arc } AB) = 2\\angle ACB, \\qquad m(\\text{arc } ACB) = 360^\\circ - 2\\angle ACB",
      },
      authoredExample: {
        prompt:
          "\\(\\angle PRQ\\) is inscribed in arc PRQ of a circle, and \\(\\angle PRQ = 50^\\circ\\). Find m(arc PQ) and m(arc PRQ).",
        steps: [
          "\\(\\angle PRQ\\) intercepts arc PQ, so \\(m(\\text{arc } PQ) = 2 \\times 50^\\circ = 100^\\circ\\).",
          "\\(m(\\text{arc } PRQ) = 360^\\circ - 100^\\circ = 260^\\circ\\).",
        ],
        answer: "m(arc PQ) = 100°, m(arc PRQ) = 260°",
      },
      selfCheckExample: {
        prompt:
          "AB is a chord of a circle with centre O. X is on the major arc and Y on the minor arc, and \\(\\angle AXB = 72^\\circ\\). Find \\(\\angle AYB\\) and \\(\\angle AOB\\).",
        steps: [
          "\\(\\angle AXB + \\angle AYB = 180^\\circ\\), so \\(\\angle AYB = 108^\\circ\\).",
          "\\(\\angle AOB = 2\\angle AXB = 144^\\circ\\).",
        ],
        answer: "∠AYB = 108°, ∠AOB = 144°",
      },
      practiceSet: [
        { prompt: "A minor arc measures \\(85^\\circ\\). Find its major arc.", answer: "275°" },
        { prompt: "\\(\\angle DEF = 110^\\circ\\) is inscribed in arc DEF. Find m(arc DEF).", answer: "140° (the intercepted arc DF is 220°)" },
        { prompt: "An angle is inscribed in a semicircle. What arc does it intercept, and what is the angle?", answer: "The other semicircle, 180°, so the angle is 90°" },
      ],
      pyqExampleId: "51abbf70-55f9-40e9-9971-73029c854c3e",
      traps: [
        {
          title: "Giving the intercepted arc when the other arc is asked",
          body: "With the same angle, board 2019 asked for the arc the angle is inscribed in and board 2025 for the arc it intercepts. Both answers sat among the options, so read which arc the question names.",
        },
        {
          title: "Using 180° in place of 360°",
          body: "A minor arc and its major arc add to 360°. It is the two inscribed angles on opposite arcs of one chord that add to 180°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-same-arc",
      name: "Angles in the same arc and in a semicircle",
      intuition:
        "Every angle standing on the same arc from the same side is half that arc, so all of them are equal. A diameter cuts off a 180° arc, so an angle standing on it is 90°.",
      definition:
        "- **Corollary 1:** angles inscribed in the same arc are congruent.\n" +
        "- **Proof:** Given: \\(\\angle PQR\\) and \\(\\angle PSR\\) are inscribed in the same arc and intercept arc PXR. To prove: \\(\\angle PQR \\cong \\angle PSR\\).\n" +
        "- \\(m\\angle PQR = \\tfrac{1}{2} m(\\text{arc } PXR)\\) ..... (I), inscribed angle theorem.\n" +
        "- \\(m\\angle PSR = \\tfrac{1}{2} m(\\text{arc } PXR)\\) ..... (II), inscribed angle theorem.\n" +
        "- From (I) and (II), \\(m\\angle PQR = m\\angle PSR\\), \\(\\therefore \\angle PQR \\cong \\angle PSR\\).\n" +
        "- **Corollary 2:** an angle inscribed in a semicircle is a right angle.\n" +
        "- With seg RS a diameter, the angle RTS is acute when T is outside the circle and obtuse when T is inside it (but not on RS).",
      formula: {
        label: "Two corollaries",
        latex: "\\angle PQR \\cong \\angle PSR, \\qquad \\text{angle in a semicircle} = 90^\\circ",
      },
      authoredExample: {
        prompt:
          "A, B, C, D lie on a circle, with C and D on the same side of chord AB. If \\(\\angle ACB = 42^\\circ\\), find \\(\\angle ADB\\) and the arc AB that both angles intercept.",
        steps: [
          "\\(\\angle ACB\\) and \\(\\angle ADB\\) are inscribed in the same arc, so \\(\\angle ADB = 42^\\circ\\).",
          "\\(m(\\text{arc } AB) = 2 \\times 42^\\circ = 84^\\circ\\) ..... inscribed angle theorem.",
        ],
        answer: "∠ADB = 42°, m(arc AB) = 84°",
      },
      selfCheckExample: {
        prompt:
          "Seg XZ is a diameter of a circle and Y is a point on the circle with \\(\\angle YXZ = 33^\\circ\\). Find \\(\\angle XYZ\\) and \\(\\angle YZX\\).",
        steps: [
          "\\(\\angle XYZ = 90^\\circ\\) ..... angle inscribed in a semicircle.",
          "\\(\\angle YZX = 180^\\circ - 90^\\circ - 33^\\circ = 57^\\circ\\).",
        ],
        answer: "∠XYZ = 90°, ∠YZX = 57°",
      },
      practiceSet: [
        { prompt: "AB is a diameter of a circle, P is on the circle and \\(\\angle PAB = 25^\\circ\\). Find \\(\\angle PBA\\).", answer: "65°" },
        { prompt: "Seg RS is a diameter and point T lies outside the circle. Is \\(\\angle RTS\\) acute, right or obtuse?", answer: "Acute" },
        { prompt: "\\(\\angle PQR\\) and \\(\\angle PSR\\) are inscribed in the same arc and \\(\\angle PQR = 58^\\circ\\). Find \\(\\angle PSR\\).", answer: "58°" },
      ],
      pyqExampleId: "2e205eb5-c98d-40e2-8f4a-163829b1a88b",
      traps: [
        {
          title: "Equal angles on opposite sides of a chord",
          body: "Only angles inscribed in the same arc are congruent. Two angles on opposite arcs of a chord are supplementary, not equal.",
        },
        {
          title: "A proof line without its reason",
          body: "Both lines (I) and (II) need 'inscribed angle theorem' as the reason, and the last line needs 'from (I) and (II)'. The board 2019 activity gave marks for exactly these boxes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-chords-meet",
      name: "Angle between two chords meeting inside or outside",
      intuition:
        "When two chords cross inside the circle, the angle is the average of the two arcs it and its opposite angle face. When the lines meet outside, the near arc pulls the angle down: half the difference.",
      definition:
        "- **Chords AB and CD meet inside** the circle at E: \\(\\angle AEC = \\tfrac{1}{2}[m(\\text{arc } AC) + m(\\text{arc } DB)]\\), half the **sum** of the arcs intercepted by the angle and its opposite angle.\n" +
        "- **Lines containing chords AB and CD meet outside** at E: \\(\\angle AEC = \\tfrac{1}{2}[m(\\text{arc } AC) - m(\\text{arc } BD)]\\), half the **difference** of the far arc and the near arc.\n" +
        "- **Proof, inside:** chords PQ and RS meet at T. \\(\\angle STQ\\) is an exterior angle of \\(\\triangle PTS\\), so \\(\\angle STQ = \\angle SPQ + \\angle PSR = \\tfrac{1}{2} m(\\text{arc } SQ) + \\tfrac{1}{2} m(\\text{arc } PR)\\).\n" +
        "- **Proof, outside:** draw seg AD. \\(\\angle ADC\\) is an exterior angle of \\(\\triangle AED\\), so \\(\\angle AEC = \\angle ADC - \\angle DAB = \\tfrac{1}{2} m(\\text{arc } AC) - \\tfrac{1}{2} m(\\text{arc } BD)\\).",
      formula: {
        label: "Point of meeting E",
        latex: "\\text{inside: } \\tfrac{1}{2}\\left[m(\\text{arc } AC) + m(\\text{arc } DB)\\right], \\qquad \\text{outside: } \\tfrac{1}{2}\\left[m(\\text{arc } AC) - m(\\text{arc } BD)\\right]",
      },
      authoredExample: {
        prompt:
          "Chords AB and CD meet at E inside a circle, with m(arc AC) \\(= 100^\\circ\\) and m(arc DB) \\(= 40^\\circ\\). Find \\(\\angle AEC\\). If instead lines AB and CD met at E outside the circle with the same two arcs, what would \\(\\angle AEC\\) be?",
        steps: [
          "Inside: \\(\\angle AEC = \\dfrac{1}{2}[100^\\circ + 40^\\circ] = 70^\\circ\\).",
          "Outside: \\(\\angle AEC = \\dfrac{1}{2}[100^\\circ - 40^\\circ] = 30^\\circ\\).",
        ],
        answer: "70° inside, 30° outside",
      },
      selfCheckExample: {
        prompt:
          "Chords AC and DE meet at B inside a circle. \\(\\angle ABE = 100^\\circ\\) and m(arc AE) \\(= 90^\\circ\\). Find m(arc DC).",
        steps: [
          "\\(\\angle ABE = \\dfrac{1}{2}[m(\\text{arc } AE) + m(\\text{arc } DC)]\\).",
          "\\(200^\\circ = 90^\\circ + m(\\text{arc } DC)\\), so \\(m(\\text{arc } DC) = 110^\\circ\\).",
        ],
        answer: "110°",
      },
      practiceSet: [
        { prompt: "Two chords meet inside a circle. The angle and its opposite angle intercept arcs of \\(70^\\circ\\) and \\(50^\\circ\\). Find the angle.", answer: "60°" },
        { prompt: "Two secants from a point E outside a circle cut off arcs of \\(130^\\circ\\) and \\(40^\\circ\\). Find the angle at E.", answer: "45°" },
        { prompt: "Chords PQ and RS meet at T inside a circle, with \\(\\angle PSR = 20^\\circ\\) and \\(\\angle SPQ = 30^\\circ\\). Find \\(\\angle STQ\\).", answer: "50°, the exterior angle of △PTS" },
      ],
      pyqExampleId: "c08372ba-d662-4847-84b8-81d1017de7a1",
      traps: [
        {
          title: "Sum and difference swapped",
          body: "Inside the circle use half the sum; outside use half the difference. The board has set the same two arcs with the point inside in one paper and outside in another, so look at where the point is first.",
        },
        {
          title: "Adding the wrong pair of arcs",
          body: "Inside, add the arc the angle intercepts and the arc its vertically opposite angle intercepts, not the two arcs beside the angle.",
        },
      ],
    },
  ],
};
