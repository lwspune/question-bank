import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current, the Ampere and Circuit Symbols",
  oneLineDefinition:
    "Electric current is the amount of charge flowing through a cross-section of a conductor each second; it is measured in ampere, and circuits are drawn with standard symbols.",
  whyItMatters:
    "2 questions, both from 2026: a Section A MCQ on the SI unit of current (the ampere) and a written answer asking you to draw the symbols of an open plug key and a rheostat. Both reward exact learning: one unit, and symbols drawn the standard way.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-charge-per-second",
      name: "Current as charge flowing each second",
      intuition:
        "Stand beside a busy road and count the cars that pass you in one minute: that count is the traffic flow. Current is the same idea for charge. It counts how many coulombs cross one point of a wire every second.",
      definition:
        "- **Electric current (I):** the rate of flow of charge, that is, the charge passing a cross-section of the conductor in unit time.\n" +
        "- If a net charge Q flows in time t, then \\(I = \\frac{Q}{t}\\).\n" +
        "- SI unit of charge: the **coulomb (C)**, the charge of nearly \\(6 \\times 10^{18}\\) electrons. One electron carries \\(1.6 \\times 10^{-19}\\) C.\n" +
        "- SI unit of current: the **ampere (A)**. 1 A is a flow of 1 coulomb each second. Small currents are written in milliampere (1 mA = \\(10^{-3}\\) A) or microampere (1 µA = \\(10^{-6}\\) A).\n" +
        "- Current is measured by an **ammeter**, always joined in **series** in the circuit.\n" +
        "- By convention current flows from the positive terminal of the cell to the negative one, opposite to the flow of electrons.",
      formula: {
        label: "Electric current",
        latex: "I = \\frac{Q}{t}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(Q\\)", meaning: "charge, in coulomb" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt: "A charge of 90 C flows through a bulb filament in 1.5 minutes. Find the current.",
        steps: [
          "Given: \\(Q = 90\\) C, \\(t = 1.5 \\times 60 = 90\\) s.",
          "Formula: \\(I = \\frac{Q}{t}\\).",
          "Substitution: \\(I = \\frac{90}{90}\\).",
          "Answer: \\(I = 1\\) A.",
        ],
        answer: "1 A",
      },
      selfCheckExample: {
        prompt: "A torch bulb carries a current of 0.4 A for 5 minutes. How much charge passes through it, and how many electrons is that?",
        steps: [
          "Time: \\(t = 5 \\times 60 = 300\\) s.",
          "Charge: \\(Q = It = 0.4 \\times 300 = 120\\) C.",
          "Electrons: \\(n = \\frac{Q}{e} = \\frac{120}{1.6 \\times 10^{-19}} = 7.5 \\times 10^{20}\\).",
        ],
        answer: "120 C, carried by \\(7.5 \\times 10^{20}\\) electrons",
      },
      practiceSet: [
        { prompt: "Write 250 mA in ampere.", answer: "0.25 A" },
        { prompt: "How is an ammeter joined in a circuit?", answer: "In series" },
        { prompt: "A current of 0.5 A flows for 40 s. What charge passes?", answer: "20 C", method: "\\(Q = It = 0.5 \\times 40\\)" },
        { prompt: "What is the charge on one electron?", answer: "\\(1.6 \\times 10^{-19}\\) C (negative)" },
      ],
      pyqExampleId: "f4602204-cf58-434a-ac9c-6f4d591e714f",
      traps: [
        {
          title: "Coulomb given as the unit of current",
          body: "The coulomb is the unit of CHARGE. Current is charge per second, and its unit is the ampere. The volt is for potential difference and the joule for energy.",
        },
        {
          title: "Minutes left in the formula",
          body: "In \\(I = \\frac{Q}{t}\\), time must be in seconds. Turn minutes into seconds before you divide, or the answer is 60 times too big.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsel-drawing-symbols",
      name: "Symbols used in circuit diagrams",
      intuition:
        "A map uses small signs for a school, a temple or a bridge, so that anyone can read it. A circuit diagram does the same for cells, keys and meters, and the examiner expects the standard signs.",
      definition:
        "- **Electric cell:** a long thin line and a short thick line side by side; the long line is the positive terminal.\n" +
        "- **Battery:** two or more cells drawn joined in a row.\n" +
        "- **Plug key, open:** a pair of round brackets on the wire with nothing between them, \\(-(\\;\\;)-\\).\n" +
        "- **Plug key, closed:** the same brackets with a dot, the plug, between them, \\(-(\\bullet)-\\).\n" +
        "- **Resistor:** a zig-zag line. **Rheostat (variable resistance):** the zig-zag with an arrow drawn slanting across it.\n" +
        "- **Ammeter and voltmeter:** a circle with A or V inside, with + and − marked at the ends.",
      table: {
        columns: ["Component", "How it is drawn", "Its job"],
        rows: [
          { cells: ["Plug key (open)", "Two brackets with an empty gap", "Circuit broken, no current"] },
          { cells: ["Plug key (closed)", "Two brackets with a dot between them", "Circuit complete, current flows"] },
          { cells: ["Resistor", "A zig-zag line", "Gives a fixed resistance"] },
          { cells: ["Rheostat", "A zig-zag with a slanting arrow across it", "Changes the resistance, and so the current"] },
          { cells: ["Ammeter", "A circle with A inside", "Measures current, in series"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the slanting arrow across a resistor symbol show?", answer: "That its resistance can be changed: it is a rheostat" },
        { prompt: "In the symbol of a cell, which line is the positive terminal?", answer: "The longer, thinner line" },
        { prompt: "How do you show that a plug key is closed?", answer: "Draw a dot between the two brackets" },
      ],
      pyqExampleId: "fa82a14f-e3f3-486a-99bb-278ce2f089d1",
      traps: [
        {
          title: "Open and closed keys drawn alike",
          body: "An open key has an EMPTY gap; a closed key has the dot of the plug in the gap. If both look the same, the mark for the open key is lost.",
        },
        {
          title: "Rheostat drawn as a plain resistor",
          body: "Without the slanting arrow the symbol means a fixed resistor. The arrow is what makes it a rheostat.",
        },
      ],
    },
  ],
};
