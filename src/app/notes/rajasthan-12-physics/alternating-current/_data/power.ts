import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AC_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power in AC Circuits and the Power Factor",
  title: "Power in AC Circuits: Power Factor and Wattless Current",
  oneLineDefinition:
    "The average power in an ac circuit is P = VI cos φ with rms values, and the power factor cos φ = R/Z is 1 for a pure resistor and at resonance but 0 for a pure inductor or capacitor; the part of the current I sin φ at right angles to the voltage uses no power and is called wattless current.",
  whyItMatters:
    "4 questions: two on the 2020 paper, one in 2023 and one in 2026. RBSE asked the new power factor of a coil when the frequency is doubled and the wattless current with the rms voltage from two ac equations (both 2020 numericals), the power factor of a purely capacitive circuit and of a resonant LCR circuit (2023), and definitions of wattless current and power factor (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpac-cos-phi",
      name: "Average power and the power factor",
      intuition:
        "If current and voltage rise and fall together, the source gives energy at every instant. If they are out of step, for part of each cycle energy flows back to the source. The power factor is the share of V × I that is truly used up, and only the resistance uses it up.",
      definition:
        "- With \\(v = v_m\\sin\\omega t\\) and \\(i = i_m\\sin(\\omega t + \\phi)\\), the average power over one cycle is \\(P = \\dfrac{v_mi_m}{2}\\cos\\phi = VI\\cos\\phi\\), with rms values V and I.\n" +
        "- **Power factor:** \\(\\cos\\phi = \\dfrac{R}{Z}\\), never more than 1. It is also the ratio of the true power P to the apparent power VI.\n" +
        "- **Pure resistor:** \\(\\phi = 0\\), \\(\\cos\\phi = 1\\).\n" +
        "- **Pure inductor or pure capacitor:** \\(\\phi = \\dfrac{\\pi}{2}\\), \\(\\cos\\phi = 0\\): no power is used though a current flows.\n" +
        "- **Series LCR at resonance:** \\(X_L = X_C\\), \\(Z = R\\), \\(\\cos\\phi = 1\\), and the power used is the most it can be.\n" +
        "- **A coil (R with L):** \\(\\cos\\phi = \\dfrac{R}{\\sqrt{R^2 + \\omega^2L^2}}\\). Raising the frequency raises \\(X_L\\) but not R, so the power factor falls.",
      formula: {
        label: "Average power and power factor",
        latex: "P = V I \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z}",
        symbols: [
          { symbol: "\\(V, I\\)", meaning: "rms voltage and rms current" },
          { symbol: "\\(\\phi\\)", meaning: "phase difference between voltage and current" },
          { symbol: "\\(Z\\)", meaning: "impedance of the circuit" },
        ],
      },
      authoredExample: {
        prompt: "A coil of resistance 60 Ω and inductive reactance 80 Ω is joined to a 200 V rms, 50 Hz supply. Find the impedance, the power factor, the current and the average power.",
        steps: [
          "Given: \\(R = 60\\) Ω, \\(X_L = 80\\) Ω, \\(V = 200\\) V.",
          "Impedance: \\(Z = \\sqrt{60^2 + 80^2} = \\sqrt{3600 + 6400} = 100\\) Ω.",
          "Power factor: \\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{60}{100} = 0.6\\).",
          "Current: \\(I = \\dfrac{V}{Z} = \\dfrac{200}{100} = 2\\) A.",
          "Power: \\(P = VI\\cos\\phi = 200 \\times 2 \\times 0.6 = 240\\) W. Check: \\(I^2R = 4 \\times 60 = 240\\) W.",
        ],
        answer: "100 Ω; 0.6; 2 A; 240 W",
      },
      selfCheckExample: {
        prompt: "A circuit has a resistance of 24 Ω and an impedance of 25 Ω. Find its power factor.",
        steps: ["\\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{24}{25} = 0.96\\)."],
        answer: "0.96",
      },
      practiceSet: [
        { prompt: "What is the power factor of a circuit with a pure resistor only?", answer: "1" },
        { prompt: "A coil's inductive reactance equals its resistance at 50 Hz. The frequency is made 150 Hz. Find the new power factor.", answer: "\\(X_L = 3R\\), so \\(\\cos\\phi = \\dfrac{R}{\\sqrt{R^2 + 9R^2}} = \\dfrac{1}{\\sqrt{10}} \\approx 0.32\\)" },
      ],
      pyqExampleId: "a5234834-a50f-40ae-a21d-50e2dac4fdf0",
      traps: [
        {
          title: "Power factor written as Z/R",
          body: "\\(\\cos\\phi = R/Z\\). Z is never smaller than R, so Z/R would come out 1 or more, and no cosine can be more than 1.",
        },
        {
          title: "R changed along with the frequency",
          body: "When the frequency of a coil's supply changes, only \\(X_L = 2\\pi\\nu L\\) changes. The resistance R stays the same; keep it fixed in the new power factor.",
        },
        {
          title: "VI taken as the power",
          body: "On ac the average power is \\(VI\\cos\\phi\\). Dropping cos φ is right only for a pure resistor or a circuit at resonance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpac-wattless-current",
      name: "Wattless current and the power component",
      intuition:
        "Split the current into two arrows: one along the voltage and one at right angles to it. The part along the voltage does the work. The part at right angles gives energy for a quarter cycle and takes it back the next, so over a cycle it uses nothing, though it still flows in the wires.",
      definition:
        "- If the current I (rms) differs in phase from the voltage V by φ, resolve it into two parts.\n" +
        "- **Power component:** \\(I_p = I\\cos\\phi\\), in phase with V; all the power comes from it, \\(P = VI_p\\).\n" +
        "- **Wattless component:** \\(I_q = I\\sin\\phi\\), at 90° to V; the average power it uses over a cycle is zero.\n" +
        "- **Wattless current:** in a purely inductive or purely capacitive circuit \\(\\cos\\phi = 0\\), so no power is used even though a current flows. NCERT calls this current wattless current.\n" +
        "- Use rms values: from \\(i = i_m\\sin(\\omega t + \\phi)\\), first write \\(I = \\dfrac{i_m}{\\sqrt{2}}\\).",
      formula: {
        label: "Power and wattless components of the current",
        latex: "I_p = I\\cos\\phi, \\qquad I_q = I\\sin\\phi",
        symbols: [
          { symbol: "\\(I_p\\)", meaning: "power component of the rms current, in phase with the voltage" },
          { symbol: "\\(I_q\\)", meaning: "wattless component of the rms current, at 90° to the voltage" },
        ],
      },
      authoredExample: {
        prompt: "In an ac circuit \\(v = 300\\sin\\omega t\\) volt and \\(i = 12\\sin\\left(\\omega t - \\dfrac{\\pi}{3}\\right)\\) ampere. Find the rms current, its power and wattless components, and the average power.",
        steps: [
          "Phase difference: \\(\\phi = \\dfrac{\\pi}{3} = 60^\\circ\\).",
          "RMS current: \\(I = \\dfrac{12}{\\sqrt{2}} \\approx 8.49\\) A.",
          "Power component: \\(I_p = 8.49 \\times \\cos 60^\\circ = 8.49 \\times 0.5 \\approx 4.24\\) A.",
          "Wattless component: \\(I_q = 8.49 \\times \\sin 60^\\circ = 8.49 \\times 0.866 \\approx 7.35\\) A.",
          "Average power: \\(P = \\dfrac{v_mi_m}{2}\\cos\\phi = \\dfrac{300 \\times 12}{2} \\times 0.5 = 900\\) W.",
        ],
        answer: "About 8.49 A; about 4.24 A and 7.35 A; 900 W",
      },
      selfCheckExample: {
        prompt: "A current of 5 A rms flows through a pure capacitor. How much of it is wattless?",
        steps: ["\\(\\phi = 90^\\circ\\), so \\(\\sin\\phi = 1\\) and \\(I_q = 5\\) A: the whole current is wattless."],
        answer: "All 5 A",
      },
      practiceSet: [
        { prompt: "A current of 10 A rms differs in phase from the voltage by 30°. Find its power component.", answer: "\\(I_p = 10\\cos 30^\\circ \\approx 8.66\\) A" },
        { prompt: "What is the average power used by a pure inductor over one complete cycle?", answer: "Zero" },
      ],
      pyqExampleId: "68c21094-bd8b-439d-b6f7-38ee3a366bd6",
      traps: [
        {
          title: "Wattless current taken as no current",
          body: "A wattless current really flows and can be large. What is zero is the AVERAGE POWER it uses over a cycle.",
        },
        {
          title: "Sine and cosine swapped",
          body: "The power component is \\(I\\cos\\phi\\) and the wattless component \\(I\\sin\\phi\\). Check with a pure inductor: there φ = 90° and all the current must come out wattless.",
        },
        {
          title: "Peak value used in place of rms",
          body: "The number in front of sin in the current's equation is the peak. Divide it by √2 before you multiply by sin φ or cos φ.",
        },
      ],
    },
  ],
};
