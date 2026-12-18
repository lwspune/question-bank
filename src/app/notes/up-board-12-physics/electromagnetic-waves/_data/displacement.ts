import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EW_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current",
  title: "Displacement Current",
  oneLineDefinition:
    "A changing electric field acts as a current, ε₀ dΦ_E/dt, called the displacement current; adding it to Ampere's law makes current continuous through a capacitor and predicts electromagnetic waves.",
  whyItMatters:
    "8 questions, from the 2024, 2025 and 2026 papers. What the displacement current is, why it is needed and its significance came four times in 2024, twice with its phase difference from the conduction current. Ampere's law in its modified form was asked in 2025 and 2026, and how displacement current differs from conduction current twice in 2026. Two 2024 questions add a short part: the magnetic field of a wave from its electric field, and what is the same for X-rays, radio waves and light.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppew-displacement",
      name: "Displacement current and the Ampere-Maxwell law",
      intuition:
        "While a capacitor charges, current flows in the wires but no charge crosses the gap. Yet a magnetic field circles the gap too. Maxwell saw that the electric field in the gap is growing, and that a changing electric field makes a magnetic field just as a current does. He called it a current: the displacement current.",
      definition:
        "- **Displacement current:** \\(i_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}\\), where \\(\\Phi_E\\) is the electric flux. It exists wherever the electric field changes, even in vacuum.\n" +
        "- **Need:** for a charging capacitor, Ampere's law gives a field round the lead for a surface cut by the wire, but zero for a surface through the gap. Including \\(i_d\\) removes this contradiction.\n" +
        "- **Ampere-Maxwell law:** \\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0\\left(i_c + \\varepsilon_0\\dfrac{d\\Phi_E}{dt}\\right)\\).\n" +
        "- In the gap, \\(i_d\\) equals the conduction current in the wires, so the total current is continuous.\n" +
        "- **Significance:** a changing E makes B, as a changing B makes E; together they let fields sustain each other in space, which predicted electromagnetic waves travelling at \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\), the same for all of them.\n" +
        "- **Phase:** with an alternating field \\(E_0\\sin\\omega t\\) in a medium, the conduction current goes with E and the displacement current with dE/dt, so the displacement current **leads by π/2**.",
      formula: {
        label: "Displacement current and the Ampere-Maxwell law",
        latex: "i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(i_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)",
      },
      authoredExample: {
        prompt: "The electric field between the plates of a capacitor of area 0.05 m² is rising at \\(10^{12}\\) V m⁻¹ s⁻¹. Find the displacement current.",
        steps: [
          "\\(\\Phi_E = EA\\), so \\(i_d = \\varepsilon_0 A\\dfrac{dE}{dt}\\).",
          "\\(i_d = 8.85 \\times 10^{-12} \\times 0.05 \\times 10^{12} = 0.44\\) A.",
        ],
        answer: "About 0.44 A",
      },
      selfCheckExample: {
        prompt: "What is the displacement current between the plates of a capacitor once it is fully charged by a dc supply?",
        steps: ["The field no longer changes, so \\(\\dfrac{d\\Phi_E}{dt} = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the phase difference between the displacement current and the conduction current in an ac field?", answer: "π/2, the displacement current leading" },
        { prompt: "Which quantity is the same for X-rays, radio waves and light in vacuum?", answer: "Their speed, 3 × 10⁸ m/s" },
      ],
      pyqExampleId: "9657db1d-3e38-44eb-be77-1e904279a18d",
      traps: [
        {
          title: "Charge crossing the gap",
          body: "No charge moves across a capacitor's gap. The displacement current is a changing electric field, not moving charge.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppew-conduction-vs-displacement",
      name: "Conduction current and displacement current compared",
      intuition:
        "Both make a magnetic field and both are measured in amperes, but they come from different things: one from charges actually flowing in a wire, the other from an electric field changing in space.",
      definition:
        "The two currents enter the Ampere-Maxwell law on equal terms. Their differences:",
      table: {
        columns: ["Point", "Conduction current", "Displacement current"],
        rows: [
          { cells: ["Cause", "Actual flow of charges", "A changing electric field (changing electric flux)"], pyqExampleId: "d155a5f1-2bf8-4391-a13a-5fd65e796fcc" },
          { cells: ["Where it exists", "Only in conductors", "Anywhere, even in vacuum or a dielectric"] },
          { cells: ["Formula", "Charge passing per second", "ε₀ times the rate of change of electric flux"] },
          { cells: ["Steady (dc) conditions", "Can be steady", "Zero, since the field does not change"] },
          { cells: ["Heating", "Produces heat in a resistance", "Produces no heat"] },
          { cells: ["Magnetic field", "Produces one", "Produces one"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two differences between conduction current and displacement current.", answer: "Conduction current is flowing charge and exists in conductors; displacement current is a changing electric field and exists even in vacuum" },
      ],
      pyqExampleId: "d155a5f1-2bf8-4391-a13a-5fd65e796fcc",
      traps: [
        {
          title: "Displacement current makes no magnetic field",
          body: "It does. That is the whole point of Maxwell's idea: both currents produce magnetic fields.",
        },
      ],
    },
  ],
};
