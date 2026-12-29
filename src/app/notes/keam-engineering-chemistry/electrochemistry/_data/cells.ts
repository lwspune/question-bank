import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EC_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells and Nernst Equation",
  title: "Galvanic Cells and Nernst Equation",
  oneLineDefinition:
    "How a cell works, the electrochemical series, cell potential at any concentration, and Gibbs energy.",
  whyItMatters:
    "11 questions: 3 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2025). The Nernst equation is asked three times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecec-daniell",
      name: "Daniell cell",
      intuition:
        "Zinc gives electrons more easily than copper. If the two are kept apart, the electrons must travel through the wire, and this is the current.",
      definition:
        "- \\(\\mathrm{Zn}+\\mathrm{Cu^{2+}}\\rightarrow \\mathrm{Zn^{2+}}+\\mathrm{Cu}\\), \\(E^\\circ=1.10\\) V.\n" +
        "- **Anode** (negative): oxidation, zinc. **Cathode** (positive): reduction, copper.\n" +
        "- Electrons flow from zinc to copper. The current flows from copper to zinc.\n" +
        "- Cations move towards the cathode, anions towards the anode.\n" +
        "- Written as \\(\\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}\\): anode on the left.\n" +
        "- An outside voltage above 1.10 V reverses the cell.",
      visualizationSlug: "imat-galvanic-cell",
      formula: {
        label: "Cell potential",
        latex: "E^\\circ_{cell}=E^\\circ_{cathode}-E^\\circ_{anode}",
      },
      authoredExample: {
        prompt: "Find \\(E^\\circ\\) for the cell \\(\\mathrm{Ni|Ni^{2+}||Ag^+|Ag}\\). \\(E^\\circ\\): Ni \\(-0.25\\) V, Ag \\(+0.80\\) V.",
        steps: [
          "Silver is the cathode: \\(0.80-(-0.25)\\).",
        ],
        answer: "1.05 V",
      },
      selfCheckExample: {
        prompt: "In the cell \\(\\mathrm{Mg|Mg^{2+}||Cu^{2+}|Cu}\\), which electrode loses mass?",
        steps: [
          "Mg is on the left, so it is the anode and dissolves.",
        ],
        answer: "Magnesium",
      },
      practiceSet: [
        { prompt: "Where does oxidation happen?", answer: "anode" },
        { prompt: "Sign of the anode in a galvanic cell?", answer: "negative" },
        { prompt: "Purpose of the salt bridge?", answer: "completes the circuit and keeps both sides neutral" },
        { prompt: "Electron flow in a Daniell cell?", answer: "zinc to copper" },
      ],
      pyqExampleId: "6eb93cf2-17fc-4ce2-8976-c8f46b412f76",
      traps: [
        {
          title: "Current and electrons",
          body: "They run in opposite directions. Statements with the two exchanged are false.",
        },
        {
          title: "Galvanic or electrolytic",
          body: "In a Daniell cell a chemical reaction makes electrical energy. The reverse describes electrolysis.",
        },
        {
          title: "Two true statements",
          body: "In one KEAM list \"cations move towards copper\" is also true. The key takes \"reduction occurs at the cathode\", which holds for every cell.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-series",
      name: "Electrochemical series",
      intuition:
        "The more positive the reduction potential, the more eagerly the substance takes electrons.",
      definition:
        "- Volts: \\(\\mathrm{F_2}\\) 2.87, \\(\\mathrm{Co^{3+}/Co^{2+}}\\) 1.81, \\(\\mathrm{MnO_4^-}\\) 1.51, \\(\\mathrm{Cl_2}\\) 1.36, \\(\\mathrm{MnO_2}\\) 1.23, \\(\\mathrm{Br_2}\\) 1.09, \\(\\mathrm{Ag^+}\\) 0.80, \\(\\mathrm{Cu^{2+}}\\) 0.34, \\(\\mathrm{H^+}\\) 0, \\(\\mathrm{Fe^{2+}}\\) \\(-0.44\\), \\(\\mathrm{Zn^{2+}}\\) \\(-0.76\\), \\(\\mathrm{Li^+}\\) \\(-3.05\\).\n" +
        "- Most positive: strongest **oxidising agent** (\\(\\mathrm{F_2}\\)).\n" +
        "- Most negative: strongest **reducing agent** (Li).\n" +
        "- A metal with negative \\(E^\\circ\\) gives \\(\\mathrm{H_2}\\) with dilute acid.",
      formula: {
        label: "Spontaneous when",
        latex: "E^\\circ_{cell}>0",
      },
      authoredExample: {
        prompt: "Can copper displace silver from silver nitrate solution?",
        steps: [
          "\\(E^\\circ=0.80-0.34=+0.46\\) V.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Arrange Zn, Cu and Li in increasing strength as reducing agents.",
        steps: [
          "The more negative potential is the stronger reducing agent.",
        ],
        answer: "Cu < Zn < Li",
      },
      practiceSet: [
        { prompt: "Strongest oxidising agent?", answer: "\\(\\mathrm{F_2}\\)" },
        { prompt: "Potential of the hydrogen electrode?", answer: "0 V" },
        { prompt: "Does copper give hydrogen with dilute HCl?", answer: "no" },
        { prompt: "Strongest reducing metal in water?", answer: "Li" },
      ],
      pyqExampleId: "a9a298b1-de0c-4c78-9167-97a5a2c3bcce",
      traps: [
        {
          title: "Top or bottom",
          body: "The answer depends on which way the table is printed. NCERT starts with \\(\\mathrm{F_2}\\); KEAM's key read a table with Li at the top. Think of the sign, not of the place.",
        },
        {
          title: "Cobalt is high but not highest",
          body: "\\(\\mathrm{Co^{3+}}\\) (1.81 V) is stronger than chlorine, but fluorine stays above it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-nernst",
      name: "Nernst equation",
      intuition:
        "The voltage of a cell changes with concentration. More product pulls it down, more reactant pushes it up.",
      definition:
        "- \\(E=E^\\circ-\\dfrac{0.059}n\\log Q\\) at 298 K.\n" +
        "- \\(Q=\\dfrac{[\\text{products}]}{[\\text{reactants}]}\\) with powers from the equation. Solids are left out.\n" +
        "- For \\(\\mathrm{M}+\\mathrm{2Ag^+}\\rightarrow \\mathrm{M^{2+}}+\\mathrm{2Ag}\\): \\(Q=\\dfrac{[M^{2+}]}{[Ag^+]^2}\\), \\(n=2\\).\n" +
        "- At equilibrium \\(E=0\\) and \\(E^\\circ=\\dfrac{0.059}n\\log K\\).",
      formula: {
        label: "Nernst equation at 298 K",
        latex: "E=E^\\circ-\\dfrac{0.059}n\\log Q",
      },
      authoredExample: {
        prompt: "Find \\(E\\) for \\(\\mathrm{Zn|Zn^{2+}(1\\,M)||Cu^{2+}(0.01\\,M)|Cu}\\). \\(E^\\circ=1.10\\) V, use 0.06.",
        steps: [
          "\\(Q=\\dfrac{1}{0.01}=100\\), \\(\\log Q=2\\), \\(n=2\\).",
          "\\(1.10-0.03\\times2\\).",
        ],
        answer: "1.04 V",
      },
      selfCheckExample: {
        prompt: "\\(E^\\circ=0.295\\) V for a cell with \\(n=2\\). Find \\(\\log K\\). Use 0.059.",
        steps: [
          "\\(\\dfrac{2\\times0.295}{0.059}\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "\\(Q=1\\): \\(E\\)?", answer: "\\(E^\\circ\\)" },
        { prompt: "\\(E\\) at equilibrium?", answer: "0" },
        { prompt: "Product ion raised 100 times, \\(n=2\\): change of \\(E\\)?", answer: "falls by 0.059 V" },
        { prompt: "\\(n\\) for \\(\\mathrm{Ni}+\\mathrm{2Ag^+}\\)?", answer: "2" },
      ],
      pyqExampleId: "7a3b7523-cede-4f52-ac16-995de4a0192f",
      traps: [
        {
          title: "Square of the silver ion",
          body: "Two \\(\\mathrm{Ag^+}\\) ions take part, so its concentration is squared. \\([Ag^+]=10^{-3}\\) becomes \\(10^{-6}\\).",
        },
        {
          title: "Sign of the log",
          body: "If the product ion is more dilute than the reactant ion, \\(\\log Q\\) is negative and \\(E\\) is above \\(E^\\circ\\). The value below \\(E^\\circ\\) is printed too.",
        },
        {
          title: "\\(n\\) in the denominator",
          body: "Divide 0.059 by the electrons that cancel in the balanced equation, not by the charge of one ion only.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-gibbs",
      name: "Cell potential and Gibbs energy",
      intuition:
        "The electrical work a cell can do equals the fall in its Gibbs energy.",
      definition:
        "- \\(\\Delta G^\\circ=-nFE^\\circ_{cell}\\).\n" +
        "- \\(n\\) is the total number of electrons in the balanced equation.\n" +
        "- \\(E^\\circ\\) is not multiplied when an equation is multiplied, but \\(\\Delta G^\\circ\\) is.\n" +
        "- \\(\\log K=\\dfrac{nE^\\circ_{cell}}{0.059}\\) at 298 K.",
      formula: {
        label: "Work of a cell",
        latex: "\\Delta G^\\circ=-nFE^\\circ",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta G^\\circ\\) for the Daniell cell, \\(E^\\circ=1.10\\) V. Take \\(F=96500\\) C/mol.",
        steps: [
          "\\(n=2\\): \\(-2\\times96500\\times1.10=-212300\\) J.",
        ],
        answer: "−212.3 kJ/mol",
      },
      selfCheckExample: {
        prompt: "\\(\\Delta G^\\circ=-193\\) kJ/mol and \\(n=2\\). Find \\(E^\\circ\\).",
        steps: [
          "\\(\\dfrac{193000}{2\\times96500}\\).",
        ],
        answer: "1.0 V",
      },
      practiceSet: [
        { prompt: "Sign of \\(\\Delta G^\\circ\\) for a working cell?", answer: "negative" },
        { prompt: "\\(n\\) for \\(\\mathrm{2Al}+\\mathrm{3Cu^{2+}}\\)?", answer: "6" },
        { prompt: "Equation doubled: \\(E^\\circ\\)?", answer: "unchanged" },
        { prompt: "Equation doubled: \\(\\Delta G^\\circ\\)?", answer: "doubled" },
      ],
      pyqExampleId: "97fd7e6d-3834-463f-b525-56eb65cd68f1",
      traps: [
        {
          title: "Electrons per atom",
          body: "Chromium loses 3 electrons, but two atoms take part, so \\(n=6\\).",
        },
        {
          title: "Potential multiplied",
          body: "Never multiply an electrode potential by the coefficient. Subtract the two values as they are.",
        },
      ],
    },
  ],
};
