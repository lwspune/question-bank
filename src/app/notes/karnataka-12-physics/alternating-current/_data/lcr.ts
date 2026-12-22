import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "Series LCR Circuit and Resonance",
  title: "Series LCR Circuit: Impedance, Phase Angle and Resonance",
  oneLineDefinition:
    "In a series LCR circuit the reactances X_L = ωL and X_C = 1/ωC combine with R as Z = √(R² + (X_L − X_C)²), the phase angle follows from cos φ = R/Z, and at resonance X_L = X_C, so ω₀ = 1/√(LC), Z = R and the current is greatest.",
  whyItMatters:
    "5 questions, four of them numerical problems: one in every Karnataka paper of 2024 to 2026. The board asked the impedance and power factor of an LCR circuit (2024), the capacitance that gives resonance with the voltage across the inductor (2025), the resonant frequency with the impedance and current amplitude (2026 Exam 2) and the inductance of an LR circuit from its phase angle (2026 Exam 1). A 2024 MCQ asked which components resonance needs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapac-impedance",
      name: "Reactance, impedance and the phase angle",
      intuition:
        "An inductor resists change, so it opposes ac more as the frequency rises; a capacitor lets ac through more easily as the frequency rises. Their effects push in opposite directions, so only their difference counts, and that difference sits at right angles to the resistance, like the two short sides of a right triangle.",
      definition:
        "- **Reactances:** \\(X_L = \\omega L = 2\\pi\\nu L\\) and \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi\\nu C}\\), both in ohm.\n" +
        "- **Phasors:** one current I flows through all three. \\(V_R = IR\\) is along I, \\(V_L = IX_L\\) is π/2 ahead of I, \\(V_C = IX_C\\) is π/2 behind I.\n" +
        "- \\(V_L\\) and \\(V_C\\) point in opposite directions, so they combine to \\(|V_L - V_C|\\), at right angles to \\(V_R\\).\n" +
        "- **Pythagoras:** \\(V^2 = V_R^2 + (V_L - V_C)^2 = I^2\\left[R^2 + (X_L - X_C)^2\\right]\\), so \\(I = \\dfrac{V}{Z}\\) with \\(Z = \\sqrt{R^2 + (X_L - X_C)^2}\\).\n" +
        "- **Phase angle:** NCERT writes \\(\\tan\\phi = \\dfrac{X_C - X_L}{R}\\) for the angle of the current. In size, \\(\\cos\\phi = \\dfrac{R}{Z}\\) and \\(\\sin\\phi = \\dfrac{|X_L - X_C|}{Z}\\).\n" +
        "- If \\(X_L > X_C\\) the voltage leads the current (inductive circuit); if \\(X_C > X_L\\) the current leads (capacitive circuit).\n" +
        "- **LR circuit:** no capacitor, so \\(Z = \\sqrt{R^2 + X_L^2}\\) and \\(\\tan\\phi = \\dfrac{X_L}{R}\\), voltage leading.",
      formula: {
        label: "Impedance and phase of a series LCR circuit",
        latex: "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\cos\\phi = \\frac{R}{Z}",
        symbols: [
          { symbol: "\\(X_L\\)", meaning: "inductive reactance, ωL" },
          { symbol: "\\(X_C\\)", meaning: "capacitive reactance, 1/ωC" },
          { symbol: "\\(\\phi\\)", meaning: "phase angle between the source voltage and the current" },
        ],
      },
      authoredExample: {
        prompt: "A 40 Ω resistor, a 0.3 H inductor and a 40 μF capacitor are joined in series to a 230 V, 60 Hz supply. Find the impedance, the rms current and the phase angle, and say which leads.",
        steps: [
          "Given: \\(R = 40\\) Ω, \\(L = 0.3\\) H, \\(C = 40 \\times 10^{-6}\\) F, \\(V = 230\\) V, \\(\\nu = 60\\) Hz.",
          "\\(X_L = 2\\pi\\nu L = 2\\pi \\times 60 \\times 0.3 \\approx 113.10\\) Ω.",
          "\\(X_C = \\dfrac{1}{2\\pi\\nu C} = \\dfrac{1}{2\\pi \\times 60 \\times 40 \\times 10^{-6}} \\approx 66.31\\) Ω.",
          "\\(Z = \\sqrt{40^2 + (113.10 - 66.31)^2} = \\sqrt{1600 + 2189.3} \\approx 61.56\\) Ω.",
          "\\(I = \\dfrac{V}{Z} = \\dfrac{230}{61.56} \\approx 3.74\\) A.",
          "\\(\\cos\\phi = \\dfrac{40}{61.56} \\approx 0.650\\), so \\(\\phi \\approx 49.5^\\circ\\). \\(X_L > X_C\\), so the voltage leads the current.",
        ],
        answer: "About 61.6 Ω; about 3.74 A; about 49.5°, voltage leading",
      },
      selfCheckExample: {
        prompt: "A coil draws 4 A rms from a 220 V rms ac supply. Its resistance is 33 Ω. Find its inductive reactance.",
        steps: [
          "\\(Z = \\dfrac{V}{I} = \\dfrac{220}{4} = 55\\) Ω.",
          "\\(X_L = \\sqrt{Z^2 - R^2} = \\sqrt{3025 - 1089} = \\sqrt{1936} = 44\\) Ω.",
        ],
        answer: "44 Ω",
      },
      practiceSet: [
        { prompt: "A resistor of 8 Ω and an inductor of reactance 6 Ω are in series. Find the impedance.", answer: "\\(Z = \\sqrt{8^2 + 6^2} = 10\\) Ω" },
        { prompt: "In a series LR circuit the voltage leads the current by 45°. How does \\(X_L\\) compare with R?", answer: "\\(\\tan 45^\\circ = 1\\), so \\(X_L = R\\)" },
        { prompt: "In a series LCR circuit \\(X_C > X_L\\). Does the current lead or lag the source voltage?", answer: "It leads; the circuit is mainly capacitive" },
      ],
      pyqExampleId: "e77ea7fb-5eb9-4867-a6a7-1c0cfa8d814e",
      traps: [
        {
          title: "Reactances added to R as plain numbers",
          body: "Z is \\(\\sqrt{R^2 + (X_L - X_C)^2}\\), never \\(R + X_L + X_C\\) and never \\(R + X_L - X_C\\). The resistor's voltage is at right angles to the other two.",
        },
        {
          title: "Sine and cosine of the phase angle swapped",
          body: "\\(\\cos\\phi = R/Z\\) gives the resistance; \\(\\sin\\phi = X/Z\\) gives the reactance. Using cos φ to find X_L gives the resistance instead, a wrong answer that still looks reasonable.",
        },
        {
          title: "Reactance left as the answer when L is asked",
          body: "When the question asks for the inductance, go one step further: \\(L = \\dfrac{X_L}{2\\pi\\nu}\\), in henry. Stopping at \\(X_L\\) in ohm loses the last step's mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapac-resonance",
      name: "Resonance: frequency, impedance and current",
      intuition:
        "Turn up the frequency and X_L grows while X_C shrinks. At one frequency they are exactly equal and cancel each other, so only R holds back the current, and the current is the largest it can be. The inductor and capacitor still each carry a large voltage, but at every moment the two cancel.",
      definition:
        "- **Condition:** \\(X_L = X_C\\), that is \\(\\omega_0 L = \\dfrac{1}{\\omega_0 C}\\).\n" +
        "- **Resonant frequency:** \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\) and \\(\\nu_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\).\n" +
        "- **At resonance:** \\(Z = R\\) (least), the current \\(I = \\dfrac{V}{R}\\) is greatest, the current is in phase with the voltage, and the power factor is 1.\n" +
        "- **Both L and C are needed:** only then can \\(X_L\\) and \\(X_C\\) cancel. An LR or RC circuit never resonates.\n" +
        "- **Voltage across L or C:** \\(V_L = IX_L\\) and \\(V_C = IX_C\\) are equal at resonance and can be much larger than the source voltage.\n" +
        "- **Amplitude and rms:** a supply value such as 220 V is rms, so \\(I = V/Z\\) is rms; the current amplitude is \\(I_0 = \\sqrt{2}\\,I\\).\n" +
        "- **Use:** the tuning circuit of a radio, where C is varied until \\(\\nu_0\\) matches the station.",
      formula: {
        label: "Resonant frequency of a series LCR circuit",
        latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\nu_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
      },
      authoredExample: {
        prompt: "A series LCR circuit has L = 0.2 H, C = 5 μF and R = 25 Ω, and is joined to a variable-frequency 150 V rms source. Find the resonant frequency, the rms current and current amplitude at resonance, and the rms voltage across the inductor.",
        steps: [
          "Given: \\(L = 0.2\\) H, \\(C = 5 \\times 10^{-6}\\) F, \\(R = 25\\) Ω, \\(V = 150\\) V.",
          "\\(LC = 0.2 \\times 5 \\times 10^{-6} = 10^{-6}\\), so \\(\\omega_0 = \\dfrac{1}{\\sqrt{10^{-6}}} = 1000\\) rad/s.",
          "\\(\\nu_0 = \\dfrac{\\omega_0}{2\\pi} = \\dfrac{1000}{2\\pi} \\approx 159.2\\) Hz.",
          "At resonance \\(Z = R = 25\\) Ω, so \\(I = \\dfrac{150}{25} = 6\\) A, and the amplitude is \\(I_0 = \\sqrt{2} \\times 6 \\approx 8.49\\) A.",
          "\\(X_L = \\omega_0 L = 1000 \\times 0.2 = 200\\) Ω, so \\(V_L = IX_L = 6 \\times 200 = 1200\\) V, eight times the source voltage.",
        ],
        answer: "About 159.2 Hz; 6 A rms, about 8.49 A amplitude; 1200 V",
      },
      selfCheckExample: {
        prompt: "A 0.1 H inductor is joined in series with a capacitor. What capacitance makes the circuit resonate at an angular frequency of 500 rad/s?",
        steps: ["\\(C = \\dfrac{1}{\\omega_0^2 L} = \\dfrac{1}{500^2 \\times 0.1} = \\dfrac{1}{25000} = 4 \\times 10^{-5}\\) F."],
        answer: "40 μF",
      },
      practiceSet: [
        { prompt: "What is the impedance of a series LCR circuit at resonance?", answer: "R, the resistance alone" },
        { prompt: "Can a series RC circuit show resonance? Give a reason.", answer: "No. There is no inductive reactance to cancel the capacitive reactance." },
        { prompt: "The capacitance of a series LCR circuit is made four times. What happens to the resonant frequency?", answer: "\\(\\nu_0 \\propto 1/\\sqrt{C}\\), so it becomes half" },
      ],
      pyqExampleId: "204dbba4-115a-4782-b889-1b9a539cf9ee",
      traps: [
        {
          title: "2π put in the wrong place",
          body: "\\(\\omega_0 = 1/\\sqrt{LC}\\) has no 2π; \\(\\nu_0 = 1/(2\\pi\\sqrt{LC})\\) has it below the line. A frequency asked in hertz needs the 2π.",
        },
        {
          title: "RMS current given when the amplitude is asked",
          body: "V/R with an rms supply gives the rms current. If the question says amplitude or peak value, multiply by √2.",
        },
        {
          title: "Voltage across L said to be at most the supply voltage",
          body: "At resonance \\(V_L = IX_L\\) can be many times the source voltage, because \\(V_L\\) and \\(V_C\\) cancel each other. Work it out; do not cap it at the supply value.",
        },
        {
          title: "Resonance with only L and R",
          body: "The MCQ option 'L and R' is a common pick. Resonance needs BOTH L and C, whose reactances can cancel.",
        },
      ],
    },
  ],
};
