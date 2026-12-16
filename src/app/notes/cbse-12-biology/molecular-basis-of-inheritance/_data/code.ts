import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_CODE_NOTE: SubtopicNote = {
  subtopicName: "Genetic Code",
  title: "Genetic Code",
  oneLineDefinition:
    "The genetic code is a triplet code read on mRNA without punctuation: 61 codons for amino acids and 3 stop codons, degenerate, nearly universal, with AUG as the start; tRNA is the adapter that reads it.",
  whyItMatters:
    "14 questions, 13 of them from board papers: three in 2024, eight in 2025 and two in 2026. The board asks you to read codons from a coding strand or an mRNA and name the amino acids, to predict what a stop codon or a frameshift does to a polypeptide, and to state the features of the code with its exceptions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-code",
      name: "Features of the genetic code",
      intuition:
        "Four letters must spell twenty words. Pairs of letters give only sixteen words, too few; triplets give sixty-four, more than enough. So the code is read three letters at a time, and many amino acids get more than one spelling.",
      definition:
        "- **George Gamow**, a physicist, argued that 4 bases coding for 20 amino acids need a combination of bases, and suggested a **triplet**: 4 × 4 × 4 = 64 codons.\n" +
        "- **Har Gobind Khorana**'s chemical method made RNA molecules with defined combinations of bases (homopolymers and copolymers). **Marshall Nirenberg**'s **cell-free system** for protein synthesis helped decipher the code. **Severo Ochoa**'s enzyme (**polynucleotide phosphorylase**) polymerised RNA with defined sequences in a template-independent way.\n" +
        "- (i) The codon is a **triplet**. **61** codons code for amino acids; **3** code for none and act as **stop codons**.\n" +
        "- (ii) Some amino acids are coded by more than one codon: the code is **degenerate**.\n" +
        "- (iii) The codon is read on mRNA in a **contiguous** fashion: **no punctuations**.\n" +
        "- (iv) The code is **nearly universal**: UUU codes for phenylalanine from bacteria to humans. Exceptions are found in **mitochondrial codons** and in **some protozoans**.\n" +
        "- (v) **AUG** has dual functions: it codes for **methionine** and acts as the **initiator codon**.\n" +
        "- (vi) **UAA, UAG, UGA** are **stop** (terminator) codons.",
      table: {
        columns: ["Feature", "Meaning"],
        rows: [
          { cells: ["Triplet", "Three bases make one codon; 64 codons"] },
          { cells: ["Degenerate", "One amino acid can have more than one codon"] },
          { cells: ["Contiguous", "Read without gaps or punctuation"] },
          {
            cells: ["Nearly universal", "Same meaning from bacteria to humans; exceptions in mitochondria and some protozoans"],
            pyqExampleId: "6614db35-5c2e-460e-bdd5-359058cfbd22",
            noteAmber: "Board 2026: two exceptions to universality, and why the code is degenerate.",
          },
          { cells: ["Start codon", "AUG: methionine and initiation"] },
          { cells: ["Stop codons", "UAA, UAG, UGA: no amino acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Suppose a cell had 5 kinds of bases and 30 amino acids. What is the smallest codon length that could code for all of them?",
        steps: [
          "Codons of length n give 5 to the power n combinations.",
          "5 × 5 = 25, fewer than 30; 5 × 5 × 5 = 125, enough.",
        ],
        answer: "Three bases per codon",
      },
      practiceSet: [
        { prompt: "How many codons code for amino acids?", answer: "61" },
        { prompt: "Whose cell-free system helped decipher the code?", answer: "Marshall Nirenberg's" },
        { prompt: "Which codon has two functions?", answer: "AUG: methionine and start" },
      ],
      pyqExampleId: "3ac61a3e-cd76-4613-a9e7-ca7d8114dc42",
      traps: [
        {
          title: "Degenerate is not ambiguous",
          body: "Degenerate means one amino acid has several codons. It never means one codon stands for several amino acids: each codon is specific.",
        },
        {
          title: "Nearly universal",
          body: "The code is nearly, not fully, universal. Name the two exceptions: mitochondrial codons and some protozoans.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-decoding",
      name: "Reading codons from a gene",
      intuition:
        "Work in one direction only. From the coding strand, change T to U and you have the codon. Read the mRNA 5' to 3', three bases at a time from the start codon, and look each triplet up.",
      definition:
        "- The **mRNA** has the sequence of the **coding strand** with **U** in place of T. A codon is three consecutive bases on the mRNA.\n" +
        "- The mRNA is read **5' to 3'**. If a sequence is printed 3' to 5', reverse it before splitting into triplets.\n" +
        "- Start at **AUG** when one is given; read **contiguously**, three bases at a time, and stop at **UAA, UAG or UGA**.\n" +
        "- The **anticodon** on the tRNA is complementary to the codon, so the tRNA carrying a given amino acid matches the codon, not the coding strand.\n" +
        "- To go from protein back to DNA: write an mRNA codon for each amino acid, then the coding strand (U to T), then the template (complement). Because the code is degenerate, the reverse direction may have more than one answer.",
      table: {
        columns: ["Coding strand (5' to 3')", "mRNA codon", "Template strand (3' to 5')"],
        rows: [
          {
            cells: ["TAC", "UAC", "ATG"],
            pyqExampleId: "81689932-34c2-4c10-9b2e-2602d60616f3",
            noteAmber: "Board 2025: the amino acid carried to the codon from coding strand TAC.",
          },
          { cells: ["ATG", "AUG", "TAC"] },
          { cells: ["TTT", "UUU", "AAA"] },
        ],
      },
      selfCheckExample: {
        prompt: "A peptide begins methionine, lysine. Using AUG for methionine and AAG for lysine, write the coding strand and the template strand of DNA with polarity.",
        steps: [
          "The mRNA is 5'-AUG AAG-3'; the coding strand is the same with T for U.",
          "The template strand is complementary and anti-parallel to the coding strand.",
        ],
        answer: "Coding 5'-ATG AAG-3'; template 3'-TAC TTC-5'",
      },
      practiceSet: [
        { prompt: "In which direction is mRNA read during translation?", answer: "5' to 3'" },
        { prompt: "Write the mRNA codon for the coding strand triplet GAT.", answer: "GAU" },
      ],
      pyqExampleId: "f91f7f33-c311-4da1-a0a3-da78635fde8a",
      traps: [
        {
          title: "Check the polarity before splitting",
          body: "If the mRNA is printed 3' to 5', reading it left to right gives the wrong triplets. Reverse it first.",
        },
        {
          title: "Coding strand, not template",
          body: "The codon comes from the coding strand by T to U. Using the template strand gives the anticodon instead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-frameshift",
      name: "Point mutations, stop codons and frameshifts",
      intuition:
        "Read 'RAM HAS RED CAP' three letters at a time. Slip one letter in and every word after it turns to nonsense. Slip in three letters and only one extra word appears; the rest of the sentence reads as before.",
      definition:
        "- A **point mutation** changes a single base pair. Example: in the gene for the **beta globin chain**, one base change replaces **glutamate** with **valine**, causing **sickle cell anaemia**.\n" +
        "- Large deletions and rearrangements may cause loss or gain of a gene and so of a function.\n" +
        "- **Insertion or deletion of one or two bases** changes the **reading frame** from that point onwards: a **frameshift** insertion or deletion mutation.\n" +
        "- **Insertion or deletion of three bases** (or multiples of three) adds or removes one or more codons, so one or more amino acids; the **reading frame stays unaltered** beyond that point.\n" +
        "- A mutation that turns an amino acid codon into **UAA, UAG or UGA** stops translation there: a gene coding for n amino acids with its k-th codon turned into a stop codon gives a polypeptide of **k minus 1** amino acids.",
      table: {
        columns: ["Change", "Effect on reading frame", "Example sentence"],
        rows: [
          { cells: ["None", "Original", "RAM HAS RED CAP"] },
          { cells: ["Insert 1 letter", "Shifted from the insertion", "RAM HAS BRE DCA P"] },
          { cells: ["Insert 2 letters", "Shifted from the insertion", "RAM HAS BIR EDC AP"] },
          { cells: ["Insert 3 letters", "Unaltered; one extra word", "RAM HAS BIG RED CAP"] },
          { cells: ["Delete 1 letter", "Shifted from the deletion", "RAM HAS EDC AP"] },
        ],
      },
      selfCheckExample: {
        prompt: "An mRNA reads AUG UUU CCC GGG. One base, G, is inserted right after AUG. Write the new triplets and say what kind of mutation this is.",
        steps: [
          "New sequence: AUG G UUU CCC GGG, regrouped in threes from the start.",
          "AUG GUU UCC CGG G: every codon after the insertion is changed.",
        ],
        answer: "AUG GUU UCC CGG G; a frameshift insertion mutation",
      },
      practiceSet: [
        { prompt: "Which amino acid replaces glutamate in sickle cell anaemia?", answer: "Valine" },
        { prompt: "Does deleting three adjacent bases shift the reading frame?", answer: "No: it removes one codon and leaves the frame unaltered" },
        { prompt: "Does deleting two adjacent bases shift the reading frame?", answer: "Yes: it is a frameshift deletion from that point onwards" },
      ],
      pyqExampleId: "ea28b2f2-2081-42e5-a75a-138d1fe43c0d",
      traps: [
        {
          title: "Stop codon means one fewer",
          body: "If codon k becomes a stop codon, the chain ends after codon k minus 1. Counting the stop codon as an amino acid gives one too many.",
        },
        {
          title: "Three bases keep the frame",
          body: "Only insertions or deletions of one or two bases (not a multiple of three) are frameshifts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-trna",
      name: "tRNA, the adapter molecule",
      intuition:
        "Amino acids cannot read bases. Something must hold an amino acid at one end and read a codon at the other: that go-between is tRNA.",
      definition:
        "- **Francis Crick** postulated an **adapter molecule** that would read the code on one hand and bind a specific amino acid on the other, since amino acids have no structural specialities to read the code.\n" +
        "- tRNA, then called **sRNA (soluble RNA)**, was known before the code was proposed; its role as adapter was assigned much later.\n" +
        "- tRNA has an **anticodon loop** with bases complementary to the code, and an **amino acid acceptor end** to which it binds amino acids.\n" +
        "- tRNAs are **specific for each amino acid**. A specific **initiator tRNA** starts translation. There are **no tRNAs for stop codons**.\n" +
        "- Its **secondary structure** looks like a **clover-leaf**; the actual structure is a compact molecule that looks like an **inverted L**.",
      table: {
        columns: ["Part of tRNA", "Job"],
        rows: [
          { cells: ["Anticodon loop", "Pairs with the codon on mRNA"] },
          { cells: ["Amino acid acceptor end", "Binds the specific amino acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is there no tRNA that pairs with UGA?",
        steps: [
          "A tRNA exists to bring an amino acid for a codon.",
          "UGA is a stop codon and codes for no amino acid.",
        ],
        answer: "UGA is a stop codon; there are no tRNAs for stop codons",
      },
      practiceSet: [
        { prompt: "What was tRNA called earlier?", answer: "sRNA, soluble RNA" },
        { prompt: "What shape does the actual tRNA molecule have?", answer: "An inverted L" },
      ],
      pyqExampleId: "17f175c5-4ea5-4bdf-9aa3-6822f812c2d2",
      traps: [
        {
          title: "Clover-leaf is the secondary structure",
          body: "The clover-leaf is only how the secondary structure is drawn. The real three-dimensional shape is an inverted L.",
        },
      ],
    },
  ],
};
