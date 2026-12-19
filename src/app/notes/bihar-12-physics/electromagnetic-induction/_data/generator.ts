import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EI_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "AC Generator",
  title: "AC Generator",
  oneLineDefinition:
    "An ac generator (dynamo) turns a coil in a magnetic field so that the flux through it keeps changing, inducing an alternating emf e = NBAω sin ωt by electromagnetic induction.",
  whyItMatters:
    "2 questions, both MCQs: the principle of a dynamo (2024) and which device works by electromagnetic induction (2025). The answer both times is electromagnetic induction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpei-generator",
      name: "Principle and emf of an ac generator",
      intuition:
        "Spin a coil between magnet poles. As it turns, it faces the field squarely, then edge-on, then squarely the other way. The flux through it rises and falls over and over, so the induced emf keeps reversing: alternating current.",
      definition:
        "- **Principle:** electromagnetic induction. Mechanical energy is changed into electrical energy.\n" +
        "- **Parts:** armature coil, strong field magnets, slip rings, carbon brushes.\n" +
        "- Coil of N turns, area A, turning at angular speed ω in field B: \\(\\phi = NBA\\cos\\omega t\\), so \\(e = NBA\\omega\\sin\\omega t\\).\n" +
        "- **Peak emf** \\(e_0 = NBA\\omega\\), reached when the plane of the coil is along the field (flux zero, changing fastest).\n" +
        "- An **electric motor** does the reverse (torque on a current-carrying coil); voltmeters and ammeters also work on that torque, not on induction.",
      formula: { label: "Emf of an ac generator", latex: "e = NBA\\omega\\sin\\omega t, \\qquad e_0 = NBA\\omega" },
      authoredExample: {
        prompt: "A coil of 100 turns and area 0.02 m² turns at 50 rad/s in a field of 0.3 T. Find the peak emf.",
        steps: ["\\(e_0 = NBA\\omega = 100 \\times 0.3 \\times 0.02 \\times 50 = 30\\) V."],
        answer: "30 V",
      },
      selfCheckExample: {
        prompt: "The coil of a generator is turned twice as fast. What happens to the peak emf and the frequency?",
        steps: ["\\(e_0 \\propto \\omega\\) and \\(f = \\omega/2\\pi\\): both double."],
        answer: "Both double",
      },
      practiceSet: [
        { prompt: "On what principle does a dynamo work?", answer: "Electromagnetic induction" },
        { prompt: "What energy change happens in a generator?", answer: "Mechanical to electrical" },
      ],
      pyqExampleId: "f6738f70-5ef7-4475-8215-d042ad5a1138",
      traps: [
        {
          title: "Motor and generator swapped",
          body: "A generator works by electromagnetic induction. A motor works by the force on a current in a magnetic field; it is not an induction device in this sense.",
        },
        {
          title: "Peak emf when the flux is largest",
          body: "The emf is greatest when the flux is ZERO (coil plane along B), because the flux is changing fastest there.",
        },
      ],
    },
  ],
};
