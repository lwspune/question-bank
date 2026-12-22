import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins: Amino Acids, Peptide Linkage, Structure and Types",
  oneLineDefinition:
    "Proteins are polymers of α-amino acids joined by peptide linkages (-CO-NH-); their sequence is the primary structure, heat or a change of pH destroys the folded shape in denaturation, and they are fibrous (keratin) or globular (insulin) by shape.",
  whyItMatters:
    "8 questions, the busiest page of the chapter: two from each year 2023 to 2026. Every year set a written answer here: fibrous against globular proteins (2023), essential and non-essential amino acids (2024), four chief sources of protein (2025), and peptide linkage, primary structure and denaturation (2026). The objective parts asked the monomer of proteins (2023), whether keratin is globular (2024), the name for three linked amino acids (2025) and what hydrolysis of a protein gives (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-amino-units",
      name: "α-Amino acids: the units of proteins",
      intuition:
        "Think of a protein as a necklace and the amino acids as its beads. Each bead has a hook (NH₂) and a clasp (COOH) on the same carbon, so beads can be linked end to end; and boiling a protein in acid simply takes the necklace apart into its beads again.",
      definition:
        "- **α-Amino acids** carry an amino group and a carboxyl group on the same (α) carbon: H₂N-CHR-COOH. About twenty of them build all proteins.\n" +
        "- They are the **monomers of proteins**, and complete hydrolysis of a protein gives **only α-amino acids**.\n" +
        "- **Essential amino acids** cannot be made in the body and must come from the diet. Ten are essential: valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan and histidine.\n" +
        "- **Non-essential amino acids** are made in the body: glycine, alanine, glutamic acid, aspartic acid, serine, proline and others.\n" +
        "- Every natural α-amino acid except glycine (R = H) is optically active.\n" +
        "- In water an amino acid exists as a dipolar ion (zwitter ion), H₃N⁺-CHR-COO⁻.",
      table: {
        columns: ["Type", "Meaning", "Examples"],
        rows: [
          { cells: ["Essential", "Cannot be made in the body; must come from food", "Threonine, methionine, tryptophan, isoleucine"] },
          { cells: ["Non-essential", "Made in the body itself", "Serine, aspartic acid, glutamine, proline"] },
        ],
      },
      selfCheckExample: {
        prompt: "Glycine is the only natural α-amino acid that is not optically active. Explain why.",
        steps: [
          "Glycine is H₂N-CH₂-COOH: its side group R is a hydrogen atom.",
          "So the α-carbon carries two identical H atoms besides NH₂ and COOH.",
          "A carbon with two identical groups is not asymmetric, so glycine has no chiral centre.",
          "In every other amino acid R is not H, the α-carbon holds four different groups, and the molecule is optically active.",
        ],
        answer: "Its α-carbon carries two hydrogen atoms, so it is not asymmetric.",
      },
      practiceSet: [
        { prompt: "Write the general formula of an α-amino acid.", answer: "H₂N-CHR-COOH" },
        { prompt: "Is tryptophan an essential or a non-essential amino acid?", answer: "Essential" },
        { prompt: "Name the amino acid whose side group R is CH₃.", answer: "Alanine" },
      ],
      pyqExampleId: "35cbb52a-9541-4900-a96f-c57e833c034b",
      traps: [
        {
          title: "Writing 'amino acids' without the α",
          body: "The monomer of proteins, and the only product of their hydrolysis, is α-amino acids: the amino and carboxyl groups sit on the same carbon. Write the α in the blank.",
        },
        {
          title: "Essential read as more important",
          body: "Essential means the body CANNOT make it, so the food must supply it. Non-essential amino acids are needed just as much; the body simply makes them itself.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcbm-peptide-levels",
      name: "Peptide linkage, the levels of structure and denaturation",
      intuition:
        "Strong covalent links hold the beads in order; weak hydrogen bonds then coil and fold the string into its working shape. Heat or acid easily breaks the weak bonds, so the protein loses its shape and its job, but the string of beads is still whole.",
      definition:
        "- **Peptide linkage:** the amide bond -CO-NH- formed when the COOH of one α-amino acid joins the NH₂ of another with the loss of a water molecule.\n" +
        "- Two amino acids give a **dipeptide** (one peptide bond), three a **tripeptide** (two bonds), many a **polypeptide**. A polypeptide of more than a hundred residues, of molecular mass above 10,000 u, is called a protein.\n" +
        "- **Primary structure:** the sequence in which the amino acids are linked.\n" +
        "- **Secondary structure:** the α-helix or the β-pleated sheet, held by hydrogen bonds between C=O and N-H groups.\n" +
        "- **Tertiary structure:** further folding of the chain, held by hydrogen bonds, disulphide links, van der Waals and electrostatic forces. **Quaternary:** the arrangement of two or more chains (subunits).\n" +
        "- **Denaturation:** a change of temperature or pH breaks the hydrogen bonds; the helix uncoils and the protein loses its biological activity. Secondary and tertiary structures are destroyed; the primary structure stays intact. Examples: egg white coagulating on boiling, and milk curdling as bacteria form lactic acid.",
      table: {
        columns: ["Level", "What it is", "Held by"],
        rows: [
          {
            cells: ["Primary", "The order of the amino acids", "Peptide (covalent) bonds"],
            noteAmber: "Board 2025 blank: a third amino acid joined to a dipeptide gives a tripeptide.",
            pyqExampleId: "fe1c7bc7-4172-4a01-9828-7d5d5e64977e",
          },
          { cells: ["Secondary", "α-Helix or β-pleated sheet", "Hydrogen bonds"] },
          { cells: ["Tertiary", "Folding of the whole chain", "Hydrogen bonds, disulphide links, other forces"] },
          { cells: ["Quaternary", "Arrangement of two or more chains", "The same weak forces between chains"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the equation for the dipeptide formed when the carboxyl group of alanine joins the amino group of glycine. How many peptide bonds does a pentapeptide contain?",
        steps: [
          "Alanine is \\(\\text{H}_2\\text{N-CH(CH}_3\\text{)-COOH}\\) and glycine is \\(\\text{H}_2\\text{N-CH}_2\\text{-COOH}\\).",
          "The OH of alanine's COOH and an H of glycine's NH₂ leave as water: \\(\\text{H}_2\\text{N-CH(CH}_3\\text{)-COOH} + \\text{H}_2\\text{N-CH}_2\\text{-COOH} \\rightarrow \\text{H}_2\\text{N-CH(CH}_3\\text{)-CO-NH-CH}_2\\text{-COOH} + \\text{H}_2\\text{O}\\).",
          "The new -CO-NH- group is the peptide bond; the dipeptide is alanylglycine.",
          "Each bond joins two neighbours, so a chain of five amino acids has five minus one bonds.",
        ],
        answer: "Alanylglycine, with one peptide bond; a pentapeptide has four peptide bonds.",
      },
      practiceSet: [
        { prompt: "How many peptide bonds does a tripeptide contain?", answer: "Two" },
        { prompt: "Which bonds hold the α-helix of a protein in shape?", answer: "Hydrogen bonds between C=O and N-H groups" },
        { prompt: "What causes milk to curdle, and what change does it make to the milk protein?", answer: "Lactic acid formed by bacteria; it denatures the protein" },
      ],
      pyqExampleId: "ae63aa4e-8c07-43f6-9079-8ee27ed50fd6",
      traps: [
        {
          title: "Denaturation breaking the chain",
          body: "Denaturation destroys the secondary and tertiary structures by breaking hydrogen bonds. The peptide bonds, and so the primary structure, stay intact.",
        },
        {
          title: "Writing the peptide link as -CO-O-",
          body: "A peptide link is the amide group -CO-NH-, made from COOH and NH₂ with loss of water. The ester link -CO-O- belongs to fats, not proteins.",
        },
        {
          title: "Counting one bond per amino acid",
          body: "A chain of n amino acids has n minus one peptide bonds: a tripeptide has two, not three.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcbm-protein-shapes",
      name: "Fibrous and globular proteins, and where proteins come from",
      intuition:
        "Shape decides the job. Chains lying side by side make tough threads for hair and muscle that water cannot pull apart; chains rolled into a ball travel in body fluids, so they dissolve.",
      definition:
        "- **Fibrous proteins:** the polypeptide chains run parallel and are held together by hydrogen and disulphide bonds, giving a fibre. Generally **insoluble in water**. Examples: keratin (hair, wool, silk) and myosin (muscles).\n" +
        "- **Globular proteins:** the chains coil round into a spherical shape. Usually **soluble in water**. Examples: insulin and albumins.\n" +
        "- **Chief sources of proteins:** milk, cheese, pulses, peanuts, fish and meat (eggs and soybean too).",
      table: {
        columns: ["Point", "Fibrous proteins", "Globular proteins"],
        rows: [
          { cells: ["Shape", "Long chains side by side, like a thread", "Chains coiled into a sphere"] },
          { cells: ["Solubility in water", "Generally insoluble", "Usually soluble"] },
          {
            cells: ["Examples", "Keratin, myosin", "Insulin, albumins"],
            noteAmber: "Board 2024 true or false: 'Keratin is a globular protein' is False.",
            pyqExampleId: "b9b3a6cf-723d-470a-a092-bc8645c7a1ec",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Silk thread does not dissolve in water, while egg albumin dissolves. Classify each protein by shape and give the reason.",
        steps: [
          "Silk is a keratin: its chains lie parallel and are held by hydrogen and disulphide bonds, so it forms a fibre.",
          "Fibrous proteins are generally insoluble in water, which fits silk.",
          "Albumin's chains coil into a spherical shape, so it is a globular protein.",
          "Globular proteins are usually soluble in water, which fits albumin.",
        ],
        answer: "Silk: fibrous (parallel chains, insoluble). Albumin: globular (spherical, soluble).",
      },
      practiceSet: [
        { prompt: "Name a fibrous protein found in muscles.", answer: "Myosin" },
        { prompt: "Is insulin a fibrous or a globular protein?", answer: "Globular" },
        { prompt: "Name two plant sources of protein.", answer: "Pulses and peanuts" },
      ],
      pyqExampleId: "9f982b2e-1f94-430f-b7e0-b76be7b215a5",
      traps: [
        {
          title: "Keratin called globular",
          body: "Keratin (hair, wool, silk) is fibrous and insoluble. Insulin and albumins are the globular examples.",
        },
        {
          title: "A difference with one side missing",
          body: "Each point of a 'differences' answer names both kinds on the same feature: 'fibrous proteins are insoluble, globular proteins are usually soluble'. Half a point earns no mark.",
        },
      ],
    },
  ],
};
