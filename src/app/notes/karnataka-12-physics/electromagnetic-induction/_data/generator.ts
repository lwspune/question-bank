import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EI_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "AC Generator",
  title: "AC Generator",
  oneLineDefinition:
    "An ac generator works on electromagnetic induction: a coil (the armature) rotated in a uniform magnetic field has a changing flux through it, so an alternating emf e = NBAω sin ωt is induced, turning mechanical energy into electrical energy.",
  whyItMatters:
    "4 questions: the 2024 paper asked you to write the principle of an ac generator and the expression for its emf (2 marks), the 2025 paper set a two-statement MCQ on how it works, and 2026 asked its working principle as an MCQ (Exam 1) and, as a blank, the device that converts mechanical energy into electrical energy (Exam 2). Three of the four are one-mark items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapei-genfacts",
      name: "Principle and parts of an ac generator",
      intuition:
        "An ac generator is Faraday's experiment run by a motor or a waterfall. Instead of pushing a magnet in and out by hand, you keep a coil spinning in a magnet's field, so the flux through it never stops changing and the induced emf never stops.",
      definition:
        "- **Principle:** electromagnetic induction. The rotating coil has a continuously changing magnetic flux linked with it, so an emf is induced in it.\n" +
        "- **Energy change:** mechanical energy (to turn the coil) into electrical energy.\n" +
        "- **Parts (describe the diagram):** a coil of many turns, the **armature**, on a rotor shaft, its axis of rotation perpendicular to the field; a magnet giving a uniform field; **slip rings** that turn with the coil; **brushes** pressing on the slip rings and joining the coil to the external circuit.\n" +
        "- Label the armature, the poles N and S, the slip rings, the brushes and the external circuit on your sketch: the labels carry marks.",
      table: {
        columns: ["What is asked", "Answer"],
        rows: [
          { cells: ["Working principle", "Electromagnetic induction"], pyqExampleId: "1a3e643e-4a6e-4e15-b35d-71e4173ea178", noteAmber: "Board 2026 Exam 1 asked the working principle of an ac generator (MCQ)." },
          { cells: ["Energy change", "Mechanical energy into electrical energy"], pyqExampleId: "7d883e43-01ee-4ed7-be80-01d07b993bc8", noteAmber: "Board 2026 Exam 2 asked, as a blank, the device that converts mechanical energy into electrical energy." },
          { cells: ["Why an emf appears", "The flux linked with the rotating armature keeps changing"], pyqExampleId: "905a7eb5-1d6b-46e3-8892-57a4c3eae570", noteAmber: "Board 2025 gave the principle and this reason as two statements; both are true." },
          { cells: ["Armature", "The coil of many turns on the rotor shaft, turned in the field"] },
          { cells: ["Axis of rotation", "Perpendicular to the magnetic field"] },
          { cells: ["Slip rings and brushes", "Join the rotating coil to the external circuit"] },
          { cells: ["Frequency of rotation in India", "50 Hz (60 Hz in the USA)"] },
          { cells: ["Hydro-electric generator", "The armature is turned by water falling from a height, as at a dam"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the parts that connect the rotating coil of an ac generator to the external circuit.", answer: "Slip rings and brushes" },
        { prompt: "What are generators called whose armature is turned by water falling from a dam?", answer: "Hydro-electric generators" },
        { prompt: "What is the frequency of rotation of commercial generators in India?", answer: "50 Hz" },
      ],
      pyqExampleId: "1a3e643e-4a6e-4e15-b35d-71e4173ea178",
      traps: [
        {
          title: "Mutual or self induction picked",
          body: "The emf is induced in the rotating coil because its flux changes as it turns in the magnet's field. The principle is electromagnetic induction; neither mutual induction nor self induction is the answer the board wants.",
        },
        {
          title: "Two statements judged together",
          body: "In a 'Statement 1, Statement 2' MCQ, judge each statement on its own, then pick the option that matches both verdicts. Unlike assertion and reason, the second statement does not have to explain the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-genemf",
      name: "The emf of an ac generator, e = NBAω sin ωt",
      intuition:
        "As the coil turns, it alternately faces the field and then lies edge-on to it. Flux is largest when it faces the field, but that is when the flux is changing slowest; edge-on, the flux is zero but changing fastest. So the emf follows a sine curve and reverses every half turn.",
      definition:
        "- Coil of N turns, area A, rotated at constant angular speed ω in a uniform field B. The angle between B and the area vector at time t is \\(\\theta = \\omega t\\) (θ = 0 at t = 0).\n" +
        "- Flux through one turn: \\(\\Phi_B = BA\\cos\\omega t\\).\n" +
        "- By Faraday's law: \\(e = -N\\dfrac{d\\Phi_B}{dt} = -NBA\\dfrac{d}{dt}(\\cos\\omega t) = NBA\\omega\\sin\\omega t\\).\n" +
        "- Peak emf \\(e_0 = NBA\\omega\\), so \\(e = e_0\\sin\\omega t = e_0\\sin 2\\pi\\nu t\\), where ν is the frequency of rotation.\n" +
        "- e is greatest (\\(\\pm e_0\\)) at θ = 90° and 270°, and zero at θ = 0° and 180°. It varies between \\(+e_0\\) and \\(-e_0\\): an alternating emf.",
      formula: {
        label: "Emf of an ac generator",
        latex: "e = NBA\\omega\\sin\\omega t = e_0\\sin\\omega t, \\qquad e_0 = NBA\\omega, \\qquad \\omega = 2\\pi\\nu",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns of the coil" },
          { symbol: "\\(B\\)", meaning: "uniform magnetic field" },
          { symbol: "\\(A\\)", meaning: "area of the coil" },
          { symbol: "\\(\\omega\\)", meaning: "angular speed of rotation" },
        ],
      },
      authoredExample: {
        prompt:
          "The armature of a generator has 80 turns, each of area 0.025 m², and turns at 25 revolutions per second in a uniform field of 0.4 T. Find the peak emf.",
        steps: [
          "Given: \\(N = 80\\), \\(A = 0.025\\ \\text{m}^2\\), \\(B = 0.4\\ \\text{T}\\), \\(\\nu = 25\\ \\text{s}^{-1}\\).",
          "\\(\\omega = 2\\pi\\nu = 2\\pi \\times 25 = 50\\pi \\approx 157\\ \\text{rad/s}\\).",
          "Formula: \\(e_0 = NBA\\omega\\).",
          "Substitution: \\(e_0 = 80 \\times 0.4 \\times 0.025 \\times 157 = 0.8 \\times 157 \\approx 126\\ \\text{V}\\).",
        ],
        answer: "About 126 V",
      },
      selfCheckExample: {
        prompt:
          "A generator has a peak emf of 220 V. Find the instantaneous emf when the angle ωt between the field and the area vector of its coil is 150°.",
        steps: ["\\(e = e_0\\sin\\omega t = 220 \\times \\sin 150^\\circ = 220 \\times 0.5 = 110\\ \\text{V}\\)."],
        answer: "110 V",
      },
      practiceSet: [
        { prompt: "The number of turns of a generator's coil is doubled and its speed of rotation is halved. What happens to the peak emf?", answer: "It stays the same, since e₀ = NBAω" },
        { prompt: "At what angle between the field and the area vector of the coil is the emf of an ac generator greatest?", answer: "90° (and 270°), where the flux is zero but changing fastest" },
        { prompt: "Write the angular speed ω of a generator coil in terms of its frequency of rotation ν.", answer: "ω = 2πν" },
      ],
      pyqExampleId: "47030d4e-be07-4f8e-bf25-54c401cd7027",
      traps: [
        {
          title: "Peak emf at the largest flux",
          body: "The emf is zero when the flux is largest (coil face-on to the field) and greatest when the flux is zero (coil edge-on), because that is where the flux changes fastest.",
        },
        {
          title: "Expression without its symbols",
          body: "'Mention the expression' in a 2-mark answer: write \\(e = NBA\\omega\\sin\\omega t\\), then say what N, B, A and ω are and that \\(e_0 = NBA\\omega\\) is the peak emf.",
        },
      ],
    },
  ],
};
