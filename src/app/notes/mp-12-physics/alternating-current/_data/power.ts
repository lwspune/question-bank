import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AC_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power in AC Circuits and the Power Factor",
  title: "Power in AC Circuits and the Power Factor",
  oneLineDefinition:
    "The average power in an ac circuit is P = VI cos φ with rms values, where cos φ = R/Z is the power factor: it is 1 for a pure resistor and at resonance, and 0 for a pure inductor or capacitor, whose current is wattless.",
  whyItMatters:
    "2 questions: a true or false on the average power supplied to an inductor over one complete cycle (2023) and a one-line answer on the power factor of a pure resistive circuit (2024). Both are one-mark parts, but P = VI cos φ also opens most LCR power numericals.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppac-power-factor",
      name: "Average power and the power factor",
      intuition:
        "When current and voltage rise and fall together, every moment delivers energy. When they are out of step, for part of each cycle the circuit hands energy back to the source. The power factor tells what share of V × I is really used up.",
      definition:
        "- With \\(v = v_m\\sin\\omega t\\) and \\(i = i_m\\sin(\\omega t + \\phi)\\), the average power over a cycle is \\(P = \\tfrac{1}{2}v_mi_m\\cos\\phi = VI\\cos\\phi\\) (rms values).\n" +
        "- **Power factor:** \\(\\cos\\phi = \\dfrac{R}{Z}\\). It can never be more than 1.\n" +
        "- **Pure resistor:** \\(\\phi = 0\\), \\(\\cos\\phi = 1\\), the greatest power.\n" +
        "- **Series LCR at resonance:** \\(Z = R\\), \\(\\cos\\phi = 1\\).\n" +
        "- Power is spent **only in the resistance**: \\(P = I^2R\\).\n" +
        "- **Why a low power factor is costly:** to supply a given power at a given voltage, a small cos φ needs a larger current, and the \\(I^2R\\) loss in the transmission lines grows.",
      formula: { label: "Average power and power factor", latex: "P = V I \\cos\\phi, \\qquad \\cos\\phi = \\frac{R}{Z}" },
      authoredExample: {
        prompt: "A coil draws 2.5 A rms from a 250 V rms supply. The resistance of the coil is 80 Ω. Find the impedance, the power factor and the average power.",
        steps: [
          "Given: \\(I = 2.5\\) A, \\(V = 250\\) V, \\(R = 80\\) Ω.",
          "Impedance: \\(Z = \\dfrac{V}{I} = \\dfrac{250}{2.5} = 100\\) Ω.",
          "Power factor: \\(\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{80}{100} = 0.8\\).",
          "Power: \\(P = VI\\cos\\phi = 250 \\times 2.5 \\times 0.8 = 500\\) W. Check: \\(I^2R = 6.25 \\times 80 = 500\\) W.",
        ],
        answer: "100 Ω; 0.8; 500 W",
      },
      selfCheckExample: {
        prompt: "A circuit takes 1000 W from a 250 V rms supply at a power factor of 0.5. Find the rms current.",
        steps: ["\\(I = \\dfrac{P}{V\\cos\\phi} = \\dfrac{1000}{250 \\times 0.5} = 8\\) A."],
        answer: "8 A",
      },
      practiceSet: [
        { prompt: "What is the power factor of a series LCR circuit at resonance?", answer: "1" },
        { prompt: "Why does a low power factor cause a large loss in transmission lines?", answer: "For the same power at the same voltage the current must be larger, so the \\(I^2R\\) loss in the lines is larger." },
      ],
      pyqExampleId: "60e727e5-0883-4ab3-af99-af1b289c32a4",
      traps: [
        {
          title: "Power factor written as Z/R",
          body: "\\(\\cos\\phi = R/Z\\). Since Z is never smaller than R, Z/R would be 1 or more, and a cosine cannot exceed 1.",
        },
        {
          title: "VI taken as the power",
          body: "In ac the average power is \\(VI\\cos\\phi\\), not VI. Leaving out cos φ is right only for a pure resistor or at resonance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppac-wattless",
      name: "Zero power in a pure inductor or capacitor: wattless current",
      intuition:
        "In a pure inductor or capacitor the power is positive for one quarter of a cycle and negative for the next, so over a full cycle it averages to zero. A current flows the whole time, yet no energy is used up.",
      definition:
        "- In a pure L or pure C, \\(\\phi = \\dfrac{\\pi}{2}\\), so \\(\\cos\\phi = 0\\) and the average power over a complete cycle is **zero**, though a current flows.\n" +
        "- For an inductor, \\(p = -\\dfrac{i_mv_m}{2}\\sin 2\\omega t\\), and the average of \\(\\sin 2\\omega t\\) over a cycle is zero.\n" +
        "- Such a current is called a **wattless current**.\n" +
        "- In general, if I lags V by φ: the part \\(I_p = I\\cos\\phi\\) along V is the **power component**; the part \\(I_q = I\\sin\\phi\\) at right angles to V is the **wattless component**.",
      formula: { label: "Power and wattless components of current", latex: "I_p = I\\cos\\phi, \\qquad I_q = I\\sin\\phi" },
      authoredExample: {
        prompt: "A current of 6 A rms lags the supply voltage by 60°. Find the power component and the wattless component of the current.",
        steps: [
          "Power component: \\(I_p = I\\cos\\phi = 6 \\times \\cos 60^\\circ = 6 \\times 0.5 = 3\\) A.",
          "Wattless component: \\(I_q = I\\sin\\phi = 6 \\times \\sin 60^\\circ = 6 \\times 0.866 \\approx 5.20\\) A.",
        ],
        answer: "3 A power component; about 5.20 A wattless component",
      },
      selfCheckExample: {
        prompt: "A current of 10 A rms flows in a purely inductive circuit. What is its wattless component?",
        steps: ["\\(\\phi = \\pi/2\\), so \\(\\sin\\phi = 1\\) and \\(I_q = 10\\) A: all of it is wattless."],
        answer: "10 A",
      },
      practiceSet: [
        { prompt: "What is the power factor of a purely capacitive circuit?", answer: "0" },
        { prompt: "In a series LCR circuit, in which element is electrical power used up?", answer: "Only in the resistor" },
      ],
      pyqExampleId: "d238eb8c-c91f-4539-a90a-b4e07088c06c",
      traps: [
        {
          title: "No power, so no current",
          body: "A wattless current DOES flow through a pure inductor or capacitor. Only the AVERAGE power over a cycle is zero.",
        },
        {
          title: "Power factor 1 for a pure inductor",
          body: "A pure inductor has φ = π/2 and power factor 0. Power factor 1 belongs to a pure resistor or to an LCR circuit at resonance.",
        },
      ],
    },
  ],
};
