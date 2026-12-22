import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Recombinant DNA is put into a host by making bacteria competent, by micro-injection, by the gene gun or through a disarmed pathogen; the host then makes the protein in large bioreactors, and the product is purified and tested.",
  whyItMatters:
    "2 questions on this page: a labelled diagram of the sparged stirred-tank bioreactor (2023), and what biolistics or the gene gun is, with an explanation (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbp-transfer",
      name: "Getting recombinant DNA into the host cell",
      intuition:
        "DNA cannot slip through a cell membrane by itself. So either the cell is loosened up to let DNA in, or the DNA is pushed in: with a needle, with tiny metal bullets, or by a germ that has been made harmless.",
      definition:
        "- DNA is a **hydrophilic** molecule, so it **cannot pass through cell membranes** on its own.\n" +
        "- **Competent bacteria:** cells are treated with a set concentration of a **divalent cation such as calcium**, which helps DNA enter through pores in the cell wall. They are kept **on ice** with the recombinant DNA, given a brief **heat shock at 42 °C**, and put **back on ice**. Now they take up the DNA.\n" +
        "- **Micro-injection:** recombinant DNA is injected straight into the **nucleus of an animal cell**.\n" +
        "- **Biolistics (gene gun):** suited to **plant cells**. Tiny particles of **gold or tungsten** are coated with the DNA and fired at the cells at **high velocity**; the particles carry the DNA in.\n" +
        "- **Disarmed pathogen vectors:** a pathogen made harmless is allowed to infect the cell, and it transfers the recombinant DNA into the host.\n" +
        "- Picking out the cells that took the DNA: when the transferred DNA has an **ampicillin resistance** gene, E. coli cells that received it now survive ampicillin, so an ampicillin plate lets **only the transformants grow**.",
      table: {
        columns: ["Method", "Host it suits", "How the DNA gets in"],
        rows: [
          { cells: ["Calcium and heat shock", "Bacteria", "Calcium ions, then ice, 42 °C and ice again"] },
          { cells: ["Micro-injection", "Animal cells", "Injected directly into the nucleus"] },
          { cells: ["Biolistics (gene gun)", "Plant cells", "Gold or tungsten particles coated with DNA, fired at high velocity"] },
          { cells: ["Disarmed pathogen vector", "Plant or animal cells", "The harmless pathogen infects the cell and passes the DNA in"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A scientist wants to place a gene directly inside the nucleus of a fertilised mouse egg. Which method of gene transfer fits, and why not the gene gun?",
        steps: [
          "Putting DNA straight into the nucleus of an animal cell is micro-injection.",
          "The gene gun, firing DNA-coated metal particles, is the method suited to plant cells.",
        ],
        answer: "Micro-injection; the gene gun is the method used for plant cells",
      },
      practiceSet: [
        { prompt: "Why can DNA not enter a cell through its membrane by itself?", answer: "DNA is a hydrophilic molecule, so it cannot pass through cell membranes" },
        { prompt: "Write in order the steps that make E. coli cells take up recombinant DNA.", answer: "Treat with calcium ions, keep on ice with the DNA, give a heat shock at 42 °C, then put back on ice" },
        { prompt: "On an ampicillin plate, which E. coli cells grow after a transfer with an ampicillin resistance vector?", answer: "Only the transformed cells that carry the vector" },
      ],
      pyqExampleId: "995b7c0f-7af8-4619-807b-35662176051f",
      traps: [
        {
          title: "Gold or tungsten",
          body: "The gene gun fires micro-particles of gold or tungsten coated with DNA. Naming any other metal loses the mark.",
        },
        {
          title: "Gene gun for plants, needle for animals",
          body: "Biolistics is the method suited to plant cells. Injecting DNA into the nucleus is micro-injection, used for animal cells.",
        },
        {
          title: "Ice, heat, ice",
          body: "The heat shock at 42 °C is brief and sits between two spells on ice. Leaving out the ice steps makes the method incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbp-bioreactor",
      name: "Bioreactors and downstream processing",
      intuition:
        "A test tube gives a pinch of protein. To make it by the tank, the cells need a big vessel where food, air, heat and acidity are kept just right, and then the product has to be cleaned and tested before anyone can use it.",
      definition:
        "- A protein made from a gene expressed in a **heterologous** (foreign) host is a **recombinant protein**.\n" +
        "- In a **continuous culture**, used medium is drained out on one side and fresh medium added on the other, so the cells stay in the most active **log (exponential) phase**. This gives more biomass and a higher yield.\n" +
        "- **Bioreactors** handle large volumes, **100 to 1000 litres**, and give the cells their **optimum conditions**: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The most common type is the **stirring type**. A **stirred-tank** bioreactor is usually **cylindrical or has a curved base**, which helps mix the contents. The **stirrer** gives even mixing and oxygen throughout. In a **sparged** stirred-tank bioreactor, **sterile air bubbles** are passed in through a sparger.\n" +
        "- Its working parts, as the book lists them: systems for **agitation**, **oxygen delivery**, **foam control**, **temperature control** and **pH control**, plus **sampling ports** through which small volumes of culture are drawn off now and then.\n" +
        "- **Diagram labels to show:** motor, stirrer shaft with **flat-bladed impellers**, **sparger** with sterile air in at the bottom, **foam breaker** at the top, **acid or base** inlet for pH control, **steam** for sterilisation, **culture broth**, and the sampling port.\n" +
        "- **Downstream processing:** after the product is made, it is **separated and purified**, then **formulated** with suitable preservatives. A drug formulation goes through **clinical trials**, and every product needs strict **quality control** testing.",
      table: {
        columns: ["Part of a sparged stirred-tank bioreactor", "Its job"],
        rows: [
          { cells: ["Motor and flat-bladed impellers (stirrer)", "Mix the culture evenly and spread oxygen"] },
          { cells: ["Sparger", "Bubbles sterile air into the culture from below"] },
          { cells: ["Foam breaker", "Keeps foam down at the top"] },
          { cells: ["Acid or base inlet", "Holds the pH at its best value"] },
          { cells: ["Steam line", "Sterilises the vessel"] },
          { cells: ["Sampling port", "Lets small volumes of culture be taken out"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A company has grown a recombinant protein in a bioreactor. Name the steps that must follow before the protein can be sold as a medicine.",
        steps: [
          "The product is first separated from the culture and purified: together these make up downstream processing.",
          "It is formulated with preservatives, tested in clinical trials as a drug, and passed through strict quality control.",
        ],
        answer: "Separation and purification (downstream processing), formulation with preservatives, clinical trials and quality control testing",
      },
      practiceSet: [
        { prompt: "What range of culture volume can bioreactors process?", answer: "100 to 1000 litres" },
        { prompt: "Why is a continuous culture better than a single batch for making a recombinant protein?", answer: "It keeps the cells in the log (exponential) phase, giving more biomass and a higher yield" },
        { prompt: "Why is a stirred-tank bioreactor given a curved base?", answer: "It helps mix the contents of the reactor" },
      ],
      pyqExampleId: "c98bfad0-fa8f-4f63-b0eb-485402c47986",
      traps: [
        {
          title: "Labels carry the marks",
          body: "A bioreactor drawing without labels earns little. Label the motor, impellers, sparger with sterile air, foam breaker, acid or base inlet, steam line and culture broth.",
        },
        {
          title: "Sparged means air bubbles",
          body: "In a sparged stirred-tank bioreactor sterile air is bubbled in through a sparger. It is still a stirred-tank type, with a stirrer as well.",
        },
        {
          title: "Downstream comes after production",
          body: "Downstream processing is the separation and purification of the product once it has been made, followed by formulation and quality control. It is not the growing of the cells.",
        },
      ],
    },
  ],
};
