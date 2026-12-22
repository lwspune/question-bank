import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EL_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current, the Ampere and Circuit Symbols",
  oneLineDefinition:
    "Electric current is the rate of flow of electric charge, I = Q/t, measured in amperes; a circuit is drawn with agreed symbols for each component.",
  whyItMatters:
    "5 questions, all from board papers of 2023 to 2026. Three ask for the definition or the SI unit of current (2-mark answers in 2023 and 2025, a blank in 2026), a 2026 true or false item tests the definition, and 2024 asked for the symbols of an electric cell and a rheostat.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsel-current-flow",
      name: "Electric current and the ampere",
      intuition:
        "Think of cars passing a toll booth. Current counts how much charge crosses one point of a wire in every second. More charge each second means a bigger current.",
      definition:
        "- **Electric current (I):** the rate of flow of electric charge. It is the charge Q that passes a point divided by the time t it takes.\n" +
        "- SI unit: the **ampere (A)**. One ampere flows when one coulomb of charge passes a point in one second, so 1 A = 1 C/s.\n" +
        "- Smaller units: 1 milliampere (mA) = 10⁻³ A and 1 microampere (µA) = 10⁻⁶ A.\n" +
        "- The SI unit of charge is the **coulomb (C)**. One electron carries a negative charge of \\(1.6 \\times 10^{-19}\\) C.\n" +
        "- In metal wires the charge is carried by **electrons**. The direction of current is taken **opposite** to the flow of electrons: from the positive terminal of the cell, through the circuit, to the negative terminal.\n" +
        "- An **ammeter** measures current. It is always joined in **series**.\n" +
        "- A full 2-mark answer has three parts: the definition in words, the formula \\(I = \\frac{Q}{t}\\), and the unit ampere.",
      formula: {
        label: "Current from charge and time",
        latex: "I = \\frac{Q}{t} \\qquad Q = I\\,t",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(Q\\)", meaning: "charge, in coulomb" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt: "A charge of 180 C flows through a heater coil in 2 minutes. Find the current in the coil.",
        steps: [
          "Given: \\(Q = 180\\) C, \\(t = 2 \\times 60 = 120\\) s.",
          "Formula: \\(I = \\frac{Q}{t}\\).",
          "Substitution: \\(I = \\frac{180}{120}\\).",
          "\\(I = 1.5\\) A.",
        ],
        answer: "1.5 ampere",
      },
      selfCheckExample: {
        prompt: "A current of 0.4 A flows through a torch bulb for 5 minutes. How much charge passes through it?",
        steps: [
          "Given: \\(I = 0.4\\) A, \\(t = 5 \\times 60 = 300\\) s.",
          "Formula: \\(Q = I\\,t\\).",
          "\\(Q = 0.4 \\times 300 = 120\\) C.",
        ],
        answer: "120 coulomb",
      },
      practiceSet: [
        { prompt: "Name the instrument that measures electric current, and say how it is joined.", answer: "An ammeter, joined in series" },
        { prompt: "Fill in the blank: 1 ampere = 1 coulomb per ________.", answer: "second" },
        { prompt: "True or false: in a metal wire, current flows in the same direction as the electrons.", answer: "False. Current is taken opposite to the flow of electrons." },
        { prompt: "Change 250 mA into amperes.", answer: "0.25 A", method: "Divide by 1000." },
      ],
      pyqExampleId: "f00cd1fb-3c70-46e6-9d6f-b644432cd5c4",
      traps: [
        {
          title: "Total charge in place of rate",
          body: "Current is the charge flowing per second, not the charge itself. A definition without \"rate\" or \"per unit time\" loses the mark.",
        },
        {
          title: "Time left in minutes",
          body: "I = Q/t needs t in seconds. Multiply minutes by 60 before you divide.",
        },
        {
          title: "Current and electrons in the same direction",
          body: "Electrons move from the negative terminal to the positive one; current is taken the other way. A true or false item may swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsel-circuit-symbols",
      name: "Symbols of circuit components",
      intuition:
        "A circuit diagram is a map of a circuit drawn with signs that everyone agrees on, so anyone can read it. The board asks you to draw two or three of them, so each sign learnt is a quick mark.",
      definition:
        "- An **electric circuit** is a closed, unbroken path along which current flows. A break anywhere stops the current.\n" +
        "- In the symbol of a cell, the **longer line is the positive terminal** and the shorter, thicker line is the negative terminal.\n" +
        "- A **rheostat** is a variable resistance: it changes the current in a circuit without changing the cell.\n" +
        "- Draw each symbol neatly and write its name beside it.",
      table: {
        columns: ["Component", "How its symbol is drawn"],
        rows: [
          {
            cells: ["Electric cell", "A long thin line (positive) beside a short thick line (negative)"],
            noteAmber: "Board 2024 asked for the symbols of an electric cell and a rheostat.",
          },
          { cells: ["Battery", "Two or more cell symbols joined in a row"] },
          { cells: ["Plug key or switch, open", "A small key symbol with no dot in it"] },
          { cells: ["Plug key or switch, closed", "The same key symbol with a dot in it"] },
          { cells: ["Wire joint", "A dot where the wires meet"] },
          { cells: ["Electric bulb", "A small circle with a cross inside"] },
          { cells: ["Resistor", "A zig-zag line"] },
          { cells: ["Rheostat (variable resistance)", "A zig-zag line with a slanting arrow drawn across it"] },
          { cells: ["Ammeter", "A circle with the letter A"] },
          { cells: ["Voltmeter", "A circle with the letter V"] },
        ],
      },
      practiceSet: [
        { prompt: "Describe in words the symbol of a voltmeter.", answer: "A circle with the letter V inside it" },
        { prompt: "In the symbol of a cell, which line stands for the negative terminal?", answer: "The shorter, thicker line" },
        { prompt: "What does a rheostat do in a circuit?", answer: "It changes the current without changing the cell" },
      ],
      pyqExampleId: "9aba8397-147a-405e-ba2e-d6af2aa20576",
      traps: [
        {
          title: "A symbol with no name",
          body: "Write the name of the component under each symbol. A neat sign with no label can lose its mark.",
        },
        {
          title: "Resistor drawn for a rheostat",
          body: "A plain zig-zag is a fixed resistor. Only the arrow across it makes it a rheostat.",
        },
      ],
    },
  ],
};
