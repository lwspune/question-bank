import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "Galvanometer, Ammeter and Voltmeter",
  title: "Galvanometer, Ammeter and Voltmeter",
  oneLineDefinition:
    "Turning a galvanometer into other instruments, and measuring its resistance.",
  whyItMatters:
    "4 questions, 2 from 2025. Find the current for full deflection first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmc-convert",
      name: "Shunt, series resistor and sensitivity",
      intuition:
        "A galvanometer can bear only a tiny current. To measure a large one, give most of the current an easy side road, the shunt. To measure a voltage, put a large resistor in its way.",
      definition:
        "- Full deflection current: \\(I_g\\).\n" +
        "- Ammeter: shunt \\(S=\\dfrac{I_gG}{I-I_g}\\) in parallel.\n" +
        "- Voltmeter: \\(R=\\dfrac V{I_g}-G\\) in series.\n" +
        "- Current sensitivity \\(=\\dfrac{\\text{divisions}}{I_g}\\), in div/A.\n" +
        "- Half deflection: \\(G=\\dfrac{RS}{R-S}\\).\n" +
        "- Good ammeter: low resistance. Good voltmeter: high resistance.",
      formula: {
        label: "Current through the galvanometer",
        latex: "I_g=I\\,\\dfrac{S}{S+G}",
      },
      authoredExample: {
        prompt: "A galvanometer of \\(20\\ \\Omega\\) needs 5 mA for full deflection. Make an ammeter for 1.005 A and a voltmeter for 10 V.",
        steps: [
          "\\(S=\\dfrac{0.005\\times20}{1}\\).",
          "\\(R=\\dfrac{10}{0.005}-20\\).",
        ],
        answer: "\\(0.1\\ \\Omega\\) in parallel; \\(1980\\ \\Omega\\) in series",
      },
      selfCheckExample: {
        prompt: "A galvanometer of \\(60\\ \\Omega\\) has a shunt of \\(20\\ \\Omega\\). What part of the current goes through it?",
        steps: [
          "\\(\\dfrac{20}{80}\\).",
        ],
        answer: "1/4",
      },
      practiceSet: [
        { prompt: "Larger range of an ammeter: shunt?", answer: "Smaller" },
        { prompt: "Resistance of an ideal voltmeter?", answer: "Infinite" },
        { prompt: "40 divisions for 2 mA: sensitivity?", answer: "\\(2\\times10^4\\) div/A" },
        { prompt: "Shunt equal to G: range?", answer: "Doubled" },
      ],
      pyqExampleId: "4c3a883b-fcad-44c3-8b41-c4e4c74da2d3",
      traps: [
        {
          title: "Range or galvanometer current",
          body: "5 mA is the range of the finished ammeter. The coil itself gets only \\(\\dfrac1{10}\\) of it, 0.5 mA. With 5 mA you get \\(10^4\\) div/A.",
        },
        {
          title: "Unit in the options",
          body: "Two options had A/div. Sensitivity is divisions for each ampere, so div/A.",
        },
        {
          title: "Ammeter or milliammeter",
          body: "The ammeter must send more current past the coil, so its shunt is smaller. \"Milli\" makes many students choose the reverse.",
        },
        {
          title: "A question that does not fit",
          body: "In the 2022 question the numbers as printed give \\(7450\\ \\Omega\\). The key \\(4450\\ \\Omega\\) fits a full scale of 30 divisions. The method is right: total resistance \\(\\propto\\dfrac1{\\text{deflection}}\\).",
        },
      ],
    },
  ],
};
