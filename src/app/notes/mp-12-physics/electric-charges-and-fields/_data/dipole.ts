import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole and Dipole in a Uniform Field",
  oneLineDefinition:
    "An electric dipole is a pair of equal and opposite charges a small distance 2a apart, with dipole moment p = q × 2a from −q to +q; an ideal (point) dipole has zero size, and in a uniform field a dipole feels a torque pE sin θ but no net force.",
  whyItMatters:
    "2 questions, from 2025 and 2026: the derivation of the electric field on the axis of a dipole (2025, written) and an MCQ on the size of an ideal dipole (2026). The page also teaches the dipole moment and the torque in a uniform field.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppef-point-dipole",
      name: "Dipole moment, the ideal dipole and the torque",
      intuition:
        "A plus and a minus held close together have zero net charge, yet they still make a field. How strong that field is depends on how big the charges are AND how far apart they sit, so the dipole moment multiplies the two. Shrink the gap towards nothing while the charges grow, keeping the product fixed, and you get an ideal dipole: all moment, no size.",
      definition:
        "- **Electric dipole:** charges \\(+q\\) and \\(-q\\) a small distance \\(2a\\) apart.\n" +
        "- **Dipole moment:** \\(\\vec{p} = q \\times 2a\\), along the axis from \\(-q\\) to \\(+q\\). SI unit C m.\n" +
        "- **Ideal (point) dipole:** the limit in which the separation \\(2a \\to 0\\) and the charge \\(q \\to \\infty\\) while \\(p = q \\times 2a\\) stays finite. Its size is zero.\n" +
        "- Far from a dipole its field falls as \\(\\dfrac{1}{r^3}\\), faster than the \\(\\dfrac{1}{r^2}\\) of a single charge.\n" +
        "- **In a uniform field E:** the forces \\(qE\\) on the two charges are equal and opposite, so the net force is zero. They act at different points, so they form a couple.\n" +
        "- **Torque:** \\(\\tau = qE \\times 2a\\sin\\theta = pE\\sin\\theta\\), or \\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\). It is largest at θ = 90° and zero when p lies along E.",
      formula: {
        label: "Dipole moment and torque",
        latex: "p = q \\times 2a, \\qquad \\tau = pE\\sin\\theta",
        symbols: [
          { symbol: "\\(q\\)", meaning: "size of each charge, in coulomb" },
          { symbol: "\\(2a\\)", meaning: "separation of the charges, in metre" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the dipole moment and the field" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+5\\) nC and \\(-5\\) nC are 4 mm apart. Find the dipole moment. The dipole is placed at 30° to a uniform field of \\(2 \\times 10^5\\) N/C; find the torque on it.",
        steps: [
          "Given: \\(q = 5 \\times 10^{-9}\\) C, \\(2a = 4 \\times 10^{-3}\\) m, \\(E = 2 \\times 10^5\\) N/C, θ = 30°.",
          "Dipole moment: \\(p = q \\times 2a = 5 \\times 10^{-9} \\times 4 \\times 10^{-3} = 2 \\times 10^{-11}\\) C m, from \\(-q\\) to \\(+q\\).",
          "Torque: \\(\\tau = pE\\sin 30^\\circ = 2 \\times 10^{-11} \\times 2 \\times 10^5 \\times 0.5 = 2 \\times 10^{-6}\\) N m.",
        ],
        answer: "p = 2 × 10⁻¹¹ C m; τ = 2 × 10⁻⁶ N m",
      },
      selfCheckExample: {
        prompt: "A dipole has moment \\(6 \\times 10^{-10}\\) C m and each of its charges is 30 nC. How far apart are the charges?",
        steps: ["\\(2a = \\dfrac{p}{q} = \\dfrac{6 \\times 10^{-10}}{30 \\times 10^{-9}} = 0.02\\) m."],
        answer: "0.02 m (2 cm)",
      },
      practiceSet: [
        { prompt: "What is the net force on a dipole placed in a uniform electric field?", answer: "Zero" },
        { prompt: "At what angle to a uniform field is the torque on a dipole largest?", answer: "90°" },
        { prompt: "In which direction does the dipole moment point?", answer: "Along the axis, from the negative charge to the positive charge" },
      ],
      pyqExampleId: "0c1dc3c4-7d4f-4df4-9202-b924e3068921",
      traps: [
        {
          title: "Infinite size for an ideal dipole",
          body: "In the ideal-dipole limit it is the CHARGE that grows without limit; the separation shrinks to zero. So the size is zero and the dipole moment stays finite.",
        },
        {
          title: "cos in place of sin",
          body: "The torque is \\(pE\\sin\\theta\\): zero when the dipole lies along the field. \\(pE\\cos\\theta\\) gives the wrong answer at both 0° and 90°.",
        },
        {
          title: "Dipole moment drawn from + to −",
          body: "Field lines run from + to −, but the dipole moment points the other way, from \\(-q\\) to \\(+q\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppef-dipole-axis",
      name: "Dipole: its potential and the field on its axis",
      intuition:
        "On the axis of a dipole you are nearer one charge than the other. The nearer charge wins, but only just, because the farther one nearly cancels it. That near-cancellation is why a dipole's field falls off faster than a single charge's.",
      definition:
        "- **Potential of a dipole** (far away, \\(r \\gg a\\)): \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\). On the axis \\(V = \\dfrac{p}{4\\pi\\varepsilon_0 r^2}\\); on the equatorial plane V = 0.\n" +
        "**Field on the axis** (taught in Chapter 1 of the book, asked under this chapter in 2025):\n" +
        "- Charges \\(-q\\) at A and \\(+q\\) at B, distance 2a apart, centre O; P on the axis at distance r from O, on the side of \\(+q\\).\n" +
        "- Field due to \\(+q\\), along \\(\\hat{p}\\): \\(E_{+q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r - a)^2}\\).\n" +
        "- Field due to \\(-q\\), opposite to \\(\\hat{p}\\): \\(E_{-q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r + a)^2}\\).\n" +
        "- Total: \\(E = \\dfrac{q}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{(r - a)^2} - \\dfrac{1}{(r + a)^2}\\right] = \\dfrac{q}{4\\pi\\varepsilon_0}\\dfrac{4ar}{(r^2 - a^2)^2}\\), along \\(\\hat{p}\\).\n" +
        "- With \\(p = q \\times 2a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2pr}{(r^2 - a^2)^2}\\).\n" +
        "- For \\(r \\gg a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2p}{r^3}\\).",
      formula: {
        label: "Short dipole on its axis",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}, \\qquad V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}",
      },
      authoredExample: {
        prompt: "A short dipole has dipole moment \\(8 \\times 10^{-10}\\) C m. Find the electric field and the potential at a point on its axis 0.2 m from its centre.",
        steps: [
          "Given: \\(p = 8 \\times 10^{-10}\\) C m, \\(r = 0.2\\) m, so \\(r^3 = 0.008\\) m³ and \\(r^2 = 0.04\\) m².",
          "Field: \\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 8 \\times 10^{-10}}{0.008} = \\dfrac{14.4}{0.008} = 1800\\) N/C, along the dipole moment.",
          "Potential: \\(V = 9 \\times 10^9 \\times \\dfrac{8 \\times 10^{-10}}{0.04} = \\dfrac{7.2}{0.04} = 180\\) V.",
        ],
        answer: "E = 1800 N/C along p; V = 180 V",
      },
      selfCheckExample: {
        prompt: "The field at a far point on the axis of a short dipole is E. What is it at twice that distance on the axis?",
        steps: ["\\(E \\propto \\dfrac{1}{r^3}\\), so doubling r divides E by \\(2^3 = 8\\)."],
        answer: "E/8",
      },
      practiceSet: [
        { prompt: "What is the potential at a point on the equatorial plane of a dipole?", answer: "Zero" },
        { prompt: "In which direction does the field at an axial point of a dipole point?", answer: "Along the dipole moment, from −q towards +q" },
      ],
      pyqExampleId: "ac20e0c9-59e2-4daf-87a2-d862be52c052",
      traps: [
        {
          title: "Adding the two fields",
          body: "On the axis the two fields point in OPPOSITE directions, so subtract: \\(E_{+q} - E_{-q}\\). The nearer charge \\(+q\\) gives the larger field.",
        },
        {
          title: "1/r² for the dipole field",
          body: "A dipole's FIELD falls as \\(\\dfrac{1}{r^3}\\) and its POTENTIAL as \\(\\dfrac{1}{r^2}\\). State \\(r \\gg a\\) before dropping \\(a^2\\), and give the direction of E.",
        },
      ],
    },
  ],
};
