import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law and Forces Between Multiple Charges",
  title: "Coulomb's Law and Forces Between Multiple Charges",
  oneLineDefinition:
    "The force between two point charges goes as the product of the charges over the square of the distance, falls by a factor K in a medium, and adds as vectors when there are several charges.",
  whyItMatters:
    "7 questions, all one-mark MCQs from the 2024, 2025 and 2026 papers. Four of them ask for a dielectric constant from the force in air and in a medium: 80 N falling to 8 N came in 2024, 2025 and 2026. The others ask the unit of ε₀ (2025), what happens to the electric and gravitational forces between two electrons when K becomes infinite (2026), and the new force when −5 μC is added to charges of +3 μC and +8 μC (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-coulomb-law",
      name: "Coulomb's law",
      intuition:
        "Two charges push or pull each other along the line joining them. Double either charge and the force doubles; double the distance and the force drops to a quarter. Like charges repel, unlike charges attract.",
      definition:
        "- **Statement:** the force between two point charges at rest is proportional to the product of the charges and inversely proportional to the square of the distance between them, and acts along the line joining them.\n" +
        "- In vacuum: \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{q_1 q_2}{r^2}\\), with \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².\n" +
        "- \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻² is the permittivity of free space.\n" +
        "- **One coulomb:** the charge that repels an equal charge 1 m away in vacuum with a force of \\(9 \\times 10^9\\) N.\n" +
        "- **Vector form:** \\(\\vec{F}_{21} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r^2}\\,\\hat{r}_{21}\\), and \\(\\vec{F}_{12} = -\\vec{F}_{21}\\): the forces obey Newton's third law.\n" +
        "- **Superposition:** the force on one charge from several others is the vector sum of the forces each exerts alone.",
      formula: {
        label: "Coulomb's law",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q_1 q_2}{r^{2}}, \\qquad \\varepsilon_0 = \\frac{q_1 q_2}{4\\pi F r^{2}}",
      },
      authoredExample: {
        prompt:
          "Find the force between charges of \\(+2\\ \\mu\\text{C}\\) and \\(-5\\ \\mu\\text{C}\\) placed 30 cm apart in air. Is it attractive or repulsive?",
        steps: [
          "Given: \\(q_1 = 2 \\times 10^{-6}\\) C, \\(q_2 = 5 \\times 10^{-6}\\) C (size), \\(r = 0.3\\) m.",
          "Formula: \\(F = 9 \\times 10^9\\,\\dfrac{q_1 q_2}{r^2}\\).",
          "\\(F = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-6} \\times 5 \\times 10^{-6}}{0.09} = 1\\) N.",
          "The charges have opposite signs, so the force is attractive.",
        ],
        answer: "1 N, attractive",
      },
      selfCheckExample: {
        prompt: "The distance between two charges is tripled. What happens to the force between them?",
        steps: ["\\(F \\propto \\dfrac{1}{r^2}\\), so the force becomes \\(\\dfrac{1}{9}\\) of its value."],
        answer: "It falls to one ninth",
      },
      practiceSet: [
        { prompt: "What is the SI unit of ε₀?", answer: "C² N⁻¹ m⁻²" },
        { prompt: "What is the value of 1/(4πε₀)?", answer: "9 × 10⁹ N m² C⁻²" },
        { prompt: "Do the forces two charges exert on each other obey Newton's third law?", answer: "Yes: equal in size, opposite in direction" },
      ],
      pyqExampleId: "cb163f71-a0e7-4bdf-9abb-29469e844954",
      traps: [
        {
          title: "Unit of ε₀ turned upside down",
          body: "\\(\\varepsilon_0 = \\dfrac{q_1 q_2}{4\\pi F r^2}\\), so its unit is C²/(N m²). N m²/C² is the unit of \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\), not of ε₀.",
        },
        {
          title: "Distance in centimetres",
          body: "Put r in metres before squaring. 30 cm is 0.3 m, so r² is 0.09 m², not 900.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-medium",
      name: "Force in a dielectric medium",
      intuition:
        "Put the same two charges in water or oil, at the same distance, and the force between them becomes weaker. The medium's molecules line up and partly cancel the field of each charge. The factor by which the force drops is the medium's dielectric constant.",
      definition:
        "- In a medium of permittivity ε: \\(F_m = \\dfrac{1}{4\\pi\\varepsilon}\\,\\dfrac{q_1 q_2}{r^2}\\).\n" +
        "- **Dielectric constant** (relative permittivity): \\(K = \\dfrac{\\varepsilon}{\\varepsilon_0} = \\dfrac{F_{\\text{air}}}{F_{\\text{medium}}}\\) for the same charges at the same distance. It has no unit.\n" +
        "- So \\(F_m = \\dfrac{F_{\\text{air}}}{K}\\). K is 1 for vacuum (about 1 for air), 80 for water, and infinite for a metal.\n" +
        "- If the medium changes from one with constant \\(K_1\\) to one with \\(K_2\\), \\(F_1 K_1 = F_2 K_2\\).\n" +
        "- The gravitational force between two masses does not depend on the medium.",
      formula: {
        label: "Force in a medium",
        latex: "F_{\\text{medium}} = \\frac{F_{\\text{air}}}{K}, \\qquad K = \\frac{\\varepsilon}{\\varepsilon_0} = \\frac{F_{\\text{air}}}{F_{\\text{medium}}}",
      },
      authoredExample: {
        prompt:
          "The force between two charges in air is 0.24 N. They are placed at the same distance in glycerine and the force becomes 0.006 N. Find the dielectric constant of glycerine.",
        steps: [
          "Formula: \\(K = \\dfrac{F_{\\text{air}}}{F_{\\text{medium}}}\\).",
          "\\(K = \\dfrac{0.24}{0.006} = 40\\).",
        ],
        answer: "K = 40",
      },
      selfCheckExample: {
        prompt: "Two charges repel with 36 N in air. What is the force between them at the same distance in a medium of K = 4?",
        steps: ["\\(F = \\dfrac{36}{4} = 9\\) N, still repulsive."],
        answer: "9 N",
      },
      practiceSet: [
        { prompt: "What is the dielectric constant of a metal?", answer: "Infinite" },
        { prompt: "Does the dielectric constant have a unit?", answer: "No: it is a ratio" },
        { prompt: "Two electrons are put in a medium of infinite K. What happens to the gravitational force between them?", answer: "Nothing: it does not depend on the medium" },
      ],
      pyqExampleId: "ca8cbbbb-82ea-4ab1-bf98-6a8c68e208f4",
      traps: [
        {
          title: "Ratio the wrong way up",
          body: "The force in a medium is SMALLER, so K = F(air)/F(medium) is more than 1. 80 N to 8 N gives K = 10, never 0.1.",
        },
        {
          title: "A medium changing gravity",
          body: "Only the electric force is divided by K. In a medium of infinite K the electric force becomes zero, while the gravitational force stays as it was.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-change",
      name: "New force after the charges or distance change",
      intuition:
        "When the charges or the distance change, there is no need to recompute the force from scratch. Take the ratio: everything else in Coulomb's law cancels. Then look at the new signs to decide whether the force now pulls or pushes.",
      definition:
        "- \\(\\dfrac{F'}{F} = \\dfrac{|q_1' q_2'|}{|q_1 q_2|}\\left(\\dfrac{r}{r'}\\right)^2\\).\n" +
        "- **Adding charge:** a charge given to a body adds to what it had, with sign. \\(+3\\ \\mu\\text{C}\\) given \\(-5\\ \\mu\\text{C}\\) becomes \\(-2\\ \\mu\\text{C}\\).\n" +
        "- **Nature of the force:** like signs repel, unlike signs attract. A change of sign of one charge turns repulsion into attraction.\n" +
        "- **Touching identical spheres:** each takes half the total, so find the new charges first and then the ratio.",
      formula: {
        label: "Ratio of the new force to the old",
        latex: "\\frac{F'}{F} = \\frac{|q_1' q_2'|}{|q_1 q_2|}\\left(\\frac{r}{r'}\\right)^{2}",
      },
      authoredExample: {
        prompt:
          "Two charges of \\(+4\\ \\mu\\text{C}\\) and \\(+6\\ \\mu\\text{C}\\) repel with a force F. Each is given an extra \\(-7\\ \\mu\\text{C}\\), and the distance is halved. Find the new force and its nature.",
        steps: [
          "New charges: \\(4 - 7 = -3\\ \\mu\\text{C}\\) and \\(6 - 7 = -1\\ \\mu\\text{C}\\).",
          "\\(\\dfrac{F'}{F} = \\dfrac{3 \\times 1}{4 \\times 6} \\times \\left(\\dfrac{r}{r/2}\\right)^2 = \\dfrac{3}{24} \\times 4 = \\dfrac{1}{2}\\).",
          "Both charges are now negative, so the force is still repulsive.",
        ],
        answer: "F/2, repulsive",
      },
      selfCheckExample: {
        prompt: "Each of two charges is doubled and the distance between them is doubled. How does the force change?",
        steps: ["\\(\\dfrac{F'}{F} = \\dfrac{2 \\times 2}{1} \\times \\left(\\dfrac{1}{2}\\right)^2 = 1\\)."],
        answer: "It stays the same",
      },
      practiceSet: [
        { prompt: "One of two attracting charges changes sign. What is the new nature of the force?", answer: "Repulsive" },
        { prompt: "The distance between two charges is halved. By what factor does the force change?", answer: "It becomes four times" },
      ],
      pyqExampleId: "e0cd8e85-5713-4fab-b08c-a83d5edda9a0",
      traps: [
        {
          title: "Forgetting to check the sign",
          body: "After charge is added, one of the charges may change sign. The size of the force comes from the ratio; its nature comes from the new signs. Many wrong options give the right size with the wrong nature.",
        },
        {
          title: "Squaring the distance ratio the wrong way",
          body: "Force goes as 1/r². If r becomes r/2, the force becomes 4 times, not half.",
        },
      ],
    },
  ],
};
