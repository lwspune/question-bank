import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AC_RESISTOR_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to a Resistor",
  title: "Alternating Current: Mean and RMS Values",
  oneLineDefinition:
    "An alternating current i = i₀ sin ωt has frequency f = ω/2π, a mean value of zero over a full cycle and 2i₀/π over a half cycle, and an rms value i₀/√2, which is what ac meters read and what mains ratings quote.",
  whyItMatters:
    "7 questions: four from 2024, one from 2025 and two from 2026. Bihar asked the frequency from i = I₀ sin ωt (2024), the mean over a full cycle (2024), what a hot wire ammeter reads (2024), rms from a peak (2025), what 220 V mains means (2026) and why electroplating needs dc (2024); 2026 also set the derivation of the mean value as a long answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpac-rms-mean",
      name: "Mean and rms values of alternating current",
      intuition:
        "An alternating current pushes one way for half a cycle and the other way for the next, so on average it carries nothing. Heating does not care about direction, though, so the useful single number is the steady current that would heat a resistor just as much: the rms value.",
      definition:
        "- **Form:** \\(i = i_0\\sin\\omega t\\), with \\(\\omega = 2\\pi f\\) and \\(T = 1/f\\).\n" +
        "- **Mean over a full cycle:** zero (the two halves cancel).\n" +
        "- **Mean over a half cycle** (board derivation): \\(i_{av} = \\dfrac{2}{T}\\int_0^{T/2} i_0\\sin\\omega t\\,dt = \\dfrac{2i_0}{T}\\cdot\\dfrac{2}{\\omega} = \\dfrac{2i_0}{\\pi} \\approx 0.637\\,i_0\\).\n" +
        "- **RMS:** \\(i_{rms} = \\sqrt{\\overline{i^2}} = \\dfrac{i_0}{\\sqrt{2}} \\approx 0.707\\,i_0\\), since the mean of \\(\\sin^2\\) over a cycle is 1/2.\n" +
        "- Hot wire meters work on heating (\\(H \\propto I^2\\)) and read **rms**. Mains 220 V is the rms value; its peak is \\(220\\sqrt{2} \\approx 311\\) V.",
      formula: { label: "Half-cycle mean and rms values", latex: "i_{av} = \\frac{2i_0}{\\pi}, \\qquad i_{rms} = \\frac{i_0}{\\sqrt{2}}" },
      authoredExample: {
        prompt: "An alternating voltage is \\(v = 340\\sin 120\\pi t\\) volt. Find its frequency, rms value and half-cycle mean value.",
        steps: [
          "\\(\\omega = 120\\pi\\), so \\(f = \\dfrac{120\\pi}{2\\pi} = 60\\) Hz.",
          "\\(v_{rms} = \\dfrac{340}{\\sqrt{2}} \\approx 240\\) V.",
          "\\(v_{av} = \\dfrac{2 \\times 340}{\\pi} \\approx 216\\) V.",
        ],
        answer: "60 Hz; about 240 V; about 216 V",
      },
      selfCheckExample: {
        prompt: "An ac ammeter reads 4 A. What is the peak current?",
        steps: ["The meter reads rms, so \\(i_0 = 4\\sqrt{2} \\approx 5.66\\) A."],
        answer: "About 5.66 A",
      },
      practiceSet: [
        { prompt: "What is the mean value of an alternating current over one full cycle?", answer: "Zero" },
        { prompt: "Which value of ac does a hot wire ammeter measure?", answer: "The rms value" },
        { prompt: "What does 220 V of domestic mains represent?", answer: "The rms voltage" },
      ],
      pyqExampleId: "96e31432-2d46-4086-889e-33fa8fa08227",
      traps: [
        {
          title: "ω read as the frequency",
          body: "In i = i₀ sin ωt the number before t is ω = 2πf. Divide by 2π to get f in hertz.",
        },
        {
          title: "Mean value over a full cycle",
          body: "Over a FULL cycle the mean is zero. The 2i₀/π result is the mean over a HALF cycle; say so in the derivation.",
        },
        {
          title: "RMS taken as half the peak",
          body: "rms = peak ÷ √2 ≈ 0.707 × peak, not 0.5 × peak.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpac-ac-dc",
      name: "Where dc is needed",
      intuition:
        "Some jobs need charge to keep moving the same way: depositing metal on one electrode, charging a battery. Alternating current would undo in one half cycle what it did in the last.",
      definition:
        "- **DC needed:** electroplating and electrolysis, charging storage batteries, electronic circuits.\n" +
        "- **AC preferred** for supply: its voltage is easily changed by transformers, so it can be sent at high voltage with small loss.\n" +
        "- AC is converted to dc by a **rectifier**.",
      formula: { label: "Charge carried by ac over a full cycle", latex: "q = \\int_0^T i_0\\sin\\omega t\\,dt = 0" },
      authoredExample: {
        prompt: "Why can a storage battery not be charged straight from the ac mains?",
        steps: [
          "Charging drives a chemical change that needs current in one direction only.",
          "AC reverses every half cycle, so the net charge sent in one cycle is zero; it must be rectified first.",
        ],
        answer: "AC carries no net charge per cycle; it must be rectified to dc",
      },
      selfCheckExample: {
        prompt: "Name the device that changes ac into dc.",
        steps: ["A rectifier (a diode circuit)."],
        answer: "A rectifier",
      },
      practiceSet: [
        { prompt: "Which current is used in electroplating?", answer: "DC" },
        { prompt: "Give one advantage of ac over dc for power supply.", answer: "Its voltage can be stepped up or down easily by a transformer" },
      ],
      pyqExampleId: "118394c6-a135-4d8b-8349-93d451e17327",
      traps: [
        {
          title: "AC for electroplating",
          body: "AC would reverse the deposit every half cycle. Electroplating needs a steady one-way current: dc.",
        },
        {
          title: "AC has no heating effect",
          body: "AC heats a wire just as dc does (that is how rms is defined). It only carries no NET charge per cycle.",
        },
      ],
    },
  ],
};
