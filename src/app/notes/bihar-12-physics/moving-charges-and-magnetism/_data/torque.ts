import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_TORQUE_NOTE: SubtopicNote = {
  subtopicName: "Torque on a Current Loop and Magnetic Dipole",
  title: "Torque on a Current Loop and Magnetic Dipole",
  oneLineDefinition:
    "A current loop acts as a magnetic dipole of moment m = NIA, along its normal; in a uniform field it feels no net force but a torque τ = m × B that turns it to line up with the field.",
  whyItMatters:
    "6 questions, three from 2022 and one each from 2024, 2025 and 2026. Four ask the magnetic moment: the formula NIA (2022, twice as an MCQ), a written explanation (2022, and with its unit in 2025), and the moment of a circular loop, πIR² (2026). The 2024 MCQ asked the torque on a loop, τ = m × B.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-magnetic-moment",
      name: "Magnetic moment of a current loop",
      intuition:
        "A loop of current behaves like a tiny bar magnet with its north face on one side. How strong a magnet it is grows with the current, the area it encloses and the number of turns, so the magnetic moment multiplies all three.",
      definition:
        "- **Magnetic moment of a coil:** \\(\\vec{m} = NI\\vec{A}\\), N turns, current I, area A.\n" +
        "- **Direction:** along the normal to the coil, by the right-hand rule (fingers along the current, thumb along m).\n" +
        "- **Circular loop** of radius R: \\(m = I\\pi R^2\\).\n" +
        "- **Bar magnet:** m = pole strength × magnetic length, from S to N.\n" +
        "- A vector. **SI unit:** A m², also written J T⁻¹.",
      formula: {
        label: "Magnetic moment",
        latex: "\\vec{m} = NI\\vec{A}, \\qquad m_{circle} = I\\pi R^2",
      },
      authoredExample: {
        prompt: "A coil of 20 turns, each a square of side 5 cm, carries 3 A. Find its magnetic moment.",
        steps: [
          "\\(A = (0.05)^2 = 2.5 \\times 10^{-3}\\) m².",
          "\\(m = NIA = 20 \\times 3 \\times 2.5 \\times 10^{-3} = 0.15\\) A m².",
        ],
        answer: "0.15 A m²",
      },
      selfCheckExample: {
        prompt: "A circular loop of radius 7 cm carries 2 A. Find its magnetic moment. (Take π = 22/7.)",
        steps: ["\\(m = I\\pi R^2 = 2 \\times \\dfrac{22}{7} \\times (0.07)^2 = 2 \\times 0.0154 = 0.0308\\) A m²."],
        answer: "about 3.1 × 10⁻² A m²",
      },
      practiceSet: [
        { prompt: "Write the SI unit of magnetic moment.", answer: "A m² (or J/T)" },
        { prompt: "Is magnetic moment a scalar or a vector?", answer: "A vector" },
        { prompt: "The current in a coil is halved. What happens to its magnetic moment?", answer: "It is halved" },
      ],
      pyqExampleId: "1baa7170-6c25-48d5-b553-703ffb6f9ee4",
      traps: [
        {
          title: "NA/I or IA/N",
          body: "Every factor multiplies: m = NIA. The options with I or N in the denominator are traps.",
        },
        {
          title: "Circumference instead of area",
          body: "For a circular loop use the AREA πR², not the circumference 2πR.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmc-loop-torque",
      name: "Torque on a current loop in a uniform field",
      intuition:
        "The two sides of the loop that cut across the field are pushed in opposite directions. The pushes cancel as forces but act along different lines, so they twist the loop until its face looks along the field.",
      definition:
        "- In a uniform field the net force on a closed loop is zero.\n" +
        "- **Torque:** \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\), size \\(\\tau = NIAB\\sin\\theta\\), θ being the angle between m (the normal) and B.\n" +
        "- Largest, NIAB, when the plane of the coil is parallel to B (θ = 90°); zero when the plane is perpendicular to B (θ = 0°).\n" +
        "- **Potential energy:** \\(U = -mB\\cos\\theta\\); stable at θ = 0°.\n" +
        "- This torque turns the coil of a motor and of a moving coil galvanometer.",
      formula: {
        label: "Torque on a coil",
        latex: "\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad \\tau = NIAB\\sin\\theta",
      },
      authoredExample: {
        prompt: "A coil of magnetic moment 0.2 A m² hangs in a field of 0.5 T with its normal at 30° to the field. Find the torque on it.",
        steps: [
          "\\(\\tau = mB\\sin\\theta = 0.2 \\times 0.5 \\times \\sin 30^\\circ\\).",
          "\\(\\tau = 0.05\\) N m.",
        ],
        answer: "0.05 N m",
      },
      selfCheckExample: {
        prompt: "A coil of 100 turns and area \\(2 \\times 10^{-3}\\) m² carries 0.5 A with its plane parallel to a field of 0.2 T. Find the torque.",
        steps: ["Plane parallel to B means θ = 90° between m and B: \\(\\tau = NIAB = 100 \\times 0.5 \\times 2 \\times 10^{-3} \\times 0.2 = 0.02\\) N m."],
        answer: "0.02 N m",
      },
      practiceSet: [
        { prompt: "What is the net force on a current loop in a uniform magnetic field?", answer: "Zero" },
        { prompt: "In which position is the torque on a coil zero?", answer: "When its plane is perpendicular to the field (m along B)" },
      ],
      pyqExampleId: "cc972479-dc12-4192-9804-4b006d5f730f",
      traps: [
        {
          title: "B × m instead of m × B",
          body: "τ = m × B. Reversing the order reverses the torque; the option B × m is the trap.",
        },
        {
          title: "Angle with the plane, not the normal",
          body: "θ in NIAB sin θ is measured from the NORMAL. When the plane is parallel to B, θ is 90° and the torque is largest.",
        },
      ],
    },
  ],
};
