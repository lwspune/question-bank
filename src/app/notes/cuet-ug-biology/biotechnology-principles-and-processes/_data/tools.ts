import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BP_TOOLS_NOTE: SubtopicNote = {
  subtopicName: "Restriction Enzymes, Vectors and Hosts",
  title: "Restriction Enzymes, Vectors and Hosts",
  oneLineDefinition:
    "The tools of recombinant DNA technology: restriction enzymes that cut DNA at set sequences, vectors that carry a gene into a host, and the ways to get DNA into a cell, from competent bacteria to gene guns.",
  whyItMatters:
    "This page has 7 of the chapter's 16 questions, three of them from 2026. Three are on restriction enzymes (the first one isolated, what EcoRI is, a match), two on vectors for plants and animals, and two on getting DNA into a host.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbbp-restriction",
      name: "Restriction enzymes",
      intuition:
        "Restriction enzymes are molecular scissors. Each one reads the DNA looking for one short sequence and cuts only there, and most cut the two strands a little apart, leaving short single-stranded tails. Two pieces cut by the same enzyme have matching tails and stick together.",
      definition:
        "- **Restriction endonucleases** belong to the **nucleases**. **Exonucleases** remove nucleotides from the ends of DNA; **endonucleases** cut at specific positions within it.\n" +
        "- Over 900 restriction enzymes have been isolated from over 230 strains of bacteria.\n" +
        "- Each recognises a **palindromic** sequence, one that reads the same on both strands in the same direction, such as 5′-GAATTC-3′ (with 3′-CTTAAG-5′).\n" +
        "- Cutting a little away from the centre of the palindrome leaves overhanging single strands, **sticky ends**, which DNA **ligase** joins to a matching end.\n" +
        "- **Naming** of **EcoRI**: E for the genus *Escherichia*, co for the species *coli*, R for the strain RY13, and the Roman numeral I for the order in which it was isolated from that strain.",
      table: {
        columns: ["Letters of EcoRI", "Stand for"],
        rows: [
          { cells: ["E", "Genus Escherichia"] },
          { cells: ["co", "Species coli"] },
          { cells: ["R", "Strain RY13"] },
          { cells: ["I", "First enzyme isolated from that strain"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must the vector and the source DNA be cut with the same restriction enzyme?",
        steps: ["The same enzyme leaves the same sticky ends on both.", "Matching sticky ends pair up, and ligase seals them."],
        answer: "So their sticky ends match and can be joined",
      },
      practiceSet: [
        { prompt: "What sequence does EcoRI recognise?", answer: "GAATTC" },
        { prompt: "Which enzyme joins DNA fragments?", answer: "DNA ligase" },
        { prompt: "What is a palindromic sequence in DNA?", answer: "One that reads the same on both strands when read in the same direction" },
      ],
      pyqExampleId: "0b2bde9e-a170-420e-a553-79ef6dcd44af",
      traps: [
        {
          title: "EcoRI is an enzyme, not the bacterium",
          body: "The name comes from E. coli, but EcoRI is the restriction enzyme itself. The bacterium is Escherichia coli.",
        },
        {
          title: "Endonucleases cut inside",
          body: "Restriction enzymes cut within the DNA, so they are endonucleases. Exonucleases nibble from the ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-vectors",
      name: "Cloning vectors",
      intuition:
        "A vector is a delivery van for a gene. It must copy itself in the host, carry a label that shows which cells took it up, and have one clean place to load the gene. Some of the best vans are borrowed from pathogens that already know how to get their DNA into cells, with their harmful parts removed.",
      definition:
        "- **Origin of replication (ori)**: where replication starts; it also controls the copy number of the linked DNA.\n" +
        "- **Selectable marker**: a gene that lets transformants be picked out, usually **antibiotic resistance** (ampicillin, chloramphenicol, tetracycline, kanamycin) in *E. coli*.\n" +
        "- **Cloning sites**: the vector should have only one recognition site for the enzyme used. In **pBR322**, BamH I cuts inside the tetracycline-resistance gene; ligating a gene there loses tetracycline resistance.\n" +
        "- **Insertional inactivation**: a gene inserted into the coding sequence of β-galactosidase inactivates it. On a chromogenic substrate, colonies **without** an insert turn **blue**; colonies **with** one stay **white**.\n" +
        "- **Vectors from pathogens**: *Agrobacterium tumefaciens* naturally transfers T-DNA of its **Ti plasmid** into dicot cells and causes tumours. Disarmed, the Ti plasmid carries genes of interest into many plants. Disarmed viruses that infect animals are used the same way for animal cells.",
      table: {
        columns: ["Feature", "Purpose"],
        rows: [
          { cells: ["ori", "Starts replication; sets copy number"] },
          { cells: ["Selectable marker", "Picks out transformants"] },
          { cells: ["Single cloning site", "One place to insert the gene"] },
          { cells: ["Ti plasmid (disarmed)", "Carries genes into plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "A gene is inserted into the tetracycline-resistance gene of pBR322. On which antibiotic will the recombinants still grow?",
        steps: ["The insert breaks the tetracycline-resistance gene.", "The ampicillin-resistance gene is untouched."],
        answer: "Ampicillin (not tetracycline)",
      },
      practiceSet: [
        { prompt: "What does ori control besides the start of replication?", answer: "The copy number" },
        { prompt: "What colour are colonies with an insert in the blue-white test?", answer: "White" },
        { prompt: "Which plasmid is used as a vector for plants?", answer: "The Ti plasmid of Agrobacterium tumefaciens" },
      ],
      pyqExampleId: "10bfdc0e-25ee-4e98-a39f-f865874b6629",
      traps: [
        {
          title: "Blue means no insert",
          body: "An insert breaks the β-galactosidase gene, so the colony cannot make the blue colour. White colonies are the recombinants.",
        },
        {
          title: "Agrobacterium is for plants",
          body: "The Ti plasmid of Agrobacterium tumefaciens carries genes into plant cells. Bacillus thuringiensis gives the Bt toxin gene; it is not a vector.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-competent",
      name: "Competent hosts and transformation",
      intuition:
        "DNA is a large, water-loving molecule and cannot slip through a cell membrane on its own. Bacteria have to be coaxed: a chemical treatment loosens the way in, and a sudden change of temperature pushes the DNA through.",
      definition:
        "- DNA is **hydrophilic** and cannot pass through cell membranes, so the host must be made **competent** to take it up.\n" +
        "- Bacterial cells are treated with a specific concentration of a **divalent cation**, such as **calcium**, which increases the efficiency with which DNA enters through pores in the cell wall.\n" +
        "- The cells are then incubated with the recombinant DNA **on ice**, given a brief **heat shock** at 42 °C, and put **back on ice**. This lets the bacteria take up the recombinant DNA.\n" +
        "- The transformed cells are then picked out on a plate with an **antibiotic**, using the vector's selectable marker.",
      table: {
        columns: ["Step", "Why"],
        rows: [
          { cells: ["Divalent cation (calcium)", "Makes the cells competent"] },
          { cells: ["Incubation with rDNA on ice", "DNA settles on the cells"] },
          { cells: ["Heat shock at 42 °C", "Drives the DNA in"] },
          { cells: ["Back on ice", "Ends the shock"] },
          { cells: ["Antibiotic plate", "Selects the transformants"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why can DNA not simply diffuse into a bacterial cell?",
        steps: ["DNA is a large, hydrophilic molecule.", "The lipid membrane keeps such molecules out."],
        answer: "Because it is hydrophilic and cannot cross the membrane",
      },
      practiceSet: [
        { prompt: "Which ion is used to make bacteria competent?", answer: "A divalent cation such as calcium" },
        { prompt: "At what temperature is the heat shock given?", answer: "42 °C" },
        { prompt: "How are transformants picked out?", answer: "On an antibiotic plate, by the selectable marker" },
      ],
      pyqExampleId: "7e75d40f-5630-4b75-85e6-af7a6e357d1a",
      traps: [
        {
          title: "Divalent, not monovalent",
          body: "The cation used is divalent, such as Ca²⁺. Sodium or potassium ions are monovalent and are not the ones NCERT names.",
        },
        {
          title: "Calcium and heat shock are for bacteria",
          body: "Making cells competent with a divalent cation and a heat shock is the method for bacterial hosts. Plant and animal cells need other routes in.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-gene-transfer",
      name: "Other ways to get DNA into a cell",
      intuition:
        "Plant and animal cells cannot be heat-shocked like bacteria, so other routes are used: inject the DNA with a needle, fire it in on tiny metal bullets, or let a harmless pathogen carry it in.",
      definition:
        "- **Micro-injection**: recombinant DNA is injected directly into the **nucleus of an animal cell**.\n" +
        "- **Biolistics** or the **gene gun**: plant cells are bombarded with high-velocity micro-particles of **gold or tungsten** coated with DNA.\n" +
        "- **Disarmed pathogen vectors**: when they infect the cell, they transfer the recombinant DNA into the host.\n" +
        "- For bacteria: competence with a divalent cation followed by heat shock at 42 °C.",
      table: {
        columns: ["Method", "Used for"],
        rows: [
          { cells: ["Micro-injection", "Animal cell nucleus"] },
          { cells: ["Biolistics (gene gun)", "Plant cells"] },
          { cells: ["Disarmed pathogen vectors", "Plants and animals"] },
          { cells: ["Heat shock with calcium", "Bacteria"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which metals coat the particles fired by a gene gun?",
        steps: ["The particles must be heavy and inert."],
        answer: "Gold or tungsten",
      },
      practiceSet: [
        { prompt: "Into which part of an animal cell is DNA micro-injected?", answer: "The nucleus" },
        { prompt: "What is another name for biolistics?", answer: "The gene gun" },
        { prompt: "How does a disarmed pathogen vector deliver DNA?", answer: "By infecting the cell" },
      ],
      pyqExampleId: "48a0f738-d42d-43e4-a435-edf64af89404",
      traps: [
        {
          title: "Gold or tungsten, not any metal",
          body: "The micro-particles of a gene gun are gold or tungsten, coated with the DNA. They are heavy and do not react with the cell.",
        },
        {
          title: "Disarmed means harmless",
          body: "A disarmed pathogen has its disease-causing genes removed but keeps its ability to transfer DNA into the host.",
        },
      ],
    },
  ],
};
