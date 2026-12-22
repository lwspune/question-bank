import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins",
  title: "Proteins: Amino Acids in the Diet and the Peptide Bond",
  oneLineDefinition:
    "Proteins are polymers of about twenty α-amino acids joined by peptide bonds; ten of these amino acids are essential because the body cannot make them, and every natural α-amino acid except glycine is optically active.",
  whyItMatters:
    "1 question, a 2-mark answer from the 2025 paper: define non-essential amino acids and name the optically inactive α-amino acid. The same ideas came back inside the 5-mark questions of 2024 and 2026 (essential amino acids with an example, a fibrous protein), which are filed on the Carbohydrates page, so learn both concepts here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-diet-amino",
      name: "Essential and non-essential amino acids, and why glycine is optically inactive",
      intuition:
        "Sort amino acids by one question: can your body build it? If yes, it is non-essential and you need not eat it. If no, it is essential and must come from food. Then look at the α-carbon: glycine's carries two hydrogens, so it has no mirror-image twin.",
      definition:
        "- An **α-amino acid** has an amino group (NH₂) and a carboxyl group (COOH) on the same carbon: \\(\\text{H}_2\\text{N}\\text{-CHR-COOH}\\).\n" +
        "- **Non-essential amino acids** can be synthesised in the body, so they need not come from the diet: glycine, alanine, glutamic acid.\n" +
        "- **Essential amino acids** cannot be synthesised in the body and must be obtained through the diet. There are ten: valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan and histidine.\n" +
        "- **Optical activity:** every naturally occurring α-amino acid except **glycine** is optically active, because its α-carbon is asymmetric. In glycine (\\(\\text{H}_2\\text{N-CH}_2\\text{-COOH}\\)) R is H, so the α-carbon carries two hydrogens and is not chiral.\n" +
        "- **Acidic, basic or neutral:** equal numbers of amino and carboxyl groups make an amino acid neutral, more amino groups make it basic, more carboxyl groups make it acidic.",
      table: {
        columns: ["Class", "Meaning", "Examples"],
        rows: [
          { cells: ["Essential", "Cannot be made in the body; must be eaten", "Valine, leucine, lysine, tryptophan"] },
          { cells: ["Non-essential", "Made in the body; need not be eaten", "Glycine, alanine, glutamic acid"] },
          { cells: ["Optically inactive", "α-carbon carries two H atoms, not chiral", "Glycine only"] },
          { cells: ["Basic", "More amino groups than carboxyl groups", "Lysine"] },
          { cells: ["Acidic", "More carboxyl groups than amino groups", "Glutamic acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify lysine, glutamic acid and valine as acidic, basic or neutral amino acids, and give the reason for each.",
        steps: [
          "Lysine has two amino groups and one carboxyl group. More amino groups than carboxyl groups, so lysine is basic.",
          "Glutamic acid has two carboxyl groups and one amino group. More carboxyl groups, so glutamic acid is acidic.",
          "Valine has one amino group and one carboxyl group. Equal numbers, so valine is neutral.",
        ],
        answer: "Lysine: basic. Glutamic acid: acidic. Valine: neutral.",
      },
      practiceSet: [
        { prompt: "How many essential amino acids are there?", answer: "Ten" },
        { prompt: "Is lysine an essential or a non-essential amino acid?", answer: "Essential" },
        { prompt: "Why is alanine optically active?", answer: "Its α-carbon carries four different groups (H, CH₃, NH₂, COOH), so it is asymmetric" },
      ],
      pyqExampleId: "8d9d4297-3a43-43ac-a763-806c4241b8dd",
      traps: [
        {
          title: "Essential read as 'important'",
          body: "Essential here means the body cannot make it, so the diet must supply it. Non-essential amino acids are just as important; the body simply makes its own.",
        },
        {
          title: "Alanine named as optically inactive",
          body: "Alanine's α-carbon carries a CH₃ group, an H, NH₂ and COOH: four different groups, so it is chiral. Glycine alone is optically inactive.",
        },
        {
          title: "A definition with no example",
          body: "These are 1-mark parts of a 2-mark answer: the board wants the definition AND a named example. Write at least one amino acid after each definition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacbm-peptide-fold",
      name: "Peptide bond, dipeptides, and fibrous and globular proteins",
      intuition:
        "Two amino acids shake hands: the COOH of one meets the NH₂ of the other, a water molecule leaves, and the amide link that holds them is the peptide bond. Keep adding amino acids and you build a polypeptide chain; how that chain lies, in parallel fibres or coiled into a ball, decides whether the protein is fibrous or globular.",
      definition:
        "- A **peptide bond** is an amide link, \\(-\\text{CO-NH}-\\), formed between the COOH group of one amino acid and the NH₂ group of another with the loss of a water molecule.\n" +
        "- Two amino acids give a **dipeptide**, three a **tripeptide** (two peptide bonds); a long chain is a polypeptide.\n" +
        "- **Fibrous proteins:** polypeptide chains run parallel, held by hydrogen and disulphide bonds; generally insoluble in water. Examples: **keratin** (hair, wool, silk) and **myosin** (muscles).\n" +
        "- **Globular proteins:** chains coil into a spherical shape; usually soluble in water. Examples: **insulin** and **albumins**.",
      formula: {
        label: "Peptide linkage",
        latex: "\\(\\text{-COOH} + \\text{H}_2\\text{N-} \\rightarrow \\text{-CO-NH-} + \\text{H}_2\\text{O}\\)",
        symbols: [
          { symbol: "\\(\\text{-CO-NH-}\\)", meaning: "the peptide (amide) bond" },
          { symbol: "\\(\\text{H}_2\\text{O}\\)", meaning: "the water molecule lost as the bond forms" },
        ],
      },
      authoredExample: {
        prompt: "Write the structure of the dipeptide formed when the carboxyl group of glycine joins the amino group of alanine. Name it.",
        steps: [
          "Glycine is \\(\\text{H}_2\\text{N-CH}_2\\text{-COOH}\\); alanine is \\(\\text{H}_2\\text{N-CH(CH}_3\\text{)-COOH}\\).",
          "The COOH of glycine loses OH and the NH₂ of alanine loses H; together they leave as water.",
          "\\(\\text{H}_2\\text{N-CH}_2\\text{-COOH} + \\text{H}_2\\text{N-CH(CH}_3\\text{)-COOH} \\rightarrow \\text{H}_2\\text{N-CH}_2\\text{-CO-NH-CH(CH}_3\\text{)-COOH} + \\text{H}_2\\text{O}\\)",
          "The amino acid with the free NH₂ end (glycine) is named first.",
        ],
        answer: "\\(\\text{H}_2\\text{N-CH}_2\\text{-CO-NH-CH(CH}_3\\text{)-COOH}\\), glycylalanine (Gly-Ala).",
      },
      selfCheckExample: {
        prompt: "How many peptide bonds are there in a tetrapeptide, and how many water molecules are lost when it forms?",
        steps: [
          "A tetrapeptide is four amino acids in a chain.",
          "Each link between two neighbours is one peptide bond: four units in a row have three links.",
          "Each peptide bond releases one water molecule, so three water molecules are lost.",
        ],
        answer: "Three peptide bonds; three water molecules lost.",
      },
      practiceSet: [
        { prompt: "Give one example of a globular protein.", answer: "Insulin (or albumin)" },
        { prompt: "Name the protein found in hair, wool and silk.", answer: "Keratin" },
        { prompt: "Which bonds hold the parallel chains of a fibrous protein together?", answer: "Hydrogen bonds and disulphide bonds" },
      ],
      traps: [
        {
          title: "Insulin given as a fibrous protein",
          body: "Insulin is globular: its chain coils into a ball and it is soluble in water. Keratin and myosin are the fibrous examples.",
        },
        {
          title: "As many peptide bonds as amino acids",
          body: "A chain of n amino acids has n minus one peptide bonds. A tripeptide has two, not three.",
        },
      ],
    },
  ],
};
