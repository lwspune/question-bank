import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 11 Introduction to Three Dimensional
 * Geometry. Checked against the NCERT text (the book's own wording, trimmed).
 * Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Introduction to Three Dimensional Geometry",
  chapterSlug: "introduction-to-three-dimensional-geometry",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 11",
  keyPoints: [
    {
      term: "Why three coordinates",
      text: "A point in space, like the tip of a bulb hanging from a ceiling, needs three numbers: its perpendicular distances from three mutually perpendicular planes, such as the floor and two adjacent walls.",
    },
    {
      term: "Axes and origin",
      text: "The coordinate axes are three **mutually perpendicular** lines, the x, y and z-axes, meeting at the origin O(0, 0, 0). Distances upwards along OZ from the XY-plane are positive, downwards negative.",
    },
    {
      term: "Coordinate planes",
      text: "The three planes determined by pairs of axes, XOY, YOZ and ZOX, are the **XY, YZ and ZX-planes**. They divide space into **eight octants**.",
    },
    {
      term: "Coordinates of a point",
      text: "A point P is written as a triplet (x, y, z), where x, y and z are its distances from the YZ, ZX and XY-planes respectively. Conversely every triplet fixes exactly one point.",
    },
    {
      term: "Points on axes and planes",
      text: "On the x-axis: (x, 0, 0); y-axis: (0, y, 0); z-axis: (0, 0, z). In the XY-plane z = 0, in the YZ-plane x = 0, in the ZX-plane y = 0.",
    },
    {
      term: "Octants",
      text: "The signs of the coordinates decide the octant. I (+, +, +), II (−, +, +), III (−, −, +), IV (+, −, +), V (+, +, −), VI (−, +, −), VII (−, −, −), VIII (+, −, −). So (−3, 1, 2) is in II and (−3, 1, −2) in VI.",
    },
    {
      term: "Distance between two points",
      text: "\\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}\\). From the origin: \\(OQ = \\sqrt{x^2 + y^2 + z^2}\\).",
    },
    {
      term: "Using the distance formula",
      text: "Points P, Q, R are **collinear** if they lie on a line: check that one distance equals the sum of the other two, e.g. PQ + QR = PR. The same distances test for isosceles or right-angled triangles and parallelograms.",
    },
  ],
  formulas: [
    {
      label: "Distance between two points",
      latex: "PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}",
    },
    { label: "Distance from the origin", latex: "OQ = \\sqrt{x^2 + y^2 + z^2}" },
    { label: "Points on the axes", latex: "(x, 0, 0), \\quad (0, y, 0), \\quad (0, 0, z)" },
  ],
  derivations: [
    {
      title: "Distance formula in space",
      steps: [
        "Through P(x₁, y₁, z₁) and Q(x₂, y₂, z₂) draw planes parallel to the coordinate planes, forming a rectangular parallelepiped with diagonal PQ.",
        "Angle PAQ is a right angle, so PQ² = PA² + AQ².",
        "Angle ANQ is a right angle, so AQ² = AN² + NQ²; hence PQ² = PA² + AN² + NQ².",
        "With PA = y₂ − y₁, AN = x₂ − x₁, NQ = z₂ − z₁: PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Coordinate axes and octants",
      labels: [
        "Axes XOX′, YOY′, ZOZ′ meeting at O",
        "XY, YZ and ZX-planes",
        "Eight octants named by the signs of x, y, z",
      ],
    },
    {
      title: "Locating a point P(x, y, z)",
      labels: [
        "Perpendicular PM to the XY-plane",
        "Perpendicular ML from M to the x-axis",
        "OL = x, LM = y, MP = z",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Which plane gives which coordinate",
      body: "x is the distance from the **YZ**-plane, not from the x-axis. Points in the XY-plane have z = 0.",
    },
    {
      title: "Octant numbering",
      body: "Octants I to IV have z positive, V to VIII z negative. (−3, 1, −2) is in VI, not II.",
    },
    {
      title: "Collinearity",
      body: "Show the sum of the two smaller distances equals the largest. Do not just say the points \"look\" collinear.",
    },
    {
      title: "Squaring negatives",
      body: "\\((1 - (-3))^2 = 16\\): keep the brackets when a coordinate is negative.",
    },
  ],
};

export default sheet;
