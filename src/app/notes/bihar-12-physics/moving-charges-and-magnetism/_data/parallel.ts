import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Force Between Parallel Currents",
  title: "Force Between Parallel Currents",
  oneLineDefinition:
    "Two long parallel wires attract when their currents flow the same way and repel when opposite, with force per metre μ₀I₁I₂/2πd; this force defines the ampere.",
  whyItMatters:
    "1 question, a 2024 MCQ: two electron beams moving side by side in the same direction. They diverge, because the electric repulsion of like charges is stronger than the magnetic attraction of parallel currents.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-parallel-wires",
      name: "Force between parallel currents and the ampere",
      intuition:
        "Each wire sits in the magnetic field of the other, so each feels a force. Work it through with the right-hand rule and Fleming's rule: like currents pull together, unlike currents push apart, the opposite of what like and unlike charges do.",
      definition:
        "- **Force per unit length:** \\(\\dfrac{F}{l} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\), d being the distance between the wires.\n" +
        "- **Same direction:** attraction. **Opposite directions:** repulsion.\n" +
        "- **The ampere:** the current which, flowing in two infinitely long parallel wires 1 m apart in vacuum, makes each feel \\(2 \\times 10^{-7}\\) N per metre.\n" +
        "- **Two electron beams side by side:** electrically they repel (like charges); magnetically they attract (parallel currents). The magnetic pull is smaller by the factor \\(\\dfrac{v^2}{c^2}\\), so overall they repel and the beams **diverge**.",
      formula: {
        label: "Force between parallel wires",
        latex: "\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
      },
      authoredExample: {
        prompt: "Two long parallel wires 10 cm apart carry 5 A and 8 A in the same direction. Find the force on each metre of wire.",
        steps: [
          "\\(\\dfrac{F}{l} = \\dfrac{2 \\times 10^{-7} \\times 5 \\times 8}{0.1} = 8 \\times 10^{-5}\\) N/m.",
          "The currents are in the same direction, so the force is attractive.",
        ],
        answer: "8 × 10⁻⁵ N/m, attractive",
      },
      selfCheckExample: {
        prompt: "The current in each of two parallel wires is doubled and the distance between them is doubled. How does the force per metre change?",
        steps: ["\\(\\dfrac{F}{l} \\propto \\dfrac{I_1I_2}{d}\\): \\(\\dfrac{2 \\times 2}{2} = 2\\) times."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "Do two wires with currents in opposite directions attract or repel?", answer: "They repel" },
        { prompt: "Define one ampere.", answer: "The current in two infinitely long parallel wires 1 m apart in vacuum that gives 2 × 10⁻⁷ N per metre of length" },
      ],
      pyqExampleId: "0c06635e-4322-4fa1-8fec-251f403cd1e7",
      traps: [
        {
          title: "Electron beams taken as parallel currents only",
          body: "Moving electrons also repel electrically, and that repulsion wins. Two beams in the same direction diverge, they do not converge.",
        },
        {
          title: "Like currents repel",
          body: "For currents it is the reverse of charges: parallel currents ATTRACT, opposite currents repel.",
        },
      ],
    },
  ],
};
