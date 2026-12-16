import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Cloning Vectors and Competent Host",
  title: "Cloning Vectors and Competent Host",
  oneLineDefinition:
    "A cloning vector such as pBR322 needs an origin of replication, a selectable marker and a few unique cloning sites; the host is made competent with calcium and heat shock, or DNA is put in by microinjection, a gene gun or a disarmed pathogen.",
  whyItMatters:
    "60 questions, 57 of them from board papers: ten in 2022, six in 2023, twelve in 2024, ten in 2025 and nineteen in 2026. It is the heaviest page of the chapter: the pBR322 diagram with its sites, insertional inactivation and the ways of making a host competent are asked in nearly every paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbp-plasmids",
      name: "Plasmids and bacteriophages as vectors",
      intuition:
        "A vector is a DNA that already knows how to copy itself inside a bacterium. Attach your gene to it, and your gene is copied as often as the vector is.",
      definition:
        "- **Plasmids** and **bacteriophages** can replicate within bacterial cells **independent of the control of chromosomal DNA**.\n" +
        "- Bacteriophages, being many per cell, have **very high copy numbers** of their genome. Some plasmids have only **one or two copies** per cell, others **15 to 100**, or even more.\n" +
        "- Linking an alien piece of DNA with a plasmid or phage DNA multiplies it to the **copy number** of that plasmid or phage.\n" +
        "- Vectors used today are **engineered** to make linking foreign DNA and **selecting recombinants** easy.\n" +
        "- **pBR322**, the E. coli cloning vector, is such an engineered plasmid.",
      table: {
        columns: ["Vector", "Copies per bacterial cell"],
        rows: [
          { cells: ["Some plasmids", "Only one or two"] },
          { cells: ["Other plasmids", "15 to 100, or more"] },
          {
            cells: ["Bacteriophages", "Very high, many per cell"],
            pyqExampleId: "41a70e49-6d10-4740-a5d9-9db69031d465",
            noteAmber: "Board 2026: why plasmids and bacteriophages serve as vectors.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A researcher wants as many copies of a gene as possible. Should she clone it in a plasmid with 2 copies per cell or one with 80? Why?",
        steps: [
          "A gene linked to a vector is multiplied to the copy number of that vector.",
          "The plasmid with 80 copies per cell gives far more copies of the gene.",
        ],
        answer: "The plasmid with 80 copies per cell; the gene is multiplied to the vector's copy number",
      },
      practiceSet: [
        { prompt: "Name the two common kinds of cloning vectors in bacteria.", answer: "Plasmids and bacteriophages" },
        { prompt: "Is a bacterial cell a vector?", answer: "No; it is the host. The vector is the DNA (plasmid, phage) that carries the gene" },
      ],
      pyqExampleId: "68dac70b-6963-4fb9-a9b1-8c5adbf84369",
      traps: [
        {
          title: "Plasmids replicate on their own",
          body: "Plasmid replication is independent of the chromosomal DNA. A statement that chromosomal DNA controls it is false.",
        },
        {
          title: "Host and vector are different",
          body: "E. coli is the host; plasmids, bacteriophages, the Ti plasmid and retroviruses are vectors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-pbr322",
      name: "Features of a vector: pBR322",
      intuition:
        "Three things make a vector useful: a starting point for copying, a way to tell which cells took it up, and a single place to cut it open.",
      definition:
        "- **Origin of replication (ori)**: the sequence where replication starts. Any DNA linked to it can replicate in the host; it also **controls the copy number** of the linked DNA.\n" +
        "- **Selectable marker**: helps **identify and eliminate non-transformants** and lets only **transformants** grow. Genes for resistance to **ampicillin, chloramphenicol, tetracycline or kanamycin** are useful markers for E. coli, since normal E. coli cells resist none of them.\n" +
        "- **Transformation** is the procedure by which a piece of DNA is introduced into a host bacterium.\n" +
        "- **Cloning sites**: the vector needs **very few, preferably single, recognition sites** for the common restriction enzymes; more than one site gives several fragments and complicates cloning.\n" +
        "- **pBR322** carries **ori**, **rop** (codes for proteins involved in the **replication of the plasmid**), **ampR** and **tetR**, and sites for **Hind III, EcoR I, BamH I, Sal I, Pvu II, Pst I, Cla I** (and Pvu I).\n" +
        "- **BamH I and Sal I** lie in the **tetracycline resistance gene**; **Pvu I and Pst I** in the **ampicillin resistance gene**; **Pvu II** near **rop**.",
      table: {
        columns: ["Part of pBR322", "Role", "Sites inside"],
        rows: [
          { cells: ["ori", "Starts replication; controls copy number", "None"] },
          { cells: ["rop", "Codes for proteins in plasmid replication", "Pvu II"] },
          {
            cells: ["ampR", "Ampicillin resistance", "Pvu I, Pst I"],
            pyqExampleId: "9348fab0-932d-476a-a1c3-a66b0686cf92",
            noteAmber: "Board 2025: the cloning site in the ampicillin resistance gene.",
          },
          {
            cells: ["tetR", "Tetracycline resistance", "BamH I, Sal I"],
            pyqExampleId: "d28dba70-991b-4981-8cef-7f8e178271e3",
            noteAmber: "Board 2026: a recognition site in tetR.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a vector with three EcoR I sites a poor choice for cloning with EcoR I?",
        steps: [
          "A vector should have very few, preferably single, recognition sites for the enzyme used.",
          "Three sites would cut it into several fragments, which complicates gene cloning.",
        ],
        answer: "It would be cut into several fragments; a vector should have a single site for the enzyme",
      },
      practiceSet: [
        { prompt: "What does ori control besides starting replication?", answer: "The copy number of the linked DNA" },
        { prompt: "What does rop code for?", answer: "Proteins involved in the replication of the plasmid" },
        { prompt: "Name two antibiotics whose resistance genes are useful markers in E. coli.", answer: "Any two of ampicillin, chloramphenicol, tetracycline and kanamycin" },
      ],
      pyqExampleId: "eff3d5a4-12a4-4dc0-8b84-c1c9b18322ee",
      traps: [
        {
          title: "BamH I and Sal I are in tetR",
          body: "In pBR322, BamH I and Sal I sit in the tetracycline resistance gene; Pvu I and Pst I in the ampicillin resistance gene.",
        },
        {
          title: "High copy number comes from ori",
          body: "To recover many copies, clone into a vector whose origin of replication supports a high copy number. ori, not rop or the marker, sets it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-insertional",
      name: "Insertional inactivation",
      intuition:
        "Put the gene into the middle of a marker gene, and that marker stops working. Its loss tells you the plasmid carries the insert.",
      definition:
        "- In pBR322, alien DNA can be ligated at the **BamH I site of the tetracycline resistance gene**. Recombinant plasmids **lose tetracycline resistance** but keep ampicillin resistance.\n" +
        "- Transformants are first plated on **ampicillin**: all transformants grow. They are then transferred to **tetracycline**: **recombinants do not grow**, while **non-recombinants grow on both**.\n" +
        "- One resistance gene selects **transformants**; the other, **inactivated due to insertion**, selects **recombinants**. This needs plating on two antibiotics at once, so it is **cumbersome**.\n" +
        "- Alternative markers use a **chromogenic substrate**: the alien DNA is inserted within the coding sequence of the enzyme **β-galactosidase**, inactivating its gene. This is **insertional inactivation**.\n" +
        "- Colonies whose plasmid has **no insert** give **blue** colonies with the substrate; colonies **with an insert** give **no colour** and are identified as **recombinants**.",
      table: {
        columns: ["Colony", "On ampicillin", "On tetracycline"],
        rows: [
          {
            cells: ["Recombinant (insert in tetR)", "Grows", "Does not grow"],
            pyqExampleId: "7b7873ce-fd4a-4df8-a619-12d43e774cd2",
            noteAmber: "Board 2024: identify the transformed colony.",
          },
          { cells: ["Non-recombinant (no insert)", "Grows", "Grows"] },
          { cells: ["Not transformed", "Does not grow", "Does not grow"] },
        ],
      },
      selfCheckExample: {
        prompt: "Foreign DNA is ligated at the BamH I site of pBR322. A colony grows on ampicillin but dies on tetracycline. Is it a recombinant? Explain.",
        steps: [
          "Growth on ampicillin shows it took up the plasmid: it is a transformant.",
          "Death on tetracycline shows tetR was broken by the insert at BamH I, so the plasmid carries the foreign DNA.",
        ],
        answer: "Yes: it carries the plasmid (ampicillin resistant), and the insert has inactivated tetR",
      },
      practiceSet: [
        { prompt: "Why is selection by antibiotic inactivation called cumbersome?", answer: "It needs simultaneous plating on two plates with different antibiotics" },
        { prompt: "What colour are colonies without an insert in the β-galactosidase method?", answer: "Blue" },
      ],
      pyqExampleId: "f2891d58-de25-4c0a-95f2-904d65d873f2",
      traps: [
        {
          title: "Colourless means recombinant",
          body: "An insert inactivates β-galactosidase, so recombinant colonies give no colour. Blue colonies have no insert.",
        },
        {
          title: "Recombinants die on tetracycline",
          body: "With an insert in tetR, recombinants grow on ampicillin but not on tetracycline. Non-recombinants grow on both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-agro",
      name: "Vectors for plants and animals",
      intuition:
        "Pathogens already know how to slip their genes into our cells. Take away the disease, keep the delivery system.",
      definition:
        "- **Agrobacterium tumifaciens**, a pathogen of several **dicot plants**, delivers a piece of DNA called **T-DNA** that turns normal plant cells into a **tumour** making the chemicals the pathogen needs.\n" +
        "- Its **tumour inducing (Ti) plasmid** has been modified into a cloning vector that is **no more pathogenic** to plants but still delivers genes of interest into many plants.\n" +
        "- **Retroviruses** in animals can turn normal cells into cancerous cells. They have been **disarmed** and are now used to deliver desirable genes into **animal cells**.",
      table: {
        columns: ["Natural gene carrier", "What it does in nature", "Use as a vector"],
        rows: [
          {
            cells: ["Agrobacterium tumifaciens (Ti plasmid)", "T-DNA turns plant cells into a tumour", "Disarmed Ti plasmid delivers genes into plants"],
            pyqExampleId: "584f187b-b5a7-4efb-8357-89785e47e410",
            noteAmber: "Board 2024: how the Ti plasmid is modified into a vector.",
          },
          { cells: ["Retroviruses", "Turn animal cells cancerous", "Disarmed, deliver genes into animal cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must the Ti plasmid be disarmed before it is used to carry a gene into a crop?",
        steps: [
          "In nature its T-DNA turns plant cells into a tumour.",
          "Disarmed, it is no longer pathogenic but still delivers the gene of interest.",
        ],
        answer: "Otherwise it would cause tumours; disarmed, it delivers the gene without causing disease",
      },
      practiceSet: [
        { prompt: "Expand Ti plasmid.", answer: "Tumour inducing plasmid" },
        { prompt: "Which vectors deliver genes into animal cells?", answer: "Disarmed retroviruses" },
      ],
      pyqExampleId: "99c43c64-5cdc-431b-abc6-364da652a9b4",
      traps: [
        {
          title: "Agrobacterium infects dicots",
          body: "NCERT calls Agrobacterium tumifaciens a pathogen of several dicot plants, not monocots.",
        },
        {
          title: "Disarmed, not killed",
          body: "The Ti plasmid and retroviruses are disarmed: they lose the power to cause disease but keep the ability to deliver genes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-competent",
      name: "Competent host and other ways of gene transfer",
      intuition:
        "DNA cannot slip through a membrane on its own. Either loosen the cell up so it takes DNA in, or push the DNA in directly.",
      definition:
        "- **DNA** is a **hydrophilic** molecule, so it **cannot pass through cell membranes**. Bacteria must first be made **competent** to take up DNA.\n" +
        "- They are treated with a specific concentration of a **divalent cation such as calcium**, which increases the efficiency with which DNA enters through **pores in the cell wall**.\n" +
        "- The cells are **incubated with recombinant DNA on ice**, then given a **heat shock** at **42 °C** briefly, and put back **on ice**. This enables them to take up the recombinant DNA.\n" +
        "- **Micro-injection**: recombinant DNA is injected directly into the **nucleus of an animal cell**.\n" +
        "- **Biolistics (gene gun)**, suited to **plants**: cells are bombarded with high-velocity micro-particles of **gold or tungsten coated with DNA**.\n" +
        "- **Disarmed pathogen vectors**, when allowed to infect the cell, transfer the recombinant DNA into the host.",
      table: {
        columns: ["Method", "Host", "How"],
        rows: [
          {
            cells: ["Calcium and heat shock", "Bacteria", "Ca2+ treatment, ice, 42 °C, ice"],
            pyqExampleId: "721600f7-d13d-4756-8575-7db0bf8b4b44",
            noteAmber: "Board 2023: making a bacterium competent with a divalent cation.",
          },
          { cells: ["Micro-injection", "Animal cells", "DNA injected into the nucleus"] },
          {
            cells: ["Biolistics (gene gun)", "Plant cells", "Gold or tungsten particles coated with DNA"],
            pyqExampleId: "3519fcc3-959a-45ff-9644-a7cf2109603c",
            noteAmber: "Board 2026: match biolistic gun, chitinase, Ti and calcium.",
          },
          { cells: ["Disarmed pathogen", "Plant or animal cells", "Infection transfers the recombinant DNA"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lab wants to put a gene into maize leaf cells without using any vector. Which method fits, and what does it use?",
        steps: [
          "For plant cells NCERT names biolistics, the gene gun.",
          "Cells are bombarded with high-velocity micro-particles of gold or tungsten coated with the DNA.",
        ],
        answer: "Biolistics (gene gun), firing gold or tungsten particles coated with DNA",
      },
      practiceSet: [
        { prompt: "At what temperature is the heat shock given?", answer: "42 °C" },
        { prompt: "Into which part of an animal cell is DNA micro-injected?", answer: "The nucleus" },
        { prompt: "Which ion makes bacteria competent?", answer: "A divalent cation such as calcium" },
      ],
      pyqExampleId: "8798fd3e-2191-4de0-a96e-1c8320de4c28",
      traps: [
        {
          title: "Ice, heat shock, ice",
          body: "The order is incubation on ice, a brief heat shock at 42 °C, then back on ice.",
        },
        {
          title: "Gene gun for plants, micro-injection for animals",
          body: "Biolistics suits plant cells; micro-injection puts DNA into the nucleus of animal cells.",
        },
      ],
    },
  ],
};
