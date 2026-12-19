import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_AMPERE_NOTE: SubtopicNote = {
  subtopicName: "Ampere's Circuital Law and the Solenoid",
  title: "Ampere's Circuital Law and the Solenoid",
  oneLineDefinition:
    "Ampere's circuital law says the line integral of B round any closed loop is μ₀ times the current threading it; it gives B = μ₀I/2πr round a straight wire and a uniform field B = μ₀nI along the axis inside a long solenoid.",
  whyItMatters:
    "2 questions, both MCQs on the field inside a solenoid: its direction (along the axis, 2025) and the shape of its field lines (parallel straight lines, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-solenoid",
      name: "Ampere's law and the field inside a solenoid",
      intuition:
        "A solenoid is many loops stacked side by side. Inside, their fields all point the same way along the axis and add up to a strong, even field; outside, they nearly cancel. So the field lines inside run straight and parallel, like a bar magnet's.",
      definition:
        "- **Ampere's circuital law:** \\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I\\), I being the current passing through the loop.\n" +
        "- **Long straight wire:** take a circle of radius r round it; \\(B \\times 2\\pi r = \\mu_0 I\\), so \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\). Field lines are circles round the wire.\n" +
        "- **Long solenoid** (n turns per metre): inside, \\(B = \\mu_0 nI\\), uniform and **parallel to the axis**; field lines are parallel straight lines. Outside, B is nearly zero.\n" +
        "- With an iron core of relative permeability μᵣ: \\(B = \\mu_0\\mu_r nI\\).\n" +
        "- A solenoid with current behaves like a bar magnet; one end acts as a north pole.",
      formula: {
        label: "Field of a wire and of a solenoid",
        latex: "\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I, \\qquad B_{wire} = \\frac{\\mu_0 I}{2\\pi r}, \\qquad B_{solenoid} = \\mu_0 nI",
      },
      authoredExample: {
        prompt: "A solenoid 0.5 m long has 1000 turns and carries 2 A. Find the field inside it. (μ₀ = 4π × 10⁻⁷ T m A⁻¹)",
        steps: [
          "\\(n = \\dfrac{1000}{0.5} = 2000\\) turns per metre.",
          "\\(B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 2000 \\times 2 = 5.03 \\times 10^{-3}\\) T, along the axis.",
        ],
        answer: "5.0 × 10⁻³ T",
      },
      selfCheckExample: {
        prompt: "Find the field 5 cm from a long straight wire carrying 10 A.",
        steps: ["\\(B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times 10}{0.05} = 4 \\times 10^{-5}\\) T."],
        answer: "4 × 10⁻⁵ T",
      },
      practiceSet: [
        { prompt: "What is the field just outside a long solenoid, roughly?", answer: "Nearly zero" },
        { prompt: "What shape are the field lines round a long straight wire?", answer: "Concentric circles round the wire" },
        { prompt: "How does B inside a solenoid change when the current is doubled?", answer: "It doubles" },
      ],
      pyqExampleId: "fb72bb56-f885-44c6-9184-72d6374fcf25",
      traps: [
        {
          title: "Circular lines inside a solenoid",
          body: "Circles belong to a straight WIRE. Inside a long solenoid the lines are straight and parallel to the axis.",
        },
        {
          title: "n taken as the total turns",
          body: "In B = μ₀nI, n is the number of turns PER METRE. Divide the total turns by the length first.",
        },
      ],
    },
  ],
};
