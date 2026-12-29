import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_BI_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins and Vitamins",
  title: "Proteins and Vitamins",
  oneLineDefinition:
    "Essential amino acids, types of protein, and vitamins with their sources and diseases.",
  whyItMatters:
    "16 questions: 7 from KEAM Pharmacy and 9 from KEAM Engineering (all EASY). Vitamins alone give five.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecbi-protein",
      name: "Amino acids and proteins",
      intuition:
        "A protein is a long chain of amino acids. The body can make some of them, and the others must come from food.",
      definition:
        "- **Essential** (10): valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan, histidine.\n" +
        "- **Non-essential**: glycine, alanine, serine, tyrosine, glutamine, glutamic acid, aspartic acid, asparagine, cysteine, proline.\n" +
        "- Glycine is the only one that is not optically active.\n" +
        "- **Peptide bond**: \\(\\mathrm{-CO-NH-}\\). Hydrolysis gives amino acids.\n" +
        "- **Fibrous**: keratin (hair, wool), myosin (muscle). **Globular**: insulin, albumin.\n" +
        "- **Denaturation** breaks secondary and tertiary structure, not the primary.\n" +
        "- Cysteine and methionine contain sulphur.\n" +
        "- One letter codes that are easy to miss: F phenylalanine, Q glutamine, W tryptophan, Y tyrosine, K lysine.",
      visualizationSlug: "biochem-protein-structure-levels",
      formula: {
        label: "Peptide bond",
        latex: "{-}COOH+H_2N{-}\\rightarrow{-}CO{-}NH{-}+H_2O",
      },
      authoredExample: {
        prompt: "Which structure of a protein survives when an egg is boiled?",
        steps: [
          "Heat breaks weak bonds, not peptide bonds.",
        ],
        answer: "The primary structure",
      },
      selfCheckExample: {
        prompt: "How many peptide bonds has a chain of 5 amino acids?",
        steps: [
          "One less than the number of units.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Protein of hair?", answer: "keratin" },
        { prompt: "Is glycine chiral?", answer: "no" },
        { prompt: "Shape of insulin: fibrous or globular?", answer: "globular" },
        { prompt: "Is valine essential?", answer: "yes" },
      ],
      pyqExampleId: "0e8f3638-1a24-455b-a594-6daef57c8372",
      traps: [
        {
          title: "Look-alike names",
          body: "Threonine is essential, tyrosine is not. Glutamine is made in the body.",
        },
        {
          title: "Two fibrous proteins",
          body: "Keratin is fibrous too, but it is in hair and skin. Muscle has myosin.",
        },
        {
          title: "Riboflavin in a protein list",
          body: "Riboflavin is a vitamin, not a protein, although it is printed among them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecbi-vitamin",
      name: "Vitamins",
      intuition:
        "Vitamins are needed in tiny amounts, but without them a definite illness appears. The exam asks for the pair.",
      definition:
        "- **A**: fish liver oil, carrots. Xerophthalmia, night blindness.\n" +
        "- \\(\\mathrm{B_1}\\) thiamine: yeast, milk. Beriberi.\n" +
        "- \\(\\mathrm{B_2}\\) riboflavin: milk, egg white. Cheilosis, digestive disorders.\n" +
        "- \\(\\mathrm{B_6}\\) pyridoxine: convulsions. \\(\\mathrm{B_{12}}\\): meat, fish. Pernicious anaemia.\n" +
        "- **C**: amla, citrus fruits. Scurvy.\n" +
        "- **D**: sunlight, fish. Rickets, osteomalacia.\n" +
        "- **E**: vegetable oils. Fragile red blood cells, muscular weakness.\n" +
        "- **K**: green leafy vegetables. Slow clotting of blood.\n" +
        "- Fat soluble: A, D, E, K. Water soluble: B group and C.",
      formula: {
        label: "Stored in the body",
        latex: "\\text{fat soluble: }A,D,E,K",
      },
      authoredExample: {
        prompt: "Why must vitamin C be taken regularly, unlike vitamin A?",
        steps: [
          "It dissolves in water and leaves with urine.",
        ],
        answer: "It is water soluble and is not stored",
      },
      selfCheckExample: {
        prompt: "A child has bent leg bones. Which vitamin is missing?",
        steps: [
          "The disease is rickets.",
        ],
        answer: "Vitamin D",
      },
      practiceSet: [
        { prompt: "Disease from lack of vitamin C?", answer: "scurvy" },
        { prompt: "Disease from lack of thiamine?", answer: "beriberi" },
        { prompt: "Vitamin needed for clotting?", answer: "K" },
        { prompt: "Is vitamin E fat soluble?", answer: "yes" },
      ],
      pyqExampleId: "97b8431e-fb23-40c3-916a-c9c9a3f6e734",
      traps: [
        {
          title: "Red blood cells twice",
          body: "\\(\\mathrm{B_{12}}\\) causes pernicious anaemia. Fragile red cells with muscular weakness point to E.",
        },
        {
          title: "Chemical names",
          body: "Ascorbic acid is C, thiamine \\(\\mathrm{B_1}\\), pyridoxine \\(\\mathrm{B_6}\\), cyanocobalamine \\(\\mathrm{B_{12}}\\). Options may give only these names.",
        },
      ],
    },
  ],
};
