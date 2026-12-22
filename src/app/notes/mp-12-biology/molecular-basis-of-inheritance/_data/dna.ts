import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_DNA_NOTE: SubtopicNote = {
  subtopicName: "The DNA",
  title: "The DNA: Nucleotides, the Double Helix and Packaging",
  oneLineDefinition:
    "What a nucleotide is made of, which bases DNA and RNA carry, the Watson and Crick double helix with its numbers, and how histones pack DNA into nucleosomes.",
  whyItMatters:
    "6 questions, the busiest page of the chapter: the bases of RNA and what a histone is (2023), a definition of DNA and a true or false on nucleic acids as polymers (2025), and a true or false on uracil in DNA with the labelled double helix and its features (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-nucleotide-bases",
      name: "Nucleotides, polynucleotides and the bases of DNA and RNA",
      intuition:
        "A nucleic acid is a long necklace. Each bead is a nucleotide: a sugar, a phosphate and a base. The beads are threaded through their sugar and phosphate, so the bases hang off the side like charms, and the order of those charms is the message.",
      definition:
        "- **DNA** (deoxyribonucleic acid) and **RNA** (ribonucleic acid) are the two nucleic acids. Both are **long polymers of nucleotides**.\n" +
        "- A **nucleotide** has three parts: a **pentose sugar** (deoxyribose in DNA, ribose in RNA), a **phosphate group** and a **nitrogenous base**.\n" +
        "- The base joins the 1' carbon of the sugar by an **N-glycosidic linkage** to give a **nucleoside**. A phosphate on the 5' OH by a **phosphoester linkage** makes it a nucleotide.\n" +
        "- Nucleotides link through **3'-5' phosphodiester linkages** into a polynucleotide chain, with a free phosphate at the **5' end** and a free OH at the **3' end**.\n" +
        "- **Purines:** adenine (A) and guanine (G). **Pyrimidines:** cytosine (C), thymine (T) and uracil (U).\n" +
        "- **DNA has A, G, C and T. RNA has A, G, C and U:** uracil takes the place of thymine (thymine is 5-methyl uracil).\n" +
        "- DNA is the genetic material of most organisms; RNA is the genetic material of some viruses.",
      table: {
        columns: ["Point", "DNA", "RNA"],
        rows: [
          { cells: ["Sugar", "Deoxyribose", "Ribose"] },
          {
            cells: ["Bases", "A, G, C, T", "A, G, C, U"],
            noteAmber: "Board 2023 asked for the bases of RNA; Board 2026 asked whether uracil is in DNA (false).",
          },
          { cells: ["Strands", "Usually two (double helix)", "Usually one"] },
          {
            cells: ["Role", "Genetic material of most organisms", "Messenger, adapter, structural and catalytic roles"],
            noteAmber: "Board 2025 asked for a definition of DNA.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A sample of nucleic acid is found to contain uracil but no thymine. Is it DNA or RNA, and which sugar would you expect in it?",
        steps: [
          "Uracil is a base of RNA; DNA has thymine in its place.",
          "RNA carries the sugar ribose.",
        ],
        answer: "RNA, with ribose sugar",
      },
      practiceSet: [
        { prompt: "Name the two purines found in both DNA and RNA.", answer: "Adenine and guanine" },
        { prompt: "What bond joins two nucleotides in a polynucleotide chain?", answer: "A 3'-5' phosphodiester linkage" },
        { prompt: "What is a nucleoside made of?", answer: "A nitrogenous base joined to a pentose sugar (no phosphate)" },
      ],
      pyqExampleId: "4e3e4f2d-2598-40fb-8c9f-feba4f500463",
      traps: [
        {
          title: "Thymine in RNA",
          body: "RNA has uracil, not thymine. An RNA base list with T, or a DNA list with U, loses the mark.",
        },
        {
          title: "Nucleoside for nucleotide",
          body: "A nucleoside is sugar plus base. Only when a phosphate is added does it become a nucleotide, the unit of the chain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpbmb-double-helix",
      name: "The Watson and Crick double helix and its measurements",
      intuition:
        "Picture a twisted ladder. The two side rails are sugar and phosphate, running in opposite directions. Each rung is a pair of bases, always one large purine with one small pyrimidine, so every rung is the same length and the ladder has the same width all along.",
      definition:
        "- **James Watson and Francis Crick** proposed the double helix in **1953**, using the X-ray diffraction data of **Maurice Wilkins and Rosalind Franklin**.\n" +
        "- **Two polynucleotide chains:** sugar and phosphate form the backbone; the bases project inward.\n" +
        "- The chains are **antiparallel**: one runs 5' to 3', the other 3' to 5'.\n" +
        "- Bases pair by **hydrogen bonds**: A with T by **two** bonds, G with C by **three**. A purine always faces a pyrimidine, so the distance between the strands stays almost the same.\n" +
        "- The chains coil in a **right-handed** helix. The **pitch is 3.4 nm** and there are about **10 base pairs per turn**, so adjacent pairs are **0.34 nm** apart.\n" +
        "- The base pairs are **stacked** on one another, which with the hydrogen bonds makes the helix stable.\n" +
        "- **Chargaff's rule:** in double stranded DNA, A/T = 1 and G/C = 1.\n" +
        "- **Diagram (labels):** the two backbones, the base pairs A=T and G≡C, the 5' and 3' ends on each strand, the pitch of 3.4 nm and the 0.34 nm gap.",
      formula: {
        label: "Length and turns of a DNA double helix",
        latex: "L = N_{\\text{bp}} \\times 0.34\\ \\text{nm}, \\qquad \\text{turns} = \\frac{N_{\\text{bp}}}{10}",
        symbols: [
          { symbol: "\\(L\\)", meaning: "length of the DNA molecule" },
          { symbol: "\\(N_{\\text{bp}}\\)", meaning: "number of base pairs" },
        ],
      },
      authoredExample: {
        prompt: "A plasmid has 4500 base pairs, and 30 percent of its bases are guanine. Find its length in nm, its number of turns, and the percentage of adenine.",
        steps: [
          "Length: \\(4500 \\times 0.34 = 1530\\) nm.",
          "Turns: \\(4500 \\div 10 = 450\\).",
          "G = C, so G + C = 30 + 30 = 60 percent.",
          "A + T = 100 − 60 = 40 percent, and A = T, so A = 20 percent.",
        ],
        answer: "1530 nm long, 450 turns, 20 percent adenine",
      },
      selfCheckExample: {
        prompt: "A DNA fragment is 680 nm long. How many base pairs does it have?",
        steps: [
          "Each base pair adds 0.34 nm.",
          "\\(680 \\div 0.34 = 2000\\) base pairs.",
        ],
        answer: "2000 base pairs",
      },
      practiceSet: [
        { prompt: "How many hydrogen bonds join guanine and cytosine?", answer: "Three" },
        { prompt: "In which direction is the DNA double helix coiled?", answer: "Right-handed" },
        { prompt: "If a double stranded DNA has 35 percent thymine, what percent is cytosine?", answer: "15 percent (A = T = 35, so G + C = 30 and C = 15)" },
      ],
      pyqExampleId: "c0332d40-b569-423b-b582-60c9da24cd31",
      traps: [
        {
          title: "Parallel strands",
          body: "The two strands run in opposite directions: antiparallel. Writing \"parallel\" in the features costs the point, and the diagram should show 5' and 3' at both ends.",
        },
        {
          title: "Pitch and gap confused",
          body: "3.4 nm is the pitch, one full turn. 0.34 nm is the gap between two base pairs. Ten gaps make one turn.",
        },
        {
          title: "A drawing with no labels",
          body: "A double helix question is marked on the drawing and its labels as well as the features. Label the backbones, the base pairs and both measurements.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmb-histone-octamer",
      name: "Histones and the nucleosome",
      intuition:
        "Human DNA would stretch about two metres if pulled straight, yet it fits in a nucleus a millionth of a metre across. The trick is a spool. Positively charged histone proteins form beads, and the negatively charged DNA winds around them like thread on a reel.",
      definition:
        "- Human DNA is about **6.6 × 10⁹ bp**, which gives a length of about **2.2 metres**, far longer than a nucleus (about 10⁻⁶ m).\n" +
        "- In eukaryotes, **histones** are a set of **positively charged, basic proteins**, rich in the basic amino acids **lysine and arginine**, whose side chains carry positive charges.\n" +
        "- Eight histone molecules form a **histone octamer**.\n" +
        "- The negatively charged DNA wraps around the octamer to form a **nucleosome**. A typical nucleosome holds **200 bp** of DNA.\n" +
        "- Nucleosomes are the repeating unit of **chromatin**, seen as **beads on a string** under the electron microscope.\n" +
        "- Chromatin is packed further into chromatin fibres and then condensed chromosomes at metaphase, helped by **non-histone chromosomal (NHC) proteins**.\n" +
        "- **Euchromatin** is loosely packed and transcriptionally active; **heterochromatin** is densely packed and inactive.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Histone", "Positively charged basic protein rich in lysine and arginine"],
            noteAmber: "Board 2023 asked: what is a histone?",
          },
          { cells: ["Histone octamer", "Unit of eight histone molecules"] },
          { cells: ["Nucleosome", "DNA wound round a histone octamer; about 200 bp"] },
          { cells: ["Euchromatin", "Loosely packed, active"] },
          { cells: ["Heterochromatin", "Densely packed, inactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does DNA wind so tightly around histones? Answer using the charges on each.",
        steps: [
          "DNA carries negative charges on its phosphate groups.",
          "Histones are positive because of their lysine and arginine, and opposite charges attract.",
        ],
        answer: "Negatively charged DNA is held by positively charged histones",
      },
      practiceSet: [
        { prompt: "How many histone molecules make one histone octamer?", answer: "Eight" },
        { prompt: "How many base pairs of DNA does a typical nucleosome contain?", answer: "About 200 bp" },
        { prompt: "Which kind of chromatin is transcriptionally active?", answer: "Euchromatin" },
      ],
      pyqExampleId: "77f93a64-d455-4ed5-b6a1-4251268b0ce5",
      traps: [
        {
          title: "Histones as acidic proteins",
          body: "Histones are basic and positively charged. The acidic, negatively charged molecule in the pair is DNA.",
        },
        {
          title: "Heterochromatin as the active part",
          body: "Heterochromatin is the densely packed, inactive part. The loosely packed euchromatin is the active part.",
        },
      ],
    },
  ],
};
