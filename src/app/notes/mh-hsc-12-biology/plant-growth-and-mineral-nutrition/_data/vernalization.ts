import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_VERNALIZATION_NOTE: SubtopicNote = {
  subtopicName: "Vernalization",
  title: "Vernalization: Cold Treatment for Early Flowering",
  oneLineDefinition:
    "Inducing early flowering by chilling seeds or seedlings, the winter wheat example, vernalin, devernalization and the advantages.",
  whyItMatters:
    "Three exercise questions: define vernalization, its significance, and which hormone can replace it (gibberellins).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-vernalization",
      name: "Vernalization",
      intuition:
        "Winter wheat must feel a winter before it flowers. Chill its sprouting seeds artificially and it flowers in the same year, like spring wheat.",
      definition:
        "**Vernalization (yarovization)** is the method of inducing **early flowering** by treating seeds or seedlings with **low temperature** (about **1 to 6 °C** for one to one and a half months). The term was coined by **T. D. Lysenko (1928)**; Chouard defined it as the acceleration of the ability to flower by chilling.\n\n" +
        "- **Klippart:** winter wheat sown in spring does not flower that summer, but if its germinated seeds are chilled it behaves like spring wheat.\n" +
        "- The site of perception is the **shoot apical meristem**; it is effective at the seed stage in annuals.\n" +
        "- The stimulus is a hypothetical hormone, **vernalin** (Melchers), which can pass across a graft.\n" +
        "- **Devernalization:** reversal of vernalization by high temperature.\n" +
        "- **Gibberellins** can replace the cold requirement.\n\n" +
        "**Advantages:** shortens the juvenile phase so crops flower early; crops can be grown in regions where they do not grow naturally.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Vernalization", "Early flowering by chilling (1 to 6 °C)"], pyqExampleId: "69ddad63-d67a-44fc-88aa-fc96b6f6f240" },
          { cells: ["Vernalin", "Hypothetical flowering stimulus made by chilling"] },
          { cells: ["Devernalization", "Reversal by high temperature"] },
          { cells: ["Substitute", "Gibberellins"], pyqExampleId: "9ba6717c-6144-4a13-8b2a-483f4e182832" },
        ],
      },
      pyqExampleId: "a767edba-437d-4be1-91a8-8dcb79ad6339",
      selfCheckExample: {
        prompt: "Chilled winter wheat seeds are then kept at 35 °C for some days, and the effect of chilling is lost. What is this called?",
        steps: ["High temperature has reversed the cold treatment."],
        answer: "Devernalization.",
      },
      practiceSet: [
        { prompt: "Who coined the term vernalization?", answer: "T. D. Lysenko (1928)" },
        { prompt: "Which hormone can replace vernalization?", answer: "Gibberellins" },
        { prompt: "Give one advantage of vernalization.", answer: "Early flowering, or growing crops where they do not grow naturally" },
      ],
      traps: [
        {
          title: "Temperature, not light",
          body: "**Photoperiodism** is about the **duration of light**; **vernalization** is about **low temperature**.",
        },
      ],
    },
  ],
};
