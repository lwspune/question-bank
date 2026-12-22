import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_GALVANIC_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells",
  title: "Galvanic Cells: The Daniell Cell and Cell Potential",
  oneLineDefinition:
    "A galvanic cell turns the energy of a spontaneous redox reaction into electricity: oxidation at the anode, reduction at the cathode, a salt bridge between the two half-cells, and a cell potential equal to the cathode's reduction potential minus the anode's.",
  whyItMatters:
    "4 questions: three from 2023 and one from 2025. The 2023 paper asked the functions of the salt bridge, a labelled diagram of an electrochemical cell with its structure and reactions, and a blank on the potential of the standard hydrogen electrode. The 2025 paper asked a true or false on whether the cell potential is the sum of the two electrode potentials.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcec-daniell",
      name: "Structure of the Daniell cell and the salt bridge",
      intuition:
        "Zinc loses electrons more readily than copper. Keep the two metals in separate beakers, join them by a wire, and the electrons are forced to travel through the wire: that flow is the current. The salt bridge lets ions move between the beakers so that neither solution builds up a charge and stops the flow.",
      definition:
        "- **Left half-cell (anode, negative):** a zinc rod dipped in ZnSO₄ solution. Oxidation: \\(\\text{Zn(s)} \\rightarrow \\text{Zn}^{2+}(aq) + 2e^-\\).\n" +
        "- **Right half-cell (cathode, positive):** a copper rod dipped in CuSO₄ solution. Reduction: \\(\\text{Cu}^{2+}(aq) + 2e^- \\rightarrow \\text{Cu(s)}\\).\n" +
        "- **Cell reaction:** \\(\\text{Zn(s)} + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu(s)}\\), with a potential of 1.1 V when both ions are at 1 M.\n" +
        "- **Cell representation:** Zn(s) | Zn²⁺(aq) ‖ Cu²⁺(aq) | Cu(s). The single line is a metal and its solution; the double line is the salt bridge.\n" +
        "- **Salt bridge:** an inverted U-tube filled with KCl or KNO₃ set in agar jelly. It joins the two solutions so ions can move, which completes the circuit, and it keeps both solutions electrically neutral so the current keeps flowing.\n" +
        "- In the outer wire electrons flow from zinc to copper; the current is taken to flow the other way.",
      table: {
        columns: ["Part", "What it is", "What happens there"],
        rows: [
          { cells: ["Anode (−)", "Zn rod in ZnSO₄", "Zn is oxidised; the rod slowly wears away"] },
          { cells: ["Cathode (+)", "Cu rod in CuSO₄", "Cu²⁺ is reduced; copper builds up on the rod"] },
          {
            cells: ["Salt bridge", "KCl or KNO₃ in agar, in a U-tube", "Ions move through it; both solutions stay neutral"],
            noteAmber: "Board 2023 asked the functions of the salt bridge: give at least two.",
          },
          { cells: ["Outer circuit", "Wire through a voltmeter", "Electrons travel from Zn to Cu"] },
        ],
      },
      practiceSet: [
        { prompt: "In the cell Ni | Ni²⁺ ‖ Ag⁺ | Ag, which metal is oxidised?", answer: "Nickel, the electrode written on the left" },
        { prompt: "What happens to the concentration of Cu²⁺ in a Daniell cell as it works?", answer: "It falls, because Cu²⁺ ions are reduced to copper at the cathode" },
        { prompt: "What does the double vertical line stand for in a cell representation?", answer: "The salt bridge" },
        { prompt: "Why does a Daniell cell stop working if the salt bridge is taken out?", answer: "The circuit is broken and charge builds up in each solution, so electrons stop flowing" },
      ],
      pyqExampleId: "a7c0c5ba-4a44-42e2-905e-ec3c9d943a2f",
      traps: [
        {
          title: "Leaving out the labels",
          body: "A question that says \"draw the labelled diagram\" gives marks for the labels: Zn anode (−), ZnSO₄, salt bridge, Cu cathode (+), CuSO₄, voltmeter and the direction of electron flow. A bare sketch loses them.",
        },
        {
          title: "Naming the solution as the electrode",
          body: "The cathode is the copper ROD where reduction happens, not the CuSO₄ solution. Name the metal for each electrode.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcec-cellpotential",
      name: "Cell potential from electrode potentials",
      intuition:
        "Every half-cell pulls on electrons with some strength, measured as its reduction potential. The cell potential is the tug of war between the two: how much harder the cathode pulls than the anode. So the two potentials are subtracted, never added.",
      definition:
        "- An electrode potential is quoted as a **reduction potential**, measured against the **standard hydrogen electrode**, which is given a potential of zero (0.00 V) at all temperatures.\n" +
        "- Standard conditions: every ion at 1 M, every gas at 1 bar, 298 K.\n" +
        "- \\(E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}} = E_{\\text{right}} - E_{\\text{left}}\\), with both values as reduction potentials.\n" +
        "- A positive \\(E^{\\circ}_{\\text{cell}}\\) means the reaction runs on its own as written.\n" +
        "- A more negative reduction potential means the metal is oxidised more easily (a stronger reducing agent), so it becomes the anode.",
      formula: {
        label: "Standard cell potential",
        latex: "E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}",
        symbols: [
          { symbol: "\\(E^{\\circ}_{\\text{cathode}}\\)", meaning: "standard reduction potential of the right-hand electrode" },
          { symbol: "\\(E^{\\circ}_{\\text{anode}}\\)", meaning: "standard reduction potential of the left-hand electrode" },
        ],
      },
      authoredExample: {
        prompt: "Find the standard potential of the cell Fe | Fe²⁺ (1 M) ‖ Ag⁺ (1 M) | Ag. (\\(E^{\\circ}_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\) V, \\(E^{\\circ}_{\\text{Ag}^{+}/\\text{Ag}} = +0.80\\) V)",
        steps: [
          "Given: anode (left) Fe, \\(E^{\\circ} = -0.44\\) V; cathode (right) Ag, \\(E^{\\circ} = +0.80\\) V.",
          "Formula: \\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}\\).",
          "Substitution: \\(E^{\\circ}_{\\text{cell}} = 0.80 - (-0.44)\\) V.",
          "\\(E^{\\circ}_{\\text{cell}} = 1.24\\) V. It is positive, so iron reduces Ag⁺ on its own.",
        ],
        answer: "1.24 V",
      },
      selfCheckExample: {
        prompt: "A cell is made of an aluminium half-cell (\\(E^{\\circ} = -1.66\\) V) and a nickel half-cell (\\(E^{\\circ} = -0.25\\) V). Name the anode and find \\(E^{\\circ}_{\\text{cell}}\\).",
        steps: [
          "Aluminium has the more negative potential, so it is oxidised: Al is the anode.",
          "\\(E^{\\circ}_{\\text{cell}} = -0.25 - (-1.66) = 1.41\\) V.",
        ],
        answer: "Anode: Al; \\(E^{\\circ}_{\\text{cell}} = 1.41\\) V",
      },
      practiceSet: [
        { prompt: "Which electrode is used as the reference for all standard electrode potentials?", answer: "The standard hydrogen electrode" },
        { prompt: "A cell reaction as written has \\(E^{\\circ}_{\\text{cell}} = -0.30\\) V. Does it run on its own?", answer: "No. A negative cell potential means the reaction as written is not spontaneous" },
        { prompt: "Of Zn (−0.76 V) and Cu (+0.34 V), which is the stronger reducing agent?", answer: "Zinc, because its reduction potential is more negative" },
      ],
      pyqExampleId: "12c7f16a-433c-4cd7-9fc0-067e9daf1ffe",
      traps: [
        {
          title: "Adding the two potentials",
          body: "The cell potential is a DIFFERENCE: cathode minus anode. Adding them is the mistake a true or false item tests, so say \"False\" and give \\(E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}}\\).",
        },
        {
          title: "Multiplying E° with the equation",
          body: "Doubling a half-reaction to balance electrons does NOT double its electrode potential. E° stays the same, whatever the coefficients.",
        },
      ],
    },
  ],
};
