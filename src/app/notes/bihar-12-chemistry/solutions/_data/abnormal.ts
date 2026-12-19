import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SO_ABNORMAL_NOTE: SubtopicNote = {
  subtopicName: "Abnormal Molar Masses",
  title: "Abnormal Molar Masses and the van't Hoff Factor",
  oneLineDefinition:
    "When a solute dissociates or associates in solution, the number of particles changes, so a colligative property gives a molar mass different from the true one; the van't Hoff factor i measures the change.",
  whyItMatters:
    "4 questions: one from 2023, two from 2025 and one from 2026. A 2023 short answer asks what abnormal molecular mass means. The MCQs ask which solution shows abnormal osmotic pressure (common salt, in both 2025 and 2026) and which 1% solution has the highest boiling point (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcso-vant-hoff",
      name: "Abnormal molar mass and the van't Hoff factor",
      intuition:
        "Colligative properties count particles. A salt such as KCl splits into two ions, so the solution behaves as if it had twice as many solute particles, and the molar mass worked out from it comes out about half the true value. A solute whose molecules pair up does the opposite.",
      definition:
        "- **Abnormal molar mass:** a molar mass found from a colligative property that differs from the true (calculated) molar mass.\n" +
        "- **Dissociation** (NaCl, KCl, CaCl₂ in water): more particles, a larger colligative property, an observed molar mass LOWER than the true one; \\(i > 1\\).\n" +
        "- **Association** (ethanoic acid or benzoic acid forming dimers in benzene): fewer particles, an observed molar mass HIGHER than the true one; \\(i < 1\\).\n" +
        "- **van't Hoff factor:** \\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{\\text{observed colligative property}}{\\text{calculated colligative property}}\\).\n" +
        "- With i, the formulas become \\(\\Delta T_b = iK_b m\\), \\(\\Delta T_f = iK_f m\\) and \\(\\pi = iCRT\\).\n" +
        "- Urea, glucose and sucrose neither dissociate nor associate in water: \\(i = 1\\), so their colligative properties are normal.",
      formula: {
        label: "van't Hoff factor",
        latex: "i = \\frac{\\text{normal molar mass}}{\\text{abnormal molar mass}}, \\qquad \\pi = iCRT",
      },
      authoredExample: {
        prompt: "The molar mass of KCl found from the depression of freezing point of its dilute aqueous solution is 39 g mol⁻¹. Its true molar mass is 74.5 g mol⁻¹. Find i and say what it shows.",
        steps: [
          "\\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{74.5}{39}\\).",
          "\\(i \\approx 1.91\\).",
          "\\(i > 1\\), so KCl dissociates into K⁺ and Cl⁻ ions (nearly completely).",
        ],
        answer: "i ≈ 1.91; KCl dissociates",
      },
      selfCheckExample: {
        prompt: "Benzoic acid dimerises in benzene. Will its molar mass from a colligative property be higher or lower than 122 g mol⁻¹?",
        steps: ["Association halves the number of particles, so the observed property is smaller and the molar mass found is larger."],
        answer: "Higher (close to 244 g mol⁻¹ if dimerisation is complete)",
      },
      practiceSet: [
        { prompt: "What is the van't Hoff factor of K₂SO₄ if it dissociates completely?", answer: "3 (2 K⁺ and 1 SO₄²⁻)" },
        { prompt: "Write the osmotic pressure equation for an electrolyte.", answer: "\\(\\pi = iCRT\\)" },
        { prompt: "Is i greater or less than 1 for a solute that associates?", answer: "Less than 1" },
      ],
      pyqExampleId: "01437b41-40e4-4c2f-8d17-8ff555fa68d3",
      traps: [
        {
          title: "Dissociation raises the molar mass",
          body: "Dissociation gives MORE particles, a bigger effect, and so a SMALLER observed molar mass. Association gives a larger one.",
        },
        {
          title: "Urea or glucose as abnormal",
          body: "Urea, glucose and sucrose do not ionise in water, so i = 1. The abnormal one in such a list is the salt.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcso-particles",
      name: "Comparing solutions by number of particles",
      intuition:
        "To rank solutions by boiling point, freezing point or osmotic pressure, count the moles of particles in each: moles of solute times i. Whoever has the most particles shows the biggest effect.",
      definition:
        "- **Rule:** effect ∝ \\(i \\times\\) moles of solute (per kg of solvent).\n" +
        "- **Same molality:** compare i only. 0.1 m Al₂(SO₄)₃ (i = 5) > 0.1 m CaCl₂ (i = 3) > 0.1 m KCl (i = 2) > 0.1 m glucose (i = 1).\n" +
        "- **Same mass percent:** compare \\(\\dfrac{i}{M}\\), the moles of particles per gram. A salt with more ions can still lose if its molar mass is much larger.\n" +
        "- Highest boiling point and lowest freezing point go to the solution with the MOST particles.",
      formula: {
        label: "Particles per gram",
        latex: "\\text{moles of particles per gram} = \\frac{i}{M}",
      },
      authoredExample: {
        prompt: "Which has the lowest freezing point: 1% KCl (M = 74.5, i = 2) or 1% MgSO₄ (M = 120, i = 2) or 1% glucose (M = 180, i = 1)?",
        steps: [
          "KCl: \\(\\dfrac{2}{74.5} = 0.0268\\) mol of particles per gram.",
          "MgSO₄: \\(\\dfrac{2}{120} = 0.0167\\).",
          "Glucose: \\(\\dfrac{1}{180} = 0.0056\\).",
          "KCl gives the most particles, so its solution freezes lowest.",
        ],
        answer: "1% KCl",
      },
      selfCheckExample: {
        prompt: "Which has the higher osmotic pressure at the same temperature: 0.1 M NaCl or 0.1 M Na₂SO₄?",
        steps: ["NaCl: i = 2; Na₂SO₄: i = 3. Same C, so compare i."],
        answer: "0.1 M Na₂SO₄",
      },
      practiceSet: [
        { prompt: "Arrange by increasing boiling point: 0.1 m KCl, 0.1 m urea, 0.1 m CaCl₂.", answer: "Urea < KCl < CaCl₂" },
        { prompt: "Which freezes at the lower temperature, 0.2 m glucose or 0.1 m NaCl?", answer: "They are about equal: both give 0.2 mol of particles per kg" },
      ],
      pyqExampleId: "2429090d-d6c5-489a-ab2d-f500ced2128f",
      traps: [
        {
          title: "Picking the salt with most ions at equal mass",
          body: "At equal MASS percent, divide i by M first. CaCl₂ (3 ions, M = 111) gives fewer particles per gram than NaCl (2 ions, M = 58.5).",
        },
        {
          title: "Lowest freezing point means fewest particles",
          body: "More particles depress the freezing point MORE. The lowest freezing point and the highest boiling point both go to the most particles.",
        },
      ],
    },
  ],
};
