import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_BM_NUCLEIC_NOTE: SubtopicNote = {
  subtopicName: "Nucleic Acids",
  title: "Nucleic Acids: DNA Against RNA, and the Double Helix",
  oneLineDefinition:
    "Nucleic acids are chains of nucleotides; DNA carries the sugar 2-deoxyribose and the base thymine and is a double helix of two complementary strands, while RNA carries ribose and uracil and is single stranded.",
  whyItMatters:
    "4 questions, one in each paper the bank holds. Three are about how DNA differs from RNA: two differences (2020, set with a glucose reaction in the same question), the base missing from DNA (a 2023 MCQ) and one difference (2026). The fourth asked for a diagram of the double helix of DNA (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcbm-dna-or-rna",
      name: "What nucleic acids are made of, and DNA against RNA",
      intuition:
        "DNA and RNA are built from the same kind of beads, each a sugar, a phosphate and a base. Two small swaps tell them apart: DNA's sugar has lost one oxygen (deoxy) and DNA uses thymine where RNA uses uracil. Then DNA pairs up into two strands, while RNA usually stays as one.",
      definition:
        "- Break a nucleic acid down fully with water (complete hydrolysis) and three kinds of product appear: a **pentose sugar**, **phosphoric acid** and **nitrogen-containing bases**.\n" +
        "- The sugar is **β-D-2-deoxyribose in DNA** and **β-D-ribose in RNA**.\n" +
        "- DNA has the bases **adenine, guanine, cytosine and thymine**; RNA has the first three and **uracil** in place of thymine.\n" +
        "- **Nucleoside:** a base attached at the 1′ position of the sugar. **Nucleotide:** a nucleoside joined to phosphoric acid at the 5′ position. Nucleotides are joined by **phosphodiester links** between the 5′ and 3′ carbons of the sugars.\n" +
        "- DNA is a double strand helix; RNA has a single stranded helix that sometimes folds back on itself and is of three types: m-RNA, r-RNA and t-RNA.\n" +
        "- DNA is the chemical basis of heredity: it stores genetic information and copies itself when a cell divides. RNA molecules make the proteins of the cell, from the message held in DNA.",
      table: {
        columns: ["Point", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "β-D-2-deoxyribose", "β-D-ribose"] },
          {
            cells: ["Bases", "Adenine, guanine, cytosine, thymine", "Adenine, guanine, cytosine, uracil"],
            noteAmber: "Board 2023 MCQ: uracil is the base not present in DNA.",
            pyqExampleId: "24fb3ab7-1724-4df9-bf46-f0c69d8e86bf",
          },
          { cells: ["Strands", "Two, wound into a double helix", "One, a single stranded helix"] },
          { cells: ["Main job", "Stores genetic information and copies itself", "Makes proteins from DNA's message"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name all the products of complete hydrolysis of RNA.",
        steps: [
          "Complete hydrolysis of any nucleic acid gives a pentose sugar, phosphoric acid and bases.",
          "In RNA the sugar is β-D-ribose.",
          "RNA's bases are adenine, guanine, cytosine and uracil.",
        ],
        answer: "β-D-Ribose, phosphoric acid, and the bases adenine, guanine, cytosine and uracil.",
      },
      practiceSet: [
        { prompt: "What is a nucleoside?", answer: "A base attached at the 1′ position of a pentose sugar" },
        { prompt: "Which link joins one nucleotide to the next in a nucleic acid chain?", answer: "A phosphodiester link between the 5′ and 3′ carbons" },
        { prompt: "Name the three types of RNA.", answer: "m-RNA, r-RNA and t-RNA" },
      ],
      pyqExampleId: "e104c96c-8c93-4275-9ed0-cb48696e5205",
      traps: [
        {
          title: "Uracil written for DNA",
          body: "Uracil belongs to RNA only; DNA has thymine in its place. The other three bases (A, G, C) are common to both.",
        },
        {
          title: "Half a difference",
          body: "Write both sides on the same point: 'DNA has 2-deoxyribose, RNA has ribose'. 'DNA has deoxyribose' alone is a fact, not a difference.",
        },
        {
          title: "A nucleoside given a phosphate",
          body: "Base plus sugar is a nucleoside. Only when phosphoric acid joins at 5′ does it become a nucleotide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcbm-twisted-ladder",
      name: "The double strand helix of DNA",
      intuition:
        "Take a rope ladder and twist it. The two side ropes are the sugar-phosphate chains; each rung is a pair of bases holding hands by hydrogen bonds. Because A always holds T and C always holds G, one side of the ladder fixes the other.",
      definition:
        "- **Primary structure** of a nucleic acid: the sequence of nucleotides in the chain.\n" +
        "- **Secondary structure of DNA:** Watson and Crick proposed a **double strand helix**. The two chains coil round each other, and **hydrogen bonds between pairs of bases** keep them together.\n" +
        "- The pairing is specific: **adenine with thymine, cytosine with guanine**. So the two strands are **complementary**, not identical.\n" +
        "- Picture it as a gently twisted ladder: the rails are alternating units of sugar (deoxyribose) and phosphate, the rungs are the base pairs.\n" +
        "- **Drawing it:** two strands twisting round a common axis; label the sugar-phosphate backbone on the outside, the base pairs (A with T, C with G) as rungs pointing inwards, and the hydrogen bonds between each pair.",
      table: {
        columns: ["Part of the helix", "What it is", "Label to write"],
        rows: [
          { cells: ["Rails", "Alternating sugar (deoxyribose) and phosphate units", "Sugar-phosphate backbone"] },
          { cells: ["Rungs", "Pairs of bases facing inwards", "A with T, C with G"] },
          { cells: ["Links across", "Hydrogen bonds between the paired bases", "Hydrogen bonds"] },
          { cells: ["Two chains", "Each fixes the order of the other", "Complementary strands"] },
        ],
      },
      selfCheckExample: {
        prompt: "One strand of a DNA molecule has the bases in the order A G T C C A. Write the order on the strand paired with it.",
        steps: [
          "In DNA, adenine pairs with thymine and cytosine pairs with guanine.",
          "Go along the strand: A gives T, G gives C, T gives A, C gives G, C gives G, A gives T.",
        ],
        answer: "T C A G G T",
      },
      practiceSet: [
        { prompt: "Who proposed the double strand helix structure of DNA?", answer: "Watson and Crick" },
        { prompt: "Which base pairs with cytosine in DNA?", answer: "Guanine" },
        { prompt: "What holds the two strands of DNA together?", answer: "Hydrogen bonds between pairs of bases" },
      ],
      pyqExampleId: "1bf6390a-661c-4745-8b18-05eed1cbce13",
      traps: [
        {
          title: "Copying the strand instead of pairing it",
          body: "The second strand is complementary, not a copy: every A faces a T and every C faces a G. A G T on one strand means T C A on the other.",
        },
        {
          title: "Bases drawn on the outside",
          body: "The sugar-phosphate backbone forms the outside rails; the bases point inwards and pair across the middle.",
        },
        {
          title: "A diagram with no labels",
          body: "The marks are in the labels: backbone, base pairs and hydrogen bonds. Two wavy lines with nothing named earn little.",
        },
      ],
    },
  ],
};
