import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PC_EMPIRICAL_NOTE: SubtopicNote = {
  subtopicName: "Empirical Formula",
  title: "Empirical Formula",
  oneLineDefinition:
    "Finding the simplest whole number ratio of atoms from percentages by mass.",
  whyItMatters:
    "4 questions: 1 from KEAM Pharmacy and 3 from KEAM Engineering (all EASY). Oxygen is often the part that is not mentioned.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpc-ratio",
      name: "Simplest formula from percentages",
      intuition:
        "Percentages are masses in 100 g of the compound. Dividing by atomic masses gives moles, and the ratio of moles is the ratio of atoms.",
      definition:
        "- Take 100 g, so each percentage becomes grams.\n" +
        "- Divide each by its atomic mass.\n" +
        "- Divide all results by the smallest one.\n" +
        "- If a value is near 1.5 multiply all by 2, near 1.33 multiply by 3.\n" +
        "- Percentages must add up to 100. What is missing is usually oxygen.\n" +
        "- Molecular formula \\(=n\\times\\) empirical formula.",
      visualizationSlug: "ssc-mass-percent",
      formula: {
        label: "Molecular formula",
        latex: "n=\\dfrac{\\text{molar mass}}{\\text{empirical formula mass}}",
      },
      authoredExample: {
        prompt: "A compound has 80% carbon and 20% hydrogen. Find its empirical formula.",
        steps: [
          "C: \\(\\dfrac{80}{12}=6.67\\) and H: \\(\\dfrac{20}{1}=20\\).",
          "Divide by 6.67: the ratio is \\(1:3\\).",
        ],
        answer: "\\(\\mathrm{CH_3}\\)",
      },
      selfCheckExample: {
        prompt: "An oxide of iron has 70% Fe (atomic mass 56) and 30% O. Find its formula.",
        steps: [
          "\\(\\dfrac{70}{56}=1.25\\) and \\(\\dfrac{30}{16}=1.875\\). The ratio is \\(1:1.5\\).",
        ],
        answer: "\\(\\mathrm{Fe_2O_3}\\)",
      },
      practiceSet: [
        { prompt: "Empirical formula of glucose, \\(\\mathrm{C_6H_{12}O_6}\\)?", answer: "\\(\\mathrm{CH_2O}\\)" },
        { prompt: "Ratio 1 : 1.5 in whole numbers?", answer: "2 : 3" },
        { prompt: "C 75%, H 25%: formula?", answer: "\\(\\mathrm{CH_4}\\)" },
        { prompt: "Empirical formula \\(\\mathrm{CH_2}\\), molar mass 56: molecular formula?", answer: "\\(\\mathrm{C_4H_8}\\)" },
      ],
      pyqExampleId: "4c644a59-415a-4cd1-8ddb-b97eccee1e54",
      traps: [
        {
          title: "The rest is oxygen",
          body: "If the percentages do not reach 100, find the remainder first. Otherwise oxygen is missing from your formula.",
        },
        {
          title: "Rounding too early",
          body: "1.5 must not be rounded to 1 or 2. Multiply every number by 2.",
        },
        {
          title: "Rough data",
          body: "One KEAM stem gave 54% metal and 46% oxygen, a ratio of \\(1:1.44\\). The nearest printed formula with simple numbers is \\(\\mathrm{M_2O_3}\\).",
        },
      ],
    },
  ],
};
