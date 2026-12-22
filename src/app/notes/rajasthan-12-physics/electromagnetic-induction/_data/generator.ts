import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EI_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "AC Generator",
  title: "AC Generator",
  oneLineDefinition:
    "An ac generator spins a many-turn coil (the armature) between magnet poles, and the ever-changing flux it sees induces an emf e = NBAω sin ωt that reverses every half turn; the machine converts mechanical energy into electrical energy.",
  whyItMatters:
    "2 questions. The 2020 paper asked you to obtain the expression e = e₀ sin ωt for a rectangular coil rotating in a uniform field and draw the graph of e against t, a long answer. The 2025 paper set an MCQ on the energy change in an ac generator (mechanical energy into electrical energy). Learn the principle, the parts, each line of the emf derivation and the shape of the sine graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpei-generator",
      name: "Emf of a coil rotating in a magnetic field",
      intuition:
        "Spin a flat coil between the poles of a magnet. When its face looks straight at the field it holds the most flux, but at that moment the flux is hardly changing, so the emf is zero. A quarter turn later the coil is edge-on: no flux, but the flux is now changing fastest, so the emf is largest. Keep turning and the emf rises and falls, flipping sign every half turn. That is alternating current.",
      definition:
        "- **Principle:** electromagnetic induction. A coil turned in a magnetic field has a continuously changing flux through it, so an emf is induced in it.\n" +
        "- **Energy change:** mechanical energy (from falling water, steam or a motor) into electrical energy.\n" +
        "- **Parts (describe the diagram):** a coil of many turns called the **armature**, mounted on a rotor shaft whose axis is perpendicular to the field; a strong magnet giving a uniform field; **slip rings** turning with the coil; and **brushes** pressing on the slip rings to join the coil to the external circuit.\n" +
        "**Derivation:**\n" +
        "- The coil has N turns of area A and turns with constant angular speed ω. Take the area vector along B at t = 0; at time t the angle between them is \\(\\theta = \\omega t\\).\n" +
        "- Flux through one turn: \\(\\Phi_B = BA\\cos\\omega t\\).\n" +
        "- Faraday's law: \\(e = -N\\dfrac{d\\Phi_B}{dt} = -NBA\\dfrac{d}{dt}(\\cos\\omega t) = NBA\\omega\\sin\\omega t\\).\n" +
        "- Put \\(e_0 = NBA\\omega\\), the peak emf (when \\(\\sin\\omega t = \\pm 1\\)): \\(e = e_0\\sin\\omega t = e_0\\sin 2\\pi\\nu t\\).\n" +
        "- The emf is largest at θ = 90° and 270°, when the plane of the coil is along the field and the flux changes fastest; it is zero when the plane is perpendicular to the field.\n" +
        "**Graph:** e against t is a sine curve: zero at t = 0, \\(+e_0\\) at T/4, zero at T/2, \\(-e_0\\) at 3T/4 and zero again at T, where T is the time of one rotation.\n" +
        "- The mains frequency in India is 50 Hz.",
      formula: {
        label: "Emf of an ac generator",
        latex: "e = NBA\\omega\\sin\\omega t = e_0\\sin\\omega t, \\qquad e_0 = NBA\\omega, \\qquad \\omega = 2\\pi\\nu",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns of the armature" },
          { symbol: "\\(A\\)", meaning: "area of one turn, in square metre" },
          { symbol: "\\(\\omega\\)", meaning: "angular speed of rotation, in radian per second" },
        ],
      },
      authoredExample: {
        prompt:
          "The armature of a small generator has 120 turns, each of area 0.05 m², and turns at 25 revolutions per second in a uniform field of 0.4 T. Find the peak emf.",
        steps: [
          "Given: \\(N = 120\\), \\(A = 0.05\\ \\text{m}^2\\), \\(B = 0.4\\ \\text{T}\\), \\(\\nu = 25\\ \\text{s}^{-1}\\).",
          "\\(\\omega = 2\\pi\\nu = 2\\pi \\times 25 = 50\\pi \\approx 157\\ \\text{rad/s}\\).",
          "Formula: \\(e_0 = NBA\\omega\\).",
          "Substitution: \\(e_0 = 120 \\times 0.4 \\times 0.05 \\times 157 \\approx 377\\ \\text{V}\\).",
        ],
        answer: "About 377 V",
      },
      selfCheckExample: {
        prompt:
          "A generator has a peak emf of 300 V. Find the emf at the instant when the area vector of its coil makes an angle of 60° with the field.",
        steps: ["\\(e = e_0\\sin\\theta = 300 \\times \\sin 60^\\circ = 300 \\times 0.866 \\approx 260\\ \\text{V}\\)."],
        answer: "About 260 V",
      },
      practiceSet: [
        { prompt: "At what fraction of a rotation, counted from the position of greatest flux, is the emf of an ac generator first at its peak?", answer: "After a quarter turn (t = T/4)" },
        { prompt: "Through which two parts does the current of a spinning armature reach the outside load?", answer: "The slip rings and the brushes" },
        { prompt: "Both the number of turns and the speed of rotation of a generator are doubled. What happens to the peak emf?", answer: "It becomes four times, since e₀ = NBAω" },
      ],
      pyqExampleId: "eca4bd0d-726d-4ff0-aea5-842262813ca8",
      traps: [
        {
          title: "Peak emf at the largest flux",
          body: "When the coil faces the field (largest flux), the flux is not changing at that instant, so the emf is ZERO. The emf peaks when the plane of the coil lies along the field.",
        },
        {
          title: "Graph drawn as a cosine",
          body: "With θ = 0 at t = 0, the flux goes as cos ωt but the emf goes as sin ωt. The e against t graph starts at zero and rises, not at its peak. Mark e₀, T/2 and T on the axes.",
        },
        {
          title: "Energy change written backwards",
          body: "A generator turns MECHANICAL energy into ELECTRICAL energy. Electrical into mechanical is a motor, the hurried pick in the MCQ.",
        },
      ],
    },
  ],
};
