import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_EC_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and the Nernst Equation",
  title: "Cells, EMF and the Nernst Equation",
  oneLineDefinition:
    "Use standard potentials to judge a reaction and to find its equilibrium constant.",
  whyItMatters:
    "2 questions. Both rest on the sign and size of the standard cell potential.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcec-eqk",
      name: "Equilibrium constant from cell potential",
      intuition:
        "A cell at equilibrium has no more push, so its potential is zero. The Nernst equation then gives K.",
      definition:
        "- At equilibrium \\(E_{cell}=0\\) and \\(Q=K\\).\n" +
        "- \\(E^\\circ_{cell}=\\dfrac{0.059}{\\,n}\\log K\\) at 298 K.\n" +
        "- \\(n\\) = electrons transferred in the **balanced** equation.\n" +
        "- \\(\\Delta G^\\circ=-nFE^\\circ\\).",
      visualizationSlug: "imat-galvanic-cell",
      formula: {
        label: "Standard potential and equilibrium constant",
        latex: "\\log K=\\dfrac{nE^\\circ}{0.059}",
      },
      authoredExample: {
        prompt: "A two electron cell has \\(E^\\circ=0.118\\) V. Find \\(K\\).",
        steps: [
          "\\(\\log K=\\dfrac{2\\times0.118}{0.059}=4\\).",
        ],
        answer: "\\(10^4\\)",
      },
      selfCheckExample: {
        prompt: "A one electron reaction has \\(K=10^3\\). Find \\(E^\\circ\\).",
        steps: [
          "\\(E^\\circ=0.059\\times3\\).",
        ],
        answer: "0.177 V",
      },
      practiceSet: [
        { prompt: "\\(E_{cell}\\) at equilibrium?", answer: "0" },
        { prompt: "\\(\\log K\\) when \\(E^\\circ=0.059\\) V and \\(n=3\\)?", answer: "3" },
        { prompt: "Sign of \\(E^\\circ\\) if \\(K>1\\)?", answer: "positive" },
        { prompt: "\\(n\\) for \\(\\mathrm{Zn}+\\mathrm{Cu^{2+}}\\rightarrow \\mathrm{Zn^{2+}}+\\mathrm{Cu}\\)?", answer: "2" },
      ],
      pyqExampleId: "1463bbf0-2b0b-4be8-8df8-b5f1ec9b38e5",
      traps: [
        {
          title: "n forgotten",
          body: "The number of electrons multiplies the potential. Taking it as one changes the power of ten.",
        },
        {
          title: "Log against number",
          body: "You first get \\(\\log K\\). Take the antilog to get \\(K\\).",
        },
        {
          title: "Wrong n from the equation",
          body: "Count the electrons from the balanced equation, not the charge of one ion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcec-feasible",
      name: "Feasibility of a redox reaction",
      intuition:
        "A reaction goes forward when the cell potential made from the two half reactions is positive.",
      definition:
        "- \\(E^\\circ_{cell}=E^\\circ_{cathode}-E^\\circ_{anode}\\) (both as reduction potentials).\n" +
        "- Positive: feasible. Negative: not feasible.\n" +
        "- A species with higher \\(E^\\circ\\) is a stronger **oxidant**.\n" +
        "- A metal with lower \\(E^\\circ\\) reduces the ion of one with higher \\(E^\\circ\\).",
      formula: {
        label: "Cell potential",
        latex: "E^\\circ_{cell}=E^\\circ_{red}-E^\\circ_{ox}",
      },
      authoredExample: {
        prompt: "Can \\(\\mathrm{Zn}\\) reduce \\(\\mathrm{Ni^{2+}}\\)? (\\(E^\\circ\\): Zn \\(-0.76\\), Ni \\(-0.25\\) V)",
        steps: [
          "\\(E^\\circ=-0.25-(-0.76)=0.51\\) V.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Can \\(\\mathrm{Cu}\\) reduce \\(\\mathrm{H^+}\\) to \\(\\mathrm{H_2}\\)? (\\(E^\\circ_{Cu}=+0.34\\) V)",
        steps: [
          "\\(E^\\circ=0-0.34\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Stronger oxidant: \\(E^\\circ=1.36\\) or \\(0.80\\) V?", answer: "1.36 V" },
        { prompt: "Sign of \\(\\Delta G^\\circ\\) if \\(E^\\circ>0\\)?", answer: "negative" },
        { prompt: "Is \\(E^\\circ\\) multiplied when the half reaction is doubled?", answer: "no" },
        { prompt: "Electrode where reduction occurs?", answer: "cathode" },
      ],
      pyqExampleId: "5190c0db-fc01-4e7f-b899-4b6dca171959",
      traps: [
        {
          title: "Oxidant and reductant swapped",
          body: "Decide which species loses electrons before subtracting.",
        },
        {
          title: "Very small negative",
          body: "Even a slightly negative potential means the reaction does not go as written.",
        },
        {
          title: "Difference the wrong way",
          body: "Subtract the potential of the species that is oxidised from that of the species that is reduced.",
        },
      ],
    },
  ],
};
