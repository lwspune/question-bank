import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_MC_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Force on Moving Charges and Currents",
  title: "Magnetic Force on Moving Charges and Currents",
  oneLineDefinition:
    "The force qv × B on a moving charge, the circle it follows in a uniform field, and the force on a current-carrying wire and between two parallel wires.",
  whyItMatters:
    "This page has 7 questions, one or two every year. Two ask when a moving charge feels a force at all. Two use the radius of the circle in a field: a proton and an alpha particle on the same circle, and a charge accelerated through V volts. Three are about wires: the direction of the force from a cross product, a bent wire in a uniform field, and the force between two parallel wires.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpmc-lorentz",
      name: "Force on a moving charge",
      intuition:
        "A magnetic field pushes only on a charge that moves, and only on the part of its motion across the field. The push is sideways to both the velocity and the field, so it bends the path but never speeds the charge up or slows it down.",
      definition:
        "- \\(\\vec F = q\\,\\vec v \\times \\vec B\\), of size \\(F = qvB\\sin\\theta\\), θ the angle between \\(\\vec v\\) and \\(\\vec B\\).\n" +
        "- Moving along the field (θ = 0 or 180°): no force. Moving across it (θ = 90°): the largest force, qvB.\n" +
        "- A charge at rest feels no magnetic force.\n" +
        "- The force is perpendicular to the velocity, so it does NO work and the speed and kinetic energy do not change.\n" +
        "- A moving charge makes both an electric field (it is a charge) and a magnetic field (it moves).\n" +
        "- With an electric field too: \\(\\vec F = q(\\vec E + \\vec v \\times \\vec B)\\), the **Lorentz force**.",
      formula: {
        label: "Magnetic force on a charge",
        latex: "\\vec F = q\\,\\vec v \\times \\vec B, \\qquad F = qvB\\sin\\theta",
      },
      authoredExample: {
        prompt: "An electron moves at \\(2 \\times 10^{6}\\) m/s at 30° to a field of 0.5 T. Find the size of the magnetic force on it.",
        steps: ["\\(F = qvB\\sin\\theta = 1.6 \\times 10^{-19} \\times 2 \\times 10^{6} \\times 0.5 \\times 0.5 = 8 \\times 10^{-14}\\ \\text{N}\\)."],
        answer: "\\(8 \\times 10^{-14}\\) N",
      },
      selfCheckExample: {
        prompt: "How much work does a uniform magnetic field do on a charge moving in a circle through it?",
        steps: ["The force is always perpendicular to the velocity, so it does no work."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "A charge moves straight along the field lines. What force does the field put on it?", answer: "None" },
        { prompt: "At what angle to the field is the magnetic force on a moving charge largest?", answer: "90°" },
        { prompt: "Can a magnetic field change the speed of a charge?", answer: "No, only its direction" },
        { prompt: "What fields does a charge at rest produce?", answer: "An electric field only" },
      ],
      pyqExampleId: "d6b3354d-fe8a-4c5b-b679-35a4d70db73f",
      traps: [
        {
          title: "Parallel motion feels no force",
          body: "A charge moving along the field has \\(\\sin\\theta = 0\\), so it carries straight on. An option with a force along the field is wrong: the magnetic force is never along B.",
        },
        {
          title: "Magnetic force does no work",
          body: "Kinetic energy stays the same however long the charge moves in a pure magnetic field. Only an electric field can change its speed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmc-circular",
      name: "Circular motion in a magnetic field",
      intuition:
        "A charge moving straight across a uniform field feels a sideways force of fixed size, which is exactly what a circle needs. A faster or heavier particle swings a wider circle; more charge or a stronger field pulls it tighter.",
      definition:
        "- Setting \\(qvB = \\dfrac{mv^{2}}{r}\\) gives \\(r = \\dfrac{mv}{qB} = \\dfrac{p}{qB}\\).\n" +
        "- In terms of kinetic energy, \\(p = \\sqrt{2mK}\\), so \\(r = \\dfrac{\\sqrt{2mK}}{qB}\\).\n" +
        "- Accelerated from rest through V volts: \\(K = qV\\), so \\(r = \\dfrac{\\sqrt{2mV/q}}{B}\\).\n" +
        "- Time period \\(T = \\dfrac{2\\pi m}{qB}\\), the same for every speed.\n" +
        "- If the velocity is at an angle to B, the path is a **helix**.",
      formula: {
        label: "Radius and period",
        latex: "r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\qquad T = \\frac{2\\pi m}{qB}",
      },
      authoredExample: {
        prompt: "A deuteron (charge e, mass 2m) and a proton (charge e, mass m) have the same kinetic energy in the same field. Find the ratio of their radii.",
        steps: [
          "\\(r = \\dfrac{\\sqrt{2mK}}{qB}\\); K, q and B are the same, so \\(r \\propto \\sqrt{m}\\).",
          "\\(\\dfrac{r_d}{r_p} = \\sqrt{2}\\).",
        ],
        answer: "\\(\\sqrt{2} : 1\\)",
      },
      selfCheckExample: {
        prompt: "The speed of a charge moving in a circle in a field is doubled. What happens to its time period?",
        steps: ["\\(T = \\dfrac{2\\pi m}{qB}\\) does not contain the speed."],
        answer: "It stays the same",
      },
      practiceSet: [
        { prompt: "Two particles have the same momentum and charge in the same field. Compare their radii.", answer: "Equal" },
        { prompt: "What path does a charge follow if it enters a uniform field at 45° to it?", answer: "A helix" },
        { prompt: "The field is doubled. What happens to the radius of the circle?", answer: "It halves" },
        { prompt: "For a fixed speed, how does the radius depend on the charge-to-mass ratio?", answer: "Inversely: r ∝ m/q" },
      ],
      pyqExampleId: "7f5c5f36-6301-483b-885d-70668306e559",
      traps: [
        {
          title: "Same energy is not same momentum",
          body: "Compare radii with \\(r = \\sqrt{2mK}/qB\\) when energies are given and \\(r = p/qB\\) when momenta are. Mixing them gives m in place of √m.",
        },
        {
          title: "Alpha particle: twice the charge, four times the mass",
          body: "For the same radius and field, \\(K \\propto q^{2}/m\\), and for an alpha particle that is \\(4/4 = 1\\) times a proton's. Forgetting the square on q halves the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmc-wire-force",
      name: "Force on a current-carrying wire and between two wires",
      intuition:
        "A current is many moving charges, so a wire in a field feels the sum of their forces. Two parallel wires each sit in the other's field: currents in the same direction pull together, opposite currents push apart.",
      definition:
        "- Straight wire of length L: \\(\\vec F = I\\,\\vec L \\times \\vec B\\), of size \\(BIL\\sin\\theta\\). The direction comes from the cross product (or **Fleming's left-hand rule**).\n" +
        "- Unit vectors: \\(\\hat i \\times \\hat j = \\hat k\\), \\(\\hat j \\times \\hat k = \\hat i\\), \\(\\hat k \\times \\hat i = \\hat j\\); reversing the order flips the sign.\n" +
        "- A bent wire in a UNIFORM field feels the same force as the straight line joining its ends; a closed loop feels zero net force.\n" +
        "- Two long parallel wires: force per length \\(\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\). Like currents attract, unlike repel.\n" +
        "- This force defines the ampere: 1 A in each wire 1 m apart gives \\(2 \\times 10^{-7}\\) N per metre.",
      formula: {
        label: "Force on wires",
        latex: "\\vec F = I\\,\\vec L \\times \\vec B, \\qquad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
      },
      authoredExample: {
        prompt: "Two long parallel wires 0.1 m apart carry 5 A and 8 A in the same direction. Find the force per metre and say whether it attracts or repels.",
        steps: [
          "\\(\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1I_2}{2\\pi d} = \\dfrac{2 \\times 10^{-7} \\times 5 \\times 8}{0.1} = 8 \\times 10^{-5}\\ \\text{N/m}\\).",
          "Same direction, so they attract.",
        ],
        answer: "\\(8 \\times 10^{-5}\\) N/m, attractive",
      },
      selfCheckExample: {
        prompt: "A wire along the x-axis carries current in the +x direction in a field along +z. Which way is the force on it?",
        steps: ["\\(\\hat i \\times \\hat k = -\\hat j\\)."],
        answer: "Along −y",
      },
      practiceSet: [
        { prompt: "What is the net magnetic force on a closed current loop in a uniform field?", answer: "Zero" },
        { prompt: "Two parallel wires carry currents in opposite directions. Do they attract or repel?", answer: "Repel" },
        { prompt: "The distance between two parallel wires is halved. What happens to the force between them?", answer: "It doubles" },
        { prompt: "What is \\(\\hat j \\times \\hat i\\)?", answer: "\\(-\\hat k\\)" },
      ],
      pyqExampleId: "c89a51c6-e43f-4cb3-bd6d-fca6b5aa0f18",
      traps: [
        {
          title: "Order matters in the cross product",
          body: "The force is \\(I\\vec L \\times \\vec B\\), current FIRST. \\(\\hat k \\times \\hat j = -\\hat i\\), but \\(\\hat j \\times \\hat k = +\\hat i\\); swapping them gives the opposite direction, which is always one of the options.",
        },
        {
          title: "Like currents attract, unlike repel",
          body: "This is the reverse of charges. Parallel currents in the same direction pull together.",
        },
      ],
    },
  ],
};
