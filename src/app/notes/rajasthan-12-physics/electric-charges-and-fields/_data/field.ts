import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Electric Field and Field Lines",
  oneLineDefinition:
    "The electric field at a point is the force on a small positive test charge divided by that charge, E = F/q₀ in N/C, and field lines are curves whose tangent at each point gives the direction of the field there.",
  whyItMatters:
    "1 question, from 2023: a one-line answer asking for the field lines of a single positive charge. The page also teaches the field of a point charge, which the dipole and Gauss's law pages build on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpef-field-strength",
      name: "The electric field of a point charge",
      intuition:
        "A charge sets up a field in the space round it before any other charge arrives. To measure it, bring in a tiny positive test charge and see how hard it is pushed for each coulomb it carries. Near the source the push is strong; farther away it fades as one over the distance squared.",
      definition:
        "- **Electric field:** \\(\\vec{E} = \\dfrac{\\vec{F}}{q_0}\\), the force per unit positive test charge. SI unit N/C. It is a vector.\n" +
        "- **Field of a point charge Q at distance r:** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}\\).\n" +
        "- It points radially **away** from a positive charge and radially **towards** a negative charge.\n" +
        "- The field does not depend on the test charge: doubling \\(q_0\\) doubles F, so \\(\\dfrac{F}{q_0}\\) stays the same.\n" +
        "- **Several charges:** the field at a point is the vector sum of the fields of each charge alone.",
      formula: {
        label: "Field of a point charge",
        latex: "E = \\frac{F}{q_0} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}",
        symbols: [
          { symbol: "\\(q_0\\)", meaning: "small positive test charge, in coulomb" },
          { symbol: "\\(Q\\)", meaning: "the charge that sets up the field, in coulomb" },
          { symbol: "\\(r\\)", meaning: "distance from Q to the point, in metre" },
        ],
      },
      authoredExample: {
        prompt: "Find the electric field 30 cm from a point charge of \\(+6\\) nC in air, and give its direction.",
        steps: [
          "Given: \\(Q = 6 \\times 10^{-9}\\) C, \\(r = 0.3\\) m.",
          "Formula: \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}\\).",
          "Substitution: \\(E = \\dfrac{9 \\times 10^9 \\times 6 \\times 10^{-9}}{(0.3)^2} = \\dfrac{54}{0.09}\\).",
          "\\(E = 600\\) N/C, pointing radially away from the charge.",
        ],
        answer: "600 N/C, away from the charge",
      },
      selfCheckExample: {
        prompt: "A test charge of \\(4\\ \\mu\\)C placed at a point feels a force of 0.012 N. Find the electric field at that point.",
        steps: ["\\(E = \\dfrac{F}{q_0} = \\dfrac{0.012}{4 \\times 10^{-6}} = 3000\\) N/C."],
        answer: "3000 N/C",
      },
      practiceSet: [
        { prompt: "Write the SI unit of electric field.", answer: "N/C (newton per coulomb)" },
        { prompt: "Which way does the field of a negative point charge point?", answer: "Radially inward, towards the charge" },
        { prompt: "The field 1 m from a point charge is 80 N/C. What is it 2 m from the charge?", answer: "20 N/C" },
      ],
      traps: [
        {
          title: "Field given without its direction",
          body: "E is a vector. A full answer writes the size with its unit and then the direction, such as \"away from the charge\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpef-line-pictures",
      name: "Field lines and how to draw them",
      intuition:
        "Field lines turn an invisible field into a picture. Put a tiny positive charge anywhere on a line and it is pushed along that line, in the direction of the arrow. Where the lines are packed close, the push is strong; where they spread out, it is weak.",
      definition:
        "- **Field line:** a curve drawn so that the tangent to it at each point is in the direction of the net field at that point. An arrow on the line shows which of the two tangent directions it is.\n" +
        "- Lines start on positive charges and end on negative charges. With a single charge they may start or end at infinity.\n" +
        "- In a region with no charge they are continuous curves without breaks.\n" +
        "- Two field lines never cross: at a crossing the field would have two directions at one point.\n" +
        "- Electrostatic field lines do not form closed loops.\n" +
        "- They are close together where the field is strong and far apart where it is weak.",
      table: {
        columns: ["Charge arrangement", "What the field lines look like"],
        rows: [
          { cells: ["A single positive charge", "Straight lines going radially outward from the charge in all directions, arrows pointing away"], noteAmber: "Board 2023 asked for this picture as a one-line answer.", pyqExampleId: "b4d371c1-37e6-46a3-aab8-d23f3a26e591" },
          { cells: ["A single negative charge", "Straight lines coming radially inward from all directions, arrows pointing towards the charge"] },
          { cells: ["Two equal positive charges", "Lines leave both charges and bend away from each other; midway between them no line passes, as the field there is zero"] },
          { cells: ["Equal positive and negative charges (a dipole)", "Lines leave the positive charge and curve round to end on the negative charge"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can two electric field lines never cross each other?", answer: "A field has only one direction at any point, and a crossing would give it two tangents there" },
        { prompt: "What do field lines drawn close together tell you?", answer: "The field there is strong" },
        { prompt: "Can electrostatic field lines form closed loops?", answer: "No. They begin on positive charges and end on negative charges" },
      ],
      pyqExampleId: "b4d371c1-37e6-46a3-aab8-d23f3a26e591",
      traps: [
        {
          title: "Arrows drawn the wrong way",
          body: "Lines point AWAY from a positive charge and TOWARDS a negative one. A sketch with the right lines and the wrong arrows shows the field of the opposite charge.",
        },
        {
          title: "Lines with no arrows",
          body: "A tangent alone gives two possible directions. Put an arrow on every line, or the picture does not show the field.",
        },
        {
          title: "Closed loops belong to magnets",
          body: "Magnetic field lines form closed loops; electrostatic field lines never do. They run from a positive charge to a negative charge, or to infinity.",
        },
      ],
    },
  ],
};
