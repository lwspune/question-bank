import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids: DNA, RNA and DNA Fingerprinting",
  oneLineDefinition:
    "Nucleic acids are polymers of nucleotides (sugar + base + phosphate); DNA has deoxyribose and thymine and is double stranded, RNA has ribose and uracil; DNA's base sequence is unique to each person, which DNA fingerprinting uses.",
  whyItMatters:
    "5 questions: one from 2024, two from 2025 and two from 2026. The uses of DNA fingerprinting are a short answer in both 2024 and 2026, and a 2025 long answer asks what nucleic acids are and how DNA differs from RNA. The MCQs ask the purine base in RNA (2025) and which substance is not a macromolecule (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-dna-rna",
      name: "Nucleotides, DNA and RNA",
      intuition:
        "A nucleotide is three pieces: a sugar, a nitrogen base and a phosphate. String nucleotides together through their sugar and phosphate and you get a nucleic acid; the bases hang off the side and spell out the genetic message.",
      definition:
        "- **Nucleic acids:** long polymers of nucleotides joined by phosphodiester links; found in the nuclei of cells; carry hereditary information and direct protein synthesis.\n" +
        "- **Nucleotide** = pentose sugar + nitrogenous base + phosphate. Nucleoside = sugar + base only.\n" +
        "- **Purines:** adenine (A), guanine (G). **Pyrimidines:** cytosine (C), thymine (T), uracil (U).\n" +
        "- DNA pairs A with T and G with C across its two strands.\n" +
        "- **Macromolecules:** nucleic acids, proteins (insulin) and polysaccharides (starch). A fatty acid or its salt (palmitate) is a small molecule.",
      table: {
        columns: ["Feature", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "2-Deoxyribose", "Ribose"] },
          { cells: ["Bases", "A, G, C, T", "A, G, C, U"] },
          { cells: ["Strands", "Double helix", "Usually single"] },
          { cells: ["Job", "Stores and copies genetic information", "Protein synthesis"] },
        ],
      },
      practiceSet: [
        { prompt: "Which base is found in RNA but not in DNA?", answer: "Uracil" },
        { prompt: "Which base pairs with guanine in DNA?", answer: "Cytosine" },
        { prompt: "What is the difference between a nucleoside and a nucleotide?", answer: "A nucleotide also carries a phosphate group" },
      ],
      pyqExampleId: "a7e1e532-10dc-4c5d-80ec-c5816358e54e",
      traps: [
        {
          title: "Uracil or thymine as a purine",
          body: "Purines are only adenine and guanine. Cytosine, thymine and uracil are pyrimidines.",
        },
        {
          title: "Thymine in RNA",
          body: "RNA has URACIL in place of thymine, and ribose in place of deoxyribose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcbm-fingerprinting",
      name: "DNA fingerprinting and its uses",
      intuition:
        "Everyone's DNA sequence is different (except identical twins) and the same in every cell of the body. So a drop of blood or a hair carries a label that matches only one person.",
      definition:
        "- The base sequence of DNA is **unique** to each person and the same in all their cells.\n" +
        "- DNA fingerprinting compares DNA from blood, hair, skin, saliva or semen.\n" +
        "- **Uses:** identifying criminals in forensic work; settling disputes of paternity or maternity; identifying bodies after accidents by matching relatives' DNA; studying evolution and the relationships between groups.",
      table: {
        columns: ["Use", "Sample compared with"],
        rows: [
          { cells: ["Finding a criminal", "Blood or hair from the crime scene"] },
          { cells: ["Settling paternity", "The child's and parents' DNA"] },
          { cells: ["Identifying a body", "DNA of relatives"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can identical twins not be told apart by DNA fingerprinting?", answer: "They have the same DNA sequence" },
        { prompt: "Name two samples that can be used for DNA fingerprinting.", answer: "Blood and hair (also skin or saliva)" },
        { prompt: "Is a person's DNA sequence the same in all body cells?", answer: "Yes" },
      ],
      pyqExampleId: "c80447c9-7cb2-46cb-b111-6bc10f5a3102",
      traps: [
        {
          title: "Fingerprinting means finger marks",
          body: "DNA fingerprinting compares DNA base sequences from any tissue, not the ridges on a finger.",
        },
      ],
    },
  ],
};
