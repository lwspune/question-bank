import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_DISCOVERY_NOTE: SubtopicNote = {
  subtopicName: "The Discovery of DNA",
  title: "The Discovery of DNA: Nuclein and Counting Bases",
  oneLineDefinition:
    "How Friedrich Miescher found nuclein in pus cells in 1869, why it was called nucleic acid, and how Chargaff's base pairing rule turns one or two base counts into the whole DNA.",
  whyItMatters:
    "Two questions, both from the 2026 shifts: the element found in high amount in nuclein (21 April Shift II) and a count of all the nucleotides in a segment from its adenine and guanine (24 April Shift I). Both are one line facts or one line sums, so they are quick marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-nuclein",
      name: "Miescher and nuclein",
      intuition:
        "The story of DNA starts with dirty hospital bandages. Miescher washed white blood cells out of pus, burst them open and pulled a new substance out of their nuclei. It was rich in phosphorus and acidic, so it came to be called nucleic acid.",
      definition:
        "**Friedrich Miescher (1869)** worked with **white blood cells** taken from the **pus** on hospital bandages.\n" +
        "- A weak alkaline solution burst the cells and the **nuclei** settled out.\n" +
        "- From the nuclei he isolated a new substance he called **nuclein**.\n" +
        "- Nuclein had a **high phosphorus content** and was **acidic**, so it was named **nucleic acid**.\n" +
        "- By the early 1900s nuclein was known to be a **mixture of proteins and nucleic acids**.\n" +
        "- Nucleic acids are of two kinds: **DNA** (deoxyribonucleic acid) and **RNA** (ribonucleic acid).\n\n" +
        "For a long time most scientists still thought **proteins** were the genetic material, because proteins are large and varied. The experiments on the next page changed that view.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Who isolated nuclein, and when", "Friedrich Miescher, 1869"] },
          { cells: ["Cells he used", "White blood cells from pus"] },
          { cells: ["Part of the cell it came from", "The nucleus"] },
          { cells: ["Element present in high amount", "Phosphorus"] },
          { cells: ["Property behind the name nucleic acid", "It is acidic"] },
          { cells: ["What nuclein turned out to be", "A mixture of proteins and nucleic acids"] },
        ],
      },
      pyqExampleId: "ffeefa76-8e60-4902-b0f6-1305947c35ca",
      selfCheckExample: {
        prompt: "Why was the substance Miescher took from cell nuclei given the name nucleic acid?",
        steps: [
          "It came from the nucleus, which gives the word nucleic.",
          "It behaved as an acid, which gives the word acid.",
        ],
        answer: "Because it came from the nucleus and was acidic.",
      },
      practiceSet: [
        { prompt: "Name the scientist who isolated nuclein and the year he did it.", answer: "Friedrich Miescher, 1869" },
        { prompt: "From which cells did Miescher obtain nuclein?", answer: "White blood cells from pus" },
        { prompt: "By the early 1900s, nuclein was known to be a mixture of which two kinds of molecules?", answer: "Proteins and nucleic acids" },
        { prompt: "Name the two kinds of nucleic acid.", answer: "DNA (deoxyribonucleic acid) and RNA (ribonucleic acid)" },
      ],
      traps: [
        {
          title: "Phosphorus marks nucleic acid, sulphur marks protein",
          body: "A hurried student picks **sulphur** for nuclein. Sulphur is the marker of **protein** (Hershey and Chase used it to label the phage coat). Nucleic acid is rich in **phosphorus** and has no sulphur.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbmb-chargaff",
      name: "Chargaff's rule: counting the bases",
      visualizationSlug: "cet-dna-base-pairing",
      intuition:
        "In double stranded DNA every A on one strand faces a T on the other, and every G faces a C. So if you know how many A and how many G there are, you know everything: T copies A, C copies G, and the total is just twice A plus G.",
      definition:
        "In **double stranded DNA**:\n" +
        "- **A = T** and **G = C** (Chargaff's rule), because A pairs only with T and G pairs only with C.\n" +
        "- So purines (A + G) = pyrimidines (T + C).\n" +
        "- Total nucleotides (or bases) = A + T + G + C = **2(A + G)**.\n" +
        "- Base pairs = half the total nucleotides = A + G.\n" +
        "- A pairs with T by **two** hydrogen bonds, G with C by **three**, so hydrogen bonds = 2A + 3G.\n" +
        "- With percentages: A% + G% = 50%.\n\n" +
        "The rule holds only for double stranded DNA. A single strand, or RNA, need not follow it.",
      formula: {
        label: "Chargaff's rule for double stranded DNA",
        latex: "\\text{A} = \\text{T},\\quad \\text{G} = \\text{C},\\qquad \\text{total} = 2(\\text{A} + \\text{G})",
        symbols: [
          { symbol: "A, T, G, C", meaning: "number (or percentage) of each base" },
          { symbol: "total", meaning: "all the nucleotides of both strands" },
        ],
      },
      authoredExample: {
        prompt: "A double stranded DNA segment has 30 cytosine and 18 thymine. Find its adenine, its guanine, its total number of nucleotides and its hydrogen bonds.",
        steps: [
          "A pairs with T, so adenine = thymine = 18.",
          "G pairs with C, so guanine = cytosine = 30.",
          "Total = 2(A + G) = 2(18 + 30) = 96 nucleotides.",
          "Hydrogen bonds = 2A + 3G = 2(18) + 3(30) = 36 + 90 = 126.",
        ],
        answer: "18 adenine, 30 guanine, 96 nucleotides, 126 hydrogen bonds.",
      },
      pyqExampleId: "e2109f1d-8dec-4441-bd67-ae5f181db445",
      selfCheckExample: {
        prompt: "In a double stranded DNA, 35% of the bases are thymine. What percentage is guanine?",
        steps: [
          "Thymine = adenine = 35%, so A + T = 70%.",
          "The other 30% is shared equally by G and C.",
        ],
        answer: "15% guanine.",
      },
      practiceSet: [
        { prompt: "A double stranded DNA has 120 nucleotides, of which 40 are adenine. How many are cytosine?", answer: "20 (A and T take 80, and the other 40 split equally into G and C)" },
        { prompt: "A double stranded DNA has 300 purine bases. How many pyrimidine bases does it have?", answer: "300" },
        { prompt: "A double stranded DNA segment has 28 adenine and 22 guanine. How many hydrogen bonds hold its strands together?", answer: "2(28) + 3(22) = 122" },
        { prompt: "Guanine makes up 20% of the bases of a double stranded DNA. What percentage is adenine?", answer: "30%" },
      ],
      traps: [
        {
          title: "Count both strands",
          body: "Adding only the given A and G gives the number of **base pairs**, not nucleotides. That half answer is always one of the options. The total is **twice** A plus G.",
        },
        {
          title: "Percentages: A and G make 50%, not 100%",
          body: "If guanine is 20%, a hurried student writes adenine 80%. But T and C take their share too: A + G = 50%, so adenine is 30%.",
        },
      ],
    },
  ],
};
