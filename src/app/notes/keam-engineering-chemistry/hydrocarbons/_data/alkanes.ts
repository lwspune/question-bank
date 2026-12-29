import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HC_ALKANES_NOTE: SubtopicNote = {
  subtopicName: "Alkanes",
  title: "Alkanes",
  oneLineDefinition:
    "Making alkanes by Kolbe and Wurtz, and their halogenation, combustion and boiling points.",
  whyItMatters:
    "20 questions: 11 from KEAM Pharmacy and 9 from KEAM Engineering (5 from 2025). Kolbe's electrolysis alone gives four.",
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
        "- \\(\\mathrm{CH_2}\\) as empirical formula: alkene or cycloalkane, \\(\\mathrm{C_nH_{2n}}\\).\n" +
        "- Reforming: n-hexane at 773 K and 10 to 20 atm over \\(\\mathrm{Cr_2O_3}\\), \\(\\mathrm{V_2O_5}\\) or \\(\\mathrm{Mo_2O_3}\\) gives benzene.\n" +
        "- Cracking: a long alkane breaks on heating. Dodecane at 973 K gives heptane and pentene.\n" +
        "- Names: \\(\\mathrm{C_{12}H_{26}}\\) dodecane, \\(\\mathrm{C_{20}H_{42}}\\) eicosane.",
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
    {
      kind: "formula" as const,
      slug: "kechc-conform",
      name: "Conformations of alkanes",
      intuition:
        "A C-C single bond can turn, so one molecule has many shapes. A double bond cannot turn.",
      definition:
        "- Shapes that change into each other by rotation about a single bond are conformers, or rotamers.\n" +
        "- Ethane: staggered (most stable) and eclipsed (least stable). The difference is about 12.5 kJ/mol.\n" +
        "- Butane: anti is the most stable staggered form.\n" +
        "- Ethene has no conformers: its \\(\\pi\\) bond stops the rotation. This gives cis and trans isomers in but-2-ene.",
      formula: {
        label: "Stability",
        latex: "\\text{staggered}>\\text{eclipsed}",
      },
      authoredExample: {
        prompt: "Can propane show conformations?",
        steps: [
          "It has C-C single bonds.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Are cis-but-2-ene and trans-but-2-ene conformers?",
        steps: [
          "A \\(\\pi\\) bond must break to change one into the other.",
        ],
        answer: "No, geometrical isomers",
      },
      practiceSet: [
        { prompt: "More stable form of ethane?", answer: "staggered" },
        { prompt: "Can ethyne show conformations?", answer: "no" },
        { prompt: "Another name for conformers?", answer: "rotamers" },
        { prompt: "Most stable form of butane?", answer: "anti" },
      ],
      pyqExampleId: "8f815ca5-5dc3-41e3-bbe7-8dbd2b5e0dfd",
      traps: [
        {
          title: "Conformers are not separate compounds",
          body: "They change into each other all the time at room temperature. They cannot be put in two bottles.",
        },
        {
          title: "Look for a single bond between carbons",
          body: "A compound whose only C-C link is double or triple has no conformers.",
        },
      ],
    },
  ],
};
