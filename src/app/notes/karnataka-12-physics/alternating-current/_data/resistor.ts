import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AC_RESISTOR_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to a Resistor",
  title: "AC in a Resistor: Phase, Averages and RMS Values",
  oneLineDefinition:
    "Across a resistor the current i = i_m sin ωt rises and falls together with the voltage v = v_m sin ωt; both average to zero over a cycle, but the power does not: its mean is ½ i_m²R = I²R, with I = i_m/√2.",
  whyItMatters:
    "2 questions, both one-mark MCQs of Part A. Karnataka showed a graph of voltage and current in step and asked what the circuit may hold (2025), then asked which statement about a resistor on ac is wrong, the wrong one being that the average power is zero (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapac-in-step",
      name: "Voltage and current in phase",
      intuition:
        "In a resistor nothing stores energy, so the current answers the voltage at every instant: when the voltage is greatest the current is greatest, and when the voltage passes through zero the current does too. On a graph the two curves cross the time axis at the same points.",
      definition:
        "- **Ohm's law at each instant:** with \\(v = v_m\\sin\\omega t\\), the current is \\(i = \\dfrac{v}{R} = i_m\\sin\\omega t\\), where \\(i_m = \\dfrac{v_m}{R}\\).\n" +
        "- The same \\(\\sin\\omega t\\) appears in both, so the phase difference is **zero**: v and i reach their zeros, maxima and minima at the same time.\n" +
        "- On a phasor diagram the arrows for V and I lie along one line and turn together at ω.\n" +
        "- **Other circuits:** in a pure inductor the current lags the voltage by π/2, in a pure capacitor it leads by π/2, and in an RC or RL circuit there is a phase angle between 0 and π/2.\n" +
        "- **One exception:** a series LCR circuit at resonance has \\(X_L = X_C\\), so it behaves like R alone and v and i are again in phase.",
      formula: {
        label: "Current through a resistor on ac",
        latex: "i = \\frac{v_m}{R}\\sin\\omega t = i_m \\sin\\omega t",
        symbols: [
          { symbol: "\\(v_m\\)", meaning: "peak value of the applied voltage" },
          { symbol: "\\(i_m\\)", meaning: "peak value of the current" },
          { symbol: "\\(\\omega\\)", meaning: "angular frequency of the source" },
        ],
      },
      authoredExample: {
        prompt: "A voltage \\(v = 170\\sin(120\\pi t)\\) volt is applied across an 85 Ω resistor. Write the current as a function of time, find the frequency, and find the first instant after t = 0 at which both v and i are greatest.",
        steps: [
          "Given: \\(v_m = 170\\) V, \\(\\omega = 120\\pi\\) rad/s, \\(R = 85\\) Ω.",
          "Peak current: \\(i_m = \\dfrac{v_m}{R} = \\dfrac{170}{85} = 2\\) A, so \\(i = 2\\sin(120\\pi t)\\) ampere.",
          "Frequency: \\(\\nu = \\dfrac{\\omega}{2\\pi} = \\dfrac{120\\pi}{2\\pi} = 60\\) Hz.",
          "Both are greatest when \\(120\\pi t = \\dfrac{\\pi}{2}\\), that is \\(t = \\dfrac{1}{240}\\) s \\(\\approx 4.17\\) ms. They peak together because they are in phase.",
        ],
        answer: "\\(i = 2\\sin(120\\pi t)\\) A; 60 Hz; both peak at about 4.17 ms",
      },
      selfCheckExample: {
        prompt: "In an ac circuit the current reaches its maximum a quarter of a cycle after the voltage does. Can the circuit be a pure resistor?",
        steps: [
          "A quarter cycle is a phase difference of π/2.",
          "In a pure resistor the phase difference is zero, so no. The current lags by π/2, which is the behaviour of a pure inductor.",
        ],
        answer: "No; it behaves like a pure inductor",
      },
      practiceSet: [
        { prompt: "What is the phase difference between the voltage across a pure resistor and the current through it?", answer: "Zero" },
        { prompt: "Name a circuit, other than a pure resistor, in which the voltage and current are in phase.", answer: "A series LCR circuit at resonance, where \\(X_L = X_C\\)" },
      ],
      pyqExampleId: "258f02bc-0e00-4156-a8b1-1095bc16c1a3",
      traps: [
        {
          title: "In phase taken to mean a resistor and nothing else",
          body: "Voltage and current are also in phase in a series LCR circuit at resonance. When an option says the circuit MAY have only R or a suitable L, C and R in series, that wider option is the right one.",
        },
        {
          title: "Different heights read as a phase difference",
          body: "The current and voltage curves have different peak heights because they have different units. Phase is about timing: look at where the curves cross zero and where they peak, not how tall they are.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapac-cycle-average",
      name: "Averages over a cycle and the rms value",
      intuition:
        "The current spends half of each cycle flowing one way and half flowing back, so its average is zero. Heat does not care about direction: the resistor warms up in both halves. So the power has a real average, and ac is measured by the steady current that would give the same heat.",
      definition:
        "- **Average current and average voltage over a full cycle:** both zero, because \\(\\sin\\omega t\\) is as much negative as positive.\n" +
        "- **Instantaneous power:** \\(p = i^2R = i_m^2R\\sin^2\\omega t\\). It is never negative.\n" +
        "- **Average power:** the average of \\(\\sin^2\\omega t\\) over a cycle is \\(\\tfrac{1}{2}\\), so \\(\\bar{p} = \\tfrac{1}{2}i_m^2R\\).\n" +
        "- **RMS (effective) current:** the dc that gives this same power, \\(\\bar{p} = I^2R\\), so \\(I = \\dfrac{i_m}{\\sqrt{2}} = 0.707\\,i_m\\). Likewise \\(V = \\dfrac{v_m}{\\sqrt{2}}\\).\n" +
        "- In rms values the power has the dc form: \\(P = VI = I^2R = \\dfrac{V^2}{R}\\). Meters and ratings give rms values.",
      formula: {
        label: "Average power in a resistor and the rms current",
        latex: "\\bar{p} = \\tfrac{1}{2} i_m^2 R = I^2 R, \\qquad I = \\frac{i_m}{\\sqrt{2}}",
      },
      authoredExample: {
        prompt: "An alternating current of peak value 3 A flows through a 40 Ω resistor. Find the average current over a full cycle, the average power and the rms current.",
        steps: [
          "Given: \\(i_m = 3\\) A, \\(R = 40\\) Ω.",
          "Average current over a full cycle: zero, as the two halves cancel.",
          "Average power: \\(\\bar{p} = \\tfrac{1}{2}i_m^2R = \\tfrac{1}{2} \\times 9 \\times 40 = 180\\) W.",
          "RMS current: \\(I = \\dfrac{3}{\\sqrt{2}} \\approx 2.12\\) A. Check: \\(I^2R = 4.5 \\times 40 = 180\\) W.",
        ],
        answer: "Zero; 180 W; about 2.12 A",
      },
      selfCheckExample: {
        prompt: "An rms voltage of 120 V is applied across a 60 Ω resistor. What average power does it take?",
        steps: ["\\(P = \\dfrac{V^2}{R} = \\dfrac{120^2}{60} = \\dfrac{14400}{60} = 240\\) W."],
        answer: "240 W",
      },
      practiceSet: [
        { prompt: "What is the average value of \\(\\sin^2\\omega t\\) over one complete cycle?", answer: "\\(\\tfrac{1}{2}\\)" },
        { prompt: "A mains supply is rated 230 V. What is its peak voltage?", answer: "\\(v_m = \\sqrt{2} \\times 230 \\approx 325\\) V" },
        { prompt: "Is the average power taken by a resistor from an ac source over a full cycle zero?", answer: "No. It is \\(\\tfrac{1}{2}i_m^2R\\), which is never zero; only the average current is zero." },
      ],
      pyqExampleId: "33639588-c4ac-4adc-b6ea-9a72c96f0366",
      traps: [
        {
          title: "Zero average current taken as zero power",
          body: "The current averages to zero, but \\(i^2\\) does not: power \\(i^2R\\) is positive in both halves of the cycle. Only a pure inductor or a pure capacitor takes zero average power.",
        },
        {
          title: "A 'which is wrong' MCQ answered with a true statement",
          body: "Read the stem twice. When it asks for the WRONG statement, the three true facts (zero average current, zero average voltage, zero phase difference) are the options to reject.",
        },
      ],
    },
  ],
};
