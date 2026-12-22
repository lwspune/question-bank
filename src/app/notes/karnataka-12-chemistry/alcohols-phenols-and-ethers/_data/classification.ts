import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AP_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classifying Alcohols, Phenols and Ethers: Hydric, 1°, 2°, 3°, Simple or Mixed",
  oneLineDefinition:
    "Alcohols and phenols are sorted by how many OH groups they carry and, for alcohols, by how many carbons hold the carbinol carbon; an ether is simple (symmetrical) when both groups on its oxygen are the same and mixed (unsymmetrical) when they differ.",
  whyItMatters:
    "1 question, from 2026 (Exam 2): a one-mark fill in the blank that asked which compound in the word list is a symmetrical ether. The answer had to be picked from a list that also held chloroform, so the student had to see two identical groups on one oxygen.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacap-classes",
      name: "Sorting alcohols, phenols and ethers into classes",
      intuition:
        "Every class name in this chapter answers one counting question. Count the OH groups to say mono, di or trihydric. Count the carbons joined to the carbon that holds OH to say primary, secondary or tertiary. For an ether, look at the two groups on the oxygen and ask whether they are the same.",
      definition:
        "- **By the number of OH groups:** one OH makes a compound monohydric, two dihydric, three trihydric. This applies to alcohols and to phenols alike.\n" +
        "- **Primary (1°) alcohol:** the carbon carrying OH is joined to one other carbon, as in butan-1-ol, CH₃CH₂CH₂CH₂OH.\n" +
        "- **Secondary (2°) alcohol:** that carbon is joined to two carbons, as in butan-2-ol, CH₃CH(OH)CH₂CH₃.\n" +
        "- **Tertiary (3°) alcohol:** that carbon is joined to three carbons, as in 2-methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃.\n" +
        "- **Allylic and benzylic alcohols:** the OH is on an sp³ carbon next to a C=C double bond (allylic) or next to a benzene ring (benzylic).\n" +
        "- **Phenols:** OH sits directly on a benzene ring carbon. Catechol and resorcinol are dihydric; benzene-1,2,3-triol is trihydric.\n" +
        "- **Ethers:** simple or **symmetrical** when the two groups on oxygen are the same, as in ethoxyethane, C₂H₅OC₂H₅. Mixed or **unsymmetrical** when they differ, as in methoxyethane, CH₃OC₂H₅, or ethoxybenzene, C₂H₅OC₆H₅.",
      table: {
        columns: ["Compound", "Formula", "Class"],
        rows: [
          { cells: ["Butan-1-ol", "CH₃CH₂CH₂CH₂OH", "Primary, monohydric alcohol"] },
          { cells: ["Butan-2-ol", "CH₃CH(OH)CH₂CH₃", "Secondary, monohydric alcohol"] },
          { cells: ["2-Methylbutan-2-ol", "(CH₃)₂C(OH)CH₂CH₃", "Tertiary, monohydric alcohol"] },
          { cells: ["Prop-2-en-1-ol", "CH₂=CHCH₂OH", "Primary and allylic alcohol"] },
          { cells: ["Resorcinol", "C₆H₄(OH)₂, OH groups on carbons 1 and 3", "Dihydric phenol"] },
          { cells: ["Methoxymethane", "CH₃OCH₃", "Symmetrical ether"] },
          { cells: ["1-Methoxypropane", "CH₃OCH₂CH₂CH₃", "Unsymmetrical ether"] },
          {
            cells: ["Ethoxyethane", "C₂H₅OC₂H₅", "Symmetrical ether"],
            noteAmber: "Board 2026 (Exam 2) asked this as a fill in the blank: ethoxyethane is a symmetrical ether.",
            pyqExampleId: "feed0c67-450b-48f6-adda-e97e29de0b72",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Classify each ether as symmetrical or unsymmetrical: (a) C₆H₅OC₆H₅; (b) CH₃CH₂OCH₂CH₂CH₃.",
        steps: [
          "(a) Both groups on the oxygen are phenyl groups, so they are the same.",
          "(b) One group is ethyl (two carbons) and the other is propyl (three carbons), so they differ.",
        ],
        answer: "(a) Symmetrical (diphenyl ether); (b) unsymmetrical (1-ethoxypropane)",
      },
      practiceSet: [
        { prompt: "Is 2-methylpropan-2-ol a primary, secondary or tertiary alcohol?", answer: "Tertiary: its OH carbon is joined to three carbons" },
        { prompt: "Is cyclohexanol a primary, secondary or tertiary alcohol?", answer: "Secondary: its OH carbon is joined to two ring carbons" },
        { prompt: "Is benzene-1,2-diol monohydric, dihydric or trihydric?", answer: "Dihydric (it is catechol)" },
        { prompt: "Is methoxybenzene, C₆H₅OCH₃, a simple or a mixed ether?", answer: "Mixed: one group is phenyl and the other methyl" },
      ],
      pyqExampleId: "feed0c67-450b-48f6-adda-e97e29de0b72",
      traps: [
        {
          title: "Counting hydrogens instead of carbons",
          body: "The class of an alcohol is set by how many CARBONS are joined to the carbon holding OH, not by how many hydrogens it has left. Propan-2-ol has two carbon neighbours and is secondary; 2-methylpropan-2-ol has three and is tertiary.",
        },
        {
          title: "Two small groups taken as the same",
          body: "Only the two groups on the oxygen matter. C₂H₅OC₂H₅ is symmetrical; CH₃OC₂H₅ is unsymmetrical because methyl and ethyl differ, even though both are small groups.",
        },
      ],
    },
  ],
};
