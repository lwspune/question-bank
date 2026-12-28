import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 5 Work, Energy and Power. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Work, Energy and Power",
  chapterSlug: "work-energy-and-power",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 5",
  keyPoints: [
    {
      term: "Scalar (dot) product",
      text: "**A·B = AB cos θ**: a scalar with no direction. It is **commutative** and **distributive**. î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0, so **A·B = AₓBₓ + AᵧBᵧ + A_zB_z**.",
    },
    {
      term: "Work",
      text: "Work by a constant force: **W = F·d = Fd cos θ**. It is **positive** when the force has a component along the displacement, **negative** against it (friction, gravity on a rising body), **zero** when F ⊥ d or d = 0. Unit **joule** (1 J = 1 N m); dimensions [M L² T-2].",
    },
    {
      term: "Kinetic energy",
      text: "**K = ½mv²**, a scalar, always positive. It measures the work a body can do because of its motion.",
    },
    {
      term: "Work-energy theorem",
      text: "**The change in kinetic energy equals the work done by the net force: Kf - Ki = W.** It holds for a variable force too (W = ∫F dx). Unlike Newton's second law it is a **scalar** statement.",
    },
    {
      term: "Variable force",
      text: "For a force that varies with position, **W = ∫ F(x) dx** from xᵢ to xf, which is the **area under the F-x graph** between those points.",
    },
    {
      term: "Potential energy",
      text: "**Stored energy** due to position or configuration (a stretched bow-string). Defined only for **conservative forces**: F = -dV/dx and ΔV = -W. Gravitational PE near the earth's surface is **V = mgh**.",
    },
    {
      term: "Conservative forces",
      text: "A force is **conservative** if the work it does depends **only on the end points**, not the path; equivalently, the work over a **closed path is zero**. Gravity and spring force are conservative; **friction is not**.",
    },
    {
      term: "Conservation of mechanical energy",
      text: "**The total mechanical energy of a system is conserved if the forces doing work on it are conservative.** K and V change from point to point but **K + V = constant**. A ball dropped from height H: PE turns into KE, v = √(2gH) at the ground.",
    },
    {
      term: "Spring",
      text: "**Hooke's law: Fₛ = -kx**, k the **spring constant** (N m-1). Work done stretching it by x is ½kx², stored as **elastic potential energy V = ½kx²**. A block on a spring has parabolic V and K curves whose sum is constant.",
    },
    {
      term: "Power",
      text: "**Power** = time rate of doing work or transferring energy. Average **P = W/t**; instantaneous **P = dW/dt = F·v**. Unit **watt** (1 W = 1 J s-1); **1 hp = 746 W**. Energy is billed in **kWh: 1 kWh = 3.6 × 10⁶ J**.",
    },
    {
      term: "Collisions",
      text: "In **all collisions total linear momentum is conserved**. **Elastic:** total KE also conserved. **Inelastic:** some KE turns into other forms. **Completely inelastic:** the bodies **stick together** and move as one, with the largest KE loss.",
    },
    {
      term: "Elastic collision in one dimension",
      text: "If **m₁ = m₂** and m₂ is at rest, the first body **stops** and the second moves off with its velocity (they **exchange velocities**). A neutron loses most of its KE hitting a **light** nucleus (deuterium, carbon), which is why light nuclei are used to slow neutrons.",
    },
    {
      term: "Collision in two dimensions",
      text: "Momentum is conserved along x and along y separately. When two **equal masses** make a **glancing elastic collision** with one at rest, they move off **at right angles** to each other.",
    },
  ],
  formulas: [
    { label: "Scalar product", latex: "\\mathbf{A}\\cdot\\mathbf{B} = AB\\cos\\theta = A_xB_x + A_yB_y + A_zB_z" },
    { label: "Work by a constant force", latex: "W = \\mathbf{F}\\cdot\\mathbf{d} = Fd\\cos\\theta" },
    { label: "Work by a variable force", latex: "W = \\int_{x_i}^{x_f} F(x)\\,dx" },
    { label: "Kinetic energy", latex: "K = \\tfrac{1}{2}mv^2 = \\frac{p^2}{2m}" },
    { label: "Work-energy theorem", latex: "K_f - K_i = W_{net}" },
    { label: "Force from potential energy", latex: "F(x) = -\\frac{dV}{dx}" },
    { label: "Gravitational PE", latex: "V = mgh" },
    { label: "Spring", latex: "F_s = -kx,\\quad V = \\tfrac{1}{2}kx^2" },
    { label: "Power", latex: "P_{av} = \\frac{W}{t},\\quad P = \\frac{dW}{dt} = \\mathbf{F}\\cdot\\mathbf{v}" },
    { label: "Units of power and energy", latex: "1\\ \\text{hp} = 746\\ \\text{W},\\quad 1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}" },
    {
      label: "Completely inelastic collision",
      latex: "v_f = \\frac{m_1 v_{1i}}{m_1 + m_2}\\quad (m_2\\ \\text{at rest})",
    },
    {
      label: "Elastic collision (m2 at rest)",
      latex: "v_{1f} = \\frac{(m_1 - m_2)v_{1i}}{m_1 + m_2},\\quad v_{2f} = \\frac{2m_1 v_{1i}}{m_1 + m_2}",
    },
  ],
  derivations: [
    {
      title: "Work-energy theorem for a variable force",
      steps: [
        "\\(\\frac{dK}{dt} = \\frac{d}{dt}\\left(\\tfrac{1}{2}mv^2\\right) = m\\frac{dv}{dt}v = Fv = F\\frac{dx}{dt}\\).",
        "So \\(dK = F\\,dx\\).",
        "Integrate from \\(x_i\\) to \\(x_f\\): \\(K_f - K_i = \\int_{x_i}^{x_f} F\\,dx = W\\).",
      ],
    },
    {
      title: "Elastic potential energy ½kx²",
      steps: [
        "Spring force \\(F_s = -kx\\); the applied force is \\(+kx\\).",
        "Work done stretching from 0 to \\(x\\): \\(W = \\int_0^x kx\\,dx = \\tfrac{1}{2}kx^2\\).",
        "This work is stored: \\(V(x) = \\tfrac{1}{2}kx^2\\).",
      ],
    },
    {
      title: "Velocities after a 1-D elastic collision",
      steps: [
        "Momentum: \\(m_1 v_{1i} = m_1 v_{1f} + m_2 v_{2f}\\).",
        "Kinetic energy: \\(m_1 v_{1i}^2 = m_1 v_{1f}^2 + m_2 v_{2f}^2\\).",
        "Solve: \\(v_{1f} = \\frac{(m_1 - m_2)v_{1i}}{m_1 + m_2}\\), \\(v_{2f} = \\frac{2m_1 v_{1i}}{m_1 + m_2}\\).",
        "If \\(m_1 = m_2\\): \\(v_{1f} = 0\\), \\(v_{2f} = v_{1i}\\): the velocities are exchanged.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Work as area under the F-x graph",
      labels: ["F(x) curve", "strip F Δx", "area from xᵢ to xf = work"],
    },
    {
      title: "Ball dropped from height H",
      labels: ["at top: V = mgH, K = 0", "midway: V + K = mgH", "at ground: K = mgH"],
    },
    {
      title: "Potential and kinetic energy of a spring",
      labels: ["parabola V = ½kx²", "K curve inverted", "turning points at ±xm", "total E constant"],
    },
    {
      title: "Collision of two masses",
      labels: ["before: m₁ at v₁ᵢ, m₂ at rest", "after: v₁f and v₂f", "momentum conserved"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Work by a centripetal force",
      body: "Force perpendicular to displacement does no work: the string of a whirled stone does zero work.",
    },
    {
      title: "Negative work",
      body: "Work is a scalar but it has a sign. Friction does negative work; it does not mean the energy is negative.",
    },
    {
      title: "Momentum in an inelastic collision",
      body: "Kinetic energy is lost, but total momentum is still conserved in every collision.",
    },
    {
      title: "kWh is energy",
      body: "The kilowatt hour is a unit of energy, not power: 1 kWh = 3.6 × 10⁶ J.",
    },
  ],
};

export default sheet;
