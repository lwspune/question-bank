import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_STORED_NOTE: SubtopicNote = {
  subtopicName: "Energy Stored in a Capacitor",
  title: "Energy Stored in a Capacitor",
  oneLineDefinition:
    "A charged capacitor stores energy ½CV² in the field between its plates, ½ε₀E² per unit volume, and some energy is always lost when two charged conductors share charge.",
  whyItMatters:
    "7 questions, from every paper from 2023 to 2026. The energy density ½ε₀E² was asked to be proved three times (2025, and twice in 2026). The rest are the energy itself: the charge from C and U (2023), the energy of 10 μF at 2 V (2023, and again in 2024 with the energy drawn from the source), and in 2026 the loss of energy when two charged conductors are joined by a wire.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppep-stored-energy",
      name: "Energy stored and energy density",
      intuition:
        "Charging a capacitor means carrying charge from one plate to the other against a voltage that keeps growing. The first bit costs nothing, the last bit costs the full V, so on average each coulomb costs V/2. That work is stored in the field between the plates.",
      definition:
        "- **Derivation:** at charge q′ the voltage is q′/C; carrying dq′ more costs \\(dW = \\dfrac{q'}{C}dq'\\). From 0 to Q: \\(W = \\dfrac{Q^2}{2C}\\).\n" +
        "- **Energy:** \\(U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV\\).\n" +
        "- **Energy density:** for a parallel plate capacitor, \\(U = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}\\dfrac{\\varepsilon_0 A}{d}(Ed)^2 = \\dfrac{1}{2}\\varepsilon_0E^2 \\times (Ad)\\). Dividing by the volume Ad gives \\(u = \\dfrac{1}{2}\\varepsilon_0E^2\\) (with a dielectric, \\(\\dfrac{1}{2}K\\varepsilon_0E^2\\)).\n" +
        "- **Energy from the battery:** the battery supplies QV, but the capacitor stores only ½QV; the other half is lost as heat in the connecting wires.",
      formula: {
        label: "Energy stored and energy density",
        latex: "U = \\frac{Q^{2}}{2C} = \\frac{1}{2}CV^{2} = \\frac{1}{2}QV, \\qquad u = \\frac{1}{2}\\varepsilon_0 E^{2}",
      },
      authoredExample: {
        prompt: "A 25 μF capacitor is charged by a 40 V battery. Find the energy drawn from the battery and the energy stored in the capacitor.",
        steps: [
          "\\(Q = CV = 25 \\times 10^{-6} \\times 40 = 10^{-3}\\) C.",
          "From the battery: \\(QV = 10^{-3} \\times 40 = 0.04\\) J.",
          "Stored: \\(\\dfrac{1}{2}CV^2 = \\dfrac{1}{2} \\times 25 \\times 10^{-6} \\times 1600 = 0.02\\) J. The other 0.02 J is lost as heat.",
        ],
        answer: "0.04 J from the battery; 0.02 J stored",
      },
      selfCheckExample: {
        prompt: "The field between the plates of a capacitor is \\(10^5\\) N/C. Find the energy density there.",
        steps: ["\\(u = \\dfrac{1}{2} \\times 8.85 \\times 10^{-12} \\times (10^5)^2 = 4.4 \\times 10^{-2}\\) J/m³."],
        answer: "4.4 × 10⁻² J/m³",
      },
      practiceSet: [
        { prompt: "Write the charge on a capacitor of capacitance C storing energy U.", answer: "Q = √(2CU)" },
        { prompt: "What fraction of the energy drawn from a battery is stored in the capacitor?", answer: "Half" },
        { prompt: "What is the unit of energy density?", answer: "J/m³" },
      ],
      pyqExampleId: "92c8a279-d02c-4937-8d04-42b205e414b2",
      traps: [
        {
          title: "Energy CV²",
          body: "The stored energy is ½CV², not CV². QV is what the BATTERY supplies, twice the stored energy.",
        },
        {
          title: "Energy density without the ½",
          body: "u = ½ε₀E². The derivation divides ½CV² by the volume Ad; the ½ carries through.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-sharing",
      name: "Sharing charge between capacitors",
      intuition:
        "Join two charged conductors by a wire and charge flows from the higher potential to the lower until both stand at one potential. The total charge does not change, but the total energy falls: the current heats the wire and sends out a little radiation.",
      definition:
        "- **Common potential:** charge is conserved, \\(C_1V + C_2V = C_1V_1 + C_2V_2\\), so \\(V = \\dfrac{C_1V_1 + C_2V_2}{C_1 + C_2}\\).\n" +
        "- **Energy before:** \\(\\dfrac{1}{2}C_1V_1^2 + \\dfrac{1}{2}C_2V_2^2\\). **After:** \\(\\dfrac{1}{2}(C_1 + C_2)V^2\\).\n" +
        "- **Loss of energy:** \\(\\Delta U = \\dfrac{C_1C_2}{2(C_1 + C_2)}(V_1 - V_2)^2\\). It is never negative, so energy is always lost unless \\(V_1 = V_2\\).",
      formula: {
        label: "Common potential and loss of energy",
        latex: "V = \\frac{C_1V_1 + C_2V_2}{C_1 + C_2}, \\qquad \\Delta U = \\frac{C_1C_2}{2(C_1 + C_2)}\\,(V_1 - V_2)^{2}",
      },
      authoredExample: {
        prompt: "A 3 μF capacitor at 100 V is joined to an uncharged 1 μF capacitor. Find the common potential and the energy lost.",
        steps: [
          "\\(V = \\dfrac{3 \\times 100 + 1 \\times 0}{3 + 1} = 75\\) V.",
          "\\(\\Delta U = \\dfrac{3 \\times 1}{2 \\times 4} \\times 10^{-6} \\times (100 - 0)^2 = 3.75 \\times 10^{-3}\\) J.",
          "Check: before \\(\\dfrac{1}{2} \\times 3 \\times 10^{-6} \\times 100^2 = 0.015\\) J; after \\(\\dfrac{1}{2} \\times 4 \\times 10^{-6} \\times 75^2 = 0.01125\\) J; difference 0.00375 J.",
        ],
        answer: "75 V; 3.75 × 10⁻³ J lost",
      },
      selfCheckExample: {
        prompt: "Two identical capacitors are both at 50 V and are joined. How much energy is lost?",
        steps: ["\\(V_1 = V_2\\), so \\((V_1 - V_2)^2 = 0\\)."],
        answer: "None",
      },
      practiceSet: [
        { prompt: "Is charge conserved when two capacitors share charge?", answer: "Yes" },
        { prompt: "Where does the lost energy go?", answer: "Into heat in the connecting wire (and a little radiation)" },
      ],
      pyqExampleId: "9203c9cb-824f-4e17-ad90-c11ece2aacbb",
      traps: [
        {
          title: "Conserving energy instead of charge",
          body: "Find the common potential from CHARGE conservation. Energy is not conserved in sharing; that is the whole point of the loss formula.",
        },
        {
          title: "Averaging the two potentials",
          body: "The common potential is a weighted average, (C₁V₁ + C₂V₂)/(C₁ + C₂). A plain average is right only for equal capacitors.",
        },
      ],
    },
  ],
};
