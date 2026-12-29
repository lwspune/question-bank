import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_AC_ELEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Inductor and Capacitor in AC",
  title: "Inductor and Capacitor in AC",
  oneLineDefinition:
    "Reactance, its change with frequency, and energy in one cycle.",
  whyItMatters:
    "4 questions, none from KEAM Pharmacy, 2 from 2024. Reactance of a coil rises with frequency, of a capacitor it falls.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepac-reactance",
      name: "Reactance and energy",
      intuition:
        "A coil opposes a change of current, so a fast change is harder. A capacitor passes current only while it charges, so a fast change is easier.",
      definition:
        "- \\(X_L=\\omega L=2\\pi fL\\), zero for direct current.\n" +
        "- \\(X_C=\\dfrac{1}{\\omega C}=\\dfrac{1}{2\\pi fC}\\), infinite for direct current.\n" +
        "- Coil: the current lags the voltage by \\(90^\\circ\\). Capacitor: it leads by \\(90^\\circ\\). Average power is zero in both.\n" +
        "- Magnetic energy \\(\\dfrac12LI^2\\) goes from greatest to zero in a quarter of the period.",
      formula: {
        label: "Reactances",
        latex: "X_L=2\\pi fL,\\qquad X_C=\\dfrac{1}{2\\pi fC}",
      },
      authoredExample: {
        prompt: "The energy in an inductor falls from its greatest value to zero in 2.5 ms. Find the frequency of the source.",
        steps: [
          "\\(\\dfrac T4=2.5\\) ms, so \\(T=10\\) ms.",
        ],
        answer: "100 Hz",
      },
      selfCheckExample: {
        prompt: "A coil of 0.7 H is joined to 220 V, 50 Hz. Find the rms current (\\(\\pi=\\dfrac{22}{7}\\)).",
        steps: [
          "\\(X_L=2\\times\\dfrac{22}{7}\\times50\\times0.7=220\\ \\Omega\\).",
        ],
        answer: "1 A",
      },
      practiceSet: [
        { prompt: "Frequency doubled: reactance of a capacitor?", answer: "halved" },
        { prompt: "Frequency doubled: reactance of a coil?", answer: "doubled" },
        { prompt: "Average power in a pure capacitor?", answer: "zero" },
        { prompt: "Steady dc through a capacitor after charging?", answer: "zero" },
      ],
      pyqExampleId: "a7742d4e-c6f0-4dc7-a97b-15d8fa2da313",
      traps: [
        {
          title: "Direct current",
          body: "For dc the frequency is zero. A coil then offers no reactance, and a capacitor blocks the current.",
        },
        {
          title: "Quarter, not half",
          body: "Current goes from its peak to zero in \\(\\dfrac T4\\). Using \\(\\dfrac T2\\) gives twice the right frequency.",
        },
        {
          title: "Peak or rms current",
          body: "The number before the sine gives the peak current. KEAM's key took the rms current when the stem did not say.",
        },
      ],
    },
  ],
};
