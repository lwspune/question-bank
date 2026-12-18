import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "Series LCR Circuit and Resonance",
  title: "Series LCR Circuit and Resonance",
  oneLineDefinition:
    "In a series LCR circuit the voltages add as phasors, so the impedance is √(R² + (X_L − X_C)²); at resonance X_L = X_C, the impedance falls to R and the current is largest at ω₀ = 1/√(LC).",
  whyItMatters:
    "26 questions, from every year from 2023 to 2026, the biggest page of the chapter. Eleven are circuits drawn in a figure, to be solved for current, impedance, power factor, phase or meter readings: four in 2023, two in 2024, one in 2025 and four in 2026. The resonant circuit, its condition and its frequency was asked in 2023, 2024, twice in 2025 and twice in 2026, and the unit of √LC in 2024 and 2026. Resonance numericals came in 2023 and 2026, and the rest test the phasor idea: the impedance of 8 Ω and 6 Ω in series (2025), how the meter readings across L, C and R add up (2024), why the voltages across R and C add to more than the supply (2024), when the current lags (2023) and the current in a parallel LC circuit at resonance (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppac-impedance",
      name: "Phasors, impedance and phase angle",
      intuition:
        "In a series circuit the same current flows through R, L and C, but their voltages peak at different moments: V_R with the current, V_L a quarter cycle ahead, V_C a quarter cycle behind. So you cannot just add them as numbers; draw them as arrows at right angles and add the arrows.",
      definition:
        "- **Phasors:** V_R along the current, V_L 90° ahead, V_C 90° behind. V_L and V_C point opposite, so they subtract.\n" +
        "- **Applied voltage:** \\(V = \\sqrt{V_R^2 + (V_L - V_C)^2}\\). The meter readings do NOT add up to the supply voltage.\n" +
        "- **Impedance:** \\(Z = \\dfrac{V}{I} = \\sqrt{R^2 + (X_L - X_C)^2}\\), in ohms. Without C: \\(\\sqrt{R^2 + X_L^2}\\); without L: \\(\\sqrt{R^2 + X_C^2}\\).\n" +
        "- **Phase angle:** \\(\\tan\\phi = \\dfrac{X_L - X_C}{R}\\). If X_L > X_C the circuit is inductive and the current lags; if X_C > X_L it is capacitive and the current leads.\n" +
        "- Above the resonant frequency X_L > X_C, so the current lags; below it the current leads.\n" +
        "- **Impedance vs reactance:** reactance is the opposition of L or C alone (no power used); impedance is the total opposition of the whole circuit including R.",
      formula: {
        label: "Impedance and phase",
        latex: "Z = \\sqrt{R^{2} + (X_L - X_C)^{2}}, \\qquad \\tan\\phi = \\frac{X_L - X_C}{R}, \\qquad V = \\sqrt{V_R^{2} + (V_L - V_C)^{2}}",
      },
      authoredExample: {
        prompt: "A 30 Ω resistor and an inductor of reactance 40 Ω are in series on an ac supply. Find the impedance and the phase angle. If the voltage across R is 60 V, find the supply voltage.",
        steps: [
          "\\(Z = \\sqrt{30^2 + 40^2} = 50\\) Ω; \\(\\tan\\phi = \\dfrac{40}{30}\\), so \\(\\phi \\approx 53^\\circ\\), current lagging.",
          "\\(I = \\dfrac{60}{30} = 2\\) A, \\(V_L = 2 \\times 40 = 80\\) V; \\(V = \\sqrt{60^2 + 80^2} = 100\\) V.",
        ],
        answer: "50 Ω; 53°; 100 V",
      },
      selfCheckExample: {
        prompt: "In an RC circuit the voltmeter across R reads 30 V and across C reads 40 V. What is the supply voltage?",
        steps: ["\\(V = \\sqrt{30^2 + 40^2} = 50\\) V, not 70 V."],
        answer: "50 V",
      },
      practiceSet: [
        { prompt: "Find the impedance of 5 Ω resistance and 12 Ω capacitive reactance in series.", answer: "13 Ω" },
        { prompt: "In a series LCR circuit below resonance, does the current lead or lag the voltage?", answer: "It leads (the circuit is capacitive)" },
      ],
      pyqExampleId: "f3485034-4cda-473f-9738-65c8cebaabb1",
      traps: [
        {
          title: "Adding the meter readings",
          body: "V_R + V_L + V_C is NOT the supply voltage. The voltages are out of phase and add as phasors.",
        },
        {
          title: "Adding X_L and X_C",
          body: "Inductive and capacitive reactances act opposite ways: use their DIFFERENCE inside the square root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-series",
      name: "Solving an LCR circuit from its figure",
      intuition:
        "Every circuit sum follows the same short road: turn L and C into reactances at the supply's ω, combine with R into Z, then Ohm's law with Z gives the current, and the current gives every voltage. The figure only hides the numbers; the road does not change.",
      definition:
        "1. Read V₀ (or V_rms) and ω from the source, for example \\(V = V_0\\sin\\omega t\\). If only f is given, \\(\\omega = 2\\pi f\\).\n" +
        "2. \\(X_L = \\omega L\\), \\(X_C = \\dfrac{1}{\\omega C}\\).\n" +
        "3. \\(Z = \\sqrt{R^2 + (X_L - X_C)^2}\\), including any internal resistance of the source in R.\n" +
        "4. \\(I = \\dfrac{V}{Z}\\) (peak with peak, rms with rms). Ammeters and voltmeters read rms.\n" +
        "5. Voltages: \\(V_R = IR\\), \\(V_L = IX_L\\), \\(V_C = IX_C\\). The voltages across L and C are always 180° apart.\n" +
        "6. Power factor \\(\\cos\\phi = \\dfrac{R}{Z}\\), phase \\(\\tan\\phi = \\dfrac{X_L - X_C}{R}\\). Check for resonance: is X_L = X_C?",
      formula: {
        label: "The working chain",
        latex: "X_L = \\omega L,\\; X_C = \\frac{1}{\\omega C} \\;\\to\\; Z \\;\\to\\; I = \\frac{V}{Z} \\;\\to\\; V_R = IR,\\; V_L = IX_L,\\; V_C = IX_C",
      },
      authoredExample: {
        prompt: "A 100 Ω resistor, a 0.5 H inductor and a 20 μF capacitor are in series with a source \\(V = 200\\sin(200t)\\) V. Find the impedance, the peak current and say whether the current leads or lags.",
        steps: [
          "\\(X_L = 200 \\times 0.5 = 100\\) Ω; \\(X_C = \\dfrac{1}{200 \\times 20 \\times 10^{-6}} = 250\\) Ω.",
          "\\(Z = \\sqrt{100^2 + (100 - 250)^2} = \\sqrt{10000 + 22500} = 180\\) Ω.",
          "\\(I_0 = \\dfrac{200}{180} = 1.1\\) A. X_C > X_L, so the circuit is capacitive and the current leads.",
        ],
        answer: "180 Ω; 1.1 A; the current leads",
      },
      selfCheckExample: {
        prompt: "What is the phase difference between the voltages across the inductor and the capacitor in a series LCR circuit?",
        steps: ["V_L leads the current by 90° and V_C lags it by 90°."],
        answer: "180° (π)",
      },
      practiceSet: [
        { prompt: "A source is \\(V = 282\\sin(100\\pi t)\\) V. What is its rms value?", answer: "About 200 V" },
        { prompt: "In a circuit sum, which value do the ammeter and voltmeter readings give?", answer: "rms values" },
      ],
      pyqExampleId: "69cbfd55-aca9-4a89-b177-8c0aeab85911",
      traps: [
        {
          title: "Peak and rms mixed",
          body: "Divide peak voltage by Z for the peak current, rms by Z for the rms current. Meter readings are rms.",
        },
        {
          title: "ω from the equation",
          body: "In V = 200 sin(200t), ω is 200 rad/s. Do not multiply it by 2π again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-resonance",
      name: "Resonance and the resonant frequency",
      intuition:
        "The coil's reactance rises with frequency while the capacitor's falls. At one frequency they are equal, cancel each other completely, and the circuit looks like a plain resistor. The current then reaches its largest value, which is how a radio picks one station out of many.",
      definition:
        "- **Resonant circuit:** a series LCR circuit driven at the one frequency at which its impedance is least and its current greatest.\n" +
        "- **Condition:** \\(X_L = X_C\\), that is \\(\\omega L = \\dfrac{1}{\\omega C}\\).\n" +
        "- **Resonant frequency:** \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\), \\(f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}\\). It depends only on L and C, not on R.\n" +
        "- At resonance: Z = R (least, purely resistive), current \\(I = \\dfrac{V}{R}\\) largest and in phase with the voltage, power factor 1.\n" +
        "- \\(\\sqrt{LC}\\) has the unit of **time** (second), since \\(\\omega_0 = \\dfrac{1}{\\sqrt{LC}}\\).\n" +
        "- **Parallel LC circuit** at resonance: the line current is (ideally) zero and the impedance infinite, the opposite of series resonance.",
      formula: {
        label: "Resonance",
        latex: "X_L = X_C, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad Z_{\\min} = R",
      },
      authoredExample: {
        prompt: "Find the resonant frequency of a series circuit with L = 0.1 H and C = 10 μF.",
        steps: [
          "\\(LC = 0.1 \\times 10 \\times 10^{-6} = 10^{-6}\\), so \\(\\omega_0 = \\dfrac{1}{10^{-3}} = 1000\\) rad/s.",
          "\\(f_0 = \\dfrac{1000}{2\\pi} = 159\\) Hz.",
        ],
        answer: "1000 rad/s, about 159 Hz",
      },
      selfCheckExample: {
        prompt: "What is the unit of √(LC)?",
        steps: ["\\(\\dfrac{1}{\\sqrt{LC}}\\) is an angular frequency in s⁻¹, so √(LC) is in seconds."],
        answer: "Second",
      },
      practiceSet: [
        { prompt: "Does the resonant frequency of a series LCR circuit depend on R?", answer: "No, only on L and C" },
        { prompt: "What is the nature of the impedance of a series LCR circuit at resonance?", answer: "Purely resistive, equal to R and least" },
        { prompt: "What is the current in an ideal parallel LC circuit at resonance?", answer: "Zero" },
      ],
      pyqExampleId: "3835406a-ff3c-484d-a441-1f9b4931e809",
      traps: [
        {
          title: "ω₀ given when f₀ is asked",
          body: "1/√(LC) is the ANGULAR frequency. Divide by 2π for the frequency in hertz.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-resonance-values",
      name: "Current and voltages at resonance",
      intuition:
        "At resonance the current is limited by R alone, so it can be large. Large current through a big reactance gives a big voltage, and the voltage across the coil or the capacitor can be many times the supply, even though the two cancel each other in the total.",
      definition:
        "- At resonance: \\(I = \\dfrac{V}{R}\\), \\(Z = R\\).\n" +
        "- \\(V_L = IX_L\\) and \\(V_C = IX_C\\) are equal in size and opposite in phase, so they cancel; the whole supply voltage appears across R.\n" +
        "- Each of V_L and V_C can exceed the supply voltage. Their ratio to the supply is the **quality factor** \\(Q = \\dfrac{\\omega_0 L}{R} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}\\); a larger Q means a sharper resonance.",
      formula: {
        label: "At resonance",
        latex: "I = \\frac{V}{R}, \\qquad V_L = V_C = I\\omega_0 L, \\qquad Q = \\frac{\\omega_0 L}{R}",
      },
      authoredExample: {
        prompt: "A circuit with R = 20 Ω, L = 0.1 H and C = 10 μF is driven at resonance by a 100 V rms supply. Find the current and the voltage across the inductor.",
        steps: [
          "\\(\\omega_0 = 1000\\) rad/s, \\(X_L = 1000 \\times 0.1 = 100\\) Ω.",
          "\\(I = \\dfrac{100}{20} = 5\\) A; \\(V_L = 5 \\times 100 = 500\\) V (and V_C = 500 V too).",
        ],
        answer: "5 A; 500 V",
      },
      selfCheckExample: {
        prompt: "In this circuit at resonance, what is the voltage across the resistor?",
        steps: ["V_L and V_C cancel, so all the supply voltage is across R."],
        answer: "100 V",
      },
      practiceSet: [
        { prompt: "Find Q for the circuit above.", answer: "5" },
      ],
      pyqExampleId: "5f1428c7-75c2-4b55-b82d-2150b74c7ade",
      traps: [
        {
          title: "V_L cannot exceed the supply",
          body: "It can. At resonance V_L = QV, often several times the supply voltage.",
        },
      ],
    },
  ],
};
