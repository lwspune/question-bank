import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 4 Laws of Motion. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Laws of Motion",
  chapterSlug: "laws-of-motion",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 4",
  keyPoints: [
    {
      term: "Aristotle and Galileo",
      text: "**Aristotle** held that a force is needed to keep a body in uniform motion: wrong. A force is needed in practice only to **counter friction**. **Galileo**, from motion on inclined planes, reached the **law of inertia**: with no external force a body keeps its state of rest or uniform motion.",
    },
    {
      term: "Newton's first law",
      text: "**Every body continues in its state of rest or of uniform motion in a straight line unless compelled by some external force to act otherwise.** In short: if the net external force is zero, the acceleration is zero. **Inertia** is this resistance to change; mass measures it.",
    },
    {
      term: "Momentum and the second law",
      text: "**Momentum p = mv** (vector). **Second law:** the rate of change of momentum is proportional to the applied force and is in its direction: **F = dp/dt = ma** (k = 1 in SI). **1 N = 1 kg m s-2**. It is a **vector** law, holds for a system with F the total external force, and is **local** (a at an instant depends on F at that instant).",
    },
    {
      term: "Impulse",
      text: "**Impulse = force × time = change in momentum.** Useful when a **large force acts for a short time** (a ball hit by a bat). A cricketer draws the hands back while catching to **increase the time** and reduce the force.",
    },
    {
      term: "Newton's third law",
      text: "**To every action there is always an equal and opposite reaction.** Forces always occur in **pairs between two bodies**; they are simultaneous, with no cause-effect relation. Action and reaction act on **different bodies**, so they never cancel; internal forces within one body do sum to zero.",
    },
    {
      term: "Conservation of momentum",
      text: "**The total momentum of an isolated system of particles is conserved**; it follows from the second and third laws. A fired gun **recoils**: pg = -pb. In any collision the total momentum before equals that after.",
    },
    {
      term: "Equilibrium of a particle",
      text: "A particle is in **equilibrium** when the **net external force is zero**. Two forces must be equal and opposite. Three concurrent forces must form a closed triangle: F₁ + F₂ + F₃ = 0. In components, ΣFₓ = 0, ΣFᵧ = 0, ΣF_z = 0.",
    },
    {
      term: "Common forces",
      text: "**Gravity** acts at a distance; all other common forces in mechanics are **contact forces**: normal reaction, friction, tension, spring force **F = -kx**, viscous force, air resistance. Contact forces arise fundamentally from **electrical forces** between charged constituents.",
    },
    {
      term: "Friction",
      text: "Opposes **impending or actual relative motion** between surfaces in contact; it is the component of contact force along the common tangent. **Static** fₛ ≤ μₛN (self-adjusting up to a limit); **kinetic** fₖ = μₖN. Both are independent of the **area of contact**, and **μₖ < μₛ**.",
    },
    {
      term: "Rolling friction and lubrication",
      text: "For the same weight, **rolling friction** is much smaller than static or sliding friction (by 2 or 3 orders of magnitude). **Ball bearings** and **lubricants** reduce friction and power loss. Friction is also useful: walking and braking depend on it.",
    },
    {
      term: "Circular motion and centripetal force",
      text: "A body moving in a circle needs a net force **mv²/R towards the centre** (the **centripetal force**), supplied by some real force: tension, friction, gravity or a normal reaction. On a **level road**, friction alone supplies it: **vmax = √(μₛRg)**.",
    },
    {
      term: "Banked road",
      text: "Banking at angle θ lets the **normal reaction's horizontal component** help supply the centripetal force, so **vmax is greater** than on a flat road. The **optimum speed vₒ = √(Rg tan θ)** needs no friction and causes little tyre wear. Below vₒ friction acts **up the slope**.",
    },
    {
      term: "Solving problems",
      text: "Isolate a body; draw its **free-body diagram** showing only the forces **on** it; if B pushes A with F, then A pushes B with -F. Apply F = ma along chosen axes; treat connected bodies as a system when the internal forces are not needed.",
    },
  ],
  formulas: [
    { label: "Momentum", latex: "\\mathbf{p} = m\\mathbf{v}" },
    { label: "Second law", latex: "\\mathbf{F} = \\frac{d\\mathbf{p}}{dt} = m\\mathbf{a}" },
    { label: "Impulse", latex: "\\mathbf{J} = \\mathbf{F}\\,\\Delta t = \\Delta \\mathbf{p}" },
    { label: "Third law", latex: "\\mathbf{F}_{AB} = -\\mathbf{F}_{BA}" },
    { label: "Conservation of momentum", latex: "m_1\\mathbf{u}_1 + m_2\\mathbf{u}_2 = m_1\\mathbf{v}_1 + m_2\\mathbf{v}_2" },
    { label: "Friction", latex: "f_s \\le \\mu_s N,\\quad f_k = \\mu_k N" },
    { label: "Spring force", latex: "F = -kx" },
    { label: "Centripetal force", latex: "F_c = \\frac{mv^2}{R}" },
    { label: "Level road", latex: "v_{max} = \\sqrt{\\mu_s R g}" },
    {
      label: "Banked road, maximum speed",
      latex: "v_{max} = \\sqrt{Rg\\,\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}",
    },
    { label: "Banked road, optimum speed", latex: "v_o = \\sqrt{Rg\\tan\\theta}" },
  ],
  derivations: [
    {
      title: "Conservation of momentum from the second and third laws",
      steps: [
        "Bodies A and B interact for time \\(\\Delta t\\): \\(\\mathbf{F}_{AB}\\Delta t = \\Delta\\mathbf{p}_A\\) and \\(\\mathbf{F}_{BA}\\Delta t = \\Delta\\mathbf{p}_B\\).",
        "Third law: \\(\\mathbf{F}_{AB} = -\\mathbf{F}_{BA}\\), so \\(\\Delta\\mathbf{p}_A + \\Delta\\mathbf{p}_B = 0\\).",
        "Total momentum \\(\\mathbf{p}_A + \\mathbf{p}_B\\) is unchanged when no external force acts.",
      ],
    },
    {
      title: "Maximum speed on a level road",
      steps: [
        "Vertical: \\(N = mg\\). Friction supplies the centripetal force: \\(f = mv^2/R\\).",
        "Friction cannot exceed \\(\\mu_s N = \\mu_s mg\\), so \\(mv^2/R \\le \\mu_s mg\\).",
        "\\(v_{max} = \\sqrt{\\mu_s R g}\\), independent of the mass of the car.",
      ],
    },
    {
      title: "Optimum speed on a banked road",
      steps: [
        "With no friction, \\(N\\cos\\theta = mg\\) and \\(N\\sin\\theta = mv^2/R\\).",
        "Divide: \\(\\tan\\theta = \\frac{v^2}{Rg}\\).",
        "\\(v_o = \\sqrt{Rg\\tan\\theta}\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Free-body diagram of a block on a floor",
      labels: ["weight mg downward", "normal force N upward", "applied force", "friction opposing motion"],
    },
    {
      title: "Car on a level road and a banked road",
      labels: ["level: friction towards centre", "banked: N tilted by θ", "N sin θ towards centre", "friction along the slope"],
    },
    {
      title: "Contact forces in mechanics",
      labels: ["normal reaction", "friction", "tension in a string", "spring force"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Action-reaction cancel",
      body: "They act on different bodies, so they never cancel. The weight of a book and the normal force on it are not a third-law pair.",
    },
    {
      title: "Centrifugal force on the free-body diagram",
      body: "In the ground frame there is no outward force. The centripetal force is not a new force; it is the net of real forces.",
    },
    {
      title: "Static friction always equals μₛN",
      body: "Static friction only equals what is needed to stop sliding, up to μₛN. μₛN is its maximum.",
    },
    {
      title: "Force needed for motion",
      body: "A body in uniform motion needs no net force. Force changes motion; it does not maintain it.",
    },
  ],
};

export default sheet;
