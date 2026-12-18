import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_CHARGE_NOTE: SubtopicNote = {
  subtopicName: "Electric Charge and its Basic Properties",
  title: "Electric Charge and its Basic Properties",
  oneLineDefinition:
    "Charge comes in whole multiples of the electron's charge, it adds like ordinary numbers, and it is never created or destroyed: only moved from one body to another.",
  whyItMatters:
    "4 questions, from the 2024, 2025 and 2026 papers, and every one is the same sum: q = ne. Count the excess electrons on a metal carrying −3.2 C (2025), the electrons short on a conductor with +2.4 × 10⁻¹⁸ C (2025), the electrons removed to give a metal 10⁻⁷ C (2026), and the electrons gained or lost by a plastic ball held still between charged plates (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-quantisation",
      name: "Quantisation of charge",
      intuition:
        "Charge is carried by electrons and protons, and a body cannot hold half an electron. So every charge you meet is a whole number of electron charges. A body is positive because it has lost electrons and negative because it has gained them; the protons stay where they are.",
      definition:
        "- **Quantisation:** the charge on any body is \\(q = ne\\), where n is a whole number (positive or negative) and \\(e = 1.6 \\times 10^{-19}\\) C is the charge of one electron or proton.\n" +
        "- **Number of electrons:** \\(n = \\dfrac{q}{e}\\). For a negative body these are extra electrons; for a positive body they are missing electrons.\n" +
        "- One coulomb is the charge of about \\(6.25 \\times 10^{18}\\) electrons.\n" +
        "- Because e is so small, a charge on everyday bodies looks continuous; quantisation matters at the scale of a few electrons.\n" +
        "- **Charge on a drop held still between plates:** the electric force balances the weight, \\(qE = mg\\), so \\(q = \\dfrac{mg}{E}\\) and \\(n = \\dfrac{q}{e}\\).",
      formula: {
        label: "Quantisation of charge",
        latex: "q = ne, \\qquad n = \\frac{q}{e}, \\qquad e = 1.6 \\times 10^{-19}\\ \\text{C}",
      },
      authoredExample: {
        prompt:
          "A glass rod rubbed with silk gets a charge of \\(+4.8 \\times 10^{-9}\\) C. How many electrons has it lost? By how much has its mass changed? (Mass of an electron \\(= 9.1 \\times 10^{-31}\\) kg.)",
        steps: [
          "Given: \\(q = 4.8 \\times 10^{-9}\\) C, \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(n = \\dfrac{q}{e}\\).",
          "\\(n = \\dfrac{4.8 \\times 10^{-9}}{1.6 \\times 10^{-19}} = 3 \\times 10^{10}\\) electrons, lost because the rod is positive.",
          "Loss of mass \\(= n\\,m_e = 3 \\times 10^{10} \\times 9.1 \\times 10^{-31} = 2.73 \\times 10^{-20}\\) kg.",
        ],
        answer: "3 × 10¹⁰ electrons lost; the mass falls by 2.73 × 10⁻²⁰ kg",
      },
      selfCheckExample: {
        prompt: "A body carries a charge of \\(-8 \\times 10^{-17}\\) C. How many extra electrons does it have?",
        steps: ["\\(n = \\dfrac{8 \\times 10^{-17}}{1.6 \\times 10^{-19}} = 500\\)."],
        answer: "500 extra electrons",
      },
      practiceSet: [
        { prompt: "Can a body carry a charge of \\(2.4 \\times 10^{-19}\\) C?", answer: "No: it is 1.5e, not a whole number of electron charges" },
        { prompt: "About how many electrons make one coulomb?", answer: "6.25 × 10¹⁸" },
        { prompt: "A body is positively charged. Has it gained or lost electrons?", answer: "Lost electrons" },
      ],
      pyqExampleId: "e5f3b940-7164-4921-88ce-27d5f1261a6e",
      traps: [
        {
          title: "Dividing by the wrong number",
          body: "n = q/e, so divide by \\(1.6 \\times 10^{-19}\\). Multiplying by \\(6.25 \\times 10^{18}\\) gives the same answer; multiplying by \\(1.6 \\times 10^{-19}\\) does not.",
        },
        {
          title: "Saying a positive body has gained protons",
          body: "Protons are locked in the nuclei. A positive body has LOST electrons; write \"deficit of electrons\" when the board asks for excess or deficit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-conservation",
      name: "Additivity and conservation of charge",
      intuition:
        "Charges add with their signs, like money and debts. When two bodies are rubbed, electrons move from one to the other, so one becomes positive and the other negative by the same amount: the total does not change.",
      definition:
        "- **Additivity:** the total charge of a system is the algebraic sum of its charges: \\(q = q_1 + q_2 + q_3 + \\dots\\), signs included.\n" +
        "- **Conservation:** the total charge of an isolated system never changes. Charge only moves from one body to another.\n" +
        "- **Charging by rubbing:** glass rubbed with silk becomes positive and the silk equally negative.\n" +
        "- **Sharing on contact:** two identical conductors that touch share their total charge equally.\n" +
        "- Charge does not depend on speed: unlike mass, it is the same for a body at rest and in motion.",
      formula: {
        label: "Charge shared by identical conductors after contact",
        latex: "q_{\\text{each}} = \\frac{q_1 + q_2}{2}",
      },
      authoredExample: {
        prompt:
          "Two identical metal spheres carry \\(+7\\ \\mu\\text{C}\\) and \\(-3\\ \\mu\\text{C}\\). They are touched together and separated. Find the charge on each.",
        steps: [
          "Total charge (additivity): \\(+7 + (-3) = +4\\ \\mu\\text{C}\\).",
          "The spheres are identical, so they share it equally.",
          "Each gets \\(\\dfrac{4}{2} = +2\\ \\mu\\text{C}\\). The total is still \\(+4\\ \\mu\\text{C}\\): charge is conserved.",
        ],
        answer: "+2 μC on each sphere",
      },
      selfCheckExample: {
        prompt: "A system holds charges of \\(+5\\), \\(-2\\) and \\(-6\\ \\mu\\text{C}\\). What is its total charge?",
        steps: ["\\(5 - 2 - 6 = -3\\ \\mu\\text{C}\\)."],
        answer: "−3 μC",
      },
      practiceSet: [
        { prompt: "Glass rubbed with silk becomes positive. What charge does the silk get?", answer: "An equal negative charge" },
        { prompt: "Does the charge of a body change when it moves fast?", answer: "No: charge does not depend on speed" },
      ],
      traps: [
        {
          title: "Adding sizes and dropping the signs",
          body: "Charges add WITH their signs. +7 μC and −3 μC make +4 μC, not 10 μC.",
        },
        {
          title: "Equal sharing for unequal bodies",
          body: "Equal sharing on contact holds only for IDENTICAL conductors. Spheres of different sizes share in proportion to their radii.",
        },
      ],
    },
  ],
};
