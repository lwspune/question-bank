import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_SE_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Application of Junction Diode as a Rectifier",
  title: "The Junction Diode as a Half-Wave and Full-Wave Rectifier",
  oneLineDefinition:
    "A rectifier turns ac into a one-way (pulsating dc) voltage because a diode conducts only in forward bias: one diode passes only alternate half cycles (half-wave), while two diodes on a centre-tap transformer pass both halves in the same direction (full-wave).",
  whyItMatters:
    "5 questions, at least one in every year from 2023 to 2026, and four of them written. The full-wave rectifier with its diagram was asked twice (2023 and 2025), each time with \"what is a p-n junction diode\". The half-wave rectifier came as a labelled circuit diagram (2024) and as principle, circuit and working (2026). The one MCQ (2023) asked which device is used as a rectifier.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppse-halfwave",
      name: "Half-wave rectifier",
      intuition:
        "A diode is a one-way door. Ac pushes current forward for half a cycle and backward for the next half. The door opens for the forward push and stays shut for the backward one, so the load gets a burst, a pause, a burst, a pause, but always in the same direction.",
      definition:
        "- **Principle:** a p-n junction diode has low resistance in forward bias and very high resistance in reverse bias, so it lets current through in one direction only.\n" +
        "- **Circuit:** the ac supply goes to the primary of a transformer. End A of the secondary is joined to the p-side of the diode; the load resistance \\(R_L\\) is joined between the n-side and the other end B. The output is taken across \\(R_L\\).\n" +
        "- **Working:** when A is positive, the diode is forward biased and current flows through \\(R_L\\). When A is negative, the diode is reverse biased and the output is zero.\n" +
        "- **Output:** only alternate half cycles, all in one direction: a pulsating dc voltage, one pulse for each input cycle.\n" +
        "- The diode's reverse breakdown voltage must be well above the peak ac voltage of the secondary, or the diode breaks down in the negative half cycle.\n" +
        "- **Diagram:** draw the transformer, the diode, \\(R_L\\), and beside them the input sine wave and the output with only the positive halves. A Zener diode is not used here; it is a voltage regulator.",
      authoredExample: {
        prompt: "A half-wave rectifier uses a transformer whose secondary gives an ac voltage of peak 20 V. Diodes with reverse breakdown voltages of 12 V and 60 V are available. Which diode should be used? Taking the diode as ideal, what is the peak voltage across the load, and what is the output in the negative half cycle?",
        steps: [
          "In the negative half cycle the diode is reverse biased and the full 20 V peak appears across it.",
          "A 12 V diode would break down, so use the diode with breakdown voltage 60 V (more than 20 V).",
          "In the positive half cycle an ideal diode conducts with no drop, so the peak across \\(R_L\\) is 20 V.",
          "In the negative half cycle the diode does not conduct, so the output is zero.",
        ],
        answer: "The 60 V diode; peak output 20 V; zero output in the negative half cycle",
      },
      selfCheckExample: {
        prompt: "A half-wave rectifier works on 50 Hz mains. How many output pulses reach the load each second?",
        steps: ["One pulse comes from each input cycle, and there are 50 cycles each second."],
        answer: "50",
      },
      practiceSet: [
        { prompt: "In a half-wave rectifier, the p-side of the diode is joined to end A of the secondary. Does the diode conduct when A is positive or when A is negative?", answer: "When A is positive" },
        { prompt: "What fraction of each input ac cycle appears across the load of a half-wave rectifier?", answer: "Half (one half cycle)" },
        { prompt: "What is connected across the load to smooth a rectifier's output?", answer: "A capacitor (a filter)" },
      ],
      pyqExampleId: "5ae5e057-e1c6-4d3d-8866-7c4be2b44a35",
      traps: [
        {
          title: "Zener diode or transformer as the rectifier",
          body: "The rectifier is the junction DIODE. A transformer only steps the ac voltage up or down, and a Zener diode is a voltage regulator.",
        },
        {
          title: "Calling the output steady dc",
          body: "The output of a rectifier is in one direction but it is not steady: it is pulsating dc. A capacitor filter is needed to make it nearly steady.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppse-fullwave",
      name: "Full-wave rectifier with a centre-tap transformer",
      intuition:
        "Use two one-way doors, one for each half of the cycle, and wire them so that both lead into the load from the same side. While one door is open the other is shut, and then they swap, so the load is never left waiting a whole half cycle.",
      definition:
        "- **Circuit:** the secondary of the transformer has a **centre tap** C. Its ends A and B go to the p-sides of diodes \\(D_1\\) and \\(D_2\\). The n-sides are joined, and the load \\(R_L\\) is connected between this joint and C.\n" +
        "- **First half cycle:** A is positive and B negative with respect to C. \\(D_1\\) is forward biased and conducts; \\(D_2\\) is reverse biased. Current flows through \\(R_L\\).\n" +
        "- **Next half cycle:** B is positive and A negative. \\(D_2\\) conducts, \\(D_1\\) does not. Current flows through \\(R_L\\) in the **same direction**.\n" +
        "- So there is output in both halves: two pulses for each input cycle. Each diode rectifies only half the total secondary voltage. It is more efficient than a half-wave rectifier.\n" +
        "- Another full-wave circuit uses four diodes and needs no centre tap.\n" +
        "- **Filter:** a large capacitor across \\(R_L\\) charges to the peak and discharges slowly through \\(R_L\\), giving a nearly steady dc close to the peak value.\n" +
        "- A full answer: define the p-n junction diode, draw and label the circuit, explain both half cycles, and draw the input and output waveforms.",
      authoredExample: {
        prompt: "A centre-tap transformer gives a peak voltage of 30 V between the two ends of its secondary. It feeds a full-wave rectifier with ideal diodes on 50 Hz mains. Find the peak voltage across the load and the number of output pulses each second.",
        steps: [
          "Each diode works on half the secondary, between one end and the centre tap.",
          "Peak across the load \\(= \\dfrac{30}{2} = 15\\) V.",
          "Each input cycle gives two pulses, one from each diode: \\(2 \\times 50 = 100\\) pulses each second.",
        ],
        answer: "15 V; 100 pulses each second",
      },
      selfCheckExample: {
        prompt: "In a centre-tap full-wave rectifier, end B of the secondary is positive with respect to the centre tap. Which diode conducts: the one joined to A or the one joined to B?",
        steps: ["The diode joined to B now has its p-side positive, so it is forward biased."],
        answer: "The diode joined to B",
      },
      practiceSet: [
        { prompt: "What kind of transformer does a two-diode full-wave rectifier need?", answer: "A centre-tap transformer" },
        { prompt: "Which gives more output for the same input, a half-wave or a full-wave rectifier?", answer: "Full-wave: it uses both halves of the cycle" },
        { prompt: "Why are large capacitors used in a capacitor input filter?", answer: "A large C makes the time constant large, so the voltage falls slowly between pulses" },
      ],
      pyqExampleId: "dacea092-6838-4a3a-8ccd-7928752e16d7",
      traps: [
        {
          title: "Current reversing in the load",
          body: "In a full-wave rectifier the two diodes take turns, but the current through \\(R_L\\) is in the SAME direction in both halves. A waveform with negative halves shows ac, not rectified output.",
        },
        {
          title: "Load across the full secondary",
          body: "\\(R_L\\) goes between the joined n-sides of the diodes and the CENTRE TAP, not between the two ends of the secondary. Without the centre tap the two-diode circuit does not rectify.",
        },
        {
          title: "Skipping the diode definition",
          body: "MP's full-wave question begins \"What is a p-n junction diode?\". Answer that part first, in one or two lines, before the circuit. An answer that jumps straight to the circuit leaves a part of the question unanswered.",
        },
      ],
    },
  ],
};
