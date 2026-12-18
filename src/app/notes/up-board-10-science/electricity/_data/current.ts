import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current, Charge and Circuit Symbols",
  oneLineDefinition:
    "Electric current is the charge flowing through a conductor per second, measured in amperes by an ammeter joined in series; a circuit is drawn with standard symbols.",
  whyItMatters:
    "6 questions. The MCQs are the unit of current, charge from current and time, which meter measures current, and matching circuit symbols. One long answer asks how an ammeter and a voltmeter are joined.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-current",
      name: "Current, charge and the ammeter",
      intuition:
        "Current is a head count at a gate: how much charge passes a point in each second. One ampere means one coulomb of charge goes past every second.",
      definition:
        "- **Electric current (I):** the rate of flow of charge, the charge passing a point per second.\n" +
        "- SI unit: the **ampere (A)**; 1 A = 1 coulomb per second. Small currents: 1 mA = 10⁻³ A, 1 µA = 10⁻⁶ A.\n" +
        "- Charge is carried in metal wires by **electrons**; the charge on one electron is \\(1.6 \\times 10^{-19}\\) C. By convention, current flows from the **positive** terminal to the **negative**, opposite to the electrons.\n" +
        "- An **ammeter** measures current. It is joined in **series**, so the whole current passes through it, and has a **very low resistance**.\n" +
        "- A **voltmeter** measures potential difference. It is joined in **parallel** across the two points, and has a **very high resistance**.",
      formula: {
        label: "Current and charge",
        latex: "I = \\frac{Q}{t} \\qquad Q = It \\qquad n = \\frac{Q}{e}",
      },
      authoredExample: {
        prompt: "A current of 0.5 A flows through a bulb for 10 minutes. Find the charge that flows.",
        steps: [
          "Time in seconds: \\(t = 10 \\times 60 = 600\\) s.",
          "\\(Q = It = 0.5 \\times 600\\).",
          "\\(Q = 300\\) C.",
        ],
        answer: "300 coulomb",
      },
      practiceSet: [
        { prompt: "What is the SI unit of electric current?", answer: "The ampere" },
        { prompt: "How is an ammeter joined in a circuit?", answer: "In series" },
        { prompt: "How many electrons make a charge of 1 C?", answer: "About \\(6.25 \\times 10^{18}\\)" },
      ],
      pyqExampleId: "a05a9cdd-38e7-429c-8ba2-104406b89299",
      traps: [
        {
          title: "Minutes left as minutes",
          body: "Q = It needs t in seconds. Convert minutes by multiplying by 60 before you multiply by the current.",
        },
        {
          title: "Ammeter and voltmeter swapped",
          body: "Ammeter: series, low resistance. Voltmeter: parallel, high resistance. A long answer wants both the way of joining and the reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsel-symbols",
      name: "Symbols used in circuit diagrams",
      intuition:
        "Circuit symbols are a shorthand everyone agrees on, so any diagram can be read anywhere. Learn the few that come up, and the matching questions become free marks.",
      definition:
        "- An **electric circuit** is a continuous, closed path for current.\n" +
        "- A **cell** is a long thin line (+) beside a short thick line (-); several cells make a **battery**.\n" +
        "- A **plug key** is open with no dot and closed with a dot in the circle.\n" +
        "- Two wires that **cross without joining** are shown with a small hop of one over the other; a **joint** is marked by a dot.",
      table: {
        columns: ["Component", "Symbol"],
        rows: [
          { cells: ["Electric cell", "Long thin line (+) and short thick line (-)"] },
          { cells: ["Battery", "Two or more cells side by side"] },
          { cells: ["Plug key, open", "Circle with no dot"] },
          { cells: ["Plug key, closed", "Circle with a dot"] },
          { cells: ["Wire joint", "A dot where the wires meet"] },
          { cells: ["Wires crossing, no joint", "One wire hops over the other"] },
          { cells: ["Resistor", "Zig-zag line"] },
          { cells: ["Variable resistance (rheostat)", "Zig-zag with an arrow across it"] },
          { cells: ["Ammeter", "Circle with A, joined in series"] },
          { cells: ["Voltmeter", "Circle with V, joined in parallel"] },
        ],
      },
      practiceSet: [
        { prompt: "How do you show a closed plug key?", answer: "A circle with a dot in it" },
        { prompt: "Which line of a cell's symbol is the positive terminal?", answer: "The long thin line" },
        { prompt: "How is a joint between two wires shown?", answer: "By a dot where they meet" },
      ],
      pyqExampleId: "78075375-ff10-40a2-a5b0-5564d2ede73e",
      traps: [
        {
          title: "Cell terminals reversed",
          body: "The longer line is positive, the shorter thick line negative. Reversing them in a diagram loses the mark.",
        },
      ],
    },
  ],
};
