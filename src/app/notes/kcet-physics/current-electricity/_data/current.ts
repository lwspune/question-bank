import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_CE_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Current and Drift Speed",
  title: "Current and Drift Speed",
  oneLineDefinition:
    "Charge from a graph, currents of different particles, and how slowly electrons drift.",
  whyItMatters:
    "7 questions, 3 of them from 2026. Charge is the area under the current graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpce-charge",
      name: "Current and number of electrons",
      intuition:
        "Current tells how much charge passes in one second. If the current changes, add up the small pieces of time. On a graph this sum is the area below the line.",
      definition:
        "- \\(I=\\dfrac qt\\), \\(q=ne\\).\n" +
        "- \\(q=\\) area under the \\(I\\)-\\(t\\) graph.\n" +
        "- Triangle: \\(\\dfrac12It\\). Trapezium: \\(\\dfrac{I_1+I_2}2t\\).\n" +
        "- The current points where positive charge moves, and opposite to negative charge.\n" +
        "- Electrons per second: \\(\\dfrac Ie\\), with \\(I=\\dfrac PV\\) for a lamp.",
      formula: {
        label: "Electrons in a time t",
        latex: "n=\\dfrac{It}{e}",
      },
      authoredExample: {
        prompt: "A current grows evenly from 0.2 A to 0.6 A in 8 s. How many electrons pass?",
        steps: [
          "\\(q=0.4\\times8=3.2\\) C.",
          "\\(\\dfrac{3.2}{1.6\\times10^{-19}}\\).",
        ],
        answer: "\\(2\\times10^{19}\\)",
      },
      selfCheckExample: {
        prompt: "In a tube \\(5\\times10^{18}\\) electrons per second go left and \\(5\\times10^{18}\\) protons per second go right. Find the current.",
        steps: [
          "Both give 0.8 A to the right.",
        ],
        answer: "1.6 A to the right",
      },
      practiceSet: [
        { prompt: "2 A for 1 minute: charge?", answer: "120 C" },
        { prompt: "Lamp 100 W at 200 V: current?", answer: "0.5 A" },
        { prompt: "Electrons per second for 1.6 A?", answer: "\\(10^{19}\\)" },
        { prompt: "Is current a vector?", answer: "No" },
      ],
      pyqExampleId: "59467afb-7362-4eaa-86be-e98e8c9ad390",
      traps: [
        {
          title: "Two parts of the graph",
          body: "From 0 to 10 s the area is 2 C and from 10 to 20 s it is 3 C. Take both, and change mA to A.",
        },
        {
          title: "Same direction cancels",
          body: "Electrons and protons that both move left cancel each other. Only the alpha particles are left, with 2 charges each: 3.2 A.",
        },
        {
          title: "Half of the rectangle",
          body: "Current falls to zero in a straight line, so the area is a triangle: 20 C, not 40 C.",
        },
        {
          title: "Power is not current",
          body: "60 W at 120 V is 0.5 A. Find the current first, then divide by \\(e\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpce-drift",
      name: "Drift speed and mobility",
      intuition:
        "Electrons in a wire rush about in all directions. A field adds a very slow common walk, like a crowd that is pushed gently to one side. This walk is the drift.",
      definition:
        "- \\(I=neAv_d\\).\n" +
        "- \\(v_d=\\dfrac{eE\\tau}m=\\mu E\\).\n" +
        "- Mobility \\(\\mu=\\dfrac{v_d}E=\\dfrac{e\\tau}m\\): it depends on material and temperature.\n" +
        "- Wire of changing thickness: \\(I\\) is the same, \\(v_d\\propto\\dfrac1A\\).\n" +
        "- Current density: \\(J=\\dfrac IA=nev_d\\).",
      formula: {
        label: "Drift speed",
        latex: "v_d=\\dfrac{I}{neA}=\\mu E",
      },
      authoredExample: {
        prompt: "A wire of area \\(2\\times10^{-6}\\ m^2\\) has \\(n=5\\times10^{28}\\ m^{-3}\\) and carries 8 A. Find the drift speed.",
        steps: [
          "\\(neA=5\\times10^{28}\\times1.6\\times10^{-19}\\times2\\times10^{-6}=1.6\\times10^4\\).",
        ],
        answer: "\\(5\\times10^{-4}\\) m/s",
      },
      selfCheckExample: {
        prompt: "A wire becomes half as wide in diameter at one point. Compare the drift speeds.",
        steps: [
          "\\(A\\) is \\(\\dfrac14\\) there.",
        ],
        answer: "4 times as fast in the thin part",
      },
      practiceSet: [
        { prompt: "Unit of mobility?", answer: "\\(m^2\\,V^{-1}s^{-1}\\)" },
        { prompt: "Current doubled: drift speed?", answer: "Doubled" },
        { prompt: "Wire heated: relaxation time?", answer: "Shorter" },
        { prompt: "Field doubled, same temperature: mobility?", answer: "The same" },
      ],
      pyqExampleId: "817f4161-d44d-4db5-94a0-1a0a311684a7",
      traps: [
        {
          title: "Field also changes",
          body: "In a wire of changing thickness the field \\(E=\\rho J\\) is larger in the thin part. Only the current is the same everywhere.",
        },
        {
          title: "Mobility is not speed",
          body: "More current means more drift. Mobility is the speed for each unit of field, so it stays the same at constant temperature.",
        },
        {
          title: "Subtract the powers",
          body: "\\(10^6\\times10^{-10}=10^{-4}\\). \\(8.33\\times10^{-4}\\) comes from dividing the two numbers in place of multiplying them.",
        },
      ],
    },
  ],
};
