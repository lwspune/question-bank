import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EC_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Cells, EMF and the Nernst Equation",
  title: "Cells, EMF and the Nernst Equation",
  oneLineDefinition:
    "Which electrode is which, whether a cell works, and how concentration changes its voltage.",
  whyItMatters:
    "6 questions: 3 EASY and 3 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccec-galvanic",
      name: "Galvanic and fuel cells",
      intuition:
        "Oxidation leaves electrons behind on one plate. They run through the wire to the other plate, where reduction uses them.",
      definition:
        "- **Anode**: oxidation, **negative** in a galvanic cell. **Cathode**: reduction, **positive**.\n" +
        "- Electrons flow from anode to cathode. **Current** flows from cathode to anode.\n" +
        "- Salt bridge: completes the circuit and keeps both solutions neutral.\n" +
        "- In an **electrolytic** cell the signs are reversed: anode positive.\n" +
        "- **Fuel cell**: \\(\\mathrm{2H_2}+\\mathrm{O_2}\\rightarrow \\mathrm{2H_2O}\\), electrodes with finely divided **Pt or Pd** as catalyst, KOH as electrolyte.",
      visualizationSlug: "imat-galvanic-cell",
      formula: {
        label: "In the wire",
        latex: "\\text{electrons: anode}\\to\\text{cathode};\\quad\\text{current: cathode}\\to\\text{anode}",
      },
      authoredExample: {
        prompt: "In a Zn and Ag cell, silver is deposited. Name the anode and the positive terminal.",
        steps: [
          "Silver ions are reduced, so silver is the cathode.",
          "The cathode is positive.",
        ],
        answer: "Anode: zinc. Positive terminal: silver",
      },
      selfCheckExample: {
        prompt: "In the electrolysis of molten NaCl, what is the sign of the electrode where sodium forms?",
        steps: [
          "Sodium ions are reduced at the cathode, joined to the negative pole.",
        ],
        answer: "Negative",
      },
      practiceSet: [
        { prompt: "Oxidation takes place at which electrode?", answer: "anode" },
        { prompt: "Product of a hydrogen fuel cell?", answer: "water" },
        { prompt: "Part that keeps the solutions neutral?", answer: "salt bridge" },
        { prompt: "Sign of the anode in a galvanic cell?", answer: "negative" },
      ],
      pyqExampleId: "8a44f833-2f0b-4eb3-a504-cc8d33fbf2c9",
      traps: [
        {
          title: "(b) and (d) cannot both be true",
          body: "One says that the anode is positive, the other that the cathode is. So drop every option that has both.",
        },
        {
          title: "Current and electrons",
          body: "They go in opposite directions. The question said current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccec-emf",
      name: "EMF and Gibbs energy",
      intuition:
        "A cell works by itself only if its voltage comes out positive. The Gibbs energy then comes out negative.",
      definition:
        "- \\(E^\\circ_{cell}=E^\\circ_{cathode}-E^\\circ_{anode}\\), both as **reduction** potentials.\n" +
        "- \\(\\Delta G^\\circ=-nFE^\\circ_{cell}=-2.303RT\\log K\\).\n" +
        "- **Spontaneous**: \\(E_{cell}>0\\), \\(\\Delta G<0\\). At equilibrium both are 0.\n" +
        "- \\(E^\\circ\\) is **intensive**: do not multiply it by the coefficient.\n" +
        "- Lower reduction potential: stronger reducing agent.",
      formula: {
        label: "Standard emf",
        latex: "E^\\circ_{cell}=E^\\circ_{cathode}-E^\\circ_{anode}",
      },
      authoredExample: {
        prompt: "\\(E^\\circ\\): \\(\\mathrm{Cu^{2+}/Cu}\\) \\(+0.34\\) V, \\(\\mathrm{Mg^{2+}/Mg}\\) \\(-2.37\\) V. Find \\(E^\\circ\\) and \\(\\Delta G^\\circ\\) of the Mg-Cu cell.",
        steps: [
          "\\(0.34+2.37=2.71\\) V.",
          "\\(-2\\times96500\\times2.71\\) J.",
        ],
        answer: "2.71 V and −523 kJ",
      },
      selfCheckExample: {
        prompt: "\\(E^\\circ\\): \\(\\mathrm{Sn^{4+}/Sn^{2+}}\\) \\(+0.15\\) V, \\(\\mathrm{Fe^{3+}/Fe^{2+}}\\) \\(+0.77\\) V. Can \\(\\mathrm{Fe^{3+}}\\) oxidise \\(\\mathrm{Sn^{2+}}\\)?",
        steps: [
          "\\(0.77-0.15=+0.62\\) V.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Sign of ΔG for a working cell?", answer: "negative" },
        { prompt: "Emf at equilibrium?", answer: "0" },
        { prompt: "Emf negative: does the reverse reaction go by itself?", answer: "yes" },
        { prompt: "n for the zinc and copper cell?", answer: "2" },
      ],
      pyqExampleId: "42bd4d14-79b4-4128-89bf-6f85bca403b5",
      traps: [
        {
          title: "Doubling 1.51",
          body: "The half-reaction is written twice, but \\(E^\\circ\\) stays 1.51 V. Only the electrons are multiplied.",
        },
        {
          title: "Adding the potentials",
          body: "\\(-1.18+1.51=0.33\\) leads to options with 0.33 V. Subtract the anode: \\(-1.18-1.51=-2.69\\) V.",
        },
        {
          title: "Two parts in each option",
          body: "A negative emf goes with \"will not occur\". An option that has \\(-2.69\\) V and \"will occur\" fails.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccec-nernst",
      name: "Nernst equation",
      intuition:
        "More metal ions in solution push the reduction forward, so the electrode potential rises.",
      definition:
        "- \\(\\mathrm{M^{n+}}+\\mathrm{ne^-}\\rightarrow \\mathrm{M}\\): \\(E=E^\\circ+\\dfrac{0.059}n\\log[M^{n+}]\\) at 298 K.\n" +
        "- Tenfold more ions: \\(E\\) rises by \\(\\dfrac{0.059}n\\) V.\n" +
        "- Cell: \\(E_{cell}=E^\\circ_{cell}-\\dfrac{0.059}n\\log\\dfrac{[\\text{anode ion}]}{[\\text{cathode ion}]}\\) when both ions have the same charge.\n" +
        "- At equilibrium: \\(\\log K=\\dfrac{nE^\\circ_{cell}}{0.059}\\).\n" +
        "- Hydrogen electrode: \\(E=-0.059\\,pH\\) at 1 bar.",
      formula: {
        label: "Single electrode, 298 K",
        latex: "E=E^\\circ+\\dfrac{0.059}n\\log[M^{n+}]",
      },
      authoredExample: {
        prompt: "Find \\(E\\) for \\(\\mathrm{Zn^{2+}}\\) (0.01 M)/Zn. \\(E^\\circ=-0.76\\) V.",
        steps: [
          "\\(\\dfrac{0.059}2\\times(-2)=-0.059\\).",
        ],
        answer: "−0.819 V",
      },
      selfCheckExample: {
        prompt: "Find the potential of a hydrogen electrode in a solution of pH 5 at 1 bar.",
        steps: [
          "\\(-0.059\\times5\\).",
        ],
        answer: "−0.295 V",
      },
      practiceSet: [
        { prompt: "log 0.001?", answer: "−3" },
        { prompt: "Silver ion diluted 10 times: change of E?", answer: "−0.059 V" },
        { prompt: "E when the ion is 1 M?", answer: "the standard value" },
        { prompt: "\\(n\\) for \\(\\mathrm{Al^{3+}/Al}\\)?", answer: "3" },
      ],
      pyqExampleId: "621fc3fa-0bca-464d-a00a-2f23d6a76202",
      traps: [
        {
          title: "Reading the powers",
          body: "0.1 M is the largest and 0.0001 M the smallest. Put the four in order first; no potential has to be worked out.",
        },
        {
          title: "Minus sign in the other form",
          body: "\\(E=E^\\circ-\\dfrac{0.059}n\\log\\dfrac1{[M^{n+}]}\\) has a minus, yet \\(E\\) still rises with concentration, since the ion is in the bottom.",
        },
      ],
    },
  ],
};
