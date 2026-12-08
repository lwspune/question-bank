import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PF_SHAPES_NOTE: SubtopicNote = {
  subtopicName: "Polygons, Triangles and Circles",
  title: "Polygons, Triangles and Circles",
  oneLineDefinition:
    "A polygon is a closed figure made only of straight sides; triangles are named by their sides and angles, and a circle has its own parts: radius, diameter, chord, arc, sector and segment.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three are about polygons (a circle is not one, a triangle has an odd number of sides, a quadrilateral's angles add to 360°), one names a triangle with two equal sides and a right angle, and two name parts of a circle: a semi-circle and a sector.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6pfsh-polygons",
      name: "Polygons and their angle sums",
      intuition:
        "Draw a shape without lifting your pencil, using only a ruler, and end where you started: that is a polygon. A circle is closed too, but it is curved, so it is not a polygon. Any polygon can be cut into triangles from one corner, which is why its angles add up to a multiple of 180°.",
      definition:
        "- A **polygon** is a **closed** figure made of **straight line segments** only. A circle is not a polygon.\n" +
        "- Polygons are named by their number of sides: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, octagon 8.\n" +
        "- Angles of a **triangle** add up to **180°**; of a **quadrilateral**, **360°**.\n" +
        "- In general a polygon of n sides has angle sum **(n − 2) × 180°**.",
      table: {
        columns: ["Polygon", "Sides", "Sum of the angles"],
        rows: [
          { cells: ["Triangle", "3", "180°"] },
          { cells: ["Quadrilateral (square, rectangle, ...)", "4", "360°"] },
          { cells: ["Pentagon", "5", "540°"] },
          { cells: ["Hexagon", "6", "720°"] },
          { cells: ["Octagon", "8", "1080°"] },
        ],
        caption: "Odd numbers of sides: triangle (3) and pentagon (5).",
      },
      selfCheckExample: {
        prompt: "How many sides does a pentagon have, and what do its angles add up to?",
        steps: ["5 sides; (5 − 2) × 180° = 540°."],
        answer: "5 sides, 540°",
      },
      practiceSet: [
        { prompt: "Is a semi-circle a polygon?", answer: "No, part of its boundary is curved" },
        { prompt: "Three angles of a quadrilateral are 90°, 80° and 100°. Find the fourth.", answer: "90°" },
        { prompt: "Which of these has an even number of sides: triangle, pentagon, hexagon?", answer: "Hexagon (6 sides)" },
        { prompt: "What is the sum of the angles of a hexagon?", answer: "720°" },
      ],
      pyqExampleId: "c9c226d5-d34c-48ee-a9d5-3e340f77317d",
      traps: [
        {
          title: "Calling a circle a polygon",
          body: "A polygon has only straight sides. A circle is closed but curved, so it is not a polygon.",
        },
        {
          title: "Giving a quadrilateral 180°",
          body: "180° is the triangle's angle sum. A quadrilateral splits into two triangles, so its angles add to 360°.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6pfsh-triangles",
      name: "Kinds of triangles",
      intuition:
        "A triangle gets one name from its sides and another from its largest angle. A triangle with two equal sides and a right angle between them carries both names: isosceles and right-angled.",
      definition:
        "- **By sides**: **equilateral** (all three equal), **isosceles** (two equal), **scalene** (none equal).\n" +
        "- **By angles**: **acute-angled** (all angles less than 90°), **right-angled** (one angle 90°), **obtuse-angled** (one angle more than 90°).\n" +
        "- A triangle can have both names at once: an **isosceles right-angled triangle** has two equal sides and a 90° angle, so its other two angles are 45° each.",
      table: {
        columns: ["Name", "What makes it"],
        rows: [
          { cells: ["Equilateral", "All three sides equal; every angle 60°"] },
          { cells: ["Isosceles", "Two sides equal; the angles opposite them are equal"] },
          { cells: ["Scalene", "No two sides equal"] },
          { cells: ["Right-angled", "One angle is 90°"] },
          { cells: ["Obtuse-angled", "One angle is more than 90°"] },
          { cells: ["Acute-angled", "Every angle is less than 90°"] },
          { cells: ["Isosceles right-angled", "Two equal sides with a 90° angle between them; the other angles 45° each"] },
        ],
        caption: "Name a triangle by its sides AND by its angles when the question gives both.",
      },
      selfCheckExample: {
        prompt: "A triangle has sides 5 cm, 5 cm and 5 cm. What kind is it?",
        steps: ["All three sides are equal."],
        answer: "Equilateral",
      },
      practiceSet: [
        { prompt: "A triangle has angles 30°, 60° and 90°. Name it by its angles.", answer: "Right-angled" },
        { prompt: "A triangle has sides 4 cm, 6 cm and 7 cm. Name it by its sides.", answer: "Scalene" },
        { prompt: "In triangle PQR, PQ = QR and angle Q = 90°. What kind of triangle is it?", answer: "Isosceles right-angled" },
        { prompt: "Can a triangle have two right angles?", answer: "No, two right angles already add to 180°" },
      ],
      pyqExampleId: "dcbb9bad-2826-4b33-8293-7bd5f2cb37b5",
      traps: [
        {
          title: "Giving only one name",
          body: "When a triangle has two equal sides and a 90° angle, the full answer is isosceles right-angled, not just isosceles or just right-angled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6pfsh-circle",
      name: "Parts of a circle",
      intuition:
        "Think of a round pizza. A cut from the centre to the edge is a radius, a cut right across through the centre is a diameter, and a slice cut with two radii is a sector. A piece cut off by one straight cut that misses the centre is a segment.",
      definition:
        "- **Radius**: centre to any point on the circle. **Diameter**: a chord through the centre; **diameter = 2 × radius**.\n" +
        "- **Chord**: a line segment joining two points of the circle. The diameter is the longest chord.\n" +
        "- **Arc**: a piece of the circle itself.\n" +
        "- **Sector**: the region between **two radii** and the arc between them.\n" +
        "- **Segment**: the region between a **chord** and its arc.\n" +
        "- A diameter cuts the circle into two equal halves, each a **semi-circle**.",
      table: {
        columns: ["Part", "Bounded by or joining"],
        rows: [
          { cells: ["Radius", "The centre and a point on the circle"] },
          { cells: ["Diameter", "Two points of the circle, through the centre"] },
          { cells: ["Chord", "Any two points of the circle"] },
          { cells: ["Arc", "A part of the circle between two points"] },
          { cells: ["Sector", "Two radii and the arc between them"] },
          { cells: ["Segment", "A chord and the arc it cuts off"] },
          { cells: ["Semi-circle", "Half of a circle, cut off by a diameter"] },
        ],
        caption: "Sector = two radii; segment = one chord.",
      },
      selfCheckExample: {
        prompt: "What is the longest chord of a circle called?",
        steps: ["A chord through the centre is a diameter, and nothing is longer."],
        answer: "The diameter",
      },
      practiceSet: [
        { prompt: "The radius of a circle is 7 cm. Find its diameter.", answer: "14 cm" },
        { prompt: "What is the region between a chord and its arc called?", answer: "A segment" },
        { prompt: "What is a line segment joining any two points of a circle called?", answer: "A chord" },
        { prompt: "Into how many semi-circles does one diameter divide a circle?", answer: "Two" },
      ],
      pyqExampleId: "d2b750a1-1f9b-4c2f-b6a7-59fa995cb692",
      traps: [
        {
          title: "Mixing up sector and segment",
          body: "A sector is cut off by two radii (a pizza slice). A segment is cut off by one chord.",
        },
        {
          title: "Calling each half of a circle a diameter",
          body: "The diameter is the line. Each of the two equal parts it makes is a semi-circle.",
        },
      ],
    },
  ],
};
