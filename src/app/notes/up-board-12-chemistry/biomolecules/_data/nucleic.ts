import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids: Nucleotides, the Double Helix, DNA and RNA",
  oneLineDefinition:
    "What a nucleic acid is made of, how a base, a sugar and a phosphate build a nucleoside and a nucleotide, how nucleotides join, the double helix with its complementary strands, and how DNA and RNA differ in structure and work.",
  whyItMatters:
    "19 questions, from every UP paper of 2023 to 2026 (four in 2023, seven in 2024, two in 2025, six in 2026), and four of them are one-mark MCQs on the bases and the linkage. The written questions repeat: the difference between DNA and RNA (2023, 2025, 2026), nucleoside and nucleotide (2024, 2026), the structure of nucleic acids or DNA (2024, 2026), and two functions of nucleic acids (2024, 2025, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcbm-nucleotide",
      name: "Bases, sugars, nucleosides and nucleotides",
      intuition:
        "A nucleic acid is a long chain built from one repeating unit, the nucleotide. Each unit has three parts: a sugar in the middle, a base hanging on one side and a phosphate on the other. The phosphate of one unit grips the sugar of the next, so the chain becomes a sugar-phosphate backbone with bases sticking out.",
      definition:
        "- **Complete hydrolysis** of DNA or RNA gives a **pentose sugar, phosphoric acid and nitrogen-containing heterocyclic bases**.\n" +
        "- **Sugar:** β-D-2-deoxyribose in DNA, β-D-ribose in RNA.\n" +
        "- **Bases:** DNA has adenine (A), guanine (G), cytosine (C) and thymine (T). RNA has A, G and C, and **uracil (U) in place of thymine**. Adenine and guanine are **purines**; cytosine, thymine and uracil are **pyrimidines**.\n" +
        "- **Nucleoside:** a base attached to the **1′ position** of the sugar (sugar carbons are numbered 1′, 2′, 3′ to keep them apart from the base's atoms).\n" +
        "- **Nucleotide:** a nucleoside joined to **phosphoric acid at the 5′ position** of the sugar. So nucleoside = base + sugar; nucleotide = base + sugar + phosphate.\n" +
        "- Nucleotides are joined by **phosphodiester linkages between the 5′ and 3′ carbon atoms** of the sugars. The sequence of nucleotides in the chain is the nucleic acid's **primary structure**.",
      table: {
        columns: ["Base", "Formula and type", "Present in"],
        rows: [
          { cells: ["Adenine (A)", "C₅H₅N₅, a purine (6-aminopurine)", "DNA and RNA"] },
          {
            cells: ["Guanine (G)", "C₅H₅N₅O, a purine", "DNA and RNA"],
            noteAmber: "2026 asked for the names and structural formulas of the bases in nucleic acids.",
            pyqExampleId: "db5959dc-e088-4b7e-82f1-1d0eb2e7a3be",
          },
          { cells: ["Cytosine (C)", "C₄H₅N₃O, a pyrimidine", "DNA and RNA"] },
          {
            cells: ["Thymine (T)", "C₅H₆N₂O₂, a pyrimidine (5-methyluracil)", "DNA only"],
            noteAmber: "A 2023 MCQ asked which base is not present in RNA: thymine.",
            pyqExampleId: "a733fe45-6484-42fd-8e03-d743d4ec792b",
          },
          {
            cells: ["Uracil (U)", "C₄H₄N₂O₂, a pyrimidine", "RNA only"],
            noteAmber: "Two 2023 MCQs asked which base is not present in DNA: uracil.",
            pyqExampleId: "165b7b5e-473d-4995-b76c-e82c63c28c85",
          },
        ],
      },
      selfCheckExample: {
        prompt: "An RNA nucleotide that contains uracil is hydrolysed completely. Name the three products.",
        steps: [
          "Every nucleotide has a sugar, a phosphate group and a base.",
          "In RNA the sugar is β-D-ribose; the base here is uracil; the phosphate comes off as phosphoric acid.",
        ],
        answer: "β-D-Ribose, phosphoric acid and uracil",
      },
      practiceSet: [
        { prompt: "At which position of the sugar is the base attached in a nucleoside?", answer: "The 1′ position" },
        { prompt: "Which linkage joins the nucleotides of a nucleic acid, and between which carbons?", answer: "Phosphodiester linkage, between the 5′ and 3′ carbon atoms of the sugars" },
        { prompt: "Name the two purine bases of DNA.", answer: "Adenine and guanine" },
      ],
      pyqExampleId: "435497d0-3195-4f72-9960-263d1180c733",
      traps: [
        {
          title: "A nucleoside has no phosphate",
          body: "Base + sugar is a nucleoside; adding phosphate at 5′ makes a nucleotide. Give an example of each (adenosine; adenosine monophosphate) to secure the second mark.",
        },
        {
          title: "Thymine for DNA, uracil for RNA",
          body: "A, G and C are common to both. The odd one out is thymine in DNA and uracil in RNA; MCQs on this appeared three times in 2023.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-helix",
      name: "The double helix and complementary strands",
      intuition:
        "Picture a ladder twisted into a spiral. The two rails are the sugar-phosphate chains; the rungs are pairs of bases held by hydrogen bonds. A rung can only be A with T or G with C, so if you know one rail's bases you can write the other's. That is why the two strands match without being the same.",
      definition:
        "- Nucleic acids are long polymers of nucleotides, so they are also called **polynucleotides**.\n" +
        "- **Secondary structure of DNA (Watson and Crick):** a **double strand helix**. Two nucleic acid chains are wound about each other and held together by **hydrogen bonds between pairs of bases**. The sugar-phosphate backbones run on the outside and the bases point inward; the two strands run in opposite directions.\n" +
        "- **Base pairing:** adenine forms hydrogen bonds only with thymine (two hydrogen bonds), and cytosine only with guanine (three).\n" +
        "- **Complementary, not identical:** because hydrogen bonds form only between these specific pairs, the base sequence of one strand fixes the other. Where one strand has A the other has T; where one has G the other has C.\n" +
        "- **RNA** has a **single-stranded helix**, which sometimes folds back on itself. It is of three types: **messenger RNA (m-RNA), ribosomal RNA (r-RNA) and transfer RNA (t-RNA)**.\n" +
        "- A \"with diagram\" answer: draw two spiral rails joined by rungs, label sugar-phosphate backbone, base pairs (A with T, G with C) and the hydrogen bonds between them.",
      table: {
        columns: ["Feature", "DNA double helix"],
        rows: [
          {
            cells: ["Strands", "Two polynucleotide chains wound about each other"],
            noteAmber: "2024 asked the structure of DNA with a diagram.",
            pyqExampleId: "c4fbfe11-6912-4ab6-98d9-1e8813132361",
          },
          { cells: ["What holds them", "Hydrogen bonds between pairs of bases"] },
          { cells: ["Base pairs", "A with T, G with C"] },
          { cells: ["Backbone", "Sugar and phosphate, on the outside; bases inside"] },
          {
            cells: ["Compared with RNA", "RNA is a single-stranded helix; types m-RNA, r-RNA, t-RNA"],
            noteAmber: "2024 asked for a short note on RNA.",
            pyqExampleId: "922ed1f6-60e4-416e-b256-d2c3696a0fa6",
          },
        ],
      },
      selfCheckExample: {
        prompt: "One strand of a DNA segment reads 5′-GGATC-3′. Write the base sequence of the strand paired with it.",
        steps: [
          "Pair each base: G with C, A with T, T with A, C with G.",
          "G G A T C pairs with C C T A G, and the partner strand runs the other way.",
        ],
        answer: "3′-CCTAG-5′",
      },
      practiceSet: [
        { prompt: "Who proposed the double helix structure of DNA?", answer: "James Watson and Francis Crick" },
        { prompt: "Which base pairs with cytosine in DNA, and by how many hydrogen bonds?", answer: "Guanine, by three hydrogen bonds" },
        { prompt: "Name the three types of RNA.", answer: "Messenger RNA (m-RNA), ribosomal RNA (r-RNA) and transfer RNA (t-RNA)" },
      ],
      pyqExampleId: "678536d4-a703-48d7-b820-4262f7e27c8f",
      traps: [
        {
          title: "Complementary is not identical",
          body: "The two strands have different sequences. Explain the reason: hydrogen bonds form only between A and T and between G and C, so each strand fixes the other.",
        },
        {
          title: "Name the bond between the strands",
          body: "The strands are held by hydrogen bonds between bases, not by phosphodiester or peptide bonds. Phosphodiester links run along each strand.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-dnarna",
      name: "DNA and RNA: differences and biological functions",
      intuition:
        "DNA is the master copy of the cell's instructions, kept safe and copied whole whenever the cell divides. RNA is the working copy: it carries the instructions out and builds the proteins. Their structures suit these jobs: DNA is a sturdy double strand, RNA a single strand.",
      definition:
        "- **Nucleic acids** are long-chain polymers of nucleotides found in the nucleus of the cell. They carry inherited characters from one generation to the next.\n" +
        "- **DNA is the chemical basis of heredity**, the reserve of genetic information. It keeps the identity of each species over millions of years, and it can **copy itself (self-duplication)** during cell division, passing identical strands to the daughter cells.\n" +
        "- **Protein synthesis:** the proteins are made by the various RNA molecules in the cell, but the message for each particular protein is present in DNA.\n" +
        "- A \"differences\" answer gives structural points (sugar, bases, strands, types) and functional points (heredity and replication for DNA, protein synthesis for RNA), each as a DNA and an RNA side.",
      table: {
        columns: ["Basis", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "β-D-2-Deoxyribose", "β-D-Ribose"] },
          {
            cells: ["Bases", "A, G, C and thymine", "A, G, C and uracil"],
            noteAmber: "2023 and 2025 asked for the differences between DNA and RNA.",
            pyqExampleId: "717d37fa-d768-4ad1-a7c3-e939a8b15a3a",
          },
          { cells: ["Strands", "Double-stranded helix", "Single-stranded helix"] },
          { cells: ["Types", "One", "Three: m-RNA, r-RNA, t-RNA"] },
          { cells: ["Self-duplication", "Copies itself at cell division", "Does not copy itself"] },
          {
            cells: ["Main function", "Stores and passes on genetic information", "Carries out protein synthesis"],
            noteAmber: "2024 and 2025 asked for two important functions of nucleic acids.",
            pyqExampleId: "cf8b2f1b-484b-4a1b-a46a-7dbd89ab83eb",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A nucleic acid sample contains ribose and uracil. Is it DNA or RNA, how many strands does it usually have, and what is its main job?",
        steps: [
          "Ribose and uracil are found only in RNA.",
          "RNA is a single-stranded helix.",
          "RNA molecules synthesise the proteins of the cell.",
        ],
        answer: "RNA; one strand; protein synthesis",
      },
      practiceSet: [
        { prompt: "Why is DNA called the chemical basis of heredity?", answer: "It holds the genetic information and copies itself at cell division, passing identical strands to the daughter cells" },
        { prompt: "Where is the message for making a particular protein stored?", answer: "In DNA; the protein itself is made by RNA molecules" },
        { prompt: "Which nucleic acid has three types?", answer: "RNA (m-RNA, r-RNA, t-RNA)" },
      ],
      pyqExampleId: "523a7bbe-41ee-40fd-9eec-ce2917e19c4e",
      traps: [
        {
          title: "Give both sides of every difference",
          body: "\"DNA has thymine\" is half a point; write \"DNA has thymine, RNA has uracil\". The same holds for sugar, strands and function.",
        },
        {
          title: "Functions are not structures",
          body: "When the paper asks for functions, write heredity and replication, and protein synthesis. Repeating the sugar and the bases does not answer it.",
        },
      ],
    },
  ],
};
