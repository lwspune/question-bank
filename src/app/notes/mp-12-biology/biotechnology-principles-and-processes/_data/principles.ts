import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BP_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Biotechnology",
  title: "Principles of Biotechnology",
  oneLineDefinition:
    "Modern biotechnology rests on genetic engineering and bioprocess engineering; a chosen gene is joined to a vector, put into a host and cloned into many identical copies.",
  whyItMatters:
    "2 questions. The 2023 paper asked what cloning is, and the 2025 paper asked a long written answer explaining recombinant DNA technology with a proper diagram, one of the biggest questions on this chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbp-clone",
      name: "Two core techniques, the origin of replication and cloning",
      intuition:
        "A photocopier makes many identical pages from one original. Put a chosen gene into a bacterium that keeps dividing, and every daughter cell carries the same gene: the bacterium becomes a gene copier.",
      definition:
        "- **Biotechnology** deals with techniques that use live organisms or their enzymes to make products useful to humans.\n" +
        "- It rests on **two core techniques**. **Genetic engineering**: techniques that alter the chemistry of genetic material (DNA and RNA), introduce it into a host organism and so change the host's phenotype. **Bioprocess engineering**: keeping a **sterile** (microbial contamination-free) ambience so that only the desired microbe or cell grows in large quantity, to make products such as antibiotics, vaccines and enzymes.\n" +
        "- An alien piece of DNA cannot multiply by itself in a host. It must be linked to a DNA sequence called the **origin of replication (ori)**, which starts replication. Then it is copied each time the host copies its DNA.\n" +
        "- **Cloning** is making **multiple identical copies of any template DNA** (or of a cell or organism).\n" +
        "- **The first recombinant DNA** (Stanley **Cohen** and Herbert **Boyer**, 1972): a gene for **antibiotic resistance** was linked to a native **plasmid of Salmonella typhimurium**. Put into **E. coli**, the plasmid replicated using the host's DNA polymerase and made many copies. This was called **cloning of the antibiotic resistance gene** in E. coli.\n" +
        "- **Three basic steps** in genetically modifying an organism: identify the DNA with the desirable genes; introduce it into the host; maintain the introduced DNA in the host and pass it to the progeny.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Genetic engineering", "Altering DNA or RNA and putting it into a host to change its phenotype"] },
          { cells: ["Bioprocess engineering", "Growing only the desired cells in large, sterile cultures"] },
          { cells: ["Origin of replication", "DNA sequence where replication starts"] },
          { cells: ["Plasmid", "Small circular DNA outside the chromosome that replicates on its own"] },
          { cells: ["Cloning", "Making many identical copies of a template DNA"] },
        ],
      },
      selfCheckExample: {
        prompt: "A scientist puts a short piece of maize DNA into yeast, but it is lost after a few cell divisions. What was it missing, and what should be done?",
        steps: [
          "A foreign piece of DNA multiplies in a host only if it is linked to an origin of replication.",
          "So the maize DNA should be joined to a vector that carries an ori before it is put into yeast.",
        ],
        answer: "It lacked an origin of replication; link it to a vector with an ori",
      },
      practiceSet: [
        { prompt: "Name the two core techniques on which modern biotechnology rests.", answer: "Genetic engineering and bioprocess engineering" },
        { prompt: "From which bacterium did the plasmid used in the first recombinant DNA come?", answer: "Salmonella typhimurium" },
        { prompt: "What is a plasmid?", answer: "An autonomously replicating, circular, extra-chromosomal DNA of a bacterium" },
      ],
      pyqExampleId: "73336999-6d19-4497-a89c-6108cc9f610a",
      traps: [
        {
          title: "Cloning means identical copies",
          body: "Cloning is not 'making a new gene'. It is making many identical copies of one DNA, cell or organism.",
        },
        {
          title: "Ori is needed to multiply",
          body: "A gene that is not linked to an origin of replication is lost as the host divides. That is why every vector carries an ori.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbp-rdnaflow",
      name: "Recombinant DNA technology step by step, with its diagram",
      intuition:
        "Think of fitting a new part into a machine. First you take the part out of the old machine, trim it, make spare copies, fix it into a carrier, deliver the carrier to a factory, pick the factories that took it up, and then run them at full scale.",
      definition:
        "- **Recombinant DNA technology** joins a **gene of interest** (foreign DNA) to a **vector** and introduces it into a **host**, so that the host copies the gene and makes its product.\n" +
        "- **1. Isolation of DNA**: break the cells with enzymes, remove RNA and proteins, and precipitate pure DNA with chilled ethanol.\n" +
        "- **2. Cutting**: cut the source DNA and the vector with the **same restriction enzyme**, so that their sticky ends match.\n" +
        "- **3. Amplification**: make many copies of the gene of interest by **PCR**.\n" +
        "- **4. Ligation**: **DNA ligase** joins the gene into the cut vector, forming **recombinant DNA**.\n" +
        "- **5. Insertion**: put the recombinant DNA into a **competent host** cell.\n" +
        "- **6. Selection**: pick out the transformed cells with a **selectable marker** such as an antibiotic resistance gene.\n" +
        "- **7. Expression and scale-up**: grow the transformed cells in a **bioreactor** and recover the product by **downstream processing**.\n" +
        "- **Diagram (describe it in words if you cannot draw)**: a circular plasmid and a length of foreign DNA, both cut by the same enzyme; the gene fitted into the gap and sealed by ligase to give a recombinant plasmid; the plasmid entering a bacterium; the bacterium dividing into many cells, each carrying the gene. Label every arrow with its step.",
      table: {
        columns: ["Step", "Tool used", "Result"],
        rows: [
          { cells: ["Isolation", "Lysozyme, cellulase or chitinase, then chilled ethanol", "Pure DNA"] },
          { cells: ["Cutting", "Restriction enzyme", "Gene and vector with matching sticky ends"] },
          { cells: ["Amplification", "PCR with Taq polymerase", "Many copies of the gene"] },
          { cells: ["Ligation", "DNA ligase", "Recombinant DNA"] },
          { cells: ["Insertion and selection", "Competent host, selectable marker", "Transformed host cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student lists these steps for making human growth hormone in bacteria: ligation, isolation of DNA, insertion into host, cutting with a restriction enzyme. Put them in the right order.",
        steps: [
          "DNA must be pure before anything else: isolation first.",
          "It is then cut with a restriction enzyme.",
          "The cut gene is joined to the vector: ligation.",
          "Only then can the recombinant DNA be put into the host.",
        ],
        answer: "Isolation of DNA, cutting, ligation, insertion into host",
      },
      practiceSet: [
        { prompt: "Why are the source DNA and the vector cut with the same restriction enzyme?", answer: "So that both get the same kind of sticky ends, which can be joined" },
        { prompt: "Which enzyme joins the gene of interest to the vector?", answer: "DNA ligase" },
        { prompt: "What is a selectable marker used for?", answer: "To pick out the transformed cells from those that did not take up the recombinant DNA" },
      ],
      pyqExampleId: "1899ea68-d314-4d11-a30b-5e7110cec089",
      traps: [
        {
          title: "Steps in the right order",
          body: "In a 'write the steps in sequence' answer, ligation before cutting, or insertion before ligation, costs marks even if every step is named.",
        },
        {
          title: "The diagram carries marks",
          body: "A long answer that says 'with proper diagram' gives marks for the drawing. Show the cut plasmid, the foreign gene, the recombinant plasmid and the host, each labelled.",
        },
      ],
    },
  ],
};
