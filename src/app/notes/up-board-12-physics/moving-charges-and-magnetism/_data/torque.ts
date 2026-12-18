import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_TORQUE_NOTE: SubtopicNote = {
  subtopicName: "Torque on a Current Loop and Magnetic Dipole",
  title: "Torque on a Current Loop and Magnetic Dipole",
  oneLineDefinition:
    "A current loop in a uniform field feels no net force but a turning torque NIAB sin θ; the loop behaves as a magnetic dipole of moment NIA, and an orbiting electron is a tiny loop of moment evr/2.",
  whyItMatters:
    "11 questions, from every year from 2023 to 2026. The torque on a loop was derived in 2024 and worked out for a 100-turn coil of 5 cm² in 2023. The magnetic dipole moment, its expression or its unit, was asked in 2024, three times in 2025 and for a 20 cm × 10 cm coil in 2026; the moment of two equal coils set at right angles came in 2023. The electron going round the hydrogen nucleus was asked for its magnetic moment in 2023 and 2025, and for its equivalent current in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-loop-torque",
      name: "Torque on a current loop in a uniform field",
      intuition:
        "Two opposite sides of a rectangular loop carry current in opposite directions, so the field pushes them in opposite directions. The pushes cancel as forces but not as turns: they form a couple that swings the loop until its face is square to the field.",
      definition:
        "- Rectangular loop, sides a and b, in a uniform field B; θ is the angle between the **normal** to the loop and \\(\\vec{B}\\).\n" +
        "- The forces on the two sides of length a are each IaB, opposite and along different lines; their arm is b sin θ. **Torque:** \\(\\tau = IaB \\cdot b\\sin\\theta = IAB\\sin\\theta\\).\n" +
        "- For N turns: \\(\\tau = NIAB\\sin\\theta\\); in vector form \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\). The net force is zero.\n" +
        "- **Largest** torque NIAB when the plane of the loop is parallel to B (θ = 90°); **zero** when the plane is perpendicular to B (θ = 0°).\n" +
        "- **Energy:** \\(U = -\\vec{m} \\cdot \\vec{B} = -mB\\cos\\theta\\); stable at θ = 0°, unstable at θ = 180°.",
      formula: {
        label: "Torque on a coil",
        latex: "\\tau = NIAB\\sin\\theta, \\qquad \\vec{\\tau} = \\vec{m} \\times \\vec{B}",
      },
      authoredExample: {
        prompt: "A coil of 50 turns, 4 cm × 5 cm, carries 0.5 A in a field of 0.2 T. The normal to the coil makes 30° with the field. Find the torque.",
        steps: [
          "\\(A = 0.04 \\times 0.05 = 2 \\times 10^{-3}\\) m², so \\(m = NIA = 50 \\times 0.5 \\times 2 \\times 10^{-3} = 0.05\\) A m².",
          "\\(\\tau = mB\\sin 30^\\circ = 0.05 \\times 0.2 \\times 0.5 = 5 \\times 10^{-3}\\) N m.",
        ],
        answer: "5 × 10⁻³ N m",
      },
      selfCheckExample: {
        prompt: "A loop lies with its plane perpendicular to a uniform field. What torque acts on it?",
        steps: ["The normal is along B, so θ = 0° and sin θ = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the net force on a current loop in a uniform magnetic field?", answer: "Zero" },
        { prompt: "In which position is a current loop in stable equilibrium in a field?", answer: "With its magnetic moment along the field" },
      ],
      pyqExampleId: "be8d90d0-99a2-4fbf-8709-c001ef463278",
      traps: [
        {
          title: "Angle with the plane in place of the normal",
          body: "θ in NIAB sin θ is measured from the NORMAL. If the plane of the coil is parallel to B, θ = 90° and the torque is the largest.",
        },
        {
          title: "N/Am read as something new",
          body: "A field given in N A⁻¹ m⁻¹ is just tesla. 1.5 N/(A m) is 1.5 T.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-magnetic-moment",
      name: "Magnetic dipole moment of a loop",
      intuition:
        "Everything a far-away observer or a uniform field can learn about a small current loop is packed into one arrow: current times area, pointing out of the face from which the current looks anticlockwise. That arrow is the magnetic moment, the loop's version of a bar magnet's strength.",
      definition:
        "- **Magnetic dipole moment:** \\(\\vec{m} = NI\\vec{A}\\), size NIA. Its direction is along the normal by the right-hand rule (fingers with the current, thumb along \\(\\vec{m}\\)).\n" +
        "- **Unit:** A m² (also J/T). It is a vector.\n" +
        "- **Circular coil:** \\(m = NI\\pi R^2\\); **rectangular coil:** \\(m = NIab\\).\n" +
        "- **Two coils** with equal moments m placed at right angles: the moments add as vectors, \\(m_{\\text{net}} = \\sqrt{m^2 + m^2} = \\sqrt{2}\\,m\\), at 45° to each.\n" +
        "- A current loop acts like a bar magnet: the face where the current looks anticlockwise is its north pole.",
      formula: {
        label: "Magnetic moment of a coil",
        latex: "m = N I A, \\qquad m_{\\text{circle}} = N I \\pi R^{2}",
      },
      authoredExample: {
        prompt: "A circular coil of 20 turns and radius 5 cm carries 0.7 A. Find its magnetic moment.",
        steps: [
          "\\(A = \\pi (0.05)^2 = 7.85 \\times 10^{-3}\\) m².",
          "\\(m = NIA = 20 \\times 0.7 \\times 7.85 \\times 10^{-3} = 0.11\\) A m².",
        ],
        answer: "About 0.11 A m²",
      },
      selfCheckExample: {
        prompt: "Write the unit of magnetic dipole moment.",
        steps: ["m = NIA, so ampere times square metre."],
        answer: "A m²",
      },
      practiceSet: [
        { prompt: "Two identical coils, each of moment m, are placed at right angles with a common centre. Find the net moment.", answer: "√2 m" },
        { prompt: "Which face of a current loop acts as its north pole?", answer: "The face from which the current looks anticlockwise" },
      ],
      pyqExampleId: "a82f4db7-1cc1-4636-b58f-b1a0b0b85a81",
      traps: [
        {
          title: "Area in cm²",
          body: "Change the area to m² before multiplying: 1 cm² = 10⁻⁴ m².",
        },
        {
          title: "Adding perpendicular moments as numbers",
          body: "Moments are vectors. Two at right angles give √2 m, not 2m.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-electron-moment",
      name: "Magnetic moment of an orbiting electron",
      intuition:
        "An electron going round the nucleus passes each point of its orbit many times a second, and charge passing a point regularly is a current. So the orbit is a tiny current loop, and like any loop it has a magnetic moment.",
      definition:
        "- Time for one round: \\(T = \\dfrac{2\\pi r}{v}\\). **Equivalent current:** \\(I = \\dfrac{e}{T} = \\dfrac{ev}{2\\pi r}\\).\n" +
        "- **Orbital magnetic moment:** \\(m = I\\pi r^2 = \\dfrac{evr}{2}\\).\n" +
        "- With angular momentum \\(L = m_e v r\\): \\(m = \\dfrac{e}{2m_e}L\\); the ratio \\(\\dfrac{e}{2m_e}\\) is the gyromagnetic ratio.\n" +
        "- For the first Bohr orbit (\\(L = \\dfrac{h}{2\\pi}\\)) this gives the **Bohr magneton**, \\(\\dfrac{eh}{4\\pi m_e} = 9.27 \\times 10^{-24}\\) A m².\n" +
        "- The electron is negative, so its moment points opposite to its angular momentum.",
      formula: {
        label: "Orbiting electron",
        latex: "I = \\frac{ev}{2\\pi r}, \\qquad m = \\frac{evr}{2} = \\frac{e}{2m_e}\\,L",
      },
      authoredExample: {
        prompt: "An electron moves at \\(1.1 \\times 10^6\\) m/s in an orbit of radius \\(2.1 \\times 10^{-10}\\) m. Find the equivalent current and the magnetic moment.",
        steps: [
          "\\(I = \\dfrac{ev}{2\\pi r} = \\dfrac{1.6 \\times 10^{-19} \\times 1.1 \\times 10^6}{2\\pi \\times 2.1 \\times 10^{-10}} = 1.33 \\times 10^{-4}\\) A.",
          "\\(m = \\dfrac{evr}{2} = \\dfrac{1.6 \\times 10^{-19} \\times 1.1 \\times 10^6 \\times 2.1 \\times 10^{-10}}{2} = 1.85 \\times 10^{-23}\\) A m².",
        ],
        answer: "I ≈ 1.3 × 10⁻⁴ A; m ≈ 1.8 × 10⁻²³ A m²",
      },
      selfCheckExample: {
        prompt: "How does the magnetic moment of an orbiting electron relate to its angular momentum?",
        steps: ["\\(m = \\dfrac{evr}{2}\\) and \\(L = m_e vr\\), so \\(m = \\dfrac{e}{2m_e}L\\)."],
        answer: "m = (e/2mₑ) L, in the opposite direction",
      },
      practiceSet: [
        { prompt: "Write the equivalent current of an electron going round an orbit of radius r with speed v.", answer: "ev/(2πr)" },
        { prompt: "What is the value of the Bohr magneton?", answer: "9.27 × 10⁻²⁴ A m²" },
      ],
      pyqExampleId: "b2092bde-7a99-4147-897f-237b70128501",
      traps: [
        {
          title: "Dropping the 2",
          body: "m = evr/2, not evr. The 2 comes from πr² divided by 2πr.",
        },
        {
          title: "Ångström left as it is",
          body: "1 Å = 10⁻¹⁰ m. Change the orbit radius to metres before putting it in.",
        },
      ],
    },
  ],
};
