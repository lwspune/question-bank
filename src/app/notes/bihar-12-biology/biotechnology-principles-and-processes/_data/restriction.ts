import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BP_RESTRICTION_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes",
  title: "Restriction Enzymes",
  oneLineDefinition:
    "A restriction endonuclease reads a short palindromic stretch of DNA and cuts inside it, leaving sticky ends; cut two DNAs with the same enzyme and ligase can join them, and gel electrophoresis shows the pieces.",
  whyItMatters:
    "6 Bihar Board questions on this page. The 2026 paper alone set five: four MCQs (the enzyme that cuts DNA at a specific site, Herbert Boyer and sticky ends, why the same enzyme is needed, the electrode DNA runs to) and a 2-mark definition of the recognition sequence. The 2024 paper asked, for 2 marks, how restriction enzymes are named.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbp-enzymename",
      name: "What restriction enzymes do and how they are named",
      intuition:
        "Bacteria use these enzymes to chop up the DNA of viruses that attack them. We borrow them as molecular scissors, and each one's name tells you which bacterium it came from.",
      definition:
        "- In **1963** two enzymes that **restrict the growth of bacteriophage** in E. coli were found: one adds **methyl groups** to DNA, the other **cuts** it. The cutting one is a **restriction endonuclease**.\n" +
        "- **Hind II** was the first one found to cut at a fixed point, after reading a **six base pair** sequence. More than **900** restriction enzymes are now known, from over **230** bacterial strains.\n" +
        "- They are **nucleases**. An **exonuclease** removes nucleotides from the **ends** of DNA; an **endonuclease** cuts at fixed places **inside** it.\n" +
        "- **Herbert Boyer** saw that these enzymes cut the two DNA strands in a set way that leaves **sticky ends**, which made joining pieces of DNA precise.\n" +
        "- **Naming rule**: first letter = **genus**; next two letters = **species**; next letter = **strain**; Roman numeral = **order** in which enzymes were isolated from that strain.",
      table: {
        columns: ["Enzyme", "Genus", "Species", "Strain", "Order"],
        rows: [
          { cells: ["EcoRI", "Escherichia (E)", "coli (co)", "RY 13 (R)", "First (I)"] },
          { cells: ["BamHI", "Bacillus (B)", "amyloliquefaciens (am)", "H (H)", "First (I)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Suppose the second restriction enzyme is isolated from strain K of a bacterium called Streptomyces griseus. Using the naming rule, what is the enzyme called?",
        steps: [
          "Genus Streptomyces gives S; species griseus gives gr: Sgr.",
          "Strain K adds K, and second in order adds the Roman numeral II.",
        ],
        answer: "Sgr K II (SgrKII)",
      },
      practiceSet: [
        { prompt: "Which enzyme cuts DNA at a specific site inside the molecule?", answer: "A restriction endonuclease" },
        { prompt: "What does the Roman numeral at the end of a restriction enzyme's name show?", answer: "The order in which that enzyme was isolated from the strain" },
        { prompt: "Which scientist saw that restriction enzymes cut DNA so as to leave sticky ends?", answer: "Herbert Boyer" },
      ],
      pyqExampleId: "da088942-ee72-4778-8c52-1522c945798d",
      traps: [
        {
          title: "The R in EcoRI is a strain",
          body: "R stands for the strain RY 13 of E. coli, not for the word restriction.",
        },
        {
          title: "Ligase joins, it does not cut",
          body: "An MCQ on the enzyme that cuts DNA at a specific site often lists DNA ligase and alkaline phosphatase. The cutter is the restriction endonuclease; ligase only joins cut ends.",
        },
        {
          title: "Boyer, not Watson and Crick",
          body: "Watson and Crick gave the double helix. The sticky-end cutting was Herbert Boyer's work, and Stanley Cohen brought the plasmids.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-recogseq",
      name: "Recognition sequence, palindromes and sticky ends",
      intuition:
        "Each enzyme looks for its own short word in the DNA. The word reads the same on both strands, so the enzyme makes matching cuts on the two strands and leaves short single-strand tails that pair up again.",
      definition:
        "- The **recognition sequence** is the particular run of base pairs that one restriction enzyme reads and cuts. Each enzyme reads a different one.\n" +
        "- It is a **palindrome**: read both strands in the same direction (say 5' to 3') and you get the same order of bases.\n" +
        "- The enzyme cuts **a little away from the centre** of the palindrome, but **between the same two bases** on both strands. This leaves short single-stranded overhangs called **sticky ends**.\n" +
        "- Sticky ends form hydrogen bonds with their complementary cut ends. This stickiness is what lets **DNA ligase** seal them.\n" +
        "- **Same enzyme, same sticky ends**: unless the vector and the source DNA are cut with the **same** restriction enzyme, their ends do not match and no recombinant molecule forms.",
      table: {
        columns: ["Sequence (5' to 3', top strand)", "Other strand read 5' to 3'", "Palindrome?"],
        rows: [
          { cells: ["AAGCTT", "AAGCTT", "Yes"] },
          { cells: ["CTGCAG", "CTGCAG", "Yes"] },
          { cells: ["GATTAC", "GTAATC", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "The top strand of a DNA stretch reads 5' GGATCC 3'. Write the other strand and say whether the stretch is a palindrome.",
        steps: [
          "Pair each base: G with C, A with T. The other strand is 3' CCTAGG 5'.",
          "Read that strand from its 5' end: G G A T C C.",
          "Both strands read GGATCC from 5' to 3', so it is a palindrome.",
        ],
        answer: "Other strand 3' CCTAGG 5'; it is a palindrome",
      },
      practiceSet: [
        { prompt: "What is a sticky end?", answer: "A short single-stranded overhang left on cut DNA, which pairs with a complementary overhang" },
        { prompt: "A plasmid is cut with one restriction enzyme and the source DNA with a different one. Why may ligation fail?", answer: "The two cuts leave sticky ends that do not match, so they cannot pair and be joined" },
        { prompt: "Which enzyme seals sticky ends that have paired?", answer: "DNA ligase" },
      ],
      pyqExampleId: "da84a6d2-5cc0-431b-82cb-6e0b5d599fb0",
      traps: [
        {
          title: "A DNA palindrome is not read backwards on one strand",
          body: "Unlike a word palindrome, you compare the two strands, each read in the same 5' to 3' direction.",
        },
        {
          title: "The cut is off centre",
          body: "The enzyme does not cut exactly in the middle of the palindrome. Cutting a little away from the centre is what leaves the overhanging sticky ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-gelrun",
      name: "Which way DNA runs in a gel",
      intuition:
        "Every DNA piece carries negative charges along its backbone, so they all head for the positive end. Size only decides how far each one gets.",
      definition:
        "- Cut DNA fragments are separated by **agarose gel electrophoresis**. **Agarose** is a natural polymer from **sea weeds**.\n" +
        "- DNA is **negatively charged** (its phosphate groups), so in an electric field the fragments move towards the **anode** (positive electrode).\n" +
        "- The gel works like a sieve: the **smaller** the fragment, the **farther** it moves. Size changes the distance, never the direction.\n" +
        "- The same gel is used to check how far a restriction digestion has gone: uncut DNA gives one band, cut DNA several.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Electrode DNA moves to", "Anode (positive)"] },
          { cells: ["Why", "Phosphate groups make DNA negatively charged"] },
          { cells: ["Fragment that moves farthest", "The smallest"] },
          { cells: ["Matrix of the gel", "Agarose, from sea weeds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fragments of 500, 2000 and 1200 base pairs are loaded in one well of an agarose gel. Towards which electrode do they move, and which ends up farthest from the well?",
        steps: [
          "All three are negatively charged, so all move towards the anode.",
          "The gel holds back larger pieces more, so the 500 base pair fragment moves farthest.",
        ],
        answer: "All move to the anode; the 500 base pair fragment travels farthest",
      },
      practiceSet: [
        { prompt: "What is agarose obtained from?", answer: "Sea weeds" },
        { prompt: "Does a larger DNA fragment move towards the cathode?", answer: "No. Every fragment moves to the anode; a larger one just moves a shorter distance" },
      ],
      pyqExampleId: "f1f7a4db-8bc7-4f1b-91bd-d6feab903bd0",
      traps: [
        {
          title: "Anode, not cathode",
          body: "The anode is the positive electrode. Negatively charged DNA is pulled to it, so 'cathode' is the option a hurried student picks wrongly.",
        },
        {
          title: "Size is not the direction",
          body: "The option 'towards any electrode depending on size' is wrong: size decides distance only.",
        },
      ],
    },
  ],
};
