import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MC_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Force Between Parallel Currents",
  title: "Force Between Parallel Currents",
  oneLineDefinition:
    "Each of two long parallel wires lies in the other's magnetic field, so each is pushed with a force per metre μ₀I₁I₂/2πd: they attract when the currents flow the same way and repel when the currents are opposite, and this force defines the ampere.",
  whyItMatters:
    "1 question, a Section A blank from 2023: the force between two parallel conductors carrying current, with the currents in the same direction (attractive).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmc-wires",
      name: "Force between two parallel wires and the ampere",
      intuition:
        "Wire a sets up circles of field round itself, and wire b sits in that field, so b feels a force; b's field acts back on a just the same. Work out the direction and you find that currents in step pull together. It is the reverse of charges, where like ones push apart.",
      definition:
        "- **Field of wire a at wire b:** \\(B_a = \\dfrac{\\mu_0 I_a}{2\\pi d}\\), d being the distance between them.\n" +
        "- **Force on a length L of wire b:** \\(F_{ba} = I_b L B_a = \\dfrac{\\mu_0 I_a I_b}{2\\pi d}L\\). Wire a feels an equal and opposite force, as Newton's third law requires.\n" +
        "- **Force per unit length:** \\(f = \\dfrac{\\mu_0 I_a I_b}{2\\pi d}\\).\n" +
        "- **Direction:** currents in the SAME direction attract; currents in OPPOSITE directions repel.\n" +
        "- **The ampere:** the steady current which, flowing in each of two very long straight parallel conductors 1 m apart in vacuum, makes each feel a force of \\(2 \\times 10^{-7}\\) newton per metre of length.",
      formula: {
        label: "Force per unit length between parallel wires",
        latex: "f = \\frac{F}{L} = \\frac{\\mu_0 I_a I_b}{2\\pi d}",
        symbols: [
          { symbol: "\\(I_a, I_b\\)", meaning: "currents in the two wires" },
          { symbol: "\\(d\\)", meaning: "distance between the wires" },
        ],
      },
      authoredExample: {
        prompt: "Two long parallel wires 6 cm apart carry 9 A and 4 A in the same direction. Find the force on each metre of either wire and say whether it pulls or pushes.",
        steps: [
          "Given: \\(I_a = 9\\) A, \\(I_b = 4\\) A, \\(d = 0.06\\) m.",
          "Formula: \\(f = \\dfrac{\\mu_0 I_a I_b}{2\\pi d}\\).",
          "Substitution: \\(f = \\dfrac{2 \\times 10^{-7} \\times 9 \\times 4}{0.06}\\).",
          "\\(f = 1.2 \\times 10^{-4}\\) N/m. The currents are in the same direction, so the force is attractive.",
        ],
        answer: "1.2 × 10⁻⁴ N per metre, attractive",
      },
      selfCheckExample: {
        prompt: "Two long wires 4 cm apart carry 3 A and 5 A in opposite directions. Find the force on a 0.8 m length of one wire and its nature.",
        steps: [
          "\\(F = \\dfrac{\\mu_0 I_a I_b}{2\\pi d}L = \\dfrac{2 \\times 10^{-7} \\times 3 \\times 5}{0.04} \\times 0.8\\).",
          "\\(F = 7.5 \\times 10^{-5} \\times 0.8 = 6 \\times 10^{-5}\\) N. Opposite currents, so the force is repulsive.",
        ],
        answer: "6 × 10⁻⁵ N, repulsive",
      },
      practiceSet: [
        { prompt: "Define one ampere in terms of the force between parallel currents.", answer: "The steady current which, in each of two very long parallel wires 1 m apart in vacuum, gives a force of 2 × 10⁻⁷ N on each metre of length" },
        { prompt: "The distance between two parallel wires carrying current is made three times. How does the force per metre change?", answer: "It becomes one third, since f ∝ 1/d" },
        { prompt: "Do two parallel wires carrying currents in opposite directions attract or repel?", answer: "They repel" },
      ],
      pyqExampleId: "abe2e89e-4308-43f2-9783-f7a77f5c426f",
      traps: [
        {
          title: "Like currents repel, as like charges do",
          body: "For currents it is the reverse: parallel currents in the same direction ATTRACT. Writing repulsive in the 2023 blank loses the mark.",
        },
        {
          title: "Unequal currents, unequal forces",
          body: "Even when one wire carries more current, the two forces are equal in size and opposite in direction, by Newton's third law.",
        },
        {
          title: "Force per metre called the total force",
          body: "\\(\\dfrac{\\mu_0 I_a I_b}{2\\pi d}\\) is the force per unit LENGTH. Multiply by the length of wire when the question asks for the force on a stated length.",
        },
      ],
    },
  ],
};
