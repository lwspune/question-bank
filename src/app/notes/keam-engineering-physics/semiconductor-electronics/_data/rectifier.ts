import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_SC_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Rectifiers and Filters",
  title: "Rectifiers and Filters",
  oneLineDefinition:
    "Changing ac to dc with one or two diodes, ripple, and the capacitor filter.",
  whyItMatters:
    "8 questions, none from KEAM Pharmacy, 7 of them EASY. Two pulses for each cycle in a full wave rectifier.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepsc-rectify",
      name: "Half and full wave rectifiers",
      intuition:
        "A diode blocks one half of each cycle. With two diodes and a centre tap the other half is turned over and used as well.",
      definition:
        "- A diode rectifies because it conducts forward and blocks in reverse.\n" +
        "- Half wave: one diode, output in one half cycle, ripple frequency \\(f\\).\n" +
        "- Full wave: centre tapped transformer and two diodes that conduct in turn, ripple frequency \\(2f\\).\n" +
        "- Peak current \\(I_0=\\dfrac{\\sqrt2V_{rms}}{r_d+R_L}\\).\n" +
        "- Galena, a natural crystal, was used as an early detector of radio waves.",
      visualizationSlug: "cet-rectifier-waves",
      formula: {
        label: "Peak current",
        latex: "I_0=\\dfrac{\\sqrt2\\,V_{rms}}{r_d+R_L}",
      },
      authoredExample: {
        prompt: "A full wave rectifier has 100 V rms on each diode, \\(r_d=20\\ \\Omega\\) and \\(R_L=980\\ \\Omega\\). Find the peak current.",
        steps: [
          "\\(\\dfrac{141.4}{1000}\\).",
        ],
        answer: "About 0.14 A",
      },
      selfCheckExample: {
        prompt: "The mains frequency is 60 Hz. Find the ripple frequency for a half wave and a full wave rectifier.",
        steps: [
          "\\(f\\) and \\(2f\\).",
        ],
        answer: "60 Hz and 120 Hz",
      },
      practiceSet: [
        { prompt: "Diodes that conduct at one time in a two-diode full wave rectifier?", answer: "1" },
        { prompt: "Diodes in a bridge rectifier?", answer: "4" },
        { prompt: "50 Hz input, full wave: ripple?", answer: "100 Hz" },
        { prompt: "Transformer in a two-diode full wave rectifier?", answer: "centre tapped" },
      ],
      pyqExampleId: "08cb70f7-435d-4727-8f65-335c35174af1",
      traps: [
        {
          title: "Peak current from an rms voltage",
          body: "Multiply by \\(\\sqrt2\\) first. Without it the answer is about 0.05 A in place of 0.07 A.",
        },
        {
          title: "The diodes change roles",
          body: "No diode is forward biased all the time. They take turns.",
        },
        {
          title: "Load for one half only",
          body: "In a full wave rectifier the load gets a voltage in both half cycles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepsc-filter",
      name: "Capacitor filter",
      intuition:
        "A capacitor across the load fills at the peaks and gives charge back between them. A slow discharge means a steady output.",
      definition:
        "- The capacitor is in parallel with the load. An inductor would be in series.\n" +
        "- Time constant \\(=CR_L\\). Large \\(C\\) gives a slow discharge and a small ripple.\n" +
        "- Rate of fall of the voltage \\(\\propto\\dfrac{1}{CR_L}\\).\n" +
        "- With a large \\(C\\) the output is close to the peak voltage.",
      formula: {
        label: "Time constant",
        latex: "\\tau=CR_L",
      },
      authoredExample: {
        prompt: "A filter has \\(C=100\\ \\mu F\\) and \\(R_L=2\\ k\\Omega\\). Compare the time constant with the 10 ms between the pulses.",
        steps: [
          "\\(10^{-4}\\times2000=0.2\\) s.",
        ],
        answer: "0.2 s, 20 times longer, so the ripple is small",
      },
      selfCheckExample: {
        prompt: "The load resistance is halved. What happens to the ripple?",
        steps: [
          "\\(CR_L\\) is halved, so the discharge is faster.",
        ],
        answer: "It becomes larger.",
      },
      practiceSet: [
        { prompt: "C doubled: rate of fall of the voltage?", answer: "halved" },
        { prompt: "How is the filter capacitor connected?", answer: "in parallel with the load" },
        { prompt: "Inductor filter: how connected?", answer: "in series with the load" },
        { prompt: "Large C: ripple?", answer: "small" },
      ],
      pyqExampleId: "d54e8c45-ff87-41b4-9463-719977b5f2a3",
      traps: [
        {
          title: "Series blocks dc",
          body: "A capacitor in series would stop the direct current. It must be across the load.",
        },
        {
          title: "Directly or inversely",
          body: "The time constant is the product, but the rate of fall goes with its inverse. Both forms are among the options.",
        },
      ],
    },
  ],
};
