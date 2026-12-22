import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_TORQUE_NOTE: SubtopicNote = {
  subtopicName: "Torque on a Current Loop and Magnetic Dipole",
  title: "Torque on a Current Loop and Magnetic Dipole",
  oneLineDefinition:
    "A current loop in a uniform magnetic field feels no net force but a torque τ = NIAB sin θ, θ being the angle between the loop's magnetic moment m = NIA and B; the torque grows with the current, the turns, the area and the field.",
  whyItMatters:
    "1 question, a one-mark fill in the blank from 2024: the torque on a rectangular current loop increases by increasing the area of the loop. The same torque is the working principle of the moving coil galvanometer on the next page, so learn what it depends on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-loop-couple",
      name: "Torque on a coil and its magnetic moment",
      intuition:
        "Put a rectangular loop with current in a magnetic field. Two opposite sides are pushed in opposite directions, like two hands turning a steering wheel. The forces cancel, so the loop does not move along, but together they twist it. Bigger hands on a bigger wheel give a bigger twist: more area, more torque.",
      definition:
        "- **Rectangular loop** with sides a and b, current I, in a uniform field B: the forces on opposite arms are equal and opposite, so the **net force is zero**.\n" +
        "- The two forces on the arms of length b are not in one line, so they form a **couple**: \\(\\tau = IAB\\sin\\theta\\), with \\(A = ab\\).\n" +
        "- **Magnetic moment:** \\(\\vec{m} = I\\vec{A}\\), the area vector given by the right-hand thumb rule; for N turns \\(m = NIA\\). Unit A m².\n" +
        "- **Vector form:** \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\), so \\(\\tau = NIAB\\sin\\theta\\), θ being the angle between \\(\\vec{m}\\) (the normal to the loop) and \\(\\vec{B}\\).\n" +
        "- **Largest torque** NIAB when the plane of the loop is parallel to B (m at right angles to B).\n" +
        "- **Zero torque** when m is parallel to B (stable equilibrium) or antiparallel to B (unstable equilibrium).\n" +
        "- The loop behaves like a small bar magnet, a **magnetic dipole**, and turns to line up its m with B.",
      formula: {
        label: "Torque on a current loop",
        latex: "\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\qquad \\tau = NIAB\\sin\\theta, \\qquad m = NIA",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns" },
          { symbol: "\\(A\\)", meaning: "area of the loop" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the magnetic moment (normal to the loop) and B" },
        ],
      },
      authoredExample: {
        prompt: "A rectangular coil of 50 turns, 4 cm by 5 cm, carries 3 A in a uniform field of 0.4 T. The normal to the coil makes 30° with the field. Find the torque on it.",
        steps: [
          "Given: \\(N = 50\\), \\(A = 0.04 \\times 0.05 = 2 \\times 10^{-3}\\) m², \\(I = 3\\) A, \\(B = 0.4\\) T, \\(\\theta = 30^\\circ\\).",
          "Formula: \\(\\tau = NIAB\\sin\\theta\\).",
          "\\(\\tau = 50 \\times 3 \\times 2 \\times 10^{-3} \\times 0.4 \\times 0.5\\).",
          "\\(\\tau = 0.06\\) N m.",
        ],
        answer: "0.06 N m",
      },
      selfCheckExample: {
        prompt: "A circular coil of 20 turns and radius 7 cm carries 2 A. Find its magnetic moment.",
        steps: [
          "\\(A = \\pi r^2 = 3.14 \\times (0.07)^2 = 1.54 \\times 10^{-2}\\) m².",
          "\\(m = NIA = 20 \\times 2 \\times 1.54 \\times 10^{-2} = 0.62\\) A m².",
        ],
        answer: "about 0.62 A m²",
      },
      practiceSet: [
        { prompt: "What is the net force on a current loop placed in a uniform magnetic field?", answer: "Zero. The forces on opposite sides are equal and opposite." },
        { prompt: "In which position does a current loop feel the largest torque in a uniform field?", answer: "When its plane is parallel to the field, that is, its magnetic moment is at right angles to B" },
        { prompt: "Write the SI unit of magnetic moment.", answer: "A m² (ampere square metre)" },
      ],
      pyqExampleId: "fb6b4d44-0769-4291-9db3-626c4175030c",
      traps: [
        {
          title: "Decreasing picked for the blank",
          body: "τ = NIAB sin θ, so torque is proportional to area. A larger area gives a larger torque: the word is increasing.",
        },
        {
          title: "θ measured from the plane of the loop",
          body: "In τ = NIAB sin θ, θ is the angle between the NORMAL (the magnetic moment) and B. With the plane parallel to B the torque is largest, not zero.",
        },
        {
          title: "A net force on the loop",
          body: "In a uniform field the loop only turns; it is not pulled along. Writing a net force for a loop in a uniform field is wrong.",
        },
      ],
    },
  ],
};
