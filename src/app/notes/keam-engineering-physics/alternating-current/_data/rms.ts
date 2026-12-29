import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_AC_RMS_NOTE: SubtopicNote = {
  subtopicName: "Peak and RMS Values",
  title: "Peak and RMS Values",
  oneLineDefinition:
    "The steady current with the same heating effect, and power in a resistor.",
  whyItMatters:
    "6 questions: 1 from KEAM Pharmacy and 5 from KEAM Engineering (all EASY). Divide the peak by root two.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepac-values",
      name: "RMS value and heating",
      intuition:
        "An alternating current changes all the time, so its average is zero. The heat depends on the square of the current, and this average is not zero.",
      definition:
        "- \\(I_{rms}=\\dfrac{I_0}{\\sqrt2}=0.707I_0\\) and \\(V_0=\\sqrt2\\,V_{rms}\\).\n" +
        "- Meters and labels give rms values.\n" +
        "- The rms current is the steady current with the same heating effect.\n" +
        "- \\(P=\\dfrac{V_{rms}^2}{R}=I_{rms}^2R\\) in a resistor.\n" +
        "- \\(i=a\\sin\\omega t+b\\cos\\omega t\\) has the peak \\(\\sqrt{a^2+b^2}\\).",
      formula: {
        label: "RMS value",
        latex: "I_{rms}=\\dfrac{I_0}{\\sqrt2}",
      },
      authoredExample: {
        prompt: "Find the rms value of \\(i=6\\sqrt2\\sin\\omega t+8\\sqrt2\\cos\\omega t\\) ampere.",
        steps: [
          "Peak \\(=\\sqrt2\\times\\sqrt{36+64}=10\\sqrt2\\).",
        ],
        answer: "10 A",
      },
      selfCheckExample: {
        prompt: "A \\(50\\ \\Omega\\) heater is joined to a supply of peak voltage 141.4 V. Find its power.",
        steps: [
          "\\(V_{rms}=100\\) V.",
          "\\(\\dfrac{100^2}{50}\\).",
        ],
        answer: "200 W",
      },
      practiceSet: [
        { prompt: "Peak voltage of a 220 V supply?", answer: "about 311 V" },
        { prompt: "Peak 5√2 A: rms?", answer: "5 A" },
        { prompt: "Average of a sine current over a full cycle?", answer: "zero" },
        { prompt: "Does an ac ammeter show peak or rms?", answer: "rms" },
      ],
      pyqExampleId: "d9365bdf-6874-409a-9930-fc7c4722b5c9",
      traps: [
        {
          title: "Which way",
          body: "The peak is larger than the rms value. For a 200 V supply the peak is about 283 V. The value 140 V comes from dividing.",
        },
        {
          title: "Power from the peak",
          body: "\\(\\dfrac{V_0^2}{R}\\) is twice the average power. This doubled value is an option.",
        },
        {
          title: "Adding sine and cosine",
          body: "\\(4\\) and \\(3\\) combine to \\(5\\), not to \\(7\\), because the two parts are \\(90^\\circ\\) apart.",
        },
      ],
    },
  ],
};
