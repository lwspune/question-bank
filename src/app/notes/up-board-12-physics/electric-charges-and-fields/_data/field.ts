import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Field Lines",
  title: "Electric Field and Field Lines",
  oneLineDefinition:
    "The electric field is the force on a unit positive charge, field lines show its direction and strength, and a charge in a uniform field moves with constant acceleration qE/m.",
  whyItMatters:
    "8 questions, from the 2023, 2024 and 2026 papers. The units and dimensions of the field come three times: show that N/C and V/m measure the same quantity (2023, 2024) and pick its dimensions (2026). Two short answers in 2026 ask why field lines never cross. The rest is motion in a uniform field: the acceleration of an electron (2023), the speed after a distance d from rest (2023), and the forces on a proton, an electron and an alpha particle (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-field-point",
      name: "Electric field and its units",
      intuition:
        "A charge changes the space around it, so that any other charge placed there feels a force. To describe that change without caring about the test charge, divide the force by the test charge: what is left is the field, a property of the place.",
      definition:
        "- **Electric field intensity** at a point: the force on a unit positive test charge placed there, \\(\\vec{E} = \\dfrac{\\vec{F}}{q_0}\\). It is a vector, along the force on a positive charge.\n" +
        "- **Point charge Q:** \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{|Q|}{r^2}\\), pointing away from a positive Q and towards a negative Q.\n" +
        "- **Units:** N C⁻¹ from \\(E = F/q\\), and V m⁻¹ from \\(E = V/d\\). They are the same unit: 1 V m⁻¹ = 1 J C⁻¹ m⁻¹ = 1 N m C⁻¹ m⁻¹ = 1 N C⁻¹.\n" +
        "- **Dimensions:** \\([E] = \\dfrac{[\\text{M L T}^{-2}]}{[\\text{A T}]} = [\\text{M L T}^{-3}\\text{A}^{-1}]\\).\n" +
        "- **Several charges:** the field at a point is the vector sum of the fields of the separate charges.",
      formula: {
        label: "Electric field",
        latex: "\\vec{E} = \\frac{\\vec{F}}{q_0}, \\qquad E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|Q|}{r^{2}}",
      },
      authoredExample: {
        prompt: "Find the electric field 20 cm from a point charge of \\(+8\\ \\text{nC}\\), and the force it would exert on a charge of \\(-3\\ \\mu\\text{C}\\) placed there.",
        steps: [
          "\\(E = 9 \\times 10^9 \\times \\dfrac{8 \\times 10^{-9}}{(0.2)^2} = \\dfrac{72}{0.04} = 1800\\) N/C, pointing away from the charge.",
          "\\(F = qE = 3 \\times 10^{-6} \\times 1800 = 5.4 \\times 10^{-3}\\) N.",
          "The charge is negative, so the force is opposite to the field: towards the +8 nC charge.",
        ],
        answer: "1800 N/C; 5.4 × 10⁻³ N towards the charge",
      },
      selfCheckExample: {
        prompt: "A charge of 2 μC placed at a point feels a force of 0.01 N. Find the field there.",
        steps: ["\\(E = \\dfrac{F}{q} = \\dfrac{0.01}{2 \\times 10^{-6}} = 5000\\) N/C."],
        answer: "5000 N/C",
      },
      practiceSet: [
        { prompt: "Give two units of electric field intensity.", answer: "N/C and V/m" },
        { prompt: "What are the dimensions of electric field?", answer: "[M L T⁻³ A⁻¹]" },
        { prompt: "Which way does the field of a negative charge point?", answer: "Towards the charge" },
      ],
      pyqExampleId: "51bcb473-bf0a-430f-9faf-c377e79be659",
      traps: [
        {
          title: "Dimensions with T⁻²",
          body: "Force carries T⁻², and dividing by charge (A T) adds another T⁻¹. The field is [M L T⁻³ A⁻¹], not [M L T⁻² A⁻¹].",
        },
        {
          title: "Showing the units equal by name only",
          body: "To show N/C = V/m, write the steps: V = J/C and J = N m, so V/m = N m/(C m) = N/C. A bare \"both are units of field\" gets one mark at most.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppef-field-lines",
      name: "Electric field lines and their properties",
      intuition:
        "Field lines are a picture of the field: draw a curve so that its tangent everywhere points along the field. Where the lines crowd together the field is strong; where they spread out it is weak.",
      definition:
        "- **Electric field line:** a curve drawn so that the tangent at every point gives the direction of the field there.\n" +
        "- The number of lines crossing unit area at right angles is proportional to the strength of the field.\n" +
        "- Field lines are a picture, not real objects; their properties follow from the nature of the field.",
      table: {
        columns: ["Property", "Reason or meaning"],
        rows: [
          { cells: ["Start on positive charges and end on negative charges", "A single charge's lines go to or come from infinity"] },
          { cells: ["The tangent at a point gives the direction of the field there", "This is how a field line is defined"] },
          {
            cells: ["Two field lines never cross", "At a crossing there would be two tangents, so two directions of the field at one point, which is impossible"],
            pyqExampleId: "c0ee5cf7-6d76-4f2a-8537-fe440580039e",
            noteAmber: "UP Board 2026 asked this twice: why lines do not cross, and what a crossing would mean.",
          },
          { cells: ["Lines are close where the field is strong", "The number of lines through unit area is proportional to the field"] },
          { cells: ["Lines never form closed loops", "The electrostatic field is conservative"] },
          { cells: ["Lines meet a conductor's surface at right angles", "There is no field along the surface of a conductor in equilibrium"] },
          { cells: ["Parallel, equally spaced lines", "A uniform field, as between two oppositely charged plates"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do two electric field lines never intersect?", answer: "There would be two directions of the field at one point" },
        { prompt: "What do equally spaced parallel field lines show?", answer: "A uniform field" },
        { prompt: "Can an electrostatic field line be a closed loop?", answer: "No" },
      ],
      pyqExampleId: "c0ee5cf7-6d76-4f2a-8537-fe440580039e",
      traps: [
        {
          title: "Saying lines cross where fields add",
          body: "Two charges' fields add to ONE resultant at each point, so the combined picture still has one line through each point. Lines of the total field never cross.",
        },
        {
          title: "Taking a field line as the path of a charge",
          body: "A field line gives the direction of the force, not of the velocity. A charge thrown sideways does not follow a curved field line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-field-motion",
      name: "A charged particle in a uniform field",
      intuition:
        "A uniform field gives a charge a constant force qE, so a constant acceleration qE/m. That is the motion you already know from gravity: start from rest and the speed grows as the square root of the distance covered.",
      definition:
        "- **Force:** \\(F = qE\\), along \\(\\vec{E}\\) for a positive charge and opposite for a negative one.\n" +
        "- **Acceleration:** \\(a = \\dfrac{qE}{m}\\). It is constant, so the equations of uniform acceleration apply.\n" +
        "- **From rest through a distance d:** \\(v^2 = 2ad\\), so \\(v = \\sqrt{\\dfrac{2qEd}{m}}\\). The gain in kinetic energy is \\(qEd\\).\n" +
        "- **Same field, different particles:** the force depends only on the size of the charge. A proton and an electron feel equal forces (opposite in direction); an alpha particle (charge 2e) feels twice as much.\n" +
        "- The acceleration depends on q/m, so an electron accelerates about 1836 times more than a proton.",
      formula: {
        label: "Charge in a uniform field",
        latex: "a = \\frac{qE}{m}, \\qquad v = \\sqrt{\\frac{2qEd}{m}}",
      },
      authoredExample: {
        prompt:
          "A proton starts from rest in a uniform field of \\(2 \\times 10^4\\) N/C. Find its acceleration and its speed after it has moved 5 cm. (\\(m_p = 1.6 \\times 10^{-27}\\) kg.)",
        steps: [
          "\\(a = \\dfrac{qE}{m} = \\dfrac{1.6 \\times 10^{-19} \\times 2 \\times 10^4}{1.6 \\times 10^{-27}} = 2 \\times 10^{12}\\) m/s².",
          "\\(v = \\sqrt{2ad} = \\sqrt{2 \\times 2 \\times 10^{12} \\times 0.05} = \\sqrt{2 \\times 10^{11}} = 4.5 \\times 10^5\\) m/s.",
        ],
        answer: "2 × 10¹² m/s²; 4.5 × 10⁵ m/s",
      },
      selfCheckExample: {
        prompt: "In the same field, how does the force on an alpha particle compare with the force on a proton?",
        steps: ["The alpha particle has charge 2e, so \\(F = 2eE\\): twice the force on the proton."],
        answer: "Twice as large",
      },
      practiceSet: [
        { prompt: "What is the acceleration of an electron in a field E?", answer: "eE/m" },
        { prompt: "A charge q moves a distance d from rest in a field E. What kinetic energy does it gain?", answer: "qEd" },
      ],
      pyqExampleId: "48c2c785-8ca6-4a58-8ce7-3c1da2dcaf66",
      traps: [
        {
          title: "Equal force taken as equal acceleration",
          body: "A proton and an electron feel forces of the same size, but the electron is about 1836 times lighter, so its acceleration is about 1836 times larger.",
        },
        {
          title: "Using the mass in the force",
          body: "The force is qE; the mass appears only in the acceleration. An alpha particle's force is 2eE whatever its mass.",
        },
      ],
    },
  ],
};
