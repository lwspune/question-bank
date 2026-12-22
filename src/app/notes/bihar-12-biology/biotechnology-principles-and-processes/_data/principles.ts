import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BP_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Biotechnology",
  title: "Principles of Biotechnology",
  oneLineDefinition:
    "Biotechnology joins genetic engineering, which changes the DNA a cell carries, with bioprocess engineering, which grows that one cell in bulk; recombinant DNA technology runs as a chain of steps from cutting DNA to collecting the product.",
  whyItMatters:
    "2 Bihar Board questions on this page, both written answers in the 2025 paper: a 5-mark long answer asking for a well labelled diagram of recombinant DNA technology, and a 2-mark answer on why microbes matter in research.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbp-rdnaflow",
      name: "Recombinant DNA technology step by step",
      intuition:
        "Think of a copying shop for one gene. You cut the gene out, paste it into a carrier that a bacterium will copy, push the carrier into the bacterium, keep only the bacteria that took it, and let them grow and make the protein.",
      definition:
        "- **Biotechnology** uses living organisms, or enzymes taken from them, to make products and processes useful to people. In the modern sense it means large-scale use of **genetically modified organisms**.\n" +
        "- Its two core techniques: **genetic engineering**, which changes the chemistry of DNA or RNA and puts it into a host, so the host's phenotype changes; and **bioprocess engineering**, which keeps a **sterile** set-up so that only the wanted microbe or eukaryotic cell grows in large numbers.\n" +
        "- A loose piece of foreign DNA does not multiply in a cell. It is copied only when joined to a sequence called the **origin of replication**. Making many identical copies of a DNA template this way is **cloning**.\n" +
        "- **Stanley Cohen and Herbert Boyer** built the first recombinant DNA in **1972**: an antibiotic resistance gene was cut out with **restriction enzymes**, joined by **DNA ligase** to a native plasmid of **Salmonella typhimurium**, and copied inside **Escherichia coli**.\n" +
        "- The steps in order: **isolate DNA**; **cut it** with a restriction enzyme; **isolate the wanted fragment**; **ligate** it into a vector; **transfer** the recombinant DNA into a host; **culture** the host on a large scale; **extract** the product.",
      table: {
        columns: ["Box in the flow chart", "What happens there"],
        rows: [
          { cells: ["Donor DNA and vector", "DNA is taken from the source cell and a plasmid from a bacterium"] },
          { cells: ["Restriction enzyme", "The same enzyme cuts both, leaving matching sticky ends"] },
          { cells: ["DNA ligase", "Joins the foreign gene into the opened plasmid: recombinant DNA"] },
          { cells: ["Host bacterium", "Takes up the recombinant plasmid after it is made competent"] },
          { cells: ["Selection", "Only cells carrying the vector grow on the antibiotic plate"] },
          { cells: ["Culture and product", "Cells multiply, copy the gene and make the protein"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student draws the recombinant DNA flow chart but puts the box for DNA ligase before the box for the restriction enzyme. What is wrong, and what is the right order?",
        steps: [
          "Ligase joins two cut ends, so there must be cut ends before it can act.",
          "The restriction enzyme cuts the donor DNA and the vector first; ligase then joins the gene into the vector.",
        ],
        answer: "Cutting comes first: restriction enzyme, then DNA ligase, then transfer into the host",
      },
      practiceSet: [
        { prompt: "Name the two core techniques on which modern biotechnology rests.", answer: "Genetic engineering and bioprocess engineering" },
        { prompt: "Which bacterium gave the plasmid used in the first recombinant DNA, and which bacterium copied it?", answer: "The plasmid came from Salmonella typhimurium; it was copied in Escherichia coli" },
        { prompt: "Why must foreign DNA be joined to an origin of replication?", answer: "A free piece of DNA is not copied in the host; joined to an origin of replication it multiplies with the host" },
      ],
      pyqExampleId: "7fc1d9c8-91bc-47ff-8ee2-751adad4dcbf",
      traps: [
        {
          title: "The diagram carries the marks",
          body: "For the 5-mark diagram question, draw each step as a labelled box or sketch (donor DNA, plasmid, restriction enzyme, ligase, recombinant plasmid, host, selection). A paragraph with no labels loses most of the marks.",
        },
        {
          title: "Bioprocess engineering does not change genes",
          body: "Its job is a sterile set-up so that only the wanted cell grows. Changing the DNA is genetic engineering.",
        },
        {
          title: "Two bacteria in the 1972 work",
          body: "The plasmid was from Salmonella typhimurium, and the host that copied the recombinant DNA was E. coli. Do not swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbp-microbetools",
      name: "Microbes as the tools of biotechnology",
      intuition:
        "Almost every tool in this chapter was borrowed from a microbe: the scissors, the carrier, the copying enzyme and even the factory.",
      definition:
        "- **Hosts**: bacteria such as **E. coli** grow fast in a small space, so they are used to copy recombinant DNA and make its protein.\n" +
        "- **Vectors**: **plasmids** and **bacteriophages** copy themselves inside bacteria on their own, so they carry foreign genes. The **Ti plasmid** of **Agrobacterium tumefaciens** carries genes into plants.\n" +
        "- **Enzymes**: **restriction enzymes** come from bacteria, and the heat-stable **DNA polymerase** used in PCR comes from the bacterium **Thermus aquaticus**.\n" +
        "- **Model organisms**: microbes such as E. coli have simple genetic material and many generations in a short time, so gene structure and gene control (the lac operon) were first worked out in them.\n" +
        "- **Products**: in bioreactors microbes make antibiotics, vaccines, enzymes and recombinant proteins in large amounts.",
      table: {
        columns: ["Microbe or microbial part", "Use in biotechnology"],
        rows: [
          { cells: ["Escherichia coli", "Host that copies recombinant DNA and makes its protein"] },
          { cells: ["Plasmids and bacteriophages", "Cloning vectors for bacteria"] },
          { cells: ["Ti plasmid of Agrobacterium tumefaciens", "Vector to carry genes into plants"] },
          { cells: ["Thermus aquaticus", "Source of the heat-stable DNA polymerase for PCR"] },
          { cells: ["Bacteria in general", "Source of restriction enzymes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why a researcher studying how genes are switched on and off would start with a bacterium rather than a mammal.",
        steps: [
          "A bacterium has simple genetic material, so the genes are easier to follow.",
          "It multiplies very fast, so many generations can be studied in a short time.",
        ],
        answer: "Simple genetic material and very fast multiplication make bacteria good model organisms",
      },
      practiceSet: [
        { prompt: "From which bacterium is the DNA polymerase used in PCR obtained?", answer: "Thermus aquaticus" },
        { prompt: "Name a microbe whose plasmid is used to carry genes into plants.", answer: "Agrobacterium tumefaciens (its Ti plasmid)" },
      ],
      pyqExampleId: "db56930d-be21-425f-8e3b-075bcd9760d7",
      traps: [
        {
          title: "Two points for two marks",
          body: "A 2-mark answer needs two separate uses, each with an example (a host such as E. coli, an enzyme such as Taq polymerase). One long point earns one mark.",
        },
      ],
    },
  ],
};
