import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_TR_TRIANGLE_NOTE: SubtopicNote = {
  subtopicName: "Triangles",
  title: "Triangles",
  oneLineDefinition:
    "A triangle's angles add up to 180°, an exterior angle equals the two far interior angles, a right triangle obeys Pythagoras' theorem, and two triangles are congruent by SSS, SAS, ASA, AAS or RHS.",
  whyItMatters:
    "All seven questions of the chapter are on this page: three use Pythagoras' theorem (a rectangle's diagonal, a missing member of a triplet, a walk east, north and west), two find an angle from a figure, one asks which lines of a triangle meet at a point, and one names a congruence rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9trtr-pythagoras",
      name: "Pythagoras' theorem",
      intuition:
        "Build squares on the three sides of a right triangle: the two small squares together exactly fill the big one on the longest side, the hypotenuse. Any problem with a right angle hidden in it (a rectangle's diagonal, a ladder on a wall, a walk north then east) uses this.",
      definition:
        "- In a right triangle, **hypotenuse² = base² + height²**; the hypotenuse is opposite the right angle and is the longest side.\n" +
        "- A **rectangle's diagonal** = √(l² + b²).\n" +
        "- For a **walk**, first cancel the opposite moves (east against west, north against south), then use Pythagoras on what is left.\n" +
        "- A missing shorter side: **a² = c² − b² = (c − b)(c + b)**.\n" +
        "- Common triplets: 3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25, and their multiples.",
      formula: {
        label: "Pythagoras",
        latex: "c^2 = a^2 + b^2",
        symbols: [
          { symbol: "c", meaning: "the hypotenuse" },
          { symbol: "a, b", meaning: "the two sides at the right angle" },
        ],
      },
      authoredExample: {
        prompt: "A boy walks 5 km north, 9 km east and then 17 km south. How far is he from the start?",
        steps: [
          "North 5 and south 17 leave 12 km south; the 9 km east stays as it is.",
          "Distance \\(= \\sqrt{12^2 + 9^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15\\) km.",
        ],
        answer: "15 km",
      },
      selfCheckExample: {
        prompt: "Find the diagonal of a rectangle 5 cm by 12 cm.",
        steps: ["\\(\\sqrt{25 + 144} = \\sqrt{169}\\)."],
        answer: "13 cm",
      },
      practiceSet: [
        { prompt: "Find x if (x, 40, 41) is a Pythagorean triplet.", answer: "x² = 1 × 81, x = 9" },
        { prompt: "A 10 m ladder reaches 8 m up a wall. How far is its foot from the wall?", answer: "6 m" },
        { prompt: "Find the diagonal of a square of side 7 cm.", answer: "7√2 cm" },
        { prompt: "A man walks 6 km west, 8 km south and 12 km east. How far is he from the start?", answer: "6 km east and 8 km south: 10 km" },
      ],
      pyqExampleId: "b9848cee-3159-4873-b5d3-366a92c747c8",
      traps: [
        {
          title: "Adding instead of subtracting for a shorter side",
          body: "If the hypotenuse is 13 and one side is 5, the other side is √(169 − 25) = 12, not √(169 + 25).",
        },
        {
          title: "Adding every leg of a walk",
          body: "Displacement is the straight-line distance from the start. 4 km east then 4 km west is 0 km away, not 8 km.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9trtr-angles",
      name: "Angle sum and exterior angles",
      intuition:
        "Tear off the three corners of a paper triangle and put them side by side: they make a straight line, 180°. Extend one side and the outside angle you make, together with the inside angle next to it, is also a straight line, so the outside angle equals the other two inside angles.",
      definition:
        "- **Angle sum**: ∠A + ∠B + ∠C = 180°.\n" +
        "- **Exterior angle** = the sum of the two **interior opposite** angles.\n" +
        "- An exterior angle and the interior angle next to it add to 180°.\n" +
        "- If two angle **bisectors** of ∠B and ∠C meet at O, then **∠BOC = 90° + ½∠A**.",
      formula: {
        label: "Exterior angle and bisectors",
        latex: "\\text{exterior angle} = \\text{sum of the two interior opposite angles} \\qquad \\angle BOC = 90^\\circ + \\tfrac{1}{2}\\angle A",
        symbols: [
          { symbol: "O", meaning: "where the bisectors of ∠B and ∠C meet" },
        ],
      },
      authoredExample: {
        prompt: "In triangle PQR the bisectors of ∠Q and ∠R meet at O, and ∠QOR = 115°. Find ∠P.",
        steps: [
          "In triangle QOR, \\(\\frac{1}{2}\\angle Q + \\frac{1}{2}\\angle R = 180^\\circ - 115^\\circ = 65^\\circ\\).",
          "So \\(\\angle Q + \\angle R = 130^\\circ\\) and \\(\\angle P = 180^\\circ - 130^\\circ = 50^\\circ\\).",
          "Check with the rule: \\(90^\\circ + \\frac{1}{2}(50^\\circ) = 115^\\circ\\).",
        ],
        answer: "50°",
      },
      selfCheckExample: {
        prompt: "Two interior angles of a triangle are 45° and 65°. Find the exterior angle at the third corner.",
        steps: ["Exterior angle = sum of the two interior opposite angles."],
        answer: "110°",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are 48° and 77°. Find the third.", answer: "55°" },
        { prompt: "An exterior angle of a triangle is 125° and one interior opposite angle is 60°. Find the other.", answer: "65°" },
        { prompt: "The bisectors of ∠B and ∠C meet at O and ∠A = 70°. Find ∠BOC.", answer: "125°" },
        { prompt: "The exterior angles at two corners are 100° and 140°. Find the third interior angle.", answer: "Interior 80° and 40°, so 60°" },
      ],
      pyqExampleId: "a01915c2-8fd9-4cb9-bf81-80e68676c368",
      traps: [
        {
          title: "Adding the angle next to the exterior angle",
          body: "The exterior angle equals the two angles FAR from it. The interior angle beside it is its supplement, not part of the sum.",
        },
        {
          title: "Forgetting the halves at a bisector",
          body: "When OB and OC bisect ∠B and ∠C, the triangle BOC holds only HALF of each. Double what is left before finding ∠A.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9trtr-centres",
      name: "Lines that meet in a triangle, and congruence rules",
      intuition:
        "Each kind of special line in a triangle (medians, angle bisectors, perpendicular bisectors, altitudes) comes in threes, and each three always meet at one point with its own name. Congruence rules tell you which three facts are enough to make two triangles exactly the same.",
      definition:
        "- **Concurrent** lines meet at one point. All four sets of three lines in a triangle are concurrent.\n" +
        "- The **centroid** divides each median in the ratio **2 : 1** from the corner.\n" +
        "- In a right triangle the **circumcentre** is the **midpoint of the hypotenuse**.\n" +
        "- Congruence rules: **SSS**, **SAS** (the angle must be **between** the two sides), **ASA**, **AAS**, **RHS** (right angle, hypotenuse, side). **SSA and AAA do not prove congruence.**",
      table: {
        columns: ["Three lines", "Meet at", "Special fact"],
        rows: [
          { cells: ["Medians", "Centroid", "Divides each median 2 : 1"] },
          { cells: ["Angle bisectors", "Incentre", "Centre of the circle inside, touching all sides"] },
          { cells: ["Perpendicular bisectors of the sides", "Circumcentre", "Centre of the circle through the corners"] },
          { cells: ["Altitudes", "Orthocentre", "At the right-angle corner in a right triangle"] },
        ],
      },
      selfCheckExample: {
        prompt: "At which point do the medians of a triangle meet?",
        steps: ["Read the first row."],
        answer: "The centroid",
      },
      practiceSet: [
        { prompt: "A median is 12 cm long. How far is the centroid from the corner on it?", answer: "8 cm (2 parts of 3)" },
        { prompt: "Triangles PQR and XYZ have PQ = XY, ∠Q = ∠Y and ∠R = ∠Z. Which rule makes them congruent?", answer: "AAS" },
        { prompt: "Where is the orthocentre of a right triangle?", answer: "At the corner with the right angle" },
        { prompt: "A right triangle has hypotenuse 10 cm. What is the radius of the circle through its corners?", answer: "5 cm" },
      ],
      pyqExampleId: "9d9d9726-24e1-4e0a-8fe7-6cd5f4beb78f",
      traps: [
        {
          title: "Taking any angle for SAS",
          body: "Two equal sides and an angle NOT between them (SSA) does not prove congruence. SAS needs the angle where the two sides meet.",
        },
        {
          title: "Reading 2 : 1 from the wrong end",
          body: "The centroid is two parts from the corner and one part from the side's midpoint.",
        },
      ],
    },
  ],
};
