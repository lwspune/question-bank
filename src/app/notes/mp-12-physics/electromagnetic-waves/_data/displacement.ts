import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EW_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current",
  title: "Displacement Current",
  oneLineDefinition:
    "A changing electric field gives a displacement current i_d = ε₀ dφ_E/dt; Maxwell added it to Ampere's law, and it makes a magnetic field exactly as a conduction current does.",
  whyItMatters:
    "1 question, a 2024 fill in the blank: a changing electric field produces which current. The one word is displacement. The same idea explains the rest of the chapter, because a changing electric field making a magnetic field is what lets an electromagnetic wave travel through empty space.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppew-maxwell-current",
      name: "Displacement current from a changing electric field",
      intuition:
        "Think of a capacitor filling up. Charge flows along the wires to the plates, but nothing crosses the empty gap. Still, a compass placed in the gap shows a magnetic field. Maxwell's answer: the electric field in the gap is growing, and a growing electric field acts as a current of its own.",
      definition:
        "- **Displacement current:** \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\), where \\(\\phi_E\\) is the electric flux through the surface.\n" +
        "- It is due to a **time-varying electric field**, not to moving charges. A steady field gives \\(i_d = 0\\).\n" +
        "- Unit: the **ampere**, the same as any current.\n" +
        "- In a charging capacitor circuit: in the wires only conduction current flows (\\(i_c = i\\), \\(i_d = 0\\)); between the plates only displacement current flows (\\(i_c = 0\\), \\(i_d = i\\)). So the current is the same all round the circuit.\n" +
        "- **Ampere-Maxwell law:** \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).\n" +
        "- In every effect it is like a conduction current: it is a **source of magnetic field**.",
      formula: {
        label: "Displacement current",
        latex: "i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt}",
        symbols: [
          { symbol: "\\(i_d\\)", meaning: "displacement current, in ampere" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "\\(\\phi_E\\)", meaning: "electric flux, in V m" },
        ],
      },
      authoredExample: {
        prompt:
          "The electric flux between the plates of a capacitor is increasing at the rate of \\(2.26 \\times 10^{11}\\) V m s⁻¹. Find the displacement current between the plates. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: \\(\\dfrac{d\\phi_E}{dt} = 2.26 \\times 10^{11}\\) V m s⁻¹, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).",
          "Substitution: \\(i_d = 8.85 \\times 10^{-12} \\times 2.26 \\times 10^{11}\\).",
          "Answer: \\(i_d \\approx 2\\) A.",
        ],
        answer: "About 2 A",
      },
      selfCheckExample: {
        prompt:
          "A current of 40 mA flows in the leads of a capacitor while it charges. What is the displacement current between its plates at that moment?",
        steps: [
          "Between the plates only displacement current flows, and it equals the conduction current in the leads.",
          "So \\(i_d = 40\\) mA.",
        ],
        answer: "40 mA",
      },
      practiceSet: [
        {
          prompt: "Name the law in which Maxwell added the displacement current to the conduction current.",
          answer: "The Ampere-Maxwell law, \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d)\\).",
        },
        {
          prompt: "In the connecting wires of a capacitor that is being charged, how much displacement current flows?",
          answer: "None. Only conduction current flows in the wires.",
        },
        {
          prompt: "What field does a displacement current set up around it?",
          answer: "A magnetic field, just as a conduction current does.",
        },
      ],
      pyqExampleId: "77ce1109-4c4a-42e7-87e0-659fa46f705e",
      traps: [
        {
          title: "Charges jump across the gap",
          body: "No charge crosses the space between capacitor plates. The displacement current there comes only from the electric field changing with time.",
        },
        {
          title: "Any electric field gives a displacement current",
          body: "Only a CHANGING field does. Once a capacitor on a dc supply is fully charged, the field is steady and \\(i_d = 0\\).",
        },
        {
          title: "Writing conduction for the blank",
          body: "Conduction current is due to flowing charges. The current due to a varying electric field is called displacement current: write that exact word.",
        },
      ],
    },
  ],
};
