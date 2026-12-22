import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BP_RESTRICTION_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes",
  title: "Restriction Enzymes",
  oneLineDefinition:
    "Restriction endonucleases are named after the bacterium they come from, cut DNA inside a palindromic site to leave sticky ends that DNA ligase joins, and the cut pieces are sorted by size in an agarose gel.",
  whyItMatters:
    "5 questions, the most in this chapter. 2024 asked exonuclease versus endonuclease for 2 marks; 2025 had elution as a fill in the blank; 2026 had DNA ligase as a blank, an MCQ on how EcoRI is named, and a 5-mark question on gel electrophoresis with the role of rop and the antibiotic resistance genes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbp-ecoriname",
      name: "Naming restriction enzymes; exonuclease and endonuclease",
      intuition:
        "An enzyme's name is its home address: which bacterium (genus and species), which strain, and which number it was in the queue of enzymes found there.",
      definition:
        "- In **1963** two enzymes that **restrict the growth of bacteriophage** in Escherichia coli were found: one added **methyl groups** to DNA, the other **cut DNA**. The cutting one is a **restriction endonuclease**.\n" +
        "- Five years later **Hind II** was isolated: the first one whose cutting depended on a specific DNA sequence. It always cut at a particular point by recognising a sequence of **six base pairs**, its **recognition sequence**.\n" +
        "- More than **900** restriction enzymes are now known, from over **230 strains** of bacteria, each recognising a different sequence.\n" +
        "- **Naming:** first letter from the **genus**, next two letters from the **species**, the next letter from the **strain**, and the **Roman numeral** gives the **order in which the enzymes were isolated** from that strain. EcoRI comes from **Escherichia coli RY 13**.\n" +
        "- Restriction enzymes belong to the **nucleases**. An **exonuclease** removes nucleotides from the **ends** of DNA. An **endonuclease** makes cuts at **specific positions within** the DNA.",
      table: {
        columns: ["Point", "Exonuclease", "Endonuclease"],
        rows: [
          { cells: ["Where it acts", "At the ends of the DNA", "At specific positions within the DNA"] },
          { cells: ["What it does", "Removes nucleotides one after another from an end", "Cuts the sugar-phosphate backbone at a recognition site"] },
          {
            cells: ["Sequence it reads", "No particular sequence inside the DNA", "A specific palindromic sequence, such as the EcoRI site"],
            noteAmber: "Board 2024 asked this difference for 2 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Suppose a fourth enzyme is isolated from strain T of a bacterium called Lactobacillus casei. Using the naming rule, write its name and say what each part means.",
        steps: [
          "Genus Lactobacillus gives L; species casei gives ca: Lca.",
          "The strain letter T comes next.",
          "It is the fourth enzyme from that strain, so the Roman numeral is IV.",
        ],
        answer: "Lca T IV (LcaTIV): genus, species, strain, fourth enzyme isolated",
      },
      practiceSet: [
        { prompt: "Which restriction endonuclease was the first found to cut at a specific DNA sequence?", answer: "Hind II" },
        { prompt: "About how many restriction enzymes are known, and from how many bacterial strains?", answer: "More than 900, from over 230 strains" },
        { prompt: "To which class of enzymes do restriction enzymes belong?", answer: "Nucleases" },
      ],
      pyqExampleId: "8c14bf33-0e0a-410b-89a9-2939ff41e072",
      traps: [
        {
          title: "The Roman numeral is a serial number",
          body: "The I in EcoRI means it was the first enzyme isolated from that strain. It is not a place of origin and not the number of cuts.",
        },
        {
          title: "Exo cuts at the ends, endo cuts inside",
          body: "A 'distinguish' answer must give both sides: the exonuclease works at the ends, the endonuclease within the DNA at a recognised site.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbp-sticky",
      name: "Palindromes, sticky ends and DNA ligase",
      intuition:
        "The enzyme cuts both strands a little off-centre, so each end keeps a short single-stranded tail. Matching tails pair up, and ligase seals the join.",
      definition:
        "- Each restriction endonuclease **inspects the length of a DNA** sequence, finds its recognition sequence, binds to it and cuts **each of the two strands** at specific points in the sugar-phosphate backbone.\n" +
        "- The recognition sequence is a **palindrome**: the base sequence reads the same on the two strands when the orientation of reading is kept the same (for example, both read from 5′ to 3′). The EcoRI site is 5′ GAATTC 3′ on one strand and 5′ GAATTC 3′ on the other.\n" +
        "- The enzyme cuts a little **away from the centre** of the palindrome, but between the **same two bases** on the opposite strands. This leaves single-stranded overhangs at each end, called **sticky ends**.\n" +
        "- Sticky ends form **hydrogen bonds** with their complementary cut partners. This stickiness helps **DNA ligase**, which acts on cut DNA molecules and **joins their ends**.\n" +
        "- So the gene and the vector are cut with the **same restriction enzyme**: both then carry the same kind of sticky ends, and ligase joins them into **recombinant DNA**.",
      table: {
        columns: ["Tool", "Its job in making recombinant DNA"],
        rows: [
          { cells: ["Restriction endonuclease", "Cuts both DNA strands at a palindromic recognition site"] },
          { cells: ["Sticky ends", "Single-stranded overhangs that pair with matching overhangs"] },
          {
            cells: ["DNA ligase", "Joins the ends of cut DNA molecules"],
            noteAmber: "Board 2026 asked this enzyme as a fill in the blank; the 2024 one-word question asked it too.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "One strand of a DNA stretch reads 5′ GGATCC 3′. Write the other strand and say whether the stretch is a palindrome.",
        steps: [
          "Pair each base: G with C, A with T. The other strand reads 3′ CCTAGG 5′.",
          "Read that strand from its 5′ end: GGATCC.",
          "Both strands read GGATCC from 5′ to 3′, so it is a palindrome.",
        ],
        answer: "3′ CCTAGG 5′; yes, both strands read GGATCC from 5′ to 3′",
      },
      practiceSet: [
        { prompt: "One strand reads 5′ GATTAC 3′. Is this stretch a palindrome?", answer: "No. The other strand, read from 5′ to 3′, is GTAATC, which differs" },
        { prompt: "Why must the gene and the vector be cut with the same restriction enzyme?", answer: "So that both carry the same, matching sticky ends that can be joined" },
        { prompt: "What are sticky ends?", answer: "Single-stranded overhanging stretches left at the cut ends, which pair with complementary cut ends" },
      ],
      pyqExampleId: "1b24cf72-53bc-416f-aa8d-d14427e07283",
      traps: [
        {
          title: "Ligase joins, the restriction enzyme cuts",
          body: "When a blank asks for the enzyme that joins the ends of cut DNA, the answer is DNA ligase. Restriction endonuclease sits in the same word list and is the hurried pick.",
        },
        {
          title: "A DNA palindrome is read on both strands",
          body: "It is not a word read backwards on one strand. The two strands read the same when both are read in the same orientation, 5′ to 3′.",
        },
        {
          title: "The cut is off-centre",
          body: "The enzyme cuts a little away from the centre of the site on each strand. A cut at the centre would leave no overhang and no sticky end.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbp-agarose",
      name: "Separating cut DNA: gel electrophoresis and elution",
      intuition:
        "The gel is a sieve and the current is the pull. Negative DNA is pulled towards the positive end, and the small pieces slip through the sieve fastest.",
      definition:
        "- The fragments made by a restriction enzyme are separated by **gel electrophoresis**.\n" +
        "- DNA fragments are **negatively charged** (from their phosphate groups), so in an electric field they move towards the **anode**, the positive electrode, through a matrix.\n" +
        "- The usual matrix is **agarose**, a natural polymer extracted from **sea weeds**. It sorts fragments by **size** through a sieving effect: the **smaller** the fragment, the **farther** it moves.\n" +
        "- Pure DNA cannot be seen in visible light. The DNA is stained with **ethidium bromide** and exposed to **UV radiation**: it shows as **bright orange coloured bands**.\n" +
        "- The separated bands are cut out of the agarose gel and the DNA is extracted from the gel piece: this step is **elution**. The purified fragments are joined to cloning vectors to make recombinant DNA.\n" +
        "- Electrophoresis also checks how far a **restriction digestion** has gone.",
      table: {
        columns: ["Word", "Meaning in this technique"],
        rows: [
          { cells: ["Agarose", "Sea weed polymer that sieves DNA fragments by size"] },
          { cells: ["Anode", "Positive electrode, towards which DNA moves"] },
          { cells: ["Ethidium bromide", "Stain that makes DNA glow as orange bands under UV light"] },
          {
            cells: ["Elution", "Cutting out a band and extracting its DNA from the gel piece"],
            noteAmber: "Board 2025 asked elution as a fill in the blank; 2026 asked its definition in a 5-mark question.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Three DNA fragments of 600, 2,500 and 9,000 base pairs are run in one lane of an agarose gel. Which band ends nearest the wells, and which travels farthest?",
        steps: [
          "Agarose sieves by size: smaller fragments move farther.",
          "The 9,000 base pair fragment moves least, so it stays nearest the wells.",
          "The 600 base pair fragment moves farthest towards the anode.",
        ],
        answer: "9,000 bp stays nearest the wells; 600 bp travels farthest",
      },
      practiceSet: [
        { prompt: "What is agarose, and where is it obtained from?", answer: "A natural polymer extracted from sea weeds" },
        { prompt: "Besides separating fragments, what else does electrophoresis show after a restriction digest?", answer: "How far the digestion has progressed" },
        { prompt: "What are the purified DNA fragments from a gel used for?", answer: "To construct recombinant DNA by joining them with cloning vectors" },
      ],
      pyqExampleId: "6e7531b2-8731-4a66-9f9f-0e59df342457",
      traps: [
        {
          title: "Anode, not cathode",
          body: "DNA is negatively charged, so it moves to the positive electrode, the anode. Give the reason (the negative charge) for the mark, not just the direction.",
        },
        {
          title: "Small pieces go farther",
          body: "The largest fragment stays nearest the well. Writing that big fragments move faster reverses the sieving effect.",
        },
        {
          title: "Elution is not electrophoresis",
          body: "Electrophoresis separates the bands; elution is the next step, cutting a band out and extracting its DNA. In a word list, Elution is the answer for the cutting out step.",
        },
      ],
    },
  ],
};
