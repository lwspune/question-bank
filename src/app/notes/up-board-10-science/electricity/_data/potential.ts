import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential Difference",
  title: "Electric Potential Difference",
  oneLineDefinition:
    "The potential difference between two points is the work done to move one coulomb of charge from one to the other; it is measured in volts by a voltmeter joined in parallel.",
  whyItMatters:
    "4 questions. Two ask for the work done moving a charge across a potential difference (W = QV), one for the unit joule per coulomb, and one for the meter that measures potential difference.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-potential",
      name: "Potential difference and the volt",
      intuition:
        "Water flows through a pipe only if one end is higher than the other. Charge flows through a wire only if there is a difference of electric pressure between its ends: that difference is the potential difference, and the cell keeps it up.",
      definition:
        "- **Potential difference (V)** between two points: the **work done** to move a **unit charge** from one point to the other.\n" +
        "- SI unit: the **volt (V)**. **1 volt = 1 joule per coulomb**: 1 J of work moves 1 C across 1 V.\n" +
        "- A **cell** or battery keeps up a potential difference between its terminals, by chemical action, so current can flow.\n" +
        "- It is measured by a **voltmeter** joined in **parallel** across the two points.",
      formula: {
        label: "Potential difference and work",
        latex: "V = \\frac{W}{Q} \\qquad W = QV",
      },
      authoredExample: {
        prompt: "How much work is done in moving 5 C of charge across a potential difference of 6 V?",
        steps: [
          "\\(W = QV\\).",
          "\\(W = 5 \\times 6\\).",
          "\\(W = 30\\) J.",
        ],
        answer: "30 joule",
      },
      practiceSet: [
        { prompt: "What is 1 volt in terms of joule and coulomb?", answer: "1 joule per coulomb" },
        { prompt: "Which instrument measures potential difference?", answer: "A voltmeter, joined in parallel" },
        { prompt: "24 J of work moves 4 C between two points. What is the potential difference?", answer: "6 V" },
      ],
      pyqExampleId: "2182d7d7-0130-49a4-b7e5-88cc2e0a6000",
      traps: [
        {
          title: "Dividing instead of multiplying",
          body: "Work is charge times potential difference, W = QV. Divide only when the question gives the work and asks for V or Q.",
        },
      ],
    },
  ],
};
