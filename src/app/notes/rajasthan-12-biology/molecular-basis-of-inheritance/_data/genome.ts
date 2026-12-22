import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project: Goals and Salient Features",
  oneLineDefinition:
    "The Human Genome Project was a 13-year effort, completed in 2003, to sequence all the base pairs of human DNA; its salient features include 3164.7 million bp, about 30,000 genes and less than 2 per cent of the genome coding for protein.",
  whyItMatters:
    "1 Rajasthan Board question, a 2026 written OR that paired one salient feature of the Human Genome Project with a labelled diagram of tRNA, the adapter molecule. Learn the features as numbers you can quote; the tRNA diagram is taught on the Genetic Code page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-hgpfacts",
      name: "Goals, methods and salient features of the HGP",
      intuition:
        "Reading every letter of human DNA was too big for any one lab, so it was cut into pieces, copied in bacteria and yeast, read by machines and joined back by computers. What came out surprised people: far fewer genes than expected, and most of the DNA not coding for protein at all.",
      definition:
        "- The HGP was a **13-year project** led by the U.S. Department of Energy and the National Institutes of Health, with the **Wellcome Trust (U.K.)** as a major partner. It was **completed in 2003**.\n" +
        "- **Goals** included: identify all the roughly **20,000 to 25,000 genes**; find the sequence of the **3 billion** base pairs; store the information in **databases**; improve tools for data analysis; pass the technology to other sectors; and address the **ethical, legal and social issues (ELSI)**.\n" +
        "- **Two approaches**: finding the genes that are expressed as RNA (**Expressed Sequence Tags, ESTs**), and sequencing the whole set of DNA and then assigning functions (**sequence annotation**).\n" +
        "- DNA pieces were cloned in bacteria and yeast using **BAC** and **YAC** vectors, and read by automated sequencers based on **Frederick Sanger**'s method.\n" +
        "- **Salient features**: (i) **3164.7 million bp**; (ii) an average gene has **3000 bases**, the largest known being **dystrophin** at **2.4 million bases**; (iii) about **30,000 genes**, far fewer than the earlier guesses; **99.9 per cent** of bases are the same in all people; (iv) functions are unknown for **over half** the genes found; (v) **less than 2 per cent** of the genome codes for proteins; (vi) **repeated sequences** make up a large part and have no direct coding role; (vii) **chromosome 1** has the most genes (**2968**) and the **Y** the fewest (**231**); (viii) about **1.4 million SNPs** (single-base differences) have been found.",
      table: {
        columns: ["Salient feature", "Value"],
        rows: [
          { cells: ["Total size of the human genome", "3164.7 million bp"] },
          { cells: ["Estimated number of genes", "About 30,000"] },
          { cells: ["Average gene size", "3000 bases"] },
          { cells: ["Largest known gene", "Dystrophin, 2.4 million bases"] },
          { cells: ["Bases identical in all people", "99.9 per cent"] },
          { cells: ["Share of the genome coding for protein", "Less than 2 per cent"] },
          { cells: ["Chromosome with most genes", "Chromosome 1 (2968)"] },
          { cells: ["Chromosome with fewest genes", "Y (231)"] },
          { cells: ["Single-base differences (SNPs)", "About 1.4 million locations"] },
        ],
      },
      selfCheckExample: {
        prompt: "The average human gene has 3000 bases and dystrophin has 2.4 million. How many times longer than the average gene is dystrophin?",
        steps: [
          "Divide the two lengths: \\(2.4 \\times 10^{6} \\div 3000\\).",
          "\\(2\\,400\\,000 \\div 3000 = 800\\).",
        ],
        answer: "About 800 times longer",
      },
      practiceSet: [
        { prompt: "Which human chromosome carries the fewest genes?", answer: "The Y chromosome (231 genes)" },
        { prompt: "What does SNP stand for?", answer: "Single nucleotide polymorphism" },
        { prompt: "Name the two vectors used to clone DNA pieces in the HGP.", answer: "BAC (bacterial artificial chromosome) and YAC (yeast artificial chromosome)" },
      ],
      pyqExampleId: "76505484-9b90-4a1f-a25d-580370d1567e",
      traps: [
        {
          title: "30,000 genes, not 80,000",
          body: "Earlier estimates ran from 80,000 to 1,40,000 genes. The HGP figure is about 30,000. Quoting the old range as a feature is wrong.",
        },
        {
          title: "Less than 2 per cent codes for protein",
          body: "Do not confuse the 2 per cent of DNA that codes for protein with the 99.9 per cent of bases that are the same in everyone. Write each number with what it measures.",
        },
        {
          title: "A paired question needs both halves",
          body: "The 2026 question asked one HGP feature and a tRNA diagram together. Give one clear feature with its number, then a labelled clover-leaf with the anticodon loop and the amino acid acceptor end.",
        },
      ],
    },
  ],
};
