import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_RP_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction and Variation",
  title: "Reproduction, DNA Copying and Variation",
  oneLineDefinition:
    "Reproduction copies DNA, and the copying is never perfect, so offspring vary a little; sexual reproduction mixes DNA from two parents for more variation, while gametes carry half the chromosomes so that the number stays the same across generations.",
  whyItMatters:
    "22 questions, seventeen of them from the board papers. Halving of chromosomes in gametes was asked every year from 2023 to 2026, mostly as why the number stays constant and how DNA is kept stable. The board also asks, often as assertion-reason, why asexual offspring are almost alike and why variation helps a species survive.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsrp-dna-copying",
      name: "DNA copying and variation",
      intuition:
        "Photocopy a page a thousand times and tiny smudges creep in. DNA copying is the same: almost exact, but not quite, and those small differences are what let a few members of a species cope when the world changes.",
      definition:
        "- The **DNA** in the nucleus carries the information for making **proteins**, and so for the body design. Reproduction needs a **copy of the DNA** plus **additional cellular apparatus**, so that each new cell gets a full set.\n" +
        "- DNA copying has **small inaccuracies**, so the copies are **similar but not identical**: this is the source of **variation**.\n" +
        "- Too large a change would make a different body design that may not survive, so variation in asexual reproduction is small.\n" +
        "- In **sexual reproduction**, DNA from **two individuals** of the same species combines, so variation is greater.\n" +
        "- Variation helps the **species** survive: if the environment changes (for example, water gets hotter), a few variants may survive and multiply. A variation need not help a given individual.\n" +
        "- Reproduction keeps the **population** of a species going; it is **not essential to keep an individual alive**.",
      table: {
        columns: ["Basis", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Parents", "One", "Two (male and female gametes)"] },
          {
            cells: ["Variation in offspring", "Very little (only from copying errors)", "More (DNA from two parents combines)"],
            pyqExampleId: "1869d7d9-c53e-4387-a9b2-2c18a5998a1b",
          },
          {
            cells: ["Role", "Fast multiplication", "Variation for survival of the species"],
            noteAmber: "Board 2026: reproduction is not needed to keep an individual alive.",
            pyqExampleId: "937491aa-d8c2-4f1c-b904-f586605b4a6c",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why is DNA copying an essential part of reproduction?", answer: "It passes the information for the body design to the new cell, so the offspring resembles the parent" },
        { prompt: "Why is variation beneficial to the species but not necessarily to the individual?", answer: "It lets some members survive a changed environment, so the species continues; a given variation may not help the individual" },
        { prompt: "Give one advantage of sexual over asexual reproduction.", answer: "It produces more variation, which helps the species survive" },
      ],
      pyqExampleId: "d0ac3b96-43ad-43ab-b7d3-cacb1d604c80",
      traps: [
        {
          title: "Saying DNA copies are identical",
          body: "Copies are similar, with small inaccuracies. An assertion-reason whose Reason calls the copy not similar is false (board 2026).",
        },
        {
          title: "Variation from many parents",
          body: "Sexual reproduction mixes DNA from two individuals of the same species, not many (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsrp-chromosome-halving",
      name: "Gametes, halving and the constant chromosome number",
      intuition:
        "If each parent passed on a full set, the number of chromosomes would double every generation. So each gamete carries only half, and two halves make one whole again in the zygote.",
      definition:
        "- **Gametes** (germ cells) are made by a special cell division in the **reproductive organs** (testes and ovaries) that **halves** the number of chromosomes and the amount of DNA.\n" +
        "- When a male and a female gamete fuse at **fertilisation**, the **zygote** gets the full number again.\n" +
        "- This keeps the chromosome number, and the DNA content, **constant** from parents to offspring, which ensures the **stability of DNA** in the species.\n" +
        "- In humans, each gamete has **23** chromosomes and the zygote has **46**.\n" +
        "- **Chromosomes** are thread-like structures in the nucleus that carry the DNA.",
      formula: {
        label: "Human zygote",
        latex: "\\underbrace{23}_{\\text{sperm}} + \\underbrace{23}_{\\text{egg}} = \\underbrace{46}_{\\text{zygote}}",
      },
      authoredExample: {
        prompt: "How is the original number of chromosomes of the parents restored in the progeny?",
        steps: [
          "Germ cells are made by a cell division that halves the number of chromosomes.",
          "At fertilisation a male gamete and a female gamete fuse.",
          "Each brings half the set, so the zygote has the full number again, the same as the parents.",
        ],
        answer: "Gametes carry half the chromosomes; their fusion at fertilisation restores the full number",
      },
      selfCheckExample: {
        prompt: "Which cells have half the number of chromosomes and half the DNA of a body cell?",
        steps: [
          "Only the germ cells are made by the halving division.",
          "Both the sperm and the egg are germ cells.",
        ],
        answer: "Both male and female germ cells",
      },
      practiceSet: [
        { prompt: "In which organs does the halving cell division take place?", answer: "Testes and ovaries" },
        { prompt: "How many chromosomes are there in a human zygote?", answer: "46" },
        { prompt: "Differentiate between a gamete and a zygote.", answer: "A gamete is a germ cell with half the chromosomes; a zygote is the cell formed when two gametes fuse, with the full number" },
      ],
      pyqExampleId: "d462a216-4fcb-457f-8896-6ab9aa725268",
      traps: [
        {
          title: "Halving after the zygote forms",
          body: "Halving happens when the gametes are made, before fertilisation (boards 2023 and 2026).",
        },
        {
          title: "Only the testis or only the ovary",
          body: "The halving division happens in both testes and ovaries (board 2025).",
        },
      ],
    },
  ],
};
