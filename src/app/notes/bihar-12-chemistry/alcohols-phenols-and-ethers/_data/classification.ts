import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AP_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classifying Alcohols: Monohydric, Primary, Secondary, Tertiary",
  oneLineDefinition:
    "Alcohols are sorted by the number of OH groups (monohydric, dihydric, trihydric) and, for monohydric alcohols, by how many carbons the carbinol carbon carries: primary -CH₂OH, secondary >CHOH, tertiary ≥C-OH.",
  whyItMatters:
    "4 questions: two from 2024 and one each from 2025 and 2026. A 2026 long answer asks what kind of compound an alcohol is and how monohydric alcohols are classified. The MCQs ask what kind of alcohol butan-2-ol is and which formula is a tertiary alcohol (2024), and the groups that mark an alcohol (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcap-degree",
      name: "Hydric and degree classification of alcohols",
      intuition:
        "Find the carbon that holds the OH group and count its carbon neighbours: one makes a primary alcohol, two a secondary, three a tertiary. Separately, count the OH groups in the molecule to say how many 'hydric' it is.",
      definition:
        "- **Alcohols:** hydroxy derivatives of aliphatic hydrocarbons, R-OH; saturated monohydric alcohols are \\(\\text{C}_n\\text{H}_{2n+1}\\text{OH}\\).\n" +
        "- **By number of OH groups:** monohydric (ethanol), dihydric (ethane-1,2-diol, glycol), trihydric (propane-1,2,3-triol, glycerol).\n" +
        "- **Primary (1°):** OH on a carbon bonded to one carbon, the group -CH₂OH (ethanol, propan-1-ol).\n" +
        "- **Secondary (2°):** OH on a carbon bonded to two carbons, >CH-OH (propan-2-ol, butan-2-ol).\n" +
        "- **Tertiary (3°):** OH on a carbon bonded to three carbons (2-methylpropan-2-ol).\n" +
        "- **Allylic and benzylic alcohols:** OH on the sp³ carbon next to a C=C or a benzene ring.",
      table: {
        columns: ["Alcohol", "Formula", "Class"],
        rows: [
          { cells: ["Propan-1-ol", "CH₃CH₂CH₂OH", "Primary, monohydric"] },
          { cells: ["Propan-2-ol", "(CH₃)₂CHOH", "Secondary, monohydric"] },
          { cells: ["2-Methylpropan-2-ol", "(CH₃)₃COH", "Tertiary, monohydric"] },
          { cells: ["Ethylene glycol", "HOCH₂CH₂OH", "Dihydric"] },
          { cells: ["Glycerol", "HOCH₂CH(OH)CH₂OH", "Trihydric"] },
        ],
      },
      practiceSet: [
        { prompt: "Is propan-2-ol primary, secondary or tertiary?", answer: "Secondary" },
        { prompt: "What kind of alcohol is glycerol by its number of OH groups?", answer: "Trihydric" },
        { prompt: "Is benzyl alcohol, C₆H₅CH₂OH, primary?", answer: "Yes: its OH carbon is bonded to one carbon (it is also benzylic)" },
      ],
      pyqExampleId: "d2105040-9b9a-4229-bfb5-6114ffb54ace",
      traps: [
        {
          title: "Counting hydrogens instead of carbons",
          body: "The class depends on how many CARBONS are bonded to the OH carbon, not how many hydrogens it carries.",
        },
        {
          title: "-CH₂OH on a branched chain as tertiary",
          body: "A -CH₂OH group is always PRIMARY, however branched the rest of the molecule is.",
        },
      ],
    },
  ],
};
