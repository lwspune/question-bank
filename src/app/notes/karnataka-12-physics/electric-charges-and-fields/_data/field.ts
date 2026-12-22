import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Electric Field of Point Charges and Electric Field Lines",
  oneLineDefinition:
    "The electric field at a point is the force on a unit positive charge placed there, E = F/q; a point charge Q makes a field of size Q/(4πε₀r²), and field lines draw this field, the tangent to a line giving its direction.",
  whyItMatters:
    "4 questions. Three ask the properties of electric field lines: three properties in 2024 and again in 2025 (3 marks each), and two in 2026 Exam 1 (2 marks). The fourth is the 2024 numerical of 5 marks: the field at the midpoint between two unlike charges, then the force on a charge placed there.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-point-field",
      name: "Field of a point charge and of two charges",
      intuition:
        "A charge changes the space around it, so another charge placed nearby feels a force. The field tells you that force for each coulomb placed at the point. Once you know the field, the force on any charge q there is simply qE.",
      definition:
        "- **Electric field:** \\(\\vec{E} = \\dfrac{\\vec{F}}{q}\\), the force per unit positive test charge. It is a vector; SI unit N C⁻¹ (the same as V m⁻¹).\n" +
        "- **Field of a point charge Q:** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}\\), radially outward for positive Q and inward for negative Q. Here r is the distance from Q to the point.\n" +
        "- **Several charges:** the field at a point is the vector sum of the fields of each charge (superposition).\n" +
        "- **Force from a field:** \\(\\vec{F} = q\\vec{E}\\). A positive charge is pushed along the field, an electron against it.\n" +
        "- **On the line between two charges:** for unlike charges both fields point towards the negative charge, so their sizes add; for like charges they point opposite ways, so they subtract.",
      formula: {
        label: "Field of a point charge, and force in a field",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{Q}{r^2}, \\qquad \\vec{F} = q\\vec{E}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "the charge making the field" },
          { symbol: "\\(r\\)", meaning: "distance from Q to the point, in metre" },
          { symbol: "\\(q\\)", meaning: "the charge placed in the field" },
        ],
      },
      authoredExample: {
        prompt: "Point charges of +4 nC and +1 nC are 0.9 m apart in air. Find the point on the line joining them where the electric field is zero.",
        steps: [
          "Given: \\(q_1 = 4 \\times 10^{-9}\\) C, \\(q_2 = 1 \\times 10^{-9}\\) C, 0.9 m apart. Both are positive, so between them their fields point opposite ways and can cancel.",
          "Let the point be x from the 4 nC charge. Condition: \\(\\dfrac{9 \\times 10^9 \\, q_1}{x^2} = \\dfrac{9 \\times 10^9 \\, q_2}{(0.9-x)^2}\\).",
          "\\(\\dfrac{x}{0.9-x} = \\sqrt{\\dfrac{4}{1}} = 2\\), so \\(x = 1.8-2x\\) and \\(x = 0.6\\) m.",
          "Check: \\(\\dfrac{9 \\times 10^9 \\times 4 \\times 10^{-9}}{(0.6)^2} = 100\\) N/C and \\(\\dfrac{9 \\times 10^9 \\times 1 \\times 10^{-9}}{(0.3)^2} = 100\\) N/C, equal and opposite.",
        ],
        answer: "0.6 m from the 4 nC charge (0.3 m from the 1 nC charge)",
      },
      selfCheckExample: {
        prompt: "Find the electric field 0.3 m from a point charge of +5 nC in air, and the force on a charge of \\(4\\ \\mu\\)C placed there.",
        steps: [
          "\\(E = \\dfrac{9 \\times 10^9 \\times 5 \\times 10^{-9}}{(0.3)^2} = \\dfrac{45}{0.09} = 500\\) N/C, directed away from the charge.",
          "\\(F = qE = 4 \\times 10^{-6} \\times 500 = 2 \\times 10^{-3}\\) N.",
        ],
        answer: "500 N/C; 2 × 10⁻³ N",
      },
      practiceSet: [
        { prompt: "A charge of \\(3\\ \\mu\\)C feels a force of 0.6 N at a point. Find the electric field there.", answer: "2 × 10⁵ N/C" },
        { prompt: "An electron is placed in a uniform field of \\(1.5 \\times 10^4\\) N/C. Find the force on it and its direction.", answer: "2.4 × 10⁻¹⁵ N, opposite to the field" },
        { prompt: "Write the SI unit of electric field.", answer: "N C⁻¹ (newton per coulomb), the same as V m⁻¹" },
      ],
      pyqExampleId: "335cba78-37e9-4cbe-b72b-c296eddf32a2",
      traps: [
        {
          title: "Subtracting fields that add",
          body: "Between two UNLIKE charges both fields point towards the negative charge, so their sizes add. Subtracting them, as you would for like charges, is the most common slip in this numerical.",
        },
        {
          title: "Using the whole gap as r",
          body: "The r in kQ/r² is the distance from that charge to the point, not the gap between the two charges. At the midpoint it is half the gap.",
        },
        {
          title: "A field with no direction",
          body: "Field and force are vectors. End the answer with the direction, for example \"towards the negative charge\", not with the size alone.",
        },
        {
          title: "Milli read as micro",
          body: "1 mC is 10⁻³ C and 1 μC is 10⁻⁶ C. Reading one as the other makes the force a thousand times wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapef-field-lines",
      name: "Electric field lines and their properties",
      intuition:
        "A field line is a curve drawn so that, at every point on it, the field points along the line. Faraday used them to picture a field without any equations. Where the lines bunch together the field is strong; where they spread apart it is weak.",
      definition:
        "- **Field line:** a curve whose tangent at each point gives the direction of the net field at that point; an arrow on it shows which way.\n" +
        "- Lines fill three-dimensional space; a page shows them in one plane.\n" +
        "- A single positive charge sends lines straight out in all directions; a single negative charge takes them straight in.\n" +
        "- The number of lines crossing a unit area held at right angles to them measures the field: closer lines, stronger field.",
      table: {
        columns: ["Property", "Reason or detail"],
        rows: [
          {
            cells: ["Lines start on positive charges and end on negative charges", "With a single charge they start or end at infinity"],
            noteAmber: "Asked in 2024 and 2025 (three properties, 3 marks) and in 2026 Exam 1 (two properties, 2 marks).",
            pyqExampleId: "2d337555-01ac-40d6-a44e-c6caba171ffc",
          },
          { cells: ["In a charge-free region lines are continuous curves", "They have no breaks where there is no charge"] },
          { cells: ["Two field lines never cross each other", "At a crossing the field would have two directions at one point, which is impossible"] },
          { cells: ["Electrostatic field lines form no closed loops", "The electrostatic field is conservative"] },
          { cells: ["The tangent to a line gives the direction of the field", "The arrow on the line shows which way the field points"] },
          { cells: ["Lines are crowded where the field is strong", "They spread apart where the field is weak"] },
        ],
      },
      practiceSet: [
        { prompt: "A student draws two electric field lines crossing at a point P. What is wrong with the drawing?", answer: "At P the field would have two directions, which cannot happen; field lines never cross" },
        { prompt: "Where is an electric field stronger: where its lines are close together or where they are far apart?", answer: "Where they are close together" },
        { prompt: "Describe the field lines of a single negative point charge.", answer: "Straight radial lines coming in from infinity and ending on the charge" },
      ],
      pyqExampleId: "2d337555-01ac-40d6-a44e-c6caba171ffc",
      traps: [
        {
          title: "A property in two words",
          body: "Write each property as a full sentence. \"Never cross\" does not say what never crosses; \"two electric field lines never cross each other\" does, and adding the reason makes it complete.",
        },
        {
          title: "Closed loops",
          body: "Electrostatic field lines never form closed loops; magnetic field lines always do. Carrying the magnetic fact into this chapter is a frequent slip.",
        },
        {
          title: "A field line is not a path",
          body: "A field line gives the direction of the force at each point, not the path a released charge must follow. Where the line curves, a moving charge can leave it.",
        },
      ],
    },
  ],
};
