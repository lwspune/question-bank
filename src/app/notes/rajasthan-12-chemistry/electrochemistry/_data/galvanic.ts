import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_EC_GALVANIC_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells",
  title: "Galvanic Cells: Cell Potential and the Hydrogen Electrode",
  oneLineDefinition:
    "In a galvanic cell a spontaneous redox reaction gives a current: the anode is oxidised, the cathode is reduced, and the cell potential is the cathode's reduction potential minus the anode's, each measured against the standard hydrogen electrode.",
  whyItMatters:
    "1 question, a 2023 MCQ on the potential of the Daniell cell when both ions are at unit concentration. The 2026 paper also asked the definitions of electrode potential and cell potential and a labelled diagram of the standard hydrogen electrode, inside two long answers kept on the conductance and electrolysis pages, so learn both concepts here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcec-cellemf",
      name: "Cell potential and the Daniell cell",
      intuition:
        "Two half-cells compete for electrons. The one with the higher reduction potential wins and becomes the cathode; the other gives its electrons away and becomes the anode. The cell potential tells you by how much the winner leads, so it is always a difference of two reduction potentials.",
      definition:
        "- **Galvanic cell:** a cell in which a spontaneous redox reaction produces electrical energy. Oxidation takes place at the anode (negative) and reduction at the cathode (positive).\n" +
        "- **Daniell cell:** a zinc rod in ZnSO₄ solution (anode) joined through a salt bridge to a copper rod in CuSO₄ solution (cathode). Cell reaction: \\(\\text{Zn(s)} + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu(s)}\\). With both ions at 1 M its potential is 1.1 V.\n" +
        "- **Cell potential:** the potential difference between the two electrodes of a galvanic cell, in volts. When no current is drawn from the cell it is called the **emf** of the cell.\n" +
        "- **Writing a cell:** anode on the left, cathode on the right, a single line between a metal and its solution and a double line for the salt bridge: Zn(s) | Zn²⁺(aq) ‖ Cu²⁺(aq) | Cu(s).\n" +
        "- When every concentration is unity the value is the **standard** cell potential, \\(E^\\circ_{cell}\\).",
      formula: {
        label: "Standard cell potential",
        latex: "E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode} = E^\\circ_{right} - E^\\circ_{left}",
        symbols: [
          { symbol: "\\(E^\\circ_{cathode}\\)", meaning: "standard reduction potential of the electrode where reduction happens" },
          { symbol: "\\(E^\\circ_{anode}\\)", meaning: "standard reduction potential of the electrode where oxidation happens" },
        ],
      },
      authoredExample: {
        prompt: "A cell is built from a magnesium electrode in a 1 M Mg²⁺ solution and a silver electrode in a 1 M Ag⁺ solution. Given E° of Mg²⁺/Mg = −2.37 V and of Ag⁺/Ag = 0.80 V, write the cell and find its standard potential.",
        steps: [
          "Given: \\(E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\) V, \\(E^\\circ_{\\text{Ag}^+/\\text{Ag}} = 0.80\\) V.",
          "Silver has the higher reduction potential, so silver is the cathode and magnesium the anode.",
          "Cell: Mg(s) | Mg²⁺(aq) ‖ Ag⁺(aq) | Ag(s).",
          "Formula: \\(E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}\\).",
          "Substitution: \\(E^\\circ_{cell} = 0.80 - (-2.37) = 3.17\\) V.",
        ],
        answer: "3.17 V, with silver as the cathode",
      },
      selfCheckExample: {
        prompt: "Find E°cell for Fe(s) | Fe²⁺(aq) ‖ Ag⁺(aq) | Ag(s), given E° of Fe²⁺/Fe = −0.44 V and of Ag⁺/Ag = 0.80 V.",
        steps: ["\\(E^\\circ_{cell} = E^\\circ_{right} - E^\\circ_{left} = 0.80 - (-0.44)\\)."],
        answer: "1.24 V",
      },
      practiceSet: [
        {
          prompt: "A cell is made of Ni²⁺/Ni (E° = −0.25 V) and Al³⁺/Al (E° = −1.66 V). Which metal is the anode, and what is E°cell?",
          answer: "Aluminium is the anode; E°cell = 1.41 V",
          method: "\\(E^\\circ_{cell} = -0.25 - (-1.66)\\)",
        },
        { prompt: "In a working Daniell cell, which rod gains mass?", answer: "The copper rod (cathode), because Cu²⁺ ions are reduced on it" },
        { prompt: "What is the cell potential called when no current is drawn from the cell?", answer: "The emf (electromotive force) of the cell" },
      ],
      pyqExampleId: "74cb2372-9f50-43fb-9d71-8a634078ec2a",
      traps: [
        {
          title: "Changing a sign twice",
          body: "Both values in the formula are reduction potentials. Subtract the anode's value from the cathode's once. A student who first flips the anode's sign and then also subtracts it gets a wrong cell potential.",
        },
        {
          title: "A negative answer for a working cell",
          body: "If E°cell comes out negative, the anode and cathode have been swapped. A galvanic cell written the right way round always has a positive E°cell.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcec-she",
      name: "Electrode potential and the standard hydrogen electrode",
      intuition:
        "A metal dipped in a solution of its own ions either sends a few ions into the solution or takes a few out of it, so a small charge separation builds up at the surface. That voltage cannot be measured on its own, so chemists agreed to call one electrode zero and measure every other electrode against it.",
      definition:
        "- **Electrode potential:** the potential difference that develops between an electrode and the electrolyte (a solution of its own ions) in contact with it.\n" +
        "- **Standard electrode potential E°:** the electrode potential when every species of the half-cell is at unit concentration. By IUPAC convention these are written as reduction potentials.\n" +
        "- The potential of a single half-cell cannot be measured; only the difference between two half-cells can.\n" +
        "- **Standard hydrogen electrode (SHE):** a platinum electrode coated with platinum black, dipped in an acid solution with H⁺ at 1 M, with pure hydrogen gas at 1 bar bubbled through it. It is written Pt(s) | H₂(g) | H⁺(aq).\n" +
        "- Its potential is taken as **zero at all temperatures**, for the reaction \\(\\text{H}^+(aq) + e^- \\rightarrow \\tfrac{1}{2}\\text{H}_2(g)\\).\n" +
        "- **Labelled diagram:** a glass tube bringing in H₂ gas (1 bar), the platinised platinum foil at its lower end, and the beaker of 1 M H⁺ solution around it.",
      formula: {
        label: "Measuring E° against the hydrogen electrode",
        latex: "E^\\circ_{cell} = E^\\circ_{right} - E^\\circ_{left}, \\qquad E^\\circ_{\\text{H}^+/\\text{H}_2} = 0\\ \\text{V}",
        symbols: [
          { symbol: "\\(E^\\circ_{\\text{H}^+/\\text{H}_2}\\)", meaning: "potential of the standard hydrogen electrode, zero by agreement" },
        ],
      },
      authoredExample: {
        prompt: "The cell Ni(s) | Ni²⁺(aq, 1 M) ‖ H⁺(aq, 1 M) | H₂(g, 1 bar) | Pt(s) has an emf of 0.25 V. Find the standard electrode potential of Ni²⁺/Ni.",
        steps: [
          "Given: \\(E^\\circ_{cell} = 0.25\\) V; the hydrogen electrode is on the right, so \\(E^\\circ_{right} = 0\\) V.",
          "Formula: \\(E^\\circ_{cell} = E^\\circ_{right} - E^\\circ_{left}\\).",
          "Substitution: \\(0.25 = 0 - E^\\circ_{\\text{Ni}^{2+}/\\text{Ni}}\\).",
          "\\(E^\\circ_{\\text{Ni}^{2+}/\\text{Ni}} = -0.25\\) V.",
        ],
        answer: "−0.25 V",
      },
      selfCheckExample: {
        prompt: "The cell Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M) ‖ Ag⁺(aq, 1 M) | Ag(s) reads 0.80 V. What is E° of Ag⁺/Ag?",
        steps: ["\\(0.80 = E^\\circ_{\\text{Ag}^+/\\text{Ag}} - 0\\)."],
        answer: "+0.80 V",
      },
      practiceSet: [
        { prompt: "At what pressure is hydrogen gas supplied in the standard hydrogen electrode?", answer: "1 bar" },
        { prompt: "What is the platinum of the standard hydrogen electrode coated with?", answer: "Platinum black (finely divided platinum)" },
        {
          prompt: "A metal has a negative standard electrode potential. Can H⁺ ions oxidise it?",
          answer: "Yes. A negative E° means the metal is a stronger reducing agent than hydrogen",
        },
      ],
      traps: [
        {
          title: "A definition with the solution left out",
          body: "Electrode potential is set up between the electrode and the solution of its own ions in contact with it. Writing only \"the potential of an electrode\" misses the point that earns the mark.",
        },
        {
          title: "Zero only at room temperature",
          body: "The hydrogen electrode is given zero potential at ALL temperatures, not just at 298 K. Name the platinum black, 1 bar H₂ and 1 M H⁺ as well when you describe it.",
        },
      ],
    },
  ],
};
