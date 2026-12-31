import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_AC_AC_NOTE: SubtopicNote = {
  subtopicName: "RMS Values, Impedance, Resonance and Transformers",
  title: "RMS Values, Impedance, Resonance and Transformers",
  oneLineDefinition:
    "Reading alternating quantities and solving series circuits.",
  whyItMatters:
    "7 questions, 4 of them EASY. Decide first whether a value is peak, rms or average.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpac-rms",
      name: "Average and rms values",
      intuition:
        "The average is area under the current graph divided by time. The rms value is the steady current that heats a resistor just as much: square, average, then root.",
      definition:
        "- Average: \\(\\displaystyle I_{av}=\\dfrac{1}{T}\\int_0^T i\\,dt\\), which is area divided by time.\n" +
        "- RMS: \\(I_{rms}=\\sqrt{\\text{mean of }i^2}\\).\n" +
        "- Pure sine: \\(I_{rms}=\\dfrac{I_0}{\\sqrt2}\\).\n" +
        "- \\(\\sin^2\\) and \\(\\cos^2\\) average to \\(\\dfrac12\\). A lone sine or cosine averages to zero.\n" +
        "- DC plus sine: the cross term averages out, so squares add.",
      formula: {
        label: "Steady current plus a sine",
        latex: "I_{rms}=\\sqrt{I_{dc}^2+\\dfrac{I_0^2}{2}}",
      },
      authoredExample: {
        prompt: "A current is \\(i=3+4\\sqrt2\\,\\sin\\omega t\\) ampere. Find its rms value.",
        steps: [
          "Mean square \\(=9+\\dfrac{32}{2}=25\\).",
        ],
        answer: "\\(5\\) A",
      },
      selfCheckExample: {
        prompt: "A current is \\(4\\) A for the first second and \\(2\\) A for the next second, and it repeats. Find its average and rms values.",
        steps: [
          "Average \\(=\\dfrac{4+2}{2}=3\\) A.",
          "Mean square \\(=\\dfrac{16+4}{2}=10\\).",
        ],
        answer: "\\(3\\) A and \\(\\sqrt{10}\\) A",
      },
      practiceSet: [
        { prompt: "RMS of \\(i=8\\sin\\omega t\\)?", answer: "\\(4\\sqrt2\\) A" },
        { prompt: "Average of a sine over a full cycle?", answer: "Zero" },
        { prompt: "Peak of \\(230\\) V mains?", answer: "about \\(325\\) V" },
        { prompt: "Area under an \\(i\\) against \\(t\\) graph gives?", answer: "Charge" },
      ],
      pyqExampleId: "5951fcf6-907a-455e-ba43-9723cd537e9a",
      traps: [
        {
          title: "Never add rms values straight",
          body: "A steady current and an alternating current do not add as \\(I_{dc}+I_{rms}\\). Add their mean squares.",
        },
        {
          title: "Half the peak square",
          body: "The sine part contributes \\(I_0^2/2\\). Using \\(I_0^2\\) overstates the answer.",
        },
        {
          title: "Average is area",
          body: "For a graph, find the area and divide by the whole time shown. The peak or half of the peak times time is not the average.",
        },
        {
          title: "Triangle area",
          body: "A triangle has half of base times height. Forgetting the half doubles the average.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpac-series",
      name: "Voltages in a series circuit",
      intuition:
        "The same current flows through every part, but the voltages do not rise together. The coil leads the current and the capacitor lags, so their voltages oppose.",
      definition:
        "- Each part: \\(V_R=IR\\), \\(V_L=IX_L\\), \\(V_C=IX_C\\).\n" +
        "- \\(V_R\\) is in phase with the current.\n" +
        "- \\(V_L\\) and \\(V_C\\) are opposite in phase.\n" +
        "- Source: \\(V=\\sqrt{V_R^2+(V_L-V_C)^2}\\).\n" +
        "- The meter readings across parts can add to more than the source voltage.",
      visualizationSlug: "cet-lcr-phasors",
      formula: {
        label: "Source voltage",
        latex: "V=\\sqrt{V_R^2+(V_L-V_C)^2}",
      },
      authoredExample: {
        prompt: "In a series LCR circuit \\(V_R=60\\) V, \\(V_L=100\\) V and \\(V_C=20\\) V. Find the source voltage.",
        steps: [
          "\\(V_L-V_C=80\\).",
          "\\(V=\\sqrt{60^2+80^2}\\).",
        ],
        answer: "\\(100\\) V",
      },
      selfCheckExample: {
        prompt: "\\(R=30\\,\\Omega\\), \\(X_L=60\\,\\Omega\\), \\(X_C=20\\,\\Omega\\) are in series on \\(100\\) V rms. Find the voltages across \\(R\\), \\(L\\) and \\(C\\).",
        steps: [
          "\\(Z=\\sqrt{30^2+40^2}=50\\,\\Omega\\), so \\(I=2\\) A.",
          "Multiply by each.",
        ],
        answer: "\\(60\\) V, \\(120\\) V, \\(40\\) V",
      },
      practiceSet: [
        { prompt: "\\(I=2\\) A, \\(X_L=15\\,\\Omega\\). \\(V_L\\)?", answer: "\\(30\\) V" },
        { prompt: "\\(V_R=30\\), \\(V_L=40\\), \\(V_C=0\\). Source?", answer: "\\(50\\) V" },
        { prompt: "Phase between \\(V_L\\) and \\(V_C\\)?", answer: "\\(180^\\circ\\)" },
        { prompt: "Which voltage is in phase with current?", answer: "\\(V_R\\)" },
      ],
      pyqExampleId: "40209876-77af-4478-8397-4a2fa3a32185",
      traps: [
        {
          title: "Adding like numbers",
          body: "\\(V_R+V_L+V_C\\) is not the source voltage. The three are phasors.",
        },
        {
          title: "Signs of the reactances",
          body: "\\(V_L\\) and \\(V_C\\) subtract from each other. Adding them inside the square gives a wrong total.",
        },
        {
          title: "Same current in series",
          body: "Use one current for all parts. Do not give each part its own.",
        },
        {
          title: "Match the order",
          body: "When options list voltages across \\(R\\), \\(L\\) and \\(C\\), check each in that order. Two options may differ in only one entry.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpac-impedance",
      name: "Impedance, resonance and meter readings",
      intuition:
        "Find what each element is from how it behaves, then combine them as a right triangle. At resonance the two reactances cancel and only resistance is left.",
      definition:
        "- Current in phase with voltage: resistor. Current lags by \\(90^\\circ\\): inductor. Leads by \\(90^\\circ\\): capacitor.\n" +
        "- \\(X_L=\\omega L\\) and \\(X_C=\\dfrac{1}{\\omega C}\\).\n" +
        "- \\(Z=\\sqrt{R^2+(X_L-X_C)^2}\\).\n" +
        "- Resonance: \\(X_L=X_C\\), so \\(Z=R\\).\n" +
        "- Ammeters and voltmeters read rms values.",
      visualizationSlug: "cet-resonance-curve",
      formula: {
        label: "RMS current",
        latex: "I_{rms}=\\dfrac{V_0}{\\sqrt2\\,Z}",
      },
      authoredExample: {
        prompt: "A \\(30\\,\\Omega\\) resistor and a \\(40\\,\\Omega\\) reactance coil are in series on a source of peak voltage \\(100\\) V. Find the rms current.",
        steps: [
          "\\(Z=50\\,\\Omega\\).",
          "\\(I_0=2\\) A.",
        ],
        answer: "\\(\\sqrt2\\) A",
      },
      selfCheckExample: {
        prompt: "\\(L=2\\) mH, \\(C=500\\,\\mu\\)F and total resistance \\(5\\,\\Omega\\) are in series. \\(V=10\\sin 1000t\\). Find the rms current.",
        steps: [
          "\\(X_L=2\\,\\Omega\\) and \\(X_C=2\\,\\Omega\\), so resonance.",
          "\\(I_0=\\dfrac{10}{5}=2\\) A.",
        ],
        answer: "\\(1.41\\) A",
      },
      practiceSet: [
        { prompt: "\\(L=10\\) mH, \\(C=100\\,\\mu\\)F. Resonant \\(\\omega\\)?", answer: "\\(1000\\) rad/s" },
        { prompt: "\\(R=X_L\\). Phase angle?", answer: "\\(45^\\circ\\)" },
        { prompt: "Voltage across an ideal L and C pair at resonance?", answer: "Zero" },
        { prompt: "\\(\\omega=500\\), \\(C=20\\,\\mu\\)F. \\(X_C\\)?", answer: "\\(100\\,\\Omega\\)" },
      ],
      pyqExampleId: "c33cfe1c-d081-4f9a-8789-414b2ef300ab",
      traps: [
        {
          title: "Stopping at peak",
          body: "\\(V_0/Z\\) is the peak current. Divide by \\(\\sqrt2\\) for rms.",
        },
        {
          title: "Arithmetic impedance",
          body: "Resistance and reactance add as \\(\\sqrt{R^2+X^2}\\), not \\(R+X\\).",
        },
        {
          title: "Units of L and C",
          body: "mH is \\(10^{-3}\\) H and \\(\\mu\\)F is \\(10^{-6}\\) F. A wrong power of ten hides resonance.",
        },
        {
          title: "Meter across a group",
          body: "A voltmeter across a coil, resistor and capacitor together reads their phasor sum, not the sum of three readings.",
        },
      ],
    },
  ],
};
