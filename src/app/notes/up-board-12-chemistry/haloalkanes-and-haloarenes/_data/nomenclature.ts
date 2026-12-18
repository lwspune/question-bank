import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Naming Haloalkanes and Haloarenes",
  oneLineDefinition:
    "How to turn a condensed formula into an IUPAC name and a name back into a structure, with the common names (iso, sec, tert, neo, allyl, benzyl) the UP paper uses.",
  whyItMatters:
    "26 questions, all from UP Board papers: ten in 2023, fourteen in 2025 and two in 2026. In 2023 and 2025 one question asked the IUPAC names of four or five printed formulas such as (CH₃)₃CCl and CH₃CH=CHCH(CH₃)Br, and a second one asked five structures from names like 2-chloro-3-methylpentane and 1,4-dibromobut-2-ene. In 2025 the paper also gave common names (isobutyl, sec-butyl, tert-butyl, neopentyl, isopentyl) and asked for the structure and the IUPAC name. In 2026 two IUPAC names came in the OR part.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcha-iupac",
      name: "Writing the IUPAC name from a formula",
      intuition:
        "IUPAC treats a halogen exactly like a methyl branch: it is a prefix (fluoro, chloro, bromo, iodo) on the parent hydrocarbon. So find the parent chain, number it, then list the prefixes from A to Z. The only extra rule is for a double bond: it belongs to the parent chain and it gets the smallest number before anything else.",
      definition:
        "- **Parent chain:** the longest continuous chain of carbons. If there is a C=C, the chain must include it, and the name ends in -ene.\n" +
        "- **Numbering:** first give the **double bond** the lowest number. Then give the substituents (halo and alkyl groups together) the lowest set of numbers.\n" +
        "- **Tie:** if both ends give the same set of numbers, the prefix that comes **first in the alphabet** gets the lower number.\n" +
        "- **Order of prefixes:** alphabetical: bromo, butyl, chloro, ethyl, iodo, methyl. In tert-butyl, \"tert\" is ignored, so it is filed under b.\n" +
        "- Write numbers and words with hyphens, and numbers with commas: 2,2-dimethyl.\n" +
        "- Before naming, check that every carbon in the printed formula has four bonds. A printed formula can drop an H or a CH₃.",
      authoredExample: {
        prompt: "Write the IUPAC name of \\((\\text{CH}_3)_2\\text{CHCH}_2\\text{CH(Br)CH}_3\\).",
        steps: [
          "Write the chain out: \\(\\text{CH}_3\\text{-CH(CH}_3)\\text{-CH}_2\\text{-CH(Br)-CH}_3\\). The longest chain has five carbons, so the parent is pentane.",
          "Numbered from the right, Br is on C-2 and the methyl on C-4: locants {2, 4}.",
          "Numbered from the left, the methyl is on C-2 and Br on C-4: locants {2, 4} again, a tie.",
          "Break the tie by the alphabet: bromo comes before methyl, so bromine takes the lower number, 2.",
        ],
        answer: "2-Bromo-4-methylpentane",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of a benzene ring carrying Br and Cl on opposite carbons (p-bromochlorobenzene).",
        steps: [
          "The parent is benzene; the two groups are para, so their locants are 1 and 4 whichever group you start from.",
          "The tie is broken by the alphabet: bromo comes before chloro, so Br takes C-1.",
        ],
        answer: "1-Bromo-4-chlorobenzene",
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of CH₃CH(Br)CH₂CH₂CH₃.", answer: "2-Bromopentane" },
        { prompt: "Write the IUPAC name and the common name of (CH₃)₂CHCl.", answer: "2-Chloropropane; isopropyl chloride" },
        { prompt: "Write the IUPAC name of ICH₂CH₂CH(CH₃)₂.", answer: "1-Iodo-3-methylbutane (locants {1, 3} beat {2, 4})" },
      ],
      pyqExampleId: "89029097-a14b-48c7-87a5-51ba4c68c9df",
      traps: [
        {
          title: "Giving the halogen the lowest number before the double bond",
          body: "CH₂=CHCH₂CH₂CH₂I is 5-iodopent-1-ene, not 1-iodopent-4-ene. In a haloalkene the double bond is numbered first; only then do the halogen and the alkyl groups get their numbers.",
        },
        {
          title: "Breaking a tie by size instead of the alphabet",
          body: "CH₃CH(Cl)CH(CH₃)CH₃ gives {2, 3} from both ends. Chloro comes before methyl, so the name is 2-chloro-3-methylbutane, not 3-chloro-2-methylbutane.",
        },
        {
          title: "Filing tert-butyl under t",
          body: "The prefix tert is not counted in the alphabet. The 2023 paper asked for 4-tert-butyl-3-iodoheptane: butyl (b) is written before iodo (i).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcha-structures",
      name: "Common names, IUPAC names and structures",
      intuition:
        "A common name is the alkyl group plus the word halide, so to draw it you only need to know what each alkyl group looks like. iso means the chain ends in (CH₃)₂CH-, sec means the halogen sits on the second carbon, tert means it sits on a carbon joined to three others, and neo means the chain ends in (CH₃)₃C-CH₂-. To go from an IUPAC name to a structure, draw the parent chain, number it and hang the groups on the numbered carbons.",
      definition:
        "- **Common name:** alkyl group + halide: n-propyl bromide, isobutyl chloride, tert-butyl chloride.\n" +
        "- **IUPAC name:** halo-substituted hydrocarbon: 1-bromopropane, 1-chloro-2-methylpropane, 2-chloro-2-methylpropane.\n" +
        "- **Structure from a name:** write the parent chain from the last word (pentane, but-2-ene, cyclohexane, benzene), number it, put each group on its carbon, then fill in hydrogens so every carbon has four bonds.\n" +
        "- **Haloarenes:** for one halogen on benzene the common and IUPAC names are the same (chlorobenzene). With two groups, the common name uses o-, m-, p- and the IUPAC name uses 1,2-, 1,3-, 1,4-.\n" +
        "- **Dihalides:** both halogens on one carbon is a gem-dihalide (alkylidene halide); on neighbouring carbons a vic-dihalide (alkylene dihalide). IUPAC names both as dihaloalkanes.",
      table: {
        columns: ["Common name", "Condensed structure", "IUPAC name"],
        rows: [
          { cells: ["n-Propyl bromide", "CH₃CH₂CH₂Br", "1-Bromopropane"] },
          { cells: ["Isopropyl chloride", "(CH₃)₂CHCl", "2-Chloropropane"] },
          { cells: ["sec-Butyl bromide", "CH₃CH₂CH(Br)CH₃", "2-Bromobutane"] },
          { cells: ["Isobutyl chloride", "(CH₃)₂CHCH₂Cl", "1-Chloro-2-methylpropane"] },
          { cells: ["tert-Butyl bromide", "(CH₃)₃CBr", "2-Bromo-2-methylpropane"] },
          {
            cells: ["Neopentyl chloride", "(CH₃)₃CCH₂Cl", "1-Chloro-2,2-dimethylpropane"],
            pyqExampleId: "94abd341-279f-42ce-be63-786d24b26ba4",
            noteAmber: "Board 2025 asked the structure and IUPAC name of neopentyl chloride; 1-bromo-2,2-dimethylpropane was asked as a structure the same year.",
          },
          { cells: ["Allyl chloride", "CH₂=CHCH₂Cl", "3-Chloropropene"] },
          { cells: ["Vinyl bromide", "CH₂=CHBr", "Bromoethene"] },
          { cells: ["Benzyl chloride", "C₆H₅CH₂Cl", "Chlorophenylmethane"] },
          { cells: ["o-Chlorotoluene", "Cl and CH₃ on neighbouring ring carbons", "1-Chloro-2-methylbenzene"] },
          { cells: ["p-Dichlorobenzene", "Two Cl opposite each other on the ring", "1,4-Dichlorobenzene"] },
          { cells: ["Methylene chloride", "CH₂Cl₂", "Dichloromethane"] },
          {
            cells: ["No common name", "CH₃CH(Cl)CH(CH₃)CH₂CH₃", "2-Chloro-3-methylpentane"],
            pyqExampleId: "61affd80-8e16-4778-88f3-b441194df4a9",
            noteAmber: "Board 2023 and 2025 both asked for this structure.",
          },
        ],
        caption: "Names follow Table 6.1 and Section 6.2 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Write the structure of 4-chloro-3-methylpent-1-ene.",
        steps: [
          "Parent: pent-1-ene, five carbons with the double bond between C-1 and C-2: C=C-C-C-C.",
          "Put CH₃ on C-3 and Cl on C-4.",
          "Fill in hydrogens so every carbon has four bonds.",
        ],
        answer: "CH₂=CHCH(CH₃)CH(Cl)CH₃",
      },
      practiceSet: [
        { prompt: "Write the structure of 3-bromo-2-methylpent-2-ene.", answer: "CH₃C(CH₃)=C(Br)CH₂CH₃" },
        { prompt: "Write the structure of 1-chloro-4-methylcyclohexane.", answer: "A cyclohexane ring with Cl on C-1 and CH₃ on C-4, the carbon opposite it" },
        { prompt: "Give the common name of CH₃CH₂CH(Cl)CH₃.", answer: "sec-Butyl chloride" },
      ],
      pyqExampleId: "8408f0f7-dadc-425a-a7fb-01b7e2058c3d",
      traps: [
        {
          title: "Reading iso as the second carbon",
          body: "Isobutyl chloride is (CH₃)₂CHCH₂Cl, a primary halide named 1-chloro-2-methylpropane. The halide with Cl on the second carbon of a straight chain is sec-butyl chloride, 2-chlorobutane.",
        },
        {
          title: "Putting ortho groups far apart",
          body: "In 1-chloro-2-methylbenzene the two groups sit on neighbouring ring carbons (ortho). Groups on C-1 and C-4 are para. Draw the ring and label the carbons before placing the groups.",
        },
        {
          title: "Carbons with five bonds or three",
          body: "In 1,4-dibromobut-2-ene each end carbon is CH₂Br and each middle carbon is =CH-: BrCH₂CH=CHCH₂Br. Count four bonds on every carbon before you finish a structure.",
        },
      ],
    },
  ],
};
