import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Application of Junction Diode as a Rectifier",
  title: "The Full-Wave Rectifier and the Capacitor Filter",
  oneLineDefinition:
    "Rectification turns ac into one-way (pulsating dc) voltage; two diodes on a centre-tap transformer conduct in turn so that both halves of each cycle drive current the same way through the load, and a large capacitor across the load smooths the output because the time constant CRL is long.",
  whyItMatters:
    "2 questions, both on the full-wave rectifier. 2023 asked what rectification is, the circuit diagram, its working and the input and output waveforms. 2026 asked the time constant of an RC circuit and the circuit of a full-wave rectifier with a capacitor filter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpse-fullwave",
      name: "Full-wave rectifier with two diodes",
      intuition:
        "Picture two turnstiles at the two ends of a corridor, each letting people through in one direction only. Whichever way the crowd surges, one turnstile opens, and both lead into the same hall from the same side. The load is that hall: it gets a push in every half cycle, always the same way.",
      definition:
        "- **Rectification:** changing an alternating voltage into a direct (one-way) voltage. It works because a diode conducts only in forward bias.\n" +
        "- **Circuit:** a transformer whose secondary has a **centre tap**. Its ends A and B go to the p-sides of diodes \\(D_1\\) and \\(D_2\\). The n-sides are joined, and the load \\(R_L\\) is connected between this joint and the centre tap. The output is taken across \\(R_L\\).\n" +
        "- **One half cycle:** A is positive with respect to the centre tap. \\(D_1\\) is forward biased and conducts; \\(D_2\\) is reverse biased. Current flows through \\(R_L\\).\n" +
        "- **Next half cycle:** B is positive. \\(D_2\\) conducts and \\(D_1\\) does not. Current flows through \\(R_L\\) in the **same direction**.\n" +
        "- **Waveforms:** input, a sine wave; output, a row of positive half-sine pulses with no gaps, one in each half cycle. The output is pulsating dc.\n" +
        "- Each diode works on half the secondary, so the peak across \\(R_L\\) is half the end-to-end peak voltage (ideal diodes).",
      formula: {
        label: "Pulses per second at the output",
        latex: "f_{\\text{out}} = 2 f_{\\text{in}}",
        symbols: [
          { symbol: "\\(f_{\\text{in}}\\)", meaning: "frequency of the ac input" },
          { symbol: "\\(f_{\\text{out}}\\)", meaning: "number of output pulses each second" },
        ],
      },
      authoredExample: {
        prompt: "A centre-tap transformer gives a peak voltage of 24 V between the two ends of its secondary and is fed from a 60 Hz ac source. In a full-wave rectifier with ideal diodes, find the peak voltage across the load and the frequency of the output pulses.",
        steps: [
          "Given: end-to-end peak 24 V, \\(f_{\\text{in}} = 60\\) Hz.",
          "Each diode uses half the secondary: peak across \\(R_L = \\dfrac{24}{2} = 12\\) V.",
          "Formula: \\(f_{\\text{out}} = 2 f_{\\text{in}} = 2 \\times 60 = 120\\) Hz.",
        ],
        answer: "12 V; 120 Hz",
      },
      selfCheckExample: {
        prompt: "A full-wave rectifier gives 100 output pulses each second. What is the frequency of its ac input?",
        steps: ["\\(f_{\\text{in}} = \\dfrac{f_{\\text{out}}}{2} = \\dfrac{100}{2}\\)."],
        answer: "50 Hz",
      },
      practiceSet: [
        { prompt: "In a two-diode full-wave rectifier, diode D₂ is joined to end B of the secondary. During which half cycle does D₂ carry current?", answer: "The half cycle in which B is positive with respect to the centre tap" },
        { prompt: "How many diodes does a half-wave rectifier need?", answer: "One" },
        { prompt: "Is the output of a full-wave rectifier steady dc?", answer: "No, it is pulsating dc; a filter is needed to smooth it" },
      ],
      pyqExampleId: "93a35737-6370-4210-b14e-884b36a2814d",
      traps: [
        {
          title: "Negative halves in the output waveform",
          body: "Both diodes send current through \\(R_L\\) the SAME way, so every output pulse is on the same side of the axis. A sketch with pulses below the axis shows ac, not rectified output.",
        },
        {
          title: "Load across the two ends of the secondary",
          body: "\\(R_L\\) goes between the joined n-sides of the diodes and the CENTRE TAP. Without the centre tap the two-diode circuit does not work.",
        },
        {
          title: "Skipping the waveforms",
          body: "2023 asked to show the input and output waveforms as well. Draw the sine wave and, below it, the row of half-sine pulses, both against time: they carry marks of their own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpse-filter",
      name: "Time constant and the capacitor filter",
      intuition:
        "A capacitor across the load works like a water tank on a roof fed by a pump that only pushes in bursts. Each burst fills the tank, and between bursts the tap keeps running from the tank. A big tank empties slowly, so the flow at the tap hardly dips.",
      definition:
        "- **Time constant** of an RC circuit: \\(\\tau = RC\\), the product of resistance and capacitance, in seconds (ohm × farad = second).\n" +
        "- It measures how quickly a capacitor charges or discharges through R: in one time constant a charging capacitor reaches about 63% of its final charge, and a discharging one falls to about 37%.\n" +
        "- **Capacitor filter:** a capacitor C is joined **in parallel** with the load \\(R_L\\) of the rectifier.\n" +
        "- While the rectified voltage rises, C charges up to the peak. When it falls, C discharges through \\(R_L\\) and its voltage falls only slowly; the next pulse charges it again.\n" +
        "- The rate of fall depends inversely on the time constant \\(C R_L\\). So filters use a **large** capacitor, and the output is close to the peak voltage.\n" +
        "- **Circuit:** the full-wave rectifier as before, with C drawn across \\(R_L\\), and the smoothed output beside it.",
      formula: {
        label: "Time constant of the filter",
        latex: "\\tau = C R_L",
        symbols: [
          { symbol: "\\(C\\)", meaning: "capacitance in farad" },
          { symbol: "\\(R_L\\)", meaning: "load resistance in ohm" },
          { symbol: "\\(\\tau\\)", meaning: "time constant in second" },
        ],
      },
      authoredExample: {
        prompt: "A full-wave rectifier on 50 Hz mains has a load of 2 kΩ with a 470 μF capacitor across it. Find the time constant and compare it with the time between two output pulses.",
        steps: [
          "Given: \\(R_L = 2 \\times 10^{3}\\ \\Omega\\), \\(C = 470 \\times 10^{-6}\\) F.",
          "Formula: \\(\\tau = C R_L\\).",
          "Substitution: \\(\\tau = 470 \\times 10^{-6} \\times 2 \\times 10^{3} = 0.94\\) s.",
          "A full-wave output has \\(2 \\times 50 = 100\\) pulses a second, so pulses are \\(\\dfrac{1}{100} = 0.01\\) s apart.",
          "\\(\\dfrac{0.94}{0.01} = 94\\): the time constant is 94 times the gap, so C hardly discharges and the output is nearly steady.",
        ],
        answer: "τ = 0.94 s, about 94 times the 0.01 s gap between pulses",
      },
      selfCheckExample: {
        prompt: "Find the time constant of a 100 μF capacitor discharging through a 500 Ω resistor.",
        steps: ["\\(\\tau = RC = 500 \\times 100 \\times 10^{-6} = 0.05\\) s."],
        answer: "0.05 s",
      },
      practiceSet: [
        { prompt: "How is the filter capacitor connected with respect to the load?", answer: "In parallel with the load" },
        { prompt: "To make the output smoother, should the filter capacitor be larger or smaller?", answer: "Larger, so the time constant is longer" },
        { prompt: "What is the SI unit of a time constant?", answer: "The second" },
      ],
      pyqExampleId: "3f5b56fc-55f3-47d3-9dbc-b0e777f51d3c",
      traps: [
        {
          title: "Capacitor drawn in series with the load",
          body: "A capacitor in series blocks the dc. The filter capacitor goes ACROSS \\(R_L\\), in parallel with it.",
        },
        {
          title: "63% and 37% mixed up",
          body: "In one time constant a CHARGING capacitor rises to about 63% of its final value; a DISCHARGING one falls TO about 37% of its starting value. Match each figure to its process.",
        },
        {
          title: "Thinking a small capacitor filters better",
          body: "A small C gives a short time constant, so the voltage drops a lot between pulses. Filters use large capacitors.",
        },
      ],
    },
  ],
};
