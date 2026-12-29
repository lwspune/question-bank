import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CB_MOT_NOTE: SubtopicNote = {
  subtopicName: "Molecular Orbital Theory",
  title: "Molecular Orbital Theory",
  oneLineDefinition:
    "Bond order from the count of electrons, and what it says about length, strength and magnetism.",
  whyItMatters:
    "4 questions, all MODERATE, one in each year from 2022 to 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcccb-order",
      name: "Bond order by counting electrons",
      intuition:
        "Species with the same number of electrons fill the molecular orbitals in the same way. So they have the same bond order.",
      definition:
        "- Bond order \\(=\\dfrac12(N_b-N_a)\\).\n" +
        "- For 10 to 18 electrons, remember: **14 has bond order 3**, and each electron more or less takes away \\(\\dfrac12\\).\n" +
        "- 14: \\(\\mathrm{N_2}\\), \\(\\mathrm{CO}\\), \\(\\mathrm{NO^+}\\), \\(\\mathrm{CN^-}\\). 15: \\(\\mathrm{NO}\\), \\(\\mathrm{O_2^+}\\). 16: \\(\\mathrm{O_2}\\). 17: \\(\\mathrm{O_2^-}\\). 18: \\(\\mathrm{F_2}\\), \\(\\mathrm{O_2^{2-}}\\).\n" +
        "- So 15 gives 2.5, 16 gives 2, 17 gives 1.5 and 18 gives 1.\n" +
        "- Bond order 0 means that the molecule does not exist: \\(\\mathrm{He_2}\\), \\(\\mathrm{Ne_2}\\).",
      formula: {
        label: "Bond order",
        latex: "BO=\\tfrac12(N_b-N_a)",
      },
      authoredExample: {
        prompt: "Find the bond order of \\(\\mathrm{CN^-}\\) and of \\(\\mathrm{N_2^+}\\).",
        steps: [
          "\\(\\mathrm{CN^-}\\): \\(6+7+1=14\\) electrons, so 3.",
          "\\(\\mathrm{N_2^+}\\): 13 electrons, one fewer than 14.",
        ],
        answer: "3 and 2.5",
      },
      selfCheckExample: {
        prompt: "Which has the higher bond order, \\(\\mathrm{NO}\\) or \\(\\mathrm{NO^-}\\)?",
        steps: [
          "\\(\\mathrm{NO}\\) has 15 electrons and \\(\\mathrm{NO^-}\\) has 16.",
        ],
        answer: "\\(\\mathrm{NO}\\), with 2.5 against 2",
      },
      practiceSet: [
        { prompt: "Electrons in \\(\\mathrm{O_2^{2-}}\\)?", answer: "18" },
        { prompt: "Bond order of \\(\\mathrm{F_2}\\)?", answer: "1" },
        { prompt: "Bond order of \\(\\mathrm{H_2}\\)?", answer: "1" },
        { prompt: "Is \\(\\mathrm{CO}\\) isoelectronic with \\(\\mathrm{N_2}\\)?", answer: "yes" },
      ],
      pyqExampleId: "a7010ead-ee2b-49b4-826a-622dfea0e8f9",
      traps: [
        {
          title: "Isoelectronic is only half the test",
          body: "\\(\\mathrm{N_2}\\) with \\(\\mathrm{CO}\\) and \\(\\mathrm{N_2}\\) with \\(\\mathrm{NO^+}\\) are isoelectronic pairs, but their bond order is 3. The question wanted 1.",
        },
        {
          title: "Forgetting the charge",
          body: "\\(\\mathrm{O_2^-}\\) has 17 electrons, one more than \\(\\mathrm{O_2}\\). The extra electron goes into an antibonding orbital, so the order falls.",
        },
        {
          title: "Rule outside its range",
          body: "The half-step rule on both sides of 14 works for 10 to 18 electrons. For \\(\\mathrm{H_2}\\) or \\(\\mathrm{He_2}\\) count the orbitals.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccb-compare",
      name: "Bond order, length and type of bond",
      intuition:
        "More bonding electrons pull the two nuclei closer. So a higher bond order means a shorter and stronger bond.",
      definition:
        "- Higher bond order: **shorter** bond, higher bond energy.\n" +
        "- Oxygen family: \\(\\mathrm{O_2^{2+}}\\) (3) > \\(\\mathrm{O_2^+}\\) (2.5) > \\(\\mathrm{O_2}\\) (2) > \\(\\mathrm{O_2^-}\\) (1.5) > \\(\\mathrm{O_2^{2-}}\\) (1).\n" +
        "- \\(\\mathrm{O_2}\\): one sigma and one pi bond, with two unpaired electrons in \\(\\pi^*2p\\), so it is **paramagnetic**.\n" +
        "- Up to \\(\\mathrm{N_2}\\), \\(\\pi2p\\) fills before \\(\\sigma2p\\). So \\(\\mathrm{C_2}\\) has two pi bonds and no sigma bond, and it is diamagnetic.",
      visualizationSlug: "jee-mo-diagram",
      formula: {
        label: "Length and order",
        latex: "\\text{bond length}\\propto\\dfrac1{\\text{bond order}}\\ \\text{(roughly)}",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{O_2}\\), \\(\\mathrm{O_2^+}\\) and \\(\\mathrm{O_2^{2-}}\\) by bond length, shortest first.",
        steps: [
          "Bond orders: 2, 2.5 and 1.",
          "The highest order is the shortest.",
        ],
        answer: "\\(\\mathrm{O_2^+}\\) < \\(\\mathrm{O_2}\\) < \\(\\mathrm{O_2^{2-}}\\)",
      },
      selfCheckExample: {
        prompt: "How many unpaired electrons has \\(\\mathrm{B_2}\\), and is it paramagnetic?",
        steps: [
          "10 electrons. The last two go one each into the two \\(\\pi2p\\) orbitals.",
        ],
        answer: "2, paramagnetic",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in \\(\\mathrm{O_2}\\)?", answer: "2" },
        { prompt: "Stronger bond: \\(\\mathrm{N_2}\\) or \\(\\mathrm{O_2}\\)?", answer: "\\(\\mathrm{N_2}\\)" },
        { prompt: "Pi bonds in \\(\\mathrm{C_2}\\)?", answer: "2" },
        { prompt: "Is \\(\\mathrm{O_2^{2-}}\\) paramagnetic?", answer: "no" },
      ],
      pyqExampleId: "04ea8e86-040f-4534-a12a-bc045657038b",
      traps: [
        {
          title: "Length and order go opposite ways",
          body: "\\(\\mathrm{O_2}\\) has the shorter bond than \\(\\mathrm{O_2^{2-}}\\). In the 2023 paper this made a second statement false as printed; KEA's answer is the one on bond order.",
        },
        {
          title: "C₂ from habit",
          body: "Every double bond you have met has one sigma and one pi bond. \\(\\mathrm{C_2}\\) is the exception, with two pi bonds.",
        },
        {
          title: "Which orbital fills first",
          body: "For \\(\\mathrm{O_2}\\) and \\(\\mathrm{F_2}\\), \\(\\sigma2p\\) is below \\(\\pi2p\\). For \\(\\mathrm{B_2}\\), \\(\\mathrm{C_2}\\) and \\(\\mathrm{N_2}\\) it is above. This changes the type of bond in \\(\\mathrm{C_2}\\).",
        },
      ],
    },
  ],
};
