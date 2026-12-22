import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MM_MAGNET_NOTE: SubtopicNote = {
  subtopicName: "The Bar Magnet",
  title: "The Bar Magnet",
  oneLineDefinition:
    "A bar magnet behaves as a magnetic dipole of moment m, pointing from its south pole to its north pole; its field lines show the field's direction by their tangent, and in a uniform field B it feels a turning effect mB sin θ and has potential energy −mB cos θ.",
  whyItMatters:
    "5 questions, all from Rajasthan Board papers: the resultant moment of two magnets at an angle, with why soft iron suits an electromagnet (2020, a 2-mark answer), an MCQ on the potential energy of a magnet in a field, the formula for the torque on a compass needle and a figure of field lines drawn wrongly (all 2025), and a blank on what the tangent to a field line shows (2026). Almost all of it is one line or one word, so learn the formulas and the field-line rules exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpmm-line-picture",
      name: "What the field lines of a bar magnet tell you",
      intuition:
        "Field lines are a map of the field drawn on paper. A map is only useful if it follows fixed rules, so that anyone can read it the same way. Four rules make the map of a magnet readable, and the paper asks them one at a time.",
      definition:
        "- Outside the magnet the lines leave the N pole and reach the S pole; inside the magnet they run from S back to N, so every line is a **continuous closed loop**.\n" +
        "- The direction of B at any point is along the **tangent** to the line through that point.\n" +
        "- The more lines that cross a unit area, the **stronger** the field there.\n" +
        "- Two lines **never intersect**: the field at one point has only one direction.\n" +
        "- NCERT avoids the old name lines of force, because magnetic lines do not give the direction of the force on a moving charge.\n" +
        "- When the paper shows a figure and asks what is wrong, check the four rules one by one: crossing lines, lines that stop at a pole, or lines that start in empty space.",
      table: {
        columns: ["Rule", "What it means"],
        rows: [
          {
            cells: ["Tangent at a point", "Gives the direction of the net magnetic field B there"],
            noteAmber: "Board 2026 asked this as a fill in the blank: the answer is magnetic field.",
          },
          { cells: ["Closeness of the lines", "Gives the strength of B: crowded lines mean a stronger field"] },
          {
            cells: ["Lines never cross", "At a crossing the field would point two ways at once, which cannot happen"],
            noteAmber: "Board 2025 showed field lines that cross each other and asked what was wrong.",
          },
          { cells: ["Closed loops", "No line starts or ends anywhere, because there is no isolated pole"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is the field of a bar magnet strongest, and how does the field-line picture show it?", answer: "Near the poles: the lines are crowded together there." },
        { prompt: "Inside a bar magnet, which way do its field lines run?", answer: "From the south pole to the north pole, closing the loop." },
        { prompt: "Why are magnetic field lines not called lines of force?", answer: "They do not show the direction of the force on a moving charge, so the name would mislead." },
      ],
      pyqExampleId: "414cfe93-4b7e-4ee0-9087-0213a5b3102f",
      traps: [
        {
          title: "Writing force in the blank",
          body: "The tangent gives the direction of the magnetic FIELD B, not of the force on a moving charge. That force is at right angles to B.",
        },
        {
          title: "Spotting only one fault in a figure",
          body: "A wrongly drawn figure can break more than one rule. Name each fault you see (lines crossing, a line ending at a pole) and give the reason for each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmm-turning-effect",
      name: "Torque and potential energy of a magnet in a uniform field",
      intuition:
        "A compass needle nudged off north swings back and forth before it settles. The field does not drag the needle along; it only twists it back towards the field direction. That twist is the torque, and the stored energy is least when the needle points along the field.",
      definition:
        "- **Magnetic moment** m: a vector along the axis, from the S pole to the N pole. Unit A m², also written J T⁻¹.\n" +
        "- **Torque:** \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\), in magnitude \\(\\tau = mB\\sin\\theta\\), θ the angle between \\(\\vec{m}\\) and \\(\\vec{B}\\). It is a restoring torque: it turns m back towards B.\n" +
        "- The net force in a uniform field is zero; only a torque acts.\n" +
        "- **Potential energy:** \\(U_m = -\\vec{m} \\cdot \\vec{B} = -mB\\cos\\theta\\), with U = 0 chosen at θ = 90°.\n" +
        "- **Stable equilibrium** at θ = 0°: U is least, \\(-mB\\). **Unstable equilibrium** at θ = 180°: U is greatest, \\(+mB\\). The torque is zero in both.\n" +
        "- Work done to turn the magnet from \\(\\theta_1\\) to \\(\\theta_2\\): \\(W = U_2 - U_1 = mB(\\cos\\theta_1 - \\cos\\theta_2)\\).",
      formula: {
        label: "Magnet in a uniform field",
        latex: "\\tau = mB\\sin\\theta, \\qquad U_m = -mB\\cos\\theta",
        symbols: [
          { symbol: "\\(m\\)", meaning: "magnetic moment, from S pole to N pole" },
          { symbol: "\\(B\\)", meaning: "the uniform magnetic field" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the moment and the field" },
        ],
      },
      authoredExample: {
        prompt:
          "A bar magnet of magnetic moment 0.6 A m² is held at 60° to a uniform field of 0.25 T. Find the torque on it and its potential energy. How much work turns it from the field direction to the opposite direction?",
        steps: [
          "Given: \\(m = 0.6\\) A m², \\(B = 0.25\\) T, \\(\\theta = 60^\\circ\\). So \\(mB = 0.15\\) J.",
          "Torque: \\(\\tau = mB\\sin 60^\\circ = 0.15 \\times 0.866 = 0.13\\) N m.",
          "Energy: \\(U_m = -mB\\cos 60^\\circ = -0.15 \\times 0.5 = -0.075\\) J.",
          "Work from 0° to 180°: \\(W = mB(\\cos 0^\\circ - \\cos 180^\\circ) = 0.15 \\times 2 = 0.30\\) J.",
        ],
        answer: "τ = 0.13 N m; U = −0.075 J; W = 0.30 J",
      },
      selfCheckExample: {
        prompt:
          "A compass needle of moment 1.2 J T⁻¹ sits in a field of 0.05 T. Find the torque on it when it is at right angles to the field, and its potential energy when it points along the field.",
        steps: [
          "At 90°: \\(\\tau = mB = 1.2 \\times 0.05 = 0.06\\) N m.",
          "At 0°: \\(U_m = -mB\\cos 0^\\circ = -0.06\\) J, the stable position.",
        ],
        answer: "0.06 N m; −0.06 J",
      },
      practiceSet: [
        { prompt: "At what angle to the field is the torque on a magnet greatest?", answer: "At 90°, where τ = mB." },
        { prompt: "Name the position of stable equilibrium of a magnet in a uniform field.", answer: "Moment along the field (θ = 0°), where the potential energy is least, −mB." },
        { prompt: "Write the SI unit of magnetic moment in two ways.", answer: "A m² or J T⁻¹." },
      ],
      pyqExampleId: "a9e43657-f68d-4482-80b4-36943586f6c9",
      traps: [
        {
          title: "Swapping sin and cos",
          body: "Torque goes with \\(\\sin\\theta\\) (zero along the field); energy goes with \\(-\\cos\\theta\\) (least along the field). An MCQ will offer \\(-mB\\sin\\theta\\) as a wrong choice.",
        },
        {
          title: "Dropping the minus sign in U",
          body: "\\(U_m = -mB\\cos\\theta\\). Without the minus sign the stable position would have the greatest energy, which is backwards.",
        },
        {
          title: "Moment written as m · B",
          body: "Torque is a cross product, \\(\\vec{m} \\times \\vec{B}\\); energy uses the dot product. Write the cross sign in the vector form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmm-adding-moments",
      name: "Adding the moments of two magnets",
      intuition:
        "Magnetic moment has a size and a direction, just like a force. So two magnets joined at an angle act like one magnet whose moment is the arrow you get by joining their two arrows head to tail.",
      definition:
        "- Magnetic moments add as **vectors**, by the parallelogram law.\n" +
        "- Two moments \\(M_1\\) and \\(M_2\\) at angle θ give a resultant \\(M = \\sqrt{M_1^2 + M_2^2 + 2M_1M_2\\cos\\theta}\\).\n" +
        "- Its direction makes angle α with \\(M_1\\), where \\(\\tan\\alpha = \\dfrac{M_2\\sin\\theta}{M_1 + M_2\\cos\\theta}\\).\n" +
        "- Like poles together (θ = 0°): \\(M = M_1 + M_2\\). Opposite (θ = 180°): \\(M = |M_1 - M_2|\\).\n" +
        "- 2020 asked this on the old RBSE syllabus with a second part on soft iron. **Soft iron** is a soft ferromagnet: a small current magnetises it strongly, and it loses the magnetism as soon as the current stops, so the electromagnet can be switched on and off.",
      formula: {
        label: "Resultant of two magnetic moments",
        latex: "M = \\sqrt{M_1^2 + M_2^2 + 2M_1M_2\\cos\\theta}",
        symbols: [
          { symbol: "\\(M_1, M_2\\)", meaning: "the two magnetic moments" },
          { symbol: "\\(\\theta\\)", meaning: "angle between them" },
        ],
      },
      authoredExample: {
        prompt:
          "Two bar magnets of moments 2 A m² and 3 A m² are fixed with their axes at 60° to each other. Find the resultant magnetic moment.",
        steps: [
          "Given: \\(M_1 = 2\\) A m², \\(M_2 = 3\\) A m², \\(\\theta = 60^\\circ\\).",
          "\\(M^2 = 2^2 + 3^2 + 2 \\times 2 \\times 3 \\times \\cos 60^\\circ = 4 + 9 + 6 = 19\\).",
          "\\(M = \\sqrt{19} = 4.36\\) A m².",
        ],
        answer: "M = 4.36 A m²",
      },
      selfCheckExample: {
        prompt: "Two magnets, each of moment 0.8 A m², are joined with their axes at 120°. Find the resultant moment.",
        steps: [
          "\\(M^2 = 0.64 + 0.64 + 2 \\times 0.64 \\times \\cos 120^\\circ = 1.28 - 0.64 = 0.64\\).",
          "\\(M = 0.8\\) A m², equal to either one.",
        ],
        answer: "0.8 A m²",
      },
      practiceSet: [
        { prompt: "Two magnets of moments 5 A m² and 2 A m² are placed with their axes in line, north poles pointing the same way. Find the resultant moment.", answer: "7 A m²." },
        { prompt: "The same two magnets are turned so that their moments point opposite ways. What is the resultant now?", answer: "3 A m²." },
        { prompt: "An electromagnet has a soft-iron core. What happens to its magnetism when the current is switched off, and why is that useful?", answer: "It disappears almost at once, so the magnet can be switched on and off at will (in a crane or an electric bell, for example)." },
      ],
      pyqExampleId: "d7c40e52-5836-4967-befa-0f1d6682f21f",
      traps: [
        {
          title: "Adding the sizes directly",
          body: "\\(M_1 + M_2\\) is right only when the moments point the same way. At any other angle use the parallelogram law with \\(\\cos\\theta\\).",
        },
        {
          title: "Half an answer on soft iron",
          body: "Two points earn the marks: it is magnetised strongly by a small current, AND it loses the magnetism when the current is switched off. Giving one point only loses a mark.",
        },
      ],
    },
  ],
};
