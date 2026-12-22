import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "The DNA",
  title: "The DNA: Nucleosides, Base Pairs and the Nucleosome",
  oneLineDefinition:
    "DNA is a chain of deoxyribonucleotides; two such chains run in opposite directions, held by A-T and G-C pairs in a right-handed helix, and in a eukaryote the helix is wound on histone cores called nucleosomes.",
  whyItMatters:
    "5 Rajasthan Board questions, four of them objective parts: the two parts of a nucleoside (2023), the partner of adenine (2025), and in 2026 the name of loosely packed chromatin and the base shared by DNA and RNA. The 2026 paper also set a labelled diagram of a nucleosome in Section B.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-sugarbase",
      name: "Base, nucleoside, nucleotide: building the chain",
      intuition:
        "Think of three stages of assembly. A nitrogen-rich ring (the base) is fixed to a five-carbon sugar; that pair is a nucleoside. Clip a phosphate onto the sugar and you have a nucleotide, the true repeating unit. Link nucleotides sugar to phosphate and the chain grows, with the bases hanging off one side.",
      definition:
        "- **Bases** come in two families. **Purines**: adenine and guanine. **Pyrimidines**: cytosine, thymine and uracil.\n" +
        "- Adenine, guanine and cytosine occur in **both DNA and RNA**. **Thymine** occurs only in DNA, and **uracil** takes its place in RNA. Thymine is 5-methyl uracil.\n" +
        "- The sugar is **deoxyribose** in DNA and **ribose** in RNA; ribose carries an extra **2'-OH** group.\n" +
        "- **Nucleoside** = base + pentose sugar, joined by an **N-glycosidic linkage**. Examples: adenosine, cytidine, uridine, deoxythymidine.\n" +
        "- **Nucleotide** = nucleoside + phosphate, the phosphate bonded to the 5'-OH of the sugar by a **phosphoester linkage**.\n" +
        "- Nucleotides join through **3'-5' phosphodiester linkages**. One end of the chain has a free phosphate (**5' end**), the other a free sugar OH (**3' end**).",
      table: {
        columns: ["Unit", "What it is made of", "Example"],
        rows: [
          { cells: ["Nitrogenous base", "A purine or a pyrimidine ring", "Guanine, uracil"] },
          { cells: ["Nucleoside", "Base + pentose sugar (N-glycosidic linkage)", "Cytidine, deoxythymidine"] },
          { cells: ["Nucleotide", "Nucleoside + phosphate on the 5' carbon (phosphoester linkage)", "One unit of a DNA or RNA chain"] },
          { cells: ["Polynucleotide", "Nucleotides joined by 3'-5' phosphodiester linkages", "A strand of DNA or RNA"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes: 'Uridine is made of uracil, ribose and a phosphate.' Correct the statement.",
        steps: [
          "A name ending in -idine or -osine stands for a base joined to a sugar, with no phosphate.",
          "So uridine is uracil + ribose, a nucleoside.",
          "Adding a phosphate to the 5' carbon of its sugar would turn it into a nucleotide.",
        ],
        answer: "Uridine is a nucleoside (uracil + ribose); with a phosphate added it would be a nucleotide",
      },
      practiceSet: [
        { prompt: "Name the bond that links a nitrogenous base to its pentose sugar.", answer: "The N-glycosidic linkage" },
        { prompt: "Which sugar is found in a DNA nucleotide?", answer: "Deoxyribose" },
        { prompt: "Is thymine a purine or a pyrimidine?", answer: "A pyrimidine" },
      ],
      pyqExampleId: "c1bc99ff-6c48-40bf-b938-28bd7da8f5b7",
      traps: [
        {
          title: "'All of the above' looks safe but is wrong",
          body: "Of cytosine, thymine and uracil, only cytosine is in both nucleic acids. Thymine belongs to DNA alone and uracil to RNA alone, so 'all of the above' cannot be right. Adenine and guanine are also common to both, if the options list them.",
        },
        {
          title: "A nucleoside has no phosphate",
          body: "For 'components of a nucleoside' write only two parts: a nitrogenous base and a pentose sugar. Adding phosphate describes a nucleotide and loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmb-basepair",
      name: "The double helix and base pairing",
      intuition:
        "The two strands are like a zip whose teeth fit only one way. A big purine always meets a small pyrimidine, so every rung of the ladder is the same width, and the two rails run in opposite directions.",
      definition:
        "- **Watson and Crick** (1953) built the double helix model from the **X-ray diffraction** pictures of **Wilkins and Franklin**.\n" +
        "- Two polynucleotide chains; the sugar-phosphate **backbone** is outside and the bases point inward.\n" +
        "- The chains are **antiparallel**: one runs 5' to 3', its partner 3' to 5'.\n" +
        "- **Adenine pairs with thymine** by **two** hydrogen bonds; **guanine pairs with cytosine** by **three**. A purine always faces a pyrimidine.\n" +
        "- **Chargaff's rule**: in double-stranded DNA, A = T and G = C, so A + G = T + C.\n" +
        "- The helix is **right-handed**, with a pitch of **3.4 nm** and about **10 bp** per turn, so the gap between neighbouring base pairs is **0.34 nm**. Stacked base pairs and hydrogen bonds keep it stable.\n" +
        "- Length of a DNA = number of base pairs \\(\\times\\) 0.34 nm.",
      table: {
        columns: ["Feature", "Value"],
        rows: [
          { cells: ["A pairs with", "T, by two hydrogen bonds"] },
          { cells: ["G pairs with", "C, by three hydrogen bonds"] },
          { cells: ["Direction of the two chains", "Antiparallel (5' to 3' against 3' to 5')"] },
          { cells: ["Coiling", "Right-handed"] },
          { cells: ["Pitch and base pairs per turn", "3.4 nm, about 10 bp"] },
          { cells: ["Rise per base pair", "0.34 nm"] },
        ],
      },
      selfCheckExample: {
        prompt: "One strand of a DNA stretch reads 5'-TACCGAT-3'. Write the partner strand with its ends marked, and count the hydrogen bonds holding the stretch.",
        steps: [
          "Pair T with A, A with T, C with G and G with C, base by base: 3'-ATGGCTA-5'.",
          "The stretch has three G-C pairs: 3 \\(\\times\\) 3 = 9 hydrogen bonds.",
          "It has four A-T pairs: 4 \\(\\times\\) 2 = 8 hydrogen bonds.",
          "Total 9 + 8 = 17.",
        ],
        answer: "3'-ATGGCTA-5', held by 17 hydrogen bonds",
      },
      practiceSet: [
        { prompt: "A double-stranded DNA has 26% guanine. What percentage of it is adenine?", answer: "24% (C is also 26%, and the remaining 48% splits equally between A and T)" },
        { prompt: "How long is a DNA molecule of 5000 base pairs?", answer: "5000 \\(\\times\\) 0.34 nm = 1700 nm" },
        { prompt: "How many hydrogen bonds join guanine to cytosine?", answer: "Three" },
      ],
      pyqExampleId: "95b2567d-85e1-4ed9-a714-f4c93c65c045",
      traps: [
        {
          title: "Uracil is never adenine's partner in DNA",
          body: "Adenine pairs with uracil only when an RNA is made on DNA. Inside the double helix its partner is thymine.",
        },
        {
          title: "Two bonds for A-T, three for G-C",
          body: "Swapping the counts gives a wrong total whenever a question asks for the hydrogen bonds in a stretch. G-C, with three bonds, is the stronger pair.",
        },
        {
          title: "Mark both ends of a partner strand",
          body: "The partner strand is antiparallel. Writing it without 3' and 5' at its ends, or with the same ends as the given strand, is marked wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmb-chromatin",
      name: "Nucleosomes, euchromatin and heterochromatin",
      intuition:
        "A human nucleus holds about two metres of DNA. It fits because the DNA is wound like thread on tiny spools. The spools are histone proteins carrying a positive charge, and the DNA, with its phosphates, carries a negative one, so they cling together.",
      definition:
        "- In **E. coli** there is no true nucleus. The DNA is held with some positively charged proteins in a region called the **nucleoid**, folded into large loops.\n" +
        "- In eukaryotes, **histones** are positively charged because they are rich in **lysine and arginine**. Eight histone molecules form a **histone octamer**.\n" +
        "- The negatively charged DNA winds round the octamer to give a **nucleosome**, which holds about **200 bp** of DNA.\n" +
        "- Nucleosomes repeat along the DNA. Under the electron microscope this looks like **beads-on-string**: the beads are nucleosomes, and the DNA joining them is **linker DNA**.\n" +
        "- The beads-on-string fibre coils further into chromatin fibres and then into metaphase chromosomes. These higher levels need **non-histone chromosomal (NHC) proteins**.\n" +
        "- **Euchromatin**: loosely packed, stains light, **transcriptionally active**. **Heterochromatin**: densely packed, stains dark, **inactive**.\n" +
        "- **Labels for the nucleosome diagram**: histone octamer (the core bead), DNA helix wound round it, linker DNA to the next bead.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Histone octamer", "Core of eight positively charged histone molecules"] },
          { cells: ["Nucleosome", "Histone octamer with about 200 bp of DNA wound round it"] },
          { cells: ["Linker DNA", "The stretch of DNA between two nucleosomes"] },
          { cells: ["Beads-on-string", "Electron microscope view of chromatin: nucleosomes along DNA"] },
          { cells: ["NHC proteins", "Extra proteins for packaging beyond the nucleosome"] },
          { cells: ["Euchromatin", "Loose, light-staining, active in transcription"] },
          { cells: ["Heterochromatin", "Dense, dark-staining, inactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mammalian cell has about \\(6.6 \\times 10^{9}\\) bp of DNA. If every nucleosome holds 200 bp, about how many nucleosomes does the cell have?",
        steps: [
          "Number of nucleosomes = total base pairs \\(\\div\\) base pairs per nucleosome.",
          "\\(6.6 \\times 10^{9} \\div 200 = 3.3 \\times 10^{7}\\).",
        ],
        answer: "About \\(3.3 \\times 10^{7}\\) nucleosomes",
      },
      practiceSet: [
        { prompt: "Which two amino acids make histones positively charged?", answer: "Lysine and arginine" },
        { prompt: "Which chromatin stains dark and is not transcribed?", answer: "Heterochromatin" },
        { prompt: "In which region of an E. coli cell is the DNA held?", answer: "The nucleoid" },
      ],
      pyqExampleId: "a7f74c42-af49-41e7-8ca9-0d5381ce8b8e",
      traps: [
        {
          title: "Histone is not a kind of chromatin",
          body: "Asked for loosely packed chromatin, the answer is euchromatin. Histone is a protein and nucleosome is a unit of packing, so neither names a type of chromatin.",
        },
        {
          title: "Labels earn the diagram marks",
          body: "A circle with a line round it scores little. Name the histone octamer, the DNA wound on it and the linker DNA, and write that one nucleosome carries about 200 bp.",
        },
      ],
    },
  ],
};
