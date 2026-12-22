import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Cloning Vectors and Competent Host",
  title: "Cloning Vectors and Competent Host",
  oneLineDefinition:
    "A cloning vector carries foreign DNA into a host and gets it copied: it needs an origin of replication, a selectable marker and a single cutting site, and the host must be made competent before DNA can enter.",
  whyItMatters:
    "8 Bihar Board questions on this page, the joint highest in this chapter. The 2024 paper set four MCQs (what pBR322 lacks, what is not a bacterial vector, insertion in the tetracycline gene, micro-injection). The 2026 paper set two MCQs (ori, why DNA cannot cross a membrane), a 2-mark definition of transformation and a 5-mark long answer on the features of a cloning vector.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbp-vectorneeds",
      name: "What a cloning vector must have",
      intuition:
        "A vector is a delivery van that the host bacterium keeps copying. It needs a start signal for copying, a tag that shows which cells received it, and one clean place to open it and load the new gene.",
      definition:
        "- **Plasmids** and **bacteriophages** copy themselves inside bacteria without the control of the bacterial chromosome, so they serve as **cloning vectors**. A phage has very many copies per cell; some plasmids have only one or two, others **15 to 100**.\n" +
        "- A gene joined to a vector is copied as many times as the vector's **copy number**.\n" +
        "- **Origin of replication (ori)**: the sequence where copying begins. Any DNA linked to it is copied in the host, and ori also **controls the copy number**. For many copies, choose a vector whose ori supports a high copy number.\n" +
        "- **Selectable marker**: a gene that helps pick out **transformants** and remove **non-transformants**. Genes for resistance to **ampicillin, chloramphenicol, tetracycline or kanamycin** serve in E. coli, because normal E. coli resists none of them.\n" +
        "- **Cloning sites**: very few, preferably **one**, recognition site for each common restriction enzyme. Several sites would cut the vector into many pieces and spoil the cloning.\n" +
        "- **Vectors for plants and animals**: the **Ti plasmid** of Agrobacterium tumefaciens, made non-pathogenic, delivers genes to plants; **disarmed retroviruses** deliver genes to animal cells.",
      table: {
        columns: ["Feature", "Why the vector needs it"],
        rows: [
          { cells: ["Origin of replication (ori)", "Starts copying and sets the copy number of the linked DNA"] },
          { cells: ["Selectable marker", "Lets only transformed cells grow, so they can be picked out"] },
          { cells: ["Single cloning site", "The vector opens at one place only, so the gene goes in cleanly"] },
          { cells: ["Plant or animal vector", "Ti plasmid for plants, disarmed retrovirus for animal cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plasmid has a copy number of 40 per cell. A gene is cloned into it and 500 transformed cells grow. About how many copies of the gene are there?",
        steps: [
          "Each cell holds as many copies of the gene as copies of the plasmid: 40.",
          "Total copies = 40 times 500 = 20 000.",
        ],
        answer: "About 20 000 copies of the gene",
      },
      practiceSet: [
        { prompt: "Which part of a vector controls the copy number of the linked DNA?", answer: "The origin of replication (ori)" },
        { prompt: "Why should a vector have only one recognition site for the enzyme used?", answer: "More than one site would cut the vector into several pieces and complicate the cloning" },
        { prompt: "Name the vector used to carry genes into animal cells.", answer: "A disarmed retrovirus" },
      ],
      pyqExampleId: "ef7e6d22-d021-4f6e-aecb-19f6d30d4181",
      traps: [
        {
          title: "ori is not a resistance gene",
          body: "In an MCQ on where copying starts, ampR and tetR are distractors: they are selectable markers. Copying starts at ori.",
        },
        {
          title: "Five marks need every feature explained",
          body: "For the long answer, name each feature and say what it does, with an example (ampR as a marker, BamH I inside tetR as a cloning site). A bare list of three words earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-pbrmap",
      name: "pBR322 and selecting recombinants",
      intuition:
        "pBR322 has two resistance genes. One tells you a cell took up the plasmid; breaking the other by putting a gene inside it tells you the plasmid carries your gene.",
      definition:
        "- **pBR322** is an E. coli cloning vector. Its map shows **ori**, **rop** (codes for proteins that take part in copying the plasmid), two resistance genes **ampR** and **tetR**, and sites for **Hind III, EcoR I, BamH I, Sal I, Pvu II, Pst I and Cla I**.\n" +
        "- It carries **no T-DNA**. T-DNA belongs to the Ti plasmid of Agrobacterium, which works in plants, not bacteria.\n" +
        "- Put the foreign gene at the **BamH I site inside tetR**: the recombinant plasmid **loses tetracycline resistance** but **keeps ampicillin resistance**. This is **insertional inactivation**.\n" +
        "- Grow the cells on **ampicillin** first: every transformant grows. Move them to **tetracycline**: **recombinants do not grow**, non-recombinants do.\n" +
        "- Two plates are slow, so a colour test is also used: the insert goes inside the gene for **β-galactosidase**. With a chromogenic substrate, colonies **without** an insert turn **blue**; recombinant colonies stay **colourless**.",
      table: {
        columns: ["Cell", "On ampicillin", "On tetracycline"],
        rows: [
          { cells: ["Not transformed", "Dies", "Dies"] },
          { cells: ["Transformed, plasmid has no insert", "Grows", "Grows"] },
          { cells: ["Transformed, insert inside tetR", "Grows", "Dies"] },
        ],
      },
      selfCheckExample: {
        prompt: "A foreign gene is put into the Pst I site, which lies inside the ampR gene of pBR322. Which antibiotic will the recombinant cells still resist, and which one will kill them?",
        steps: [
          "The insert breaks the gene it sits in, here ampR, so ampicillin resistance is lost.",
          "tetR is untouched, so tetracycline resistance remains.",
        ],
        answer: "They still resist tetracycline; ampicillin kills them",
      },
      practiceSet: [
        { prompt: "What does rop in pBR322 code for?", answer: "Proteins that take part in the replication of the plasmid" },
        { prompt: "In blue and white selection, what colour are recombinant colonies?", answer: "Colourless (white), because the insert has inactivated the β-galactosidase gene" },
        { prompt: "Name two vectors used for cloning in bacteria.", answer: "Plasmids (such as pBR322) and bacteriophages" },
      ],
      pyqExampleId: "5bdb095e-191f-4e3b-9115-4248bbcb6231",
      traps: [
        {
          title: "Only the broken gene's resistance is lost",
          body: "An insert in tetR does nothing to ampR. 'Ampicillin resistance will become stronger' or 'will be lost' are both wrong.",
        },
        {
          title: "T-DNA is not in pBR322",
          body: "pBR322 has ori, rop, ampR, tetR and restriction sites. T-DNA is from Agrobacterium's Ti plasmid, which is why it is the odd one out among bacterial vectors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-hostentry",
      name: "Making the host competent and other ways in",
      intuition:
        "A cell membrane keeps water-loving molecules out, and DNA is water-loving. So either soften up the bacterium so it lets DNA in, or carry the DNA in by force.",
      definition:
        "- **DNA is hydrophilic**, so it cannot pass through a cell membrane on its own. A bacterium must first be made **competent**.\n" +
        "- **Competence**: treat the cells with a set concentration of a **divalent cation such as calcium**, which helps DNA enter through **pores in the cell wall**. Then keep the cells with the recombinant DNA **on ice**, give a brief **heat shock at 42 °C**, and return them **to ice**.\n" +
        "- **Transformation** is the procedure by which a piece of DNA is put into a **host bacterium**. A cell that takes up a vector carrying ampicillin resistance becomes ampicillin-resistant.\n" +
        "- **Micro-injection**: recombinant DNA is injected straight into the **nucleus of an animal cell**.\n" +
        "- **Biolistics (gene gun)**, for **plant cells**: cells are hit with fast **gold or tungsten** particles coated with DNA.\n" +
        "- **Disarmed pathogen vectors** infect the cell and so carry the recombinant DNA in.",
      table: {
        columns: ["Method", "Cell it suits", "How DNA gets in"],
        rows: [
          { cells: ["Calcium treatment and heat shock", "Bacteria", "Cations and a 42 °C shock let DNA through wall pores"] },
          { cells: ["Micro-injection", "Animal cells", "Fine needle puts DNA into the nucleus"] },
          { cells: ["Biolistics (gene gun)", "Plant cells", "DNA-coated gold or tungsten particles are fired in"] },
          { cells: ["Disarmed pathogen", "Plant or animal cells", "The vector infects the cell"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lab wants to put a gene directly into the nucleus of a fertilised mouse egg. Which method should it use, and why not the gene gun?",
        steps: [
          "The target is the nucleus of an animal cell, which is what micro-injection reaches.",
          "The gene gun is the method suited to plant cells.",
        ],
        answer: "Micro-injection; the gene gun is meant for plant cells",
      },
      practiceSet: [
        { prompt: "Why is a bacterium made competent before transformation?", answer: "DNA is hydrophilic and cannot cross the cell membrane on its own; competence lets it enter" },
        { prompt: "Name the metals whose particles are used in biolistics.", answer: "Gold or tungsten" },
        { prompt: "Define transformation in one line.", answer: "Putting a piece of DNA into a host bacterium" },
      ],
      pyqExampleId: "53f04509-2768-4878-8e1b-61cc335809d3",
      traps: [
        {
          title: "Hydrophilic, not hydrophobic",
          body: "DNA is kept out because it is hydrophilic (water-loving) while the membrane's inside is not. Picking 'hydrophobic' is the common slip.",
        },
        {
          title: "Ice, heat shock, ice",
          body: "The heat shock is brief, at 42 °C, between two spells on ice. Writing a long warm incubation loses the step mark.",
        },
        {
          title: "Micro-injection for animal nuclei",
          body: "When an MCQ says 'directly into the nucleus of an animal cell', the answer is micro-injection, not the gene gun or transformation.",
        },
      ],
    },
  ],
};
