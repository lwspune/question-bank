import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EW_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current",
  title: "Displacement Current",
  oneLineDefinition:
    "Displacement current is the current Maxwell added to Ampere's circuital law for a time-varying electric field, i_d = ε₀ dφ_E/dt; like any current it sets up a magnetic field.",
  whyItMatters:
    "1 question, a 2026 fill in the blank in Section A: the scientist who gave the idea of displacement current. The answer is Maxwell. Learn the idea behind the name too, because a changing electric field making a magnetic field is the reason an electromagnetic wave can cross empty space.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpew-maxwell-correction",
      name: "Maxwell's correction to Ampere's law",
      intuition:
        "Apply Ampere's law to a capacitor that is charging. Take a flat surface that the wire pierces and you count a current. Take a pot-shaped surface that passes through the gap between the plates and you count none, though its rim is the same loop. One law cannot give two answers, so Maxwell said the growing electric field in the gap must count as a current too.",
      definition:
        "- **The problem:** for a charging capacitor, Ampere's law \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i\\) gives \\(\\mu_0 i\\) for one surface and zero for another surface on the same loop. Maxwell saw this inconsistency.\n" +
        "- **His fix:** a changing electric flux \\(\\phi_E\\) acts as an extra current, the **displacement current** \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).\n" +
        "- **Ampere-Maxwell law:** \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\), where \\(i_c\\) is the conduction current.\n" +
        "- **Where each current flows:** in the leads only conduction current; in the gap only displacement current. The two are equal, so the total current is continuous round the circuit.\n" +
        "- **Unit:** ampere. It needs a **changing** field: a steady electric field gives no displacement current.\n" +
        "- **Its effect:** it produces a magnetic field exactly as a conduction current does. With Faraday's law (a changing magnetic field gives an electric field), this is what lets the two fields keep each other going in a wave.",
      formula: {
        label: "Displacement current",
        latex: "i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt}",
        symbols: [
          { symbol: "\\(i_d\\)", meaning: "displacement current, in ampere" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "\\(\\dfrac{d\\phi_E}{dt}\\)", meaning: "rate of change of electric flux, in V m per second" },
        ],
      },
      authoredExample: {
        prompt:
          "A parallel plate capacitor of capacitance 5 μF is being charged so that the potential difference across it rises at 2000 V per second. Find the displacement current between its plates.",
        steps: [
          "Given: \\(C = 5\\ \\mu\\text{F} = 5 \\times 10^{-6}\\) F, \\(\\dfrac{dV}{dt} = 2000\\) V s⁻¹.",
          "Formula: the flux between the plates is \\(\\phi_E = EA = \\dfrac{V}{d}A\\), so \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt} = \\dfrac{\\varepsilon_0 A}{d}\\dfrac{dV}{dt} = C\\dfrac{dV}{dt}\\).",
          "Substitution: \\(i_d = 5 \\times 10^{-6} \\times 2000\\).",
          "Answer: \\(i_d = 1 \\times 10^{-2}\\) A \\(= 10\\) mA.",
        ],
        answer: "10 mA",
      },
      selfCheckExample: {
        prompt:
          "The electric field between two plates of area 0.02 m² grows at the rate of \\(5 \\times 10^{12}\\) V m⁻¹ s⁻¹. Find the displacement current through the gap. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "\\(\\phi_E = EA\\), so \\(i_d = \\varepsilon_0 A\\dfrac{dE}{dt}\\).",
          "\\(i_d = 8.85 \\times 10^{-12} \\times 0.02 \\times 5 \\times 10^{12} = 0.885\\) A.",
        ],
        answer: "0.885 A",
      },
      practiceSet: [
        {
          prompt: "What is the SI unit of displacement current?",
          answer: "The ampere, the same as for conduction current.",
        },
        {
          prompt: "A capacitor on a dc battery has finished charging. How much displacement current flows between its plates now?",
          answer: "None. The field between the plates no longer changes, so \\(i_d = 0\\).",
        },
        {
          prompt: "Write the Ampere-Maxwell law.",
          answer: "\\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\)",
        },
      ],
      pyqExampleId: "ddb7e25d-df19-4622-bc73-9c13aee04894",
      traps: [
        {
          title: "Faraday or Ampere in the blank",
          body: "Faraday gave the law that a changing magnetic field makes an electric field, and Ampere's law had no displacement term. The scientist who added displacement current is Maxwell.",
        },
        {
          title: "Thinking charge flows across the gap",
          body: "Not a single charge crosses the gap between the plates. What counts as current there is the growing electric flux, nothing else.",
        },
        {
          title: "Leaving out the word changing",
          body: "A definition that says \"current due to an electric field\" loses the mark. Displacement current is due to a time-varying electric field; a steady field gives none.",
        },
      ],
    },
  ],
};
