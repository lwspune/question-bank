import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BP_PROCESS_NOTE: SubtopicNote = {
  subtopicName: "From Isolating DNA to the Product",
  title: "From Isolating DNA to the Product",
  oneLineDefinition:
    "The steps of recombinant DNA technology: isolating and cutting DNA, separating fragments by gel electrophoresis, copying a gene by PCR, and growing the host in a bioreactor before the product is made ready for sale.",
  whyItMatters:
    "This page has 9 of the chapter's 16 questions, and five of them are ordering questions: the steps of recombinant DNA technology, of gel electrophoresis, and of PCR (three times). The rest ask about enzymes for breaking cell walls, wrong statements, the bioreactor and downstream processing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbbp-isolation",
      name: "Isolating and cutting DNA",
      intuition:
        "DNA sits inside cells with walls, membranes, RNA and proteins all around it. To get it pure you break the wall with an enzyme suited to the organism, digest away everything that is not DNA, and pull the DNA out of solution with cold alcohol.",
      definition:
        "- **Steps of recombinant DNA technology**: (1) isolation of the DNA; (2) fragmentation by restriction endonucleases; (3) isolation of the desired DNA fragment; (4) ligation of the fragment into a vector; (5) transfer of the recombinant DNA into the host; (6) culturing the host on a large scale; (7) extraction of the desired product.\n" +
        "- To isolate DNA, the cell is broken open with an enzyme that digests its wall: **lysozyme** for bacteria, **cellulase** for plant cells, **chitinase** for fungi.\n" +
        "- RNA is removed with **ribonuclease** and proteins with **protease**.\n" +
        "- Chilled **ethanol** precipitates the purified DNA as fine threads that can be spooled out.\n" +
        "- The DNA is then cut with restriction enzymes, and the cutting is checked by agarose gel electrophoresis.",
      table: {
        columns: ["Source of DNA", "Enzyme for its cell wall"],
        rows: [
          { cells: ["Bacteria", "Lysozyme"] },
          { cells: ["Plant cells", "Cellulase"] },
          { cells: ["Fungi", "Chitinase"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reagent makes purified DNA come out of solution as threads?",
        steps: ["DNA is not soluble in cold alcohol."],
        answer: "Chilled ethanol",
      },
      practiceSet: [
        { prompt: "Which enzyme removes RNA from a DNA preparation?", answer: "Ribonuclease" },
        { prompt: "Which comes first: ligation into a vector or transfer into the host?", answer: "Ligation into a vector" },
        { prompt: "How is the restriction digestion checked?", answer: "By agarose gel electrophoresis" },
      ],
      pyqExampleId: "8baccfa8-5157-46f1-af81-0b999f8a63a4",
      traps: [
        {
          title: "ELISA does not separate DNA",
          body: "DNA fragments are separated by gel electrophoresis. ELISA is a test for antigens and antibodies.",
        },
        {
          title: "Isolation comes first",
          body: "Recombinant DNA technology begins with isolating the DNA; nothing can be cut or ligated before that.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-electrophoresis",
      name: "Gel electrophoresis",
      intuition:
        "DNA carries a negative charge, so in an electric field it moves towards the positive electrode. A gel acts like a sieve: small fragments slip through quickly and go far, large ones lag behind. The fragments are invisible until they are stained and lit.",
      definition:
        "- The matrix is usually **agarose**, a natural polymer extracted from sea weeds.\n" +
        "- DNA fragments are **negatively charged**, so they move towards the **anode** (positive electrode).\n" +
        "- The gel sieves them by **size**: the smaller the fragment, the farther it moves.\n" +
        "- The separated DNA is **stained with ethidium bromide** and then **exposed to UV light**, under which the bands show as bright **orange**.\n" +
        "- The wanted bands are **cut out** of the gel and the DNA is extracted from them: **elution**. The purified fragments are used to build recombinant DNA.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Run", "Fragments move towards the anode, sorted by size"] },
          { cells: ["Staining", "Ethidium bromide binds the DNA"] },
          { cells: ["UV light", "Bands glow orange"] },
          { cells: ["Elution", "Bands are cut out and the DNA extracted"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two fragments of 500 and 2000 base pairs are run on the same gel. Which ends up nearer the wells?",
        steps: ["Larger fragments move more slowly through the gel."],
        answer: "The 2000 base pair fragment",
      },
      practiceSet: [
        { prompt: "What is agarose extracted from?", answer: "Sea weeds" },
        { prompt: "Towards which electrode does DNA move?", answer: "The anode" },
        { prompt: "What colour do the stained bands show under UV light?", answer: "Orange" },
      ],
      pyqExampleId: "cf54e964-ce34-4ea5-9de8-db69c7bc8b58",
      traps: [
        {
          title: "DNA moves to the anode, not the cathode",
          body: "DNA is negatively charged because of its phosphate groups, so it is drawn to the positive electrode, the anode.",
        },
        {
          title: "Small fragments go farthest",
          body: "The gel holds back large molecules. The smallest fragments travel the greatest distance from the wells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-pcr",
      name: "Polymerase chain reaction (PCR)",
      intuition:
        "PCR is DNA copying in a test tube. Heat pulls the two strands apart, short primers mark where copying starts, and a polymerase builds the new strands. Each round doubles the DNA, so a few rounds turn a trace of a gene into a large amount.",
      definition:
        "- PCR makes many copies of the gene (or DNA) of interest **in vitro**. It needs two sets of **primers** (small, chemically synthesised oligonucleotides complementary to the ends of the region) and a DNA polymerase.\n" +
        "- Each cycle has three steps: **denaturation** (heat separates the two strands), **annealing** (primers bind to the single strands), **extension** (the polymerase extends the primers).\n" +
        "- The enzyme is **Taq polymerase**, isolated from the bacterium *Thermus aquaticus*. It is **thermostable**, so it survives the high temperature of denaturation.\n" +
        "- Repeating the cycle many times **amplifies** the DNA to about a billion copies. The amplified fragment can then be ligated into a vector.",
      table: {
        columns: ["Step of a cycle", "What happens"],
        rows: [
          { cells: ["Denaturation", "Heat separates the two strands"] },
          { cells: ["Annealing", "Primers bind to the separated strands"] },
          { cells: ["Extension", "Taq polymerase lengthens the primers"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a polymerase from a hot-spring bacterium used in PCR?",
        steps: ["Every cycle heats the mixture enough to separate DNA strands.", "An ordinary polymerase would be destroyed by that heat."],
        answer: "Because it is thermostable",
      },
      practiceSet: [
        { prompt: "Which bacterium gives Taq polymerase?", answer: "Thermus aquaticus" },
        { prompt: "What are primers?", answer: "Small, chemically synthesised oligonucleotides" },
        { prompt: "How many copies does one cycle make from each DNA molecule?", answer: "Two (the DNA doubles)" },
      ],
      pyqExampleId: "11b0143a-a24d-4535-a213-2787e99e5978",
      traps: [
        {
          title: "Taq polymerase, not Taq ligase",
          body: "The heat-stable enzyme in PCR is a DNA polymerase; it builds new strands. Ligase joins fragments and is not part of a PCR cycle.",
        },
        {
          title: "Primers are DNA",
          body: "PCR primers are short, chemically synthesised DNA oligonucleotides, not proteins or enzymes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbp-downstream",
      name: "Bioreactors and downstream processing",
      intuition:
        "A flask can grow enough cells for a test, but not for a medicine sold by the tonne. Large vessels with stirring and careful control grow the cells at scale, and the product then has to be made ready and safe before it can be sold.",
      definition:
        "- **Bioreactors** are large vessels (100 to 1000 litres) in which raw materials are converted into specific products by microbial, plant, animal or human cells grown in large volumes.\n" +
        "- A bioreactor provides the best conditions: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The commonest is the **stirred-tank** bioreactor: a cylinder with a curved base for mixing, an **agitator** system, an oxygen delivery system, a foam control system, temperature and pH control, and sampling ports.\n" +
        "- After the biosynthetic stage the product goes through **downstream processing** before it is ready to market. It is formulated with suitable **preservatives**; a drug must pass **clinical trials**; and strict **quality control** testing is needed for each product.",
      table: {
        columns: ["Part of a stirred-tank bioreactor", "Job"],
        rows: [
          { cells: ["Agitator", "Mixes the contents, spreads oxygen"] },
          { cells: ["Oxygen delivery", "Supplies air (sparging)"] },
          { cells: ["Foam control", "Stops foaming over"] },
          { cells: ["Sampling ports", "Let samples be taken"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a stirred-tank bioreactor stirred?",
        steps: ["Cells and oxygen must be spread evenly through a large volume."],
        answer: "To mix the contents evenly and make oxygen available throughout",
      },
      practiceSet: [
        { prompt: "What volume do bioreactors typically hold?", answer: "100 to 1000 litres" },
        { prompt: "What must a drug pass before it is marketed?", answer: "Clinical trials" },
        { prompt: "Name one system a stirred-tank bioreactor has besides the agitator.", answer: "Oxygen delivery, foam control, temperature or pH control" },
      ],
      pyqExampleId: "ff877767-6c0c-4e3d-9bc4-f38190e2930a",
      traps: [
        {
          title: "The agitator is part of the bioreactor",
          body: "An agitator only stirs; the whole vessel that grows cells in large volumes is the bioreactor.",
        },
        {
          title: "Downstream comes after making the product",
          body: "Downstream processing starts only once the cells have made the product. Growing the cells is the biosynthetic stage before it.",
        },
      ],
    },
  ],
};
