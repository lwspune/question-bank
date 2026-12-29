import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_BI_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids",
  oneLineDefinition:
    "Bases of DNA and RNA, and the bond that joins nucleotides.",
  whyItMatters:
    "3 questions, none from KEAM Pharmacy, one from each year, all EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecbi-base",
      name: "Bases in DNA and RNA",
      intuition:
        "DNA and RNA share three bases. The fourth one tells them apart.",
      definition:
        "- DNA: A, G, C, **T**. RNA: A, G, C, **U**.\n" +
        "- Purines: A and G (two rings). Pyrimidines: C, T, U (one ring).\n" +
        "- Pairs in DNA: A with T (2 hydrogen bonds), G with C (3).\n" +
        "- Sugar: deoxyribose in DNA, ribose in RNA.\n" +
        "- DNA is a double helix, RNA mostly a single strand: mRNA, tRNA, rRNA.",
      visualizationSlug: "cet-dna-base-pairing",
      formula: {
        label: "Chargaff's rule",
        latex: "A=T,\\qquad G=C",
      },
      authoredExample: {
        prompt: "A DNA sample has 30% adenine. Find the percentage of guanine.",
        steps: [
          "A and T are 60% together. G and C share 40%.",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "Write the strand that pairs with ATGC.",
        steps: [
          "A with T, G with C.",
        ],
        answer: "TACG",
      },
      practiceSet: [
        { prompt: "Sugar of RNA?", answer: "ribose" },
        { prompt: "Hydrogen bonds between G and C?", answer: "3" },
        { prompt: "Is uracil a purine?", answer: "no" },
        { prompt: "Shape of DNA?", answer: "double helix" },
      ],
      pyqExampleId: "78f36c44-3332-42e2-bd5a-ea049f29db54",
      traps: [
        {
          title: "Thymine and thiamine",
          body: "Thymine is a base, thiamine is vitamin \\(\\mathrm{B_1}\\).",
        },
        {
          title: "DNA or RNA in the question",
          body: "The same options serve both questions. For DNA the missing base is uracil.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecbi-link",
      name: "Nucleosides, nucleotides and their linkage",
      intuition:
        "A phosphate group joins one sugar to the next. It forms two ester bonds, one on each side.",
      definition:
        "- **Nucleoside** \\(=\\) base \\(+\\) sugar. **Nucleotide** \\(=\\) base \\(+\\) sugar \\(+\\) phosphate.\n" +
        "- The base sits on C1 of the sugar, the phosphate on C5.\n" +
        "- Nucleotides are joined by a **phosphodiester** linkage between C5 and C3.\n" +
        "- Complete hydrolysis of DNA: deoxyribose, phosphoric acid and bases.",
      formula: {
        label: "Nucleotide",
        latex: "\\text{base}+\\text{pentose}+\\text{phosphate}",
      },
      authoredExample: {
        prompt: "What is left when the phosphate is removed from a nucleotide?",
        steps: [
          "Base and sugar stay together.",
        ],
        answer: "A nucleoside",
      },
      selfCheckExample: {
        prompt: "How many phosphodiester bonds join 10 nucleotides in one straight strand?",
        steps: [
          "One less than the number of units.",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Acid in nucleic acids?", answer: "phosphoric acid" },
        { prompt: "Carbon of the sugar that holds the base?", answer: "C1" },
        { prompt: "Bond between amino acids?", answer: "peptide" },
        { prompt: "Is ATP a nucleotide?", answer: "yes" },
      ],
      pyqExampleId: "deb2951b-5926-4dc2-9202-eb1a09cdf2ca",
      traps: [
        {
          title: "Four linkages",
          body: "Glycosidic joins sugars, peptide joins amino acids, phosphodiester joins nucleotides. All are printed together.",
        },
        {
          title: "Mono or di",
          body: "Inside one nucleotide the phosphate has one ester bond. Between two nucleotides it has two.",
        },
      ],
    },
  ],
};
