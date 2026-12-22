import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_COULOMB_NOTE: SubtopicNote = {
  subtopicName: "Coulomb's Law and Forces Between Multiple Charges",
  title: "Coulomb's Law, its Vector Form and the Superposition Principle",
  oneLineDefinition:
    "Two point charges push or pull each other with a force q₁q₂/(4πε₀r²) along the line joining them, and with several charges the net force on one is the vector sum of the forces from each, taken one at a time.",
  whyItMatters:
    "3 questions, one each in 2025 Exam 1, 2026 Exam 1 and 2026 Exam 2. The 2025 MCQ asked whether bringing in a third charge changes the force between two others; 2026 Exam 1 asked Coulomb's law in vector form with its terms explained and the SI unit of charge (3 marks); 2026 Exam 2 asked the size of two identical charges from the force between them (2 marks).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-vector-form",
      name: "Coulomb's law and its vector form",
      intuition:
        "Two charges feel each other across empty space. Like charges push apart and unlike charges pull together. The push grows with the product of the charges and falls fast with distance: double the gap and the force drops to a quarter. The vector form adds the direction, which is always along the line joining the two charges.",
      definition:
        "- **Statement:** the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, and it acts along the line joining them.\n" +
        "- **Size (in vacuum or air):** \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{|q_1 q_2|}{r^2}\\), with \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².\n" +
        "- **Vector form:** \\(\\vec{F}_{21} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r_{21}^2}\\hat{r}_{21}\\) is the force on \\(q_2\\) due to \\(q_1\\); \\(r_{21}\\) is the distance between them and \\(\\hat{r}_{21}\\) the unit vector from \\(q_1\\) towards \\(q_2\\).\n" +
        "- If \\(q_1 q_2\\) is positive, the force on \\(q_2\\) points away from \\(q_1\\) (repulsion); if negative, towards \\(q_1\\) (attraction). One formula covers both cases.\n" +
        "- **Third law:** \\(\\vec{F}_{12} = -\\vec{F}_{21}\\).\n" +
        "- \\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻² is the permittivity of free space.\n" +
        "- **SI unit of charge, the coulomb:** 1 C is the charge that flows past a point in 1 s when a steady current of 1 A flows. Two charges of 1 C each, 1 m apart in vacuum, would repel with \\(9 \\times 10^9\\) N, so 1 C is a very large charge.",
      formula: {
        label: "Coulomb's law in vector form",
        latex: "\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q_1 q_2}{r_{21}^2}\\,\\hat{r}_{21}",
        symbols: [
          { symbol: "\\(q_1, q_2\\)", meaning: "the two point charges, with their signs" },
          { symbol: "\\(r_{21}\\)", meaning: "distance between the charges, in metre" },
          { symbol: "\\(\\hat{r}_{21}\\)", meaning: "unit vector pointing from q₁ to q₂" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space" },
        ],
      },
      authoredExample: {
        prompt: "Charges \\(q_1 = +2\\ \\mu\\)C and \\(q_2 = +8\\ \\mu\\)C are 0.4 m apart in air, with \\(q_2\\) to the right of \\(q_1\\). Find the force on \\(q_2\\), in size and direction, and the force on \\(q_1\\).",
        steps: [
          "Given: \\(q_1 = 2 \\times 10^{-6}\\) C, \\(q_2 = 8 \\times 10^{-6}\\) C, \\(r = 0.4\\) m.",
          "Formula: \\(F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r^2}\\).",
          "Substitution: \\(F = \\dfrac{9 \\times 10^9 \\times 2 \\times 10^{-6} \\times 8 \\times 10^{-6}}{(0.4)^2} = \\dfrac{0.144}{0.16} = 0.9\\) N.",
          "\\(q_1 q_2\\) is positive, so \\(\\vec{F}_{21}\\) points along \\(\\hat{r}_{21}\\), away from \\(q_1\\): to the right.",
          "By \\(\\vec{F}_{12} = -\\vec{F}_{21}\\), \\(q_1\\) feels 0.9 N to the left.",
        ],
        answer: "0.9 N on q₂ to the right; 0.9 N on q₁ to the left (repulsion)",
      },
      selfCheckExample: {
        prompt: "The force on charge B due to charge A is 0.25 N, directed towards A. What is the force on A due to B?",
        steps: [
          "\\(\\vec{F}_{12} = -\\vec{F}_{21}\\): the same size, opposite direction.",
          "So A feels 0.25 N directed towards B. The charges attract, so they are unlike.",
        ],
        answer: "0.25 N, towards B",
      },
      practiceSet: [
        { prompt: "Write the value of the permittivity of free space with its unit.", answer: "ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²" },
        { prompt: "In the vector form of Coulomb's law, which way does the unit vector \\(\\hat{r}_{21}\\) point?", answer: "From q₁ towards q₂" },
        { prompt: "Define one coulomb in terms of current.", answer: "The charge that flows past a point in 1 s when a steady current of 1 A flows" },
      ],
      pyqExampleId: "e8cf105e-bf8d-46db-9f7b-1933e6ab8ce3",
      traps: [
        {
          title: "Terms left unexplained",
          body: "\"Explain the terms\" wants each symbol named: q₁ and q₂, the distance r₂₁, the unit vector \\(\\hat{r}_{21}\\) and ε₀, and which charge the force acts on. A bare formula answers only part of the question.",
        },
        {
          title: "Subscripts read backwards",
          body: "\\(\\vec{F}_{21}\\) is the force ON \\(q_2\\) BY \\(q_1\\), and \\(\\hat{r}_{21}\\) points from \\(q_1\\) to \\(q_2\\). Swapping the order flips the direction of the force.",
        },
        {
          title: "Point charges only",
          body: "Coulomb's law is for point charges, whose separation is clearly defined. For charged spheres far apart, r is measured between their centres.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapef-coulomb-numericals",
      name: "Coulomb's law numericals: a force, a charge or a distance",
      intuition:
        "Coulomb's law links four things: two charges, the gap between them and the force. Know any three and you can find the fourth. Most marks are lost before the formula, in turning microcoulombs and centimetres into coulombs and metres.",
      definition:
        "- Write the law first: \\(F = 9 \\times 10^9 \\times \\dfrac{q_1 q_2}{r^2}\\), with the charges in coulomb and r in metre.\n" +
        "- **Rearranged:** \\(r^2 = \\dfrac{9 \\times 10^9 \\times q_1 q_2}{F}\\); for two equal charges \\(q^2 = \\dfrac{F r^2}{9 \\times 10^9}\\). Take the square root at the end.\n" +
        "- **Convert first:** 1 mC = 10⁻³ C, 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C, 1 cm = 10⁻² m.\n" +
        "- **Scaling:** F is proportional to \\(q_1 q_2\\) and to \\(\\dfrac{1}{r^2}\\). Halving the distance makes the force 4 times; doubling one charge doubles it.\n" +
        "- Put sizes of the charges into the formula, then say from their signs whether the force is attraction or repulsion.",
      formula: {
        label: "Size of the Coulomb force",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q_1 q_2}{r^2} = 9 \\times 10^9\\,\\frac{q_1 q_2}{r^2}",
      },
      authoredExample: {
        prompt: "Charges of \\(+3\\ \\mu\\)C and \\(-12\\ \\mu\\)C attract each other with a force of 3.6 N in air. How far apart are they?",
        steps: [
          "Given: \\(q_1 = 3 \\times 10^{-6}\\) C, \\(q_2 = 12 \\times 10^{-6}\\) C (sizes), \\(F = 3.6\\) N.",
          "Formula: \\(r^2 = \\dfrac{9 \\times 10^9 \\times q_1 q_2}{F}\\).",
          "Substitution: \\(r^2 = \\dfrac{9 \\times 10^9 \\times 3 \\times 10^{-6} \\times 12 \\times 10^{-6}}{3.6} = \\dfrac{0.324}{3.6} = 0.09\\) m².",
          "\\(r = \\sqrt{0.09} = 0.3\\) m.",
        ],
        answer: "0.3 m (30 cm)",
      },
      selfCheckExample: {
        prompt: "Two charges 0.5 m apart exert a force of 8 N on each other. One charge is doubled and the distance between them is halved. Find the new force.",
        steps: [
          "F is proportional to \\(\\dfrac{q_1 q_2}{r^2}\\).",
          "Doubling one charge multiplies F by 2; halving r multiplies it by 4. New force \\(= 8 \\times 2 \\times 4 = 64\\) N.",
        ],
        answer: "64 N",
      },
      practiceSet: [
        { prompt: "Find the force between charges of \\(5\\ \\mu\\)C and \\(2\\ \\mu\\)C placed 0.15 m apart in air.", answer: "4 N" },
        { prompt: "Two charges of 1 C each are placed 1 km apart in vacuum. Find the force between them.", answer: "9 × 10³ N" },
        { prompt: "Both charges of a pair are doubled and the distance between them is kept the same. By what factor does the force change?", answer: "It becomes 4 times" },
      ],
      pyqExampleId: "2c42225e-e886-486f-98e5-5f2fdc6503ba",
      traps: [
        {
          title: "Distance not squared",
          body: "The distance enters as r². Forgetting to square it gives a wrong answer even when every other step is right.",
        },
        {
          title: "Square root forgotten",
          body: "When the unknown is a charge or a distance, the working first gives q² or r². Take the square root before writing the answer, and end with the unit, C or m.",
        },
        {
          title: "Units left as cm and μC",
          body: "Turn every quantity into SI before substituting. A 30 cm gap is 0.3 m, so r² is 0.09 m², not 900.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapef-superposition",
      name: "Forces between several charges: the superposition principle",
      intuition:
        "With three or more charges, take them two at a time. Each pair pushes or pulls exactly as Coulomb's law says, as if the others were not there. The force a charge actually feels is all these separate forces added as arrows.",
      definition:
        "- **Superposition principle:** the force on a charge due to several other charges is the vector sum of the forces that each of them exerts on it, taken one at a time.\n" +
        "- The force between two charges is not changed by other charges nearby. A new charge adds a force of its own; it leaves the old forces as they were.\n" +
        "- \\(\\vec{F}_1 = \\vec{F}_{12} + \\vec{F}_{13} + \\dots + \\vec{F}_{1n}\\).\n" +
        "- **Along one line:** give each force a sign (+ for one direction, − for the other) and add.\n" +
        "- **At an angle θ:** use the parallelogram law, \\(F = \\sqrt{F_a^2 + F_b^2 + 2F_aF_b\\cos\\theta}\\).",
      formula: {
        label: "Superposition of forces",
        latex: "\\vec{F}_1 = \\vec{F}_{12} + \\vec{F}_{13} + \\dots + \\vec{F}_{1n}",
      },
      authoredExample: {
        prompt: "Three charges lie on the x-axis: \\(q_A = +4\\ \\mu\\)C at x = 0, \\(q_B = +1\\ \\mu\\)C at x = 0.2 m and \\(q_C = -2\\ \\mu\\)C at x = 0.3 m. Find the net force on \\(q_B\\).",
        steps: [
          "Force by A on B: \\(F_{BA} = \\dfrac{9 \\times 10^9 \\times 4 \\times 10^{-6} \\times 1 \\times 10^{-6}}{(0.2)^2} = \\dfrac{0.036}{0.04} = 0.9\\) N. Like charges, so B is pushed away from A: along +x.",
          "Force by C on B: \\(F_{BC} = \\dfrac{9 \\times 10^9 \\times 1 \\times 10^{-6} \\times 2 \\times 10^{-6}}{(0.1)^2} = \\dfrac{0.018}{0.01} = 1.8\\) N. Unlike charges, so B is pulled towards C: along +x.",
          "Both act along +x, so \\(F = 0.9 + 1.8 = 2.7\\) N.",
        ],
        answer: "2.7 N along +x, towards q_C",
      },
      selfCheckExample: {
        prompt: "A charge feels a force of 0.3 N from one charge and 0.4 N from another, the two forces at right angles. Find the net force.",
        steps: ["\\(F = \\sqrt{(0.3)^2 + (0.4)^2} = \\sqrt{0.25} = 0.5\\) N."],
        answer: "0.5 N",
      },
      practiceSet: [
        { prompt: "A charge feels 2 N along +x from one charge and 5 N along −x from another. Find the net force.", answer: "3 N along −x" },
        { prompt: "Two forces, each of size F, act on a charge at right angles to each other. Find the net force.", answer: "√2 F, at 45° to each" },
        { prompt: "Is the net force on a charge the algebraic sum or the vector sum of the separate forces?", answer: "The vector sum" },
      ],
      pyqExampleId: "903ad246-54cc-47c7-90e0-210763c19fc2",
      traps: [
        {
          title: "Net force and one force mixed up",
          body: "A new charge nearby changes the NET force on a charge, but not the force that any one other charge exerts on it. Options such as \"increases\" or \"decreases\" catch the student who mixes the two.",
        },
        {
          title: "Sizes added at an angle",
          body: "Forces at an angle add as vectors. Forces of 6 N and 8 N at right angles make 10 N, not 14 N.",
        },
        {
          title: "Direction guessed",
          body: "Fix each force's direction from its pair of signs before adding: like charges push the charge away, unlike charges pull it closer.",
        },
      ],
    },
  ],
};
