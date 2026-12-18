import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project",
  oneLineDefinition:
    "The Human Genome Project (1990 to 2003) sequenced about 3 billion base pairs of human DNA using ESTs and sequence annotation, BAC and YAC vectors and Sanger's method, and found about 30,000 genes; bioinformatics grew with it.",
  whyItMatters:
    "10 UP Board questions, seven of them in 2024. The salient features of the human genome are asked three times, bioinformatics four times, and the goals, applications and challenges of the Human Genome Project fill the rest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbmb-hgp",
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
      pyqExampleId: "8df5e37f-e012-4706-9b05-9b0f4135f1dc",
      traps: [
        {
          title: "Goal numbers differ from findings",
          body: "The goal was to identify about 20,000-25,000 genes in 3 billion bp. The finding was an estimated 30,000 genes in 3164.7 million bp. Options mix the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbmb-methods",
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
      pyqExampleId: "b89c5900-df42-40ec-b1d9-ae8187f619e4",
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
      slug: "upbmb-features",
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
      pyqExampleId: "ceb5d3b4-2392-4ea8-935c-d5d6c6391b68",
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
    {
      kind: "reference" as const,
      slug: "upbmb-bioinformatics",
      name: "Bioinformatics: computers for biological data",
      intuition:
        "Sequencing a genome gives billions of letters. No person can read, store or compare that by hand, so biology borrowed computers. Bioinformatics is the field that stores these sequences in databases and writes the programs that search and compare them.",
      definition:
        "- **Bioinformatics** is the use of **computers and information technology** to **store, retrieve and analyse biological data**, mainly DNA and protein sequences.\n" +
        "- It grew with the **Human Genome Project**, whose huge data needed high-speed computers.\n" +
        "- Sequences are kept in public **databases** (for example GenBank) and compared with programs that search for similar sequences.\n" +
        "- Uses: finding **genes** and their functions in a sequenced genome (annotation), comparing genomes to trace **evolutionary relationships**, predicting **protein structure**, and helping in **drug design**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["What it is", "Computers and IT applied to biological data"] },
          { cells: ["Data handled", "DNA and protein sequences"] },
          { cells: ["Grew with", "The Human Genome Project"] },
          { cells: ["Uses", "Gene finding, genome comparison, protein structure, drug design"] },
        ],
      },
      selfCheckExample: {
        prompt: "A new gene is sequenced from a plant. How can bioinformatics suggest what the gene does without any laboratory test?",
        steps: [
          "The new sequence is compared, by a computer program, with the sequences already stored in databases.",
          "If it closely matches a gene whose function is known, the new gene probably does a similar job.",
        ],
        answer: "By comparing its sequence with known sequences in databases; a close match suggests a similar function",
      },
      practiceSet: [
        { prompt: "Which project gave the biggest push to bioinformatics?", answer: "The Human Genome Project" },
        { prompt: "Name one database of DNA sequences.", answer: "GenBank" },
        { prompt: "Give two uses of bioinformatics.", answer: "Any two: finding genes, comparing genomes, predicting protein structure, drug design" },
      ],
      pyqExampleId: "95427205-6087-487e-82aa-b7ba796aaa21",
      traps: [
        {
          title: "Bioinformatics analyses data, it does not sequence",
          body: "Sequencing machines read the DNA. Bioinformatics is the computer work of storing, comparing and interpreting the sequences afterwards.",
        },
        {
          title: "Not the same as biotechnology",
          body: "Biotechnology changes organisms or uses them to make products. Bioinformatics handles biological information with computers.",
        },
      ],
    },
  ],
};
