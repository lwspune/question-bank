import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EW_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current",
  title: "Displacement Current",
  oneLineDefinition:
    "Displacement current i_d = ε₀ dφ_E/dt is the current Maxwell added wherever an electric field changes, such as between capacitor plates; it is measured in ampere and produces a magnetic field just as a conduction current does.",
  whyItMatters:
    "1 question, a 2026 MCQ on the unit of displacement current (the ampere). It is still the idea behind the whole chapter: a changing electric field makes a magnetic field, which is what lets an electromagnetic wave carry itself through empty space.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpew-displacement",
      name: "Displacement current and Maxwell's correction",
      intuition:
        "While a capacitor charges, current flows in the wires but no charge crosses the gap. Yet the field in the gap is growing. Maxwell saw that this changing field acts like a current, closing the gap in the circuit and making a magnetic field there too.",
      definition:
        "- **Displacement current:** \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\), where \\(\\phi_E\\) is the electric flux.\n" +
        "- Unit **ampere**, like any current.\n" +
        "- Between the plates of a charging capacitor, \\(i_d\\) equals the conduction current \\(i_c\\) in the wires, so the current is continuous round the circuit.\n" +
        "- **Ampere-Maxwell law:** \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d)\\).\n" +
        "- Consequence: a changing electric field produces a magnetic field, the partner of Faraday's law.",
      formula: { label: "Displacement current", latex: "i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt}" },
      authoredExample: {
        prompt: "A parallel plate capacitor is being charged by a current of 0.2 A in the leads. What is the displacement current between its plates?",
        steps: ["The displacement current between the plates equals the conduction current in the leads: 0.2 A."],
        answer: "0.2 A",
      },
      selfCheckExample: {
        prompt: "The electric flux between two plates grows at \\(1.13 \\times 10^{10}\\) V m/s. Find the displacement current (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) F/m).",
        steps: ["\\(i_d = 8.85 \\times 10^{-12} \\times 1.13 \\times 10^{10} \\approx 0.1\\) A."],
        answer: "About 0.1 A",
      },
      practiceSet: [
        { prompt: "Who introduced the idea of displacement current?", answer: "Maxwell" },
        { prompt: "Is there a displacement current between the plates of a fully charged capacitor on dc?", answer: "No. The field is no longer changing." },
      ],
      pyqExampleId: "8c6a8ddd-eacd-416e-9b16-1478f9fcc092",
      traps: [
        {
          title: "Charge flows across the gap",
          body: "No charge crosses the gap of a capacitor. The displacement current there is due to the CHANGING electric field.",
        },
        {
          title: "A different unit for displacement current",
          body: "It is a current and adds directly to the conduction current, so its unit is the ampere.",
        },
      ],
    },
  ],
};
