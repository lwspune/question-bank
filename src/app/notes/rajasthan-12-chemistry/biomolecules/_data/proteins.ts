import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins: Essential Amino Acids, Fibrous Proteins and Denaturation",
  oneLineDefinition:
    "Proteins are chains of about twenty kinds of α-amino acids joined by peptide bonds; ten of those amino acids are essential and must come from food, the chains form fibrous or globular proteins, and heat or a change of pH denatures them.",
  whyItMatters:
    "5 questions, the busiest page of the chapter. The 2025 and 2026 papers each put one amino acid MCQ here (pick the non-essential one in 2025, the essential one in 2026), and in both answers the odd one out turned on glycine or valine. The 2025 paper also asked for two fibrous proteins, the 2026 paper a written answer explaining denaturation, and the 2020 paper the amino acid that is optically inactive.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcbm-diet-aminos",
      name: "α-Amino acids: essential, non-essential and the odd glycine",
      intuition:
        "Think of the body as a kitchen that can cook some ingredients itself and must buy the rest. The amino acids it can make are non-essential; the ten it cannot make are essential, and only food can bring them in. Glycine is the simplest ingredient of all: so plain that it has no mirror image.",
      definition:
        "- An **α-amino acid** has an amino group and a carboxyl group on the same carbon: H₂N-CHR-COOH. Proteins are built from about twenty of them.\n" +
        "- **Essential amino acids** cannot be made in the body and must be supplied by the diet. Ten are essential: valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan and histidine.\n" +
        "- **Non-essential amino acids** are made in the body: glycine, alanine, glutamic acid, aspartic acid, glutamine, asparagine, serine, cysteine, tyrosine and proline.\n" +
        "- By the count of groups: equal numbers of NH₂ and COOH make an amino acid **neutral**, more NH₂ makes it **basic**, more COOH makes it **acidic**.\n" +
        "- **Optical activity:** in every natural α-amino acid except glycine the α-carbon carries four different groups, so it is asymmetric and the acid is optically active. Most natural amino acids have the L-configuration.\n" +
        "- **Glycine** is H₂N-CH₂-COOH: its R is a hydrogen atom, so the α-carbon holds two H atoms and has no chiral centre.",
      table: {
        columns: ["Amino acid", "Essential or not", "Point to remember"],
        rows: [
          {
            cells: ["Glycine", "Non-essential", "R is H; the only natural amino acid that is optically inactive"],
            noteAmber: "Board 2025 MCQ: glycine is the non-essential one when the other choices are valine, leucine and lysine.",
            pyqExampleId: "b96046d2-c234-4874-9de0-5519d8f6f827",
          },
          { cells: ["Alanine", "Non-essential", "R is CH₃; optically active"] },
          { cells: ["Valine", "Essential", "R is CH(CH₃)₂; must come from food"] },
          { cells: ["Lysine", "Essential", "Two NH₂ groups and one COOH, so basic"] },
          { cells: ["Aspartic acid", "Non-essential", "Two COOH groups and one NH₂, so acidic"] },
          { cells: ["Tryptophan", "Essential", "Must come from food"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify lysine, aspartic acid and alanine as acidic, basic or neutral amino acids. Give the reason for each.",
        steps: [
          "Lysine has two amino groups and one carboxyl group: more NH₂ than COOH, so it is basic.",
          "Aspartic acid has two carboxyl groups and one amino group: more COOH than NH₂, so it is acidic.",
          "Alanine, H₂N-CH(CH₃)-COOH, has one of each: equal numbers, so it is neutral.",
        ],
        answer: "Lysine: basic. Aspartic acid: acidic. Alanine: neutral.",
      },
      practiceSet: [
        { prompt: "How many of the amino acids found in proteins are essential?", answer: "Ten" },
        { prompt: "Is histidine essential or non-essential?", answer: "Essential" },
        { prompt: "Which carbon atom of alanine is asymmetric?", answer: "The α-carbon, which carries H, CH₃, NH₂ and COOH" },
      ],
      pyqExampleId: "b87564ff-8d68-4989-bc94-45824bd5a564",
      traps: [
        {
          title: "Glycine ticked as essential",
          body: "Glycine is the simplest amino acid and the body makes it, so it is non-essential. In an MCQ on essential amino acids, glycine, proline and tyrosine are the wrong choices; valine, leucine and lysine are essential.",
        },
        {
          title: "Essential taken to mean 'needed more'",
          body: "Every amino acid is needed. Essential only means the body cannot make it, so the diet must supply it.",
        },
        {
          title: "Calling every amino acid optically active",
          body: "Glycine is the exception: its α-carbon carries two hydrogen atoms, so it has no chiral centre. Name it, and give that reason, in a one-mark answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcbm-chain-shape",
      name: "Peptide bonds, and fibrous against globular proteins",
      intuition:
        "Amino acids click together end to end, the COOH of one to the NH₂ of the next, each click throwing out one water molecule. What the finished chain does next decides the protein: lie straight beside its neighbours and make a tough thread, or roll itself into a ball that dissolves.",
      definition:
        "- **Peptide bond:** the amide link -CO-NH- formed when the COOH of one amino acid joins the NH₂ of another with the loss of a water molecule.\n" +
        "- Two amino acids give a **dipeptide**; three a **tripeptide** (two peptide bonds); more than ten a **polypeptide**. A polypeptide of more than a hundred residues and molecular mass above 10,000 u is called a protein.\n" +
        "- **Fibrous proteins:** the chains lie parallel to one another, tied by hydrogen and disulphide bonds, so they form fibres. As a rule they are **insoluble in water**. Examples: keratin (hair, wool, silk) and myosin (muscles).\n" +
        "- **Globular proteins:** the chains coil round into a spherical shape. They are usually **soluble in water**. Examples: insulin and albumins.",
      table: {
        columns: ["Point", "Fibrous proteins", "Globular proteins"],
        rows: [
          { cells: ["Arrangement of chains", "Parallel, side by side", "Coiled into a sphere"] },
          { cells: ["Held by", "Hydrogen and disulphide bonds between chains", "Folding of the chain on itself"] },
          { cells: ["In water", "Generally insoluble", "Usually soluble"] },
          { cells: ["Examples", "Keratin (hair, wool, silk), myosin (muscle)", "Insulin, albumins"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Glycine's COOH group reacts with valine's NH₂ group. Write the equation for the dipeptide that forms, and mark the peptide bond.",
        steps: [
          "Glycine is \\(\\text{H}_2\\text{N-CH}_2\\text{-COOH}\\); valine is \\(\\text{H}_2\\text{N-CH(CH(CH}_3)_2\\text{)-COOH}\\).",
          "The OH of glycine's COOH and one H of valine's NH₂ leave together as water.",
          "\\(\\text{H}_2\\text{N-CH}_2\\text{-COOH} + \\text{H}_2\\text{N-CH(CH(CH}_3)_2\\text{)-COOH} \\rightarrow \\text{H}_2\\text{N-CH}_2\\text{-CO-NH-CH(CH(CH}_3)_2\\text{)-COOH} + \\text{H}_2\\text{O}\\)",
          "The new -CO-NH- group in the middle is the peptide bond; the product is glycylvaline.",
        ],
        answer: "Glycylvaline, H₂N-CH₂-CO-NH-CH(CH(CH₃)₂)-COOH, with one peptide bond (-CO-NH-).",
      },
      practiceSet: [
        { prompt: "How many peptide bonds does a hexapeptide contain?", answer: "Five" },
        { prompt: "Which kind of protein, fibrous or globular, is usually soluble in water?", answer: "Globular" },
        { prompt: "What name is given to the product when more than ten amino acids are linked?", answer: "A polypeptide" },
      ],
      pyqExampleId: "e3dc9f73-84d9-4cd1-a325-7694e60be4d8",
      traps: [
        {
          title: "Insulin given as a fibrous protein",
          body: "Insulin and albumins are globular and dissolve in water. For fibrous examples write keratin (hair, wool, silk) and myosin (muscle).",
        },
        {
          title: "One peptide bond per amino acid",
          body: "Each bond joins two neighbours, so n amino acids need n minus one bonds: a hexapeptide has five, not six.",
        },
        {
          title: "Leaving out where the protein is found",
          body: "'Keratin' alone is right, but 'keratin (in hair, wool, silk)' shows the examiner you know it. Add the place in brackets; it costs one second.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcbm-native-loss",
      name: "Levels of protein structure and denaturation",
      intuition:
        "A protein is a long string folded into a precise shape, and the shape is pinned by hundreds of weak hydrogen bonds. Heat or acid pulls out the pins: the folds fall open and the protein can no longer do its job, yet the string itself, the order of its beads, is not cut.",
      definition:
        "- **Primary structure:** the sequence in which the amino acids are linked in each polypeptide chain. A change in this sequence gives a different protein.\n" +
        "- **Secondary structure:** the shape the chain takes, an **α-helix** or a **β-pleated sheet**, from hydrogen bonds between the C=O and N-H groups of peptide bonds. The α-helix is a right-handed screw with each N-H bonded to the C=O of the next turn; in the β-pleated sheet stretched chains lie side by side, held by hydrogen bonds between chains.\n" +
        "- **Tertiary structure:** further folding of the chain. Hydrogen bonds, disulphide links, van der Waals and electrostatic forces hold the secondary and tertiary structures. **Quaternary structure:** the arrangement of two or more chains (subunits).\n" +
        "- **Native protein:** a protein in a living system, with its own three-dimensional shape and biological activity.\n" +
        "- **Denaturation:** a physical change (of temperature) or a chemical change (of pH) disturbs the hydrogen bonds; the globules unfold, the helix uncoils and the protein loses its biological activity. **The secondary and tertiary structures are destroyed; the primary structure stays intact.**\n" +
        "- Examples: egg white coagulating on boiling; milk curdling as bacteria in it form lactic acid.",
      table: {
        columns: ["Level", "What it describes", "On denaturation"],
        rows: [
          { cells: ["Primary", "The order of amino acids, held by peptide bonds", "Stays intact"] },
          { cells: ["Secondary", "α-Helix or β-pleated sheet, held by hydrogen bonds", "Destroyed: the helix uncoils"] },
          { cells: ["Tertiary", "Further folding into a fibrous or globular shape", "Destroyed: the globule unfolds"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the α-helix of a protein, which groups are hydrogen bonded to each other, and which way does the helix twist?",
        steps: [
          "The chain twists so that it can form all possible hydrogen bonds.",
          "The N-H group of each amino acid residue forms a hydrogen bond with the C=O group of the adjacent turn of the helix.",
          "The twist is that of a right-handed screw.",
        ],
        answer: "N-H of each residue to C=O of the next turn; a right-handed helix.",
      },
      practiceSet: [
        { prompt: "Which level of protein structure is the sequence of amino acids?", answer: "Primary structure" },
        { prompt: "Name the two common secondary structures of proteins.", answer: "α-Helix and β-pleated sheet" },
        { prompt: "What is a native protein?", answer: "A protein in a living system with its own three-dimensional shape and biological activity" },
      ],
      pyqExampleId: "affae664-aaa6-4937-a9f0-53f6cb56ce52",
      traps: [
        {
          title: "Saying denaturation cuts the chain",
          body: "Denaturation breaks hydrogen bonds, not peptide bonds. The secondary and tertiary structures go; the primary structure (the amino acid sequence) survives.",
        },
        {
          title: "Explaining denaturation with no cause or example",
          body: "A full answer names the cause (a change of temperature or pH), the result (hydrogen bonds broken, loss of biological activity, primary structure intact) and one example (egg white on boiling, or curdling of milk).",
        },
        {
          title: "The β-pleated sheet held inside one chain",
          body: "In the α-helix the hydrogen bonds join turns of the same chain. In the β-pleated sheet they join neighbouring chains laid side by side.",
        },
      ],
    },
  ],
};
