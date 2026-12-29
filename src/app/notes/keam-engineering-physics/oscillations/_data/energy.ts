import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_OS_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Velocity, Acceleration and Energy in SHM",
  title: "Velocity, Acceleration and Energy in SHM",
  oneLineDefinition:
    "What is zero and what is greatest at the centre and at the ends.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (5 from 2024). The energy goes with the square of the amplitude.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepos-velocity",
      name: "Velocity and acceleration",
      intuition:
        "At the centre the particle is fastest and the force is zero. At the ends it stops for a moment and the force is greatest.",
      definition:
        "- \\(v=\\omega\\sqrt{A^2-x^2}\\), greatest \\(\\omega A\\) at the centre.\n" +
        "- \\(a=-\\omega^2x\\), greatest in size at the ends.\n" +
        "- For \\(x=A\\cos\\omega t\\): \\(v=-A\\omega\\sin\\omega t\\) and \\(a=-A\\omega^2\\cos\\omega t\\).\n" +
        "- \\(\\omega=\\dfrac{a_{max}}{v_{max}}\\).\n" +
        "- Since \\(a_{max}=\\omega^2A\\), the angular frequency is \\(\\sqrt{a/x}\\) at any point.",
      formula: {
        label: "Speed at a position",
        latex: "v=\\omega\\sqrt{A^2-x^2}",
      },
      authoredExample: {
        prompt: "The greatest speed is 2 m/s and the greatest acceleration is \\(8\\text{ m s}^{-2}\\). Find \\(\\omega\\) and \\(A\\).",
        steps: [
          "\\(\\omega=\\dfrac82=4\\).",
          "\\(A=\\dfrac{v_{max}}{\\omega}\\).",
        ],
        answer: "4 rad/s and 0.5 m",
      },
      selfCheckExample: {
        prompt: "A particle has \\(A=5\\) cm and \\(\\omega=2\\) rad/s. Find its speed at \\(x=3\\) cm.",
        steps: [
          "\\(2\\sqrt{25-9}\\).",
        ],
        answer: "8 cm/s",
      },
      practiceSet: [
        { prompt: "Acceleration at the mean position?", answer: "zero" },
        { prompt: "Speed at the ends?", answer: "zero" },
        { prompt: "Speed at the centre for A = 0.1 m, ω = 10 rad/s?", answer: "1 m/s" },
        { prompt: "Amplitude doubled, same period: greatest acceleration?", answer: "doubled" },
      ],
      pyqExampleId: "944e3add-88a9-4558-9c24-640cd41b3b71",
      traps: [
        {
          title: "Both cannot be greatest together",
          body: "Where the speed is greatest the acceleration is zero. An option says that both are greatest at the centre.",
        },
        {
          title: "Order of the two answers",
          body: "Read whether velocity or acceleration is asked first. At \\(\\dfrac T2\\) for a cosine start the velocity is zero and the acceleration is not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepos-total",
      name: "Energy in SHM",
      intuition:
        "Energy changes from kinetic to potential and back twice in every cycle. The sum stays constant.",
      definition:
        "- \\(E=\\dfrac12m\\omega^2A^2=\\dfrac12kA^2\\).\n" +
        "- \\(U=E\\dfrac{x^2}{A^2}\\) and \\(K=E\\left(1-\\dfrac{x^2}{A^2}\\right)\\).\n" +
        "- \\(K=U\\) at \\(x=\\dfrac{A}{\\sqrt2}\\approx0.707A\\).\n" +
        "- The greatest kinetic energy equals the greatest potential energy.\n" +
        "- Both energies repeat with the period \\(\\dfrac T2\\).",
      visualizationSlug: "jee-shm-energy-graphs",
      formula: {
        label: "Total energy",
        latex: "E=\\dfrac12m\\omega^2A^2",
      },
      authoredExample: {
        prompt: "A 0.1 kg body has an amplitude of 5 cm and a period of \\(\\dfrac{\\pi}{10}\\) s. Find its total energy.",
        steps: [
          "\\(\\omega=20\\) rad/s.",
          "\\(\\dfrac12(0.1)(400)(25\\times10^{-4})\\).",
        ],
        answer: "0.05 J",
      },
      selfCheckExample: {
        prompt: "At what fraction of the total energy is the kinetic energy when \\(x=\\dfrac A2\\)?",
        steps: [
          "\\(1-\\dfrac14\\).",
        ],
        answer: "\\(\\dfrac34\\)",
      },
      practiceSet: [
        { prompt: "Amplitude doubled: energy?", answer: "4 times" },
        { prompt: "Period of the motion is 6 s: period of the kinetic energy?", answer: "3 s" },
        { prompt: "Potential energy at the centre?", answer: "zero" },
        { prompt: "\\(U\\) at \\(x=\\dfrac A3\\)?", answer: "\\(\\dfrac E9\\)" },
      ],
      pyqExampleId: "5fe92016-8313-4db4-b651-964e0a6c9de3",
      traps: [
        {
          title: "Centimetres and grams",
          body: "\\(2\\) cm squared is \\(4\\times10^{-4}\\text{ m}^2\\). A lost factor turns millijoule into joule, and both are among the options.",
        },
        {
          title: "Period of the energy",
          body: "It is half of the period of the motion, not double. In each full swing the energy is greatest twice.",
        },
        {
          title: "Half the way is not half the energy",
          body: "At \\(\\dfrac A2\\) the potential energy is \\(\\dfrac E4\\). The energies are equal at \\(0.707A\\).",
        },
      ],
    },
  ],
};
