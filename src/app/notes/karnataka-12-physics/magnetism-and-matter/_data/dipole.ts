import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MM_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "The Bar Magnet",
  title: "The Bar Magnet",
  oneLineDefinition:
    "A bar magnet in a uniform field B feels a torque mB sin θ and has potential energy −mB cos θ, so it rests in stable equilibrium when its moment m points along B and in unstable equilibrium when m points against B.",
  whyItMatters:
    "1 question, a 2026 Exam 1 MCQ: the angle between m and B at which a dipole in a uniform field is in stable equilibrium. Part A can ask any line of this page, so learn where the torque is zero, where it is largest and where the energy is least.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmm-stable-tilt",
      name: "Torque, energy and equilibrium of a magnetic dipole",
      intuition:
        "Hold a compass needle across the field and let go: it swings round and settles pointing along the field. Turn it to point exactly backwards and it can balance for a moment, but the smallest nudge sends it swinging all the way round. Both positions have zero torque. Only one of them is a valley of energy; the other is a hilltop.",
      definition:
        "- **Magnetic moment** m of a bar magnet: a vector along its axis from the south pole to the north pole. Unit A m², also written J T⁻¹.\n" +
        "- A bar magnet and a current-carrying solenoid give the same pattern of field lines, so the magnet is treated as a magnetic dipole.\n" +
        "- **Torque** in a uniform field: \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\), size \\(\\tau = mB\\sin\\theta\\), where θ is the angle between m and B. It is a restoring torque: it turns m towards B.\n" +
        "- The net force in a uniform field is zero; only the torque acts.\n" +
        "- **Potential energy:** \\(U_m = -mB\\cos\\theta = -\\vec{m} \\cdot \\vec{B}\\), with the zero of energy at θ = 90°.\n" +
        "- **θ = 0°:** τ = 0 and U = −mB, the least energy: **stable** equilibrium.\n" +
        "- **θ = 180°:** τ = 0 again but U = +mB, the greatest energy: **unstable** equilibrium.\n" +
        "- **θ = 90°:** the torque is largest, τ = mB, and the magnet is not in equilibrium.\n" +
        "- Work done by an outside agent to turn the magnet from θ₁ to θ₂: \\(W = U_2 - U_1 = mB(\\cos\\theta_1 - \\cos\\theta_2)\\).",
      formula: {
        label: "Torque and potential energy of a dipole in a uniform field",
        latex: "\\tau = mB\\sin\\theta, \\qquad U_m = -mB\\cos\\theta",
        symbols: [
          { symbol: "\\(m\\)", meaning: "magnetic moment, pointing from S to N" },
          { symbol: "\\(B\\)", meaning: "uniform magnetic field" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the moment and the field" },
        ],
      },
      authoredExample: {
        prompt:
          "A bar magnet of magnetic moment 0.75 J T⁻¹ is placed in a uniform magnetic field of 0.08 T. Find the torque on it when its axis makes 60° with the field, its potential energy in its stable and unstable positions, and the work needed to turn it from the stable to the unstable position.",
        steps: [
          "Given: \\(m = 0.75\\) J T⁻¹, \\(B = 0.08\\) T, so \\(mB = 0.06\\) J.",
          "Torque at 60°: \\(\\tau = mB\\sin 60^\\circ = 0.06 \\times 0.866 = 0.052\\) N m.",
          "Stable position (θ = 0°): \\(U = -mB\\cos 0^\\circ = -0.06\\) J.",
          "Unstable position (θ = 180°): \\(U = -mB\\cos 180^\\circ = +0.06\\) J.",
          "Work: \\(W = U_{180} - U_0 = 0.06 - (-0.06) = 0.12\\) J.",
        ],
        answer: "τ = 0.052 N m; U = −0.06 J (stable) and +0.06 J (unstable); W = 0.12 J",
      },
      selfCheckExample: {
        prompt:
          "A magnet of moment 1.2 A m² rests along a uniform field of 0.025 T. How much work turns it until its axis is at right angles to the field?",
        steps: [
          "\\(mB = 1.2 \\times 0.025 = 0.03\\) J.",
          "\\(U_0 = -0.03\\) J and \\(U_{90} = 0\\).",
          "\\(W = U_{90} - U_0 = 0 - (-0.03) = 0.03\\) J.",
        ],
        answer: "0.03 J",
      },
      practiceSet: [
        { prompt: "At what angle between m and B is the torque on a magnetic dipole in a uniform field largest, and what is its value?", answer: "At 90°, where τ = mB." },
        { prompt: "Write two SI units of magnetic moment.", answer: "A m² and J T⁻¹." },
        { prompt: "Why does a bar magnet in a uniform magnetic field not move along the field?", answer: "The forces on its two poles are equal and opposite, so the net force is zero; they only form a couple that turns it." },
      ],
      pyqExampleId: "b1b79b4d-b332-413a-97bc-92a868f4e8ba",
      traps: [
        {
          title: "Zero torque taken to mean stable",
          body: "The torque is zero at BOTH 0° and 180°. Only 0° is stable, because there the energy \\(-mB\\cos\\theta\\) is least. At 180° the energy is greatest and the smallest turn grows.",
        },
        {
          title: "Dropping the minus sign in U",
          body: "Writing \\(U = mB\\cos\\theta\\) makes 0° the highest energy and swaps stable with unstable. Keep \\(U = -mB\\cos\\theta\\).",
        },
        {
          title: "Picking 90° because the torque is largest",
          body: "At 90° the torque is the most it can be, so the magnet is being turned hardest. That is the farthest from equilibrium, not an equilibrium.",
        },
      ],
    },
  ],
};
