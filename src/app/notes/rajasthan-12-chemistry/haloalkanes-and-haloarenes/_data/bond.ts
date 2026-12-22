import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_HA_BOND_NOTE: SubtopicNote = {
  subtopicName: "Nature of C-X Bond",
  title: "The C-X Bond: Polar, Longer and Weaker Down the Group",
  oneLineDefinition:
    "The carbon-halogen bond is polar because the halogen is more electronegative than carbon, and as the halogen atom grows from F to I the bond gets longer and its bond enthalpy falls.",
  whyItMatters:
    "1 question: a 2026 MCQ asked which of the four methyl halides has the largest carbon-halogen bond length. The same trend decides why iodides react fastest on the Chemical Reactions page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcha-cx-trend",
      name: "Polarity, bond length and bond enthalpy from C-F to C-I",
      intuition:
        "The halogen pulls the shared electron pair towards itself, so carbon is left slightly positive. That positive carbon is what a nucleophile looks for. Going down the group the halogen atom gets bigger, so its outer shell sits further from carbon: the bond stretches, the overlap gets poorer and the bond becomes easier to break.",
      definition:
        "- **Polar bond:** halogens are more electronegative than carbon, so the carbon is δ+ and the halogen δ-: \\(\\text{C}^{\\delta+}{-}\\text{X}^{\\delta-}\\).\n" +
        "- **Atom size:** F is the smallest halogen and I the largest.\n" +
        "- **Bond length increases** in the order C-F < C-Cl < C-Br < C-I.\n" +
        "- **Bond enthalpy decreases** in the order C-F > C-Cl > C-Br > C-I, so the C-I bond is the easiest to break.\n" +
        "- **Dipole moment** does not follow electronegativity alone: among the methyl halides CH₃Cl has the highest value and CH₃I the lowest.",
      table: {
        columns: ["Methyl halide", "C-X bond length in pm", "C-X bond enthalpy in kJ/mol", "Dipole moment in debye"],
        rows: [
          { cells: ["CH₃F", "139", "452", "1.847"] },
          { cells: ["CH₃Cl", "178", "351", "1.860"] },
          { cells: ["CH₃Br", "193", "293", "1.830"] },
          { cells: ["CH₃I", "214", "234", "1.636"] },
        ],
        caption: "Values from NCERT Table 6.2. Learn the trend down each column.",
      },
      selfCheckExample: {
        prompt: "Chloroethane and iodoethane are each warmed with the same nucleophile. Which reacts faster? Give the reason in terms of the C-X bond.",
        steps: [
          "Iodine is a bigger atom than chlorine, so the C-I bond is longer than the C-Cl bond.",
          "A longer C-X bond has a lower bond enthalpy, so C-I breaks more easily.",
          "The halide whose bond breaks more easily is replaced faster.",
        ],
        answer: "Iodoethane, because its C-I bond is the longer and weaker one",
      },
      practiceSet: [
        { prompt: "Arrange the C-X bonds C-Br, C-I and C-Cl in increasing order of bond enthalpy.", answer: "C-I < C-Br < C-Cl" },
        { prompt: "Which atom of the C-Cl bond carries the partial positive charge?", answer: "The carbon, since chlorine is more electronegative" },
        { prompt: "Which methyl halide has the highest dipole moment?", answer: "CH₃Cl (1.860 D)" },
      ],
      pyqExampleId: "4602c259-c6c6-497d-80fd-872a7d66eb5b",
      traps: [
        {
          title: "Longest bond taken as strongest",
          body: "Length and strength run opposite ways here. C-I is the LONGEST and the WEAKEST C-X bond; C-F is the shortest and the strongest.",
        },
        {
          title: "Dipole moment guessed from electronegativity",
          body: "Fluorine is the most electronegative halogen, yet CH₃F does not have the highest dipole moment: CH₃Cl does. Learn the table's order instead of guessing.",
        },
      ],
    },
  ],
};
