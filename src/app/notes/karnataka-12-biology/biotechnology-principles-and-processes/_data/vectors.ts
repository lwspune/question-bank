import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Cloning Vectors and Competent Host",
  title: "Cloning Vectors and Competent Host",
  oneLineDefinition:
    "A cloning vector such as pBR322 needs an origin of replication, a selectable marker and single cloning sites; a host takes the vector in only after it is made competent, or the DNA is shot or injected in.",
  whyItMatters:
    "4 questions. 2024 asked five one-word terms for 5 marks (plasmid, two transfer methods, the origin of replication, the joining enzyme); 2025 had an MCQ on biolistics; 2026 had an MCQ on heat shock and a 5-mark question on the pBR322 map: insertional inactivation, one site per enzyme, rop and copy number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbp-vectorparts",
      name: "What a cloning vector needs: the pBR322 map",
      intuition:
        "A vector is a delivery van with a starter motor (ori), a badge that shows it reached the host (the marker), and one door for each key (a single site for each enzyme).",
      definition:
        "- **Plasmids** (autonomously replicating circular extra-chromosomal DNA of bacteria) and **bacteriophages** copy themselves in bacteria independently of the chromosome, so they make good vectors.\n" +
        "- **Origin of replication (ori):** the sequence where replication starts. Any DNA linked to it can replicate in the host. It also **controls the copy number** of the linked DNA, so a vector whose ori supports a high copy number gives many copies of the target DNA.\n" +
        "- **Selectable marker:** helps identify and eliminate **non-transformants** and lets only **transformants** grow. Genes for resistance to **ampicillin, chloramphenicol, tetracycline or kanamycin** are used in E. coli.\n" +
        "- **Cloning sites:** the vector should have very few, preferably **single**, recognition sites for the commonly used restriction enzymes. More than one site for one enzyme would cut the vector into **several fragments** and complicate cloning.\n" +
        "- **pBR322** (an E. coli vector) carries **ori**, **rop** (codes for the proteins involved in the replication of the plasmid), and two resistance genes, **ampR** and **tetR**. Sites for BamH I and Sal I lie in tetR; sites for Pst I and Pvu I lie in ampR.\n" +
        "- **Insertional inactivation:** foreign DNA put into a resistance gene inactivates it. DNA ligated at the BamH I site of tetR gives recombinants that lose tetracycline resistance but still grow on ampicillin. Transformants from the ampicillin medium are moved to a tetracycline medium: the recombinants grow on ampicillin but not on tetracycline.\n" +
        "- A simpler marker: the insert goes into the coding sequence of **β-galactosidase**. On a chromogenic substrate, colonies **without** an insert turn **blue**; colonies **with** the insert give **no colour** and are the recombinants.",
      table: {
        columns: ["Part of pBR322", "Role"],
        rows: [
          { cells: ["ori", "Starts replication and controls the copy number of the linked DNA"] },
          { cells: ["rop", "Codes for the proteins involved in the replication of the plasmid"] },
          { cells: ["ampR and tetR", "Selectable markers that tell transformants from non-transformants"] },
          {
            cells: ["Single restriction sites", "Open the vector at one place for the foreign DNA"],
            noteAmber: "Board 2026 asked why a vector must not have two sites for one enzyme, with the pBR322 map.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Foreign DNA is ligated into the Pst I site of pBR322 and the plasmids are put into E. coli. On which antibiotic will the recombinant cells grow, and on which will they fail?",
        steps: [
          "The Pst I site lies inside ampR, so the insert inactivates ampicillin resistance.",
          "tetR is untouched, so the cells still resist tetracycline.",
        ],
        answer: "They grow on tetracycline but not on ampicillin",
      },
      practiceSet: [
        { prompt: "Name the four antibiotics whose resistance genes are used as selectable markers in E. coli.", answer: "Ampicillin, chloramphenicol, tetracycline and kanamycin" },
        { prompt: "On a chromogenic substrate, what colour are colonies whose plasmid carries an insert in the β-galactosidase gene?", answer: "No colour (colourless); colonies without the insert are blue" },
        { prompt: "What is a transformant?", answer: "A host cell that has taken up the vector DNA" },
      ],
      pyqExampleId: "e535edbe-8308-42ec-b56e-87354efadeee",
      traps: [
        {
          title: "rop is not the copy number control",
          body: "rop codes for proteins of plasmid replication; the ori controls the copy number. A 5-mark question asked both, one mark each.",
        },
        {
          title: "Match the enzyme to the gene it lies in",
          body: "BamH I and Sal I sites are in tetR; Pst I and Pvu I sites are in ampR. Inserting at a site in tetR leaves ampicillin resistance working.",
        },
        {
          title: "Blue means no insert",
          body: "In the β-galactosidase method the recombinant colonies are the colourless ones. Picking the blue colonies picks the plasmids that took no gene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbp-entry",
      name: "Getting DNA into the host: competence, microinjection, biolistics",
      intuition:
        "DNA is water-loving and cannot slip through a fatty membrane by itself. So a bacterium's wall is loosened with calcium and a heat jolt; animal cells are injected; plant cells are shot at.",
      definition:
        "- DNA is a **hydrophilic** molecule, so it cannot pass through cell membranes on its own.\n" +
        "- To make bacteria **competent**, the cells are treated with a specific concentration of a **divalent cation, such as calcium**, which increases how well DNA enters through pores in the cell wall.\n" +
        "- The DNA is then forced in by **heat shock**: the cells are incubated with the recombinant DNA **on ice**, placed briefly at **42 °C**, and put **back on ice**.\n" +
        "- **Micro-injection:** recombinant DNA is injected directly into the **nucleus of an animal cell**.\n" +
        "- **Biolistics (gene gun):** suited to **plants**; cells are bombarded with high-velocity micro-particles of **gold or tungsten** coated with DNA.\n" +
        "- **Disarmed pathogen vectors:** the **Ti plasmid** of **Agrobacterium tumefaciens** has been changed into a vector that no longer causes tumours but still delivers genes into plants; **retroviruses** have been disarmed to carry genes into animal cells.",
      table: {
        columns: ["Method", "Cells it suits", "How it works"],
        rows: [
          {
            cells: ["Calcium treatment with heat shock", "Bacteria", "Divalent cation makes cells competent; ice, then 42 °C, then ice pushes DNA in"],
            noteAmber: "Board 2026 asked heat shock as an MCQ.",
          },
          { cells: ["Micro-injection", "Animal cells", "DNA injected directly into the nucleus"] },
          {
            cells: ["Biolistics (gene gun)", "Plant cells", "Gold or tungsten particles coated with DNA fired at high velocity"],
            noteAmber: "Board 2025 asked biolistics as an MCQ; 2024 asked it as a one-word term.",
          },
          { cells: ["Disarmed Ti plasmid", "Plant cells", "Agrobacterium tumefaciens delivers the gene without causing a tumour"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A team wants a gene inside cultured mouse cells and another team wants a gene inside mustard leaf cells. Suggest one direct method for each.",
        steps: [
          "Mouse cells are animal cells: inject the recombinant DNA straight into the nucleus (micro-injection).",
          "Mustard cells are plant cells: bombard them with gold or tungsten particles coated with DNA (biolistics).",
        ],
        answer: "Micro-injection for the mouse cells; biolistics (gene gun) for the mustard cells",
      },
      practiceSet: [
        { prompt: "Why can DNA not enter a bacterial cell without help?", answer: "DNA is hydrophilic, so it cannot pass through the cell membrane" },
        { prompt: "Which kind of ion is used to treat bacteria before transformation? Give an example.", answer: "A divalent cation, such as calcium" },
        { prompt: "Which disarmed vector carries genes into animal cells?", answer: "Disarmed retroviruses" },
      ],
      pyqExampleId: "21d264af-5233-4325-8f4a-9a82a0200fda",
      traps: [
        {
          title: "Micro-injection is for animal cells",
          body: "Plant cells are shot with DNA-coated gold or tungsten (biolistics). Writing micro-injection for plants, or the gene gun for animal nuclei, swaps the two.",
        },
        {
          title: "Calcium first, then the heat shock",
          body: "The divalent cation makes the bacteria competent; the ice, 42 °C, ice routine then pushes the DNA in. In a 3-mark answer give both, in that order.",
        },
        {
          title: "PCR does not put DNA into cells",
          body: "PCR copies DNA in a tube. When an MCQ about getting DNA into a host offers PCR, it is a distractor.",
        },
      ],
    },
  ],
};
