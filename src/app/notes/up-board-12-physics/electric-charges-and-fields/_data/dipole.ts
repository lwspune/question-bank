import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole and Dipole in a Uniform Field",
  oneLineDefinition:
    "Two equal and opposite charges a small distance apart: the dipole moment, the field on the axis and on the equatorial line, and the torque and energy of a dipole in a uniform field.",
  whyItMatters:
    "7 questions, from every paper from 2023 to 2026, and every one opens with the definition of an electric dipole or its moment. The derivations asked are the field at an axial point (2026, and a numerical with ±20 μC in 2024), the field on the equatorial line (2024, 2025) and the torque in a uniform field (2024, 2025). In 2023 the paper gave a dipole of 2 × 10⁻⁸ C m at 30° to a field and asked for its potential energy and the torque on it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-dipole-field",
      name: "Dipole moment and the field of a dipole",
      intuition:
        "From far away the two charges of a dipole almost cancel, so its field falls faster than a single charge's: as 1/r³, not 1/r². On the axis the nearer charge wins along the line; on the equatorial line the two pulls add sideways, and that sideways field is half the axial one.",
      definition:
        "- **Electric dipole:** two equal and opposite point charges +q and −q a small distance 2a apart.\n" +
        "- **Dipole moment:** \\(\\vec{p} = q \\times 2\\vec{a}\\), directed from −q to +q. Unit C m. It is a vector.\n" +
        "- **Axial point** at distance r from the centre: \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{2pr}{(r^2 - a^2)^2}\\), along \\(\\vec{p}\\). For \\(r \\gg a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{2p}{r^3}\\).\n" +
        "- **Equatorial point** at distance r: \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{p}{(r^2 + a^2)^{3/2}}\\), opposite to \\(\\vec{p}\\). For \\(r \\gg a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{p}{r^3}\\).\n" +
        "- **Derivation steps (axial):** field of +q is \\(\\dfrac{kq}{(r - a)^2}\\) along \\(\\vec{p}\\), field of −q is \\(\\dfrac{kq}{(r + a)^2}\\) against it; subtract and simplify to \\(\\dfrac{k \\cdot 4qar}{(r^2 - a^2)^2}\\).\n" +
        "- **Derivation steps (equatorial):** each charge gives \\(\\dfrac{kq}{r^2 + a^2}\\); the components along the perpendicular bisector cancel, those parallel to the axis add: \\(2 \\times \\dfrac{kq}{r^2 + a^2} \\times \\dfrac{a}{\\sqrt{r^2 + a^2}}\\).",
      formula: {
        label: "Field of a short dipole",
        latex: "E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^{3}}, \\qquad E_{\\text{equatorial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^{3}}",
      },
      authoredExample: {
        prompt:
          "A dipole is made of charges \\(\\pm 5\\ \\mu\\text{C}\\) placed 2 mm apart. Find its dipole moment and the field at a point on its equatorial line 50 cm from its centre.",
        steps: [
          "\\(p = q \\times 2a = 5 \\times 10^{-6} \\times 2 \\times 10^{-3} = 10^{-8}\\) C m.",
          "The point is far away (\\(r \\gg a\\)), so \\(E = 9 \\times 10^9 \\times \\dfrac{p}{r^3}\\).",
          "\\(E = 9 \\times 10^9 \\times \\dfrac{10^{-8}}{(0.5)^3} = \\dfrac{90}{0.125} = 720\\) N/C, directed opposite to \\(\\vec{p}\\).",
        ],
        answer: "p = 10⁻⁸ C m; E = 720 N/C, opposite to p",
      },
      selfCheckExample: {
        prompt: "At the same large distance from a short dipole, what is the ratio of the axial field to the equatorial field?",
        steps: ["\\(\\dfrac{2p/r^3}{p/r^3} = 2\\)."],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Which way does the dipole moment point?", answer: "From the negative charge to the positive charge" },
        { prompt: "How does the field of a short dipole change with distance?", answer: "As 1/r³" },
        { prompt: "On the equatorial line, which way does the field of a dipole point?", answer: "Opposite to the dipole moment" },
      ],
      pyqExampleId: "698486c5-fcb7-44e2-9825-fb9ca8a6fb2c",
      traps: [
        {
          title: "Using the separation as a",
          body: "The charges are 2a apart. If they are 1 cm apart, then a = 0.5 cm, and p = q × 1 cm. Mixing up a and 2a doubles or halves every answer.",
        },
        {
          title: "Forgetting the direction",
          body: "The axial field points along \\(\\vec{p}\\); the equatorial field points opposite to \\(\\vec{p}\\). Board answers that give only the size lose the direction mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-dipole-torque",
      name: "Torque on a dipole in a uniform field",
      intuition:
        "In a uniform field the two charges feel equal and opposite forces, so the dipole does not move off. But the two forces act along different lines, so they form a couple that turns the dipole until it lines up with the field.",
      definition:
        "- Forces: \\(+q\\vec{E}\\) on +q and \\(-q\\vec{E}\\) on −q. Net force = 0 in a uniform field.\n" +
        "- The forces form a couple. Torque = one force × perpendicular distance between them = \\(qE \\times 2a\\sin\\theta = pE\\sin\\theta\\).\n" +
        "- **Vector form:** \\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\). The torque tries to turn \\(\\vec{p}\\) into the direction of \\(\\vec{E}\\).\n" +
        "- Maximum torque \\(pE\\) at θ = 90°; zero torque at θ = 0° (stable) and θ = 180° (unstable).\n" +
        "- In a NON-uniform field there is also a net force on the dipole.",
      formula: {
        label: "Torque on a dipole",
        latex: "\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\qquad \\tau = pE\\sin\\theta",
      },
      authoredExample: {
        prompt:
          "A dipole of moment \\(4 \\times 10^{-9}\\) C m is placed at 60° to a uniform field of \\(5 \\times 10^4\\) N/C. Find the torque on it and the largest torque it could feel in this field.",
        steps: [
          "\\(\\tau = pE\\sin\\theta = 4 \\times 10^{-9} \\times 5 \\times 10^4 \\times \\sin 60^\\circ\\).",
          "\\(\\tau = 2 \\times 10^{-4} \\times 0.866 = 1.73 \\times 10^{-4}\\) N m.",
          "Largest torque, at 90°: \\(pE = 2 \\times 10^{-4}\\) N m.",
        ],
        answer: "1.73 × 10⁻⁴ N m; at most 2 × 10⁻⁴ N m",
      },
      selfCheckExample: {
        prompt: "A dipole lies along a uniform field. What are the net force and the torque on it?",
        steps: ["Net force is zero in a uniform field; \\(\\tau = pE\\sin 0^\\circ = 0\\)."],
        answer: "Both zero",
      },
      practiceSet: [
        { prompt: "At what angle to the field is the torque on a dipole greatest?", answer: "90°" },
        { prompt: "What is the net force on a dipole in a uniform field?", answer: "Zero" },
      ],
      pyqExampleId: "fcd81ef3-755c-47a8-aa58-7a0f3e70ae25",
      traps: [
        {
          title: "Net force taken as non-zero",
          body: "In a uniform field the forces on +q and −q cancel. There is a torque, but no net force; a net force appears only in a non-uniform field.",
        },
        {
          title: "Cosine instead of sine",
          body: "Torque uses sin θ and is greatest at 90°. Potential energy uses cos θ. Swapping them is the commonest slip in the numerical.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-dipole-energy",
      name: "Potential energy of a dipole",
      intuition:
        "Turning a dipole away from the field takes work against the torque, and that work is stored as potential energy. The energy is lowest when the dipole points along the field, and highest when it points against it.",
      definition:
        "- **Potential energy:** \\(U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta\\), taking U = 0 when the dipole is at right angles to the field.\n" +
        "- θ = 0°: \\(U = -pE\\), the least energy: **stable** equilibrium.\n" +
        "- θ = 180°: \\(U = +pE\\), the most energy: **unstable** equilibrium.\n" +
        "- **Work to turn it** from θ₁ to θ₂: \\(W = pE(\\cos\\theta_1 - \\cos\\theta_2)\\). From 0° to 180° this is 2pE.",
      formula: {
        label: "Energy of a dipole and the work to turn it",
        latex: "U = -pE\\cos\\theta, \\qquad W = pE\\,(\\cos\\theta_1 - \\cos\\theta_2)",
      },
      authoredExample: {
        prompt:
          "A dipole of moment \\(3 \\times 10^{-8}\\) C m lies along a field of \\(10^4\\) N/C. Find its potential energy and the work needed to turn it through 90°.",
        steps: [
          "\\(pE = 3 \\times 10^{-8} \\times 10^4 = 3 \\times 10^{-4}\\) J.",
          "Along the field (θ = 0°): \\(U = -pE = -3 \\times 10^{-4}\\) J.",
          "Work from 0° to 90°: \\(W = pE(\\cos 0^\\circ - \\cos 90^\\circ) = 3 \\times 10^{-4}\\) J.",
        ],
        answer: "U = −3 × 10⁻⁴ J; W = 3 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "In which position does a dipole in a uniform field have the most potential energy?",
        steps: ["\\(U = -pE\\cos\\theta\\) is greatest when cos θ = −1, at 180°."],
        answer: "Pointing against the field (180°)",
      },
      practiceSet: [
        { prompt: "What is the potential energy of a dipole at right angles to the field?", answer: "Zero" },
        { prompt: "How much work turns a dipole from along the field to against it?", answer: "2pE" },
      ],
      pyqExampleId: "bf885b4b-5bd3-4974-9472-949ff6e85f81",
      traps: [
        {
          title: "Dropping the minus sign",
          body: "U = −pE cos θ. At 30° to the field the energy is negative, about −0.87 pE. Writing it as positive loses the mark.",
        },
        {
          title: "Energy and work mixed up",
          body: "U is the energy in one position. The work to turn the dipole is the DIFFERENCE of two energies, pE(cos θ₁ − cos θ₂).",
        },
      ],
    },
  ],
};
