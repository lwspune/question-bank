import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_CROSSES_NOTE: SubtopicNote = {
  subtopicName: "Back Cross and Test Cross",
  title: "Back Cross and Test Cross",
  oneLineDefinition:
    "A back cross crosses the F1 with either parent; a test cross crosses it with the homozygous recessive parent, and the offspring reveal whether a dominant-looking plant is pure or hybrid.",
  whyItMatters:
    "Three questions, all from the textbook exercises: define a test cross and explain its significance, name the cross made with a recessive plant, and explain why a test cross is a back cross but a back cross is not always a test cross. The 'explain the statement' form needs both sides of the comparison.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbiv-test-cross",
      name: "The test cross and its significance",
      intuition:
        "A tall pea plant may be TT or Tt; you cannot tell by looking. Cross it with a dwarf (tt) plant, which can only give t. Now every offspring shows exactly what the unknown plant gave. If all are tall, it gave only T, so it is TT. If half are dwarf, it also gave t, so it is Tt.",
      definition:
        "- **Test cross:** the cross of the F1 hybrid (or any plant with the dominant phenotype) with the **homozygous recessive** parent. It is a kind of back cross.\n" +
        "- If the unknown plant is homozygous dominant, all offspring show the dominant trait.\n" +
        "- If it is heterozygous, dominant and recessive offspring appear in **1 : 1**.\n" +
        "- **Significance:**\n" +
        "- It tests whether an individual is homozygous (pure) or heterozygous (hybrid).\n" +
        "- It is easy, simple, repeatable and predictable.\n" +
        "- It is used to introduce useful recessive traits into the hybrids of self-pollinated plants during rapid crop improvement programmes.",
      formula: {
        label: "Monohybrid test cross",
        latex: "\\text{TT} \\times \\text{tt} \\rightarrow \\text{all Tt}; \\qquad \\text{Tt} \\times \\text{tt} \\rightarrow 1\\,\\text{Tt} : 1\\,\\text{tt}",
      },
      authoredExample: {
        prompt: "A tall pea plant of unknown genotype is crossed with a dwarf pea plant. The offspring are 98 tall and 102 dwarf. What is the genotype of the tall plant? Show the cross.",
        steps: [
          "The dwarf parent is homozygous recessive, tt, so it gives only t gametes. This is a test cross.",
          "Dwarf offspring (tt) must have received t from the tall parent as well, so the tall parent carries t.",
          "Cross: Tt × tt. Gametes: T and t; t.",
          "Offspring: Tt (tall) and tt (dwarf) in 1 : 1. 98 : 102 is close to 1 : 1.",
        ],
        answer: "The tall plant is heterozygous, Tt.",
      },
      selfCheckExample: {
        prompt: "A round seeded pea plant is crossed with a wrinkled seeded plant and all 120 offspring have round seeds. What is the genotype of the round seeded plant?",
        steps: [
          "The wrinkled plant is rr and gives only r.",
          "No wrinkled (rr) offspring appeared, so the round plant gave no r.",
        ],
        answer: "RR (homozygous round).",
      },
      practiceSet: [
        { prompt: "With which parent is the F1 crossed in a test cross?", answer: "The homozygous recessive parent" },
        { prompt: "A plant heterozygous for two genes (RrYy) is crossed with rryy. In what ratio do the four phenotypes appear?", answer: "1 : 1 : 1 : 1" },
        { prompt: "How is the test cross used in crop improvement?", answer: "To introduce useful recessive traits into the hybrids of self-pollinated plants" },
      ],
      pyqExampleId: "b252fe51-a334-4590-8197-68e37a8ca829",
      traps: [
        {
          title: "A test cross needs the recessive",
          body: "Crossing the unknown plant with TT or Tt cannot reveal its genotype cleanly. Only the **homozygous recessive** shows the unknown plant's gametes directly.",
        },
        {
          title: "Significance in one line",
          body: "A five-mark 'significance' answer needs more than 'to find the genotype'. Add that it is easy, simple, repeatable and predictable, and that it brings useful recessive traits into hybrids of self-pollinated crops.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-back-cross",
      name: "Back cross versus test cross",
      intuition:
        "Every test cross is a back cross, because the recessive parent is one of the parents. But you can also back cross the F1 to its dominant parent, and that tells you nothing about genotype. So 'back cross' is the bigger family and 'test cross' is one member of it.",
      definition:
        "- **Back cross:** a cross of the F1 with **either** of its parents, dominant or recessive, for example Tt × TT or Tt × tt.\n" +
        "- **Test cross:** a cross of the F1 with the **homozygous recessive** parent only, Tt × tt.\n" +
        "- A back cross with the dominant parent (Tt × TT) gives all tall offspring (1 TT : 1 Tt), so it cannot reveal the genotype; it is not a test cross.",
      table: {
        columns: ["Point", "Back cross", "Test cross"],
        rows: [
          { cells: ["Parent used", "Either parent, dominant or recessive", "Only the homozygous recessive parent"] },
          { cells: ["Example", "Tt × TT or Tt × tt", "Tt × tt"] },
          { cells: ["Reveals the genotype", "Only when made with the recessive parent", "Always: all dominant means pure, 1 : 1 means hybrid"] },
          { cells: ["Relation", "The wider group", "One kind of back cross"] },
        ],
      },
      pyqExampleId: "21bf4582-99ee-423d-bac5-59391b6c1540",
      selfCheckExample: {
        prompt: "An F1 tall pea plant (Tt) is crossed with its pure tall parent (TT). Name the cross and give the offspring.",
        steps: [
          "The F1 is crossed with one of its parents, so it is a back cross.",
          "The parent is not recessive, so it is not a test cross.",
          "Tt × TT gives TT and Tt in equal numbers, all tall.",
        ],
        answer: "A back cross (not a test cross); offspring 1 TT : 1 Tt, all tall.",
      },
      practiceSet: [
        { prompt: "An F1 tall pea (Tt) is crossed with the pure dwarf parent. Name both terms that describe this cross.", answer: "A back cross and a test cross" },
        { prompt: "Why can a back cross with the dominant parent not reveal the F1's genotype?", answer: "All the offspring are tall whether the F1 is TT or Tt" },
      ],
      traps: [
        {
          title: "A one-sided explanation",
          body: "'Test cross is a back cross' needs two halves: why every test cross is a back cross (the recessive is a parent) and why some back crosses are not test crosses (made with the dominant parent). Writing only one half loses a mark.",
        },
      ],
    },
  ],
};
