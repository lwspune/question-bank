import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current and Circuits",
  oneLineDefinition:
    "Electric current is the amount of charge flowing through a cross-section of a conductor each second, I = Q/t, measured in amperes with an ammeter connected in series; a circuit is a closed, continuous path for that current.",
  whyItMatters:
    "10 questions, six of them from the board papers of 2024 and 2026: find the charge from the current and time, or the time a source lasts, and say how an ammeter and a voltmeter are connected or what a circuit symbol means.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-current",
      name: "Charge, current and the ampere",
      intuition:
        "Current is like the number of people passing through a gate each second. Count the charge crossing a section of the wire, divide by the time, and you have the current.",
      definition:
        "- **Electric current** is the rate of flow of charge: \\(I = \\dfrac{Q}{t}\\), so \\(Q = I \\times t\\).\n" +
        "- SI unit of charge: the **coulomb (C)**, the charge of nearly \\(6 \\times 10^{18}\\) electrons. An electron carries \\(1.6 \\times 10^{-19}\\) C.\n" +
        "- SI unit of current: the **ampere (A)**. **1 ampere** is a flow of **1 coulomb per second**. Smaller units: 1 mA = \\(10^{-3}\\) A, 1 µA = \\(10^{-6}\\) A.\n" +
        "- In a metal wire the charges that move are **electrons**. By convention the direction of current is opposite to the flow of electrons, from **positive to negative** terminal outside the cell.\n" +
        "- Always turn time into **seconds** before using \\(Q = It\\).",
      formula: {
        label: "Current",
        latex: "I = \\dfrac{Q}{t}, \\qquad n = \\dfrac{Q}{e}, \\ e = 1.6 \\times 10^{-19}\\ \\text{C}",
      },
      authoredExample: {
        prompt: "A current of 0.4 A is drawn by a bulb for 15 minutes. Find the charge that flows through the circuit.",
        steps: [
          "\\(t = 15 \\times 60 = 900\\) s.",
          "\\(Q = I \\times t = 0.4 \\times 900 = 360\\) C.",
        ],
        answer: "360 C",
      },
      selfCheckExample: {
        prompt: "A source can supply 900 C of charge. A device draws 30 mA. How long will the source last?",
        steps: [
          "\\(I = 30 \\times 10^{-3}\\) A.",
          "\\(t = \\dfrac{Q}{I} = \\dfrac{900}{0.03} = 30000\\) s.",
        ],
        answer: "30000 s (about 8.3 hours)",
      },
      practiceSet: [
        { prompt: "Define 1 ampere.", answer: "The current when 1 coulomb of charge flows in 1 second" },
        { prompt: "How many electrons make up 1 C of charge?", answer: "1/(1.6 × 10⁻¹⁹) ≈ 6.25 × 10¹⁸" },
        { prompt: "A lamp draws 0.5 A for 2 hours. Find the charge.", answer: "3600 C" },
        { prompt: "A source of 750 C feeds a device drawing 15 mA. How long does it last?", answer: "50000 s" },
      ],
      pyqExampleId: "e213c860-0f99-4394-b5e4-60a35e0d86cd",
      traps: [
        {
          title: "Leaving time in hours or current in mA",
          body: "Q = It needs seconds and amperes: 2 hours is 7200 s and 25 mA is 0.025 A (board 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsel-circuit",
      name: "Circuit diagrams, symbols and meters",
      intuition:
        "An ammeter counts what flows through the wire, so it must sit in the path of the current. A voltmeter compares two points, so it is hooked across them, side by side.",
      definition:
        "- An **electric circuit** is a continuous and closed path of an electric current. A **switch or key** makes or breaks it.\n" +
        "- An **ammeter** measures current and is connected **in series**; it has a very low resistance.\n" +
        "- A **voltmeter** measures potential difference and is connected **in parallel** across the two points; it has a very high resistance.\n" +
        "- A **rheostat** (variable resistance) changes the current in a circuit without changing the source voltage.\n" +
        "- In a diagram, the **longer line** of a cell is its **positive** terminal.",
      table: {
        columns: ["Component", "What it does", "How it is connected"],
        rows: [
          { cells: ["Cell or battery", "Maintains a potential difference", "Long line positive, short line negative"] },
          { cells: ["Plug key or switch", "Closes or opens the circuit", "In series"] },
          {
            cells: ["Ammeter", "Measures current", "In series"],
            noteAmber: "Board 2026: ammeter in series, voltmeter in parallel.",
          },
          { cells: ["Voltmeter", "Measures potential difference", "In parallel"] },
          { cells: ["Resistor", "Opposes the current", "As the circuit needs"] },
          { cells: ["Rheostat", "Changes the current", "In series"] },
        ],
      },
      practiceSet: [
        { prompt: "What does an electric circuit mean?", answer: "A continuous and closed path of an electric current" },
        { prompt: "How is an ammeter connected in a circuit?", answer: "In series" },
        { prompt: "Name a device used to change the current in a circuit.", answer: "A rheostat" },
        { prompt: "Which terminal of a cell is shown by the longer line?", answer: "The positive terminal" },
      ],
      pyqExampleId: "9f8bce47-102a-42c0-be32-65ad41073674",
      traps: [
        {
          title: "Voltmeter in series",
          body: "A voltmeter goes across the component, in parallel; in series its huge resistance would stop the current.",
        },
      ],
    },
  ],
};
