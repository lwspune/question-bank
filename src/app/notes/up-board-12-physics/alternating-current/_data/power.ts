import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AC_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power in AC Circuits and the Power Factor",
  title: "Power in AC Circuits and the Power Factor",
  oneLineDefinition:
    "The average power in an ac circuit is V_rms I_rms cos φ; cos φ = R/Z is the power factor, and a current 90° out of step with the voltage uses no power and is called wattless.",
  whyItMatters:
    "13 questions, from every year from 2023 to 2026. Wattless current is asked most: in 2024 and 2026 together with the power factor, and twice on its own in 2025. Average power from the equations of V and i came as an MCQ in 2023 and again in 2025 (the same numbers), with a cosine voltage and sine current giving zero power in 2026 and a pure capacitor giving zero in 2024. The rest: the power used by a coil of 10 Ω and 0.4 H on 6.5 V, 30 Hz (2024), the power factor from given reactances (2026), when the power factor is 1 (2026), impedance against reactance with the power factor formula (2025), and the rms value, period and phase from given i and v (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppac-average-power",
      name: "Average power in an ac circuit",
      intuition:
        "Power is voltage times current at each instant. When the two are in step, the product is always positive and energy flows in steadily. When they are out of step, part of each cycle the product turns negative and energy flows back to the source, so the average drops by the factor cos φ.",
      definition:
        "- \\(V = V_0\\sin\\omega t\\), \\(i = i_0\\sin(\\omega t + \\phi)\\). **Average power:** \\(P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi = \\dfrac{V_0 i_0}{2}\\cos\\phi\\).\n" +
        "- Only the resistance uses power: \\(P = I_{\\text{rms}}^2 R\\).\n" +
        "- Pure R: φ = 0, P = V_rms I_rms. Pure L or pure C: φ = 90°, **P = 0**.\n" +
        "- A sine voltage with a cosine current (or the reverse) are 90° apart: zero power.\n" +
        "- Reading φ from equations: it is the difference of the phase angles; put mA into amperes first.",
      formula: {
        label: "Average power",
        latex: "P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = \\frac{V_0 i_0}{2}\\cos\\phi = I_{\\text{rms}}^{2} R",
      },
      authoredExample: {
        prompt: "An ac circuit takes 2 A rms from a 220 V rms supply, the current lagging by 60°. Find the average power.",
        steps: ["\\(P = 220 \\times 2 \\times \\cos 60^\\circ = 220\\) W."],
        answer: "220 W",
      },
      selfCheckExample: {
        prompt: "In a circuit \\(V = 10\\sin\\omega t\\) V and \\(i = 3\\cos\\omega t\\) A. What average power is used?",
        steps: ["cos ωt = sin(ωt + 90°), so φ = 90° and cos φ = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What average power is used in a circuit containing only a capacitor?", answer: "Zero" },
        { prompt: "Which element of an LCR circuit uses power?", answer: "Only the resistor" },
      ],
      pyqExampleId: "fc746112-f9fe-4167-a14b-a7e80471fef4",
      traps: [
        {
          title: "Peak values multiplied",
          body: "V₀i₀ must be halved (or use rms values): P = V₀i₀ cos φ / 2.",
        },
        {
          title: "mA as A",
          body: "A current of 100 mA is 0.1 A. Change it before multiplying.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-power-factor",
      name: "The power factor",
      intuition:
        "The power factor is the share of the circuit's volt-amperes that does real work. In a series LCR circuit it is just how much of the impedance is resistance: all of it at resonance, none of it in a pure coil or capacitor.",
      definition:
        "- **Power factor:** \\(\\cos\\phi = \\dfrac{P}{V_{\\text{rms}}I_{\\text{rms}}} = \\dfrac{R}{Z}\\).\n" +
        "- In series LCR: \\(\\cos\\phi = \\dfrac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}\\).\n" +
        "- **Power factor 1** when X_L = X_C, that is \\(\\omega L = \\dfrac{1}{\\omega C}\\): resonance.\n" +
        "- It lies between 0 and 1. A low power factor means a large current for little power, wasting energy in the supply lines.",
      formula: {
        label: "Power factor",
        latex: "\\cos\\phi = \\frac{R}{Z} = \\frac{R}{\\sqrt{R^{2} + (X_L - X_C)^{2}}}",
      },
      authoredExample: {
        prompt: "In a series circuit R = 60 Ω, X_L = 120 Ω and X_C = 40 Ω. Find the power factor.",
        steps: [
          "\\(Z = \\sqrt{60^2 + (120 - 40)^2} = \\sqrt{3600 + 6400} = 100\\) Ω.",
          "\\(\\cos\\phi = \\dfrac{60}{100} = 0.6\\).",
        ],
        answer: "0.6",
      },
      selfCheckExample: {
        prompt: "When is the power factor of a series LCR circuit 1?",
        steps: ["cos φ = R/Z = 1 needs Z = R, so X_L = X_C."],
        answer: "At resonance, when ωL = 1/(ωC)",
      },
      practiceSet: [
        { prompt: "What is the power factor of a pure inductor?", answer: "Zero" },
      ],
      pyqExampleId: "50ccdef3-32dc-43d0-b332-4572c0389b24",
      traps: [
        {
          title: "R/X in place of R/Z",
          body: "The power factor divides R by the whole impedance Z, not by a reactance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppac-wattless",
      name: "Power factor of each circuit and the wattless current",
      intuition:
        "A current can flow all day and do no work. In a pure coil or capacitor, energy goes into the field for a quarter cycle and comes straight back the next, so nothing is used. Such a current is called wattless.",
      definition:
        "**Wattless current:** a current in an ac circuit that uses no average power. It flows when current and voltage are 90° apart, in a pure inductor or a pure capacitor. In any circuit, the part of the current 90° out of step with the voltage is wattless; only the part in step does work.\n" +
        "- The table gives the phase and power factor for each kind of circuit.",
      table: {
        columns: ["Circuit", "Phase difference", "Power factor", "Average power"],
        rows: [
          { cells: ["Pure resistor", "0", "1", "V_rms I_rms"] },
          { cells: ["Pure inductor", "90°, current lags", "0", "Zero: wattless current"], pyqExampleId: "7d075a35-b01b-4d91-962d-f5e8b929aec4" },
          { cells: ["Pure capacitor", "90°, current leads", "0", "Zero: wattless current"] },
          { cells: ["Series LCR", "Between 0 and 90°", "R/Z", "V_rms I_rms cos φ"] },
          { cells: ["Series LCR at resonance", "0", "1", "Largest"] },
        ],
      },
      practiceSet: [
        { prompt: "What is meant by wattless current?", answer: "A current that flows but uses no average power, when it is 90° out of phase with the voltage" },
        { prompt: "Give the power factor of a purely capacitive circuit.", answer: "Zero" },
      ],
      pyqExampleId: "7d075a35-b01b-4d91-962d-f5e8b929aec4",
      traps: [
        {
          title: "No current, no power",
          body: "A wattless current is a real current that a meter shows. It is the POWER that is zero, not the current.",
        },
      ],
    },
  ],
};
