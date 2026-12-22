import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Force Between Parallel Currents",
  title: "Force Between Parallel Currents",
  oneLineDefinition:
    "Two long parallel wires a distance d apart, carrying currents Ia and Ib, push or pull on each other with a force per unit length f = μ₀IaIb/2πd: parallel currents attract, antiparallel currents repel, and this force defines the ampere.",
  whyItMatters:
    "2 questions, both 5-mark long answers, and both the same task: derive the force per unit length between two infinitely long straight parallel conductors in vacuum, and hence define the ampere. It came in 2025 and again in 2026 Exam 2, so learn the derivation and the definition word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-wire-pair",
      name: "Force per unit length between two parallel conductors, and the ampere",
      intuition:
        "Each wire sits in the magnetic field of the other, and a current in a magnetic field feels a sideways push. Work out the field one wire makes at the other, then the force that field puts on a length of the second wire. Currents running the same way pull the wires together, the reverse of like charges, which push apart.",
      definition:
        "**Derivation (5 marks), one step a line:**\n" +
        "- **Figure:** two long straight parallel conductors a and b, a distance d apart in vacuum, carrying currents \\(I_a\\) and \\(I_b\\) in the same direction; mark the field \\(B_a\\) at b and the force on b towards a.\n" +
        "- Field of a at every point of b (long straight wire): \\(B_a = \\dfrac{\\mu_0 I_a}{2\\pi d}\\), at right angles to b.\n" +
        "- Force on a length L of b: \\(F_{ba} = I_b L B_a = \\dfrac{\\mu_0 I_a I_b L}{2\\pi d}\\), directed towards a.\n" +
        "- In the same way a feels a force \\(F_{ab}\\) of equal size towards b, so \\(F_{ba} = -F_{ab}\\) (Newton's third law).\n" +
        "- **Force per unit length:** \\(f = \\dfrac{F}{L} = \\dfrac{\\mu_0 I_a I_b}{2\\pi d}\\).\n" +
        "- Parallel currents attract; antiparallel currents repel.\n" +
        "**The ampere:** put \\(I_a = I_b = 1\\) A and d = 1 m: \\(f = \\dfrac{4\\pi \\times 10^{-7}}{2\\pi} = 2 \\times 10^{-7}\\) N/m.\n" +
        "- **Definition:** the ampere is that value of steady current which, when maintained in each of two very long, straight, parallel conductors of negligible cross-section, placed one metre apart in vacuum, would produce on each of these conductors a force equal to \\(2 \\times 10^{-7}\\) newton per metre of length.",
      formula: {
        label: "Force per unit length between parallel currents",
        latex: "f = \\frac{F}{L} = \\frac{\\mu_0 I_a I_b}{2\\pi d}",
        symbols: [
          { symbol: "\\(I_a,\\ I_b\\)", meaning: "currents in the two conductors" },
          { symbol: "\\(d\\)", meaning: "distance between the conductors" },
          { symbol: "\\(L\\)", meaning: "length of conductor on which the force acts" },
        ],
      },
      authoredExample: {
        prompt: "Two long parallel wires 5 cm apart carry 6 A and 10 A in the same direction. Find the force on a 2 m length of either wire, and say whether it attracts or repels.",
        steps: [
          "Given: \\(I_a = 6\\) A, \\(I_b = 10\\) A, \\(d = 0.05\\) m, \\(L = 2\\) m.",
          "Formula: \\(f = \\dfrac{\\mu_0 I_a I_b}{2\\pi d} = \\dfrac{2 \\times 10^{-7} \\times 6 \\times 10}{0.05} = 2.4 \\times 10^{-4}\\) N/m.",
          "Force on 2 m: \\(F = fL = 2.4 \\times 10^{-4} \\times 2 = 4.8 \\times 10^{-4}\\) N.",
          "The currents are parallel, so the wires attract.",
        ],
        answer: "4.8 × 10⁻⁴ N, attractive",
      },
      selfCheckExample: {
        prompt: "Two long straight wires 12 cm apart carry 3 A and 4 A in opposite directions. Find the force per unit length between them and its nature.",
        steps: [
          "\\(f = \\dfrac{2 \\times 10^{-7} \\times 3 \\times 4}{0.12} = \\dfrac{2.4 \\times 10^{-6}}{0.12} = 2 \\times 10^{-5}\\) N/m.",
          "The currents are antiparallel, so the force is repulsive.",
        ],
        answer: "2 × 10⁻⁵ N/m, repulsive",
      },
      practiceSet: [
        { prompt: "The distance between two long parallel current carrying wires is halved. What happens to the force per unit length?", answer: "It doubles, since f ∝ 1/d" },
        { prompt: "Wire P carries 2 A and wire Q, parallel to it, carries 8 A. Which wire feels the larger force per unit length?", answer: "Neither. The forces are equal and opposite (Newton's third law)." },
        { prompt: "How is the rule for parallel currents the opposite of the rule for charges?", answer: "Like charges repel, but currents in the same direction attract" },
      ],
      pyqExampleId: "cca05e5c-5758-4bd7-bf0d-7f50e4e1c47a",
      traps: [
        {
          title: "d squared in the bottom",
          body: "The force per unit length falls as 1/d, not 1/d². The field of a long wire goes as 1/d, and the force simply multiplies it by \\(I_b L\\).",
        },
        {
          title: "Attraction and repulsion swapped",
          body: "Currents in the same direction attract; opposite directions repel. Students who think of like charges get this backwards.",
        },
        {
          title: "A thin definition of the ampere",
          body: "The definition needs every condition: steady current, very long straight parallel conductors of negligible cross-section, 1 m apart, in vacuum, force 2 × 10⁻⁷ N per metre of length. Leaving out vacuum or per metre costs the mark.",
        },
        {
          title: "Bigger current, bigger force on that wire",
          body: "Both wires feel the same size of force, even when their currents differ, because \\(I_a I_b\\) appears in both.",
        },
      ],
    },
  ],
};
