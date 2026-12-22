import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole: Torque in a Uniform Field and Equilibrium",
  oneLineDefinition:
    "An electric dipole is a pair of equal and opposite charges a small distance 2a apart, with dipole moment p = q × 2a from −q to +q; in a uniform field it feels no net force but a torque pE sin θ that turns it towards the field.",
  whyItMatters:
    "3 questions, one in each year. 2024 asked, as an MCQ, at what angle a dipole in a uniform field is in unstable equilibrium; 2025 asked, as a fill in the blank, what a dipole in a uniform field experiences (a net torque); 2026 Exam 2 asked the derivation of the torque, for 3 marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-torque",
      name: "Dipole moment and the torque in a uniform field",
      intuition:
        "In a uniform field the push on +q and the pull on −q are equal and opposite, so the dipole does not drift off as a whole. But the two forces act at the two ends, like two hands turning a steering wheel, so together they twist the dipole until it lines up with the field.",
      definition:
        "- **Dipole moment:** \\(p = q \\times 2a\\), a vector along the axis from −q to +q. SI unit C m.\n" +
        "**Derivation of the torque:**\n" +
        "- Take a dipole of charges +q and −q, separation 2a, in a uniform field \\(\\vec{E}\\), with its axis at angle θ to the field.\n" +
        "- The force on +q is \\(q\\vec{E}\\), along the field; the force on −q is \\(-q\\vec{E}\\), against it.\n" +
        "- The two forces are equal and opposite, so the net force on the dipole is zero.\n" +
        "- Their lines of action are separated by the perpendicular distance \\(2a\\sin\\theta\\), so they form a couple.\n" +
        "- Torque = one force × perpendicular distance = \\(qE \\times 2a\\sin\\theta\\).\n" +
        "- \\(\\tau = (q \\times 2a)E\\sin\\theta = pE\\sin\\theta\\).\n" +
        "- In vector form \\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\), normal to the plane holding \\(\\vec{p}\\) and \\(\\vec{E}\\). The torque tends to turn the dipole into line with the field.\n" +
        "**After the derivation:**\n" +
        "- The torque is largest, pE, at θ = 90°, and zero when \\(\\vec{p}\\) is along or opposite to \\(\\vec{E}\\).\n" +
        "- In a non-uniform field the two forces are unequal, so the dipole also feels a net force. This is why a charged comb pulls bits of paper.",
      formula: {
        label: "Torque on a dipole in a uniform field",
        latex: "\\tau = pE\\sin\\theta, \\qquad \\vec{\\tau} = \\vec{p} \\times \\vec{E}",
        symbols: [
          { symbol: "\\(p\\)", meaning: "dipole moment, q × 2a, in C m" },
          { symbol: "\\(E\\)", meaning: "the uniform field, in N/C" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the dipole moment and the field" },
        ],
      },
      authoredExample: {
        prompt: "A dipole is made of charges \\(\\pm 2\\ \\mu\\)C placed 3 cm apart. It lies at 30° to a uniform field of \\(2.5 \\times 10^4\\) N/C. Find its dipole moment and the torque on it.",
        steps: [
          "Given: \\(q = 2 \\times 10^{-6}\\) C, \\(2a = 0.03\\) m, \\(E = 2.5 \\times 10^4\\) N/C, θ = 30°.",
          "Dipole moment: \\(p = q \\times 2a = 2 \\times 10^{-6} \\times 0.03 = 6 \\times 10^{-8}\\) C m.",
          "Formula: \\(\\tau = pE\\sin\\theta\\).",
          "Substitution: \\(\\tau = 6 \\times 10^{-8} \\times 2.5 \\times 10^4 \\times \\sin 30^\\circ = 1.5 \\times 10^{-3} \\times 0.5 = 7.5 \\times 10^{-4}\\) N m.",
        ],
        answer: "p = 6 × 10⁻⁸ C m; τ = 7.5 × 10⁻⁴ N m",
      },
      selfCheckExample: {
        prompt: "A dipole of moment \\(1.2 \\times 10^{-9}\\) C m is held at right angles to a uniform field of \\(3 \\times 10^3\\) N/C. Find the torque on it.",
        steps: ["θ = 90°, so \\(\\tau = pE = 1.2 \\times 10^{-9} \\times 3 \\times 10^3 = 3.6 \\times 10^{-6}\\) N m. This is the largest torque this dipole can feel in this field."],
        answer: "3.6 × 10⁻⁶ N m",
      },
      practiceSet: [
        { prompt: "Write the SI unit of electric dipole moment.", answer: "C m (coulomb metre)" },
        { prompt: "What is the torque on a dipole whose moment points along a uniform field?", answer: "Zero, since sin 0° = 0" },
        { prompt: "Does a dipole feel a net force in a non-uniform electric field?", answer: "Yes. The forces on its two charges are no longer equal, so there is a net force as well as a torque" },
      ],
      pyqExampleId: "5fe9f2a0-1667-485d-8348-b833c329b138",
      traps: [
        {
          title: "Torque needs sin θ",
          body: "The arm of the couple is 2a sin θ, so the torque carries sin θ. The cos θ form belongs to the dipole's potential energy, met in the next chapter.",
        },
        {
          title: "Net force or net torque",
          body: "In a UNIFORM field the net force on a dipole is zero while the torque usually is not. When a blank offers both \"force\" and \"torque\", the answer is torque.",
        },
        {
          title: "Derivation without the figure and the arm",
          body: "Draw the dipole at θ to the field with qE and −qE marked, and write the line that the perpendicular distance between the forces is 2a sin θ. Then reach τ = pE sin θ and its vector form.",
        },
        {
          title: "Direction of p",
          body: "The dipole moment points from −q to +q. Drawing it from + to − reverses the torque's direction in the vector form.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapef-equilibrium",
      name: "Stable and unstable equilibrium of a dipole",
      intuition:
        "A dipole is in equilibrium wherever the torque on it is zero, and that happens in two positions: along the field and against it. Like a pencil hanging from its tip or balanced on it, only one is stable. Nudge the dipole that points along the field and the torque pulls it back; nudge the one pointing against the field and the torque swings it right round.",
      definition:
        "- The torque \\(\\tau = pE\\sin\\theta\\) is zero at θ = 0° and at θ = 180°.\n" +
        "- **p along E (θ = 0°): stable.** A small turn gives a torque that brings the dipole back. Its potential energy \\(U = -pE\\cos\\theta\\) is lowest here, −pE.\n" +
        "- **p opposite to E (θ = 180°): unstable.** A small turn gives a torque that turns it further away, round towards θ = 0°. Its energy is highest here, +pE.\n" +
        "- **p at right angles to E (θ = 90°):** no equilibrium; the torque is largest, pE.\n" +
        "- The energy formula \\(U = -pE\\cos\\theta\\) is derived in Electrostatic Potential and Capacitance.",
      table: {
        columns: ["Position of p", "Torque", "Potential energy", "Equilibrium"],
        rows: [
          { cells: ["Along E", "Zero", "Lowest, −pE", "Stable"] },
          { cells: ["At right angles to E", "Largest, pE", "Zero", "None: the dipole turns"] },
          {
            cells: ["Opposite to E", "Zero", "Highest, +pE", "Unstable"],
            noteAmber: "Board 2024 asked this as an MCQ: the unstable position is with p opposite to E.",
            pyqExampleId: "917f98e0-54a3-4c9a-bacf-0604e6cbf312",
          },
        ],
      },
      practiceSet: [
        { prompt: "A dipole lies along a uniform field. It is turned slightly and let go. What happens?", answer: "The torque turns it back to lie along the field: it is in stable equilibrium" },
        { prompt: "At what angle between p and E is the potential energy of a dipole zero?", answer: "90°" },
        { prompt: "A dipole of moment \\(5 \\times 10^{-9}\\) C m is at right angles to a field of 400 N/C. Find the torque and say whether it is in equilibrium.", answer: "2 × 10⁻⁶ N m; not in equilibrium, because the torque is not zero" },
      ],
      pyqExampleId: "917f98e0-54a3-4c9a-bacf-0604e6cbf312",
      traps: [
        {
          title: "Zero torque taken as stable",
          body: "The torque is zero in two positions and only one is stable. With p opposite to E the dipole balances, but the smallest turn lets the torque swing it all the way round.",
        },
        {
          title: "Largest torque taken as equilibrium",
          body: "At right angles to the field the torque is largest, so the dipole cannot stay there. A right angle is never an equilibrium position.",
        },
      ],
    },
  ],
};
