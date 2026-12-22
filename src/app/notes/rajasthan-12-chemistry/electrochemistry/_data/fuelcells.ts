import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_EC_FUELCELLS_NOTE: SubtopicNote = {
  subtopicName: "Fuel Cells",
  title: "Fuel Cells: Structure and Working of the Hydrogen-Oxygen Cell",
  oneLineDefinition:
    "A fuel cell is a galvanic cell that turns the energy of combustion of a fuel such as hydrogen, methane or methanol directly into electricity, with the reactants fed in and the products taken away all the time.",
  whyItMatters:
    "1 question, from 2023: describe the structure of the fuel cell and draw its labelled diagram. The 2026 paper asked the fuel cell diagram again, as one part of a long answer kept on the electrolysis page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcec-fuelcell",
      name: "The hydrogen-oxygen fuel cell",
      intuition:
        "A fuel cell burns hydrogen without a flame. Hydrogen hands over its electrons at one electrode, oxygen takes them at the other, and on the way the electrons run through the outer wire as a current. No steam and no turbine are needed, so much less energy is wasted.",
      definition:
        "- **Fuel cell:** a galvanic cell designed to convert the energy of combustion of fuels like hydrogen, methane and methanol directly into electrical energy. Reactants are fed in and products removed continuously, so it runs as long as the gases are supplied.\n" +
        "- **Structure:** hydrogen and oxygen are bubbled through porous carbon electrodes into concentrated aqueous NaOH. Finely divided platinum or palladium in the electrodes acts as a catalyst and speeds up the electrode reactions.\n" +
        "- Anode: \\(2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\rightarrow 4\\text{H}_2\\text{O(l)} + 4e^-\\).\n" +
        "- Cathode: \\(\\text{O}_2(g) + 2\\text{H}_2\\text{O(l)} + 4e^- \\rightarrow 4\\text{OH}^-(aq)\\).\n" +
        "- Overall: \\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- **Merits:** efficiency about 70% (a thermal power plant gives about 40%), and no pollution, since the only product is water. It powered the Apollo space programme, where the water was used for the astronauts' drinking supply.\n" +
        "- **Labelled diagram:** a vessel of aqueous NaOH between two porous carbon electrodes; H₂ in at the anode, O₂ in at the cathode, water vapour out, and the electrodes joined through an outer circuit with electrons flowing from anode to cathode.",
      table: {
        columns: ["Part", "What it is"],
        rows: [
          {
            cells: ["Anode", "Porous carbon electrode into which hydrogen is fed"],
            noteAmber: "Board 2023 asked the structure and a labelled diagram; 2026 asked the diagram again.",
            pyqExampleId: "2580dbbc-2541-40bf-b00b-6403a90e2826",
          },
          { cells: ["Cathode", "Porous carbon electrode into which oxygen is fed"] },
          { cells: ["Catalyst", "Finely divided platinum or palladium in the electrodes"] },
          { cells: ["Electrolyte", "Concentrated aqueous sodium hydroxide"] },
          { cells: ["Product", "Water, which leaves as vapour"] },
          { cells: ["Efficiency", "About 70%, against about 40% for a thermal plant"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two fuels other than hydrogen that can be used in fuel cells.", answer: "Methane and methanol" },
        { prompt: "How many moles of electrons are released when 2 mol of H₂ react at the anode of a hydrogen-oxygen fuel cell?", answer: "4 mol" },
        { prompt: "Why is the hydrogen-oxygen fuel cell called pollution free?", answer: "Its only product is water" },
        { prompt: "Why are platinum or palladium put into the electrodes?", answer: "As catalysts, to increase the rate of the electrode reactions" },
      ],
      pyqExampleId: "2580dbbc-2541-40bf-b00b-6403a90e2826",
      traps: [
        {
          title: "Oxygen at the anode",
          body: "Hydrogen is the fuel and it is oxidised, so H₂ goes in at the ANODE. Oxygen is reduced at the cathode. Swap them and both electrode equations go wrong.",
        },
        {
          title: "Writing acid reactions in an alkaline cell",
          body: "The electrolyte is NaOH, so the half equations use OH⁻ and H₂O, not H⁺. Learn the anode and cathode equations exactly as written above.",
        },
        {
          title: "A diagram that shows no gas flow",
          body: "Label the H₂ inlet, the O₂ inlet, the porous carbon electrodes, the NaOH electrolyte and the water vapour outlet. Arrows for the gases and the electron flow make the working clear.",
        },
      ],
    },
  ],
};
