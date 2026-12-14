import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_ANIMALS_NOTE: SubtopicNote = {
  subtopicName: "Animal Kingdom and Evolution",
  title: "Animal Kingdom and Evolution",
  oneLineDefinition:
    "Molluscs and their shells, which animals share a class, respiratory pigments, insects and the largest invertebrate, carnivores' teeth and guts, and theories of evolution.",
  whyItMatters:
    "Eleven questions in the bank, four of them on molluscs. The evolution questions test what each theory says.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbian-groups",
      name: "Groups of animals",
      intuition: "Each animal belongs to one phylum and class, and the options often slip in one that does not fit.",
      definition:
        "- **Mollusca**: soft-bodied, mostly bilateral, with a **muscular foot**; the **second largest phylum**. Pholas, Pila and cuttlefish are molluscs.\n" +
        "- **Conchology** is the study of **mollusc shells**. The **colossal squid** is the largest invertebrate.\n" +
        "- Torpedo, Pristis, Hippocampus and Anabas are all **fishes**; Ichthyophis is an amphibian.\n" +
        "- **Insects** have the most species.\n" +
        "- Pigments: haemoglobin vertebrates, chlorocruorin annelids, hemerythrin Lingula, haemocyanin molluscs.\n" +
        "- Carnivores have **pointed teeth** and **shorter intestines** than herbivores.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Correct taxonomic group", "Pholas, Pila, Cuttlefish"], pyqExampleId: "fa128376-d592-480a-8543-2258c3d59e9e" },
          { cells: ["Animals of the same class", "Torpedo, Pristis, Hippocampus, Anabas"], pyqExampleId: "6b58c116-46d9-4a4c-a6c4-7837d570e27a" },
          { cells: ["Mollusca: second largest, bilateral, only terrestrial, muscular foot", "a, b and d"], pyqExampleId: "391f2afb-5806-42b2-b697-a32a446ca065" },
          { cells: ["Conchology is the study of", "Shells of molluscs"], pyqExampleId: "e145ad8c-0bfe-4456-b954-4411699d3350" },
          { cells: ["Largest invertebrate", "Colossal squid"], pyqExampleId: "7d2fa947-96bd-435e-84a2-a264f7724dc0" },
          { cells: ["Group with the most species", "Insects"], pyqExampleId: "754731e9-6235-43b8-84c9-ea33634167b3" },
          { cells: ["Carnivores vs herbivores: pointed teeth, shorter intestines", "Both"], pyqExampleId: "77c4589a-d9bb-4ca4-8cbc-809cca59e010" },
          { cells: ["Match haemoglobin, chlorocruorin, hemerythrin, haemocyanin", "Vertebrates, annelids, Lingula, molluscs"], pyqExampleId: "369032c1-779f-4120-a431-ab78089c0319" },
        ],
      },
      pyqExampleId: "6b58c116-46d9-4a4c-a6c4-7837d570e27a",
      selfCheckExample: {
        prompt: "A whale lives in the sea and has fins. Is it a fish or a mammal?",
        steps: ["It breathes air with lungs.", "It feeds its young on milk."],
        answer: "A mammal.",
      },
      practiceSet: [{ prompt: "Which group of animals has the most species?", answer: "Insects" }],
      traps: [
        {
          title: "Ichthyophis is not a fish",
          body: "Its name means fish-snake, but **Ichthyophis** is a limbless amphibian. Any group with it mixes classes.",
        },
        {
          title: "Molluscs are mostly aquatic",
          body: "Snails live on land, but most molluscs live in water. \"Only terrestrial\" is the false statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbian-evolution",
      name: "Evolution",
      intuition: "Evolution (उत्क्रांती) produces variety, not progress; unrelated groups can end up looking alike.",
      definition:
        "- Evolution **generates diversity**; it is **not progress**.\n" +
        "- Evolution theories: natural selection, mutation theory, inheritance of acquired characters. **Segregation** is Mendel's law of heredity.\n" +
        "- Marsupials and placental mammals looking alike is **convergent evolution**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect statement about evolution", "Evolution is progress"], pyqExampleId: "adde6a4c-5aae-4f82-a237-ec3782a855ab" },
          { cells: ["Theories related to evolution", "Natural selection, mutation, acquired characters"], pyqExampleId: "86800b39-97bc-4706-baab-9f1812426788" },
          { cells: ["Marsupials and placental mammals", "Convergent evolution"], pyqExampleId: "764ff6bd-c984-4c5c-b6b0-bbed6b384e19" },
        ],
      },
      pyqExampleId: "764ff6bd-c984-4c5c-b6b0-bbed6b384e19",
      selfCheckExample: {
        prompt: "The forelimbs of a whale, a bat and a human have the same bones but different uses. Which kind of evolution does this show?",
        steps: ["One ancestral limb has spread into different forms.", "Spreading from one ancestor is the opposite of convergence."],
        answer: "Divergent evolution.",
      },
      practiceSet: [{ prompt: "Whose law is the law of segregation?", answer: "Mendel's" }],
      traps: [
        {
          title: "Evolution is not progress",
          body: "Older designs are not necessarily worse. Evolution makes **diversity**; calling it progress is the incorrect statement.",
        },
        {
          title: "Look-alikes from different stocks",
          body: "Unrelated groups that come to look alike show **convergent** evolution. Divergent is one stock spreading apart.",
        },
      ],
    },
  ],
};
