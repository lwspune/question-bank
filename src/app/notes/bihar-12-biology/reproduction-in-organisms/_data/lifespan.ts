import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RO_LIFESPAN_NOTE: SubtopicNote = {
  subtopicName: "Life Span",
  title: "Life Span and the Meaning of Reproduction",
  oneLineDefinition:
    "Life span is the time from the birth of an organism to its natural death; it runs from a few days to a few thousand years, does not follow body size, and reproduction is what lets a species last beyond the death of each individual.",
  whyItMatters:
    "1 question on this page, a one-mark MCQ from 2025 that asks for the name of the period between birth and death. The options mix life span with life cycle and birth rate, so keep the three terms apart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbro-lifespan",
      name: "Life span, and why every species must reproduce",
      intuition:
        "Every living thing has a clock that runs out. A crow and a parrot are about the same size, yet the parrot's clock runs far longer. Since no individual lasts for ever, a species survives only because parents leave young ones behind before they die.",
      definition:
        "- **Life span** is the period from the **birth** of an organism to its **natural death**.\n" +
        "- Life spans range from **a few days** to **a few thousand years**. Most organisms fall somewhere between these two ends.\n" +
        "- Life span is **not tied to body size**: crows and parrots are of similar size but live for very different lengths of time, and a mango tree lives much less than a peepal tree.\n" +
        "- Every individual dies a natural death **except single-celled organisms**. When such a cell divides, the parent itself becomes the daughter cells, so no old body is left to die.\n" +
        "- **Reproduction** is the biological process in which an organism gives rise to young ones (**offspring**) similar to itself. It keeps the species going, generation after generation, though each individual dies.\n" +
        "- Reproduction is **asexual** when a single parent produces offspring, with or without forming gametes. It is **sexual** when two parents of opposite sex take part and male and female gametes fuse.\n" +
        "- How an organism reproduces depends on its habitat, its internal physiology and several other factors.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          {
            cells: ["Life span", "Time from the birth of one organism to its natural death"],
            pyqExampleId: "0120683f-248c-4c00-8ee5-8cb0f50f64b9",
            noteAmber: "Board 2025 asked for this term from its definition.",
          },
          { cells: ["Life cycle", "The series of stages an organism passes through, from its start to the stage that starts the next generation"] },
          { cells: ["Birth rate", "Number of births in a population in a given time: a property of a population, not of one individual"] },
          { cells: ["Senescence", "Old age, the last phase of life, when the body slows down before death"] },
          { cells: ["Reproduction", "Producing offspring similar to oneself, so the species continues"] },
        ],
      },
      selfCheckExample: {
        prompt: "A crow and a parrot are almost the same size, but their life spans differ widely. What does this tell you about life span?",
        steps: [
          "If size decided life span, two birds of the same size would live about equally long.",
          "They do not, so life span depends on the kind of organism, not on how big it is.",
        ],
        answer: "Life span is not related to body size",
      },
      practiceSet: [
        {
          prompt: "Why is there no natural death in a single-celled organism such as Amoeba?",
          answer: "Its one cell divides into daughter cells, so no parent body is left behind to die",
        },
        { prompt: "Which lives longer, a mango tree or a peepal tree?", answer: "A peepal tree" },
        {
          prompt: "Which process keeps a species alive even though each of its members dies?",
          answer: "Reproduction",
        },
      ],
      pyqExampleId: "0120683f-248c-4c00-8ee5-8cb0f50f64b9",
      traps: [
        {
          title: "Life span is a length of time, life cycle is a set of stages",
          body: "A butterfly's life cycle is egg, larva, pupa and adult. Its life span is how long one butterfly lives. When a question says \"period between birth and death\", the answer is life span.",
        },
        {
          title: "Birth rate belongs to a population",
          body: "Birth rate counts births in a whole population over a period of time. It says nothing about how long one organism lives.",
        },
        {
          title: "Bigger does not mean longer-lived",
          body: "Do not write that larger organisms live longer. Crows and parrots, or mango and peepal, show that life span does not follow size.",
        },
      ],
    },
  ],
};
