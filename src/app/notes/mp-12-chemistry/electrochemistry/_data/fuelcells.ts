import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_FUELCELLS_NOTE: SubtopicNote = {
  subtopicName: "Fuel Cells",
  title: "Fuel Cells: The Hydrogen-Oxygen Cell and Its Efficiency",
  oneLineDefinition:
    "A fuel cell is a galvanic cell that turns the energy of combustion of a fuel such as hydrogen, methane or methanol straight into electricity, with the reactants fed in and the products taken out continuously, at about 70% efficiency.",
  whyItMatters:
    "2 questions, both from the 2026 paper: a blank on the efficiency of fuel cells compared with thermal plants, and a short answer naming two fuels other than hydrogen.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcec-h2o2cell",
      name: "The hydrogen-oxygen fuel cell",
      intuition:
        "A power station burns fuel to boil water, spins a turbine and only then makes electricity, losing energy at every step. A fuel cell skips all that: the fuel reacts at an electrode and its energy comes out as current directly, so far less is wasted.",
      definition:
        "- **Fuel cell:** a galvanic cell designed to convert the energy of combustion of fuels like **hydrogen, methane and methanol** directly into electrical energy. Reactants are fed in continuously and products removed, so it runs as long as fuel is supplied.\n" +
        "- **H₂ and O₂ cell:** both gases are bubbled through porous carbon electrodes into concentrated aqueous NaOH. Finely divided platinum or palladium in the electrodes speeds up the electrode reactions.\n" +
        "- Cathode: \\(\\text{O}_2(g) + 2\\text{H}_2\\text{O(l)} + 4e^- \\rightarrow 4\\text{OH}^-(aq)\\).\n" +
        "- Anode: \\(2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\rightarrow 4\\text{H}_2\\text{O(l)} + 4e^-\\).\n" +
        "- Overall: \\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- It powered the Apollo space programme; the water it made was used as drinking water by the astronauts.",
      table: {
        columns: ["Feature", "Hydrogen-oxygen fuel cell"],
        rows: [
          { cells: ["Electrodes", "Porous carbon with Pt or Pd catalyst"] },
          { cells: ["Electrolyte", "Concentrated aqueous NaOH"] },
          { cells: ["Product", "Water only"] },
          {
            cells: ["Efficiency", "About 70%, against about 40% for a thermal plant"],
            noteAmber: "Board 2026 asked this figure as a blank.",
            pyqExampleId: "7fdc4024-d903-4bc4-958b-008df158f544",
          },
          { cells: ["Other fuels", "Methane and methanol"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the electrolyte in the hydrogen-oxygen fuel cell?", answer: "Concentrated aqueous sodium hydroxide" },
        { prompt: "Why is platinum or palladium put into the electrodes?", answer: "As a catalyst, to speed up the electrode reactions" },
        { prompt: "In which space programme was the hydrogen-oxygen fuel cell used?", answer: "The Apollo space programme" },
        { prompt: "How many electrons pass for every O₂ molecule reduced at the cathode?", answer: "Four" },
      ],
      pyqExampleId: "92432513-0b07-4eee-a340-e9d78f0de2da",
      traps: [
        {
          title: "Swapping the two efficiencies",
          body: "The fuel cell is the more efficient one: about 70%. About 40% is the thermal plant. A blank asking the fuel cell's figure wants 70.",
        },
        {
          title: "Calling a fuel cell a battery that runs down",
          body: "A fuel cell does not store its reactants. It works as long as fuel and oxygen are supplied, and stops when the supply stops.",
        },
      ],
    },
  ],
};
