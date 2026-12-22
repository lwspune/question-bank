import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EI_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "AC Generator",
  title: "AC Generator",
  oneLineDefinition:
    "An ac generator turns a coil (the armature) in a uniform magnetic field so that the flux through it keeps changing, inducing an alternating emf ε = NBAω sin ωt; it converts mechanical energy into electrical energy.",
  whyItMatters:
    "1 question: the 2025 paper (an OR choice) asked what an ac generator is and to explain its working principle with a diagram. Learn the definition, the principle, the parts, and the emf equation with its steps.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppei-generator",
      name: "Principle, parts and emf of an ac generator",
      intuition:
        "Turn a loop between the poles of a magnet. Face-on to the field it catches the most lines; edge-on it catches none; face-on the other way round it catches them backwards. The flux keeps rising and falling, so the induced emf keeps changing direction. That back-and-forth emf is alternating current.",
      definition:
        "- **What it is:** a device that converts mechanical energy into electrical energy, as alternating current.\n" +
        "- **Principle:** electromagnetic induction. A coil rotated in a magnetic field has a continuously changing flux through it, so an emf is induced.\n" +
        "- **Parts (describe the diagram):** a coil of many turns, the **armature**, on a rotor shaft, with its axis of rotation perpendicular to the field; a strong magnet giving a uniform field; two **slip rings** that turn with the coil; two **brushes** pressing on the slip rings and joining the coil to the external circuit.\n" +
        "**Emf:**\n" +
        "- Turning at constant angular speed ω, the angle between B and the area vector is \\(\\theta = \\omega t\\), so \\(\\Phi_B = BA\\cos\\omega t\\).\n" +
        "- For N turns, \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt} = NBA\\omega\\sin\\omega t\\).\n" +
        "- Peak emf \\(\\varepsilon_0 = NBA\\omega\\), so \\(\\varepsilon = \\varepsilon_0\\sin\\omega t = \\varepsilon_0\\sin 2\\pi\\nu t\\), with ν the frequency of rotation.\n" +
        "- The emf is greatest at θ = 90° and 270°, where the flux is changing fastest, and its polarity reverses every half turn: alternating current.\n" +
        "- The frequency of rotation is 50 Hz in India (60 Hz in the USA).",
      formula: {
        label: "Emf of an ac generator",
        latex: "\\varepsilon = NBA\\omega\\sin\\omega t, \\qquad \\varepsilon_0 = NBA\\omega, \\qquad \\omega = 2\\pi\\nu",
      },
      authoredExample: {
        prompt:
          "The armature of a generator has 50 turns of area 0.04 m² each and turns at 50 revolutions per second in a field of 0.25 T. Find the peak emf.",
        steps: [
          "Given: \\(N = 50\\), \\(A = 0.04\\ \\text{m}^2\\), \\(B = 0.25\\ \\text{T}\\), \\(\\nu = 50\\ \\text{s}^{-1}\\).",
          "\\(\\omega = 2\\pi\\nu = 2\\pi \\times 50 \\approx 314\\ \\text{rad/s}\\).",
          "Formula: \\(\\varepsilon_0 = NBA\\omega\\).",
          "Substitution: \\(\\varepsilon_0 = 50 \\times 0.25 \\times 0.04 \\times 314 \\approx 157\\ \\text{V}\\).",
        ],
        answer: "About 157 V",
      },
      selfCheckExample: {
        prompt:
          "A generator has a peak emf of 200 V. Find the emf at the instant the area vector of its coil makes an angle of 30° with the field.",
        steps: ["\\(\\varepsilon = \\varepsilon_0\\sin\\theta = 200 \\times \\sin 30^\\circ = 100\\ \\text{V}\\)."],
        answer: "100 V",
      },
      practiceSet: [
        { prompt: "In what position of the coil is the emf of an ac generator zero?", answer: "When the plane of the coil is perpendicular to the field (area vector along B), where the flux is largest" },
        { prompt: "What is the frequency of the ac supply in India?", answer: "50 Hz" },
        { prompt: "The coil of a generator is turned twice as fast. What happens to its peak emf?", answer: "It doubles, since ε₀ = NBAω" },
      ],
      pyqExampleId: "342931f8-7425-4b93-b902-7706ee0fb655",
      traps: [
        {
          title: "Peak emf at the largest flux",
          body: "The emf is greatest when the flux is ZERO (plane of the coil along the field), because the flux is changing fastest there. At the largest flux the emf is zero.",
        },
        {
          title: "Diagram without labels",
          body: "The diagram carries marks. Label the armature coil, the magnet poles N and S, the slip rings, the brushes and the external circuit, even in a rough sketch.",
        },
      ],
    },
  ],
};
