import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_FUEL_NOTE: SubtopicNote = {
  subtopicName: "Fuel Cells",
  title: "Fuel Cells: The Hydrogen-Oxygen Cell",
  oneLineDefinition:
    "What a fuel cell is, the electrode reactions of the hydrogen-oxygen fuel cell, and its advantages over ordinary cells and thermal power plants.",
  whyItMatters:
    "3 questions, from the UP Board papers of 2024 and 2026. The paper asked what fuel cells are with two advantages of the hydrogen-oxygen cell over an ordinary cell (2024), the same definition with a labelled diagram and the cell reaction (2026), and an MCQ on which cell runs the reaction 2H₂ + O₂ → 2H₂O (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcec-fuel-cell",
      name: "The hydrogen-oxygen fuel cell",
      intuition:
        "A power station burns fuel to boil water, spins a turbine and only then makes electricity, losing energy at each step. A fuel cell is a galvanic cell whose reaction is the burning of the fuel itself, so the energy comes out directly as electricity. The fuel is fed in from outside, so the cell never runs down while the supply lasts.",
      definition:
        "- **Fuel cell:** a galvanic cell that converts the energy of combustion of a fuel such as hydrogen, methane or methanol **directly** into electrical energy. Reactants are supplied continuously and products removed continuously.\n" +
        "- **Hydrogen-oxygen fuel cell:** hydrogen and oxygen are bubbled through porous carbon electrodes into concentrated aqueous NaOH (or KOH). Finely divided platinum or palladium in the electrodes acts as a catalyst.\n" +
        "- Anode: \\(2\\text{H}_2(g) + 4\\text{OH}^{-}(aq) \\rightarrow 4\\text{H}_2\\text{O(l)} + 4e^{-}\\).\n" +
        "- Cathode: \\(\\text{O}_2(g) + 2\\text{H}_2\\text{O(l)} + 4e^{-} \\rightarrow 4\\text{OH}^{-}(aq)\\).\n" +
        "- **Diagram, the labels to show:** a vessel of aqueous NaOH; two porous carbon electrodes; H₂ fed in at the anode (negative) and O₂ at the cathode (positive); water out; the outer circuit with the electron flow from anode to cathode.\n" +
        "- **Advantages:** high efficiency, about 70% against about 40% for thermal plants; pollution free, since the only product is water; works continuously as long as fuel is supplied, with no recharging. It powered the **Apollo space programme**, and its water was used for drinking.",
      formula: {
        label: "Overall reaction",
        latex: "2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O(l)}",
      },
      authoredExample: {
        prompt: "Write the reactions at the anode and the cathode of the hydrogen-oxygen fuel cell and show that they add up to the overall reaction.",
        steps: [
          "Anode, hydrogen is oxidised in the alkaline electrolyte: \\(2\\text{H}_2 + 4\\text{OH}^{-} \\rightarrow 4\\text{H}_2\\text{O} + 4e^{-}\\).",
          "Cathode, oxygen is reduced: \\(\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^{-} \\rightarrow 4\\text{OH}^{-}\\).",
          "Adding, 4e⁻ and 4OH⁻ cancel, and 2H₂O cancels from 4H₂O, leaving \\(2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "2H₂ + O₂ → 2H₂O; water is the only product",
      },
      selfCheckExample: {
        prompt: "Why are platinum or palladium mixed into the electrodes of the hydrogen-oxygen fuel cell?",
        steps: ["They are catalysts.", "They speed up the electrode reactions."],
        answer: "As catalysts, to increase the rate of the electrode reactions",
      },
      practiceSet: [
        { prompt: "Name two fuels other than hydrogen used in fuel cells.", answer: "Methane and methanol" },
        { prompt: "Give two advantages of a fuel cell over a thermal power plant.", answer: "Higher efficiency (about 70% against 40%) and no pollution" },
        { prompt: "Which cell supplied electricity in the Apollo space programme?", answer: "The hydrogen-oxygen fuel cell" },
      ],
      pyqExampleId: "54b73d7d-35b3-43e2-b61c-c9381a4f3049",
      traps: [
        {
          title: "Leaving out \"directly\"",
          body: "Without \"directly into electrical energy\" the definition also fits a thermal power plant, and loses the mark.",
        },
        {
          title: "Writing the half reactions with H⁺",
          body: "The electrolyte is alkaline, so the half reactions use OH⁻ and H₂O. Balance each one for atoms and for charge.",
        },
      ],
    },
  ],
};
