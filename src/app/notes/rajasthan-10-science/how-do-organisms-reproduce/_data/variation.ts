import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_RP_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction and Variation",
  title: "Reproduction and Variation",
  oneLineDefinition:
    "Every kind of reproduction copies DNA; asexual reproduction needs one parent and gives near copies, while sexual reproduction joins two germ cells that each carry half the chromosomes, so the number stays the same and variation grows.",
  whyItMatters:
    "2 questions, both one-mark parts of 2026: an MCQ on how many parents take part in asexual reproduction and a blank on the chromosome number of the offspring in sexual reproduction. Both test one exact word, so learn the reason behind each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsrp-dna-copy",
      name: "DNA copying, one parent and two parents",
      intuition:
        "A cell that reproduces must first make a second copy of its DNA. The copying is very good but never perfect, so the young look like the parent without being exactly the same.",
      definition:
        "- The basic event in reproduction is making a **copy of the DNA**, along with extra cell material so that each copy can live.\n" +
        "- No chemical reaction in a cell is fully reliable, so the copies are **similar but not identical**. These small differences are **variations**.\n" +
        "- **Asexual reproduction:** new individuals come from a **single parent**. Fission, budding, regeneration, spore formation and vegetative propagation are all of this kind.\n" +
        "- **Sexual reproduction:** **two individuals** (a male and a female) are needed. Their DNA combines in a new way each time, so it gives **more variation**.\n" +
        "- **Why variation helps:** if the surroundings change sharply, a few variants may survive when the rest die, so the species goes on. Variation is the basis of evolution.",
      table: {
        columns: ["Point", "Asexual", "Sexual"],
        rows: [
          { cells: ["Parents needed", "One", "Two"] },
          { cells: ["Germ cells (gametes)", "Not formed", "Formed and fused"] },
          { cells: ["Variation in the young", "Very little", "More"] },
          { cells: ["Example", "Binary fission in Amoeba", "Seed formation in mustard"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the basic event in every kind of reproduction?", answer: "Making a copy of the DNA" },
        { prompt: "Why are the copies of DNA not exactly the same as the original?", answer: "No chemical reaction in the cell is fully reliable, so small changes creep in" },
        { prompt: "Which kind of reproduction gives more variation, and why?", answer: "Sexual reproduction, because the DNA of two individuals is combined in a new way each time" },
      ],
      pyqExampleId: "14325a35-5c99-456f-bcdc-a6bb77e0a23f",
      traps: [
        {
          title: "No variation at all in asexual young",
          body: "Asexual young still differ a little, because DNA copying is never perfect. Sexual reproduction only adds MORE variation.",
        },
        {
          title: "Variation as good for every individual",
          body: "A variation may not help the individual that carries it. It helps the SPECIES, because some variants can survive a change in the surroundings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-half-set",
      name: "Germ cells carry half the chromosomes",
      intuition:
        "If two whole sets of DNA simply joined, each generation would have double the DNA of the one before. Germ cells avoid this by carrying only half, so two halves make one whole again.",
      definition:
        "- In sexual reproduction the young get DNA from **two parents**. If ordinary body cells fused, the DNA would **double** every generation and the cell could not control it.\n" +
        "- So germ cells are made in special organs and carry **half the number of chromosomes** and half the DNA of a body cell.\n" +
        "- They are made by a special cell division, **meiosis**.\n" +
        "- At **fertilisation** a male and a female germ cell fuse. The **zygote** gets the full number again.\n" +
        "- So the chromosome number of the offspring stays **constant**, the same as in the parents, generation after generation.",
      table: {
        columns: ["Cell", "Chromosome number"],
        rows: [
          { cells: ["Body cell of a parent", "Full set"] },
          { cells: ["Germ cell (sperm or egg)", "Half set"] },
          { cells: ["Zygote after fertilisation", "Full set again"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the cell division that makes germ cells with half the chromosomes.", answer: "Meiosis" },
        { prompt: "What would happen to the DNA if germ cells carried the full chromosome number?", answer: "It would double in every generation" },
        { prompt: "What is the cell formed by the fusion of a male and a female germ cell called?", answer: "The zygote" },
      ],
      pyqExampleId: "e858a281-a19c-4a52-b51e-143ab46e5572",
      traps: [
        {
          title: "Offspring with double the chromosomes",
          body: "Two half sets join, so the zygote has the SAME number as the parents. The number stays constant, it does not double.",
        },
        {
          title: "Half a set in every cell of the young",
          body: "Only the GERM CELLS have half the chromosomes. The zygote and all the body cells that grow from it have the full set.",
        },
      ],
    },
  ],
};
