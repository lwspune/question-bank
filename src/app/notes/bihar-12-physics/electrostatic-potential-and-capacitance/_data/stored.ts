import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_STORED_NOTE: SubtopicNote = {
  subtopicName: "Energy Stored in a Capacitor",
  title: "Energy Stored in a Capacitor",
  oneLineDefinition:
    "Charging a capacitor takes work against the charge already on it, and that work is stored as energy U = ½CV² = ½QV = Q²/2C in the field between the plates.",
  whyItMatters:
    "3 questions, one each from 2022, 2024 and 2025. The 2022 MCQ asked the formula ½CV², the 2025 MCQ the energy in a 100 μF capacitor at 100 V, and the 2024 short answer the increase in energy of a 6 μF capacitor when the voltage rises from 10 V to 20 V.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-energy",
      name: "Energy stored in a charged capacitor",
      intuition:
        "The first bit of charge goes on easily. Each later bit has to be pushed against the charge already there, at a higher and higher voltage. On average the charge was moved through half the final voltage, which is where the ½ comes from.",
      definition:
        "- **Derivation in short:** at charge q the potential is q/C; moving dq more needs \\(dW = \\dfrac{q}{C}\\,dq\\). Adding from 0 to Q gives \\(W = \\dfrac{Q^2}{2C}\\).\n" +
        "- **Three forms:** \\(U = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV = \\dfrac{Q^2}{2C}\\). Use the one that matches the data.\n" +
        "- The energy lives in the **electric field** between the plates; energy per unit volume \\(u = \\dfrac{1}{2}\\varepsilon_0E^2\\).\n" +
        "- Since \\(U \\propto V^2\\), doubling the voltage makes the energy four times.\n" +
        "- For an **increase** in energy, work out U at each voltage and subtract; never use the change in V in ½CV².",
      formula: {
        label: "Energy stored",
        latex: "U = \\frac{1}{2}CV^2 = \\frac{1}{2}QV = \\frac{Q^2}{2C}",
      },
      authoredExample: {
        prompt: "A 20 μF capacitor is charged to 50 V. Find the energy stored. If the voltage is raised to 150 V, by how much does the energy increase?",
        steps: [
          "\\(U_1 = \\dfrac{1}{2} \\times 20 \\times 10^{-6} \\times 50^2 = 2.5 \\times 10^{-2}\\) J.",
          "\\(U_2 = \\dfrac{1}{2} \\times 20 \\times 10^{-6} \\times 150^2 = 0.225\\) J.",
          "Increase \\(= 0.225 - 0.025 = 0.2\\) J.",
        ],
        answer: "0.025 J; increase 0.2 J",
      },
      selfCheckExample: {
        prompt: "A capacitor carries \\(4 \\times 10^{-4}\\) C at 200 V. Find the energy stored.",
        steps: ["\\(U = \\dfrac{1}{2}QV = \\dfrac{1}{2} \\times 4 \\times 10^{-4} \\times 200 = 0.04\\) J."],
        answer: "0.04 J",
      },
      practiceSet: [
        { prompt: "The voltage across a capacitor is tripled. By what factor does the stored energy change?", answer: "9 times" },
        { prompt: "Where is the energy of a charged capacitor stored?", answer: "In the electric field between its plates" },
        { prompt: "Write the energy in terms of Q and C.", answer: "Q²/2C" },
      ],
      pyqExampleId: "378ca5ef-cb25-4318-a497-ba28a2a7ce2b",
      traps: [
        {
          title: "Forgetting the ½",
          body: "The stored energy is ½CV², not CV². CV² is the work done by the battery, half of which is lost as heat in charging.",
        },
        {
          title: "Using the change in voltage",
          body: "For a rise from V₁ to V₂ the increase is ½C(V₂² − V₁²), not ½C(V₂ − V₁)². Find each energy, then subtract.",
        },
      ],
    },
  ],
};
