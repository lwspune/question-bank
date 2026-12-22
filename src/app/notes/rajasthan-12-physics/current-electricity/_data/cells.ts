import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "The emf of a cell is the p.d. between its electrodes on open circuit; its electrolyte has an internal resistance r, so a working cell gives a terminal voltage V = ε − Ir, and two cells joined in series act as one cell of emf ε₁ + ε₂ and internal resistance r₁ + r₂.",
  whyItMatters:
    "2 questions. 2026 set a multiple choice on the largest current a battery can give (the emf over the internal resistance), and 2025 asked, as the OR of a long answer, what internal resistance means and the total emf and internal resistance of two cells in series, with a diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-terminal-and-max-current",
      name: "Emf, terminal voltage and the largest current",
      intuition:
        "A cell is a charge pump with a narrow pipe inside it. With nothing drawn, its terminals show the full emf. Once current flows, part of the push is used up in getting through its own electrolyte, so less is left across the terminals. Short the terminals and only that inside resistance limits the current.",
      definition:
        "- **Emf ε:** the potential difference between the positive and negative electrodes on **open circuit**, when no current flows. It is a potential difference, not a force; SI unit volt.\n" +
        "- **Internal resistance r:** the resistance of the electrolyte (and electrodes) to the current flowing through the cell itself.\n" +
        "- With an external resistance R: \\(I = \\dfrac{\\varepsilon}{R + r}\\), and the terminal voltage is \\(V = IR = \\varepsilon - Ir\\).\n" +
        "- **Largest current:** for R = 0, \\(I_{max} = \\dfrac{\\varepsilon}{r}\\). Most cells must not be run at this current, which would damage them.\n" +
        "- On open circuit V = ε; while the cell supplies current, V < ε.",
      formula: {
        label: "Cell in a circuit",
        latex: "I = \\frac{\\varepsilon}{R + r}, \\qquad V = \\varepsilon - Ir, \\qquad I_{max} = \\frac{\\varepsilon}{r}",
      },
      authoredExample: {
        prompt: "A cell of emf 1.5 V and internal resistance 0.3 Ω is joined to a 2.7 Ω resistor. Find the current, the terminal voltage and the largest current the cell could give.",
        steps: [
          "Given: ε = 1.5 V, r = 0.3 Ω, R = 2.7 Ω.",
          "\\(I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{1.5}{2.7 + 0.3} = \\dfrac{1.5}{3.0} = 0.5\\) A.",
          "\\(V = \\varepsilon - Ir = 1.5 - 0.5 \\times 0.3 = 1.35\\) V.",
          "Largest current, R = 0: \\(I_{max} = \\dfrac{1.5}{0.3} = 5\\) A.",
        ],
        answer: "0.5 A; 1.35 V; 5 A",
      },
      selfCheckExample: {
        prompt: "A cell reads 2.4 V on open circuit and 2.1 V while it gives a current of 1.5 A. Find its internal resistance.",
        steps: ["\\(r = \\dfrac{\\varepsilon - V}{I} = \\dfrac{2.4 - 2.1}{1.5} = 0.2\\ \\Omega\\)."],
        answer: "0.2 Ω",
      },
      practiceSet: [
        { prompt: "What does an ideal voltmeter read across a cell that is giving no current?", answer: "The emf of the cell" },
        { prompt: "A cell of emf 3 V and internal resistance 1 Ω drives a current through a 2 Ω resistor. Find the terminal voltage.", answer: "2 V (the current is 1 A)" },
        { prompt: "For what external resistance is the current from a cell the largest?", answer: "Zero, when the terminals are joined directly" },
      ],
      pyqExampleId: "4e61ebac-7a66-48ce-9ec1-b1d7dfd3e801",
      traps: [
        {
          title: "Largest current worked with a load",
          body: "\\(\\varepsilon/r\\) is the current only when the external resistance is zero. With a load R in the circuit, divide by R + r.",
        },
        {
          title: "Ir added instead of taken away",
          body: "A cell giving current has \\(V = \\varepsilon - Ir\\), less than its emf. \\(V = \\varepsilon + Ir\\) is for a cell being charged.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpce-two-cells-series",
      name: "Internal resistance and two cells in series",
      intuition:
        "Two cells in a row push the charge one after the other, so their pushes add. But the charge must also wade through both electrolytes, so the inside resistances add too. Turn one cell round and its push now fights the other, yet its electrolyte still resists.",
      definition:
        "- **Internal resistance:** the resistance offered by the electrolyte and electrodes of a cell to the current flowing through it.\n" +
        "**Two cells in series** (board long answer):\n" +
        "- Diagram: cell 1 (ε₁, r₁) between A and B and cell 2 (ε₂, r₂) between B and C, the positive terminal of the first joined to the negative of the second, a current I flowing from A to C through them.\n" +
        "- For each cell: \\(V_{AB} = \\varepsilon_1 - Ir_1\\) and \\(V_{BC} = \\varepsilon_2 - Ir_2\\).\n" +
        "- Adding: \\(V_{AC} = V_{AB} + V_{BC} = (\\varepsilon_1 + \\varepsilon_2) - I(r_1 + r_2)\\).\n" +
        "- Compare with one cell, \\(V_{AC} = \\varepsilon_{eq} - Ir_{eq}\\): \\(\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2\\), \\(r_{eq} = r_1 + r_2\\).\n" +
        "- **Opposing cells** (negative joined to negative): \\(\\varepsilon_{eq} = \\varepsilon_1 - \\varepsilon_2\\) for \\(\\varepsilon_1 > \\varepsilon_2\\), and \\(r_{eq}\\) is still \\(r_1 + r_2\\).\n" +
        "- n identical cells in series: emf nε, internal resistance nr.\n" +
        "- **Two cells in parallel:** \\(\\varepsilon_{eq} = \\dfrac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}\\) and \\(\\dfrac{1}{r_{eq}} = \\dfrac{1}{r_1} + \\dfrac{1}{r_2}\\).",
      formula: {
        label: "Cells in series",
        latex: "\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2, \\qquad r_{eq} = r_1 + r_2",
      },
      authoredExample: {
        prompt: "A cell of emf 1.5 V and internal resistance 0.2 Ω is joined in series, positive to negative, with a cell of emf 2.0 V and internal resistance 0.3 Ω. The pair drives a current through a 4.5 Ω resistor. Find the current.",
        steps: [
          "Given: ε₁ = 1.5 V, r₁ = 0.2 Ω, ε₂ = 2.0 V, r₂ = 0.3 Ω, R = 4.5 Ω.",
          "\\(\\varepsilon_{eq} = 1.5 + 2.0 = 3.5\\) V and \\(r_{eq} = 0.2 + 0.3 = 0.5\\ \\Omega\\).",
          "\\(I = \\dfrac{\\varepsilon_{eq}}{R + r_{eq}} = \\dfrac{3.5}{4.5 + 0.5} = 0.7\\) A.",
        ],
        answer: "0.7 A",
      },
      selfCheckExample: {
        prompt: "Cells of emf 2 V and 1.2 V, with internal resistances 0.4 Ω and 0.6 Ω, are joined in series with their negative terminals together. Find the emf and internal resistance of the pair.",
        steps: [
          "The cells oppose: \\(\\varepsilon_{eq} = 2 - 1.2 = 0.8\\) V.",
          "\\(r_{eq} = 0.4 + 0.6 = 1.0\\ \\Omega\\).",
        ],
        answer: "0.8 V; 1.0 Ω",
      },
      practiceSet: [
        { prompt: "Four identical cells, each of emf 1.5 V and internal resistance 0.25 Ω, are joined in series. Find the total emf and internal resistance.", answer: "6 V and 1 Ω" },
        { prompt: "Two identical cells, each of emf 2 V and internal resistance 1 Ω, are joined in parallel. Find the emf and internal resistance of the pair.", answer: "2 V and 0.5 Ω" },
        { prompt: "Does joining cells in series lower the internal resistance of the battery?", answer: "No. The internal resistances add." },
      ],
      pyqExampleId: "3aa7528a-73eb-4023-b669-d77e417b8874",
      traps: [
        {
          title: "Internal resistances subtracted for opposing cells",
          body: "Turning one cell round subtracts the emfs, but the current still passes through both electrolytes, so \\(r_{eq} = r_1 + r_2\\) in both cases.",
        },
        {
          title: "No diagram with the derivation",
          body: "The question says 'draw necessary diagram'. Draw the two cells in a row, mark A, B and C and the direction of I; the steps \\(V_{AB}\\) and \\(V_{BC}\\) are read off that figure.",
        },
        {
          title: "Internal resistance called the circuit's resistance",
          body: "Internal resistance belongs to the cell: its electrolyte and electrodes. The resistance of the wires and the load outside is the external resistance R.",
        },
      ],
    },
  ],
};
