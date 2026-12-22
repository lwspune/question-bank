import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force and Motion in a Magnetic Field",
  title: "Magnetic Force and Motion in a Magnetic Field",
  oneLineDefinition:
    "A charge q moving with velocity v through electric and magnetic fields feels the Lorentz force q(E + v × B); the magnetic part qvB sin θ is largest across the field, zero along it, and bends a charge moving across a uniform field into a circle of radius mv/qB.",
  whyItMatters:
    "4 questions. Three are short written answers: when the force on a moving charge is largest and when it is least (2 marks, 2024), the Lorentz force with every term explained (2 marks, 2025), and the radius of the circle a charge traces across a uniform field (2 marks, 2026 Exam 2). The fourth is a 2026 Exam 1 MCQ on the shape of that path.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-lorentz-force",
      name: "The Lorentz force and when it is largest",
      intuition:
        "An electric field pushes on any charge, moving or not. A magnetic field is choosier: it only pushes a charge that moves, and only the part of the motion that cuts across the field lines counts. Run along the lines and the field ignores you; run straight across them and it pushes hardest.",
      definition:
        "- **Lorentz force:** a point charge q with velocity \\(\\vec{v}\\), where the electric field is \\(\\vec{E}\\) and the magnetic field is \\(\\vec{B}\\), feels \\(\\vec{F} = q[\\vec{E} + \\vec{v} \\times \\vec{B}] = \\vec{F}_{\\text{electric}} + \\vec{F}_{\\text{magnetic}}\\).\n" +
        "- **Magnetic part:** \\(\\vec{F} = q(\\vec{v} \\times \\vec{B})\\), of size \\(F = qvB\\sin\\theta\\), where θ is the angle between \\(\\vec{v}\\) and \\(\\vec{B}\\).\n" +
        "- **Direction:** at right angles to both \\(\\vec{v}\\) and \\(\\vec{B}\\), by the right-hand rule for a cross product. For a negative charge it is the opposite way.\n" +
        "- **Largest:** \\(F = qvB\\) when the charge moves at right angles to the field (θ = 90°).\n" +
        "- **Zero:** when the charge is at rest, or moves along or against the field (θ = 0° or 180°).\n" +
        "- **Unit of B:** from \\(F = qvB\\), 1 tesla = 1 N s C⁻¹ m⁻¹. The gauss, 10⁻⁴ T, is a smaller non-SI unit.",
      formula: {
        label: "Lorentz force",
        latex: "\\vec{F} = q[\\vec{E} + \\vec{v} \\times \\vec{B}], \\qquad F_{\\text{magnetic}} = qvB\\sin\\theta",
        symbols: [
          { symbol: "\\(q\\)", meaning: "charge of the moving particle" },
          { symbol: "\\(\\vec{v}\\)", meaning: "velocity of the charge at that instant" },
          { symbol: "\\(\\vec{E},\\ \\vec{B}\\)", meaning: "electric and magnetic fields at the position of the charge" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the velocity and the magnetic field" },
        ],
      },
      authoredExample: {
        prompt: "An alpha particle (charge \\(3.2 \\times 10^{-19}\\) C) moves at \\(2 \\times 10^6\\) m/s at 60° to a magnetic field of 0.5 T. Find the magnetic force on it, and the largest force it could feel at this speed.",
        steps: [
          "Given: \\(q = 3.2 \\times 10^{-19}\\) C, \\(v = 2 \\times 10^6\\) m/s, \\(B = 0.5\\) T, \\(\\theta = 60^\\circ\\).",
          "Formula: \\(F = qvB\\sin\\theta\\).",
          "\\(F = 3.2 \\times 10^{-19} \\times 2 \\times 10^6 \\times 0.5 \\times 0.866 = 2.77 \\times 10^{-13}\\) N.",
          "Largest force at θ = 90°: \\(F = qvB = 3.2 \\times 10^{-13}\\) N.",
        ],
        answer: "about 2.8 × 10⁻¹³ N; at most 3.2 × 10⁻¹³ N",
      },
      selfCheckExample: {
        prompt: "An electron moves at \\(4 \\times 10^5\\) m/s exactly along a magnetic field of 0.3 T. What magnetic force acts on it? What force would act if it moved at right angles to the same field? (\\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "Along the field θ = 0°, sin 0° = 0, so the force is zero.",
          "At right angles: \\(F = evB = 1.6 \\times 10^{-19} \\times 4 \\times 10^5 \\times 0.3 = 1.92 \\times 10^{-14}\\) N.",
        ],
        answer: "Zero; 1.92 × 10⁻¹⁴ N",
      },
      practiceSet: [
        { prompt: "A charge moves at 45° to a uniform magnetic field. What fraction of its largest possible magnetic force does it feel?", answer: "sin 45° = 0.71, so about 71% of qvB" },
        { prompt: "Express one tesla in terms of newton, second, coulomb and metre.", answer: "1 T = 1 N s C⁻¹ m⁻¹" },
        { prompt: "A proton and an electron move with the same velocity across the same magnetic field. Compare the forces on them.", answer: "Equal in size (same charge size) but opposite in direction" },
      ],
      pyqExampleId: "6a843753-7b47-40a5-b14f-5288ccf690cd",
      traps: [
        {
          title: "Only the magnetic term for the Lorentz force",
          body: "When the paper asks for the Lorentz force, write the whole expression \\(q[\\vec{E} + \\vec{v} \\times \\vec{B}]\\) and name q, v, E and B. Writing qvB sin θ alone answers a different question.",
        },
        {
          title: "Minimum only at 0°",
          body: "The force is zero both along the field (0°) and against it (180°). In the 2-mark answer give both angles, and say the force is then zero, not just small.",
        },
        {
          title: "The angle measured from the force",
          body: "θ is the angle between the velocity and the field. The force itself is always at 90° to both of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmc-circular-path",
      name: "The circular path of a charge across a uniform field",
      intuition:
        "The magnetic force always points sideways to the motion, like a string tied to a stone you whirl round. A sideways pull of constant size never speeds the stone up or slows it down; it only keeps turning it, so the stone goes round a circle.",
      definition:
        "- **Set up:** a particle of mass m and charge q moves with speed v at right angles to a uniform field B.\n" +
        "- **Force:** \\(F = qvB\\), always at right angles to the velocity, so it does no work and the speed stays the same.\n" +
        "- **This force is the centripetal force:** \\(qvB = \\dfrac{mv^2}{r}\\).\n" +
        "- **Radius:** \\(r = \\dfrac{mv}{qB}\\). A faster or heavier particle swings a wider circle; a stronger field makes it tighter.\n" +
        "- **Angular frequency:** \\(\\omega = \\dfrac{v}{r} = \\dfrac{qB}{m}\\); frequency \\(\\nu = \\dfrac{qB}{2\\pi m}\\); period \\(T = \\dfrac{2\\pi m}{qB}\\). None of them depends on the speed.\n" +
        "- **Velocity partly along B:** the part along B is not affected, so the particle moves along the field while going round it: a **helix**. Its pitch is \\(p = v_{\\parallel} T = \\dfrac{2\\pi m v_{\\parallel}}{qB}\\).\n" +
        "- **Velocity along B:** no force, so the path is a straight line.",
      formula: {
        label: "Radius and period of the circular path",
        latex: "qvB = \\frac{mv^2}{r} \\;\\Rightarrow\\; r = \\frac{mv}{qB}, \\qquad T = \\frac{2\\pi m}{qB}",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass of the particle" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(T\\)", meaning: "time for one full round" },
        ],
      },
      authoredExample: {
        prompt: "An electron moves at \\(3.2 \\times 10^6\\) m/s at right angles to a uniform field of \\(2 \\times 10^{-3}\\) T. Find the radius of its path. (\\(m = 9.1 \\times 10^{-31}\\) kg, \\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "Given: \\(m = 9.1 \\times 10^{-31}\\) kg, \\(v = 3.2 \\times 10^6\\) m/s, \\(q = 1.6 \\times 10^{-19}\\) C, \\(B = 2 \\times 10^{-3}\\) T.",
          "Formula: \\(r = \\dfrac{mv}{qB}\\).",
          "\\(r = \\dfrac{9.1 \\times 10^{-31} \\times 3.2 \\times 10^6}{1.6 \\times 10^{-19} \\times 2 \\times 10^{-3}} = \\dfrac{2.912 \\times 10^{-24}}{3.2 \\times 10^{-22}}\\).",
          "\\(r = 9.1 \\times 10^{-3}\\) m, that is 9.1 mm.",
        ],
        answer: "9.1 mm",
      },
      selfCheckExample: {
        prompt: "A proton goes round a circle in a uniform magnetic field. Its speed is then doubled, the field staying the same. What happens to the radius and to the time for one round?",
        steps: [
          "\\(r = \\dfrac{mv}{qB}\\), so r is proportional to v: the radius doubles.",
          "\\(T = \\dfrac{2\\pi m}{qB}\\) has no v in it, so the time for one round does not change.",
        ],
        answer: "Radius doubles; period unchanged",
      },
      practiceSet: [
        { prompt: "A charged particle is fired along the lines of a uniform magnetic field. What path does it follow?", answer: "A straight line: the force is zero along the field" },
        { prompt: "Write the frequency of revolution of a charge q of mass m in a uniform field B.", answer: "\\(\\nu = \\dfrac{qB}{2\\pi m}\\)" },
        { prompt: "Why does the kinetic energy of a charge moving in a uniform magnetic field stay the same?", answer: "The magnetic force is always at right angles to the velocity, so it does no work" },
      ],
      pyqExampleId: "b5ee9dc0-07f2-44b8-97b3-70f772790983",
      traps: [
        {
          title: "A helix for a perpendicular entry",
          body: "Velocity exactly at right angles to B gives a circle. A helix needs some velocity along B as well. A hurried student picks helix in the MCQ because it sounds more advanced.",
        },
        {
          title: "Radius written upside down",
          body: "The radius is mv/qB, not qB/mv. Check it in words: a heavier, faster particle is harder to turn, so m and v go on top.",
        },
        {
          title: "Skipping the centripetal step",
          body: "For the 2 marks, write qvB = mv²/r first and say the magnetic force supplies the centripetal force. The bare result r = mv/qB is only half the answer.",
        },
      ],
    },
  ],
};
