import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_ABNORMAL_NOTE: SubtopicNote = {
  subtopicName: "Abnormal Molar Masses",
  title: "Abnormal Molar Masses and the van't Hoff Factor",
  oneLineDefinition:
    "When a solute dissociates or associates in solution its colligative effect, and so its measured molar mass, is not the expected one; the van't Hoff factor i corrects for this and gives the degree of dissociation or association.",
  whyItMatters:
    "7 questions, all from UP Board papers of 2023 to 2026. The board asks which of 0.1 M urea and 0.1 M NaCl has the higher osmotic pressure (2023, 2025), the van't Hoff factor with the colligative equations that include it (2026), i for NaCl from a solution isotonic with glucose (2024), the degree of dissociation of barium chloride from a boiling point (2024), the percentage association of benzoic acid in benzene (2026) and which 1% solution boils highest (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcso-vant-hoff",
      name: "The van't Hoff factor",
      intuition:
        "Colligative properties count particles. One unit of KCl in water becomes two ions, so it gives about twice the effect you expected; if you did not know that, you would conclude its molar mass is about half the true value. Ethanoic acid in benzene does the opposite: pairs of molecules stick together, the particles halve, and the molar mass seems doubled. The van't Hoff factor measures this difference.",
      definition:
        "- **Abnormal molar mass:** the molar mass you get from a colligative measurement when it does not match the normal value, coming out lower or higher. When the solute dissociates into ions, the experimental molar mass is always lower than the true value.\n" +
        "- **van't Hoff factor (1880):** \\(i = \\dfrac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\dfrac{\\text{observed colligative property}}{\\text{calculated colligative property}} = \\dfrac{\\text{total moles of particles after association or dissociation}}{\\text{moles of particles before}}\\).\n" +
        "- For dissociation \\(i > 1\\) (aqueous KCl, close to 2); for association \\(i < 1\\) (ethanoic acid in benzene, nearly 0.5, since it dimerises by hydrogen bonding in solvents of low dielectric constant).\n" +
        "- **The equations with i:** \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = i\\,\\dfrac{n_2}{n_1}\\); \\(\\Delta T_b = i\\,K_b\\,m\\); \\(\\Delta T_f = i\\,K_f\\,m\\); \\(\\pi = i\\,\\dfrac{n_2}{V}RT\\).\n" +
        "- **i from two isotonic solutions:** equal osmotic pressure at the same temperature means \\(i_1 C_1 = i_2 C_2\\); with a non-electrolyte (i = 1) on one side, i of the other follows.",
      formula: {
        label: "van't Hoff factor",
        latex: "i = \\frac{\\text{normal molar mass}}{\\text{abnormal molar mass}} = \\frac{\\text{observed colligative property}}{\\text{calculated colligative property}}",
      },
      authoredExample: {
        prompt: "A 0.01 m aqueous solution of MgSO₄ (molar mass 120 g mol⁻¹) freezes 0.0285 K below pure water. Work out the van't Hoff factor, and the molar mass a student would report if he ignored dissociation. (\\(K_f\\) for water = 1.86 K kg mol⁻¹)",
        steps: [
          "Calculated (no dissociation): \\(\\Delta T_f = K_f\\,m = 1.86 \\times 0.01 = 0.0186\\) K.",
          "Formula: \\(i = \\dfrac{\\text{observed}}{\\text{calculated}} = \\dfrac{0.0285}{0.0186} = 1.53\\).",
          "Abnormal molar mass = \\(\\dfrac{\\text{normal molar mass}}{i} = \\dfrac{120}{1.53} = 78.4\\) g mol⁻¹.",
        ],
        answer: "i = 1.53; the apparent molar mass is about 78.4 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A solute of normal molar mass 60 g mol⁻¹ shows an experimental molar mass of 40 g mol⁻¹ in water. Find i and say whether it dissociates or associates.",
        steps: ["\\(i = \\dfrac{60}{40} = 1.5\\).", "\\(i > 1\\), so it dissociates."],
        answer: "i = 1.5; it dissociates",
      },
      practiceSet: [
        { prompt: "What is the van't Hoff factor of K₂SO₄ for complete dissociation?", answer: "3 (two K⁺ ions and one SO₄²⁻ ion)" },
        { prompt: "Is i greater or less than 1 for ethanoic acid in benzene, and why?", answer: "Less than 1 (nearly 0.5): the molecules dimerise by hydrogen bonding, so there are fewer particles" },
        { prompt: "Write the osmotic pressure equation that includes the van't Hoff factor.", answer: "\\(\\pi = i\\,\\dfrac{n_2}{V}RT\\) (or \\(\\pi = iCRT\\))" },
      ],
      pyqExampleId: "41b0ca09-4c58-4aa1-b42d-29673b9aed50",
      traps: [
        {
          title: "Turning the molar mass ratio upside down",
          body: "i = NORMAL ÷ ABNORMAL molar mass, but OBSERVED ÷ CALCULATED colligative property. For a dissociating solute both must give i > 1: use that to check.",
        },
        {
          title: "Forgetting i in an electrolyte question",
          body: "For NaCl, BaCl₂ or K₂SO₄, put i into \\(\\Delta T = iKm\\) or \\(\\pi = iCRT\\). Leaving it out treats the salt as if it did not dissociate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-electrolytes",
      name: "Comparing solutions of electrolytes and non-electrolytes",
      intuition:
        "To rank solutions by a colligative property, count particles. At the same molality a salt that breaks into more ions gives the bigger effect: the higher boiling point, the lower freezing point, the larger osmotic pressure. Real salts do not dissociate quite fully, so i is a little below the full count, but the order rarely changes.",
      definition:
        "- Each colligative effect is proportional to \\(i\\) times the concentration: \\(\\Delta T_b = iK_bm\\), \\(\\Delta T_f = iK_fm\\), \\(\\pi = iCRT\\).\n" +
        "- Non-electrolytes such as glucose, urea and sucrose have \\(i = 1\\).\n" +
        "- For complete dissociation i = 2 for NaCl, KCl and MgSO₄ and 3 for K₂SO₄. NCERT's measured values at 0.1 m are lower: NaCl 1.87, KCl 1.85, MgSO₄ 1.21, K₂SO₄ 2.32; they approach the full values as the solution becomes very dilute.\n" +
        "- **Equal percentages:** a 1% solution is 1 g of solute per 100 g, so compare \\(\\dfrac{i}{M}\\), the particles per gram, not i alone.",
      formula: {
        label: "Colligative effect of an electrolyte",
        latex: "\\Delta T_f = i\\,K_f\\,m, \\qquad \\pi = i\\,CRT",
      },
      authoredExample: {
        prompt: "Arrange 0.01 m aqueous solutions of glucose, NaCl and K₂SO₄ in order of freezing point, lowest first. Use i = 1.94 for NaCl and 2.70 for K₂SO₄ at this molality. (\\(K_f\\) for water = 1.86 K kg mol⁻¹)",
        steps: [
          "Formula: \\(\\Delta T_f = i\\,K_f\\,m\\), and \\(K_f\\,m = 1.86 \\times 0.01 = 0.0186\\) K.",
          "Glucose: \\(\\Delta T_f = 1 \\times 0.0186 = 0.0186\\) K.",
          "NaCl: \\(\\Delta T_f = 1.94 \\times 0.0186 = 0.0361\\) K.",
          "K₂SO₄: \\(\\Delta T_f = 2.70 \\times 0.0186 = 0.0502\\) K.",
          "The largest depression gives the lowest freezing point.",
        ],
        answer: "K₂SO₄ < NaCl < glucose (K₂SO₄ freezes lowest)",
      },
      selfCheckExample: {
        prompt: "At 0.001 m, i is 1.98 for KCl and 1.82 for MgSO₄. Which solution has the higher boiling point?",
        steps: ["\\(\\Delta T_b = i\\,K_b\\,m\\); the molality is the same.", "KCl has the larger i."],
        answer: "0.001 m KCl",
      },
      practiceSet: [
        { prompt: "Why are the measured i values of NaCl at 0.01 m and 0.001 m below 2?", answer: "The salt is not completely dissociated at that concentration; i approaches 2 as the solution becomes very dilute" },
        { prompt: "1 g each of NaCl (58.5 g mol⁻¹) and CaCl₂ (111 g mol⁻¹) is dissolved in 100 g of water. Which gives more ions, taking full dissociation?", answer: "NaCl: \\(\\dfrac{2}{58.5} = 0.034\\) mol of ions against \\(\\dfrac{3}{111} = 0.027\\) mol for CaCl₂" },
      ],
      pyqExampleId: "104dddfd-aafd-480b-83fa-992837b5b2e7",
      traps: [
        {
          title: "Counting ions without the molar mass",
          body: "At equal MOLALITY, more ions means a bigger effect. At equal PERCENTAGE, divide i by the molar mass first; a light salt with two ions can beat a heavy one with three.",
        },
        {
          title: "Answering without the reason",
          body: "In 'which has the higher osmotic pressure', name the solution AND give the reason: it is a colligative property, and the electrolyte dissociates into more particles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-degree",
      name: "Degree of dissociation and association from i",
      intuition:
        "Start with one mole of solute and count the particles at the end. If a fraction α of AB splits into A⁺ and B⁻, you have 1 − α whole units and 2α ions, 1 + α in all: that total is i. If a fraction x of the molecules pair up, you have 1 − x single molecules and x/2 pairs, 1 − x/2 in all. Set the count equal to i and solve.",
      definition:
        "- **Dissociation, AB into two ions** (acetic acid in water, NCERT): particles = \\(1 - \\alpha + \\alpha + \\alpha = 1 + \\alpha\\), so \\(i = 1 + \\alpha\\) and \\(\\alpha = i - 1\\).\n" +
        "- **Dissociation, AB₂ into three ions** (BaCl₂ into Ba²⁺ and 2Cl⁻): particles = \\(1 - \\alpha + 3\\alpha = 1 + 2\\alpha\\), so \\(\\alpha = \\dfrac{i - 1}{2}\\).\n" +
        "- **Association into a dimer** (\\(2\\,\\text{C}_6\\text{H}_5\\text{COOH} \\rightleftharpoons (\\text{C}_6\\text{H}_5\\text{COOH})_2\\) in benzene): particles = \\(1 - x + \\dfrac{x}{2} = 1 - \\dfrac{x}{2}\\), so \\(x = 2(1 - i)\\).\n" +
        "- **Steps in a long answer:** find the observed molar mass (or the observed effect) from the data; find i against the normal value; write the equation with the particle count; solve and give the answer as a fraction or a percentage.",
      formula: {
        label: "Degree of dissociation or association",
        latex: "\\text{AB: } i = 1 + \\alpha, \\qquad \\text{AB}_2\\text{: } i = 1 + 2\\alpha, \\qquad \\text{dimer: } i = 1 - \\frac{x}{2}",
      },
      authoredExample: {
        prompt: "A 0.02 m aqueous solution of a weak acid HA freezes at −0.0409 °C. Find the van't Hoff factor and the degree of dissociation of HA. (\\(K_f\\) for water = 1.86 K kg mol⁻¹)",
        steps: [
          "Observed: \\(\\Delta T_f = 0 - (-0.0409) = 0.0409\\) K.",
          "Calculated (no dissociation): \\(\\Delta T_f = 1.86 \\times 0.02 = 0.0372\\) K.",
          "\\(i = \\dfrac{0.0409}{0.0372} = 1.10\\).",
          "HA gives two ions (H⁺ and A⁻), so \\(i = 1 + \\alpha\\) and \\(\\alpha = 1.10 - 1 = 0.10\\).",
        ],
        answer: "i = 1.10; about 10% dissociated (α = 0.10)",
      },
      selfCheckExample: {
        prompt: "In a solution of ethanoic acid in benzene the van't Hoff factor is 0.60. If the acid forms dimers, what is its degree of association?",
        steps: ["\\(i = 1 - \\dfrac{x}{2}\\), so \\(x = 2(1 - i) = 2(1 - 0.60)\\)."],
        answer: "0.80, that is 80% associated",
      },
      practiceSet: [
        { prompt: "A salt of type AB₂ has i = 2.6 in water. Find its degree of dissociation.", answer: "\\(2.6 = 1 + 2\\alpha\\), so \\(\\alpha = 0.8\\) (80%)" },
        { prompt: "What is i when a solute is completely dimerised?", answer: "0.5 (x = 1 in \\(i = 1 - \\dfrac{x}{2}\\))" },
      ],
      pyqExampleId: "5466ffab-db61-4b75-bdb8-8da6e77eb115",
      traps: [
        {
          title: "Using 1 + α for every salt",
          body: "\\(i = 1 + \\alpha\\) holds only for a salt giving two ions. BaCl₂ gives three, so \\(i = 1 + 2\\alpha\\). Count the ions from the equation first.",
        },
        {
          title: "Using i = 1 + x for association",
          body: "Association lowers the particle count: for dimers \\(i = 1 - x/2\\), so \\(x = 2(1 - i)\\). An i below 1 can only mean association.",
        },
      ],
    },
  ],
};
