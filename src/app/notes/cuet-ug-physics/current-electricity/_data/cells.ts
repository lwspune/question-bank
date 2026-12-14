import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "Emf, internal resistance and terminal voltage, cells joined in series and in parallel, and the potentiometer that measures a cell's internal resistance.",
  whyItMatters:
    "This page has 6 questions, at least one every year. Three are about one cell: two terminal voltages (2023 and 2025) and a set of statements on emf and internal resistance (2026). Two in 2024 join cells: two unlike cells in parallel, and a second cell added in series that leaves the current unchanged. One, in 2023, used a potentiometer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpce-emf",
      name: "Emf, internal resistance and terminal voltage",
      intuition:
        "A cell does work on each coulomb that passes through it: that work per coulomb is its emf. But the charge also has to get through the cell's own electrolyte, which has resistance. Some of the emf is used up inside, so the voltage at the terminals is less than the emf whenever current flows.",
      definition:
        "- Current from a cell: \\(I = \\dfrac{\\varepsilon}{R + r}\\), where r is the internal resistance.\n" +
        "- Terminal voltage while it supplies current: \\(V = \\varepsilon - Ir = IR\\). On open circuit (no current), \\(V = \\varepsilon\\).\n" +
        "- While a cell is being charged, current enters at the positive terminal: \\(V = \\varepsilon + Ir\\).\n" +
        "- The emf is set by the cell's chemistry; it does **not** depend on the internal resistance. The internal resistance only lowers the terminal voltage.\n" +
        "- A dry cell has a much higher internal resistance than common electrolytic cells.\n" +
        "- Short circuit (R = 0): \\(I = \\dfrac{\\varepsilon}{r}\\).",
      formula: {
        label: "Terminal voltage",
        latex: "I = \\frac{\\varepsilon}{R + r}, \\qquad V = \\varepsilon - Ir = IR",
        symbols: [
          { symbol: "\\(\\varepsilon\\)", meaning: "emf of the cell" },
          { symbol: "\\(r\\)", meaning: "internal resistance" },
          { symbol: "\\(V\\)", meaning: "terminal voltage" },
        ],
      },
      authoredExample: {
        prompt:
          "A cell of emf 2.0 V and internal resistance 0.5 Ω is connected to a 4.5 Ω resistor. Find the current and the terminal voltage.",
        steps: [
          "\\(I = \\dfrac{2.0}{4.5 + 0.5} = 0.4\\ \\text{A}\\).",
          "\\(V = IR = 0.4 \\times 4.5 = 1.8\\ \\text{V}\\). Check: \\(\\varepsilon - Ir = 2.0 - 0.2 = 1.8\\ \\text{V}\\).",
        ],
        answer: "0.4 A and 1.8 V",
      },
      selfCheckExample: {
        prompt:
          "A battery reads 9 V across its terminals on open circuit and 8 V while it supplies 2 A. What is its internal resistance?",
        steps: [
          "On open circuit the terminal voltage equals the emf: 9 V.",
          "\\(Ir = 9 - 8 = 1\\ \\text{V}\\), so \\(r = \\dfrac{1}{2} = 0.5\\ \\Omega\\).",
        ],
        answer: "0.5 Ω",
      },
      practiceSet: [
        { prompt: "A cell of emf 1.5 V and internal resistance 0.5 Ω is short-circuited. What current flows?", answer: "3 A" },
        { prompt: "Write the terminal voltage of a cell of emf ε and internal resistance r while it is being charged with current I.", answer: "\\(V = \\varepsilon + Ir\\)" },
        { prompt: "Does the emf of a cell depend on its internal resistance?", answer: "No; it depends on the cell's chemistry" },
        { prompt: "When is the terminal voltage of a cell equal to its emf?", answer: "When no current is drawn (open circuit)" },
      ],
      pyqExampleId: "8c2843af-08de-419f-8a96-b2e722b4a48e",
      traps: [
        {
          title: "Terminal voltage is across R, not the whole circuit",
          body: "The voltmeter across the cell reads \\(\\varepsilon - Ir\\), which equals IR for the external resistor. Do not report the emf as the terminal voltage once current flows.",
        },
        {
          title: "Emf is not a force",
          body: "Despite its name, emf is work per unit charge, measured in volts. Matching it to force per charge confuses it with the electric field.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-cell-combinations",
      name: "Cells in series and in parallel",
      intuition:
        "Cells in series add their pushes and their internal resistances, one after the other. Cells in parallel share the load: their internal resistances combine like parallel resistors, and the combined emf is a weighted average, closer to the cell with the smaller internal resistance.",
      definition:
        "- Series (all the same way round): \\(\\varepsilon = \\varepsilon_1 + \\varepsilon_2\\), \\(r = r_1 + r_2\\). A cell connected the wrong way round subtracts its emf, but still adds its internal resistance.\n" +
        "- Parallel: \\(\\varepsilon_{\\text{eq}} = \\dfrac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}\\), \\(r_{\\text{eq}} = \\dfrac{r_1 r_2}{r_1 + r_2}\\).\n" +
        "- n identical cells (ε, r) in series: \\(n\\varepsilon\\) and \\(nr\\). In parallel: \\(\\varepsilon\\) and \\(\\dfrac{r}{n}\\).\n" +
        "- Adding a cell in series raises the current only if its emf adds more than its internal resistance takes away.",
      formula: {
        label: "Cells in parallel",
        latex: "\\varepsilon_{\\text{eq}} = \\frac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}, \\qquad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}",
      },
      authoredExample: {
        prompt:
          "Two cells, each of emf 1.5 V and internal resistance 0.5 Ω, are joined in series and connected to a 2 Ω resistor. Find the current.",
        steps: [
          "Series: \\(\\varepsilon = 1.5 + 1.5 = 3\\ \\text{V}\\), \\(r = 0.5 + 0.5 = 1\\ \\Omega\\).",
          "\\(I = \\dfrac{3}{2 + 1} = 1\\ \\text{A}\\).",
        ],
        answer: "1 A",
      },
      selfCheckExample: {
        prompt:
          "Four identical cells, each of emf 1.5 V and internal resistance 2 Ω, are joined in parallel across a 1 Ω resistor. Find the current in the resistor.",
        steps: [
          "Identical cells in parallel: \\(\\varepsilon = 1.5\\ \\text{V}\\), \\(r = \\dfrac{2}{4} = 0.5\\ \\Omega\\).",
          "\\(I = \\dfrac{1.5}{1 + 0.5} = 1\\ \\text{A}\\).",
        ],
        answer: "1 A",
      },
      practiceSet: [
        { prompt: "What are the emf and internal resistance of n identical cells (ε, r) in series?", answer: "nε and nr" },
        { prompt: "Two identical cells of 6 V and 2 Ω are joined in parallel. Find the combined emf and internal resistance.", answer: "6 V and 1 Ω" },
        { prompt: "Five identical cells of emf ε are joined in series, but one is the wrong way round. What is the net emf?", answer: "3ε" },
        { prompt: "Cells of 3 V and 1 V, each of internal resistance 1 Ω, are joined in parallel (like terminals together). What is the combined emf?", answer: "2 V" },
      ],
      pyqExampleId: "18af5484-f864-4dbc-b9c4-37bf5811989f",
      traps: [
        {
          title: "Parallel emf is a weighted average, not a sum",
          body: "Two unlike cells in parallel give an emf between the two, weighted by the OTHER cell's internal resistance: \\(\\dfrac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}\\). Adding the emfs is the series rule.",
        },
        {
          title: "A reversed cell still adds its resistance",
          body: "Turning one cell round in a series row subtracts its emf, but its internal resistance is still in the path and still adds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-potentiometer",
      name: "The potentiometer and a cell's internal resistance",
      intuition:
        "A potentiometer is a long uniform wire carrying a steady current, so the potential drop along it grows evenly with length. A cell balanced against it draws no current at the balance point, so the length measures its emf exactly. Shunting the cell with a resistor makes it supply current, its terminal voltage falls, and the balance moves closer to the start.",
      definition:
        "- On a uniform wire with a steady current, potential difference is in proportion to length: \\(V \\propto l\\).\n" +
        "- Comparing two emfs: \\(\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{l_1}{l_2}\\).\n" +
        "- Internal resistance: balance the cell alone at \\(l_1\\), then with a resistor R across it at \\(l_2\\): \\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right)\\).\n" +
        "- The present NCERT Class 12 book has dropped the potentiometer and the metre bridge, but CUET asked a potentiometer question in 2023, so learn these two formulas and spend little time beyond them.",
      formula: {
        label: "Potentiometer",
        latex: "\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}, \\qquad r = R\\left(\\frac{l_1}{l_2} - 1\\right)",
      },
      authoredExample: {
        prompt:
          "A cell balances at 400 cm on a potentiometer wire. With a 5 Ω resistor across the cell, the balance moves to 250 cm. Find the internal resistance.",
        steps: [
          "\\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right) = 5\\left(\\dfrac{400}{250} - 1\\right)\\).",
          "\\(\\dfrac{400}{250} = 1.6\\), so \\(r = 5 \\times 0.6 = 3\\ \\Omega\\).",
        ],
        answer: "3 Ω",
      },
      selfCheckExample: {
        prompt: "Two cells balance at 150 cm and 225 cm on the same potentiometer wire. What is the ratio of their emfs?",
        steps: ["\\(\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{150}{225} = \\dfrac{2}{3}\\)."],
        answer: "2 : 3",
      },
      practiceSet: [
        { prompt: "On a potentiometer wire with a steady current, how does the potential difference depend on length?", answer: "It is in direct proportion to length" },
        { prompt: "Why does a potentiometer measure the true emf of a cell?", answer: "At balance the cell supplies no current" },
        { prompt: "A cell is shunted by a resistor. Does its balance point move longer or shorter?", answer: "Shorter" },
        { prompt: "Write the internal resistance in terms of R and the two balancing lengths.", answer: "\\(r = R\\left(\\dfrac{l_1}{l_2} - 1\\right)\\)" },
      ],
      pyqExampleId: "eaaa9e37-ac0b-4ca3-b201-38411b416eed",
      traps: [
        {
          title: "The open-circuit length goes on top",
          body: "In \\(r = R(l_1/l_2 - 1)\\), \\(l_1\\) is the balance with the cell alone (the longer one). Swapping them gives a negative resistance.",
        },
      ],
    },
  ],
};
