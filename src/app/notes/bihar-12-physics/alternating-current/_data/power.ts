import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AC_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power in AC Circuits and the Power Factor",
  title: "Power in AC Circuits and the Power Factor",
  oneLineDefinition:
    "The average power in an ac circuit is P = V_rms I_rms cos φ, where the power factor cos φ = R/Z; in a pure inductor or capacitor cos φ = 0, so the current is wattless and power is spent only in resistance.",
  whyItMatters:
    "7 questions: two from 2022, two from 2024, one from 2025 and two from 2026. Bihar asked the average power formula (2022), the power factor as R/Z (2022) and as cos φ (2024), where power is lost (2024), the power factor of a pure inductor (2025), and two short answers in 2026: the power factor of an LCR circuit and wattless current.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpac-power-factor",
      name: "Average power and the power factor",
      intuition:
        "When current and voltage peak together, every push delivers energy. When they are out of step, part of each cycle the circuit hands energy back. The power factor says what share of V × I really gets used.",
      definition:
        "- **Average power:** \\(P_{av} = V_{rms}I_{rms}\\cos\\phi\\).\n" +
        "- **Power factor:** \\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}\\).\n" +
        "- Pure R: cos φ = 1. Pure L or C: cos φ = 0. Resonance: cos φ = 1.\n" +
        "- \\(V_{rms}I_{rms}\\) alone is the **apparent power**.",
      formula: { label: "Average power and power factor", latex: "P_{av} = V_{rms} I_{rms} \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z}" },
      authoredExample: {
        prompt: "A circuit takes 5 A rms from 230 V rms with a power factor of 0.6. Find the average power and the resistance of the circuit.",
        steps: [
          "\\(P = 230 \\times 5 \\times 0.6 = 690\\) W.",
          "\\(Z = \\dfrac{230}{5} = 46\\) Ω, so \\(R = Z\\cos\\phi = 46 \\times 0.6 = 27.6\\) Ω.",
        ],
        answer: "690 W; 27.6 Ω",
      },
      selfCheckExample: {
        prompt: "R = 12 Ω and Z = 15 Ω. Find the power factor.",
        steps: ["\\(\\cos\\phi = \\dfrac{12}{15} = 0.8\\)."],
        answer: "0.8",
      },
      practiceSet: [
        { prompt: "What is the power factor at resonance?", answer: "1" },
        { prompt: "What name is given to the product V_rms I_rms?", answer: "Apparent power" },
      ],
      pyqExampleId: "57da6d14-6894-4dd3-a89e-6099053b8b88",
      traps: [
        {
          title: "sin φ in the power",
          body: "Average power uses cos φ. I_rms sin φ is the wattless component of current.",
        },
        {
          title: "Z/R for the power factor",
          body: "cos φ = R/Z can never exceed 1. Z/R would be 1 or more, so it cannot be a cosine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpac-wattless",
      name: "Wattless current",
      intuition:
        "A pure inductor or capacitor stores energy for a quarter cycle and gives all of it back the next. Current flows the whole time, yet no energy is used up on average: that current is wattless.",
      definition:
        "- In a pure L or C, \\(\\phi = 90^\\circ\\), \\(\\cos\\phi = 0\\), so \\(P_{av} = 0\\) though a current flows.\n" +
        "- Such a current is **wattless**. In general, the component \\(I_{rms}\\sin\\phi\\) at right angles to the voltage is the wattless component.\n" +
        "- So in an ac circuit power is spent **only in the resistance**.\n" +
        "- A **choke coil** controls current this way, with almost no energy lost.",
      formula: { label: "Wattless component of current", latex: "I_{wattless} = I_{rms}\\sin\\phi" },
      authoredExample: {
        prompt: "A current of 10 A rms lags the voltage by 30°. Find the wattful and wattless components.",
        steps: [
          "Wattful: \\(10\\cos 30^\\circ \\approx 8.66\\) A.",
          "Wattless: \\(10\\sin 30^\\circ = 5\\) A.",
        ],
        answer: "8.66 A wattful; 5 A wattless",
      },
      selfCheckExample: {
        prompt: "What is the power factor of a purely capacitive circuit?",
        steps: ["φ = 90°, so cos φ = 0."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "In which element of an ac circuit is power dissipated?", answer: "Only in the resistance" },
        { prompt: "What is the average power in a pure inductor?", answer: "Zero" },
      ],
      pyqExampleId: "6c0f3543-041d-40cb-861b-3baa36027b86",
      traps: [
        {
          title: "Power factor 1 for a pure inductor",
          body: "A pure inductor has φ = 90° and power factor 0. Power factor 1 belongs to a pure resistor or a circuit at resonance.",
        },
        {
          title: "No current, so no power",
          body: "A wattless current DOES flow; it is the average power that is zero.",
        },
      ],
    },
  ],
};
