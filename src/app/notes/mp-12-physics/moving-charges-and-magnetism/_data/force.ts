import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force and Motion in a Magnetic Field",
  title: "Magnetic Force and Motion in a Magnetic Field",
  oneLineDefinition:
    "A current or a moving charge sets up a magnetic field B, a vector, measured in tesla; a charge moving through B feels the sideways force q(v × B), which is zero for a charge at rest and bends a moving one into a circle of radius mv/qB.",
  whyItMatters:
    "5 questions, all one-mark objective parts. MP asked that the magnetic field is a vector (a blank, 2023) and that magnetic flux density is a vector too (a blank, 2026), who discovered the magnetic effect of current (Oersted, MCQ, 2024), true or false on the Lorentz force on a stationary charge (2024), and what a moving charge produces (both fields, MCQ, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppmc-sources",
      name: "Oersted's discovery and the magnetic field B",
      intuition:
        "A charge sitting still has only its electric field around it. Set it moving and it becomes a tiny current, and a current always has a magnetic field round it as well. So a moving charge carries both fields with it.",
      definition:
        "- **Oersted (1820):** during a lecture, Hans Christian Oersted saw a compass needle turn near a wire carrying current. He concluded that moving charges, or currents, produce a magnetic field in the space around them.\n" +
        "- **Sources:** a charge at rest produces an electric field only. A moving charge (a current) produces an electric field AND a magnetic field.\n" +
        "- **B is a vector field:** at each point it has a size and a direction. B is also called the magnetic flux density.\n" +
        "- **Superposition:** the field of several sources is the vector sum of the field of each one.\n" +
        "- **Unit:** the tesla (T), equal to N s C⁻¹ m⁻¹. The tesla is a large unit; the smaller gauss is 10⁻⁴ T.",
      table: {
        columns: ["Question the paper asks", "Answer", "Why"],
        rows: [
          { cells: ["Who discovered the magnetic effect of current?", "Hans Christian Oersted, 1820", "A wire with current turned a nearby compass needle"], noteAmber: "Board 2024 asked this as an MCQ, with Ampere, Lorentz and Faraday as the other options." },
          { cells: ["What does a charge at rest produce?", "An electric field only", "No motion, so no current"] },
          { cells: ["What does a moving charge produce?", "Both an electric and a magnetic field", "It is still a charge, and its motion is a current"], pyqExampleId: "e471efd4-075e-4bd7-a746-0e79443969ca", noteAmber: "Board 2025 asked this as an MCQ." },
          { cells: ["Is the magnetic field, or magnetic flux density, a scalar or a vector?", "A vector", "It has a size and a direction at every point"], noteAmber: "Board 2023 and Board 2026 asked this as a blank." },
          { cells: ["SI unit of B", "Tesla (T)", "1 T = 1 N s C⁻¹ m⁻¹"] },
          { cells: ["A smaller, non-SI unit of B", "Gauss", "1 gauss = 10⁻⁴ T"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Oersted see near a wire carrying a large current?", answer: "A compass needle close to it turned (deflected)" },
        { prompt: "Write the value of one gauss in tesla.", answer: "10⁻⁴ T" },
        { prompt: "Does an electron at rest produce a magnetic field?", answer: "No. A charge at rest produces only an electric field." },
      ],
      pyqExampleId: "e471efd4-075e-4bd7-a746-0e79443969ca",
      traps: [
        {
          title: "Only a magnetic field from a moving charge",
          body: "A moving charge does not lose its electric field. It keeps it and gains a magnetic field, so the answer is both.",
        },
        {
          title: "Ampere as the discoverer",
          body: "Ampere studied the forces between currents after hearing of Oersted's work. The magnetic effect of current itself was Oersted's discovery, in 1820.",
        },
        {
          title: "Flux density written as a scalar",
          body: "Magnetic flux density is just another name for B, and B points in a direction. Write vector in the blank.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppmc-lorentz",
      name: "Lorentz force and motion in a magnetic field",
      intuition:
        "A magnetic field only pushes a charge that is moving across it, and it always pushes sideways. A sideways push can turn a charge but never speed it up or slow it down, so a charge moving straight across a steady field goes round in a circle.",
      definition:
        "- **Lorentz force:** a charge q with velocity v in an electric field E and a magnetic field B feels \\(\\vec{F} = q[\\vec{E} + \\vec{v} \\times \\vec{B}]\\).\n" +
        "- **Magnetic part:** \\(F = qvB\\sin\\theta\\), θ being the angle between v and B. Its direction is at right angles to both v and B (right-hand rule for a cross product).\n" +
        "- **When it is zero:** for a charge at rest (v = 0), and for a charge moving along or against B (θ = 0° or 180°).\n" +
        "- **No work:** the force is always at right angles to v, so the speed and kinetic energy do not change.\n" +
        "- **Force on a wire** of length l carrying current I: \\(\\vec{F} = I\\vec{l} \\times \\vec{B}\\).\n" +
        "- **v at right angles to B:** a circle, with \\(qvB = \\dfrac{mv^2}{r}\\), so \\(r = \\dfrac{mv}{qB}\\). The frequency \\(\\nu = \\dfrac{qB}{2\\pi m}\\) does not depend on the speed.\n" +
        "- **Some v along B as well:** that part is untouched, so the path is a helix.",
      formula: {
        label: "Lorentz force and the circular path",
        latex: "\\vec{F} = q[\\vec{E} + \\vec{v} \\times \\vec{B}], \\qquad F = qvB\\sin\\theta, \\qquad r = \\frac{mv}{qB}",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "angle between the velocity and the magnetic field" },
          { symbol: "\\(r\\)", meaning: "radius of the circle when v is at right angles to B" },
        ],
      },
      authoredExample: {
        prompt: "A charge of \\(3\\ \\mu\\text{C}\\) moves at \\(5 \\times 10^4\\) m/s at 30° to a magnetic field of 0.2 T. Find the magnetic force on it.",
        steps: [
          "Given: \\(q = 3 \\times 10^{-6}\\) C, \\(v = 5 \\times 10^4\\) m/s, \\(B = 0.2\\) T, \\(\\theta = 30^\\circ\\).",
          "Formula: \\(F = qvB\\sin\\theta\\).",
          "\\(F = 3 \\times 10^{-6} \\times 5 \\times 10^4 \\times 0.2 \\times 0.5\\).",
          "\\(F = 1.5 \\times 10^{-2}\\) N, at right angles to both v and B.",
        ],
        answer: "1.5 × 10⁻² N",
      },
      selfCheckExample: {
        prompt: "A proton moves at \\(3 \\times 10^5\\) m/s at right angles to a field of 0.25 T. Find the radius of its path. (\\(m = 1.67 \\times 10^{-27}\\) kg, \\(q = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "\\(r = \\dfrac{mv}{qB} = \\dfrac{1.67 \\times 10^{-27} \\times 3 \\times 10^5}{1.6 \\times 10^{-19} \\times 0.25}\\).",
          "\\(r = \\dfrac{5.01 \\times 10^{-22}}{4 \\times 10^{-20}} = 1.25 \\times 10^{-2}\\) m.",
        ],
        answer: "about 1.25 cm",
      },
      practiceSet: [
        { prompt: "A charge moves exactly along the lines of a magnetic field. What magnetic force acts on it?", answer: "Zero, since sin 0° = 0" },
        { prompt: "Can a magnetic field change the speed of a moving charge?", answer: "No. Its force is at right angles to the velocity, so it does no work." },
        { prompt: "Does the frequency of a charge going round in a uniform magnetic field depend on its speed?", answer: "No. ν = qB/2πm." },
      ],
      pyqExampleId: "1881df06-267d-48b9-bac5-3085d7293f62",
      traps: [
        {
          title: "Zero only for a charge at rest",
          body: "The magnetic force is also zero for a MOVING charge whose velocity is along or against B. A true or false item may test either case.",
        },
        {
          title: "The angle taken with the force",
          body: "In qvB sin θ, θ is the angle between v and B. The force itself is always at 90° to both.",
        },
        {
          title: "The field speeds the charge up",
          body: "A magnetic force only turns the path. The speed, and so the kinetic energy, stays the same.",
        },
      ],
    },
  ],
};
