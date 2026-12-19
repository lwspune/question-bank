import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law and Forces Between Multiple Charges",
  title: "Coulomb's Law and Forces Between Multiple Charges",
  oneLineDefinition:
    "Two point charges push or pull each other with a force proportional to the product of the charges and inversely proportional to the square of the distance between them; a medium of dielectric constant K cuts the force K times.",
  whyItMatters:
    "5 questions, one from 2022, two from 2025 and two from 2026. Four are MCQs: the vector form of the law (2022), what happens to the force when the distance and one charge are both halved (2025), the effect of a dielectric between two charges (2025) and the fact that the law holds for point charges (2026). The one written question asked the unit and dimensional formula of ε₀ (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-coulomb-law",
      name: "Coulomb's law and how the force scales",
      intuition:
        "Double either charge and the force doubles. Double the distance and the force falls to a quarter, because it goes as one over the distance squared. Like charges repel and unlike charges attract, always along the line joining them.",
      definition:
        "- **Statement:** the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, and acts along the line joining them.\n" +
        "- **In vacuum:** \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\), with \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².\n" +
        "- **Vector form:** \\(\\vec{F}_{21} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\hat{r}_{21} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{|\\vec{r}_{21}|^3}\\vec{r}_{21}\\), since \\(\\hat{r} = \\dfrac{\\vec{r}}{|\\vec{r}|}\\).\n" +
        "- It holds for **point charges** (or charged bodies small compared with their separation). A spread-out charge is split into small point charges and the forces are added.\n" +
        "- **Superposition:** the force on one charge due to several others is the vector sum of the forces each would exert alone.",
      formula: {
        label: "Coulomb's law",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the two point charges, in coulomb" },
          { symbol: "\\(r\\)", meaning: "the distance between them, in metre" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
        ],
      },
      authoredExample: {
        prompt: "Two point charges exert a force F on each other. Both charges are tripled and the distance between them is doubled. Find the new force.",
        steps: [
          "\\(F' = \\dfrac{k(3q_1)(3q_2)}{(2r)^2} = \\dfrac{9}{4}\\dfrac{kq_1q_2}{r^2}\\).",
          "So \\(F' = \\dfrac{9}{4}F = 2.25F\\).",
        ],
        answer: "9F/4",
      },
      selfCheckExample: {
        prompt: "Find the force between charges of \\(4\\ \\mu\\)C and \\(5\\ \\mu\\)C placed 0.3 m apart in air.",
        steps: [
          "\\(F = 9 \\times 10^9 \\times \\dfrac{4 \\times 10^{-6} \\times 5 \\times 10^{-6}}{(0.3)^2}\\).",
          "\\(F = 9 \\times 10^9 \\times \\dfrac{20 \\times 10^{-12}}{0.09} = 2\\) N, repulsive.",
        ],
        answer: "2 N, repulsive",
      },
      practiceSet: [
        { prompt: "By what factor does the force between two charges change when the distance between them is made one third?", answer: "It becomes 9 times" },
        { prompt: "Write the value of \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\) in SI units.", answer: "9 × 10⁹ N m² C⁻²" },
        { prompt: "Why does Coulomb's law need point charges?", answer: "Only then is the distance r between the charges well defined" },
      ],
      pyqExampleId: "f5e009c9-e9b6-48a2-b6da-1ad8c006494e",
      traps: [
        {
          title: "Forgetting to square the distance",
          body: "Halving r makes the force 4 times, not 2 times. Square the change in distance before combining it with the change in charge.",
        },
        {
          title: "Wrong power of r in the vector form",
          body: "With the unit vector \\(\\hat{r}\\) the denominator is \\(r^2\\); with the full vector \\(\\vec{r}\\) it is \\(|\\vec{r}|^3\\). An option with \\(\\vec{r}\\) over \\(r^2\\) has the wrong dimensions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpef-medium",
      name: "Force in a medium and the constant ε₀",
      intuition:
        "A dielectric between two charges gets polarised: its molecules turn slightly so that their ends face the charges. That partly screens each charge from the other, so the force falls. The dielectric constant K says by how many times.",
      definition:
        "- **In a medium:** \\(F_m = \\dfrac{1}{4\\pi\\varepsilon_0 K}\\dfrac{q_1q_2}{r^2} = \\dfrac{F_{air}}{K}\\).\n" +
        "- **Dielectric constant** (relative permittivity): \\(K = \\varepsilon_r = \\dfrac{\\varepsilon}{\\varepsilon_0} = \\dfrac{F_{air}}{F_{medium}}\\). It has no unit; K = 1 for vacuum and about 80 for water.\n" +
        "- Since K is more than 1 for every medium, the force always DECREASES when a dielectric fills the space.\n" +
        "- **Unit of ε₀:** from \\(\\varepsilon_0 = \\dfrac{q_1q_2}{4\\pi F r^2}\\), it is C² N⁻¹ m⁻², the same as F m⁻¹.\n" +
        "- **Dimensions of ε₀:** \\(\\dfrac{[\\text{A}^2\\text{T}^2]}{[\\text{MLT}^{-2}][\\text{L}^2]} = [\\text{M}^{-1}\\text{L}^{-3}\\text{T}^4\\text{A}^2]\\).",
      formula: {
        label: "Force in a medium",
        latex: "F_m = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q_1 q_2}{r^2}, \\qquad K = \\frac{F_{air}}{F_m}",
      },
      authoredExample: {
        prompt: "Two charges repel each other with 1.6 N in air. The space between them is filled with oil of dielectric constant 4, the distance unchanged. Find the new force.",
        steps: [
          "\\(F_m = \\dfrac{F_{air}}{K} = \\dfrac{1.6}{4}\\).",
          "\\(F_m = 0.4\\) N, still repulsive.",
        ],
        answer: "0.4 N",
      },
      selfCheckExample: {
        prompt: "The force between two charges is 18 N in air and 6 N in a liquid at the same separation. Find the dielectric constant of the liquid.",
        steps: ["\\(K = \\dfrac{F_{air}}{F_m} = \\dfrac{18}{6} = 3\\)."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "What is the dielectric constant of vacuum?", answer: "1" },
        { prompt: "Does the dielectric constant have a unit?", answer: "No. It is a ratio of two forces (or two permittivities)." },
      ],
      pyqExampleId: "397089fe-4eb6-4b96-889d-ed5bda95aa63",
      traps: [
        {
          title: "Thinking a dielectric can raise the force",
          body: "K is greater than 1 for every material medium, so the force in a medium is always smaller than in air. \"Increase\" and \"remain same\" are wrong.",
        },
        {
          title: "Dimensions of charge written as [A]",
          body: "Charge is current × time, so its dimensions are [AT], and q² gives [A²T²]. Using [A] alone gives the wrong formula for ε₀.",
        },
      ],
    },
  ],
};
