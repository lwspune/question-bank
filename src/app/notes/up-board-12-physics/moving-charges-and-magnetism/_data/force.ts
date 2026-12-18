import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force and Motion in a Magnetic Field",
  title: "Magnetic Force and Motion in a Magnetic Field",
  oneLineDefinition:
    "A magnetic field pushes a moving charge with qv × B, at right angles to its motion: across the field the charge goes round a circle of radius mv/qB, at an angle it follows a helix.",
  whyItMatters:
    "18 questions, from every year from 2023 to 2026. Ten are on the force itself: its size and direction, the unit of B, the force on a charge moving along the field, which particle feels the most force, the direction of B from a deflected electron, and a beam passing undeviated through crossed fields (2025, 2026). Seven are on circular motion: the radius for an electron of 45 eV (2023) or 10 eV (2026), the radius proportional to momentum (2023, 2026), and the periods of a proton, a deuteron and an alpha particle (2023, 2024), and the radius formula derived from qvB = mv²/r (2025). The helical path with its pitch came in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-lorentz",
      name: "The magnetic force on a moving charge",
      intuition:
        "A magnetic field does nothing to a charge at rest. It acts only on a moving charge, and always sideways: at right angles both to the velocity and to the field. A force that is always sideways can turn a charge but never speed it up, so a magnetic field does no work.",
      definition:
        "- **Magnetic force:** \\(\\vec{F} = q(\\vec{v} \\times \\vec{B})\\), of size \\(F = qvB\\sin\\theta\\). It is zero when the charge moves along the field (θ = 0° or 180°), largest (qvB) at right angles.\n" +
        "- **Lorentz force** with both fields: \\(\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})\\).\n" +
        "- The force is perpendicular to \\(\\vec{v}\\), so it does **no work** and does not change the speed or kinetic energy.\n" +
        "- **Direction:** Fleming's left-hand rule (forefinger field, middle finger current, thumb force), or the right-hand rule for \\(\\vec{v} \\times \\vec{B}\\). For an electron, reverse the answer.\n" +
        "- **Unit of B:** tesla, T = N A⁻¹ m⁻¹ = Wb/m². 1 gauss = 10⁻⁴ T.\n" +
        "- **Crossed fields** (E ⊥ B ⊥ v): the charge goes straight when qE = qvB, so \\(v = \\dfrac{E}{B}\\), whatever its charge or mass (a velocity selector).\n" +
        "- Particles with the same v at right angles to B feel a force proportional to their charge: an alpha particle (2e) feels twice a proton's.",
      formula: {
        label: "Magnetic and Lorentz force",
        latex: "\\vec{F} = q(\\vec{v} \\times \\vec{B}), \\quad F = qvB\\sin\\theta, \\qquad v = \\frac{E}{B}\\ \\text{(undeviated)}",
      },
      authoredExample: {
        prompt: "A proton moves at \\(3 \\times 10^6\\) m/s at 30° to a field of 0.5 T. Find the force on it. What electric field, at right angles to both, would let it pass undeviated if it moved at right angles to B?",
        steps: [
          "\\(F = qvB\\sin\\theta = 1.6 \\times 10^{-19} \\times 3 \\times 10^6 \\times 0.5 \\times 0.5 = 1.2 \\times 10^{-13}\\) N.",
          "Undeviated: \\(E = vB = 3 \\times 10^6 \\times 0.5 = 1.5 \\times 10^6\\) V/m.",
        ],
        answer: "1.2 × 10⁻¹³ N; 1.5 × 10⁶ V/m",
      },
      selfCheckExample: {
        prompt: "How much work does a magnetic field do on a charge moving in it?",
        steps: ["The force is always perpendicular to the velocity, so \\(\\vec{F}\\cdot\\vec{v} = 0\\)."],
        answer: "None",
      },
      practiceSet: [
        { prompt: "What is the force on a charge moving along a magnetic field?", answer: "Zero" },
        { prompt: "Write the unit of magnetic field in terms of newton, ampere and metre.", answer: "N A⁻¹ m⁻¹" },
        { prompt: "An electron moving east is pushed north. Which way does B point?", answer: "Vertically upward (out of the horizontal plane)" },
      ],
      pyqExampleId: "9b0ab39c-2bb6-466a-bd13-8c8700e4de99",
      traps: [
        {
          title: "Electron with the positive-charge rule",
          body: "Fleming's rule and v × B give the force on a POSITIVE charge. For an electron the force is the other way.",
        },
        {
          title: "Magnetic force speeding the charge up",
          body: "The magnetic force changes only the direction of motion. The speed and kinetic energy stay the same.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-circular",
      name: "Circular motion of a charge in a uniform field",
      intuition:
        "Fired straight across a uniform field, a charge feels a sideways force of constant size that always points to one centre: the perfect recipe for a circle. A faster or heavier particle swings a wider circle, but it also travels further, and the time for one round turns out not to depend on the speed at all.",
      definition:
        "- Charge entering at right angles to B: \\(qvB = \\dfrac{mv^2}{r}\\).\n" +
        "- **Radius:** \\(r = \\dfrac{mv}{qB} = \\dfrac{p}{qB}\\), proportional to the momentum. From kinetic energy K: \\(p = \\sqrt{2mK}\\), so \\(r = \\dfrac{\\sqrt{2mK}}{qB}\\).\n" +
        "- **Period:** \\(T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi m}{qB}\\), independent of speed and radius. **Frequency** \\(\\nu = \\dfrac{qB}{2\\pi m}\\) (the cyclotron frequency).\n" +
        "- **Comparing particles** in the same B: \\(T \\propto \\dfrac{m}{q}\\). Proton (m, e) : deuteron (2m, e) : alpha (4m, 2e) = 1 : 2 : 2.",
      formula: {
        label: "Radius and period in a magnetic field",
        latex: "r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\qquad T = \\frac{2\\pi m}{qB}",
      },
      authoredExample: {
        prompt: "A proton of kinetic energy 2 MeV moves at right angles to a field of 0.4 T. Find the radius of its path. (\\(m_p = 1.67 \\times 10^{-27}\\) kg.)",
        steps: [
          "\\(K = 2 \\times 10^6 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-13}\\) J.",
          "\\(p = \\sqrt{2mK} = \\sqrt{2 \\times 1.67 \\times 10^{-27} \\times 3.2 \\times 10^{-13}} = 3.27 \\times 10^{-20}\\) kg m/s.",
          "\\(r = \\dfrac{p}{qB} = \\dfrac{3.27 \\times 10^{-20}}{1.6 \\times 10^{-19} \\times 0.4} = 0.51\\) m.",
        ],
        answer: "About 0.51 m",
      },
      selfCheckExample: {
        prompt: "The speed of a charged particle moving in a circle in a magnetic field is doubled. What happens to its period?",
        steps: ["\\(T = \\dfrac{2\\pi m}{qB}\\) does not contain v."],
        answer: "It does not change",
      },
      practiceSet: [
        { prompt: "The radius of the circular path in a magnetic field is proportional to which quantity?", answer: "The momentum" },
        { prompt: "Find the ratio of the periods of a proton and an alpha particle in the same field.", answer: "1 : 2" },
      ],
      pyqExampleId: "581bd357-cb62-4316-9ee5-523b6b3a6604",
      traps: [
        {
          title: "Energy in eV put straight in",
          body: "Change eV to joules (× 1.6 × 10⁻¹⁹) before using p = √(2mK).",
        },
        {
          title: "Faster particle, longer period",
          body: "A faster particle goes round a bigger circle in the SAME time. The period depends only on m, q and B.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-helix",
      name: "Helical path of a charge",
      intuition:
        "Split the velocity into a part along the field and a part across it. The field ignores the part along it, which carries on steadily, while the part across it goes round in a circle. Together they draw a spiral, like a spring stretched along the field.",
      definition:
        "- Velocity at angle θ to B: \\(v_\\parallel = v\\cos\\theta\\) (along B, unchanged) and \\(v_\\perp = v\\sin\\theta\\) (across B, circular).\n" +
        "- **Radius of the helix:** \\(r = \\dfrac{mv\\sin\\theta}{qB}\\).\n" +
        "- **Period:** \\(T = \\dfrac{2\\pi m}{qB}\\).\n" +
        "- **Pitch** (distance moved along B in one turn): \\(p = v_\\parallel T = \\dfrac{2\\pi m v\\cos\\theta}{qB}\\).\n" +
        "- **Paths:** along B, a straight line; across B, a circle; at an angle, a helix. In a uniform electric field: along E, straight with changing speed; across E, a parabola.",
      formula: {
        label: "Radius and pitch of the helix",
        latex: "r = \\frac{mv\\sin\\theta}{qB}, \\qquad p = \\frac{2\\pi m v\\cos\\theta}{qB}",
      },
      authoredExample: {
        prompt: "A proton enters a field of 0.2 T with speed \\(10^5\\) m/s at 30° to the field. Find the radius and the pitch of its helix.",
        steps: [
          "\\(\\dfrac{m}{qB} = \\dfrac{1.67 \\times 10^{-27}}{1.6 \\times 10^{-19} \\times 0.2} = 5.22 \\times 10^{-8}\\) s.",
          "\\(r = 5.22 \\times 10^{-8} \\times 10^5 \\times \\sin 30^\\circ = 2.6 \\times 10^{-3}\\) m.",
          "\\(p = 2\\pi \\times 5.22 \\times 10^{-8} \\times 10^5 \\times \\cos 30^\\circ = 2.84 \\times 10^{-2}\\) m.",
        ],
        answer: "r ≈ 2.6 mm; pitch ≈ 2.8 cm",
      },
      selfCheckExample: {
        prompt: "What is the path of a charge that enters a magnetic field along the field lines?",
        steps: ["θ = 0°, so the force qvB sin θ is zero."],
        answer: "A straight line",
      },
      practiceSet: [
        { prompt: "Which part of the velocity decides the pitch of the helix?", answer: "The part along the field, v cos θ" },
        { prompt: "What is the path of a charge moving at right angles to a uniform electric field?", answer: "A parabola" },
      ],
      pyqExampleId: "a559db47-c98c-4c5e-a46d-74807eded141",
      traps: [
        {
          title: "sin and cos swapped",
          body: "The radius uses the part ACROSS the field, v sin θ; the pitch uses the part ALONG it, v cos θ.",
        },
        {
          title: "Angle with the field or with the normal",
          body: "θ is the angle between v and B. If the angle with the plane perpendicular to B is given, use 90° minus it.",
        },
      ],
    },
  ],
};
