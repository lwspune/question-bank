import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SN_RAOULT_NOTE: SubtopicNote = {
  subtopicName: "Raoult's Law and Vapour Pressure",
  title: "Raoult's Law and Vapour Pressure",
  oneLineDefinition:
    "Lowering of vapour pressure, and mixtures that deviate from the ideal.",
  whyItMatters:
    "7 questions, none from KEAM Pharmacy, 3 from 2025. Learn the pairs of liquids by heart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsn-lowering",
      name: "Lowering of vapour pressure",
      intuition:
        "Particles of a solute take up part of the surface, so fewer molecules of solvent can escape.",
      definition:
        "- \\(p_1=x_1p_1^\\circ\\).\n" +
        "- \\(\\dfrac{p^\\circ-p}{p^\\circ}=x_2=\\dfrac{n_2}{n_1+n_2}\\approx\\dfrac{n_2}{n_1}\\) for a dilute solution.\n" +
        "- Two volatile liquids: \\(p=x_1p_1^\\circ+x_2p_2^\\circ\\).\n" +
        "- In the vapour: \\(y_1=\\dfrac{x_1p_1^\\circ}{p}\\).",
      visualizationSlug: "cet-raoult-two-liquids",
      formula: {
        label: "Molar mass from lowering",
        latex: "\\dfrac{p^\\circ-p}{p^\\circ}=\\dfrac{w_2\\,M_1}{M_2\\,w_1}",
      },
      authoredExample: {
        prompt: "Water has vapour pressure 100 mm. 0.2 mol of a solute is added to 9.8 mol of water. Find the new vapour pressure.",
        steps: [
          "\\(x_1=\\dfrac{9.8}{10}=0.98\\).",
        ],
        answer: "98 mm",
      },
      selfCheckExample: {
        prompt: "Liquids A and B have vapour pressures 200 mm and 100 mm. Find the total for \\(x_A=0.4\\).",
        steps: [
          "\\(80+60\\).",
        ],
        answer: "140 mm",
      },
      practiceSet: [
        { prompt: "Solute mole fraction 0.05: relative lowering?", answer: "0.05" },
        { prompt: "Pure value 50 mm, lowering 1 mm: relative lowering?", answer: "0.02" },
        { prompt: "More volatile liquid: higher or lower vapour pressure?", answer: "higher" },
        { prompt: "Solution compared with the solvent: vapour pressure?", answer: "lower" },
      ],
      pyqExampleId: "a331950e-5a65-48ba-b945-8407c945f9ad",
      traps: [
        {
          title: "Lowering or new pressure",
          body: "The formula gives the lowering. Subtract it from the pure value when the pressure of the solution is asked.",
        },
        {
          title: "Above the pure value",
          body: "A non-volatile solute can never raise the vapour pressure. Options above the pure value can be crossed out.",
        },
        {
          title: "Relative to which pressure",
          body: "Divide by the vapour pressure of the pure solvent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsn-deviation",
      name: "Deviations and azeotropes",
      intuition:
        "If unlike molecules hold each other weakly, they escape more easily and the pressure is higher than expected.",
      definition:
        "- **Ideal**: benzene and toluene, n-hexane and n-heptane, bromoethane and chloroethane. \\(\\Delta H=0,\\Delta V=0\\).\n" +
        "- **Positive deviation**: A-B weaker. Ethanol and acetone, \\(\\mathrm{CS_2}\\) and acetone. \\(\\Delta H>0,\\Delta V>0\\). Minimum boiling azeotrope.\n" +
        "- **Negative deviation**: A-B stronger. Chloroform and acetone, phenol and aniline, nitric acid and water. \\(\\Delta H<0,\\Delta V<0\\). Maximum boiling azeotrope.\n" +
        "- An azeotrope boils without change of composition.",
      visualizationSlug: "jee-raoult-deviations",
      formula: {
        label: "Positive deviation",
        latex: "p>x_Ap_A^\\circ+x_Bp_B^\\circ",
      },
      authoredExample: {
        prompt: "Ethanol and water show a positive deviation. What kind of azeotrope do they form?",
        steps: [
          "Higher vapour pressure means a lower boiling point.",
        ],
        answer: "Minimum boiling",
      },
      selfCheckExample: {
        prompt: "Heat is given out when two liquids are mixed. Which deviation is likely?",
        steps: [
          "New forces are stronger: \\(\\Delta H<0\\).",
        ],
        answer: "Negative",
      },
      practiceSet: [
        { prompt: "Benzene and toluene: type?", answer: "ideal" },
        { prompt: "Chloroform and acetone: deviation?", answer: "negative" },
        { prompt: "Volume of mixing for a positive deviation?", answer: "increases" },
        { prompt: "Nitric acid (68%) and water: azeotrope?", answer: "maximum boiling" },
      ],
      pyqExampleId: "8d7014ce-4796-4173-808b-db5d0c08fdeb",
      traps: [
        {
          title: "Weaker means positive",
          body: "Weak attraction gives a higher vapour pressure, so the deviation is positive. \"Positive\" does not mean strong.",
        },
        {
          title: "Acetone with two partners",
          body: "With chloroform acetone forms a hydrogen bond: negative. With \\(\\mathrm{CS_2}\\) or ethanol: positive.",
        },
        {
          title: "More than one azeotrope in the list",
          body: "Chloroform and acetone also form an azeotrope. KEAM's answer in such a list was nitric acid and water, the textbook example.",
        },
      ],
    },
  ],
};
