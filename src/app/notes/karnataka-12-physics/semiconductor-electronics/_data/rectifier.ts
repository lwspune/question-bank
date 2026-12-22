import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_SE_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Application of Junction Diode as a Rectifier",
  title: "Rectifiers: How a Junction Diode Turns ac into dc",
  oneLineDefinition:
    "A rectifier converts ac into one-way (pulsating dc) voltage because a p-n junction diode conducts only when forward biased: one diode passes alternate half cycles (half-wave), and two diodes on a centre-tap transformer pass both halves through the load in the same direction (full-wave).",
  whyItMatters:
    "4 questions, a 5-mark long answer in every paper in the bank. The full-wave rectifier with its circuit and waveforms was asked in 2024 and 2025, each time with \"what is a rectifier\". Both 2026 exams asked the half-wave rectifier: its definition, circuit diagram, working and input and output waveforms.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapse-half",
      name: "Half-wave rectifier",
      intuition:
        "A diode behaves like a turnstile that turns one way only. Ac pushes forward for half a cycle and backward for the next half. The turnstile lets the forward push through and blocks the backward one, so the load gets a pulse, then nothing, then a pulse again, but every pulse in the same direction.",
      definition:
        "- **Rectifier:** a circuit that converts alternating voltage (ac) into direct, one-way voltage (dc), using p-n junction diodes.\n" +
        "- **Principle:** a junction diode lets current pass only when it is forward biased. In reverse bias the current is negligible.\n" +
        "- **Circuit:** the ac supply is joined to the primary of a transformer. The secondary gives the ac voltage across its ends A and B. A diode and the load resistance \\(R_L\\) are joined in series across A and B, with the p-side of the diode at A. The output is taken across \\(R_L\\).\n" +
        "- **Positive half cycle:** A is positive, the diode is forward biased and conducts. Current flows through \\(R_L\\) and an output voltage appears.\n" +
        "- **Negative half cycle:** A is negative, the diode is reverse biased and does not conduct. The output is zero.\n" +
        "- **Waveforms:** the input is a full sine wave; the output has only the positive half cycles, with a gap of zero output in place of each negative half. The output is in one direction but not steady: it is pulsating dc.\n" +
        "- The reverse breakdown voltage of the diode must be well above the peak ac voltage of the secondary, or the diode breaks down in the negative half cycle.",
      authoredExample: {
        prompt: "The secondary of a transformer gives an ac voltage of peak 24 V to a half-wave rectifier. Diodes with reverse breakdown voltages of 18 V and 36 V are available. Choose the diode, and find the peak output voltage if the diode is ideal and if it is a silicon diode that needs about 0.7 V to conduct.",
        steps: [
          "Given: peak secondary voltage 24 V; breakdown voltages 18 V and 36 V.",
          "In the negative half cycle the diode is reverse biased and the whole 24 V peak falls across it. The 18 V diode would break down, so use the 36 V diode.",
          "Ideal diode: no voltage is lost in it, so the peak across \\(R_L\\) is 24 V.",
          "Silicon diode: \\(24 - 0.7 = 23.3\\) V at the peak.",
          "In the negative half cycle the output is zero in both cases.",
        ],
        answer: "The 36 V diode; peak output 24 V (ideal) or about 23.3 V (silicon)",
      },
      selfCheckExample: {
        prompt: "An ideal half-wave rectifier is fed an ac voltage that swings between \\(+9\\) V and \\(-9\\) V. State the output voltage at the positive peak and at the negative peak of the input.",
        steps: [
          "At the positive peak the diode conducts and the full 9 V appears across the load.",
          "At the negative peak the diode is reverse biased, so no current flows and the output is 0 V.",
        ],
        answer: "+9 V at the positive peak; 0 V at the negative peak",
      },
      practiceSet: [
        { prompt: "How many diodes does a half-wave rectifier use?", answer: "One" },
        { prompt: "In a half-wave rectifier, what is the output during the half cycle in which the diode is reverse biased?", answer: "Zero (no current through the load)" },
        { prompt: "A half-wave rectifier is fed from a 400 Hz ac source. How many output pulses reach the load each second?", answer: "400, one for each input cycle" },
      ],
      pyqExampleId: "87f0898d-0307-4d00-bc11-6e98461f7623",
      traps: [
        {
          title: "Calling the output steady dc",
          body: "The rectified output flows one way but rises and falls: it is pulsating dc. To make it nearly steady a filter (a capacitor across the load) is needed. Say \"pulsating dc\" in the answer.",
        },
        {
          title: "Leaving out the waveforms",
          body: "Every Karnataka rectifier question asks for the input and output waveforms, and they carry marks of their own. Draw the input sine wave and, below it on the same time axis, the output with only the positive halves and flat zero gaps between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapse-full",
      name: "Full-wave rectifier with a centre-tap transformer",
      intuition:
        "Give the load two turnstiles, one for each half of the cycle, and wire them so that both send people into the load through the same door. While one turnstile is open the other is shut, then they swap. The load never sits idle for a whole half cycle.",
      definition:
        "- **Circuit:** the secondary of the transformer has a **centre tap** C. Its ends A and B are joined to the p-sides of diodes \\(D_1\\) and \\(D_2\\). The n-sides of the two diodes are joined together, and the load \\(R_L\\) is connected between this common point and C.\n" +
        "- **First half cycle:** A is positive and B negative with respect to C. \\(D_1\\) is forward biased and conducts; \\(D_2\\) is reverse biased and does not. Current flows through \\(R_L\\).\n" +
        "- **Second half cycle:** A is negative and B positive. \\(D_2\\) conducts and \\(D_1\\) does not. Current flows through \\(R_L\\) in the **same direction** as before.\n" +
        "- **Waveforms:** the input is a sine wave; the output is a train of half-sine pulses, all on one side of the axis, one in every half cycle, with no gaps.\n" +
        "- Each diode rectifies only half the total secondary voltage, and the two do so in alternate half cycles.\n" +
        "- Because both halves of the cycle are used, it is a more efficient circuit than the half-wave rectifier. A second full-wave circuit uses four diodes and needs no centre tap.\n" +
        "- **Filter:** a capacitor across \\(R_L\\) charges to the peak and discharges slowly through \\(R_L\\) between pulses, so the output becomes nearly steady dc. A larger capacitor gives a steadier output.",
      authoredExample: {
        prompt: "A centre-tap transformer gives a peak voltage of 36 V between the two ends of its secondary. It feeds a full-wave rectifier run from a 400 Hz ac source. Find the peak voltage across the load for ideal diodes and for silicon diodes needing about 0.7 V, and the number of output pulses each second.",
        steps: [
          "Given: peak voltage across the whole secondary 36 V; input frequency 400 Hz.",
          "Each diode works on half the secondary, between one end and the centre tap: \\(\\dfrac{36}{2} = 18\\) V.",
          "Ideal diodes: peak across \\(R_L\\) is 18 V. Silicon diodes: only one diode conducts at a time, so \\(18 - 0.7 = 17.3\\) V.",
          "Each input cycle gives two pulses: \\(2 \\times 400 = 800\\) pulses each second.",
        ],
        answer: "18 V (ideal) or about 17.3 V (silicon); 800 pulses each second",
      },
      selfCheckExample: {
        prompt: "In a centre-tap full-wave rectifier, end A of the secondary is negative with respect to the centre tap. State the bias of the diode joined to A and of the diode joined to B.",
        steps: [
          "The p-side of the diode at A is negative, so that diode is reverse biased.",
          "End B is then positive, so the diode at B is forward biased and carries the current.",
        ],
        answer: "Diode at A reverse biased; diode at B forward biased",
      },
      practiceSet: [
        { prompt: "What kind of transformer does a two-diode full-wave rectifier need?", answer: "A centre-tap transformer" },
        { prompt: "How many diodes does a full-wave rectifier without a centre tap need?", answer: "Four" },
        { prompt: "What is connected across the load to make a rectifier's output nearly steady?", answer: "A capacitor (a capacitor filter)" },
      ],
      pyqExampleId: "379f54e7-7f7d-43a7-a0ce-320177240512",
      traps: [
        {
          title: "Drawing negative halves in the output",
          body: "The diodes take turns, but the current through \\(R_L\\) flows the SAME way in both halves. An output waveform with pulses below the axis shows ac, not a rectified output, and loses the waveform marks.",
        },
        {
          title: "Joining the load across the two ends of the secondary",
          body: "\\(R_L\\) goes between the joined n-sides of the diodes and the CENTRE TAP. Label A, B, C, \\(D_1\\), \\(D_2\\) and \\(R_L\\) on the circuit; an unlabelled circuit cannot be explained in the working.",
        },
        {
          title: "Skipping the first part of the question",
          body: "Karnataka's rectifier question opens with a definition, \"What is a rectifier?\" or \"What is half wave rectifier?\", worth about one mark. Write the one-line definition first, then the circuit, the working of each half cycle and the waveforms, in that order.",
        },
      ],
    },
  ],
};
