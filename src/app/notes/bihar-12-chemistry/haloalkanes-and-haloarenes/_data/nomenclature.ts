import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_HA_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "IUPAC Names of Haloalkanes",
  oneLineDefinition:
    "Name a haloalkane as a substituted alkane: find the longest chain, number it to give the substituents the lowest locants, and when there is a tie, give the lower number to the group that comes first in the alphabet.",
  whyItMatters:
    "3 questions, all MCQs, one each from 2023, 2024 and 2025: the IUPAC names of (CH₃)₃CBr, of CH₃CH(CH₃)CH₂CH₂Cl and of CH₃CH(CH₃)CH(Cl)CH₃. Each has a common-name option as a decoy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcha-iupac",
      name: "Naming haloalkanes step by step",
      intuition:
        "Treat the halogen like a branch: it gets a prefix (chloro, bromo, iodo) and a number, just as a methyl group does. The rules only decide which way to count.",
      definition:
        "- **Step 1:** choose the longest chain of carbons; it gives the parent alkane.\n" +
        "- **Step 2:** number from the end that gives the substituents (halogens and alkyl groups alike) the lowest set of locants.\n" +
        "- **Step 3:** if both ends give the same set, the substituent first in alphabetical order gets the lower number (bromo before chloro before methyl).\n" +
        "- **Step 4:** write the prefixes in alphabetical order with their numbers.\n" +
        "- Common names (tert-butyl bromide, isopentyl chloride, sec-butyl chloride) are not IUPAC names.",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH₂CH₂Cl", "n-Propyl chloride", "1-Chloropropane"] },
          { cells: ["CH₃CHBrCH₃", "Isopropyl bromide", "2-Bromopropane"] },
          { cells: ["(CH₃)₂CHCH₂Cl", "Isobutyl chloride", "1-Chloro-2-methylpropane"] },
          { cells: ["CH₃CH₂CHClCH₃", "sec-Butyl chloride", "2-Chlorobutane"] },
          { cells: ["(CH₃)₃CCl", "tert-Butyl chloride", "2-Chloro-2-methylpropane"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃CHBrCH₂CH₃.", answer: "2-Bromobutane" },
        { prompt: "Give the IUPAC name of (CH₃)₂CHCH₂Br.", answer: "1-Bromo-2-methylpropane" },
        { prompt: "Give the IUPAC name of CH₂ClCH₂Cl.", answer: "1,2-Dichloroethane" },
      ],
      pyqExampleId: "6d3e6a49-ded9-4ea6-ab14-e6bd70288e1c",
      traps: [
        {
          title: "Picking the common name",
          body: "'tert-Butyl bromide' and 'isobutyl chloride' are common names. The IUPAC option names the parent alkane with numbered prefixes.",
        },
        {
          title: "Halogen always gets number 1",
          body: "The halogen has no priority over alkyl groups in numbering. Use lowest locants first, then alphabetical order to break a tie.",
        },
      ],
    },
  ],
};
