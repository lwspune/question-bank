import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_CODE_NOTE: SubtopicNote = {
  subtopicName: "Genetic Code",
  title: "Genetic Code: Triplets, the Start Codon and tRNA",
  oneLineDefinition:
    "The genetic code is read on mRNA three bases at a time with no gaps: 61 codons stand for amino acids and 3 for stop, several codons can mean one amino acid, and tRNA is the adapter that matches each codon to its amino acid.",
  whyItMatters:
    "3 Rajasthan Board questions, all objective parts: the codon for methionine (2023 MCQ), the amino acid coded by UUU (2025), and in 2026 the name for codons that share one amino acid. Each is a one-line fact, so learn the features of the code and the named codons exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-triplet",
      name: "Features of the triplet code",
      intuition:
        "Four bases have to spell out twenty amino acids. Words of two letters give only 4 \\(\\times\\) 4 = 16 spellings, which is too few. Words of three letters give 64, more than enough, so many amino acids end up with two or more spellings.",
      definition:
        "- **George Gamow** argued that 4 bases coding for 20 amino acids need groups of three: 4 \\(\\times\\) 4 \\(\\times\\) 4 = **64 codons**.\n" +
        "- **Har Gobind Khorana**'s chemical method made RNAs of chosen base combinations; **Marshall Nirenberg**'s **cell-free system** for protein synthesis helped read the code; **Severo Ochoa**'s enzyme, polynucleotide phosphorylase, made RNA of set sequences without a template.\n" +
        "- The codon is a **triplet**. **61** codons code for amino acids and **3** code for none: they are **stop codons** (UAA, UAG, UGA).\n" +
        "- **Degenerate**: one amino acid can have more than one codon.\n" +
        "- **No punctuation**: codons are read one after another without gaps.\n" +
        "- **Nearly universal**: UUU means **phenylalanine** in bacteria and in humans alike. Exceptions are found in **mitochondrial codons** and in **some protozoans**.\n" +
        "- **AUG** has two jobs: it codes for **methionine** and is the **start (initiator) codon**.\n" +
        "- **Mutations read through the code**: a **point mutation** in the beta-globin gene changes glutamate to valine and causes **sickle-cell anaemia**. Inserting or deleting one or two bases shifts the reading frame (a **frameshift**); adding or removing three bases puts in or takes out one amino acid and leaves the rest in frame.",
      table: {
        columns: ["Feature", "What it means", "Example"],
        rows: [
          { cells: ["Triplet", "Three bases make one codon", "64 codons in all"] },
          { cells: ["Degenerate", "One amino acid, more than one codon", "Leucine has six codons"] },
          { cells: ["Without punctuation", "Codons read back to back with no gaps", "One base added shifts every codon after it"] },
          { cells: ["Nearly universal", "Same meaning in almost all organisms", "UUU is phenylalanine from bacteria to humans"] },
          { cells: ["Start codon", "Begins translation and codes an amino acid", "AUG, methionine"] },
          { cells: ["Stop codons", "Code no amino acid; end translation", "UAA, UAG, UGA"] },
        ],
      },
      selfCheckExample: {
        prompt: "An mRNA reads 5'-AUG GCA UGA CC-3'. How many amino acids will it give, and why does the reading stop where it does?",
        steps: [
          "Read three bases at a time from AUG: AUG, GCA, UGA.",
          "AUG and GCA each code for an amino acid.",
          "UGA is a stop codon, so no amino acid is added and the chain ends; the bases after it are not read.",
        ],
        answer: "Two amino acids; UGA is a stop codon",
      },
      practiceSet: [
        { prompt: "How many codons code for amino acids?", answer: "61" },
        { prompt: "Name one place where the genetic code is not universal.", answer: "Mitochondrial codons (also some protozoans)" },
        { prompt: "Which disease is the classic example of a point mutation, and what amino acid change causes it?", answer: "Sickle-cell anaemia; glutamate is replaced by valine in the beta-globin chain" },
      ],
      pyqExampleId: "ecd25d9c-d32e-4c74-a1bd-91d20c3e56c4",
      traps: [
        {
          title: "Degenerate, not universal",
          body: "'More than one codon for one amino acid' is degeneracy. 'The same codon means the same amino acid in all organisms' is universality. The two words are easy to swap under time pressure.",
        },
        {
          title: "61 plus 3, not 64 amino acid codons",
          body: "There are 64 codons, but only 61 code for amino acids. The other 3 are stop codons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmb-adaptor",
      name: "The start codon and tRNA, the adapter",
      intuition:
        "An amino acid has no way of recognising a codon. So the cell uses a go-between: a small RNA that pairs with the codon at one end and carries the right amino acid at the other.",
      definition:
        "- **Francis Crick** proposed an **adapter molecule** that would read the code on one side and bind a matching amino acid on the other. That molecule is **tRNA**, known earlier as **sRNA (soluble RNA)**.\n" +
        "- A tRNA has an **anticodon loop**, with bases complementary to the codon, and an **amino acid acceptor end**, where the amino acid binds.\n" +
        "- tRNAs are **specific for each amino acid**. Translation begins with a special **initiator tRNA**, which reads the start codon **AUG** and carries **methionine**.\n" +
        "- There are **no tRNAs for stop codons**.\n" +
        "- Drawn flat (secondary structure), a tRNA looks like a **clover-leaf**; its real three-dimensional shape is a compact **inverted L**.\n" +
        "- **Labels for the clover-leaf diagram**: amino acid acceptor end with the amino acid, anticodon loop with its three bases, and the codon on mRNA that it pairs with.",
      table: {
        columns: ["Part or fact", "Role"],
        rows: [
          { cells: ["Anticodon loop", "Pairs with the matching codon on mRNA"] },
          { cells: ["Amino acid acceptor end", "Carries the amino acid"] },
          { cells: ["Initiator tRNA", "Reads AUG and brings methionine to start the chain"] },
          { cells: ["Stop codons", "Have no tRNA at all"] },
          { cells: ["Clover-leaf", "Flat (secondary) drawing of tRNA"] },
          { cells: ["Inverted L", "Actual three-dimensional shape"] },
        ],
      },
      selfCheckExample: {
        prompt: "The initiator tRNA pairs with the start codon 5'-AUG-3'. Write its anticodon with both ends marked.",
        steps: [
          "The anticodon pairs with the codon antiparallel: A with U, U with A, G with C.",
          "Opposite 5'-AUG-3' it reads 3'-UAC-5'.",
        ],
        answer: "3'-UAC-5' (the same as 5'-CAU-3')",
      },
      practiceSet: [
        { prompt: "What was tRNA called before its adapter role was known?", answer: "sRNA (soluble RNA)" },
        { prompt: "What is the real three-dimensional shape of a tRNA?", answer: "An inverted L" },
        { prompt: "Why does no tRNA carry an amino acid to a stop codon?", answer: "There are no tRNAs for stop codons" },
      ],
      pyqExampleId: "30ff04ed-7726-4546-b5b3-c275a52e75c8",
      traps: [
        {
          title: "AUG is a start, UAG is a stop",
          body: "AUG (methionine and start) and UAG (stop) differ in one letter. Read every option letter by letter.",
        },
        {
          title: "Clover-leaf is the drawing, not the shape",
          body: "Draw the clover-leaf in an answer, but if asked the actual shape of tRNA, write inverted L.",
        },
        {
          title: "Name both ends in a tRNA diagram",
          body: "The amino acid acceptor end and the anticodon loop are the two labels the adapter role rests on. A diagram missing either one does not show how tRNA reads the code.",
        },
      ],
    },
  ],
};
