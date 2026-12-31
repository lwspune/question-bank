import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CB_MO_NOTE: SubtopicNote = {
  subtopicName: "Molecular Orbital Theory",
  title: "Molecular Orbital Theory",
  oneLineDefinition:
    "Fill molecular orbitals to get bond order and magnetism of diatomic species.",
  whyItMatters:
    "2 questions. Both compare species by bond order, so count electrons first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitccb-order",
      name: "Bond order and bond strength",
      intuition:
        "Bonding electrons hold the two atoms together and antibonding electrons push them apart. The balance is the bond order.",
      definition:
        "- **Bond order** = half of (bonding minus antibonding electrons).\n" +
        "- Higher bond order means a **stronger** and **shorter** bond.\n" +
        "- Count all electrons of the species. A positive charge removes one, a negative charge adds one.\n" +
        "- For 14 electrons the bond order is **3**. Each electron more or less than 14 (from 10 to 18) lowers it by **0.5**.",
      visualizationSlug: "jee-mo-diagram",
      formula: {
        label: "Bond order",
        latex: "BO=\\tfrac12(N_b-N_a)",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{O_2^+}\\), \\(\\mathrm{O_2^-}\\) and \\(\\mathrm{F_2}\\) by bond order.",
        steps: [
          "They have 15, 17 and 18 electrons.",
          "Bond orders are 2.5, 1.5 and 1.",
        ],
        answer: "\\(\\mathrm{O_2^+}\\) > \\(\\mathrm{O_2^-}\\) > \\(\\mathrm{F_2}\\)",
      },
      selfCheckExample: {
        prompt: "Which has the longer bond, \\(\\mathrm{C_2}\\) or \\(\\mathrm{B_2}\\)?",
        steps: [
          "\\(\\mathrm{C_2}\\) has 12 electrons, bond order 2.",
          "\\(\\mathrm{B_2}\\) has 10 electrons, bond order 1.",
        ],
        answer: "\\(\\mathrm{B_2}\\)",
      },
      practiceSet: [
        { prompt: "Bond order of \\(\\mathrm{CO}\\)?", answer: "3" },
        { prompt: "Bond order of \\(\\mathrm{He_2^+}\\)?", answer: "0.5" },
        { prompt: "Bond order of \\(\\mathrm{Li_2}\\)?", answer: "1" },
        { prompt: "Bond order of \\(\\mathrm{F_2^+}\\)?", answer: "1.5" },
      ],
      pyqExampleId: "6675195b-628d-40cb-ab40-4d216ee3e545",
      traps: [
        {
          title: "Removing an electron",
          body: "Losing an electron does not always weaken a bond. It depends on whether the electron leaves a bonding or an antibonding orbital.",
        },
        {
          title: "Order of the pair",
          body: "The question may ask which first species is stronger. Compare each pair in the given order.",
        },
        {
          title: "Charge sign",
          body: "A negative charge adds electrons. Reversing this gives the opposite bond order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccb-magnet",
      name: "Magnetism and stability of diatomic species",
      intuition:
        "An unpaired electron makes a species drawn into a magnet. A higher bond order makes it harder to pull apart.",
      definition:
        "- **Paramagnetic**: at least one unpaired electron. **Diamagnetic**: all paired.\n" +
        "- An **odd** number of electrons always gives paramagnetism.\n" +
        "- \\(\\mathrm{O_2}\\) and \\(\\mathrm{B_2}\\) are paramagnetic although their electron numbers are even.\n" +
        "- Stability towards dissociation rises with **bond order**.",
      formula: {
        label: "Spin only magnetic moment",
        latex: "\\mu=\\sqrt{n(n+2)}\\ \\mathrm{BM}",
      },
      authoredExample: {
        prompt: "Compare \\(\\mathrm{O_2^+}\\) and \\(\\mathrm{O_2^{2-}}\\) for magnetism.",
        steps: [
          "\\(\\mathrm{O_2^+}\\) has 15 electrons, so one is unpaired.",
          "\\(\\mathrm{O_2^{2-}}\\) has 18 electrons, all paired.",
        ],
        answer: "\\(\\mathrm{O_2^+}\\) is paramagnetic and \\(\\mathrm{O_2^{2-}}\\) is diamagnetic",
      },
      selfCheckExample: {
        prompt: "How many unpaired electrons does \\(\\mathrm{B_2}\\) have?",
        steps: [
          "Its last two electrons go singly into the two \\(\\pi 2p\\) orbitals.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Is \\(\\mathrm{NO}\\) paramagnetic?", answer: "yes" },
        { prompt: "Is \\(\\mathrm{C_2}\\) paramagnetic?", answer: "no" },
        { prompt: "Unpaired electrons in \\(\\mathrm{O_2^-}\\)?", answer: "1" },
        { prompt: "Is \\(\\mathrm{N_2}\\) paramagnetic?", answer: "no" },
      ],
      pyqExampleId: "140f841a-7054-4c9e-8f1c-babf8e4caeb1",
      traps: [
        {
          title: "Even count, still unpaired",
          body: "Do not call every even electron species diamagnetic. Check the last degenerate orbitals.",
        },
        {
          title: "Both statements",
          body: "When options offer two separate statements, test each one before choosing. Both can be true.",
        },
      ],
    },
  ],
};
