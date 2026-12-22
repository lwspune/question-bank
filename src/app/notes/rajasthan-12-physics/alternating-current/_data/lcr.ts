import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "Series LCR Circuit and Resonance",
  title: "Series LCR Circuit: Impedance by Phasors and Resonance",
  oneLineDefinition:
    "In a series LCR circuit the voltages across R, L and C add as phasors, so the source voltage is √(V_R² + (V_L − V_C)²) and the impedance is Z = √(R² + (X_L − X_C)²); at resonance X_L = X_C, the frequency is ω₀ = 1/√(LC), Z falls to R and the current is at its peak.",
  whyItMatters:
    "4 questions: one from 2020, two from 2025 and one from 2026. RBSE asked the derivation of the impedance of a series LCR circuit (2026), the source voltage from the voltages across R, L and C as an MCQ with a figure (2025), resonance with the resonant frequency and the graph of current against ω as a long answer (2025), and the resonance point on a graph (2020).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpac-phasor-z",
      name: "Phasor addition of voltages and the impedance",
      intuition:
        "One current runs through all three parts, but each part's voltage peaks at a different moment. The resistor's voltage keeps step with the current, the coil's runs a quarter cycle ahead and the capacitor's a quarter cycle behind. The coil and capacitor push in opposite directions, so they partly cancel, and what is left meets the resistor's voltage at a right angle.",
      definition:
        "Derivation (NCERT symbols), one step a line:\n" +
        "- Let \\(v = v_m\\sin\\omega t\\) drive R, L and C in series. The same current \\(i = i_m\\sin(\\omega t + \\phi)\\) flows in each; draw its phasor **I** first.\n" +
        "- Voltage amplitudes: \\(v_{Rm} = i_mR\\) along **I**; \\(v_{Lm} = i_mX_L\\), 90° ahead of **I**; \\(v_{Cm} = i_mX_C\\), 90° behind **I**.\n" +
        "- \\(\\mathbf{V_L}\\) and \\(\\mathbf{V_C}\\) are on one line, opposite in direction, so they combine to a single phasor of length \\(|v_{Lm} - v_{Cm}|\\), at right angles to \\(\\mathbf{V_R}\\).\n" +
        "- The source phasor is the hypotenuse: \\(v_m^2 = v_{Rm}^2 + (v_{Cm} - v_{Lm})^2 = i_m^2\\left[R^2 + (X_C - X_L)^2\\right]\\).\n" +
        "- **Impedance:** \\(Z = \\dfrac{v_m}{i_m} = \\sqrt{R^2 + (X_C - X_L)^2}\\), in ohm.\n" +
        "- **Phase angle:** \\(\\tan\\phi = \\dfrac{X_C - X_L}{R}\\). If \\(X_L > X_C\\) the circuit is mainly inductive and the current lags the voltage; if \\(X_C > X_L\\) it is mainly capacitive and the current leads.\n" +
        "- The same right triangle holds for the rms voltages: \\(V = \\sqrt{V_R^2 + (V_L - V_C)^2}\\).",
      formula: {
        label: "Source voltage, impedance and phase angle of a series LCR circuit",
        latex: "V = \\sqrt{V_R^2 + (V_L - V_C)^2}, \\qquad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\tan\\phi = \\frac{X_C - X_L}{R}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has R = 40 Ω, X_L = 110 Ω and X_C = 80 Ω, and is joined to a 150 V rms supply. Find the impedance, the rms current, the voltage across each part and the phase angle.",
        steps: [
          "Given: \\(R = 40\\) Ω, \\(X_L = 110\\) Ω, \\(X_C = 80\\) Ω, \\(V = 150\\) V.",
          "Impedance: \\(Z = \\sqrt{40^2 + (110 - 80)^2} = \\sqrt{1600 + 900} = \\sqrt{2500} = 50\\) Ω.",
          "Current: \\(I = \\dfrac{V}{Z} = \\dfrac{150}{50} = 3\\) A.",
          "Voltages: \\(V_R = 3 \\times 40 = 120\\) V, \\(V_L = 3 \\times 110 = 330\\) V, \\(V_C = 3 \\times 80 = 240\\) V.",
          "Check: \\(\\sqrt{120^2 + (330 - 240)^2} = \\sqrt{14400 + 8100} = 150\\) V.",
          "Phase: \\(\\tan\\phi = \\dfrac{80 - 110}{40} = -0.75\\), so \\(|\\phi| \\approx 36.9^\\circ\\). \\(X_L > X_C\\), so the current lags the voltage.",
        ],
        answer: "50 Ω; 3 A; 120 V, 330 V and 240 V; about 36.9°, current lagging",
      },
      selfCheckExample: {
        prompt: "In a series LCR circuit the rms voltages are 12 V across R, 9 V across L and 25 V across C. Find the source voltage.",
        steps: ["\\(V = \\sqrt{12^2 + (25 - 9)^2} = \\sqrt{144 + 256} = \\sqrt{400} = 20\\) V."],
        answer: "20 V",
      },
      practiceSet: [
        { prompt: "A coil has R = 30 Ω and X_L = 40 Ω, with no capacitor. Find its impedance.", answer: "\\(Z = \\sqrt{30^2 + 40^2} = 50\\) Ω" },
        { prompt: "Write the impedance of a series circuit of a resistor R and a capacitor C only.", answer: "\\(Z = \\sqrt{R^2 + \\dfrac{1}{\\omega^2C^2}}\\)" },
      ],
      pyqExampleId: "b2fca2b4-e11e-433f-b2f6-88511a37b012",
      traps: [
        {
          title: "Voltages added like numbers",
          body: "The voltages across R, L and C peak at different moments, so their plain sum is NOT the source voltage. Take the difference of \\(V_L\\) and \\(V_C\\), then combine it with \\(V_R\\) by Pythagoras.",
        },
        {
          title: "R, X_L and X_C added in a line",
          body: "\\(Z \\neq R + X_L + X_C\\). The reactances subtract from each other and the result meets R at a right angle.",
        },
        {
          title: "Derivation with no phasor diagram",
          body: "A derivation of impedance carries marks for the diagram. Draw I and V_R along one line, V_L 90° ahead, V_C 90° behind, and V as the hypotenuse, with every arrow and the angle φ labelled.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpac-resonance",
      name: "Resonance: resonant frequency and the current graph",
      intuition:
        "Turn the frequency up and the coil's reactance climbs while the capacitor's falls. At one frequency the two are exactly equal and cancel, so only the resistance holds the current back and the current shoots to its highest value. On a graph of the two reactances against frequency this is the point where the rising line meets the falling curve.",
      definition:
        "- **Resonance:** the state of a series LCR circuit in which the current amplitude is greatest, at one particular frequency of the source.\n" +
        "- **Condition:** \\(X_L = X_C\\), i.e. \\(\\omega_0 L = \\dfrac{1}{\\omega_0 C}\\), so \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\) and \\(\\nu_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\).\n" +
        "- **At resonance:** \\(Z = R\\) (least), \\(i_m = \\dfrac{v_m}{R}\\) (greatest), \\(\\phi = 0\\), so the current is in phase with the voltage.\n" +
        "- **Graph of \\(i_m\\) against ω:** the current rises to a single peak at \\(\\omega_0\\) and falls on both sides. A smaller R gives a taller, sharper peak; a larger R a lower, broader one.\n" +
        "- **Graph of reactance against ν:** \\(X_L\\) is a straight line rising from the origin, \\(X_C\\) a curve falling as \\(1/\\nu\\); they cross at \\(\\nu_0\\).\n" +
        "- Resonance needs **both L and C**: an RL or RC circuit cannot resonate.\n" +
        "- **Use:** tuning a radio. Changing C shifts \\(\\nu_0\\) until it matches one station's frequency, and that station's current is the largest.",
      formula: {
        label: "Resonant angular frequency and frequency",
        latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has L = 2 H, C = 50 μF and R = 25 Ω, and is joined to a 200 V rms source of variable frequency. Find the resonant angular frequency, the resonant frequency and the rms current at resonance.",
        steps: [
          "Given: \\(L = 2\\) H, \\(C = 50 \\times 10^{-6}\\) F, \\(R = 25\\) Ω, \\(V = 200\\) V.",
          "\\(LC = 2 \\times 50 \\times 10^{-6} = 10^{-4}\\), so \\(\\sqrt{LC} = 10^{-2}\\) s.",
          "\\(\\omega_0 = \\dfrac{1}{10^{-2}} = 100\\) rad/s, and \\(\\nu_0 = \\dfrac{100}{2\\pi} \\approx 15.9\\) Hz.",
          "At resonance \\(Z = R = 25\\) Ω, so \\(I = \\dfrac{200}{25} = 8\\) A.",
        ],
        answer: "100 rad/s; about 15.9 Hz; 8 A",
      },
      selfCheckExample: {
        prompt: "The capacitance of a series LCR circuit is made four times while L stays the same. What happens to its resonant frequency?",
        steps: ["\\(\\nu_0 \\propto \\dfrac{1}{\\sqrt{C}}\\), and \\(\\sqrt{4} = 2\\), so it is halved."],
        answer: "It is halved",
      },
      practiceSet: [
        { prompt: "What is the impedance of a series LCR circuit at resonance?", answer: "R alone, since \\(X_L - X_C = 0\\)" },
        { prompt: "Can a circuit of a resistor and an inductor alone show resonance?", answer: "No. Resonance needs both L and C, so that their reactances can cancel." },
        { prompt: "What is the phase difference between the current and the source voltage at resonance?", answer: "Zero" },
      ],
      pyqExampleId: "268b0482-435b-4e48-8190-7758136895ff",
      traps: [
        {
          title: "2π put in the wrong formula",
          body: "\\(\\omega_0 = 1/\\sqrt{LC}\\) has no 2π. The 2π appears, below the line, only in \\(\\nu_0 = 1/(2\\pi\\sqrt{LC})\\).",
        },
        {
          title: "Current said to be least at resonance",
          body: "At resonance the impedance is least (equal to R), so the current is GREATEST.",
        },
        {
          title: "Larger R drawn with the taller peak",
          body: "The peak current is \\(v_m/R\\), so a LARGER resistance gives a LOWER, flatter curve. Draw two curves and label which R each one has.",
        },
      ],
    },
  ],
};
