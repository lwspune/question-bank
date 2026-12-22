import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_ABNORMAL_NOTE: SubtopicNote = {
  subtopicName: "Abnormal Molar Masses",
  title: "The van't Hoff Factor: Counting Ions for Abnormal Molar Mass",
  oneLineDefinition:
    "When a solute dissociates into ions or associates into bigger units in solution, the number of particles changes, a colligative property gives an abnormal molar mass, and the van't Hoff factor i measures the change.",
  whyItMatters:
    "2 questions, both Section A MCQs: the value of i for MgSO₄ on complete dissociation (2025), and the strong electrolyte with the largest i among four salts (2026). Both are won by counting the ions one formula unit gives.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcso-ion-count",
      name: "The van't Hoff factor i and how to find it for a salt",
      intuition:
        "A colligative property is a head count of particles. Drop one formula unit of CaCl₂ into water and it falls apart into three ions, so the solution behaves as if three times as much solute were present. Molecules that pair up do the opposite: they halve the head count.",
      definition:
        "- **Abnormal molar mass:** a molar mass from a colligative property that is lower or higher than the expected value, because the solute dissociates or associates.\n" +
        "- **van't Hoff factor:** \\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{\\text{observed colligative property}}{\\text{calculated colligative property}}\\).\n" +
        "- **Complete dissociation:** i = the number of ions one formula unit gives. Count a polyatomic ion (SO₄²⁻, NO₃⁻, PO₄³⁻) as ONE ion.\n" +
        "- **Dissociation** gives \\(i > 1\\); **association** (ethanoic acid forming dimers in benzene by hydrogen bonding) gives \\(i < 1\\); glucose and urea, which do neither, have \\(i = 1\\).\n" +
        "- The colligative equations take i in front: \\(\\Delta T_b = iK_b m\\), \\(\\Delta T_f = iK_f m\\), \\(\\pi = iCRT\\).",
      formula: {
        label: "van't Hoff factor",
        latex: "i = \\frac{\\text{normal molar mass}}{\\text{abnormal molar mass}}, \\qquad \\Delta T_f = i\\,K_f\\,m",
      },
      authoredExample: {
        prompt: "Find the depression of freezing point of a 0.05 m aqueous solution of CaCl₂, taking it to dissociate completely. (\\(K_f\\) for water = 1.86 K kg mol⁻¹)",
        steps: [
          "\\(\\text{CaCl}_2 \\rightarrow \\text{Ca}^{2+} + 2\\text{Cl}^-\\): three ions, so \\(i = 3\\).",
          "Formula: \\(\\Delta T_f = iK_f m\\).",
          "Substitution: \\(\\Delta T_f = 3 \\times 1.86 \\times 0.05 = 0.279\\) K.",
        ],
        answer: "0.279 K",
      },
      selfCheckExample: {
        prompt: "The normal molar mass of Ca(NO₃)₂ is 164 g mol⁻¹, but its freezing point depression gives 65.6 g mol⁻¹. Find i.",
        steps: ["\\(i = \\dfrac{164}{65.6}\\)."],
        answer: "i = 2.5 (partial dissociation; complete dissociation would give 3)",
      },
      practiceSet: [
        { prompt: "What is the value of i for AlCl₃ on complete dissociation?", answer: "4: one Al³⁺ and three Cl⁻" },
        { prompt: "Is i greater or less than 1 for ethanoic acid in benzene? Why?", answer: "Less than 1, because its molecules join in pairs (dimers), so there are fewer particles" },
        { prompt: "What is i for urea in water?", answer: "1: urea neither dissociates nor associates" },
      ],
      pyqExampleId: "a5e35c28-6f43-4b4a-8ef6-24c412cdb181",
      traps: [
        {
          title: "Counting the atoms of a polyatomic ion",
          body: "Sulphate stays one particle. Na₂SO₄ gives two Na⁺ and ONE SO₄²⁻, so i = 3, not 7.",
        },
        {
          title: "Judging i by how long the formula looks",
          body: "Count the ions, not the elements. NaNO₃ has three elements but gives only two ions (i = 2), while CaCl₂ has two elements and gives three ions (i = 3).",
        },
        {
          title: "Association with i above 1",
          body: "Molecules joining together make FEWER particles, so association gives \\(i < 1\\) and an abnormal molar mass HIGHER than normal.",
        },
      ],
    },
  ],
};
