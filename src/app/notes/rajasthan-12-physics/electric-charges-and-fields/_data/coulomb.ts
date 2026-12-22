import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EF_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law and Forces Between Multiple Charges",
  title: "Coulomb's Law and Forces Between Multiple Charges",
  oneLineDefinition:
    "Two point charges act on each other with a force k q₁q₂/r² along the line joining them, with k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; the two forces are equal and opposite, and with many charges the forces add as vectors.",
  whyItMatters:
    "3 questions, all MCQs, one in each of 2023, 2025 and 2026: the value of ε₀ with its unit (2023), what the force becomes when the distance grows (2025), and the ratio of the forces two unequal charges exert on each other (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpef-inverse-square",
      name: "Coulomb's law and the inverse square rule",
      intuition:
        "The force grows with each charge and weakens fast with distance. Make one charge three times bigger and the push is three times bigger. Move the charges three times farther apart and the push drops to one ninth, because the distance is squared.",
      definition:
        "- **Statement:** the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them. It acts along the line joining the charges.\n" +
        "- **In vacuum (or air):** \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2} = k\\dfrac{q_1q_2}{r^2}\\).\n" +
        "- Like charges repel and unlike charges attract.\n" +
        "- The law is for **point charges**: bodies whose size is small compared with the distance between them.\n" +
        "- **Forces between multiple charges (superposition):** the force on one charge is the vector sum of the forces that each of the other charges would exert on it alone.\n" +
        "- **Quick scaling:** \\(F \\propto q_1q_2\\) and \\(F \\propto \\dfrac{1}{r^2}\\). Change both, then multiply the two factors.",
      formula: {
        label: "Coulomb's law",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the two point charges, in coulomb" },
          { symbol: "\\(r\\)", meaning: "distance between the charges, in metre" },
          { symbol: "\\(\\dfrac{1}{4\\pi\\varepsilon_0}\\)", meaning: "9 × 10⁹ N m² C⁻² in vacuum or air" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+2\\ \\mu\\)C and \\(+8\\ \\mu\\)C are kept 40 cm apart in air. Find the force between them and say whether it is attractive or repulsive.",
        steps: [
          "Given: \\(q_1 = 2 \\times 10^{-6}\\) C, \\(q_2 = 8 \\times 10^{-6}\\) C, \\(r = 0.4\\) m.",
          "Formula: \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\).",
          "Substitution: \\(F = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-6} \\times 8 \\times 10^{-6}}{(0.4)^2} = \\dfrac{9 \\times 10^9 \\times 16 \\times 10^{-12}}{0.16}\\).",
          "\\(F = 0.9\\) N. Both charges are positive, so the force is repulsive.",
        ],
        answer: "0.9 N, repulsive",
      },
      selfCheckExample: {
        prompt: "Two charges of \\(1\\ \\mu\\)C each repel each other with a force of 0.1 N in air. How far apart are they?",
        steps: [
          "\\(r^2 = \\dfrac{kq_1q_2}{F} = \\dfrac{9 \\times 10^9 \\times 10^{-12}}{0.1} = 0.09\\) m².",
          "\\(r = 0.3\\) m.",
        ],
        answer: "0.3 m (30 cm)",
      },
      practiceSet: [
        { prompt: "Find the force between charges of \\(5\\ \\mu\\)C and \\(2\\ \\mu\\)C placed 0.5 m apart in air.", answer: "0.36 N" },
        { prompt: "A charge sits exactly midway between two equal charges of \\(+1\\ \\mu\\)C. What is the net force on it?", answer: "Zero: the two forces are equal and opposite" },
        { prompt: "Along which line does the Coulomb force between two point charges act?", answer: "Along the line joining the two charges" },
      ],
      pyqExampleId: "4c5034f3-4ef5-4d5f-85e2-17088f59a16e",
      traps: [
        {
          title: "Forgetting to square the change in distance",
          body: "If the distance becomes three times, the force becomes one ninth, not one third. Square the factor for r first, then combine it with any change in the charges.",
        },
        {
          title: "Distance left in centimetres",
          body: "Put r in metres before squaring. 40 cm is 0.4 m, and \\((0.4)^2 = 0.16\\). Squaring 40 gives a force 10000 times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpef-equal-pull",
      name: "Equal and opposite forces, and the constants ε₀ and k",
      intuition:
        "The charges pull or push each other like two people at the ends of one rope. The rope pulls both ends equally, so the small charge and the big charge feel the same size of force, in opposite directions. The constant k only sets how strong that force is in SI units.",
      definition:
        "- The force on \\(q_1\\) due to \\(q_2\\) and the force on \\(q_2\\) due to \\(q_1\\) are **equal in size and opposite in direction**: \\(\\vec{F}_{12} = -\\vec{F}_{21}\\). Coulomb's law obeys Newton's third law.\n" +
        "- The size \\(\\dfrac{kq_1q_2}{r^2}\\) has the product of the two charges in it, so it is the same number for both charges, whichever is larger.\n" +
        "- **Permittivity of free space:** \\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻².\n" +
        "- **The constant k:** \\(k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\times 10^9\\) N m² C⁻².\n" +
        "- The units are upside down of each other: k has N m² C⁻², ε₀ has C² N⁻¹ m⁻².",
      formula: {
        label: "The constants of Coulomb's law",
        latex: "k = \\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\ \\text{N m}^2\\,\\text{C}^{-2}, \\qquad \\varepsilon_0 = 8.854 \\times 10^{-12}\\ \\text{C}^2\\,\\text{N}^{-1}\\,\\text{m}^{-2}",
        symbols: [
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space" },
          { symbol: "\\(k\\)", meaning: "Coulomb's constant in vacuum or air" },
        ],
      },
      authoredExample: {
        prompt: "Starting from \\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻², show that \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\) is about \\(9 \\times 10^9\\) N m² C⁻².",
        steps: [
          "\\(4\\pi\\varepsilon_0 = 4 \\times 3.1416 \\times 8.854 \\times 10^{-12} = 1.1127 \\times 10^{-10}\\) C² N⁻¹ m⁻².",
          "\\(\\dfrac{1}{4\\pi\\varepsilon_0} = \\dfrac{1}{1.1127 \\times 10^{-10}} = 8.99 \\times 10^9\\) N m² C⁻².",
          "Rounded, \\(k = 9 \\times 10^9\\) N m² C⁻².",
        ],
        answer: "8.99 × 10⁹ ≈ 9 × 10⁹ N m² C⁻²",
      },
      selfCheckExample: {
        prompt: "Use \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\) to find the SI unit of \\(\\varepsilon_0\\).",
        steps: [
          "\\(\\varepsilon_0 = \\dfrac{q_1q_2}{4\\pi F r^2}\\).",
          "Unit: \\(\\dfrac{\\text{C} \\times \\text{C}}{\\text{N} \\times \\text{m}^2}\\) = C² N⁻¹ m⁻².",
        ],
        answer: "C² N⁻¹ m⁻²",
      },
      practiceSet: [
        { prompt: "Write the value of the permittivity of free space with its SI unit.", answer: "8.854 × 10⁻¹² C² N⁻¹ m⁻²" },
        { prompt: "Write the value of \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\) with its SI unit.", answer: "9 × 10⁹ N m² C⁻²" },
        { prompt: "How are the directions of the two Coulomb forces in a pair of charges related?", answer: "They are opposite, along the line joining the charges" },
      ],
      pyqExampleId: "c00d6bf5-a850-423f-a3af-bd5d1e986b2f",
      traps: [
        {
          title: "Giving the larger charge the larger force",
          body: "The ratio of the CHARGES is not the ratio of the FORCES. Both forces carry the same product \\(q_1q_2\\), so they are always equal in size, whatever the charges.",
        },
        {
          title: "Mixing up k and ε₀",
          body: "\\(9 \\times 10^9\\) N m² C⁻² is k, that is \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\). ε₀ itself is \\(8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻², with the power of ten NEGATIVE and the units flipped.",
        },
      ],
    },
  ],
};
