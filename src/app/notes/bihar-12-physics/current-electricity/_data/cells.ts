import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and Internal Resistance",
  title: "Cells, EMF and Internal Resistance",
  oneLineDefinition:
    "A cell's emf E is its voltage when no current is drawn; drawing current I through a load R drops its terminal voltage to E − Ir, and the power in the load is greatest when R equals the internal resistance r.",
  whyItMatters:
    "1 question, from 2026: a cell of internal resistance r feeds a load R, and the MCQ asks when the current in R is greatest. As printed it has no right option, since the current keeps rising as R falls; it means the condition for greatest POWER in R, which is R = r.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-emf-terminal",
      name: "Emf, terminal voltage and maximum power",
      intuition:
        "Inside every cell there is a little resistance of its own. Some of the cell's push is used up driving current through that inside, so less is left at the terminals. A small load draws a big current but gets little voltage; a big load gets the voltage but little current. The load takes the most power in between, when it matches the cell's own resistance.",
      definition:
        "- **Emf E:** the p.d. across the terminals of a cell when no current is drawn.\n" +
        "- **Internal resistance r:** the resistance of the electrolyte and electrodes inside the cell.\n" +
        "- **Current:** \\(I = \\dfrac{E}{R + r}\\). **Terminal voltage:** \\(V = E - Ir = IR\\), less than E while current flows.\n" +
        "- **Power in the load:** \\(P = I^2R = \\dfrac{E^2R}{(R + r)^2}\\). Setting dP/dR = 0 gives R = r, and then \\(P_{max} = \\dfrac{E^2}{4r}\\).\n" +
        "- The CURRENT is largest when R is smallest (R = 0 gives E/r); the POWER in R is largest when R = r.",
      formula: {
        label: "Cell in a circuit",
        latex: "I = \\frac{E}{R + r}, \\qquad V = E - Ir, \\qquad P_{max} = \\frac{E^2}{4r}\\ \\text{at}\\ R = r",
      },
      authoredExample: {
        prompt: "A cell of emf 3 V and internal resistance 0.5 Ω is joined to a 2.5 Ω resistor. Find the current, the terminal voltage, and the load resistance that would draw the most power.",
        steps: [
          "\\(I = \\dfrac{E}{R + r} = \\dfrac{3}{2.5 + 0.5} = 1\\) A.",
          "\\(V = E - Ir = 3 - 1 \\times 0.5 = 2.5\\) V.",
          "Most power in the load when R = r = 0.5 Ω; then \\(P = \\dfrac{3^2}{4 \\times 0.5} = 4.5\\) W.",
        ],
        answer: "1 A; 2.5 V; R = 0.5 Ω",
      },
      selfCheckExample: {
        prompt: "A cell of emf 2 V gives a terminal voltage of 1.6 V across a 4 Ω load. Find its internal resistance.",
        steps: [
          "\\(I = \\dfrac{V}{R} = \\dfrac{1.6}{4} = 0.4\\) A.",
          "\\(r = \\dfrac{E - V}{I} = \\dfrac{0.4}{0.4} = 1\\ \\Omega\\).",
        ],
        answer: "1 Ω",
      },
      practiceSet: [
        { prompt: "When is the terminal voltage of a cell equal to its emf?", answer: "When no current is drawn from it" },
        { prompt: "For what load resistance is the power delivered by a cell greatest?", answer: "When the load equals the internal resistance" },
        { prompt: "A cell of emf 6 V and internal resistance 2 Ω is short-circuited. Find the current.", answer: "3 A" },
      ],
      traps: [
        {
          title: "Greatest current and greatest power mixed up",
          body: "I = E/(R + r) is largest for the smallest R. The condition R = r gives the greatest POWER in R, not the greatest current.",
        },
        {
          title: "Forgetting r in the current",
          body: "The internal resistance is in series with the load: I = E/(R + r), not E/R.",
        },
      ],
    },
  ],
};
