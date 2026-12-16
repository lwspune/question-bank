import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BP_RESTRICTION_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes",
  title: "Restriction Enzymes",
  oneLineDefinition:
    "Restriction endonucleases cut DNA at specific palindromic sequences, leaving sticky ends that ligase can join; gel electrophoresis then separates the fragments by size.",
  whyItMatters:
    "49 questions, 43 of them from board papers: six in 2022, four in 2023, fourteen in 2024, nine in 2025 and ten in 2026. The board asks you to name EcoRI letter by letter, find the palindrome in a sequence, draw sticky ends, and explain the steps and stain of gel electrophoresis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbp-naming",
      name: "Restriction endonucleases and their names",
      intuition:
        "Each enzyme carries its address in its name: genus, species, strain and the order in which it was found.",
      definition:
        "- In **1963** two enzymes that **restrict the growth of bacteriophage** in E. coli were isolated: one added **methyl groups** to DNA, the other **cut DNA**. The latter was called **restriction endonuclease**.\n" +
        "- The first restriction endonuclease whose functioning depended on a specific sequence, **Hind II**, was isolated five years later. It always cut DNA at a particular point by recognising a specific sequence of **six base pairs**, its **recognition sequence**.\n" +
        "- Today more than **900 restriction enzymes** are known, from over **230 strains** of bacteria, each recognising a different sequence.\n" +
        "- Naming: the **first letter** comes from the **genus**, the **next two letters** from the **species**, the next letter (in EcoRI, 'R') from the **strain**, and the **Roman number** shows the **order** in which the enzyme was isolated from that strain. **EcoRI** comes from **Escherichia coli RY 13**.\n" +
        "- Restriction enzymes belong to the **nucleases**. **Exonucleases** remove nucleotides from the **ends** of DNA; **endonucleases** cut at specific positions **within** the DNA.",
      table: {
        columns: ["Part of EcoRI", "Stands for"],
        rows: [
          { cells: ["E", "Genus Escherichia"] },
          { cells: ["co", "Species coli"] },
          { cells: ["R", "Strain RY 13"] },
          {
            cells: ["I", "First enzyme isolated from that strain"],
            pyqExampleId: "e0a7453d-483f-42c9-b670-7572541a294d",
            noteAmber: "Board 2026: what the Roman I in an enzyme's name means.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A newly found restriction enzyme is the third one isolated from strain K of the bacterium Xanthomonas oryzae. Following the naming convention, what is it called?",
        steps: [
          "Take the first letter of the genus (X) and the first two letters of the species (or): Xor.",
          "Add the strain letter K and the Roman number for third, III.",
        ],
        answer: "Xor K III (XorKIII)",
      },
      practiceSet: [
        { prompt: "How does an exonuclease differ from an endonuclease?", answer: "An exonuclease removes nucleotides from the ends of DNA; an endonuclease cuts at specific positions within the DNA" },
        { prompt: "About how many restriction enzymes are known?", answer: "More than 900, from over 230 strains of bacteria" },
        { prompt: "What is the specific base sequence an enzyme recognises called?", answer: "Its recognition sequence" },
      ],
      pyqExampleId: "89ee8a38-d65e-4333-bd3f-7dc57bc27385",
      traps: [
        {
          title: "The Roman number is the order of isolation",
          body: "The I in EcoRI means the first enzyme isolated from that strain. It says nothing about where or how often it cuts.",
        },
        {
          title: "R is the strain",
          body: "In EcoRI the letter R comes from the strain RY 13, not from the word restriction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-palindrome",
      name: "Palindromes, sticky ends and recombinant DNA",
      intuition:
        "The enzyme looks for a sequence that reads the same on both strands, then cuts each strand slightly off-centre, leaving short single-stranded tails that pair with any end cut by the same enzyme.",
      definition:
        "- A restriction endonuclease 'inspects' the length of DNA; on finding its **recognition sequence**, it binds and **cuts each of the two strands** at specific points in their **sugar-phosphate backbones**.\n" +
        "- Each recognises a specific **palindromic** sequence: base pairs that **read the same on the two strands** when the orientation of reading is kept the same, e.g., 5′ GAATTC 3′ on one strand and 3′ CTTAAG 5′ on the other.\n" +
        "- The enzymes cut **a little away from the centre** of the palindrome, but **between the same two bases on the opposite strands**. This leaves single-stranded overhangs called **sticky ends**, named so because they form **hydrogen bonds** with their complementary cut counterparts.\n" +
        "- The stickiness helps the enzyme **DNA ligase** join the ends.\n" +
        "- Each restriction enzyme recognises its **own** palindrome. Pst I and Pvu I are two such enzymes; their sites lie in the ampicillin resistance gene of the vector pBR322.\n" +
        "- DNA fragments cut by the **same restriction enzyme** have the **same kind of sticky ends** and can be joined end to end by ligase. Unless the vector and the source DNA are cut with the **same enzyme**, a recombinant vector cannot be made.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Recognition", "EcoRI finds 5′ GAATTC 3′ on one strand and CTTAAG on the other"],
            pyqExampleId: "3a7c0580-02d3-4211-8288-9d23a472d7a8",
            noteAmber: "Board 2026: name the property of this sequence and the enzyme.",
          },
          { cells: ["Cutting", "Each strand cut between G and A, away from the centre"] },
          {
            cells: ["Sticky ends", "Single-stranded overhangs that pair by hydrogen bonds"],
            pyqExampleId: "209c6078-474f-4b4b-bd94-d1d7ac548ca6",
            noteAmber: "Board 2022: show recombinant DNA forming by EcoRI's action.",
          },
          { cells: ["Joining", "DNA ligase joins vector and source DNA cut by the same enzyme"] },
        ],
      },
      selfCheckExample: {
        prompt: "A gene is cut out with EcoRI, but the plasmid is opened with a different enzyme. Why will ligase fail to join them?",
        steps: [
          "Fragments cut by the same restriction enzyme have the same kind of sticky ends, which pair with each other.",
          "Ends made by different enzymes are not complementary, so no recombinant vector forms.",
        ],
        answer: "The sticky ends differ and cannot pair; vector and source DNA must be cut by the same enzyme",
      },
      practiceSet: [
        { prompt: "Write the strand complementary to 5′ GAATTC 3′.", answer: "3′ CTTAAG 5′, which also reads GAATTC from 5′ to 3′" },
        { prompt: "Why are sticky ends so called?", answer: "They form hydrogen bonds with their complementary cut counterparts" },
        { prompt: "Which bonds of DNA does a restriction enzyme cut?", answer: "Bonds in the sugar-phosphate backbone of each strand" },
      ],
      pyqExampleId: "10622544-ae7a-4d5c-a025-cf5b34ae3ba9",
      traps: [
        {
          title: "Off-centre cut makes sticky ends",
          body: "EcoRI cuts away from the centre of the palindrome, between the same two bases on both strands. A cut exactly at the centre would leave no overhang.",
        },
        {
          title: "Same enzyme for vector and gene",
          body: "The recombinant vector forms only if the vector and the source DNA are cut with the same restriction enzyme.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-gel",
      name: "Gel electrophoresis and elution",
      intuition:
        "DNA is negatively charged, so in an electric field it runs towards the positive end; the agarose gel acts as a sieve, holding back the big pieces.",
      definition:
        "- The fragments made by restriction enzymes are separated by **gel electrophoresis**.\n" +
        "- DNA fragments are **negatively charged**, so they are forced to move towards the **anode** (positive electrode) under an electric field, through a matrix.\n" +
        "- The matrix most used is **agarose**, a natural polymer extracted from **sea weeds**. It separates (resolves) fragments by **size** through a **sieving effect**: the **smaller the fragment, the farther it moves**.\n" +
        "- Pure DNA cannot be seen in visible light. The gel is stained with **ethidium bromide** and exposed to **UV radiation**, showing **bright orange bands**.\n" +
        "- The separated bands are cut out of the gel and extracted from the gel piece: this is **elution**. The purified fragments are used to construct recombinant DNA with cloning vectors.\n" +
        "- Electrophoresis is also used to check the progress of a restriction digestion.",
      table: {
        columns: ["Item", "Role in electrophoresis"],
        rows: [
          { cells: ["Agarose", "Natural polymer from sea weeds; sieves fragments by size"] },
          { cells: ["Anode", "The positive electrode that DNA moves towards"] },
          {
            cells: ["Ethidium bromide with UV light", "Makes DNA bands visible as orange bands"],
            pyqExampleId: "f5563051-fb68-4e2b-bb49-fbbdf80d1ac0",
            noteAmber: "Board 2026: the stain for DNA bands.",
          },
          {
            cells: ["Elution", "Cutting out the bands and extracting DNA from the gel"],
            pyqExampleId: "fcdd9607-c60b-47ff-ab74-c4931006f584",
            noteAmber: "Board 2026: what elution means.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student loads DNA in wells at one end of a gel and finds no bands after the run. Give the likely reason and the fix.",
        steps: [
          "Pure DNA cannot be seen in visible light or without staining.",
          "Staining with ethidium bromide and viewing under UV light shows the DNA as orange bands.",
        ],
        answer: "The DNA was not stained; stain with ethidium bromide and view under UV light",
      },
      practiceSet: [
        { prompt: "Why does DNA move towards the anode?", answer: "DNA fragments are negatively charged" },
        { prompt: "What is agarose obtained from?", answer: "Sea weeds" },
        { prompt: "What colour are ethidium-stained DNA bands under UV light?", answer: "Bright orange" },
      ],
      pyqExampleId: "e762ea0e-2680-4405-94fc-66276a2ed510",
      traps: [
        {
          title: "Towards the anode",
          body: "Negatively charged DNA moves to the positive electrode, the anode. Writing cathode reverses the direction.",
        },
        {
          title: "Staining alone is not enough",
          body: "Ethidium bromide stained DNA shows up only under UV light, not in visible light.",
        },
      ],
    },
  ],
};
