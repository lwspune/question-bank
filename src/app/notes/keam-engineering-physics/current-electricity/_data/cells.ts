import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells and Internal Resistance",
  title: "Cells and Internal Resistance",
  oneLineDefinition:
    "Emf, terminal voltage, and cells joined in series and in parallel.",
  whyItMatters:
    "14 questions: 2 from KEAM Pharmacy and 12 from KEAM Engineering (5 from 2026). Total emf over total resistance gives the current.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepce-emf",
      name: "Emf and internal resistance",
      intuition:
        "A cell has a small resistance of its own. When a current flows, part of the emf is used up inside.",
      definition:
        "- Emf: work done by the source for each unit of charge, from lower to higher potential.\n" +
        "- \\(I=\\dfrac{\\varepsilon}{R+r}\\) and \\(V=\\varepsilon-Ir\\).\n" +
        "- \\(r=R\\left(\\dfrac{\\varepsilon}{V}-1\\right)\\).\n" +
        "- Open circuit: \\(V=\\varepsilon\\). Short circuit: greatest current \\(\\dfrac{\\varepsilon}{r}\\).\n" +
        "- Graph of \\(V\\) against \\(I\\): intercept \\(\\varepsilon\\), slope \\(-r\\).",
      visualizationSlug: "emf-internal-resistance",
      formula: {
        label: "Current from a cell",
        latex: "I=\\dfrac{\\varepsilon}{R+r}",
      },
      authoredExample: {
        prompt: "A battery gives 1 A through \\(4\\ \\Omega\\) and 0.5 A through \\(10\\ \\Omega\\). Find \\(r\\) and \\(\\varepsilon\\).",
        steps: [
          "\\(1(4+r)=0.5(10+r)\\), so \\(0.5r=1\\).",
          "\\(\\varepsilon=4+2\\).",
        ],
        answer: "\\(2\\ \\Omega\\) and 6 V",
      },
      selfCheckExample: {
        prompt: "A cell shows 1.5 V on open circuit and 1.2 V across \\(8\\ \\Omega\\). Find its internal resistance.",
        steps: [
          "\\(8\\left(\\dfrac{1.5}{1.2}-1\\right)\\).",
        ],
        answer: "\\(2\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "9 V and 0.3 Ω: greatest current?", answer: "30 A" },
        { prompt: "Is emf a force?", answer: "no, it is work per unit charge" },
        { prompt: "10 V, 2 A, r = 0.5 Ω: terminal voltage?", answer: "9 V" },
        { prompt: "Terminal voltage while charging a cell?", answer: "above the emf" },
      ],
      pyqExampleId: "f4460860-7488-4dc1-bcfd-fcf878a4280c",
      traps: [
        {
          title: "Total minus outside",
          body: "\\(\\dfrac{\\varepsilon}{I}\\) is the sum \\(R+r\\). Subtract \\(R\\) to get \\(r\\).",
        },
        {
          title: "Voltage across the load",
          body: "Find the current with the terminal voltage and \\(R\\), not with the emf and \\(R\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepce-combine",
      name: "Cells in series and parallel",
      intuition:
        "Cells in series add their emfs. Equal cells in parallel keep the emf but lower the internal resistance.",
      definition:
        "- Series: \\(\\varepsilon=\\varepsilon_1+\\varepsilon_2\\), \\(r=r_1+r_2\\). A reversed cell is subtracted, but its resistance is still added.\n" +
        "- \\(n\\) equal cells in parallel: emf \\(\\varepsilon\\), resistance \\(\\dfrac rn\\).\n" +
        "- \\(n\\) equal cells in series: emf \\(n\\varepsilon\\), resistance \\(nr\\).\n" +
        "- Mixed group: replace each parallel group by one cell, then add.",
      formula: {
        label: "Cells in series",
        latex: "I=\\dfrac{\\varepsilon_1+\\varepsilon_2}{R+r_1+r_2}",
      },
      authoredExample: {
        prompt: "Three cells of 1.5 V and \\(0.6\\ \\Omega\\) are in parallel across \\(1.3\\ \\Omega\\). Find the current.",
        steps: [
          "One cell of 1.5 V with \\(0.2\\ \\Omega\\).",
          "\\(\\dfrac{1.5}{1.5}\\).",
        ],
        answer: "1 A",
      },
      selfCheckExample: {
        prompt: "Cells of 6 V (\\(1\\ \\Omega\\)) and 2 V (\\(1\\ \\Omega\\)) are joined in series, but opposed, with \\(6\\ \\Omega\\). Find the current.",
        steps: [
          "\\(\\dfrac{6-2}{8}\\).",
        ],
        answer: "0.5 A",
      },
      practiceSet: [
        { prompt: "4 cells of 2 V, 0.4 Ω in parallel: emf and r?", answer: "2 V, \\(0.1\\ \\Omega\\)" },
        { prompt: "4 cells of 2 V, 0.4 Ω in series: emf and r?", answer: "8 V, \\(1.6\\ \\Omega\\)" },
        { prompt: "More equal cells in parallel: current in a small load?", answer: "increases" },
        { prompt: "A reversed cell: its resistance?", answer: "still added" },
      ],
      pyqExampleId: "295c964a-1a71-4270-b089-bdc84b3b7f8a",
      traps: [
        {
          title: "Voltage in parallel",
          body: "Equal cells in parallel do not raise the voltage. The words \"net voltage increases\" are for series.",
        },
        {
          title: "Look at the plates in the figure",
          body: "The long line is the positive plate. One cell drawn the other way changes the sum of the emfs.",
        },
        {
          title: "Internal resistances",
          body: "Add them to the load. Leaving them out gives a current that is too large.",
        },
      ],
    },
  ],
};
