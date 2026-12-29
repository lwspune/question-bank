import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_ES_CAPACITOR_NOTE: SubtopicNote = {
  subtopicName: "Capacitors",
  title: "Capacitors",
  oneLineDefinition:
    "Capacitors joined in series and parallel, dielectrics, and stored energy.",
  whyItMatters:
    "21 questions: 8 from KEAM Pharmacy and 13 from KEAM Engineering (all EASY). Parallel adds, series makes it smaller.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepes-combine",
      name: "Combinations and dielectrics",
      intuition:
        "In parallel the plates act as one larger plate. In series the gaps act as one longer gap, so the capacitance falls.",
      definition:
        "- \\(Q=CV\\) and \\(C=\\dfrac{\\varepsilon_0A}{d}\\).\n" +
        "- Parallel: \\(C=C_1+C_2+\\dots\\) Series: \\(\\dfrac1C=\\dfrac{1}{C_1}+\\dfrac{1}{C_2}+\\dots\\)\n" +
        "- \\(n\\) equal capacitors: \\(nC\\) in parallel, \\(\\dfrac Cn\\) in series.\n" +
        "- Filled with a dielectric: \\(kC\\). A metal plate in the gap also raises \\(C\\).\n" +
        "- Polar molecule: the centres of positive and negative charge are apart, as in water. Non-polar: they coincide.\n" +
        "- Polarisation is the dipole moment per unit volume. \\(\\mathrm{CO_2}\\) is non-polar.\n" +
        "- C depends on the size, the gap and the medium. It does not change when the charge changes.",
      formula: {
        label: "Two in series",
        latex: "C=\\dfrac{C_1C_2}{C_1+C_2}",
      },
      authoredExample: {
        prompt: "Two capacitors of \\(C\\) are in series. Both are filled with a dielectric of constant 4. Find the new capacitance.",
        steps: [
          "Each becomes \\(4C\\).",
          "\\(\\dfrac{4C}{2}\\).",
        ],
        answer: "\\(2C\\)",
      },
      selfCheckExample: {
        prompt: "\\(n\\) equal capacitors give \\(1\\ \\mu F\\) in series and \\(9\\ \\mu F\\) in parallel. Find \\(C\\) and \\(n\\).",
        steps: [
          "\\(C^2=1\\times9\\) and \\(n=\\dfrac{9}{C}\\).",
        ],
        answer: "\\(3\\ \\mu F\\) and 3",
      },
      practiceSet: [
        { prompt: "\\(3\\ \\mu F\\) and \\(6\\ \\mu F\\) in series?", answer: "\\(2\\ \\mu F\\)" },
        { prompt: "\\(3\\ \\mu F\\) and \\(6\\ \\mu F\\) in parallel?", answer: "\\(9\\ \\mu F\\)" },
        { prompt: "\\(4\\ \\mu F\\) at 10 V: charge?", answer: "\\(40\\ \\mu C\\)" },
        { prompt: "Is water a polar molecule?", answer: "yes" },
      ],
      pyqExampleId: "5ed0cd83-e784-4f52-b26d-7e5bf7f1b66d",
      traps: [
        {
          title: "Opposite of resistors",
          body: "Capacitors in parallel add. For resistors it is the series that adds.",
        },
        {
          title: "Changing the voltage",
          body: "A smaller potential difference reduces the charge, not the capacitance.",
        },
        {
          title: "Which has the largest energy",
          body: "At a fixed voltage the largest capacitance stores the most, so all in parallel. At a fixed charge it would be the reverse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-energy",
      name: "Energy stored in a capacitor",
      intuition:
        "Charging starts at zero voltage and ends at \\(V\\), so the average voltage is half. This is where the factor one half comes from.",
      definition:
        "- \\(U=\\dfrac12CV^2=\\dfrac12QV=\\dfrac{Q^2}{2C}\\).\n" +
        "- Energy per unit volume \\(=\\dfrac12\\varepsilon_0E^2\\), so \\(u\\propto E^2\\).\n" +
        "- Total: \\(U=\\dfrac12\\varepsilon_0E^2Ad\\).\n" +
        "- The battery gives \\(QV\\). Half is stored and half becomes heat.",
      formula: {
        label: "Energy",
        latex: "U=\\dfrac12CV^2=\\dfrac{Q^2}{2C}",
      },
      authoredExample: {
        prompt: "A \\(2\\ \\mu F\\) capacitor stores \\(4\\times10^{-4}\\) J. Find its charge and voltage.",
        steps: [
          "\\(Q=\\sqrt{2CU}=\\sqrt{16\\times10^{-10}}\\).",
          "\\(V=\\dfrac QC\\).",
        ],
        answer: "\\(4\\times10^{-5}\\) C and 20 V",
      },
      selfCheckExample: {
        prompt: "The voltage of a capacitor is tripled. How does the energy change?",
        steps: [
          "\\(U\\propto V^2\\).",
        ],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "\\(1\\ \\mu F\\) at 100 V: energy?", answer: "\\(5\\times10^{-3}\\) J" },
        { prompt: "Field doubled: energy density?", answer: "4 times" },
        { prompt: "Unit of energy density?", answer: "\\(J\\,m^{-3}\\)" },
        { prompt: "Charge doubled on the same capacitor: energy?", answer: "4 times" },
      ],
      pyqExampleId: "44f45579-34c3-48cd-a17f-a20b9efbde64",
      traps: [
        {
          title: "Square on V, not on C",
          body: "\\(\\dfrac12C^2V\\) does not have the unit of energy. The square belongs to \\(V\\), \\(Q\\) or \\(E\\).",
        },
        {
          title: "Battery and capacitor",
          body: "\\(CV^2\\) is the work done by the battery. Only half of it is stored.",
        },
        {
          title: "Root of the powers",
          body: "Write the power of ten as an even number before taking the root, for example \\(324\\times10^{-20}\\).",
        },
      ],
    },
  ],
};
