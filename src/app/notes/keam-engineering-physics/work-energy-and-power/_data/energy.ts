import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WE_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Kinetic, Potential and Spring Energy",
  title: "Kinetic, Potential and Spring Energy",
  oneLineDefinition:
    "Kinetic energy and momentum, the energy of a spring, and conservation of mechanical energy.",
  whyItMatters:
    "14 questions: 2 from KEAM Pharmacy and 12 from KEAM Engineering (5 from 2026). Write each energy with its square, then compare.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwe-momentum",
      name: "Kinetic energy and momentum",
      intuition:
        "Both quantities depend on mass and speed. Removing the speed gives one relation, and it answers most ratio questions.",
      definition:
        "- \\(K=\\dfrac12mv^2=\\dfrac{p^2}{2m}\\), so \\(p=\\sqrt{2mK}\\).\n" +
        "- Same \\(p\\): \\(K\\propto\\dfrac1m\\). Same \\(K\\): \\(p\\propto\\sqrt m\\). Same \\(v\\): \\(K\\propto m\\).\n" +
        "- One body: \\(K\\propto v^2\\propto p^2\\).\n" +
        "- A body at rest that breaks in two: the pieces have equal and opposite momenta, so the lighter piece has more energy.",
      formula: {
        label: "Kinetic energy and momentum",
        latex: "K=\\dfrac{p^2}{2m}",
      },
      authoredExample: {
        prompt: "A shell at rest breaks into pieces of 2 kg and 6 kg with total kinetic energy 80 J. Find the energy of the 6 kg piece.",
        steps: [
          "Same momentum, so \\(K_2:K_6=6:2=3:1\\).",
          "The heavier piece gets \\(\\dfrac14\\) of the total.",
        ],
        answer: "20 J",
      },
      selfCheckExample: {
        prompt: "The kinetic energy of a body rises by \\(44\\%\\). By how much does its momentum rise?",
        steps: [
          "\\(\\sqrt{1.44}=1.2\\).",
        ],
        answer: "\\(20\\%\\)",
      },
      practiceSet: [
        { prompt: "p = 6, m = 2: K?", answer: "9 J" },
        { prompt: "Same momentum, masses 1:4: ratio of K?", answer: "\\(4:1\\)" },
        { prompt: "Speed becomes 60 %: K becomes?", answer: "\\(36\\%\\)" },
        { prompt: "Same K, masses 1:9: ratio of p?", answer: "\\(1:3\\)" },
      ],
      pyqExampleId: "40b116d4-b869-439c-a673-ae63d30b59d9",
      traps: [
        {
          title: "Percentages are not proportional",
          body: "A rise of \\(21\\%\\) in \\(K\\) is a rise of \\(10\\%\\) in \\(p\\). Take the square root of the factor, not of the percentage.",
        },
        {
          title: "Reduced to, or reduced by",
          body: "\"Reduces to \\(49\\%\\)\" gives a speed of \\(70\\%\\). \"Reduced by\" would be a different question, and \\(30\\%\\) is printed for those who mix them.",
        },
        {
          title: "Heavier piece, less energy",
          body: "With equal momenta the energies are in the inverse ratio of the masses.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwe-spring",
      name: "Energy stored in a spring",
      intuition:
        "The force of a spring grows with the stretch, so the work is the area of a triangle. This gives the half and the square.",
      definition:
        "- \\(U=\\dfrac12kx^2\\), for stretch and for compression.\n" +
        "- From \\(x_1\\) to \\(x_2\\): \\(W=\\dfrac12k(x_2^2-x_1^2)\\).\n" +
        "- Block stopped by a spring: \\(\\dfrac12mv^2=\\dfrac12kx^2\\), so \\(x=v\\sqrt{\\dfrac mk}\\).\n" +
        "- Twice the stretch stores four times the energy.",
      formula: {
        label: "Block and spring",
        latex: "\\dfrac12mv^2=\\dfrac12kx^2",
      },
      authoredExample: {
        prompt: "A 2 kg block at 3 m/s runs into a spring with \\(k=1800\\) N/m on a smooth floor. Find the greatest compression.",
        steps: [
          "\\(x=v\\sqrt{\\dfrac mk}=3\\sqrt{\\dfrac{2}{1800}}=3\\times\\dfrac{1}{30}\\).",
        ],
        answer: "0.1 m",
      },
      selfCheckExample: {
        prompt: "Find the work to stretch a spring of \\(k=200\\) N/m from 10 cm to 20 cm.",
        steps: [
          "\\(\\dfrac12(200)(0.04-0.01)\\).",
        ],
        answer: "3 J",
      },
      practiceSet: [
        { prompt: "k = 100 N/m, x = 0.2 m: energy?", answer: "2 J" },
        { prompt: "Stretch made 3 times: energy?", answer: "9 times" },
        { prompt: "Energy for a compression equal to the stretch?", answer: "the same" },
        { prompt: "U = 8 J, x = 0.4 m: k?", answer: "100 N/m" },
      ],
      pyqExampleId: "9fb74e9b-91fe-4107-84cb-be03b18992cf",
      traps: [
        {
          title: "Square of the difference",
          body: "Use \\(x_2^2-x_1^2\\) and not \\((x_2-x_1)^2\\). The second is only for a spring that starts unstretched.",
        },
        {
          title: "Square the centimetres too",
          body: "\\(5\\) cm squared is \\(25\\times10^{-4}\\text{ m}^2\\). Changing the unit once and not squaring it is a common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwe-conserve",
      name: "Conservation of mechanical energy",
      intuition:
        "If only gravity does work, the sum of kinetic and potential energy does not change. So speed and height can be exchanged.",
      definition:
        "- \\(\\dfrac12mv^2+mgh\\) is constant without friction.\n" +
        "- Height reached with kinetic energy \\(K\\): \\(h=\\dfrac{K}{mg}\\).\n" +
        "- Vertical circle on a string, just taut at the top: \\(v_{top}=\\sqrt{gr}\\).\n" +
        "- Then the speed at the bottom is \\(\\sqrt{5gr}\\), and at the side \\(\\sqrt{3gr}\\).",
      visualizationSlug: "wep-energy-conservation-track",
      formula: {
        label: "Full vertical circle",
        latex: "v_{bottom}=\\sqrt{5gr},\\qquad v_{top}=\\sqrt{gr}",
      },
      authoredExample: {
        prompt: "A stone on a string of 2 m just completes a vertical circle (\\(g=10\\)). Find its speeds at the top and the bottom.",
        steps: [
          "Top: \\(\\sqrt{10\\times2}\\).",
          "Bottom: \\(\\sqrt{5\\times10\\times2}\\).",
        ],
        answer: "\\(2\\sqrt5\\) m/s and 10 m/s",
      },
      selfCheckExample: {
        prompt: "A 0.2 kg ball is thrown up with 12 J of kinetic energy (\\(g=10\\)). How high does it go?",
        steps: [
          "\\(h=\\dfrac{12}{0.2\\times10}\\).",
        ],
        answer: "6 m",
      },
      practiceSet: [
        { prompt: "Speed at the foot of a smooth slope 5 m high, g = 10?", answer: "10 m/s" },
        { prompt: "Ratio of bottom speed to top speed, just completing the circle?", answer: "\\(\\sqrt5:1\\)" },
        { prompt: "50 J at the top, all potential: K at half the height?", answer: "25 J" },
        { prompt: "Tension at the top when just taut?", answer: "zero" },
      ],
      pyqExampleId: "58bcaa7f-7043-41ec-99bf-fb9ec57acd8a",
      traps: [
        {
          title: "Which point is meant",
          body: "\\(\\sqrt{gr}\\) is the speed at the top. The least speed to be given at the lowest point is \\(\\sqrt{5gr}\\).",
        },
        {
          title: "Length in metres",
          body: "A string of 50 cm is 0.5 m. Keeping 50 gives a speed ten times too large.",
        },
      ],
    },
  ],
};
