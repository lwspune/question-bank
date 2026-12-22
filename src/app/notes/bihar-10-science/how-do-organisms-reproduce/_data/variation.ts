import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_RP_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction and Variation",
  title: "Reproduction and Variation",
  oneLineDefinition:
    "Every new generation gets a copy of the parent's DNA, and the copy is close but not exact; sexual reproduction mixes the DNA of two parents, so it makes far more variation than one parent dividing.",
  whyItMatters:
    "1 question: the advantages of sexual reproduction over asexual reproduction (2026, a written answer). Learn three or four clear points: variation, survival when conditions change, evolution, and the constant chromosome number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsrp-sexual-gain",
      name: "What sexual reproduction gains over asexual",
      intuition:
        "Twins made from one parent are almost the same person twice. Children of two parents each get a new mix, so no two are alike. That mixing is the whole point of having two parents.",
      definition:
        "- Reproduction needs a **copy of the DNA** and extra cell material for the new cell. The copying is **not absolutely accurate**, so small **variations** appear.\n" +
        "- In **asexual** reproduction one parent passes its DNA on, so the young are **almost identical** to it.\n" +
        "- In **sexual** reproduction the DNA of **two individuals** combines, so every offspring is a **new combination** of characters.\n" +
        "- If the surroundings change (water gets warmer, a new disease comes), a few **variants** may survive and keep the species going. Variation helps the **species**, not always the single individual.\n" +
        "- Variations that build up over many generations are the basis of **evolution**.\n" +
        "- A written \"advantages\" answer gives at least three of these points, each in one sentence.",
      table: {
        columns: ["Point", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Parents needed", "One", "Two, a male and a female"] },
          { cells: ["Gametes", "Not formed", "Formed and fused"] },
          { cells: ["Variation in the young", "Very little", "A lot, from mixing two sets of DNA"] },
          { cells: ["Chance of surviving a change", "Low, all are alike", "Higher, some variants may suit the new conditions"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are the young produced by asexual reproduction almost the same as the parent?", answer: "Only one parent's DNA is copied, and the copying is nearly exact" },
        { prompt: "Name the source of the small variations seen even in asexual reproduction.", answer: "Small errors in DNA copying" },
        { prompt: "If a pond becomes much warmer, how can variation save a population of bacteria from dying out?", answer: "A few variants that can bear the heat survive and multiply" },
      ],
      pyqExampleId: "0c0bdeda-5223-4382-823c-e4ffeca266e4",
      traps: [
        {
          title: "Saying asexual young show no variation",
          body: "DNA copying is never perfect, so asexual young vary a LITTLE. Sexual reproduction gives much MORE variation.",
        },
        {
          title: "Variation helps every individual",
          body: "A variation may do nothing for the animal that carries it. It is useful to the SPECIES, because some members can survive a change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsrp-half-set",
      name: "Germ cells carry half the chromosomes",
      intuition:
        "If each parent gave a full set, a child would have double the chromosomes, and the grandchild four times as many. Halving the set in each germ cell stops this.",
      definition:
        "- **Germ cells** (gametes) are made in the reproductive organs by a special cell division that **halves** the number of chromosomes and the amount of DNA.\n" +
        "- At **fertilisation** a male gamete and a female gamete fuse into a **zygote**, which gets the full number back.\n" +
        "- So the chromosome number stays the **same** from parents to children in every generation.\n" +
        "- Germ cells are also **specialised**: the female one is large and stores food, the male one is small and moves.",
      formula: {
        label: "Fusion of two gametes",
        latex: "\\text{male gamete } (n) + \\text{female gamete } (n) \\rightarrow \\text{zygote } (2n)",
        symbols: [
          { symbol: "\\(n\\)", meaning: "half the usual number of chromosomes" },
          { symbol: "\\(2n\\)", meaning: "the full number, the same as in the parent's body cells" },
        ],
      },
      authoredExample: {
        prompt: "The body cells of a plant have 14 chromosomes. How many chromosomes are there in its pollen grain's male germ cell, in its egg cell and in the zygote?",
        steps: [
          "A germ cell carries half the body cell number: 14 ÷ 2 = 7.",
          "So the male germ cell has 7 and the egg cell has 7.",
          "The zygote forms when the two fuse: 7 + 7 = 14.",
        ],
        answer: "7 in the male germ cell, 7 in the egg and 14 in the zygote",
      },
      selfCheckExample: {
        prompt: "A zygote of an animal has 38 chromosomes. How many did its sperm carry?",
        steps: [
          "The zygote has the full number, made by two equal halves.",
          "38 ÷ 2 = 19.",
        ],
        answer: "19",
      },
      practiceSet: [
        { prompt: "In which organs of a human are germ cells made?", answer: "In the testes (sperms) and the ovaries (eggs)" },
        { prompt: "Why must germ cells carry only half the chromosomes?", answer: "So that their fusion gives the zygote the same number as the parents, and the number stays constant" },
        { prompt: "Of the two human gametes, which one is larger and stores food?", answer: "The egg (female gamete)" },
      ],
      traps: [
        {
          title: "Full sets in the gametes",
          body: "If gametes carried full sets, the number would double every generation. Each gamete carries HALF; the zygote gets the full number.",
        },
      ],
    },
  ],
};
