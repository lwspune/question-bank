import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_BOND_NOTE: SubtopicNote = {
  subtopicName: "Nature of C-X Bond",
  title: "The Carbon-Halogen Bond",
  oneLineDefinition:
    "Why the C-X bond is polar, how its length and strength change from fluorine to iodine, and how the hybridisation of the carbon (sp³ or sp²) sorts halides into classes.",
  whyItMatters:
    "1 question, from the 2026 paper: explain the nature of the C-X bond and give a compound with an sp³ C-X bond. The same ideas carry marks on the Chemical Reactions page every year from 2023 to 2026, where the paper asks why haloalkanes undergo nucleophilic substitution and why haloarenes resist it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcha-cx-bond",
      name: "Polarity, length, strength and hybridisation of the C-X bond",
      intuition:
        "Every halogen pulls electrons harder than carbon does. So in a C-X bond the shared pair sits closer to the halogen: the carbon is left a little positive, and that is the spot a nucleophile goes for. Going from fluorine to iodine the halogen atom grows, the bond stretches and gets weaker, and a weak bond is the easiest to break.",
      definition:
        "- **Polar bond:** halogens are more electronegative than carbon, so carbon carries a partial positive charge (δ+) and the halogen a partial negative charge (δ-): \\(\\text{C}^{\\delta+}\\text{-X}^{\\delta-}\\).\n" +
        "- **Size:** fluorine is the smallest halogen atom and iodine the largest, so the **bond length grows from C-F to C-I**.\n" +
        "- **Strength:** the **bond enthalpy falls from C-F to C-I**, so C-I breaks most easily and alkyl iodides react fastest.\n" +
        "- **Classes by hybridisation:** halogen on an **sp³ carbon**: alkyl halides (CH₃CH₂Br), allylic halides (CH₂=CHCH₂Cl) and benzylic halides (C₆H₅CH₂Cl). Halogen on an **sp² carbon**: vinylic halides (CH₂=CHCl) and aryl halides (C₆H₅Cl).\n" +
        "- An alkyl halide is primary, secondary or tertiary as the carbon holding X is joined to one, two or three other carbons.",
      table: {
        columns: ["Bond in CH₃-X", "Bond length (pm)", "Bond enthalpy (kJ/mol)", "Dipole moment (D)"],
        rows: [
          { cells: ["C-F", "139", "452", "1.847"] },
          { cells: ["C-Cl", "178", "351", "1.860"] },
          { cells: ["C-Br", "193", "293", "1.830"] },
          { cells: ["C-I", "214", "234", "1.636"] },
        ],
        caption: "Values from Table 6.2 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Of CH₃Cl and CH₃I, which has the longer C-X bond, and which one reacts faster with a nucleophile? Give the reason.",
        steps: [
          "Iodine is a bigger atom than chlorine, so the C-I bond (214 pm) is longer than the C-Cl bond (178 pm).",
          "A longer bond is weaker: C-I has the lower bond enthalpy (234 against 351 kJ/mol).",
          "The weaker bond breaks more easily, so iodide leaves faster.",
        ],
        answer: "CH₃I has the longer bond and reacts faster",
      },
      practiceSet: [
        { prompt: "Arrange C-Br, C-F and C-Cl in decreasing order of bond enthalpy.", answer: "C-F > C-Cl > C-Br" },
        { prompt: "State the hybridisation of the carbon carrying chlorine in vinyl chloride, CH₂=CHCl.", answer: "sp² (it is a vinylic halide)" },
        { prompt: "Is benzyl chloride, C₆H₅CH₂Cl, an sp³ or an sp² halide?", answer: "sp³: the Cl is on the CH₂ carbon next to the ring, not on the ring" },
      ],
      pyqExampleId: "5e436150-870a-48f6-9d04-ae259bafbd23",
      traps: [
        {
          title: "Taking the dipole moment from electronegativity alone",
          body: "Fluorine is the most electronegative halogen, but Table 6.2 gives the highest dipole moment to CH₃Cl (1.860 D), not CH₃F. Quote the table, do not guess the order.",
        },
        {
          title: "Calling allylic and benzylic halides sp²",
          body: "In allyl chloride and benzyl chloride the halogen sits on an sp³ CH₂ carbon next to the double bond or ring. Only vinylic and aryl halides have the halogen on an sp² carbon.",
        },
        {
          title: "Strongest bond, fastest reaction",
          body: "C-F is the strongest C-X bond, so alkyl fluorides are the slowest to react. The order of reactivity is R-I > R-Br > R-Cl > R-F, the reverse of bond strength.",
        },
      ],
    },
  ],
};
