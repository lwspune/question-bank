import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_RD_OXNUM_NOTE: SubtopicNote = {
  subtopicName: "Oxidation Number, Types of Reaction and Balancing",
  title: "Oxidation Number, Types of Reaction and Balancing",
  oneLineDefinition:
    "Count electrons with oxidation numbers, then use them for titrations and balancing.",
  whyItMatters:
    "6 questions, 4 of them EASY. The same electron counting solves all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcrd-nfactor",
      name: "Electrons transferred and n-factor",
      intuition:
        "The n-factor tells how many electrons one formula unit gives or takes. If two atoms in it change, add both.",
      definition:
        "- **Oxidation** raises the oxidation number (electrons lost). **Reduction** lowers it.\n" +
        "- In acid: \\(\\mathrm{MnO_4^-}\\) to \\(\\mathrm{Mn^{2+}}\\) gains **5**; \\(\\mathrm{Cr_2O_7^{2-}}\\) to \\(\\mathrm{2Cr^{3+}}\\) gains **6**.\n" +
        "- \\(\\mathrm{Fe^{2+}}\\) to \\(\\mathrm{Fe^{3+}}\\) loses **1**.\n" +
        "- \\(\\mathrm{C_2O_4^{2-}}\\) to \\(\\mathrm{2CO_2}\\) loses **2**.\n" +
        "- Electrons transferred = moles × n-factor.",
      visualizationSlug: "cet-oxidation-ladder",
      formula: {
        label: "Electrons moved by n moles",
        latex: "n_{e^-}=\\text{moles}\\times n\\text{-factor}",
      },
      authoredExample: {
        prompt: "Find the moles of electrons gained when 0.2 mol \\(\\mathrm{KMnO_4}\\) is reduced to \\(\\mathrm{Mn^{2+}}\\).",
        steps: [
          "n-factor is 5.",
          "\\(0.2\\times5=1.0\\).",
        ],
        answer: "1.0 mol",
      },
      selfCheckExample: {
        prompt: "What is the n-factor of \\(\\mathrm{Cu_2S}\\) when it is oxidised to \\(\\mathrm{Cu^{2+}}\\) and \\(\\mathrm{SO_2}\\)?",
        steps: [
          "Each Cu goes \\(+1\\) to \\(+2\\): 2 electrons.",
          "S goes \\(-2\\) to \\(+4\\): 6 electrons.",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "n-factor of \\(\\mathrm{H_2O_2}\\) as a reducing agent?", answer: "2" },
        { prompt: "Change in Mn in neutral medium, to \\(\\mathrm{MnO_2}\\)?", answer: "\\(+7\\) to \\(+4\\)" },
        { prompt: "n-factor of \\(\\mathrm{Sn^{2+}}\\) going to \\(\\mathrm{Sn^{4+}}\\)?", answer: "2" },
        { prompt: "Oxidation number of C in \\(\\mathrm{C_2O_4^{2-}}\\)?", answer: "\\(+3\\)" },
      ],
      pyqExampleId: "b81b082f-f139-4804-a558-479d16138e4d",
      traps: [
        {
          title: "Only the metal changes",
          body: "In a salt with two oxidisable parts both lose electrons. Add them.",
        },
        {
          title: "Per atom, not per ion",
          body: "Dichromate has two chromium atoms. The electrons for one ion are twice the change in one atom.",
        },
        {
          title: "Electrons against moles",
          body: "Multiply the moles by the n-factor. Do not report the moles of the compound.",
        },
        {
          title: "One part forgotten",
          body: "When a compound has two elements that change, using only one gives a smaller n-factor. Check every atom.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcrd-titration",
      name: "Redox titration by equivalents",
      intuition:
        "Electrons given out must equal electrons taken in. So equivalents on the two sides match.",
      definition:
        "- **Milliequivalents** \\(=M\\times V(\\text{mL})\\times n\\)-factor.\n" +
        "- At the end point the milliequivalents of oxidiser and reducer are **equal**.\n" +
        "- In acid: \\(\\mathrm{KMnO_4}\\) has \\(n=5\\), \\(\\mathrm{K_2Cr_2O_7}\\) has \\(n=6\\), \\(\\mathrm{FeSO_4}\\) has \\(n=1\\), oxalic acid has \\(n=2\\).",
      formula: {
        label: "Equivalence condition",
        latex: "M_1V_1n_1=M_2V_2n_2",
      },
      authoredExample: {
        prompt: "What volume of 0.05 M \\(\\mathrm{KMnO_4}\\) oxidises 30 mL of 0.1 M oxalic acid in acid medium?",
        steps: [
          "\\(V\\times0.05\\times5=30\\times0.1\\times2\\).",
        ],
        answer: "24 mL",
      },
      selfCheckExample: {
        prompt: "What volume of 0.02 M \\(\\mathrm{K_2Cr_2O_7}\\) oxidises 24 mL of 0.1 M \\(\\mathrm{FeSO_4}\\)?",
        steps: [
          "\\(V\\times0.02\\times6=24\\times0.1\\).",
        ],
        answer: "20 mL",
      },
      practiceSet: [
        { prompt: "Milliequivalents in 10 mL of 0.1 M \\(\\mathrm{KMnO_4}\\) (acid)?", answer: "5" },
        { prompt: "n-factor of \\(\\mathrm{KMnO_4}\\) in acid?", answer: "5" },
        { prompt: "n-factor of oxalic acid?", answer: "2" },
        { prompt: "Moles of \\(\\mathrm{Fe^{2+}}\\) oxidised by 1 mol \\(\\mathrm{K_2Cr_2O_7}\\)?", answer: "6" },
      ],
      pyqExampleId: "8155f083-ae06-4d1d-8c89-b24842bc7f08",
      traps: [
        {
          title: "n-factor left out",
          body: "Matching molarity times volume alone ignores the electrons. The answer is then off by the ratio of n-factors.",
        },
        {
          title: "Fraction molarity",
          body: "A molarity written as \\(M/n\\) means 1 divided by \\(n\\). Write it as a number before solving.",
        },
        {
          title: "Volume of the wrong solution",
          body: "Solve for the volume the question asks for, usually the oxidiser. Do not copy the other volume.",
        },
        {
          title: "Acid medium assumed",
          body: "The n-factor of permanganate is 5 only in acid. A different medium gives a different product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcrd-balance",
      name: "Balancing in acidic medium",
      intuition:
        "Match electrons first, then oxygen with water and hydrogen with \\(H^+\\).",
      definition:
        "- Find the change in oxidation number for each element.\n" +
        "- Cross multiply so electrons lost = electrons gained.\n" +
        "- Add \\(\\mathrm{H_2O}\\) to balance **O**, then \\(\\mathrm{H^+}\\) to balance **H**.\n" +
        "- Check the total **charge** on both sides.",
      formula: {
        label: "Dichromate with iron(II)",
        latex: "\\begin{aligned}Cr_2O_7^{2-}&+6Fe^{2+}+14H^+\\\\&\\to2Cr^{3+}+6Fe^{3+}+7H_2O\\end{aligned}",
      },
      authoredExample: {
        prompt: "Balance \\(\\mathrm{MnO_4^-}+\\mathrm{C_2O_4^{2-}}\\rightarrow \\mathrm{Mn^{2+}}+\\mathrm{CO_2}\\) in acid and give the coefficient of \\(H^+\\).",
        steps: [
          "Mn gains 5, oxalate loses 2, so use 2 and 5.",
          "8 O from \\(\\mathrm{MnO_4^-}\\) give \\(\\mathrm{8H_2O}\\), needing \\(16H^+\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "In \\(\\mathrm{Sn^{2+}}+\\mathrm{Fe^{3+}}\\rightarrow \\mathrm{Sn^{4+}}+\\mathrm{Fe^{2+}}\\), what is the coefficient of \\(\\mathrm{Fe^{3+}}\\)?",
        steps: [
          "Tin loses 2, each iron gains 1.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Water formed per dichromate ion reduced in acid?", answer: "7" },
        { prompt: "Change in S from \\(\\mathrm{SO_2}\\) to \\(\\mathrm{SO_4^{2-}}\\)?", answer: "\\(+4\\) to \\(+6\\)" },
        { prompt: "Ratio of \\(\\mathrm{MnO_4^-}\\) to \\(\\mathrm{C_2O_4^{2-}}\\)?", answer: "2 : 5" },
        { prompt: "Which species balances O in acid?", answer: "water" },
      ],
      pyqExampleId: "1e1a3e81-af1e-4494-96f1-6233681515a2",
      traps: [
        {
          title: "Coefficient before doubling",
          body: "When electrons are cross multiplied, every species is scaled. Use the final numbers.",
        },
        {
          title: "Charge not checked",
          body: "An equation can have balanced atoms and wrong charge. Check both.",
        },
        {
          title: "Product choice",
          body: "Read whether sulphur ends as sulphate or hydrogen sulphate. It changes the number of \\(H^+\\).",
        },
        {
          title: "Leftover water",
          body: "Water may appear on both sides after adding half reactions. Cancel it before reading a coefficient.",
        },
      ],
    },
  ],
};
