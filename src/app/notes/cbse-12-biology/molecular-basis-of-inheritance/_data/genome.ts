import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project",
  oneLineDefinition:
    "The Human Genome Project (1990 to 2003) sequenced about 3 billion base pairs of human DNA using ESTs and sequence annotation, BAC and YAC vectors and Sanger's method, and found about 30,000 genes.",
  whyItMatters:
    "21 questions, 19 of them from board papers: four in 2023, four in 2024, four in 2025 and seven in 2026. Almost every item is a recall item. The board asks for the goals of the project, the two approaches (ESTs and sequence annotation), the vectors and hosts used, the model organisms sequenced, and the salient features: average and largest gene, chromosomes with most and fewest genes, repetitive sequences and SNPs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-hgp",
      name: "Why a mega project, and its goals",
      intuition:
        "Three billion letters, at three dollars a letter, filling over three thousand thick books for a single cell. The size of the job is why it needed thirteen years, several countries and a new branch of biology.",
      definition:
        "- Launched in **1990**; a **13-year** project coordinated by the **U.S. Department of Energy** and the **National Institute of Health**, with the **Wellcome Trust (U.K.)** a major partner and contributions from Japan, France, Germany, China and others. Completed in **2003**.\n" +
        "- Called a **mega project**: about \\(3 \\times 10^{9}\\) bp at **3 US dollars per bp** comes to about **9 billion US dollars**; typed at 1000 letters a page and 1000 pages a book, the sequence of one cell would fill **3300 books**.\n" +
        "- The huge data needed high-speed computers for storage, retrieval and analysis: HGP was closely tied to the rise of **Bioinformatics**.\n" +
        "- **Goals**: (i) identify all the approximately **20,000-25,000 genes**; (ii) determine the sequences of the **3 billion** chemical base pairs; (iii) **store** this information in databases; (iv) **improve tools** for data analysis; (v) **transfer related technologies** to other sectors such as industries; (vi) address the **ethical, legal and social issues (ELSI)**.",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Launched", "1990"] },
          { cells: ["Completed", "2003, after 13 years"] },
          {
            cells: ["Estimated cost", "About 9 billion US dollars, at 3 dollars per bp"],
            pyqExampleId: "c9d0650c-4ad7-4338-b88c-45d7fc02b2a0",
            noteAmber: "NCERT exercise: why the HGP is called a mega project.",
          },
          { cells: ["Books to store one cell's sequence", "3300"] },
          { cells: ["Genes it set out to identify", "About 20,000-25,000"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write any three goals of the HGP that are not about sequencing itself.",
        steps: [
          "Two goals are about finding the genes and the base sequence.",
          "The others deal with what happens to the data and its effects.",
        ],
        answer: "Store the information in databases; improve tools for data analysis; transfer technologies to other sectors; address the ethical, legal and social issues (any three)",
      },
      practiceSet: [
        { prompt: "In which year was the HGP launched?", answer: "1990" },
        { prompt: "Which new area of biology grew alongside the HGP?", answer: "Bioinformatics" },
        { prompt: "Expand ELSI.", answer: "Ethical, legal and social issues" },
      ],
      pyqExampleId: "f9ef9b96-b4b6-428c-a89f-9535d019cf17",
      traps: [
        {
          title: "Goal numbers differ from findings",
          body: "The goal was to identify about 20,000-25,000 genes in 3 billion bp. The finding was an estimated 30,000 genes in 3164.7 million bp. Options mix the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-methods",
      name: "Methods: ESTs, annotation, BAC and YAC",
      intuition:
        "You cannot read a chromosome end to end in one go. So the DNA was broken into random pieces, each piece copied many times in bacteria or yeast, sequenced, and the pieces lined up by their overlaps with computer help.",
      definition:
        "- Two major approaches: **Expressed Sequence Tags (ESTs)**, identifying all genes **expressed as RNA**; and **Sequence Annotation**, the blind approach of sequencing the **whole genome**, coding and non-coding, and later assigning functions to regions.\n" +
        "- The **total DNA** from a cell was converted into **random fragments** of relatively small size, because DNA is a very long polymer and very long pieces cannot be sequenced.\n" +
        "- Fragments were **cloned** in suitable hosts using specialised vectors, which amplified each fragment. Hosts: **bacteria and yeast**. Vectors: **BAC** (bacterial artificial chromosome) and **YAC** (yeast artificial chromosome).\n" +
        "- Fragments were sequenced by **automated DNA sequencers** based on **Frederick Sanger**'s method, then arranged by **overlapping regions** using specialised computer programs, annotated, and assigned to chromosomes.\n" +
        "- **Chromosome 1** was the **last** of the 24 human chromosomes (22 autosomes, X and Y) to be sequenced, in **May 2006**.\n" +
        "- Non-human model organisms sequenced: **bacteria, yeast, Caenorhabditis elegans** (a **free-living non-pathogenic nematode**), **Drosophila**, and plants **rice and Arabidopsis**.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["ESTs", "Identify all genes expressed as RNA"] },
          { cells: ["Sequence annotation", "Sequence the whole genome, then assign functions to regions"] },
          {
            cells: ["BAC", "Bacterial artificial chromosome; host bacteria"],
            pyqExampleId: "ffbd0e8c-731c-48c5-94d0-5a2290d76e2e",
            noteAmber: "Board 2024 MCQ asked what was commonly used as the vector for human genome sequencing.",
          },
          { cells: ["YAC", "Yeast artificial chromosome; host yeast"] },
          { cells: ["Sanger's method", "Basis of the automated DNA sequencers"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why was the human DNA broken into small random fragments and cloned before sequencing?",
        steps: [
          "DNA is a very long polymer and very long pieces cannot be sequenced.",
          "Cloning in a host amplifies each fragment so it can be sequenced with ease.",
        ],
        answer: "Long DNA cannot be sequenced in one piece; cloning the small fragments in bacteria or yeast amplifies each one for easy sequencing",
      },
      practiceSet: [
        { prompt: "Expand YAC.", answer: "Yeast artificial chromosome" },
        { prompt: "Name the two plants whose genomes were sequenced.", answer: "Rice and Arabidopsis" },
        { prompt: "Which human chromosome was sequenced last?", answer: "Chromosome 1, in May 2006" },
      ],
      pyqExampleId: "b04b4f67-078e-4fb8-b96a-17679a9c3a28",
      traps: [
        {
          title: "ESTs versus annotation",
          body: "ESTs look only at genes expressed as RNA. Sequence annotation sequences everything, coding and non-coding, and assigns function later.",
        },
        {
          title: "C. elegans is harmless",
          body: "NCERT calls it a free-living non-pathogenic nematode. Options call it parasitic or pathogenic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-features",
      name: "Salient features of the human genome",
      intuition:
        "The surprise was how little of the genome makes protein. Under two per cent codes; much of the rest is repeats whose job is not direct coding, and people differ at only about one base in a thousand.",
      definition:
        "- The human genome contains **3164.7 million bp**.\n" +
        "- The **average gene** has **3000 bases**; the largest known gene, **dystrophin**, has **2.4 million bases**.\n" +
        "- Total genes estimated at **30,000**, much lower than earlier estimates of 80,000 to 1,40,000. **99.9 per cent** of nucleotide bases are exactly the same in all humans.\n" +
        "- Functions are **unknown for over 50 per cent** of the discovered genes. **Less than 2 per cent** of the genome codes for proteins.\n" +
        "- **Repeated sequences** make up a very large portion of the genome. Repetitive sequences are repeated many times, sometimes hundreds to thousands of times; they are thought to have **no direct coding functions**, but they shed light on **chromosome structure, dynamics and evolution**.\n" +
        "- **Chromosome 1** has the **most genes (2968)**; the **Y** has the **fewest (231)**.\n" +
        "- About **1.4 million** locations of single-base DNA differences, **SNPs** (single nucleotide polymorphisms, 'snips'), have been identified. They promise to help locate disease-associated sequences and trace human history.",
      table: {
        columns: ["Feature", "Value"],
        rows: [
          { cells: ["Size of the genome", "3164.7 million bp"] },
          {
            cells: ["Average gene / largest gene", "3000 bases / dystrophin, 2.4 million bases"],
            pyqExampleId: "b46951df-025b-4a12-848d-c9e2341a5f62",
            noteAmber: "Board 2026: fill in the size of the average and the largest gene.",
          },
          { cells: ["Number of genes", "About 30,000"] },
          { cells: ["Share coding for protein", "Less than 2 per cent"] },
          { cells: ["Genes on chromosome 1 / on Y", "2968 / 231"] },
          { cells: ["SNP locations", "About 1.4 million"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two unrelated people are compared base by base. About what share of their bases will match, and what name is given to a single-base difference?",
        steps: [
          "The HGP found almost all bases are the same in all humans.",
          "A single-base difference between people is a single nucleotide polymorphism.",
        ],
        answer: "About 99.9 per cent match; a single-base difference is an SNP",
      },
      practiceSet: [
        { prompt: "What fraction of the genome codes for proteins?", answer: "Less than 2 per cent" },
        { prompt: "For what share of the discovered genes are functions unknown?", answer: "Over 50 per cent" },
        { prompt: "What do repetitive sequences shed light on?", answer: "Chromosome structure, dynamics and evolution" },
      ],
      pyqExampleId: "77069451-57e3-4ce8-afb6-bd15e3a4496a",
      traps: [
        {
          title: "Y has the fewest, not X",
          body: "Chromosome 1 has the most genes and the Y chromosome the fewest. X is a distractor.",
        },
        {
          title: "Two different reasons about repeats",
          body: "Repeats make up a large portion of the genome, and they have no direct coding function. Both are true, but one does not explain the other; assertion-reason items test this.",
        },
        {
          title: "Average gene in thousands, largest in millions",
          body: "The average gene is 3000 bases; dystrophin is 2.4 million bases. Options swap the orders of magnitude.",
        },
      ],
    },
  ],
};
