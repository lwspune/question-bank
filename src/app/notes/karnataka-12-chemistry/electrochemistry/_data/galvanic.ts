import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_GALVANIC_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells",
  title: "Galvanic Cells: The Hydrogen Electrode, Cell emf and an Opposing Voltage",
  oneLineDefinition:
    "A galvanic cell runs a spontaneous redox reaction to give current; its emf is the cathode's reduction potential minus the anode's when no current is drawn, every electrode potential is read against the standard hydrogen electrode, and an opposing voltage above the emf turns the cell into an electrolytic cell.",
  whyItMatters:
    "4 questions, one from 2024 and three from 2026. The standard hydrogen electrode came twice as a 3-mark answer (2024 asked the labelled diagram and half-cell reaction; 2026 added the cell representation). The 2026 papers also asked what a Daniell cell does when an opposing potential above 1.1 V is applied, and an MCQ on the name for the potential difference when no current flows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-she",
      name: "The standard hydrogen electrode",
      intuition:
        "No one can measure the potential of a single electrode by itself: a voltmeter always needs two. So chemists agreed on one electrode to compare everything with, the hydrogen electrode, and called its potential zero. Every value in the table of electrode potentials is really a cell emf measured against it.",
      definition:
        "- **Construction:** a platinum foil coated with platinum black, sealed to a platinum wire, dipped in an acid solution whose H⁺ concentration is 1 M. Pure hydrogen gas at 1 bar is bubbled over the foil through a glass jacket that surrounds it.\n" +
        "- **Half-cell reaction:** \\(\\text{H}^+(aq) + e^- \\rightarrow \\tfrac{1}{2}\\text{H}_2(g)\\).\n" +
        "- **Representation:** \\(\\text{Pt(s)} \\,|\\, \\text{H}_2(g,\\ 1\\ \\text{bar}) \\,|\\, \\text{H}^+(aq,\\ 1\\ \\text{M})\\).\n" +
        "- **Potential:** \\(E^{\\circ} = 0.00\\) V, assigned by convention, at all temperatures.\n" +
        "- **Use:** joined as the anode to any other standard half-cell, the measured emf equals the standard reduction potential of that half-cell.",
      table: {
        columns: ["Label on the diagram", "What it is"],
        rows: [
          { cells: ["Hydrogen inlet", "Pure H₂ gas at 1 bar pressure"] },
          { cells: ["Electrode", "Platinum foil coated with platinum black"] },
          { cells: ["Solution", "Acid with H⁺ at 1 M (1 M HCl)"] },
          { cells: ["Contact", "Platinum wire sealed into a glass tube"] },
          {
            cells: ["Potential", "Zero volts, by convention, at every temperature"],
            noteAmber: "Board 2024 and 2026 both asked this diagram with its half-cell reaction; 2026 added the cell representation.",
          },
        ],
      },
      practiceSet: [
        { prompt: "A standard copper half-cell is joined to a standard hydrogen electrode acting as the anode. The emf is 0.34 V. What is the standard reduction potential of Cu²⁺/Cu?", answer: "+0.34 V" },
        { prompt: "At what pressure is hydrogen gas kept in the standard hydrogen electrode?", answer: "1 bar" },
        { prompt: "What is the concentration of H⁺ ions in the solution of the standard hydrogen electrode?", answer: "1 M" },
        { prompt: "Which metal is the electrode of the standard hydrogen electrode, and what is it coated with?", answer: "Platinum, coated with platinum black" },
      ],
      pyqExampleId: "0f982df4-163d-4328-b46f-8426dd0cca71",
      traps: [
        {
          title: "A sketch with no labels",
          body: "A 3-mark diagram question pays for the labels: hydrogen inlet at 1 bar, platinum foil with platinum black, 1 M H⁺ solution and the platinum wire. Write the half-cell reaction under the diagram too.",
        },
        {
          title: "Thinking the zero was measured",
          body: "The zero potential of the hydrogen electrode is a CHOICE made by agreement. Say \"assigned zero potential at all temperatures\", not \"found to be zero\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-emf",
      name: "Cell emf from the two electrode potentials",
      intuition:
        "Each electrode pulls on electrons with a strength given by its reduction potential. The stronger puller becomes the cathode. The emf is how much harder the cathode pulls than the anode, read while no current flows; once current is drawn, part of that push is lost inside the cell and the voltage read is a little lower.",
      definition:
        "- **Cell potential:** the potential difference between the two electrodes of a galvanic cell, in volts.\n" +
        "- **Cell emf:** the same difference when NO current is drawn through the cell.\n" +
        "- By convention the anode is written on the left and the cathode on the right, so \\(E_{\\text{cell}} = E_{\\text{right}} - E_{\\text{left}} = E_{\\text{cathode}} - E_{\\text{anode}}\\), both as reduction potentials.\n" +
        "- The electrode with the more negative reduction potential is oxidised, so it is the anode.\n" +
        "- A positive \\(E^{\\circ}_{\\text{cell}}\\) means the reaction runs on its own as written.",
      formula: {
        label: "Standard emf of a cell",
        latex: "E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{right}} - E^{\\circ}_{\\text{left}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}",
        symbols: [
          { symbol: "\\(E^{\\circ}_{\\text{right}}\\)", meaning: "standard reduction potential of the cathode, written on the right" },
          { symbol: "\\(E^{\\circ}_{\\text{left}}\\)", meaning: "standard reduction potential of the anode, written on the left" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the standard emf of the cell Sn(s) | Sn²⁺ (1 M) ‖ Ag⁺ (1 M) | Ag(s). (\\(E^{\\circ}_{\\text{Sn}^{2+}/\\text{Sn}} = -0.14\\) V, \\(E^{\\circ}_{\\text{Ag}^{+}/\\text{Ag}} = +0.80\\) V)",
        steps: [
          "Given: left (anode) Sn, \\(E^{\\circ} = -0.14\\) V; right (cathode) Ag, \\(E^{\\circ} = +0.80\\) V.",
          "Formula: \\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{right}} - E^{\\circ}_{\\text{left}}\\).",
          "Substitution: \\(E^{\\circ}_{\\text{cell}} = 0.80 - (-0.14)\\) V.",
          "Answer: \\(E^{\\circ}_{\\text{cell}} = 0.94\\) V. It is positive, so tin reduces Ag⁺ ions on its own.",
        ],
        answer: "0.94 V",
      },
      selfCheckExample: {
        prompt: "A cell is built from a magnesium half-cell (\\(E^{\\circ} = -2.36\\) V) and a lead half-cell (\\(E^{\\circ} = -0.13\\) V). Which is the anode, and what is the standard emf?",
        steps: [
          "Magnesium has the more negative reduction potential, so magnesium is oxidised: Mg is the anode.",
          "\\(E^{\\circ}_{\\text{cell}} = -0.13 - (-2.36) = 2.23\\) V.",
        ],
        answer: "Anode: Mg; \\(E^{\\circ}_{\\text{cell}} = 2.23\\) V",
      },
      practiceSet: [
        { prompt: "In the cell Fe(s) | Fe²⁺(aq) ‖ Cu²⁺(aq) | Cu(s), which electrode is the anode?", answer: "Iron, the electrode written on the left" },
        { prompt: "A voltmeter reads a cell while it lights a bulb. Is the reading more or less than the cell's emf?", answer: "Less: the emf is the value when no current is drawn" },
        { prompt: "Of Pb (−0.13 V) and Ag (+0.80 V), which metal is the stronger reducing agent?", answer: "Lead, because its reduction potential is more negative" },
      ],
      pyqExampleId: "ddb84bd8-1016-47b2-a110-4b00daf3971c",
      traps: [
        {
          title: "Picking \"cell potential\" for the no-current value",
          body: "Cell potential is the general name. When the question says NO current is drawn, the word it wants is cell emf (electromotive force).",
        },
        {
          title: "Adding the two potentials",
          body: "The emf is a difference, right minus left. Adding the two reduction potentials gives a wrong value and a wrong sign.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacec-opposingvoltage",
      name: "A Daniell cell against an outside voltage",
      intuition:
        "Think of the cell's 1.1 V as a push and the outside source as a push the other way. If the outside push is weaker, the cell wins and works as usual. If the two are equal, nothing moves. If the outside push is stronger, it drives the reaction backwards, and the cell is now using electricity instead of making it.",
      definition:
        "- The Daniell cell, \\(\\text{Zn(s)} + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu(s)}\\), has a potential of 1.1 V when both ions are at 1 M.\n" +
        "- An outside potential \\(E_{\\text{ext}}\\) is applied AGAINST the cell.\n" +
        "- **\\(E_{\\text{ext}}\\) below 1.1 V:** electrons flow from the Zn rod to the Cu rod, so current flows from Cu to Zn. Zinc dissolves at the anode; copper is deposited at the cathode.\n" +
        "- **\\(E_{\\text{ext}}\\) equal to 1.1 V:** no electrons flow, no current, and no chemical reaction.\n" +
        "- **\\(E_{\\text{ext}}\\) above 1.1 V:** the reaction runs backwards. Electrons flow from Cu to Zn, so current flows from Zn to Cu. Zinc is deposited at the zinc electrode and copper dissolves at the copper electrode. The device now works as an **electrolytic cell**.",
      table: {
        columns: ["Outside potential", "Electron flow (outer wire)", "At the electrodes"],
        rows: [
          { cells: ["Less than 1.1 V", "Zn to Cu", "Zn dissolves, Cu is deposited"] },
          { cells: ["Exactly 1.1 V", "None", "No reaction at all"] },
          {
            cells: ["More than 1.1 V", "Cu to Zn", "Zn is deposited, Cu dissolves: an electrolytic cell"],
            noteAmber: "Board 2026 asked this case in three 1-mark parts: current direction, zinc deposited or dissolved, and the type of cell.",
          },
        ],
      },
      practiceSet: [
        { prompt: "An opposing potential of 0.8 V is applied to a Daniell cell of 1.1 V. Does zinc dissolve or get deposited?", answer: "Zinc dissolves: the cell still works as a galvanic cell" },
        { prompt: "An opposing potential exactly equal to its emf is applied to a cell. How much current flows?", answer: "None, and no reaction takes place" },
        { prompt: "The cell Cu | Cu²⁺ ‖ Ag⁺ | Ag has an emf of 0.46 V. An opposing 0.6 V is applied. Which metal is now deposited?", answer: "Copper is deposited and silver dissolves, because the reaction is driven backwards" },
      ],
      pyqExampleId: "7c6e159b-fe67-415c-a277-99158e50afa1",
      traps: [
        {
          title: "Mixing up electron flow and current",
          body: "Current is taken to flow OPPOSITE to the electrons. When electrons go from Cu to Zn, the current goes from Zn to Cu. Give both if the question is unclear, and label which is which.",
        },
        {
          title: "Still calling it a galvanic cell",
          body: "Once the outside potential is larger, electrical energy drives a non-spontaneous reaction. That is an electrolytic cell, and the mark goes only to that name.",
        },
      ],
    },
  ],
};
