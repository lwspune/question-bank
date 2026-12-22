import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_OHM_NOTE: SubtopicNote = {
  subtopicName: "Ohm's Law",
  title: "Potential Difference, the Volt and Ohm's Law",
  oneLineDefinition:
    "Potential difference is the work done to move a unit charge between two points, in volts; Ohm's law says V = IR for a conductor kept at the same temperature.",
  whyItMatters:
    "2 questions, one in 2023 and one in 2025, and both ask you to state Ohm's law and name the factors on which the resistance of a conductor depends. The 2023 question also asked the SI unit of electric power, the watt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-volt",
      name: "Potential difference and the volt",
      intuition:
        "Water flows through a pipe only when one end is higher than the other. Charge flows through a wire only when there is a difference of electric pressure between its ends. A cell keeps up that difference.",
      definition:
        "- **Potential difference (V)** between two points: the work done to move a unit charge from one point to the other.\n" +
        "- SI unit: the **volt (V)**. 1 volt = 1 joule of work for 1 coulomb of charge.\n" +
        "- A **cell or battery** keeps a potential difference across its terminals, and that sets the charges moving.\n" +
        "- A **voltmeter** measures it and is joined **in parallel**, across the two points.",
      formula: {
        label: "Potential difference",
        latex: "V = \\frac{W}{Q}",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(W\\)", meaning: "work done, in joule" },
          { symbol: "\\(Q\\)", meaning: "charge moved, in coulomb" },
        ],
      },
      authoredExample: {
        prompt: "Moving 15 C of charge between two points of a circuit needs 90 J of work. Find the potential difference between the points.",
        steps: [
          "Given: \\(W = 90\\) J, \\(Q = 15\\) C.",
          "Formula: \\(V = \\frac{W}{Q}\\).",
          "Substitution: \\(V = \\frac{90}{15}\\).",
          "Answer: \\(V = 6\\) V.",
        ],
        answer: "6 volt",
      },
      selfCheckExample: {
        prompt: "How much work is done in moving 4 C of charge across a potential difference of 12 V?",
        steps: [
          "Given: \\(Q = 4\\) C, \\(V = 12\\) V.",
          "Formula: \\(W = V\\,Q\\).",
          "\\(W = 12 \\times 4 = 48\\) J.",
        ],
        answer: "48 joule",
      },
      practiceSet: [
        { prompt: "Fill in the blank: 1 volt = 1 joule per ________.", answer: "coulomb" },
        { prompt: "Name the device that keeps a potential difference across the ends of a circuit.", answer: "A cell or a battery" },
      ],
      traps: [
        {
          title: "Voltmeter put in series",
          body: "A voltmeter is joined across the two points, in parallel. In series it does not read the potential difference across the part.",
        },
        {
          title: "Work per second in place of work per charge",
          body: "Potential difference is work done per unit charge. Work done per second is power, a different quantity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsel-ohms-law",
      name: "Ohm's law and resistance",
      intuition:
        "Push harder and more flows. Double the potential difference across a nichrome wire and the current doubles too, as long as the wire does not warm up. The fixed ratio V/I is the wire's resistance.",
      definition:
        "- **Ohm's law:** the potential difference across the ends of a metallic wire is directly proportional to the current through it, **provided its temperature remains the same**.\n" +
        "- So \\(V \\propto I\\), that is \\(V = IR\\), where the constant \\(R\\) is the **resistance** of the conductor.\n" +
        "- The graph of V against I for such a wire is a **straight line through the origin**.\n" +
        "- SI unit of resistance: the **ohm (Ω)**. A conductor has 1 Ω when 1 V across it drives 1 A through it.\n" +
        "- Resistance depends on the **length** of the conductor, its **area of cross-section** and the **nature of its material** (and it changes with temperature).\n" +
        "- For a full answer, write the statement with its condition, then \\(V = IR\\), then the factors as a numbered list.",
      formula: {
        label: "Ohm's law",
        latex: "V = I R",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "A torch bulb draws a current of 0.3 A from a 4.5 V battery. Find the resistance of the bulb.",
        steps: [
          "Given: \\(V = 4.5\\) V, \\(I = 0.3\\) A.",
          "Formula: \\(R = \\frac{V}{I}\\).",
          "Substitution: \\(R = \\frac{4.5}{0.3}\\).",
          "Answer: \\(R = 15\\) Ω.",
        ],
        answer: "15 ohm",
      },
      selfCheckExample: {
        prompt: "A 25 Ω resistor carries a current of 0.8 A. Find the potential difference across it.",
        steps: [
          "Given: \\(R = 25\\) Ω, \\(I = 0.8\\) A.",
          "Formula: \\(V = IR\\).",
          "\\(V = 0.8 \\times 25 = 20\\) V.",
        ],
        answer: "20 volt",
      },
      practiceSet: [
        { prompt: "The potential difference across a fixed resistor is made three times, at the same temperature. What happens to the current?", answer: "It becomes three times as large." },
        { prompt: "What is the shape of the graph of V against I for a nichrome wire?", answer: "A straight line through the origin" },
        { prompt: "A 40 Ω heater coil is joined to a 220 V supply. Find the current.", answer: "5.5 A", method: "I = V/R = 220/40" },
      ],
      pyqExampleId: "76de67e2-9ecb-4284-a16f-9672c763cba4",
      traps: [
        {
          title: "Law stated without its condition",
          body: "Ohm's law holds only while the temperature stays the same. Leave out that condition and the statement loses marks.",
        },
        {
          title: "Current proportional to resistance",
          body: "Ohm's law links V and I. For a fixed potential difference, a larger resistance gives a smaller current, not a larger one.",
        },
        {
          title: "Only two factors named",
          body: "Name all three: length, area of cross-section and the material. Temperature may be added as a fourth.",
        },
      ],
    },
  ],
};
