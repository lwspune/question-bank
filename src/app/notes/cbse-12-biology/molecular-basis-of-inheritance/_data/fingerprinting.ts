import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting",
  oneLineDefinition:
    "DNA fingerprinting compares the highly polymorphic repetitive DNA (VNTRs) of individuals by Southern blot hybridisation; the band pattern is unique to each person except identical twins.",
  whyItMatters:
    "11 questions, 8 of them from board papers: three in 2023, two in 2024, two in 2025 and one in 2026. The board asks you to name and describe the steps of the technique, to read DNA profiles and pick the parents of a child, to explain satellite DNA and polymorphism, and to say why a single drop of blood is enough.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-repetitive",
      name: "Repetitive DNA, satellite DNA and polymorphism",
      intuition:
        "Humans share 99.9 per cent of their bases, so sequencing everyone would be slow and costly. Instead, look only at the stretches where a short piece of DNA is repeated a different number of times in different people.",
      definition:
        "- **Repetitive DNA**: specific regions where a small stretch of DNA is **repeated many times**. They are separated from bulk genomic DNA by **density gradient centrifugation**: the bulk DNA forms a **major peak**, the other small peaks are **satellite DNA**.\n" +
        "- Satellite DNA is classified by **base composition** (A:T rich or G:C rich), **length of segment** and **number of repetitive units** into **micro-satellites, mini-satellites** and so on.\n" +
        "- These sequences normally **do not code for any proteins**, but they form a **large portion** of the human genome, and they show a **high degree of polymorphism**: the basis of DNA fingerprinting.\n" +
        "- DNA from every tissue of a person (blood, hair follicle, skin, bone, saliva, sperm) shows the **same polymorphism**, so it is useful in **forensics**. Polymorphisms are **inheritable** from parents to children, so fingerprinting is the basis of **paternity testing**.\n" +
        "- **Polymorphism** (variation at genetic level) arises by **mutation**. An allelic variation is called a DNA polymorphism if more than one variant at a locus occurs in the population with a **frequency greater than 0.01**.\n" +
        "- Such variation is more likely in **non-coding** DNA, where mutations may not affect reproductive ability; they accumulate generation after generation.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Repetitive DNA", "A small stretch of DNA repeated many times"] },
          {
            cells: ["Satellite DNA", "The small peaks apart from the bulk DNA peak in density gradient centrifugation"],
            pyqExampleId: "13ee8833-6d1e-45dc-b4d4-32d0274b9de3",
            noteAmber: "NCERT exercise: repetitive DNA versus satellite DNA.",
          },
          { cells: ["Mini-satellite", "A class of satellite DNA; VNTR belongs to it"] },
          { cells: ["DNA polymorphism", "A variant at a locus occurring at frequency above 0.01"] },
        ],
      },
      selfCheckExample: {
        prompt: "A blood stain and a hair root from the same suspect are fingerprinted. Should the band patterns match? Why?",
        steps: [
          "Every tissue of one person carries the same DNA.",
          "So the polymorphism in the repetitive DNA is the same in blood and hair.",
        ],
        answer: "Yes: DNA from every tissue of an individual shows the same polymorphism",
      },
      practiceSet: [
        { prompt: "What do satellite DNA sequences normally code for?", answer: "No proteins" },
        { prompt: "What causes DNA polymorphism?", answer: "Mutation" },
        { prompt: "Name two classes of satellite DNA.", answer: "Micro-satellites and mini-satellites" },
      ],
      pyqExampleId: "921b3e24-325c-4970-8dd1-d139e7201f24",
      traps: [
        {
          title: "Satellite DNA does not code",
          body: "Satellite DNA is non-coding. Options that describe it as coding repetitive DNA are wrong.",
        },
        {
          title: "Satellite is a kind of repetitive DNA",
          body: "All satellite DNA is repetitive; it is named for the small peaks it forms beside the main peak in density gradient centrifugation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-fingerprint",
      name: "The technique and reading DNA profiles",
      intuition:
        "Cut everyone's DNA with the same enzyme, sort the pieces by size, and light up only the pieces carrying the repeat. People with different numbers of repeats show bands at different heights, like a barcode.",
      definition:
        "- Developed by **Alec Jeffreys**, using a **satellite DNA** of very high polymorphism as **probe**: the **Variable Number of Tandem Repeats (VNTR)**.\n" +
        "- Steps (Southern blot hybridisation with radiolabelled VNTR probe): (i) **isolation of DNA**; (ii) **digestion** of DNA by **restriction endonucleases**; (iii) **separation** of fragments by **electrophoresis**; (iv) **transferring (blotting)** fragments to synthetic membranes such as **nitrocellulose or nylon**; (v) **hybridisation** with labelled VNTR probe; (vi) **detection** of hybridised fragments by **autoradiography**.\n" +
        "- VNTR is a **mini-satellite**: a small sequence arranged tandemly in many copies. The copy number varies from chromosome to chromosome, so VNTRs range from **0.1 to 20 kb**, and the autoradiogram shows many bands of differing sizes.\n" +
        "- The pattern is **characteristic of an individual** and differs from person to person, **except monozygotic (identical) twins**.\n" +
        "- **PCR** has increased sensitivity: DNA from a **single cell** is enough.\n" +
        "- Uses: **forensic science**, **paternity testing**, determining **population and genetic diversities**.\n" +
        "- In a paternity test every band of the child must come from the mother or the father, since half the DNA is from each parent.",
      table: {
        columns: ["Step", "What is done"],
        rows: [
          { cells: ["1. Isolation", "DNA extracted from the sample"] },
          { cells: ["2. Digestion", "Cut by restriction endonucleases"] },
          { cells: ["3. Electrophoresis", "Fragments separated by size"] },
          { cells: ["4. Blotting", "Fragments transferred to nitrocellulose or nylon"] },
          { cells: ["5. Hybridisation", "Labelled VNTR probe binds matching fragments"] },
          {
            cells: ["6. Autoradiography", "Hybridised fragments detected as bands"],
            pyqExampleId: "b49f48b3-9878-41b5-a76e-88bc7a54b5e7",
            noteAmber: "Board 2025: explain the steps for two blood samples from a crime scene.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A child's DNA profile has six bands. Three match the mother. What must be true of the other three for a man to be the father?",
        steps: [
          "The child gets half its DNA from each parent.",
          "Every band not from the mother must come from the father.",
        ],
        answer: "All three must be present in the man's profile",
      },
      practiceSet: [
        { prompt: "Who developed DNA fingerprinting?", answer: "Alec Jeffreys" },
        { prompt: "Expand VNTR.", answer: "Variable Number of Tandem Repeats" },
        { prompt: "Whose DNA profiles cannot be told apart?", answer: "Monozygotic (identical) twins" },
      ],
      pyqExampleId: "445148f2-8fba-41a2-89bb-e17d22da4dac",
      traps: [
        {
          title: "Six steps in order",
          body: "Isolate, digest, electrophorese, blot, hybridise, autoradiograph. Blotting comes after electrophoresis, never before it.",
        },
        {
          title: "PCR, not a big sample",
          body: "A drop of blood or a single cell is enough because PCR amplifies the DNA. The technique does not need a large sample.",
        },
        {
          title: "Bands come from both parents",
          body: "A child's band must match the mother or the father. A man is excluded if any non-maternal band of the child is missing from his profile.",
        },
      ],
    },
  ],
};
