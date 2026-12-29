import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MC_METER_NOTE: SubtopicNote = {
  subtopicName: "Galvanometer, Ammeter and Voltmeter",
  title: "Galvanometer, Ammeter and Voltmeter",
  oneLineDefinition:
    "Changing a galvanometer with a shunt or a series resistance.",
  whyItMatters:
    "5 questions, none from KEAM Pharmacy, all EASY. Shunt for an ammeter, series for a voltmeter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmc-convert",
      name: "Shunt and series resistance",
      intuition:
        "A galvanometer can stand only a small current. A shunt leads the rest around it, and a series resistance keeps the current small.",
      definition:
        "- Voltmeter: high resistance in series, \\(R=\\dfrac{V}{I_g}-G\\). Connected in parallel in the circuit.\n" +
        "- Ammeter: low resistance (shunt) in parallel, \\(S=\\dfrac{I_gG}{I-I_g}\\). Connected in series.\n" +
        "- If the galvanometer takes \\(\\dfrac1n\\) of the current: \\(S=\\dfrac{G}{n-1}\\).\n" +
        "- Ideal ammeter: zero resistance. Ideal voltmeter: infinite resistance.",
      formula: {
        label: "Conversion",
        latex: "R=\\dfrac{V}{I_g}-G,\\qquad S=\\dfrac{I_gG}{I-I_g}",
      },
      authoredExample: {
        prompt: "A galvanometer of \\(50\\ \\Omega\\) has full deflection at 2 mA. Change it into a voltmeter of 10 V.",
        steps: [
          "\\(\\dfrac{10}{0.002}-50\\).",
        ],
        answer: "\\(4950\\ \\Omega\\) in series",
      },
      selfCheckExample: {
        prompt: "What shunt lets only 5% of the current pass through a galvanometer of \\(38\\ \\Omega\\)?",
        steps: [
          "\\(0.05\\times38=0.95S\\).",
        ],
        answer: "\\(2\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "Resistance of the ammeter compared with the galvanometer?", answer: "smaller" },
        { prompt: "\\(G=90\\ \\Omega\\), one tenth of the current: shunt?", answer: "\\(10\\ \\Omega\\)" },
        { prompt: "Larger range of a voltmeter: series resistance?", answer: "larger" },
        { prompt: "How is an ammeter connected?", answer: "in series" },
      ],
      pyqExampleId: "54009831-caf3-4bde-89b5-c4663332f5ef",
      traps: [
        {
          title: "Subtract G",
          body: "\\(\\dfrac{V}{I_g}\\) is the total resistance. The coil already has \\(G\\) of it.",
        },
        {
          title: "Two choices at once",
          body: "The right number with the words \"in parallel\" is also printed. Check the value and the connection.",
        },
        {
          title: "Share of the shunt",
          body: "If the coil takes 4%, the shunt takes 96%, not 100%. For very small shares the difference does not matter.",
        },
      ],
    },
  ],
};
