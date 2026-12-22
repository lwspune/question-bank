import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force and Motion in a Magnetic Field",
  title: "Magnetic Force and Motion in a Magnetic Field",
  oneLineDefinition:
    "A charge q moving with velocity v through a magnetic field B feels the force qvB sin θ, at right angles to both v and B; it is zero along the field, it bends a charge moving across the field into a circle, and a charge entering at an angle follows a helix whose step along B is the pitch.",
  whyItMatters:
    "2 questions, both Section A multiple choice items. Rajasthan asked the force on a charge moving parallel to the field lines (zero, 2025) and the name of the distance a charge moves along the field in one turn of its helix (the pitch, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmc-lorentz",
      name: "Magnetic force on a moving charge",
      intuition:
        "A magnetic field ignores a charge that sits still or slides along its lines. It acts only on the part of the motion that cuts across the lines, and it always shoves the charge sideways, never forwards or backwards.",
      definition:
        "- **Lorentz force:** in an electric field E and a magnetic field B together, a charge q moving with velocity v feels \\(\\vec{F} = q[\\vec{E} + \\vec{v} \\times \\vec{B}]\\).\n" +
        "- **Magnetic part alone:** \\(\\vec{F} = q(\\vec{v} \\times \\vec{B})\\), size \\(F = qvB\\sin\\theta\\), where θ is the angle between v and B.\n" +
        "- **Direction:** perpendicular to the plane holding v and B, by the screw rule or right-hand rule for a cross product. For a negative charge it is reversed.\n" +
        "- **Zero force:** when v = 0 (charge at rest) and when v is along or opposite to B (θ = 0° or 180°, sin θ = 0).\n" +
        "- **Largest force:** qvB, when v is at right angles to B.\n" +
        "- **No work done:** the force is always perpendicular to v, so the speed and kinetic energy of the charge stay the same.\n" +
        "- **On a wire:** a straight wire of length l with current I feels \\(\\vec{F} = I\\vec{l} \\times \\vec{B}\\), size \\(IlB\\sin\\theta\\).",
      formula: {
        label: "Magnetic force on a charge and on a wire",
        latex: "F = qvB\\sin\\theta, \\qquad \\vec{F} = q(\\vec{v} \\times \\vec{B}), \\qquad F = IlB\\sin\\theta",
        symbols: [
          { symbol: "\\(\\theta\\)", meaning: "angle between the velocity (or the wire) and the field" },
          { symbol: "\\(B\\)", meaning: "magnetic field, in tesla" },
        ],
      },
      authoredExample: {
        prompt: "A particle with charge \\(4\\ \\mu\\text{C}\\) moves at \\(7 \\times 10^4\\) m/s in a direction making 60° with a uniform magnetic field of 0.3 T. Find the magnetic force on it.",
        steps: [
          "Given: \\(q = 4 \\times 10^{-6}\\) C, \\(v = 7 \\times 10^4\\) m/s, \\(B = 0.3\\) T, \\(\\theta = 60^\\circ\\).",
          "Formula: \\(F = qvB\\sin\\theta\\).",
          "Substitution: \\(F = 4 \\times 10^{-6} \\times 7 \\times 10^4 \\times 0.3 \\times 0.866\\).",
          "\\(F = 0.084 \\times 0.866 = 7.3 \\times 10^{-2}\\) N, perpendicular to both v and B.",
        ],
        answer: "about 7.3 × 10⁻² N",
      },
      selfCheckExample: {
        prompt: "An electron moves at \\(5 \\times 10^5\\) m/s at right angles to a field of 0.6 T. Find the size of the magnetic force on it, and say what happens to its kinetic energy. (\\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "\\(\\theta = 90^\\circ\\), so \\(F = evB = 1.6 \\times 10^{-19} \\times 5 \\times 10^5 \\times 0.6\\).",
          "\\(F = 4.8 \\times 10^{-14}\\) N.",
          "The force is perpendicular to the velocity, so it does no work and the kinetic energy does not change.",
        ],
        answer: "4.8 × 10⁻¹⁴ N; kinetic energy unchanged",
      },
      practiceSet: [
        { prompt: "A proton moves exactly opposite to the direction of a uniform magnetic field. What magnetic force acts on it?", answer: "Zero, since θ = 180° and sin 180° = 0" },
        { prompt: "For a fixed speed, in which direction must a charge move to feel the largest magnetic force?", answer: "At right angles to the magnetic field" },
        { prompt: "A straight wire 0.15 m long carries 6 A at right angles to a field of 0.5 T. Find the force on it.", answer: "F = IlB = 6 × 0.15 × 0.5 = 0.45 N" },
      ],
      pyqExampleId: "6e065882-6614-478f-a3f0-82369f1e7c50",
      traps: [
        {
          title: "qvB picked for motion along the field",
          body: "qvB is the force only when v is at right angles to B. Along the field lines θ = 0°, so the force is zero. A hurried student picks qvB in the MCQ.",
        },
        {
          title: "The angle measured from the wrong line",
          body: "In qvB sin θ, θ is the angle between v and B. It is never the angle between the force and anything: the force is always at 90° to both v and B.",
        },
        {
          title: "Kinetic energy raised by the field",
          body: "A magnetic force only turns the path of a charge. It does no work, so the speed and kinetic energy stay as they were.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-helix",
      name: "Circular and helical paths, and the pitch",
      intuition:
        "Split the velocity into a part along B and a part across B. The field does nothing to the part along it, so that part carries the charge forward steadily. The part across B is turned round and round in a circle. Put the two together and the charge winds forward like a coiled spring.",
      definition:
        "- **v at right angles to B:** the force qvB acts as the centripetal force, \\(qvB = \\dfrac{mv^2}{r}\\), so the path is a circle of radius \\(r = \\dfrac{mv}{qB}\\).\n" +
        "- **Time for one turn:** \\(T = \\dfrac{2\\pi m}{qB}\\), and frequency \\(\\nu = \\dfrac{qB}{2\\pi m}\\). Neither depends on the speed or the radius.\n" +
        "- **v at an angle θ to B:** split v into \\(v_{\\parallel} = v\\cos\\theta\\) (along B) and \\(v_{\\perp} = v\\sin\\theta\\) (across B). The perpendicular part gives a circle of radius \\(\\dfrac{mv_{\\perp}}{qB}\\); the parallel part carries the circle forward. The path is a **helix**.\n" +
        "- **Pitch:** the distance moved along the magnetic field in one rotation, \\(p = v_{\\parallel}T = \\dfrac{2\\pi m v_{\\parallel}}{qB}\\).\n" +
        "- **v along B:** no force, so the path is a straight line.",
      formula: {
        label: "Radius, period and pitch",
        latex: "r = \\frac{mv_{\\perp}}{qB}, \\qquad T = \\frac{2\\pi m}{qB}, \\qquad p = v_{\\parallel}T = \\frac{2\\pi m v_{\\parallel}}{qB}",
        symbols: [
          { symbol: "\\(v_{\\parallel}\\)", meaning: "part of the velocity along the field, v cos θ" },
          { symbol: "\\(v_{\\perp}\\)", meaning: "part of the velocity across the field, v sin θ" },
          { symbol: "\\(p\\)", meaning: "pitch, distance moved along the field in one rotation" },
        ],
      },
      authoredExample: {
        prompt: "A proton enters a uniform field of 0.5 T with speed \\(3 \\times 10^5\\) m/s at 60° to the field. Find the time for one rotation, the radius of its helix and its pitch. (\\(m = 1.67 \\times 10^{-27}\\) kg, \\(q = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "Given: \\(v_{\\parallel} = v\\cos 60^\\circ = 1.5 \\times 10^5\\) m/s, \\(v_{\\perp} = v\\sin 60^\\circ = 2.6 \\times 10^5\\) m/s.",
          "Period: \\(T = \\dfrac{2\\pi m}{qB} = \\dfrac{2\\pi \\times 1.67 \\times 10^{-27}}{1.6 \\times 10^{-19} \\times 0.5} = 1.31 \\times 10^{-7}\\) s.",
          "Radius: \\(r = \\dfrac{mv_{\\perp}}{qB} = \\dfrac{1.67 \\times 10^{-27} \\times 2.6 \\times 10^5}{8 \\times 10^{-20}} = 5.4 \\times 10^{-3}\\) m.",
          "Pitch: \\(p = v_{\\parallel}T = 1.5 \\times 10^5 \\times 1.31 \\times 10^{-7} = 1.97 \\times 10^{-2}\\) m.",
        ],
        answer: "T ≈ 1.31 × 10⁻⁷ s, r ≈ 5.4 mm, pitch ≈ 1.97 cm",
      },
      selfCheckExample: {
        prompt: "Find the frequency with which an electron goes round in a uniform magnetic field of \\(1.8 \\times 10^{-3}\\) T. Would it change if the electron moved faster? (\\(m = 9.1 \\times 10^{-31}\\) kg, \\(e = 1.6 \\times 10^{-19}\\) C)",
        steps: [
          "\\(\\nu = \\dfrac{eB}{2\\pi m} = \\dfrac{1.6 \\times 10^{-19} \\times 1.8 \\times 10^{-3}}{2\\pi \\times 9.1 \\times 10^{-31}}\\).",
          "\\(\\nu = \\dfrac{2.88 \\times 10^{-22}}{5.72 \\times 10^{-30}} = 5.0 \\times 10^7\\) Hz.",
          "ν has no v in it, so a faster electron goes round a bigger circle in the same time.",
        ],
        answer: "about 5.0 × 10⁷ Hz; it does not depend on the speed",
      },
      practiceSet: [
        { prompt: "What is the path of a charged particle that enters a uniform magnetic field at right angles to it?", answer: "A circle, in the plane at right angles to the field" },
        { prompt: "The magnetic field acting on a charge moving in a circle is doubled. What happens to the radius of the circle?", answer: "It is halved, since r = mv/qB" },
        { prompt: "Which part of the velocity decides the pitch of a helix: the part along the field or the part across it?", answer: "The part along the field, since p = v∥T" },
      ],
      pyqExampleId: "c096bbb0-6bfc-4807-a159-bf5771412c4a",
      traps: [
        {
          title: "Pitch confused with the radius",
          body: "The radius is the size of each turn, across the field. The pitch is the step forward ALONG the field in one turn. The MCQ lists radius of helix as a wrong option.",
        },
        {
          title: "Full speed used for the pitch",
          body: "Only v cos θ, the part along B, carries the charge forward. Using the full v for the pitch, or v cos θ for the radius, swaps the two parts.",
        },
        {
          title: "A faster charge takes longer per turn",
          body: "T = 2πm/qB has no v in it. A faster charge moves on a bigger circle and still takes the same time for one rotation.",
        },
      ],
    },
  ],
};
