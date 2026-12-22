import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids: The Bases, Sugars and Strands of DNA and RNA",
  oneLineDefinition:
    "Nucleic acids are polymers of nucleotides, each made of a base, a pentose sugar and a phosphate; DNA carries 2-deoxyribose and the bases A, G, C and T in a double strand, RNA carries ribose and A, G, C and U in a single strand.",
  whyItMatters:
    "1 question, a 2-mark answer from the 2026 Exam 1 paper: two nitrogenous bases common to DNA and RNA. Every other paper asked the same idea as one part of its 5-mark question (thymine only in DNA in 2024, two common bases in 2025, uracil only in RNA in 2026 Exam 2), filed on the Carbohydrates page, so this one table answers four papers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-base-sets",
      name: "DNA against RNA: bases, sugar and strands",
      intuition:
        "DNA and RNA share most of their parts: the same phosphate, the same three bases A, G and C. They differ in exactly three places. The fourth base (T in DNA, U in RNA), the sugar (2-deoxyribose in DNA, ribose in RNA) and the number of strands (two in DNA, one in RNA).",
      definition:
        "- A **nucleoside** is a base joined to the 1′ position of a pentose sugar. A **nucleotide** is a nucleoside with a phosphate group; nucleotides join into a nucleic acid chain.\n" +
        "- **DNA** contains the sugar **2-deoxyribose** and the bases adenine (A), guanine (G), cytosine (C) and **thymine (T)**.\n" +
        "- **RNA** contains the sugar **ribose** and the bases A, G, C and **uracil (U)**.\n" +
        "- **Common to both:** adenine, guanine and cytosine.\n" +
        "- **DNA is a double strand**: two chains wound into a double helix, held by hydrogen bonds between specific pairs of bases. **Adenine pairs with thymine and cytosine with guanine**, so the two strands are complementary. **RNA is a single strand.**",
      table: {
        columns: ["Feature", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "2-Deoxyribose", "Ribose"] },
          { cells: ["Bases found in both", "Adenine, guanine, cytosine", "Adenine, guanine, cytosine"] },
          { cells: ["Fourth base", "Thymine (T)", "Uracil (U)"] },
          { cells: ["Strands", "Double strand (double helix)", "Single strand"] },
        ],
      },
      selfCheckExample: {
        prompt: "What products are formed when a DNA nucleotide that contains thymine is completely hydrolysed?",
        steps: [
          "A nucleotide is made of three parts: a base, a pentose sugar and a phosphate.",
          "In DNA the sugar is 2-deoxyribose, and here the base is thymine.",
          "Hydrolysis breaks the nucleotide into these three parts.",
        ],
        answer: "Thymine, 2-deoxyribose (2-deoxy-D-ribose) and phosphoric acid.",
      },
      practiceSet: [
        { prompt: "Which sugar is present in RNA?", answer: "Ribose" },
        { prompt: "In DNA, adenine forms hydrogen bonds with which base?", answer: "Thymine" },
        { prompt: "What is the difference between a nucleoside and a nucleotide?", answer: "A nucleoside is base + sugar; a nucleotide is base + sugar + phosphate" },
      ],
      pyqExampleId: "efd4d99b-e2fa-43c2-8e66-0a9c51a86abe",
      traps: [
        {
          title: "Thymine listed as a common base",
          body: "Thymine is in DNA only and uracil in RNA only. The bases common to both are adenine, guanine and cytosine; give any two of these.",
        },
        {
          title: "Deoxyribose put in RNA",
          body: "The 'deoxy' sugar belongs to DNA (deoxyribonucleic acid). RNA, ribonucleic acid, has ribose.",
        },
        {
          title: "Adenine paired with guanine",
          body: "In DNA, adenine pairs with thymine and cytosine pairs with guanine. These fixed pairs are why the two strands are complementary.",
        },
      ],
    },
  ],
};
