import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_TD_PROCESSES_NOTE: SubtopicNote = {
  subtopicName: "First Law and Processes",
  title: "First Law and Processes",
  oneLineDefinition:
    "Heat, work and internal energy, the four named processes, and work read from a graph.",
  whyItMatters:
    "4 questions, 3 of them EASY. Ask what is constant, then look at the graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcptd-first",
      name: "First law and the four processes",
      intuition:
        "Internal energy is like the money in an account. It can come in as heat and go out as work, in many ways. But the change in the balance depends only on the first and the last day.",
      definition:
        "- \\(\\Delta U=Q-W\\), with \\(W\\) the work done by the gas.\n" +
        "- \\(\\Delta U\\) depends only on the two states. \\(Q\\) and \\(W\\) depend on the path.\n" +
        "- Isothermal: \\(T\\) constant, \\(PV\\) constant. Isobaric: \\(P\\) constant.\n" +
        "- Isochoric: \\(V\\) constant, \\(W=0\\). Adiabatic: \\(Q=0\\), \\(PV^\\gamma\\) constant.\n" +
        "- An adiabatic curve is steeper than an isothermal one.",
      visualizationSlug: "ht-pv-process-diagram",
      formula: {
        label: "First law",
        latex: "\\Delta U=Q-W",
      },
      authoredExample: {
        prompt: "On path 1 a gas takes in 90 J of heat and does 40 J of work. On path 2, between the same states, it does 15 J of work. How much heat does it take in on path 2?",
        steps: [
          "\\(\\Delta U=90-40=50\\) J.",
          "\\(Q=50+15\\).",
        ],
        answer: "65 J",
      },
      selfCheckExample: {
        prompt: "A gas is squeezed adiabatically, and 30 J of work is done on it. Find \\(\\Delta U\\).",
        steps: [
          "\\(Q=0\\) and \\(W=-30\\) J.",
        ],
        answer: "+30 J",
      },
      practiceSet: [
        { prompt: "ΔU of an ideal gas in an isothermal process?", answer: "Zero" },
        { prompt: "Work in an isochoric process?", answer: "Zero" },
        { prompt: "ΔU over a full cycle?", answer: "Zero" },
        { prompt: "Heat in an adiabatic process?", answer: "Zero" },
      ],
      pyqExampleId: "8d4eac59-401b-4324-81eb-94fb0f2b6919",
      traps: [
        {
          title: "Minus, not plus",
          body: "\\(Q_1+W_1=Q_2+W_2\\) was printed. The state fixes the difference \\(Q-W\\), not the sum.",
        },
        {
          title: "Baric means pressure",
          body: "Isobaric is constant pressure, like a barometer. Constant volume is isochoric. The option mixed up these two.",
        },
        {
          title: "A curve, not a line",
          body: "\\(P\\propto\\dfrac1V\\) is a hyperbola that never touches the axes. A straight line that falls is not an isotherm.",
        },
        {
          title: "Look for \"not true\"",
          body: "Three of the four statements in the 2026 question were right. Underline the word \"not\" before you read them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcptd-work",
      name: "Work as an area",
      intuition:
        "A gas pushes a piston, and force times distance is pressure times change in volume. On a graph of pressure and volume this is the area under the line. In a cycle, what remains is the area inside.",
      definition:
        "- Work of the gas: area under the \\(P\\)-\\(V\\) curve.\n" +
        "- Constant pressure: \\(W=P\\,\\Delta V\\).\n" +
        "- Cycle: \\(W=\\) area inside the loop.\n" +
        "- Clockwise: \\(W>0\\). Anticlockwise: \\(W<0\\).\n" +
        "- Over a cycle \\(Q=W\\), because \\(\\Delta U=0\\).",
      formula: {
        label: "Triangle on the graph",
        latex: "W=\\dfrac12\\,\\Delta V\\,\\Delta P",
      },
      authoredExample: {
        prompt: "A gas goes clockwise round a rectangle on the \\(P\\)-\\(V\\) graph, between \\(10^5\\) Pa and \\(3\\times10^5\\) Pa and between 2 and 5 litres. Find the work.",
        steps: [
          "\\(2\\times10^5\\times3\\times10^{-3}\\).",
        ],
        answer: "600 J",
      },
      selfCheckExample: {
        prompt: "A gas expands from 1 litre to 5 litres at \\(10^5\\) Pa. Find the work.",
        steps: [
          "\\(10^5\\times4\\times10^{-3}\\).",
        ],
        answer: "400 J",
      },
      practiceSet: [
        { prompt: "Work in free expansion?", answer: "Zero" },
        { prompt: "Loop run the other way: work?", answer: "Same size, minus sign" },
        { prompt: "1 litre in m³?", answer: "\\(10^{-3}\\)" },
        { prompt: "Compression: work done by the gas is?", answer: "Negative" },
      ],
      pyqExampleId: "c19cdf4d-cca1-4d25-bc90-222f1e3baeb9",
      traps: [
        {
          title: "Differences, not the readings",
          body: "The sides of the triangle are \\(3V_0-V_0\\) and \\(3p_0-p_0\\), so \\(\\dfrac12\\times2\\times2=2\\). With 3 and 3 you get 4.5, which was the first option.",
        },
        {
          title: "Remember the half",
          body: "\\(2V_0\\times2p_0=4p_0V_0\\) is the area of a rectangle. A triangle is half of it.",
        },
        {
          title: "The kind of gas is not needed",
          body: "\"Monoatomic\" matters for heat and for internal energy. The work is only an area.",
        },
      ],
    },
  ],
};
