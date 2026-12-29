import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power and Collisions",
  title: "Power and Collisions",
  oneLineDefinition:
    "Rate of doing work, power against friction, efficiency, and what is conserved in a collision.",
  whyItMatters:
    "17 questions: 6 from KEAM Pharmacy and 11 from KEAM Engineering (all EASY). Use force times velocity for moving vehicles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwe-power",
      name: "Power",
      intuition:
        "Power is work divided by time. If a body moves at a steady speed, it is the force along the motion multiplied by the speed.",
      definition:
        "- Average power \\(=\\dfrac Wt\\). Power at an instant \\(=\\vec F\\cdot\\vec v\\).\n" +
        "- Rough level road at constant speed: \\(P=\\mu mgv\\).\n" +
        "- Along a smooth slope: \\(P=mg\\sin\\theta\\,v\\).\n" +
        "- From rest with constant force: \\(v\\propto t\\), so \\(P\\propto t\\).\n" +
        "- Falling water: \\(P=\\dfrac mt gh\\). Efficiency \\(=\\dfrac{\\text{output}}{\\text{input}}\\).\n" +
        "- Pump: \\(P=\\) pressure \\(\\times\\) volume per second. For a jet of speed \\(v\\) from a pipe of area \\(A\\), \\(P\\propto Av^3\\).",
      formula: {
        label: "Power of a force",
        latex: "P=\\dfrac Wt=Fv",
      },
      authoredExample: {
        prompt: "Water falls 40 m at 50 kg/s on a turbine that gives 16 kW (\\(g=10\\)). Find the efficiency.",
        steps: [
          "Input \\(=50\\times10\\times40=20000\\) W.",
          "\\(\\dfrac{16}{20}\\).",
        ],
        answer: "\\(80\\%\\)",
      },
      selfCheckExample: {
        prompt: "A 1000 kg car moves at 36 km/h on a road with \\(\\mu=0.1\\) (\\(g=10\\)). Find the power of the engine.",
        steps: [
          "36 km/h is 10 m/s. Friction is 1000 N.",
        ],
        answer: "10 kW",
      },
      practiceSet: [
        { prompt: "200 J in 4 s?", answer: "50 W" },
        { prompt: "F = 300 N, v = 54 km/h?", answer: "4500 W" },
        { prompt: "A pump lifts 60 kg of water by 10 m in 1 minute, g = 10?", answer: "100 W" },
        { prompt: "Constant force from rest: power at 2t compared with t?", answer: "2 times" },
      ],
      pyqExampleId: "744fe609-d2c9-411e-93d6-a4ca24e7e8f3",
      traps: [
        {
          title: "km/h in the product",
          body: "Change 72 km/h to 20 m/s first. With 72 and 600 N the product is 43.2 kW, and this option is printed.",
        },
        {
          title: "Loss or efficiency",
          body: "Read whether the question wants the part that is lost or the part that is delivered. The loss is divided by the input.",
        },
        {
          title: "Sine along the slope",
          body: "The force along the slope is \\(mg\\sin\\theta\\). The cosine part is the push on the surface.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwe-collisions",
      name: "Elastic and inelastic collisions",
      intuition:
        "Momentum is conserved in every collision without outside forces. Kinetic energy is conserved only in an elastic one.",
      definition:
        "- Elastic: momentum and kinetic energy are both conserved.\n" +
        "- Inelastic: only momentum is conserved, and some kinetic energy becomes heat or sound.\n" +
        "- Perfectly inelastic: the bodies stick and move as one, and the loss is greatest.\n" +
        "- Common velocity after sticking: \\(v=\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}\\).\n" +
        "- Equal masses in an elastic head-on collision exchange velocities.\n" +
        "- Ball dropped from \\(h_1\\) that rises to \\(h_2\\): fraction of energy lost \\(=\\dfrac{h_1-h_2}{h_1}\\).",
      visualizationSlug: "imat-collision-momentum",
      formula: {
        label: "Bodies that stick together",
        latex: "v=\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}",
      },
      authoredExample: {
        prompt: "A 3 kg body at 4 m/s hits a 1 kg body at rest and they stick. Find the common speed and the loss of kinetic energy.",
        steps: [
          "\\(v=\\dfrac{12}{4}=3\\).",
          "Before: 24 J. After: \\(\\dfrac12(4)(9)=18\\) J.",
        ],
        answer: "3 m/s and 6 J",
      },
      selfCheckExample: {
        prompt: "A ball hits an equal ball at rest, head-on and elastically, at 5 m/s. Find both speeds after it.",
        steps: [
          "Equal masses exchange velocities.",
        ],
        answer: "0 and 5 m/s",
      },
      practiceSet: [
        { prompt: "Coefficient of restitution of an elastic collision?", answer: "1" },
        { prompt: "Coefficient of restitution when the bodies stick?", answer: "0" },
        { prompt: "Is total energy conserved in an inelastic collision?", answer: "yes", method: "Some of it becomes heat." },
        { prompt: "Conserved in every collision?", answer: "momentum" },
      ],
      pyqExampleId: "1c82b583-dbf1-4934-a52a-08765e9a537c",
      traps: [
        {
          title: "Total energy and kinetic energy",
          body: "In an inelastic collision the kinetic energy falls, but the total energy does not. An option says that total energy is not conserved, and it is false.",
        },
        {
          title: "Partial or perfect",
          body: "\"Move together\" always means perfectly (completely) inelastic. The word partial is there to distract.",
        },
      ],
    },
  ],
};
