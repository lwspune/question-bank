import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_GC_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Construction of a Tangent to a Circle",
  title: "Constructing Tangents to a Circle",
  oneLineDefinition:
    "A tangent at a point is drawn perpendicular to the radius there, or without the centre by copying an inscribed angle; tangents from an outside point touch the circle where the circle on the joining segment as diameter cuts it.",
  whyItMatters:
    "34 questions, seventeen of them from board papers, and every board year in the bank from 2016 to 2026 asked at least one. Tangents from an outside point came eight times (2017 to 2026), tangents at the two ends of a chord in 2023, 2025 and 2026, and the tangent drawn without the centre in 2016, 2020 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssggc-tangent-centre",
      name: "Tangent at a point, using the centre",
      intuition:
        "A tangent meets the radius at its outer end at a right angle. So the tangent at P is just the line through P perpendicular to the radius CP.",
      definition:
        "- **Property used:** a line perpendicular to the radius at its outer end is a tangent to the circle.\n" +
        "- If CP is a radius with P on the circle, line \\(l\\) through P perpendicular to CP is the tangent at P.\n" +
        "- **Steps of construction:** (1) Draw a circle with centre C. Take any point P on the circle. (2) Draw ray CP. (3) Draw line \\(l\\) perpendicular to ray CP through point P. Line \\(l\\) is the required tangent at P.\n" +
        "- Ray CP is drawn, not just seg CP, so that the perpendicular can be constructed at P with arcs on both sides of P.\n" +
        "- At a point on a circle exactly **one** tangent can be drawn.",
      formula: {
        label: "Tangent at a point",
        latex: "l \\perp \\text{radius } CP \\text{ at } P",
      },
      authoredExample: {
        prompt: "Draw a circle with centre O and radius 2.8 cm. Take a point T on it and construct the tangent at T.",
        steps: [
          "Draw a circle with centre O and radius 2.8 cm. Take any point T on the circle.",
          "Draw ray OT and extend it beyond T.",
          "With centre T and a small radius, draw arcs cutting ray OT on both sides of T.",
          "From these two points, with a larger equal radius, draw arcs crossing each other on one side. Name the crossing point S.",
          "Draw line TS. Line TS is perpendicular to ray OT at T, so it is the required tangent.",
        ],
        answer: "Line TS, perpendicular to radius OT at T",
      },
      selfCheckExample: {
        prompt: "Line \\(m\\) touches the circle with centre O at point T. What is the angle between seg OT and line \\(m\\)?",
        steps: [
          "A tangent is perpendicular to the radius at the point of contact.",
          "Seg OT is that radius.",
        ],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "A line through point T of a circle with centre O makes an angle of \\(80^\\circ\\) with radius OT. Is it the tangent at T?", answer: "No: the tangent at T makes \\(90^\\circ\\) with OT" },
        { prompt: "A circle has centre O and radius 3 cm, and line \\(l\\) is the tangent at P. Find the distance of O from line \\(l\\).", answer: "3 cm, because \\(OP \\perp l\\) and OP is a radius" },
        { prompt: "Why is ray OP drawn, and not only seg OP, before constructing the tangent at P?", answer: "The perpendicular at P needs arcs on both sides of P along the line" },
      ],
      pyqExampleId: "adde7433-32bb-4765-8afc-06a600f33505",
      traps: [
        {
          title: "Drawing the perpendicular by eye",
          body: "The perpendicular at P is constructed with compass arcs, and those arcs stay on the paper. A line drawn with a set square only, or by eye, does not show the construction.",
        },
        {
          title: "Seg instead of ray",
          body: "With only seg CP there is no line beyond P to cut an arc on. Draw ray CP first, as the book does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-tangent-two-points",
      name: "Tangents at both ends of a chord or arc",
      intuition:
        "Draw the two radii to the two ends and a perpendicular at each end. Whether the tangents meet or run parallel depends on whether the two radii lie along one line.",
      definition:
        "- Draw the chord (or the angle at the centre for an arc), join the centre to both ends, and draw the perpendicular to each radius at its end.\n" +
        "- A chord equal to the **diameter** passes through the centre: the radii at its ends lie along one line, so the two tangents are **parallel**.\n" +
        "- A chord shorter than the diameter: the tangents **meet** at a point outside the circle.\n" +
        "- Tangents at A and B meeting at P make quadrilateral OAPB with right angles at A and B, so \\(\\angle AOB + \\angle APB = 180^\\circ\\).\n" +
        "- An arc of \\(100^\\circ\\) means the angle at the centre is \\(100^\\circ\\).",
      formula: {
        label: "Angle at the centre and between tangents",
        latex: "\\angle AOB + \\angle APB = 180^\\circ",
      },
      authoredExample: {
        prompt: "Draw a circle with centre O and radius 3 cm, and a chord AB of length 4.8 cm. Construct tangents at A and B. Do they meet?",
        steps: [
          "Draw a circle with centre O and radius 3 cm. Take a point A on it.",
          "With centre A and radius 4.8 cm, draw an arc cutting the circle at B. Draw chord AB. (4.8 cm is less than the diameter 6 cm, so this is possible.)",
          "Draw ray OA and ray OB.",
          "Draw line \\(l\\) through A perpendicular to ray OA, and line \\(m\\) through B perpendicular to ray OB.",
          "The chord is not a diameter, so rays OA and OB are not along one line and lines \\(l\\) and \\(m\\) meet outside the circle.",
        ],
        answer: "Lines l and m are the tangents; they meet at a point outside the circle",
      },
      selfCheckExample: {
        prompt: "Tangents at points A and B of a circle with centre O meet at P, and \\(\\angle APB = 60^\\circ\\). Find \\(\\angle AOB\\).",
        steps: [
          "\\(\\angle OAP = \\angle OBP = 90^\\circ\\) (tangent perpendicular to radius).",
          "\\(\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 60^\\circ = 120^\\circ\\)",
        ],
        answer: "∠AOB = 120°",
      },
      practiceSet: [
        { prompt: "In a circle of radius 4 cm, chord CD is 8 cm long. Tangents are drawn at C and D. What do you observe?", answer: "CD is a diameter, so the tangents are parallel" },
        { prompt: "Arc AB of a circle with centre P measures \\(120^\\circ\\). Tangents at A and B meet at T. Find \\(\\angle ATB\\).", answer: "\\(180^\\circ - 120^\\circ = 60^\\circ\\)" },
        { prompt: "To draw tangent segments PA and PB with \\(\\angle APB = 50^\\circ\\), what angle is drawn between radii OA and OB?", answer: "\\(\\angle AOB = 130^\\circ\\)" },
      ],
      pyqExampleId: "2600aed6-2ac9-4996-9dbb-1ab6f0d577cd",
      traps: [
        {
          title: "Missing that the chord is a diameter",
          body: "Compare the chord with twice the radius first. When they are equal the chord must be drawn through the centre, and the tangents come out parallel.",
        },
        {
          title: "An observation with no reason",
          body: "'The tangents are parallel' needs its reason: both tangents are perpendicular to the same diameter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-tangent-no-centre",
      name: "Tangent at a point, without using the centre",
      intuition:
        "The angle between a tangent and a chord equals the inscribed angle on the chord. Copy that inscribed angle at the point of contact and its arm is the tangent.",
      definition:
        "- **Tangent secant angle theorem:** if line CD is the tangent at C and CB is a chord, then \\(\\angle CAB \\cong \\angle BCD\\), where \\(\\angle CAB\\) is an inscribed angle on chord CB.\n" +
        "- **Converse:** if line CD is drawn so that \\(\\angle BCD \\cong \\angle CAB\\), it is the tangent at C.\n" +
        "- **Steps of construction:** (1) Draw a circle of a suitable radius. Take any point C on it. (2) Draw chord CB and an inscribed \\(\\angle CAB\\). (3) With centre A and any convenient radius draw an arc cutting the sides of \\(\\angle BAC\\) at M and N. (4) With the same radius and centre C, draw an arc cutting chord CB at R. (5) With radius d(MN) and centre R, cut the arc of step 4 at D. Draw line CD, the required tangent.\n" +
        "- \\(\\triangle MAN \\cong \\triangle RCD\\) by the SSS test, so \\(\\angle MAN \\cong \\angle BCD\\).",
      formula: {
        label: "Tangent secant angle",
        latex: "\\angle BCD \\cong \\angle CAB",
      },
      authoredExample: {
        prompt: "Draw a circle of any radius, take a point C on it, and construct the tangent at C without using the centre.",
        steps: [
          "Take point C on the circle. Draw chord CB. Take point A on the circle on the other side and draw seg AC and seg AB, giving inscribed \\(\\angle CAB\\).",
          "With centre A and a convenient radius, draw an arc cutting AC at M and AB at N.",
          "With the same radius and centre C, draw an arc cutting chord CB at R.",
          "Open the compass to MN. With centre R cut the last arc at D, on the side of CB away from A.",
          "Draw line CD. \\(\\angle BCD \\cong \\angle CAB\\), so line CD is the tangent at C.",
        ],
        answer: "Line CD, with ∠BCD ≅ ∠CAB",
      },
      selfCheckExample: {
        prompt: "In this construction, seg MN and seg RD are joined. By which test are \\(\\triangle MAN\\) and \\(\\triangle RCD\\) congruent?",
        steps: [
          "AM = CR and AN = CD were drawn with the same radius.",
          "MN = RD was set off with the compass.",
        ],
        answer: "SSS test",
      },
      practiceSet: [
        { prompt: "An inscribed angle CAB on chord CB measures \\(40^\\circ\\). What angle must the tangent at C make with chord CB?", answer: "\\(40^\\circ\\), on the side of CB away from A" },
        { prompt: "Tangents at both ends P and Q of a chord are to be drawn without the centre, using a point R on the major arc. Which angle is copied at P and at Q?", answer: "\\(\\angle PRQ\\) at both ends, each on the side of PQ away from R" },
        { prompt: "Name the theorem whose converse is used to draw a tangent without the centre.", answer: "The tangent secant angle theorem" },
      ],
      pyqExampleId: "9139685c-c3cc-4959-a265-91574562e38a",
      traps: [
        {
          title: "Copying the angle at the wrong end of the chord",
          body: "For the tangent at C, the inscribed angle is copied with its vertex at C, on chord CB. Copying it at B gives the tangent at B instead.",
        },
        {
          title: "Using the centre when told not to",
          body: "'Without using the centre' means no radius is drawn and no perpendicular to a radius is used. Only the chord, the inscribed angle and its copy appear.",
        },
        {
          title: "Copying the angle on the same side as A",
          body: "Point D goes on the side of chord CB opposite to A. On A's side the line cuts the circle again and is not a tangent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-tangent-outside-point",
      name: "Tangents from a point outside the circle",
      intuition:
        "Each point of contact makes a right angle between the radius and the tangent. All right angles standing on seg OP lie on the circle with OP as diameter, so that circle finds both points of contact.",
      definition:
        "- **Analysis:** PA and PB touch the circle at A and B, so \\(OA \\perp PA\\) and \\(OB \\perp PB\\). \\(\\triangle OAP\\) and \\(\\triangle OBP\\) are right angled with common hypotenuse OP.\n" +
        "- A circle with diameter OP passes through A and B, because an angle inscribed in a semicircle is a right angle.\n" +
        "- **Steps of construction:** (1) Construct a circle with centre O. (2) Take a point P in the exterior. (3) Draw seg OP and its perpendicular bisector to get its midpoint M. (4) Draw a circle with radius OM and centre M. (5) Name the points where the two circles meet A and B. (6) Draw line PA and line PB.\n" +
        "- From a point outside, at most **two** tangents can be drawn. The tangent segments are equal: \\(PA = PB = \\sqrt{OP^2 - r^2}\\).",
      formula: {
        label: "Tangent segment from outside",
        latex: "OM = \\frac{OP}{2}, \\qquad PA = PB = \\sqrt{OP^2 - r^2}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the given circle" },
          { symbol: "\\(OP\\)", meaning: "distance of the outside point from the centre" },
        ],
      },
      authoredExample: {
        prompt: "Draw a circle with centre O and radius 3 cm. Take P with OP = 5 cm and construct tangents from P. How long is each tangent segment?",
        steps: [
          "Draw a circle with centre O and radius 3 cm. Take point P with OP = 5 cm and draw seg OP.",
          "Draw the perpendicular bisector of seg OP. It meets OP at M, so OM = 2.5 cm.",
          "With centre M and radius MO = 2.5 cm, draw a circle. It cuts the given circle at A and B.",
          "Draw line PA and line PB. These are the required tangents.",
          "\\(PA = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\) cm",
        ],
        answer: "Tangents PA and PB, each segment 4 cm",
      },
      selfCheckExample: {
        prompt: "A circle has centre O and radius 2.4 cm, and OP = 7.4 cm. Find the radius of the circle drawn on seg OP as diameter and the length of each tangent segment from P.",
        steps: [
          "Radius \\(= \\dfrac{7.4}{2} = 3.7\\) cm",
          "\\(PA = \\sqrt{7.4^2 - 2.4^2} = \\sqrt{54.76 - 5.76} = \\sqrt{49} = 7\\) cm",
        ],
        answer: "3.7 cm; each tangent segment is 7 cm",
      },
      practiceSet: [
        { prompt: "A circle has centre E and radius 2.5 cm. F is on the circle and A is a point with E-F-A and FA = 4 cm. Find EA.", answer: "EA = 2.5 + 4 = 6.5 cm" },
        { prompt: "A circle has diameter 7 cm and P is 9 cm from its centre. With what radius is the circle on seg OP drawn?", answer: "4.5 cm" },
        { prompt: "A circle has radius 5 cm and OP = 13 cm. Find the length of each tangent segment from P.", answer: "\\(\\sqrt{169 - 25} = 12\\) cm" },
        { prompt: "Point P is 2 cm from the centre of a circle of radius 3 cm. How many tangents can be drawn from P?", answer: "None: P lies inside the circle" },
      ],
      pyqExampleId: "6d711bfb-7a7b-4fcb-a9d8-65320c2adc52",
      traps: [
        {
          title: "Drawing one tangent only",
          body: "'Construct tangents' asks for both. Draw the full circle on seg OP (not a semicircle on one side) so it cuts the given circle at two points, and draw both lines.",
        },
        {
          title: "Using OP as the radius",
          body: "The second circle has centre M, the midpoint of OP, and radius MO, half of OP. With radius OP it misses the points of contact.",
        },
        {
          title: "Diameter given instead of radius",
          body: "Halve a given diameter before drawing. When the distance of the point is given 'equal to the diameter', that distance is the full diameter.",
        },
        {
          title: "Concentric circles: tangent to the wrong circle",
          body: "For a tangent to the smaller of two concentric circles from a point on the larger one, the circle on OA as diameter must cut the smaller circle; the tangent length is \\(\\sqrt{R^2 - r^2}\\).",
        },
      ],
    },
  ],
};
