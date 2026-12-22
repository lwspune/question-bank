import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "A cell turns chemical energy into electrical energy; its emf ε is the p.d. between its electrodes on open circuit, and when it sends a current I through a load R its terminal voltage falls to V = ε − Ir, r being the internal resistance of its electrolyte.",
  whyItMatters:
    "7 questions, at least one in every paper from 2023 to 2026. MP asked what an electric cell is (2023), three differences between emf and potential difference (2023), the relation between emf, terminal voltage and internal resistance (2024, and again in 2026 as an OR), the largest current a 12 V car battery can give (2025), the load resistance from a cell's current (2025, OR), and internal resistance with its dimensional formula (2026, OR). The derivation came twice, so learn it line by line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-cell-emf",
      name: "Electric cell, emf and internal resistance",
      intuition:
        "A cell is a pump for charge. Its chemicals keep one electrode at a higher potential than the other, and that difference, measured while nothing is drawn, is the emf. But the charge must also travel through the electrolyte inside the cell, and that path has a resistance of its own: the internal resistance.",
      definition:
        "- **Electric cell:** a device that converts chemical energy into electrical energy and keeps a potential difference between its terminals, so that a steady current can flow in a circuit. It has a positive electrode P and a negative electrode N dipped in an electrolyte. Examples: a dry cell, the storage battery of a car.\n" +
        "- **Emf ε:** the potential difference between the positive and negative electrodes on **open circuit**, when no current flows through the cell. Despite the name it is a potential difference, not a force. SI unit volt.\n" +
        "- **Internal resistance r:** the resistance offered by the electrolyte (and electrodes) of a cell to the current flowing through the cell itself. Dry cells have a much higher internal resistance than common electrolytic cells.\n" +
        "- **Dimensional formula of r:** r is a resistance, R = V/I. V is [M L² T⁻³ A⁻¹] and I is [A], so r is [M L² T⁻³ A⁻²]. SI unit ohm.",
      formula: {
        label: "Dimensions of resistance",
        latex: "[R] = \\frac{[V]}{[I]} = \\frac{[\\mathrm{M\\,L^2\\,T^{-3}\\,A^{-1}}]}{[\\mathrm{A}]} = [\\mathrm{M\\,L^2\\,T^{-3}\\,A^{-2}}]",
      },
      authoredExample: {
        prompt: "Emf is the work done per unit charge. Starting from this, write the dimensional formula of emf.",
        steps: [
          "\\(\\varepsilon = \\dfrac{W}{q}\\).",
          "Work: \\([\\mathrm{M\\,L^2\\,T^{-2}}]\\). Charge, q = It: \\([\\mathrm{A\\,T}]\\).",
          "\\([\\varepsilon] = \\dfrac{[\\mathrm{M\\,L^2\\,T^{-2}}]}{[\\mathrm{A\\,T}]} = [\\mathrm{M\\,L^2\\,T^{-3}\\,A^{-1}}]\\), the same as for potential difference.",
        ],
        answer: "\\([\\mathrm{M\\,L^2\\,T^{-3}\\,A^{-1}}]\\)",
      },
      selfCheckExample: {
        prompt: "Using P = VI, show that the dimensional formula of electric power is [M L² T⁻³].",
        steps: ["\\([P] = [V][I] = [\\mathrm{M\\,L^2\\,T^{-3}\\,A^{-1}}][\\mathrm{A}] = [\\mathrm{M\\,L^2\\,T^{-3}}]\\)."],
        answer: "\\([\\mathrm{M\\,L^2\\,T^{-3}}]\\)",
      },
      practiceSet: [
        { prompt: "Which form of energy does a cell turn into electrical energy?", answer: "Chemical energy" },
        { prompt: "When is the p.d. across the terminals of a cell equal to its emf?", answer: "On open circuit, when no current is drawn" },
        { prompt: "Which has the higher internal resistance: a dry cell or a common electrolytic cell?", answer: "A dry cell" },
      ],
      pyqExampleId: "ef1f9945-8522-4fd4-84f1-adea57eaadf4",
      traps: [
        {
          title: "Emf called a force",
          body: "Emf is a potential difference, measured in volts; the name is historical. 'Emf is the force of a cell' loses the definition mark.",
        },
        {
          title: "Emf without 'open circuit'",
          body: "Emf is the p.d. between the electrodes when NO current flows. Leave that out and you have described the terminal voltage.",
        },
        {
          title: "Dimensions of r stopped at the voltage",
          body: "r = V/I, so divide the dimensions of V by [A]: [M L² T⁻³ A⁻²]. Stopping at A⁻¹ gives the dimensions of voltage, not of resistance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppce-emf-vs-pd",
      name: "EMF and potential difference compared",
      intuition:
        "Emf is what the cell can give; the terminal potential difference is what it actually delivers once current flows and a little is lost inside it. One is the cause, the other a result.",
      definition:
        "- **Emf ε:** the p.d. between the electrodes of a cell on open circuit, a property of the cell.\n" +
        "- **Potential difference V:** the work done per unit charge between two points of a circuit, such as across a resistor or across the terminals of a working cell.\n" +
        "- For a cell giving current I: \\(V = \\varepsilon - Ir\\), so V < ε while the cell supplies current and V = ε when I = 0.\n" +
        "- In a 'three differences' answer, give each point for both sides.",
      table: {
        columns: ["Point", "EMF", "Potential difference"],
        rows: [
          {
            cells: ["Meaning", "P.d. between the electrodes of a cell when no current is drawn", "P.d. between two points of a circuit while current flows"],
            noteAmber: "Board 2023 asked three differences between emf and potential difference.",
            pyqExampleId: "9f7dbef4-83a9-4329-92c4-e5fd77a3bb91",
          },
          { cells: ["Depends on the load R", "No, it is fixed for the cell", "Yes, the terminal voltage V = IR changes with R"] },
          { cells: ["Size for a working cell", "The larger of the two", "Smaller, V = ε − Ir"] },
          { cells: ["On open circuit", "Still present", "None across a resistor, since no current flows"] },
          { cells: ["Role", "The cause that drives the current", "The effect: the drop across each part"] },
          { cells: ["SI unit", "volt", "volt"] },
        ],
      },
      practiceSet: [
        { prompt: "While a cell supplies current, is its emf larger or smaller than its terminal voltage?", answer: "Larger" },
        { prompt: "Do emf and potential difference have the same SI unit?", answer: "Yes, the volt" },
        { prompt: "A cell of emf 1.5 V is on open circuit. What does an ideal voltmeter across its terminals read?", answer: "1.5 V" },
      ],
      pyqExampleId: "9f7dbef4-83a9-4329-92c4-e5fd77a3bb91",
      traps: [
        {
          title: "Unit given as a difference",
          body: "Emf and p.d. are both measured in volts. Listing 'different units' as a difference is wrong and costs the point.",
        },
        {
          title: "One-sided points",
          body: "Each difference must say what holds for emf AND what holds for p.d. A list of facts about emf alone earns little.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-terminal-voltage",
      name: "Relation between emf, terminal voltage and internal resistance",
      intuition:
        "The current passes through the load R and also through the cell's own electrolyte. The emf is shared between the two drops: IR outside and Ir inside. What is left across the terminals is the emf minus the inside drop.",
      definition:
        "**Derivation** (board written answer, asked in 2024 and 2026):\n" +
        "- A cell of emf ε and internal resistance r sends a current I through an external resistance R.\n" +
        "- The total resistance of the circuit is R + r, so \\(I = \\dfrac{\\varepsilon}{R + r}\\), that is \\(\\varepsilon = IR + Ir\\).\n" +
        "- The terminal voltage V is the p.d. across R: \\(V = IR\\).\n" +
        "- Hence \\(\\varepsilon = V + Ir\\), or \\(V = \\varepsilon - Ir\\).\n" +
        "- Putting \\(I = \\dfrac{V}{R}\\): \\(r = \\dfrac{\\varepsilon - V}{I} = \\left(\\dfrac{\\varepsilon}{V} - 1\\right)R\\).\n" +
        "- On open circuit I = 0, so V = ε; while the cell supplies current, V < ε.",
      formula: {
        label: "EMF, terminal voltage and internal resistance",
        latex: "V = \\varepsilon - Ir, \\qquad I = \\frac{\\varepsilon}{R + r}, \\qquad r = \\left(\\frac{\\varepsilon}{V} - 1\\right)R",
      },
      authoredExample: {
        prompt: "A cell of emf 2.2 V is joined to a 5 Ω resistor, and the p.d. across the resistor is 2.0 V. Find the current and the internal resistance of the cell.",
        steps: [
          "Given: ε = 2.2 V, R = 5 Ω, V = 2.0 V.",
          "\\(I = \\dfrac{V}{R} = \\dfrac{2.0}{5} = 0.4\\) A.",
          "\\(r = \\dfrac{\\varepsilon - V}{I} = \\dfrac{2.2 - 2.0}{0.4} = 0.5\\ \\Omega\\).",
          "Check: \\(\\left(\\dfrac{2.2}{2.0} - 1\\right) \\times 5 = 0.1 \\times 5 = 0.5\\ \\Omega\\).",
        ],
        answer: "0.4 A; 0.5 Ω",
      },
      selfCheckExample: {
        prompt: "A cell of emf 9 V and internal resistance 1 Ω sends a current through an 8 Ω resistor. Find the terminal voltage.",
        steps: [
          "\\(I = \\dfrac{9}{8 + 1} = 1\\) A.",
          "\\(V = \\varepsilon - Ir = 9 - 1 \\times 1 = 8\\) V.",
        ],
        answer: "8 V",
      },
      practiceSet: [
        { prompt: "What is the terminal voltage of a cell on open circuit?", answer: "Equal to its emf" },
        { prompt: "A cell of emf 4.5 V has a terminal voltage of 3.6 V while it gives 0.45 A. Find its internal resistance.", answer: "2 Ω" },
      ],
      pyqExampleId: "e734e052-2926-46f0-85e8-501d9ba4b4bc",
      traps: [
        {
          title: "Sign of the Ir term",
          body: "While a cell supplies current its terminal voltage is LESS than its emf: \\(V = \\varepsilon - Ir\\). The form \\(V = \\varepsilon + Ir\\) holds only when current is driven into the cell from its positive terminal, as in charging.",
        },
        {
          title: "Derivation that skips V = IR",
          body: "Write each line: \\(I = \\varepsilon/(R + r)\\), then \\(V = IR\\), then \\(V = \\varepsilon - Ir\\). The last line alone earns only part of the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-cell-current",
      name: "Current from a cell and the largest current",
      intuition:
        "The cell's own resistance is always in the circuit, in series with whatever you join outside. So the current is the emf divided by the total resistance. Even if a thick wire joins the terminals (R = 0), r is still there, and it sets the largest current the cell can give.",
      definition:
        "- \\(I = \\dfrac{\\varepsilon}{R + r}\\): r is in series with the external resistance R.\n" +
        "- To find R from a known current: \\(R = \\dfrac{\\varepsilon}{I} - r\\).\n" +
        "- **Largest current:** when R = 0, \\(I_{max} = \\dfrac{\\varepsilon}{r}\\). In most cells the current allowed is much lower than this, to prevent permanent damage to the cell.\n" +
        "- Lay the answer out as Given, Formula, Substitution with units, Answer with unit.",
      formula: {
        label: "Current from a cell",
        latex: "I = \\frac{\\varepsilon}{R + r}, \\qquad I_{max} = \\frac{\\varepsilon}{r}",
      },
      authoredExample: {
        prompt: "A battery of emf 6 V and internal resistance 0.5 Ω is joined to a resistor, and a current of 0.8 A flows. Find the resistance of the resistor and the largest current the battery could give.",
        steps: [
          "Given: ε = 6 V, r = 0.5 Ω, I = 0.8 A.",
          "Formula: \\(I = \\dfrac{\\varepsilon}{R + r}\\), so \\(R = \\dfrac{\\varepsilon}{I} - r\\).",
          "\\(R = \\dfrac{6}{0.8} - 0.5 = 7.5 - 0.5 = 7\\ \\Omega\\).",
          "Largest current at R = 0: \\(I_{max} = \\dfrac{\\varepsilon}{r} = \\dfrac{6}{0.5} = 12\\) A.",
        ],
        answer: "7 Ω; 12 A",
      },
      selfCheckExample: {
        prompt: "A cell of emf 1.5 V gives a current of 2.5 A when its terminals are joined by a thick wire of negligible resistance. Find its internal resistance.",
        steps: ["With R = 0, \\(I = \\dfrac{\\varepsilon}{r}\\), so \\(r = \\dfrac{1.5}{2.5} = 0.6\\ \\Omega\\)."],
        answer: "0.6 Ω",
      },
      practiceSet: [
        { prompt: "A cell of emf 3 V and internal resistance 1 Ω is joined to a 4 Ω resistor. Find the current.", answer: "0.6 A" },
        { prompt: "For what external resistance does a cell give its largest current?", answer: "Zero: then only r limits the current, \\(I = \\varepsilon/r\\)" },
      ],
      pyqExampleId: "358fb70a-f17c-4138-96f4-2cf681c8ab3b",
      traps: [
        {
          title: "Internal resistance left out",
          body: "The current is \\(\\varepsilon/(R + r)\\), not \\(\\varepsilon/R\\). Forgetting r gives too large a current, or the wrong R.",
        },
        {
          title: "Largest current at some other R",
          body: "The current is largest when the external resistance is ZERO, giving \\(\\varepsilon/r\\). Any R larger than zero only lowers the current.",
        },
      ],
    },
  ],
};
