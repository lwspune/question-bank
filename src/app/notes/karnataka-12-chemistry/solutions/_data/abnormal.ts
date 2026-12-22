import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_ABNORMAL_NOTE: SubtopicNote = {
  subtopicName: "Abnormal Molar Masses",
  title: "Abnormal Molar Masses and van't Hoff's Factor",
  oneLineDefinition:
    "When a solute dissociates or associates in solution, the number of particles changes, so a colligative property gives a molar mass higher or lower than the true one; the van't Hoff factor i corrects for it.",
  whyItMatters:
    "1 question, a 2026 Part A fill in the blank: the value of the van't Hoff factor for a non-electrolyte. Learn what i means in particles, and its value for a solute that splits, a solute that pairs and a solute that does neither.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacso-vant-hoff",
      name: "The van't Hoff factor i in dissociation and association",
      intuition:
        "A colligative property counts particles and nothing else. Potassium sulphate breaks into three ions in water, so its solution behaves as if it held three times as much solute. Ethanoic acid molecules pair up in benzene, so they count as about half as many.",
      definition:
        "- **Abnormal molar mass:** a molar mass found from a colligative property that is either lower or higher than the expected or normal value.\n" +
        "- **van't Hoff factor:** \\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{\\text{observed colligative property}}{\\text{calculated colligative property}} = \\dfrac{\\text{total number of moles of particles after}}{\\text{number of moles of particles before}}\\) association or dissociation.\n" +
        "- **Dissociation** (KCl, K₂SO₄ in water): more particles, \\(i > 1\\). For complete dissociation, i = the number of ions from one formula unit, with a polyatomic ion such as SO₄²⁻ counted as one ion.\n" +
        "- **Association** (ethanoic acid dimerising in benzene by hydrogen bonding): fewer particles, \\(i < 1\\).\n" +
        "- **Neither** (a non-electrolyte such as glucose or urea): \\(i = 1\\).\n" +
        "- The colligative formulas take i as a multiplier: \\(\\Delta T_b = iK_b m\\), \\(\\Delta T_f = iK_f m\\), \\(\\pi = i\\dfrac{n_2 RT}{V}\\), and the relative lowering of vapour pressure \\(= i\\dfrac{n_2}{n_1}\\).",
      formula: {
        label: "van't Hoff factor",
        latex: "i = \\frac{\\text{normal molar mass}}{\\text{abnormal molar mass}}, \\qquad \\Delta T_f = i K_f m",
      },
      authoredExample: {
        prompt: "Find the freezing point of a 0.1 m aqueous solution of potassium sulphate, assuming complete dissociation. \\(K_f\\) for water = 1.86 K kg mol⁻¹; water freezes at 273.15 K.",
        steps: [
          "\\(\\text{K}_2\\text{SO}_4 \\rightarrow 2\\text{K}^+ + \\text{SO}_4^{2-}\\): three ions, so \\(i = 3\\).",
          "Formula: \\(\\Delta T_f = iK_f m\\).",
          "\\(\\Delta T_f = 3 \\times 1.86 \\times 0.1 = 0.558\\) K.",
          "Freezing point \\(= 273.15 - 0.558 = 272.592\\) K.",
        ],
        answer: "About 272.59 K",
      },
      selfCheckExample: {
        prompt: "What is the van't Hoff factor for complete dissociation of calcium chloride, and of aluminium sulphate?",
        steps: [
          "\\(\\text{CaCl}_2 \\rightarrow \\text{Ca}^{2+} + 2\\text{Cl}^-\\): count the ions.",
          "\\(\\text{Al}_2(\\text{SO}_4)_3 \\rightarrow 2\\text{Al}^{3+} + 3\\text{SO}_4^{2-}\\): count the ions.",
        ],
        answer: "CaCl₂: i = 3; Al₂(SO₄)₃: i = 5",
      },
      practiceSet: [
        { prompt: "Is the van't Hoff factor greater or less than 1 for ethanoic acid dissolved in benzene? Give the reason.", answer: "Less than 1: its molecules dimerise through hydrogen bonds, so there are fewer particles" },
        { prompt: "A solute has a normal molar mass of 74.5 g mol⁻¹, but its freezing point depression gives 37.25 g mol⁻¹. Find i.", answer: "\\(i = \\dfrac{74.5}{37.25} = 2\\): the solute dissociates into two ions" },
        { prompt: "Define abnormal molar mass.", answer: "A molar mass found from a colligative property that is higher or lower than the expected (normal) value" },
      ],
      pyqExampleId: "a34b651f-2a82-45b1-bbc1-e8f3938c3517",
      traps: [
        {
          title: "Zero for a solute that does not ionise",
          body: "In the word list, 'zero' sits beside 'one'. A non-electrolyte still gives particles, one for each molecule, so i = 1, never 0.",
        },
        {
          title: "Counting atoms, not ions",
          body: "K₂SO₄ gives two K⁺ and ONE SO₄²⁻, so i = 3, not 7. A polyatomic ion stays a single particle.",
        },
        {
          title: "i above 1 for association",
          body: "Association joins molecules, so there are FEWER particles and i is below 1. Dissociation is what pushes i above 1.",
        },
      ],
    },
  ],
};
