import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "Series LCR Circuit and Resonance",
  title: "Series LCR Circuit: Impedance, Phase and Resonance",
  oneLineDefinition:
    "In a series LCR circuit the phasor diagram gives the impedance Z = √(R² + (X_C − X_L)²) and the phase angle tan φ = (X_C − X_L)/R; at resonance X_C = X_L, so ω₀ = 1/√(LC), Z = R and the current is greatest, and the quality factor is Q = ω₀L/R.",
  whyItMatters:
    "3 questions: one from 2024 and two from 2026. MP set the phasor-diagram derivation of the resultant voltage, impedance and phase difference as a long answer (2024), then asked the impedance formula as a one-line answer and the quality factor as true or false (both 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppac-impedance",
      name: "Phasor diagram, impedance and phase angle",
      intuition:
        "The voltages across R, L and C do not peak at the same moment, so they cannot just be added like numbers. Drawn as arrows (phasors), V_L and V_C point opposite ways and V_R is at right angles to both, so the source voltage is the long side of a right triangle.",
      definition:
        "Derivation (NCERT symbols), one step a line:\n" +
        "- The same current \\(i = i_m\\sin(\\omega t + \\phi)\\) flows through R, L and C in series. Draw its phasor **I**.\n" +
        "- \\(\\mathbf{V_R}\\) is along **I**, \\(\\mathbf{V_L}\\) is π/2 ahead of **I**, \\(\\mathbf{V_C}\\) is π/2 behind **I**.\n" +
        "- Amplitudes: \\(v_{Rm} = i_mR\\), \\(v_{Lm} = i_mX_L\\), \\(v_{Cm} = i_mX_C\\).\n" +
        "- \\(\\mathbf{V_L}\\) and \\(\\mathbf{V_C}\\) lie on one line in opposite directions, so together they give a phasor of size \\(|v_{Cm} - v_{Lm}|\\), at right angles to \\(\\mathbf{V_R}\\).\n" +
        "- **Resultant voltage** (Pythagoras): \\(v_m^2 = v_{Rm}^2 + (v_{Cm} - v_{Lm})^2 = i_m^2\\left[R^2 + (X_C - X_L)^2\\right]\\).\n" +
        "- **Impedance:** \\(i_m = \\dfrac{v_m}{Z}\\) with \\(Z = \\sqrt{R^2 + (X_C - X_L)^2}\\), in ohm.\n" +
        "- **Phase angle:** \\(\\tan\\phi = \\dfrac{v_{Cm} - v_{Lm}}{v_{Rm}} = \\dfrac{X_C - X_L}{R}\\).\n" +
        "- If \\(X_C > X_L\\), φ is positive: the circuit is mainly capacitive and the current leads the voltage. If \\(X_C < X_L\\), the current lags.",
      formula: {
        label: "Impedance and phase angle of a series LCR circuit",
        latex: "Z = \\sqrt{R^2 + (X_C - X_L)^2}, \\qquad \\tan\\phi = \\frac{X_C - X_L}{R}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has R = 120 Ω, X_L = 40 Ω and X_C = 90 Ω, and is joined to a 260 V rms supply. Find the impedance, the rms current and the phase angle.",
        steps: [
          "Given: \\(R = 120\\) Ω, \\(X_L = 40\\) Ω, \\(X_C = 90\\) Ω, \\(V = 260\\) V.",
          "Impedance: \\(Z = \\sqrt{120^2 + (90 - 40)^2} = \\sqrt{14400 + 2500} = \\sqrt{16900} = 130\\) Ω.",
          "RMS current: \\(I = \\dfrac{V}{Z} = \\dfrac{260}{130} = 2\\) A.",
          "Phase: \\(\\tan\\phi = \\dfrac{90 - 40}{120} = 0.417\\), so \\(\\phi \\approx 22.6^\\circ\\). \\(X_C > X_L\\), so the current leads the voltage.",
        ],
        answer: "130 Ω; 2 A; about 22.6°, current leading",
      },
      selfCheckExample: {
        prompt: "In a series RC circuit the resistance equals the capacitive reactance. By what angle does the current lead the voltage?",
        steps: ["\\(\\tan\\phi = \\dfrac{X_C}{R} = 1\\), so \\(\\phi = 45^\\circ\\)."],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "Write the impedance of a series LR circuit with no capacitor.", answer: "\\(Z = \\sqrt{R^2 + X_L^2} = \\sqrt{R^2 + \\omega^2L^2}\\)" },
        { prompt: "In a series LCR circuit \\(X_C > X_L\\). Does the current lead or lag the source voltage?", answer: "It leads; the circuit is mainly capacitive" },
      ],
      pyqExampleId: "245a4135-a552-49b5-b614-3aea7093bdfd",
      traps: [
        {
          title: "R and X added directly",
          body: "Z is \\(\\sqrt{R^2 + (X_C - X_L)^2}\\), not \\(R + X_L + X_C\\). The voltage across R is at right angles to the voltages across L and C.",
        },
        {
          title: "No phasor diagram in the long answer",
          body: "A derivation 'with the help of a phasor diagram' carries marks for the diagram. Draw I and V_R on one line, V_L ahead by 90°, V_C behind by 90°, and the source voltage V as the hypotenuse, every arrow labelled.",
        },
        {
          title: "Sign of φ left unexplained",
          body: "Some books write \\(\\tan\\phi = (X_L - X_C)/R\\) for the lead of the voltage. Either form earns marks if you say in words which one leads when \\(X_L > X_C\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppac-resonance",
      name: "Resonance and the quality factor",
      intuition:
        "As the frequency rises, X_L grows and X_C shrinks. At one frequency they are equal and cancel, leaving only R to limit the current, so the current is at its largest. A radio is tuned to a station by changing C until this frequency matches the station's.",
      definition:
        "- **Resonance:** \\(X_C = X_L\\), i.e. \\(\\dfrac{1}{\\omega_0 C} = \\omega_0 L\\), so \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\) and \\(\\nu_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\).\n" +
        "- At resonance: \\(Z = R\\) (least), \\(i_m = \\dfrac{v_m}{R}\\) (greatest), current in phase with the voltage, power factor 1.\n" +
        "- Resonance happens only if **both L and C** are in the circuit.\n" +
        "- **Use:** the tuning circuit of a radio or TV set.\n" +
        "- **Quality factor:** \\(Q = \\dfrac{\\omega_0 L}{R} = \\dfrac{1}{\\omega_0 CR}\\), a pure number with no unit. A larger Q means a sharper resonance. The present NCERT book gives Q only in its chapter summary (the section on the sharpness of resonance was dropped), yet MP asked it in 2026, so learn both forms.",
      formula: {
        label: "Resonant frequency and quality factor",
        latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has L = 0.5 H, C = 8 μF and R = 10 Ω. Find the resonant angular frequency, the resonant frequency and the quality factor.",
        steps: [
          "Given: \\(L = 0.5\\) H, \\(C = 8 \\times 10^{-6}\\) F, \\(R = 10\\) Ω.",
          "\\(LC = 0.5 \\times 8 \\times 10^{-6} = 4 \\times 10^{-6}\\), so \\(\\sqrt{LC} = 2 \\times 10^{-3}\\) s.",
          "\\(\\omega_0 = \\dfrac{1}{2 \\times 10^{-3}} = 500\\) rad/s, and \\(\\nu_0 = \\dfrac{500}{2\\pi} \\approx 79.6\\) Hz.",
          "\\(Q = \\dfrac{\\omega_0 L}{R} = \\dfrac{500 \\times 0.5}{10} = 25\\). Check: \\(\\dfrac{1}{\\omega_0 CR} = \\dfrac{1}{500 \\times 8 \\times 10^{-6} \\times 10} = 25\\).",
        ],
        answer: "500 rad/s; about 79.6 Hz; Q = 25",
      },
      selfCheckExample: {
        prompt: "The inductance of a series LCR circuit is made nine times while C stays the same. What happens to the resonant frequency?",
        steps: ["\\(\\nu_0 \\propto \\dfrac{1}{\\sqrt{L}}\\), and \\(\\sqrt{9} = 3\\), so it becomes one third."],
        answer: "It becomes one third",
      },
      practiceSet: [
        { prompt: "What is the impedance of a series LCR circuit at resonance?", answer: "R, the resistance alone" },
        { prompt: "What is the phase difference between the current and the voltage at resonance?", answer: "Zero" },
        { prompt: "What is the unit of the quality factor?", answer: "It has no unit; Q is a pure number" },
      ],
      pyqExampleId: "d887cc5a-b1d4-463c-96e6-01ad75819c86",
      traps: [
        {
          title: "2π in the wrong place",
          body: "\\(\\nu_0 = 1/(2\\pi\\sqrt{LC})\\): the 2π is BELOW. \\(\\omega_0 = 1/\\sqrt{LC}\\) has no 2π at all.",
        },
        {
          title: "Current least at resonance",
          body: "At resonance Z is LEAST (equal to R), so the current is GREATEST, not least.",
        },
        {
          title: "Q written upside down",
          body: "\\(Q = \\omega_0 L/R\\), not \\(R/\\omega_0 L\\). In the capacitor form, \\(Q = 1/\\omega_0 CR\\), all three sit below the line.",
        },
      ],
    },
  ],
};
