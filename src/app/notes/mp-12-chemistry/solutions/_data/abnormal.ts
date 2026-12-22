import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_ABNORMAL_NOTE: SubtopicNote = {
  subtopicName: "Abnormal Molar Masses",
  title: "Abnormal Molar Masses and the van't Hoff Factor i",
  oneLineDefinition:
    "A solute that dissociates or associates in solution changes the number of particles, so a colligative property gives a molar mass different from the true one; van't Hoff's factor i measures that change.",
  whyItMatters:
    "1 question, a 2026 one-sentence answer: the value of i for an electrolyte that dissociates completely. Count the ions one formula unit gives, then use i in the colligative formulas for any salt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcso-factor-i",
      name: "The van't Hoff factor for dissociation and association",
      intuition:
        "A colligative property only counts particles. One formula unit of NaCl becomes two ions in water, so the solution behaves as if it held twice the solute, and the molar mass worked out from it comes out about half the true value. Molecules that pair up do the reverse.",
      definition:
        "- **Abnormal molar mass:** a molar mass found by experiment from a colligative property that is higher or lower than the expected (normal) value.\n" +
        "- **van't Hoff factor:** \\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{\\text{total moles of particles after}}{\\text{moles of particles before}}\\) association or dissociation.\n" +
        "- **Dissociation** (salts in water): more particles, \\(i > 1\\). For complete dissociation, i = number of ions from one formula unit; count a polyatomic ion such as NO₃⁻ or PO₄³⁻ as ONE ion.\n" +
        "- **Association** (ethanoic acid forming dimers in benzene): fewer particles, \\(i < 1\\).\n" +
        "- A solute that neither dissociates nor associates (glucose, urea) has \\(i = 1\\).\n" +
        "- The formulas become \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = i\\dfrac{n_2}{n_1}\\), \\(\\Delta T_b = iK_b m\\), \\(\\Delta T_f = iK_f m\\) and \\(\\pi = i\\dfrac{n_2 RT}{V}\\).",
      formula: {
        label: "van't Hoff factor",
        latex: "i = \\frac{\\text{normal molar mass}}{\\text{abnormal molar mass}}, \\qquad \\Delta T_f = i K_f m",
      },
      authoredExample: {
        prompt: "Find the freezing point of a 0.2 m aqueous solution of NaCl, assuming it dissociates completely. \\(K_f\\) for water = 1.86 K kg mol⁻¹; water freezes at 273.15 K.",
        steps: [
          "\\(\\text{NaCl} \\rightarrow \\text{Na}^+ + \\text{Cl}^-\\): two ions, so \\(i = 2\\).",
          "Formula: \\(\\Delta T_f = iK_f m\\).",
          "\\(\\Delta T_f = 2 \\times 1.86 \\times 0.2 = 0.744\\) K.",
          "Freezing point \\(= 273.15 - 0.744 = 272.406\\) K.",
        ],
        answer: "About 272.41 K",
      },
      selfCheckExample: {
        prompt: "The molar mass of a solute found from its osmotic pressure is half its normal molar mass. Find i and say whether the solute dissociates or associates.",
        steps: ["\\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{M}{M/2}\\)."],
        answer: "i = 2; it dissociates",
      },
      practiceSet: [
        { prompt: "Is i greater or less than 1 for ethanoic acid dissolved in benzene? Why?", answer: "Less than 1: its molecules dimerise, so there are fewer particles" },
        { prompt: "A solute has a normal molar mass of 120 g mol⁻¹, and a colligative property gives 240 g mol⁻¹. Find i.", answer: "\\(i = \\dfrac{120}{240} = 0.5\\) (association)" },
        { prompt: "Write the osmotic pressure equation with the van't Hoff factor.", answer: "\\(\\pi = i\\dfrac{n_2 RT}{V}\\), that is \\(\\pi = iCRT\\)" },
      ],
      pyqExampleId: "222604f8-e035-4071-87c8-fbd0b43c1ed1",
      traps: [
        {
          title: "Counting atoms, not ions",
          body: "Na₃PO₄ gives 3 Na⁺ and ONE PO₄³⁻, so i = 4 for complete dissociation, not 8. A polyatomic ion stays one particle.",
        },
        {
          title: "i greater than 1 for association",
          body: "Association joins molecules, so there are FEWER particles and \\(i < 1\\). Dissociation gives \\(i > 1\\).",
        },
        {
          title: "Dissociation raising the molar mass",
          body: "More particles give a bigger colligative effect, and so a SMALLER molar mass from the formula. The abnormal molar mass of a dissociated salt is below its true value.",
        },
      ],
    },
  ],
};
