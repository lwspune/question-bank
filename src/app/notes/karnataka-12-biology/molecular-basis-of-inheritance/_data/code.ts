import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_CODE_NOTE: SubtopicNote = {
  subtopicName: "Genetic Code",
  title: "Genetic Code",
  oneLineDefinition:
    "The genetic code is a set of 64 triplet codons read without gaps along the mRNA: 61 name amino acids, 3 are stop signals, and AUG both codes for methionine and starts translation.",
  whyItMatters:
    "1 Karnataka II PUC question: in 2025, for 2 marks, the board asked why AUG is said to have a dual function. The same features of the code, and the difference between a point mutation and a frameshift mutation, also turn up inside longer answers on this chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-codon",
      name: "Features of the genetic code and frameshift mutations",
      intuition:
        "Read the mRNA like a line of three-letter words with no spaces. Change one letter and only one word changes. Add or drop a single letter and every word after it shifts and turns to nonsense. Add or drop three letters and you lose or gain exactly one word, and the rest still reads well.",
      definition:
        "- **George Gamow** argued that 4 bases coding for 20 amino acids need a three-base code: \\(4^{3} = 64\\) codons. **Har Gobind Khorana** made RNAs of known sequence, **Marshall Nirenberg**'s cell-free system helped decode them, and **Severo Ochoa**'s enzyme (polynucleotide phosphorylase) made RNA without a template.\n" +
        "- (i) The codon is a **triplet**: **61** codons code for amino acids, **3** do not and act as **stop codons**.\n" +
        "- (ii) The code is **degenerate**: some amino acids have more than one codon.\n" +
        "- (iii) It is read **contiguously**, with no punctuation between codons.\n" +
        "- (iv) It is **nearly universal**: UUU codes for phenylalanine from bacteria to humans; exceptions are found in mitochondrial codons and some protozoans.\n" +
        "- (v) **AUG has a dual function**: it codes for **methionine** and is the **initiator (start) codon**.\n" +
        "- (vi) **UAA, UAG and UGA** are the stop codons.\n" +
        "- **Point mutation**: a change in a single base pair. In the beta-globin gene it changes glutamate to valine and causes **sickle cell anaemia**.\n" +
        "- **Frameshift mutation**: insertion or deletion of **one or two bases** shifts the reading frame from that point on. Inserting or deleting **three bases** (or a multiple of three) adds or removes whole codons, and the frame after it is unchanged.\n" +
        "- **tRNA** is the adapter: its **anticodon** pairs with the codon and its acceptor end carries the amino acid. There is no tRNA for a stop codon.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          { cells: ["Triplet", "Three bases make one codon; 64 codons in all"] },
          { cells: ["Degenerate", "One amino acid can have several codons"] },
          { cells: ["No punctuation", "Codons are read one after another without gaps"] },
          { cells: ["Nearly universal", "Same meaning in almost all organisms"] },
          { cells: ["AUG, dual function", "Codes for methionine and starts translation"] },
          { cells: ["Stop codons", "UAA, UAG, UGA code for no amino acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "The sentence THE FAT BOY ATE PIE is read in three-letter words. The letter A of FAT is deleted. Rewrite it in three-letter words and name the kind of mutation it models.",
        steps: [
          "Without the A the letters run THEFTBOYATEPIE.",
          "Cut into threes: THE FTB OYA TEP IE.",
          "Every word after the deletion is garbled, which is what a one-base deletion does to codons.",
        ],
        answer: "THE FTB OYA TEP IE: a frameshift (deletion) mutation",
      },
      practiceSet: [
        { prompt: "An mRNA reads 5'-AUG UUU UAG-3'. How many amino acids does it code for?", answer: "Two (methionine and phenylalanine); UAG is a stop codon" },
        { prompt: "How many codons code for amino acids?", answer: "61" },
        { prompt: "Which disease is the classic example of a point mutation?", answer: "Sickle cell anaemia" },
      ],
      pyqExampleId: "15c1ca7d-b7fb-40cd-9a0d-769d003c8eae",
      traps: [
        {
          title: "Two jobs, both needed",
          body: "For 'AUG has dual function' write both: it codes for methionine and it is the start codon. Naming only one leaves the answer half done.",
        },
        {
          title: "Three bases keep the frame",
          body: "Only an insertion or deletion of one or two bases shifts the frame. Three bases add or remove one amino acid and leave the rest of the protein readable.",
        },
        {
          title: "Degenerate is not ambiguous",
          body: "Degenerate means one amino acid has several codons. It does not mean one codon has several meanings.",
        },
      ],
    },
  ],
};
