import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_BATTERIES_NOTE: SubtopicNote = {
  subtopicName: "Batteries",
  title: "Batteries: The Lead Storage Battery",
  oneLineDefinition:
    "Primary and secondary cells, and the reactions of the lead storage battery while it discharges and while it is charged again.",
  whyItMatters:
    "2 questions, from the UP Board papers of 2024 and 2026. Both are on the lead storage battery: the cell reactions during discharge (2024), and the charging and discharging reactions together (2026). Learn the two electrode reactions, the overall reaction and its reverse, and you have both answers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcec-lead-storage",
      name: "The lead storage battery",
      intuition:
        "A car battery is a galvanic cell that can be run backwards. While it supplies current, both plates turn into lead sulphate and the acid is used up. Pass current through it from outside and the reaction reverses, rebuilding the lead and lead dioxide and the acid, ready to be used again. That is what makes it a secondary cell.",
      definition:
        "- **Primary cell:** the reaction happens once and the cell cannot be recharged (dry cell, mercury cell). **Secondary cell:** can be recharged by passing current through it in the opposite direction (lead storage battery, nickel-cadmium cell).\n" +
        "- **Lead storage battery** (used in automobiles and inverters): anode of lead, cathode of a lead grid packed with lead dioxide PbO₂, electrolyte about 38% sulphuric acid.\n" +
        "- **Discharge** (works as a galvanic cell). Anode: \\(\\text{Pb(s)} + \\text{SO}_4^{2-}(aq) \\rightarrow \\text{PbSO}_4(s) + 2e^{-}\\). Cathode: \\(\\text{PbO}_2(s) + \\text{SO}_4^{2-}(aq) + 4\\text{H}^{+}(aq) + 2e^{-} \\rightarrow \\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- Sulphuric acid is used up on discharge, so the density of the acid falls.\n" +
        "- **Charging** (works as an electrolytic cell): the reaction is reversed, \\(2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)} \\rightarrow \\text{Pb(s)} + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq)\\).",
      formula: {
        label: "Overall reaction on discharge",
        latex: "\\text{Pb(s)} + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\rightarrow 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)}",
      },
      authoredExample: {
        prompt: "Write the anode and cathode reactions of a lead storage battery while it is in use, and add them to get the overall reaction.",
        steps: [
          "Anode (lead is oxidised): \\(\\text{Pb} + \\text{SO}_4^{2-} \\rightarrow \\text{PbSO}_4 + 2e^{-}\\).",
          "Cathode (lead dioxide is reduced): \\(\\text{PbO}_2 + \\text{SO}_4^{2-} + 4\\text{H}^{+} + 2e^{-} \\rightarrow \\text{PbSO}_4 + 2\\text{H}_2\\text{O}\\).",
          "Adding, the electrons cancel and 2SO₄²⁻ + 4H⁺ is 2H₂SO₄: \\(\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O",
      },
      selfCheckExample: {
        prompt: "What happens at the electrodes of a lead storage battery while it is being charged?",
        steps: [
          "An outside source forces the discharge reaction backwards.",
          "PbSO₄ on one plate becomes Pb and on the other becomes PbO₂, and H₂SO₄ is formed again.",
        ],
        answer: "2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄; the battery works as an electrolytic cell",
      },
      practiceSet: [
        { prompt: "What is the electrolyte in a lead storage battery?", answer: "About 38% sulphuric acid" },
        { prompt: "Why does the density of the acid fall as a lead storage battery is used?", answer: "Sulphuric acid is used up and water is formed" },
        { prompt: "Is the dry cell a primary or a secondary cell?", answer: "Primary; it cannot be recharged" },
      ],
      pyqExampleId: "027c727e-0bc4-4c3d-b788-4afa9004e606",
      traps: [
        {
          title: "Getting the plates the wrong way round",
          body: "Lead is the anode and lead dioxide is the cathode. On discharge both plates end up as lead sulphate.",
        },
        {
          title: "Charging written as discharge",
          body: "On charging the products are Pb, PbO₂ and H₂SO₄, the reverse of discharge. Write both directions when the question asks for both.",
        },
      ],
    },
  ],
};
