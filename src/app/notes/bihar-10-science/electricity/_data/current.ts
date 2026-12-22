import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Circuits",
  title: "Electric Current, the Ampere and Circuit Parts",
  oneLineDefinition:
    "Electric current is the charge flowing through a cross-section of a conductor in unit time, I = Q/t, carried in metals by free electrons and measured in amperes.",
  whyItMatters:
    "5 questions. The written answers asked you to define the ampere (2024) and the strength of electric current (2026). MCQs asked what cathode rays carry (2024), the charge carriers in a metal (2026) and which item has no + and − signs (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-charge-per-second",
      name: "Strength of current and the ampere",
      intuition:
        "Stand beside a wire and count the charge that crosses one point each second. That rate is the current. A bigger current means more coulombs crossing every second, just as a bigger river carries more water past a bridge each second.",
      definition:
        "- **Electric current (I)** is the amount of charge flowing through a cross-section of a conductor in unit time: the **rate of flow of charge**.\n" +
        "- \\(I = \\dfrac{Q}{t}\\), where Q is the charge in coulomb and t the time in second.\n" +
        "- SI unit: the **ampere (A)**. **One ampere** is the current when **one coulomb** of charge flows through a cross-section in **one second**: 1 A = 1 C/s.\n" +
        "- Small currents: 1 milliampere (mA) = 10⁻³ A; 1 microampere (µA) = 10⁻⁶ A.\n" +
        "- Current is measured by an **ammeter**, always joined **in series** in the circuit.\n" +
        "- A full answer to \"define current\" has the words, the formula and the unit.",
      formula: {
        label: "Current",
        latex: "I = \\frac{Q}{t}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(Q\\)", meaning: "charge, in coulomb" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt: "A current of 0.4 A flows through a torch bulb for 5 minutes. How much charge passes through it?",
        steps: [
          "Given: \\(I = 0.4\\) A, \\(t = 5\\) min \\(= 5 \\times 60 = 300\\) s.",
          "Formula: \\(Q = I\\,t\\).",
          "Substitution: \\(Q = 0.4 \\times 300\\).",
          "\\(Q = 120\\) C.",
        ],
        answer: "120 coulomb",
      },
      selfCheckExample: {
        prompt: "75 C of charge passes through a heater wire in 25 s. Find the current.",
        steps: [
          "Given: \\(Q = 75\\) C, \\(t = 25\\) s.",
          "\\(I = \\dfrac{Q}{t} = \\dfrac{75}{25}\\).",
          "\\(I = 3\\) A.",
        ],
        answer: "3 ampere",
      },
      practiceSet: [
        { prompt: "Write 250 mA in ampere.", answer: "0.25 A" },
        { prompt: "How is an ammeter joined in a circuit?", answer: "In series" },
        { prompt: "What is the SI unit of electric charge?", answer: "The coulomb (C)" },
      ],
      pyqExampleId: "0a8e295b-5e0e-4db6-b3f0-6f5a36886899",
      traps: [
        {
          title: "Minutes left as minutes",
          body: "Change the time into seconds before you use I = Q/t. Five minutes is 300 s, not 5.",
        },
        {
          title: "A definition without \"unit time\"",
          body: "\"Charge flowing in a conductor\" is not current. Current is the charge flowing through a cross-section in unit time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-free-electrons",
      name: "Electrons carry the current",
      intuition:
        "A metal wire has electrons that are free to wander. A cell pushes them all along the wire together. The current we draw in circuits points the other way, because it was named before the electron was found.",
      definition:
        "- In a metal wire the current is carried by **free electrons**. The protons stay fixed inside the nuclei.\n" +
        "- An electron has a negative charge. **One coulomb** is the charge of nearly **6 × 10¹⁸ electrons**.\n" +
        "- **Conventional current** flows from the positive terminal to the negative terminal, **opposite** to the flow of electrons.\n" +
        "- **Cathode rays** in a discharge tube are streams of electrons.",
      table: {
        columns: ["Particle", "Charge", "Moves in a metal wire?"],
        rows: [
          { cells: ["Electron", "Negative", "Yes: free electrons carry the current"] },
          { cells: ["Proton", "Positive", "No: fixed in the nucleus"] },
          { cells: ["Neutron", "None", "No: no charge, so it carries no current"] },
          { cells: ["Cathode ray", "Negative", "A stream of electrons in a discharge tube"], pyqExampleId: "f13b3c23-a7c4-4371-9131-1966e2002afb", noteAmber: "Board 2024 asked what cathode rays are made of." },
        ],
      },
      practiceSet: [
        { prompt: "In which direction does conventional current flow outside a cell?", answer: "From the positive terminal to the negative terminal" },
        { prompt: "About how many electrons make up a charge of one coulomb?", answer: "Nearly 6 × 10¹⁸ electrons" },
      ],
      pyqExampleId: "bf5c8bdf-75ed-43c7-a807-a7f6895efbcb",
      traps: [
        {
          title: "Protons as the carriers",
          body: "Protons sit in the nucleus and do not move through the wire. Only the free electrons move.",
        },
        {
          title: "Current in the same direction as electrons",
          body: "Conventional current is taken opposite to the flow of electrons. Draw the arrow from + to − outside the cell.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-plus-minus-marks",
      name: "Circuit parts and their + and − marks",
      intuition:
        "Some parts of a circuit care which way the current goes in, so they carry + and − marks. Others, like a plain coil of wire, work the same either way round and carry no marks.",
      definition:
        "- An electric circuit is a closed path for current: a cell or battery, a plug key, connecting wires and components such as a bulb or resistor.\n" +
        "- A **cell** has a positive (+) and a negative (−) terminal. In its symbol, the longer line is +.\n" +
        "- An **ammeter** and a **voltmeter** have marked + and − terminals. The + terminal goes to the side nearer the + of the cell.\n" +
        "- A **resistor**, a **bulb** and a **solenoid** (a coil of wire) have no + or − marks.",
      table: {
        columns: ["Part", "Has + and − marks?", "How it is joined"],
        rows: [
          { cells: ["Cell or battery", "Yes", "Gives the potential difference"] },
          { cells: ["Ammeter", "Yes", "In series"] },
          { cells: ["Voltmeter", "Yes", "In parallel"] },
          { cells: ["Resistor or bulb", "No", "In series or in parallel"] },
          { cells: ["Solenoid (coil of wire)", "No", "In series with the cell and key"], pyqExampleId: "4a741e02-5d88-4868-b872-80051608ba4d", noteAmber: "Board 2026 asked which item has no + and − signs: the solenoid." },
        ],
      },
      practiceSet: [
        { prompt: "In the symbol of a cell, which line shows the positive terminal?", answer: "The longer line" },
        { prompt: "Does a resistor have a positive and a negative end?", answer: "No" },
      ],
      pyqExampleId: "4a741e02-5d88-4868-b872-80051608ba4d",
      traps: [
        {
          title: "Ammeter joined in parallel",
          body: "An ammeter goes in series, so the whole current passes through it. Only the voltmeter is joined in parallel.",
        },
        {
          title: "The short line as +",
          body: "In a cell symbol the long thin line is + and the short thick line is −.",
        },
      ],
    },
  ],
};
