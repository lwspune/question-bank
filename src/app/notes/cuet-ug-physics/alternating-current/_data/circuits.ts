import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_AC_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "AC Circuits: Reactance, LCR Resonance and Power",
  title: "AC Circuits: Reactance, LCR Resonance and Power",
  oneLineDefinition:
    "Peak, rms and average values of AC, how a resistor, inductor and capacitor each respond, the series LCR circuit and resonance, and the power an AC circuit uses.",
  whyItMatters:
    "This page has all 9 of the chapter's questions. One asks what a 220 V, 50 Hz rating means. Four are on a pure inductor or capacitor: the phase of the current (twice), the current through an inductor, and which conducts DC. Three are on the LCR circuit: L from a DC and an AC reading, C for resonance, and reactance graphs. One matches circuits to the power they use.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpac-rms",
      name: "Peak, rms and average values",
      intuition:
        "An AC voltage swings from positive to negative and back, so over a full cycle it averages to zero. The useful figure is the rms value, the steady DC voltage that would heat a resistor equally. Every voltage printed on a socket or appliance is an rms value.",
      definition:
        "- \\(v = V_0\\sin\\omega t\\), with \\(\\omega = 2\\pi f\\); one cycle lasts \\(T = \\dfrac{1}{f}\\).\n" +
        "- **rms value**: \\(V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt2} \\approx 0.707V_0\\); the same for current.\n" +
        "- Average over a full cycle: zero. Average over a half cycle: \\(\\dfrac{2V_0}{\\pi} \\approx 0.637V_0\\).\n" +
        "- A source rated 220 V has \\(V_{\\text{rms}} = 220\\) V and a peak of \\(220\\sqrt2 \\approx 311\\) V.\n" +
        "- In a resistor the current and voltage are in phase.",
      formula: {
        label: "rms value",
        latex: "V_{\\text{rms}} = \\frac{V_0}{\\sqrt2}, \\qquad I_{\\text{rms}} = \\frac{I_0}{\\sqrt2}",
      },
      authoredExample: {
        prompt: "An AC current has a peak of 5 A. Find its rms value and its average over one full cycle.",
        steps: ["\\(I_{\\text{rms}} = \\dfrac{5}{\\sqrt2} \\approx 3.54\\ \\text{A}\\); the full-cycle average is zero."],
        answer: "3.54 A rms; average 0",
      },
      selfCheckExample: {
        prompt: "A 110 V AC supply is rated by its rms value. What is its peak voltage?",
        steps: ["\\(V_0 = \\sqrt2 \\times 110 \\approx 156\\ \\text{V}\\)."],
        answer: "About 156 V",
      },
      practiceSet: [
        { prompt: "How long is one cycle of 60 Hz AC?", answer: "1/60 s" },
        { prompt: "What is the phase difference between current and voltage in a pure resistor?", answer: "Zero" },
        { prompt: "What is the average of an AC voltage over a half cycle, as a fraction of its peak?", answer: "2/π, about 0.637" },
      ],
      pyqExampleId: "0a5508db-48ad-4054-959d-7d6352d8d0f4",
      traps: [
        {
          title: "The rating is rms, not peak",
          body: "\"220 V\" is the rms value. The peak is \\(220\\sqrt2\\) V, and the average over a full cycle is 0.",
        },
        {
          title: "Full cycle versus half cycle",
          body: "Over a full cycle the average is zero; over a half cycle it is \\(2V_0/\\pi\\). Check which period the question means.",
        },
        {
          title: "ω is 2πf",
          body: "A 50 Hz supply has \\(\\omega = 100\\pi\\) rad/s, not 50. Every reactance uses ω.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpac-reactance",
      name: "Inductors and capacitors in AC: reactance and phase",
      intuition:
        "An inductor resists CHANGE in current, so it opposes fast AC more than slow AC and does not oppose DC at all. A capacitor must charge and discharge each cycle, so it passes fast AC easily and blocks DC completely. Both shift the current a quarter cycle from the voltage, in opposite directions.",
      definition:
        "- **Inductive reactance** \\(X_L = \\omega L = 2\\pi fL\\): grows in proportion to frequency; zero on DC.\n" +
        "- **Capacitive reactance** \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi fC}\\): falls as 1/f; infinite on DC.\n" +
        "- \\(I_{\\text{rms}} = \\dfrac{V_{\\text{rms}}}{X}\\), like Ohm's law.\n" +
        "- Resistor: current and voltage in phase. Pure inductor: current LAGS voltage by π/2. Pure capacitor: current LEADS voltage by π/2.\n" +
        "- On steady DC an inductor conducts like a wire (only its wire's small resistance); a capacitor charges once and then blocks the current.",
      formula: {
        label: "Reactance",
        latex: "X_L = \\omega L = 2\\pi fL, \\qquad X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}",
      },
      authoredExample: {
        prompt: "Find the reactance of a 10 µF capacitor at 50 Hz (take π = 3.14).",
        steps: ["\\(X_C = \\dfrac{1}{2\\pi fC} = \\dfrac{1}{2 \\times 3.14 \\times 50 \\times 10^{-5}} \\approx 318\\ \\Omega\\)."],
        answer: "About 318 Ω",
      },
      selfCheckExample: {
        prompt: "The frequency of the supply across a capacitor is doubled, at the same voltage. What happens to the current?",
        steps: ["\\(X_C = 1/2\\pi fC\\) halves, so \\(I = V/X_C\\) doubles."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "In which element does the current lead the voltage by π/2?", answer: "A pure capacitor" },
        { prompt: "The frequency is doubled. What happens to an inductor's reactance?", answer: "It doubles" },
        { prompt: "Which element blocks DC?", answer: "A capacitor" },
        { prompt: "Find the rms current through a 0.5 H inductor on a 100 V, 50 Hz supply (π = 3.14).", answer: "About 0.64 A" },
      ],
      pyqExampleId: "5f39446f-d23f-473d-9a2a-c54e1d55000a",
      traps: [
        {
          title: "Inductor lags, capacitor leads",
          body: "The current LAGS in an inductor and LEADS in a capacitor. A common memory aid: in \"CIVIL\", in C the current I comes before V, and in L the voltage V comes before I.",
        },
        {
          title: "An inductor does not have infinite resistance on DC",
          body: "On steady DC the current is constant, so an inductor induces nothing and acts as a plain wire. It is the capacitor that blocks DC.",
        },
        {
          title: "Use 2πf, not f",
          body: "\\(X_L = 2\\pi fL\\). Forgetting the 2π gives an answer 6.28 times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpac-lcr",
      name: "The series LCR circuit and resonance",
      intuition:
        "In a series LCR circuit the inductor and capacitor push the phase in opposite directions, so their reactances partly cancel. When they cancel exactly the circuit acts like the resistor alone: the impedance is smallest and the current largest. That is resonance.",
      definition:
        "- **Impedance**: \\(Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}\\); \\(I_{\\text{rms}} = \\dfrac{V_{\\text{rms}}}{Z}\\).\n" +
        "- Phase angle: \\(\\tan\\phi = \\dfrac{X_L - X_C}{R}\\).\n" +
        "- **Resonance**: \\(X_L = X_C\\), at \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\), \\(f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\). Then Z = R and the current is greatest.\n" +
        "- For a given L and f, the capacitance for resonance is \\(C = \\dfrac{1}{4\\pi^{2}f^{2}L}\\).\n" +
        "- A coil has both R and L: on DC only R acts (\\(R = V/I\\)); on AC, \\(Z = \\sqrt{R^{2} + X_L^{2}}\\).\n" +
        "- Against frequency: R is flat, \\(X_L\\) a rising line, \\(X_C\\) a falling curve, and Z dips to a minimum at \\(f_0\\).",
      formula: {
        label: "Series LCR",
        latex: "Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
      },
      authoredExample: {
        prompt: "A series circuit has R = 30 Ω, X_L = 80 Ω and X_C = 40 Ω on a 100 V rms supply. Find Z and the rms current.",
        steps: [
          "\\(Z = \\sqrt{30^{2} + (80 - 40)^{2}} = \\sqrt{900 + 1600} = 50\\ \\Omega\\).",
          "\\(I = \\dfrac{100}{50} = 2\\ \\text{A}\\).",
        ],
        answer: "50 Ω, 2 A",
      },
      selfCheckExample: {
        prompt: "L = 0.1 H and C = 10 µF. Find the resonant angular frequency.",
        steps: ["\\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{10^{-6}}} = 1000\\ \\text{rad/s}\\)."],
        answer: "1000 rad/s",
      },
      practiceSet: [
        { prompt: "What is the impedance of a series LCR circuit at resonance?", answer: "R" },
        { prompt: "L is made four times larger. What happens to the resonant frequency?", answer: "It halves" },
        { prompt: "A coil draws 2 A from 12 V DC. What is its resistance?", answer: "6 Ω" },
        { prompt: "Which quantity's graph against frequency is a falling curve?", answer: "Capacitive reactance" },
      ],
      pyqExampleId: "71bf7a8f-716f-4b1a-9dd3-39feb66d6394",
      traps: [
        {
          title: "Reactances subtract, then add to R in quadrature",
          body: "\\(Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}\\). Adding R, X_L and X_C directly gives a value far too large.",
        },
        {
          title: "DC finds R, AC finds Z",
          body: "With a coil on DC only its resistance acts. The AC reading gives Z; then \\(X_L = \\sqrt{Z^{2} - R^{2}}\\), and \\(L = X_L/2\\pi f\\).",
        },
        {
          title: "The f in resonance is squared",
          body: "\\(C = 1/(4\\pi^{2}f^{2}L)\\). Converting kHz to Hz before squaring matters: 0.4 kHz is 400 Hz.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpac-power",
      name: "Power and power factor",
      intuition:
        "Only resistance turns electrical energy into heat. An inductor or capacitor stores energy for a quarter cycle and hands it back the next, so on average it uses none. The power factor measures how much of the supply's voltage times current is really used.",
      definition:
        "- Average power: \\(P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi\\); \\(\\cos\\phi\\) is the **power factor**, \\(\\cos\\phi = \\dfrac{R}{Z}\\).\n" +
        "- Pure resistor: φ = 0, power factor 1, maximum power.\n" +
        "- Pure inductor or capacitor: φ = 90°, power factor 0, no power used (a **wattless current**).\n" +
        "- In a series LCR circuit the power is used only in R: \\(P = I_{\\text{rms}}^{2}R\\).\n" +
        "- At resonance Z = R, power factor 1, and the power is greatest.",
      formula: {
        label: "AC power",
        latex: "P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z}",
      },
      authoredExample: {
        prompt: "A circuit with R = 30 Ω and Z = 50 Ω draws 2 A rms from a 100 V supply. Find the power factor and the power.",
        steps: [
          "\\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{30}{50} = 0.6\\).",
          "\\(P = 100 \\times 2 \\times 0.6 = 120\\ \\text{W}\\), the same as \\(I^{2}R = 4 \\times 30\\).",
        ],
        answer: "0.6, 120 W",
      },
      selfCheckExample: {
        prompt: "What average power does a pure capacitor use on AC?",
        steps: ["φ = 90°, so \\(\\cos\\phi = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the power factor of a purely resistive circuit?", answer: "1" },
        { prompt: "In a series LCR circuit, which element uses power?", answer: "Only the resistor" },
        { prompt: "What is a wattless current?", answer: "A current that uses no average power, in a pure L or C" },
      ],
      pyqExampleId: "e11893e1-0a72-4c3e-bbab-096eab8adde2",
      traps: [
        {
          title: "Inductors and capacitors use no average power",
          body: "Their power factor is zero, so \\(P = 0\\) however large the current. Only R dissipates energy.",
        },
        {
          title: "Power is greatest at resonance",
          body: "At resonance Z = R and the power factor is 1, so the circuit draws the most power it can.",
        },
        {
          title: "Power factor is R over Z",
          body: "\\(\\cos\\phi = R/Z\\), never X/Z. A circuit with more resistance compared with its impedance uses a larger share of \\(V_{\\text{rms}}I_{\\text{rms}}\\).",
        },
      ],
    },
  ],
};
