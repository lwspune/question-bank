import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Electrochemical Cells",
  title: "Electrochemical and Electrolytic Cells Compared",
  oneLineDefinition:
    "An electrochemical (galvanic) cell turns the chemical energy of a spontaneous redox reaction into electricity; an electrolytic cell uses electricity to drive a reaction that would not go on its own.",
  whyItMatters:
    "1 question, a 2025 long answer worth 5 marks: differentiate an electrochemical cell from an electrolytic cell (3 marks), then give the importance of the salt bridge (2 marks). Learn five clear points of difference and two uses of the salt bridge.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcec-two-cells",
      name: "Galvanic cell and electrolytic cell",
      intuition:
        "The two cells run the same kind of redox chemistry in opposite directions. A galvanic cell lets a reaction that wants to happen push electrons through a wire. An electrolytic cell uses a battery to force electrons into a reaction that does not want to happen.",
      definition:
        "- **Electrochemical (galvanic) cell:** chemical energy → electrical energy; the reaction is spontaneous (\\(\\Delta G < 0\\)); anode negative, cathode positive. Example: the Daniell cell.\n" +
        "- **Electrolytic cell:** electrical energy → chemical energy; the reaction is non-spontaneous and is driven by an outside source; anode positive, cathode negative. Example: electrolysis of molten NaCl.\n" +
        "- In BOTH cells oxidation takes place at the anode and reduction at the cathode. Only the signs of the electrodes change.\n" +
        "- **Salt bridge** (galvanic cell only): completes the inner circuit by letting ions move, and keeps both half-cell solutions electrically neutral.",
      table: {
        columns: ["Point", "Electrochemical cell", "Electrolytic cell"],
        rows: [
          { cells: ["Energy change", "Chemical to electrical", "Electrical to chemical"] },
          { cells: ["Reaction", "Spontaneous, ΔG negative", "Non-spontaneous, driven by a battery"] },
          { cells: ["Sign of anode", "Negative", "Positive"] },
          { cells: ["Sign of cathode", "Positive", "Negative"] },
          { cells: ["Salt bridge", "Usually needed (two half-cells)", "Not needed (one electrolyte)"] },
          { cells: ["Example", "Daniell cell", "Electrolysis of molten NaCl"], noteAmber: "Board 2025 asked these differences with the salt bridge, 5 marks." },
        ],
      },
      practiceSet: [
        { prompt: "Which electrode is positive in an electrolytic cell?", answer: "The anode" },
        { prompt: "At which electrode does oxidation take place in a galvanic cell?", answer: "At the anode, as in every cell" },
        { prompt: "Is the reaction in an electrolytic cell spontaneous?", answer: "No: an external source of electricity drives it" },
      ],
      pyqExampleId: "2c768f46-3437-4103-83f9-4d5decabc1d0",
      traps: [
        {
          title: "Oxidation at the positive electrode always",
          body: "Oxidation is at the ANODE in both cells. The anode is negative in a galvanic cell and positive in an electrolytic cell.",
        },
        {
          title: "Three points for a 3-mark difference",
          body: "A 3-mark 'differentiate' needs at least three matched points, each stating both cells. One-sided points earn nothing.",
        },
      ],
    },
  ],
};
