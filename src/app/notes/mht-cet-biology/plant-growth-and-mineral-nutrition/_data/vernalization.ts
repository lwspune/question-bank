import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_VERNALIZATION_NOTE: SubtopicNote = {
  subtopicName: "Vernalization",
  title: "Vernalization: Cold Treatment for Early Flowering",
  oneLineDefinition:
    "Vernalization as the speeding up of flowering by a chilling treatment: who named it, the temperature and time, where the stimulus is received, vernalin and devernalization.",
  whyItMatters:
    "1 question, from the 25 April 2026 Shift II paper: two statements, that vernalization generally works at the seed stage in annuals and that its site is the shoot apical meristem. Both are book lines, and the CET also asks the vernalization link from the hormones page (gibberellin replaces it).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-vernalization",
      name: "Vernalization and its key facts",
      intuition:
        "Winter wheat sown in spring does not flower that summer: it waits for a winter it never got. Give its soaked seeds a few weeks in the cold and it flowers like spring wheat. The cold is a signal that a winter has passed, and the plant then flowers early.",
      definition:
        "- **Vernalization** (yarovization) is a **low temperature (chilling) treatment that induces early flowering**. Chouard (1960) defined it as the acceleration of the ability to flower by chilling. **T. D. Lysenko (1928)** coined the term.\n" +
        "- **Klippart**, working on winter and spring wheat, found that germinated seeds of winter wheat treated with low temperature behave like spring wheat.\n" +
        "- Treatment: seeds or seedlings at **1 to 6 °C for one to one and a half months**. Many **cereals and crucifers** need it.\n" +
        "- **Site:** believed to be the **shoot apical meristem**. In **annual plants** it is generally effective at the **seed stage**.\n" +
        "- The stimulus is a chemical, **vernalin**, which can pass through a **graft** (Melchers, 1939).\n" +
        "- **Devernalization:** reversal of vernalization by a **high temperature** treatment.\n" +
        "- **Gibberellins** can replace the need for vernalization.\n" +
        "- **Uses:** a shorter juvenile phase, so crops flower early; crops grown in regions where they do not grow naturally.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Term coined by", "T. D. Lysenko (1928)"] },
          { cells: ["Temperature and time", "1 to 6 °C for one to one and a half months"] },
          {
            cells: ["Site of the stimulus", "Shoot apical meristem; seed stage in annuals"],
            noteAmber: "25 April 2026 Shift II: both statements (seed stage in annuals, shoot apical meristem as site) are correct.",
            pyqExampleId: "62219d15-91c2-4b4e-9434-5da61abd0873",
          },
          { cells: ["Chemical stimulus", "Vernalin, passed on by grafting"] },
          { cells: ["Reversal", "Devernalization, by high temperature"] },
          { cells: ["Hormone that replaces it", "Gibberellin"] },
        ],
      },
      pyqExampleId: "62219d15-91c2-4b4e-9434-5da61abd0873",
      selfCheckExample: {
        prompt: "Soaked seeds of winter wheat are kept at 4 °C for five weeks and then exposed to 35 °C for several days before sowing. They flower late, like untreated winter wheat. What happened?",
        steps: [
          "The cold treatment had vernalized the seeds.",
          "A high temperature treatment soon after reverses vernalization.",
        ],
        answer: "Devernalization: the heat undid the effect of the chilling.",
      },
      practiceSet: [
        { prompt: "What is the other name for vernalization?", answer: "Yarovization" },
        { prompt: "At what temperature, and for how long, are seeds chilled for vernalization?", answer: "1 to 6 °C for one to one and a half months" },
        { prompt: "Name the hypothetical floral hormone formed by chilling.", answer: "Vernalin" },
        { prompt: "Which plant hormone can be applied instead of a cold treatment?", answer: "Gibberellin" },
      ],
      traps: [
        {
          title: "Vernalization is about temperature, photoperiodism about light",
          body: "Both control flowering, so options swap them. **Low temperature: vernalization. Duration of light: photoperiodism.** The leaf receives the light stimulus; the shoot apex receives the cold.",
        },
        {
          title: "Heat reverses it",
          body: "Devernalization is by **high** temperature, not by darkness or by more cold. A statement that more chilling reverses vernalization is false.",
        },
      ],
    },
  ],
};
