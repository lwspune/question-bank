import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_AC_LCR_NOTE: SubtopicNote = {
  subtopicName: "LCR Circuit and Transformer",
  title: "LCR Circuit and Transformer",
  oneLineDefinition:
    "Resonance, power factor and quality factor, and voltage change in a transformer.",
  whyItMatters:
    "10 questions: 4 from KEAM Pharmacy and 6 from KEAM Engineering (5 of them EASY). At resonance only the resistance is left.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepac-resonance",
      name: "Series LCR resonance",
      intuition:
        "The voltages of the coil and the capacitor are opposite. At one frequency they cancel, and the current is greatest.",
      definition:
        "- \\(Z=\\sqrt{R^2+(X_L-X_C)^2}\\).\n" +
        "- Resonance: \\(X_L=X_C\\), \\(\\omega_0=\\dfrac{1}{\\sqrt{LC}}\\), \\(Z=R\\).\n" +
        "- Power factor \\(\\cos\\phi=\\dfrac RZ\\), equal to 1 at resonance.\n" +
        "- Average power \\(P=V_{rms}I_{rms}\\cos\\phi\\).\n" +
        "- Quality factor \\(Q=\\dfrac{\\omega_0L}{R}=\\dfrac{1}{\\omega_0CR}\\). A large \\(Q\\) means a sharp resonance.\n" +
        "- Resistor and coil only: \\(Z=\\sqrt{R^2+X_L^2}\\).\n" +
        "- Resonance needs both an inductor and a capacitor.",
      visualizationSlug: "cet-resonance-curve",
      formula: {
        label: "Resonant angular frequency",
        latex: "\\omega_0=\\dfrac{1}{\\sqrt{LC}}",
      },
      authoredExample: {
        prompt: "Find \\(\\omega_0\\) and \\(Q\\) for \\(L=0.1\\) H, \\(C=10\\ \\mu F\\) and \\(R=20\\ \\Omega\\).",
        steps: [
          "\\(LC=10^{-6}\\), so \\(\\omega_0=1000\\).",
          "\\(Q=\\dfrac{1000\\times0.1}{20}\\).",
        ],
        answer: "1000 rad/s and 5",
      },
      selfCheckExample: {
        prompt: "\\(R=30\\ \\Omega\\), \\(X_L=80\\ \\Omega\\), \\(X_C=40\\ \\Omega\\). Find \\(Z\\) and the power factor.",
        steps: [
          "\\(\\sqrt{900+1600}=50\\).",
        ],
        answer: "\\(50\\ \\Omega\\) and 0.6",
      },
      practiceSet: [
        { prompt: "Impedance at resonance?", answer: "R" },
        { prompt: "Phase difference at resonance?", answer: "zero" },
        { prompt: "C made 4 times: resonant frequency?", answer: "halved" },
        { prompt: "R doubled: quality factor?", answer: "halved" },
      ],
      pyqExampleId: "34c1e33f-6630-4341-ae73-8a9f4db95fd9",
      traps: [
        {
          title: "Extra resistance",
          body: "\\(R\\) does not change \\(\\omega_0\\). It only makes the peak lower and wider.",
        },
        {
          title: "Root of a small number",
          body: "\\(\\sqrt{10^{-12}}=10^{-6}\\), and it stands below, so the answer is large. All powers are offered.",
        },
        {
          title: "Q is a pure number",
          body: "\\(\\dfrac{\\omega_0L}{R}\\) has no unit. An expression that keeps a unit cannot be the quality factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepac-transformer",
      name: "Transformer",
      intuition:
        "Two coils share one changing flux, so each turn has the same emf. The voltages are then in the ratio of the turns.",
      definition:
        "- \\(\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}\\). For an ideal transformer \\(\\dfrac{I_s}{I_p}=\\dfrac{N_p}{N_s}\\).\n" +
        "- Step-down: \\(N_s<N_p\\). It works only on ac.\n" +
        "- Laminated core: less eddy current loss. Soft iron or silicon steel: less hysteresis loss. Thick wire: less copper loss.\n" +
        "- Efficiency \\(=\\dfrac{V_sI_s}{V_pI_p}\\).",
      formula: {
        label: "Voltage ratio",
        latex: "\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}",
      },
      authoredExample: {
        prompt: "Two transformers with \\(\\dfrac{N_p}{N_s}=3\\) and 5 are joined one after the other to 3000 V. Find the final voltage.",
        steps: [
          "\\(\\dfrac{3000}{3\\times5}\\).",
        ],
        answer: "200 V",
      },
      selfCheckExample: {
        prompt: "A step-up transformer has 100 and 2000 turns, and the primary carries 10 A. Find the ideal secondary current.",
        steps: [
          "\\(10\\times\\dfrac{100}{2000}\\).",
        ],
        answer: "0.5 A",
      },
      practiceSet: [
        { prompt: "Transformer on a battery: steady output?", answer: "zero" },
        { prompt: "Why is a core laminated?", answer: "to reduce eddy currents" },
        { prompt: "Step-up: current goes up or down?", answer: "down" },
        { prompt: "Input 1000 W, output 900 W: efficiency?", answer: "90 %" },
      ],
      pyqExampleId: "2ca5c684-cd74-4cd7-b2f5-68a3456c4e11",
      traps: [
        {
          title: "Two stages multiply",
          body: "For two transformers divide twice. The voltage after the first one is printed as an option.",
        },
        {
          title: "Which loss",
          body: "Each loss has its own remedy. Lamination is for eddy currents, not for hysteresis.",
        },
        {
          title: "Ratio upside down",
          body: "\\(\\dfrac{N_p}{N_s}=2\\) means that the output is half.",
        },
      ],
    },
  ],
};
