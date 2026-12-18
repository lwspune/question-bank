import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AC_RESISTOR_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to a Resistor",
  title: "AC Voltage Applied to a Resistor",
  oneLineDefinition:
    "An alternating voltage V₀ sin ωt drives a current in step with it through a resistor; meters read the rms value, which is the peak divided by √2.",
  whyItMatters:
    "7 questions, from the 2024 and 2025 papers. Drawing the graph of V = 40 sin 100πt for one cycle with a proper scale was asked in 2024 (with its rms value) and again in 2025. The rest: the phase difference in a purely resistive circuit (2024), which value an ac ammeter reads (2024), the peak of a 220 V supply (twice in 2025), and a 14.14 A, 50 Hz current drawn for two cycles with its rms value and the time from zero to peak (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppac-ac-basics",
      name: "Alternating voltage and its graph",
      intuition:
        "An ac supply pushes charge one way, then the other, smoothly and endlessly, tracing a sine curve in time. Across a plain resistor the current simply follows the voltage, peaking and crossing zero at the same instants.",
      definition:
        "- **Alternating voltage:** \\(V = V_0\\sin\\omega t\\); V₀ is the peak, ω = 2πf the angular frequency, \\(T = \\dfrac{1}{f} = \\dfrac{2\\pi}{\\omega}\\) the time period.\n" +
        "- **Through a resistor:** \\(i = \\dfrac{V}{R} = i_0\\sin\\omega t\\), with \\(i_0 = \\dfrac{V_0}{R}\\). Current and voltage are **in phase** (phase difference 0).\n" +
        "- **Drawing one cycle:** read V₀ and ω from the equation, find T, and mark the points t = 0, T/4, T/2, 3T/4, T, where V is 0, +V₀, 0, −V₀, 0. Choose a scale for each axis and join with a smooth curve.\n" +
        "- From zero the voltage reaches its peak in a quarter period, T/4.",
      formula: {
        label: "Alternating voltage and current",
        latex: "V = V_0\\sin\\omega t, \\qquad \\omega = 2\\pi f = \\frac{2\\pi}{T}, \\qquad i = \\frac{V_0}{R}\\sin\\omega t",
      },
      authoredExample: {
        prompt: "A current is \\(i = 5\\sin(200\\pi t)\\) A. Find its peak, frequency, time period and the time it takes to reach its peak from zero.",
        steps: [
          "Peak \\(i_0 = 5\\) A; \\(\\omega = 200\\pi\\), so \\(f = \\dfrac{200\\pi}{2\\pi} = 100\\) Hz.",
          "\\(T = \\dfrac{1}{100} = 0.01\\) s; zero to peak takes \\(\\dfrac{T}{4} = 2.5\\) ms.",
        ],
        answer: "5 A; 100 Hz; 0.01 s; 2.5 ms",
      },
      selfCheckExample: {
        prompt: "What is the phase difference between current and voltage in a purely resistive ac circuit?",
        steps: ["\\(i = \\dfrac{V}{R}\\) at every instant, so both reach zero and peak together."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Find the time period of \\(V = 100\\sin(314t)\\) V.", answer: "0.02 s" },
        { prompt: "At t = T/2, what is the value of V₀ sin ωt?", answer: "Zero" },
      ],
      pyqExampleId: "2fa39ffc-f69b-4422-8440-624c222f0966",
      traps: [
        {
          title: "ω read as the frequency",
          body: "In sin(100πt), 100π is ω. The frequency is ω/2π = 50 Hz.",
        },
        {
          title: "Graph with no scale",
          body: "Marks are given for the scale. Write it, for example 1 cm = 0.0025 s and 1 cm = 10 V, beside the axes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-rms",
      name: "Root mean square and peak values",
      intuition:
        "Averaged over a cycle, an alternating current is zero, which tells you nothing about how hot it makes a heater. The rms value answers the useful question: what steady current would give the same heat? It comes out at about 71% of the peak.",
      definition:
        "- **rms value:** the steady current that produces the same heat in a resistor in the same time. \\(I_{\\text{rms}} = \\dfrac{I_0}{\\sqrt{2}} \\approx 0.707\\,I_0\\); likewise \\(V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}\\).\n" +
        "- **Meters** in ac circuits (ammeters, voltmeters) read rms values. A 220 V supply means 220 V rms; its peak is \\(220\\sqrt{2} \\approx 311\\) V.\n" +
        "- **Mean value** over a full cycle is zero; over a half cycle it is \\(\\dfrac{2I_0}{\\pi} \\approx 0.637\\,I_0\\).\n" +
        "- Average power in a resistor: \\(P = I_{\\text{rms}}^2 R = \\dfrac{I_0^2 R}{2}\\).",
      formula: {
        label: "rms and mean values",
        latex: "I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}, \\qquad V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}, \\qquad \\bar{I}_{\\text{half}} = \\frac{2I_0}{\\pi}",
      },
      authoredExample: {
        prompt: "An alternating current has a peak of 7.07 A. Find its rms value and its mean value over half a cycle.",
        steps: [
          "\\(I_{\\text{rms}} = \\dfrac{7.07}{1.414} = 5\\) A.",
          "\\(\\bar{I} = \\dfrac{2 \\times 7.07}{\\pi} = 4.5\\) A.",
        ],
        answer: "5 A; 4.5 A",
      },
      selfCheckExample: {
        prompt: "An ac voltmeter reads 230 V. What is the peak voltage?",
        steps: ["The meter reads rms, so \\(V_0 = 230\\sqrt{2} \\approx 325\\) V."],
        answer: "About 325 V",
      },
      practiceSet: [
        { prompt: "Which value of current does an ac ammeter measure?", answer: "The rms value" },
        { prompt: "What is the mean value of an alternating current over one full cycle?", answer: "Zero" },
      ],
      pyqExampleId: "a1cbeb07-4eef-467e-9847-17b7246f35f1",
      traps: [
        {
          title: "Dividing by 2 for rms",
          body: "rms is the peak divided by √2 (about 1.414), not by 2.",
        },
        {
          title: "Mains voltage taken as the peak",
          body: "220 V mains is the rms value. Multiply by √2 to get the peak.",
        },
      ],
    },
  ],
};
