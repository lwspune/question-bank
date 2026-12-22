import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting: VNTRs, the Probe and the Seven Steps",
  oneLineDefinition:
    "How every person's DNA can be told apart by its VNTRs, what a DNA probe is made of, the seven steps from isolating DNA to the X-ray film, and where the technique is used.",
  whyItMatters:
    "Nine questions, all from the 2026 shifts. Four test VNTRs and the probe (what VNTRs are, that the test looks for differences, what the probe is and how it is labelled), four test the steps (which one moves DNA to the positive pole, what autoradiography does, which rDNA tool is not used, and fragments of unequal length), and one sets its uses against those of genomics.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-vntr-probe",
      name: "VNTRs and the DNA probe",
      intuition:
        "About 99.9% of DNA is the same in everyone. The difference lies in short stretches repeated again and again, where the number of repeats varies from person to person. A probe is a labelled piece of single stranded DNA that sticks only to those repeats and so lights them up.",
      definition:
        "- DNA fingerprinting (DNA profiling) identifies a person by restriction analysis of their DNA. It was first given by **Dr Alec Jeffreys (1984)**.\n" +
        "- About **99.9%** of the nucleotide sequence is the same in all persons.\n" +
        "- Every person has unusual sequences of **20 to 100 base pairs** repeated several times: **Variable Number of Tandem Repeats (VNTRs)**.\n" +
        "- The **length of the VNTR regions differs** in each individual; this is the key to DNA profiling. The test looks for **differences**, not similarities.\n" +
        "- **DNA probe:** a **known sequence of single stranded DNA**, obtained **from organisms or prepared by cDNA preparation**, and **labelled with radioactive isotopes**. It is added to the nitrocellulose filter paper and pairs with its complementary VNTR.\n" +
        "- **Dr Lalji Singh**, the father of DNA fingerprinting in India, made a probe from the banded krait snake (BKM DNA) and set up the **CDFD** (Centre for DNA Fingerprinting and Diagnostics) in Hyderabad.",
      table: {
        columns: ["Term", "Fact"],
        rows: [
          { cells: ["VNTR", "Repeated sequence of 20 to 100 bp"], pyqExampleId: "f2a3abfe-754f-4708-adf1-5e2f728c8978" },
          { cells: ["Basis of the test", "VNTR length differs between persons"], pyqExampleId: "245f73e9-eeaf-478d-ac4d-9bd445fd0b66" },
          { cells: ["Probe made of", "Known single stranded DNA"] },
          { cells: ["Probe obtained from", "Organisms, or cDNA preparation"], pyqExampleId: "ae425cad-31b3-4b5f-a617-19333de49b52" },
          { cells: ["Probe labelled with", "Radioactive isotopes"] },
          { cells: ["Technique first given by", "Dr Alec Jeffreys, 1984"] },
        ],
      },
      pyqExampleId: "a9cdd0a2-58a6-4761-9b73-7ffa20b06da2",
      selfCheckExample: {
        prompt: "Two brothers who are not twins give blood samples. Will their VNTR band patterns be identical? Why?",
        steps: [
          "Each brother gets a different mix of genes from the two parents.",
          "So the number of repeats, and the length of each VNTR region, differs between them.",
        ],
        answer: "No. Their patterns will share bands with the parents but will not be identical.",
      },
      practiceSet: [
        { prompt: "What is the full form of VNTR?", answer: "Variable Number of Tandem Repeats" },
        { prompt: "Who first gave the technique of DNA fingerprinting, and when?", answer: "Dr Alec Jeffreys, 1984" },
        { prompt: "About what percentage of the nucleotide sequence is the same in all persons?", answer: "About 99.9%" },
        { prompt: "Who is called the father of DNA fingerprinting in India?", answer: "Dr Lalji Singh" },
      ],
      traps: [
        {
          title: "Differences, not similarities",
          body: "DNA fingerprinting works because VNTRs **differ** between people. A statement that it identifies **similarities** in VNTRs is false, even though everything else in it sounds right.",
        },
        {
          title: "Single stranded, known, radioactive",
          body: "The probe is **single stranded** (so it can pair), of **known** sequence (so you know what it finds) and **radioactive** (so the film can see it). An option with double stranded, unknown or nitrocellulose as the label is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-fingerprint-steps",
      name: "The seven steps of DNA fingerprinting",
      visualizationSlug: "imat-gel-electrophoresis",
      intuition:
        "Get the DNA, chop it, sort the pieces by size in a gel, copy the pattern onto paper, let the radioactive probe stick to the matching pieces, and photograph the paper on X-ray film. The pattern of dark bands is the fingerprint.",
      definition:
        "**Steps, in order:**\n" +
        "- **Isolation of DNA:** a small amount of blood, hair roots or skin is enough.\n" +
        "- **Restriction digestion:** restriction enzymes cut the DNA into fragments of **variable lengths** (Restriction Fragment Length Polymorphism, **RFLP**).\n" +
        "- **Gel electrophoresis:** on **agarose gel**, the **negatively charged** fragments move to the **positive pole**, by length, forming bands. Alkali splits dsDNA into ssDNA.\n" +
        "- **Southern blotting** (E. Southern): the fragments are transferred to a **nylon or nitrocellulose** membrane.\n" +
        "- **Selection of DNA probe:** a radioactive, known single stranded probe.\n" +
        "- **Hybridisation:** the probe pairs with complementary host DNA on the filter; unbound probe is washed off.\n" +
        "- **Photography (autoradiography):** the filter is exposed to **X-ray film**, which shows the **hybridised fragments**.\n\n" +
        "Unlike rDNA technology, fingerprinting **does not clone** DNA in **plasmid vectors**. It shares the restriction enzymes, gel electrophoresis and isolated DNA.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Isolation", "DNA recovered from a small tissue sample"] },
          { cells: ["Restriction digestion", "Fragments of different lengths (RFLP)"] },
          { cells: ["Gel electrophoresis", "Negative fragments move to the positive pole"], pyqExampleId: "316c11e8-326f-4470-a099-8985022cbd14" },
          { cells: ["Southern blotting", "Transfer to nitrocellulose or nylon"] },
          { cells: ["Hybridisation", "Radioactive probe pairs with VNTRs"] },
          { cells: ["Autoradiography", "X-ray film detects the hybridised fragments"], pyqExampleId: "f7677cb5-c976-49e8-891d-66db4518fee4" },
          { cells: ["Not used", "Cloning vector plasmids"], pyqExampleId: "0f55d6d9-eb04-48e0-8bf2-41b23a699783" },
        ],
      },
      pyqExampleId: "fafb5d04-5dc9-41a9-b61d-d3e864d5ba75",
      selfCheckExample: {
        prompt: "In a gel, fragment X travelled further from the wells than fragment Y. Which fragment is shorter, and towards which pole did both move?",
        steps: [
          "DNA is negatively charged, so both moved to the positive pole.",
          "Shorter fragments slip through the gel faster and travel further.",
        ],
        answer: "X is shorter; both moved towards the positive pole (anode).",
      },
      practiceSet: [
        { prompt: "Who developed the technique of transferring DNA fragments from a gel to a membrane?", answer: "E. Southern (Southern blotting)" },
        { prompt: "On which gel are the DNA fragments separated?", answer: "Agarose gel" },
        { prompt: "What is the full form of RFLP?", answer: "Restriction Fragment Length Polymorphism" },
        { prompt: "Which step comes just after Southern blotting and the choice of probe?", answer: "Hybridisation" },
      ],
      traps: [
        {
          title: "Variable lengths, never equal",
          body: "Restriction enzymes cut at fixed sequences, but since VNTRs differ in length the fragments come out **unequal**. A statement saying equal lengths is false.",
        },
        {
          title: "Towards the positive pole",
          body: "DNA is an acid with negative phosphate groups, so it moves to the **positive pole**. That movement happens in **gel electrophoresis**, not in blotting or autoradiography.",
        },
        {
          title: "No plasmid cloning",
          body: "A hurried student thinks every DNA technique uses plasmids. Fingerprinting reads the person's own DNA directly; **cloning vector plasmids** are the one rDNA tool it does not use.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-fingerprint-uses",
      name: "Uses of DNA fingerprinting against uses of genomics",
      intuition:
        "Fingerprinting answers who: whose blood, whose child, which animal's parent. Genomics answers how: how genes work and how to change crops, microbes and medicines. Sort each use by asking which of the two questions it answers.",
      definition:
        "**Uses of DNA fingerprinting:**\n" +
        "- **Forensic science:** solving rape and complicated murder cases.\n" +
        "- **Disputed parentage:** finding the biological father, mother or both of a child.\n" +
        "- **Pedigree analysis** in **cats, dogs, horses and humans**.\n\n" +
        "**Uses of genomics** (from the genomics page): transgenic crops in agriculture, new genes in microbes for enzymes and biofuels, genetic markers for forensics, gene therapy.\n\n" +
        "Forensics appears in both lists: fingerprinting matches a sample to a person, and genomics supplies the genetic markers.",
      table: {
        columns: ["Use", "Belongs to"],
        rows: [
          { cells: ["Pedigree analysis of cats, dogs, horses, humans", "DNA fingerprinting"] },
          { cells: ["Settling disputed parentage", "DNA fingerprinting"] },
          { cells: ["Rape and murder cases", "DNA fingerprinting"] },
          { cells: ["Transgenic crops", "Genomics"] },
          { cells: ["New genes in microbes for enzymes and biofuels", "Genomics"] },
          { cells: ["Genetic markers for forensic analysis", "Genomics"] },
        ],
      },
      pyqExampleId: "63926f2d-926f-4dd8-811a-0514e326c6cb",
      selfCheckExample: {
        prompt: "A court must decide which of two men is a child's biological father. Is this a use of DNA fingerprinting or of genomics?",
        steps: [
          "The question is who the father is, a matter of identity.",
          "Matching a child's bands with a parent's is the parentage use of DNA fingerprinting.",
        ],
        answer: "DNA fingerprinting.",
      },
      practiceSet: [
        { prompt: "Which use of DNA fingerprinting finds the biological mother or father of a child?", answer: "Settling disputed parentage" },
        { prompt: "Name one use of DNA fingerprinting in forensic science.", answer: "Solving rape or complicated murder cases" },
        { prompt: "Treating a genetic disorder by gene therapy is an application of which field?", answer: "Genomics" },
        { prompt: "Matching a blood stain at a crime scene to a suspect is a use of DNA fingerprinting or of genomics?", answer: "DNA fingerprinting" },
      ],
      traps: [
        {
          title: "Pedigree belongs to fingerprinting",
          body: "In a \"NOT an application of genomics\" item, a hurried student strikes out the forensic markers. Genetic markers for forensics **are** a genomics use; **pedigree analysis of cats, dogs, horses and humans** is the fingerprinting use.",
        },
      ],
    },
  ],
};
