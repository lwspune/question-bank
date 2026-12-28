import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 3 Motion in a Plane. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Motion in a Plane",
  chapterSlug: "motion-in-a-plane",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 3",
  keyPoints: [
    {
      term: "Scalars and vectors",
      text: "A **scalar** has magnitude only (distance, mass, temperature, time). A **vector** has magnitude and direction and adds by the triangle law (displacement, velocity, force). **Equal vectors** have the same magnitude and direction. Multiplying by a positive number changes the length, by a negative number also reverses the direction.",
    },
    {
      term: "Graphical addition",
      text: "**Triangle method:** place the tail of B at the head of A; A + B runs from the tail of A to the head of B. **Parallelogram method:** from a common tail, the diagonal is the sum; the two methods are equivalent. Addition is **commutative** (A + B = B + A) and **associative**.",
    },
    {
      term: "Null vector and subtraction",
      text: "A + (-A) = **0**, the **null (zero) vector**: zero magnitude, direction not specified. An object returning to its start has zero displacement. **A - B = A + (-B)**, where -B has the same size as B and the opposite direction.",
    },
    {
      term: "Unit vectors and components",
      text: "A **unit vector** has magnitude 1 and only shows direction: î, ĵ, k̂ along x, y, z, perpendicular to each other. **A = Aₓ î + Aᵧ ĵ**, with **Aₓ = A cos θ**, **Aᵧ = A sin θ**; back again, A = √(Aₓ² + Aᵧ²), tan θ = Aᵧ/Aₓ.",
    },
    {
      term: "Analytical addition",
      text: "Add vectors by adding **components**: Rₓ = Aₓ + Bₓ, Rᵧ = Aᵧ + Bᵧ. For two vectors at angle θ, the **law of cosines** gives the size of the resultant and the **law of sines** its direction.",
    },
    {
      term: "Position, velocity, acceleration in a plane",
      text: "**r = x î + y ĵ**. Velocity **v = dr/dt**, always **tangent to the path** in the direction of motion. Acceleration **a = dv/dt**. Each component obeys its own equation: vₓ = dx/dt, aₓ = dvₓ/dt.",
    },
    {
      term: "Constant acceleration in a plane",
      text: "**v = v₀ + at** and **r = r₀ + v₀t + ½at²** as vectors. In components, motion along x and along y are **independent** one-dimensional motions with constant acceleration.",
    },
    {
      term: "Projectile motion",
      text: "With air resistance neglected, the projectile has **uniform velocity horizontally** and **acceleration g downward**. Galileo first stated that the two components are independent. Launched at speed v₀ and angle θ₀: vₒₓ = v₀ cos θ₀, vₒᵧ = v₀ sin θ₀. The path is a **parabola**.",
    },
    {
      term: "Time, height, range",
      text: "Time to the top **tₘ = v₀ sin θ₀ / g**; time of flight **T = 2tₘ**. Maximum height **hₘ = (v₀ sin θ₀)²/2g**. Horizontal range **R = v₀² sin 2θ₀ / g**, largest at **θ₀ = 45°** (Rₘ = v₀²/g). Angles 45° + α and 45° - α give **equal ranges**.",
    },
    {
      term: "Uniform circular motion",
      text: "Constant speed on a circle. Velocity changes direction, so there is an acceleration, **always towards the centre**: **centripetal acceleration aₒ = v²/R** (Newton's term). Its size is constant but its direction keeps changing, so it is **not a constant vector**.",
    },
    {
      term: "Angular quantities",
      text: "**Angular speed ω = Δθ/Δt**; **v = Rω**. Time for one revolution is the period **T**; frequency **ν = 1/T** revolutions per second. **ω = 2πν**, v = 2πRν, aₒ = ω²R = 4π²ν²R.",
    },
  ],
  formulas: [
    { label: "Components", latex: "A_x = A\\cos\\theta,\\quad A_y = A\\sin\\theta" },
    { label: "Magnitude and direction", latex: "A = \\sqrt{A_x^2 + A_y^2},\\quad \\tan\\theta = \\frac{A_y}{A_x}" },
    { label: "Law of cosines (resultant)", latex: "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}" },
    { label: "Direction of resultant", latex: "\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}" },
    { label: "Constant acceleration", latex: "\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}_0 t + \\tfrac{1}{2}\\mathbf{a}t^2" },
    {
      label: "Path of a projectile",
      latex: "y = (\\tan\\theta_0)\\,x - \\frac{g}{2(v_0\\cos\\theta_0)^2}\\,x^2",
    },
    { label: "Time of flight", latex: "T_f = \\frac{2v_0\\sin\\theta_0}{g}" },
    { label: "Maximum height", latex: "h_m = \\frac{(v_0\\sin\\theta_0)^2}{2g}" },
    { label: "Horizontal range", latex: "R = \\frac{v_0^2\\sin 2\\theta_0}{g},\\quad R_m = \\frac{v_0^2}{g}" },
    { label: "Centripetal acceleration", latex: "a_c = \\frac{v^2}{R} = \\omega^2 R = 4\\pi^2\\nu^2 R" },
    { label: "Angular speed", latex: "v = R\\omega,\\quad \\omega = 2\\pi\\nu = \\frac{2\\pi}{T}" },
  ],
  derivations: [
    {
      title: "Equation of the path is a parabola",
      steps: [
        "Horizontal: \\(x = (v_0\\cos\\theta_0)t\\), so \\(t = x/(v_0\\cos\\theta_0)\\).",
        "Vertical: \\(y = (v_0\\sin\\theta_0)t - \\tfrac{1}{2}gt^2\\).",
        "Substitute \\(t\\): \\(y = (\\tan\\theta_0)x - \\frac{g}{2(v_0\\cos\\theta_0)^2}x^2\\), of the form \\(y = ax + bx^2\\): a parabola.",
      ],
    },
    {
      title: "Range and the 45° rule",
      steps: [
        "At landing \\(y = 0\\): \\(T_f = 2v_0\\sin\\theta_0/g\\).",
        "\\(R = (v_0\\cos\\theta_0)T_f = \\frac{2v_0^2\\sin\\theta_0\\cos\\theta_0}{g} = \\frac{v_0^2\\sin 2\\theta_0}{g}\\).",
        "Largest when \\(\\sin 2\\theta_0 = 1\\), i.e. \\(\\theta_0 = 45^\\circ\\).",
        "For \\(45^\\circ \\pm \\alpha\\), \\(2\\theta_0 = 90^\\circ \\pm 2\\alpha\\) and \\(\\sin(90^\\circ \\pm 2\\alpha) = \\cos 2\\alpha\\): equal ranges.",
      ],
    },
    {
      title: "Centripetal acceleration a = v²/R",
      steps: [
        "In time \\(\\Delta t\\) the position vector turns by \\(\\Delta\\theta\\); the velocity vector turns by the same angle.",
        "Similar triangles: \\(\\frac{|\\Delta \\mathbf{v}|}{v} = \\frac{|\\Delta \\mathbf{r}|}{R}\\).",
        "\\(a = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta \\mathbf{v}|}{\\Delta t} = \\frac{v}{R}\\lim_{\\Delta t \\to 0}\\frac{|\\Delta \\mathbf{r}|}{\\Delta t} = \\frac{v^2}{R}\\), directed towards the centre.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Triangle and parallelogram methods",
      labels: ["head-to-tail A then B", "resultant R = A + B", "parallelogram from a common tail", "diagonal = resultant"],
    },
    {
      title: "Resolving a vector",
      labels: ["A at angle θ to x-axis", "Aₓ = A cos θ", "Aᵧ = A sin θ", "unit vectors î, ĵ"],
    },
    {
      title: "Motion of a projectile",
      labels: ["launch at v₀, angle θ₀", "parabolic path", "vᵧ = 0 at maximum height hₘ", "range R"],
    },
    {
      title: "Uniform circular motion",
      labels: ["velocity tangent to the circle", "Δv towards the centre", "centripetal acceleration v²/R"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Adding magnitudes",
      body: "The size of A + B is not A + B unless the vectors are parallel. It lies between |A - B| and A + B.",
    },
    {
      title: "Acceleration at the top of the flight",
      body: "At maximum height the vertical velocity is zero but the velocity is v₀ cos θ₀ (horizontal) and the acceleration is still g.",
    },
    {
      title: "sin 2θ, not sin θ",
      body: "Range uses sin 2θ₀; maximum height uses sin²θ₀. Mixing them gives the 45° rule wrong.",
    },
    {
      title: "Uniform circular motion is accelerated",
      body: "Constant speed does not mean zero acceleration. The direction changes, so a = v²/R towards the centre.",
    },
  ],
};

export default sheet;
