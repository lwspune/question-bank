import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Force Between Parallel Currents",
  title: "Force Between Parallel Currents",
  oneLineDefinition:
    "Each of two long parallel wires sits in the other's field, so they push or pull with μ₀I₁I₂/2πd per metre: currents the same way attract, opposite ways repel, and this force defines the ampere.",
  whyItMatters:
    "9 questions, from every year from 2023 to 2026. The force between two long parallel wires was derived in 2023, twice in 2025 and in 2026, and the ampere defined from it in 2023 and twice in 2025. When the force attracts and when it repels was asked in 2023 and twice in 2024. The sums: the current in two wires 0.06 m apart from the force between them (2025), the net force on a wire placed midway between two others (2024), and the current that makes the field zero at a point beside two wires (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-parallel-force",
      name: "Force between two parallel wires and the ampere",
      intuition:
        "The first wire wraps the second in its field, and the second wire's current feels a sideways push in that field. Work out the direction and a simple rule appears: currents that run together pull together, currents that run opposite push apart. Like charges repel but like currents attract.",
      definition:
        "- Field of wire 1 at wire 2: \\(B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d}\\), perpendicular to wire 2.\n" +
        "- Force on a length l of wire 2: \\(F = B_1 I_2 l\\), so the **force per unit length** is \\(\\dfrac{F}{l} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\). Wire 1 feels an equal and opposite force.\n" +
        "- **Same direction:** attraction. **Opposite directions:** repulsion. (Fleming's left-hand rule on either wire.)\n" +
        "- **The ampere:** the steady current which, flowing in each of two infinitely long straight parallel wires 1 m apart in vacuum, makes them push or pull with \\(2 \\times 10^{-7}\\) N on each metre of length.",
      formula: {
        label: "Force per metre between parallel wires",
        latex: "\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7}\\, I_1 I_2}{d}",
      },
      authoredExample: {
        prompt: "Two long wires 5 cm apart carry 4 A and 6 A in opposite directions. Find the force on each metre and say whether it attracts or repels.",
        steps: [
          "\\(\\dfrac{F}{l} = \\dfrac{2 \\times 10^{-7} \\times 4 \\times 6}{0.05} = 9.6 \\times 10^{-5}\\) N/m.",
          "Opposite currents, so the wires repel.",
        ],
        answer: "9.6 × 10⁻⁵ N per metre, repulsive",
      },
      selfCheckExample: {
        prompt: "Two parallel wires carry currents the same way. The distance between them is halved. What happens to the force?",
        steps: ["\\(F \\propto \\dfrac{1}{d}\\), so halving d doubles F; it stays attractive."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "What force per metre acts between two wires 1 m apart, each carrying 1 A?", answer: "2 × 10⁻⁷ N" },
        { prompt: "Do two parallel beams of electrons moving the same way attract by this magnetic force?", answer: "Yes, though their electric repulsion is much larger" },
      ],
      pyqExampleId: "83eb1754-51cd-4938-92f4-de42cb3ba0a5",
      traps: [
        {
          title: "Like currents repel",
          body: "It is the other way round from charges: currents in the SAME direction attract.",
        },
        {
          title: "Force for the whole wire",
          body: "μ₀I₁I₂/2πd is the force per METRE. Multiply by the length when a total force is asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-parallel-net",
      name: "Net force and net field from several wires",
      intuition:
        "With three wires, or a point beside two of them, work one pair at a time. Each pair gives a force or a field with its own size and direction, and the answer is their sum with signs, the same bookkeeping as Coulomb forces from several charges.",
      definition:
        "- **Net force on a wire:** find the force from each other wire with \\(\\dfrac{\\mu_0 I_1 I_2 l}{2\\pi d}\\), give it a direction (attract or repel), and add with signs.\n" +
        "- **Net field at a point:** each wire gives \\(\\dfrac{\\mu_0 I}{2\\pi r}\\); find each direction by the right-hand rule, then add with signs.\n" +
        "- **Zero field** needs the two fields opposite in direction and equal in size: \\(\\dfrac{I_1}{r_1} = \\dfrac{I_2}{r_2}\\). With currents the same way the point lies between the wires; with currents opposite it lies outside, nearer the smaller current.",
      formula: {
        label: "Zero-field condition for two wires",
        latex: "\\frac{\\mu_0 I_1}{2\\pi r_1} = \\frac{\\mu_0 I_2}{2\\pi r_2} \\;\\Rightarrow\\; \\frac{I_1}{r_1} = \\frac{I_2}{r_2}",
      },
      authoredExample: {
        prompt: "Wires A (8 A) and B (4 A) are 20 cm apart. Wire C, 0.5 m long and carrying 3 A the same way, lies midway. Find the net force on C.",
        steps: [
          "C is 0.10 m from each wire; all currents are the same way, so both pull.",
          "From A: \\(F_A = \\dfrac{2 \\times 10^{-7} \\times 8 \\times 3 \\times 0.5}{0.10} = 2.4 \\times 10^{-5}\\) N, towards A.",
          "From B: \\(F_B = \\dfrac{2 \\times 10^{-7} \\times 4 \\times 3 \\times 0.5}{0.10} = 1.2 \\times 10^{-5}\\) N, towards B.",
          "Net: \\(2.4 \\times 10^{-5} - 1.2 \\times 10^{-5} = 1.2 \\times 10^{-5}\\) N, towards A.",
        ],
        answer: "1.2 × 10⁻⁵ N, towards A",
      },
      selfCheckExample: {
        prompt: "Two wires 12 cm apart carry 2 A and 4 A the same way. Where between them is the field zero?",
        steps: ["\\(\\dfrac{2}{x} = \\dfrac{4}{12 - x}\\), so \\(24 - 2x = 4x\\) and x = 4 cm."],
        answer: "4 cm from the 2 A wire",
      },
      practiceSet: [
        { prompt: "Two wires carry equal currents in opposite directions. Is the field zero midway between them?", answer: "No, the two fields add there" },
      ],
      pyqExampleId: "d163323d-fc30-441f-8a43-560a084fb8ec",
      traps: [
        {
          title: "Adding sizes without directions",
          body: "Mark each force or field with its direction before adding. Two pulls the opposite way subtract.",
        },
      ],
    },
  ],
};
