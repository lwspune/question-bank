import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EI_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "AC Generator",
  title: "AC Generator",
  oneLineDefinition:
    "A coil turned steadily in a magnetic field has a flux that rises and falls, so it gives an alternating emf NBAω sin ωt, collected through slip rings and brushes.",
  whyItMatters:
    "1 question, in 2025: the principle and working of the ac generator, with its diagram. It is a long answer, so learn the parts, the working and the emf formula together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppei-generator",
      name: "Principle, parts and emf of an ac generator",
      intuition:
        "Turn a coil in a field and the flux through it swings from most to none to most the other way, over and over. A flux that keeps changing means an emf that keeps changing, first one way then the other: alternating current made from turning.",
      definition:
        "- **Principle:** electromagnetic induction. A coil rotated in a uniform field has a continuously changing flux, so an alternating emf is induced.\n" +
        "- **Parts:** the **armature** (a coil of many turns on a soft-iron core), the **field magnet** (strong N and S poles), two **slip rings** joined to the ends of the coil and turning with it, and two **carbon brushes** pressing on the rings to lead the current out.\n" +
        "- **Working:** with the normal at angle ωt to B, \\(N\\Phi = NBA\\cos\\omega t\\). So \\(e = -\\dfrac{d(N\\Phi)}{dt} = NBA\\omega\\sin\\omega t = e_0\\sin\\omega t\\), with \\(e_0 = NBA\\omega\\).\n" +
        "- The emf is **largest** when the plane of the coil is along the field (flux zero but changing fastest) and **zero** when the plane is perpendicular to the field.\n" +
        "- It reverses every half turn; with ν turns a second, \\(\\omega = 2\\pi\\nu\\).",
      formula: {
        label: "Emf of a rotating coil",
        latex: "e = NBA\\omega\\sin\\omega t, \\qquad e_0 = NBA\\omega, \\qquad \\omega = 2\\pi\\nu",
      },
      authoredExample: {
        prompt: "A coil of 100 turns and area 0.05 m² turns at 50 revolutions per second in a field of 0.3 T. Find the peak emf.",
        steps: [
          "\\(\\omega = 2\\pi \\times 50 = 100\\pi = 314\\) rad/s.",
          "\\(e_0 = NBA\\omega = 100 \\times 0.3 \\times 0.05 \\times 314 = 471\\) V.",
        ],
        answer: "About 471 V",
      },
      selfCheckExample: {
        prompt: "In which position of the coil is the emf of a generator largest?",
        steps: ["e is largest when sin ωt = 1, which is when the normal is at 90° to B."],
        answer: "When the plane of the coil is parallel to the field",
      },
      practiceSet: [
        { prompt: "What is the use of slip rings in an ac generator?", answer: "They keep the turning coil joined to the outside circuit through the brushes" },
        { prompt: "The speed of rotation is doubled. What happens to the peak emf?", answer: "It doubles" },
      ],
      pyqExampleId: "b0a64a7f-0506-4bca-9c4c-5b830ec17933",
      traps: [
        {
          title: "Largest flux, largest emf",
          body: "When the flux is largest (plane perpendicular to B) it is momentarily not changing, so the emf is ZERO there.",
        },
        {
          title: "Revolutions per second for ω",
          body: "50 rev/s means ω = 2π × 50 rad/s, not 50 rad/s.",
        },
      ],
    },
  ],
};
