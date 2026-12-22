import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole and Dipole in a Uniform Field",
  oneLineDefinition:
    "An electric dipole is a pair of equal and opposite charges a small distance 2a apart, with dipole moment p = q × 2a from −q to +q; an ideal (point) dipole has zero size, and in a uniform field a dipole feels a torque pE sin θ but no net force.",
  whyItMatters:
    "1 question, a 2026 MCQ on the size of an ideal dipole. The page also teaches the dipole moment and the torque in a uniform field, which a written question can build on.",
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
  ],
};
