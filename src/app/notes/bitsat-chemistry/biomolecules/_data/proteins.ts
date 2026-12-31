import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_BI_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Amino Acids, Hormones, Vitamins and Nucleic Acids",
  title: "Amino Acids, Hormones, Vitamins and Nucleic Acids",
  oneLineDefinition:
    "Peptide sequences, protein shape, the ninhydrin colour and vitamin shortage diseases.",
  whyItMatters:
    "6 questions, 4 of them EASY. The peptide sequence problem has come up more than once, so learn its method.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcbi-peptide",
      name: "Counting peptide sequences",
      intuition:
        "A peptide has a direction. One end keeps the free amino group (N end) and the other keeps the free acid group (C end).",
      definition:
        "- Writing order starts at the **N terminus** and ends at the **C terminus**.\n" +
        "- \\(n\\) different amino acids, each used once, give \\(n!\\) sequences.\n" +
        "- A fixed end removes one amino acid and one place.\n" +
        "- **Glycine** is the only **achiral** natural amino acid.\n" +
        "- Apply the restriction on an end **first**, then arrange the rest.",
      formula: {
        label: "Sequences with a condition",
        latex: "N=(\\text{choices for the end})\\times(\\text{rest})!",
      },
      authoredExample: {
        prompt: "Leucine, glycine and lysine are each used once. How many tripeptides have glycine at the N end?",
        steps: [
          "The other two fill two places in \\(2!\\) ways.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Five different amino acids, one of them glycine, form a pentapeptide with glycine in the middle. How many sequences?",
        steps: [
          "The other four fill four places: \\(4!\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Tripeptides from three different amino acids, each once?", answer: "6" },
        { prompt: "Peptide bonds in a pentapeptide?", answer: "4" },
        { prompt: "Is valine chiral?", answer: "yes" },
        { prompt: "Dipeptides from glycine and alanine, each once?", answer: "2" },
      ],
      pyqExampleId: "b75bf603-aea9-4e71-b4d4-855a4a565740",
      traps: [
        {
          title: "Ignoring the condition on glycine",
          body: "Without checking chirality, the count at the N end is too large. Remove the achiral amino acid from that place.",
        },
        {
          title: "Using all arrangements",
          body: "\\(n!\\) counts every order. A fixed end lowers it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcbi-structure",
      name: "Protein structure and the ninhydrin test",
      intuition:
        "A protein chain folds into shapes held by weak bonds. Ninhydrin reacts with the amino group, so the kind of amino group decides the colour.",
      definition:
        "- **Primary**: sequence of amino acids, joined by peptide bonds.\n" +
        "- **Secondary**: \\(\\alpha\\) helix and \\(\\beta\\) sheet, held by **hydrogen bonds** between C=O and N-H.\n" +
        "- **Tertiary**: folding held by disulphide bonds, hydrogen bonds, ionic and van der Waals forces.\n" +
        "- **Ninhydrin** gives a **purple** colour with amino acids that have a free primary amino group.\n" +
        "- **Proline** has a secondary amino group in a ring and gives a **yellow** colour.",
      visualizationSlug: "biochem-protein-structure-levels",
      formula: {
        label: "Hydrogen bond in the helix",
        latex: "\\mathrm{C{=}O\\cdots H{-}N}",
      },
      authoredExample: {
        prompt: "Which bonds are not broken when a protein is denatured by gentle heating?",
        steps: [
          "Heat breaks the weak bonds that hold the shape.",
          "The chain stays joined.",
        ],
        answer: "Peptide bonds",
      },
      selfCheckExample: {
        prompt: "Which colour does ninhydrin give with alanine?",
        steps: [
          "Alanine has a free primary amino group.",
        ],
        answer: "Purple",
      },
      practiceSet: [
        { prompt: "Structure lost in denaturation besides tertiary?", answer: "secondary" },
        { prompt: "Bond that links amino acids?", answer: "peptide bond" },
        { prompt: "Folding of the whole chain is which level?", answer: "tertiary" },
        { prompt: "Sulphur bridge forms between which residues?", answer: "cysteine" },
      ],
      pyqExampleId: "2803dfa8-b953-4c5c-beab-5324dab3bb7b",
      traps: [
        {
          title: "Peptide bond as the helix bond",
          body: "Peptide bonds build the chain. They do not hold the coil. The coil is held by weak bonds between turns.",
        },
        {
          title: "All amino acids alike",
          body: "Not every amino acid gives the usual ninhydrin colour. Look for a ring that includes the nitrogen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitcbi-vitamin",
      name: "Vitamins and deficiency diseases",
      intuition:
        "Each vitamin does its own job in the body, so its shortage shows as a definite disease.",
      definition:
        "- **Fat soluble**: A, D, E, K. **Water soluble**: B group and C.\n" +
        "- Water soluble vitamins are not stored (except \\(B_{12}\\)) and must be taken regularly.",
      table: {
        columns: ["Vitamin","Name","Shortage causes"],
        rows: [
          { cells: ["A","Retinol","Night blindness"] },
          { cells: ["B1","Thiamine","Beri beri"] },
          { cells: ["B2","Riboflavin","Cheilosis (cracked lips), digestive trouble"] },
          { cells: ["B3","Niacin","Pellagra"] },
          { cells: ["B6","Pyridoxine","Convulsions"] },
          { cells: ["B12","Cyanocobalamin","Pernicious anaemia"] },
          { cells: ["C","Ascorbic acid","Scurvy"] },
          { cells: ["D","Calciferol","Rickets"] },
          { cells: ["K","Phylloquinone","Slow blood clotting"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child has soft, bent bones. Which vitamin is short?",
        steps: [
          "This is rickets.",
        ],
        answer: "Vitamin D",
      },
      practiceSet: [
        { prompt: "Disease due to lack of vitamin \\(C\\)?", answer: "scurvy" },
        { prompt: "Chemical name of vitamin \\(B_1\\)?", answer: "thiamine" },
        { prompt: "Which is fat soluble: B or K?", answer: "K" },
        { prompt: "Vitamin for pernicious anaemia?", answer: "\\(B_{12}\\)" },
      ],
      pyqExampleId: "c6970561-c1da-485e-8a4a-353b797c895a",
      traps: [
        {
          title: "Niacin and its neighbours",
          body: "Pellagra, beri beri and lip cracks belong to three different B vitamins. Do not swap them.",
        },
        {
          title: "Eye and skin signs",
          body: "Night blindness is a lack of vitamin A, not of a B vitamin.",
        },
        {
          title: "Name against number",
          body: "Options may use the chemical name or the letter. Learn both for each vitamin.",
        },
      ],
    },
  ],
};
