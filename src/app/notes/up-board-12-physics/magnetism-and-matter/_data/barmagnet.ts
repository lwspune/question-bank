import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MM_BARMAGNET_NOTE: SubtopicNote = {
  subtopicName: "The Bar Magnet",
  title: "The Bar Magnet",
  oneLineDefinition:
    "A bar magnet is a magnetic dipole: in a uniform field it feels a couple mB sin θ and has energy −mB cos θ, and its own field on the axis is twice that on the equatorial line at the same distance.",
  whyItMatters:
    "8 questions, from every year from 2023 to 2026. The couple on a magnetic dipole, with the definition of the dipole moment from it, was derived in 2025 and twice in 2026. The potential energy with its largest and smallest values came in 2024, and the work to turn a dipole, through 180° from the field, in 2026. The field at a point on the axis of one magnet and the equatorial line of another was asked in 2024, and the angle of dip seen in a plane at an angle to the magnetic meridian twice in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmm-torque",
      name: "Couple on a magnet and its dipole moment",
      intuition:
        "Put a compass needle across a field. Its north end is pulled along the field and its south end the other way, two equal pulls that do not move the needle anywhere but twist it round until it lies along the field. That twist is the couple, and how strong a twist a magnet gets is what its magnetic moment measures.",
      definition:
        "- Bar magnet of pole strength \\(q_m\\) and magnetic length 2l, at angle θ to a uniform field B.\n" +
        "- Forces: \\(q_m B\\) on N along B, \\(q_m B\\) on S opposite to B. Net force zero; they form a **couple** whose arm is \\(2l\\sin\\theta\\).\n" +
        "- **Torque:** \\(\\tau = q_m B \\cdot 2l\\sin\\theta = mB\\sin\\theta\\), with \\(m = q_m \\cdot 2l\\); in vector form \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\).\n" +
        "- **Magnetic dipole moment** from this: if B = 1 T and θ = 90°, then τ = m. So m is the torque on the magnet held at right angles to a unit field. It points from S to N; unit A m² (or J/T).\n" +
        "- A current loop, a solenoid and a bar magnet are all magnetic dipoles and obey the same torque formula.",
      formula: {
        label: "Torque on a magnetic dipole",
        latex: "\\tau = mB\\sin\\theta, \\qquad \\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad m = q_m \\cdot 2l",
      },
      authoredExample: {
        prompt: "A magnet of moment 0.4 A m² lies at 30° to a uniform field of 0.25 T. Find the torque on it.",
        steps: ["\\(\\tau = mB\\sin\\theta = 0.4 \\times 0.25 \\times 0.5 = 0.05\\) N m."],
        answer: "0.05 N m",
      },
      selfCheckExample: {
        prompt: "What torque acts on a magnet lying along a uniform field?",
        steps: ["θ = 0°, so sin θ = 0."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the net force on a bar magnet in a uniform magnetic field?", answer: "Zero" },
        { prompt: "At what angle to the field is the torque on a magnet greatest?", answer: "90°" },
      ],
      pyqExampleId: "6145ec35-efa9-491b-81f6-5b6dadf909bd",
      traps: [
        {
          title: "Geometric length for magnetic length",
          body: "The poles lie a little inside the ends, so the magnetic length 2l is shorter than the bar. Use the length given as magnetic length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmm-energy",
      name: "Potential energy of a dipole and the work to turn it",
      intuition:
        "A magnet left alone settles along the field, its lowest-energy position. Turning it away means working against the couple, and the work done is stored as potential energy. Turned right round to point against the field, it holds the most energy and the slightest nudge sends it swinging back.",
      definition:
        "- Work to turn the dipole by a small angle dθ: \\(dW = mB\\sin\\theta\\,d\\theta\\).\n" +
        "- From \\(\\theta_1\\) to \\(\\theta_2\\): \\(W = \\int mB\\sin\\theta\\,d\\theta = mB(\\cos\\theta_1 - \\cos\\theta_2)\\). From the field direction: \\(W = mB(1 - \\cos\\theta)\\).\n" +
        "- **Potential energy:** \\(U = -\\vec{m} \\cdot \\vec{B} = -mB\\cos\\theta\\) (zero at 90°).\n" +
        "- **Minimum** U = −mB at θ = 0° (stable equilibrium); **maximum** U = +mB at θ = 180° (unstable equilibrium).\n" +
        "- Turning from along the field to against it needs W = 2mB.",
      formula: {
        label: "Potential energy and work",
        latex: "U = -mB\\cos\\theta, \\qquad W = mB(\\cos\\theta_1 - \\cos\\theta_2)",
      },
      authoredExample: {
        prompt: "A magnet of moment 2 A m² lies along a field of 0.15 T. How much work turns it through 60°?",
        steps: [
          "\\(W = mB(\\cos 0^\\circ - \\cos 60^\\circ) = 2 \\times 0.15 \\times (1 - 0.5)\\).",
          "\\(W = 0.15\\) J.",
        ],
        answer: "0.15 J",
      },
      selfCheckExample: {
        prompt: "A magnet along a field is turned through 90°. How much work is done?",
        steps: ["\\(W = mB(1 - \\cos 90^\\circ) = mB\\)."],
        answer: "mB",
      },
      practiceSet: [
        { prompt: "In which position does a magnetic dipole have the least potential energy?", answer: "Along the field (θ = 0°), U = −mB" },
        { prompt: "What is the potential energy of a dipole at right angles to the field?", answer: "Zero" },
      ],
      pyqExampleId: "822b42d4-82eb-4401-a5af-9dca1b8ee5d5",
      traps: [
        {
          title: "Energy at θ = 0 taken as zero",
          body: "With U = −mB cos θ the zero of energy is at 90°, and the energy along the field is −mB, the lowest value.",
        },
        {
          title: "Order in cos θ₁ − cos θ₂",
          body: "Work done by you is mB(cos θ₁ − cos θ₂), start minus finish. Turning towards the field gives a negative answer: the field does the work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmm-field",
      name: "Field of a short bar magnet",
      intuition:
        "A short magnet's field falls off as the cube of the distance, just like an electric dipole's. Along its axis the two poles' fields line up and help each other; across its middle they partly cancel, leaving half as much field, pointing back from N to S.",
      definition:
        "- **Axial line** (end-on position), distance r ≫ length: \\(B_a = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}\\), along \\(\\vec{m}\\).\n" +
        "- **Equatorial line** (broadside-on position): \\(B_e = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3}\\), opposite to \\(\\vec{m}\\).\n" +
        "- At the same distance \\(B_a : B_e = 2 : 1\\).\n" +
        "- Fields of two magnets at a point add as **vectors**: at right angles, \\(B = \\sqrt{B_1^2 + B_2^2}\\).\n" +
        "- Field lines of a magnet are closed loops: out of N and into S outside, S to N inside.",
      formula: {
        label: "Field of a short magnet",
        latex: "B_a = \\frac{\\mu_0}{4\\pi}\\,\\frac{2m}{r^{3}}, \\qquad B_e = \\frac{\\mu_0}{4\\pi}\\,\\frac{m}{r^{3}}",
      },
      authoredExample: {
        prompt: "A short magnet has moment 0.5 A m². Find its field 10 cm away on its axis and on its equatorial line.",
        steps: [
          "\\(\\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3} = \\dfrac{10^{-7} \\times 0.5}{10^{-3}} = 5 \\times 10^{-5}\\) T.",
          "Axial: \\(2 \\times 5 \\times 10^{-5} = 10^{-4}\\) T; equatorial: \\(5 \\times 10^{-5}\\) T.",
        ],
        answer: "10⁻⁴ T on the axis; 5 × 10⁻⁵ T on the equatorial line",
      },
      selfCheckExample: {
        prompt: "The distance from a short magnet is doubled. What happens to its field?",
        steps: ["\\(B \\propto \\dfrac{1}{r^3}\\), so it becomes \\(\\dfrac{1}{8}\\)."],
        answer: "One eighth",
      },
      practiceSet: [
        { prompt: "Which way does the field on the equatorial line of a magnet point?", answer: "Opposite to its magnetic moment (from N towards S)" },
      ],
      pyqExampleId: "d04f2347-f194-4868-81be-9b1df40df116",
      traps: [
        {
          title: "Adding perpendicular fields directly",
          body: "When one field is along the axis of one magnet and the other along the equator of another, check the directions: at right angles they combine as √(B₁² + B₂²).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmm-dip",
      name: "Angle of dip and apparent dip",
      intuition:
        "A needle free to swing in a vertical plane points along the Earth's field, which dips into the ground at most places. In the magnetic meridian it shows the true dip. Turn its plane away from the meridian and it only feels part of the horizontal pull but all of the vertical one, so it tips more steeply.",
      definition:
        "- **Angle of dip** δ: the angle the Earth's field makes with the horizontal in the magnetic meridian. \\(B_H = B\\cos\\delta\\), \\(B_V = B\\sin\\delta\\), \\(\\tan\\delta = \\dfrac{B_V}{B_H}\\).\n" +
        "- **Apparent dip** δ′ in a vertical plane at angle α to the meridian: the vertical part stays \\(B_V\\), the horizontal part in that plane is \\(B_H\\cos\\alpha\\). So \\(\\tan\\delta' = \\dfrac{\\tan\\delta}{\\cos\\alpha}\\), that is \\(\\dfrac{\\tan\\delta'}{\\tan\\delta} = \\sec\\alpha\\).\n" +
        "- In a plane at right angles to the meridian the needle stands vertical (δ′ = 90°).\n" +
        "- Apparent dips δ₁, δ₂ in two perpendicular planes: \\(\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2\\).",
      formula: {
        label: "Apparent dip",
        latex: "\\tan\\delta' = \\frac{\\tan\\delta}{\\cos\\alpha}, \\qquad \\cot^{2}\\delta = \\cot^{2}\\delta_1 + \\cot^{2}\\delta_2",
      },
      authoredExample: {
        prompt: "The true dip at a place is 30°. What dip does a needle show in a vertical plane at 60° to the magnetic meridian?",
        steps: [
          "\\(\\tan\\delta' = \\dfrac{\\tan 30^\\circ}{\\cos 60^\\circ} = \\dfrac{0.577}{0.5} = 1.155\\).",
          "\\(\\delta' = \\tan^{-1}(1.155) \\approx 49.1^\\circ\\).",
        ],
        answer: "About 49°",
      },
      selfCheckExample: {
        prompt: "How does a dip needle stand in a vertical plane at right angles to the magnetic meridian?",
        steps: ["cos 90° = 0, so tan δ′ is infinite."],
        answer: "Vertical",
      },
      practiceSet: [
        { prompt: "Is the apparent dip greater or smaller than the true dip?", answer: "Greater" },
      ],
      pyqExampleId: "d5f04336-e136-412f-a42b-87f49f7e2b9d",
      traps: [
        {
          title: "cos α on the wrong side",
          body: "Only the horizontal part shrinks, so tan δ′ is tan δ DIVIDED by cos α. To find the true dip, multiply the apparent tan by cos α.",
        },
      ],
    },
  ],
};
