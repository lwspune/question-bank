import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting: Satellite DNA and VNTRs",
  oneLineDefinition:
    "DNA fingerprinting compares the repetitive, non-coding satellite DNA of individuals, whose number of repeats varies from person to person, to identify a person or settle parentage.",
  whyItMatters:
    "1 question on this page, a two-mark short answer in 2025: two differences between c-DNA and s-DNA (satellite DNA). Set out a 'difference' answer as a two-column table with matching points on each side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-satellite",
      name: "Satellite DNA, polymorphism and the fingerprinting steps",
      intuition:
        "Most of two people's DNA is the same, so reading all of it to tell them apart is wasteful. Short stretches repeated many times vary a lot in their number of repeats between people. Counting those repeats is a quick barcode for each person.",
      definition:
        "- **Repetitive DNA** has a small stretch repeated many times. In density gradient centrifugation the bulk DNA forms a major peak; the small peaks are **satellite DNA**.\n" +
        "- Satellite DNA is grouped by base composition (A:T rich or G:C rich), length and number of repeats into **micro-satellites**, **mini-satellites** and others. It normally does **not code for protein**, but makes up a large part of the genome.\n" +
        "- It shows a high degree of **polymorphism**: an inheritable variant at a locus is a DNA polymorphism when it occurs in the population at a **frequency above 0.01**. Polymorphism arises by mutation, and is commoner in non-coding DNA.\n" +
        "- DNA from every tissue of a person (blood, hair follicle, skin, bone, saliva, sperm) shows the **same** pattern, so it is used in **forensics**; the pattern is inherited, so it settles **paternity**.\n" +
        "- **Alec Jeffreys** developed the technique, using as probe a satellite DNA called **VNTR** (Variable Number of Tandem Repeats), a **mini-satellite** of 0.1 to 20 kb.\n" +
        "- Steps: (i) **isolate DNA**; (ii) **digest** it with **restriction endonucleases**; (iii) separate the fragments by **electrophoresis**; (iv) **blot** them onto a nylon or nitrocellulose membrane (**Southern blotting**); (v) **hybridise** with a labelled VNTR probe; (vi) detect the bands by **autoradiography**.\n" +
        "- **PCR** now lets a single cell's DNA be enough to begin.\n" +
        "- **cDNA** (complementary DNA) is a different thing: it is made from an mRNA template by **reverse transcriptase**, so it carries the coding sequence (exons) of an expressed gene.",
      table: {
        columns: ["Point", "cDNA", "Satellite DNA"],
        rows: [
          { cells: ["Origin", "Made from an mRNA template by reverse transcriptase", "Occurs naturally in the genome"] },
          { cells: ["Sequence", "The exons of an expressed gene, with no introns", "A short stretch repeated many times"] },
          { cells: ["Coding", "Codes for a protein", "Normally codes for no protein"] },
          { cells: ["Use", "Cloning and expressing a gene", "DNA fingerprinting, forensics and paternity tests"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a VNTR probe give a different band pattern for two brothers but share bands between each brother and his father?",
        steps: [
          "The number of repeats in a VNTR varies between individuals, so the fragment sizes differ, and so do the bands.",
          "The pattern is inherited, so each son's bands come partly from the father and partly from the mother, in a different mix for each son.",
        ],
        answer: "VNTR repeat numbers vary between people, but they are inherited, so a son shares some bands with each parent",
      },
      practiceSet: [
        { prompt: "Who developed DNA fingerprinting?", answer: "Alec Jeffreys" },
        { prompt: "What does VNTR stand for?", answer: "Variable Number of Tandem Repeats" },
        { prompt: "Which technique transfers DNA fragments from a gel to a membrane?", answer: "Southern blotting" },
      ],
      pyqExampleId: "d87b04ef-7347-4f6f-8277-2e33194f665f",
      traps: [
        {
          title: "Satellite DNA does not code",
          body: "Satellite DNA is non-coding, yet it is the basis of fingerprinting because it varies so much. Writing that it codes for proteins reverses the point.",
        },
        {
          title: "A difference answer needs both sides",
          body: "Each point must say what cDNA is AND what satellite DNA is on that same feature. One side alone earns half the mark.",
        },
      ],
    },
  ],
};
