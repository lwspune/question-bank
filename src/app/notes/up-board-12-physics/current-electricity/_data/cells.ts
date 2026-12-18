import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "A cell's emf is its voltage with no current drawn; with current I its terminal voltage falls to E − Ir. Cells joined in series add their emfs, and cells in parallel give a weighted emf.",
  whyItMatters:
    "17 questions, from every paper from 2023 to 2026, the most in 2024. Most are about terminal voltage: the voltage across a cell of 1.5 V and 0.1 Ω on a 2.9 Ω load (2023), the same with 0.2 Ω and 2.8 Ω (2024), the internal resistance from E, V and R (2024, 2025), the difference between emf and terminal voltage (2024), and the factors internal resistance depends on (2023, 2024). Four are about combining cells: two equal cells in parallel (2023), why series, parallel or mixed (2024), the emf of two unequal cells in parallel (2025), and the graph of V against R (2026). Circuits with a capacitor came in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-terminal",
      name: "Emf, internal resistance and terminal voltage",
      intuition:
        "A cell has a little resistance of its own inside. When it drives a current, part of its emf is used up pushing that current through its own inside, so the voltage left at its terminals is smaller. With no current drawn, the terminals show the full emf.",
      definition:
        "- **Emf** E: the potential difference between the terminals of a cell when no current is drawn (open circuit); the energy given to each coulomb by the cell.\n" +
        "- **Internal resistance** r: the resistance of the electrolyte and electrodes inside the cell. It rises with the distance between the plates and the concentration of the electrolyte, and falls with a larger plate area and a higher temperature.\n" +
        "- **Current:** \\(I = \\dfrac{E}{R + r}\\).\n" +
        "- **Terminal voltage:** \\(V = E - Ir = IR\\), less than E while the cell gives current.\n" +
        "- **Internal resistance from E, V, R:** \\(r = \\left(\\dfrac{E}{V} - 1\\right)R\\).\n" +
        "- **Charging** a cell (current pushed in): \\(V = E + Ir\\).\n" +
        "- **Same heat in two loads R₁ and R₂ in the same time:** \\(r = \\sqrt{R_1R_2}\\).",
      formula: {
        label: "Terminal voltage and internal resistance",
        latex: "I = \\frac{E}{R + r}, \\qquad V = E - Ir, \\qquad r = \\left(\\frac{E}{V} - 1\\right)R",
      },
      authoredExample: {
        prompt: "A cell of emf 2.0 V gives 0.4 A through a 4.5 Ω resistor. Find its internal resistance and its terminal voltage.",
        steps: [
          "\\(I = \\dfrac{E}{R + r}\\): \\(0.4 = \\dfrac{2.0}{4.5 + r}\\), so \\(4.5 + r = 5\\) and \\(r = 0.5\\ \\Omega\\).",
          "\\(V = E - Ir = 2.0 - 0.4 \\times 0.5 = 1.8\\) V (check: \\(IR = 0.4 \\times 4.5 = 1.8\\) V).",
        ],
        answer: "r = 0.5 Ω; V = 1.8 V",
      },
      selfCheckExample: {
        prompt: "A cell of emf 6 V shows 5 V across its terminals when joined to a 10 Ω resistor. Find r.",
        steps: ["\\(r = \\left(\\dfrac{6}{5} - 1\\right) \\times 10 = 2\\ \\Omega\\)."],
        answer: "2 Ω",
      },
      practiceSet: [
        { prompt: "When is the terminal voltage of a cell equal to its emf?", answer: "When no current is drawn" },
        { prompt: "Name two factors that increase internal resistance.", answer: "A larger distance between the plates; a more concentrated electrolyte (also a smaller plate area or lower temperature)" },
        { prompt: "What is the terminal voltage of a cell being charged?", answer: "E + Ir, more than its emf" },
      ],
      pyqExampleId: "78bb488e-1ebd-4462-aa7b-d99ffefd2810",
      traps: [
        {
          title: "Open-circuit voltage taken as E − Ir",
          body: "\"Potential difference across the open ends\" means no current: the answer is the emf itself. E − Ir is for when the load is connected.",
        },
        {
          title: "Forgetting r in the current",
          body: "The current is E/(R + r), not E/R. The internal resistance is always in series with the load.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-combinations",
      name: "Cells in series and in parallel",
      intuition:
        "Cells in series push one after another, so their emfs add, and so do their internal resistances. Cells in parallel share the work of supplying the current, so the internal resistance falls, but the emf is only an average of theirs.",
      definition:
        "- **Series** (n cells of E, r): \\(E_{eq} = nE\\), \\(r_{eq} = nr\\), \\(I = \\dfrac{nE}{R + nr}\\). Useful when R is much larger than r.\n" +
        "- A cell joined the wrong way round SUBTRACTS its emf; its internal resistance still adds.\n" +
        "- **Parallel** (two cells): \\(\\dfrac{E_{eq}}{r_{eq}} = \\dfrac{E_1}{r_1} + \\dfrac{E_2}{r_2}\\), \\(\\dfrac{1}{r_{eq}} = \\dfrac{1}{r_1} + \\dfrac{1}{r_2}\\), so \\(E_{eq} = \\dfrac{E_1r_2 + E_2r_1}{r_1 + r_2}\\).\n" +
        "- **m equal cells in parallel:** E stays E, r becomes r/m. Useful when R is much smaller than r.\n" +
        "- **Mixed** (n in series in each of m rows): \\(I = \\dfrac{nE}{R + nr/m}\\), largest when \\(R = \\dfrac{nr}{m}\\).\n" +
        "- A **battery** is a group of cells joined together.",
      formula: {
        label: "Equivalent emf of two cells in parallel",
        latex: "E_{eq} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2}, \\qquad r_{eq} = \\frac{r_1 r_2}{r_1 + r_2}",
      },
      authoredExample: {
        prompt: "Cells of emf 2 V (internal resistance 1 Ω) and 1.5 V (internal resistance 0.5 Ω) are joined in parallel, like terminals together. Find the equivalent emf and internal resistance.",
        steps: [
          "\\(E_{eq} = \\dfrac{E_1r_2 + E_2r_1}{r_1 + r_2} = \\dfrac{2 \\times 0.5 + 1.5 \\times 1}{1 + 0.5} = \\dfrac{2.5}{1.5} = 1.67\\) V.",
          "\\(r_{eq} = \\dfrac{1 \\times 0.5}{1.5} = 0.33\\ \\Omega\\).",
        ],
        answer: "1.67 V; 0.33 Ω",
      },
      selfCheckExample: {
        prompt: "Two identical cells of emf E and internal resistance r are joined in parallel. What are the equivalent emf and internal resistance?",
        steps: ["\\(E_{eq} = \\dfrac{Er + Er}{2r} = E\\), \\(r_{eq} = \\dfrac{r}{2}\\)."],
        answer: "E and r/2",
      },
      practiceSet: [
        { prompt: "When is a series combination of cells useful?", answer: "When the external resistance is much larger than the internal resistance" },
        { prompt: "When is a parallel combination useful?", answer: "When the external resistance is much smaller than the internal resistance" },
      ],
      pyqExampleId: "3735d954-fd97-4415-b3a5-aa62aba844f0",
      traps: [
        {
          title: "Adding emfs in parallel",
          body: "Equal cells in parallel give the SAME emf, not double. Only the internal resistance changes, to r/n.",
        },
        {
          title: "A reversed cell also adds resistance",
          body: "A cell joined the wrong way subtracts its emf, but its internal resistance still ADDS to the total.",
        },
      ],
    },
  ],
};
