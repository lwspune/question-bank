import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EL_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential Difference",
  title: "Potential Difference, the Volt and the Voltmeter",
  oneLineDefinition:
    "Potential difference between two points is the work done to move a unit charge from one to the other, V = W/Q, measured in volts by a voltmeter joined in parallel.",
  whyItMatters:
    "5 questions, all from board papers of 2024 to 2026. Blanks in 2024 and 2025 ask for the instrument that measures potential difference, 2025 asked for its definition and unit, and 2026 asked for the work done moving a charge across a potential difference and for the name of its SI unit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsel-pd-volt",
      name: "Potential difference and the volt",
      intuition:
        "Water runs from a high tank to a low one. Charge flows in a wire only when its two ends are at different electric levels. The cell keeps up this difference, and we measure it as the work done on each coulomb that moves.",
      definition:
        "- **Electric potential difference (V)** between two points of a current-carrying conductor: the **work done to move a unit charge** from one point to the other.\n" +
        "- So \\(V = \\frac{W}{Q}\\), and the work done is \\(W = QV\\).\n" +
        "- SI unit: the **volt (V)**. **One volt** is the potential difference between two points when **1 joule of work** moves **1 coulomb** of charge from one to the other: 1 V = 1 J/C.\n" +
        "- A **cell** keeps up a potential difference between its terminals by the chemical reaction inside it. This sets the electrons moving.\n" +
        "- A full 2-mark definition answer has the words, the formula and the unit volt.",
      formula: {
        label: "Potential difference and work",
        latex: "V = \\frac{W}{Q} \\qquad W = Q\\,V",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(W\\)", meaning: "work done, in joule" },
          { symbol: "\\(Q\\)", meaning: "charge moved, in coulomb" },
        ],
      },
      authoredExample: {
        prompt: "72 J of work is done in moving a charge of 8 C between two points. Find the potential difference between them.",
        steps: [
          "Given: \\(W = 72\\) J, \\(Q = 8\\) C.",
          "Formula: \\(V = \\frac{W}{Q}\\).",
          "Substitution: \\(V = \\frac{72}{8}\\).",
          "\\(V = 9\\) V.",
        ],
        answer: "9 volt",
      },
      selfCheckExample: {
        prompt: "A 6 V battery does 90 J of work in pushing charge round a circuit. How much charge did it move?",
        steps: [
          "Given: \\(V = 6\\) V, \\(W = 90\\) J.",
          "From \\(W = QV\\): \\(Q = \\frac{W}{V}\\).",
          "\\(Q = \\frac{90}{6} = 15\\) C.",
        ],
        answer: "15 coulomb",
      },
      practiceSet: [
        { prompt: "One volt is equal to how many joules per coulomb?", answer: "1 J/C" },
        { prompt: "What keeps up the potential difference between the terminals of a cell?", answer: "The chemical reaction inside the cell" },
        { prompt: "If 1 J of work moves 1 C of charge between two points, what is the potential difference?", answer: "1 V" },
      ],
      pyqExampleId: "33db5ace-639b-415f-93d9-bc211ef9a5de",
      traps: [
        {
          title: "Dividing when you should multiply",
          body: "Work is charge times potential difference, W = QV. Divide only when the work is given and V or Q is asked.",
        },
        {
          title: "Unit charge left out",
          body: "Potential difference is the work done per unit charge. \"Work done to move a charge\" without \"unit\" makes the definition wrong.",
        },
        {
          title: "Volt mixed with other units",
          body: "The SI unit of potential difference is the volt. The ampere is for current and the ohm for resistance; one-word items set them side by side.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsel-ammeter-voltmeter",
      name: "Ammeter and voltmeter: what they measure and how they are joined",
      intuition:
        "The whole current must pass through an ammeter, so it sits in the line of the circuit. A voltmeter compares two points, so it is joined across them like a bridge.",
      definition:
        "- The **voltmeter** measures potential difference. It is always joined **in parallel** across the two points.\n" +
        "- The **ammeter** measures electric current. It is always joined **in series** in the circuit.\n" +
        "- In a circuit diagram both are drawn as circles: A inside for the ammeter, V inside for the voltmeter.",
      table: {
        columns: ["Feature", "Ammeter", "Voltmeter"],
        rows: [
          { cells: ["Measures", "Electric current", "Potential difference"] },
          { cells: ["Reads in", "Ampere (A)", "Volt (V)"] },
          { cells: ["How it is joined", "In series", "In parallel, across the two points"] },
          { cells: ["Symbol", "A circle with A", "A circle with V"] },
        ],
      },
      practiceSet: [
        { prompt: "Which instrument measures electric current?", answer: "An ammeter" },
        { prompt: "How is a voltmeter joined to read the potential difference across a bulb?", answer: "In parallel, across the two ends of the bulb" },
        { prompt: "Which of the two meters is joined in series?", answer: "The ammeter" },
      ],
      pyqExampleId: "8929b089-2810-404d-8e82-3792e827eb52",
      traps: [
        {
          title: "Ammeter written for voltmeter",
          body: "A blank about potential difference wants voltmeter; a blank about current wants ammeter. Read which quantity the line names.",
        },
        {
          title: "Voltmeter drawn in series",
          body: "A voltmeter goes across the two points, in parallel. Drawn in the line of the circuit, the diagram is wrong.",
        },
      ],
    },
  ],
};
