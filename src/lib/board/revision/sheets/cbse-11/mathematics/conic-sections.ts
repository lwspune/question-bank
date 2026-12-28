import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 10 Conic Sections. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Conic Sections",
  chapterSlug: "conic-sections",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 10",
  keyPoints: [
    {
      term: "Sections of a cone",
      text: "Conics are intersections of a plane with a double-napped right circular cone. The rotating line is the **generator**; the vertex separates the cone into two **nappes**. Let α be the semi-vertical angle and β the angle of the plane with the axis.",
    },
    {
      term: "Which conic",
      text: "Plane not through the vertex: β = 90° gives a **circle**; α < β < 90° an **ellipse**; β = α a **parabola**; 0 ≤ β < α a **hyperbola** (the plane cuts both nappes).",
    },
    {
      term: "Degenerate conics",
      text: "Plane through the vertex: α < β ≤ 90° gives a point; β = α a straight line (degenerate parabola); 0 ≤ β < α a pair of intersecting straight lines (degenerate hyperbola).",
    },
    {
      term: "Circle",
      text: "The set of all points in a plane equidistant from a fixed point (the centre). Centre (h, k), radius r: \\((x - h)^2 + (y - k)^2 = r^2\\); centre at the origin: \\(x^2 + y^2 = r^2\\).",
    },
    {
      term: "Parabola",
      text: "The set of all points equidistant from a fixed line (the **directrix**) and a fixed point (the **focus**) not on it. The line through the focus perpendicular to the directrix is the axis; where it meets the parabola is the vertex.",
    },
    {
      term: "Standard parabolas",
      text: "\\(y^2 = \\pm 4ax\\): axis along the x-axis, opening right (+) or left (−). \\(x^2 = \\pm 4ay\\): axis along the y-axis, opening up (+) or down (−). A \\(y^2\\) term means the axis of symmetry is the x-axis.",
    },
    {
      term: "Latus rectum",
      text: "A line segment perpendicular to the axis (parabola), major axis (ellipse) or transverse axis (hyperbola), through a focus, with end points on the curve. Length: 4a for \\(y^2 = 4ax\\); \\(\\frac{2b^2}{a}\\) for the standard ellipse and hyperbola.",
    },
    {
      term: "Ellipse",
      text: "The set of all points the **sum** of whose distances from two fixed points (the foci) is a constant, 2a. The constant is always greater than the distance between the foci.",
    },
    {
      term: "Ellipse axes",
      text: "Major axis 2a (through the foci, ends are the vertices), minor axis 2b, distance between foci 2c, with \\(a^2 = b^2 + c^2\\). Eccentricity \\(e = \\frac{c}{a}\\) is less than 1; the foci are at distance ae from the centre.",
    },
    {
      term: "Hyperbola",
      text: "The set of all points the **difference** of whose distances from two fixed points is a constant, 2a. The line through the foci is the transverse axis (2a); the perpendicular through the centre is the conjugate axis (2b).",
    },
    {
      term: "Hyperbola relations",
      text: "\\(c^2 = a^2 + b^2\\) and \\(e = \\frac{c}{a}\\); since c > a, e is never less than one. The foci are always on the transverse axis. If a = b it is an **equilateral** hyperbola.",
    },
    {
      term: "Reading an equation",
      text: "Ellipse: the **larger** denominator marks the major axis. Hyperbola: the **positive** term's denominator gives the transverse axis.",
    },
  ],
  formulas: [
    { label: "Circle", latex: "(x - h)^2 + (y - k)^2 = r^2" },
    {
      label: "Parabola, focus (a, 0)",
      latex: "y^2 = 4ax, \\quad \\text{directrix } x = -a, \\quad \\text{latus rectum } 4a",
    },
    { label: "Other standard parabolas", latex: "y^2 = -4ax, \\quad x^2 = 4ay, \\quad x^2 = -4ay" },
    { label: "Ellipse, major axis on x-axis", latex: "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad a > b" },
    { label: "Ellipse, major axis on y-axis", latex: "\\frac{x^2}{b^2} + \\frac{y^2}{a^2} = 1, \\quad a > b" },
    { label: "Ellipse relation", latex: "c^2 = a^2 - b^2, \\quad e = \\frac{c}{a} < 1" },
    { label: "Hyperbola, transverse axis on x-axis", latex: "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1" },
    { label: "Hyperbola, transverse axis on y-axis", latex: "\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1" },
    { label: "Hyperbola relation", latex: "c^2 = a^2 + b^2, \\quad e = \\frac{c}{a} > 1" },
    { label: "Latus rectum of ellipse and hyperbola", latex: "\\frac{2b^2}{a}" },
  ],
  derivations: [
    {
      title: "Equation of the parabola y² = 4ax",
      steps: [
        "Take focus F(a, 0) and directrix x = −a, so the vertex O is at the origin.",
        "For P(x, y) on the parabola, PF = distance of P from the directrix: √((x − a)² + y²) = x + a.",
        "Square: x² − 2ax + a² + y² = x² + 2ax + a².",
        "Simplify: y² = 4ax.",
      ],
    },
    {
      title: "Relation a² = b² + c² for an ellipse",
      steps: [
        "Take a point Q at one end of the minor axis; QF₁ = QF₂ by symmetry.",
        "Each is √(b² + c²), and their sum is 2a by the definition of the ellipse.",
        "So 2√(b² + c²) = 2a, giving a² = b² + c².",
      ],
    },
    {
      title: "Equation of the ellipse",
      steps: [
        "Foci F₁(−c, 0), F₂(c, 0); PF₁ + PF₂ = 2a for P(x, y).",
        "√((x + c)² + y²) = 2a − √((x − c)² + y²); square and simplify to get √((x − c)² + y²) = a − (c/a)x.",
        "Square again: x²(a² − c²)/a² + y² = a² − c².",
        "With b² = a² − c²: x²/a² + y²/b² = 1.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Double-napped cone and plane sections",
      labels: [
        "Vertical axis, generator at semi-vertical angle α",
        "Two nappes meeting at the vertex",
        "Plane at angle β with the axis",
        "Circle, ellipse, parabola, hyperbola as β decreases",
      ],
    },
    {
      title: "Parabola y² = 4ax",
      labels: [
        "Vertex at the origin, axis along the x-axis",
        "Focus F(a, 0), directrix x = −a",
        "Latus rectum through F, length 4a",
      ],
    },
    {
      title: "Ellipse",
      labels: [
        "Centre O, foci F₁(−c, 0) and F₂(c, 0)",
        "Major axis 2a with vertices (±a, 0)",
        "Minor axis 2b with ends (0, ±b)",
        "PF₁ + PF₂ = 2a",
      ],
    },
    {
      title: "Hyperbola",
      labels: [
        "Two branches, vertices (±a, 0)",
        "Foci (±c, 0) on the transverse axis",
        "Conjugate axis of length 2b",
        "PF₁ − PF₂ = 2a",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Ellipse versus hyperbola relation",
      body: "Ellipse: \\(c^2 = a^2 - b^2\\). Hyperbola: \\(c^2 = a^2 + b^2\\). Mixing them gives wrong foci.",
    },
    {
      title: "Which axis is major",
      body: "In an ellipse, a is under the **larger** denominator, whichever variable it sits with. In \\(\\frac{x^2}{4} + \\frac{y^2}{9} = 1\\) the major axis is the y-axis.",
    },
    {
      title: "Direction of a parabola",
      body: "\\(y^2 = -8x\\) opens to the **left**, focus (−2, 0), directrix x = 2. Read the sign of the linear term.",
    },
    {
      title: "Latus rectum of a parabola",
      body: "It is 4a, not 2a or a. For \\(y^2 = 8x\\), a = 2 and the latus rectum is 8.",
    },
    {
      title: "Eccentricity ranges",
      body: "Ellipse e < 1, hyperbola e > 1. An answer outside the range signals a slip.",
    },
  ],
};

export default sheet;
