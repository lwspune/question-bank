import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CK_COLLISION_NOTE: SubtopicNote = {
  subtopicName: "Collision Theory of Chemical Reactions",
  title: "Collision Theory: Collision Frequency and Effective Collisions",
  oneLineDefinition:
    "Collision theory says molecules react when they collide; the number of collisions per second per unit volume is the collision frequency Z, and only collisions with enough energy and the proper orientation are effective.",
  whyItMatters:
    "1 question: a 2024 fill in the blank asking the name for the number of collisions per second per unit volume of the reaction mixture (collision frequency).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacck-collision-frequency",
      name: "Collision frequency and the collision theory rate",
      intuition:
        "Picture dodgem cars in a hall. The more cars there are and the faster they move, the more bumps happen each second in each part of the floor: that count is the collision frequency. But most bumps are gentle and change nothing. A reaction happens only when a bump is hard enough and lands the right way round.",
      definition:
        "- **Collision theory** rests on the kinetic theory of gases: reactant molecules are taken as hard spheres, and reaction happens when they collide.\n" +
        "- **Collision frequency (Z):** the number of collisions per second per unit volume of the reaction mixture.\n" +
        "- For a bimolecular elementary reaction \\(\\text{A} + \\text{B} \\rightarrow\\) products: rate \\(= Z_{\\text{AB}}\\,e^{-E_a/RT}\\), where \\(e^{-E_a/RT}\\) is the fraction of molecules with energy equal to or greater than \\(E_a\\).\n" +
        "- Comparing with \\(k = A\\,e^{-E_a/RT}\\), the Arrhenius factor A is related to the collision frequency.\n" +
        "- For complex molecules not every energetic collision gives products, so a **probability or steric factor P** is added: rate \\(= P\\,Z_{\\text{AB}}\\,e^{-E_a/RT}\\).\n" +
        "- **Effective collision:** one with enough kinetic energy (the threshold energy) **and** proper orientation, so that old bonds break and new ones form.\n" +
        "- **Threshold energy** = activation energy + energy already possessed by the reacting species.",
      formula: {
        label: "Collision theory rate",
        latex: "\\text{rate} = P\\,Z_{\\text{AB}}\\,e^{-E_a/RT}",
        symbols: [
          { symbol: "\\(Z_{\\text{AB}}\\)", meaning: "collision frequency of A and B" },
          { symbol: "\\(e^{-E_a/RT}\\)", meaning: "fraction of molecules with energy at least Ea" },
          { symbol: "\\(P\\)", meaning: "probability or steric factor, for orientation" },
        ],
      },
      authoredExample: {
        prompt:
          "A reaction has \\(E_a = 40\\) kJ mol⁻¹. What fraction of the molecules have energy equal to or greater than \\(E_a\\) at 400 K? (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Fraction \\(x = e^{-E_a/RT}\\), so \\(\\log x = -\\dfrac{E_a}{2.303RT}\\).",
          "\\(\\log x = -\\dfrac{40000}{2.303 \\times 8.314 \\times 400} = -5.223\\).",
          "\\(x = 10^{-5.223} = 5.98 \\times 10^{-6}\\).",
        ],
        answer: "About 6 × 10⁻⁶, so only about six molecules in a million can react on collision",
      },
      selfCheckExample: {
        prompt: "Two molecules collide with more than the threshold energy, but with the wrong ends facing each other. Is the collision effective? Which factor in the collision theory rate deals with this?",
        steps: ["An effective collision needs energy AND proper orientation."],
        answer: "No, they bounce apart; the steric factor P accounts for orientation",
      },
      practiceSet: [
        { prompt: "Define collision frequency.", answer: "The number of collisions per second per unit volume of the reaction mixture" },
        { prompt: "Write the relation between threshold energy and activation energy.", answer: "Threshold energy = activation energy + energy already possessed by the reacting species" },
        { prompt: "In the Arrhenius equation, which factor is related to the collision frequency?", answer: "The Arrhenius (pre-exponential) factor A" },
      ],
      pyqExampleId: "2b8be336-a8eb-4e2a-add3-b73d09e59762",
      traps: [
        {
          title: "Molarity or molality in the blank",
          body: "'Per unit volume' makes a hurried student think of concentration words like molarity. A count of collisions per second per unit volume is the collision frequency.",
        },
        {
          title: "Only the energy condition",
          body: "An effective collision needs enough energy and proper orientation. A definition that gives one condition is half an answer.",
        },
        {
          title: "Threshold energy equals activation energy",
          body: "Threshold energy is the activation energy plus the energy the reactants already have. Do not use the two names for one quantity.",
        },
      ],
    },
  ],
};
