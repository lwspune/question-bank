import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project and DNA Fingerprinting",
  title: "Human Genome Project and DNA Fingerprinting",
  oneLineDefinition:
    "What the Human Genome Project set out to do, how it sequenced DNA, the salient features of the human genome, and the steps by which DNA fingerprinting compares two people.",
  whyItMatters:
    "This page has 5 of the chapter's 17 questions, three of them from 2026. Four are on the Human Genome Project (its findings, which statement is true, whose method sequenced the DNA, which other genomes were sequenced) and one orders the steps of DNA fingerprinting.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbmb-hgp",
      name: "The Human Genome Project",
      intuition:
        "The Human Genome Project read the whole sequence of human DNA, a 13-year international effort completed in 2003. CUET asks for its method and, above all, for its salient features: a handful of numbers that describe the human genome.",
      definition:
        "- Two approaches: **Expressed Sequence Tags** (ESTs: identify the genes that are expressed as RNA) and **sequence annotation** (sequence the whole genome, then assign functions).\n" +
        "- DNA was broken into fragments, cloned in hosts using vectors (**BAC**, bacterial artificial chromosomes, and **YAC**, yeast artificial chromosomes), and sequenced by **automated DNA sequencers**.\n" +
        "- **Salient features**: the genome has **3164.7 million bp**; the average gene has **3000 bases** (the largest, dystrophin, 2.4 million); about **30,000 genes**; **99.9%** of bases are the same in all people; functions are unknown for **over 50%** of the genes; **less than 2%** of the genome codes for proteins; repeated sequences make up a large part; **chromosome 1 has the most genes (2968) and Y the fewest (231)**; about 1.4 million SNPs.\n" +
        "- Other genomes sequenced: bacteria, yeast, *Caenorhabditis elegans* (a free-living nematode), *Drosophila*, and plants such as rice and *Arabidopsis*.",
      table: {
        columns: ["Feature", "Value"],
        rows: [
          { cells: ["Size of the genome", "3164.7 million bp"] },
          { cells: ["Average gene", "3000 bases"] },
          { cells: ["Number of genes", "About 30,000"] },
          { cells: ["Genes of unknown function", "Over 50%"] },
          { cells: ["Share coding for proteins", "Less than 2%"] },
          { cells: ["Most genes / fewest genes", "Chromosome 1 / chromosome Y"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which vectors were used to clone the DNA fragments in the Human Genome Project?",
        steps: ["Large inserts need large vectors: artificial chromosomes of bacteria and yeast."],
        answer: "BAC and YAC",
      },
      practiceSet: [
        { prompt: "About how many genes does the human genome have?", answer: "About 30,000" },
        { prompt: "Which chromosome has the fewest genes?", answer: "Y" },
        { prompt: "What share of the human genome codes for proteins?", answer: "Less than 2%" },
      ],
      pyqExampleId: "7b8bfcad-5234-4c52-96d5-29f086152e45",
      traps: [
        {
          title: "3000 bases per gene, 30,000 genes",
          body: "The two numbers differ by a factor of ten and are easy to swap. The average gene is 3000 bases long; the genome has about 30,000 genes.",
        },
        {
          title: "Chromosome 1 has the most genes",
          body: "Chromosome 1 carries the most genes and Y the fewest. An option that reverses them is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmb-fingerprinting",
      name: "DNA fingerprinting",
      intuition:
        "Almost all of our DNA is the same in everyone, so DNA fingerprinting looks only at stretches that vary a lot between people: short sequences repeated a different number of times in different individuals. Cutting the DNA and sorting the pieces by size gives a band pattern unique to each person, and half of a child's bands come from each parent.",
      definition:
        "- It compares **repetitive DNA**, especially **VNTRs** (variable number of tandem repeats), which form satellite DNA. Their copy number differs from person to person.\n" +
        "- Developed by **Alec Jeffreys**; the method is **Southern blotting** with a labelled VNTR probe.\n" +
        "- **Steps**: (1) isolate the DNA; (2) digest it with restriction endonucleases; (3) separate the fragments by gel electrophoresis; (4) transfer (blot) them to a synthetic membrane such as nitrocellulose or nylon; (5) hybridise with a labelled VNTR probe; (6) detect the hybridised fragments by autoradiography.\n" +
        "- Uses: forensic science, paternity disputes, studying population and genetic diversity.\n" +
        "- A small amount of DNA can be amplified first by PCR.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Isolation", "DNA extracted from cells"] },
          { cells: ["Digestion", "Restriction endonucleases cut it"] },
          { cells: ["Electrophoresis", "Fragments separated by size"] },
          { cells: ["Blotting", "Fragments moved to a membrane"] },
          { cells: ["Hybridisation", "Labelled VNTR probe binds"] },
          { cells: ["Autoradiography", "Band pattern seen on film"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a paternity test, how would the child's bands relate to the parents'?",
        steps: ["The child inherits one set of chromosomes from each parent."],
        answer: "Each band of the child matches a band of the mother or of the father",
      },
      practiceSet: [
        { prompt: "Who developed DNA fingerprinting?", answer: "Alec Jeffreys" },
        { prompt: "What does VNTR stand for?", answer: "Variable number of tandem repeats" },
        { prompt: "Which technique transfers DNA fragments to a membrane?", answer: "Southern blotting" },
      ],
      pyqExampleId: "fc3a6f06-62b5-420e-96b2-a42302631b76",
      traps: [
        {
          title: "Repeats, not genes",
          body: "99.9% of the bases are the same in everyone, so genes tell people apart poorly. Fingerprinting compares VNTRs, repetitive DNA whose copy number varies from person to person.",
        },
        {
          title: "Southern blotting is for DNA",
          body: "Southern blotting transfers DNA fragments. Northern blotting is for RNA and Western blotting for proteins.",
        },
      ],
    },
  ],
};
