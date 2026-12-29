import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EQ_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Buffers, Salts and Solubility Product",
  title: "Buffers, Salts and Solubility Product",
  oneLineDefinition:
    "Solutions that resist a change of pH, salts that change it, and salts that hardly dissolve.",
  whyItMatters:
    "6 questions: 1 from KEAM Pharmacy and 5 from KEAM Engineering (4 EASY). Two formulas and one list.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keceq-buffer",
      name: "Buffer solutions",
      intuition:
        "A buffer holds both a weak acid and its salt. One removes added base and the other removes added acid, so the pH hardly moves.",
      definition:
        "- **Acidic buffer**: weak acid and its salt, such as \\(\\mathrm{CH_3COOH}+\\mathrm{CH_3COONa}\\).\n" +
        "- **Basic buffer**: weak base and its salt, such as \\(\\mathrm{NH_4OH}+\\mathrm{NH_4Cl}\\).\n" +
        "- \\([H^+]=K_a\\dfrac{[\\text{acid}]}{[\\text{salt}]}\\) and \\(pH=pK_a+\\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}\\).\n" +
        "- Added strong base: acid falls and salt rises by the same number of moles.",
      formula: {
        label: "Henderson equation",
        latex: "pH=pK_a+\\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}",
      },
      authoredExample: {
        prompt: "A litre holds 0.5 mol of acid (\\(pK_a=5\\)) and 0.5 mol of its salt. 0.1 mol of NaOH is added. Find \\([H^+]\\).",
        steps: [
          "Acid: 0.4 mol. Salt: 0.6 mol.",
          "\\(10^{-5}\\times\\dfrac{0.4}{0.6}\\).",
        ],
        answer: "\\(6.7\\times10^{-6}\\) M",
      },
      selfCheckExample: {
        prompt: "Acid and salt are 0.01 M and 0.1 M, \\(pK_a=4.7\\). Find the pH.",
        steps: [
          "\\(4.7+\\log10\\).",
        ],
        answer: "5.7",
      },
      practiceSet: [
        { prompt: "Equal acid and salt: pH?", answer: "\\(pK_a\\)" },
        { prompt: "Type of buffer from ammonia and ammonium chloride?", answer: "basic" },
        { prompt: "Base added to a buffer: salt rises or falls?", answer: "rises" },
        { prompt: "Is HCl with NaCl a buffer?", answer: "no" },
      ],
      pyqExampleId: "0e68fefe-7d15-4ace-9670-814e687a6183",
      traps: [
        {
          title: "Strong acid in the pair",
          body: "A strong acid with a salt does not make a buffer. The acid must be weak and the salt must be its own.",
        },
        {
          title: "Only one amount changed",
          body: "Added NaOH uses up acid and makes salt. Change both numbers, one down and one up.",
        },
        {
          title: "Ratio upside down",
          body: "\\([H^+]\\) has the acid on top. After adding base \\([H^+]\\) must be smaller than \\(K_a\\) when the two started equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-salt",
      name: "Hydrolysis of salts",
      intuition:
        "The ion of a weak acid or a weak base reacts with water. The ion of a strong one does not.",
      definition:
        "- Strong acid + strong base: neutral. \\(\\mathrm{NaCl}\\), \\(\\mathrm{KBr}\\), \\(\\mathrm{KNO_3}\\).\n" +
        "- Weak acid + strong base: basic. \\(\\mathrm{CH_3COONa}\\), \\(\\mathrm{KF}\\), \\(\\mathrm{NaNO_2}\\), \\(\\mathrm{Na_2CO_3}\\).\n" +
        "- Strong acid + weak base: acidic. \\(\\mathrm{NH_4Cl}\\), \\(\\mathrm{NH_4NO_3}\\), \\(\\mathrm{CuSO_4}\\).\n" +
        "- Both weak: compare \\(K_a\\) and \\(K_b\\).",
      formula: {
        label: "The stronger parent wins",
        latex: "\\text{weak acid + strong base}\\Rightarrow pH>7",
      },
      authoredExample: {
        prompt: "Sort \\(\\mathrm{NH_4Br}\\), \\(\\mathrm{KCl}\\) and \\(\\mathrm{KCN}\\) into acidic, neutral and basic.",
        steps: [
          "\\(\\mathrm{NH_4OH}\\) is a weak base, so \\(\\mathrm{NH_4Br}\\) is acidic.",
          "\\(\\mathrm{HCN}\\) is a weak acid, so \\(\\mathrm{KCN}\\) is basic.",
        ],
        answer: "In that order: acidic, neutral, basic",
      },
      selfCheckExample: {
        prompt: "Is a solution of washing soda acidic or basic?",
        steps: [
          "Carbonic acid is weak and NaOH is strong.",
        ],
        answer: "Basic",
      },
      practiceSet: [
        { prompt: "Solution of ammonium sulphate?", answer: "acidic" },
        { prompt: "Solution of sodium sulphate?", answer: "neutral" },
        { prompt: "Solution of sodium acetate?", answer: "basic" },
        { prompt: "Does the chloride ion hydrolyse?", answer: "no" },
      ],
      pyqExampleId: "7238baaa-a9d4-42f3-8c22-ee19acff16e0",
      traps: [
        {
          title: "Fluoride",
          body: "\\(\\mathrm{HF}\\) is a weak acid, unlike \\(\\mathrm{HCl}\\), \\(\\mathrm{HBr}\\) and \\(\\mathrm{HI}\\). So \\(\\mathrm{KF}\\) is basic, while \\(\\mathrm{KBr}\\) is neutral.",
        },
        {
          title: "Nitrite and nitrate",
          body: "\\(\\mathrm{NO_2^-}\\) comes from a weak acid and \\(\\mathrm{NO_3^-}\\) from a strong one. One letter changes the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-ksp",
      name: "Solubility product",
      intuition:
        "A salt that hardly dissolves is in equilibrium with its ions. The product of the ion concentrations is fixed.",
      definition:
        "- For \\(\\mathrm{A_xB_y}\\): \\(K_{sp}=x^xy^yS^{x+y}\\).\n" +
        "- AB: \\(S^2\\). \\(\\mathrm{AB_2}\\) or \\(\\mathrm{A_2B}\\): \\(4S^3\\). \\(\\mathrm{AB_3}\\): \\(27S^4\\). \\(\\mathrm{A_2B_3}\\) or \\(\\mathrm{A_3B_2}\\): \\(108S^5\\).\n" +
        "- Precipitate forms when the ionic product is above \\(K_{sp}\\).\n" +
        "- A common ion lowers the solubility.",
      visualizationSlug: "cet-common-ion-solubility",
      formula: {
        label: "General salt",
        latex: "K_{sp}=x^x\\,y^y\\,S^{x+y}",
      },
      authoredExample: {
        prompt: "The solubility of \\(\\mathrm{AB_2}\\) is \\(10^{-4}\\) M. Find \\(K_{sp}\\).",
        steps: [
          "\\(4S^3=4\\times10^{-12}\\).",
        ],
        answer: "\\(4\\times10^{-12}\\)",
      },
      selfCheckExample: {
        prompt: "\\(K_{sp}\\) of AB is \\(10^{-10}\\). Find its solubility in 0.1 M solution of a salt with the ion B.",
        steps: [
          "\\(S\\times0.1=10^{-10}\\).",
        ],
        answer: "\\(10^{-9}\\) M",
      },
      practiceSet: [
        { prompt: "\\(K_{sp}\\) of \\(\\mathrm{AgCl}\\) in terms of \\(S\\)?", answer: "\\(S^2\\)" },
        { prompt: "\\(K_{sp}\\) of \\(\\mathrm{Al(OH)_3}\\)?", answer: "\\(27S^4\\)" },
        { prompt: "\\(K_{sp}=10^{-8}\\) for AB: \\(S\\)?", answer: "\\(10^{-4}\\) M" },
        { prompt: "Ionic product below the solubility product: precipitate?", answer: "no" },
      ],
      pyqExampleId: "b6d6ec13-6a52-4a11-a2c4-d9cf56d09dea",
      traps: [
        {
          title: "Power without the factor",
          body: "Both the coefficient and the power come from the formula. \\(27\\) belongs to the cube alone, \\(108\\) to the cube and the square together.",
        },
        {
          title: "Cube root of the power",
          body: "Write the number so that the power of ten divides by 3. \\(3.2\\times10^{-14}\\) over 4 becomes \\(8\\times10^{-15}\\).",
        },
        {
          title: "Common ion",
          body: "In a solution that already has one of the ions, the simple formula in \\(S\\) is no longer valid.",
        },
      ],
    },
  ],
};
