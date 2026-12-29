import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_EI_MOTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Motional EMF and Inductance",
  title: "Motional EMF and Inductance",
  oneLineDefinition:
    "The emf of a rod or loop that moves through a field, and how coils react to a changing current.",
  whyItMatters:
    "6 questions, 3 of them from 2023. Ask when the flux changes, and when it does not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpei-motional",
      name: "Motional emf",
      intuition:
        "When a rod moves across a field, the charges in it move too and feel a force along the rod. They collect at the ends, and the rod becomes like a small cell.",
      definition:
        "- \\(\\varepsilon=Blv\\) when \\(B\\), \\(l\\) and \\(v\\) are at right angles.\n" +
        "- Falling rod, level, east-west: it cuts \\(B_H\\), with \\(v=gt\\).\n" +
        "- Loop entering a field: emf \\(Blv\\). Fully inside: 0. Leaving: \\(Blv\\) with the other sign.\n" +
        "- Time to enter: \\(\\dfrac{\\text{side}}v\\).\n" +
        "- Rod that turns about one end: \\(\\dfrac12B\\omega l^2\\).",
      visualizationSlug: "jee-moving-rod-emf",
      formula: {
        label: "Rod that moves",
        latex: "\\varepsilon=Blv",
      },
      authoredExample: {
        prompt: "A rod of 0.5 m slides at 4 m/s on rails across a field of 0.2 T. The circuit has \\(2\\ \\Omega\\). Find the current and the force needed.",
        steps: [
          "\\(\\varepsilon=0.4\\) V, \\(i=0.2\\) A.",
          "\\(F=Bil=0.2\\times0.2\\times0.5\\).",
        ],
        answer: "0.2 A and 0.02 N",
      },
      selfCheckExample: {
        prompt: "A square loop of side 3 cm enters a field at 1 cm/s. For how long is there an emf?",
        steps: [
          "\\(\\dfrac31\\).",
        ],
        answer: "3 s",
      },
      practiceSet: [
        { prompt: "Rod moves along B: emf?", answer: "Zero" },
        { prompt: "Rod of 1 m turns at 10 rad/s in 0.2 T: emf?", answer: "1 V" },
        { prompt: "Speed doubled: emf?", answer: "Doubled" },
        { prompt: "Rod outside the field: emf?", answer: "Zero" },
      ],
      pyqExampleId: "f7c7c0f8-e9fa-4890-9e57-69c3df078d7f",
      traps: [
        {
          title: "Blv, not Blx",
          body: "\\(Blx\\) is the flux. The emf is its rate of change, \\(Blv\\), and it does not grow with \\(x\\).",
        },
        {
          title: "Three parts of the graph",
          body: "The emf is there for 1 s, then zero for 4 s, then there again for 1 s with the other sign. Graphs with one sign only are wrong.",
        },
        {
          title: "Speed after 2 s",
          body: "\\(v=gt=20\\) m/s, and \\(3\\times10^{-5}\\times20=6\\times10^{-4}\\) V. With \\(v=10\\) you get \\(3\\times10^{-4}\\), which was printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpei-inductance",
      name: "Self and mutual inductance",
      intuition:
        "A coil has a kind of laziness. When you change its current, it makes an emf against the change, as a heavy cart resists a push. The inductance tells how lazy it is.",
      definition:
        "- \\(L=\\dfrac{N\\phi}I\\) and \\(\\varepsilon=L\\dfrac{\\Delta I}{\\Delta t}\\).\n" +
        "- Solenoid: \\(L=\\mu_0n^2Al\\), so \\(L\\propto N^2\\).\n" +
        "- Energy: \\(\\dfrac12LI^2\\).\n" +
        "- Mutual: \\(\\phi_2=MI_1\\), \\(\\varepsilon_2=M\\dfrac{\\Delta I_1}{\\Delta t}\\).\n" +
        "- Loop near a long wire: \\(M=\\dfrac{\\mu_0a}{2\\pi}\\ln\\dfrac{x+a}x\\). It falls with the distance.",
      formula: {
        label: "Self-induced emf",
        latex: "\\varepsilon=L\\dfrac{\\Delta I}{\\Delta t}",
      },
      authoredExample: {
        prompt: "A coil of 200 turns has a flux of \\(3\\times10^{-3}\\) Wb in each turn at 4 A. Find \\(L\\) and the energy stored.",
        steps: [
          "\\(L=\\dfrac{200\\times3\\times10^{-3}}4=0.15\\) H.",
          "\\(\\dfrac12\\times0.15\\times16\\).",
        ],
        answer: "0.15 H and 1.2 J",
      },
      selfCheckExample: {
        prompt: "Two coils have \\(M=0.2\\) H. The current in one falls from 5 A to 0 in 0.01 s. Find the emf in the other.",
        steps: [
          "\\(0.2\\times500\\).",
        ],
        answer: "100 V",
      },
      practiceSet: [
        { prompt: "Turns doubled, same size: L?", answer: "4 times" },
        { prompt: "Constant current in a coil: emf?", answer: "Zero" },
        { prompt: "Unit of M?", answer: "henry" },
        { prompt: "Current doubled: energy in the coil?", answer: "4 times" },
      ],
      pyqExampleId: "ed138008-7fda-4ac4-8460-17194f51bc5b",
      traps: [
        {
          title: "Henry or millihenry",
          body: "\\(L=0.1\\) H is 100 mH. The option 0.1 mH has the right digits and the wrong unit.",
        },
        {
          title: "Change, not value",
          body: "Use \\(5-2=3\\) A in 0.3 s, so 10 A/s. Do not divide 5 by 0.3.",
        },
        {
          title: "A smooth fall",
          body: "\\(M\\) becomes smaller and flatter as the loop moves away, but it never becomes zero. A straight line down to zero is wrong.",
        },
      ],
    },
  ],
};
