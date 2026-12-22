import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids: How DNA Differs from RNA",
  oneLineDefinition:
    "Nucleic acids are chains of nucleotides (base + pentose sugar + phosphate); DNA has 2-deoxyribose, thymine and a double helix and carries heredity, while RNA has ribose, uracil and a single strand and carries out protein synthesis.",
  whyItMatters:
    "1 question, a 2-mark OR in 2023: write two differences between DNA and RNA. The table below gives five, so pick the two you can write most cleanly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-dna-rna-contrast",
      name: "Nucleotides, and DNA against RNA",
      intuition:
        "Both nucleic acids are built from the same three-part unit, so their differences are small and countable: one oxygen atom missing from the sugar, one base swapped, one strand or two. Learn the points as pairs and the answer writes itself.",
      definition:
        "- Complete hydrolysis of a nucleic acid gives a **pentose sugar**, **phosphoric acid** and **nitrogen-containing bases**.\n" +
        "- **Nucleoside** = base joined to the 1′ carbon of the sugar. **Nucleotide** = nucleoside joined to phosphoric acid at the 5′ carbon. Nucleotides link through **phosphodiester** bonds between the 5′ and 3′ carbons.\n" +
        "- **DNA** has β-D-2-deoxyribose and the bases adenine, guanine, cytosine and thymine. Its two strands wind into a double helix, held by hydrogen bonds between paired bases: adenine with thymine, cytosine with guanine.\n" +
        "- **RNA** has β-D-ribose and uracil in place of thymine. It is a single strand that sometimes folds back on itself, and comes in three types: messenger (mRNA), ribosomal (rRNA) and transfer (tRNA).\n" +
        "- **DNA** is the chemical basis of heredity and copies itself during cell division; **RNA** carries out protein synthesis.",
      table: {
        columns: ["Point", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "β-D-2-Deoxyribose", "β-D-Ribose"] },
          { cells: ["Bases", "Adenine, guanine, cytosine, thymine", "Adenine, guanine, cytosine, uracil"] },
          { cells: ["Strands", "Double strand helix", "Single strand"] },
          { cells: ["Copying", "Copies itself during cell division", "Does not copy itself"] },
          { cells: ["Job", "Stores hereditary information", "Protein synthesis (mRNA, rRNA, tRNA)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the products formed when a nucleotide from RNA that contains cytosine is hydrolysed completely.",
        steps: [
          "A nucleotide has three parts: a base, a pentose sugar and a phosphate group.",
          "The base here is cytosine.",
          "The sugar of RNA is β-D-ribose (not deoxyribose).",
          "The phosphate group comes off as phosphoric acid.",
        ],
        answer: "Cytosine, β-D-ribose and phosphoric acid.",
      },
      practiceSet: [
        { prompt: "Which base pairs with adenine in DNA?", answer: "Thymine" },
        { prompt: "Name the three types of RNA.", answer: "Messenger RNA, ribosomal RNA and transfer RNA" },
        { prompt: "How does a nucleoside differ from a nucleotide?", answer: "A nucleoside has no phosphate group; a nucleotide does" },
      ],
      pyqExampleId: "40a204f6-819c-4de4-8763-be0720d94604",
      traps: [
        {
          title: "Thymine placed in RNA",
          body: "RNA has uracil in place of thymine, and ribose in place of deoxyribose. Adenine, guanine and cytosine are common to both.",
        },
        {
          title: "Comparing two different features",
          body: "'DNA has deoxyribose, RNA has uracil' compares a sugar with a base and earns nothing. Pair sugar with sugar and base with base.",
        },
      ],
    },
  ],
};
