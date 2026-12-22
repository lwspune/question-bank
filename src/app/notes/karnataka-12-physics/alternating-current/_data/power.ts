import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AC_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power in AC Circuits and the Power Factor",
  title: "Average Power and the Power Factor in AC Circuits",
  oneLineDefinition:
    "The average power taken by an ac circuit is P = VI cos φ in rms values, and the power factor cos φ = R/Z is greatest, equal to 1, when Z = R: in a pure resistor and in a series LCR circuit at resonance (X_L = X_C); it is 0 for a pure inductor or capacitor.",
  whyItMatters:
    "1 question: a one-mark MCQ asking when the power factor of a series LCR circuit is greatest (2026 Exam 1). The same cos φ = R/Z is also the last part of the 2024 impedance numerical on the previous page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapac-power-factor",
      name: "Average power and the power factor",
      intuition:
        "Only the resistor turns electrical energy into heat. The inductor and capacitor borrow energy in one quarter of a cycle and give it back in the next. The power factor says what fraction of V × I the circuit really uses, and it is largest when the reactances cancel and the circuit behaves like R alone.",
      definition:
        "- With \\(v = v_m\\sin\\omega t\\) and \\(i = i_m\\sin(\\omega t + \\phi)\\), the average power over a cycle is \\(P = \\tfrac{1}{2}v_mi_m\\cos\\phi = VI\\cos\\phi\\), with V and I rms.\n" +
        "- **Power factor:** \\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}\\). Z is never less than R, so the power factor is never more than 1.\n" +
        "- **Greatest power factor:** \\(\\cos\\phi = 1\\) when \\(Z = R\\), that is when \\(X_L = X_C\\) (resonance), or in a pure resistor.\n" +
        "- **Pure inductor or pure capacitor:** \\(\\phi = \\pi/2\\), \\(\\cos\\phi = 0\\), no average power though a current flows. This is a **wattless current**.\n" +
        "- Power is used up only in R: \\(P = I^2R\\).\n" +
        "- **Low power factor in power lines:** for a given power at a given voltage, \\(I = \\dfrac{P}{V\\cos\\phi}\\) is larger, so the \\(I^2R\\) loss in the lines is larger. A capacitor joined in parallel can raise the power factor.",
      formula: {
        label: "Average power and power factor",
        latex: "P = V I \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has R = 40 Ω, X_L = 100 Ω and X_C = 70 Ω, and is joined to a 200 V rms supply. Find the impedance, the power factor, the rms current and the average power.",
        steps: [
          "Given: \\(R = 40\\) Ω, \\(X_L = 100\\) Ω, \\(X_C = 70\\) Ω, \\(V = 200\\) V.",
          "Impedance: \\(Z = \\sqrt{40^2 + (100 - 70)^2} = \\sqrt{1600 + 900} = 50\\) Ω.",
          "Power factor: \\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{40}{50} = 0.8\\).",
          "Current: \\(I = \\dfrac{V}{Z} = \\dfrac{200}{50} = 4\\) A.",
          "Power: \\(P = VI\\cos\\phi = 200 \\times 4 \\times 0.8 = 640\\) W. Check: \\(I^2R = 16 \\times 40 = 640\\) W.",
        ],
        answer: "50 Ω; 0.8; 4 A; 640 W",
      },
      selfCheckExample: {
        prompt: "A coil of resistance 30 Ω and inductive reactance 40 Ω is joined to a 100 V rms supply. Find its power factor and the average power it takes.",
        steps: [
          "\\(Z = \\sqrt{30^2 + 40^2} = 50\\) Ω, so \\(\\cos\\phi = \\dfrac{30}{50} = 0.6\\).",
          "\\(I = \\dfrac{100}{50} = 2\\) A, so \\(P = VI\\cos\\phi = 100 \\times 2 \\times 0.6 = 120\\) W. Check: \\(I^2R = 4 \\times 30 = 120\\) W.",
        ],
        answer: "0.6; 120 W",
      },
      practiceSet: [
        { prompt: "What is the power factor of a purely capacitive circuit?", answer: "0" },
        { prompt: "A circuit takes 900 W from a 150 V rms supply at a power factor of 0.75. Find the rms current.", answer: "\\(I = \\dfrac{P}{V\\cos\\phi} = \\dfrac{900}{150 \\times 0.75} = 8\\) A" },
        { prompt: "Why does a low power factor cause a large energy loss in transmission lines?", answer: "For the same power at the same voltage the current must be larger, so the \\(I^2R\\) loss in the lines is larger." },
      ],
      pyqExampleId: "1e9ca5cb-9927-460d-a479-5b4cb57f2789",
      traps: [
        {
          title: "Making one reactance zero to get the greatest power factor",
          body: "Setting \\(X_C = 0\\) still leaves \\(X_L\\), so \\(Z = \\sqrt{R^2 + X_L^2}\\) is larger than R and cos φ is below 1. The power factor is 1 only when the two reactances are EQUAL.",
        },
        {
          title: "Power factor written as Z/R",
          body: "\\(\\cos\\phi = R/Z\\). Since Z is never smaller than R, Z/R would be 1 or more, and a cosine can never exceed 1.",
        },
        {
          title: "No power, so no current",
          body: "In a pure inductor or capacitor a wattless current DOES flow. Only the average power over a full cycle is zero.",
        },
      ],
    },
  ],
};
