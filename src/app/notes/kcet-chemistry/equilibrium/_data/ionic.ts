import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EQ_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ions in Water",
  title: "Ions in Water",
  oneLineDefinition:
    "pH, buffers, salts and slightly soluble salts.",
  whyItMatters:
    "5 questions: 3 EASY and 2 MODERATE. None of them is from 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcceq-ph",
      name: "pH of strong acids and bases",
      intuition:
        "pH falls as acidity rises. A tenfold change of concentration is one step on the scale.",
      definition:
        "- \\(pH=-\\log[H^+]\\), \\(pOH=-\\log[OH^-]\\), \\(pH+pOH=14\\) at 298 K.\n" +
        "- \\(K_w=[H^+][OH^-]=10^{-14}\\) at 298 K. It rises with temperature.\n" +
        "- \\(\\mathrm{H_2SO_4}\\) gives 2 \\(\\mathrm{H^+}\\) and \\(\\mathrm{Ba(OH)_2}\\) gives 2 \\(\\mathrm{OH^-}\\).\n" +
        "- Weak acid: \\([H^+]=\\sqrt{K_aC}\\).",
      visualizationSlug: "acid-ph-scale-strip",
      formula: {
        label: "At 298 K",
        latex: "pH+pOH=14",
      },
      authoredExample: {
        prompt: "Arrange 0.01 M \\(\\mathrm{HCl}\\), 0.01 M \\(\\mathrm{NaCl}\\) and 0.01 M \\(\\mathrm{KOH}\\) by pH, highest first.",
        steps: [
          "KOH: pOH 2, so pH 12.",
          "NaCl: pH 7. HCl: pH 2.",
        ],
        answer: "KOH, NaCl, HCl",
      },
      selfCheckExample: {
        prompt: "Find the pH of 0.005 M \\(\\mathrm{Ba(OH)_2}\\).",
        steps: [
          "\\([OH^-]=0.01\\) M, so \\(pOH=2\\).",
        ],
        answer: "12",
      },
      practiceSet: [
        { prompt: "pH of 0.1 M NaOH?", answer: "13" },
        { prompt: "pH of 1 M HCl?", answer: "0" },
        { prompt: "pOH when pH is 3?", answer: "11" },
        { prompt: "Neutral pH at 298 K?", answer: "7" },
      ],
      pyqExampleId: "f4c5a497-e518-4051-a9dd-0ce89c30d27f",
      traps: [
        {
          title: "Highest pH is not highest acid",
          body: "The strongest acid has the lowest pH. For the highest pH look at the bases first.",
        },
        {
          title: "0.1 M or 1 M base",
          body: "Both NaOH solutions are strongly basic: pH 13 and pH 14. The more concentrated one wins.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcceq-buffer",
      name: "Buffers and the common ion",
      intuition:
        "Adding an ion that is already there pushes a weak acid or base back to its undissociated form. A buffer is built on this effect.",
      definition:
        "- **Acidic buffer**: \\(pH=pK_a+\\log\\dfrac{[salt]}{[acid]}\\).\n" +
        "- **Basic buffer**: \\(pOH=pK_b+\\log\\dfrac{[salt]}{[base]}\\), then \\(pH=14-pOH\\).\n" +
        "- Both are in one volume, so moles can be used in place of concentrations.\n" +
        "- **Common ion**: \\(\\mathrm{NH_4Cl}\\) lowers the ionisation of \\(\\mathrm{NH_4OH}\\). In group III the small \\([OH^-]\\) is enough for \\(\\mathrm{Al(OH)_3}\\) and \\(\\mathrm{Fe(OH)_3}\\), but not for the later groups.",
      formula: {
        label: "Basic buffer",
        latex: "pOH=pK_b+\\log\\dfrac{[\\text{salt}]}{[\\text{base}]}",
      },
      authoredExample: {
        prompt: "0.2 mol of ammonia and 0.02 mol of ammonium chloride are in 1 L. \\(pK_b=4.75\\). Find the pH.",
        steps: [
          "\\(pOH=4.75+\\log0.1=3.75\\).",
          "\\(14-3.75\\).",
        ],
        answer: "10.25",
      },
      selfCheckExample: {
        prompt: "A buffer has 0.3 mol of acid (\\(pK_a=4.74\\)) and 0.3 mol of its salt. Find the pH.",
        steps: [
          "\\(\\log1=0\\).",
        ],
        answer: "4.74",
      },
      practiceSet: [
        { prompt: "Moles in 250 mL of 0.4 M solution?", answer: "0.1" },
        { prompt: "log 1.5?", answer: "0.18" },
        { prompt: "pOH 9: pH?", answer: "5" },
        { prompt: "Sodium acetate added to acetic acid: does the pH rise or fall?", answer: "rises" },
      ],
      pyqExampleId: "82dbf6b5-a4b1-4a4a-8388-9d09413cf090",
      traps: [
        {
          title: "pOH given as pH",
          body: "The formula for a base gives \\(pOH=9\\). Take it from 14 to get 5.",
        },
        {
          title: "0.2 used as moles",
          body: "500 cm³ of 0.2 M is 0.1 mol. The salt was given in moles, so change the base to moles too.",
        },
        {
          title: "Why ammonium chloride",
          body: "It is added to keep \\([OH^-]\\) low, not to raise it. The chloride ion plays no part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcceq-hydrolysis",
      name: "Salt of a weak acid and a weak base",
      intuition:
        "Both ions react with water. The pH depends only on which partner is weaker, and not on the concentration.",
      definition:
        "- Weak acid + weak base: \\(pH=7+\\dfrac12(pK_a-pK_b)\\).\n" +
        "- Weak acid + strong base: \\(pH=7+\\dfrac12(pK_a+\\log C)\\), above 7.\n" +
        "- Strong acid + weak base: \\(pH=7-\\dfrac12(pK_b+\\log C)\\), below 7.\n" +
        "- Strong + strong: 7.\n" +
        "- Smaller \\(pK_a\\) means a stronger acid.",
      formula: {
        label: "Weak acid and weak base",
        latex: "pH=7+\\tfrac12(pK_a-pK_b)",
      },
      authoredExample: {
        prompt: "Find the pH of a salt whose acid has \\(pK_a=4.8\\) and whose base has \\(pK_b=4.6\\).",
        steps: [
          "\\(7+\\dfrac12(0.2)\\).",
        ],
        answer: "7.1",
      },
      selfCheckExample: {
        prompt: "Find the pH of 0.1 M sodium acetate. \\(pK_a=4.74\\).",
        steps: [
          "\\(7+\\dfrac12(4.74-1)\\).",
        ],
        answer: "8.87",
      },
      practiceSet: [
        { prompt: "\\(pK_a=pK_b\\): pH?", answer: "7" },
        { prompt: "Solution of ammonium chloride: acidic or basic?", answer: "acidic" },
        { prompt: "\\(pK_a<pK_b\\): acidic or basic salt solution?", answer: "acidic" },
        { prompt: "Does the pH of ammonium acetate change much on dilution?", answer: "no" },
      ],
      pyqExampleId: "b4ab791e-6ae8-46d6-8b4c-e8f987d1a485",
      traps: [
        {
          title: "Half left out",
          body: "The difference is 0.1 and half of it is 0.05. Without the half you get 7.1.",
        },
        {
          title: "7.5 by a slip of the decimal point",
          body: "\\(\\dfrac12\\times0.1=0.05\\), not 0.5. Both 7.05 and 7.5 were printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcceq-ksp",
      name: "Solubility from the solubility product",
      intuition:
        "For a salt AB each dissolved unit gives one of each ion, so the product of the two is the square of the solubility.",
      definition:
        "- AB: \\(K_{sp}=s^2\\), so \\(s=\\sqrt{K_{sp}}\\).\n" +
        "- \\(\\mathrm{AB_2}\\) or \\(\\mathrm{A_2B}\\): \\(K_{sp}=4s^3\\).\n" +
        "- \\(\\mathrm{AB_3}\\): \\(K_{sp}=27s^4\\).\n" +
        "- With a common ion of concentration \\(C\\) in an AB salt: \\(s\\approx\\dfrac{K_{sp}}C\\).\n" +
        "- Ionic product \\(>K_{sp}\\): a precipitate forms.",
      formula: {
        label: "Salt AB",
        latex: "s=\\sqrt{K_{sp}}",
      },
      authoredExample: {
        prompt: "\\(K_{sp}\\) of a salt AB is \\(9\\times10^{-11}\\). Find its solubility.",
        steps: [
          "\\(\\sqrt{90\\times10^{-12}}=9.5\\times10^{-6}\\).",
        ],
        answer: "\\(9.5\\times10^{-6}\\) mol/L",
      },
      selfCheckExample: {
        prompt: "Solubility of \\(\\mathrm{AB_2}\\) is \\(2\\times10^{-3}\\) mol/L. Find \\(K_{sp}\\).",
        steps: [
          "\\(4\\times8\\times10^{-9}\\).",
        ],
        answer: "\\(3.2\\times10^{-8}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sqrt{10^{-10}}\\)?", answer: "\\(10^{-5}\\)" },
        { prompt: "\\(K_{sp}\\) of \\(\\mathrm{Ag_2CrO_4}\\) in \\(s\\)?", answer: "\\(4s^3\\)" },
        { prompt: "Common ion added: solubility?", answer: "falls" },
        { prompt: "Ionic product equal to the solubility product: name of the solution?", answer: "saturated" },
      ],
      pyqExampleId: "6ca1d749-c632-43c7-aa1f-6a4fd9f2eb62",
      traps: [
        {
          title: "Odd power of ten",
          body: "\\(\\sqrt{4\\times10^{-9}}\\) is not \\(2\\times10^{-5}\\). Write it as \\(\\sqrt{40\\times10^{-10}}=6.3\\times10^{-5}\\).",
        },
        {
          title: "Guess of the power",
          body: "\\(2\\times10^{-4}\\) and \\(6.3\\times10^{-4}\\) were options as well. Square your answer in your head to check it.",
        },
      ],
    },
  ],
};
