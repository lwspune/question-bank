import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current, the Ammeter and Circuit Symbols",
  oneLineDefinition:
    "Electric current is the charge that passes a point each second, I = Q/t, in amperes, read on an ammeter joined in series; a circuit diagram shows each part by a fixed symbol.",
  whyItMatters:
    "5 questions, all from Karnataka SSLC papers. A 2023 MCQ asked which device measures current. The other four ask for circuit symbols: a rheostat and wires crossing without joining in 2023 and again in 2026, a combination of two cells with crossing wires in 2024, and a resistor in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-current-ammeter",
      name: "Electric current and the ammeter",
      intuition:
        "Stand at a school gate and count the students who walk through it each second. Current is the same kind of count for a wire, except that what passes is electric charge.",
      definition:
        "- **Electric current (I):** the amount of charge that flows through a cross-section of a conductor in unit time.\n" +
        "- SI unit of current: the **ampere (A)**. A current of 1 A means 1 coulomb of charge passes in 1 second.\n" +
        "- Small currents are written in **milliampere** (1 mA = 10⁻³ A) or **microampere** (1 µA = 10⁻⁶ A).\n" +
        "- SI unit of charge: the **coulomb (C)**, the charge of nearly 6 × 10¹⁸ electrons.\n" +
        "- In a metal wire the moving charges are **electrons**. By convention the direction of current is **opposite** to the flow of electrons.\n" +
        "- The **ammeter** measures current and is always joined **in series**, so that the whole current passes through it.\n" +
        "- A **voltmeter** measures potential difference and a **galvanometer** only shows whether a current is flowing.",
      formula: {
        label: "Current from charge and time",
        latex: "I = \\frac{Q}{t}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(Q\\)", meaning: "charge that passes, in coulomb" },
          { symbol: "\\(t\\)", meaning: "time taken, in second" },
        ],
      },
      authoredExample: {
        prompt: "A charge of 96 C flows through a lamp in 4 minutes. Find the current in the lamp.",
        steps: [
          "Given: \\(Q = 96\\) C, \\(t = 4 \\times 60 = 240\\) s.",
          "Formula: \\(I = \\frac{Q}{t}\\).",
          "Substitution: \\(I = \\frac{96}{240}\\).",
          "Answer: \\(I = 0.4\\) A.",
        ],
        answer: "0.4 ampere",
      },
      selfCheckExample: {
        prompt: "A current of 2.5 A flows through an iron for 30 s. How much charge passes through it?",
        steps: [
          "Given: \\(I = 2.5\\) A, \\(t = 30\\) s.",
          "Formula: \\(Q = I\\,t\\).",
          "\\(Q = 2.5 \\times 30 = 75\\) C.",
        ],
        answer: "75 coulomb",
      },
      practiceSet: [
        { prompt: "Name the instrument that measures potential difference and say how it is joined.", answer: "A voltmeter, joined in parallel across the two points" },
        { prompt: "Change 0.06 A into milliamperes.", answer: "60 mA", method: "Multiply by 1000." },
        { prompt: "A charge of 30 C passes a point of a wire in one minute. Find the current.", answer: "0.5 A", method: "30 C ÷ 60 s" },
        { prompt: "True or false: in a metal wire, current is taken in the same direction as the moving electrons.", answer: "False. Current is taken opposite to the flow of electrons." },
      ],
      pyqExampleId: "9e304096-410f-420c-b2cd-8d7376da5df3",
      traps: [
        {
          title: "Galvanometer picked to measure current",
          body: "A galvanometer only detects a current and its direction. The device that measures how much current flows is the ammeter.",
        },
        {
          title: "Ammeter joined across a part",
          body: "An ammeter goes in series, in the path of the current. Joined in parallel, it does not read the current through the part.",
        },
        {
          title: "Minutes used as seconds",
          body: "In I = Q/t the time must be in seconds. Multiply minutes by 60 first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsel-circuit-symbols",
      name: "Symbols used in a circuit diagram",
      intuition:
        "A circuit diagram is a short drawing that any student or electrician can read, because everyone uses the same signs. Karnataka asks for two symbols almost every year, so these are easy marks.",
      definition:
        "- An **electric circuit** is a closed, continuous path for current. A break anywhere stops the current.\n" +
        "- In a cell, the **longer, thinner line is the positive terminal** and the shorter, thicker line is the negative terminal.\n" +
        "- Two wires that are **joined** meet at a **dot**. Two wires that only **cross** have **no dot** (some books draw a small hump in one wire).\n" +
        "- A **rheostat** is a variable resistance. It changes the current in the circuit without changing the source.\n" +
        "- Draw each symbol with a pencil and write its name under it.",
      table: {
        columns: ["Component", "How the symbol is drawn"],
        rows: [
          { cells: ["Electric cell", "A long thin line (positive) beside a short thick line (negative)"] },
          {
            cells: ["Battery (combination of cells)", "Two or more cell symbols in a row, the positive of one next to the negative of the next"],
            noteAmber: "Board 2024 asked the symbol for a combination of two cells.",
          },
          { cells: ["Plug key or switch, open", "The key symbol with no dot in it"] },
          { cells: ["Plug key or switch, closed", "The key symbol with a dot in it"] },
          { cells: ["Wire joint", "Two wires meeting at a dot"] },
          {
            cells: ["Wires crossing without joining", "Two lines crossing with no dot at the crossing"],
            noteAmber: "Asked in 2023, 2024 and 2026.",
          },
          {
            cells: ["Resistor", "A zig-zag line between two straight leads"],
            noteAmber: "Board 2025 asked the resistor symbol.",
          },
          {
            cells: ["Rheostat (variable resistance)", "The zig-zag line with a slanting arrow drawn across it"],
            noteAmber: "Asked in 2023 and 2026.",
          },
          { cells: ["Electric bulb", "A small circle with a cross inside it"] },
          { cells: ["Ammeter and voltmeter", "A circle with the letter A, and a circle with the letter V"] },
        ],
      },
      practiceSet: [
        { prompt: "Describe the symbol of a closed plug key.", answer: "The key symbol with a dot in it" },
        { prompt: "How do you show that two wires are joined where they meet?", answer: "Draw a dot at the meeting point" },
        { prompt: "In the symbol of a cell, which line is the positive terminal?", answer: "The longer, thinner line" },
      ],
      pyqExampleId: "7eba9cff-f4b1-46e3-bdb6-f43cb8c8e70d",
      traps: [
        {
          title: "A dot drawn where wires only cross",
          body: "A dot means the wires are joined. For wires that cross without joining, leave the crossing bare.",
        },
        {
          title: "Rheostat drawn as a plain resistor",
          body: "A zig-zag alone is a fixed resistor. The arrow across it is what makes it a rheostat.",
        },
        {
          title: "Cell lines the wrong way round",
          body: "The long line is positive and the short thick line is negative. Swapping them is marked wrong.",
        },
      ],
    },
  ],
};
