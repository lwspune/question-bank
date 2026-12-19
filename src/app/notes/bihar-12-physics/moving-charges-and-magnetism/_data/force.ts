import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force and Motion in a Magnetic Field",
  title: "Magnetic Force and Motion in a Magnetic Field",
  oneLineDefinition:
    "A charge moving in a magnetic field feels F = q(v × B), at right angles to both its velocity and the field, so the field bends it into a circle of radius mv/qB without changing its speed; with an electric field too, the total is the Lorentz force.",
  whyItMatters:
    "7 questions, one from 2022, three from 2024, one from 2025 and two from 2026. Bihar asks the Lorentz force as a formula (2022) and as a definition (2026), the force on an electron moving along the field (zero, 2024), which unit is not a unit of B (2024), Fleming's left-hand rule (2025), the radius of the helix when a charge enters at an angle (2026), and the cyclotron with two limitations (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-lorentz",
      name: "Lorentz force and the force on a current",
      intuition:
        "A magnetic field never pushes a charge along its motion, only sideways. Move along the field lines and it ignores you; cut across them and it pushes hardest. A wire carrying current is a stream of moving charges, so it is pushed sideways too.",
      definition:
        "- **Lorentz force:** the total force on a charge q moving with velocity v in fields E and B: \\(\\vec{F} = q\\vec{E} + q(\\vec{v} \\times \\vec{B}) = q(\\vec{E} + \\vec{v} \\times \\vec{B})\\).\n" +
        "- **Magnetic part:** \\(F = qvB\\sin\\theta\\). Zero when v is along B (θ = 0° or 180°), largest, qvB, at 90°. It is perpendicular to v, so it does no work and cannot change the speed.\n" +
        "- **Force on a wire:** \\(\\vec{F} = I\\vec{l} \\times \\vec{B}\\), \\(F = BIl\\sin\\theta\\).\n" +
        "- **Unit of B:** from F = BIl, tesla = N A⁻¹ m⁻¹ = Wb m⁻². (N A⁻² is the unit of μ₀.)\n" +
        "- **Fleming's left-hand rule:** stretch the forefinger, middle finger and thumb of the LEFT hand at right angles. Forefinger along the field, middle finger along the current: the thumb gives the force.",
      formula: {
        label: "Lorentz force",
        latex: "\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B}), \\qquad F = qvB\\sin\\theta, \\qquad F = BIl\\sin\\theta",
      },
      authoredExample: {
        prompt: "A proton moves at \\(2 \\times 10^6\\) m/s at 30° to a magnetic field of 0.5 T. Find the force on it.",
        steps: [
          "\\(F = qvB\\sin\\theta = 1.6 \\times 10^{-19} \\times 2 \\times 10^6 \\times 0.5 \\times \\sin 30^\\circ\\).",
          "\\(F = 1.6 \\times 10^{-19} \\times 10^6 \\times 0.5 = 8 \\times 10^{-14}\\) N.",
        ],
        answer: "8 × 10⁻¹⁴ N",
      },
      selfCheckExample: {
        prompt: "A wire 0.2 m long carries 3 A at right angles to a field of 0.4 T. Find the force on it.",
        steps: ["\\(F = BIl = 0.4 \\times 3 \\times 0.2 = 0.24\\) N."],
        answer: "0.24 N",
      },
      practiceSet: [
        { prompt: "Why does a magnetic field do no work on a moving charge?", answer: "Its force is always perpendicular to the velocity" },
        { prompt: "Name the unit N A⁻² belongs to.", answer: "Permeability μ₀" },
        { prompt: "In Fleming's left-hand rule, what does the middle finger show?", answer: "The direction of the current" },
      ],
      pyqExampleId: "63b0a091-a14b-47be-aa63-0fbe84a58a6f",
      traps: [
        {
          title: "B × v instead of v × B",
          body: "The magnetic force is q(v × B). Swapping the order reverses the direction; the option q(E + B × v) is the trap.",
        },
        {
          title: "Force on a charge moving along B",
          body: "sin 0° = 0, so a charge moving parallel to the field feels NO magnetic force and goes straight on.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmc-circular-motion",
      name: "Circular and helical paths, and the cyclotron",
      intuition:
        "A sideways force of fixed size that always turns with the particle is exactly what keeps something going round a circle. If the particle also has some speed along the field, that part is untouched, so the circle is stretched out into a spring-like helix.",
      definition:
        "- **v perpendicular to B:** \\(qvB = \\dfrac{mv^2}{r}\\), so \\(r = \\dfrac{mv}{qB}\\).\n" +
        "- **Frequency** (cyclotron frequency): \\(\\nu = \\dfrac{qB}{2\\pi m}\\), the same at every speed and radius.\n" +
        "- **v at angle θ to B:** only \\(v\\sin\\theta\\) bends the path, so \\(r = \\dfrac{mv\\sin\\theta}{qB}\\); \\(v\\cos\\theta\\) carries it along B: a **helix**, pitch \\(p = v\\cos\\theta \\times \\dfrac{2\\pi m}{qB}\\).\n" +
        "- **Cyclotron:** accelerates positive ions in two hollow D-shaped electrodes (dees) in a strong magnetic field; an alternating voltage at the cyclotron frequency kicks them each time they cross the gap.\n" +
        "- **Limitations:** it cannot accelerate electrons (their mass grows quickly with speed, so they fall out of step) and it cannot accelerate neutral particles such as neutrons.\n" +
        "- The present NCERT book gives the cyclotron frequency but no longer describes the machine; Bihar asked it in 2024.",
      formula: {
        label: "Charge in a uniform magnetic field",
        latex: "r = \\frac{mv\\sin\\theta}{qB}, \\qquad \\nu = \\frac{qB}{2\\pi m}",
      },
      authoredExample: {
        prompt: "An electron moves at \\(4 \\times 10^6\\) m/s at right angles to a field of \\(2 \\times 10^{-3}\\) T. Find the radius of its path. (m = 9.1 × 10⁻³¹ kg)",
        steps: [
          "\\(r = \\dfrac{mv}{qB} = \\dfrac{9.1 \\times 10^{-31} \\times 4 \\times 10^6}{1.6 \\times 10^{-19} \\times 2 \\times 10^{-3}}\\).",
          "\\(r = \\dfrac{3.64 \\times 10^{-24}}{3.2 \\times 10^{-22}} = 1.14 \\times 10^{-2}\\) m, about 1.1 cm.",
        ],
        answer: "about 1.1 cm",
      },
      selfCheckExample: {
        prompt: "A charge enters a uniform magnetic field along the field lines. What path does it follow?",
        steps: ["θ = 0°, so the force is zero and the path is a straight line along B."],
        answer: "A straight line",
      },
      practiceSet: [
        { prompt: "Does the time period of a charge circling in a magnetic field depend on its speed?", answer: "No. T = 2πm/qB." },
        { prompt: "Why can a cyclotron not accelerate neutrons?", answer: "Neutrons have no charge, so neither field acts on them" },
        { prompt: "What path does a charge follow when it enters a field at 60° to it?", answer: "A helix" },
      ],
      pyqExampleId: "425b0d9e-64fd-462d-aa62-2b06fe423e2c",
      traps: [
        {
          title: "cos θ in the radius",
          body: "The circle comes from the component ACROSS the field, v sin θ. v cos θ goes into the pitch of the helix, not the radius.",
        },
        {
          title: "Cyclotron for electrons",
          body: "Electrons gain speed so fast that their mass grows and they fall out of step with the voltage. That is a limitation, not a use.",
        },
      ],
    },
  ],
};
