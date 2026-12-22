import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BP_RESTRICTION_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes",
  title: "Restriction Enzymes",
  oneLineDefinition:
    "A restriction endonuclease is the enzyme that cuts DNA at one particular base sequence; its name tells you the genus, species and strain of the bacterium it came from.",
  whyItMatters:
    "5 questions on this page, from the 2023, 2025 and 2026 papers. Three are MCQs: the enzyme that cuts DNA into fragments (2023), and what the letters R (2025) and co (2026) stand for in EcoRI. The 2026 paper had a blank on the molecular scissors, and 2025 asked for the function of a restriction enzyme with one example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbp-scissors",
      name: "What a restriction enzyme does",
      intuition:
        "Think of a restriction enzyme as a pair of scissors that only snips where it reads one exact word in the DNA. Cut the gene and the plasmid with the same scissors, and their cut edges fit together.",
      definition:
        "- **Function:** a restriction enzyme (**restriction endonuclease**) moves along DNA, and where it finds its own **recognition sequence** it binds and **cuts both strands** at fixed points in the **sugar-phosphate backbone**.\n" +
        "- The sequence it reads is a **palindrome**: the base pairs read the same on the two strands when both are read in the same direction (5′ to 3′).\n" +
        "- The cut falls a little away from the centre of the palindrome, between the same two bases on each strand. The short single-stranded tails left behind are **sticky ends**: they pair by **hydrogen bonds** with tails cut by the same enzyme, and **DNA ligase** then seals them.\n" +
        "- Because they cut DNA at chosen places, restriction enzymes are called the **molecular scissors**. Their discovery let **Stanley Cohen and Herbert Boyer** make the first recombinant DNA in **1972**, joining an antibiotic resistance gene to a plasmid of Salmonella typhimurium.\n" +
        "- **Examples:** **EcoRI** (recognises GAATTC), **Hind II** (the first enzyme found to cut at a fixed six-base-pair sequence), **BamH I**, **Pst I**.\n" +
        "- A board answer to \"function and one example\" needs both halves: the cutting at a specific sequence, and a named enzyme.",
      table: {
        columns: ["Enzyme", "Its job in recombinant DNA work"],
        rows: [
          { cells: ["Restriction endonuclease", "Cuts DNA at a specific recognition sequence"] },
          { cells: ["DNA ligase", "Joins the cut ends of DNA"] },
          { cells: ["DNA polymerase", "Builds a new DNA strand on a template"] },
          { cells: ["Protease", "Digests proteins while DNA is being purified"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "After an enzyme acts on a DNA sample, each fragment is found to carry a short single-stranded tail at both ends. What kind of enzyme acted, and what are the tails called?",
        steps: [
          "Only an enzyme that cuts within the DNA at a specific sequence, a little away from its centre, leaves single-stranded overhangs.",
          "Such overhangs pair with matching overhangs, so they are called sticky ends.",
        ],
        answer: "A restriction endonuclease; the tails are sticky ends",
      },
      practiceSet: [
        { prompt: "Who made the first recombinant DNA, and in which year?", answer: "Stanley Cohen and Herbert Boyer, in 1972" },
        { prompt: "Which enzyme seals the sticky ends of a gene and a plasmid together?", answer: "DNA ligase" },
        { prompt: "Which part of each DNA strand does a restriction enzyme cut?", answer: "The sugar-phosphate backbone" },
      ],
      pyqExampleId: "ff7d9219-59dc-4d07-8536-dd864bf9fc83",
      traps: [
        {
          title: "Ligase joins, it does not cut",
          body: "DNA ligase joins DNA pieces and DNA polymerase builds DNA. The enzyme that cuts DNA into fragments is the restriction enzyme.",
        },
        {
          title: "Give the example too",
          body: "When the paper asks for a function and one example, a correct function with no named enzyme loses half the marks. Add EcoRI or Hind II.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbp-naming",
      name: "How restriction enzymes are named",
      intuition:
        "An enzyme's name is a short address: which bacterium (genus and species), which strain of it, and which number enzyme from that strain.",
      definition:
        "- In **1963** two enzymes were isolated from E. coli that **restricted the growth of bacteriophage**: one added **methyl groups** to DNA and the other **cut** DNA. The cutting one was named **restriction endonuclease**.\n" +
        "- More than **900** restriction enzymes are now known, from over **230 strains** of bacteria, each with its own recognition sequence.\n" +
        "- **Naming rule:** the **first letter** is from the **genus**, the **next two letters** from the **species**, the **next letter** from the **strain**, and the **Roman number** gives the **order** in which the enzyme was isolated from that strain.\n" +
        "- **EcoRI** comes from **Escherichia coli RY 13**: E = Escherichia (genus), co = coli (species), R = RY 13 (strain), I = the first enzyme isolated from it.\n" +
        "- Restriction enzymes are **nucleases**. **Exonucleases** remove nucleotides from the **ends** of DNA; **endonucleases**, such as restriction enzymes, cut at specific places **inside** the DNA.",
      table: {
        columns: ["Letters of the name", "Taken from", "In EcoRI"],
        rows: [
          { cells: ["First letter", "Genus", "E for Escherichia"] },
          { cells: ["Next two letters", "Species", "co for coli"] },
          { cells: ["Next letter", "Strain", "R for strain RY 13"] },
          { cells: ["Roman number", "Order of isolation from that strain", "I, the first"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The fourth restriction enzyme isolated from strain T of the bacterium Pseudomonas putida is to be named. Write its name using the naming rule.",
        steps: [
          "First letter of the genus: P. Next two letters of the species putida: pu. Together: Ppu.",
          "Add the strain letter T, then the Roman number for fourth, IV.",
        ],
        answer: "Ppu T IV (PpuTIV)",
      },
      practiceSet: [
        { prompt: "What does the Roman number in a restriction enzyme's name show?", answer: "The order in which the enzyme was isolated from that strain of bacteria" },
        { prompt: "How do exonucleases and endonucleases differ?", answer: "Exonucleases remove nucleotides from the ends of DNA; endonucleases cut at specific positions within it" },
        { prompt: "About how many restriction enzymes are known, and from how many strains?", answer: "More than 900, from over 230 strains of bacteria" },
      ],
      pyqExampleId: "018dd270-01b3-4bef-97cc-4bebf9d7e9ea",
      traps: [
        {
          title: "R is the strain",
          body: "In EcoRI the R comes from the strain RY 13. It does not stand for restriction, and it is not a class or order.",
        },
        {
          title: "Species takes two letters",
          body: "Only the genus gives one letter. The species gives the next two, so co is the species coli and E alone is the genus.",
        },
      ],
    },
  ],
};
