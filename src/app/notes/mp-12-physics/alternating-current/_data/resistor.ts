import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AC_RESISTOR_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to a Resistor",
  title: "AC Through a Resistor: Mean, RMS and Peak Values",
  oneLineDefinition:
    "An alternating current i = i_m sin ωt in a resistor is in phase with the voltage, averages to zero over a full cycle and has an rms value I = i_m/√2 ≈ 0.707 i_m; ratings are rms values, so 220 V mains peaks at about 311 V, while dc has zero frequency.",
  whyItMatters:
    "5 questions: two from 2023 and three from 2025. MP asked the rms current of a bulb from its rating as a short numerical (2023), the frequency of dc as a blank (2023), whether the mean of ac over a full cycle is zero as true or false (2025), the rms value as a one-line answer (2025) and why ac of the same voltage is more powerful than dc (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppac-rms",
      name: "Mean value and rms value of ac",
      intuition:
        "In one cycle an alternating current flows one way for exactly as long, and as strongly, as it flows back, so its plain average is zero. A heater gets hot whichever way the current flows, so ac is measured by the steady current that would heat the same resistor at the same rate: the rms value.",
      definition:
        "- **In a resistor:** with \\(v = v_m\\sin\\omega t\\), the current is \\(i = i_m\\sin\\omega t\\), \\(i_m = \\dfrac{v_m}{R}\\). Current and voltage are **in phase**.\n" +
        "- **Mean over a full cycle:** zero, since the positive half cancels the negative half.\n" +
        "- **Mean power:** \\(\\bar{p} = \\tfrac{1}{2}i_m^2R\\), because the average of \\(\\sin^2\\omega t\\) over a cycle is 1/2. It is not zero.\n" +
        "- **RMS value:** writing \\(\\bar{p} = I^2R\\) gives \\(I = \\dfrac{i_m}{\\sqrt{2}} = 0.707\\,i_m\\). In the same way \\(V = \\dfrac{v_m}{\\sqrt{2}}\\).\n" +
        "- **Power in rms terms:** \\(P = VI = I^2R = \\dfrac{V^2}{R}\\), the same form as for dc. The rating of a bulb or heater gives rms values.",
      formula: {
        label: "RMS current and voltage",
        latex: "I = \\frac{i_m}{\\sqrt{2}} = 0.707\\, i_m, \\qquad V = \\frac{v_m}{\\sqrt{2}}",
        symbols: [
          { symbol: "\\(i_m\\)", meaning: "peak (amplitude) of the current" },
          { symbol: "\\(I\\)", meaning: "rms current" },
          { symbol: "\\(v_m\\)", meaning: "peak voltage" },
        ],
      },
      authoredExample: {
        prompt: "A 100 Ω resistor is joined to an ac supply \\(v = 300\\sin(100\\pi t)\\) volt. Find the frequency, the rms voltage, the rms current and the mean power.",
        steps: [
          "Given: \\(v_m = 300\\) V, \\(\\omega = 100\\pi\\) rad/s, \\(R = 100\\) Ω.",
          "Frequency: \\(\\nu = \\dfrac{\\omega}{2\\pi} = \\dfrac{100\\pi}{2\\pi} = 50\\) Hz.",
          "RMS voltage: \\(V = \\dfrac{v_m}{\\sqrt{2}} = \\dfrac{300}{1.414} \\approx 212.1\\) V.",
          "RMS current: \\(I = \\dfrac{V}{R} = \\dfrac{212.1}{100} \\approx 2.12\\) A.",
          "Mean power: \\(P = \\dfrac{V^2}{R} = \\dfrac{v_m^2}{2R} = \\dfrac{90000}{200} = 450\\) W.",
        ],
        answer: "50 Hz; about 212 V; about 2.12 A; 450 W",
      },
      selfCheckExample: {
        prompt: "The peak value of an alternating current is 14.14 A. Find its rms value.",
        steps: ["\\(I = \\dfrac{i_m}{\\sqrt{2}} = \\dfrac{14.14}{1.414} = 10\\) A."],
        answer: "10 A",
      },
      practiceSet: [
        { prompt: "What is the mean value of an alternating current over one complete cycle?", answer: "Zero" },
        { prompt: "An alternating current has an rms value of 5 A. Find its peak value.", answer: "\\(i_m = \\sqrt{2} \\times 5 \\approx 7.07\\) A" },
        { prompt: "Is the mean power taken by a resistor from an ac supply zero over a full cycle?", answer: "No. It is \\(\\tfrac{1}{2}i_m^2R = I^2R\\); only the mean current is zero." },
      ],
      pyqExampleId: "a9653005-2129-4785-bc95-e7a8abf4f233",
      traps: [
        {
          title: "RMS taken as half the peak",
          body: "RMS = peak ÷ √2 ≈ 0.707 × peak. Half the peak (0.5 × peak) is a wrong option a hurried student picks.",
        },
        {
          title: "Rated values divided by √2 again",
          body: "The watt and volt rating of a bulb or heater are already rms values. Use \\(I = P/V\\) straight away; do not divide by √2 a second time.",
        },
        {
          title: "Zero mean current, so zero power",
          body: "The mean CURRENT over a full cycle is zero, but the mean POWER is \\(I^2R\\), never zero. A true or false on the mean current over a full cycle wants True.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppac-peak",
      name: "Peak value, and ac against dc",
      intuition:
        "An ac supply is named by its rms value, but in every cycle it swings higher, up to √2 times that value. A dc supply of the same rating stays at its rating and never changes direction.",
      definition:
        "- **Peak from rms:** \\(v_m = \\sqrt{2}\\,V \\approx 1.414\\,V\\). The household line voltage of 220 V is an rms value; its peak is about 311 V.\n" +
        "- So ac and dc of the same stated voltage are not alike: the ac rises about 41% above its stated value in every cycle. This higher peak is the reason the board expects when it asks why ac of the same voltage is more powerful (more dangerous) than dc.\n" +
        "- **Frequency:** ac changes direction with the source frequency. A direct current never changes direction, so its frequency is **zero**.\n" +
        "- **Why ac is used for supply:** its voltage can be changed easily and efficiently by a transformer, and electrical energy can be sent economically over long distances.",
      formula: { label: "Peak value from the rms value", latex: "v_m = \\sqrt{2}\\, V, \\qquad i_m = \\sqrt{2}\\, I" },
      authoredExample: {
        prompt: "An ac supply is marked 110 V. Find the highest voltage it reaches in a cycle, and compare it with a 110 V dc supply.",
        steps: [
          "The marked value is the rms value: \\(V = 110\\) V.",
          "Peak: \\(v_m = \\sqrt{2}\\,V = 1.414 \\times 110 \\approx 155.6\\) V.",
          "A 110 V dc supply stays at 110 V, so the ac supply rises about 45.6 V higher in every cycle.",
        ],
        answer: "About 155.6 V, about 45.6 V above the dc supply",
      },
      selfCheckExample: {
        prompt: "An alternating current has a frequency of 50 Hz. How many times does it change direction in one second?",
        steps: ["It changes direction twice in every cycle, so \\(2 \\times 50 = 100\\) times a second."],
        answer: "100 times",
      },
      practiceSet: [
        { prompt: "What is the frequency of a direct current?", answer: "Zero" },
        { prompt: "Give one reason ac is preferred over dc for supplying electric power.", answer: "Its voltage can be changed easily by a transformer, so the energy can be sent over long distances economically." },
      ],
      pyqExampleId: "ad0fc188-3151-48c5-abf9-d0fb574ba77f",
      traps: [
        {
          title: "Peak and rms swapped",
          body: "The value printed on a supply is rms. The peak is √2 times LARGER, not √2 times smaller.",
        },
        {
          title: "Frequency of dc written as infinite",
          body: "A dc never changes direction, so the blank wants zero. Infinite is the reactance of a capacitor to dc, a different blank.",
        },
        {
          title: "A why question answered without the reason",
          body: "Writing only that ac is dangerous earns little. Give the reason: the stated value is rms, the peak is \\(v_m = \\sqrt{2}\\,V\\), and work it out for the mains value.",
        },
      ],
    },
  ],
};
