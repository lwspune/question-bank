import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_GE_SHAPES_NOTE: SubtopicNote = {
  subtopicName: "Understanding Elementary Shapes",
  title: "Understanding Elementary Shapes",
  oneLineDefinition:
    "The angles of a triangle add to 180° and its sides obey the triangle inequality and, when it is right-angled, Pythagoras' theorem; congruence rules match two triangles; parallelograms, rhombuses and kites have fixed side, angle and diagonal properties; and a polyhedron obeys Euler's formula.",
  whyItMatters:
    "28 questions: four each from August 2023, January 2024 and July 2024, five from December 2024 and eleven from the 2026 papers, the most of any part of Geometry. The papers ask for angles in a triangle (angle sum, angle bisectors, exterior angles), which three lengths can make a triangle or a right triangle, which congruence rule and which vertex order match two triangles, the angles, sides and diagonals of a parallelogram, rhombus or kite, the angle sum of a polygon, and the faces, vertices and edges of a solid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mgesh-triangle-angles",
      name: "Angles of a triangle",
      intuition:
        "Tear off the three corners of a paper triangle and place them side by side: they fill a straight line. Every angle question on triangles starts from that 180°.",
      definition:
        "- **Angle sum property:** the three angles of a triangle add up to \\(180^\\circ\\).\n" +
        "- **Exterior angle:** when one side is extended, the exterior angle equals the sum of the two interior opposite angles.\n" +
        "- The **longest side is opposite the largest angle**, and the shortest side is opposite the smallest angle. Equal sides are opposite equal angles (an **isosceles** triangle).\n" +
        "- By angles a triangle is **acute** (all angles under \\(90^\\circ\\)), **right** (one angle \\(90^\\circ\\)) or **obtuse** (one angle over \\(90^\\circ\\)). By sides it is **scalene** (no sides equal), **isosceles** (two equal) or **equilateral** (all three equal, each angle \\(60^\\circ\\)).\n" +
        "- If the bisectors of the **interior** angles B and C meet at O, then \\(\\angle BOC = 90^\\circ + \\frac{1}{2}\\angle A\\). If the bisectors of the **exterior** angles at B and C meet at O, then \\(\\angle BOC = 90^\\circ-\\frac{1}{2}\\angle A\\). Both come from the angle sum.\n" +
        "- If a point M on side AB is as far from C as from A and B (\\(AM = BM = CM\\)), the two small triangles are isosceles, so \\(\\angle C = \\angle A + \\angle B\\), and the angle sum makes \\(\\angle C = 90^\\circ\\).",
      formula: {
        label: "Angle sum and exterior angle",
        latex: "\\angle A + \\angle B + \\angle C = 180^{\\circ} \\qquad \\text{exterior angle at } C = \\angle A + \\angle B",
        symbols: [
          { symbol: "A, B, C", meaning: "the three angles of the triangle" },
        ],
      },
      authoredExample: {
        prompt:
          "In triangle XYZ, \\(\\angle X = 70^\\circ\\) and \\(\\angle Y = 40^\\circ\\). The bisectors of \\(\\angle Y\\) and \\(\\angle Z\\) meet at O. Find \\(\\angle YOZ\\).",
        steps: [
          "Angle sum: \\(\\angle Z = 180-70-40=70^\\circ\\).",
          "The bisectors halve the angles: \\(\\angle OYZ = 20^\\circ\\) and \\(\\angle OZY = 35^\\circ\\).",
          "In triangle YOZ: \\(\\angle YOZ = 180-20-35=125^\\circ\\).",
          "Check with the rule for interior bisectors: \\(90+\\frac{70}{2}=125^\\circ\\).",
        ],
        answer: "\\(\\angle YOZ = 125^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "In triangle ABC, \\(\\angle A = 45^\\circ\\) and \\(\\angle B = 65^\\circ\\). Side BC is extended to D. Find the exterior angle \\(\\angle ACD\\).",
        steps: [
          "The exterior angle equals the sum of the two interior opposite angles.",
          "\\(\\angle ACD = 45+65=110^\\circ\\). (Check: \\(\\angle C = 70^\\circ\\) and \\(180-70=110\\).)",
        ],
        answer: "\\(110^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are \\(48^\\circ\\) and \\(67^\\circ\\). Find the third angle.", answer: "\\(65^\\circ\\)" },
        {
          prompt: "In triangle PQR, \\(\\angle P = 60^\\circ\\) and \\(\\angle Q = 80^\\circ\\). Which side is the longest?",
          answer: "PR",
          method: "\\(\\angle R = 40^\\circ\\), so Q is the largest angle and PR, the side opposite it, is the longest.",
        },
        {
          prompt: "The bisectors of the exterior angles at B and C of triangle ABC meet at O. If \\(\\angle A = 70^\\circ\\), find \\(\\angle BOC\\).",
          answer: "\\(55^\\circ\\)",
          method: "\\(90-\\frac{70}{2}=55\\).",
        },
        {
          prompt: "M is a point on side PQ of triangle PQR with \\(MP = MQ = MR\\). Find \\(\\angle PRQ\\).",
          answer: "\\(90^\\circ\\)",
        },
      ],
      pyqExampleId: "1d50c0fe-e847-490b-ba84-a9b803055cc9",
      traps: [
        {
          title: "Interior or exterior bisectors?",
          body: "Interior bisectors give \\(90^\\circ + \\frac{1}{2}\\angle A\\); exterior bisectors give \\(90^\\circ-\\frac{1}{2}\\angle A\\). With \\(\\angle A = 50^\\circ\\) these are \\(115^\\circ\\) and \\(65^\\circ\\), and the paper put both among the options (February 2026). Look at whether the sides were extended.",
        },
        {
          title: "An obtuse angle is not enough: the sides must fit too",
          body: "To decide whether a triangle can exist, find the third angle and then check the sides: a side opposite a smaller angle cannot equal a side opposite a larger angle. In January 2024 one option gave an obtuse angle but made such a pair of sides equal, so that triangle cannot exist.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgesh-triangle-sides",
      name: "Sides of a triangle: the triangle inequality and Pythagoras",
      intuition:
        "A straight path is the shortest, so going round two sides is always longer than the third side. And in a right triangle the square on the longest side is exactly as big as the other two squares together.",
      definition:
        "- **Triangle inequality:** each side is less than the sum of the other two. So with two sides \\(a\\) and \\(b\\), the third side lies **strictly between** \\(a-b\\) and \\(a+b\\) (taking \\(a\\) as the longer). A length equal to the sum or the difference gives a flat figure, not a triangle.\n" +
        "- **Pythagoras' theorem:** in a right triangle, the side opposite the right angle (the **hypotenuse**, the longest side) satisfies \\(c^2 = a^2 + b^2\\).\n" +
        "- **Converse:** if the square of the longest side equals the sum of the squares of the other two, the triangle is right-angled, at the vertex opposite the longest side.\n" +
        "- The **Baudhayana Sulba Sutra**, part of the Indian knowledge system, states the same result: the diagonal of a rectangle makes on its own the area that its two sides make together.\n" +
        "- Useful sets (**Pythagorean triples**): 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; and any multiple of one, such as 6, 8, 10 or 2.5, 6, 6.5.",
      formula: {
        label: "Pythagoras' theorem",
        latex: "c^{2} = a^{2} + b^{2}",
        symbols: [
          { symbol: "c", meaning: "the hypotenuse, the side opposite the right angle" },
          { symbol: "a, b", meaning: "the two sides that make the right angle" },
        ],
      },
      authoredExample: {
        prompt: "Which set of lengths (in cm) can be the sides of a right triangle?",
        options: ["9, 40, 41", "10, 20, 24", "7, 20, 25", "6, 9, 12"],
        steps: [
          "In each set take the longest length as the hypotenuse and compare its square with the sum of the other two squares.",
          "(A) \\(9^2+40^2=81+1600=1681=41^2\\). It works.",
          "(B) \\(100+400=500\\), but \\(24^2=576\\). (C) \\(49+400=449\\), but \\(25^2=625\\). (D) \\(36+81=117\\), but \\(12^2=144\\).",
          "Only (A) satisfies the converse of Pythagoras' theorem.",
        ],
        answer: "(A) 9, 40, 41",
      },
      selfCheckExample: {
        prompt: "Two sides of a triangle are 11 cm and 6 cm. Between which values must the third side lie? Can it be 5 cm?",
        steps: [
          "Difference \\(11-6=5\\) and sum \\(11+6=17\\).",
          "The third side is more than 5 cm and less than 17 cm, so 5 cm is not allowed: \\(5+6=11\\) gives a flat figure.",
        ],
        answer: "Between 5 cm and 17 cm (not including either); 5 cm is not possible",
      },
      practiceSet: [
        { prompt: "The two shorter sides of a right triangle are 5 cm and 12 cm. Find the hypotenuse.", answer: "13 cm" },
        { prompt: "The hypotenuse of a right triangle is 17 cm and one side is 8 cm. Find the third side.", answer: "15 cm", method: "\\(17^2-8^2=289-64=225=15^2\\)." },
        { prompt: "Can 4 cm, 7 cm and 12 cm be the sides of a triangle?", answer: "No, because \\(4+7=11\\) is less than 12." },
        { prompt: "Can 1.5 cm, 2 cm and 2.5 cm be the sides of a right triangle?", answer: "Yes: \\(2.25+4=6.25=2.5^2\\)." },
      ],
      pyqExampleId: "63976fe7-58d7-4936-812d-f0877078b0f5",
      tricks: [
        {
          title: "Two right triangles on one side",
          body: "If D lies on side AB of a triangle right-angled at B, then triangles DBC and ABC share BC, so \\(DC^2-BC^2 = DB^2\\) and \\(AC^2-BC^2 = AB^2\\). Subtracting the squares removes BC, and the answer comes from the lengths along AB alone (February 2026).",
        },
      ],
      traps: [
        {
          title: "The hypotenuse is the longest side, wherever it is printed",
          body: "Options print the lengths in any order, such as 12, 50, 44. Always square the largest number as \\(c\\); testing the last number printed gives a wrong verdict.",
        },
        {
          title: "Equal to the sum or difference does not count",
          body: "With sides 19 cm and 15 cm, the third side must be more than 4 cm and less than 34 cm. The options 4 cm and 34 cm sit exactly on the edges and are wrong (December 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgesh-congruence",
      name: "Congruence of triangles",
      intuition:
        "Two triangles are congruent when one can be placed exactly on the other. Three well-chosen facts are enough to be sure, but they must be matched corner to corner.",
      definition:
        "- **SSS:** three sides of one triangle equal three sides of the other.\n" +
        "- **SAS:** two sides and the angle **between** them are equal.\n" +
        "- **ASA:** two angles and the side **between** them are equal.\n" +
        "- **AAS:** two angles and a side **not** between them are equal (the third angles are then equal too, by the angle sum).\n" +
        "- **RHS:** both triangles are right-angled, and the **hypotenuses** and one more pair of sides are equal.\n" +
        "- Two sides and an angle that is not between them (SSA) is **not** a rule.\n" +
        "- The **order of letters** carries the matching: \\(\\triangle ABC \\cong \\triangle DEF\\) means A matches D, B matches E and C matches F, so AB = DE, BC = EF and CA = FD.",
      formula: {
        label: "Congruence rules",
        latex: "\\text{SSS} \\qquad \\text{SAS} \\qquad \\text{ASA} \\qquad \\text{AAS} \\qquad \\text{RHS}",
        symbols: [
          { symbol: "S", meaning: "a pair of equal sides" },
          { symbol: "A", meaning: "a pair of equal angles" },
          { symbol: "R, H", meaning: "a right angle and the hypotenuse" },
        ],
      },
      authoredExample: {
        prompt:
          "In triangles PQR and XYZ: PQ = 6 cm, \\(\\angle P = 50^\\circ\\), PR = 9 cm, and XZ = 6 cm, \\(\\angle X = 50^\\circ\\), XY = 9 cm. Write the congruence with the vertices in the right order and name the rule.",
        steps: [
          "The \\(50^\\circ\\) angles match, so P matches X.",
          "PQ = 6 cm = XZ, so Q matches Z. PR = 9 cm = XY, so R matches Y.",
          "The equal angle lies between the two equal sides, so the rule is SAS.",
          "Write the vertices in matching order: \\(\\triangle PQR \\cong \\triangle XZY\\).",
        ],
        answer: "\\(\\triangle PQR \\cong \\triangle XZY\\), by SAS",
      },
      selfCheckExample: {
        prompt:
          "In triangles ABC and PQR, \\(\\angle B = \\angle Q = 90^\\circ\\), AC = PR = 13 cm and AB = PQ = 5 cm. Which rule shows they are congruent?",
        steps: [
          "Both are right-angled, the hypotenuses AC and PR are equal, and one more pair of sides is equal.",
          "So the rule is RHS, with A matching P, B matching Q and C matching R.",
        ],
        answer: "RHS: \\(\\triangle ABC \\cong \\triangle PQR\\)",
      },
      practiceSet: [
        { prompt: "All three sides of one triangle equal the three sides of another. Which rule applies?", answer: "SSS" },
        { prompt: "Is 'two sides and an angle not between them' a congruence rule?", answer: "No. SSA is not a rule." },
        { prompt: "If \\(\\triangle LMN \\cong \\triangle RST\\), which side equals MN?", answer: "ST" },
        { prompt: "Two angles and the side between them are equal in two triangles. Which rule applies?", answer: "ASA" },
      ],
      pyqExampleId: "98e9b374-a8a9-4ac3-8d31-613e6a70ac03",
      traps: [
        {
          title: "Right rule, wrong order",
          body: "The papers print the same rule twice with the vertices in two orders, such as \\(\\triangle DBC\\) and \\(\\triangle DCB\\). Match the equal sides or angles first, and only then write the second triangle's letters.",
        },
        {
          title: "RHS needs equal hypotenuses",
          body: "A right angle plus a pair of equal shorter sides is not RHS. When the equal side is an arm of the right angle, look at what else is equal: another pair of angles gives ASA or AAS, and the other arm gives SAS (January 2024).",
        },
        {
          title: "ASA or AAS: where is the side?",
          body: "If the equal side lies between the two equal angles, it is ASA. If it lies opposite one of them, it is AAS.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgesh-quadrilaterals",
      name: "Quadrilaterals and the angle sum of a polygon",
      intuition:
        "A diagonal cuts any quadrilateral into two triangles, so its angles add to two lots of 180°. A parallelogram is then two equal triangles, which is why its opposite sides and opposite angles match.",
      definition:
        "- The angles of a **quadrilateral** add up to \\(360^\\circ\\). A polygon with \\(n\\) sides splits into \\(n-2\\) triangles, so its angles add up to \\((n-2) \\times 180^\\circ\\). The exterior angles of any polygon add up to \\(360^\\circ\\).\n" +
        "- **Parallelogram:** both pairs of opposite sides parallel. Opposite sides are equal, opposite angles are equal, adjacent angles add up to \\(180^\\circ\\), and the **diagonals bisect each other**. A diagonal makes equal alternate angles with each pair of parallel sides.\n" +
        "- A quadrilateral with **one pair of opposite sides both equal and parallel** is a parallelogram.\n" +
        "- **Rhombus:** a parallelogram with all four sides equal. Its diagonals are perpendicular bisectors of each other and bisect its angles.\n" +
        "- **Rectangle:** a parallelogram with every angle \\(90^\\circ\\); its diagonals are equal. A **square** is both a rectangle and a rhombus.\n" +
        "- **Kite:** two pairs of equal sides next to each other. Its diagonals are perpendicular, but they do not bisect each other and are not equal; only one diagonal bisects the angles at its ends.\n" +
        "- **Trapezium:** a quadrilateral with a pair of parallel sides. If its non-parallel sides are equal, it is an **isosceles trapezium**.",
      formula: {
        label: "Angle sum of a polygon",
        latex: "S = (n-2) \\times 180^{\\circ}",
        symbols: [
          { symbol: "n", meaning: "the number of sides" },
          { symbol: "S", meaning: "the sum of the interior angles (360° when n = 4, 540° when n = 5)" },
        ],
      },
      authoredExample: {
        prompt:
          "In parallelogram ABCD, \\(\\angle A = (3x+15^\\circ)\\) and \\(\\angle B = (2x+15^\\circ)\\). Find all four angles.",
        steps: [
          "A and B are adjacent angles, so they add up to \\(180^\\circ\\): \\(5x+30=180\\) and \\(x=30\\).",
          "\\(\\angle A = 90+15=105^\\circ\\) and \\(\\angle B = 60+15=75^\\circ\\).",
          "Opposite angles are equal: \\(\\angle C = \\angle A = 105^\\circ\\) and \\(\\angle D = \\angle B = 75^\\circ\\).",
          "Check: \\(105+75+105+75=360\\).",
        ],
        answer: "\\(\\angle A = \\angle C = 105^\\circ\\), \\(\\angle B = \\angle D = 75^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "The diagonals KM and LN of parallelogram KLMN meet at O. If OK = 3a cm and OM = (a + 8) cm, find a and the length of KM.",
        steps: [
          "The diagonals bisect each other, so O is the midpoint of KM: OK = OM.",
          "\\(3a=a+8\\), so \\(a=4\\), OK = 12 cm and KM = 24 cm.",
        ],
        answer: "a = 4 and KM = 24 cm",
      },
      practiceSet: [
        { prompt: "Find the sum of the interior angles of a hexagon.", answer: "\\(720^\\circ\\)", method: "\\((6-2) \\times 180\\)." },
        { prompt: "Three angles of a quadrilateral are \\(80^\\circ\\), \\(95^\\circ\\) and \\(110^\\circ\\). Find the fourth.", answer: "\\(75^\\circ\\)" },
        {
          prompt: "In rhombus ABCD, \\(\\angle ABC = 70^\\circ\\). Find \\(\\angle BAD\\) and \\(\\angle ABD\\).",
          answer: "\\(\\angle BAD = 110^\\circ\\) and \\(\\angle ABD = 35^\\circ\\)",
          method: "Adjacent angles add to 180°, and diagonal BD bisects angle B.",
        },
        { prompt: "PQRS is a parallelogram with PQ = (2a + 3) cm and RS = 15 cm. Find a.", answer: "a = 6" },
      ],
      pyqExampleId: "d265c984-09c0-40d9-9af1-99924835e155",
      traps: [
        {
          title: "Opposite angles are equal; adjacent angles add to 180°",
          body: "The papers set both. Angles P and R (or Q and S) are opposite, so write P = R. Angles P and Q are next to each other, so write P + Q = 180°. Check which pair the question gives before writing the equation.",
        },
        {
          title: "Halves of the same diagonal",
          body: "'The diagonals bisect each other' means OP = OR and OQ = OS, each pair from one diagonal. Setting OP equal to OQ mixes the two diagonals and gives a wrong option.",
        },
        {
          title: "A kite is not a rhombus",
          body: "A kite's diagonals are perpendicular, but they are not equal and do not bisect each other (August 2023). Diagonals that bisect each other belong to a parallelogram, and a kite with all four sides equal is a rhombus.",
        },
        {
          title: "Name the shape the data prove",
          body: "Angles of 110°, 70°, 110° and 70° make both pairs of opposite angles equal, which proves a parallelogram. It is not a rectangle, because no angle is 90°, and nothing about the sides shows a rhombus or a kite.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgesh-solids",
      name: "Faces, vertices and edges: Euler's formula",
      intuition:
        "Count the flat faces, the corners and the fold lines of a box: 6, 8 and 12. For every solid with flat faces, faces plus corners is always two more than edges.",
      definition:
        "- A **polyhedron** is a solid whose faces are all polygons. Its **faces** (F) are the flat surfaces, its **vertices** (V) the corners and its **edges** (E) the line segments where two faces meet.\n" +
        "- **Euler's formula:** for every polyhedron, \\(F+V-E=2\\).\n" +
        "- A **prism** on an n-sided base has \\(n+2\\) faces, \\(2n\\) vertices and \\(3n\\) edges. A **pyramid** on an n-sided base has \\(n+1\\) faces, \\(n+1\\) vertices and \\(2n\\) edges.\n" +
        "- Cube and cuboid: 6, 8, 12. Triangular prism: 5, 6, 9. Triangular pyramid (tetrahedron): 4, 4, 6. Square pyramid: 5, 5, 8. Pentagonal prism: 7, 10, 15 (faces, vertices, edges).",
      formula: {
        label: "Euler's formula",
        latex: "F + V = E + 2",
        symbols: [
          { symbol: "F", meaning: "number of faces" },
          { symbol: "V", meaning: "number of vertices" },
          { symbol: "E", meaning: "number of edges" },
        ],
      },
      authoredExample: {
        prompt: "A polyhedron has 8 faces and 12 vertices. Find the number of edges, and the value of \\((2E-3F)\\).",
        steps: [
          "Euler's formula: \\(F+V=E+2\\), so \\(8+12=E+2\\).",
          "So \\(E=18\\). (This is a hexagonal prism: 8 faces, 12 vertices, 18 edges.)",
          "\\(2E-3F=36-24=12\\).",
        ],
        answer: "E = 18, and \\(2E-3F=12\\)",
      },
      selfCheckExample: {
        prompt: "Write F, V and E for a square pyramid and check Euler's formula.",
        steps: [
          "A square base and four triangles: F = 5. Four base corners and the top: V = 5. Four base edges and four slant edges: E = 8.",
          "\\(5+5-8=2\\). The formula holds.",
        ],
        answer: "F = 5, V = 5, E = 8, and \\(F+V-E=2\\)",
      },
      practiceSet: [
        { prompt: "How many faces, vertices and edges does a cube have?", answer: "6 faces, 8 vertices, 12 edges" },
        { prompt: "A polyhedron has 6 vertices and 12 edges. How many faces does it have?", answer: "8", method: "\\(F=E+2-V=12+2-6\\)." },
        { prompt: "How many edges does a pentagonal pyramid have?", answer: "10", method: "A pyramid on an n-sided base has \\(2n\\) edges." },
        { prompt: "Can a polyhedron have 10 faces, 15 vertices and 20 edges?", answer: "No, because \\(10+15-20=5\\), not 2." },
      ],
      pyqExampleId: "88c225b9-83af-493b-8176-c859f624c7a2",
      traps: [
        {
          title: "Prism or pyramid?",
          body: "A triangular prism has 5 faces, 6 vertices and 9 edges; a triangular pyramid has 4, 4 and 6. The papers set both (August 2023 and February 2026), and mixing them up makes a wrong statement look true.",
        },
        {
          title: "Match each number to its letter",
          body: "Stems list the counts in different orders (F, E, V or V, E, F) and sometimes rename them x, y and z. Write each number beside its letter before you put them into the expression.",
        },
      ],
    },
  ],
};
