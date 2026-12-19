import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_GALVANIC_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells",
  title: "Galvanic Cells: Daniell Cell, EMF and Electrode Potentials",
  oneLineDefinition:
    "A galvanic cell such as the Daniell cell has an anode where oxidation happens, a cathode where reduction happens and a salt bridge between them; its emf is E°cathode − E°anode, and a more negative reduction potential means a stronger reducing agent.",
  whyItMatters:
    "6 questions: two each from 2023 and 2026 and one each from 2024 and 2025. Short answers ask the structure of an electrochemical cell (2023) and the function of the salt bridge (2026). The MCQs ask which electrode of the Daniell cell is the cathode (2024), the emf of a zinc and iron cell (2025), and which metal is the strongest reducing agent from four reduction potentials (the same question in 2023 and 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcec-daniell",
      name: "The Daniell cell and the salt bridge",
      intuition:
        "Zinc gives up electrons more easily than copper. Put zinc in one beaker and copper in another, join them by a wire, and electrons run from zinc to copper. The salt bridge lets ions drift between the beakers so neither side builds up charge.",
      definition:
        "- **Anode (negative):** zinc rod in ZnSO₄ solution; oxidation: \\(\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-\\).\n" +
        "- **Cathode (positive):** copper rod in CuSO₄ solution; reduction: \\(\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}\\).\n" +
        "- **Cell reaction:** \\(\\text{Zn} + \\text{Cu}^{2+} \\rightarrow \\text{Zn}^{2+} + \\text{Cu}\\); \\(E^{\\circ}_{\\text{cell}} = 1.1\\) V.\n" +
        "- **Cell notation:** anode on the left, cathode on the right, \\(\\|\\) for the salt bridge: Zn | Zn²⁺ ‖ Cu²⁺ | Cu.\n" +
        "- **Salt bridge:** an inverted U-tube of KCl or KNO₃ in agar-agar jelly. It completes the circuit by letting ions move, keeps both solutions electrically neutral so the current keeps flowing, and stops the two solutions mixing.\n" +
        "- Electrons flow in the outer wire from anode to cathode.",
      table: {
        columns: ["Part", "Daniell cell", "What happens"],
        rows: [
          { cells: ["Anode", "Zn in ZnSO₄", "Oxidation; electrode loses mass"] },
          { cells: ["Cathode", "Cu in CuSO₄", "Reduction; copper deposits"] },
          { cells: ["Salt bridge", "KCl or KNO₃ in agar", "Ions move; solutions stay neutral"], noteAmber: "Board 2026 asked the function of the salt bridge." },
          { cells: ["Outer circuit", "Wire with voltmeter", "Electrons flow Zn to Cu"] },
        ],
      },
      practiceSet: [
        { prompt: "In the cell Mg | Mg²⁺ ‖ Ag⁺ | Ag, which electrode is the anode?", answer: "Magnesium (written on the left)" },
        { prompt: "Name the electrolyte used in a salt bridge.", answer: "KCl or KNO₃ in agar-agar jelly" },
        { prompt: "What happens to the copper electrode's mass in a working Daniell cell?", answer: "It increases: copper is deposited on it" },
      ],
      pyqExampleId: "7248a0ee-131a-4ba7-806c-35e487fc5928",
      traps: [
        {
          title: "The solution as the cathode",
          body: "The cathode is the METAL electrode where reduction occurs (Cu), not the solution it dips in (CuSO₄).",
        },
        {
          title: "Cathode on the left",
          body: "In cell notation the ANODE is written on the left and the cathode on the right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcec-emf",
      name: "EMF of a cell from standard electrode potentials",
      intuition:
        "Each half-cell has a reduction potential, a measure of how strongly it pulls electrons. The cell's emf is how much harder the cathode pulls than the anode.",
      definition:
        "- Standard electrode potentials are written as **reduction potentials**, measured against the standard hydrogen electrode (0.00 V) at 298 K, 1 M and 1 bar.\n" +
        "- \\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}} = E^{\\circ}_{\\text{right}} - E^{\\circ}_{\\text{left}}\\).\n" +
        "- A positive \\(E^{\\circ}_{\\text{cell}}\\) means the cell reaction is spontaneous as written.\n" +
        "- When all ions are at 1 M, the emf equals \\(E^{\\circ}_{\\text{cell}}\\).",
      formula: {
        label: "Standard emf of a cell",
        latex: "E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}",
      },
      authoredExample: {
        prompt: "Find the standard emf of the cell Mg | Mg²⁺ (1 M) ‖ Cu²⁺ (1 M) | Cu. (\\(E^{\\circ}_{\\text{Mg}^{2+}|\\text{Mg}} = -2.37\\) V, \\(E^{\\circ}_{\\text{Cu}^{2+}|\\text{Cu}} = +0.34\\) V)",
        steps: [
          "Anode (left): Mg; cathode (right): Cu.",
          "\\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}} = 0.34 - (-2.37)\\).",
          "\\(E^{\\circ}_{\\text{cell}} = 2.71\\) V.",
        ],
        answer: "2.71 V",
      },
      selfCheckExample: {
        prompt: "Find \\(E^{\\circ}_{\\text{cell}}\\) for Cu | Cu²⁺ ‖ Ag⁺ | Ag. (\\(E^{\\circ}_{\\text{Cu}} = +0.34\\) V, \\(E^{\\circ}_{\\text{Ag}} = +0.80\\) V)",
        steps: ["\\(0.80 - 0.34\\)."],
        answer: "0.46 V",
      },
      practiceSet: [
        { prompt: "What is the standard electrode potential of the standard hydrogen electrode?", answer: "0.00 V" },
        { prompt: "A cell has \\(E^{\\circ}_{\\text{cell}} = -0.5\\) V as written. Is the reaction spontaneous?", answer: "No: a negative emf means it is not spontaneous as written" },
      ],
      pyqExampleId: "50ae2486-392a-4498-8198-8b529a51e3b6",
      traps: [
        {
          title: "Adding the two potentials",
          body: "Subtract: cathode minus anode. Adding −0.44 and −0.76 gives a meaningless −1.20 V, a common wrong option.",
        },
        {
          title: "Changing the sign of E° when doubling the reaction",
          body: "Electrode potentials are intensive: multiplying a half-reaction by 2 does NOT change E°.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcec-series",
      name: "Electrochemical series and reducing power",
      intuition:
        "A metal with a very negative reduction potential hates being reduced, which means it loves being oxidised: it gives electrons away easily. A good electron-giver is a strong reducing agent.",
      definition:
        "- The **electrochemical series** lists electrodes in order of their standard reduction potentials.\n" +
        "- **More negative E°:** loses electrons more easily, stronger **reducing** agent (Li −3.05 V is the strongest).\n" +
        "- **More positive E°:** gains electrons more easily, stronger **oxidising** agent (F₂ +2.87 V is the strongest).\n" +
        "- A metal with a lower E° displaces a metal with a higher E° from its salt solution (zinc displaces copper).",
      table: {
        columns: ["Electrode", "E° (V)", "Behaviour"],
        rows: [
          { cells: ["Li⁺ | Li", "−3.05", "Strongest reducing agent"] },
          { cells: ["Zn²⁺ | Zn", "−0.76", "Reduces Cu²⁺ to Cu"] },
          { cells: ["H⁺ | H₂", "0.00", "Reference electrode"] },
          { cells: ["Cu²⁺ | Cu", "+0.34", "Weaker reducing agent than Zn"] },
          { cells: ["F₂ | F⁻", "+2.87", "Strongest oxidising agent"] },
        ],
      },
      practiceSet: [
        { prompt: "Four metals have E° values −2.37, −0.76, +0.34 and +0.80 V. Which is the best oxidising agent in its ionic form?", answer: "The one with +0.80 V (its ion is reduced most easily)" },
        { prompt: "Can copper displace zinc from ZnSO₄ solution?", answer: "No: copper's E° is higher, so it cannot reduce Zn²⁺" },
      ],
      pyqExampleId: "d061e5c1-193f-4804-80f2-79731ab55f4c",
      traps: [
        {
          title: "Most positive means best reducer",
          body: "The MOST NEGATIVE reduction potential marks the strongest reducing agent. Most positive marks the strongest oxidising agent.",
        },
      ],
    },
  ],
};
