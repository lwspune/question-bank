import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_BIOLOGICAL_NOTE: SubtopicNote = {
  subtopicName: "Biological Evolution",
  title: "Biological Evolution",
  oneLineDefinition:
    "Darwin's theory rests on natural selection and branching descent, with fitness meaning reproductive fitness; Lamarck's earlier idea of use and disuse of organs is no longer accepted.",
  whyItMatters:
    "1 question, in 2026 (Exam 2): an MCQ asking which of four ideas belongs to Lamarck. The options mix Lamarck, Darwin and de Vries, so know whose idea is whose.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-lamarck",
      name: "Natural selection and Lamarck's use and disuse",
      intuition:
        "Lamarck thought a giraffe stretched its neck and handed the stretch to its young. Darwin thought giraffes were born with necks of different lengths, and the ones that reached more food left more young. Only Darwin's version needs inherited variation, and only his is accepted.",
      definition:
        "- The **theory of special creation** said all species were created as they are, diversity never changes, and earth is about 4000 years old. These ideas were challenged in the nineteenth century.\n" +
        "- On the voyage of **H.M.S. Beagle**, **Charles Darwin** concluded that life forms share similarities with each other and with forms of millions of years ago, and that life evolved **gradually**.\n" +
        "- Any population has **built-in variation**. Those better fitted to natural conditions outbreed the others. **Fitness** for Darwin means **reproductive fitness**: the fit leave more progeny, so nature selects them. He called this **natural selection**. **Alfred Wallace**, working in the **Malay Archipelago**, reached a similar conclusion.\n" +
        "- **Branching descent and natural selection** are the two key concepts of Darwin's theory.\n" +
        "- The speed depends on the life span. A bacterial colony A with built-in variation, moved to a new medium, leaves only the part B that can use it; B outgrows the rest **within days**. In fish or fowl the same would take **millions of years**. Fitness must be **inherited**: selection needs a genetic basis.\n" +
        "- **Lamarck**, a French naturalist before Darwin, said evolution was driven by **use and disuse of organs**, with acquired characters passed on. His example: **giraffes** stretching to reach tall leaves and passing the longer neck to their young. **Nobody believes this conjecture any more.**",
      table: {
        columns: ["Thinker", "Key idea", "Example or support"],
        rows: [
          { cells: ["Lamarck", "Use and disuse of organs; acquired characters are inherited", "Giraffe's long neck"] },
          { cells: ["Darwin", "Natural selection and branching descent; fitness is reproductive fitness", "Voyage of H.M.S. Beagle; Galapagos finches"] },
          { cells: ["Alfred Wallace", "Reached natural selection independently", "Work in the Malay Archipelago"] },
          { cells: ["Hugo de Vries", "Mutation and saltation cause new species", "Evening primrose"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bacterial culture is moved to a medium with a new sugar, and within days only one variant fills the flask. Which idea of Darwin does this show, and why was it so quick?",
        steps: [
          "The culture already had variants differing in their use of food.",
          "Only the variant able to use the new sugar multiplied: nature selected it.",
          "Bacteria divide within hours, so the change shows in days rather than millions of years.",
        ],
        answer: "Natural selection; it is fast because bacteria have a very short life span",
      },
      practiceSet: [
        { prompt: "What does fitness finally mean in Darwin's theory?", answer: "Reproductive fitness: leaving more progeny" },
        { prompt: "Which naturalist reached Darwin's conclusion while working in the Malay Archipelago?", answer: "Alfred Wallace" },
        { prompt: "State one connotation of the theory of special creation.", answer: "Any one: species were created as they are; diversity never changes; earth is about 4000 years old" },
      ],
      pyqExampleId: "4d0afda6-2bb0-4155-8a4d-e599ab1c775c",
      traps: [
        {
          title: "Lamarck is use and disuse",
          body: "Of saltation, natural selection, branching descent and use and disuse, only use and disuse of organs is Lamarck's. Natural selection and branching descent are Darwin's; saltation is de Vries's.",
        },
        {
          title: "Fitness is not strength",
          body: "Darwin's fitness means leaving more offspring, not being the biggest or strongest. Write \"reproductive fitness\".",
        },
        {
          title: "Acquired characters are not inherited",
          body: "A body change gained in one life (a stretched neck, a strong arm) does not pass to the young. Selection works only on variation that is inherited.",
        },
      ],
    },
  ],
};
