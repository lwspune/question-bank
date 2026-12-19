import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins: Amino Acids, Peptide Bond, Structure and Denaturation",
  oneLineDefinition:
    "Proteins are polymers of α-amino acids joined by peptide bonds (-CO-NH-); hydrogen bonds hold the α-helix, and denaturation breaks these to destroy the protein's shape and activity while the amino-acid sequence stays.",
  whyItMatters:
    "5 questions: one from 2023, two from 2024, one from 2025 and one from 2026. Short answers ask what denaturation is (2023), how a peptide bond forms (2024) and what essential amino acids are (2025). The MCQs ask the bond that holds the protein helix (2024) and which compound forms a zwitter ion (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-peptide",
      name: "Peptide bond, helix and denaturation",
      intuition:
        "The amino acids are strung together by strong covalent peptide bonds: that chain is the primary structure. The chain is then folded and coiled by weak hydrogen bonds, which heat or acid can break without touching the chain.",
      definition:
        "- **Peptide bond:** the -COOH of one amino acid condenses with the -NH₂ of the next, losing water; the link is the amide group **-CO-NH-**. Many such links give a polypeptide.\n" +
        "- **Primary structure:** the sequence of amino acids.\n" +
        "- **Secondary structure:** the **α-helix** (each N-H hydrogen bonded to the C=O four residues along) or the β-pleated sheet. Both are held by **hydrogen bonds**.\n" +
        "- **Denaturation:** heat, UV, change of pH, acids or alcohol break the hydrogen bonds; the protein unfolds and loses its biological activity. The primary structure stays.\n" +
        "- Examples: egg white setting on boiling; milk curdling as lactic acid forms.",
      table: {
        columns: ["Level", "What it is", "Held by"],
        rows: [
          { cells: ["Primary", "Order of amino acids", "Peptide (covalent) bonds"] },
          { cells: ["Secondary", "α-Helix or β-sheet", "Hydrogen bonds"] },
          { cells: ["Tertiary", "Folding of the whole chain", "H-bonds, disulphide links, other forces"] },
        ],
      },
      practiceSet: [
        { prompt: "Which structure of a protein survives denaturation?", answer: "The primary structure" },
        { prompt: "Name one everyday example of protein denaturation.", answer: "Boiling an egg (the white sets)" },
        { prompt: "What bond holds the β-pleated sheet together?", answer: "Hydrogen bonds between neighbouring chains" },
      ],
      pyqExampleId: "47d270f3-5a8d-43d0-abc5-a7c681443ebc",
      traps: [
        {
          title: "Denaturation breaks peptide bonds",
          body: "Denaturation breaks the HYDROGEN bonds that fold the chain. Peptide bonds and the amino-acid sequence are not broken.",
        },
        {
          title: "Covalent bonds holding the helix",
          body: "The α-helix is held by hydrogen bonds between N-H and C=O groups, not by covalent or ionic bonds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcbm-amino-acids",
      name: "Amino acids and the zwitter ion",
      intuition:
        "An amino acid carries an acid (COOH) and a base (NH₂) in the same molecule, so it neutralises itself: the proton walks from COOH to NH₂ and leaves a molecule with a plus and a minus end.",
      definition:
        "- **α-Amino acids:** NH₂ and COOH on the same carbon: H₂N-CHR-COOH. Glycine (R = H) is the simplest and the only one that is not optically active.\n" +
        "- **Zwitter ion:** H₃N⁺-CHR-COO⁻. Amino acids are therefore high-melting, water-soluble solids and amphoteric.\n" +
        "- **Essential amino acids:** the body cannot make them, so they must come from food: valine, leucine, isoleucine, lysine, threonine, methionine, phenylalanine, tryptophan (and histidine, arginine).\n" +
        "- **Non-essential:** made in the body: glycine, alanine, glutamic acid.",
      table: {
        columns: ["Type", "Examples"],
        rows: [
          { cells: ["Essential", "Valine, leucine, lysine, phenylalanine"] },
          { cells: ["Non-essential", "Glycine, alanine, glutamic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the zwitter ion of alanine.", answer: "H₃N⁺-CH(CH₃)-COO⁻" },
        { prompt: "Which amino acid is not optically active?", answer: "Glycine" },
        { prompt: "Is glycine essential or non-essential?", answer: "Non-essential" },
      ],
      pyqExampleId: "1583e836-77e3-45e7-899a-1790807ad6f8",
      traps: [
        {
          title: "Any acid or amine forming a zwitter ion",
          body: "A zwitter ion needs BOTH an acidic and a basic group in one molecule. Acetic acid or ethylamine alone cannot form one.",
        },
        {
          title: "Essential means important",
          body: "'Essential' means the body CANNOT make it and the diet must supply it, not that the other amino acids are unimportant.",
        },
      ],
    },
  ],
};
