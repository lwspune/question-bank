import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "Measure of an Arc and Central Angle",
  title: "Central Angle and the Measure of an Arc",
  oneLineDefinition:
    "A minor arc measures the same as its central angle, a major arc measures 360° minus its minor arc, and arcs with only one common point add up.",
  whyItMatters:
    "3 questions on this page. The board set the textbook's own Practice set 3.3 problem in 2023 (find arc DE and arc DEF from a central angle and arc DGF), and again in 2026. These two rules also start almost every arc question in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-central-angle",
      name: "Central angle and the measure of an arc",
      intuition:
        "An angle at the centre opens out onto an arc, and the arc is given the same number of degrees. The rest of the circle takes whatever is left of 360°.",
      definition:
        "- A secant, or a central angle, divides a circle into two **arcs**. The arc on the side of the centre is the **major arc**; the other is the **minor arc**.\n" +
        "- A minor arc is named by its end points (arc AB). A major arc needs a point on it as well (arc AQB).\n" +
        "- An angle whose vertex is the centre of the circle is a **central angle**.\n" +
        "- Measure of a minor arc \\(=\\) measure of its central angle.\n" +
        "- Measure of a major arc \\(= 360^\\circ -\\) measure of its minor arc.\n" +
        "- A semicircle measures \\(180^\\circ\\) and a complete circle \\(360^\\circ\\).\n" +
        "- Two arcs are **congruent** when their measures and their radii are both equal.",
      formula: {
        label: "Central angle θ",
        latex: "m(\\text{arc } APB) = \\theta, \\qquad m(\\text{arc } AQB) = 360^\\circ - \\theta",
      },
      authoredExample: {
        prompt:
          "O is the centre of a circle and \\(\\angle AOB = 75^\\circ\\). Q is a point on the major arc. Find m(arc AB) and m(arc AQB).",
        steps: [
          "\\(m(\\text{arc } AB) = \\angle AOB = 75^\\circ\\) ..... definition of measure of an arc.",
          "\\(m(\\text{arc } AQB) = 360^\\circ - 75^\\circ = 285^\\circ\\).",
        ],
        answer: "m(arc AB) = 75°, m(arc AQB) = 285°",
      },
      selfCheckExample: {
        prompt:
          "A major arc of a circle measures \\(245^\\circ\\). Find the measure of the corresponding minor arc and of its central angle.",
        steps: [
          "Minor arc \\(= 360^\\circ - 245^\\circ = 115^\\circ\\).",
          "The central angle equals the minor arc.",
        ],
        answer: "Minor arc 115°, central angle 115°",
      },
      practiceSet: [
        { prompt: "What is the measure of a semicircular arc?", answer: "180°" },
        { prompt: "A central angle measures \\(48^\\circ\\). Find the measure of the major arc it makes.", answer: "312°" },
        { prompt: "A minor arc measures \\(140^\\circ\\). What is its central angle?", answer: "140°" },
        { prompt: "Two arcs both measure \\(60^\\circ\\) but lie on circles of radii 3 cm and 5 cm. Are they congruent?", answer: "No: congruent arcs need equal radii as well" },
      ],
      pyqExampleId: "c0cd0170-465e-4c8f-9a46-cdfbde3f5f6a",
      traps: [
        {
          title: "Naming a major arc with two letters",
          body: "'arc AB' means the minor arc. Name a major arc with a point on it, such as arc AQB, or the answer is read as the minor arc.",
        },
        {
          title: "Treating any angle as a central angle",
          body: "Only an angle with its vertex at the centre has the same measure as its arc. An angle with its vertex on the circle is half its arc.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-arc-sum",
      name: "Property of sum of measures of arcs",
      intuition:
        "Two arcs that meet end to end at one point join into one longer arc, and their measures simply add, like two angles side by side.",
      definition:
        "- If arc ABC and arc CDE of the same circle have **only the point C** in common, then \\(m(\\text{arc } ABC) + m(\\text{arc } CDE) = m(\\text{arc } ACE)\\).\n" +
        "- If two arcs share more than one point, they overlap and their measures do not add.\n" +
        "- Three points A, B, C on a circle make six arcs: arc AB, arc BC, arc AC, arc ABC, arc ACB and arc BAC.\n" +
        "- Arcs that together make the whole circle, with only end points in common, add up to \\(360^\\circ\\).",
      formula: {
        label: "One common point C",
        latex: "m(\\text{arc } ABC) + m(\\text{arc } CDE) = m(\\text{arc } ACE)",
      },
      authoredExample: {
        prompt:
          "P, Q, R are points on a circle. m(arc PQ) \\(= 95^\\circ\\) and m(arc QR) \\(= 145^\\circ\\), and the two arcs have only Q in common. Find m(arc PQR), m(arc PR), m(arc PRQ) and m(arc QPR).",
        steps: [
          "\\(m(\\text{arc } PQR) = 95^\\circ + 145^\\circ = 240^\\circ\\) ..... property of sum of measures of arcs.",
          "\\(m(\\text{arc } PR) = 360^\\circ - m(\\text{arc } PQR) = 120^\\circ\\).",
          "\\(m(\\text{arc } PRQ) = 360^\\circ - m(\\text{arc } PQ) = 265^\\circ\\).",
          "\\(m(\\text{arc } QPR) = 360^\\circ - m(\\text{arc } QR) = 215^\\circ\\).",
        ],
        answer: "240°, 120°, 265° and 215°",
      },
      selfCheckExample: {
        prompt:
          "O is the centre of a circle with \\(\\angle XOY = 50^\\circ\\), and m(arc YZ) \\(= 80^\\circ\\). Arc XY and arc YZ have only Y in common. Find m(arc XYZ) and the measure of the other arc with end points X and Z.",
        steps: [
          "\\(m(\\text{arc } XY) = 50^\\circ\\), the central angle.",
          "\\(m(\\text{arc } XYZ) = 50^\\circ + 80^\\circ = 130^\\circ\\).",
          "The other arc XZ \\(= 360^\\circ - 130^\\circ = 230^\\circ\\).",
        ],
        answer: "m(arc XYZ) = 130°; the other arc XZ is 230°",
      },
      practiceSet: [
        { prompt: "Arc AB and arc BC have only B in common and measure \\(70^\\circ\\) and \\(90^\\circ\\). Find m(arc ABC).", answer: "160°" },
        { prompt: "A circle is cut into three arcs, with only end points in common, of \\(100^\\circ\\), \\(120^\\circ\\) and \\(x\\). Find \\(x\\).", answer: "140°" },
        { prompt: "Name all the arcs formed by three points L, M, N on a circle.", answer: "arc LM, arc MN, arc LN, arc LMN, arc LNM, arc MLN" },
      ],
      pyqExampleId: "3c177aa7-41fd-46e5-b70e-a15b22c6f1fb",
      traps: [
        {
          title: "Adding arcs that overlap",
          body: "If arc ABC and arc BCE share all of arc BC, then m(arc ABE) is not their sum. The property needs exactly one common point.",
        },
        {
          title: "Mixing up arc ABC and arc ACB",
          body: "The middle letter tells you which way round the circle the arc goes: arc ABC passes through B, arc ACB passes through C.",
        },
      ],
    },
  ],
};
