import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins: Amino Acids, Peptide Bond, Structure and Denaturation",
  oneLineDefinition:
    "What α-amino acids are and why they exist as zwitter ions, how the peptide bond links them into polypeptides, the four levels of protein structure with fibrous and globular proteins, and denaturation.",
  whyItMatters:
    "24 questions, from every UP paper of 2023 to 2026 (nine in 2023, two in 2024, four in 2025, nine in 2026), and only one of them is an MCQ: this page is written answers. The paper keeps asking for short notes and explanations of four things: the peptide bond with an example (2023, 2025, 2026), the levels of protein structure (every year, and all four levels in one answer in 2025 and 2026), denaturation (2023 and 2026) and the zwitter ion (2023 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcbm-aminoacids",
      name: "α-Amino acids and the zwitter ion",
      intuition:
        "An amino acid carries an acid group and a base group on the same small molecule. In water the acid end gives its proton straight to the base end of the same molecule. The result is one particle with a plus charge at one end and a minus charge at the other, neutral overall. Such a particle behaves like a salt, which is why amino acids are crystalline and melt so high.",
      definition:
        "- **Amino acids** contain an amino group (NH₂) and a carboxyl group (COOH). Proteins give only **α-amino acids** on hydrolysis, R−CH(NH₂)−COOH, the R group differing (glycine R = H, alanine R = CH₃). Amino acids are the structural units of proteins.\n" +
        "- **Acidic, basic or neutral:** more COOH than NH₂ groups makes an amino acid acidic, more NH₂ than COOH makes it basic, equal numbers make it neutral.\n" +
        "- **Essential amino acids** cannot be made in the body and must come from the diet (valine, leucine, lysine). **Non-essential** ones are made in the body (glycine, alanine).\n" +
        "- **Zwitter ion:** in aqueous solution the COOH loses a proton and the NH₂ accepts it, giving a dipolar ion. It carries both a positive and a negative charge but is neutral overall.\n" +
        "- Because of this, amino acids are colourless, crystalline, water-soluble, high-melting solids that behave like **salts**, and they are **amphoteric**: they react with both acids and bases.\n" +
        "- Except glycine, natural α-amino acids are optically active (the α-carbon is asymmetric); most have the **L-configuration**.",
      formula: {
        label: "Zwitter ion of an α-amino acid",
        latex: "\\text{H}_2\\text{N}{-}\\text{CHR}{-}\\text{COOH} \\rightleftharpoons \\text{H}_3\\overset{+}{\\text{N}}{-}\\text{CHR}{-}\\text{COO}^-",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "the side chain that differs from one amino acid to another" }],
      },
      authoredExample: {
        prompt: "Explain why amino acids have higher melting points and greater solubility in water than the corresponding halo acids.",
        steps: [
          "In an amino acid the COOH gives its proton to the NH₂ of the same molecule, forming the zwitter ion \\(\\text{H}_3\\overset{+}{\\text{N}}{-}\\text{CHR}{-}\\text{COO}^-\\).",
          "These dipolar ions attract one another strongly, as the ions of a salt do, so a lot of energy is needed to melt the crystal.",
          "A halo acid such as \\(\\text{ClCH}_2\\text{COOH}\\) has no basic group, so it stays as neutral covalent molecules with weaker forces between them.",
          "The charged ends of the zwitter ion are strongly attracted to water molecules, so amino acids also dissolve better.",
        ],
        answer: "Amino acids exist as salt-like zwitter ions; halo acids are covalent molecules",
      },
      selfCheckExample: {
        prompt: "Lysine has two amino groups and one carboxyl group. Is it acidic, basic or neutral? Is it essential or non-essential?",
        steps: [
          "More amino groups than carboxyl groups makes an amino acid basic.",
          "Lysine cannot be made in the body and must come from food, so it is essential.",
        ],
        answer: "Basic; essential",
      },
      practiceSet: [
        { prompt: "Which natural α-amino acid is not optically active, and why?", answer: "Glycine: its α-carbon carries two hydrogen atoms, so it is not asymmetric" },
        { prompt: "What does \"amphoteric\" mean for an amino acid?", answer: "In the zwitter ion form it reacts with both acids and bases" },
        { prompt: "Name two non-essential amino acids.", answer: "Glycine and alanine" },
      ],
      pyqExampleId: "1f42fe85-f3a6-4563-ae4f-862407579dc4",
      traps: [
        {
          title: "\"Essential\" means the body cannot make it",
          body: "Every amino acid is needed. Essential ones are those the body cannot synthesise, so they must come in the diet.",
        },
        {
          title: "A zwitter ion is neutral overall",
          body: "Write both charges, H₃N⁺ and COO⁻, and then say the ion is neutral as a whole. Leaving out either charge loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcbm-peptide",
      name: "Peptide bond and polypeptides",
      intuition:
        "Two amino acids join head to tail. The COOH of one meets the NH₂ of the other, a water molecule leaves, and an amide group, CO−NH, stays behind as the link. Every new link adds one more amino acid, so a long chain grows one unit at a time.",
      definition:
        "- **Peptide bond (peptide linkage):** the amide, **−CO−NH−**, formed between the COOH group of one α-amino acid and the NH₂ group of another, with the **loss of a water molecule**.\n" +
        "- Two amino acids give a **dipeptide**; three give a **tripeptide** with two peptide bonds; then tetra-, penta- and hexapeptides.\n" +
        "- More than ten amino acids give a **polypeptide**. A polypeptide with more than a hundred amino acid residues and a molecular mass above 10,000 u is called a **protein**. The line is not sharp: insulin, with 51 amino acids, is called a protein.\n" +
        "- The dipeptide is named from the amino acid whose COOH is used: glycine's COOH with alanine's NH₂ gives **glycylalanine** (Gly-Ala).\n" +
        "- **Glycosidic bond** (asked with the peptide bond in 2026): the oxygen bridge, C−O−C, joining two monosaccharide units, also formed with loss of water. It is found in disaccharides and polysaccharides.",
      formula: {
        label: "Formation of a dipeptide",
        latex: "\\text{H}_2\\text{N}{-}\\text{CHR}{-}\\text{COOH} + \\text{H}_2\\text{N}{-}\\text{CHR}'{-}\\text{COOH} \\rightarrow \\text{H}_2\\text{N}{-}\\text{CHR}{-}\\text{CO}{-}\\text{NH}{-}\\text{CHR}'{-}\\text{COOH} + \\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{R},\\ \\text{R}'\\)", meaning: "side chains of the two amino acids" },
          { symbol: "\\(\\text{CO}{-}\\text{NH}\\)", meaning: "the peptide bond left between them" },
        ],
      },
      authoredExample: {
        prompt: "The carboxyl group of alanine combines with the amino group of glycine. Write the equation, mark the peptide bond and name the dipeptide.",
        steps: [
          "Alanine is \\(\\text{H}_2\\text{N}{-}\\text{CH(CH}_3){-}\\text{COOH}\\); glycine is \\(\\text{H}_2\\text{N}{-}\\text{CH}_2{-}\\text{COOH}\\).",
          "The OH of alanine's COOH and one H of glycine's NH₂ leave as water:",
          "\\(\\text{H}_2\\text{N}{-}\\text{CH(CH}_3){-}\\text{COOH} + \\text{H}_2\\text{N}{-}\\text{CH}_2{-}\\text{COOH} \\rightarrow \\text{H}_2\\text{N}{-}\\text{CH(CH}_3){-}\\text{CO}{-}\\text{NH}{-}\\text{CH}_2{-}\\text{COOH} + \\text{H}_2\\text{O}\\)",
          "The CO−NH group in the middle is the peptide bond.",
          "Alanine's COOH was used, so the dipeptide is alanylglycine (Ala-Gly).",
        ],
        answer: "Alanylglycine, H₂N−CH(CH₃)−CO−NH−CH₂−COOH, joined by one peptide bond",
      },
      selfCheckExample: {
        prompt: "Five amino acids are joined in one open chain. What is the product called, how many peptide bonds does it have, and how many water molecules were lost?",
        steps: [
          "Five amino acids make a pentapeptide.",
          "Each bond joins two neighbours, so there are four peptide bonds.",
          "One water molecule leaves for each bond: four.",
        ],
        answer: "A pentapeptide; 4 peptide bonds; 4 water molecules",
      },
      practiceSet: [
        { prompt: "When is a chain of amino acids called a polypeptide?", answer: "When more than ten amino acids are linked by peptide bonds" },
        { prompt: "Give one difference between a peptide bond and a glycosidic bond.", answer: "A peptide bond (CO−NH) joins amino acids; a glycosidic bond (C−O−C) joins monosaccharide units" },
        { prompt: "When is a polypeptide called a protein?", answer: "When it has more than a hundred amino acid residues and a molecular mass above 10,000 u" },
      ],
      pyqExampleId: "95f1b1ba-81c1-4676-b916-c4588a54ec8e",
      traps: [
        {
          title: "Gly-Ala and Ala-Gly are different",
          body: "The amino acid whose COOH forms the bond is named first. Glycine's COOH with alanine's NH₂ is glycylalanine; the reverse is alanylglycine.",
        },
        {
          title: "Show the water that is lost",
          body: "\"Explain with an example\" needs the full equation with H₂O on the right and the CO−NH group pointed out. A bare definition gets only half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-levels",
      name: "Levels of protein structure, and fibrous and globular proteins",
      intuition:
        "Think of a telephone cord. The order of beads on the wire is the primary structure. The wire coiling into a spring is the secondary structure. The spring folding into a knot is the tertiary structure. Several knotted cords packed together make the quaternary structure.",
      definition:
        "- **Primary structure:** the **sequence** in which amino acids are linked in each polypeptide chain. Any change in this sequence gives a different protein.\n" +
        "- **Secondary structure:** the shape a long chain takes because of hydrogen bonds between the C=O and N−H groups of peptide bonds. **α-Helix:** the chain twists into a **right-handed** screw; the NH of each residue is hydrogen bonded to the C=O of an adjacent turn. **β-Pleated sheet:** chains are stretched almost fully, laid side by side and held by **intermolecular** hydrogen bonds, like the folds of drapery.\n" +
        "- **Tertiary structure:** the overall folding of the chain, which gives the two shapes, fibrous and globular. The 2° and 3° structures are held by **hydrogen bonds, disulphide linkages, van der Waals forces and electrostatic attraction**.\n" +
        "- **Quaternary structure:** in a protein of two or more chains (sub-units), the arrangement of the sub-units with respect to one another. Haemoglobin is the common example.\n" +
        "- **Fibrous proteins:** chains run parallel, held by hydrogen and disulphide bonds; generally **insoluble** in water (keratin in hair, wool and silk; myosin in muscle). **Globular proteins:** chains coil into a sphere; usually **soluble** (insulin, albumins).\n" +
        "- **Uses:** proteins build the body and are needed for growth and maintenance; almost all enzymes are proteins; insulin is a protein hormone; keratin forms hair and myosin muscle. **Sources:** milk, cheese, pulses, peanuts, fish, meat.",
      table: {
        columns: ["Level or type", "What it is", "Held by or example"],
        rows: [
          {
            cells: ["Primary", "Sequence of amino acids in the chain", "Peptide bonds"],
            noteAmber: "2025 asked for the primary structure on its own as a short part.",
            pyqExampleId: "7c95ee22-6cf4-4cc3-a1ab-d0626353c612",
          },
          { cells: ["Secondary: α-helix", "Right-handed coil of one chain", "Hydrogen bonds between turns of the same chain"] },
          { cells: ["Secondary: β-pleated sheet", "Stretched chains side by side", "Hydrogen bonds between neighbouring chains"] },
          { cells: ["Tertiary", "Further folding into fibrous or globular shape", "Hydrogen bonds, disulphide links, van der Waals and electrostatic forces"] },
          { cells: ["Quaternary", "Arrangement of two or more sub-units", "Haemoglobin"] },
          {
            cells: ["Fibrous protein", "Parallel chains forming fibres; insoluble in water", "Keratin, myosin"],
            noteAmber: "2026 asked to differentiate fibrous and globular proteins.",
            pyqExampleId: "f5922c94-58a6-47ff-8ad9-90765bb2c85a",
          },
          { cells: ["Globular protein", "Chains coiled into a sphere; soluble in water", "Insulin, albumins"] },
          {
            cells: ["Sources of protein", "Foods rich in protein", "Milk, cheese, pulses, peanuts, fish, meat"],
            noteAmber: "2026 asked for the main sources of protein.",
            pyqExampleId: "f5fcd47d-721b-402d-8e5e-b08462830879",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A protein is made of a single polypeptide chain. Which level of structure can it not have, and why?",
        steps: [
          "Quaternary structure is the arrangement of two or more sub-units.",
          "With only one chain there are no sub-units to arrange.",
        ],
        answer: "Quaternary structure; it needs two or more polypeptide chains",
      },
      practiceSet: [
        { prompt: "Which bonds stabilise the α-helix?", answer: "Hydrogen bonds between the NH of one residue and the C=O of an adjacent turn of the same chain" },
        { prompt: "Name the four forces that hold the secondary and tertiary structures.", answer: "Hydrogen bonds, disulphide linkages, van der Waals forces and electrostatic forces of attraction" },
        { prompt: "Classify keratin and albumin as fibrous or globular.", answer: "Keratin is fibrous; albumin is globular" },
      ],
      pyqExampleId: "ca2986c8-c268-4395-be36-ebbec18f5ae6",
      traps: [
        {
          title: "Primary structure is a sequence, not a shape",
          body: "Write \"the sequence of amino acids in the chain\". The coil and the sheet belong to the secondary structure.",
        },
        {
          title: "Helix bonds are within a chain, sheet bonds between chains",
          body: "In the α-helix hydrogen bonds join turns of one chain; in the β-pleated sheet they join neighbouring chains. Mixing these up is the common slip in a 5-mark answer on all four levels.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-denature",
      name: "Native protein and denaturation",
      intuition:
        "A protein works only while it keeps its exact folded shape, and that shape is held by weak hydrogen bonds. Heat or a change in acidity breaks those weak bonds, so the folds open and the coils unwind. The chain of amino acids is still there, but the shape, and with it the protein's job, is gone.",
      definition:
        "- A **native protein** is a protein in its biological system, with a unique three-dimensional structure and biological activity.\n" +
        "- **Denaturation:** when a native protein meets a **physical change** (such as a change in temperature) or a **chemical change** (such as a change in pH), its **hydrogen bonds are disturbed**. The globules unfold, the helix uncoils and the protein **loses its biological activity**.\n" +
        "- The **secondary and tertiary structures are destroyed**, but the **primary structure remains intact**: no peptide bond breaks.\n" +
        "- **Examples:** coagulation of egg white on boiling; curdling of milk by lactic acid formed by bacteria in the milk.",
      table: {
        columns: ["Feature", "During denaturation"],
        rows: [
          { cells: ["Primary structure (sequence)", "Remains intact"] },
          { cells: ["Secondary and tertiary structure", "Destroyed: globules unfold, helix uncoils"] },
          { cells: ["Biological activity", "Lost"] },
          {
            cells: ["Example from heat", "Egg white coagulates on boiling"],
            noteAmber: "2026 asked for a short note on denaturation, with examples, in three different questions.",
            pyqExampleId: "42538da1-0f9b-48c3-9097-55dbfa4ff40f",
          },
          { cells: ["Example from a change in pH", "Milk curdles as bacteria form lactic acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Milk is left to turn into curd. Which kind of change acts on the milk protein, and which level of its structure survives?",
        steps: [
          "Bacteria form lactic acid, so the pH changes: a chemical change.",
          "Hydrogen bonds break and the folded shape is lost, but the peptide bonds do not break.",
          "So the primary structure, the sequence of amino acids, survives.",
        ],
        answer: "A change in pH (chemical); the primary structure survives",
      },
      practiceSet: [
        { prompt: "What is a native protein?", answer: "A protein in its biological system, with its unique three-dimensional structure and biological activity" },
        { prompt: "Which bonds are disturbed when a protein is denatured?", answer: "Hydrogen bonds" },
        { prompt: "Name one physical and one chemical cause of denaturation.", answer: "Change in temperature (heating); change in pH" },
      ],
      pyqExampleId: "f1c57fbf-286b-46d7-8b76-d458a6c2a818",
      traps: [
        {
          title: "Denaturation does not break peptide bonds",
          body: "Only the 2° and 3° structures go. Say plainly that the primary structure remains intact; that line is worth a mark.",
        },
        {
          title: "A short note needs an example",
          body: "End every denaturation note with egg white on boiling or curdling of milk. A definition without an example is a thin answer for the marks.",
        },
      ],
    },
  ],
};
