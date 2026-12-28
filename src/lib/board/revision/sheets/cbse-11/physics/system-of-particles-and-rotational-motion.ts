import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 6 System of Particles and Rotational Motion.
 * Checked against the NCERT text (the book's own wording, trimmed). Class 11
 * has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "System of Particles and Rotational Motion",
  chapterSlug: "system-of-particles-and-rotational-motion",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 6",
  keyPoints: [
    {
      term: "Rigid body motion",
      text: "A **rigid body** has a definite, unchanging shape (an ideal: real bodies deform). In **pure translation** all particles have the **same velocity** at any instant. A body fixed along a line can only **rotate**: every particle moves in a circle centred on the axis. A free body's motion is translation, or translation plus rotation.",
    },
    {
      term: "Centre of mass",
      text: "**R = Σmᵢrᵢ / M**. For two particles it lies on the line joining them, nearer the heavier. For uniform symmetric bodies (rod, ring, disc, sphere, cube) it is the **geometric centre**. It need not lie inside the body (a ring).",
    },
    {
      term: "Motion of the centre of mass",
      text: "**M A_cm = F_ext**: the centre of mass moves as if all the mass were there and all external forces acted there. **Internal forces** do not affect it: after an explosion, or the decay of a nucleus, the centre of mass keeps its old path.",
    },
    {
      term: "Momentum of a system",
      text: "**P = M V_cm**, and dP/dt = F_ext. If the **total external force is zero**, the total linear momentum is conserved and the centre of mass moves with **constant velocity**.",
    },
    {
      term: "Vector (cross) product",
      text: "**c = a × b**, |c| = ab sin θ, **perpendicular** to the plane of a and b, direction by the **right-hand (screw) rule**. It is **not commutative**: a × b = -b × a. a × a = 0; î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.",
    },
    {
      term: "Angular velocity",
      text: "**ω = dθ/dt**, a vector **along the axis** (right-hand rule). Every particle of a rotating rigid body has the same ω; a particle at distance r from the axis has **v = ωr** (v = ω × r). Angular acceleration **α = dω/dt**.",
    },
    {
      term: "Torque",
      text: "**Moment of force τ = r × F**, |τ| = rF sin θ = F × perpendicular distance of its line of action. A vector, unit N m. A **couple** (equal, opposite forces with different lines of action) produces **rotation without translation**; its moment is the same about any point.",
    },
    {
      term: "Angular momentum",
      text: "**l = r × p**. **dl/dt = τ**: the rate of change of angular momentum equals the torque. For a system, dL/dt = τ_ext. **When the total external torque is zero, the total angular momentum is conserved.**",
    },
    {
      term: "Equilibrium of a rigid body",
      text: "**Translational:** total external force = 0. **Rotational:** total external torque = 0. A body can have one without the other. **Principle of moments** (lever): load × load arm = effort × effort arm, d₁F₁ = d₂F₂; **mechanical advantage** = F₁/F₂.",
    },
    {
      term: "Centre of gravity",
      text: "The point where the total **gravitational torque is zero**; a body balances there. It **coincides with the centre of mass** in uniform gravity, but not for a body so large that g varies over it. An irregular lamina's CG is found by **suspending** it from two points.",
    },
    {
      term: "Moment of inertia",
      text: "**I = Σmᵢrᵢ²**, the **rotational analogue of mass**: it resists change in rotation. Unlike mass it **depends on the axis** (its position and orientation) and on how mass is distributed. **Radius of gyration k:** I = Mk². A **flywheel** has large I and smooths out changes in speed.",
    },
    {
      term: "Standard moments of inertia",
      text: "Ring, axis ⊥ through centre: **MR²**; ring, diameter: MR²/2. Disc, ⊥ axis: **MR²/2**; disc, diameter: MR²/4. Rod about ⊥ axis at mid-point: **ML²/12**. Hollow cylinder, own axis: MR²; solid cylinder: MR²/2. Solid sphere, diameter: **2MR²/5**.",
    },
    {
      term: "Rotational kinematics and dynamics",
      text: "For constant α: **ω = ω₀ + αt**, **θ = ω₀t + ½αt²**, **ω² = ω₀² + 2αθ**. **τ = Iα** (Newton's second law for rotation). Rotational KE **½Iω²**; work by a torque **τθ**; power **P = τω**.",
    },
    {
      term: "Angular momentum about a fixed axis",
      text: "**L = Iω**. With no external torque, **Iω = constant**. On a **swivel chair**, stretching the arms **increases I** so ω **decreases**; folding them speeds you up again.",
    },
  ],
  formulas: [
    { label: "Centre of mass", latex: "\\mathbf{R}_{cm} = \\frac{\\sum m_i\\mathbf{r}_i}{M}" },
    { label: "Motion of CM", latex: "M\\mathbf{A}_{cm} = \\mathbf{F}_{ext},\\quad \\mathbf{P} = M\\mathbf{V}_{cm}" },
    { label: "Vector product", latex: "|\\mathbf{a}\\times\\mathbf{b}| = ab\\sin\\theta" },
    { label: "Linear and angular velocity", latex: "v = \\omega r" },
    { label: "Torque", latex: "\\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F},\\quad \\tau = rF\\sin\\theta" },
    { label: "Angular momentum", latex: "\\mathbf{l} = \\mathbf{r}\\times\\mathbf{p},\\quad \\frac{d\\mathbf{l}}{dt} = \\boldsymbol{\\tau}" },
    { label: "Moment of inertia", latex: "I = \\sum m_i r_i^2 = Mk^2" },
    { label: "Rotational kinetic energy", latex: "K = \\tfrac{1}{2}I\\omega^2" },
    { label: "Second law for rotation", latex: "\\tau = I\\alpha" },
    { label: "Rotational kinematics", latex: "\\omega = \\omega_0 + \\alpha t,\\quad \\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2,\\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta" },
    { label: "Power in rotation", latex: "P = \\tau\\omega" },
    { label: "Angular momentum about an axis", latex: "L = I\\omega,\\quad I_1\\omega_1 = I_2\\omega_2\\ (\\tau_{ext} = 0)" },
    { label: "Principle of moments", latex: "d_1F_1 = d_2F_2,\\quad \\text{M.A.} = \\frac{F_1}{F_2}" },
  ],
  derivations: [
    {
      title: "Rotational KE and moment of inertia",
      steps: [
        "Particle \\(i\\) at distance \\(r_i\\) has speed \\(v_i = \\omega r_i\\).",
        "\\(K = \\sum \\tfrac{1}{2}m_i v_i^2 = \\tfrac{1}{2}\\omega^2 \\sum m_i r_i^2\\).",
        "Define \\(I = \\sum m_i r_i^2\\), so \\(K = \\tfrac{1}{2}I\\omega^2\\), the analogue of \\(\\tfrac{1}{2}mv^2\\).",
      ],
    },
    {
      title: "Rate of change of angular momentum is torque",
      steps: [
        "\\(\\frac{d\\mathbf{l}}{dt} = \\frac{d}{dt}(\\mathbf{r}\\times\\mathbf{p}) = \\frac{d\\mathbf{r}}{dt}\\times\\mathbf{p} + \\mathbf{r}\\times\\frac{d\\mathbf{p}}{dt}\\).",
        "\\(\\frac{d\\mathbf{r}}{dt}\\times\\mathbf{p} = \\mathbf{v}\\times m\\mathbf{v} = 0\\), and \\(\\frac{d\\mathbf{p}}{dt} = \\mathbf{F}\\).",
        "So \\(\\frac{d\\mathbf{l}}{dt} = \\mathbf{r}\\times\\mathbf{F} = \\boldsymbol{\\tau}\\).",
      ],
    },
    {
      title: "Moment of inertia of a rod from two point masses",
      steps: [
        "Model a rod of mass \\(M\\), length \\(l\\) as two masses \\(M/2\\) at its ends, axis through the centre perpendicular to it.",
        "\\(I = \\frac{M}{2}\\left(\\frac{l}{2}\\right)^2 + \\frac{M}{2}\\left(\\frac{l}{2}\\right)^2 = \\frac{Ml^2}{4}\\).",
        "A real uniform rod spreads its mass along its length, giving the smaller \\(Ml^2/12\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Rotation about a fixed axis",
      labels: ["axis of rotation (z)", "particles P1, P2 move in circles", "centres C1, C2 on the axis"],
    },
    {
      title: "Right-hand rule for a × b",
      labels: ["a and b in a plane", "fingers curl from a to b", "thumb gives c = a × b"],
    },
    {
      title: "Lever and principle of moments",
      labels: ["fulcrum", "load F1 at d1", "effort F2 at d2", "reaction R at fulcrum"],
    },
    {
      title: "Conservation of angular momentum",
      labels: ["girl on a swivel chair", "arms stretched: I up, ω down", "arms folded: I down, ω up"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Moment of inertia is fixed",
      body: "I changes with the axis. A disc has MR²/2 about its axis but MR²/4 about a diameter.",
    },
    {
      title: "Cross product order",
      body: "a × b = -b × a. τ = r × F, not F × r.",
    },
    {
      title: "Centre of mass inside the body",
      body: "The centre of mass of a ring or a hollow sphere is at the centre, where there is no mass.",
    },
    {
      title: "Translational equilibrium is enough",
      body: "A couple gives zero net force but non-zero torque: the body rotates. Check both force and torque.",
    },
  ],
};

export default sheet;
