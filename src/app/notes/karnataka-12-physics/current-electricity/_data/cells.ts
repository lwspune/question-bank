import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "A cell of emf ε and internal resistance r gives a terminal voltage V = ε − Ir; cells in series add their emfs and their internal resistances, while cells in parallel give ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) and 1/r_eq = 1/r₁ + 1/r₂.",
  whyItMatters:
    "4 questions, all of 5 marks. The series combination of two different cells was derived three times: in 2024 and in both 2026 papers (March and April). 2025 set a numerical on two identical cells that give the same current in series and in parallel. The series derivation is the one to learn line by line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-emf-terminal",
      name: "Emf, internal resistance and terminal voltage",
      intuition:
        "A cell is a charge pump. The emf is the push it can give when nothing is drawn. Once a current flows, part of that push is used up driving the current through the cell's own electrolyte, so the terminals show a little less than the emf.",
      definition:
        "- **Emf ε:** the potential difference between the positive and negative electrodes of a cell on **open circuit**, when no current flows. SI unit volt.\n" +
        "- **Internal resistance r:** the resistance of the electrolyte inside the cell to the current through it.\n" +
        "- With a current I flowing out of the positive electrode: \\(V = \\varepsilon - Ir\\), so V < ε.\n" +
        "- With an external resistance R: \\(I = \\dfrac{\\varepsilon}{R + r}\\).\n" +
        "- These two lines are the starting point of every series and parallel derivation.",
      formula: {
        label: "Terminal voltage of a cell",
        latex: "V = \\varepsilon - Ir, \\qquad I = \\frac{\\varepsilon}{R + r}",
      },
      authoredExample: {
        prompt: "A cell of emf 3.0 V and internal resistance 0.6 Ω is joined to a 5.4 Ω resistor. Find the current and the terminal voltage.",
        steps: [
          "Given: ε = 3.0 V, r = 0.6 Ω, R = 5.4 Ω.",
          "\\(I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{3.0}{5.4 + 0.6} = 0.5\\) A.",
          "\\(V = \\varepsilon - Ir = 3.0 - 0.5 \\times 0.6 = 2.7\\) V.",
        ],
        answer: "0.5 A; 2.7 V",
      },
      selfCheckExample: {
        prompt: "A battery of emf 12 V shows a terminal voltage of 11 V while it gives a current of 2.5 A. Find its internal resistance.",
        steps: ["\\(r = \\dfrac{\\varepsilon - V}{I} = \\dfrac{12 - 11}{2.5} = 0.4\\ \\Omega\\)."],
        answer: "0.4 Ω",
      },
      practiceSet: [
        { prompt: "What does an ideal voltmeter across a cell read when no current is drawn?", answer: "The emf of the cell" },
        { prompt: "While a cell supplies current, is its terminal voltage more or less than its emf?", answer: "Less, since V = ε − Ir" },
      ],
      traps: [
        {
          title: "Emf without 'open circuit'",
          body: "Emf is the p.d. between the electrodes when NO current flows. Without that phrase you have described the terminal voltage.",
        },
        {
          title: "Internal resistance left out of the current",
          body: "The current is \\(\\varepsilon/(R + r)\\), not \\(\\varepsilon/R\\). Dropping r gives too large a current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapce-cells-series",
      name: "Two cells in series: the derivation",
      intuition:
        "In series the same current passes through both cells. Each cell lifts the potential by its emf and loses Ir inside, so the lifts add and the losses add. One imaginary cell with the summed emf and the summed internal resistance does exactly the same job.",
      definition:
        "**Derivation** (board long answer, asked in 2024 and twice in 2026):\n" +
        "- Two cells of emfs \\(\\varepsilon_1, \\varepsilon_2\\) and internal resistances \\(r_1, r_2\\) are joined in series between points A, B and C, the negative of the first joined to the positive of the second at B. A current I flows.\n" +
        "- Across the first cell: \\(V_{AB} = V_A - V_B = \\varepsilon_1 - Ir_1\\).\n" +
        "- Across the second cell: \\(V_{BC} = V_B - V_C = \\varepsilon_2 - Ir_2\\).\n" +
        "- Adding: \\(V_{AC} = V_{AB} + V_{BC} = (\\varepsilon_1 + \\varepsilon_2) - I(r_1 + r_2)\\).\n" +
        "- A single cell of emf \\(\\varepsilon_{eq}\\) and internal resistance \\(r_{eq}\\) between A and C gives \\(V_{AC} = \\varepsilon_{eq} - Ir_{eq}\\).\n" +
        "- Comparing: \\(\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2\\) and \\(r_{eq} = r_1 + r_2\\).\n" +
        "- If the second cell is turned round (negative to negative), \\(\\varepsilon_{eq} = \\varepsilon_1 - \\varepsilon_2\\) (for \\(\\varepsilon_1 > \\varepsilon_2\\)), while \\(r_{eq} = r_1 + r_2\\) still.\n" +
        "- For n cells in series: the emfs add (with a minus sign for any cell turned round) and the internal resistances add.",
      formula: {
        label: "Cells in series",
        latex: "\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2, \\qquad r_{eq} = r_1 + r_2",
      },
      authoredExample: {
        prompt: "A cell of emf 1.5 V and internal resistance 0.3 Ω and a cell of emf 2.0 V and internal resistance 0.2 Ω are joined in series across a 4.5 Ω resistor. Find the current. Find it again when the first cell is turned round.",
        steps: [
          "Aiding: \\(\\varepsilon_{eq} = 1.5 + 2.0 = 3.5\\) V, \\(r_{eq} = 0.3 + 0.2 = 0.5\\ \\Omega\\).",
          "\\(I = \\dfrac{\\varepsilon_{eq}}{R + r_{eq}} = \\dfrac{3.5}{4.5 + 0.5} = 0.7\\) A.",
          "Opposing: \\(\\varepsilon_{eq} = 2.0 - 1.5 = 0.5\\) V, and \\(r_{eq}\\) is still 0.5 Ω.",
          "\\(I = \\dfrac{0.5}{4.5 + 0.5} = 0.1\\) A.",
        ],
        answer: "0.7 A; 0.1 A with the first cell turned round",
      },
      selfCheckExample: {
        prompt: "Three identical cells, each of emf 1.2 V and internal resistance 0.1 Ω, are joined in series. Find the emf and internal resistance of the battery.",
        steps: ["\\(\\varepsilon_{eq} = 3 \\times 1.2 = 3.6\\) V and \\(r_{eq} = 3 \\times 0.1 = 0.3\\ \\Omega\\)."],
        answer: "3.6 V; 0.3 Ω",
      },
      practiceSet: [
        { prompt: "One cell of a series pair is turned round. Does the internal resistance of the pair change?", answer: "No. It is still r₁ + r₂; only the emfs subtract." },
        { prompt: "Two cells of emfs 2 V and 1.5 V oppose each other in series. Find the emf of the pair.", answer: "0.5 V" },
      ],
      pyqExampleId: "b30cc08a-69bf-4e18-b8a8-4d3392d39d6f",
      traps: [
        {
          title: "Internal resistances subtracted",
          body: "Turning a cell round reverses its emf, never its resistance. The emfs subtract but \\(r_1 + r_2\\) stays a sum.",
        },
        {
          title: "Only the last line written",
          body: "The 5 marks are for the steps: \\(V_{AB}\\), \\(V_{BC}\\), their sum, the equivalent cell and the comparison. Writing just \\(\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2\\) earns a mark at most.",
        },
        {
          title: "No labelled figure",
          body: "Draw the two cells with points A, B and C marked and the current I shown. The potentials \\(V_A, V_B, V_C\\) mean nothing to the examiner without it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapce-cells-parallel",
      name: "Cells in parallel",
      intuition:
        "In parallel the cells share the same two terminals, so they share one terminal voltage, and the current out is the sum of what each cell gives. Joining identical cells this way does not raise the emf, but it gives the charge more paths through the electrolyte, so the internal resistance drops.",
      definition:
        "- Two cells of emfs \\(\\varepsilon_1, \\varepsilon_2\\) and internal resistances \\(r_1, r_2\\) are joined positive to positive and negative to negative.\n" +
        "- Junction rule: \\(I = I_1 + I_2\\). Each cell has the same terminal voltage: \\(V = \\varepsilon_1 - I_1r_1 = \\varepsilon_2 - I_2r_2\\).\n" +
        "- Putting \\(I_1 = (\\varepsilon_1 - V)/r_1\\) and \\(I_2 = (\\varepsilon_2 - V)/r_2\\) into the sum and comparing with \\(V = \\varepsilon_{eq} - Ir_{eq}\\) gives the results below.\n" +
        "- **Identical cells:** n cells of emf ε and internal resistance r in parallel give emf ε and internal resistance r/n.\n" +
        "- For a series-or-parallel numerical, write the current for each joining with its own \\(\\varepsilon_{eq}\\) and \\(r_{eq}\\), then use the condition the question gives.",
      formula: {
        label: "Two cells in parallel",
        latex: "\\varepsilon_{eq} = \\frac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}, \\qquad \\frac{1}{r_{eq}} = \\frac{1}{r_1} + \\frac{1}{r_2}",
      },
      authoredExample: {
        prompt: "A cell of emf 6 V and a cell of emf 4 V, each with internal resistance 2 Ω, are joined in parallel across a 4 Ω resistor. Find the emf and internal resistance of the pair, and the current in the resistor.",
        steps: [
          "Given: \\(\\varepsilon_1 = 6\\) V, \\(\\varepsilon_2 = 4\\) V, \\(r_1 = r_2 = 2\\ \\Omega\\), R = 4 Ω.",
          "\\(\\varepsilon_{eq} = \\dfrac{6 \\times 2 + 4 \\times 2}{2 + 2} = \\dfrac{20}{4} = 5\\) V.",
          "\\(r_{eq} = \\dfrac{r_1 r_2}{r_1 + r_2} = \\dfrac{2 \\times 2}{4} = 1\\ \\Omega\\).",
          "\\(I = \\dfrac{\\varepsilon_{eq}}{R + r_{eq}} = \\dfrac{5}{4 + 1} = 1\\) A.",
        ],
        answer: "5 V; 1 Ω; 1 A",
      },
      selfCheckExample: {
        prompt: "Three identical cells, each of emf 1.5 V and internal resistance 0.9 Ω, are joined in parallel. Find the emf and internal resistance of the group.",
        steps: ["Identical cells in parallel: emf stays 1.5 V and \\(r_{eq} = \\dfrac{0.9}{3} = 0.3\\ \\Omega\\)."],
        answer: "1.5 V; 0.3 Ω",
      },
      practiceSet: [
        { prompt: "Two identical cells of emf 2 V and internal resistance 0.4 Ω are joined in parallel. Find the emf and internal resistance of the pair.", answer: "2 V; 0.2 Ω" },
        { prompt: "Does joining identical cells in parallel raise the emf?", answer: "No. The emf stays that of one cell; only the internal resistance falls." },
      ],
      pyqExampleId: "66e1a2b8-0491-4cf0-b555-71311ab9cdd3",
      traps: [
        {
          title: "Emfs added in parallel",
          body: "In parallel the emfs do not add. Identical cells keep the emf of one cell; different cells give the weighted value \\((\\varepsilon_1 r_2 + \\varepsilon_2 r_1)/(r_1 + r_2)\\).",
        },
        {
          title: "Parallel internal resistance added",
          body: "Internal resistances in parallel combine like parallel resistors: n identical cells give r/n, never nr.",
        },
      ],
    },
  ],
};
