import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MM_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "The Bar Magnet",
  title: "The Bar Magnet",
  oneLineDefinition:
    "A bar magnet is a magnetic dipole: its field lines are drawn so that the tangent gives the field's direction and their crowding its strength, and in a uniform field B it feels no net force but a torque mB sin θ that turns its moment m towards B.",
  whyItMatters:
    "3 questions, all from MP Board papers: a one-sentence answer on the direction of a magnet's magnetic moment (2023), a blank asking what the tangent to a field line shows (2025), and a written derivation of the torque on a bar magnet in a uniform field (2025). Learn the four properties of field lines word for word, and practise the torque derivation with its figure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppmm-line-rules",
      name: "Reading the field lines of a bar magnet",
      intuition:
        "Sprinkle iron filings round a bar magnet and they settle along curves. Those curves are a picture of the field. You can read two things off the picture: which way the field points at a spot, and how strong it is there.",
      definition:
        "- Field lines can be plotted with iron filings, or by moving a small compass needle from point to point and marking the way it settles.\n" +
        "- The pattern round a bar magnet looks like the pattern round a current-carrying solenoid, which is why a bar magnet is treated as a magnetic dipole.\n" +
        "- A one-mark blank on this topic wants one exact word, such as **tangent**, **intersect** or **closed loops**.",
      table: {
        columns: ["Property", "What it tells you"],
        rows: [
          {
            cells: ["The tangent to a field line at a point", "The direction of the net magnetic field B at that point"],
            noteAmber: "Board 2025 asked this as a blank: the answer is tangent.",
          },
          { cells: ["The number of lines crossing a unit area", "The strength of B: where lines crowd, the field is stronger"] },
          { cells: ["Where the lines of a bar magnet crowd most", "Near the two ends (poles); the field is weakest near the middle"] },
          { cells: ["Two field lines never intersect", "At a crossing the field would have two directions, but it has only one"] },
          { cells: ["They are not called lines of force", "Unlike electric lines, they do not show the direction of the force on a moving charge"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can two magnetic field lines never cross each other?", answer: "At the crossing point the field would have two directions, but the field at a point has only one direction." },
        { prompt: "Near which part of a bar magnet are its field lines most crowded?", answer: "Near its two ends (the poles), where the field is strongest." },
        { prompt: "How can a small compass needle be used to plot magnetic field lines?", answer: "Place it at many points round the magnet and mark the direction it settles in at each point; join the marks." },
      ],
      pyqExampleId: "fcdc5866-2ec7-409a-8265-ab04ad572087",
      traps: [
        {
          title: "Normal in place of tangent",
          body: "The direction of B at a point is along the TANGENT to the line through it. Writing normal or perpendicular in the blank loses the mark.",
        },
        {
          title: "Long lines taken as a strong field",
          body: "Strength is read from how CLOSE the lines are, not how long or curved they are. Equal spacing means equal strength.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppmm-couple",
      name: "Magnetic moment and the torque on a bar magnet",
      intuition:
        "Hang a compass needle in a steady field and give it a push: it always swings back to point along the field. The field pulls the north end one way and the south end the other way with equal forces. Equal and opposite forces on different lines do not move the magnet along, but they do twist it.",
      definition:
        "- **Magnetic moment** m of a bar magnet: a vector along its axis, pointing from its **south pole to its north pole**. Unit A m² (also written J T⁻¹).\n" +
        "- In the pole picture, a magnet of pole strength \\(q_m\\) and magnetic length \\(2l\\) has \\(m = q_m \\times 2l\\).\n" +
        "**Derivation of the torque** (draw the figure: magnet NS at angle θ to a uniform field B, a force arrow at each pole):\n" +
        "- Force on the N pole: \\(q_m B\\) along B. Force on the S pole: \\(q_m B\\) opposite to B.\n" +
        "- The net force is zero, so the magnet does not move along. The two forces act along different lines, so they form a couple.\n" +
        "- Torque of a couple = one force × perpendicular distance between the two lines of action \\(= 2l\\sin\\theta\\).\n" +
        "- \\(\\tau = q_m B \\times 2l\\sin\\theta = (q_m \\times 2l)B\\sin\\theta = mB\\sin\\theta\\); in vector form \\(\\vec{\\tau} = \\vec{m} \\times \\vec{B}\\).\n" +
        "- Largest torque \\(mB\\) at \\(\\theta = 90^\\circ\\); zero torque at \\(\\theta = 0^\\circ\\) and \\(180^\\circ\\).\n" +
        "**Potential energy:** \\(U_m = -mB\\cos\\theta = -\\vec{m} \\cdot \\vec{B}\\), taking U = 0 at θ = 90°. Least, \\(-mB\\), at θ = 0° (most stable); greatest, \\(+mB\\), at θ = 180° (most unstable).",
      formula: {
        label: "Torque and potential energy of a magnet in a uniform field",
        latex: "\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\quad \\tau = mB\\sin\\theta, \\qquad U_m = -mB\\cos\\theta",
        symbols: [
          { symbol: "\\(m\\)", meaning: "magnetic moment of the magnet, from S to N" },
          { symbol: "\\(B\\)", meaning: "uniform magnetic field" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the magnetic moment and the field" },
        ],
      },
      authoredExample: {
        prompt:
          "A bar magnet has pole strength 4 A m and magnetic length 10 cm. It is held at 30° to a uniform field of 0.3 T. Find its magnetic moment, the torque on it and its potential energy in this position.",
        steps: [
          "Given: \\(q_m = 4\\) A m, \\(2l = 0.10\\) m, \\(B = 0.3\\) T, \\(\\theta = 30^\\circ\\).",
          "Moment: \\(m = q_m \\times 2l = 4 \\times 0.10 = 0.4\\) A m².",
          "Torque: \\(\\tau = mB\\sin\\theta = 0.4 \\times 0.3 \\times \\sin 30^\\circ = 0.12 \\times 0.5 = 0.06\\) N m.",
          "Energy: \\(U_m = -mB\\cos\\theta = -0.12 \\times 0.866 = -0.104\\) J.",
        ],
        answer: "m = 0.4 A m²; τ = 0.06 N m; U = −0.104 J",
      },
      selfCheckExample: {
        prompt:
          "A magnet of moment 2.5 J T⁻¹ is placed in a uniform field of 0.04 T. Find the torque on it when its axis is at right angles to the field, and its potential energy when its moment points opposite to the field.",
        steps: [
          "At 90°: \\(\\tau = mB\\sin 90^\\circ = 2.5 \\times 0.04 = 0.1\\) N m.",
          "At 180°: \\(U_m = -mB\\cos 180^\\circ = +0.1\\) J.",
        ],
        answer: "0.1 N m; +0.1 J",
      },
      practiceSet: [
        { prompt: "The north pole of a bar magnet points east. In which direction does its magnetic moment point?", answer: "East, along its axis from the south pole to the north pole." },
        { prompt: "Why does a bar magnet in a uniform magnetic field feel no net force?", answer: "The forces on its two poles are equal and opposite, so they add to zero; they form only a couple." },
        { prompt: "At what angle between the magnetic moment and the field is the potential energy of a magnet least?", answer: "0°, when the moment is along the field; then U = −mB." },
      ],
      pyqExampleId: "2162253b-e7ef-4eb9-a2f3-47d3a22a29bb",
      traps: [
        {
          title: "2l in place of 2l sin θ",
          body: "The arm of the couple is the PERPENDICULAR distance between the two lines of action, \\(2l\\sin\\theta\\), not the length of the magnet. Without the sin θ the result cannot become zero along the field.",
        },
        {
          title: "Moment drawn from N to S",
          body: "The magnetic moment points from the south pole to the north pole, inside the magnet. The field lines OUTSIDE the magnet run from N to S, which is why students mix them up.",
        },
        {
          title: "m and M used for different things",
          body: "Some papers write M for the magnetic moment and m for pole strength; NCERT writes m for the moment and M for magnetisation. Either is fine if you say at the start what each letter means and keep to it.",
        },
        {
          title: "Derivation written without the figure",
          body: "The figure carries marks: the magnet at angle θ to B, the force \\(q_m B\\) at each pole in opposite directions, and the perpendicular distance \\(2l\\sin\\theta\\) marked between them.",
        },
      ],
    },
  ],
};
