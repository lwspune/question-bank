import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_CHARGE_NOTE: SubtopicNote = {
  subtopicName: "Electric Charge and its Basic Properties",
  title: "Electric Charge: Quantisation, Conservation and Additivity",
  oneLineDefinition:
    "Charge comes only in whole steps of the elementary charge e = 1.6 × 10⁻¹⁹ C, so q = ne; it is conserved in an isolated system, and charges add as signed numbers because charge is a scalar.",
  whyItMatters:
    "2 questions, both one-mark MCQs from the 2026 papers. Exam 1 asked which of four charges cannot sit on a body, and Exam 2 asked which of four statements is not a basic property of charge. Both rest on the same two facts: charge comes in whole steps of e, and it adds like an ordinary number with a sign.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-quantised",
      name: "Quantisation of charge: q = ne",
      intuition:
        "Charge is not like water that can be poured in any amount. It comes in packets, and the smallest packet found free in nature is the charge on one electron or one proton. A body can gain or lose only whole electrons, never part of one, so its charge always counts in whole packets.",
      definition:
        "- **Elementary charge e:** the charge on one proton (+e) or one electron (−e), \\(e = 1.6 \\times 10^{-19}\\) C.\n" +
        "- **Quantisation:** the charge on any body is \\(q = ne\\), where n is an integer: positive, negative or zero.\n" +
        "- **To test a charge,** divide it by e. A whole number means the charge can exist; a decimal such as 0.5 or 7.25 means it cannot.\n" +
        "- **Why we rarely notice it:** a charge of 1 μC already holds about \\(6 \\times 10^{12}\\) elementary charges, so at everyday sizes the steps are far too fine to matter.",
      formula: {
        label: "Quantisation of charge",
        latex: "q = ne, \\qquad n = 0, \\pm 1, \\pm 2, \\ldots, \\qquad e = 1.6 \\times 10^{-19}\\ \\text{C}",
        symbols: [
          { symbol: "\\(q\\)", meaning: "charge on the body, in coulomb" },
          { symbol: "\\(n\\)", meaning: "an integer: the number of electrons lost (positive) or gained (negative)" },
          { symbol: "\\(e\\)", meaning: "the elementary charge" },
        ],
      },
      authoredExample: {
        prompt: "A charged oil drop carries \\(-1.12 \\times 10^{-18}\\) C. Can this charge exist on the drop? If it can, how many extra electrons does the drop hold?",
        steps: [
          "Given: \\(q = -1.12 \\times 10^{-18}\\) C, \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(q = ne\\), so \\(n = \\dfrac{|q|}{e}\\).",
          "Substitution: \\(n = \\dfrac{1.12 \\times 10^{-18}}{1.6 \\times 10^{-19}} = 7\\).",
          "n is a whole number, so the charge can exist. The charge is negative, so the drop holds 7 extra electrons.",
        ],
        answer: "Yes: q = −7e, so 7 extra electrons",
      },
      selfCheckExample: {
        prompt: "A plastic comb gains \\(2.5 \\times 10^{12}\\) electrons when it is run through dry hair. What charge does the comb carry?",
        steps: [
          "\\(q = ne = 2.5 \\times 10^{12} \\times 1.6 \\times 10^{-19} = 4 \\times 10^{-7}\\) C.",
          "The comb gained electrons, so the charge is negative.",
        ],
        answer: "−4 × 10⁻⁷ C",
      },
      practiceSet: [
        { prompt: "Can a body carry a charge of \\(4.0 \\times 10^{-19}\\) C? Give a reason.", answer: "No. Dividing by e gives 2.5, which is not a whole number" },
        { prompt: "How many electrons together carry a charge of \\(-1.92\\) nC?", answer: "1.2 × 10¹⁰ electrons" },
        { prompt: "What is the smallest non-zero charge a free body can carry?", answer: "e = 1.6 × 10⁻¹⁹ C" },
      ],
      pyqExampleId: "2489faef-6fa7-4fb7-b9c4-fc0cb0f871e0",
      traps: [
        {
          title: "A part of an electron",
          body: "A charge such as 0.5e or 2.5e is never found on a free body. In an option list, divide each charge by e and pick the one that does not give a whole number. A negative multiple is allowed: n can be negative.",
        },
        {
          title: "Sign of the charge forgotten",
          body: "q = ne gives the size. Extra electrons make a body negative and missing electrons make it positive, so write the sign from whether electrons were gained or lost.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapef-properties",
      name: "Basic properties of charge",
      intuition:
        "Three rules decide how charge behaves. It adds like ordinary numbers with signs, it is never made or destroyed but only moved from one body to another, and it comes in whole steps of e. Charge has a size and a sign but no direction, which is why it is a scalar.",
      definition:
        "- **Additivity:** the total charge of a system is the algebraic sum of its charges, \\(q = q_1 + q_2 + \\dots + q_n\\), signs included.\n" +
        "- **Conservation:** the total charge of an isolated system never changes. Rubbing moves electrons from one body to the other, so one becomes +q and the other −q.\n" +
        "- **Quantisation:** every charge is a whole multiple of e, \\(q = ne\\).\n" +
        "- **Charge is a scalar:** it has no direction, so charges add as numbers, never as vectors.\n" +
        "- Mass also adds up, but mass is always positive; charge can be positive or negative.",
      table: {
        columns: ["Property", "What it says", "Example"],
        rows: [
          { cells: ["Additivity", "Total charge is the sum of the charges with their signs", "+5 μC, −7 μC and +4 μC make +2 μC"] },
          { cells: ["Conservation", "An isolated system keeps its total charge; charge only moves", "Glass rubbed with silk: the glass gets +q and the silk −q"] },
          { cells: ["Quantisation", "Every charge is a whole multiple of e", "6e can exist; 0.5e cannot"] },
          {
            cells: ["Scalar nature", "Charge has a size and a sign but no direction", "Charges add as numbers, never as arrows"],
            noteAmber: "Board 2026 (Exam 2) asked which is NOT a basic property: \"charge is a vector\" is the false one.",
            pyqExampleId: "fef537a1-0a4e-40d5-8262-c7c439482adb",
          },
        ],
      },
      practiceSet: [
        { prompt: "Three bodies carry \\(+6\\ \\mu\\)C, \\(-9\\ \\mu\\)C and \\(+1\\ \\mu\\)C. What is their total charge?", answer: "−2 μC" },
        { prompt: "A polythene strip rubbed with wool gets \\(-9\\) nC. What charge does the wool get, and which property tells you?", answer: "+9 nC, by conservation of charge" },
        { prompt: "Why do charges add as ordinary numbers and not as vectors?", answer: "Charge is a scalar: it has a sign but no direction" },
      ],
      pyqExampleId: "fef537a1-0a4e-40d5-8262-c7c439482adb",
      traps: [
        {
          title: "Mistaking the sign for a direction",
          body: "The sign of a charge says only positive or negative. Charge has no direction, so it is a scalar. In this chapter the vectors are force, field and dipole moment.",
        },
        {
          title: "Rubbing does not create charge",
          body: "Rubbing moves electrons from one body to the other. The two bodies get equal and opposite charges and the total stays zero, which is conservation of charge at work.",
        },
      ],
    },
  ],
};
