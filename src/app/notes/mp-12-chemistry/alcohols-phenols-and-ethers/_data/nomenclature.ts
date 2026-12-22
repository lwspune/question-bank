import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AP_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Naming Alcohols, Phenols and Ethers, and Drawing Them from a Name",
  oneLineDefinition:
    "An alcohol is alkan-n-ol with carbon 1 at the end nearer the OH, an ether is an alkoxyalkane with the larger group as the alkane, and in a phenol the ring carbon carrying OH is carbon 1.",
  whyItMatters:
    "1 question, from 2023: the OR of Q16 asked for the structures of three compounds from their IUPAC names, an alcohol carrying a chlorine and two methyl groups, an ether named as an ethoxyalkane, and a phenol with two methyl groups on the ring.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcap-structure",
      name: "Drawing a structure from an IUPAC name",
      intuition:
        "A name is a set of building instructions. The last part gives the main chain and the group on it; each prefix with its number says what hangs on which carbon.",
      definition:
        "- **Alcohol (alkan-n-ol):** the stem gives the chain length (but 4, pent 5, hex 6). Carbon 1 is the end nearer the OH, and the number before -ol is the carbon that carries OH.\n" +
        "- **Ether (alkoxyalkane):** the LARGER group is the parent alkane; the smaller one becomes the prefix methoxy, ethoxy or propoxy. CH₃OCH₂CH₂CH₃ is 1-methoxypropane.\n" +
        "- **Common name of an ether:** the two groups in alphabetical order, then the word ether (ethyl methyl ether); two equal groups take di (diethyl ether).\n" +
        "- **Phenol:** the ring carbon carrying OH is carbon 1; number round the ring so the other groups get the lowest numbers. 2-Methylphenol is o-cresol; benzene-1,2-diol is catechol.\n" +
        "- **To draw it:** write the parent chain or ring, number it, put each group on its carbon, then fill every carbon to four bonds with hydrogen.",
      authoredExample: {
        prompt: "Write the structure of 5-bromo-3-methylhexan-2-ol.",
        steps: [
          "Hexan-2-ol: a chain of six carbons with OH on carbon 2.",
          "3-Methyl: a CH₃ group on carbon 3. 5-Bromo: a Br atom on carbon 5.",
          "Fill each carbon to four bonds with hydrogen, starting from carbon 1.",
        ],
        answer:
          "\\(\\text{CH}_3\\text{-CH(OH)-CH(CH}_3\\text{)-CH}_2\\text{-CH(Br)-CH}_3\\)",
      },
      selfCheckExample: {
        prompt: "Write the structure of 1-ethoxybutane and give its common name.",
        steps: [
          "Butane is the parent, the larger group. Ethoxy, C₂H₅O-, sits on its carbon 1.",
          "In the common name the groups go in alphabetical order: butyl before ethyl.",
        ],
        answer:
          "\\(\\text{C}_2\\text{H}_5\\text{-O-CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3\\), butyl ethyl ether",
      },
      practiceSet: [
        { prompt: "Write the structure of 3-methylphenol.", answer: "A benzene ring with OH on carbon 1 and CH₃ on carbon 3 (m-cresol)" },
        { prompt: "Write the structure of 2-methylbutan-2-ol.", answer: "\\(\\text{CH}_3\\text{-C(OH)(CH}_3\\text{)-CH}_2\\text{-CH}_3\\)" },
        { prompt: "Give the IUPAC name of CH₃OCH₂CH₃.", answer: "Methoxyethane" },
        { prompt: "Give the IUPAC name of hydroquinone.", answer: "Benzene-1,4-diol" },
      ],
      pyqExampleId: "e529f32d-96a0-42ec-9d73-e352f9b90a7c",
      traps: [
        {
          title: "The smaller group taken as the parent of an ether",
          body: "In an alkoxyalkane the LARGER group is the alkane. CH₃OCH₂CH₂CH₃ is 1-methoxypropane, never propoxymethane.",
        },
        {
          title: "Numbering a phenol from a methyl group",
          body: "In a phenol the carbon carrying OH is always carbon 1. Count round the ring from there; a methyl group beside the OH is ortho, never carbon 1.",
        },
        {
          title: "Carbons left without their hydrogens",
          body: "Every carbon has four bonds. A chain drawn without its hydrogens, or a carbon given five bonds, is not a complete structure.",
        },
      ],
    },
  ],
};
