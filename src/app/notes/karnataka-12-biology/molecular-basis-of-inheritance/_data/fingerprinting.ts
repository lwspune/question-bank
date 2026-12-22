import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting",
  oneLineDefinition:
    "DNA fingerprinting compares the number of tandem repeats (VNTRs) people carry on their chromosomes; the bands these give on a gel form a pattern unique to each person except identical twins.",
  whyItMatters:
    "1 Karnataka II PUC question: in 2026 (Exam 1), for 5 marks, the board printed the schematic of DNA fingerprinting with individuals A and B and a crime-scene sample, and asked students to count the short tandem repeats, find the bands the two share and match the crime-scene DNA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-vntr",
      name: "Repeats, the technique and reading a DNA profile",
      intuition:
        "Everyone has the same short piece of DNA repeated in a row at certain places, but the number of repeats differs from person to person, and even between the two copies of a chromosome in one person. Count the repeats, turn each count into a band on a gel, and the set of bands becomes a barcode.",
      definition:
        "- Humans share **99.9 per cent** of their bases, so DNA fingerprinting looks only at **repetitive DNA**, where a small stretch is repeated many times.\n" +
        "- In **density gradient centrifugation** bulk DNA forms a major peak; the small peaks beside it are **satellite DNA**. Satellite DNA is grouped by base composition, segment length and number of repeats into **micro-satellites, mini-satellites** and so on. It normally does not code for protein, forms a large part of the genome and is highly **polymorphic**.\n" +
        "- **DNA polymorphism**: a variant at a locus found in the population with a frequency **greater than 0.01**. It arises by mutation, mostly in non-coding DNA.\n" +
        "- DNA from every tissue (blood, hair follicle, skin, bone, saliva, sperm) shows the same polymorphism, and polymorphisms are inherited from parents, so the method serves **forensics** and **paternity testing**.\n" +
        "- Developed by **Alec Jeffreys**, using a satellite DNA probe called **VNTR (Variable Number of Tandem Repeats)**, a **mini-satellite**. VNTRs range from **0.1 to 20 kb**.\n" +
        "- Steps of Southern blot hybridisation: isolation of DNA → digestion by restriction endonucleases → separation by electrophoresis → blotting onto nitrocellulose or nylon → hybridisation with labelled VNTR probe → detection by autoradiography.\n" +
        "- **PCR** makes it so sensitive that DNA from a **single cell** is enough.\n" +
        "- **Reading a profile:** each chromosome pair gives up to two bands, one from the paternal and one from the maternal copy, placed by the number of repeats. Two people with the same count on any copy share that band. A sample matches a person only if **every band** matches.",
      table: {
        columns: ["Step", "What is done"],
        rows: [
          { cells: ["1. Isolation", "DNA is taken out of the cells"] },
          { cells: ["2. Digestion", "Restriction endonucleases cut the DNA"] },
          { cells: ["3. Electrophoresis", "Fragments are separated by size"] },
          { cells: ["4. Blotting", "Fragments are moved to nitrocellulose or nylon"] },
          { cells: ["5. Hybridisation", "Labelled VNTR probe binds matching fragments"] },
          { cells: ["6. Autoradiography", "Bound fragments show up as bands"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child's profile has bands at 3, 6, 9 and 12 repeats. The mother has bands at 3, 9 and 14. Man X has 5, 6 and 12; man Y has 6 and 10. Which man can be the father?",
        steps: [
          "Bands the child shares with the mother: 3 and 9. The other two, 6 and 12, must come from the father.",
          "Man X has both 6 and 12.",
          "Man Y has 6 but not 12, so he is ruled out.",
        ],
        answer: "Man X",
      },
      practiceSet: [
        { prompt: "Who developed DNA fingerprinting?", answer: "Alec Jeffreys" },
        { prompt: "To which class of satellite DNA does VNTR belong?", answer: "Mini-satellite" },
        { prompt: "Whose DNA fingerprints cannot be told apart?", answer: "Monozygotic (identical) twins" },
      ],
      pyqExampleId: "697db920-90ac-4235-ac37-ce101cad0021",
      traps: [
        {
          title: "Two bands per chromosome",
          body: "The paternal and maternal copies of a chromosome can carry different numbers of repeats, so each chromosome pair can give two bands. Counting one band per chromosome pair halves the answer.",
        },
        {
          title: "One shared band is not a match",
          body: "Two people can share a few bands by chance. A crime-scene sample matches only the person whose every band lines up with it.",
        },
        {
          title: "Blotting after electrophoresis",
          body: "The fragments are separated on the gel first and then blotted onto the membrane. Writing the steps out of order costs marks in a 5-mark answer.",
        },
      ],
    },
  ],
};
