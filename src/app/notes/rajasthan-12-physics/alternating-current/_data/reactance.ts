import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AC_REACTANCE_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to an Inductor and a Capacitor",
  title: "Pure Inductor and Pure Capacitor on AC: Reactance and Phase",
  oneLineDefinition:
    "A pure inductor opposes ac by its inductive reactance X_L = ωL and its current lags the voltage by π/2; a capacitor opposes ac by its capacitive reactance X_C = 1/ωC and its current leads the voltage by π/2; both reactances are measured in ohm.",
  whyItMatters:
    "2 questions, both from the 2025 paper: a fill in the blank on how far the current lags the voltage in a purely inductive circuit, and a long answer that asked for the rms value of ac, then the capacitive reactance, the phase relation and the phasor diagram of a capacitor on ac.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpac-coil",
      name: "Pure inductor: inductive reactance and the lag of the current",
      intuition:
        "A coil fights every change in the current through it. On ac the current is always changing, so the coil keeps pushing back, and a faster swing meets a stronger push. The current ends up one quarter of a cycle behind the voltage.",
      definition:
        "Derivation outline (NCERT symbols), one step a line:\n" +
        "- Source \\(v = v_m\\sin\\omega t\\) across an inductor L of zero resistance.\n" +
        "- Kirchhoff's loop rule: \\(v_m\\sin\\omega t - L\\dfrac{di}{dt} = 0\\), so \\(\\dfrac{di}{dt} = \\dfrac{v_m}{L}\\sin\\omega t\\).\n" +
        "- Integrating: \\(i = -\\dfrac{v_m}{\\omega L}\\cos\\omega t = i_m\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)\\), with \\(i_m = \\dfrac{v_m}{\\omega L}\\).\n" +
        "- **Inductive reactance:** \\(X_L = \\omega L = 2\\pi\\nu L\\), unit ohm; it rises in step with the frequency and is zero for dc.\n" +
        "- **Phase:** the current **lags** the voltage by \\(\\dfrac{\\pi}{2}\\) (90°), a quarter of a cycle. In the phasor diagram the current phasor is 90° behind the voltage phasor.",
      formula: {
        label: "Inductive reactance",
        latex: "X_L = \\omega L = 2\\pi \\nu L",
        symbols: [
          { symbol: "\\(L\\)", meaning: "inductance in henry" },
          { symbol: "\\(\\nu\\)", meaning: "frequency of the supply in hertz" },
        ],
      },
      authoredExample: {
        prompt: "A coil of inductance 0.35 H and negligible resistance is joined to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
        steps: [
          "Given: \\(L = 0.35\\) H, \\(V = 220\\) V, \\(\\nu = 50\\) Hz.",
          "Formula: \\(X_L = 2\\pi\\nu L\\).",
          "Substitution: \\(X_L = 2 \\times 3.1416 \\times 50 \\times 0.35 \\approx 110\\) Ω.",
          "RMS current: \\(I = \\dfrac{V}{X_L} = \\dfrac{220}{110} = 2\\) A.",
        ],
        answer: "About 110 Ω; 2 A",
      },
      selfCheckExample: {
        prompt: "A coil has a reactance of 75 Ω on a 50 Hz supply. What is its reactance on a 150 Hz supply?",
        steps: ["\\(X_L \\propto \\nu\\). The frequency is three times, so \\(X_L = 3 \\times 75 = 225\\) Ω."],
        answer: "225 Ω",
      },
      practiceSet: [
        { prompt: "What is the reactance of an ideal inductor to a steady dc?", answer: "Zero, since \\(\\nu = 0\\)" },
        { prompt: "The inductance of a coil is halved at the same frequency. What happens to its reactance?", answer: "It is halved, since \\(X_L = \\omega L\\)" },
        { prompt: "Write the SI unit of inductive reactance.", answer: "Ohm (Ω)" },
      ],
      pyqExampleId: "3828b91d-1e1e-4f2d-96e1-f690299f9e00",
      traps: [
        {
          title: "Lag and lead swapped",
          body: "In an inductor the current LAGS the voltage by π/2. In a capacitor it LEADS. Learn one and the other is its opposite.",
        },
        {
          title: "ν used where ω belongs",
          body: "\\(X_L = \\omega L = 2\\pi\\nu L\\). Writing \\(X_L = \\nu L\\) drops the 2π and gives an answer about six times too small.",
        },
        {
          title: "Henry written as the unit of reactance",
          body: "Reactance is volts per ampere, so it is in ohm. The henry belongs to inductance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpac-condenser",
      name: "Capacitor on ac: capacitive reactance, phase and phasor diagram",
      intuition:
        "Charge never jumps across the gap between the plates. On ac the plates fill and empty again and again, so charge keeps moving in the wires. The current is biggest when the voltage is changing fastest, which happens as the voltage passes zero, so the current runs a quarter cycle ahead.",
      definition:
        "Derivation outline (NCERT symbols), one step a line:\n" +
        "- Source \\(v = v_m\\sin\\omega t\\) across a capacitor C. The charge on it is \\(q = Cv = Cv_m\\sin\\omega t\\).\n" +
        "- Current: \\(i = \\dfrac{dq}{dt} = \\omega Cv_m\\cos\\omega t = i_m\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right)\\), with \\(i_m = \\dfrac{v_m}{1/\\omega C}\\).\n" +
        "- **Capacitive reactance:** \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi\\nu C}\\), unit ohm; it falls as the frequency rises and is infinite for dc.\n" +
        "- **Phase:** the current **leads** the voltage by \\(\\dfrac{\\pi}{2}\\).\n" +
        "- **Phasor diagram:** draw the voltage phasor V and the current phasor I as arrows from one point, with I turned 90° anticlockwise from V; both rotate anticlockwise at angular speed ω.\n" +
        "- **RMS value (asked in the same answer):** the mean of \\(\\sin^2\\omega t\\) over a cycle is 1/2, so the mean of \\(i^2\\) is \\(\\dfrac{i_m^2}{2}\\) and \\(I = \\dfrac{i_m}{\\sqrt{2}}\\).",
      formula: {
        label: "Capacitive reactance",
        latex: "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi \\nu C}",
        symbols: [
          { symbol: "\\(C\\)", meaning: "capacitance in farad" },
          { symbol: "\\(\\omega\\)", meaning: "angular frequency of the supply" },
        ],
      },
      authoredExample: {
        prompt: "A 40 μF capacitor is joined to a 230 V, 50 Hz ac supply. Find its reactance and the rms current.",
        steps: [
          "Given: \\(C = 40 \\times 10^{-6}\\) F, \\(V = 230\\) V, \\(\\nu = 50\\) Hz.",
          "Formula: \\(X_C = \\dfrac{1}{2\\pi\\nu C}\\).",
          "Substitution: \\(X_C = \\dfrac{1}{2 \\times 3.1416 \\times 50 \\times 40 \\times 10^{-6}} = \\dfrac{1}{0.01257} \\approx 79.6\\) Ω.",
          "RMS current: \\(I = \\dfrac{V}{X_C} = \\dfrac{230}{79.6} \\approx 2.89\\) A.",
        ],
        answer: "About 79.6 Ω; about 2.89 A",
      },
      selfCheckExample: {
        prompt: "A capacitor has a reactance of 120 Ω at 50 Hz. Find its reactance at 200 Hz.",
        steps: ["\\(X_C \\propto \\dfrac{1}{\\nu}\\). The frequency is four times, so \\(X_C = \\dfrac{120}{4} = 30\\) Ω."],
        answer: "30 Ω",
      },
      practiceSet: [
        { prompt: "What is the reactance of a capacitor to a steady dc?", answer: "Infinite, so no steady current flows" },
        { prompt: "Which lets high-frequency ac through more easily: a capacitor or an inductor?", answer: "A capacitor, because \\(X_C\\) falls as the frequency rises while \\(X_L\\) grows" },
      ],
      pyqExampleId: "773c8e3e-c446-480a-ab20-a3b11ede588d",
      traps: [
        {
          title: "X_C said to grow with frequency",
          body: "\\(X_C = 1/2\\pi\\nu C\\) has ν below the line, so it gets SMALLER as the frequency rises. It is \\(X_L\\) that grows.",
        },
        {
          title: "Microfarad left as a whole number",
          body: "Put 40 μF in as \\(40 \\times 10^{-6}\\) F. Leaving out the \\(10^{-6}\\) makes the reactance a million times too small.",
        },
        {
          title: "Phasor diagram without labels",
          body: "The long answer asks for the phasor diagram: draw V and I from one point, I a quarter turn anticlockwise from V, mark the 90° angle and the sense of rotation. An unlabelled sketch loses that mark.",
        },
      ],
    },
  ],
};
