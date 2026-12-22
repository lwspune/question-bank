import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential Difference",
  title: "Potential Difference, Work Done and the Voltmeter",
  oneLineDefinition:
    "Potential difference between two points is the work done to move a unit charge from one point to the other, V = W/Q, measured in volts with a voltmeter.",
  whyItMatters:
    "3 questions. The 2025 paper asked what potential difference means. Two 2024 MCQs asked the work done when a charge moves across a cell, and which instrument measures potential difference.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-work-per-coulomb",
      name: "Potential difference as work per unit charge",
      intuition:
        "Charge flows in a wire only when there is a difference of electric level between its ends, as water flows only from a higher tank to a lower one. A cell keeps up this difference. We measure it by the work done on every coulomb that moves across.",
      definition:
        "- **Potential difference (V)** between two points of a current-carrying circuit is the **work done to move a unit charge** from one point to the other.\n" +
        "- \\(V = \\dfrac{W}{Q}\\), so the work done is \\(W = Q\\,V\\).\n" +
        "- SI unit: the **volt (V)**. **One volt**: 1 joule of work moves 1 coulomb of charge between the two points, 1 V = 1 J/C.\n" +
        "- The chemical action inside a cell keeps up the potential difference between its terminals, even when no current is drawn.\n" +
        "- A written answer needs the words, the formula V = W/Q and the unit.",
      formula: {
        label: "Potential difference",
        latex: "V = \\frac{W}{Q}",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(W\\)", meaning: "work done, in joule" },
          { symbol: "\\(Q\\)", meaning: "charge, in coulomb" },
        ],
      },
      authoredExample: {
        prompt: "How much work is done in moving a charge of 15 C across two points that have a potential difference of 4 V?",
        steps: [
          "Given: \\(Q = 15\\) C, \\(V = 4\\) V.",
          "Formula: \\(W = Q\\,V\\).",
          "Substitution: \\(W = 15 \\times 4\\).",
          "\\(W = 60\\) J.",
        ],
        answer: "60 joule",
      },
      selfCheckExample: {
        prompt: "300 J of work is done in moving 25 C of charge between two points. Find the potential difference.",
        steps: [
          "Given: \\(W = 300\\) J, \\(Q = 25\\) C.",
          "\\(V = \\dfrac{W}{Q} = \\dfrac{300}{25}\\).",
          "\\(V = 12\\) V.",
        ],
        answer: "12 volt",
      },
      practiceSet: [
        { prompt: "Write 1 volt in terms of joule and coulomb.", answer: "1 V = 1 J/C" },
        { prompt: "A 9 V battery moves 2 C of charge. How much work does it do?", answer: "18 J" },
        { prompt: "What keeps up the potential difference across the terminals of a cell?", answer: "The chemical action inside the cell" },
      ],
      pyqExampleId: "2788b7c9-2f8e-4885-8f70-b4585135b61a",
      traps: [
        {
          title: "Work written in volts",
          body: "Work is in joules. An MCQ may offer the same number once in volts and once in joules: for work, only the joule option is right.",
        },
        {
          title: "\"Unit\" left out of the definition",
          body: "Potential difference is the work done per UNIT charge. Without \"unit\" the definition describes work, not potential difference.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-voltmeter-ammeter",
      name: "Voltmeter, ammeter and the voltameter trap",
      intuition:
        "A voltmeter compares two points, so it is joined across them like a bridge. An ammeter must let the whole current pass through it, so it sits in the line of the circuit.",
      definition:
        "- The **voltmeter** measures potential difference. It is always joined **in parallel** across the two points.\n" +
        "- The **ammeter** measures current. It is always joined **in series**.\n" +
        "- A **voltameter** is a vessel in which electrolysis is carried out. It is not a meter for potential difference, though its name looks like voltmeter.",
      table: {
        columns: ["Instrument", "Measures", "Joined in the circuit"],
        rows: [
          { cells: ["Voltmeter", "Potential difference, in volt", "In parallel"] },
          { cells: ["Ammeter", "Current, in ampere", "In series"] },
          { cells: ["Voltameter", "Not a meter: a cell for electrolysis", "Not used to read volts"] },
        ],
      },
      practiceSet: [
        { prompt: "Which instrument is joined in parallel across a resistor?", answer: "A voltmeter" },
        { prompt: "Which instrument measures current?", answer: "An ammeter" },
      ],
      pyqExampleId: "4762a753-9125-44c7-9c80-fa26f798ba96",
      traps: [
        {
          title: "Voltmeter and voltameter mixed up",
          body: "The board puts \"voltameter\" next to \"voltmeter\" in the options. Only the voltmeter measures potential difference.",
        },
        {
          title: "Voltmeter joined in series",
          body: "A voltmeter is always joined in parallel, across the two points whose potential difference you want.",
        },
      ],
    },
  ],
};
