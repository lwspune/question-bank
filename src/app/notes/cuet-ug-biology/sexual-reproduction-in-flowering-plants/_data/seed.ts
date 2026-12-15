import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_SR_SEED_NOTE: SubtopicNote = {
  subtopicName: "Endosperm, Embryo, Seed and Fruit",
  title: "Endosperm, Embryo, Seed and Fruit",
  oneLineDefinition:
    "What follows fertilisation: the endosperm forms before the embryo (free-nuclear, then cellular, as in coconut), the dicot embryo grows through its stages, the ovule becomes the seed and the ovary becomes the fruit.",
  whyItMatters:
    "This page has 4 of the chapter's 17 questions, three of them from one 2025 passage: coconut water, the stages of a dicot embryo, and which statement about seed and fruit is wrong. The fourth, from 2023, asks what the ovary wall becomes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbsr-endosperm-embryo",
      name: "Endosperm and embryo",
      intuition:
        "The embryo cannot grow without food, so the endosperm develops first. Its nucleus divides many times before any walls form, which is why tender coconut has liquid inside: a mass of free nuclei. Only then does the zygote begin to build the embryo, through a fixed series of shapes.",
      definition:
        "- **Endosperm** develops **before** the embryo, from the primary endosperm cell.\n" +
        "- Most often it is first **free-nuclear** (the nucleus divides repeatedly with no walls) and later becomes **cellular** as walls form.\n" +
        "- **Coconut**: the water of tender coconut is **free-nuclear endosperm** (thousands of nuclei); the white kernel around it is **cellular endosperm**.\n" +
        "- The endosperm may be used up before the seed matures (**non-albuminous** seeds: pea, groundnut, bean) or persist (**albuminous** seeds: wheat, maize, castor, sunflower).\n" +
        "- **Dicot embryo**: the zygote forms the **proembryo**, then the **globular** and **heart-shaped** embryo, then the mature embryo with an embryonal axis and two cotyledons (plumule at one end, radicle at the other).\n" +
        "- **Monocot embryo** (grasses): one cotyledon, the **scutellum**; the shoot apex is covered by the **coleoptile** and the radicle by the **coleorhiza**.",
      table: {
        columns: ["Stage or structure", "Where it belongs"],
        rows: [
          { cells: ["Proembryo", "Dicot embryo, first stage"] },
          { cells: ["Globular", "Dicot embryo, second stage"] },
          { cells: ["Heart-shaped", "Dicot embryo, third stage"] },
          { cells: ["Scutellum", "Cotyledon of a grass embryo"] },
          { cells: ["Coleoptile", "Sheath over a grass shoot apex"] },
          { cells: ["Coleorhiza", "Sheath over a grass radicle"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is the white kernel of a coconut free-nuclear or cellular endosperm?",
        steps: ["Walls form round the nuclei as the endosperm matures, giving solid tissue."],
        answer: "Cellular",
      },
      practiceSet: [
        { prompt: "Which develops first after fertilisation, endosperm or embryo?", answer: "Endosperm" },
        { prompt: "Name a seed in which the endosperm is used up before maturity.", answer: "Pea (also groundnut, bean)" },
        { prompt: "What is the single cotyledon of a grass embryo called?", answer: "The scutellum" },
      ],
      pyqExampleId: "3a9044cd-2784-4986-bdc8-9c79379e70dc",
      traps: [
        {
          title: "Coconut water is endosperm, not a cell",
          body: "It is free-nuclear endosperm: many nuclei with no walls. It is not a synergid, antipodal or any single cell of the embryo sac.",
        },
        {
          title: "Scutellum is a cotyledon, not a stage",
          body: "Scutellum, coleoptile and coleorhiza are parts of a grass embryo. The stages of a growing dicot embryo are named by shape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbsr-seed-fruit",
      name: "Seed and fruit",
      intuition:
        "After fertilisation each part of the flower that held the gametes has a new job. The ovule, which held the embryo sac, becomes the seed; the ovary, which held the ovules, becomes the fruit. Keep the nesting straight and the questions answer themselves.",
      definition:
        "- The **ovule** becomes the **seed**; the **ovary** becomes the **fruit**. The wall of the ovary develops into the wall of the fruit.\n" +
        "- The **integuments** become the hard **seed coat**; the micropyle stays as a small pore in the seed coat, letting in oxygen and water at germination.\n" +
        "- The **zygote** becomes the embryo and the primary endosperm cell becomes the endosperm, both inside the seed.\n" +
        "- In some seeds a remnant of the nucellus persists: the **perisperm** (black pepper, beet).\n" +
        "- **True fruits** develop from the ovary alone; **false fruits** also use the thalamus (apple, strawberry, cashew). **Parthenocarpic** fruits form without fertilisation and are seedless (banana).\n" +
        "- A mature seed dries to about 10-15% moisture and may become dormant.",
      table: {
        columns: ["Before fertilisation", "After fertilisation"],
        rows: [
          { cells: ["Ovule", "Seed"] },
          { cells: ["Ovary", "Fruit"] },
          { cells: ["Integuments", "Seed coat"] },
          { cells: ["Zygote", "Embryo"] },
          { cells: ["Primary endosperm cell", "Endosperm"] },
          { cells: ["Remnant nucellus", "Perisperm"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is an apple called a false fruit?",
        steps: ["A true fruit comes from the ovary alone.", "In apple the thalamus also grows into the fleshy part."],
        answer: "The thalamus contributes to it",
      },
      practiceSet: [
        { prompt: "What do the integuments become?", answer: "The seed coat" },
        { prompt: "What is persistent nucellus in a seed called?", answer: "Perisperm" },
        { prompt: "What is a fruit formed without fertilisation called?", answer: "Parthenocarpic" },
      ],
      pyqExampleId: "df5307ce-41aa-4573-84ab-a470845e6207",
      traps: [
        {
          title: "The seed comes from the ovule, not the endosperm",
          body: "Endosperm is a food tissue inside the seed. It is the whole ovule that develops into the seed.",
        },
        {
          title: "Perisperm is nucellus, not endosperm",
          body: "Perisperm is left-over nucellus; endosperm comes from triple fusion. They are different tissues.",
        },
      ],
    },
  ],
};
