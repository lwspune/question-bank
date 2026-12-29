import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_AC_RESONANCE_NOTE: SubtopicNote = {
  subtopicName: "Resonance and Transformers",
  title: "Resonance and Transformers",
  oneLineDefinition:
    "The frequency at which coil and capacitor cancel, how sharp it is, and how power is sent far away.",
  whyItMatters:
    "8 questions, 2 from 2022 and 2 from 2024. Work with powers of ten carefully.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpac-resonance",
      name: "Resonance and LC oscillations",
      intuition:
        "Push a swing at its own rhythm and it goes high. A circuit has its own rhythm too. At this frequency coil and capacitor cancel, and the current becomes as large as it can be.",
      definition:
        "- \\(\\omega_0=\\dfrac1{\\sqrt{LC}}\\), \\(f_0=\\dfrac1{2\\pi\\sqrt{LC}}\\).\n" +
        "- At resonance: \\(X_L=X_C\\), \\(Z=R\\), phase 0, current greatest.\n" +
        "- \\(f_0\\propto\\dfrac1{\\sqrt C}\\).\n" +
        "- LC circuit: \\(q=q_0\\cos\\omega t\\), with \\(\\omega=\\dfrac1{\\sqrt{LC}}\\).\n" +
        "- Energy shared equally first at \\(\\omega t=\\dfrac\\pi4\\). All in the coil at \\(\\dfrac\\pi2\\).",
      formula: {
        label: "Resonance frequency",
        latex: "f_0=\\dfrac{1}{2\\pi\\sqrt{LC}}",
      },
      authoredExample: {
        prompt: "\\(L=0.02\\) H and \\(C=2\\ \\mu F\\) are in series with \\(10\\ \\Omega\\) at 50 V. Find \\(\\omega_0\\) and the current at resonance.",
        steps: [
          "\\(LC=4\\times10^{-8}\\), root \\(2\\times10^{-4}\\).",
          "\\(I=\\dfrac{50}{10}\\).",
        ],
        answer: "5000 rad/s and 5 A",
      },
      selfCheckExample: {
        prompt: "The capacitance is made 9 times as large. What happens to the resonance frequency?",
        steps: [
          "\\(f_0\\propto\\dfrac1{\\sqrt C}\\).",
        ],
        answer: "It becomes 1/3",
      },
      practiceSet: [
        { prompt: "Impedance at resonance?", answer: "R" },
        { prompt: "Power factor at resonance?", answer: "1" },
        { prompt: "LC circuit: energy all in the coil first at t = ?", answer: "\\(\\dfrac\\pi2\\sqrt{LC}\\)" },
        { prompt: "Does R change the resonance frequency (series)?", answer: "No" },
      ],
      pyqExampleId: "8a5e4eea-866e-4c3a-a138-f159b018ccb2",
      traps: [
        {
          title: "Angular frequency or frequency",
          body: "\\(10^5\\) is \\(\\omega_0\\) in rad/s. The options in Hz need the \\(2\\pi\\) below. \\(10^5\\) Hz was printed.",
        },
        {
          title: "A curve, not a line",
          body: "\\(f_0\\) against \\(C\\) falls steeply and then flattens. A straight falling line would mean \\(f_0=a-bC\\).",
        },
        {
          title: "Half of the energy, not of the charge",
          body: "Equal energies mean \\(q=\\dfrac{q_0}{\\sqrt2}\\), so \\(\\omega t=\\dfrac\\pi4\\). With \\(q=\\dfrac{q_0}2\\) you would get \\(\\dfrac\\pi3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpac-quality",
      name: "Quality factor",
      intuition:
        "A good radio picks one station and leaves out its neighbours. It needs a narrow, high peak of current. The quality factor says how narrow the peak is.",
      definition:
        "- \\(Q=\\dfrac{\\omega_0L}R=\\dfrac1R\\sqrt{\\dfrac LC}\\).\n" +
        "- \\(Q=\\dfrac{\\omega_0}{\\omega_2-\\omega_1}\\), resonance over band width.\n" +
        "- At \\(\\omega_1\\) and \\(\\omega_2\\): \\(Z=\\sqrt2R\\), and the power is one half.\n" +
        "- Sharp tuning: small \\(R\\), large \\(L\\), small \\(C\\).\n" +
        "- \\(Q\\) has no unit.",
      visualizationSlug: "cet-resonance-curve",
      formula: {
        label: "From the graph",
        latex: "Q=\\dfrac{\\omega_0}{\\omega_2-\\omega_1}",
      },
      authoredExample: {
        prompt: "\\(R=10\\ \\Omega\\), \\(L=0.4\\) H and \\(C=10\\ \\mu F\\). Find \\(Q\\).",
        steps: [
          "\\(\\sqrt{\\dfrac{0.4}{10^{-5}}}=\\sqrt{40000}=200\\).",
          "\\(\\dfrac{200}{10}\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "A circuit has \\(\\omega_0=2000\\) rad/s and half-power points at 1950 and 2050 rad/s. Find \\(Q\\).",
        steps: [
          "\\(\\dfrac{2000}{100}\\).",
        ],
        answer: "20",
      },
      practiceSet: [
        { prompt: "R doubled: Q?", answer: "Half" },
        { prompt: "Larger Q: wide or narrow band?", answer: "Narrow" },
        { prompt: "Current at the half-power points?", answer: "0.707 of the greatest" },
        { prompt: "C made 4 times: Q?", answer: "Half" },
      ],
      pyqExampleId: "963aa68b-41d8-480d-ac76-3536b454e484",
      traps: [
        {
          title: "Impedance has a lowest point",
          body: "The graph shows \\(Z\\), not the current. So resonance is at the bottom, and the two points lie where \\(Z\\) is \\(\\sqrt2\\) times the least value.",
        },
        {
          title: "Whole width",
          body: "\\(600-400=200\\), so \\(Q=\\dfrac{500}{200}=2.5\\). With half of the width, 100, you get 5, which was printed.",
        },
        {
          title: "Compare before you calculate",
          body: "In the 2024 question one option had the smallest \\(R\\), the largest \\(L\\) and the smallest \\(C\\). No root is needed. KEA left the question out of the marks, as outside the syllabus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpac-transformer",
      name: "Transformer and power lines",
      intuition:
        "Current heats the wires. If you send the same power with a high voltage, less current is needed, and less is lost. That is why the long lines carry thousands of volts.",
      definition:
        "- \\(\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}=\\dfrac{I_p}{I_s}\\).\n" +
        "- Ideal: power out \\(=\\) power in. The frequency stays the same.\n" +
        "- Line: \\(I=\\dfrac PV\\) with the high voltage, loss \\(=I^2R\\).\n" +
        "- Two wires: double the length for \\(R\\).\n" +
        "- \\(V\\) made 10 times: loss becomes \\(\\dfrac1{100}\\).\n" +
        "- A transformer does not work with steady DC.",
      formula: {
        label: "Loss in the line",
        latex: "P_{loss}=\\left(\\dfrac PV\\right)^2R",
      },
      authoredExample: {
        prompt: "600 kW are sent at 30 000 V over two wires of 10 km each. Each metre has \\(4\\times10^{-4}\\ \\Omega\\). Find the loss.",
        steps: [
          "\\(R=20000\\times4\\times10^{-4}=8\\ \\Omega\\).",
          "\\(I=20\\) A: \\(400\\times8\\).",
        ],
        answer: "3.2 kW",
      },
      selfCheckExample: {
        prompt: "A transformer has 200 and 50 turns and gets 240 V on the first coil. Find the output voltage.",
        steps: [
          "\\(240\\times\\dfrac{50}{200}\\).",
        ],
        answer: "60 V",
      },
      practiceSet: [
        { prompt: "Step-up transformer: current goes up or down?", answer: "Down" },
        { prompt: "Frequency after a transformer?", answer: "The same" },
        { prompt: "Why is the core made of thin sheets?", answer: "To reduce eddy currents" },
        { prompt: "Voltage doubled, same power: loss?", answer: "1/4" },
      ],
      pyqExampleId: "777c8be9-e3e2-4a83-ba2a-be512c3e071b",
      traps: [
        {
          title: "Two wires",
          body: "The current goes there and back, so the length is 40 km and \\(R=20\\ \\Omega\\). With one wire you get 4 kW, which was printed.",
        },
        {
          title: "Which voltage",
          body: "The line carries 45 000 V, not 220 V. With 220 V the current would be over 4000 A.",
        },
        {
          title: "Turns change the voltage, not the power",
          body: "A ratio of 10 changes voltage and current. The power out of an ideal transformer equals the power in.",
        },
      ],
    },
  ],
};
