import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BP_RESTRICTION_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes",
  title: "Restriction Enzymes",
  oneLineDefinition:
    "Restriction enzymes, the molecular scissors, are endonucleases that read a specific palindromic sequence in DNA and cut there, often leaving sticky ends that DNA ligase can join.",
  whyItMatters:
    "6 questions, asked in 2023, 2024, 2025 and 2026. Four were one-mark parts (molecular scissors, what a restriction enzyme is, a true or false on palindromes, the enzyme helped by sticky ends); the written ones asked two differences between an exonuclease and an endonuclease (2026) and the definition, first enzyme and types of cut (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbp-scissor",
      name: "Molecular scissors: nucleases, Hind II and how enzymes are named",
      intuition:
        "A tailor's scissors cut cloth anywhere. A restriction enzyme is a much fussier pair: it reads the DNA letter by letter and snips only where it finds its own six-letter word.",
      definition:
        "- **Restriction enzymes** are called **molecular scissors** because they cut DNA at specific places. In 1963 two enzymes that **restrict the growth of bacteriophage** in E. coli were found: one added methyl groups to DNA, the other cut it.\n" +
        "- The **first restriction endonuclease** studied for its sequence-dependent cutting was **Hind II**. It always cut DNA at a particular point by recognising a specific sequence of **six base pairs**, its **recognition sequence**.\n" +
        "- More than **900** restriction enzymes are now known, from over **230** strains of bacteria, each with its own recognition sequence.\n" +
        "- **Naming**: the first letter comes from the **genus** and the next two from the **species** of the bacterium; the next letter is the **strain**, and the **Roman number** gives the order in which enzymes were isolated from that strain. **EcoRI**: E = Escherichia, co = coli, R = strain RY 13, I = the first enzyme from it.\n" +
        "- Restriction enzymes belong to a larger class, the **nucleases**, of two kinds. **Exonucleases** remove nucleotides from the **ends** of DNA. **Endonucleases** make cuts at **specific positions within** the DNA. Restriction enzymes are endonucleases.",
      table: {
        columns: ["Feature", "Exonuclease", "Endonuclease"],
        rows: [
          { cells: ["Where it acts", "At the free ends of DNA", "At positions inside the DNA"] },
          { cells: ["What it does", "Removes nucleotides one by one", "Cuts the strands at a point"] },
          { cells: ["Recognition sequence", "Does not read a sequence inside the DNA", "A restriction endonuclease reads a specific palindromic sequence"] },
          { cells: ["Use in rDNA work", "Little", "Cuts the gene and the vector"] },
        ],
      },
      selfCheckExample: {
        prompt: "An enzyme named BamHI was isolated from Bacillus amyloliquefaciens, strain H. What does each part of the name stand for?",
        steps: [
          "B is the first letter of the genus, Bacillus.",
          "am are the first two letters of the species, amyloliquefaciens.",
          "H is the strain, and I says it was the first enzyme isolated from that strain.",
        ],
        answer: "B: genus Bacillus; am: species amyloliquefaciens; H: strain; I: first enzyme from that strain",
      },
      practiceSet: [
        { prompt: "Name the larger class of enzymes to which restriction enzymes belong.", answer: "Nucleases" },
        { prompt: "How many base pairs does the recognition sequence of Hind II have?", answer: "Six" },
        { prompt: "Which kind of nuclease removes nucleotides from the ends of DNA?", answer: "Exonuclease" },
      ],
      pyqExampleId: "72d23c1e-7556-4987-bfd4-c4abd5cb473d",
      traps: [
        {
          title: "Hind II, not EcoRI, came first",
          body: "EcoRI is the example used for sticky ends, but the first restriction endonuclease was Hind II. A 'name the first' question wants Hind II.",
        },
        {
          title: "Ends versus inside",
          body: "Exonucleases work from the ends; endonucleases cut inside. A difference answer must state both sides of each point, not one.",
        },
        {
          title: "The R is a strain",
          body: "In EcoRI the R stands for the strain RY 13, not for 'restriction'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbp-palin",
      name: "Palindromes, sticky ends and the work of DNA ligase",
      intuition:
        "MALAYALAM reads the same both ways. A DNA palindrome is like that across its two strands: read each strand from its 5' end and you get the same letters. The enzyme cuts both strands a little off centre, so each piece is left with a short single-stranded tail that can pair with the other.",
      definition:
        "- **Each restriction endonuclease recognises a specific palindromic nucleotide sequence** in the DNA.\n" +
        "- A **DNA palindrome** is a sequence of base pairs that reads the **same on the two strands** when the **orientation of reading is kept the same** (5' to 3' on each). Example for EcoRI: 5' GAATTC 3' on one strand and 5' GAATTC 3' on the other.\n" +
        "- The enzyme **binds** to the DNA, **inspects its length** for the recognition sequence, and **cuts each of the two strands** at specific points in their **sugar-phosphate backbones**.\n" +
        "- **Sticky ends**: restriction enzymes cut the strands a **little away from the centre** of the palindrome, but between the **same two bases** on the opposite strands. This leaves **single-stranded overhangs**, called sticky ends, which form **hydrogen bonds** with their complementary cut counterparts.\n" +
        "- **This stickiness helps DNA ligase**, which then joins the fragments end to end. DNA cut by the **same** enzyme from any source has the same kind of sticky ends, so a gene and a vector can be joined.\n" +
        "- **Blunt ends** (asked in 2024 as the second type of cut): some enzymes cut both strands at the **same point**, leaving no overhang. The present NCERT book teaches only sticky ends, so write blunt ends in one line.",
      table: {
        columns: ["Type of cut", "How the strands are cut", "Ends left"],
        rows: [
          { cells: ["Staggered (EcoRI)", "A little away from the centre, between the same two bases", "Sticky ends with single-stranded overhangs"] },
          { cells: ["Straight", "Both strands at the same point", "Blunt ends with no overhang"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is the sequence 5' GGATCC 3' (with 3' CCTAGG 5' on the other strand) a palindrome? Check it.",
        steps: [
          "Read the top strand 5' to 3': GGATCC.",
          "Read the bottom strand also 5' to 3' (right to left): G G A T C C.",
          "Both read GGATCC, so it is a palindrome.",
        ],
        answer: "Yes, both strands read GGATCC from 5' to 3'",
      },
      practiceSet: [
        { prompt: "Which enzyme is helped by the stickiness of sticky ends?", answer: "DNA ligase" },
        { prompt: "Which bonds hold sticky ends to their complementary cut ends?", answer: "Hydrogen bonds" },
        { prompt: "Write the sequence EcoRI recognises.", answer: "5' GAATTC 3' (3' CTTAAG 5' on the other strand)" },
      ],
      pyqExampleId: "4c53654a-40d3-4901-b2e8-93edabb400fb",
      traps: [
        {
          title: "Ligase joins, the restriction enzyme cuts",
          body: "In the MCQ on what sticky ends help, 'restriction enzyme' is the option a hurried student picks. Sticky ends help DNA ligase join the pieces.",
        },
        {
          title: "Palindrome across both strands",
          body: "A DNA palindrome is not one strand read forwards and backwards. It is the same sequence on both strands, each read from 5' to 3'.",
        },
      ],
    },
  ],
};
