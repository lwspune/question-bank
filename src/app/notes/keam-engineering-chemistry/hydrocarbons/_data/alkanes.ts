import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HC_ALKANES_NOTE: SubtopicNote = {
  subtopicName: "Alkanes",
  title: "Alkanes",
  oneLineDefinition:
    "Making alkanes by Kolbe and Wurtz, and their halogenation, combustion and boiling points.",
  whyItMatters:
    "9 questions, 5 from 2025. Kolbe's electrolysis alone gives four.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kechc-kolbe",
      name: "Kolbe's electrolysis and Wurtz reaction",
      intuition:
        "Both methods join two equal alkyl groups. So they are good only for symmetrical alkanes with an even number of carbons.",
      definition:
        "- **Kolbe**: \\(\\mathrm{2RCOONa}+\\mathrm{2H_2O}\\rightarrow \\mathrm{R-R}+\\mathrm{2CO_2}+\\mathrm{H_2}+\\mathrm{2NaOH}\\) by electrolysis.\n" +
        "- **Anode**: the carboxylate ion loses an electron, then \\(\\mathrm{CO_2}\\), and two alkyl radicals join. Products: alkane and \\(\\mathrm{CO_2}\\).\n" +
        "- **Cathode**: hydrogen.\n" +
        "- Methane cannot be made in this way, and branching near the acid group lowers the yield.\n" +
        "- **Wurtz**: \\(\\mathrm{2RX}+\\mathrm{2Na}\\rightarrow \\mathrm{R-R}+\\mathrm{2NaX}\\) in **dry ether**.",
      formula: {
        label: "At the anode",
        latex: "2RCOO^-\\rightarrow R{-}R+2CO_2+2e^-",
      },
      authoredExample: {
        prompt: "Which alkane forms when potassium propanoate is electrolysed?",
        steps: [
          "The radical is ethyl, \\(\\mathrm{C_2H_5}\\). Two of them join.",
        ],
        answer: "n-Butane",
      },
      selfCheckExample: {
        prompt: "Two alkyl bromides, methyl and ethyl, react with sodium in dry ether. How many alkanes form?",
        steps: [
          "Methyl-methyl, ethyl-ethyl and methyl-ethyl.",
        ],
        answer: "3: ethane, butane and propane",
      },
      practiceSet: [
        { prompt: "Gas at the cathode in Kolbe's method?", answer: "hydrogen" },
        { prompt: "Wurtz product of ethyl bromide?", answer: "n-butane" },
        { prompt: "Solvent for the Wurtz reaction?", answer: "dry ether" },
        { prompt: "Alkane from sodium acetate?", answer: "ethane" },
      ],
      pyqExampleId: "c18a10bc-fde6-4434-b02a-2956682da265",
      traps: [
        {
          title: "Gains or loses",
          body: "At the anode the ion loses an electron. \"Accepts electrons\" is the false statement.",
        },
        {
          title: "Even number of carbons",
          body: "Two equal groups always give an even number. An alkane with three carbons needs two different groups and comes as a mixture.",
        },
        {
          title: "Hydrogen is at the other electrode",
          body: "An option pairs ethane with hydrogen. Hydrogen leaves at the cathode, not at the anode.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kechc-props",
      name: "Reactions and properties of alkanes",
      intuition:
        "Alkanes are held together by weak forces. Their size and shape decide when they melt and boil.",
      definition:
        "- Combustion: \\(\\mathrm{C_nH_{2n+2}}\\) needs \\(\\dfrac{3n+1}{2}\\) \\(\\mathrm{O_2}\\).\n" +
        "- Halogenation speed: \\(\\mathrm{F_2}>\\mathrm{Cl_2}>\\mathrm{Br_2}>\\mathrm{I_2}\\). Iodination is reversible, so \\(\\mathrm{HIO_3}\\) or \\(\\mathrm{HNO_3}\\) is added to destroy \\(\\mathrm{HI}\\).\n" +
        "- Boiling point rises with molar mass and falls with branching.\n" +
        "- Melting point is high for symmetrical molecules: neopentane melts at \\(-16.4\\)°C, far above pentane (\\(-130\\)°C).\n" +
        "- \\(\\mathrm{CH_2}\\) as empirical formula: alkene or cycloalkane, \\(\\mathrm{C_nH_{2n}}\\).",
      visualizationSlug: "cet-pentane-carbon-types",
      formula: {
        label: "Oxygen for any hydrocarbon",
        latex: "C_xH_y+\\left(x+\\dfrac y4\\right)O_2",
      },
      authoredExample: {
        prompt: "How many moles of \\(\\mathrm{O_2}\\) does one mole of pentane need?",
        steps: [
          "\\(n=5\\): \\(\\dfrac{3\\times5+1}{2}\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Which boils at the higher temperature: pentane or 2,2-dimethylpropane?",
        steps: [
          "Branching makes the molecule compact, with less contact.",
        ],
        answer: "Pentane",
      },
      practiceSet: [
        { prompt: "\\(\\mathrm{O_2}\\) for one mole of propane?", answer: "5" },
        { prompt: "Fastest halogenation: chlorine or bromine?", answer: "chlorine" },
        { prompt: "Molecular formula for \\(\\mathrm{CH_2}\\) and 42 g/mol?", answer: "\\(\\mathrm{C_3H_6}\\)" },
        { prompt: "Longer chain: boiling point?", answer: "higher" },
      ],
      pyqExampleId: "9e86612a-649e-439e-864f-02424d3c0d86",
      traps: [
        {
          title: "Same formula for melting and boiling",
          body: "Branching lowers the boiling point but a compact round molecule can melt at a higher temperature. The two answers can differ.",
        },
        {
          title: "Alkane for an empirical \\(\\mathrm{CH_2}\\)",
          body: "An alkane has two hydrogens more. With \\(\\mathrm{CH_2}\\) choose a ring or a double bond.",
        },
        {
          title: "Oxygen counted in atoms",
          body: "\\(3n+1\\) is the number of O atoms. Divide by 2 for molecules of \\(\\mathrm{O_2}\\).",
        },
      ],
    },
  ],
};
