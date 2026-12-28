import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 13 Oscillations. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Oscillations",
  chapterSlug: "oscillations",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 13",
  keyPoints: [
    {
      term: "Periodic and oscillatory",
      text: "A motion that repeats itself at regular intervals of time is **periodic**. To and fro motion about an equilibrium position is **oscillatory**. Every oscillatory motion is periodic, but circular motion is periodic and not oscillatory.",
    },
    {
      term: "Period and frequency",
      text: "The **period** T is the smallest interval after which the motion repeats. Frequency ν = 1/T, in hertz (1 Hz = 1 oscillation per second); it need not be an integer. Angular frequency ω = 2π/T.",
    },
    {
      term: "Displacement",
      text: "Any physical quantity that changes with time in a periodic motion: the distance of a block from equilibrium, a pendulum's angle from the vertical, a capacitor's voltage. It can be positive or negative.",
    },
    {
      term: "Simple harmonic motion",
      text: "SHM is not any periodic motion but one in which displacement is a **sinusoidal function of time**: x(t) = A cos(ωt + φ). It arises when the force is proportional to the displacement from the mean position.",
    },
    {
      term: "Amplitude and phase",
      text: "Amplitude A is the magnitude of the maximum displacement. **(ωt + φ)** is the phase, which fixes the state of motion at time t; φ, its value at t = 0, is the **phase constant**.",
    },
    {
      term: "SHM and circular motion",
      text: "If a particle moves uniformly on a circle, its **projection on a diameter** executes SHM. The particle and circle are called the reference particle and the reference circle.",
    },
    {
      term: "Velocity and acceleration",
      text: "Speed is maximum at x = 0 and zero at the extremes. Displacement, velocity and acceleration have the same period; with respect to displacement, velocity differs in phase by π/2 and acceleration by π. Acceleration a = −ω²x.",
    },
    {
      term: "Force law",
      text: "F = −kx with k = mω². The force always points towards the mean position, the **restoring force**. A particle under such a force is a **linear harmonic oscillator**; extra x², x³ terms make it non-linear.",
    },
    {
      term: "Energy in SHM",
      text: "K = ½mω²A² sin²(ωt + φ) and U = ½kA² cos²(ωt + φ) each repeat with period **T/2**. At x = 0 the energy is all kinetic; at x = ±A it is all potential. Total E = ½kA² stays constant.",
    },
    {
      term: "Simple pendulum",
      text: "A small bob of mass m on an inextensible massless string of length L. The tangential force mg sin θ gives the restoring torque. For small θ (sin θ ≈ θ, good up to about 20°) the motion is SHM and T = 2π√(L/g).",
    },
    {
      term: "Damping",
      text: "Real oscillating bodies eventually come to rest because of **damping** by friction and other dissipative causes. An external periodic agency can keep them oscillating.",
    },
  ],
  formulas: [
    {
      label: "SHM displacement",
      latex: "x(t) = A\\cos(\\omega t + \\phi)",
      symbols: [
        { symbol: "A", meaning: "amplitude" },
        { symbol: "\\phi", meaning: "phase constant" },
      ],
    },
    { label: "Period and frequency", latex: "T = \\frac{2\\pi}{\\omega} = \\frac{1}{\\nu}" },
    { label: "Velocity", latex: "v(t) = -\\omega A\\sin(\\omega t + \\phi)" },
    { label: "Acceleration", latex: "a(t) = -\\omega^2 A\\cos(\\omega t + \\phi) = -\\omega^2 x" },
    { label: "Force law", latex: "F = -kx, \\quad k = m\\omega^2" },
    { label: "Spring-mass period", latex: "T = 2\\pi\\sqrt{\\frac{m}{k}}" },
    { label: "Kinetic energy", latex: "K = \\frac{1}{2} k A^2 \\sin^2(\\omega t + \\phi)" },
    { label: "Potential energy", latex: "U = \\frac{1}{2} k x^2 = \\frac{1}{2} k A^2 \\cos^2(\\omega t + \\phi)" },
    { label: "Total energy", latex: "E = \\frac{1}{2} k A^2" },
    {
      label: "Simple pendulum",
      latex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
      symbols: [{ symbol: "L", meaning: "length of the string" }],
    },
    {
      label: "Sum of sine and cosine",
      latex: "A\\sin\\omega t + B\\cos\\omega t = D\\sin(\\omega t + \\phi), \\quad D = \\sqrt{A^2 + B^2}",
    },
  ],
  derivations: [
    {
      title: "Velocity and acceleration from the reference circle",
      steps: [
        "The reference particle moves on a circle of radius A with angular speed ω; its x-projection is x = A cos(ωt + φ).",
        "Its speed is ωA, along the tangent; the x-projection of this velocity is v = −ωA sin(ωt + φ).",
        "Its centripetal acceleration ω²A points to the centre; the x-projection is a = −ω²A cos(ωt + φ) = −ω²x.",
      ],
    },
    {
      title: "Total energy of a harmonic oscillator",
      steps: [
        "U = ½kx² = ½kA² cos²(ωt + φ).",
        "K = ½mv² = ½mω²A² sin²(ωt + φ) = ½kA² sin²(ωt + φ), using k = mω².",
        "E = U + K = ½kA² [cos² + sin²] = ½kA², independent of time.",
      ],
    },
    {
      title: "Period of a simple pendulum",
      steps: [
        "Restoring torque about the support τ = −L(mg sin θ).",
        "τ = Iα gives α = −(mgL/I) sin θ.",
        "For small θ, sin θ ≈ θ, so α = −(mgL/I)θ: SHM with ω² = mgL/I.",
        "With I = mL² for a massless string, T = 2π√(I/mgL) = 2π√(L/g).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Reference circle",
      labels: [
        "Particle P moving uniformly on a circle of radius A",
        "Angle ωt + φ with the x-axis",
        "Projection P′ on the x-axis executes SHM",
      ],
    },
    {
      title: "x, v and a against time",
      labels: [
        "All three sinusoidal with the same period T",
        "Velocity curve differs in phase by π/2 from displacement",
        "Acceleration curve a phase π from displacement",
      ],
    },
    {
      title: "Energy in SHM",
      labels: [
        "K and U against time, each with period T/2",
        "K and U against x: K peaks at x = 0, U at x = ±A",
        "Total energy a horizontal line",
      ],
    },
    {
      title: "Forces on a simple pendulum bob",
      labels: [
        "Tension T along the string",
        "mg cos θ along the string, mg sin θ perpendicular to it",
        "T − mg cos θ gives the centripetal force",
        "mg sin θ gives the restoring torque",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Any periodic motion is SHM",
      body: "SHM needs displacement to be a **sinusoidal** function of time (force ∝ −x). Circular motion is periodic but not even oscillatory.",
    },
    {
      title: "Period of the energies",
      body: "K and U repeat with period **T/2**, not T; each peaks twice per oscillation.",
    },
    {
      title: "Pendulum at large angles",
      body: "T = 2π√(L/g) holds only for **small** angles, where sin θ ≈ θ in radians. The bob's mass cancels out of the formula.",
    },
    {
      title: "Sign of the restoring force",
      body: "F = −kx: the minus sign means the force points towards the mean position, opposite to the displacement.",
    },
    {
      title: "Two springs on one block",
      body: "With identical springs on both sides of a block, the net force is −2kx, so T = 2π√(m/2k), not 2π√(m/k).",
    },
  ],
};

export default sheet;
