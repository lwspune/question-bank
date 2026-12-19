import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_CARBONYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carbonyl Group",
  title: "Naming Aldehydes and Ketones",
  oneLineDefinition:
    "An aldehyde is named alkanal with the CHO carbon as C-1; a ketone is named alkanone with the C=O given the lowest number; saturated aldehydes and ketones share the formula CₙH₂ₙO.",
  whyItMatters:
    "5 questions: one from 2024, two from 2025 and two from 2026. A 2026 short answer asks five IUPAC names; the MCQs ask the name of aldol (2024) and of diethyl ketone (2026), which compound is chloral, and the general formula of carbonyl compounds (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-carbonyl-names",
      name: "IUPAC names of aldehydes and ketones",
      intuition:
        "In an aldehyde the CHO group sits at the end of the chain, so it is always carbon 1 and never needs a number. In a ketone the C=O sits inside the chain, so its position must be numbered.",
      definition:
        "- **Aldehyde:** longest chain including the CHO carbon; replace the -e of the alkane by **-al**. The CHO carbon is C-1, so substituents are numbered from it.\n" +
        "- **Ketone:** replace the -e by **-one** and give the C=O carbon the lowest number: pentan-3-one, butan-2-one.\n" +
        "- **Dialdehyde:** keep the -e and add **-dial**: OHC-CHO is ethanedial (glyoxal).\n" +
        "- Common names: formaldehyde (methanal), acetaldehyde (ethanal), acetone (propanone), diethyl ketone (pentan-3-one), chloral (2,2,2-trichloroethanal, CCl₃CHO), aldol (3-hydroxybutanal).",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["HCHO", "Formaldehyde", "Methanal"] },
          { cells: ["CH₃COCH₃", "Acetone", "Propanone"] },
          { cells: ["CH₃COCH₂CH₃", "Ethyl methyl ketone", "Butan-2-one"] },
          { cells: ["CH₃CH(OH)CH₂CHO", "Aldol", "3-Hydroxybutanal"] },
          { cells: ["CCl₃CHO", "Chloral", "2,2,2-Trichloroethanal"] },
        ],
      },
      practiceSet: [
        { prompt: "Name CH₃CH₂CHO by the IUPAC system.", answer: "Propanal" },
        { prompt: "Name CH₃COCH₂CH₂CH₃ by the IUPAC system.", answer: "Pentan-2-one" },
        { prompt: "Name (CH₃)₂CHCHO by the IUPAC system.", answer: "2-Methylpropanal" },
      ],
      pyqExampleId: "d7c11444-17ee-4494-82a2-10e80f412c1d",
      traps: [
        {
          title: "Numbering an aldehyde from the wrong end",
          body: "The CHO carbon is ALWAYS C-1. CH₃CH(OH)CH₂CHO is 3-hydroxybutanal, not 2-hydroxybutanal.",
        },
        {
          title: "Writing '1' in an aldehyde name",
          body: "Butanal, not butan-1-al: the CHO group can only be at the end, so its number is left out.",
        },
        {
          title: "Giving the common name when IUPAC is asked",
          body: "Diethyl ketone is the common name; the IUPAC answer is pentan-3-one (3-pentanone).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcak-carbonyl-formula",
      name: "General formula and chloral",
      intuition:
        "Putting one C=O into a chain takes away two hydrogens compared with the alcohol, so a saturated aldehyde or ketone has twice as many hydrogens as carbons.",
      definition:
        "- Saturated aldehydes and ketones: **CₙH₂ₙO**. Ethanal C₂H₄O, propanone C₃H₆O.\n" +
        "- An aldehyde and a ketone with the same n are functional isomers: propanal and propanone are both C₃H₆O.\n" +
        "- Alcohols and ethers: CₙH₂ₙ₊₂O. Monocarboxylic acids: CₙH₂ₙO₂.\n" +
        "- **Chloral** is CCl₃CHO (trichloroacetaldehyde). With water it gives chloral hydrate, CCl₃CH(OH)₂, a rare stable gem-diol.",
      table: {
        columns: ["Family", "General formula", "Example"],
        rows: [
          { cells: ["Aldehydes and ketones", "CₙH₂ₙO", "CH₃CHO (C₂H₄O)"] },
          { cells: ["Alcohols and ethers", "CₙH₂ₙ₊₂O", "C₂H₅OH (C₂H₆O)"] },
          { cells: ["Monocarboxylic acids", "CₙH₂ₙO₂", "CH₃COOH (C₂H₄O₂)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which ketone is an isomer of propanal?", answer: "Propanone (both C₃H₆O)" },
        { prompt: "What is the molecular formula of butanal?", answer: "C₄H₈O" },
        { prompt: "What does chloral give with water?", answer: "Chloral hydrate, CCl₃CH(OH)₂" },
      ],
      pyqExampleId: "f4f96431-6423-483a-a016-58b737e325bb",
      traps: [
        {
          title: "Using the alcohol formula for a carbonyl compound",
          body: "CₙH₂ₙ₊₂O is for alcohols and ethers. Aldehydes and ketones have two hydrogens fewer: CₙH₂ₙO.",
        },
        {
          title: "Chloral as chloroform",
          body: "Chloral is CCl₃CHO, an aldehyde. Chloroform is CHCl₃.",
        },
      ],
    },
  ],
};
