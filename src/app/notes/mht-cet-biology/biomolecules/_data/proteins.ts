import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins",
  oneLineDefinition:
    "Amino acids and their charge, basic and acidic proteins, simple and conjugated proteins, and the four levels of protein structure with the bonds that hold each one.",
  whyItMatters:
    "5 questions, all from the 2026 shifts, two of them MODERATE. Basic amino acids were asked twice (23 April Shift II and 25 April Shift II, both wanting lysine and arginine). One asked for the protein that is not conjugated, and two asked which bonds matter in protein structure: the tertiary structure, and where hydrogen bonds play no part.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbapr-amino",
      name: "Amino acids, charge and the classes of proteins",
      intuition:
        "Every amino acid has the same backbone: an amino group, an acid group and a hydrogen on one carbon. What makes each one different is its side group. If the side group carries an extra amino group the amino acid is basic and picks up a positive charge in the body; a protein full of such amino acids behaves the same way.",
      definition:
        "- An **amino acid** has a central carbon carrying an **amino group (NH₂)**, a **carboxyl group (COOH)**, a hydrogen atom and a **side group (R)**. About **20** kinds build proteins.\n" +
        "- Amino acids join by **peptide bonds**, formed by condensation between the carboxyl group of one and the amino group of the next.\n" +
        "- **Basic amino acids:** **lysine, arginine**, histidine. **Acidic amino acids:** **aspartic acid, glutamic acid**. Most of the rest, such as glycine, valine and methionine, are **neutral**.\n" +
        "- A protein with more basic amino acids exists as a **cation** (positive) at the body's **pH of 7.4**: a **basic protein**. **Histones**, which bind the negatively charged DNA, are basic proteins.\n\n" +
        "Classes of proteins:\n" +
        "- **Simple proteins** are made of **amino acids only**: albumins, globulins, **histones**.\n" +
        "- **Conjugated proteins** carry a **non-protein part** as well (a prosthetic group).\n" +
        "- **Derived proteins** come from the partial breakdown of other proteins, such as peptones.",
      table: {
        columns: ["Protein class", "Non-protein part", "Example"],
        rows: [
          {
            cells: ["Simple protein", "None, amino acids only", "Histones, albumins, globulins"],
            noteAmber: "23 April 2026 Shift I: histones were the only choice that is not a conjugated protein.",
            pyqExampleId: "4bc5e1c3-d70b-4d29-b9f2-48e08f5b176e",
          },
          { cells: ["Glycoprotein (conjugated)", "Carbohydrate", "Mucin"] },
          { cells: ["Chromoprotein (conjugated)", "Coloured group (haem)", "Haemoglobin"] },
          { cells: ["Phosphoprotein (conjugated)", "Phosphate", "Casein of milk"] },
          { cells: ["Lipoprotein (conjugated)", "Lipid", "Lipoproteins of blood plasma"] },
        ],
      },
      pyqExampleId: "1c36f181-2eec-4381-88b9-8f7ee1ed21ad",
      selfCheckExample: {
        prompt: "A protein is rich in glutamic acid and aspartic acid. What charge does it carry at pH 7.4, and what is such a protein called?",
        steps: [
          "Glutamic acid and aspartic acid are acidic amino acids, with an extra acid group.",
          "At pH 7.4 those groups lose hydrogen ions, so the protein carries a negative charge and exists as an anion.",
        ],
        answer: "A negative charge; it is an acidic protein.",
      },
      practiceSet: [
        { prompt: "Name one acidic amino acid.", answer: "Aspartic acid (or glutamic acid)" },
        { prompt: "Is methionine a basic amino acid?", answer: "No, it is neutral" },
        { prompt: "What is the non-protein part of a glycoprotein?", answer: "A carbohydrate" },
        { prompt: "To which class of proteins does haemoglobin belong?", answer: "Conjugated protein (a chromoprotein)" },
      ],
      traps: [
        {
          title: "Both amino acids must be basic",
          body: "Lysine is basic, but **aspartic acid** is acidic and **methionine**, **valine** and **proline** are neutral. Only the pair **lysine and arginine** has both members basic, so check each name, not just the first.",
        },
        {
          title: "Histones are simple, though they sit on DNA",
          body: "Histones are found bound to DNA, so they look like part of a nucleoprotein. On their own they are **simple proteins**, made of amino acids only, and that makes them the answer in a \"which is NOT conjugated\" list beside mucin and haemoglobin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbapr-structure",
      name: "Levels of protein structure and their bonds",
      intuition:
        "A protein is first a string of beads, then the string coils or pleats, then the coiled string folds into a compact ball, and sometimes several balls pack together. Each step is held by a different kind of bond, and the questions ask you to match the step with its bond.",
      definition:
        "- **Primary structure:** the **sequence** of amino acids in the chain, held by **peptide bonds**.\n" +
        "- **Secondary structure:** the chain coils into an **α helix** or lies in a **β pleated sheet**. Both are held by **hydrogen bonds**.\n" +
        "- **Tertiary structure:** in large proteins such as **myoglobin** and enzymes the chain is looped, twisted and **folded back on itself** into a three-dimensional shape. The Balbharati book puts these folds down to **disulphide bonds**; hydrogen bonds, ionic bonds and hydrophobic interactions also help hold the shape.\n" +
        "- **Quaternary structure:** two or more chains packed together, as in **haemoglobin** (four chains).\n\n" +
        "Hydrogen bonds elsewhere: in **double-stranded DNA** they join the paired bases of the two strands. A **single strand** of DNA has no paired bases, so hydrogen bonds play no important role in it; its nucleotides are joined by phosphodiester bonds.",
      table: {
        columns: ["Level", "What it is", "Main bonds"],
        rows: [
          { cells: ["Primary", "Order of amino acids", "Peptide bonds"] },
          { cells: ["Secondary", "α helix or β pleated sheet", "Hydrogen bonds"] },
          { cells: ["Tertiary", "Chain folded into a 3D shape (myoglobin, enzymes)", "Disulphide bonds (with hydrogen and ionic bonds)"] },
          { cells: ["Quaternary", "Several chains together (haemoglobin)", "Bonds between the chains"] },
        ],
      },
      pyqExampleId: "dcfbbcb5-c75f-4ab6-812c-bdaf0ec9e1dd",
      selfCheckExample: {
        prompt: "Insulin is two short chains of amino acids. A student lists its amino acids in order, one after the other. Which level of structure has the student described, and which bond holds that level?",
        steps: [
          "The order of amino acids in a chain is the primary structure.",
          "That order is fixed by the peptide bonds between neighbouring amino acids.",
        ],
        answer: "The primary structure, held by peptide bonds.",
      },
      practiceSet: [
        { prompt: "Which bond holds the α helix of a protein?", answer: "The hydrogen bond" },
        { prompt: "Name a protein with quaternary structure.", answer: "Haemoglobin" },
        { prompt: "Which bonds form the primary structure of a protein?", answer: "Peptide bonds" },
        { prompt: "Name the two forms of secondary structure.", answer: "The α helix and the β pleated sheet" },
      ],
      traps: [
        {
          title: "Peptide bonds stop at the primary level",
          body: "Peptide bonds make the chain, not its folds. For the folding of the **tertiary** structure the book's answer is **disulphide bonds**; hydrogen bonds belong to the secondary structure, and glycosidic bonds join sugars.",
        },
        {
          title: "Single strand, no base pairing",
          body: "Hydrogen bonds hold the α helix, the pleated sheet and the two strands of DNA together. A **single strand** of DNA has no partner strand, so it is the one place in such a list where hydrogen bonds play no important role.",
        },
      ],
    },
  ],
};
