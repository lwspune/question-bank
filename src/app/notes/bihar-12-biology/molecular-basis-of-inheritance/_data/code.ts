import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_CODE_NOTE: SubtopicNote = {
  subtopicName: "Genetic Code",
  title: "Genetic Code: Triplets, Start and Stop Codons",
  oneLineDefinition:
    "The genetic code is the set of 64 three-letter codons in mRNA: 61 name amino acids and 3 stop the chain, AUG both starts the chain and codes for methionine, and the code is degenerate, unambiguous, comma-less and nearly universal.",
  whyItMatters:
    "4 questions on this page, all one-mark MCQs: the codon that is not a stop codon (2024), the name for an amino acid having several codons (2024), the start codon (2025) and the wrong statement about the code (2026). Learn the three stop codons and the six features as a list, and these marks are quick.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-startstop",
      name: "The start codon and the three stop codons",
      intuition:
        "A sentence needs a capital letter to begin and a full stop to end. In mRNA, AUG is the capital letter, and UAA, UAG and UGA are three different full stops. No amino acid is ever written for a full stop.",
      definition:
        "- **AUG** has two jobs: it codes for **methionine** and it is the **initiator (start) codon**.\n" +
        "- **UAA, UAG and UGA** are the **stop (terminator) codons**. They code for no amino acid, and **no tRNA** reads them.\n" +
        "- A **translational unit** runs from the start codon AUG to a stop codon. Untranslated regions (**UTRs**) lie before AUG (5' end) and after the stop codon (3' end).\n" +
        "- At the end of translation a **release factor** binds the stop codon and frees the polypeptide.",
      table: {
        columns: ["Codon", "Role"],
        rows: [
          { cells: ["AUG", "Start codon; also codes for methionine"] },
          { cells: ["UAA", "Stop codon"] },
          { cells: ["UAG", "Stop codon"] },
          { cells: ["UGA", "Stop codon"] },
          { cells: ["GUA", "Codes for valine; neither start nor stop"] },
        ],
      },
      selfCheckExample: {
        prompt: "An mRNA reads 5'-GCU AUG UUC GGA UGA CCA-3'. Which codon starts translation and which ends it, and how many amino acids are joined?",
        steps: [
          "Translation begins at AUG, the second codon.",
          "It runs AUG, UUC, GGA and stops at UGA, which codes for nothing.",
          "AUG, UUC and GGA each give one amino acid.",
        ],
        answer: "Starts at AUG, stops at UGA; three amino acids",
      },
      practiceSet: [
        { prompt: "Which amino acid does the start codon code for?", answer: "Methionine" },
        { prompt: "Is there a tRNA that pairs with UAG?", answer: "No, there are no tRNAs for stop codons" },
        { prompt: "What binds a stop codon to end translation?", answer: "A release factor" },
      ],
      pyqExampleId: "d668b3f8-a27f-4e25-bb18-d54af2bd8ed9",
      traps: [
        {
          title: "UGA and AUG look alike",
          body: "AUG starts; UGA stops. The same three letters in a different order do opposite jobs, and options use exactly this swap.",
        },
        {
          title: "A stop codon adds no amino acid",
          body: "When counting amino acids from codons, leave the stop codon out. Counting it gives one too many.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbmb-features",
      name: "Why a triplet, and the features of the code",
      intuition:
        "With four letters, words of one letter give 4 names and words of two letters give 16, which is not enough for 20 amino acids. Words of three letters give 64, more than enough, so some amino acids get several words.",
      definition:
        "- **George Gamow**, a physicist, argued that 4 bases must combine to code 20 amino acids, and proposed a **three-letter code**.\n" +
        "- **Har Gobind Khorana** made RNAs of known sequence by a chemical method; **Marshall Nirenberg's** cell-free system decoded the code; **Severo Ochoa's** enzyme (polynucleotide phosphorylase) made RNA without a template.\n" +
        "- The code has six salient features.\n" +
        "- (i) The codon is a **triplet**: **61 codons** code for amino acids and **3** are stop codons.\n" +
        "- (ii) The code is **degenerate**: some amino acids have more than one codon.\n" +
        "- (iii) It is read in a **contiguous** way, with **no punctuation**.\n" +
        "- (iv) It is **nearly universal**: UUU means phenylalanine from bacteria to humans. Exceptions occur in mitochondria and some protozoans.\n" +
        "- (v) It is **unambiguous and specific**: one codon codes for only one amino acid.\n" +
        "- (vi) **AUG** codes for methionine and also starts the chain.",
      formula: {
        label: "Number of possible codons",
        latex: "4^{3} = 4 \\times 4 \\times 4 = 64 = 61 + 3",
        symbols: [
          { symbol: "\\(4\\)", meaning: "The four bases of mRNA: A, U, G and C" },
          { symbol: "\\(3\\)", meaning: "Bases in one codon" },
          { symbol: "\\(61 + 3\\)", meaning: "Codons for amino acids plus stop codons" },
        ],
      },
      authoredExample: {
        prompt: "Show why a code of two bases per codon would fail, while a code of three bases works.",
        steps: [
          "Given: 4 kinds of base, 20 amino acids to name.",
          "Two bases per codon: \\(4^{2} = 16\\) codons, fewer than 20, so some amino acids would have no codon.",
          "Three bases per codon: \\(4^{3} = 64\\) codons, more than 20.",
          "The extra codons give some amino acids several codons, and three are used as stop signals.",
        ],
        answer: "Doublets give only 16 codons; triplets give 64, enough for 20 amino acids",
      },
      selfCheckExample: {
        prompt: "The translational unit of an mRNA, from its start codon to its stop codon, is 450 bases long. How many amino acids does the polypeptide have?",
        steps: [
          "450 / 3 = 150 codons, counting the start and the stop codon.",
          "The stop codon codes for no amino acid, so 150 minus 1 = 149.",
        ],
        answer: "149 amino acids",
      },
      practiceSet: [
        { prompt: "A polypeptide has 120 amino acids. How many bases long is its translational unit, counting the stop codon?", answer: "363 bases ((120 + 1) x 3)" },
        { prompt: "Which feature of the code is shown when UUU means phenylalanine in both bacteria and humans?", answer: "It is nearly universal" },
        { prompt: "Who made RNA molecules of known base combinations by a chemical method?", answer: "Har Gobind Khorana" },
      ],
      pyqExampleId: "e5e29cf3-9936-4585-9ef6-33aff24e8209",
      traps: [
        {
          title: "Not all 64 codons name an amino acid",
          body: "Only 61 do. Three are stop codons that code for nothing, so a statement that all 64 codons code for amino acids is false.",
        },
        {
          title: "Degenerate and unambiguous are different",
          body: "Degenerate: one amino acid, several codons. Unambiguous: one codon, only one amino acid. Both are true of the code at once, so do not treat them as opposites.",
        },
        {
          title: "Nearly universal, not fully",
          body: "Mitochondria and some protozoans read a few codons differently. Writing that the code is universal without the word nearly misses the point.",
        },
      ],
    },
  ],
};
