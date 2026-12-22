import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Cloning Vectors and Competent Host",
  title: "Cloning Vectors and Competent Host",
  oneLineDefinition:
    "A cloning vector is a plasmid or bacteriophage DNA that copies itself inside a bacterium; to carry a gene well it needs an origin of replication, a selectable marker and single cloning sites.",
  whyItMatters:
    "3 questions on this page, from the 2020, 2023 and 2026 papers, all written answers. The 2020 paper asked for a definition of a bacteriophage with an example, 2023 asked you to explain any one feature of a cloning vector, and 2026 asked for the features needed for cloning into a vector, starting from the origin of replication.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbp-phage",
      name: "Plasmids and bacteriophages as vectors",
      intuition:
        "A vector is a delivery van for a gene. A plasmid or a phage already knows how to get itself copied inside a bacterium, so a gene loaded onto it gets copied along with it.",
      definition:
        "- A **bacteriophage** is a **virus that infects bacteria** and multiplies inside them. Examples named in your book: **bacteriophage lambda** (48502 base pairs) and **ϕX174** (5386 nucleotides).\n" +
        "- A **plasmid** is an **autonomously replicating, circular, extra-chromosomal DNA** of a bacterium.\n" +
        "- Both can replicate inside a bacterial cell **independent of the control of chromosomal DNA**, so both are used as **cloning vectors**.\n" +
        "- **Copy number:** a phage is present in large numbers in each cell, so its genome has a **very high copy number**. Some plasmids have only **one or two** copies a cell, others **15 to 100** or more.\n" +
        "- A gene linked to the vector is multiplied to the **copy number of that vector**.\n" +
        "- Just as a mosquito carries the malarial parasite into the human body, a plasmid vector carries an alien piece of DNA into the host.",
      table: {
        columns: ["Vector", "What it is", "Copies in one bacterial cell"],
        rows: [
          { cells: ["Plasmid", "Circular DNA outside the chromosome that replicates on its own", "One or two in some, 15 to 100 or more in others"] },
          { cells: ["Bacteriophage", "A virus that infects bacteria, such as lambda", "Very high, as many phages are present in a cell"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A gene is joined to a plasmid that is kept at 40 copies in each E. coli cell. About how many copies of the gene will one transformed cell carry, and why?",
        steps: [
          "A gene linked to a vector is multiplied to the copy number of that vector.",
          "This plasmid has 40 copies a cell, so the gene is also present about 40 times.",
        ],
        answer: "About 40 copies, equal to the copy number of the plasmid",
      },
      practiceSet: [
        { prompt: "Name the bacterium whose native plasmid was used to make the first recombinant DNA.", answer: "Salmonella typhimurium" },
        { prompt: "Does a plasmid need the bacterial chromosome to control its replication?", answer: "No; it replicates independently of the chromosomal DNA" },
        { prompt: "Is E. coli a vector or a host in gene cloning?", answer: "A host; the plasmid or phage that carries the gene is the vector" },
      ],
      pyqExampleId: "31a0bbaf-6455-4044-890b-41ca74bebc64",
      traps: [
        {
          title: "A phage is a virus",
          body: "A bacteriophage is a virus that infects bacteria. Calling it a bacterium, or a virus of plants, loses the definition mark.",
        },
        {
          title: "Plasmids lie outside the chromosome",
          body: "A plasmid is extra-chromosomal DNA. It is not a part of the bacterial chromosome, which is why it can replicate on its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbp-features",
      name: "Features a cloning vector needs",
      intuition:
        "A good vector must do three things: get copied in the host, show you which cells took it in, and open at exactly one place so the gene can be fitted in.",
      definition:
        "- **Origin of replication (ori):** copying of the vector **begins** at this sequence, and a gene joined to it is copied in the host too. It also **controls the copy number** of the linked DNA, so for many copies of the target DNA use a vector whose ori supports a **high copy number**.\n" +
        "- **Selectable marker:** a gene by which the cells that took up the vector (**transformants**) are picked out and the rest (**non-transformants**) are removed. For E. coli, resistance genes for **ampicillin, chloramphenicol, tetracycline or kanamycin** serve, since ordinary E. coli resists none of these antibiotics. (**Transformation** is the process of putting a piece of DNA into a host bacterium.)\n" +
        "- **Cloning sites:** for each common restriction enzyme the vector should carry **few recognition sites, best of all just one**. If an enzyme finds two or more sites, the vector falls into several pieces and cloning becomes hard.\n" +
        "- In **pBR322**, BamH I and Sal I sites lie in the **tetracycline resistance** gene, Pst I and Pvu I in the **ampicillin resistance** gene, and **rop** codes for proteins of plasmid replication.\n" +
        "- A gene put into a marker gene switches that marker off (**insertional inactivation**), which tells recombinants from non-recombinants. With the β-galactosidase marker, a colony **with an insert gives no colour** and one **without an insert turns blue** with a chromogenic substrate.\n" +
        "- For plants and animals, disarmed pathogens serve as vectors: the **Ti plasmid** of Agrobacterium tumifaciens and **disarmed retroviruses**.",
      table: {
        columns: ["Feature", "What it does", "In pBR322"],
        rows: [
          { cells: ["Origin of replication (ori)", "Starts replication and controls copy number", "ori"] },
          { cells: ["Selectable marker", "Picks out transformants, removes non-transformants", "ampR and tetR genes"] },
          { cells: ["Cloning sites", "A single site where the vector is cut to take the gene", "BamH I and Sal I in tetR, Pst I in ampR"] },
          { cells: ["rop", "Codes for proteins needed for plasmid replication", "rop"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Why can an ampicillin resistance gene on a vector be used to pick out transformed E. coli cells?",
        steps: [
          "Normal E. coli cells carry no resistance to ampicillin, so they die on an ampicillin plate.",
          "Only cells that took up the vector carry the resistance gene, so only they grow.",
        ],
        answer: "Normal E. coli cannot resist ampicillin, so only cells carrying the vector survive on it",
      },
      practiceSet: [
        { prompt: "Name four antibiotics whose resistance genes serve as selectable markers in E. coli.", answer: "Ampicillin, chloramphenicol, tetracycline and kanamycin" },
        { prompt: "In pBR322, in which gene do the BamH I and Sal I sites lie?", answer: "The tetracycline resistance gene (tetR)" },
        { prompt: "With the β-galactosidase marker, what colour is a colony whose plasmid carries an insert?", answer: "No colour; colonies without an insert turn blue" },
      ],
      pyqExampleId: "2ef5b15f-e9aa-4cfa-baa9-a22e8498c9ae",
      traps: [
        {
          title: "Many sites spoil cloning",
          body: "A vector should have a single recognition site for the enzyme used. With several sites it breaks into many fragments.",
        },
        {
          title: "Marker for transformants, inactivation for recombinants",
          body: "The selectable marker tells transformed cells from untransformed ones. Telling recombinants apart needs insertional inactivation of a second marker.",
        },
        {
          title: "All three features for a features question",
          body: "When the paper asks for the features of a vector, write ori, the selectable marker and the cloning sites, each with its job. Writing ori alone answers only part of it.",
        },
      ],
    },
  ],
};
