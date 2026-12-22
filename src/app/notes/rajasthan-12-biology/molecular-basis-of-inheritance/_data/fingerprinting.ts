import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting: Polymorphism, VNTRs and the Steps",
  oneLineDefinition:
    "DNA fingerprinting compares repetitive DNA, whose number of repeats differs from person to person, by cutting DNA, separating the pieces, blotting them and probing with labelled VNTR to give a band pattern unique to each individual.",
  whyItMatters:
    "1 Rajasthan Board question, from the 2020 paper on the old syllabus: explain restriction fragment length polymorphism (RFLP) and give one use. The present NCERT book teaches the same idea under DNA polymorphism and DNA fingerprinting, so learn the fingerprinting steps first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-satellite",
      name: "Repetitive DNA, polymorphism and the fingerprinting steps",
      intuition:
        "Most human DNA is the same in everyone, so comparing it tells nothing. But some short stretches are repeated many times over, and the number of repeats varies between people. Cut the DNA, sort the pieces by size, and each person's repeat lengths show up as their own ladder of bands.",
      definition:
        "- **Repetitive DNA**: stretches where a short sequence is repeated many times. In density gradient centrifugation it separates from the bulk DNA as small peaks called **satellite DNA** (micro-satellites, mini-satellites and so on). It does not code for protein but forms a large part of the genome.\n" +
        "- **DNA polymorphism**: a variation at a locus counts as a polymorphism when more than one allele occurs in the population at a frequency above **0.01**. It arises from **mutations**, and is more likely in non-coding DNA, where a change does not harm the ability to have offspring.\n" +
        "- **Alec Jeffreys** developed the technique, using a satellite DNA called **VNTR (Variable Number of Tandem Repeats)**, a **mini-satellite**, as the probe. VNTRs vary in size from **0.1 to 20 kb**.\n" +
        "- **Steps** (Southern blot hybridisation): (i) isolate DNA; (ii) cut it with **restriction endonucleases**; (iii) separate the fragments by **electrophoresis**; (iv) **blot** them onto a nitrocellulose or nylon membrane; (v) **hybridise** with a labelled VNTR probe; (vi) detect the bands by **autoradiography**.\n" +
        "- The band pattern is the same for every tissue of one person and differs between people, **except identical (monozygotic) twins**. **PCR** now lets DNA from a **single cell** be enough.\n" +
        "- **Uses**: forensic identification, **paternity testing** in disputes, and studying **population and genetic diversity**.\n" +
        "- **RFLP (2020, old syllabus)**: when the DNA of different people is cut with the same restriction enzyme, the fragments come out of different lengths because the people differ at the enzyme's cutting sites. The present NCERT book does not use the term; it mentions polymorphism of restriction sites only once, as a tool for mapping the human genome.",
      table: {
        columns: ["Step", "What is done", "Tool or material"],
        rows: [
          { cells: ["1. Isolation", "DNA taken out of the sample", "Blood, hair follicle, skin, saliva and so on"] },
          { cells: ["2. Digestion", "DNA cut into fragments", "Restriction endonucleases"] },
          { cells: ["3. Separation", "Fragments sorted by size", "Gel electrophoresis"] },
          { cells: ["4. Blotting", "Fragments moved to a membrane", "Nitrocellulose or nylon"] },
          { cells: ["5. Hybridisation", "Probe pairs with matching fragments", "Labelled VNTR probe"] },
          { cells: ["6. Detection", "Bands made visible", "Autoradiography"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do identical twins give the same DNA fingerprint while ordinary brothers do not?",
        steps: [
          "The band pattern depends on how many repeats each VNTR carries on each chromosome.",
          "Identical twins come from one zygote, so they carry the same DNA and the same repeat numbers.",
          "Ordinary brothers each get a different mix of the parents' chromosomes, so their repeat numbers differ.",
        ],
        answer: "Identical twins have the same DNA, so the same VNTR copy numbers; other siblings do not",
      },
      practiceSet: [
        { prompt: "Expand VNTR.", answer: "Variable Number of Tandem Repeats" },
        { prompt: "How are the hybridised DNA fragments detected in fingerprinting?", answer: "By autoradiography" },
        { prompt: "Who first developed DNA fingerprinting?", answer: "Alec Jeffreys" },
      ],
      pyqExampleId: "386a8830-0c6b-4f4d-9886-a009654f34cb",
      traps: [
        {
          title: "The repeats, not the genes, differ",
          body: "99.9 per cent of bases are the same in all people. Fingerprinting works on the non-coding repetitive DNA, whose copy number varies, not on the coding genes.",
        },
        {
          title: "Keep the six steps in order",
          body: "Digestion comes before electrophoresis, and blotting before hybridisation. A steps answer with blotting placed before separation shows the method was not understood.",
        },
        {
          title: "Name one use clearly",
          body: "'One use' wants a specific use: identifying a criminal from a sample at a crime scene, or settling a disputed parentage. 'Used in science' earns nothing.",
        },
      ],
    },
  ],
};
