import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential Difference",
  title: "Potential Difference and the Volt",
  oneLineDefinition:
    "The potential difference between two points is the work done to move a unit charge from one point to the other, V = W/Q; it is measured in volts with a voltmeter in parallel, and a cell keeps it going so that current flows.",
  whyItMatters:
    "12 questions, seven of them from the board papers of 2023 to 2026: define the volt, find the work done to move a charge, read a voltmeter's scale, and say which way electrons move between two potentials.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-potential",
      name: "Potential difference, the volt and work done",
      intuition:
        "Water flows through a pipe only if one end is higher than the other. Charge flows through a wire only if there is a difference of electric pressure between its ends, and a cell is the pump that keeps that difference up.",
      definition:
        "- **Potential difference** V between two points is the **work done to move a unit charge** from one point to the other: \\(V = \\dfrac{W}{Q}\\), so \\(W = VQ\\).\n" +
        "- SI unit: the **volt (V)**. **1 volt** is the potential difference when **1 joule** of work is done to move **1 coulomb** of charge: 1 V = 1 J/C.\n" +
        "- It is measured with a **voltmeter**, connected **in parallel** across the two points.\n" +
        "- A **cell or battery** maintains the potential difference; the chemical action inside it does the work.\n" +
        "- Current (conventional) flows from higher to lower potential; **electrons move from lower potential to higher potential**.\n" +
        "- A 6 V battery gives **6 J** of energy to each coulomb passing through it.",
      formula: {
        label: "Potential difference",
        latex: "V = \\dfrac{W}{Q}, \\qquad 1\\ \\text{V} = \\dfrac{1\\ \\text{J}}{1\\ \\text{C}}",
      },
      authoredExample: {
        prompt: "How much work is done in moving a charge of 3 C across two points with a potential difference of 9 V?",
        steps: [
          "\\(W = V \\times Q\\).",
          "\\(W = 9 \\times 3 = 27\\) J.",
        ],
        answer: "27 J",
      },
      selfCheckExample: {
        prompt: "Find the work done to move an electron between two points with a potential difference of 10 V.",
        steps: [
          "\\(Q = 1.6 \\times 10^{-19}\\) C.",
          "\\(W = VQ = 10 \\times 1.6 \\times 10^{-19} = 1.6 \\times 10^{-18}\\) J.",
        ],
        answer: "1.6 × 10⁻¹⁸ J",
      },
      practiceSet: [
        { prompt: "What does it mean to say the potential difference between two points is 1 V?", answer: "1 J of work is done to move 1 C of charge between them" },
        { prompt: "How much energy is given to each coulomb passing through a 6 V battery?", answer: "6 J" },
        { prompt: "Name a device that maintains a potential difference across a conductor.", answer: "A cell or battery" },
        { prompt: "Work of 12 J moves 2 C between two points. Find the potential difference.", answer: "6 V" },
      ],
      pyqExampleId: "2f9f095a-2b77-45cb-8306-19eb979f6b96",
      traps: [
        {
          title: "Electrons flow from high to low potential",
          body: "Electrons move from lower to higher potential; conventional current goes the other way. In the 2024 assertion-reason item both statements are true but the reason does not explain the assertion.",
        },
        {
          title: "Reading a voltmeter without its least count",
          body: "Find the least count first (the value of one small division), then count divisions to the needle (board 2023).",
        },
      ],
    },
  ],
};
