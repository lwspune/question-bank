import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Amino Acids, Peptides and Proteins",
  title: "Amino Acids, Peptides and Proteins",
  oneLineDefinition:
    "What an amino acid is and why it exists as a zwitter ion, how amino acids join through peptide bonds and how a peptide is written, and the four levels of protein structure with fibrous and globular proteins.",
  whyItMatters:
    "This page has 8 of the chapter's 16 questions, the most of any page in the chapter, all from 2024 to 2026. Two are on amino acids (one-letter codes, the zwitter ion), two on peptides (the peptide bond, the structure of Gly-Ala), and four on protein structure and fibrous against globular proteins.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcbm-amino-acids",
      name: "Amino acids and the zwitter ion",
      intuition:
        "An α-amino acid has an amino group and a carboxyl group on the same carbon, plus a side chain R that makes each one different. Because one end is a base and the other an acid, the molecule neutralises itself: the COOH hands its proton to the NH₂, and the amino acid carries a plus and a minus charge at once.",
      definition:
        "- General formula: H₂N-CH(R)-COOH. Glycine (R = H) is the only one with no chiral carbon.\n" +
        "- **Essential** amino acids cannot be made by the body and must come from food (valine, leucine, lysine and others); **non-essential** ones the body makes.\n" +
        "- **Zwitter ion** (dipolar ion): in water, H₃N⁺-CH(R)-COO⁻. This is why amino acids are crystalline solids with high melting points, dissolve in water, and behave both as acids and as bases (amphoteric).\n" +
        "- Amino acids are named by three-letter and one-letter codes; most one-letter codes are the first letter of the name, but where two names share a letter another letter is used.",
      table: {
        columns: ["Amino acid", "Three-letter", "One-letter"],
        rows: [
          { cells: ["Glycine", "Gly", "G"] },
          { cells: ["Alanine", "Ala", "A"] },
          { cells: ["Valine", "Val", "V"] },
          { cells: ["Phenylalanine", "Phe", "F"] },
          { cells: ["Arginine", "Arg", "R"] },
          { cells: ["Aspartic acid", "Asp", "D"] },
          { cells: ["Glutamic acid", "Glu", "E"] },
          { cells: ["Asparagine", "Asn", "N"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the zwitter ion of glycine.",
        steps: ["The carboxyl proton moves to the amino group."],
        answer: "H₃N⁺-CH₂-COO⁻",
      },
      practiceSet: [
        { prompt: "Which amino acid has no chiral carbon?", answer: "Glycine" },
        { prompt: "What is the one-letter code of phenylalanine?", answer: "F" },
        { prompt: "Are amino acids acidic, basic or both?", answer: "Both (amphoteric)" },
      ],
      pyqExampleId: "5ea2a196-dd32-430b-bf4c-8e007bc4f876",
      traps: [
        {
          title: "A zwitter ion carries BOTH charges",
          body: "H₃N⁺-CH(R)-COOH has only the positive end and H₂N-CH(R)-COO⁻ only the negative one. The zwitter ion has NH₃⁺ and COO⁻ together.",
        },
        {
          title: "One-letter codes are not always the first letter",
          body: "Phenylalanine is F and arginine R, because P and A were taken. Learn the exceptions rather than guessing from the name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcbm-peptides",
      name: "Peptide bonds and writing a peptide",
      intuition:
        "Two amino acids join when the COOH of one meets the NH₂ of the next and water leaves. The link left between them is an amide group. A peptide is always written from the end with the free amino group (the N-terminal) to the end with the free carboxyl group (the C-terminal), so the order of the names tells you which way round the chain runs.",
      definition:
        "- **Peptide bond**: the amide link -CO-NH- formed between the carboxyl group of one amino acid and the amino group of the next, with loss of water.\n" +
        "- Two amino acids make a **dipeptide**, three a tripeptide; more than ten a **polypeptide**; above about a hundred, a protein.\n" +
        "- **Naming**: in X-Y, X is the N-terminal residue (free NH₂) and Y the C-terminal residue (free COOH). X's carbonyl makes the peptide bond with Y's nitrogen.\n" +
        "- Two different amino acids can form two different dipeptides (X-Y and Y-X).",
      table: {
        columns: ["Dipeptide", "Structure"],
        rows: [
          { cells: ["Gly-Gly", "H₂N-CH₂-CO-NH-CH₂-COOH"] },
          { cells: ["Ala-Ala", "H₂N-CH(CH₃)-CO-NH-CH(CH₃)-COOH"] },
          { cells: ["Val-Gly", "H₂N-CH(CH(CH₃)₂)-CO-NH-CH₂-COOH"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the structure of Gly-Val.",
        steps: [
          "Glycine comes first: its free NH₂ on CH₂, then its C=O.",
          "That C=O bonds to valine's NH, and valine ends in its free COOH.",
        ],
        answer: "H₂N-CH₂-CO-NH-CH(CH(CH₃)₂)-COOH",
      },
      practiceSet: [
        { prompt: "Which group is the peptide link?", answer: "-CO-NH- (an amide)" },
        { prompt: "What molecule is lost when a peptide bond forms?", answer: "Water" },
        { prompt: "Which end of a peptide is written first?", answer: "The N-terminal (free NH₂) end" },
      ],
      pyqExampleId: "6a369071-7b16-4451-b040-f02bd0620d57",
      traps: [
        {
          title: "The first name owns the free NH₂",
          body: "Reading X-Y, the free amino group belongs to X and the free carboxyl to Y. Swapping them describes Y-X, a different compound.",
        },
        {
          title: "-CO-NH-, not -COO-",
          body: "A peptide link is an amide. An ester link, -COO-, joins an acid and an alcohol, and has no nitrogen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcbm-protein-structure",
      name: "Protein structure and shape",
      intuition:
        "A protein's structure is described in four layers. First the order of amino acids, then how short stretches fold into helices and sheets, then how the whole chain folds up in space, and last how separate chains pack together. The overall folding decides whether a protein is a long fibre or a compact ball.",
      definition:
        "- **Primary**: the sequence of amino acids. Change one, and the protein can change (as in sickle-cell haemoglobin).\n" +
        "- **Secondary**: the regular local folding, the **α-helix** and the **β-pleated sheet**, held by hydrogen bonds between C=O and N-H groups of the backbone.\n" +
        "- **Tertiary**: the overall folding of the whole chain, which gives the **fibrous** or **globular** shape. Held by hydrogen bonds, disulphide bridges, van der Waals and electrostatic forces.\n" +
        "- **Quaternary**: the arrangement of two or more polypeptide chains (subunits), as in haemoglobin.\n" +
        "- **Fibrous** proteins: parallel chains held by hydrogen and disulphide bonds, insoluble in water: keratin (hair, wool, silk) and myosin (muscle).\n" +
        "- **Globular** proteins: chains coiled into spheres, soluble in water: insulin and albumins.\n" +
        "- **Denaturation** (heat, change of pH) destroys the secondary and tertiary structure but leaves the primary: boiled egg white is the example.",
      table: {
        columns: ["Level", "What it is", "Held by"],
        rows: [
          { cells: ["Primary", "Amino-acid sequence", "Peptide (covalent) bonds"] },
          { cells: ["Secondary", "α-Helix, β-pleated sheet", "Hydrogen bonds"] },
          { cells: ["Tertiary", "Overall folding of one chain", "H-bonds, S-S bridges, other forces"] },
          { cells: ["Quaternary", "Packing of several chains", "Forces between subunits"] },
        ],
      },
      selfCheckExample: {
        prompt: "An egg is boiled and the white turns solid. Which levels of structure are lost?",
        steps: ["Denaturation unfolds the protein but does not break peptide bonds."],
        answer: "Secondary and tertiary; the primary structure stays",
      },
      practiceSet: [
        { prompt: "Which protein has quaternary structure: haemoglobin or keratin?", answer: "Haemoglobin" },
        { prompt: "Is myosin fibrous or globular?", answer: "Fibrous" },
        { prompt: "Which bonds hold an α-helix together?", answer: "Hydrogen bonds" },
      ],
      pyqExampleId: "92ebb62a-fad2-428d-9d28-89be01c091fc",
      traps: [
        {
          title: "Denaturation keeps the sequence",
          body: "Heat or acid unfolds a protein, but the peptide bonds survive: the primary structure is unchanged.",
        },
        {
          title: "Soluble means globular",
          body: "Insulin and albumins dissolve in water and are globular; keratin and myosin do not and are fibrous.",
        },
      ],
    },
  ],
};
