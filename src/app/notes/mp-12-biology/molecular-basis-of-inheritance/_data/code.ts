import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_CODE_NOTE: SubtopicNote = {
  subtopicName: "Genetic Code",
  title: "Genetic Code: Features, AUG and Point Mutations",
  oneLineDefinition:
    "The triplet code read on mRNA, its six salient features, the start codon AUG and the three stop codons, and how a single base change or a frameshift alters the protein.",
  whyItMatters:
    "3 questions: the salient features of the genetic code (2023), an MCQ on the codon for valine in sickle cell anaemia (2024), and the name of the dual-function codon AUG as a one-word answer (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-code-features",
      name: "Salient features of the genetic code",
      intuition:
        "Four letters must spell twenty words. Pairs of letters give only sixteen spellings, too few, so the cell uses three-letter words. That gives sixty-four, more than enough, which is why some amino acids have several spellings and three words are left over to mean stop.",
      definition:
        "- **George Gamow** argued that 4 bases must code 20 amino acids, so a code word needs three bases: 4 × 4 × 4 = 64 combinations.\n" +
        "- **Har Gobind Khorana** made RNAs of known base patterns, and **Marshall Nirenberg's** cell-free system helped decode the code; **Severo Ochoa's enzyme** (polynucleotide phosphorylase) made RNA without a template.\n" +
        "- **Triplet:** 61 codons code for amino acids; **3 codons (UAA, UAG, UGA)** code for none and act as **stop codons**.\n" +
        "- **Unambiguous and specific:** one codon codes for only one amino acid.\n" +
        "- **Degenerate:** some amino acids are coded by more than one codon.\n" +
        "- **Commaless:** the codons are read on mRNA one after another, with no punctuation.\n" +
        "- **Nearly universal:** UUU codes for phenylalanine from bacteria to humans, with a few exceptions in mitochondria and some protozoans.\n" +
        "- **AUG has dual functions:** it codes for **methionine** and also acts as the **initiator (start) codon**.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          {
            cells: ["Triplet", "Three bases make a codon; 61 sense codons, 3 stop codons"],
            noteAmber: "Board 2023 asked for the salient features of the code.",
          },
          { cells: ["Unambiguous", "One codon, one amino acid"] },
          { cells: ["Degenerate", "One amino acid may have several codons"] },
          { cells: ["Commaless and nearly universal", "Read without gaps; the same in almost all organisms"] },
          {
            cells: ["AUG", "Codes for methionine and is the start codon"],
            noteAmber: "Board 2026 asked for the name of this codon.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Leucine is coded by six different codons, but the codon UUA codes only for leucine. Which two features of the code does this show?",
        steps: [
          "One amino acid having several codons is degeneracy.",
          "Each of those codons meaning only leucine shows the code is unambiguous.",
        ],
        answer: "The code is degenerate and unambiguous",
      },
      practiceSet: [
        { prompt: "How many codons code for amino acids?", answer: "61" },
        { prompt: "Name the three stop codons.", answer: "UAA, UAG and UGA" },
        { prompt: "Which amino acid does UUU code for?", answer: "Phenylalanine" },
      ],
      pyqExampleId: "a0f9b946-1503-4f40-84e4-85434299f25a",
      traps: [
        {
          title: "Degenerate and ambiguous confused",
          body: "Degenerate means one amino acid has many codons. Ambiguous would mean one codon has many amino acids, which the code is NOT.",
        },
        {
          title: "Calling the code fully universal",
          body: "NCERT calls it nearly universal: a few exceptions occur in mitochondria and some protozoans.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmb-point-mutation",
      name: "Reading codons, sickle cell anaemia and frameshifts",
      intuition:
        "Reading mRNA is like reading a sentence where every word has exactly three letters and there are no spaces. Change one letter and only one word changes. Add or remove one letter and every word after it is misread, unless you add or remove three letters, which shifts back into step.",
      definition:
        "- The code is read on **mRNA** in a fixed frame of three bases, from the start codon AUG to a stop codon.\n" +
        "- **Point mutation:** a change of a single base pair. The classic case is the **beta globin** gene, where one change makes the amino acid **glutamate (glutamic acid) become valine**: this gives **sickle cell anaemia**.\n" +
        "- In that case the codon **GAG** (glutamic acid) becomes **GUG** (valine).\n" +
        "- **Frameshift mutation:** inserting or deleting **one or two bases** shifts the reading frame, so every codon after that point is read wrongly.\n" +
        "- Inserting or deleting **three bases** (or a multiple of three) adds or removes whole codons, and the reading frame after that point stays the same.\n" +
        "- A word example: SUN WAS HOT DAY. Insert X after WAS: SUN WAS XHO TDA Y, all words after the change are wrong. Insert XYZ: SUN WAS XYZ HOT DAY, only one word added.",
      table: {
        columns: ["Codon", "Amino acid"],
        rows: [
          { cells: ["GAA, GAG", "Glutamic acid"] },
          {
            cells: ["GUG", "Valine"],
            noteAmber: "Board 2024 asked which triplet codes for valine.",
          },
          { cells: ["AAG", "Lysine"] },
          { cells: ["GGG", "Glycine"] },
          { cells: ["AUG", "Methionine (start)"] },
        ],
      },
      selfCheckExample: {
        prompt: "An mRNA reads 5'-AUG UUU GGC UAA-3'. How many amino acids does its polypeptide have, and which are they? (UUU is phenylalanine, GGC is glycine.)",
        steps: [
          "AUG starts the chain with methionine.",
          "UUU adds phenylalanine and GGC adds glycine.",
          "UAA is a stop codon and adds nothing.",
        ],
        answer: "Three: methionine, phenylalanine, glycine",
      },
      practiceSet: [
        { prompt: "Which gene carries the point mutation that causes sickle cell anaemia?", answer: "The beta globin gene" },
        { prompt: "What kind of mutation shifts the reading frame of mRNA?", answer: "Insertion or deletion of one or two bases (a frameshift mutation)" },
        { prompt: "Does deleting three adjacent bases change the reading frame after that point?", answer: "No; one codon is removed and the frame stays the same" },
      ],
      pyqExampleId: "b84cefaf-4728-4f6b-9769-5ae988f7ba25",
      traps: [
        {
          title: "Reading the codon on DNA",
          body: "Codons are written for mRNA. GUG is the mRNA codon for valine; on the coding strand of DNA it would read GTG.",
        },
        {
          title: "Valine replaced by glutamic acid",
          body: "In sickle cell anaemia glutamic acid is replaced BY valine, not the other way round. The normal protein has glutamic acid.",
        },
      ],
    },
  ],
};
