import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "Series LCR Circuit and Resonance",
  title: "Series LCR Circuit and Resonance",
  oneLineDefinition:
    "In a series LCR circuit the impedance is Z = √(R² + (X_L − X_C)²) and the phase angle obeys tan φ = (X_L − X_C)/R; at resonance X_L = X_C, Z = R is least, the current is greatest and f₀ = 1/(2π√LC).",
  whyItMatters:
    "4 questions: one from 2022 and three from 2025. Bihar asked the phase angle of an LR circuit (2022), the resonant frequency of an LC circuit (2025), electrical resonance as a short answer (2025) and a numerical on rms voltage and impedance (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpac-impedance",
      name: "Impedance and phase angle",
      intuition:
        "Resistance and reactance cannot simply be added, because the voltages across them peak at different times. Draw them at right angles, as in a triangle, and the long side is the total opposition: the impedance.",
      definition:
        "- **Impedance:** \\(Z = \\sqrt{R^2 + (X_L - X_C)^2}\\), in ohm; \\(I = V/Z\\).\n" +
        "- **Phase angle:** \\(\\tan\\phi = \\dfrac{X_L - X_C}{R}\\).\n" +
        "- **LR circuit:** \\(Z = \\sqrt{R^2 + \\omega^2L^2}\\), \\(\\phi = \\tan^{-1}\\left(\\dfrac{\\omega L}{R}\\right)\\), current lagging.\n" +
        "- **RC circuit:** \\(Z = \\sqrt{R^2 + \\dfrac{1}{\\omega^2C^2}}\\), \\(\\phi = \\tan^{-1}\\left(\\dfrac{1}{\\omega CR}\\right)\\), current leading.\n" +
        "- X_L > X_C: inductive (current lags); X_C > X_L: capacitive (current leads).",
      formula: { label: "Impedance and phase of a series LCR circuit", latex: "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\tan\\phi = \\frac{X_L - X_C}{R}" },
      authoredExample: {
        prompt: "A series circuit has R = 30 Ω, X_L = 70 Ω, X_C = 30 Ω across 200 V rms. Find Z, the rms current and the phase angle.",
        steps: [
          "\\(Z = \\sqrt{30^2 + (70 - 30)^2} = \\sqrt{900 + 1600} = 50\\) Ω.",
          "\\(I = \\dfrac{200}{50} = 4\\) A.",
          "\\(\\tan\\phi = \\dfrac{40}{30}\\), so \\(\\phi \\approx 53^\\circ\\), current lagging.",
        ],
        answer: "50 Ω; 4 A; about 53°, current lagging",
      },
      selfCheckExample: {
        prompt: "In an LR circuit, R = ωL. What is the phase angle?",
        steps: ["\\(\\tan\\phi = \\dfrac{\\omega L}{R} = 1\\), so \\(\\phi = 45^\\circ\\)."],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "What is the impedance when X_L = X_C?", answer: "Z = R" },
        { prompt: "What is the unit of impedance?", answer: "Ohm" },
      ],
      pyqExampleId: "271b86a0-0e51-444e-be29-97051b66b8fd",
      traps: [
        {
          title: "Adding R and X directly",
          body: "Z is √(R² + X²), not R + X. The voltages across R and X are 90° apart.",
        },
        {
          title: "tan φ upside down",
          body: "tan φ = reactance ÷ resistance. Resistance over reactance is the inverted option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpac-resonance",
      name: "Electrical resonance",
      intuition:
        "The inductor's and capacitor's reactances pull in opposite directions and change oppositely with frequency. At one frequency they are exactly equal and cancel, leaving only the resistance: the current shoots up. That is how a radio picks one station.",
      definition:
        "- **Resonance:** \\(X_L = X_C\\), i.e. \\(\\omega_0 L = \\dfrac{1}{\\omega_0 C}\\).\n" +
        "- \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\), \\(f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\).\n" +
        "- At resonance: Z = R (least), current greatest, current and voltage **in phase**, power factor 1.\n" +
        "- **Use:** tuning circuits of radio and TV receivers.",
      formula: { label: "Resonant frequency", latex: "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}" },
      authoredExample: {
        prompt: "Find the resonant frequency of a circuit with L = 0.1 H and C = 10 μF.",
        steps: [
          "\\(LC = 0.1 \\times 10^{-5} = 10^{-6}\\), so \\(\\sqrt{LC} = 10^{-3}\\).",
          "\\(f_0 = \\dfrac{1}{2\\pi \\times 10^{-3}} \\approx 159\\) Hz.",
        ],
        answer: "About 159 Hz",
      },
      selfCheckExample: {
        prompt: "C in a resonant circuit is made four times. What happens to f₀?",
        steps: ["\\(f_0 \\propto 1/\\sqrt{C}\\), so it halves."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "What is the impedance of a series LCR circuit at resonance?", answer: "R" },
        { prompt: "What is the phase difference between current and voltage at resonance?", answer: "Zero" },
      ],
      pyqExampleId: "ba0cdc50-0746-436d-af07-26c9d6eebb0a",
      traps: [
        {
          title: "2π on top",
          body: "f₀ = 1/(2π√LC): 2π sits BELOW. ω₀ = 1/√LC has no 2π at all.",
        },
        {
          title: "Current least at resonance",
          body: "Z is least (= R) at resonance, so the current is GREATEST.",
        },
      ],
    },
  ],
};
