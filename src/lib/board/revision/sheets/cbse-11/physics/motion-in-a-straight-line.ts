import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 2 Motion in a Straight Line. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Motion in a Straight Line",
  chapterSlug: "motion-in-a-straight-line",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 2",
  keyPoints: [
    {
      term: "Position and displacement",
      text: "Position is measured from a chosen **origin**: right of it positive, left negative. **Displacement** is the change in position (a vector, can be negative or zero); **path length** is the total distance covered (never less than the size of the displacement).",
    },
    {
      term: "Average velocity and speed",
      text: "**Average velocity** = displacement / time. **Average speed** = total path length / time. Average speed is **greater than or equal to** the magnitude of average velocity over an interval.",
    },
    {
      term: "Instantaneous velocity",
      text: "The **limit** of average velocity as Δt → 0: **v = dx/dt**. It equals the **slope of the tangent** to the position-time graph at that instant. In **uniform motion** the velocity is the same as the average velocity at all instants. **Speed** is the magnitude of velocity.",
    },
    {
      term: "Acceleration",
      text: "**Average acceleration** = Δv/Δt; **instantaneous acceleration a = dv/dt = d²x/dt²**, the slope of the velocity-time graph. Galileo found that the rate of change of velocity **with time** (not with distance) is constant for free fall. Unit m s-2.",
    },
    {
      term: "Sign of acceleration",
      text: "Acceleration can be positive, negative or zero. Its sign does not tell whether the object speeds up: an object **slows down** when velocity and acceleration have **opposite signs**. On an x-t graph, curving **upward** means positive acceleration, **downward** negative, straight line zero.",
    },
    {
      term: "Area under the v-t graph",
      text: "The **area under the velocity-time curve** over an interval equals the **displacement** in that interval. The slope of the v-t graph is the acceleration.",
    },
    {
      term: "Kinematic equations",
      text: "For **uniform acceleration** along a line: **v = v₀ + at**, **x = v₀t + ½at²**, **v² = v₀² + 2ax** (also x = ½(v₀ + v)t). If the object starts at x₀, replace x by x - x₀. They follow from the v-t graph or by **calculus**.",
    },
    {
      term: "Free fall",
      text: "Motion under gravity alone, **air resistance neglected**. Acceleration is **g = 9.8 m s-2 downward**, the same for all objects. With upward as positive, a = -g. At the highest point of a vertical throw the velocity is zero but the acceleration is still g.",
    },
    {
      term: "Galileo's law of odd numbers",
      text: "For a body falling from rest, distances covered in successive **equal intervals** of time are in the ratio **1 : 3 : 5 : 7 ...**, the odd numbers.",
    },
    {
      term: "Stopping distance",
      text: "The distance a vehicle travels after the brakes are applied: **ds = v₀²/2a** (a = size of deceleration). It is proportional to the **square** of the initial speed, so doubling the speed makes it **4 times**.",
    },
    {
      term: "Reaction time",
      text: "The time between seeing something and acting on it (slamming the brakes). Measured by catching a falling ruler: it falls d = ½g tᵣ², so **tᵣ = √(2d/g)**.",
    },
  ],
  formulas: [
    { label: "Instantaneous velocity", latex: "v = \\lim_{\\Delta t \\to 0}\\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}" },
    { label: "Instantaneous acceleration", latex: "a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}" },
    { label: "First equation", latex: "v = v_0 + at" },
    { label: "Second equation", latex: "x = v_0 t + \\tfrac{1}{2}at^2" },
    { label: "Third equation", latex: "v^2 = v_0^2 + 2ax" },
    { label: "Displacement with average velocity", latex: "x = \\tfrac{1}{2}(v_0 + v)\\,t" },
    { label: "Stopping distance", latex: "d_s = \\frac{v_0^2}{2a}" },
    { label: "Reaction time from a falling ruler", latex: "t_r = \\sqrt{\\frac{2d}{g}}" },
  ],
  derivations: [
    {
      title: "x = v₀t + ½at² from the v-t graph",
      steps: [
        "For uniform acceleration the v-t graph is a straight line from \\(v_0\\) to \\(v\\) in time \\(t\\).",
        "Area under it = triangle + rectangle \\(= \\tfrac{1}{2}(v - v_0)t + v_0 t\\).",
        "Since \\(v - v_0 = at\\), area \\(= \\tfrac{1}{2}at^2 + v_0 t\\), which is the displacement \\(x\\).",
      ],
    },
    {
      title: "v² = v₀² + 2ax",
      steps: [
        "Displacement = area of the trapezium \\(= \\tfrac{1}{2}(v + v_0)t\\).",
        "Put \\(t = (v - v_0)/a\\): \\(x = \\frac{(v + v_0)(v - v_0)}{2a}\\).",
        "So \\(v^2 - v_0^2 = 2ax\\).",
      ],
    },
    {
      title: "Galileo's odd-number ratio",
      steps: [
        "From rest, \\(x = \\tfrac{1}{2}g t^2\\), so after \\(\\tau, 2\\tau, 3\\tau, \\ldots\\) the distances are in ratio \\(1 : 4 : 9 : 16\\).",
        "Distances in each successive interval: \\(1, 4-1, 9-4, 16-9 = 1 : 3 : 5 : 7\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Velocity from a position-time graph",
      labels: ["x-t curve", "secant P1P2 (average velocity)", "tangent at P (instantaneous velocity)"],
    },
    {
      title: "Position-time graphs and acceleration",
      labels: ["(a) curves upward: a > 0", "(b) curves downward: a < 0", "(c) straight line: a = 0"],
    },
    {
      title: "Area under the v-t curve",
      labels: ["straight line from v₀ to v", "rectangle v₀t", "triangle ½(v - v₀)t", "area = displacement"],
    },
    {
      title: "Motion under free fall",
      labels: ["a-t: constant -g", "v-t: straight line with slope -g", "x-t: parabola"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Negative acceleration is not slowing down",
      body: "An object moving in the negative direction with negative acceleration speeds up. Compare the signs of v and a.",
    },
    {
      title: "Zero velocity, non-zero acceleration",
      body: "At the top of a vertical throw v = 0 but a = g (downward). The ball does not stop accelerating.",
    },
    {
      title: "Using the equations outside their range",
      body: "The kinematic equations hold only for uniform (constant) acceleration. For varying acceleration use calculus.",
    },
    {
      title: "Average speed is not the mean of speeds",
      body: "Equal distances at speeds v₁ and v₂ give average speed 2v₁v₂/(v₁ + v₂), not (v₁ + v₂)/2.",
    },
  ],
};

export default sheet;
