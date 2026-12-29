import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_AC_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "RMS Values and Impedance",
  title: "RMS Values and Impedance",
  oneLineDefinition:
    "Reading an AC equation, and the current in circuits with a resistor, a coil and a capacitor.",
  whyItMatters:
    "8 questions, 3 from 2025 and 2 from 2026. Rms is what meters and labels show.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpac-rms",
      name: "RMS values",
      intuition:
        "An alternating current changes all the time, and its average is zero. But a heater gets hot in both directions. The rms value is the steady current that would heat just as much.",
      definition:
        "- \\(V=V_0\\sin\\omega t\\), \\(V_{rms}=\\dfrac{V_0}{\\sqrt2}\\approx0.707V_0\\).\n" +
        "- \\(f=\\dfrac\\omega{2\\pi}\\). \\(\\omega=314\\) means 50 Hz.\n" +
        "- Two parts at \\(90^\\circ\\): peak \\(\\sqrt{a^2+b^2}\\).\n" +
        "- Lamp: \\(P=V_{rms}I_{rms}\\).\n" +
        "- The supply in our homes: 220 V rms, 311 V peak, 50 Hz.",
      formula: {
        label: "Rms value",
        latex: "V_{rms}=\\dfrac{V_0}{\\sqrt2}",
      },
      authoredExample: {
        prompt: "\\(i=6\\sin\\omega t+8\\cos\\omega t\\) in ampere. Find the peak and the rms current.",
        steps: [
          "\\(\\sqrt{36+64}=10\\) A.",
          "\\(\\dfrac{10}{\\sqrt2}\\).",
        ],
        answer: "10 A and 7.07 A",
      },
      selfCheckExample: {
        prompt: "\\(V=100\\sqrt2\\sin(628t)\\). Find the rms voltage and the frequency.",
        steps: [
          "\\(\\dfrac{628}{6.28}\\).",
        ],
        answer: "100 V and 100 Hz",
      },
      practiceSet: [
        { prompt: "Average of a sine current over one cycle?", answer: "Zero" },
        { prompt: "Peak 5√2 A: rms?", answer: "5 A" },
        { prompt: "What does an AC voltmeter read?", answer: "Rms value" },
        { prompt: "Period at 50 Hz?", answer: "0.02 s" },
      ],
      pyqExampleId: "16377e15-15bc-46c7-8ef2-5c034acb20b7",
      traps: [
        {
          title: "Squares under the root",
          body: "\\(i_1\\) and \\(i_2\\) do not reach their peaks together, so \\(\\dfrac{i_1+i_2}{\\sqrt2}\\) is too large. Add the squares.",
        },
        {
          title: "The number with t is ω",
          body: "314 is not the frequency. Divide it by \\(2\\pi\\): 50 Hz. The option 100 Hz comes from dividing by \\(\\pi\\) only.",
        },
        {
          title: "Labels are rms",
          body: "220 V of a source is already the rms value. So \\(I=\\dfrac{100}{220}=0.454\\) A without any \\(\\sqrt2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpac-impedance",
      name: "Phase and impedance",
      intuition:
        "A coil makes the current late, and a capacitor makes it early. In a series circuit the two work against each other. Only their difference remains, and it stands at right angles to the resistor.",
      definition:
        "- \\(X_L=\\omega L\\) grows with \\(f\\). \\(X_C=\\dfrac1{\\omega C}\\) falls with \\(f\\).\n" +
        "- \\(Z=\\sqrt{R^2+(X_L-X_C)^2}\\), \\(I=\\dfrac VZ\\).\n" +
        "- \\(R\\): in phase. \\(L\\): current \\(90^\\circ\\) behind. \\(C\\): current \\(90^\\circ\\) ahead.\n" +
        "- \\(V=\\sqrt{V_R^2+(V_L-V_C)^2}\\).\n" +
        "- \\(X_C>X_L\\): capacitive, at low frequency. \\(X_L>X_C\\): inductive.\n" +
        "- Power: \\(V_{rms}I_{rms}\\cos\\phi\\), \\(\\cos\\phi=\\dfrac RZ\\).",
      formula: {
        label: "Impedance",
        latex: "Z=\\sqrt{R^2+(X_L-X_C)^2}",
      },
      authoredExample: {
        prompt: "\\(R=12\\ \\Omega\\), \\(X_L=21\\ \\Omega\\) and \\(X_C=5\\ \\Omega\\) are in series at 60 V. Find the current and the power.",
        steps: [
          "\\(Z=\\sqrt{144+256}=20\\ \\Omega\\), \\(I=3\\) A.",
          "\\(P=I^2R\\).",
        ],
        answer: "3 A and 108 W",
      },
      selfCheckExample: {
        prompt: "In a series circuit \\(V_R=40\\) V, \\(V_L=70\\) V and \\(V_C=40\\) V. Find the voltage of the source.",
        steps: [
          "\\(\\sqrt{1600+900}\\).",
        ],
        answer: "50 V",
      },
      practiceSet: [
        { prompt: "Frequency doubled: X of a capacitor?", answer: "Half" },
        { prompt: "X of a coil for DC?", answer: "Zero" },
        { prompt: "Power factor of a pure coil?", answer: "Zero" },
        { prompt: "R = 5 Ω, Z = 10 Ω: power factor?", answer: "0.5" },
      ],
      pyqExampleId: "927817f4-0807-41d0-9fdd-9cf8096c0802",
      traps: [
        {
          title: "Coil and capacitor together",
          body: "\\(V_L=240\\) V and \\(V_C=160\\) V are opposite, so together they give 80 V. 400 V comes from adding them.",
        },
        {
          title: "Microfarad and 1000",
          body: "\\(\\dfrac1{1000\\times2\\times10^{-6}}=500\\ \\Omega\\). Then \\(900-500=400\\), and \\(300,400\\) give 500. The option \\(400\\ \\Omega\\) stops one step early.",
        },
        {
          title: "Low frequency is capacitive",
          body: "To the left of the crossing point \\(X_C\\) is the larger one. At the crossing the circuit is a pure resistor.",
        },
        {
          title: "A resistor does not shift",
          body: "With a pure resistor voltage and current rise and fall together. \\(90^\\circ\\) belongs to the coil and the capacitor.",
        },
      ],
    },
  ],
};
